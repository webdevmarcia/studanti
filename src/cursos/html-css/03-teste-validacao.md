---
titulo: Teste e validação de código
---

Escrever código HTML e CSS é só metade do trabalho. A outra metade é **confirmar que tudo (ou pelo menos, quase tudo) está correto**. Nesta aula vais aprender a **testar** e a **validar** o teu código com as ferramentas gratuitas do **W3C**.

## 1. Importância do teste e validação de código

Os navegadores são muito tolerantes: mesmo que o código tenha erros, tentam sempre mostrar a página. Por isso, uma página pode **parecer** correta no teu computador e, ainda assim, ter erros escondidos.

| Ação | O que significa |
| --- | --- |
| **Testar** | Abrir a página em vários navegadores e ecrãs para ver se aparece e funciona como esperado |
| **Validar** | Verificar se o código cumpre as regras oficiais do HTML e do CSS |

> **Nota:** testar e validar não são a mesma coisa. Uma página pode passar na validação e ter mau aspeto no telemóvel, ou parecer perfeita e ter erros no código. O ideal é fazer as duas coisas.

## 2. Validação com o W3C

O **W3C** (*World Wide Web Consortium*) é a organização que define as regras da web. Disponibiliza dois **validadores** gratuitos, que leem o teu código e indicam os erros encontrados:

| Validador | Valida | Endereço |
| --- | --- | --- |
| **Markup Validation Service** | HTML | `validator.w3.org` |
| **CSS Validation Service** | CSS | `jigsaw.w3.org/css-validator` |

## 3. Porquê testar e validar o código?

- **Compatibilidade:** cada navegador (Chrome, Firefox, Safari, Edge…) pode reagir de forma diferente a um erro. O código válido comporta-se de forma mais previsível em todos eles.
- **Acessibilidade:** os leitores de ecrã, usados por pessoas com deficiência visual, precisam de código bem estruturado para ler a página.
- **Motores de busca:** o Google percebe melhor as páginas com código organizado, o que ajuda a aparecer nos resultados de pesquisa.
- **Manutenção:** o código limpo é mais fácil de corrigir e de alterar mais tarde, por ti ou por outra pessoa.
- **Aprendizagem:** os erros que o validador mostra ensinam-te as regras da linguagem e ajudam-te a melhorar a tua página.

## 4. Teste e validação nas plataformas W3C

O validador de HTML oferece **três formas** de verificar o código, cada uma num separador:

| Separador | Quando usar |
| --- | --- |
| **Validate by URI** | A página já está publicada na Internet: basta escrever o endereço |
| **Validate by File Upload** | A página está no teu computador: envias o ficheiro `.html` |
| **Validate by Direct Input** | Colas o código diretamente numa caixa de texto |

Passo a passo, com o **Direct Input**:

1. Abre `validator.w3.org` no navegador.
2. Clica no separador **Validate by Direct Input**.
3. Copia o código do teu editor e cola-o na caixa de texto.
4. Clica em **Check**.
5. Lê o resultado: uma mensagem verde (*Document checking completed. No errors or warnings to show.*) significa que está tudo certo. Caso contrário, aparece a lista de problemas.

O validador de CSS funciona da mesma forma, com os separadores **By URI**, **By file upload** e **By direct input**.

Os resultados aparecem em dois tipos:

| Tipo | Significado |
| --- | --- |
| **Error** (erro) | O código não cumpre as regras e tem de ser corrigido |
| **Warning** (aviso) | O código é válido, mas pode ser melhorado |

Cada mensagem indica a **linha** e a **coluna** onde está o problema, por exemplo `From line 8, column 5`. Assim sabes exatamente onde procurar no teu editor.

> **Dica:** além dos validadores, os navegadores têm **ferramentas de programador**. Carrega em **F12** em qualquer página para ver o código, experimentar alterações ao CSS e simular ecrãs de telemóvel.

## 5. Validação e correção de código HTML

Vê este exemplo com vários erros:

```html
<!DOCTYPE html>
<html lang="pt">
  <head>
    <meta charset="UTF-8">
  </head>
  <body>
    <h1>As minhas receitas</h2>
    <p>As receitas mais <strong>deliciosas</p></strong>
    <img src="bolo.jpg">
  </body>
</html>
```

Ao validá-lo, o W3C encontra estes problemas:

| Erro | Explicação |
| --- | --- |
| Falta o `<title>` | O `<head>` tem sempre de ter um título |
| `<h1>` fechado com `</h2>` | A tag de fecho tem de ser igual à de abertura |
| `<p>` e `<strong>` fechados pela ordem errada | A última tag a abrir é a primeira a fechar |
| `<img>` sem o atributo `alt` | Todas as imagens precisam de texto alternativo |

O código corrigido fica assim:

```html
<!DOCTYPE html>
<html lang="pt">
  <head>
    <meta charset="UTF-8">
    <title>As minhas receitas</title>
  </head>
  <body>
    <h1>As minhas receitas</h1>
    <p>As receitas mais <strong>deliciosas</strong></p>
    <img src="bolo.jpg" alt="Bolo de chocolate">
  </body>
</html>
```

> **Atenção:** corrige os erros **de cima para baixo**. Muitas vezes, um único erro no início (como uma tag mal fechada) provoca vários erros a seguir. Depois de corrigires o primeiro, valida outra vez: a lista pode encolher bastante.

## Conclusão

Validar o código é um hábito simples que evita muitos problemas. Com os validadores do W3C garantes que o teu HTML e o teu CSS cumprem as regras, e ao testar em vários navegadores e ecrãs confirmas que todos os visitantes veem a página como deve ser.

> **Dica:** sempre que terminares uma página, passa-a pelo validador antes de a publicar. Com o tempo, vais cometer cada vez menos erros.
