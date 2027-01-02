---
titulo: JSON, Ajax e guardar dados
---

Até agora, os dados estavam escritos no código e desapareciam ao fechar a página. Nesta aula vais **guardá-los no navegador** e **ir buscá-los a um ficheiro**, sem recarregar a página.

## 1. JSON

O **JSON** (*JavaScript Object Notation*) é um formato de texto para guardar e trocar dados. É parecido com os objetos que já conheces:

```json
[
  { "nome": "Inglês", "preco": 18, "online": true },
  { "nome": "Matemática", "preco": 20, "online": false }
]
```

Mas tem regras mais rígidas:

- As propriedades e os textos ficam sempre entre **aspas duplas**.
- Não há vírgula depois do último valor.
- Não pode ter comentários nem funções.

Para converteres entre objetos e JSON:

```js
const aluno = { nome: "Rui", idade: 14 };

const texto = JSON.stringify(aluno); // objeto para texto
console.log(texto); // {"nome":"Rui","idade":14}

const objeto = JSON.parse(texto); // texto para objeto
console.log(objeto.nome); // Rui
```

## 2. Guardar dados com localStorage

O `localStorage` guarda textos no navegador. Continuam lá mesmo depois de fechares a página:

```js
localStorage.setItem("nome", "Rui"); // guardar
const nome = localStorage.getItem("nome"); // ler (ou null, se não existir)
localStorage.removeItem("nome"); // apagar
```

Como só guarda **texto**, usa JSON para arrays e objetos:

```js
const tarefas = ["Estudar", "Ler"];
localStorage.setItem("tarefas", JSON.stringify(tarefas));

const guardadas = JSON.parse(localStorage.getItem("tarefas")) ?? [];
```

O `?? []` quer dizer: se ainda não houver nada guardado, usa uma lista vazia.

> **Segurança:** não guardes palavras-passe nem dados sensíveis no `localStorage`. Qualquer código da página consegue lê-los.

## 3. O que é o Ajax?

**Ajax** é a técnica de pedir dados a um servidor **sem recarregar a página**. É assim que aparecem novas publicações quando deslizas uma rede social.

O nome vem de *Asynchronous JavaScript and XML*. Hoje quase sempre se usa JSON em vez de XML, e a função `fetch` em vez do antigo `XMLHttpRequest`.

### Código assíncrono

Ir buscar dados demora. Em vez de bloquear a página, o JavaScript faz o pedido e continua. A resposta chega mais tarde, e é isso que significa **assíncrono**.

Para esperares pela resposta, usa `await`, dentro de uma função marcada com `async`:

```js
async function carregar() {
  const resposta = await fetch("servicos.json");
  const servicos = await resposta.json();
  console.log(servicos);
}

carregar();
```

1. O `fetch` faz o pedido, e o `await` espera pela resposta.
2. O `resposta.json()` lê a resposta e transforma-a num objeto ou array.

## 4. Tratar os erros

A Internet pode falhar ou o ficheiro pode não existir. Com `try` e `catch`, o programa não para quando há um erro:

```js
async function carregar() {
  try {
    const resposta = await fetch("servicos.json");
    if (!resposta.ok) {
      throw new Error(`Erro ${resposta.status}`);
    }
    return await resposta.json();
  } catch (erro) {
    console.error(erro);
    return [];
  }
}
```

> **Atenção:** se o ficheiro não existir (erro 404), o `fetch` não dá erro sozinho. Por isso é preciso verificar `resposta.ok`.

## 5. Exemplo completo: lista de serviços

Cria estes dois ficheiros na mesma pasta. Primeiro, o `servicos.json`:

```json
[
  { "nome": "Explicações", "descricao": "Aulas individuais ou em grupo." },
  { "nome": "Traduções", "descricao": "Inglês, francês e português." }
]
```

Depois, o `index.html`:

```html
<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <title>Serviços</title>
</head>
<body>
  <h1>Serviços</h1>
  <div id="menu"></div>
  <p id="detalhe" role="status">A carregar…</p>

  <script>
    const menu = document.querySelector("#menu");
    const detalhe = document.querySelector("#detalhe");

    async function carregarServicos() {
      try {
        const resposta = await fetch("servicos.json");
        if (!resposta.ok) {
          throw new Error(`Erro ${resposta.status}`);
        }
        const servicos = await resposta.json();

        for (const servico of servicos) {
          const botao = document.createElement("button");
          botao.textContent = servico.nome;
          botao.addEventListener("click", () => {
            detalhe.textContent = servico.descricao;
          });
          menu.append(botao);
        }
        detalhe.textContent = "Escolhe um serviço.";
      } catch (erro) {
        console.error(erro);
        detalhe.textContent = "Não foi possível carregar os serviços.";
      }
    }

    carregarServicos();
  </script>
</body>
</html>
```

> **Não funciona com duplo clique!** Por segurança, o navegador não deixa usar `fetch` em ficheiros abertos diretamente do computador (com um endereço que começa por `file://`). No Visual Studio Code, instala a extensão **Live Server**, clica no `index.html` com o botão direito e escolhe **Open with Live Server**.

## Conclusão

O JSON é o formato usado para trocar dados. Com `localStorage`, guardas informação no navegador. Com `fetch` e `await`, vais buscar dados sem recarregar a página, e com `try` e `catch` preparas o programa para quando algo falha.

## Exercícios

1. Que função transforma um objeto em texto JSON?
2. O que está errado neste JSON? `{ nome: 'Ana' }`
3. Como guardas o array `[1, 2, 3]` no `localStorage`, com o nome `numeros`?
4. Porque é preciso o `await` antes de `fetch`?
5. O que acontece no exemplo completo se o ficheiro `servicos.json` não existir?

### Soluções

1. `JSON.stringify()`.
2. Faltam as aspas duplas. O correto é `{ "nome": "Ana" }`.
3. `localStorage.setItem("numeros", JSON.stringify([1, 2, 3]));`
4. Porque a resposta demora a chegar, e o `await` espera por ela.
5. O `resposta.ok` é `false`, o código passa para o `catch` e a página mostra "Não foi possível carregar os serviços."
