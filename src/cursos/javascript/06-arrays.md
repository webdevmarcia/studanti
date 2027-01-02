---
titulo: Arrays
---

Até aqui, cada variável guardava um só valor. Um **array** guarda uma **lista** de valores numa única variável: os alunos de uma turma, as notas de um teste, os produtos de um carrinho.

## 1. Criar e ler um array

Os valores ficam entre parênteses retos, separados por vírgulas:

```js
const frutas = ["maçã", "pera", "uva"];

console.log(frutas[0]); // maçã
console.log(frutas[2]); // uva
console.log(frutas.length); // 3
```

Cada valor tem uma posição, o **índice**, e a contagem **começa em 0**:

| Índice | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Valor | `"maçã"` | `"pera"` | `"uva"` |

Por isso, o último índice é sempre `length - 1`. Se pedires uma posição que não existe, recebes `undefined`:

```js
const cores = ["azul", "verde"];
console.log(cores[cores.length - 1]); // verde
console.log(cores[5]); // undefined
```

## 2. Alterar um array

```js
const lista = ["pão", "leite"];

lista[1] = "iogurte"; // substitui
lista.push("ovos"); // acrescenta no fim
lista.unshift("café"); // acrescenta no início

console.log(lista.join(", ")); // café, pão, iogurte, ovos
```

| Método | O que faz |
| --- | --- |
| `push(valor)` | Acrescenta no fim |
| `pop()` | Retira o último |
| `unshift(valor)` | Acrescenta no início |
| `shift()` | Retira o primeiro |
| `includes(valor)` | Diz se o valor existe |
| `indexOf(valor)` | Dá a posição, ou `-1` se não existir |
| `join(", ")` | Junta tudo num texto |

> **Porque é que funciona com `const`?** O `const` impede que troques o array por outro, mas podes alterar o que está lá dentro.

## 3. Percorrer um array

A forma mais simples é o ciclo `for...of`, que te dá um valor de cada vez:

```js
const alunos = ["Inês", "Hugo", "Sara"];

for (const aluno of alunos) {
  console.log(`Olá, ${aluno}!`);
}
// Olá, Inês!
// Olá, Hugo!
// Olá, Sara!
```

Se também precisares da posição, usa `forEach`. A função que escreves é executada uma vez por cada valor:

```js
const classificacao = ["Sara", "Inês", "Hugo"];

classificacao.forEach((nome, indice) => {
  console.log(`${indice + 1}.º ${nome}`);
});
// 1.º Sara
// 2.º Inês
// 3.º Hugo
```

## 4. Métodos que criam um resultado novo

Estes métodos recebem uma função e **não alteram** o array original.

### 4.1. map – transformar

Cria um array com o mesmo tamanho, com cada valor transformado:

```js
const precos = [10, 20, 30];
const aDobrar = precos.map((preco) => preco * 2);
console.log(aDobrar.join(" ")); // 20 40 60
```

### 4.2. filter – escolher

Cria um array só com os valores que cumprem a condição:

```js
const notas = [12, 8, 17, 9];
const positivas = notas.filter((nota) => nota >= 10);
console.log(positivas.join(" ")); // 12 17
```

### 4.3. find – encontrar o primeiro

```js
const idades = [11, 15, 18, 21];
console.log(idades.find((idade) => idade >= 18)); // 18
```

### 4.4. reduce – juntar num só valor

O `reduce` percorre o array e vai acumulando. O `0` no fim é o valor inicial:

```js
const despesas = [5, 12, 3];
const total = despesas.reduce((soma, valor) => soma + valor, 0);
console.log(total); // 20
```

## 5. Ordenar

O `sort()` ordena textos por ordem alfabética. Com números precisas de lhe dar uma função, porque ele compara tudo como texto:

```js
const numeros = [10, 2, 33];

numeros.sort();
console.log(numeros.join(" ")); // 10 2 33

numeros.sort((a, b) => a - b);
console.log(numeros.join(" ")); // 2 10 33
```

Para ordenares do maior para o menor, usa `b - a`. Para textos com acentos, usa `(a, b) => a.localeCompare(b, "pt")`.

> **Atenção:** ao contrário de `map` e `filter`, o `sort()` altera o próprio array.

## Conclusão

Os arrays guardam listas e contam a partir de 0. Para os percorreres, usa `for...of` ou `forEach`. Para criares novos resultados, usa `map` (transformar), `filter` (escolher), `find` (encontrar) e `reduce` (juntar).

## Exercícios

1. No array `["a", "b", "c", "d"]`, qual é o índice de `"c"`?
2. Que método acrescenta um valor no fim?
3. Que método usas para obter só os preços abaixo de 20 euros?
4. Calcula a média das notas `[14, 16, 12]`.
5. A partir de `["ana", "rui"]`, cria um array com os nomes em maiúsculas.

### Soluções

1. `2`, porque a contagem começa em 0.
2. `push()`.
3. `filter()`, por exemplo `precos.filter((preco) => preco < 20)`.
4. Uma solução possível:

   ```js
   const testes = [14, 16, 12];
   const somaDasNotas = testes.reduce((soma, nota) => soma + nota, 0);
   console.log(somaDasNotas / testes.length); // 14
   ```

5. Uma solução possível:

   ```js
   const nomes = ["ana", "rui"];
   const maiusculas = nomes.map((nome) => nome.toUpperCase());
   console.log(maiusculas.join(" ")); // ANA RUI
   ```
