# Studanti

Uma aplicação de aprendizagem em português com cursos, apontamentos, questionários e acompanhamento do progresso.

## Executar localmente

Requer Node.js 20.19+ ou 22.12+.

```sh
npm install
npm run dev
```

Abre o endereço mostrado pelo Vite no navegador. Para validar a versão de produção:

```sh
npm run lint
npm run build
npm run preview
```

## Instalar como aplicação

O Studanti é uma Progressive Web App (PWA). Depois de publicar a pasta `dist` num alojamento com HTTPS, abre o site num navegador compatível e escolhe **Instalar aplicação**. Em desenvolvimento local, o navegador também permite testar a instalação em `localhost`. A aplicação guarda em cache os ficheiros necessários para voltar a abrir offline.

## Contas de utilizador

As contas são opcionais: sem sessão iniciada, o progresso e os apontamentos ficam só no dispositivo. Com sessão, ficam guardados na conta, num projeto [Supabase](https://supabase.com). Para as ativar:

1. Cria um projeto no Supabase, de preferência numa região da União Europeia.
2. Corre `npx supabase login`, `npx supabase link --project-ref <ref do projeto>` e `npx supabase db push`, que cria as tabelas a partir de `supabase/migrations/`.
3. Copia `.env.example` para `.env.local` e preenche o endereço do projeto e a chave *publishable*, que encontras no botão **Connect**. Nunca uses aqui uma chave secreta (`sb_secret_...`). Reinicia o `npm run dev`.
4. Em `supabase/config.jsonc`, coloca o endereço do site publicado em `site_url` e em `additional_redirect_urls`, com a barra final. Mantém `http://localhost:5173/` na lista para testar no computador.
5. Corre `npx supabase config push`. Aplica os endereços, o mínimo de 8 caracteres na palavra-passe e a confirmação obrigatória do email.
6. Configura um servidor de email (SMTP) em **Authentication**. Sem ele, o Supabase só envia emails para membros da tua equipa, no máximo 2 por hora. Com ele, também podes traduzir os emails para português em **Email Templates**.

Ao publicar, as duas variáveis de `.env.local` têm de existir quando corres `npm run build`.

São guardados o email, o nome, a data de nascimento, as aulas concluídas, os resultados dos questionários e os apontamentos. A palavra-passe é gerida pelo Supabase e nunca fica nas tabelas do Studanti. Para apagar uma conta e todos os seus dados, apaga o utilizador em **Authentication > Users**.

## Escrever os conteúdos

Os cursos vivem em `src/cursos/`, com uma pasta por curso. Enquanto `npm run dev` está a correr, cada ficheiro guardado aparece logo no navegador.

```text
src/cursos/
  html-css/
    curso.md             dados do curso
    01-estrutura-html.md uma aula
    02-textos-links.md   outra aula
    questionario.md      questionário (opcional)
```

### Aulas

Cada ficheiro `.md` é uma aula. O número no início do nome define a ordem. O cabeçalho entre `---` tem o título e a duração em minutos; o resto é o texto em Markdown:

````markdown
---
titulo: Introdução ao CSS
duracao: 15
---

O CSS define o **aspeto** de uma página.

## Seletores

- Um seletor escolhe os elementos.
- Uma regra diz como ficam.

```css
p { color: purple; }
```

> **Dica:** experimenta alterar a cor.
````

Para criar uma aula, cria um ficheiro novo; para a remover, apaga-o. O número e a duração do curso são calculados a partir dos ficheiros.

Podes usar títulos (`##`, `###`), **negrito**, listas, ligações, tabelas, citações e blocos de código. O código HTML escrito fora de `` `crases` `` aparece como texto, sem ser interpretado, por isso escreve exemplos de código sempre entre crases. Para imagens, coloca o ficheiro em `public/imagens/` e usa `![Descrição](/imagens/foto.png)`. Ao substituir uma imagem publicada, usa um nome de ficheiro novo: quem já a abriu mantém a versão antiga em cache.

Mudar só o número de uma aula mantém o progresso dos alunos; mudar o resto do nome faz com que seja considerada uma aula nova.

### Dados do curso

`curso.md` tem apenas o cabeçalho. A pasta do curso é o seu identificador: não a renomeies depois de publicar, ou o progresso dos alunos nesse curso perde-se.

```markdown
---
titulo: HTML & CSS
categoria: Programação
nivel: Iniciante
cor: coral
icone: </>
ordem: 1
descricao: Cria páginas web bonitas e responsivas.
---
```

As cores disponíveis são `coral`, `yellow`, `purple`, `blue` e `pink`. As categorias novas aparecem sozinhas no menu e nos filtros. Escreve os valores sem aspas.

### Questionários

Em `questionario.md`, cada `##` é uma pergunta e a resposta certa fica marcada com `[x]`:

```markdown
---
titulo: Fundamentos de HTML
---

## Que etiqueta é usada para criar um parágrafo?

- [x] <p>
- [ ] <div>
- [ ] <span>
```

Cada pergunta precisa de duas ou mais opções e exatamente uma `[x]`. As que não cumprirem isto não aparecem, e o motivo fica na consola do navegador (F12).

### Publicar

Corre `npm run build` e publica a pasta `dist`. Os conteúdos ficam incluídos na aplicação, por isso cada alteração só chega aos alunos depois de uma nova publicação.

## O que já está incluído

- Curso de HTML & CSS, com aulas escritas em ficheiros Markdown.
- Apontamentos e questionários interativos.
- Contas opcionais com verificação do email e recuperação da palavra-passe.
- Progresso, resultados e apontamentos guardados na conta ou, sem sessão, no dispositivo.
- Pesquisa e filtros de cursos, navegação adaptada a telemóveis e instalação PWA.

Ainda não há ferramentas de administração: os cursos são publicados a partir dos ficheiros Markdown.
