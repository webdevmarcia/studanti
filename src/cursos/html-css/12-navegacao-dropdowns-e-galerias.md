---
titulo: Barras de navegação, dropdowns e galerias
---

Na aula anterior aprendeste a organizar uma página com Flexbox e Grid. Agora vais usar essas técnicas para construir três componentes que aparecem em quase todos os sites: **barras de navegação**, **menus dropdown** e **galerias de imagens**.

## 1. Barras de navegação

Uma barra de navegação é, no fundo, uma **lista de links**. Por isso, em HTML, escreve-se com `<nav>`, `<ul>` e `<li>`:

```html
<nav class="barra">
  <ul>
    <li><a href="index.html">Início</a></li>
    <li><a href="produtos.html">Produtos</a></li>
    <li><a href="sobre.html">Sobre nós</a></li>
    <li><a href="contactos.html">Contactos</a></li>
  </ul>
</nav>
```

O primeiro passo é retirar o aspeto de lista:

```css
.barra ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
```

A partir daqui, a barra pode ser vertical ou horizontal.

### Barra vertical

Os itens de uma lista já ficam uns por baixo dos outros. Falta dar largura à barra e transformar cada link num **bloco**:

```css
.barra {
  width: 200px;
  background-color: #f5f0fa;
}

.barra a {
  display: block;
  padding: 12px 16px;
  color: #333333;
  text-decoration: none;
}

.barra a:hover {
  color: white;
  background-color: purple;
}
```

Com `display: block`, a linha inteira é clicável, e não só o texto.

### Barra horizontal

Para colocar os itens lado a lado, aplica Flexbox à lista:

```css
.barra {
  background-color: #333333;
}

.barra ul {
  display: flex;
  flex-wrap: wrap;
  list-style: none;
  margin: 0;
  padding: 0;
}

.barra a {
  display: block;
  padding: 16px 20px;
  color: white;
  text-decoration: none;
}

.barra a:hover {
  background-color: #555555;
}
```

O `flex-wrap: wrap` deixa os links passarem para a linha seguinte em ecrãs pequenos.

> **Nota:** em sites antigos, vais encontrar barras feitas com `float: left` ou `display: inline` nos `<li>`. O resultado é parecido, mas o Flexbox é mais simples de alinhar.

### Barra sempre visível

Para a barra ficar no topo quando a página desliza, usa o `sticky`, que viste na aula de estilos de posição:

```css
.barra {
  position: sticky;
  top: 0;
  z-index: 10;
}
```

### 1.1. A classe "active" em barras de navegação

O visitante deve perceber **em que página está**. Para isso, destaca-se o link da página atual com uma classe, a que é habitual chamar `active`:

```html
<ul>
  <li><a href="index.html">Início</a></li>
  <li><a class="active" href="produtos.html" aria-current="page">Produtos</a></li>
  <li><a href="contactos.html">Contactos</a></li>
</ul>
```

```css
.barra a:hover {
  background-color: #555555;
}

.barra a.active {
  background-color: purple;
  font-weight: bold;
}
```

- Em cada página, a classe fica num link diferente: em `contactos.html`, passa para o link "Contactos".
- A regra `.active` vem **depois** do `:hover`. Como têm a mesma especificidade, vence a última, e o link atual mantém a cor quando o rato passa por cima.
- O `aria-current="page"` dá a mesma informação a quem usa um leitor de ecrã.

> **Nota:** não confundas a **classe** `.active` com a **pseudo-classe** `:active`. A classe é escrita por ti no HTML. A pseudo-classe aplica-se sozinha, só enquanto o elemento está a ser clicado.

### 1.2. Alinhamento de elementos isolados em barras de navegação

É comum ter quase todos os links à esquerda e **um só à direita**, como "Entrar" ou "Carrinho". Com Flexbox, basta dar a esse item uma margem automática:

```html
<ul>
  <li><a href="index.html">Início</a></li>
  <li><a href="produtos.html">Produtos</a></li>
  <li class="direita"><a href="entrar.html">Entrar</a></li>
</ul>
```

```css
.barra .direita {
  margin-left: auto;
}
```

O `margin-left: auto` ocupa todo o espaço livre à esquerda do item e empurra-o para a direita. Os itens que vierem **depois** dele também vão para a direita.

| Objetivo | Solução |
| --- | --- |
| Um item à direita | `margin-left: auto` nesse item |
| Todos ao centro | `justify-content: center` na lista |
| Todos à direita | `justify-content: flex-end` na lista |
| Espalhados pela barra | `justify-content: space-between` na lista |

## 2. "Dropdowns"

Um **dropdown** é uma caixa que está escondida e aparece quando o visitante interage com um elemento. Serve para mostrar mais opções sem encher a página.

### 2.1. Dropdown básico

Precisa de três partes: um **contentor**, o **elemento visível** e o **conteúdo escondido**:

```html
<div class="dropdown">
  <button type="button">Horário</button>
  <div class="dropdown-conteudo">
    <p>Segunda a sexta: 9h às 18h</p>
    <p>Sábado: 9h às 13h</p>
  </div>
</div>
```

```css
.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-conteudo {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 20;
  min-width: 240px;
  padding: 12px 16px;
  background-color: white;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

.dropdown:hover .dropdown-conteudo,
.dropdown:focus-within .dropdown-conteudo {
  display: block;
}
```

| Regra | Para que serve |
| --- | --- |
| `position: relative` | Faz do contentor a referência para a posição do conteúdo |
| `display: none` | Esconde o conteúdo |
| `position: absolute` | Põe o conteúdo por cima da página, sem empurrar o resto |
| `top: 100%` | Coloca-o logo por baixo do botão |
| `z-index` | Mantém-no à frente dos outros elementos |
| `:hover` | Mostra-o quando o rato está sobre o contentor |
| `:focus-within` | Mostra-o quando um elemento lá dentro está selecionado com o teclado |

O `:hover` está no **contentor**, e não no botão. Assim, o conteúdo continua aberto quando o rato passa do botão para a caixa.

> **Dica:** não deixes espaço com `margin` entre o botão e o conteúdo. Ao atravessá-lo, o rato sai do contentor e a caixa fecha-se.

### 2.2. Menus "dropdown"

Num menu dropdown, o conteúdo escondido é uma **lista de links**, dentro da própria barra de navegação:

```html
<nav class="barra">
  <ul>
    <li><a href="index.html">Início</a></li>
    <li class="dropdown">
      <button type="button">Produtos</button>
      <ul class="submenu">
        <li><a href="mochilas.html">Mochilas</a></li>
        <li><a href="malas.html">Malas</a></li>
        <li><a href="acessorios.html">Acessórios</a></li>
      </ul>
    </li>
    <li><a href="contactos.html">Contactos</a></li>
  </ul>
</nav>
```

Há agora uma lista **dentro** de outra. Para o Flexbox só afetar a primeira, usa o seletor de filho direto, `>`:

```css
.barra {
  background-color: #333333;
}

.barra ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.barra > ul {
  display: flex;
  flex-wrap: wrap;
}

.barra a,
.barra button {
  display: block;
  padding: 16px 20px;
  color: white;
  background-color: transparent;
  border: none;
  font: inherit;
  text-decoration: none;
  cursor: pointer;
}

.barra a:hover,
.barra button:hover {
  background-color: #555555;
}

.dropdown {
  position: relative;
}

.barra .submenu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 20;
  min-width: 180px;
  background-color: white;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

.barra .dropdown:hover .submenu,
.barra .dropdown:focus-within .submenu {
  display: block;
}

.barra .submenu a {
  color: #333333;
}

.barra .submenu a:hover {
  background-color: #e8dff0;
}
```

O `font: inherit` faz o botão usar a mesma letra dos links, porque os botões têm um estilo próprio do navegador.

Se o menu estiver encostado à direita do ecrã, pode sair da página. Nesse caso, troca `left: 0` por `right: 0`.

> **Nota:** não uses `overflow: hidden` na barra, porque corta o submenu. É uma das causas mais comuns de um dropdown que "não aparece".

#### E no telemóvel?

Os ecrãs táteis não têm rato, e o `:hover` nem sempre funciona bem. Uma alternativa só com HTML são os elementos `<details>` e `<summary>`, que abrem e fecham com um **toque**:

```html
<details>
  <summary>Produtos</summary>
  <ul>
    <li><a href="mochilas.html">Mochilas</a></li>
    <li><a href="malas.html">Malas</a></li>
  </ul>
</details>
```

Os menus mais completos, que também fecham ao clicar fora, usam **JavaScript**.

## 3. Galerias de imagens

Uma galeria mostra várias imagens **organizadas numa grelha**. Cada imagem pode ter uma legenda, com `<figure>` e `<figcaption>`:

```html
<div class="galeria">
  <figure>
    <a href="imagens/porto-grande.jpg">
      <img src="imagens/porto.jpg" alt="Ponte Luís I sobre o rio Douro, no Porto">
    </a>
    <figcaption>Porto</figcaption>
  </figure>

  <figure>
    <a href="imagens/sintra-grande.jpg">
      <img src="imagens/sintra.jpg" alt="Palácio da Pena entre as árvores, em Sintra">
    </a>
    <figcaption>Sintra</figcaption>
  </figure>

  <figure>
    <a href="imagens/lagos-grande.jpg">
      <img src="imagens/lagos.jpg" alt="Falésias douradas junto ao mar, em Lagos">
    </a>
    <figcaption>Lagos</figcaption>
  </figure>
</div>
```

```css
.galeria {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.galeria figure {
  margin: 0;
  border: 1px solid #cccccc;
  border-radius: 8px;
  overflow: hidden;
}

.galeria img {
  display: block;
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.galeria figcaption {
  padding: 10px;
  text-align: center;
}
```

- O `repeat(auto-fill, minmax(200px, 1fr))` cria as colunas que couberem no ecrã, sem ser preciso `@media`.
- Com a mesma altura e `object-fit: cover`, as imagens ficam **alinhadas** e não se deformam, mesmo que tenham tamanhos diferentes.
- O `margin: 0` retira a margem que o navegador dá ao `<figure>`.
- O `display: block` elimina o pequeno espaço que aparece por baixo das imagens.

> **Nota:** o `auto-fill` e o `auto-fit`, que viste na aula de layouts, só diferem quando há **poucos itens**. O `auto-fill` guarda o lugar das colunas vazias; o `auto-fit` estica os itens para ocupar a linha toda.

### Efeito ao passar o rato

Para aumentar ligeiramente a imagem, usa `transform: scale()`:

```css
.galeria img {
  transition: transform 0.3s;
}

.galeria a:hover img,
.galeria a:focus-visible img {
  transform: scale(1.08);
}
```

O `scale(1.08)` aumenta a imagem em 8%. Como o `<figure>` tem `overflow: hidden`, ela cresce **dentro** da moldura, sem tapar as outras.

## Exemplo completo

Uma página com uma barra de navegação, um menu dropdown e uma galeria. As imagens foram substituídas por caixas de cor, para funcionar sem ficheiros:

```html
<!DOCTYPE html>
<html lang="pt">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Viagens por Portugal</title>
    <link rel="stylesheet" href="estilos.css">
  </head>
  <body>
    <nav class="barra">
      <ul>
        <li><a class="active" href="#" aria-current="page">Início</a></li>
        <li class="dropdown">
          <button type="button">Destinos</button>
          <ul class="submenu">
            <li><a href="#">Norte</a></li>
            <li><a href="#">Centro</a></li>
            <li><a href="#">Sul</a></li>
          </ul>
        </li>
        <li class="direita"><a href="#">Contactos</a></li>
      </ul>
    </nav>

    <main>
      <h1>Destinos em destaque</h1>
      <div class="galeria">
        <figure>
          <div class="imagem azul"></div>
          <figcaption>Porto</figcaption>
        </figure>
        <figure>
          <div class="imagem verde"></div>
          <figcaption>Sintra</figcaption>
        </figure>
        <figure>
          <div class="imagem laranja"></div>
          <figcaption>Lagos</figcaption>
        </figure>
      </div>
    </main>
  </body>
</html>
```

```css
*, *::before, *::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
}

/* Barra de navegação */
.barra {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: #333333;
}

.barra ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.barra > ul {
  display: flex;
  flex-wrap: wrap;
}

.barra a,
.barra button {
  display: block;
  padding: 16px 20px;
  color: white;
  background-color: transparent;
  border: none;
  font: inherit;
  text-decoration: none;
  cursor: pointer;
}

.barra a:hover,
.barra button:hover {
  background-color: #555555;
}

.barra a.active {
  background-color: purple;
}

.barra .direita {
  margin-left: auto;
}

/* Menu dropdown */
.dropdown {
  position: relative;
}

.barra .submenu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 180px;
  background-color: white;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

.barra .dropdown:hover .submenu,
.barra .dropdown:focus-within .submenu {
  display: block;
}

.barra .submenu a {
  color: #333333;
}

.barra .submenu a:hover {
  background-color: #e8dff0;
}

/* Galeria */
main {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

.galeria {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.galeria figure {
  margin: 0;
  border: 1px solid #cccccc;
  border-radius: 8px;
  overflow: hidden;
}

.imagem {
  height: 180px;
  transition: transform 0.3s;
}

.galeria figure:hover .imagem {
  transform: scale(1.08);
}

.azul { background-image: linear-gradient(navy, skyblue); }
.verde { background-image: linear-gradient(darkgreen, lightgreen); }
.laranja { background-image: linear-gradient(tomato, gold); }

.galeria figcaption {
  position: relative;
  padding: 10px;
  text-align: center;
  background-color: white;
}
```

O `position: relative` na legenda mantém-na **à frente** da imagem quando esta aumenta.

## Conclusão

| Componente | Técnicas principais |
| --- | --- |
| **Barra vertical** | `list-style: none` e links com `display: block` |
| **Barra horizontal** | `display: flex` na lista |
| **Página atual** | Classe `active` e `aria-current="page"` |
| **Item isolado à direita** | `margin-left: auto` |
| **Dropdown** | `position: relative` e `absolute`, `display: none`, `:hover` e `:focus-within` |
| **Galeria** | `display: grid`, `object-fit: cover` e `figure` |

Estes componentes não precisaram de quase nenhuma propriedade nova: são combinações do que já aprendeste. É assim que se constroem as partes mais complexas de um site.

> **Experimenta:** copia o exemplo completo e acrescenta um segundo menu dropdown à barra. Depois, troca as caixas de cor por fotografias tuas, com `<img>` e `alt`, e muda os `200px` da galeria para veres como o número de colunas se altera.
