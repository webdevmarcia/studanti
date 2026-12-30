---
titulo: Introdução aos conceitos de HTML e CSS
---

O **HTML** (*HyperText Markup Language*, em português **linguagem de marcação de hipertexto**) foi criado pelo físico britânico **Tim Berners-Lee**, em 1991, no **CERN** (Organização Europeia para a Investigação Nuclear), na Suíça.

![Tim Berners-Lee, criador do HTML](/imagens/tim-berners-lee.jpg)
*Tim Berners-Lee. Foto: Paul Clarke, CC BY-SA 4.0, via Wikimedia Commons*

## Porque nasceu o HTML?

O principal objetivo do Tim Berners-Lee era **partilhar as suas investigações e artigos** com a comunidade científica. No entanto, esta linguagem ganhou notoriedade a nível mundial e tornou-se a **linguagem padrão da internet**.

No princípio, as páginas eram apenas intermináveis blocos de texto a preto e branco. 

## A chegada do CSS

Com o decorrer do tempo, surgiu a necessidade de inserir também **imagens, cores, etc.** nos documentos e de os tornar mais atrativos visualmente. Mais tarde, em 1994, o norueguês **Håkon Wium Lie** propôs o **CSS** (*Cascading Style Sheets*, em português **Folhas de Estilo em Cascata**). Esta proposta foi aceite pelo **W3C** (principal organização de padronização da World Wide Web) e em 1995 foi desenvolvido o **CSS1**.

| Linguagem | Para que serve |
| --- | --- |
| **HTML** | Define a **estrutura** e o conteúdo da página |
| **CSS** | Define a **aparência**: cores, tipos de letra e disposição |

Vê a diferença na prática. Com **HTML**, escreves o conteúdo:

```html
<h1>Olá, mundo!</h1>
<p>Esta é a minha primeira página.</p>
```

Com **CSS**, decides como esse conteúdo vai aparecer:

```css
h1 {
  color: purple;
  font-family: Arial;
}

p {
  color: gray;
}
```

> **Nota:** o HTML baseia-se em **tags**, como `<h1>` ou `<p>`. São instruções escritas entre os sinais `<` e `>` que dizem ao navegador como deve apresentar cada parte da página.

## História 

- **1989** – Tim Berners-Lee propõe, no CERN, um sistema de partilha de documentos ligados entre si: a **World Wide Web**, o famoso www. 
- **1991** – É publicada a primeira descrição do HTML, com apenas 18 tags.
- **1993** – O navegador **Mosaic** passa a mostrar imagens no meio do texto, e a web começa a tornar-se popular.
- **1994** – Håkon Wium Lie propõe o **CSS**. No mesmo ano, é fundado o **W3C**, que passa a definir as regras da web.
- **1995** – É lançado o **HTML 2.0**, a primeira versão oficial da linguagem. O HTML e o HTML+ (as duas primeiras versões) foram descartados. 
- **1996** – O **CSS1** torna-se uma recomendação oficial do W3C.
- **1997** – Surgem o **HTML 3.2** e o **HTML 4.0**, com tabelas, formulários e mais recursos.
- **1998** – É publicado o **CSS2**, que permite posicionar os elementos na página.
- **2000** – Aparece o **XHTML**, uma versão do HTML com regras de escrita mais rigorosas. O W3C decide apostar tudo no XHTML e **deixa o HTML de lado**: durante vários anos, a linguagem deixa de receber novidades.
- **2004** – Insatisfeitas com essa decisão, as empresas responsáveis pelos navegadores **Apple** (Safari), **Mozilla** (Firefox) e **Opera** juntam-se e criam o **WHATWG**, um grupo dedicado a continuar a melhorar o HTML. É deste trabalho que vai nascer o HTML5.
- **2008** – É apresentado o primeiro rascunho do **HTML5**.
- **2011** – O **CSS 2.1** torna-se oficial. Em paralelo, o **CSS3** é desenvolvido em módulos independentes (cores, animações, etc.), que os navegadores vão adotando aos poucos.
- **2014** – O **HTML5** torna-se oficial, com suporte para vídeo, áudio e páginas adaptadas a telemóveis.
- **2019** – O HTML passa a ser um **padrão vivo** (*Living Standard*), atualizado continuamente em vez de sair em versões numeradas.

## Ferramentas necessárias

O HTML e o CSS escrevem-se em **texto simples**, por isso basta um editor de texto, como o Bloco de Notas do Windows.

Ainda assim, é mais fácil usar um **editor de código**, que colore as tags, completa o código automaticamente e ajuda a encontrar erros. Algumas boas opções:

- **Notepad++** – simples e leve.
- **Visual Studio Code** – mais completo, com extensões como o **Emmet**, que permite escrever código mais depressa.
- **Sublime Text** – rápido e fácil de usar.

Para esta formação, qualquer um destes serve.

> **Experimenta:** abre o teu editor, escreve `<h1>Olá, mundo!</h1>`, guarda o ficheiro como `index.html` e abre-o no navegador. Acabaste de criar a tua primeira página web!

## Carregamento de uma página web 

Enquanto estás a criar a página, não precisas de Internet: basta abrir o ficheiro `.html` no navegador (com duplo clique) para ver o resultado. Mas, para que **outras pessoas** a possam visitar, a página tem de ser **carregada** (publicada) na Internet. Para isso, são necessárias três coisas:

### 1. Um domínio

O **domínio** é o endereço do site, aquilo que se escreve no navegador para lá chegar, por exemplo `www.omeusite.pt`. Regista-se numa empresa de registo de domínios e paga-se, normalmente, uma vez por ano.

### 2. Um alojamento (*hosting*)

O **alojamento** é um computador ligado à Internet 24 horas por dia, chamado **servidor**, onde ficam guardados os ficheiros do site. Quando alguém visita o domínio, é deste servidor que a página é enviada para o navegador.

### 3. Um cliente FTP

O **FTP** (*File Transfer Protocol*, em português **protocolo de transferência de ficheiros**) é a forma de enviar os ficheiros do teu computador para o servidor. Um **cliente FTP**, como o **FileZilla** (gratuito), é o programa que faz essa ligação: de um lado mostra as pastas do teu computador e do outro as do servidor, e basta arrastar os ficheiros.

| O quê | Para que serve | Comparação |
| --- | --- | --- |
| **Domínio** | Dar um endereço ao site | A morada da casa |
| **Alojamento** | Guardar os ficheiros do site | O terreno onde a casa está construída |
| **Cliente FTP** | Enviar os ficheiros para o servidor | O camião das mudanças |

> **Nota:** hoje também existem serviços gratuitos, como o **GitHub Pages** ou o **Netlify**, que juntam o alojamento e o envio de ficheiros num só sítio e dão um endereço gratuito. São ótimos para publicar os primeiros projetos.


## Conclusão

O HTML nasceu em 1991 para partilhar documentos científicos e tornou-se a base de toda a web. Pouco depois, o CSS veio dar-lhe cor e estilo. Hoje, as duas linguagens continuam a evoluir e trabalham sempre em conjunto: o **HTML** organiza o conteúdo e o **CSS** trata do aspeto visual.

Para começar, só precisas de um editor de código e de um navegador. Quando quiseres mostrar o teu trabalho ao mundo, basta um domínio, um alojamento e uma forma de enviar os ficheiros.

> **Dica:** pensa no HTML como o esqueleto de uma casa e no CSS como a pintura e a decoração.
