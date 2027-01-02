---
titulo: Exercício 1: a minha primeira página
resultado: /exercicios-projetos/html-css/ex1/index.html
---

Neste exercício vais criar uma página de apresentação da cantora Mayra Andrade, com um título, uma fotografia, dois parágrafos e uma ligação. Só precisas do que aprendeste na aula [Elementos HTML](/cursos/html-css/elementoshtml/).

## Passo 1: criar a pasta e o ficheiro

1. Cria uma pasta chamada `ex1`.
2. Guarda [esta fotografia](/exercicios-projetos/html-css/ex1/mayra.jpeg) dentro da pasta, com o nome `mayra.jpeg`. Para a guardar, abre-a, clica com o botão direito do rato e escolhe **Guardar imagem como**.
3. No editor de código, cria um ficheiro novo e guarda-o na mesma pasta com o nome `index.html`.

```
ex1/
├── index.html
└── mayra.jpeg
```

## Passo 2: escrever a estrutura base

Todas as páginas HTML começam assim:

```html
<!DOCTYPE html>
<html lang="pt">
<head>

</head>
<body>

</body>
</html>
```

## Passo 3: preencher o `<head>`

Dentro do `<head>`, escreve as meta tags e o título que aparece no separador do navegador. Em `author`, coloca o teu nome.

```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="author" content="O teu nome">
<meta name="locality" content="Portugal">
<title>Exercício 1</title>
```

## Passo 4: acrescentar o título

A partir daqui, tudo se escreve dentro do `<body>`. Começa pelo título principal, com `<h1>`, e usa o atributo `style` para o pintar de dourado:

```html
<h1 style="color: gold">Conheçam a Mayra Andrade</h1>
```

Guarda o ficheiro e abre-o no navegador com duplo clique. Já deves ver o título.

## Passo 5: inserir a fotografia

Por baixo do título, coloca a imagem:

```html
<img src="mayra.jpeg" width="300" height="250" alt="Mayra">
```

- `src` é o nome do ficheiro da imagem.
- `width` e `height` são a largura e a altura, em píxeis.
- `alt` é o texto que descreve a imagem.

> **A imagem não aparece?** Confirma que está na mesma pasta do `index.html` e que o nome é exatamente igual, incluindo a extensão `.jpeg`.

## Passo 6: separar com uma linha

A tag `<hr>` desenha uma linha horizontal entre a fotografia e o texto. Não tem tag de fecho.

```html
<hr>
```

## Passo 7: escrever os parágrafos

Cada parágrafo fica dentro do seu próprio `<p>`:

```html
<p>Mayra Andrade é uma cantora e compositora cabo-verdiana nascida em Havana em 1985, e uma das vozes mais marcantes da sua geração. Cresceu entre Cabo Verde, Senegal, Angola e Alemanha, e fixou-se em França aos 17 anos, desenvolvendo carreira internacional.</p>

<p>Com influências da música tradicional cabo-verdiana, MPB e sonoridades globais, lançou álbuns como "Navega", "Stória, Stória...", "Lovely Difficult" e "Manga". O seu projeto mais recente, "reEncanto", revisita o repertório em formato voz e violão, num regresso às raízes.</p>
```

## Passo 8: criar a ligação

No fim, acrescenta uma ligação para o Instagram da cantora. O endereço fica no atributo `href`, e o texto em que se clica fica entre as tags:

```html
<a href="https://www.instagram.com/mayraandradeofficial/">Instagram</a>
```

## Passo 9: confirmar o resultado

Guarda o ficheiro, atualiza a página no navegador com **F5** e compara-a com o resultado no topo. Se alguma coisa estiver diferente, compara o teu código com a solução completa:

```html
<!DOCTYPE html>
<html lang="pt">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="author" content="O teu nome">
    <meta name="locality" content="Portugal">
    <title>Exercício 1</title>
</head>
<body>

    <h1 style="color: gold">Conheçam a Mayra Andrade</h1>

    <img src="mayra.jpeg" width="300" height="250" alt="Mayra">

    <hr>

    <p>Mayra Andrade é uma cantora e compositora cabo-verdiana nascida em Havana em 1985, e uma das vozes mais marcantes da sua geração. Cresceu entre Cabo Verde, Senegal, Angola e Alemanha, e fixou-se em França aos 17 anos, desenvolvendo carreira internacional.</p>

    <p>Com influências da música tradicional cabo-verdiana, MPB e sonoridades globais, lançou álbuns como "Navega", "Stória, Stória...", "Lovely Difficult" e "Manga". O seu projeto mais recente, "reEncanto", revisita o repertório em formato voz e violão, num regresso às raízes.</p>

    <a href="https://www.instagram.com/mayraandradeofficial/">Instagram</a>

</body>
</html>
```

> **Experimenta:** faz uma página igual sobre o teu artista preferido, com outra cor no título.
