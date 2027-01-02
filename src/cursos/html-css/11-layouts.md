---
titulo: Layouts
---

Já sabes estilizar cada elemento de uma página. Falta juntar as peças: decidir onde fica o cabeçalho, o menu, o conteúdo e o rodapé. A essa organização chama-se **layout**. Nesta aula vais conhecer a estrutura de um website e quatro técnicas para a construir.

## 1. Estrutura de um website

A maioria dos sites divide-se em zonas parecidas:

```
┌──────────────────────────────────────┐
│              Cabeçalho               │
├──────────────────────────────────────┤
│          Menu de navegação           │
├────────────────────────┬─────────────┤
│                        │             │
│   Conteúdo principal   │    Barra    │
│                        │   lateral   │
│                        │             │
├────────────────────────┴─────────────┤
│                Rodapé                │
└──────────────────────────────────────┘
```

| Zona | O que costuma ter |
| --- | --- |
| **Cabeçalho** | Logótipo e nome do site |
| **Menu** | Links para as páginas principais |
| **Conteúdo principal** | O assunto da página |
| **Barra lateral** | Informação complementar, como artigos relacionados |
| **Rodapé** | Contactos, direitos de autor e links legais |

No telemóvel, não há espaço para colunas: as zonas ficam normalmente **umas por baixo das outras**.

> **Dica:** antes de escreveres código, desenha as zonas em papel. É mais fácil decidir o layout num esboço do que no CSS.

### 1.1. Elementos de layout HTML

O HTML tem elementos próprios para cada zona, chamados **elementos semânticos**, porque o nome diz o que contêm:

| Elemento | Para que serve |
| --- | --- |
| `<header>` | Cabeçalho da página ou de uma secção |
| `<nav>` | Links de navegação |
| `<main>` | Conteúdo principal; só deve haver um visível por página |
| `<section>` | Secção com um tema, normalmente com título |
| `<article>` | Conteúdo independente, como uma notícia |
| `<aside>` | Conteúdo complementar, como uma barra lateral |
| `<footer>` | Rodapé da página ou de uma secção |

```html
<body>
  <header>
    <h1>Blogue de Viagens</h1>
  </header>

  <nav>
    <a href="#">Início</a>
    <a href="#">Destinos</a>
    <a href="#">Contactos</a>
  </nav>

  <div class="conteudo">
    <main>
      <article>
        <h2>Três dias nos Açores</h2>
        <p>Lagoas, trilhos e muita chuva miudinha.</p>
      </article>
    </main>

    <aside>
      <h2>Mais lidos</h2>
      <p>Um fim de semana no Porto</p>
    </aside>
  </div>

  <footer>
    <p>&copy; 2027 Blogue de Viagens</p>
  </footer>
</body>
```

Estes elementos ajudam os motores de busca e os leitores de ecrã a perceber a página, mas **não criam o layout**. Sem CSS, aparecem todos uns por baixo dos outros, como um `<div>`. O `<div class="conteudo">` serve só para agrupar as duas zonas que vão ficar lado a lado.

## 2. Técnicas de layout

Há quatro formas comuns de colocar elementos lado a lado:

| Técnica | Ideal para |
| --- | --- |
| **Framework CSS** | Construir depressa, com estilos já prontos |
| **Float** | Texto à volta de imagens e sites antigos |
| **Flexbox** | Organizar elementos numa linha **ou** numa coluna |
| **Grid** | Organizar elementos em linhas **e** colunas |

Nos exemplos seguintes, esta regra está sempre no início do ficheiro CSS, para a largura incluir o `padding` e a borda:

```css
*, *::before, *::after {
  box-sizing: border-box;
}
```

### 2.1. Framework CSS

Uma **framework CSS** é um conjunto de estilos já escritos. Em vez de criares as regras, usas as **classes** que ela oferece. Duas das mais conhecidas são o [Bootstrap](https://getbootstrap.com) e o [Tailwind CSS](https://tailwindcss.com).

Para experimentar o Bootstrap, liga-o no `<head>`:

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css">
</head>
```

O Bootstrap divide cada linha em **12 colunas**. As classes dizem quantas ocupa cada zona:

```html
<div class="container">
  <div class="row">
    <main class="col-md-8">Conteúdo principal</main>
    <aside class="col-md-4">Barra lateral</aside>
  </div>
</div>
```

O `<main>` ocupa 8 colunas e o `<aside>` ocupa 4, num total de 12. O `md` indica que só ficam lado a lado a partir de 768px de largura. Em ecrãs mais pequenos, ficam empilhados.

| Vantagens | Desvantagens |
| --- | --- |
| Rápido de usar | É preciso aprender as classes |
| Já se adapta ao telemóvel | Carrega estilos que podes não usar |
| Botões, menus e formulários prontos | Sites com um aspeto parecido |

> **Nota:** aprende primeiro as bases do CSS. As frameworks usam Flexbox e Grid por dentro, e é muito mais fácil corrigir um problema quando percebes o que está a acontecer.

### 2.2. CSS Float

Já conheces o `float` da aula de estilos de posição. Antes de existirem o Flexbox e o Grid, era com ele que se criavam as colunas:

```css
main {
  float: left;
  width: 70%;
  padding: 20px;
}

aside {
  float: left;
  width: 30%;
  padding: 20px;
}

footer {
  clear: both;
}
```

- As larguras somam **100%**. Se passarem, a segunda coluna cai para baixo da primeira.
- O `clear: both` obriga o rodapé a começar por baixo das duas colunas.

Esta técnica tem **limitações**:

- As colunas não ficam com a mesma altura.
- Não há uma forma simples de centrar na vertical.
- É preciso fazer contas às larguras e às margens.

> **Nota:** é útil reconheceres esta técnica em sites antigos. Em páginas novas, usa Flexbox ou Grid e deixa o `float` para o texto à volta de imagens.

### 2.3. CSS Flexbox

O **Flexbox** organiza os elementos numa **linha** ou numa **coluna**. Basta aplicar `display: flex` ao elemento "pai", chamado **contentor**. Os "filhos" diretos passam a ser os **itens**:

```html
<div class="contentor">
  <div>1</div>
  <div>2</div>
  <div>3</div>
</div>
```

```css
.contentor {
  display: flex;
}
```

Os três itens ficam logo lado a lado, e com a mesma altura.

#### Os dois eixos

O Flexbox trabalha com dois eixos. O **principal** segue a direção dos itens, e o **secundário** é perpendicular a ele. A direção escolhe-se com `flex-direction`:

| Valor | Direção dos itens |
| --- | --- |
| `row` | Em linha, da esquerda para a direita (padrão) |
| `row-reverse` | Em linha, pela ordem inversa |
| `column` | Em coluna, de cima para baixo |
| `column-reverse` | Em coluna, pela ordem inversa |

#### Propriedades do contentor

| Propriedade | O que faz | Valores comuns |
| --- | --- | --- |
| `justify-content` | Alinha no eixo **principal** | `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly` |
| `align-items` | Alinha no eixo **secundário** | `stretch`, `flex-start`, `center`, `flex-end` |
| `flex-wrap` | Deixa passar para a linha seguinte | `nowrap` (padrão), `wrap` |
| `gap` | Espaço **entre** os itens | `20px` |

Os valores com `space` distribuem o espaço livre:

```
flex-start      [1][2][3]               
center                 [1][2][3]        
space-between   [1]       [2]        [3]
space-evenly       [1]    [2]    [3]    
```

Um menu com o logótipo à esquerda e os links à direita fica assim:

```css
.topo {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
}
```

E para centrar um elemento na horizontal **e** na vertical:

```css
.destaque {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
}
```

> **Nota:** com `flex-direction: column`, os eixos trocam. O `justify-content` passa a alinhar na vertical e o `align-items` na horizontal.

#### Propriedades dos itens

| Propriedade | O que faz |
| --- | --- |
| `flex-grow` | Quanto cresce para ocupar o espaço livre (padrão: `0`) |
| `flex-shrink` | Quanto encolhe quando falta espaço (padrão: `1`) |
| `flex-basis` | Tamanho inicial, antes de crescer ou encolher |
| `flex` | Forma abreviada das três anteriores |
| `align-self` | Alinhamento de um só item no eixo secundário |
| `order` | Posição do item (padrão: `0`) |

Para criar o layout com uma barra lateral:

```css
.conteudo {
  display: flex;
  gap: 20px;
}

main {
  flex: 1;
}

aside {
  flex: 0 0 250px;
}
```

O `flex: 1` diz ao `<main>` para ocupar todo o espaço livre. O `flex: 0 0 250px` mantém o `<aside>` com 250px: não cresce nem encolhe.

Para cartões que passam para a linha seguinte quando não cabem:

```css
.cartoes {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.cartao {
  flex: 1 1 200px;
}
```

Cada cartão parte de 200px e cresce para preencher a linha.

> **Nota:** a `order` muda só o que se **vê**. Quem usa um leitor de ecrã ou o teclado continua a seguir a ordem do HTML, por isso escreve o HTML já na ordem certa.

### 2.4. CSS Grid

O **Grid** organiza os elementos numa **grelha**, com linhas e colunas ao mesmo tempo. Aplica-se `display: grid` ao contentor e definem-se as colunas:

```css
.galeria {
  display: grid;
  grid-template-columns: 200px 200px 200px;
  gap: 20px;
}
```

Esta grelha tem três colunas de 200px. Os itens preenchem-na por ordem e, quando uma linha acaba, começa outra.

#### A unidade fr

A unidade `fr` representa uma **fração** do espaço livre:

| Regra | Resultado |
| --- | --- |
| `1fr 1fr` | Duas colunas iguais |
| `2fr 1fr` | A primeira tem o dobro da largura da segunda |
| `1fr 250px` | A segunda tem 250px e a primeira ocupa o resto |
| `repeat(4, 1fr)` | Quatro colunas iguais |

Ao contrário das percentagens, o `fr` já desconta o `gap`, por isso não precisas de fazer contas.

As linhas ajustam-se ao conteúdo. Para definir a altura, usa `grid-template-rows`:

```css
.pagina {
  display: grid;
  grid-template-rows: 80px 1fr 60px;
  min-height: 100vh;
}
```

Aqui, o cabeçalho tem 80px, o rodapé tem 60px e o conteúdo ocupa o resto do ecrã. O rodapé fica sempre em baixo, mesmo com pouco texto.

#### Ocupar várias colunas ou linhas

Um item pode ocupar mais do que uma célula. Os números são as **linhas divisórias** da grelha, a contar de 1:

```css
.foto-grande {
  grid-column: 1 / 3;
  grid-row: span 2;
}
```

O `1 / 3` vai da primeira à terceira linha divisória, ou seja, ocupa **duas** colunas. O `span 2` significa "ocupa duas linhas", seja qual for o ponto de partida.

#### Áreas com nome

Com `grid-template-areas`, "desenhas" o layout com palavras:

```css
.pagina {
  display: grid;
  grid-template-columns: 1fr 250px;
  grid-template-areas:
    "topo   topo"
    "menu   menu"
    "texto  lateral"
    "rodape rodape";
  gap: 20px;
}

header { grid-area: topo; }
nav    { grid-area: menu; }
main   { grid-area: texto; }
aside  { grid-area: lateral; }
footer { grid-area: rodape; }
```

Cada linha entre aspas é uma linha da grelha, e cada palavra é uma coluna. Um nome repetido ocupa várias células.

> **Nota:** o `grid-area` só funciona nos "filhos" **diretos** do contentor. Aqui, o `<main>` e o `<aside>` têm de estar logo dentro de `.pagina`, sem o `<div class="conteudo">` à volta.

#### Colunas que se adaptam ao ecrã

Esta linha cria tantas colunas quantas couberem, cada uma com pelo menos 200px:

```css
.cartoes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}
```

Num ecrã largo podem aparecer cinco colunas, e num telemóvel, uma só.

#### Flexbox ou Grid?

| | Flexbox | Grid |
| --- | --- | --- |
| Organiza em | Uma direção: linha **ou** coluna | Duas direções: linhas **e** colunas |
| O tamanho depende sobretudo | Do conteúdo | Da grelha que definiste |
| Exemplos | Menus, botões, centrar um elemento | Página inteira, galerias |

Não tens de escolher só um. É habitual usar **Grid** para a página e **Flexbox** dentro de cada zona.

## Exemplo completo

Uma página com Grid para a estrutura e Flexbox para o menu, que se adapta ao telemóvel:

```html
<!DOCTYPE html>
<html lang="pt">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Blogue de Viagens</title>
    <link rel="stylesheet" href="estilos.css">
  </head>
  <body>
    <div class="pagina">
      <header>
        <h1>Blogue de Viagens</h1>
      </header>

      <nav>
        <a href="#">Início</a>
        <a href="#">Destinos</a>
        <a href="#">Contactos</a>
      </nav>

      <main>
        <h2>Últimos artigos</h2>
        <div class="cartoes">
          <article>Três dias nos Açores</article>
          <article>Um fim de semana no Porto</article>
          <article>O Alentejo na primavera</article>
        </div>
      </main>

      <aside>
        <h2>Sobre mim</h2>
        <p>Chamo-me Ana e escrevo sobre viagens em Portugal.</p>
      </aside>

      <footer>&copy; 2027 Blogue de Viagens</footer>
    </div>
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
  line-height: 1.5;
}

.pagina {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-areas:
    "topo"
    "menu"
    "texto"
    "lateral"
    "rodape";
}

header {
  grid-area: topo;
  padding: 20px;
  color: white;
  background-color: purple;
}

nav {
  grid-area: menu;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  padding: 12px;
  background-color: #e8dff0;
}

main {
  grid-area: texto;
  padding: 20px;
}

aside {
  grid-area: lateral;
  padding: 20px;
  background-color: #f5f0fa;
}

footer {
  grid-area: rodape;
  padding: 20px;
  text-align: center;
  color: white;
  background-color: #333333;
}

.cartoes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}

.cartoes article {
  padding: 20px;
  border: 1px solid #cccccc;
  border-radius: 8px;
}

@media (min-width: 768px) {
  .pagina {
    grid-template-columns: 1fr 250px;
    grid-template-areas:
      "topo   topo"
      "menu   menu"
      "texto  lateral"
      "rodape rodape";
  }
}
```

A regra `@media (min-width: 768px)` só se aplica em ecrãs com **768px ou mais** de largura. Primeiro, define-se uma coluna para o telemóvel; depois, acrescenta-se a segunda quando há espaço. A tag `<meta name="viewport">` é necessária para o telemóvel usar a sua largura real.

## Conclusão

| Propriedade | Para que serve |
| --- | --- |
| `display: flex` | Ativar o Flexbox |
| `flex-direction` | Direção dos itens |
| `justify-content` | Alinhar no eixo principal |
| `align-items` | Alinhar no eixo secundário |
| `flex-wrap` | Passar para a linha seguinte |
| `flex` | Crescimento, redução e tamanho do item |
| `display: grid` | Ativar o Grid |
| `grid-template-columns` | Colunas da grelha |
| `grid-template-rows` | Linhas da grelha |
| `grid-template-areas` | Desenhar o layout com nomes |
| `grid-column`, `grid-row` | Células que o item ocupa |
| `gap` | Espaço entre os itens |

Os elementos semânticos dão **significado** à página, e o CSS dá-lhe a **forma**. Usa Flexbox para alinhar elementos numa direção e Grid para a estrutura em linhas e colunas.

> **Experimenta:** copia o exemplo completo e muda a largura da janela do navegador, para veres a barra lateral mudar de sítio. Depois, passa a barra lateral para a esquerda, alterando só as colunas e as áreas da grelha, e acrescenta mais três artigos.
