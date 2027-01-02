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
6. Configura um servidor de email (SMTP) em **Authentication**. Sem ele, o Supabase só envia emails para membros da tua equipa, no máximo 2 por hora. O Studanti usa o [Resend](https://resend.com), com o remetente `noreply@studanti.pt`. Os textos dos emails estão no painel do Supabase, em **Authentication > Email Templates**.

Ao publicar, as duas variáveis de `.env.local` têm de existir quando corres `npm run build`.

São guardados o email, o nome, a data de nascimento, as aulas concluídas, os resultados dos questionários e os apontamentos. A palavra-passe é gerida pelo Supabase e nunca fica nas tabelas do Studanti. Só é possível criar conta a partir dos 13 anos: a regra está em `src/conta/Conta.jsx` e na base de dados. Para apagar uma conta e todos os seus dados, apaga o utilizador em **Authentication > Users**.

## Privacidade

A política de privacidade está em `src/privacidade.md` e aparece em `/privacidade/`. Atualiza o texto e a data sempre que mudar algum destes pontos: dados guardados, serviços usados (alojamento, envio de emails) ou contacto. Se juntares publicidade, estatísticas de visitas ou ficheiros de outros sites, o texto deixa de estar certo.

As fontes vêm com a aplicação (`src/fontes.css`), sem pedidos à Google.

## Jogar xadrez

Em **Jogar xadrez**, o aluno joga contra o computador, recebe uma avaliação de cada jogada e pode pedir dicas. O código está em `src/xadrez/`; as regras vêm do `chess.js`. A partida em curso fica guardada só no dispositivo.

O adversário é o [Stockfish.js 19.0.2](https://github.com/nmrugg/stockfish.js/tree/v19.0.2), versão leve, em `public/stockfish/`. Tem licença **GPLv3**: ao publicar, mantém o ficheiro `Copying.txt` e o acesso ao código-fonte original. Na primeira utilização, descarrega cerca de 1,9 MB.

## Escrever os conteúdos

Os cursos vivem em `src/cursos/`, com uma pasta por curso. Enquanto `npm run dev` está a correr, cada ficheiro guardado aparece logo no navegador.

```text
src/cursos/
  html-css/
    curso.md             dados do curso
    01-estrutura-html.md uma aula
    02-textos-links.md   outra aula
    questionario.md      questionário (opcional)
    exercicios/          um ficheiro por exercício (opcional)
```

### Aulas

Cada ficheiro `.md` é uma aula. O número no início do nome define a ordem. O cabeçalho entre `---` tem o título; o resto é o texto em Markdown:

````markdown
---
titulo: Introdução ao CSS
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

Para criar uma aula, cria um ficheiro novo; para a remover, apaga-o. O número de aulas do curso é calculado a partir dos ficheiros.

Podes usar títulos (`##`, `###`), **negrito**, listas, ligações, tabelas, citações e blocos de código. O código HTML escrito fora de `` `crases` `` aparece como texto, sem ser interpretado, por isso escreve exemplos de código sempre entre crases. Para imagens, coloca o ficheiro em `public/imagens/` e usa `![Descrição](/imagens/foto.png)`. Ao substituir uma imagem publicada, usa um nome de ficheiro novo: quem já a abriu mantém a versão antiga em cache.

Para mostrar um tabuleiro de xadrez, usa um bloco de código com a linguagem `xadrez`. Cada linha tem o número e as oito casas, com `·` nas vazias e `x` nas que queres assinalar:

````markdown
```xadrez
8  ♜ · · · ♚ · · ·
7  · · ♘ · · · · ·
```
````

Para um texto com leitura em voz alta, usa `ouvir-en`, `ouvir-fr` ou `ouvir-es`. A primeira linha é o título; cada uma das outras tem uma frase, ` = ` e a tradução:

````markdown
```ouvir-en
Meet Emma
Hello! My name is Emma. = Olá! O meu nome é Emma.
```
````

A leitura usa as vozes do navegador ou do dispositivo. As vozes de Chrome e Edge para francês e espanhol podem precisar de internet.

Mudar só o número de uma aula mantém o progresso dos alunos; mudar o resto do nome faz com que seja considerada uma aula nova. O nome também é o endereço da aula, por isso mudá-lo depois de publicar parte os links antigos.

### Exercícios

Cada curso tem uma área de exercícios, em `/cursos/<curso>/exercicios/`. Para acrescentar um exercício, cria um ficheiro `.md` na pasta `exercicios` do curso, com o mesmo formato das aulas:

```markdown
---
titulo: Exercício 1: a minha primeira página
resultado: /exercicios-projetos/html-css/ex1/index.html
---

## Passo 1: criar o ficheiro
```

O `resultado` é opcional: mostra a página já resolvida no topo, com os passos por baixo. Coloca os ficheiros dessa página em `public/exercicios-projetos/<curso>/<exercício>/`. Não os coloques em `dist`, porque essa pasta é apagada em cada `npm run build`.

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

As cores disponíveis são `coral`, `yellow`, `purple`, `blue`, `pink`, `green`, `orange`, `red` e `gray`. As categorias novas aparecem sozinhas no menu e nos filtros. Escreve os valores sem aspas.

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

O site é publicado pela [Vercel](https://vercel.com) em `https://studanti.pt/`, a partir do ramo `main` do GitHub: cada alteração enviada para o `main` é publicada sozinha. As definições estão em `vercel.json`.

Na Vercel, em **Settings > Environment Variables**, têm de existir `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` e `VITE_SITE_URL`. Se mudares alguma, publica de novo para ter efeito.

Para usar outro alojamento, corre `npm run build` e publica a pasta `dist`.

### Aparecer nas pesquisas

Cada curso e cada aula têm o seu endereço, como `/cursos/ingles/` e `/cursos/ingles/to-be-apresentacoes/`. Ao compilar, o `seo.js` cria uma página HTML para cada um, com título, descrição e conteúdo, e ainda o `404.html`, o `robots.txt` e o `sitemap.xml`. A descrição de uma aula é o seu primeiro parágrafo.

O site tem de ficar na raiz do domínio (`https://www.exemplo.pt/`), e não numa pasta.

1. Preenche `VITE_SITE_URL` com o endereço do site antes de correr `npm run build`. Sem ele, não há endereço oficial, imagem de partilha nem sitemap.
2. Depois de publicar, regista o site na [Google Search Console](https://search.google.com/search-console) e envia o `sitemap.xml`.
3. Se mudares muito os cursos, atualiza os textos em `src/rotas.js` e a imagem `public/partilha.png` (1200 × 630).

## O que já está incluído

- Cursos de HTML & CSS, Espanhol, Inglês, Francês, Português e Xadrez Básico, com aulas escritas em ficheiros Markdown.
- Apontamentos e questionários interativos.
- Contas opcionais com verificação do email e recuperação da palavra-passe.
- Progresso, resultados e apontamentos guardados na conta ou, sem sessão, no dispositivo.
- Pesquisa e filtros de cursos, navegação adaptada a telemóveis e instalação PWA.

Ainda não há ferramentas de administração: os cursos são publicados a partir dos ficheiros Markdown.
