---
titulo: Alterar a página com o DOM
---

Já sabes programar na consola. Agora vais ligar o JavaScript à página: mudar textos, trocar cores, criar e apagar elementos.

## 1. O que é o DOM?

Quando abre uma página, o navegador transforma o HTML numa árvore de objetos, o **DOM** (*Document Object Model*). O JavaScript chega a essa árvore pelo objeto `document`. Se mudares o DOM, a página muda logo.

```
document
└── html
    ├── head
    │   └── title
    └── body
        ├── h1
        └── p
```

## 2. Selecionar elementos

Antes de alterares um elemento, tens de o encontrar. Com `querySelector` usas os **mesmos seletores do CSS**:

```html
<h1 id="titulo">Os meus hobbies</h1>
<p class="hobby">Ler</p>
<p class="hobby">Nadar</p>
```

```js
const titulo = document.querySelector("#titulo");
const primeiro = document.querySelector(".hobby");
const todos = document.querySelectorAll(".hobby");
```

| Método | O que devolve |
| --- | --- |
| `querySelector("...")` | O **primeiro** elemento encontrado, ou `null` |
| `querySelectorAll("...")` | **Todos** os elementos encontrados |
| `getElementById("titulo")` | O elemento com esse `id`, sem `#` |

O resultado de `querySelectorAll` percorre-se como um array:

```js
for (const hobby of document.querySelectorAll(".hobby")) {
  console.log(hobby.textContent);
}
```

> **Erro frequente:** `Cannot read properties of null` ou `Cannot set properties of null` quer dizer que o elemento não foi encontrado. Confirma o seletor e se o `<script>` tem `defer`.

## 3. Alterar o conteúdo

O `textContent` lê ou muda o texto de um elemento:

```js
const titulo = document.querySelector("#titulo");
titulo.textContent = "Os meus passatempos";
```

Existe também o `innerHTML`, que interpreta tags HTML.

> **Segurança:** nunca coloques em `innerHTML` um texto escrito pelo utilizador. Alguém podia escrever código malicioso, e a página executava-o. Para texto, usa sempre `textContent`.

## 4. Alterar atributos

Muitos atributos são propriedades do elemento:

```js
const imagem = document.querySelector("img");
imagem.src = "gato.jpg";
imagem.alt = "Gato a dormir";

const ligacao = document.querySelector("a");
ligacao.href = "contactos.html";
```

## 5. Alterar o estilo

### 5.1. Com classes

É a melhor forma: o aspeto fica no CSS, e o JavaScript só liga e desliga classes.

```css
.destaque {
  background-color: gold;
  font-weight: bold;
}
```

```js
const paragrafo = document.querySelector("p");

paragrafo.classList.add("destaque"); // põe a classe
paragrafo.classList.remove("destaque"); // tira a classe
paragrafo.classList.toggle("destaque"); // se tem, tira; se não tem, põe
```

### 5.2. Com style

Serve para valores calculados no momento. As propriedades com hífen escrevem-se em camelCase, por isso `background-color` passa a `backgroundColor`:

```js
const barra = document.querySelector(".barra");
const percentagem = 75;

barra.style.width = `${percentagem}%`;
barra.style.backgroundColor = "green";
```

## 6. Criar e apagar elementos

Criar um elemento tem três passos: **criar**, **preencher** e **colocar na página**.

```html
<ul id="lista"></ul>
```

```js
const lista = document.querySelector("#lista");

const item = document.createElement("li"); // 1. criar
item.textContent = "Leite"; // 2. preencher
lista.append(item); // 3. colocar na página
```

Para apagares um elemento, usa `item.remove()`.

## 7. Exemplo completo: mostrar uma lista

Este exemplo cria a página a partir de um array de objetos. Se acrescentares uma disciplina ao array, ela aparece sozinha na lista.

```html
<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <title>Disciplinas</title>
  <style>
    .barata { color: green; font-weight: bold; }
  </style>
</head>
<body>
  <h1>Disciplinas</h1>
  <ul id="disciplinas"></ul>
  <p id="resumo"></p>

  <script>
    const disciplinas = [
      { nome: "Inglês", preco: 18 },
      { nome: "Matemática", preco: 20 },
      { nome: "Francês", preco: 18 },
    ];

    const lista = document.querySelector("#disciplinas");

    for (const disciplina of disciplinas) {
      const item = document.createElement("li");
      item.textContent = `${disciplina.nome}: ${disciplina.preco} €`;
      if (disciplina.preco < 20) {
        item.classList.add("barata");
      }
      lista.append(item);
    }

    document.querySelector("#resumo").textContent = `Temos ${disciplinas.length} disciplinas.`;
  </script>
</body>
</html>
```

Aqui o `<script>` está no fim do `<body>`, por isso os elementos já existem quando o código é executado.

## Conclusão

Com o DOM, selecionas um elemento (`querySelector`), mudas o texto (`textContent`), o aspeto (`classList`) ou os atributos, e crias elementos novos (`createElement` e `append`). Falta só saber **quando** o fazer. É o tema da próxima aula: os eventos.

## Exercícios

1. Como selecionas o elemento com `id="menu"`?
2. Qual é a diferença entre `querySelector` e `querySelectorAll`?
3. Escreve a instrução que muda o texto do primeiro `<h1>` para "Bem-vindo".
4. Porque é preferível usar `classList` em vez de `style`?
5. A partir do array `["Lisboa", "Porto", "Faro"]`, cria um `<li>` por cidade dentro de `<ul id="cidades">`.

### Soluções

1. `document.querySelector("#menu")`
2. O primeiro devolve só um elemento; o segundo devolve todos.
3. `document.querySelector("h1").textContent = "Bem-vindo";`
4. Porque o aspeto fica todo no CSS e o código fica mais fácil de alterar.
5. Uma solução possível:

   ```js
   const cidades = ["Lisboa", "Porto", "Faro"];
   const lista = document.querySelector("#cidades");

   for (const cidade of cidades) {
     const item = document.createElement("li");
     item.textContent = cidade;
     lista.append(item);
   }
   ```
