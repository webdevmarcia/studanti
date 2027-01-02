---
titulo: Exercício 2: tabela de preços
resultado: /exercicios-projetos/html-css/ex2/index.html
---

Neste exercício vais criar uma tabela com os preços de várias disciplinas, pintar algumas células e juntar duas células numa só. Se precisares, revê a parte das tabelas na aula [Elementos HTML](/cursos/html-css/elementoshtml/).

## Passo 1: criar o ficheiro

Cria uma pasta chamada `ex2` e, lá dentro, um ficheiro chamado `index.html`. Escreve a estrutura base, com o teu nome em `author`:

```html
<!DOCTYPE html>
<html lang="pt">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="author" content="O teu nome">
    <meta name="locality" content="Portugal">
    <title>Exercício 2 - Tabelas</title>
</head>
<body>

</body>
</html>
```

## Passo 2: acrescentar o título e a linha

Dentro do `<body>`, escreve o título a vermelho e, por baixo, uma linha horizontal:

```html
<h1 style="color: red">Tabela de preços 2025</h1>

<hr>
```

## Passo 3: criar a tabela

Por baixo da linha, abre e fecha a tabela. Tudo o que vem a seguir escreve-se entre estas duas tags:

```html
<table border="1" cellpadding="10" cellspacing="5">

</table>
```

- `border` mostra as bordas.
- `cellpadding` é o espaço entre o texto e a borda da célula.
- `cellspacing` é o espaço entre as células.

> **Nota:** estes três atributos são antigos. Servem para veres depressa o efeito, mas hoje as bordas e os espaços definem-se em CSS.

## Passo 4: escrever o cabeçalho

Cada linha da tabela é um `<tr>`. Na primeira, usa `<th>`, que põe o texto a negrito e centrado. A cor de fundo define-se com `background-color`:

```html
<tr>
    <th style="background-color: aqua;">Disciplina</th>
    <th style="background-color: aqua;">Preço por hora (€)</th>
</tr>
```

## Passo 5: juntar duas células

Inglês e Francês têm o mesmo preço, por isso o 18 aparece uma só vez e ocupa duas linhas. É o que faz o `rowspan="2"`:

```html
<tr>
    <td style="background-color: gray;">Inglês</td>
    <td rowspan="2">18</td>
</tr>

<tr>
    <td>Francês</td>
</tr>
```

A linha do Francês tem **só uma célula**, porque o lugar do preço já está ocupado pela célula de cima.

> **Apareceu uma célula a mais, fora da tabela?** Confirma que não escreveste um segundo `<td>` na linha do Francês.

## Passo 6: acrescentar as outras linhas

As restantes linhas têm duas células cada uma: a disciplina e o preço. Repara que a cor pode estar na primeira célula, na segunda ou nas duas. Nos fundos escuros, `color: white` põe o texto a branco, para se ler bem:

```html
<tr>
    <td style="background-color: pink;">Matemática</td>
    <td style="background-color: purple; color: white;">20</td>
</tr>

<tr>
    <td style="background-color: lightgreen;">Biologia e Geologia</td>
    <td>18</td>
</tr>

<tr>
    <td style="background-color: yellow;">Apoio 5º e 6º ano</td>
    <td>15</td>
</tr>

<tr>
    <td>Apoio 7º e 8º ano</td>
    <td style="background-color: orange;">18</td>
</tr>

<tr>
    <td style="background-color: red; color: white;">Apoio 9º ano</td>
    <td>22</td>
</tr>
```

## Passo 7: confirmar o resultado

Guarda o ficheiro, abre-o no navegador e compara-o com o resultado no topo. Se alguma coisa estiver diferente, compara o teu código com a solução completa:

```html
<!DOCTYPE html>
<html lang="pt">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="author" content="O teu nome">
    <meta name="locality" content="Portugal">
    <title>Exercício 2 - Tabelas</title>
</head>
<body>

    <h1 style="color: red">Tabela de preços 2025</h1>

    <hr>

    <table border="1" cellpadding="10" cellspacing="5">

        <tr>
            <th style="background-color: aqua;">Disciplina</th>
            <th style="background-color: aqua;">Preço por hora (€)</th>
        </tr>

        <tr>
            <td style="background-color: gray;">Inglês</td>
            <td rowspan="2">18</td>
        </tr>

        <tr>
            <td>Francês</td>
        </tr>

        <tr>
            <td style="background-color: pink;">Matemática</td>
            <td style="background-color: purple; color: white;">20</td>
        </tr>

        <tr>
            <td style="background-color: lightgreen;">Biologia e Geologia</td>
            <td>18</td>
        </tr>

        <tr>
            <td style="background-color: yellow;">Apoio 5º e 6º ano</td>
            <td>15</td>
        </tr>

        <tr>
            <td>Apoio 7º e 8º ano</td>
            <td style="background-color: orange;">18</td>
        </tr>

        <tr>
            <td style="background-color: red; color: white;">Apoio 9º ano</td>
            <td>22</td>
        </tr>

    </table>

</body>
</html>
```

> **Experimenta:** acrescenta uma linha com outra disciplina e escolhe cores novas para as células.
