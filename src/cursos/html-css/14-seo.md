---
titulo: SEO
---

Já consegues criar uma página completa, com estrutura, estilo e layout. Mas de pouco serve um bom site se ninguém o encontrar. Nesta aula vais aprender a preparar as tuas páginas para os **motores de busca**, como o Google e o Bing.

## 1. O que é SEO?

**SEO** (*Search Engine Optimization*, em português **otimização para motores de busca**) é o conjunto de práticas que ajudam um site a aparecer nos resultados de pesquisa e a ser escolhido por quem pesquisa.

Estes resultados chamam-se **orgânicos**, porque não se paga para aparecer neles, ao contrário dos anúncios.

### Como funciona um motor de busca

| Etapa | O que acontece |
| --- | --- |
| **1. Rastreio** | Um programa, chamado robô ou *crawler*, percorre a web, seguindo links de página em página |
| **2. Indexação** | O motor analisa cada página e guarda-a no seu índice |
| **3. Classificação** | Quando alguém pesquisa, o motor escolhe e ordena as páginas mais úteis |

Uma página que não foi rastreada ou indexada não aparece nos resultados, por melhor que seja.

### Áreas do SEO

| Área | Exemplos |
| --- | --- |
| **Na página** (*on-page*) | Título, descrição, estrutura, textos, imagens |
| **Técnica** | Velocidade, adaptação ao telemóvel, endereços, HTTPS |
| **Fora da página** (*off-page*) | Links de outros sites, reputação |

> **Nota:** ninguém pode garantir o primeiro lugar. Os motores usam muitos critérios, que mudam com o tempo, e os resultados podem demorar semanas ou meses. Desconfia de quem promete o contrário.

## 2. Metadados

Os **metadados** são informações sobre a página que ficam no `<head>`. O visitante não os vê no conteúdo, mas os motores de busca leem-nos.

### 2.1. Title

A tag `<title>` define o **título da página**. Aparece no separador do navegador e é, normalmente, o texto clicável nos resultados de pesquisa:

```html
<title>Bolo de laranja fofo em 40 minutos | Receitas da Ana</title>
```

Um bom título:

- É **diferente** em cada página.
- Descreve o conteúdo com clareza, com as palavras mais importantes no início.
- É curto. Não há um limite fixo, mas acima de cerca de **60 caracteres** pode aparecer cortado.

| Título | Avaliação |
| --- | --- |
| `Página 1` | Não diz nada sobre o conteúdo |
| `Bolo, bolos, bolo de laranja, bolo barato` | Repete palavras e parece publicidade indesejada |
| `Bolo de laranja fofo em 40 minutos \| Receitas da Ana` | Claro e específico |

> **Nota:** não confundas o `<title>` com o `<h1>`. O `<title>` fica no `<head>` e aparece nos resultados; o `<h1>` é o título visível na página. Podem ter textos parecidos.

### 2.2. Description

A `description` é um **resumo** da página, que pode aparecer por baixo do título nos resultados:

```html
<meta name="description" content="Receita de bolo de laranja fofo, com 6 ingredientes e pronta em 40 minutos. Inclui truques para o bolo não abater.">
```

Não melhora diretamente a posição, mas um bom resumo leva **mais pessoas a clicar**.

- Escreve uma descrição diferente para cada página.
- Diz o que o visitante vai encontrar, em uma ou duas frases.
- Coloca o essencial nos primeiros **150 caracteres**, porque o resto pode ser cortado.

O motor de busca pode mostrar outro excerto da página, se achar que responde melhor à pesquisa.

### 2.3. Keywords

A `keywords` servia para indicar as palavras-chave da página:

```html
<meta name="keywords" content="bolo, laranja, receita">
```

Como foi muito usada para enganar os motores, o **Google ignora-a**. Podes encontrá-la em sites antigos, mas não precisas de a escrever.

As palavras-chave continuam a ser importantes, mas **no conteúdo**: no título, nos cabeçalhos e no texto.

### 2.4. Robots

A `robots` diz aos motores de busca o que podem fazer com a página:

```html
<meta name="robots" content="noindex">
```

| Valor | Significado |
| --- | --- |
| `index, follow` | Pode aparecer nos resultados e os links podem ser seguidos (padrão) |
| `noindex` | Não mostrar a página nos resultados |
| `nofollow` | Não seguir os links da página |
| `noindex, nofollow` | As duas coisas |

Como `index, follow` é o padrão, só precisas desta tag para **restringir**, por exemplo, uma página de agradecimento.

Não a confundas com o ficheiro **`robots.txt`**, que fica na raiz do site e indica que zonas os robôs podem **visitar**:

```
User-agent: *
Disallow: /carrinho/

Sitemap: https://www.example.com/sitemap.xml
```

> **Nota:** para retirar uma página dos resultados, usa `noindex` e **não** a bloqueies no `robots.txt`. Se o robô não puder visitar a página, nunca chega a ler o `noindex`. E nenhum dos dois protege dados privados: para isso, é preciso uma palavra-passe.

### 2.5. Canonical

Às vezes, o mesmo conteúdo abre em vários endereços:

```
https://www.example.com/bolo
https://www.example.com/bolo?origem=facebook
```

A `canonical` indica qual é o endereço **principal**, para os motores não os tratarem como páginas diferentes:

```html
<link rel="canonical" href="https://www.example.com/bolo">
```

- Usa o endereço completo, com `https://`.
- Coloca a mesma `canonical` em todas as versões da página.
- Não apontes todas as páginas do site para a página inicial: cada página diferente deve indicar o seu próprio endereço.

> **Nota:** para o motor de busca, a `canonical` é uma sugestão forte, e não uma ordem.

## 3. Estrutura

Uma página bem estruturada é mais fácil de perceber, tanto para as pessoas como para os robôs.

### Cabeçalhos

Os títulos, de `<h1>` a `<h6>`, funcionam como o **índice** da página:

```html
<h1>Bolo de laranja</h1>
  <h2>Ingredientes</h2>
  <h2>Preparação</h2>
    <h3>Massa</h3>
    <h3>Cobertura</h3>
  <h2>Perguntas frequentes</h2>
```

- Usa um `<h1>` que descreva o assunto da página. Um só por página é a opção mais clara.
- Não saltes níveis: depois de um `<h2>` vem um `<h3>`, e não um `<h4>`.
- Escolhe o nível pela **importância** e não pelo tamanho da letra. O tamanho muda-se com CSS.

### Elementos semânticos

Usa os elementos que viste na aula de layouts, como `<header>`, `<nav>`, `<main>`, `<article>` e `<footer>`, em vez de só `<div>`. E indica sempre a língua da página:

```html
<html lang="pt-PT">
```

### Endereços (URL)

| Endereço | Avaliação |
| --- | --- |
| `example.com/p?id=8731` | Não diz nada sobre a página |
| `example.com/Receita_Bolo%20Laranja` | Difícil de ler e de copiar |
| `example.com/receitas/bolo-de-laranja` | Curto, claro e com palavras separadas por hífenes |

### Organização do site

As páginas importantes devem estar a **poucos cliques** da página inicial, e todas devem ter pelo menos um link a apontar para elas.

Podes também criar um **sitemap**, um ficheiro com a lista das páginas do site:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.example.com/</loc>
  </url>
  <url>
    <loc>https://www.example.com/receitas/bolo-de-laranja</loc>
  </url>
</urlset>
```

## 4. Elementos

### 4.1. Imagens

Os motores de busca percebem uma imagem sobretudo pelo texto que a acompanha:

```html
<img src="imagens/bolo-de-laranja.webp" alt="Fatia de bolo de laranja com cobertura de açúcar" width="800" height="600" loading="lazy">
```

| Parte | Para que serve |
| --- | --- |
| Nome do ficheiro | `bolo-de-laranja.webp` diz mais do que `IMG_4021.webp` |
| `alt` | Descreve a imagem a quem não a vê e aos motores de busca |
| `width` e `height` | Reservam o espaço, para a página não saltar enquanto carrega |
| `loading="lazy"` | Só carrega a imagem quando está perto de aparecer no ecrã |

- Reduz as imagens antes de as publicares e usa formatos leves, como **WebP** ou **AVIF**.
- Não uses `loading="lazy"` na imagem principal do topo, porque atrasa a sua apresentação.
- Se a imagem for só decorativa, deixa o `alt` vazio: `alt=""`.

### 4.2. Links

O **texto do link** diz ao visitante e ao motor de busca o que há do outro lado:

```html
<!-- A evitar -->
<p>Para veres a receita, <a href="/receitas/bolo-de-laranja">clica aqui</a>.</p>

<!-- Melhor -->
<p>Experimenta a nossa <a href="/receitas/bolo-de-laranja">receita de bolo de laranja</a>.</p>
```

- Liga entre si as páginas com assuntos relacionados. São os **links internos**.
- Usa sempre `<a href="...">`. Um `<div>` que muda de página com JavaScript pode não ser seguido pelos robôs.
- Verifica, de vez em quando, se há links partidos.

### 4.3. Outras informações

Os **dados estruturados** explicam o conteúdo num formato que os motores leem facilmente. Podem dar origem a resultados mais completos, com o tempo de preparação ou a classificação de uma receita, por exemplo. Escrevem-se em **JSON-LD**:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Recipe",
  "name": "Bolo de laranja",
  "image": "https://www.example.com/imagens/bolo-de-laranja.webp",
  "author": { "@type": "Person", "name": "Ana Silva" },
  "totalTime": "PT40M",
  "recipeIngredient": ["4 ovos", "200 g de açúcar", "200 g de farinha"]
}
</script>
```

O valor `PT40M` significa 40 minutos. Há tipos para artigos, produtos, eventos, empresas e muitos outros, em [schema.org](https://schema.org).

> **Nota:** os dados têm de corresponder ao que **está visível** na página. Inventar classificações, por exemplo, pode levar a uma penalização. E mesmo com tudo correto, o motor decide se mostra ou não o resultado especial.

## 5. Conteúdo

O conteúdo é o fator mais importante. Um site tecnicamente perfeito, mas sem nada de útil, dificilmente tem bons resultados.

### Pensa em quem pesquisa

Antes de escreveres, pergunta: **o que quer saber a pessoa que faz esta pesquisa?**

| Pesquisa | O que a pessoa quer | Página adequada |
| --- | --- | --- |
| "como fazer bolo de laranja" | Aprender | Receita passo a passo |
| "melhor batedeira para bolos" | Comparar | Comparação de modelos |
| "comprar forma de bolo 24 cm" | Comprar | Página do produto |

### Palavras-chave

Uma **palavra-chave** é o que as pessoas escrevem na pesquisa. Usa-a, de forma natural, no `<title>`, no `<h1>`, no início do texto e em alguns subtítulos.

Expressões mais longas, como "bolo de laranja sem glúten", têm menos pesquisas, mas também menos concorrência e um objetivo mais claro.

### Boas práticas

- Escreve textos **originais**, com a tua experiência e os teus exemplos.
- Dá a resposta principal logo no início.
- Usa parágrafos curtos, listas e subtítulos.
- Indica o autor e as fontes, sobretudo em temas como saúde e dinheiro.
- Atualiza os textos quando a informação mudar.

### O que evitar

| Prática | Porque é má |
| --- | --- |
| Repetir a palavra-chave em todas as frases | Dificulta a leitura e é vista como *spam* |
| Copiar textos de outros sites | Não acrescenta nada e pode violar direitos de autor |
| Esconder texto, por exemplo branco sobre branco | É considerado engano e pode ser penalizado |
| Publicar muitas páginas quase iguais | Têm pouco valor e competem entre si |

## 6. Links externos

Os **links externos** ligam sites diferentes. Os que vêm de outros sites para o teu chamam-se ***backlinks*** e funcionam como uma **recomendação**.

A **qualidade** conta mais do que a quantidade: um link de um jornal ou de um site da mesma área vale mais do que centenas de links de sites sem relação.

Para os conseguires, cria conteúdo que os outros queiram citar, como guias, estudos ou ferramentas, e divulga-o a quem possa interessar.

> **Nota:** comprar links ou participar em trocas em massa, para subir nos resultados, vai contra as regras do Google e pode prejudicar o site.

### 6.1. Redirecionamentos

Quando uma página muda de endereço, os links antigos deixam de funcionar e mostram o **erro 404**. Um **redirecionamento** leva os visitantes e os robôs para o endereço novo:

| Código | Tipo | Quando usar |
| --- | --- | --- |
| **301** ou **308** | Permanente | A página mudou de endereço de vez |
| **302** ou **307** | Temporário | A mudança é por pouco tempo |

Os redirecionamentos configuram-se no **servidor** ou no serviço de alojamento, e não no HTML. Num servidor Apache, por exemplo, escreve-se no ficheiro `.htaccess`:

```
Redirect 301 /bolo-antigo.html /receitas/bolo-de-laranja
```

- Numa mudança definitiva, usa o permanente: indica aos motores que o endereço novo substitui o antigo.
- Aponta para a página **equivalente**, e não sempre para a página inicial.
- Evita cadeias, em que A leva a B e B leva a C. Aponta A diretamente para C.

### 6.2. Tipos de links

O atributo `rel` explica aos motores a **relação** com o site de destino:

| Valor | Quando usar |
| --- | --- |
| Sem `rel` | Link normal, que recomendas |
| `nofollow` | Não queres associar o teu site ao destino |
| `sponsored` | Publicidade, patrocínios e links de afiliados |
| `ugc` | Conteúdo dos utilizadores, como comentários |

```html
<a href="https://developer.mozilla.org">Documentação da MDN</a>
<a href="https://www.example.com/batedeira" rel="sponsored">Batedeira do nosso patrocinador</a>
```

Um link normal é muitas vezes chamado *dofollow*, mas esse valor **não existe** em HTML: basta não escrever nada.

Ao abrir um link num separador novo, podes ver também `rel="noopener"`. É uma medida de **segurança** e não afeta o SEO:

```html
<a href="https://developer.mozilla.org" target="_blank" rel="noopener">Documentação da MDN</a>
```

## 7. Outros fatores SEO

### Adaptação ao telemóvel

O Google usa sobretudo a **versão para telemóvel** para avaliar um site. Inclui sempre esta tag e testa a página num ecrã pequeno:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

### Velocidade e experiência

O Google mede a experiência de quem visita a página com três indicadores, os **Core Web Vitals**:

| Indicador | O que mede | Bom valor |
| --- | --- | --- |
| **LCP** | Tempo até aparecer o elemento principal | Até 2,5 segundos |
| **INP** | Rapidez de resposta a cliques e toques | Até 200 milissegundos |
| **CLS** | Quanto os elementos saltam enquanto a página carrega | Até 0,1 |

Para os melhorar, reduz o peso das imagens, indica-lhes a largura e a altura, e evita bibliotecas de que não precisas.

### Segurança

O site deve usar **HTTPS**, que protege os dados trocados com o visitante. Muitos serviços de alojamento ativam-no gratuitamente.

### Acessibilidade

Muitas práticas de acessibilidade também ajudam o SEO: textos alternativos, títulos bem ordenados e links com texto claro.

### Ferramentas

| Ferramenta | Para que serve |
| --- | --- |
| [Google Search Console](https://search.google.com/search-console) | Ver pesquisas, cliques e problemas de indexação, e enviar o sitemap |
| [Bing Webmaster Tools](https://www.bing.com/webmasters) | O equivalente para o Bing |
| [PageSpeed Insights](https://pagespeed.web.dev) | Medir a velocidade e receber sugestões |
| **Lighthouse** | Analisar SEO, acessibilidade e desempenho nas ferramentas de programador do Chrome |

> **Dica:** para teres uma ideia das páginas do teu site que estão no Google, pesquisa `site:` seguido do endereço, por exemplo `site:example.com`.

## 8. Redes sociais

As partilhas e os "gostos" **não são** um fator direto de classificação. Mas as redes sociais trazem visitantes e dão a conhecer o site, o que pode levar outras pessoas a criar links para ele.

Quando alguém partilha um link, aparece um cartão com imagem, título e descrição. Podes escolher o que mostra com as tags **Open Graph**:

```html
<meta property="og:title" content="Bolo de laranja fofo em 40 minutos">
<meta property="og:description" content="Uma receita simples, com 6 ingredientes.">
<meta property="og:image" content="https://www.example.com/imagens/bolo-partilha.jpg">
<meta property="og:url" content="https://www.example.com/receitas/bolo-de-laranja">
<meta property="og:type" content="article">
<meta name="twitter:card" content="summary_large_image">
```

- São usadas pelo Facebook, WhatsApp e LinkedIn, entre outros. A `twitter:card` é para o X e mostra a imagem em tamanho grande.
- A imagem precisa do **endereço completo**. Um tamanho comum é 1200 × 630 píxeis.
- Estas tags usam `property`, e não `name`, com exceção da `twitter:card`.

> **Nota:** as redes guardam o cartão em memória. Se mudares a imagem, a versão antiga pode continuar a aparecer durante algum tempo.

## Exemplo completo

Uma página de receita preparada para os motores de busca e para as redes sociais:

```html
<!DOCTYPE html>
<html lang="pt-PT">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Bolo de laranja fofo em 40 minutos | Receitas da Ana</title>
    <meta name="description" content="Receita de bolo de laranja fofo, com 6 ingredientes e pronta em 40 minutos.">
    <link rel="canonical" href="https://www.example.com/receitas/bolo-de-laranja">

    <meta property="og:title" content="Bolo de laranja fofo em 40 minutos">
    <meta property="og:description" content="Uma receita simples, com 6 ingredientes.">
    <meta property="og:image" content="https://www.example.com/imagens/bolo-partilha.jpg">
    <meta property="og:url" content="https://www.example.com/receitas/bolo-de-laranja">
    <meta property="og:type" content="article">

    <link rel="stylesheet" href="/css/estilos.css">
  </head>
  <body>
    <header>
      <nav>
        <a href="/">Início</a>
        <a href="/receitas">Receitas</a>
      </nav>
    </header>

    <main>
      <article>
        <h1>Bolo de laranja fofo</h1>
        <p>Este bolo de laranja leva 6 ingredientes e fica pronto em 40 minutos.</p>
        <img src="/imagens/bolo-de-laranja.webp" alt="Fatia de bolo de laranja com cobertura de açúcar" width="800" height="600">

        <h2>Ingredientes</h2>
        <ul>
          <li>4 ovos</li>
          <li>200 g de açúcar</li>
          <li>200 g de farinha</li>
          <li>Sumo de 2 laranjas</li>
          <li>100 ml de óleo</li>
          <li>1 colher de chá de fermento</li>
        </ul>

        <h2>Preparação</h2>
        <ol>
          <li>Bate os ovos com o açúcar.</li>
          <li>Junta os restantes ingredientes e mistura bem.</li>
          <li>Leva ao forno a 180 °C durante cerca de 30 minutos.</li>
        </ol>

        <p>Gostas de citrinos? Vê também o <a href="/receitas/bolo-de-limao">bolo de limão</a>.</p>
      </article>
    </main>

    <footer>&copy; 2027 Receitas da Ana</footer>
  </body>
</html>
```

## Conclusão

Antes de publicares uma página, confirma esta lista:

| Verificação | Onde |
| --- | --- |
| Título único e claro | `<title>` |
| Resumo que convida a clicar | `<meta name="description">` |
| Endereço principal indicado | `<link rel="canonical">` |
| Um `<h1>` e subtítulos ordenados | `<h1>` a `<h6>` |
| Imagens leves e com descrição | `<img alt="...">` |
| Links com texto claro | `<a>` |
| Página adaptada ao telemóvel | `<meta name="viewport">` |
| Cartão para as redes sociais | `<meta property="og:...">` |

O SEO resume-se a três ideias: conteúdo **útil**, uma página **fácil de perceber** e um site **rápido e seguro**. O que é bom para os visitantes costuma ser bom para os motores de busca.

> **Experimenta:** escolhe uma página que já tenhas criado e escreve-lhe um `<title>`, uma `description` e as tags Open Graph. Depois, abre-a no Chrome, vai às ferramentas de programador e usa o **Lighthouse** para veres a pontuação de SEO e o que podes melhorar.
