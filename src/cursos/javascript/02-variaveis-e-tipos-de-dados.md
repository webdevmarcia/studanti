---
titulo: Variáveis e tipos de dados
---

Um programa precisa de guardar informação: um nome, uma idade, um preço. Para isso existem as **variáveis**. Imagina uma caixa com uma etiqueta: a etiqueta é o nome e, lá dentro, está o valor.

## 1. Criar variáveis

### 1.1. let

Usa `let` quando o valor **pode mudar**:

```js
let pontos = 10;
console.log(pontos); // 10

pontos = 15;
console.log(pontos); // 15
```

O `let` só se escreve uma vez, quando crias a variável. O sinal `=` não quer dizer "é igual a". Quer dizer **"guarda este valor"**.

### 1.2. const

Usa `const` quando o valor **não vai ser substituído**:

```js
const nome = "Marta";
console.log(nome); // Marta
```

Se tentares dar outro valor a uma `const`, aparece um erro.

> **Dica:** começa sempre por `const`. Muda para `let` só quando precisares de alterar o valor.

### 1.3. var

Em código antigo vais encontrar `var`. Ainda funciona, mas tem regras que provocam erros difíceis de encontrar. Em código novo, usa `const` e `let`.

## 2. Dar nomes às variáveis

- Podem ter letras, números, `_` e `$`, mas **não podem começar por um número**.
- Não podem ter espaços nem hífenes.
- Não podem ser palavras da linguagem, como `let` ou `if`.
- As maiúsculas contam: `idade` e `Idade` são variáveis diferentes.

Quando o nome tem várias palavras, junta-as e começa cada palavra nova por maiúscula. Este estilo chama-se **camelCase**:

```js
const precoPorHora = 18;
const nomeDoAluno = "Rui";
```

## 3. Tipos de dados

| Tipo | O que guarda | Exemplo |
| --- | --- | --- |
| `string` | Texto | `"Lisboa"` |
| `number` | Números, inteiros ou decimais | `25`, `9.99` |
| `boolean` | Verdadeiro ou falso | `true`, `false` |
| `undefined` | Ainda não tem valor | `let cidade;` |
| `null` | Vazio, de propósito | `null` |

Os números decimais escrevem-se com **ponto**, e não com vírgula.

Para saberes o tipo de um valor, usa `typeof`:

```js
console.log(typeof "Lisboa"); // string
console.log(typeof 9.99); // number
console.log(typeof true); // boolean
```

## 4. Trabalhar com texto

### 4.1. Juntar textos

O sinal `+` junta textos. Não te esqueças dos espaços:

```js
const primeiroNome = "Ana";
const apelido = "Costa";
console.log(primeiroNome + " " + apelido); // Ana Costa
```

### 4.2. Template strings

Há uma forma mais fácil de ler. Escreve o texto entre **acentos graves** (`` ` ``) e coloca cada variável dentro de `${ }`:

```js
const aluna = "Ana";
const idade = 15;
console.log(`A ${aluna} tem ${idade} anos.`); // A Ana tem 15 anos.
console.log(`Para o ano faz ${idade + 1}.`); // Para o ano faz 16.
```

### 4.3. Propriedades e métodos úteis

```js
const cidade = "Coimbra";
console.log(cidade.length); // 7
console.log(cidade.toUpperCase()); // COIMBRA
console.log(cidade.toLowerCase()); // coimbra
console.log(cidade.includes("imb")); // true
console.log("  olá  ".trim()); // olá
```

O `length` diz quantos caracteres tem o texto. O `trim()` retira os espaços do início e do fim.

## 5. Converter tipos

O que vem de um `prompt` ou de um formulário é sempre **texto**, mesmo que pareça um número. E o `+` com textos junta, não soma:

```js
console.log("5" + "3"); // 53
console.log(Number("5") + Number("3")); // 8
```

| Conversão | Instrução |
| --- | --- |
| Texto para número | `Number("18")` |
| Número para texto | `String(18)` |
| Número com 2 casas decimais | `(9.5).toFixed(2)` |

```js
console.log((9.5).toFixed(2)); // 9.50
console.log(Number("dez")); // NaN
```

`NaN` quer dizer *Not a Number* ("não é um número"). Aparece quando a conversão é impossível.

## Conclusão

Guarda os valores com `const`, ou com `let` se vão mudar. Os tipos mais usados são o texto, o número e o booleano. Quando um número chega como texto, converte-o com `Number()` antes de fazeres contas.

## Exercícios

1. Escolhe `let` ou `const`: a data de nascimento de uma pessoa e a pontuação de um jogo.
2. Qual destes nomes é inválido: `total2`, `2total`, `precoTotal`?
3. De que tipo é o valor `"42"`?
4. O que mostra `console.log("10" + 5)`?
5. Cria as variáveis `produto` e `preco` e mostra a frase *O caderno custa 2.5 euros.* com uma template string.

### Soluções

1. `const` para a data de nascimento e `let` para a pontuação.
2. `2total`, porque começa por um número.
3. `string`, porque está entre aspas.
4. `105`. Como um dos valores é texto, o `+` junta em vez de somar.
5. Uma solução possível:

   ```js
   const produto = "caderno";
   const preco = 2.5;
   console.log(`O ${produto} custa ${preco} euros.`); // O caderno custa 2.5 euros.
   ```
