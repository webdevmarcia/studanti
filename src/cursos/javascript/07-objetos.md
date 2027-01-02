---
titulo: Objetos
---

Um array é bom para listas. Mas como guardas tudo sobre **uma** pessoa: o nome, a idade e a cidade? Para isso existem os **objetos**, que juntam várias informações sobre a mesma coisa.

## 1. Criar um objeto

Um objeto escreve-se entre chavetas, com pares **propriedade: valor**, separados por vírgulas:

```js
const aluna = {
  nome: "Beatriz",
  idade: 16,
  cidade: "Braga",
};

console.log(aluna.nome); // Beatriz
console.log(aluna["cidade"]); // Braga
```

Há duas formas de ler uma propriedade:

- **Com ponto**, `aluna.nome`: a mais usada.
- **Com parênteses retos**, `aluna["nome"]`: útil quando o nome da propriedade está numa variável.

```js
const livro = { titulo: "Os Maias", autor: "Eça de Queirós" };
const campo = "autor";
console.log(livro[campo]); // Eça de Queirós
```

## 2. Alterar um objeto

```js
const telemovel = { marca: "Nova", preco: 300 };

telemovel.preco = 250; // altera
telemovel.cor = "preto"; // acrescenta
delete telemovel.marca; // apaga

console.log(telemovel.preco); // 250
console.log(telemovel.cor); // preto
console.log(telemovel.marca); // undefined
```

## 3. Métodos

Um objeto também pode ter funções, a que chamamos **métodos**. Lá dentro, `this` refere-se ao próprio objeto:

```js
const conta = {
  titular: "Jorge",
  saldo: 50,
  depositar(valor) {
    this.saldo += valor;
  },
  mostrar() {
    return `${this.titular} tem ${this.saldo} euros.`;
  },
};

conta.depositar(25);
console.log(conta.mostrar()); // Jorge tem 75 euros.
```

Já usaste métodos sem dares por isso: em `console.log()`, o `console` é um objeto e o `log` é um método.

> **Atenção:** não uses arrow functions para criar métodos com `this`. Nelas, o `this` não se refere ao objeto.

## 4. Objetos dentro de objetos

```js
const escola = {
  nome: "Escola do Rio",
  morada: {
    rua: "Rua das Flores",
    cidade: "Porto",
  },
};

console.log(escola.morada.cidade); // Porto
```

Se uma parte puder não existir, usa `?.`. Em vez de dar erro, devolve `undefined`:

```js
const cliente = { nome: "Lia" };
console.log(cliente.morada?.cidade); // undefined
```

## 5. Arrays de objetos

Esta é a combinação mais usada nos sites: uma lista de produtos, de alunos ou de mensagens.

```js
const disciplinas = [
  { nome: "Inglês", preco: 18 },
  { nome: "Matemática", preco: 20 },
  { nome: "Francês", preco: 18 },
];

for (const disciplina of disciplinas) {
  console.log(`${disciplina.nome}: ${disciplina.preco} €`);
}
// Inglês: 18 €
// Matemática: 20 €
// Francês: 18 €

const matematica = disciplinas.find((item) => item.nome === "Matemática");
console.log(matematica.preco); // 20

const maisBaratas = disciplinas.filter((item) => item.preco < 20);
console.log(maisBaratas.length); // 2
```

## 6. Atalhos úteis

### 6.1. Desestruturação

Retira várias propriedades para variáveis, de uma só vez:

```js
const filme = { titulo: "Aniki-Bóbó", ano: 1942 };
const { titulo, ano } = filme;
console.log(`${titulo} (${ano})`); // Aniki-Bóbó (1942)
```

### 6.2. Copiar com ...

Os três pontos copiam as propriedades para um objeto novo, sem alterar o original:

```js
const original = { nome: "Caneta", preco: 1 };
const emPromocao = { ...original, preco: 0.5 };

console.log(original.preco); // 1
console.log(emPromocao.preco); // 0.5
```

Escrever só `const copia = original` **não cria uma cópia**: os dois nomes ficam a apontar para o mesmo objeto.

### 6.3. Ver todas as propriedades

```js
const carro = { marca: "Azul", portas: 5 };
console.log(Object.keys(carro).join(", ")); // marca, portas
console.log(Object.values(carro).join(", ")); // Azul, 5
```

## 7. Objetos que já existem

O JavaScript traz alguns objetos prontos a usar:

| Objeto | Exemplo | Resultado |
| --- | --- | --- |
| `Math` | `Math.round(4.6)` | `5` |
| `Math` | `Math.max(3, 9, 5)` | `9` |
| `Math` | `Math.random()` | Um número ao acaso, de 0 até quase 1 |
| `Date` | `new Date().getFullYear()` | O ano atual |

Para simulares um dado, com números inteiros de 1 a 6:

```js
const dado = Math.floor(Math.random() * 6) + 1;
```

## Conclusão

Um objeto junta as informações de uma coisa, em pares propriedade e valor, e pode ter métodos. Os arrays de objetos servem para quase todas as listas que vês num site, e os métodos `find`, `filter` e `map` funcionam neles da mesma forma.

## Exercícios

1. Cria um objeto `animal` com nome, espécie e idade.
2. Escreve a instrução que muda a idade desse animal para 4.
3. Array ou objeto? a) as notas de um aluno; b) os dados de um livro.
4. Acrescenta ao objeto `{ largura: 4, altura: 3 }` um método `area()`.
5. Com o array `disciplinas` desta aula, calcula a soma dos preços.

### Soluções

1. `const animal = { nome: "Pipoca", especie: "gato", idade: 3 };`
2. `animal.idade = 4;`
3. a) array; b) objeto.
4. Uma solução possível:

   ```js
   const retangulo = {
     largura: 4,
     altura: 3,
     area() {
       return this.largura * this.altura;
     },
   };

   console.log(retangulo.area()); // 12
   ```

5. Uma solução possível:

   ```js
   const disciplinas = [
     { nome: "Inglês", preco: 18 },
     { nome: "Matemática", preco: 20 },
     { nome: "Francês", preco: 18 },
   ];

   const soma = disciplinas.reduce((total, item) => total + item.preco, 0);
   console.log(soma); // 56
   ```
