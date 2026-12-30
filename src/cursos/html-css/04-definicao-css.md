---
titulo: Definição de estilos CSS
---

Já sabes construir a estrutura de uma página com HTML. Agora chegou a hora de lhe dar **cor, forma e estilo**. Nesta aula vamos rever o que é o **CSS**, como ligá-lo ao HTML e quais são as propriedades mais usadas.

## 1. O que é CSS?

O **CSS** (*Cascading Style Sheets*, em português **Folhas de Estilo em Cascata**) é a linguagem que define o **aspeto** de uma página web: cores, tipos de letra, tamanhos, espaçamentos, posições, etc.

| Sem CSS | Com CSS |
| --- | --- |
| Texto preto sobre fundo branco | Cores à escolha |
| Letra padrão do navegador | Qualquer tipo de letra |
| Elementos uns por baixo dos outros | Colunas, menus, grelhas… |
| Igual em todos os ecrãs | Adaptado ao telemóvel, ao tablet e ao computador |

A grande vantagem do CSS é **separar o conteúdo do aspeto**: o HTML trata do que a página diz e o CSS trata de como ela se apresenta. Assim, basta alterar um ficheiro CSS para mudar o aspeto de um site inteiro.

## 2. Adicionar CSS a HTML

Há três formas de juntar CSS a uma página HTML.

### 2.1. Inline CSS

O CSS escreve-se **dentro da própria tag**, no atributo `style`:

```html
<h1 style="color: purple; text-align: center;">Bem-vindo!</h1>
```

Só afeta aquele elemento. É prático para um teste rápido, mas difícil de manter: se tiveres 50 títulos, tens de alterar 50 tags.

### 2.2. Internal CSS

O CSS escreve-se dentro de uma tag `<style>`, no `<head>` da página:

```html
<head>
  <style>
    h1 {
      color: purple;
      text-align: center;
    }
  </style>
</head>
```

Afeta **todos os elementos daquela página**. É útil quando o site tem apenas uma página.

### 2.3. External CSS

O CSS escreve-se num **ficheiro à parte**, com a extensão `.css`, e liga-se ao HTML com a tag `<link>` no `<head>`:

```html
<head>
  <link rel="stylesheet" href="estilos.css">
</head>
```

E no ficheiro `estilos.css`:

```css
h1 {
  color: purple;
  text-align: center;
}
```

O mesmo ficheiro pode ser usado por **todas as páginas do site**. É a forma recomendada.

| Forma | Onde se escreve | Afeta | Recomendado? |
| --- | --- | --- | --- |
| **Inline** | No atributo `style` da tag | Um elemento | Só para testes |
| **Internal** | Na tag `<style>` do `<head>` | Uma página | Sites de uma página |
| **External** | Num ficheiro `.css` | Todo o site | **Sim** |

## 3. Como funciona?

### A regra CSS

Cada instrução CSS chama-se **regra** e tem duas partes: o **seletor** (que elementos vão ser estilizados) e a **declaração** (o que muda):

```css
p {
  color: gray;
  font-size: 16px;
}
```

- `p` – o **seletor**: aplica-se a todos os parágrafos.
- `color` e `font-size` – as **propriedades**: o que se quer mudar.
- `gray` e `16px` – os **valores**: como se quer mudar.
- Cada declaração termina com **ponto e vírgula** (`;`) e o conjunto fica entre **chavetas** (`{ }`).

### Os seletores mais usados

| Seletor | Exemplo | Aplica-se a |
| --- | --- | --- |
| **Elemento** | `p` | Todos os `<p>` |
| **Classe** | `.destaque` | Todos os elementos com `class="destaque"` |
| **ID** | `#topo` | O único elemento com `id="topo"` |
| **Agrupado** | `h1, h2` | Todos os `<h1>` e `<h2>` |
| **Descendente** | `nav a` | Os `<a>` que estão dentro de um `<nav>` |

```html
<p class="destaque">Este parágrafo está em destaque.</p>
<div id="topo">Cabeçalho</div>
```

```css
.destaque {
  background-color: yellow;
}

#topo {
  font-size: 24px;
}
```

> **Nota:** uma **classe** pode repetir-se em vários elementos da página; um **ID** deve ser único. Para estilos, prefere sempre as classes.

### A cascata

E se duas regras disserem coisas diferentes ao mesmo elemento? É aqui que entra a palavra **cascata**. O navegador decide qual vence segundo estas regras:

1. **Proximidade:** o CSS inline vence o interno e o externo.
2. **Especificidade:** entre as outras regras, a mais específica ganha. Um ID vence uma classe, e uma classe vence um elemento.
3. **Ordem:** se tiverem a mesma especificidade, ganha a que estiver escrita **mais abaixo**.

```css
p { color: gray; }
.destaque { color: red; }
```

Um `<p class="destaque">` fica **vermelho**, porque a classe é mais específica do que o elemento.

> **Dica:** há ainda a **herança**: algumas propriedades, como `color` e `font-family`, passam automaticamente dos elementos "pais" para os "filhos". Se definires a letra no `body`, toda a página fica com essa letra.

## 4. Propriedades CSS mais comuns

### 4.1. Cores e fundos

| Propriedade | Para que serve | Exemplo |
| --- | --- | --- |
| `color` | Cor do texto | `color: navy;` |
| `background-color` | Cor de fundo | `background-color: #f2eef9;` |
| `background-image` | Imagem de fundo | `background-image: url("fundo.jpg");` |

As cores podem escrever-se de várias formas:

```css
color: red;                  /* pelo nome */
color: #ff0000;              /* em hexadecimal */
color: rgb(255, 0, 0);       /* em RGB (vermelho, verde, azul) */
color: rgba(255, 0, 0, 0.5); /* em RGB com transparência */
```

### 4.2. Texto e tipos de letra

| Propriedade | Para que serve | Exemplo |
| --- | --- | --- |
| `font-family` | Tipo de letra | `font-family: Arial, sans-serif;` |
| `font-size` | Tamanho da letra | `font-size: 18px;` |
| `font-weight` | Espessura (negrito) | `font-weight: bold;` |
| `font-style` | Itálico | `font-style: italic;` |
| `text-align` | Alinhamento | `text-align: center;` |
| `text-decoration` | Sublinhado ou riscado | `text-decoration: none;` |
| `line-height` | Espaço entre linhas | `line-height: 1.5;` |

### 4.3. O modelo de caixa (*box model*)

Para o CSS, **todos os elementos são caixas**. Cada caixa tem quatro camadas, de dentro para fora:

| Camada | Propriedade | O que é |
| --- | --- | --- |
| **Conteúdo** | `width`, `height` | O texto ou a imagem |
| **Preenchimento** | `padding` | Espaço entre o conteúdo e a borda |
| **Borda** | `border` | A linha à volta da caixa |
| **Margem** | `margin` | Espaço entre a caixa e os outros elementos |

```css
.cartao {
  width: 300px;
  padding: 20px;
  border: 2px solid purple;
  border-radius: 10px;
  margin: 15px;
}
```

> **Nota:** o `padding` e o `margin` podem ter valores diferentes para cada lado: `margin: 10px 20px;` aplica 10px em cima e em baixo e 20px à esquerda e à direita. Também podes usar `margin-top`, `margin-right`, `margin-bottom` e `margin-left`.

### 4.4. Exibição

A propriedade `display` define como a caixa se comporta na página:

| Valor | Comportamento |
| --- | --- |
| `block` | Ocupa a largura toda e começa numa nova linha (como o `<div>` e o `<p>`) |
| `inline` | Fica na mesma linha e só ocupa o espaço do conteúdo (como o `<span>` e o `<a>`) |
| `none` | Esconde o elemento |
| `flex` | Organiza os elementos lá dentro em linha ou em coluna (vais aprendê-lo numa aula seguinte) |

### 4.5. Unidades de medida

| Unidade | Significado |
| --- | --- |
| `px` | Píxeis: tamanho fixo |
| `%` | Percentagem do elemento "pai" |
| `em` | Relativo ao tamanho da letra do elemento |
| `rem` | Relativo ao tamanho da letra da página (`html`) |
| `vw`, `vh` | Percentagem da largura e da altura do ecrã |

### Exemplo completo

Juntando tudo, um pequeno cartão de apresentação:

```html
<div class="cartao">
  <h2>Ana Silva</h2>
  <p>Estudante de programação web.</p>
</div>
```

```css
body {
  font-family: Arial, sans-serif;
  background-color: #f5f5f5;
}

.cartao {
  width: 280px;
  padding: 20px;
  margin: 40px auto;
  background-color: white;
  border-radius: 12px;
  text-align: center;
}

.cartao h2 {
  color: purple;
  margin-bottom: 5px;
}

.cartao p {
  color: gray;
}
```

> **Experimenta:** cria os ficheiros `index.html` e `estilos.css`, liga-os com a tag `<link>` e muda as cores e os tamanhos para veres o resultado no navegador.

## Conclusão

O CSS é a linguagem que dá vida ao HTML. Pode ser escrito dentro da tag, no `<head>` ou, de preferência, num ficheiro externo. Cada regra é formada por um **seletor** e por **declarações**, e quando há conflitos é a **cascata** que decide qual vence. Com as propriedades de cor, texto, caixa e exibição já consegues transformar completamente o aspeto de uma página.

> **Dica:** pensa no CSS como um guarda-roupa: o mesmo HTML pode "vestir" estilos completamente diferentes só trocando o ficheiro CSS.
