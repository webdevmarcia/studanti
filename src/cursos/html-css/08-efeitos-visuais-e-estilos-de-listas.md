---
titulo: Efeitos visuais e estilos de listas
---

Já sabes estilizar textos, fundos e bordas. Nesta aula vais aprender a **agrupar** elementos com `<div>` e `<span>`, a controlar o que se vê e como cada caixa ocupa a página, e a dar um novo aspeto às **listas**.

## 1. Criação de elementos `<div>` e `<span>`

O `<div>` e o `<span>` são elementos **sem significado próprio**. Servem para agrupar conteúdo, para depois o estilizar com CSS:

| Elemento | Tipo | Usa-se para |
| --- | --- | --- |
| `<div>` | Bloco: começa numa nova linha e ocupa a largura toda | Agrupar vários elementos, como um cartão ou uma secção |
| `<span>` | Em linha: fica no meio do texto e só ocupa o espaço do conteúdo | Estilizar uma parte de um texto |

```html
<div class="cartao">
  <h2>Gelado artesanal</h2>
  <p>Hoje por apenas <span class="preco">2,50 €</span>!</p>
</div>
```

```css
.cartao {
  background-color: #f5f0fa;
  border: 1px solid purple;
  padding: 20px;
}

.preco {
  color: green;
  font-weight: bold;
}
```

O `<div>` cria a caixa à volta do título e do parágrafo. O `<span>` muda só o preço, sem partir a linha.

> **Nota:** se existir uma tag com significado para o que queres fazer, prefere-a: `<nav>` para um menu, `<header>` para um cabeçalho ou `<strong>` para texto importante. Usa `<div>` e `<span>` quando só precisas de estilo. E não coloques um `<div>` dentro de um `<span>` nem dentro de um `<p>`.

### 1.1. A propriedade max-width

Um `<div>` ocupa toda a largura disponível. Num ecrã grande, as linhas de texto ficam muito compridas e difíceis de ler. A propriedade `max-width` define uma **largura máxima**:

```css
.pagina {
  max-width: 800px;
  margin: 0 auto;
}
```

O `margin: 0 auto` divide o espaço que sobra pelos dois lados e **centra** a caixa.

Compara com a propriedade `width`:

| Regra | Ecrã de 1200px | Ecrã de 400px |
| --- | --- | --- |
| `width: 800px` | 800px | 800px: não cabe e obriga a deslizar para o lado |
| `max-width: 800px` | 800px | 400px: adapta-se ao ecrã |

Também é muito útil nas imagens, para nunca saírem da caixa onde estão:

```css
img {
  max-width: 100%;
  height: auto;
}
```

Existem ainda `min-width`, `max-height` e `min-height`, que definem a largura mínima, a altura máxima e a altura mínima.

## 2. Efeitos visuais

### 2.1. A propriedade overflow

Quando uma caixa tem altura fixa e o conteúdo não cabe, este **transborda** e fica por cima do que vem a seguir. A propriedade `overflow` define o que fazer nesse caso:

| Valor | Resultado |
| --- | --- |
| `visible` | O conteúdo sai da caixa e continua visível (padrão) |
| `hidden` | O que sai da caixa fica escondido |
| `scroll` | A caixa pode deslizar e reserva sempre lugar para as barras de deslocamento |
| `auto` | As barras de deslocamento só aparecem se forem necessárias |

```css
.mensagens {
  height: 150px;
  overflow: auto;
  border: 1px solid gray;
}
```

Na maioria dos casos, `auto` é melhor do que `scroll`, porque não mostra barras sem necessidade.

Podes controlar cada direção em separado, com `overflow-x` (horizontal) e `overflow-y` (vertical):

```css
.tabela-larga {
  overflow-x: auto;
}
```

> **Nota:** com `hidden`, o visitante não tem forma de ler o que ficou escondido. Não o uses em caixas com texto importante e altura fixa.

### 2.2. A propriedade clip

A propriedade `clip` **recorta** um elemento e mostra apenas um retângulo:

```css
.recorte {
  position: absolute;
  clip: rect(20px, 200px, 120px, 40px);
}
```

Os quatro valores são, por ordem: **cima**, **direita**, **baixo** e **esquerda**. Todos se medem a partir do canto **superior esquerdo** do elemento. Neste exemplo, vê-se a zona entre os 20px e os 120px na vertical, e entre os 40px e os 200px na horizontal.

A propriedade `clip` só funciona em elementos com `position: absolute` ou `position: fixed`.

> **Nota:** a propriedade `clip` está **obsoleta**. Ainda a podes encontrar em sites antigos, mas em páginas novas usa `clip-path`.

A propriedade `clip-path` funciona com qualquer `position` e permite várias formas:

| Valor | Forma |
| --- | --- |
| `inset(20px)` | Retângulo, com 20px cortados em cada lado |
| `circle(50%)` | Círculo |
| `ellipse(50% 30%)` | Elipse |
| `polygon(50% 0, 100% 100%, 0 100%)` | Triângulo; cada par de valores é um ponto |

```css
.foto-redonda {
  width: 200px;
  height: 200px;
  clip-path: circle(50%);
}
```

A parte cortada deixa de se ver, mas o elemento **continua a ocupar** o mesmo espaço na página.

### 2.3. A propriedade display

Cada elemento tem uma forma padrão de ocupar a página. A propriedade `display` permite mudá-la.

#### 2.3.1. Display – block

O elemento começa numa **nova linha** e ocupa toda a largura disponível. Aceita `width` e `height`. É o valor padrão de `<div>`, `<p>` e `<h1>`, entre outros.

```css
nav a {
  display: block;
  padding: 10px;
}
```

Aqui, os links de um menu ficam uns por baixo dos outros, e a linha inteira passa a ser clicável, e não só o texto.

#### 2.3.2. Display – inline

O elemento fica **na mesma linha** do texto e só ocupa o espaço do conteúdo. É o valor padrão de `<span>`, `<a>` e `<strong>`, entre outros.

```css
.menu li {
  display: inline;
}
```

Os elementos `inline` **ignoram** `width`, `height` e as margens de cima e de baixo.

#### 2.3.3. Display – none

O elemento **desaparece** e deixa de ocupar espaço, como se não existisse:

```css
.submenu {
  display: none;
}

.menu-item:hover .submenu {
  display: block;
}
```

Neste exemplo, o submenu está escondido e só aparece quando o rato passa por cima do item.

Não confundas com `visibility: hidden`:

| Regra | Vê-se? | Ocupa espaço? |
| --- | --- | --- |
| `display: none` | Não | Não |
| `visibility: hidden` | Não | Sim |

> **Nota:** nos telemóveis não há rato, por isso não dependas só do `:hover` para mostrar conteúdo importante. E nunca uses `display: none` para esconder dados secretos: continuam visíveis no código da página.

#### 2.3.4. Display – inline-block

Junta as vantagens dos dois: o elemento fica **na mesma linha** que os outros, mas aceita **largura, altura e margens** em todos os lados.

```css
.botao {
  display: inline-block;
  width: 140px;
  padding: 12px;
  margin: 10px;
  text-align: center;
  color: white;
  background-color: purple;
}
```

É ideal para links com aspeto de botão, etiquetas e pequenos cartões lado a lado.

| | `block` | `inline` | `inline-block` |
| --- | --- | --- | --- |
| Começa numa nova linha? | Sim | Não | Não |
| Largura por defeito | Toda a disponível | A do conteúdo | A do conteúdo |
| Aceita `width` e `height`? | Sim | Não | Sim |
| Aceita margem em cima e em baixo? | Sim | Não | Sim |

> **Dica:** entre dois elementos `inline-block` aparece um pequeno espaço, que vem da mudança de linha no HTML. Não é um erro da tua margem.

## 3. Estilos de listas

Por defeito, as listas `<ul>` têm pontos e as listas `<ol>` têm números. As propriedades `list-style` permitem mudar esses **marcadores**.

### 3.1. A propriedade list-style-type

Define o **tipo** de marcador:

| Valor | Marcador |
| --- | --- |
| `disc` | Círculo preenchido (padrão em `<ul>`) |
| `circle` | Círculo vazio |
| `square` | Quadrado |
| `decimal` | 1, 2, 3 (padrão em `<ol>`) |
| `decimal-leading-zero` | 01, 02, 03 |
| `lower-alpha` | a, b, c |
| `upper-alpha` | A, B, C |
| `lower-roman` | i, ii, iii |
| `upper-roman` | I, II, III |
| `none` | Sem marcador |

```html
<ul class="compras">
  <li>Pão</li>
  <li>Leite</li>
</ul>

<ol class="capitulos">
  <li>Introdução</li>
  <li>Desenvolvimento</li>
</ol>
```

```css
.compras {
  list-style-type: square;
}

.capitulos {
  list-style-type: upper-roman;
}
```

Também podes usar um texto ou um emoji, entre aspas:

```css
.tarefas {
  list-style-type: "✅ ";
}
```

> **Dica:** para mudar a cor ou o tamanho do marcador sem mexer no texto, usa o pseudo-elemento `::marker`: `li::marker { color: purple; }`.

### 3.2. A propriedade list-style-image

Usa uma **imagem** como marcador:

```css
.receitas {
  list-style-type: square;
  list-style-image: url("../imagens/folha.png");
}
```

Se a imagem não carregar, o navegador usa o marcador definido em `list-style-type`.

O tamanho da imagem não se consegue alterar com esta propriedade, por isso a imagem já deve ser pequena, com cerca de 16px. Para teres mais controlo, retira os marcadores e usa uma imagem de fundo:

```css
.receitas li {
  list-style-type: none;
  background: url("../imagens/folha.png") no-repeat left center / 16px;
  padding-left: 24px;
}
```

### 3.3. A propriedade list-style-position

Define se o marcador fica **fora** ou **dentro** da caixa do item:

| Valor | Resultado |
| --- | --- |
| `outside` | O marcador fica à esquerda do texto, e as linhas ficam todas alinhadas (padrão) |
| `inside` | O marcador faz parte do texto, e a segunda linha começa por baixo dele |

```css
.dentro {
  list-style-position: inside;
}
```

A diferença nota-se mais quando os itens têm **várias linhas**, ou quando têm cor de fundo: com `inside`, o marcador fica dentro da cor.

### 3.4. Shorthand list

A propriedade `list-style` é a forma abreviada (*shorthand*) e junta o tipo, a posição e a imagem:

```css
.receitas {
  list-style: square inside url("../imagens/folha.png");
}
```

É o mesmo que escrever:

```css
.receitas {
  list-style-type: square;
  list-style-position: inside;
  list-style-image: url("../imagens/folha.png");
}
```

Podes escrever os valores por qualquer ordem e omitir os que não precisas. Os omitidos voltam ao valor padrão.

O uso mais comum é retirar os marcadores, para transformar uma lista num menu:

```css
.menu {
  list-style: none;
  margin: 0;
  padding: 0;
}
```

O `padding: 0` também é preciso, porque o navegador reserva um espaço à esquerda para os marcadores.

## Exemplo completo

Um menu horizontal feito com uma lista, uma página centrada e uma caixa com deslocamento:

```html
<nav>
  <ul class="menu">
    <li><a href="#">Início</a></li>
    <li><a href="#">Receitas</a></li>
    <li><a href="#">Contactos</a></li>
  </ul>
</nav>

<div class="pagina">
  <h1>Bolo de <span class="destaque">laranja</span></h1>

  <h2>Ingredientes</h2>
  <ul class="ingredientes">
    <li>4 ovos</li>
    <li>200 g de açúcar</li>
    <li>200 g de farinha</li>
    <li>Sumo de 2 laranjas</li>
    <li>100 ml de óleo</li>
    <li>1 colher de chá de fermento</li>
  </ul>

  <h2>Preparação</h2>
  <ol class="passos">
    <li>Bate os ovos com o açúcar.</li>
    <li>Junta o sumo, o óleo, a farinha e o fermento.</li>
    <li>Leva ao forno a 180 °C durante cerca de 40 minutos.</li>
  </ol>
</div>
```

```css
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

.menu {
  list-style: none;
  margin: 0;
  padding: 10px;
  background-color: purple;
  text-align: center;
}

.menu li {
  display: inline-block;
}

.menu a {
  display: block;
  padding: 10px 20px;
  color: white;
  text-decoration: none;
}

.menu a:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.pagina {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.destaque {
  color: darkorange;
}

.ingredientes {
  height: 100px;
  overflow: auto;
  border: 1px solid #cccccc;
  list-style: square inside;
  padding: 10px;
}

.passos {
  list-style-type: upper-roman;
}
```

## Conclusão

| Propriedade | Para que serve |
| --- | --- |
| `max-width` | Largura máxima |
| `overflow` | O que fazer ao conteúdo que não cabe |
| `clip` | Recorte retangular (obsoleta) |
| `clip-path` | Recorte em várias formas |
| `display` | Forma como o elemento ocupa a página |
| `list-style-type` | Tipo de marcador |
| `list-style-image` | Imagem como marcador |
| `list-style-position` | Marcador dentro ou fora do item |
| `list-style` | Forma abreviada das listas |

O `<div>` e o `<span>` agrupam conteúdo, o `display` decide como cada caixa ocupa a página e as propriedades `list-style` transformam uma lista simples num menu ou numa lista com marcadores à tua escolha.

> **Experimenta:** copia o exemplo completo para um `index.html` e um `estilos.css`. Depois, muda o `display` dos `li` do menu para `block` e vê a diferença, troca o marcador dos ingredientes por um emoji e experimenta `overflow: hidden` na lista.
