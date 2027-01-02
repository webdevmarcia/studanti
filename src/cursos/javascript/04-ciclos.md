---
titulo: Ciclos
---

Imagina que queres escrever os números de 1 a 100. Ninguém quer escrever cem linhas iguais. Com um **ciclo** (*loop*), dizes ao computador o que deve repetir e até quando.

## 1. O ciclo for

Usa o `for` quando **sabes quantas vezes** queres repetir:

```js
for (let i = 1; i <= 3; i++) {
  console.log(`Volta ${i}`);
}
// Volta 1
// Volta 2
// Volta 3
```

Dentro dos parênteses há três partes, separadas por ponto e vírgula:

| Parte | No exemplo | O que faz |
| --- | --- | --- |
| Início | `let i = 1` | Cria o contador |
| Condição | `i <= 3` | Repete enquanto for verdadeira |
| Passo | `i++` | Altera o contador no fim de cada volta |

O passo não tem de ser de um em um. Este ciclo conta para trás, de dois em dois:

```js
for (let i = 6; i > 0; i -= 2) {
  console.log(i);
}
// 6
// 4
// 2
```

## 2. Acumular valores

Muitas vezes, queres juntar um resultado ao longo das voltas. Cria uma variável **antes** do ciclo e atualiza-a **lá dentro**:

```js
let soma = 0;

for (let i = 1; i <= 5; i++) {
  soma += i;
}

console.log(soma); // 15
```

| Volta | `i` | `soma` |
| --- | --- | --- |
| 1 | 1 | 1 |
| 2 | 2 | 3 |
| 3 | 3 | 6 |
| 4 | 4 | 10 |
| 5 | 5 | 15 |

Fazer uma tabela como esta é uma boa forma de perceber um ciclo que não está a dar o resultado certo.

## 3. O ciclo while

Usa o `while` quando **não sabes quantas voltas** serão precisas. Repete enquanto a condição for verdadeira:

```js
let poupanca = 0;
let meses = 0;

while (poupanca < 100) {
  poupanca += 30;
  meses++;
}

console.log(`Precisas de ${meses} meses.`); // Precisas de 4 meses.
```

> **Cuidado com os ciclos infinitos:** se a condição nunca passar a falsa, o ciclo não para e a página bloqueia. Confirma sempre que algo muda a cada volta. Se acontecer, fecha o separador.

## 4. O ciclo do while

O `do while` é parecido, mas verifica a condição **no fim**. Por isso, executa o código pelo menos uma vez:

```js
let tentativas = 5;

do {
  console.log("Executado uma vez"); // Executado uma vez
  tentativas++;
} while (tentativas < 3);
```

## 5. break e continue

- `break` termina o ciclo imediatamente.
- `continue` salta para a volta seguinte.

```js
for (let i = 1; i <= 10; i++) {
  if (i === 2) continue;
  if (i === 5) break;
  console.log(i);
}
// 1
// 3
// 4
```

O 2 foi saltado e, ao chegar ao 5, o ciclo terminou.

## 6. Ciclos e condições

Juntar um ciclo e um `if` resolve muitos problemas. Este conta quantos múltiplos de 3 existem entre 1 e 20:

```js
let quantos = 0;

for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0) {
    quantos++;
  }
}

console.log(quantos); // 6
```

## Conclusão

Usa `for` quando sabes o número de voltas e `while` quando depende de uma condição. Para juntares resultados, cria a variável antes do ciclo. E confirma sempre que o ciclo chega ao fim.

## Exercícios

1. Quantas voltas dá `for (let i = 0; i < 4; i++)`?
2. Porque é que este ciclo nunca termina? `let x = 1; while (x < 5) { console.log(x); }`
3. Mostra a tabuada do 7, de 1 a 3, no formato `7 x 1 = 7`.
4. Calcula a soma dos números pares de 2 a 10.
5. Uma planta tem 10 cm e cresce 4 cm por semana. Ao fim de quantas semanas chega, pelo menos, aos 30 cm?

### Soluções

1. Quatro voltas, com `i` igual a 0, 1, 2 e 3.
2. Porque o `x` nunca muda. Falta `x++` dentro do ciclo.
3. Uma solução possível:

   ```js
   for (let i = 1; i <= 3; i++) {
     console.log(`7 x ${i} = ${7 * i}`);
   }
   // 7 x 1 = 7
   // 7 x 2 = 14
   // 7 x 3 = 21
   ```

4. Uma solução possível:

   ```js
   let total = 0;

   for (let i = 2; i <= 10; i += 2) {
     total += i;
   }

   console.log(total); // 30
   ```

5. Uma solução possível:

   ```js
   let altura = 10;
   let semanas = 0;

   while (altura < 30) {
     altura += 4;
     semanas++;
   }

   console.log(semanas); // 5
   ```
