---
titulo: Estilos de texto
---

Na aula anterior aprendeste a criar ficheiros de estilos e a escolher elementos com os seletores. Agora vais usá-los para tratar do que ocupa a maior parte de quase todas as páginas: o **texto**. Nesta aula vais ver como mudar a cor, a direção, os espaços, o alinhamento, a decoração e o tipo de letra.

## 1. Cor de texto

A propriedade `color` define a cor do texto. O valor pode ser escrito de várias formas:

| Formato | Exemplo | Como funciona |
| --- | --- | --- |
| **Nome** | `purple` | Nome da cor em inglês |
| **Hexadecimal** | `#800080` | Dois dígitos para o vermelho, dois para o verde e dois para o azul |
| **RGB** | `rgb(128, 0, 128)` | Vermelho, verde e azul, de 0 a 255 |
| **RGBA** | `rgba(128, 0, 128, 0.5)` | RGB com transparência, de 0 (invisível) a 1 (opaco) |
| **HSL** | `hsl(300, 100%, 25%)` | Tom (0 a 360), saturação e luminosidade |

```css
body {
  color: #333333;
}

h1 {
  color: purple;
}
```

A cor é **herdada**: aqui, todo o texto da página fica cinzento-escuro, exceto os `<h1>`, que têm uma regra própria.

> **Nota:** garante um bom **contraste** entre o texto e o fundo. Cinzento-claro sobre branco, por exemplo, é difícil de ler para muitas pessoas.

## 2. A direção do texto

O português lê-se da esquerda para a direita, mas línguas como o árabe e o hebraico leem-se da direita para a esquerda. A propriedade `direction` define esse sentido:

| Valor | Significado |
| --- | --- |
| `ltr` | *Left to right*: da esquerda para a direita (valor padrão) |
| `rtl` | *Right to left*: da direita para a esquerda |

```css
.arabe {
  direction: rtl;
}
```

Em HTML, existe o atributo `dir`, que faz o mesmo. É a forma **recomendada**, porque a direção faz parte do conteúdo e mantém-se mesmo que o CSS não carregue:

```html
<p lang="ar" dir="rtl">مرحبا بالعالم</p>
```

> **Nota:** `direction: rtl` não escreve as palavras portuguesas ao contrário. O texto encosta à direita e a pontuação final pode mudar de lado. Para apenas alinhar à direita, usa `text-align`, que vais ver no ponto 4.

## 3. Espaçamento de texto

### 3.1. Indentação

A propriedade `text-indent` define o avanço da **primeira linha** de um parágrafo, como nos livros:

```css
p {
  text-indent: 30px;
}
```

Só a primeira linha avança; as outras começam encostadas à margem. Com um valor negativo, a primeira linha recua.

### 3.2. Espaçamento entre letras

A propriedade `letter-spacing` aumenta ou diminui o espaço entre os caracteres:

```css
h1 {
  letter-spacing: 4px;
}

h2 {
  letter-spacing: -1px;
}
```

Um valor **positivo** afasta as letras e um valor **negativo** aproxima-as. O valor padrão é `normal`.

### 3.3. Altura da linha – line-height

A propriedade `line-height` define a altura de cada linha e, por isso, o espaço entre as linhas de um texto:

```css
p {
  font-size: 16px;
  line-height: 1.5;
}
```

Neste exemplo, cada linha tem 24px de altura (16 × 1.5).

| Valor | Exemplo | Resultado |
| --- | --- | --- |
| **Número** | `1.5` | Multiplica o tamanho da letra do elemento (**recomendado**) |
| **Medida** | `24px` | Altura fixa |
| **Percentagem** | `150%` | Percentagem do tamanho da letra |
| **Normal** | `normal` | Valor padrão, cerca de 1.2, conforme o tipo de letra |

> **Dica:** em textos longos, um valor entre **1.5** e **1.7** costuma tornar a leitura mais confortável. Usa o número sem unidade: assim, a altura adapta-se ao tamanho da letra de cada elemento.

### 3.4. Espaçamento entre palavras

A propriedade `word-spacing` muda o espaço entre as **palavras**, sem alterar o espaço entre as letras:

```css
.afastado {
  word-spacing: 10px;
}

.junto {
  word-spacing: -2px;
}
```

O valor indicado é **somado** ao espaço normal entre palavras.

### 3.5. Espaço em branco

No HTML, vários espaços seguidos e mudanças de linha no código aparecem na página como **um só espaço**. A propriedade `white-space` permite alterar esse comportamento:

| Valor | Mantém os espaços? | Mantém as mudanças de linha do código? | Passa para a linha seguinte quando não cabe? |
| --- | --- | --- | --- |
| `normal` (padrão) | Não | Não | Sim |
| `nowrap` | Não | Não | Não |
| `pre` | Sim | Sim | Não |
| `pre-wrap` | Sim | Sim | Sim |
| `pre-line` | Não | Sim | Sim |

```html
<p class="poema">Batem leve, levemente,
como quem chama por mim.</p>
```

```css
.poema {
  white-space: pre-line;
}
```

Sem a regra, os dois versos ficariam seguidos. Com `pre-line`, cada verso fica na sua linha, sem ser preciso usar `<br>`.

O valor `nowrap` é útil em botões e menus, para que o texto nunca se parta em duas linhas.

## 4. Alinhamento de texto

A propriedade `text-align` define o alinhamento **horizontal** do texto:

| Valor | Resultado |
| --- | --- |
| `left` | Alinhado à esquerda (o padrão em português) |
| `right` | Alinhado à direita |
| `center` | Centrado |
| `justify` | Encostado às duas margens, como nos jornais |

```css
h1 {
  text-align: center;
}

.data {
  text-align: right;
}

.artigo {
  text-align: justify;
}
```

O `text-align` aplica-se ao elemento **que contém** o texto, como um `<p>`, um `<h1>` ou um `<div>`. Num `<span>` não tem efeito, porque este só ocupa o espaço do próprio texto.

> **Nota:** em colunas estreitas, como no telemóvel, o `justify` pode criar grandes espaços entre as palavras. Nesses casos, prefere `left`.

Para alinhar **verticalmente** um elemento em relação ao texto da mesma linha, como um ícone ao lado de uma palavra, existe a propriedade `vertical-align`:

```css
.icone {
  vertical-align: middle;
}
```

## 5. Decoração de texto

A propriedade `text-decoration` acrescenta linhas ao texto:

| Valor | Resultado |
| --- | --- |
| `underline` | Linha por baixo (sublinhado) |
| `overline` | Linha por cima |
| `line-through` | Linha pelo meio (riscado) |
| `none` | Sem linha |

```css
.preco-antigo {
  text-decoration: line-through;
}

nav a {
  text-decoration: none;
}
```

O uso mais comum é o `none`, para retirar o sublinhado que o navegador aplica aos links.

Também podes escolher o **estilo**, a **cor** e a **espessura** da linha, tudo na mesma declaração:

```css
.erro {
  text-decoration: underline wavy red 2px;
}
```

Os estilos disponíveis são `solid`, `double`, `dotted`, `dashed` e `wavy`.

> **Dica:** evita sublinhar texto que não seja um link, porque os visitantes vão tentar clicar nele. Se tirares o sublinhado aos links no meio de um texto, arranja outra forma de os distinguir.

## 6. Transformação de texto

A propriedade `text-transform` muda as letras para maiúsculas ou minúsculas, sem alterar o que está escrito no HTML:

| Valor | Resultado para "Olá mundo" |
| --- | --- |
| `uppercase` | OLÁ MUNDO |
| `lowercase` | olá mundo |
| `capitalize` | Olá Mundo |
| `none` | Olá mundo |

```css
.botao {
  text-transform: uppercase;
  letter-spacing: 1px;
}
```

> **Nota:** o `capitalize` põe em maiúscula a primeira letra de **todas** as palavras, incluindo "de" e "da". Um título como "história de Portugal" fica "História De Portugal".

## 7. Família de fontes – font-family

A propriedade `font-family` define o tipo de letra. Deve ter **várias opções**, separadas por vírgulas: o navegador usa a primeira que estiver disponível.

```css
body {
  font-family: "Trebuchet MS", Arial, sans-serif;
}
```

Aqui, o navegador tenta usar a Trebuchet MS. Se o dispositivo não a tiver, usa a Arial. Se também não a tiver, usa qualquer letra sem serifa.

- Os nomes com **espaços** escrevem-se entre aspas: `"Times New Roman"`.
- A última opção deve ser uma **família genérica**, que se escreve sem aspas.

| Família genérica | Características | Exemplos |
| --- | --- | --- |
| `serif` | Com pequenos remates nas pontas das letras | Times New Roman, Georgia |
| `sans-serif` | Sem remates, com aspeto mais simples | Arial, Verdana |
| `monospace` | Todos os caracteres têm a mesma largura | Courier New, Consolas |
| `cursive` | Imita a escrita à mão | Comic Sans MS, Brush Script MT |
| `fantasy` | Decorativa | Impact, Papyrus |

> **Dica:** usa no máximo **duas ou três** famílias no mesmo site, por exemplo, uma para os títulos e outra para o texto.

## 8. Estilo de fonte – font-style

A propriedade `font-style` serve sobretudo para pôr o texto em **itálico**:

| Valor | Resultado |
| --- | --- |
| `normal` | Letra direita |
| `italic` | Itálico, com o desenho próprio do tipo de letra |
| `oblique` | A letra normal, apenas inclinada |

```css
.citacao {
  font-style: italic;
}

em {
  font-style: normal;
}
```

O valor `normal` é útil para **retirar** o itálico a elementos que já o têm, como o `<em>`. Na maioria dos tipos de letra, `italic` e `oblique` têm um aspeto muito parecido.

## 9. Espessura de letra – font-weight

A propriedade `font-weight` define se a letra é mais fina ou mais grossa. Aceita palavras ou números:

| Valor | Espessura |
| --- | --- |
| `300` | Fina |
| `400` ou `normal` | Normal |
| `600` | Seminegrito |
| `700` ou `bold` | Negrito |
| `900` | Muito grossa |
| `lighter` e `bolder` | Mais fina ou mais grossa do que a do elemento "pai" |

```css
.destaque {
  font-weight: bold;
}

h2 {
  font-weight: 400;
}
```

> **Nota:** nem todos os tipos de letra têm todas as espessuras. Se a que pediste não existir, o navegador usa a mais próxima. É por isso que, em algumas letras, `600` e `700` parecem iguais.

## 10. Tamanho de letra – font-size

A propriedade `font-size` define o tamanho da letra. Na maioria dos navegadores, o tamanho padrão do texto é **16px**.

| Unidade | Relativa a | Exemplo |
| --- | --- | --- |
| `px` | Nada: é um tamanho fixo | `18px` |
| `em` | Tamanho da letra do elemento "pai" | `1.5em` |
| `rem` | Tamanho da letra da página (`html`) | `1.5rem` = 24px, se a página tiver 16px |
| `%` | Tamanho da letra do elemento "pai" | `150%` |

```css
body {
  font-size: 1rem;
}

h1 {
  font-size: 2.5rem;
}

.nota {
  font-size: 0.875rem;
}
```

Com a letra padrão de 16px, o texto fica com 16px, o `<h1>` com 40px e a nota com 14px.

> **Dica:** prefere `rem`. Se o visitante aumentar o tamanho da letra nas definições do navegador, o texto em `rem` acompanha essa escolha, e o texto em `px` não.

### Juntar tudo com font

A propriedade `font` permite escrever várias propriedades numa só linha, por esta ordem: estilo, espessura, tamanho/altura da linha e família.

```css
p {
  font: italic bold 18px/1.5 Georgia, serif;
}
```

O **tamanho** e a **família** são obrigatórios. Os restantes valores podem ser omitidos e, nesse caso, voltam ao valor padrão.

## Exemplo completo

Um pequeno artigo que usa várias propriedades desta aula:

```html
<article class="artigo">
  <p class="categoria">Viagens</p>
  <h1>Um fim de semana no Porto</h1>
  <p class="autor">Escrito por Ana Silva</p>
  <p class="texto">O Porto descobre-se a pé, entre ruas estreitas, azulejos e miradouros sobre o rio Douro.</p>
  <p>Visita guiada: <span class="preco-antigo">20 €</span> <span class="preco">15 €</span></p>
</article>
```

```css
body {
  font-family: Verdana, Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: #333333;
}

.categoria {
  color: purple;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 2px;
}

h1 {
  font-family: Georgia, serif;
  font-size: 2.25rem;
  line-height: 1.2;
}

.autor {
  font-style: italic;
}

.texto {
  text-indent: 30px;
}

.preco-antigo {
  text-decoration: line-through;
}

.preco {
  color: green;
  font-weight: bold;
}
```

## Conclusão

| Propriedade | Para que serve |
| --- | --- |
| `color` | Cor do texto |
| `direction` | Direção da escrita |
| `text-indent` | Avanço da primeira linha |
| `letter-spacing` | Espaço entre letras |
| `line-height` | Altura da linha |
| `word-spacing` | Espaço entre palavras |
| `white-space` | Tratamento dos espaços e das mudanças de linha |
| `text-align` | Alinhamento horizontal |
| `text-decoration` | Linhas no texto |
| `text-transform` | Maiúsculas e minúsculas |
| `font-family` | Tipo de letra |
| `font-style` | Itálico |
| `font-weight` | Espessura |
| `font-size` | Tamanho |

Um texto bem apresentado não precisa de muitos efeitos: uma letra legível, um bom contraste e espaço suficiente entre as linhas já fazem uma grande diferença.

> **Experimenta:** copia o exemplo completo para um `index.html` e um `estilos.css`. Depois, muda a família e o tamanho da letra do título, centra-o e experimenta vários valores de `line-height` no texto.
