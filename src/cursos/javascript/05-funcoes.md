---
titulo: Funções
---

Uma **função** é um conjunto de instruções com um nome. Escreves uma vez e usas sempre que precisares. É como uma receita: depois de a teres, basta dizer "faz o bolo".

## 1. Criar e chamar uma função

```js
function cumprimentar() {
  console.log("Olá!");
}

cumprimentar();
cumprimentar();
// Olá!
// Olá!
```

São dois momentos diferentes:

- **Declarar** (`function cumprimentar() { ... }`): explica o que a função faz, mas ainda não faz nada.
- **Chamar** (`cumprimentar();`): executa a função. Os parênteses são obrigatórios.

## 2. Parâmetros

Os **parâmetros** permitem dar informação à função:

```js
function cumprimentar(nome) {
  console.log(`Olá, ${nome}!`);
}

cumprimentar("Rita");
cumprimentar("Tiago");
// Olá, Rita!
// Olá, Tiago!
```

Podes ter vários parâmetros, separados por vírgulas. A ordem conta. Também podes dar um **valor por defeito**, usado quando não indicas nada:

```js
function apresentar(nome, cidade = "Lisboa") {
  console.log(`${nome} vive em ${cidade}.`);
}

apresentar("Rita", "Faro");
apresentar("Tiago");
// Rita vive em Faro.
// Tiago vive em Lisboa.
```

## 3. Devolver um resultado

Uma função pode **devolver** um valor com `return`. Assim, podes guardá-lo ou usá-lo noutras contas:

```js
function calcularArea(largura, altura) {
  return largura * altura;
}

const sala = calcularArea(5, 4);
const quarto = calcularArea(3, 4);
console.log(sala + quarto); // 32
```

O `return` também **termina** a função. O que estiver a seguir não é executado:

```js
function dividir(a, b) {
  if (b === 0) {
    return "Não é possível dividir por zero.";
  }
  return a / b;
}

console.log(dividir(10, 2)); // 5
console.log(dividir(10, 0)); // Não é possível dividir por zero.
```

> **console.log ou return?** O `console.log` só mostra o valor no ecrã. O `return` entrega-o ao programa, para ser usado a seguir. Uma função sem `return` devolve `undefined`.

## 4. Arrow functions

Há uma forma mais curta de escrever funções, muito usada hoje:

```js
const somar = (a, b) => {
  return a + b;
};

const dobrar = (n) => n * 2;

console.log(somar(2, 3)); // 5
console.log(dobrar(8)); // 16
```

Quando a função só tem uma expressão, podes retirar as chavetas e o `return`, como em `dobrar`.

| Forma | Exemplo |
| --- | --- |
| Tradicional | `function dobrar(n) { return n * 2; }` |
| Arrow function | `const dobrar = (n) => n * 2;` |

## 5. Onde existem as variáveis

Uma variável criada com `let` ou `const` só existe **dentro das chavetas** onde foi criada. A isto chama-se **âmbito** (*scope*):

```js
const loja = "Papelaria Central";

function mostrarLoja() {
  const horario = "9h às 18h";
  console.log(`${loja}: ${horario}`); // Papelaria Central: 9h às 18h
}

mostrarLoja();
```

A função consegue usar `loja`, que está cá fora. Mas, se escrevesses `console.log(horario)` fora da função, aparecia um erro.

## 6. Boas práticas

- Dá à função um nome com um **verbo**: `calcularTotal`, `mostrarMenu`.
- Cada função deve fazer **uma só coisa**.
- Se copiaste o mesmo código duas ou três vezes, provavelmente devia ser uma função.

## Conclusão

As funções evitam repetições e organizam o código. Recebem informação pelos parâmetros e devolvem o resultado com `return`. As arrow functions são uma forma curta de as escrever.

## Exercícios

1. Qual é a diferença entre declarar e chamar uma função?
2. O que devolve uma função que não tem `return`?
3. Reescreve como arrow function: `function triplicar(n) { return n * 3; }`
4. Cria a função `ehPar`, que devolve `true` se o número for par e `false` se não for.
5. Cria a função `calcularPreco`, que recebe o número de horas e o preço por hora. A partir de 10 horas, faz 10% de desconto.

### Soluções

1. Declarar define o que a função faz. Chamar executa-a.
2. `undefined`.
3. `const triplicar = (n) => n * 3;`
4. Uma solução possível:

   ```js
   const ehPar = (numero) => numero % 2 === 0;

   console.log(ehPar(4)); // true
   console.log(ehPar(7)); // false
   ```

5. Uma solução possível:

   ```js
   function calcularPreco(horas, precoPorHora) {
     const total = horas * precoPorHora;
     if (horas >= 10) {
       return total * 0.9;
     }
     return total;
   }

   console.log(calcularPreco(2, 18)); // 36
   console.log(calcularPreco(10, 18)); // 162
   ```
