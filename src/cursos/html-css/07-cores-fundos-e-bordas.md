---
titulo: Cores, fundos e bordas
---

Na aula anterior trataste do texto. Agora vais trabalhar o que está **à volta** dele: as cores, os fundos e as bordas. Nesta aula vais aprender a escrever cores de várias formas, a criar gradientes, a usar imagens como fundo e a desenhar bordas.

## 1. Cores

As cores usam-se em muitas propriedades do CSS. Estas são as mais comuns:

| Propriedade | O que pinta |
| --- | --- |
| `color` | O texto |
| `background-color` | O fundo |
| `border-color` | A borda |

Em todas elas, a cor pode ser escrita pelo nome ou em RGB, hexadecimal ou HSL.

### 1.1. Nome de cor

O CSS reconhece mais de 140 nomes de cores, escritos em inglês:

```css
h1 {
  color: purple;
}

.aviso {
  background-color: gold;
}
```

Alguns exemplos são `red`, `blue`, `green`, `orange`, `tomato`, `teal`, `navy` e `lightgray`. Existe também o valor `transparent`, que é totalmente transparente.

Os nomes são fáceis de decorar, mas limitados. Para escolher um tom exato, usa um dos formatos seguintes.

### 1.2. Valor RGB e RGBA

Os ecrãs formam as cores misturando luz **vermelha** (*red*), **verde** (*green*) e **azul** (*blue*). Em `rgb()`, indicas a quantidade de cada uma, de **0** (nenhuma) a **255** (máximo):

| Valor | Cor |
| --- | --- |
| `rgb(255, 0, 0)` | Vermelho |
| `rgb(0, 255, 0)` | Verde vivo |
| `rgb(0, 0, 255)` | Azul |
| `rgb(255, 255, 0)` | Amarelo (vermelho + verde) |
| `rgb(0, 0, 0)` | Preto (sem luz) |
| `rgb(255, 255, 255)` | Branco (toda a luz) |

Quando os três valores são iguais, o resultado é preto, branco ou um **cinzento**, como `rgb(128, 128, 128)`.

O `rgba()` junta um quarto valor, o **alfa**, que define a opacidade, de **0** (invisível) a **1** (opaco):

```css
.caixa {
  background-color: rgba(128, 0, 128, 0.3);
}
```

Este fundo é roxo com 30% de opacidade, por isso deixa ver o que está por trás.

> **Nota:** a propriedade `opacity` também cria transparência, mas afeta o elemento **inteiro**, incluindo o texto. Com `rgba()` no fundo, só o fundo fica transparente.

### 1.3. Valor HEX (hexadecimal)

O formato hexadecimal também mistura vermelho, verde e azul, mas escreve-se com `#` e seis dígitos, **dois para cada cor**: `#RRGGBB`.

Cada dígito vai de `0` a `9` e continua de `a` a `f`. O valor mais baixo de cada par é `00` e o mais alto é `ff`, que corresponde a 255.

| HEX | RGB | Cor |
| --- | --- | --- |
| `#ff0000` | `rgb(255, 0, 0)` | Vermelho |
| `#800080` | `rgb(128, 0, 128)` | Roxo |
| `#ffffff` | `rgb(255, 255, 255)` | Branco |
| `#000000` | `rgb(0, 0, 0)` | Preto |

Se os dois dígitos de cada par forem iguais, podes escrever só um: `#ff6600` é o mesmo que `#f60`.

Para ter transparência, acrescenta mais dois dígitos no fim. Por exemplo, `#80008080` é roxo com cerca de 50% de opacidade.

### 1.4. Valor HSL e HSLA

O formato HSL descreve a cor de uma maneira mais próxima da nossa forma de pensar:

| Letra | Significado | Valores |
| --- | --- | --- |
| **H** (*hue*) | Tom | 0 a 360, como num círculo: 0 é vermelho, 120 é verde e 240 é azul |
| **S** (*saturation*) | Saturação | 0% (cinzento) a 100% (cor viva) |
| **L** (*lightness*) | Luminosidade | 0% (preto) a 100% (branco) |

```css
.botao {
  background-color: hsl(270, 60%, 45%);
}

.botao:hover {
  background-color: hsl(270, 60%, 35%);
}

.fundo-suave {
  background-color: hsla(270, 60%, 45%, 0.2);
}
```

No `:hover`, só mudou a luminosidade: o botão mantém o tom, mas fica mais escuro. O `hsla()` acrescenta a opacidade, tal como o `rgba()`.

| Formato | Quando usar |
| --- | --- |
| **Nome** | Testes e exemplos rápidos |
| **HEX** | Copiar uma cor exata de um programa de design |
| **RGB / RGBA** | Cores com transparência |
| **HSL / HSLA** | Criar tons mais claros ou mais escuros da mesma cor |

## 2. Fundo (background)

### 2.1. Cor de fundo

A propriedade `background-color` pinta o fundo de um elemento:

```css
body {
  background-color: #f5f0fa;
}

.cartao {
  background-color: white;
  padding: 20px;
}
```

O fundo ocupa o conteúdo e o `padding`, mas não a `margin`. Por isso, o `padding` é importante: sem ele, o texto fica encostado ao limite da cor.

O valor padrão é `transparent`. É por isso que um elemento sem cor própria deixa ver o fundo do elemento "pai".

> **Nota:** confirma sempre que o texto se lê bem sobre o fundo. Texto escuro pede um fundo claro, e texto claro pede um fundo escuro.

### 2.2. Gradientes

Um **gradiente** é uma passagem suave entre duas ou mais cores. Para o CSS, é uma **imagem** criada pelo navegador, por isso usa-se em `background-image` ou em `background`, e não em `background-color`.

#### 2.2.1. linear-gradient

O `linear-gradient()` muda de cor ao longo de uma **linha reta**:

```css
.cabecalho {
  background-image: linear-gradient(purple, orange);
}
```

Sem indicar a direção, o gradiente vai de **cima para baixo**. Para a mudar, escreve-a antes das cores:

| Direção | Sentido |
| --- | --- |
| `to bottom` | De cima para baixo (padrão) |
| `to top` | De baixo para cima |
| `to right` | Da esquerda para a direita |
| `to left` | Da direita para a esquerda |
| `to bottom right` | Na diagonal, até ao canto inferior direito |
| `45deg` | Num ângulo à escolha: `0deg` aponta para cima e `90deg` para a direita |

```css
.horizontal {
  background-image: linear-gradient(to right, purple, orange);
}

.angulo {
  background-image: linear-gradient(45deg, teal, lightgreen);
}
```

Podes usar **várias cores** e indicar em que ponto fica cada uma:

```css
.por-do-sol {
  background-image: linear-gradient(to right, purple 0%, tomato 70%, gold 100%);
}
```

Se duas cores ficarem no **mesmo ponto**, a mudança é imediata, sem passagem suave:

```css
.duas-cores {
  background-image: linear-gradient(to right, purple 50%, orange 50%);
}
```

> **Dica:** existe também o `radial-gradient()`, em que as cores partem do centro para fora: `radial-gradient(gold, tomato)`.

### 2.3. Imagem como fundo – background-image

A propriedade `background-image` coloca uma imagem atrás do conteúdo. O caminho escreve-se dentro de `url()`:

```css
.capa {
  background-image: url("../imagens/praia.jpg");
  background-color: #2a6f97;
  height: 400px;
}
```

- O caminho é relativo ao **ficheiro CSS**, e não ao HTML. Os `../` sobem uma pasta: de `css/` para a pasta do site.
- A `background-color` aparece enquanto a imagem não carrega, ou se ela falhar.
- O elemento precisa de ter **altura**, dada pelo conteúdo ou por `height`. Uma imagem de fundo não aumenta o tamanho do elemento.

Para ajustar o tamanho da imagem, usa `background-size`:

| Valor | Resultado |
| --- | --- |
| `auto` | Tamanho original (padrão) |
| `cover` | Cobre o elemento todo; pode cortar partes da imagem |
| `contain` | Mostra a imagem inteira; pode deixar espaço livre |
| `200px 100px` | Largura e altura à escolha |

Para o texto se ler melhor sobre uma fotografia, põe um gradiente semitransparente por cima. Os fundos separam-se com vírgulas e o **primeiro fica à frente**:

```css
.capa {
  background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("../imagens/praia.jpg");
  background-size: cover;
  color: white;
}
```

> **Nota:** usa `background-image` para **decoração**. Se a imagem for importante para perceber a página, usa `<img>` com o atributo `alt`, porque os leitores de ecrã não leem as imagens de fundo.

### 2.4. Repetições

Se a imagem for mais pequena do que o elemento, o navegador **repete-a** até preencher o espaço. A propriedade `background-repeat` controla essa repetição:

| Valor | Resultado |
| --- | --- |
| `repeat` | Repete na horizontal e na vertical (padrão) |
| `repeat-x` | Repete só na horizontal |
| `repeat-y` | Repete só na vertical |
| `no-repeat` | Mostra a imagem uma única vez |
| `space` | Repete sem cortar, deixando espaços iguais entre as imagens |
| `round` | Repete sem cortar, ajustando o tamanho das imagens |

```css
body {
  background-image: url("../imagens/padrao.png");
  background-repeat: repeat;
}

.logotipo {
  background-image: url("../imagens/logo.png");
  background-repeat: no-repeat;
}
```

A repetição é útil com **padrões**: uma imagem pequena e leve preenche a página inteira.

### 2.5. Posição de uma imagem de fundo

Por defeito, a imagem começa no canto superior esquerdo. A propriedade `background-position` muda esse ponto. O primeiro valor é o **horizontal** e o segundo é o **vertical**:

| Tipo de valor | Exemplo | Resultado |
| --- | --- | --- |
| **Palavras** | `right top` | Canto superior direito |
| **Uma palavra** | `center` | Centro, nos dois sentidos |
| **Percentagens** | `50% 100%` | Ao centro, em baixo |
| **Medidas** | `20px 40px` | A 20px da esquerda e a 40px do topo |
| **Lado e distância** | `right 20px bottom 10px` | A 20px da direita e a 10px do fundo |

As palavras disponíveis são `left`, `center` e `right` na horizontal, e `top`, `center` e `bottom` na vertical.

```css
.capa {
  background-image: url("../imagens/praia.jpg");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
```

Esta combinação é muito usada em imagens de capa: a imagem cobre tudo, fica centrada e não se repete.

> **Dica:** com `cover`, parte da imagem pode ficar cortada. Usa `background-position` para escolher a zona que queres manter visível, por exemplo `center top`, se o mais importante estiver em cima.

### 2.6. Fixação de imagem de fundo

A propriedade `background-attachment` define se o fundo se move quando a página desliza:

| Valor | Resultado |
| --- | --- |
| `scroll` | O fundo acompanha o elemento (padrão) |
| `fixed` | O fundo fica parado em relação ao ecrã |
| `local` | O fundo move-se com o conteúdo, num elemento com barra de deslocamento própria |

```css
.capa {
  background-image: url("../imagens/praia.jpg");
  background-size: cover;
  background-attachment: fixed;
}
```

Com `fixed`, o conteúdo passa por cima de uma imagem parada.

> **Nota:** alguns navegadores de telemóvel, como o Safari no iPhone, podem não mostrar este efeito corretamente. A página deve funcionar bem mesmo sem ele.

#### Forma abreviada

A propriedade `background` junta tudo numa linha. O tamanho escreve-se a seguir à posição, separado por uma barra (`/`):

```css
.capa {
  background: #2a6f97 url("../imagens/praia.jpg") no-repeat center / cover;
}
```

## 3. Bordas

A **borda** é a linha à volta de um elemento, entre o `padding` e a `margin`. Tem três características: **estilo**, **espessura** e **cor**.

### 3.1. Estilo de bordas

A propriedade `border-style` define o tipo de linha:

| Valor | Resultado |
| --- | --- |
| `none` | Sem borda (padrão) |
| `solid` | Linha contínua |
| `dashed` | Tracejada |
| `dotted` | Pontilhada |
| `double` | Linha dupla |
| `groove` | Efeito de sulco |
| `ridge` | Efeito de relevo |
| `inset` | O elemento parece afundado |
| `outset` | O elemento parece saliente |

```css
.cupao {
  border-style: dashed;
}
```

> **Nota:** o estilo é **obrigatório**. Como o valor padrão é `none`, se definires só a espessura e a cor, a borda não aparece.

Podes dar um estilo diferente a cada lado. A ordem segue os ponteiros do relógio, a começar em cima:

| Número de valores | Exemplo | Aplica-se a |
| --- | --- | --- |
| **1** | `solid` | Todos os lados |
| **2** | `solid dashed` | Cima e baixo / direita e esquerda |
| **3** | `solid dashed dotted` | Cima / direita e esquerda / baixo |
| **4** | `solid dashed dotted double` | Cima / direita / baixo / esquerda |

Esta regra também funciona com `border-width` e `border-color`. Para mudar **um só lado**, usa `border-top-style`, `border-right-style`, `border-bottom-style` ou `border-left-style`.

### 3.2. Espessura de bordas

A propriedade `border-width` define a espessura da linha, numa medida como `px` ou com as palavras `thin` (fina), `medium` (média, o padrão) e `thick` (grossa):

```css
.caixa {
  border-style: solid;
  border-width: 2px;
}

.titulo {
  border-style: solid;
  border-width: 0 0 4px 0;
}
```

O `.titulo` só tem borda **em baixo**, porque os outros lados têm espessura 0. Para um só lado, existem também `border-top-width`, `border-right-width`, `border-bottom-width` e `border-left-width`.

> **Nota:** por defeito, a borda **soma-se** ao tamanho do elemento. Uma caixa com `width: 200px` e borda de 5px ocupa 210px de largura. Com `box-sizing: border-box`, a largura de 200px já inclui a borda e o `padding`.

### 3.3. Cor de bordas

A propriedade `border-color` aceita todos os formatos de cor do ponto 1:

```css
.caixa {
  border-style: solid;
  border-width: 3px;
  border-color: #800080;
}

.colorida {
  border-style: solid;
  border-width: 5px;
  border-color: red green blue orange;
}
```

Se não indicares a cor, a borda usa a **cor do texto** do elemento.

Para um só lado, usa `border-top-color`, `border-right-color`, `border-bottom-color` ou `border-left-color`.

> **Dica:** se quiseres que a borda só apareça com `:hover`, começa com `border: 2px solid transparent` e muda apenas a cor. Assim, o espaço já está reservado e o conteúdo não salta.

### 3.4. Bordas arredondadas

A propriedade `border-radius` arredonda os cantos. Quanto maior o valor, mais redondo fica o canto:

```css
.cartao {
  border-radius: 12px;
}

.etiqueta {
  border-radius: 999px;
}

.avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
}
```

- O `.cartao` tem cantos suaves.
- A `.etiqueta` fica com as pontas totalmente redondas.
- O `.avatar` é um **círculo**, porque a largura e a altura são iguais. Se fossem diferentes, seria uma oval.

Com quatro valores, cada canto fica diferente. A ordem é: superior esquerdo, superior direito, inferior direito e inferior esquerdo.

```css
.balao {
  border-radius: 20px 20px 20px 0;
}
```

> **Nota:** o `border-radius` funciona mesmo **sem borda**, porque também arredonda o fundo do elemento.

### 3.5. Border – código abreviado

A propriedade `border` junta a espessura, o estilo e a cor numa só linha:

```css
.caixa {
  border: 2px solid purple;
}
```

É o mesmo que escrever:

```css
.caixa {
  border-width: 2px;
  border-style: solid;
  border-color: purple;
}
```

Também existe uma forma abreviada para cada lado:

```css
.citacao {
  border-left: 4px solid purple;
  padding-left: 16px;
}

button {
  border: none;
}
```

O `border: none` retira a borda que o navegador aplica, por exemplo, aos botões.

> **Nota:** a propriedade `border` aplica-se aos **quatro lados** e não inclui o `border-radius`. Se quiseres um lado diferente, escreve essa regra **depois** do `border`, para não ser substituída.

## Exemplo completo

Um cartão com gradiente, fundo e bordas. Não precisa de nenhuma imagem:

```html
<article class="cartao">
  <div class="capa"></div>
  <div class="conteudo">
    <h2>Curso de fotografia</h2>
    <p class="citacao">Aprende a captar os melhores momentos.</p>
    <a class="botao" href="#">Saber mais</a>
  </div>
</article>
```

```css
body {
  background-color: #f5f0fa;
  font-family: Arial, sans-serif;
}

.cartao {
  width: 300px;
  margin: 40px auto;
  background-color: white;
  border: 1px solid #d9cce6;
  border-radius: 16px;
  overflow: hidden;
}

.capa {
  height: 140px;
  background-image: linear-gradient(to right, purple, tomato);
}

.conteudo {
  padding: 20px;
}

.citacao {
  border-left: 4px solid tomato;
  padding-left: 12px;
}

.botao {
  display: inline-block;
  padding: 10px 20px;
  color: white;
  background-color: hsl(270, 60%, 45%);
  border-radius: 999px;
  text-decoration: none;
}

.botao:hover {
  background-color: hsl(270, 60%, 35%);
}
```

O `overflow: hidden` corta o que sai do cartão. Sem ele, os cantos da capa ficariam retos por cima dos cantos redondos.

## Conclusão

| Propriedade | Para que serve |
| --- | --- |
| `background-color` | Cor de fundo |
| `background-image` | Imagem ou gradiente de fundo |
| `background-size` | Tamanho da imagem de fundo |
| `background-repeat` | Repetição da imagem |
| `background-position` | Posição da imagem |
| `background-attachment` | Fixação da imagem ao deslizar |
| `background` | Forma abreviada dos fundos |
| `border-style` | Tipo de linha da borda |
| `border-width` | Espessura da borda |
| `border-color` | Cor da borda |
| `border-radius` | Cantos arredondados |
| `border` | Forma abreviada da borda |

As cores podem ser escritas pelo nome ou em RGB, HEX e HSL. Os fundos aceitam cores, gradientes e imagens, e as bordas precisam sempre de um estilo para aparecerem.

> **Experimenta:** copia o exemplo completo para um `index.html` e um `estilos.css`. Depois, muda as cores e a direção do gradiente, troca a borda do cartão por uma tracejada e substitui o gradiente da capa por uma fotografia tua, com `background-size: cover`.
