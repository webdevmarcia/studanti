---
titulo: Operadores e condições
---

Nesta aula vais fazer contas, comparar valores e ensinar o programa a **tomar decisões**: se acontecer isto, faz aquilo; senão, faz outra coisa.

## 1. Operadores aritméticos

| Operador | Operação | Exemplo | Resultado |
| --- | --- | --- | --- |
| `+` | Soma | `7 + 2` | `9` |
| `-` | Subtração | `7 - 2` | `5` |
| `*` | Multiplicação | `7 * 2` | `14` |
| `/` | Divisão | `7 / 2` | `3.5` |
| `%` | Resto da divisão inteira | `7 % 2` | `1` |
| `**` | Potência | `7 ** 2` | `49` |

O `%` serve, por exemplo, para saber se um número é par: a divisão por 2 tem resto 0.

As contas seguem as regras da Matemática: primeiro as multiplicações e divisões, depois as somas e subtrações. Os parênteses mudam a ordem:

```js
console.log(2 + 3 * 4); // 14
console.log((2 + 3) * 4); // 20
```

## 2. Operadores de atribuição

Para alterares uma variável a partir do valor que já tem, há formas abreviadas:

| Abreviado | Igual a |
| --- | --- |
| `x += 5` | `x = x + 5` |
| `x -= 5` | `x = x - 5` |
| `x *= 5` | `x = x * 5` |
| `x++` | `x = x + 1` |
| `x--` | `x = x - 1` |

```js
let saldo = 100;
saldo += 50;
saldo -= 30;
saldo++;
console.log(saldo); // 121
```

## 3. Operadores de comparação

Uma comparação dá sempre `true` ou `false`:

| Operador | Significado | Exemplo | Resultado |
| --- | --- | --- | --- |
| `===` | É igual | `5 === 5` | `true` |
| `!==` | É diferente | `5 !== 5` | `false` |
| `>` | Maior do que | `8 > 3` | `true` |
| `<` | Menor do que | `8 < 3` | `false` |
| `>=` | Maior ou igual | `18 >= 18` | `true` |
| `<=` | Menor ou igual | `20 <= 18` | `false` |

Existe também `==`, que converte os tipos antes de comparar e pode enganar-te:

```js
console.log("5" == 5); // true
console.log("5" === 5); // false
```

> **Regra simples:** um `=` guarda um valor; três `===` comparam. Evita o `==`.

## 4. Condições com if

### 4.1. if

O código entre chavetas só é executado se a condição for verdadeira:

```js
const idade = 20;

if (idade >= 18) {
  console.log("És maior de idade."); // És maior de idade.
}
```

### 4.2. if e else

O `else` diz o que fazer quando a condição é falsa:

```js
const nota = 8;

if (nota >= 10) {
  console.log("Aprovado");
} else {
  console.log("Reprovado"); // Reprovado
}
```

### 4.3. else if

Com `else if` verificas várias condições, por ordem. O programa fica pela **primeira que for verdadeira**:

```js
const temperatura = 22;

if (temperatura >= 30) {
  console.log("Está muito calor.");
} else if (temperatura >= 20) {
  console.log("Está agradável."); // Está agradável.
} else {
  console.log("Leva um casaco.");
}
```

A ordem importa. Se a primeira condição fosse `temperatura >= 20`, um dia com 35 graus também seria "agradável".

## 5. Operadores lógicos

Permitem juntar condições:

- `&&` (**e**): verdadeiro se **as duas** condições forem verdadeiras.
- `||` (**ou**): verdadeiro se **pelo menos uma** for verdadeira.
- `!` (**não**): troca verdadeiro por falso, e falso por verdadeiro.

```js
const anos = 16;
const temBilhete = true;

console.log(anos >= 12 && temBilhete); // true
console.log(anos < 12 || anos > 65); // false
console.log(!temBilhete); // false
```

> **Erro frequente:** para saber se um número está entre 10 e 20, não escrevas `10 < x < 20`. Escreve `x > 10 && x < 20`.

## 6. switch

Quando comparas **a mesma variável** com vários valores exatos, o `switch` pode ser mais fácil de ler:

```js
const dia = "sábado";

switch (dia) {
  case "sábado":
  case "domingo":
    console.log("Fim de semana!"); // Fim de semana!
    break;
  case "sexta":
    console.log("Está quase!");
    break;
  default:
    console.log("Dia de trabalho.");
}
```

O `break` termina o `switch`. Sem ele, o programa continuava para o caso seguinte. O `default` é usado quando nenhum caso serve.

## 7. Operador ternário

Para escolher entre **dois valores**, há uma forma curta: `condição ? valor se verdadeiro : valor se falso`.

```js
const hora = 9;
const saudacao = hora < 12 ? "Bom dia" : "Boa tarde";
console.log(saudacao); // Bom dia
```

## Conclusão

Os operadores fazem contas e comparações. As condições usam o resultado das comparações para escolher o caminho: `if`, `else if` e `else` na maioria dos casos, `switch` para muitos valores exatos e o ternário para escolhas simples.

## Exercícios

1. Quanto é `17 % 5`?
2. Qual é o resultado de `"3" === 3`?
3. Escreve a condição: a idade está entre 13 e 19 anos, inclusive.
4. Escreve um programa que diga se o número `7` é par ou ímpar.
5. Uma loja oferece os portes em compras de 50 euros ou mais. Nas outras, os portes custam 4 euros. Calcula o total de uma compra de 32 euros.

### Soluções

1. `2`, porque 17 = 3 × 5 + 2.
2. `false`, porque um é texto e o outro é número.
3. `idade >= 13 && idade <= 19`
4. Uma solução possível:

   ```js
   const numero = 7;

   if (numero % 2 === 0) {
     console.log("Par");
   } else {
     console.log("Ímpar"); // Ímpar
   }
   ```

5. Uma solução possível:

   ```js
   const compra = 32;
   const portes = compra >= 50 ? 0 : 4;
   console.log(compra + portes); // 36
   ```
