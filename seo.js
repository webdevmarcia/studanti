import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { coursePath, courseTitle, exercisePath, exercisesPath, exercisesTitle, lessonIdFrom, lessonPath, lessonTitle, sectionPath, sections, siteName } from './src/rotas.js'

const shareImage = { path: '/partilha.png', width: 1200, height: 630, alt: 'Studanti: cursos online de línguas, Tecnologia e xadrez, em português' }
const descriptionLength = 155

function readMarkdown(file) {
  const [, header = '', body = ''] = readFileSync(file, 'utf8').replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/) || []
  return { field: (name) => header.match(new RegExp(`^${name}:(.*)$`, 'm'))?.[1].trim() || '', body }
}

function readLessons(folder) {
  if (!existsSync(folder)) return []
  return readdirSync(folder)
    .filter((name) => name.endsWith('.md') && name !== 'curso.md' && name !== 'questionario.md')
    .sort((a, b) => a.localeCompare(b, 'pt', { numeric: true }))
    .map((name) => {
      const { field, body } = readMarkdown(join(folder, name))
      const id = lessonIdFrom(name)
      return { id, title: field('titulo') || id, result: field('resultado'), body }
    })
}

// Lê os cursos dos ficheiros Markdown, para a informação dos motores de busca acompanhar os conteúdos.
function readCourses(root) {
  const base = join(root, 'src/cursos')
  return readdirSync(base, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && readdirSync(join(base, entry.name)).includes('curso.md'))
    .map(({ name: id }) => {
      const { field } = readMarkdown(join(base, id, 'curso.md'))
      return {
        id,
        title: field('titulo') || id,
        description: field('descricao'),
        level: field('nivel'),
        order: Number(field('ordem')) || Infinity,
        lessons: readLessons(join(base, id)),
        exercises: readLessons(join(base, id, 'exercicios')),
      }
    })
    .sort((a, b) => (a.order - b.order) || a.title.localeCompare(b.title, 'pt'))
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[character])
}

// O primeiro parágrafo da aula, sem marcas de Markdown e cortado no fim de uma palavra.
function summary(body) {
  const paragraph = body.split(/\n\s*\n/).map((part) => part.trim()).find((part) => part && !/^([#>|!`-]|\d+\.)/.test(part)) || ''
  const text = paragraph.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '').replace(/\s+/g, ' ')
  return text.length <= descriptionLength ? text : `${text.slice(0, descriptionLength).replace(/\s+\S*$/, '').replace(/[,;:]$/, '')}…`
}

function markdownHtml(text) {
  return renderToStaticMarkup(createElement(Markdown, { remarkPlugins: [remarkGfm] }, text))
}

function list(items) {
  return `<ul>${items.map(({ path, title }) => `<li><a href="${path}">${escapeHtml(title)}</a></li>`).join('')}</ul>`
}

// Todas as páginas do site: endereço, título, descrição, conteúdo e dados para os motores de busca.
function listPages(courses, privacy, absolute) {
  const organization = { '@type': 'Organization', name: siteName, url: absolute('/'), logo: absolute('/icone-512.png') }
  const courseData = (course) => ({
    '@type': 'Course',
    name: `Curso de ${course.title}`,
    description: course.description,
    url: absolute(coursePath(course.id)),
    educationalLevel: course.level,
    inLanguage: 'pt-PT',
    provider: organization,
  })
  const breadcrumb = (...steps) => ({
    '@type': 'BreadcrumbList',
    itemListElement: [['Cursos', sectionPath('courses')], ...steps].map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: absolute(path) })),
  })
  const courseLinks = list(courses.map((course) => ({ path: coursePath(course.id), title: `Curso de ${course.title}` })))
  const courseList = { '@type': 'ItemList', name: 'Cursos do Studanti', itemListElement: courses.map((course, index) => ({ '@type': 'ListItem', position: index + 1, item: courseData(course) })) }
  const data = {
    overview: [{ '@type': 'WebSite', name: siteName, url: absolute('/'), inLanguage: 'pt-PT' }, courseList],
    courses: [courseList],
  }

  const sectionContent = { privacy: markdownHtml(privacy), notes: '', account: '' }

  return [
    ...sections.map((section) => ({
      ...section,
      content: `<h1>${escapeHtml(section.title.split(' | ')[0])}</h1><p>${escapeHtml(section.description)}</p>${sectionContent[section.id] ?? courseLinks}`,
      data: data[section.id] || [],
    })),
    ...courses.flatMap((course) => [
      {
        path: coursePath(course.id),
        title: courseTitle(course.title),
        description: `${course.description} ${course.lessons.length} aulas online, em português, ao teu ritmo.`,
        content: `<h1>Curso de ${escapeHtml(course.title)}</h1><p>${escapeHtml(course.description)}</p>${list(course.lessons.map((lesson) => ({ path: lessonPath(course.id, lesson.id), title: lesson.title })))}`,
        data: [
          { ...courseData(course), syllabusSections: course.lessons.map((lesson) => ({ '@type': 'Syllabus', name: lesson.title })) },
          breadcrumb([course.title, coursePath(course.id)]),
        ],
      },
      ...course.lessons.map((lesson) => {
        const path = lessonPath(course.id, lesson.id)
        const intro = summary(lesson.body)
        const description = intro.length < 80 ? `${intro.replace(/:$/, '.')} Aula de ${course.title} online, em português.`.trim() : intro
        return {
          path,
          title: lessonTitle(lesson.title, course.title),
          description,
          content: `<p><a href="${coursePath(course.id)}">Curso de ${escapeHtml(course.title)}</a></p><h1>${escapeHtml(lesson.title)}</h1>${markdownHtml(lesson.body)}`,
          data: [
            { '@type': 'LearningResource', name: lesson.title, description, url: absolute(path), learningResourceType: 'Aula', inLanguage: 'pt-PT', isPartOf: courseData(course) },
            breadcrumb([course.title, coursePath(course.id)], [lesson.title, path]),
          ],
        }
      }),
      {
        path: exercisesPath(course.id),
        title: exercisesTitle(course.title),
        description: `Exercícios de ${course.title} em português, para praticares o que aprendeste nas aulas.`,
        content: `<h1>Exercícios de ${escapeHtml(course.title)}</h1>${list(course.exercises.map((exercise) => ({ path: exercisePath(course.id, exercise.id), title: exercise.title })))}`,
        data: [breadcrumb([course.title, coursePath(course.id)], ['Exercícios', exercisesPath(course.id)])],
        // Uma página ainda sem exercícios não interessa aos motores de busca.
        hidden: course.exercises.length === 0,
      },
      ...course.exercises.map((exercise) => {
        const path = exercisePath(course.id, exercise.id)
        const description = summary(exercise.body)
        return {
          path,
          title: lessonTitle(exercise.title, course.title),
          description,
          content: `<p><a href="${exercisesPath(course.id)}">Exercícios de ${escapeHtml(course.title)}</a></p><h1>${escapeHtml(exercise.title)}</h1>${exercise.result ? `<p><a href="${escapeHtml(exercise.result)}">Ver o resultado</a></p>` : ''}${markdownHtml(exercise.body)}`,
          data: [
            { '@type': 'LearningResource', name: exercise.title, description, url: absolute(path), learningResourceType: 'Exercício', inLanguage: 'pt-PT', isPartOf: courseData(course) },
            breadcrumb([course.title, coursePath(course.id)], ['Exercícios', exercisesPath(course.id)], [exercise.title, path]),
          ],
        }
      }),
    ]),
  ]
}

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`seo.js: falta ${pattern} no index.html`)
  return html.replace(pattern, () => replacement)
}

function renderPage(template, page, siteUrl) {
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  let html = replaceTag(template, /<title>.*?<\/title>/, `<title>${title}</title>`)
  html = replaceTag(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />`)
  html = replaceTag(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`)
  html = replaceTag(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${description}" />`)
  if (page.hidden) html = replaceTag(html, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />')

  const head = []
  if (siteUrl && !page.missing) {
    head.push(`<link rel="canonical" href="${siteUrl}${page.path}" />`, `<meta property="og:url" content="${siteUrl}${page.path}" />`)
  }
  if (siteUrl) {
    // As redes sociais só aceitam a imagem com o endereço completo.
    head.push(
      `<meta property="og:image" content="${siteUrl}${shareImage.path}" />`,
      `<meta property="og:image:width" content="${shareImage.width}" />`,
      `<meta property="og:image:height" content="${shareImage.height}" />`,
      `<meta property="og:image:alt" content="${escapeHtml(shareImage.alt)}" />`,
    )
  }
  if (page.data.length > 0) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': page.data }).replace(/</g, '\\u003c')
    head.push(`<script type="application/ld+json">${json}</script>`)
  }
  html = replaceTag(html, /<\/head>/, `${head.join('\n    ')}\n  </head>`)
  return replaceTag(html, /<\/body>/, `<noscript><main>${page.content}<p>Para usares o Studanti, ativa o JavaScript no teu navegador.</p></main></noscript>\n  </body>`)
}

// Ao compilar, cria uma página HTML para cada endereço do site, o robots.txt e o sitemap.xml.
export function seo(address) {
  let config
  let siteUrl = ''
  if (address) {
    const url = new URL(address)
    if (url.pathname !== '/') throw new Error('VITE_SITE_URL tem de ser só o endereço do site, sem pastas, por exemplo https://www.exemplo.pt/')
    siteUrl = url.origin
  }

  return {
    name: 'studanti-seo',
    apply: 'build',
    configResolved(resolved) {
      config = resolved
      if (!siteUrl) config.logger.warn('\nVITE_SITE_URL não está definido: o site fica sem endereço oficial, sem imagem de partilha e sem sitemap.\n')
    },
    writeBundle({ dir }) {
      const output = dir || join(config.root, config.build.outDir || 'dist')
      const template = readFileSync(join(output, 'index.html'), 'utf8')
      // Sem endereço oficial, os dados estruturados ficam sem ligações, que têm de ser completas.
      const pages = listPages(readCourses(config.root), readFileSync(join(config.root, 'src/privacidade.md'), 'utf8'), (path) => (siteUrl ? siteUrl + path : undefined))

      for (const page of pages) {
        const folder = join(output, ...page.path.split('/').filter(Boolean))
        mkdirSync(folder, { recursive: true })
        writeFileSync(join(folder, 'index.html'), renderPage(template, page, siteUrl))
      }

      // A maioria dos alojamentos mostra este ficheiro quando o endereço não existe.
      const missing = { title: `Página não encontrada | ${siteName}`, description: 'Esta página não existe.', hidden: true, missing: true, data: [], content: '<h1>Página não encontrada</h1><p><a href="/cursos/">Ver todos os cursos</a></p>' }
      writeFileSync(join(output, '404.html'), renderPage(template, missing, siteUrl))

      writeFileSync(join(output, 'robots.txt'), `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`)
      if (siteUrl) {
        const urls = pages.filter((page) => !page.hidden).map((page) => `  <url><loc>${siteUrl}${page.path}</loc></url>`)
        writeFileSync(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
      }
      config.logger.info(`${pages.length} páginas preparadas para os motores de busca`)
    },
  }
}
