---
titulo: Introdução ao JavaScript
---

O HTML dá a estrutura a uma página e o CSS dá-lhe o aspeto. O **JavaScript** dá-lhe **comportamento**: é com ele que um botão responde a um clique, um formulário avisa que falta um campo ou um preço se calcula sozinho.

Para este curso, convém já conheceres o básico de HTML e CSS. Se ainda não conheces, começa pelo curso de [HTML & CSS](/cursos/html-css/).

## 1. O que é o JavaScript?

O JavaScript é uma **linguagem de programação**: serve para dar instruções ao computador, passo a passo. Foi criado em 1995 por Brendan Eich, para o navegador Netscape, e hoje funciona em todos os navegadores.

| Linguagem | Função | Numa casa seria |
| --- | --- | --- |
| **HTML** | Estrutura | As paredes |
| **CSS** | Aspeto | A pintura |
| **JavaScript** | Comportamento | A eletricidade |

> **Nota:** JavaScript e **Java** são linguagens diferentes. Só o nome é parecido.

## 2. Onde se escreve?

### 2.1. Dentro do HTML

O código escreve-se entre as tags `<script>` e `</script>`:

```html
<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <title>O meu primeiro JavaScript</title>
</head>
<body>
  <h1>Olá!</h1>

  <script>
    alert("Bem-vindo à minha página!");
  </script>
</body>
</html>
```

Quando abres esta página, aparece uma janela com a mensagem.

### 2.2. Num ficheiro à parte

Tal como no CSS, o melhor é ter o código num ficheiro próprio, com a extensão `.js`. No HTML, liga-o com o atributo `src`:

```html
<head>
  <meta charset="UTF-8">
  <title>O meu primeiro JavaScript</title>
  <script src="script.js" defer></script>
</head>
```

No ficheiro `script.js` escreves só JavaScript, **sem** a tag `<script>`:

```js
alert("Bem-vindo à minha página!");
```

O atributo `defer` manda o navegador executar o código só depois de ler todo o HTML. Assim, quando o JavaScript começa, os elementos da página já existem.

> **Atenção:** a tag `<script>` precisa sempre da tag de fecho `</script>`, mesmo quando está vazia.

## 3. Mostrar resultados

### 3.1. A consola

A **consola** é o bloco de rascunho de quem programa. Mostra mensagens e erros que o visitante não vê. Para a abrires, carrega em **F12** e escolhe o separador **Consola** (*Console*).

Para escreveres na consola, usa `console.log()`:

```js
console.log("Olá, mundo!"); // Olá, mundo!
console.log(2 + 3); // 5
```

Neste curso, o resultado aparece escrito à frente de cada linha, depois de `//`.

### 3.2. Janelas do navegador

| Instrução | O que faz |
| --- | --- |
| `alert("texto")` | Mostra uma mensagem |
| `confirm("texto")` | Faz uma pergunta com os botões OK e Cancelar |
| `prompt("texto")` | Pede ao utilizador que escreva uma resposta |

São boas para aprender, mas interrompem quem está a usar a página. Mais à frente vais mostrar as mensagens na própria página.

## 4. Regras de escrita

- **Maiúsculas e minúsculas contam.** `Alert` não é o mesmo que `alert`, e dá erro.
- **Os textos ficam entre aspas**, `"assim"` ou `'assim'`.
- **Cada instrução termina com ponto e vírgula** (`;`). Muitas vezes o código funciona sem ele, mas usá-lo evita surpresas.
- **As instruções executam-se por ordem**, de cima para baixo.

### Comentários

Os comentários servem para deixar notas no código. O navegador ignora-os:

```js
// Comentário de uma linha

/* Comentário
   de várias linhas */
```

## 5. Quando algo corre mal

Errar faz parte de programar. Se nada acontecer, abre a consola: o erro aparece a vermelho, com o nome do ficheiro e o número da linha.

| Mensagem | O que costuma significar |
| --- | --- |
| `SyntaxError` | Falta uma aspa, um parêntese ou uma chaveta |
| `ReferenceError: ... is not defined` | O nome está mal escrito ou ainda não existe |
| `TypeError` | Tentaste fazer algo impossível com aquele valor |

## Conclusão

O JavaScript dá comportamento às páginas. Escreve-se de preferência num ficheiro `.js`, ligado com `<script src="script.js" defer></script>`, e a consola (**F12**) mostra-te os resultados e os erros.

## Exercícios

1. Que linguagem usas para fazer um botão reagir a um clique?
2. Escreve a linha que liga o ficheiro `app.js` a uma página.
3. Escreve a instrução que mostra o teu nome na consola.
4. Corrige: `Console.log("Olá);`
5. Cria uma página que mostre um `alert` com a mensagem "Estou a aprender JavaScript".

### Soluções

1. JavaScript.
2. `<script src="app.js" defer></script>`
3. `console.log("Ana");`
4. `console.log("Olá");` O `c` é minúsculo e faltava fechar as aspas.
5. Dentro do `<body>`:

   ```html
   <script>
     alert("Estou a aprender JavaScript");
   </script>
   ```
