---
titulo: Eventos
---

Um **evento** é algo que acontece na página: um clique, uma tecla, o rato a passar por cima. Com eventos, o teu código fica à espera e reage no momento certo.

## 1. Ouvir um evento

Usa `addEventListener`, com o nome do evento e a função a executar:

```html
<button id="botao">Clica aqui</button>
<p id="mensagem"></p>
```

```js
const botao = document.querySelector("#botao");
const mensagem = document.querySelector("#mensagem");

botao.addEventListener("click", () => {
  mensagem.textContent = "Clicaste no botão!";
});
```

Lê-se assim: "quando houver um clique no botão, executa esta função".

Também podes usar uma função que já existe. Nesse caso, escreve só o nome, **sem parênteses**:

```js
function saudar() {
  alert("Olá!");
}

document.querySelector("#botao").addEventListener("click", saudar);
```

Com `saudar()`, a função era executada logo, sem esperar pelo clique.

> **Nota:** em código antigo vais ver os eventos escritos no HTML, como `<button onclick="saudar()">`. Funciona, mas mistura o conteúdo com o comportamento. Prefere `addEventListener`.

## 2. Eventos mais usados

| Evento | Quando acontece |
| --- | --- |
| `click` | Clique num elemento |
| `dblclick` | Duplo clique |
| `mouseenter` e `mouseleave` | O rato entra ou sai do elemento |
| `keydown` | Uma tecla é carregada |
| `input` | O texto de um campo muda |
| `change` | O valor de um campo é confirmado ou escolhido |
| `submit` | Um formulário é enviado |
| `scroll` | A página desliza |

## 3. O objeto do evento

A função recebe um objeto com informação sobre o que aconteceu. Costuma chamar-se `event`:

```js
document.addEventListener("keydown", (event) => {
  console.log(`Carregaste na tecla ${event.key}`);
});
```

| Propriedade ou método | O que dá |
| --- | --- |
| `event.target` | O elemento onde o evento aconteceu |
| `event.key` | A tecla carregada |
| `event.preventDefault()` | Impede o comportamento normal, como seguir um link ou enviar um formulário |

## 4. Exemplo: um contador

```html
<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <title>Contador</title>
</head>
<body>
  <button id="menos">-</button>
  <strong id="valor">0</strong>
  <button id="mais">+</button>

  <script>
    let contador = 0;
    const valor = document.querySelector("#valor");

    function mudar(quantidade) {
      contador += quantidade;
      valor.textContent = contador;
    }

    document.querySelector("#mais").addEventListener("click", () => mudar(1));
    document.querySelector("#menos").addEventListener("click", () => mudar(-1));
  </script>
</body>
</html>
```

O número fica guardado na variável `contador`, e a página só o mostra. Separar os **dados** do que aparece no ecrã torna os programas mais simples.

## 5. Exemplo: modo escuro

```css
.escuro {
  background-color: #222;
  color: white;
}
```

```js
document.querySelector("#tema").addEventListener("click", () => {
  document.body.classList.toggle("escuro");
});
```

Com uma classe e um `toggle`, consegues fazer também menus, janelas e perguntas que abrem e fecham.

## 6. Vários elementos

Para ouvires o mesmo evento em vários elementos, podes percorrê-los:

```js
for (const cartao of document.querySelectorAll(".cartao")) {
  cartao.addEventListener("click", () => cartao.classList.toggle("aberto"));
}
```

Se os elementos forem criados mais tarde, coloca **um só evento no elemento pai** e vê onde foi o clique. Esta técnica chama-se **delegação de eventos**:

```js
document.querySelector("#lista").addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (item) {
    item.classList.toggle("feito");
  }
});
```

O `closest("li")` procura o `<li>` onde se clicou, mesmo que o clique tenha sido num elemento lá dentro.

## 7. Executar mais tarde

| Função | O que faz |
| --- | --- |
| `setTimeout(funcao, 2000)` | Executa **uma vez**, daqui a 2 segundos |
| `setInterval(funcao, 1000)` | Executa **de segundo a segundo** |
| `clearInterval(id)` | Para a repetição |

O tempo é dado em **milissegundos**: 1000 é um segundo.

```js
let segundos = 3;

const relogio = setInterval(() => {
  console.log(segundos);
  segundos--;
  if (segundos === 0) {
    clearInterval(relogio);
  }
}, 1000);
```

Este código mostra 3, 2 e 1, com um segundo de intervalo.

## Conclusão

Com `addEventListener`, o teu código reage ao que o utilizador faz. A função pode receber o objeto `event`, com os detalhes do que aconteceu. Para mudares o aspeto, liga e desliga classes.

> **Acessibilidade:** usa `<button>` para o que se clica. Um `<button>` funciona com o teclado e com leitores de ecrã, e um `<div>` não.

## Exercícios

1. Que evento usas para reagir a uma tecla?
2. O que está errado? `botao.addEventListener("click", mostrar());`
3. Para que serve `event.preventDefault()`?
4. Quantos milissegundos são 5 segundos?
5. Cria um botão que mostra e esconde um parágrafo, com uma classe `escondido`.

### Soluções

1. `keydown`.
2. Os parênteses em `mostrar()` executam a função logo. O correto é `botao.addEventListener("click", mostrar);`
3. Para impedir o comportamento normal do navegador.
4. 5000.
5. Uma solução possível:

   ```html
   <style>
     .escondido { display: none; }
   </style>

   <button id="alternar">Mostrar ou esconder</button>
   <p id="texto">Olá! Sou o parágrafo.</p>

   <script>
     document.querySelector("#alternar").addEventListener("click", () => {
       document.querySelector("#texto").classList.toggle("escondido");
     });
   </script>
   ```
