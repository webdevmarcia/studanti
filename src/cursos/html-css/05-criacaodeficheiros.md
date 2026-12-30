---
titulo: Criação de ficheiros de estilos e seletores
---

Na aula anterior viste o que é o CSS e as suas propriedades mais comuns. Nesta aula vais aprofundar duas coisas: **onde** escrever o CSS e **como escolher** os elementos que queres estilizar, com os **seletores**.

## 1. Formas de adicionar estilos

### 1.1. Estilo em código – inline

O estilo escreve-se no atributo `style` da própria tag. Várias propriedades separam-se com ponto e vírgula:

```html
<p style="color: purple; font-size: 18px;">Parágrafo roxo.</p>
```

**Vantagem:** rápido para testar. **Desvantagem:** mistura o conteúdo com o aspeto e tem de ser repetido em cada elemento.

### 1.2. Estilo interno – internal

As regras escrevem-se dentro de `<style>`, no `<head>`, e aplicam-se a toda a página:

```html
<!DOCTYPE html>
<html lang="pt">
  <head>
    <meta charset="UTF-8">
    <title>Estilo interno</title>
    <style>
      body {
        background-color: #fdf6ec;
      }
      p {
        color: purple;
      }
    </style>
  </head>
  <body>
    <p>Todos os parágrafos desta página ficam roxos.</p>
  </body>
</html>
```

**Vantagem:** tudo num só ficheiro. **Desvantagem:** se o site tiver várias páginas, o CSS tem de ser copiado para cada uma.

### 1.3. Estilo externo – external

O CSS fica num ficheiro próprio, com a extensão `.css`. Para o criar:

1. No editor, cria um ficheiro novo e guarda-o como `estilos.css`, na mesma pasta do `index.html`.
2. Escreve as regras CSS (sem a tag `<style>`):

```css
body {
  background-color: #fdf6ec;
}

p {
  color: purple;
}
```

3. No `<head>` do HTML, liga o ficheiro com `<link>`:

```html
<head>
  <meta charset="UTF-8">
  <title>Estilo externo</title>
  <link rel="stylesheet" href="estilos.css">
</head>
```

O atributo `rel="stylesheet"` diz que o ficheiro é uma folha de estilos, e o `href` indica onde ele está. Se o CSS estiver numa pasta, indica o caminho: `href="css/estilos.css"`.

Uma organização comum para um site é:

```
o-meu-site/
├── index.html
├── contactos.html
├── css/
│   └── estilos.css
└── imagens/
    └── logo.png
```

> **Nota:** no ficheiro `.css` não se escrevem tags HTML. Se o estilo não estiver a funcionar, confirma que o nome e o caminho no `href` estão corretos, incluindo maiúsculas e minúsculas.

### 1.4. Múltiplas folhas de estilo

Uma página pode ligar **várias** folhas de estilo, e pode até juntar as três formas. Por exemplo, um ficheiro com o estilo geral do site e outro só com o estilo de uma página:

```html
<head>
  <link rel="stylesheet" href="css/geral.css">
  <link rel="stylesheet" href="css/contactos.css">
</head>
```

Quando duas regras com o mesmo seletor definem a mesma propriedade, **vence a que é lida em último lugar**. A ordem de prioridade fica assim:

| Prioridade | Forma |
| --- | --- |
| 1.ª (mais forte) | **Inline**, no atributo `style` |
| 2.ª | **Internal** ou **External**: vence o que estiver escrito mais abaixo no `<head>` |
| 3.ª (mais fraca) | Estilos padrão do navegador |

```css
/* geral.css */
h1 { color: navy; }

/* contactos.css (ligado depois) */
h1 { color: purple; }
```

Nesta página, os `<h1>` ficam **roxos**, porque o `contactos.css` é lido depois do `geral.css`.

## 2. Seletores

Os **seletores** indicam **a que elementos** se aplica uma regra CSS. Escolher bem o seletor é meio caminho andado para um CSS organizado.

### 2.1. Seletores simples

#### O seletor de elemento

Seleciona **todos** os elementos com aquela tag:

```css
h2 {
  color: teal;
}
```

#### O seletor de ID

Seleciona **o** elemento com um determinado `id`. Escreve-se com `#`:

```html
<div id="cabecalho">O meu site</div>
```

```css
#cabecalho {
  background-color: purple;
  color: white;
}
```

O `id` deve ser **único** na página: não pode haver dois elementos com o mesmo `id`.

#### O seletor de classe

Seleciona **todos** os elementos com uma determinada `class`. Escreve-se com `.`:

```html
<p class="aviso">Atenção: a loja fecha às 18h.</p>
<p>Texto normal.</p>
<p class="aviso">Atenção: hoje há promoções.</p>
```

```css
.aviso {
  color: red;
  font-weight: bold;
}
```

Um elemento pode ter **várias classes**, separadas por espaços, e é possível limitar a classe a um tipo de elemento:

```html
<p class="aviso grande">Aviso com letra grande.</p>
```

```css
.grande {
  font-size: 22px;
}

p.aviso {
  /* só os <p> com a classe "aviso" */
  border-left: 3px solid red;
}
```

#### O seletor universal

O asterisco (`*`) seleciona **todos os elementos** da página. É muito usado para "limpar" as margens que o navegador aplica por defeito:

```css
* {
  margin: 0;
  padding: 0;
}
```

#### O seletor de agrupamento

Quando vários seletores têm o mesmo estilo, juntam-se numa só regra, separados por **vírgulas**:

```css
h1, h2, h3 {
  font-family: Georgia, serif;
  color: navy;
}
```

| Seletor | Sintaxe | Seleciona |
| --- | --- | --- |
| Elemento | `p` | Todos os `<p>` |
| ID | `#cabecalho` | O elemento com `id="cabecalho"` |
| Classe | `.aviso` | Os elementos com `class="aviso"` |
| Universal | `*` | Todos os elementos |
| Agrupamento | `h1, h2` | Todos os `<h1>` e `<h2>` |

### 2.2. Pseudo-classes

As **pseudo-classes** selecionam elementos num **estado especial**: quando o rato passa por cima, quando um link já foi visitado, etc. Escrevem-se com **dois pontos** (`:`):

| Pseudo-classe | Quando se aplica |
| --- | --- |
| `:hover` | O rato está por cima do elemento |
| `:active` | O elemento está a ser clicado |
| `:focus` | O campo de formulário está selecionado |
| `:link` | Link ainda não visitado |
| `:visited` | Link já visitado |
| `:first-child` | O primeiro filho dentro do elemento "pai" |
| `:last-child` | O último filho dentro do elemento "pai" |
| `:nth-child(n)` | O filho na posição *n* (por exemplo, `:nth-child(2)` ou `:nth-child(even)` para os pares) |

```css
a {
  color: purple;
}

a:hover {
  color: orange;
  text-decoration: underline;
}

input:focus {
  border: 2px solid purple;
}

li:nth-child(even) {
  background-color: #f2eef9;
}
```

> **Dica:** nos links, respeita a ordem `:link`, `:visited`, `:hover`, `:active`. Fica fácil de lembrar com a frase **"LoVe HAte"**.

### 2.3. Pseudo-elementos

Os **pseudo-elementos** estilizam **uma parte** de um elemento, ou acrescentam conteúdo. Escrevem-se com **dois pares de dois pontos** (`::`):

| Pseudo-elemento | O que seleciona |
| --- | --- |
| `::first-letter` | A primeira letra do texto |
| `::first-line` | A primeira linha do texto |
| `::before` | Conteúdo acrescentado **antes** do elemento |
| `::after` | Conteúdo acrescentado **depois** do elemento |
| `::selection` | O texto selecionado com o rato |

```css
p::first-letter {
  font-size: 32px;
  color: purple;
}

.importante::before {
  content: "⚠ ";
}

::selection {
  background-color: yellow;
}
```

> **Nota:** o `::before` e o `::after` precisam sempre da propriedade `content`, mesmo que vazia (`content: "";`).

### 2.4. Herança e seletores de filhos

#### Herança

Algumas propriedades **passam de pais para filhos**. Se definires a cor e o tipo de letra no `body`, todos os elementos lá dentro ficam iguais, a não ser que tenham uma regra própria:

```css
body {
  font-family: Arial, sans-serif;
  color: #333;
}
```

Em geral, herdam-se as propriedades de **texto** (`color`, `font-family`, `font-size`, `line-height`…) e **não** se herdam as de **caixa** (`margin`, `padding`, `border`, `background`…).

#### Seletores de descendentes e de filhos

Permitem selecionar elementos conforme o sítio onde estão:

| Seletor | Sintaxe | Seleciona |
| --- | --- | --- |
| **Descendente** | `nav a` | Todos os `<a>` dentro de `<nav>`, a qualquer profundidade |
| **Filho direto** | `ul > li` | Só os `<li>` que estão **diretamente** dentro de `<ul>` |
| **Irmão seguinte** | `h2 + p` | O `<p>` que vem logo a seguir a um `<h2>` |
| **Irmãos seguintes** | `h2 ~ p` | Todos os `<p>` que vêm depois de um `<h2>`, no mesmo "pai" |

```html
<nav>
  <ul>
    <li><a href="index.html">Início</a></li>
    <li><a href="contactos.html">Contactos</a></li>
  </ul>
</nav>
```

```css
nav a {
  color: white;
  text-decoration: none;
}

nav > ul {
  background-color: purple;
  padding: 10px;
}

h2 + p {
  font-style: italic;
}
```

## Conclusão

O CSS pode ser escrito **inline**, **internamente** ou, de preferência, em **ficheiros externos**, e uma página pode juntar várias folhas de estilo. Quando há regras em conflito, vence a mais específica ou a lida em último lugar. Com os **seletores** (simples, pseudo-classes, pseudo-elementos e seletores de filhos) consegues escolher exatamente que elementos queres estilizar, sem precisar de mexer no HTML.

> **Experimenta:** cria um `index.html` com um menu `<nav>` e uma lista, liga-o a um `estilos.css` e usa `:hover` para mudar a cor dos links quando passas o rato por cima.
