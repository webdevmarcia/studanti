// Os endereços do site e os títulos de cada página. Também é usado pelo seo.js, ao compilar.
export const siteName = 'Studanti'

export const sections = [
  { id: 'overview', path: '/', title: 'Cursos online de línguas, Tecnologia e xadrez | Studanti', description: 'Cursos online em português: inglês, francês, espanhol, português, HTML e CSS e xadrez. Aulas passo a passo, com exercícios, áudio e questionários.' },
  { id: 'courses', path: '/cursos/', title: 'Todos os cursos online | Studanti', description: 'Escolhe um curso online em português e aprende ao teu ritmo, com aulas passo a passo e questionários.' },
  { id: 'quizzes', path: '/questionarios/', title: 'Questionários para testares o que sabes | Studanti', description: 'Questionários online de línguas, HTML e xadrez, com as respostas certas no fim.' },
  { id: 'chess', path: '/jogar-xadrez/', title: 'Jogar xadrez contra o computador, com dicas | Studanti', description: 'Joga xadrez online contra o computador, em quatro níveis, com dicas e avaliação de cada jogada em português.' },
  { id: 'privacy', path: '/privacidade/', title: 'Política de privacidade | Studanti', description: 'Que dados pessoais o Studanti guarda, para que servem, durante quanto tempo e como podes consultá-los, corrigi-los ou apagá-los.' },
  // Páginas pessoais: não interessam aos motores de busca.
  { id: 'notes', path: '/apontamentos/', title: 'Apontamentos | Studanti', description: 'Os teus apontamentos de cada curso.', hidden: true },
  { id: 'account', path: '/conta/', title: 'A tua conta | Studanti', description: 'Entra ou cria uma conta no Studanti.', hidden: true },
]

export function lessonIdFrom(fileName) {
  return fileName.replace(/\.md$/, '').replace(/^\d+-/, '')
}

export function sectionPath(id) {
  return sections.find((section) => section.id === id).path
}

export function coursePath(courseId) {
  return `/cursos/${courseId}/`
}

export function lessonPath(courseId, lessonId) {
  return `/cursos/${courseId}/${lessonId}/`
}

export function courseTitle(title) {
  return `Curso de ${title} online | ${siteName}`
}

export function lessonTitle(title, course) {
  return `${title} – ${course} | ${siteName}`
}

// Descobre que página corresponde ao endereço. "courses" é a lista de cursos com as suas aulas.
export function findPage(pathname, courses) {
  const path = pathname.replace(/\/*$/, '/')
  const section = sections.find((item) => item.path === path)
  if (section) return { section: section.id, title: section.title, path }

  const [, courseId, lessonId, ...rest] = path.slice(1, -1).split('/')
  const course = path.startsWith('/cursos/') && rest.length === 0 && courses.find((item) => item.id === courseId)
  if (course && !lessonId) return { section: 'courses', course, title: courseTitle(course.title), path }
  const lesson = course && course.lessons.find((item) => item.id === lessonId)
  if (lesson) return { section: 'courses', course, lesson, title: lessonTitle(lesson.title, course.title), path }
  return { section: null, title: `Página não encontrada | ${siteName}`, path }
}
