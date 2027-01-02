---
titulo: Formulários
---

Os formulários recebem informação de quem visita a página. Com JavaScript, podes ler os dados, verificar se estão certos e mostrar o resultado sem mudar de página.

## 1. Ler os campos

O texto escrito num campo está na propriedade `value`:

```html
<label for="nome">Nome</label>
<input id="nome" type="text">
```

```js
const campo = document.querySelector("#nome");
console.log(campo.value);
```

| Campo | Como ler |
| --- | --- |
| Texto, email, data, `<textarea>` | `campo.value` |
| Número | `Number(campo.value)` |
| Lista `<select>` | `campo.value` |
| Caixa de verificação | `campo.checked` (`true` ou `false`) |
| Botões de opção (*radio*) | `document.querySelector('input[name="nivel"]:checked')?.value` |

> **Lembra-te:** o `value` é sempre **texto**, mesmo num campo `type="number"`. Converte-o antes de fazeres contas.

## 2. O evento submit

Ouve o `submit` do **formulário**, e não o clique no botão. Assim também funciona quando a pessoa carrega em **Enter**:

```js
const formulario = document.querySelector("form");

formulario.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Formulário enviado");
});
```

Sem o `event.preventDefault()`, o navegador envia o formulário, recarrega a página e perdes o que estavas a mostrar.

## 3. Exemplo: calculadora de somas

```html
<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <title>Calculadora de somas</title>
</head>
<body>
  <h1>Calculadora de somas</h1>

  <form id="calculadora">
    <label for="a">Primeiro número</label>
    <input id="a" type="number" step="any" required>

    <label for="b">Segundo número</label>
    <input id="b" type="number" step="any" required>

    <button>Somar</button>
  </form>

  <p id="resultado" role="status"></p>

  <script>
    document.querySelector("#calculadora").addEventListener("submit", (event) => {
      event.preventDefault();
      const a = Number(document.querySelector("#a").value);
      const b = Number(document.querySelector("#b").value);
      document.querySelector("#resultado").textContent = `${a} + ${b} = ${a + b}`;
    });
  </script>
</body>
</html>
```

O `role="status"` faz com que os leitores de ecrã leiam o resultado quando ele muda.

## 4. Validar os dados

**Validar** é confirmar que os dados fazem sentido antes de os usares.

### 4.1. Validação do HTML

Começa pelo que o HTML já faz sozinho:

| Atributo | O que verifica |
| --- | --- |
| `required` | O campo está preenchido |
| `type="email"` | Tem o formato de um email |
| `min` e `max` | O número está dentro dos limites |
| `minlength` e `maxlength` | O tamanho do texto |

Com estes atributos, o navegador só dispara o `submit` quando está tudo certo.

### 4.2. Validação com JavaScript

Usa JavaScript para regras que o HTML não conhece, ou para escreveres as tuas próprias mensagens. Neste exemplo, o `novalidate` desliga as mensagens do navegador:

```html
<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <title>Contacto</title>
  <style>
    label { display: block; margin-top: 12px; }
    .erro { color: #b00020; }
  </style>
</head>
<body>
  <h1>Contacto</h1>

  <form id="contacto" novalidate>
    <label for="nome">Nome</label>
    <input id="nome" type="text">

    <label for="email">Email</label>
    <input id="email" type="email">

    <label for="mensagem">Mensagem</label>
    <textarea id="mensagem"></textarea>

    <button>Enviar</button>
  </form>

  <ul id="erros" class="erro" role="alert"></ul>
  <p id="sucesso" role="status"></p>

  <script>
    const formulario = document.querySelector("#contacto");
    const listaDeErros = document.querySelector("#erros");
    const sucesso = document.querySelector("#sucesso");

    formulario.addEventListener("submit", (event) => {
      event.preventDefault();
      const nome = document.querySelector("#nome").value.trim();
      const email = document.querySelector("#email");
      const mensagem = document.querySelector("#mensagem").value.trim();
      const erros = [];

      if (nome === "") {
        erros.push("Escreve o teu nome.");
      }
      if (email.value === "" || !email.checkValidity()) {
        erros.push("Escreve um email válido.");
      }
      if (mensagem.length < 10) {
        erros.push("A mensagem precisa de, pelo menos, 10 caracteres.");
      }

      listaDeErros.textContent = "";
      sucesso.textContent = "";

      for (const erro of erros) {
        const item = document.createElement("li");
        item.textContent = erro;
        listaDeErros.append(item);
      }

      if (erros.length === 0) {
        sucesso.textContent = `Obrigado, ${nome}! Está tudo preenchido.`;
        formulario.reset();
      }
    });
  </script>
</body>
</html>
```

Repara nestas ideias:

- O `trim()` retira os espaços, para ninguém preencher o nome só com espaços.
- O `checkValidity()` aproveita a verificação de email do navegador.
- Os erros juntam-se num array e aparecem todos de uma vez.
- O `reset()` limpa os campos.

> **Importante:** este exemplo só verifica os dados, não os envia a ninguém. Para receberes mensagens, precisas de um **servidor** ou de um serviço de formulários. E o servidor tem de validar outra vez, porque a validação no navegador pode ser contornada.

## 5. Reagir enquanto se escreve

O evento `input` acontece a cada letra. Serve, por exemplo, para contar caracteres:

```js
const texto = document.querySelector("#mensagem");
const contador = document.querySelector("#contador");

texto.addEventListener("input", () => {
  contador.textContent = `${texto.value.length} caracteres`;
});
```

## Conclusão

Ouve o `submit`, impede o recarregamento com `preventDefault()`, lê os campos com `value`, valida e mostra o resultado na página. Começa pela validação do HTML e junta JavaScript para o resto.

## Exercícios

1. Que propriedade diz se uma caixa de verificação está marcada?
2. Porque deves ouvir o `submit` do formulário em vez do `click` do botão?
3. Um campo tem o valor `"7"`. O que dá `campo.value + 1`? E como corriges?
4. Escreve a condição que verifica se uma palavra-passe tem menos de 8 caracteres.
5. Cria um formulário que recebe o número de horas e mostra o total, a 18 euros por hora.

### Soluções

1. `checked`.
2. Porque também funciona quando a pessoa carrega em Enter.
3. Dá `"71"`. Corrige-se com `Number(campo.value) + 1`.
4. `palavraPasse.length < 8`
5. Uma solução possível:

   ```html
   <form id="orcamento">
     <label for="horas">Horas</label>
     <input id="horas" type="number" min="1" required>
     <button>Calcular</button>
   </form>
   <p id="total" role="status"></p>

   <script>
     document.querySelector("#orcamento").addEventListener("submit", (event) => {
       event.preventDefault();
       const horas = Number(document.querySelector("#horas").value);
       document.querySelector("#total").textContent = `Total: ${horas * 18} €`;
     });
   </script>
   ```
