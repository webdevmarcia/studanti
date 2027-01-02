---
titulo: Estilos especiais
---

Já sabes estilizar textos, caixas e listas, e colocar cada elemento no seu lugar. Nesta aula vais aprender os **pormenores** que dão um aspeto mais cuidado a uma página: cursores, transparências, sombras, imagens estilizadas, tipos de letra da web e ícones.

## 1. A propriedade cursor

A propriedade `cursor` define o aspeto do **ponteiro do rato** quando passa por cima de um elemento. Ajuda o visitante a perceber o que pode fazer ali:

| Valor | Aspeto | Quando usar |
| --- | --- | --- |
| `auto` | Escolhido pelo navegador (padrão) | Na maioria dos casos |
| `default` | Seta | Zonas sem interação |
| `pointer` | Mão | Elementos clicáveis |
| `text` | Barra vertical | Texto que se pode selecionar |
| `move` | Setas em quatro direções | Elementos que se podem mover |
| `grab` e `grabbing` | Mão aberta e mão fechada | Arrastar elementos |
| `not-allowed` | Sinal de proibido | Ações indisponíveis |
| `wait` | Relógio ou círculo | A página está ocupada |
| `help` | Ponto de interrogação | Existe uma explicação |
| `zoom-in` e `zoom-out` | Lupa | Aumentar e diminuir imagens |
| `none` | Sem ponteiro | Casos raros, como jogos ou vídeos |

```css
button {
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
}
```

Também podes usar uma imagem pequena. Indica sempre um valor alternativo no fim, para o caso de a imagem não carregar:

```css
.jogo {
  cursor: url("../imagens/espada.png"), pointer;
}
```

> **Nota:** o `cursor` muda só o **aspeto**. Um `<div>` com `cursor: pointer` parece clicável, mas não faz nada. Para ações, usa `<button>`; para mudar de página, usa `<a>`. Nos ecrãs táteis não há ponteiro, por isso não dependas dele para dar informação.

## 2. A propriedade line-height

Já conheces a `line-height` da aula de estilos de texto: define a **altura de cada linha**. Aqui fica um resumo e dois usos novos.

```css
p {
  line-height: 1.6;
}

h1 {
  line-height: 1.2;
}
```

Os textos longos precisam de mais espaço entre as linhas. Os títulos, com letra grande, ficam melhor com menos.

**Porque se usa um número sem unidade?** Por causa da herança:

| Regra no `body` (letra de 16px) | Altura da linha num `<h1>` com 40px |
| --- | --- |
| `line-height: 1.5` | 60px (40 × 1.5): adapta-se |
| `line-height: 150%` | 24px (16 × 1.5): as linhas ficam sobrepostas |

**Centrar uma linha na vertical.** Se a `line-height` for igual à altura da caixa, o texto fica ao centro:

```css
.botao {
  height: 48px;
  line-height: 48px;
  text-align: center;
}
```

Isto só resulta com **uma linha** de texto. Se houver duas, a segunda sai da caixa. Por isso, num botão é mais seguro usar `padding` igual em cima e em baixo.

## 3. Transparência/opacidade de elementos

A propriedade `opacity` define a **opacidade** de um elemento, de `0` a `1`:

| Valor | Resultado |
| --- | --- |
| `1` | Totalmente visível (padrão) |
| `0.5` | Meio transparente |
| `0` | Invisível, mas continua a ocupar espaço e pode ser clicado |

### 3.1. Opacidade aplicada a imagens

```html
<img class="suave" src="imagens/praia.jpg" alt="Praia ao fim da tarde">
```

```css
.suave {
  opacity: 0.6;
}
```

A imagem fica mais clara sobre um fundo branco, e mais escura sobre um fundo preto, porque deixa ver a cor que está por trás.

### 3.2. Opacidade em conjunto com o seletor :hover

Um efeito muito comum em galerias é mudar a opacidade quando o rato passa por cima:

```css
.galeria img {
  opacity: 0.7;
  transition: opacity 0.3s;
}

.galeria img:hover {
  opacity: 1;
}
```

As imagens estão um pouco apagadas, e aquela por onde o rato passa fica em destaque. A propriedade `transition` faz com que a mudança seja **gradual**, neste caso em 0,3 segundos. Sem ela, seria imediata.

Se a imagem for um link, junta o `:focus-visible`, para o efeito também aparecer a quem navega com o teclado:

```css
.galeria a:hover img,
.galeria a:focus-visible img {
  opacity: 1;
}
```

### 3.3. Opacidade aplicada a caixas (div)

Numa caixa, a `opacity` afeta **tudo o que está lá dentro**, incluindo o texto. E um "filho" não consegue ficar mais visível do que o "pai".

Se quiseres transparência **só no fundo**, usa uma cor com transparência, como `rgba()`:

```css
.tudo-transparente {
  background-color: purple;
  color: white;
  opacity: 0.5;
}

.so-o-fundo {
  background-color: rgba(128, 0, 128, 0.5);
  color: black;
}
```

| | `opacity: 0.5` | `rgba(…, 0.5)` no fundo |
| --- | --- | --- |
| Fundo | Transparente | Transparente |
| Texto | Transparente | Opaco |
| Imagens lá dentro | Transparentes | Opacas |

Um uso frequente é uma legenda sobre uma fotografia:

```html
<div class="foto">
  <img src="imagens/praia.jpg" alt="Praia ao fim da tarde">
  <p class="legenda">Praia da Rocha, Algarve</p>
</div>
```

```css
.foto {
  position: relative;
  width: 400px;
}

.foto img {
  display: block;
  width: 100%;
}

.legenda {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  margin: 0;
  padding: 12px;
  color: white;
  background-color: rgba(0, 0, 0, 0.7);
}
```

## 4. Efeitos de sombra

### 4.1. A propriedade box-shadow

A propriedade `box-shadow` cria uma sombra à volta de uma **caixa**:

```css
.cartao {
  box-shadow: 4px 6px 12px 2px rgba(0, 0, 0, 0.3);
}
```

| Posição | Exemplo | Significado |
| --- | --- | --- |
| **1.º** | `4px` | Deslocamento horizontal: positivo para a direita, negativo para a esquerda |
| **2.º** | `6px` | Deslocamento vertical: positivo para baixo, negativo para cima |
| **3.º** | `12px` | Desfoque: quanto maior, mais suave (opcional) |
| **4.º** | `2px` | Expansão: aumenta ou diminui a sombra (opcional) |
| **Cor** | `rgba(0, 0, 0, 0.3)` | Cor da sombra |

Com a palavra `inset`, a sombra fica **dentro** da caixa. E podes juntar várias sombras, separadas por vírgulas:

```css
.campo {
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
}

.contorno-duplo {
  box-shadow: 0 0 0 4px purple, 0 0 0 8px gold;
}
```

A sombra segue os cantos do `border-radius` e **não ocupa espaço**: não empurra os outros elementos.

Com o `:hover`, dá a sensação de que o cartão se levanta:

```css
.cartao {
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  transition: box-shadow 0.3s;
}

.cartao:hover {
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.25);
}
```

> **Dica:** as sombras mais naturais são discretas: pouca opacidade, bastante desfoque e deslocamento para baixo. Uma sombra preta e opaca fica pesada.

### 4.2. A propriedade text-shadow

A propriedade `text-shadow` cria uma sombra nas **letras**. Tem os mesmos valores, mas sem expansão e sem `inset`:

```css
h1 {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.4);
}
```

Com várias sombras, sem deslocamento, consegues um efeito de néon:

```css
.neon {
  color: white;
  background-color: black;
  text-shadow: 0 0 5px magenta, 0 0 15px magenta;
}
```

> **Nota:** usa a `text-shadow` só em títulos ou em texto sobre fotografias. Em textos longos, dificulta a leitura.

## 5. Imagens estilizadas

### 5.1. Imagens arredondadas

Com a `border-radius`, arredondas os cantos de uma imagem ou transformas a imagem num círculo:

```css
.cantos-suaves {
  border-radius: 12px;
}

.avatar {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
}
```

Para ser um **círculo**, a largura e a altura têm de ser iguais. Como a maioria das fotografias é retangular, o `object-fit: cover` corta o que sobra, para a imagem não ficar esticada.

| `object-fit` | Resultado |
| --- | --- |
| `fill` | Estica a imagem até preencher a caixa (padrão) |
| `cover` | Preenche a caixa sem deformar, cortando o que sobra |
| `contain` | Mostra a imagem inteira sem deformar, e pode sobrar espaço |

### 5.2. Imagens thumbnail

Uma **thumbnail** é uma miniatura que, ao ser clicada, abre a imagem em tamanho grande. É costume ter uma moldura fina:

```html
<a href="imagens/praia-grande.jpg">
  <img class="miniatura" src="imagens/praia-pequena.jpg" alt="Ver a fotografia da praia em tamanho grande">
</a>
```

```css
.miniatura {
  width: 150px;
  padding: 5px;
  border: 1px solid #cccccc;
  border-radius: 4px;
}

.miniatura:hover {
  box-shadow: 0 0 6px rgba(128, 0, 128, 0.6);
}
```

O `padding` cria o espaço entre a fotografia e a moldura.

> **Dica:** usa dois ficheiros, um pequeno para a miniatura e outro grande para o link. Se usares só o grande, o navegador descarrega uma imagem pesada para a mostrar com 150px.

## 6. Webfonts

Com a `font-family`, só podes contar com os tipos de letra que o visitante tem instalados. As **webfonts** resolvem isso: o tipo de letra é descarregado com a página, e todos veem o mesmo.

Há duas formas de as usar.

### Com o Google Fonts

O [Google Fonts](https://fonts.google.com) tem centenas de tipos de letra gratuitos. Escolhe um, copia o código para o `<head>` e usa o nome no CSS:

```html
<head>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap">
  <link rel="stylesheet" href="estilos.css">
</head>
```

```css
body {
  font-family: "Poppins", sans-serif;
}
```

Os números `400;700` são as espessuras pedidas: normal e negrito.

### Com ficheiros próprios

Também podes guardar o ficheiro do tipo de letra no teu site e declará-lo com `@font-face`:

```css
@font-face {
  font-family: "Minha Letra";
  src: url("../fontes/minha-letra.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
}

h1 {
  font-family: "Minha Letra", Georgia, serif;
  font-weight: 400;
}
```

- O nome em `font-family` é escolhido por ti.
- O formato **WOFF2** é o mais indicado, por ser o mais leve.
- O `font-display: swap` mostra o texto com outra letra enquanto a webfont não chega.

| | Google Fonts | Ficheiros próprios |
| --- | --- | --- |
| Facilidade | Basta copiar o código | É preciso guardar e declarar os ficheiros |
| Privacidade | O navegador do visitante faz pedidos à Google | Não há pedidos a outros sites |

> **Nota:** confirma sempre a **licença** do tipo de letra antes de o usares. E escolhe poucas espessuras, porque cada uma pode ser mais um ficheiro para descarregar.

## 7. Ícones CSS

Os **ícones** ajudam a reconhecer uma ação num instante: uma lupa para pesquisar, um envelope para o email. Bibliotecas como o [Font Awesome](https://fontawesome.com) oferecem ícones que funcionam **como letras**, por isso mudam de tamanho e de cor com o CSS.

Liga a biblioteca no `<head>`:

```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
```

E coloca cada ícone com as classes indicadas no site da biblioteca:

```html
<p><i class="fa-solid fa-envelope icone" aria-hidden="true"></i> Contactos</p>

<button aria-label="Pesquisar">
  <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
</button>
```

```css
.icone {
  color: purple;
  font-size: 24px;
}
```

O `aria-hidden="true"` esconde o ícone dos leitores de ecrã. Quando o botão só tem um ícone, o `aria-label` diz para que serve.

> **Dica:** se só precisares de dois ou três ícones, é mais leve usar imagens **SVG** do que carregar uma biblioteca inteira.

## 8. Acentos e caracteres especiais

Se os acentos aparecerem trocados, como `OlÃ¡` em vez de `Olá`, falta indicar a **codificação** da página. A solução é esta linha, logo no início do `<head>`:

```html
<meta charset="UTF-8">
```

O ficheiro também tem de ser guardado em **UTF-8**, que é o padrão nos editores atuais. Assim, podes escrever `ã`, `ç`, `é` e `€` diretamente.

Alguns caracteres precisam de um **código**, chamado entidade, porque têm um significado próprio em HTML ou são difíceis de escrever no teclado:

| Entidade | Resultado |
| --- | --- |
| `&lt;` | < |
| `&gt;` | > |
| `&amp;` | & |
| `&quot;` | " |
| `&copy;` | © |
| `&euro;` | € |
| `&rarr;` | → |
| `&nbsp;` | Espaço que não deixa partir a linha |

```html
<p>A tag &lt;p&gt; cria um parágrafo.</p>
<p>Preço: 20&nbsp;€</p>
<footer>&copy; 2027 Loja da Ana</footer>
```

No primeiro exemplo, se escrevesses `<p>` diretamente, o navegador criava um parágrafo em vez de mostrar o texto.

No CSS, as entidades não funcionam. Na propriedade `content`, escreve o caractere diretamente ou usa o seu código Unicode, a seguir a uma barra invertida:

```css
.feito::before {
  content: "✓ ";
}

.link-externo::after {
  content: " \2197"; /* ↗ */
}
```

Se usares caracteres especiais num ficheiro `.css`, podes escrever `@charset "UTF-8";` na **primeira linha**, para garantir que são lidos corretamente.

## Exemplo completo

Um cartão de perfil com sombras, imagem redonda e efeitos com o rato:

```html
<!DOCTYPE html>
<html lang="pt">
  <head>
    <meta charset="UTF-8">
    <title>Perfil</title>
    <link rel="stylesheet" href="estilos.css">
  </head>
  <body>
    <article class="perfil">
      <img class="avatar" src="imagens/ana.jpg" alt="Fotografia da Ana Silva">
      <h1>Ana Silva</h1>
      <p>Fotógrafa de natureza. Gosta de montanhas, café e dias de nevoeiro.</p>
      <button>Seguir</button>
    </article>
    <footer>&copy; 2027 Ana Silva</footer>
  </body>
</html>
```

```css
body {
  background-color: #f5f0fa;
  font-family: Verdana, sans-serif;
  line-height: 1.6;
  text-align: center;
}

.perfil {
  max-width: 320px;
  margin: 40px auto;
  padding: 30px;
  background-color: white;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: box-shadow 0.3s;
}

.perfil:hover {
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.25);
}

.avatar {
  width: 120px;
  height: 120px;
  border: 4px solid purple;
  border-radius: 50%;
  object-fit: cover;
}

h1 {
  line-height: 1.2;
  text-shadow: 1px 1px 3px rgba(128, 0, 128, 0.3);
}

button {
  padding: 12px 28px;
  color: white;
  background-color: purple;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  transition: opacity 0.3s;
}

button:hover {
  opacity: 0.85;
}
```

## Conclusão

| Propriedade ou regra | Para que serve |
| --- | --- |
| `cursor` | Aspeto do ponteiro do rato |
| `line-height` | Altura da linha |
| `opacity` | Opacidade do elemento inteiro |
| `transition` | Tornar uma mudança gradual |
| `box-shadow` | Sombra da caixa |
| `text-shadow` | Sombra do texto |
| `border-radius` | Cantos arredondados |
| `object-fit` | Ajuste da imagem à caixa |
| `@font-face` | Declarar um tipo de letra próprio |
| `content` | Acrescentar caracteres com `::before` e `::after` |

Estes efeitos funcionam melhor com moderação. Uma sombra suave, um bom tipo de letra e uma resposta ao passar do rato chegam para uma página parecer profissional.

> **Experimenta:** copia o exemplo completo e usa uma fotografia tua. Depois, junta uma webfont ao título, acrescenta um ícone ao botão e experimenta várias sombras no cartão até encontrares a que preferes.
