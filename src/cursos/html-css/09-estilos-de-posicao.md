---
titulo: Estilos de posição
---

Até aqui, os elementos apareceram na página pela ordem em que os escreveste no HTML. Nesta aula vais aprender a **mudar o sítio** onde ficam, a pôr uns por cima dos outros e a controlar o **espaço** à volta e dentro de cada caixa.

> **Nota:** é comum ouvir falar do "atributo" `position` ou `margin`. Em CSS, o nome correto é **propriedade**. Os atributos pertencem ao HTML, como o `href` ou o `class`.

## 1. A propriedade position

A propriedade `position` define **como** um elemento é posicionado. Depois, usam-se as propriedades `top`, `right`, `bottom` e `left` para indicar **onde** fica.

| Valor | Posição calculada a partir de | Mantém o seu espaço na página? |
| --- | --- | --- |
| `static` | Ordem normal da página | Sim |
| `relative` | O seu próprio lugar original | Sim |
| `fixed` | A janela do navegador | Não |
| `absolute` | O elemento "pai" posicionado mais próximo | Não |
| `sticky` | O seu lugar e, ao deslizar, a margem do ecrã | Sim |

Um elemento está **posicionado** quando o seu `position` é diferente de `static`.

### 1.1. Static

É o valor **padrão**. O elemento segue a ordem normal da página, e as propriedades `top`, `right`, `bottom` e `left` **não têm efeito**:

```css
.caixa {
  position: static;
  top: 50px; /* é ignorado */
}
```

Raramente é preciso escrevê-lo. Serve sobretudo para anular outra regra, por exemplo no telemóvel.

### 1.2. Relative

O elemento desloca-se em relação ao **lugar onde estaria** normalmente:

```css
.caixa {
  position: relative;
  top: 20px;
  left: 30px;
}
```

Esta caixa fica 20px **mais abaixo** e 30px **mais à direita**. Parece ao contrário, mas a lógica é simples: `top: 20px` acrescenta 20px de distância em cima, o que empurra a caixa para baixo.

O espaço original **continua reservado**, por isso os outros elementos não se mexem, e a caixa pode ficar por cima deles.

O `relative` tem ainda outro uso, muito frequente: servir de **referência** a um elemento `absolute`, como vais ver no ponto 1.4.

### 1.3. Fixed

O elemento fica preso à **janela do navegador** e não se move quando a página desliza:

```css
.voltar-ao-topo {
  position: fixed;
  right: 20px;
  bottom: 20px;
}
```

É usado em botões de ajuda, botões de "voltar ao topo" e menus sempre visíveis.

Um elemento `fixed` deixa de ocupar espaço, e o conteúdo passa por baixo dele. Se fixares um menu no topo, reserva esse espaço no `body`:

```css
.menu {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 60px;
  background-color: purple;
}

body {
  padding-top: 60px;
}
```

### 1.4. Absolute

O elemento posiciona-se em relação ao elemento "pai" **posicionado** mais próximo. Se não houver nenhum, usa a página como referência.

Por isso, a combinação habitual é `relative` no "pai" e `absolute` no "filho":

```html
<div class="produto">
  <p>Ténis de corrida</p>
  <span class="etiqueta">Novo</span>
</div>
```

```css
.produto {
  position: relative;
  width: 250px;
  height: 150px;
  border: 1px solid gray;
}

.etiqueta {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 4px 8px;
  color: white;
  background-color: tomato;
}
```

A etiqueta fica no canto superior direito do produto. Sem o `position: relative`, iria para o canto da página.

Um elemento `absolute` **sai da ordem normal**: os outros ocupam o lugar dele, como se não existisse.

> **Dica:** se um elemento `absolute` aparecer num sítio inesperado, confirma primeiro se o "pai" tem `position: relative`. É o erro mais comum.

### 1.5. Sticky

O `sticky` junta o `relative` e o `fixed`. O elemento desliza com a página até chegar ao ponto indicado e, a partir daí, **fica colado**:

```css
.titulo-seccao {
  position: sticky;
  top: 0;
  background-color: white;
}
```

Este título desliza normalmente, mas, ao chegar ao topo do ecrã, fica lá preso. Só se solta quando o elemento "pai" termina.

Para funcionar:

- É obrigatório indicar uma distância, como `top: 0`.
- O "pai" tem de ser mais alto do que o elemento, para haver espaço para deslizar.
- Um elemento "pai" com `overflow: hidden`, `auto` ou `scroll` pode impedir o efeito.

## 2. A propriedade float

A propriedade `float` encosta um elemento à esquerda ou à direita, e o **texto passa a contorná-lo**, como nas revistas:

| Valor | Resultado |
| --- | --- |
| `left` | Encosta à esquerda |
| `right` | Encosta à direita |
| `none` | Não flutua (padrão) |

```html
<img class="foto" src="imagens/gato.jpg" alt="Gato a dormir no sofá">
<p>Os gatos dormem muitas horas por dia. Escolhem sítios quentes e tranquilos, e mudam de lugar conforme a hora e a estação do ano.</p>
```

```css
.foto {
  float: left;
  width: 200px;
  margin-right: 20px;
  margin-bottom: 10px;
}
```

A imagem fica à esquerda e o texto à direita. Se o texto for mais comprido do que a imagem, continua por baixo dela. As margens evitam que fique colado.

> **Nota:** durante muitos anos, o `float` foi usado para criar colunas e páginas inteiras. Hoje, usa-se **Flexbox** ou **Grid** para isso, e o `float` fica para o texto à volta de imagens.

## 3. A propriedade clear

Depois de um elemento com `float`, os seguintes também sobem para o lado dele. A propriedade `clear` impede isso e obriga o elemento a começar **por baixo**:

| Valor | Começa por baixo dos elementos que flutuam |
| --- | --- |
| `left` | À esquerda |
| `right` | À direita |
| `both` | Dos dois lados |
| `none` | Nenhum: pode ficar ao lado (padrão) |

```css
.rodape {
  clear: both;
}
```

O `clear` aplica-se ao elemento que vem **a seguir**, e não ao que flutua.

Há outro problema comum: se uma caixa só tiver elementos com `float`, fica **sem altura**, e o fundo e a borda parecem desaparecer. Para a caixa envolver os elementos, usa `display: flow-root`:

```css
.caixa {
  display: flow-root;
  border: 1px solid gray;
}
```

> **Nota:** em sites mais antigos, vais encontrar a mesma solução com uma classe chamada `clearfix`, que usa `::after` e `clear: both`.

## 4. A propriedade z-index

Quando dois elementos se sobrepõem, a propriedade `z-index` define **qual fica à frente**. Imagina folhas de papel empilhadas: quanto maior o número, mais acima está a folha.

```html
<div class="caixa roxa">Roxa</div>
<div class="caixa laranja">Laranja</div>
```

```css
.caixa {
  position: absolute;
  width: 120px;
  height: 120px;
}

.roxa {
  top: 20px;
  left: 20px;
  background-color: purple;
  z-index: 2;
}

.laranja {
  top: 60px;
  left: 60px;
  background-color: orange;
  z-index: 1;
}
```

A caixa roxa fica à frente, porque 2 é maior do que 1. Sem `z-index`, ficaria à frente a laranja, por ser a **última** no HTML.

- O `z-index` precisa de um elemento **posicionado**. Com `position: static`, em geral não tem efeito.
- Aceita números negativos, que podem colocar o elemento atrás do conteúdo.
- Os "filhos" ficam presos ao nível do "pai": se o "pai" tiver `z-index: 1`, um "filho" com `z-index: 999` continua atrás de um elemento de fora com `z-index: 2`.

> **Dica:** usa valores simples e espaçados, como 10, 20 e 30. Assim, tens lugar para acrescentar outro pelo meio, sem recorrer a números como 99999.

## 5. A propriedade margin

A `margin` é o espaço **fora** da borda, que afasta o elemento dos outros. Cada lado tem a sua propriedade:

```css
.cartao {
  margin-top: 10px;
  margin-right: 20px;
  margin-bottom: 30px;
  margin-left: 20px;
}
```

A margem é sempre **transparente** e pode ter valores negativos, que aproximam ou sobrepõem os elementos.

> **Nota:** as margens verticais de dois blocos seguidos **não se somam**: fica só a maior. Se um parágrafo tiver 30px em baixo e o seguinte tiver 20px em cima, a distância é de 30px, e não de 50px. Chama-se a isto **colapso de margens**.

### 5.1. Margin – shortcode

A forma abreviada junta os quatro lados numa linha. A ordem segue os ponteiros do relógio, a começar em cima:

| Número de valores | Exemplo | Aplica-se a |
| --- | --- | --- |
| **1** | `margin: 10px;` | Todos os lados |
| **2** | `margin: 10px 20px;` | Cima e baixo / direita e esquerda |
| **3** | `margin: 10px 20px 30px;` | Cima / direita e esquerda / baixo |
| **4** | `margin: 10px 20px 30px 40px;` | Cima / direita / baixo / esquerda |

O zero não precisa de unidade: `margin: 0;`.

### 5.2. O valor auto

Com `auto`, o navegador calcula a margem. Nos dois lados, divide o espaço livre em partes iguais e **centra** a caixa na horizontal:

```css
.pagina {
  width: 600px;
  max-width: 100%;
  margin: 0 auto;
}
```

Para funcionar, o elemento tem de ser um **bloco** e ter uma largura definida com `width` ou `max-width`. Sem isso, já ocupa a linha toda e não sobra espaço para dividir.

- Com `margin-left: auto`, a caixa encosta à **direita**.
- O `auto` em cima e em baixo vale 0 num bloco normal, por isso **não centra na vertical**.
- Para centrar o **texto** dentro da caixa, usa `text-align: center`.

## 6. A propriedade padding

O `padding` é o espaço **dentro** da caixa, entre o conteúdo e a borda. Também tem uma propriedade para cada lado:

```css
.cartao {
  padding-top: 10px;
  padding-right: 20px;
  padding-bottom: 10px;
  padding-left: 20px;
}
```

| | `margin` | `padding` |
| --- | --- | --- |
| Onde fica | Fora da borda | Dentro da borda |
| Mostra a cor de fundo do elemento? | Não | Sim |
| Aceita valores negativos? | Sim | Não |
| Aceita `auto`? | Sim | Não |

> **Dica:** para afastar a caixa das **outras**, usa `margin`. Para afastar o texto da **própria borda**, usa `padding`.

### 6.1. Padding – shortcode

A forma abreviada segue a mesma ordem da `margin`:

```css
.a { padding: 20px; }                /* todos os lados */
.b { padding: 10px 20px; }           /* cima e baixo / direita e esquerda */
.c { padding: 10px 20px 30px; }      /* cima / direita e esquerda / baixo */
.d { padding: 10px 20px 30px 40px; } /* cima / direita / baixo / esquerda */
```

### 6.2. Padding e o elemento width

Por defeito, a propriedade `width` define apenas a largura do **conteúdo**. O `padding` e a borda **somam-se** a esse valor:

```css
.caixa {
  width: 300px;
  padding: 20px;
  border: 5px solid purple;
}
```

| Parte | Cálculo | Largura |
| --- | --- | --- |
| Conteúdo | | 300px |
| Padding | 20 + 20 | 40px |
| Borda | 5 + 5 | 10px |
| **Total** | | **350px** |

A caixa ocupa 350px, e não 300px. Para a largura **incluir** o `padding` e a borda, usa `box-sizing: border-box`:

```css
.caixa {
  box-sizing: border-box;
  width: 300px;
  padding: 20px;
  border: 5px solid purple;
}
```

Agora a caixa ocupa exatamente 300px, e o conteúdo fica com 250px.

Como facilita muito as contas, é habitual aplicar esta regra a toda a página, no início do ficheiro CSS:

```css
*, *::before, *::after {
  box-sizing: border-box;
}
```

> **Nota:** a `margin` nunca faz parte da largura da caixa, nem com `border-box`.

## Exemplo completo

Uma página com um menu que fica colado ao topo, um cartão com etiqueta e um botão fixo:

```html
<nav class="menu">Loja da Ana</nav>

<main class="pagina">
  <article class="produto">
    <span class="etiqueta">Novo</span>
    <div class="imagem"></div>
    <h2>Mochila de viagem</h2>
    <p>Leve, resistente e com espaço para o computador. Tem três bolsos exteriores e alças ajustáveis.</p>
    <p class="preco">45 €</p>
  </article>
</main>

<a class="ajuda" href="#">Ajuda</a>
```

```css
*, *::before, *::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 1500px; /* só para poderes deslizar a página */
  font-family: Arial, sans-serif;
}

.menu {
  position: sticky;
  top: 0;
  z-index: 10;
  padding: 16px 20px;
  color: white;
  background-color: purple;
}

.pagina {
  max-width: 500px;
  margin: 40px auto;
  padding: 0 20px;
}

.produto {
  position: relative;
  padding: 20px;
  border: 1px solid #cccccc;
}

.etiqueta {
  position: absolute;
  top: -12px;
  right: 20px;
  padding: 4px 12px;
  color: white;
  background-color: #b3361b;
}

.imagem {
  float: left;
  width: 120px;
  height: 120px;
  margin: 0 20px 10px 0;
  background-color: #d9cce6;
}

.produto h2 {
  margin-top: 0;
}

.preco {
  clear: both;
  font-weight: bold;
}

.ajuda {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 20;
  padding: 12px 20px;
  color: white;
  background-color: teal;
}
```

Ao deslizar a página, o menu fica no topo e o cartão passa por baixo dele, porque o menu tem um `z-index` maior. O botão de ajuda nunca sai do canto.

## Conclusão

| Propriedade | Para que serve |
| --- | --- |
| `position` | Forma de posicionar o elemento |
| `top`, `right`, `bottom`, `left` | Distância a cada lado da referência |
| `float` | Encostar um elemento e deixar o texto contorná-lo |
| `clear` | Começar por baixo dos elementos com `float` |
| `z-index` | Ordem dos elementos sobrepostos |
| `margin` | Espaço fora da caixa |
| `padding` | Espaço dentro da caixa |
| `box-sizing` | O que conta para a largura e a altura |

O `position` muda o lugar dos elementos, o `z-index` decide qual fica à frente, e a `margin` e o `padding` criam o espaço que deixa a página respirar.

> **Experimenta:** copia o exemplo completo para um `index.html` e um `estilos.css`. Depois, retira o `position: relative` do `.produto` e vê para onde vai a etiqueta, muda o `float` da imagem para `right` e troca o `sticky` do menu por `fixed`. O que acontece ao cartão?
