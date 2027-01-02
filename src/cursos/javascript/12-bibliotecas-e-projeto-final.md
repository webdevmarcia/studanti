---
titulo: Bibliotecas externas e projeto final
---

Nesta última aula vais aprender a usar código feito por outras pessoas e juntar tudo o que aprendeste num projeto: uma **lista de tarefas**.

## 1. Bibliotecas externas

Uma **biblioteca** é um conjunto de código já pronto, que podes usar nos teus projetos. Em vez de programares um mapa do zero, usas uma biblioteca de mapas.

| Biblioteca | Para que serve |
| --- | --- |
| **Leaflet** | Mapas interativos |
| **Chart.js** | Gráficos |
| **Swiper** | Galerias que deslizam |
| **jQuery** | Simplificava o DOM; ainda existe em muitos sites antigos |

Há duas formas de as adicionar:

- **Por CDN:** um `<link>` ou `<script>` com o endereço da biblioteca. É a mais simples para começar.
- **Com npm:** instala-se no computador, e usa-se em projetos maiores.

### Exemplo: um mapa com Leaflet

```html
<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <title>Mapa</title>
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
  <style>
    #mapa { height: 400px; }
  </style>
</head>
<body>
  <h1>Onde estamos</h1>
  <div id="mapa"></div>

  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    const mapa = L.map("mapa").setView([38.7139, -9.1394], 14);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; Contribuidores do OpenStreetMap",
    }).addTo(mapa);

    L.marker([38.7139, -9.1394]).addTo(mapa).bindPopup("Estamos aqui!");
  </script>
</body>
</html>
```

O `<script>` da biblioteca tem de vir **antes** do teu. Os dois números são a latitude e a longitude, e o `14` é o zoom. Sem uma altura definida no CSS, o mapa não aparece.

> **Antes de usares uma biblioteca**, confirma que é conhecida, que continua a ser atualizada e que a licença permite o teu uso. E pergunta-te se precisas mesmo dela: cada biblioteca torna a página mais pesada.

## 2. Projeto final: lista de tarefas

A aplicação vai permitir:

- acrescentar tarefas;
- marcá-las como feitas;
- apagá-las;
- ver quantas faltam;
- manter a lista guardada depois de fechar a página.

Cria uma pasta `tarefas` com três ficheiros: `index.html`, `estilos.css` e `script.js`.

### Passo 1: o HTML

```html
<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>As minhas tarefas</title>
  <link rel="stylesheet" href="estilos.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main>
    <h1>As minhas tarefas</h1>

    <form id="formulario">
      <label for="nova">Nova tarefa</label>
      <input id="nova" type="text" required>
      <button>Adicionar</button>
    </form>

    <ul id="lista"></ul>
    <p id="resumo" role="status"></p>
  </main>
</body>
</html>
```

### Passo 2: o CSS

```css
body {
  font-family: Arial, sans-serif;
  background-color: #f4f1fa;
}

main {
  max-width: 480px;
  margin: 40px auto;
  padding: 24px;
  background-color: white;
  border-radius: 12px;
}

ul {
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
}

li label {
  flex: 1;
}

.feita {
  color: #6b6b6b;
  text-decoration: line-through;
}
```

### Passo 3: os dados

No `script.js`, começa por selecionar os elementos e ler as tarefas guardadas. Cada tarefa é um objeto com o texto e a indicação de estar feita:

```js
const formulario = document.querySelector("#formulario");
const campo = document.querySelector("#nova");
const lista = document.querySelector("#lista");
const resumo = document.querySelector("#resumo");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) ?? [];
```

### Passo 4: mostrar as tarefas

Esta função apaga a lista e volta a desenhá-la a partir do array. Assim, a página mostra sempre o que está nos dados:

```js
function mostrar() {
  lista.textContent = "";

  for (const tarefa of tarefas) {
    const item = document.createElement("li");
    const etiqueta = document.createElement("label");
    const caixa = document.createElement("input");
    const apagar = document.createElement("button");

    caixa.type = "checkbox";
    caixa.checked = tarefa.feita;
    caixa.addEventListener("change", () => {
      tarefa.feita = caixa.checked;
      atualizar();
    });

    etiqueta.append(caixa, ` ${tarefa.texto}`);
    etiqueta.classList.toggle("feita", tarefa.feita);

    apagar.textContent = "Apagar";
    apagar.addEventListener("click", () => {
      tarefas = tarefas.filter((outra) => outra !== tarefa);
      atualizar();
    });

    item.append(etiqueta, apagar);
    lista.append(item);
  }

  const porFazer = tarefas.filter((tarefa) => !tarefa.feita).length;
  resumo.textContent = `Tarefas por fazer: ${porFazer}`;
}
```

O `toggle` com um segundo valor põe a classe se for `true` e tira-a se for `false`.

### Passo 5: guardar e acrescentar

```js
function atualizar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
  mostrar();
}

formulario.addEventListener("submit", (event) => {
  event.preventDefault();
  const texto = campo.value.trim();
  if (texto === "") return;

  tarefas.push({ texto, feita: false });
  campo.value = "";
  atualizar();
});

mostrar();
```

Repara que `{ texto, feita: false }` é uma forma curta de escrever `{ texto: texto, feita: false }`.

### Passo 6: testar

1. Acrescenta duas tarefas.
2. Marca uma como feita. O número de tarefas por fazer deve diminuir.
3. Fecha a página e volta a abri-la. As tarefas devem continuar lá.
4. Apaga uma tarefa.

Se alguma coisa não funcionar, abre a consola com **F12** e procura a linha do erro.

## Conclusão

| No projeto | Onde aprendeste |
| --- | --- |
| Array de objetos | Aulas 6 e 7 |
| Criar elementos e mudar classes | Aula 8 |
| Cliques e alterações | Aula 9 |
| Formulário e validação | Aula 10 |
| JSON e `localStorage` | Aula 11 |

Parabéns, chegaste ao fim do curso! A melhor forma de continuares a aprender é construir coisas tuas, mesmo pequenas.

## Exercícios

1. Porque é que o `<script>` da biblioteca vem antes do teu?
2. No projeto, porque usámos `textContent` e `append` em vez de `innerHTML`?
3. Como podes impedir tarefas repetidas?
4. Acrescenta um botão **Apagar feitas**, que retira todas as tarefas concluídas.

### Soluções

1. Porque o teu código usa funções que só existem depois de a biblioteca carregar.
2. Porque o texto é escrito pelo utilizador, e o `innerHTML` podia executar código malicioso.
3. Antes do `push`, verifica se já existe: `if (tarefas.some((tarefa) => tarefa.texto === texto)) return;`. O `some` devolve `true` se algum elemento cumprir a condição.
4. No HTML, a seguir à lista, acrescenta `<button id="limpar">Apagar feitas</button>`. No JavaScript:

   ```js
   document.querySelector("#limpar").addEventListener("click", () => {
     tarefas = tarefas.filter((tarefa) => !tarefa.feita);
     atualizar();
   });
   ```
