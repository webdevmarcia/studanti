---
titulo: Bootstrap
---

Nas aulas anteriores construíste layouts, menus e galerias com o teu próprio CSS. Nesta aula vais conhecer o **Bootstrap**, uma biblioteca que já traz tudo isso pronto a usar, e aprender a integrá-lo num projeto.

## 1. O que é o Bootstrap?

O **Bootstrap** é uma *framework* CSS **gratuita** e de código aberto, criada por programadores do Twitter e publicada em 2011. É formada por:

- Um ficheiro **CSS**, com centenas de classes prontas.
- Um ficheiro **JavaScript**, para os componentes que abrem, fecham ou deslizam.

Em vez de escreveres as regras, juntas as **classes** ao HTML:

```html
<button class="btn btn-primary">Comprar</button>
```

Só com estas duas classes, o botão fica com cor, espaçamento, cantos arredondados e efeito ao passar o rato.

| Vantagens | Desvantagens |
| --- | --- |
| Rápido para começar | Muitas classes para aprender |
| Adapta-se ao telemóvel | Sites com aspeto parecido, se não o personalizares |
| Aspeto semelhante em todos os navegadores | Carrega estilos que podes não usar |
| Documentação completa, com exemplos | HTML com muitas classes |

## 2. Integrar o Bootstrap no projeto

Há três formas de o fazer. Os exemplos usam a versão **5.3.9**.

| Forma | Ideal para |
| --- | --- |
| **CDN** | Aprender e fazer testes: basta colar dois links |
| **Ficheiros descarregados** | Sites simples, sem depender de outro servidor |
| **npm** | Projetos com ferramentas como o Vite |

### 2.1. Com um CDN

Um **CDN** é uma rede de servidores que entrega ficheiros prontos a usar. Junta o CSS no `<head>` e o JavaScript antes de fechar o `<body>`:

```html
<!DOCTYPE html>
<html lang="pt">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>O meu projeto com Bootstrap</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css">
    <link rel="stylesheet" href="css/estilos.css">
  </head>
  <body>
    <h1 class="text-center text-primary">Olá, Bootstrap!</h1>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"></script>
  </body>
</html>
```

- O teu `estilos.css` vem **depois** do Bootstrap, para as tuas regras poderem substituir as dele.
- A tag `viewport` é necessária para a página se adaptar ao telemóvel.
- O JavaScript só é preciso se usares componentes interativos, como menus que abrem.

> **Dica:** no [site oficial](https://getbootstrap.com) encontras estes links já com o atributo `integrity`, que confirma que o ficheiro não foi alterado. Em sites publicados, copia-os de lá.

### 2.2. Com os ficheiros descarregados

1. No site oficial, abre a página **Download** e descarrega a versão compilada (*Compiled CSS and JS*).
2. Copia `bootstrap.min.css` e `bootstrap.bundle.min.js` para o teu projeto:

```
o-meu-site/
├── index.html
├── css/
│   ├── bootstrap.min.css
│   └── estilos.css
└── js/
    └── bootstrap.bundle.min.js
```

3. Liga os ficheiros na página:

```html
<!-- No <head> -->
<link rel="stylesheet" href="css/bootstrap.min.css">
<link rel="stylesheet" href="css/estilos.css">

<!-- Antes de </body> -->
<script src="js/bootstrap.bundle.min.js"></script>
```

Assim, o site funciona sem internet e não faz pedidos a outros servidores.

### 2.3. Com o npm

Se o projeto usar o Node.js e uma ferramenta como o Vite, instala o pacote no terminal:

```sh
npm install bootstrap
```

E importa-o no ficheiro JavaScript principal:

```js
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './estilos.css'
```

### Confirmar que funciona

Abre a página: o título "Olá, Bootstrap!" deve aparecer **azul, centrado** e sem a letra com serifa do navegador. Se não aparecer, confirma o endereço do `<link>` e se tens ligação à internet.

## 3. O sistema de grelha

A grelha é a base dos layouts do Bootstrap. Tem sempre três níveis:

| Classe | Para que serve |
| --- | --- |
| `container` | Centra o conteúdo e limita a largura |
| `row` | Cria uma linha, dividida em **12 colunas** |
| `col` | Cria uma coluna dentro da linha |

```html
<div class="container">
  <div class="row">
    <div class="col-8">Conteúdo principal</div>
    <div class="col-4">Barra lateral</div>
  </div>
</div>
```

O número indica quantas das 12 colunas o elemento ocupa. Com `col`, sem número, o espaço é dividido em partes iguais. Para ocupar o ecrã inteiro, usa `container-fluid` em vez de `container`.

### Adaptar ao tamanho do ecrã

Cada abreviatura aplica a classe **a partir** de uma certa largura:

| Abreviatura | Largura mínima | Dispositivo típico |
| --- | --- | --- |
| (nenhuma) | 0 | Telemóvel |
| `sm` | 576px | Telemóvel na horizontal |
| `md` | 768px | Tablet |
| `lg` | 992px | Portátil |
| `xl` | 1200px | Computador |
| `xxl` | 1400px | Ecrã grande |

```html
<div class="row g-4">
  <div class="col-12 col-md-6 col-lg-4">Cartão 1</div>
  <div class="col-12 col-md-6 col-lg-4">Cartão 2</div>
  <div class="col-12 col-md-6 col-lg-4">Cartão 3</div>
</div>
```

Há um cartão por linha no telemóvel, dois no tablet e três no computador. O `g-4` define o espaço entre as colunas.

## 4. Classes utilitárias

São classes pequenas, em que cada uma faz **uma só coisa**. Evitam escrever CSS para pormenores.

### Espaçamento

O nome junta a propriedade, o lado e o tamanho, como em `mt-3`:

| Parte | Opções |
| --- | --- |
| **Propriedade** | `m` (*margin*) ou `p` (*padding*) |
| **Lado** | `t` cima, `b` baixo, `s` início (esquerda), `e` fim (direita), `x` os dois lados, `y` cima e baixo; sem letra, todos |
| **Tamanho** | De `0` a `5`; nas margens, também `auto` |

```html
<div class="mt-3 mb-5 px-4">Margem em cima e em baixo, padding dos lados.</div>
```

### Outras classes úteis

| Grupo | Exemplos |
| --- | --- |
| **Cor do texto** | `text-primary`, `text-danger`, `text-white` |
| **Cor de fundo** | `bg-light`, `bg-dark`, `text-bg-success` |
| **Texto** | `text-center`, `fw-bold`, `fst-italic`, `text-uppercase`, `fs-1` a `fs-6` |
| **Flexbox** | `d-flex`, `justify-content-between`, `align-items-center`, `gap-3` |
| **Bordas e sombras** | `border`, `rounded`, `rounded-circle`, `shadow-sm` |
| **Largura** | `w-50`, `w-100` |
| **Mostrar e esconder** | `d-none`, `d-md-block` |

A combinação `d-none d-md-block` esconde um elemento no telemóvel e mostra-o a partir do tablet.

### As cores do Bootstrap

| Nome | Cor padrão | Uso habitual |
| --- | --- | --- |
| `primary` | Azul | Ação principal |
| `secondary` | Cinzento | Ação secundária |
| `success` | Verde | Sucesso |
| `danger` | Vermelho | Erro ou ação perigosa |
| `warning` | Amarelo | Aviso |
| `info` | Azul-claro | Informação |

Os mesmos nomes servem para botões, alertas, textos e fundos.

## 5. Componentes

Os **componentes** são blocos prontos, formados por várias classes.

### 5.1. Botões

```html
<button class="btn btn-primary">Guardar</button>
<button class="btn btn-outline-secondary">Cancelar</button>
<a class="btn btn-success btn-lg" href="comprar.html">Comprar</a>
```

O `outline` mostra só o contorno. Para mudar o tamanho, usa `btn-sm` ou `btn-lg`.

### 5.2. Alertas

```html
<div class="alert alert-success" role="alert">
  A tua mensagem foi enviada.
</div>
```

### 5.3. Cartões

```html
<div class="card">
  <img class="card-img-top" src="imagens/porto.jpg" alt="Ponte Luís I, no Porto">
  <div class="card-body">
    <h2 class="card-title h5">Porto</h2>
    <p class="card-text">Um fim de semana junto ao Douro.</p>
    <a class="btn btn-primary" href="porto.html">Ver mais</a>
  </div>
</div>
```

A classe `h5` dá ao `<h2>` o **tamanho** de um `<h5>`, sem mudar a estrutura da página.

### 5.4. Barra de navegação

No telemóvel, os links ficam escondidos atrás de um botão, o chamado **menu hambúrguer**:

```html
<nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
  <div class="container">
    <a class="navbar-brand" href="index.html">Viagens</a>

    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Abrir o menu">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="menu">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="index.html">Início</a>
        </li>
        <li class="nav-item dropdown">
          <button class="nav-link dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">Destinos</button>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="norte.html">Norte</a></li>
            <li><a class="dropdown-item" href="sul.html">Sul</a></li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
</nav>
```

- O `navbar-expand-lg` mostra os links em linha a partir de 992px. Abaixo disso, aparece o botão.
- O `data-bs-target="#menu"` tem de corresponder ao `id="menu"`.
- Os atributos `data-bs-...` ligam o HTML ao **JavaScript** do Bootstrap. Não precisas de o escrever, mas o ficheiro tem de estar na página.

### 5.5. Formulários

```html
<form>
  <div class="mb-3">
    <label class="form-label" for="email">Email</label>
    <input class="form-control" type="email" id="email" name="email">
  </div>
  <div class="form-check mb-3">
    <input class="form-check-input" type="checkbox" id="novidades" name="novidades">
    <label class="form-check-label" for="novidades">Quero receber novidades</label>
  </div>
  <button class="btn btn-primary" type="submit">Enviar</button>
</form>
```

### 5.6. Tabelas e imagens

| Classe | Resultado |
| --- | --- |
| `table` | Tabela com o estilo do Bootstrap |
| `table-striped` | Linhas com cores alternadas |
| `table-hover` | Destaca a linha por onde o rato passa |
| `table-responsive` | No elemento à volta: a tabela desliza em ecrãs pequenos |
| `img-fluid` | Imagem que nunca sai do contentor |
| `img-thumbnail` | Miniatura com moldura |

### 5.7. Janela modal

Um **modal** é uma janela que se abre por cima da página:

```html
<button class="btn btn-danger" type="button" data-bs-toggle="modal" data-bs-target="#confirmar">Apagar</button>

<div class="modal fade" id="confirmar" tabindex="-1" aria-labelledby="titulo-modal" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title fs-5" id="titulo-modal">Apagar a fotografia?</h2>
        <button class="btn-close" type="button" data-bs-dismiss="modal" aria-label="Fechar"></button>
      </div>
      <div class="modal-body">Esta ação não pode ser anulada.</div>
      <div class="modal-footer">
        <button class="btn btn-secondary" type="button" data-bs-dismiss="modal">Cancelar</button>
        <button class="btn btn-danger" type="button">Apagar</button>
      </div>
    </div>
  </div>
</div>
```

### Resumo dos componentes

| Componente | Para que serve | Precisa de JavaScript? |
| --- | --- | --- |
| Botões, cartões e alertas simples | Ações, conteúdos e mensagens | Não |
| *Badge* | Etiqueta pequena, como "Novo" | Não |
| *Breadcrumb* e paginação | Mostrar o caminho e mudar de página | Não |
| *Navbar* | Barra de navegação | Sim, para abrir no telemóvel |
| *Dropdown* | Menu que abre ao clicar | Sim |
| *Accordion* | Secções que abrem e fecham | Sim |
| *Carousel* | Imagens que vão passando | Sim |
| *Modal* | Janela por cima da página | Sim |
| *Offcanvas* | Painel lateral | Sim |

> **Dica:** não tentes decorar as classes. Consulta a [documentação](https://getbootstrap.com/docs/5.3/), copia o exemplo mais próximo e adapta-o.

## 6. Ícones

O Bootstrap tem uma biblioteca própria com mais de 2000 ícones, o [Bootstrap Icons](https://icons.getbootstrap.com), que se liga **à parte**:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css">
```

```html
<button class="btn btn-primary">
  <i class="bi bi-cart" aria-hidden="true"></i> Carrinho
</button>
```

## 7. Personalizar

Para o teu site não ficar igual aos outros, muda as cores e os pormenores no **teu** ficheiro CSS. Nunca alteres o ficheiro do Bootstrap: perdias as mudanças ao atualizar.

O Bootstrap 5 usa **variáveis CSS**, que começam por `--bs-`:

```css
body {
  --bs-body-bg: #f5f0fa;
  --bs-body-font-family: Verdana, sans-serif;
}

.btn-primary {
  --bs-btn-bg: purple;
  --bs-btn-border-color: purple;
  --bs-btn-hover-bg: indigo;
  --bs-btn-hover-border-color: indigo;
  --bs-btn-active-bg: indigo;
  --bs-btn-active-border-color: indigo;
}
```

Também podes criar uma classe tua e juntá-la às do Bootstrap, como em `class="card cartao-destaque"`.

Para ativar o **modo escuro** na página inteira, basta um atributo:

```html
<html lang="pt" data-bs-theme="dark">
```

> **Nota:** evita usar `!important` para vencer o Bootstrap. Quase sempre basta que o teu ficheiro venha depois e que o seletor seja igual ou mais específico. As exceções são as classes utilitárias, que já têm `!important`: nesse caso, retira a classe do HTML.

## Exemplo completo

Uma página com barra de navegação, grelha de cartões e rodapé, **sem uma única linha de CSS** tua:

```html
<!DOCTYPE html>
<html lang="pt">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Viagens por Portugal</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css">
  </head>
  <body>
    <nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
      <div class="container">
        <a class="navbar-brand" href="#">Viagens</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Abrir o menu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="menu">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item"><a class="nav-link active" aria-current="page" href="#">Início</a></li>
            <li class="nav-item"><a class="nav-link" href="#">Destinos</a></li>
            <li class="nav-item"><a class="nav-link" href="#">Contactos</a></li>
          </ul>
        </div>
      </div>
    </nav>

    <header class="bg-light text-center py-5">
      <div class="container">
        <h1 class="fw-bold">Descobre Portugal</h1>
        <p class="fs-5">Ideias para a tua próxima viagem.</p>
        <a class="btn btn-primary btn-lg" href="#destinos">Ver destinos</a>
      </div>
    </header>

    <main class="container py-5" id="destinos">
      <div class="row g-4">
        <div class="col-12 col-md-6 col-lg-4">
          <div class="card h-100 shadow-sm">
            <div class="card-body">
              <h2 class="card-title h5">Porto <span class="badge text-bg-success">Novo</span></h2>
              <p class="card-text">Ruas antigas, azulejos e o rio Douro.</p>
              <a class="btn btn-outline-primary" href="#">Ver o Porto</a>
            </div>
          </div>
        </div>
        <div class="col-12 col-md-6 col-lg-4">
          <div class="card h-100 shadow-sm">
            <div class="card-body">
              <h2 class="card-title h5">Sintra</h2>
              <p class="card-text">Palácios e jardins no meio da serra.</p>
              <a class="btn btn-outline-primary" href="#">Ver Sintra</a>
            </div>
          </div>
        </div>
        <div class="col-12 col-md-6 col-lg-4">
          <div class="card h-100 shadow-sm">
            <div class="card-body">
              <h2 class="card-title h5">Lagos</h2>
              <p class="card-text">Falésias douradas e praias de água clara.</p>
              <a class="btn btn-outline-primary" href="#">Ver Lagos</a>
            </div>
          </div>
        </div>
      </div>
    </main>

    <footer class="text-bg-dark text-center py-4">&copy; 2027 Viagens</footer>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"></script>
  </body>
</html>
```

O `h-100` faz com que os cartões da mesma linha tenham todos a mesma altura.

## Conclusão

| Funcionalidade | Classes principais |
| --- | --- |
| **Grelha** | `container`, `row`, `col-md-6` |
| **Espaçamento** | `mt-3`, `px-4`, `gap-3` |
| **Texto e cores** | `text-center`, `fw-bold`, `text-primary` |
| **Botões** | `btn`, `btn-primary` |
| **Cartões** | `card`, `card-body` |
| **Navegação** | `navbar`, `nav-link`, `dropdown` |
| **Formulários** | `form-label`, `form-control` |
| **Imagens** | `img-fluid`, `img-thumbnail` |

O Bootstrap poupa muito tempo, sobretudo em protótipos e em sites com muitos formulários e menus. Mas é o CSS que aprendeste até aqui que te permite personalizá-lo e perceber o que cada classe faz.

> **Experimenta:** copia o exemplo completo e estreita a janela do navegador, para veres o menu e os cartões mudarem. Depois, acrescenta um quarto cartão, liga um `estilos.css` e muda a cor dos botões com as variáveis `--bs-btn-`.
