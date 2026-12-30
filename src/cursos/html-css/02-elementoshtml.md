---
titulo: Elementos HTML
---

Nesta aula vais conhecer a **estrutura de uma página HTML** e os **elementos** mais usados para construir o seu conteúdo: títulos, parágrafos, ligações (os links), imagens, tabelas, formulários, listas e muito mais.

Um **elemento** HTML é normalmente formado por uma **tag de abertura**, o **conteúdo** e uma **tag de fecho**:

```html
<p>Isto é um parágrafo.</p>
```

As tags podem ter **atributos**, que dão informação extra ao elemento. Escrevem-se dentro da tag de abertura, no formato `nome="valor"`:

```html
<a href="https://www.exemplo.pt">Visita o site</a>
```

## 1. Estrutura de um ficheiro HTML

Todas as páginas HTML seguem a mesma estrutura base:

```html
<!DOCTYPE html>
<html lang="pt">
  <head>
    <meta charset="UTF-8">
    <title>A minha primeira página</title>
  </head>
  <body>
    <h1>Olá, mundo!</h1>
    <p>Bem-vindo à minha página.</p>
  </body>
</html>
```

### 1.1. Definição do documento – DOCTYPE

A primeira linha, `<!DOCTYPE html>`, diz ao navegador que o documento está escrito em **HTML5**. Não é uma tag, é uma declaração, e deve estar sempre no início do ficheiro.

### 1.2. Definição do documento HTML

O elemento `<html>` envolve todo o conteúdo da página. O atributo `lang="pt"` indica a língua da página, (nesse caso, o português) o que ajuda os motores de busca e os leitores de ecrã.

### 1.3. Cabeçalho – `<head>`

O `<head>` contém a **informação sobre a página** que não aparece no ecrã: o título que surge no separador do navegador (`<title>`), as meta tags, as ligações às folhas de estilo CSS, etc.

### 1.4. Corpo – `<body>`

O `<body>` contém **tudo o que o visitante vê**: textos, imagens, ligações, tabelas, formulários…

## 2. Meta tags

As **meta tags** ficam dentro do `<head>` e dão informações sobre a página aos navegadores e aos motores de busca. Não têm tag de fecho.

| Meta tag | Para que serve |
| --- | --- |
| `<meta charset="UTF-8">` | Define a codificação dos caracteres, para que acentos e símbolos apareçam corretamente |
| `<meta name="description" content="...">` | Resumo da página, que aparece nos resultados de pesquisa do Google |
| `<meta name="author" content="...">` | Nome do autor da página |
| `<meta name="keywords" content="...">` | Palavras-chave da página |
| `<meta name="viewport" content="...">` | Adapta a página ao tamanho do ecrã (essencial em telemóveis) |

```html
<head>
  <meta charset="UTF-8">
  <meta name="description" content="Receitas portuguesas fáceis e rápidas">
  <meta name="author" content="Maria Silva">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Receitas da Maria</title>
</head>
```

> **Nota:** a meta tag `viewport` é a base do **design responsivo**, ou seja, das páginas que se adaptam a qualquer ecrã. Inclui-a sempre.

Em documentos mais antigos podes encontrar também `content-type` (substituída hoje por `charset`), `locality` e `category`. A `keywords` também já é ignorada pelo Google, por isso estas tags quase não se usam.

## 3. Elementos básicos HTML

### 3.1. Títulos

Existem seis níveis de títulos, do `<h1>` (o mais importante) ao `<h6>` (o menos importante):

```html
<h1>Título principal</h1>
<h2>Subtítulo</h2>
<h3>Secção dentro do subtítulo</h3>
```

Usa apenas **um `<h1>` por página** e respeita a ordem dos níveis, ou seja, não podes escrever h2 e depois h5, por exemplo. Tens que escrever o h3, o h4 e só depois o h5. 

#### O atributo `style`

O atributo `style` permite aplicar CSS diretamente num elemento:

```html
<h1 style="color: purple;">Título roxo</h1>
```

É útil para testes rápidos, mas o ideal é colocar os estilos num ficheiro CSS à parte para que o projeto fique mais organizado e fácil de ler. 

### 3.2. Parágrafos

Os parágrafos escrevem-se com `<p>`. O navegador ignora espaços e mudanças de linha extra no código: cada parágrafo começa sempre numa nova linha.

```html
<p>Este é o primeiro parágrafo.</p>
<p>Este é o segundo parágrafo.</p>
```

### 3.3. Ligações (links)

As ligações criam-se com `<a>` e o atributo `href`, que indica o destino:

```html
<a href="https://www.wikipedia.org">Ir para a Wikipédia</a>
```

- **Atributo `target`:** `target="_blank"` abre a ligação num novo separador.
- **URL absoluto vs. relativo:** um URL **absoluto** tem o endereço completo (`https://www.exemplo.pt/contactos.html`). Um URL **relativo** aponta para um ficheiro do próprio site (`contactos.html`).
- **Imagem como link:** basta colocar uma `<img>` dentro do `<a>`.
- **Link para e-mail:** usa `mailto:` no `href`, e o programa de e-mail abre-se automaticamente.
- **Título do link:** o atributo `title` mostra um texto quando se passa o rato por cima.

```html
<a href="https://www.exemplo.pt" target="_blank" title="Abre num novo separador">Exemplo</a>
<a href="contactos.html">Contactos</a>
<a href="index.html"><img src="logo.png" alt="Página inicial"></a>
<a href="mailto:geral@exemplo.pt">Envia-nos um e-mail</a>
```

### 3.4. Imagens

As imagens inserem-se com `<img>`, que não tem tag de fecho:

```html
<img src="gato.jpg" alt="Gato a dormir no sofá" width="300" height="200">
```

- `src` – o caminho da imagem.
- `alt` – texto alternativo, mostrado se a imagem não carregar e lido pelos leitores de ecrã. **Usa-o sempre.**
- `width` e `height` – a largura e a altura, em píxeis.

A imagem pode estar noutra pasta (`src="imagens/gato.jpg"`) ou até noutro site (`src="https://www.exemplo.pt/gato.jpg"`).

| Formato | Quando usar |
| --- | --- |
| **JPG** | Fotografias |
| **PNG** | Imagens com transparência, logótipos, capturas de ecrã |
| **GIF** | Pequenas animações |
| **SVG** | Ícones e ilustrações que não perdem qualidade ao aumentar |
| **WebP** | Formato moderno, mais leve, para fotografias e imagens em geral |

### 3.5. Quebras de linha

A tag `<br>` força uma mudança de linha dentro do mesmo parágrafo:

```html
<p>Rua das Flores, 12<br>1000-100 Lisboa</p>
```

### 3.6. Regra horizontal

A tag `<hr>` desenha uma linha horizontal, útil para separar secções:

```html
<p>Primeira parte</p>
<hr>
<p>Segunda parte</p>
```

### 3.7. Formatação de texto

| Elemento | Resultado |
| --- | --- |
| `<strong>` | Texto **importante** (negrito) |
| `<em>` | Texto com *ênfase* (itálico) |
| `<mark>` | Texto destacado |
| `<small>` | Texto mais pequeno |
| `<del>` | Texto ~~riscado~~ |
| `<sub>` | Texto em índice inferior: H₂O |
| `<sup>` | Texto em índice superior: 10² |

Não te esqueças que essas tags todas têm tag de fecho. Exemplo: <strong> ... </strong> e etc. 

### 3.8. Citações

- `<blockquote>` – para citações longas, que aparecem num bloco à parte.
- `<q>` – para citações curtas, dentro de uma frase (o navegador acrescenta as aspas).

```html
<blockquote>A imaginação é mais importante do que o conhecimento.</blockquote>
<p>Como disse Einstein, <q>a vida é como andar de bicicleta</q>.</p>
```

## 4. Tabelas

### 4.1. Tabelas simples

Uma tabela é feita de linhas (`<tr>`), e cada linha tem células de cabeçalho (`<th>`) ou de dados (`<td>`):

```html
<table>
  <tr>
    <th>Nome</th>
    <th>Idade</th>
  </tr>
  <tr>
    <td>Ana</td>
    <td>25</td>
  </tr>
</table>
```

### 4.2. Unir células

- `colspan="2"` – a célula ocupa **duas colunas**.
- `rowspan="2"` – a célula ocupa **duas linhas**.

```html
<tr>
  <td colspan="2">Esta célula ocupa duas colunas</td>
</tr>
```

### 4.3. Tabelas embutidas

É possível colocar uma tabela **dentro** de uma célula de outra tabela, mas deve evitar-se, porque torna o código difícil de ler.

### 4.4. Atributos de tabelas

Antigamente, o aspeto das tabelas definia-se com atributos como `border`, `cellpadding` e `bgcolor`. Hoje esses atributos estão obsoletos: as bordas, os espaçamentos e as cores definem-se em **CSS**.

## 5. Formulários

Os formulários permitem ao visitante **enviar informação**: fazer login, deixar um contacto, fazer uma encomenda… Todo o formulário fica dentro de `<form>`:

```html
<form action="enviar.php" method="post">
  <label for="nome">Nome:</label>
  <input type="text" id="nome" name="nome">
  <button type="submit">Enviar</button>
</form>
```

A tag `<label>` dá um nome ao campo. Ligando o `for` do label ao `id` do campo, basta clicar no texto para escrever no campo.

### 5.1. Campos de formulário

O elemento `<input>` muda de comportamento conforme o atributo `type`:

| Tipo | Para que serve |
| --- | --- |
| `text` | Texto numa linha |
| `password` | Palavra-passe (os caracteres ficam escondidos) |
| `checkbox` | Caixas de seleção (podem escolher-se várias) |
| `radio` | Botões circulares (só se escolhe uma opção) |
| `file` | Escolher um ficheiro do computador |
| `color` | Escolher uma cor |
| `date`, `datetime-local` | Escolher uma data (e hora) |
| `month`, `week`, `time` | Escolher um mês, uma semana ou uma hora |
| `email` | Endereço de e-mail (o navegador verifica se tem `@`) |
| `number` | Números |
| `range` | Barra deslizante |
| `search` | Caixa de pesquisa |
| `tel` | Número de telefone |
| `url` | Endereço de um site |
| `image` | Imagem que funciona como botão de envio |

Outros elementos de formulário:

- `<textarea>` – área de texto com várias linhas, para mensagens.
- `<select>` com `<option>` – lista pendente de opções.
- `<button>` – botão.

```html
<textarea name="mensagem" rows="4"></textarea>

<select name="pais">
  <option>Portugal</option>
  <option>Brasil</option>
</select>

<input type="radio" name="tamanho" value="S"> S
<input type="radio" name="tamanho" value="M"> M
```

> **`<input>` ou `<button>`? Qual usar?** Ambos criam botões, mas o `<button>` é mais flexível, porque pode ter texto formatado, ícones ou imagens lá dentro. Prefere o `<button>`.

## 6. Listas

### 6.1. Listas ordenadas

Numeradas, com `<ol>` (*ordered list*):

```html
<ol>
  <li>Partir os ovos</li>
  <li>Bater com o açúcar</li>
  <li>Levar ao forno</li>
</ol>
```

### 6.2. Listas não ordenadas

Com marcadores, com `<ul>` (*unordered list*):

```html
<ul>
  <li>Farinha</li>
  <li>Ovos</li>
  <li>Açúcar</li>
</ul>
```

### 6.3. Listas de descrição

Para termos e as suas definições, com `<dl>`, `<dt>` (termo) e `<dd>` (descrição):

```html
<dl>
  <dt>HTML</dt>
  <dd>Linguagem que define a estrutura da página.</dd>
  <dt>CSS</dt>
  <dd>Linguagem que define o aspeto da página.</dd>
</dl>
```

## 7. Camadas (layers)

### 7.1. `<div>`

O `<div>` é uma **caixa** que agrupa outros elementos. Ocupa toda a largura disponível e começa numa nova linha. É muito usado para organizar a página com CSS.

### 7.2. `<span>`

O `<span>` agrupa **uma parte de texto** dentro de uma linha, sem a quebrar. Serve, por exemplo, para dar uma cor diferente a uma palavra.

```html
<div>
  <p>O preço é <span style="color: red;">10 €</span>.</p>
</div>
```

### 7.3. Estrutura melhorada (elementos semânticos)

O HTML5 trouxe elementos com **nomes que descrevem o seu conteúdo**. Funcionam como um `<div>`, mas ajudam os motores de busca e os leitores de ecrã a perceber a página:

| Elemento | Conteúdo |
| --- | --- |
| `<header>` | Cabeçalho da página ou de uma secção (logótipo, título) |
| `<nav>` | Menu de navegação |
| `<section>` | Secção temática da página |
| `<article>` | Conteúdo independente (uma notícia, uma publicação de blogue) |
| `<aside>` | Conteúdo lateral, relacionado mas secundário |
| `<footer>` | Rodapé (contactos, direitos de autor) |

Uma página completa fica assim:

```html
<body>
  <header>
    <h1>O meu blogue</h1>
    <nav>
      <a href="index.html">Início</a>
      <a href="sobre.html">Sobre</a>
    </nav>
  </header>

  <section>
    <article>
      <h2>A minha primeira publicação</h2>
      <p>Hoje comecei a aprender HTML!</p>
    </article>
  </section>

  <aside>
    <p>Publicações mais lidas</p>
  </aside>

  <footer>
    <p>© 2026 O meu blogue</p>
  </footer>
</body>
```

## 8. Comentar código

Os **comentários** são notas no código que o navegador não mostra. Servem para explicar o código ou desativar temporariamente uma parte:

```html
<!-- Isto é um comentário -->
<p>Este texto aparece na página.</p>
```

## Conclusão

Agora já conheces a estrutura base de uma página HTML e os elementos mais importantes: títulos, parágrafos, ligações, imagens, tabelas, formulários, listas e os elementos semânticos que organizam a página. Com eles consegues construir praticamente qualquer conteúdo. O passo seguinte é dar-lhe aspeto com **CSS**.

> **Dica:** a melhor forma de aprender é experimentar. Copia os exemplos para o teu editor, guarda o ficheiro com a extensão `.html` e abre-o no navegador para ver o resultado.
