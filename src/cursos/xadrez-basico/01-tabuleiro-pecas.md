---
titulo: O tabuleiro e as peças
---

O xadrez joga-se entre duas pessoas, num tabuleiro de **64 casas**. O objetivo é dar **xeque-mate** ao rei adversário.

## 1. Preparar o tabuleiro

- A casa do canto direito, do lado de cada jogador, é **clara**.
- As **colunas** têm letras, de **a** a **h**.
- As **linhas** têm números, de **1** a **8**.
- Cada casa tem um nome: a letra e depois o número, por exemplo **e4**.

Posição inicial (as brancas estão em baixo):

```xadrez
8  ♜ ♞ ♝ ♛ ♚ ♝ ♞ ♜
7  ♟ ♟ ♟ ♟ ♟ ♟ ♟ ♟
6  · · · · · · · ·
5  · · · · · · · ·
4  · · · · · · · ·
3  · · · · · · · ·
2  ♙ ♙ ♙ ♙ ♙ ♙ ♙ ♙
1  ♖ ♘ ♗ ♕ ♔ ♗ ♘ ♖
```

> **Truque:** a dama começa na casa da sua cor. A dama branca fica numa casa clara (d1) e a preta numa casa escura (d8).

## 2. Como se movem as peças

| Peça | Letra | Movimento | Valor |
| --- | --- | --- | --- |
| **Rei** | R | Uma casa em qualquer direção | Não tem preço |
| **Dama** | D | Linhas, colunas e diagonais | 9 |
| **Torre** | T | Linhas e colunas | 5 |
| **Bispo** | B | Diagonais | 3 |
| **Cavalo** | C | Em «L»: duas casas numa direção e uma para o lado | 3 |
| **Peão** | – | Uma casa em frente; duas, se ainda não se moveu | 1 |

- O **cavalo** é a única peça que **salta** por cima das outras.
- O **peão** anda em frente, mas **captura na diagonal**, uma casa à frente.
- Os valores são só uma orientação para decidir se uma troca compensa.

## 3. Capturar

Captura-se indo para a casa de uma peça adversária, que sai do tabuleiro. Não se pode capturar as próprias peças e **capturar não é obrigatório**.

## 4. Ver os movimentos no tabuleiro

As casas com um ponto são aquelas para onde a peça pode ir.

**Torre em d4** – linhas e colunas, até 14 casas:

```xadrez
8  · · · x · · · ·
7  · · · x · · · ·
6  · · · x · · · ·
5  · · · x · · · ·
4  x x x ♖ x x x x
3  · · · x · · · ·
2  · · · x · · · ·
1  · · · x · · · ·
```

**Bispo em d4** – diagonais, sempre na mesma cor de casa:

```xadrez
8  · · · · · · · x
7  x · · · · · x ·
6  · x · · · x · ·
5  · · x · x · · ·
4  · · · ♗ · · · ·
3  · · x · x · · ·
2  · x · · · x · ·
1  x · · · · · x ·
```

A **dama** junta os dois movimentos: em d4 controla 27 casas. É por isso a peça mais forte.

**Cavalo em d4** – o «L»:

```xadrez
8  · · · · · · · ·
7  · · · · · · · ·
6  · · x · x · · ·
5  · x · · · x · ·
4  · · · ♘ · · · ·
3  · x · · · x · ·
2  · · x · x · · ·
1  · · · · · · · ·
```

> **Repara:** o cavalo muda sempre de cor. Se está numa casa clara, vai para uma escura.

## 5. O peão em pormenor

O peão branco de e2 pode avançar para e3 ou e4. O de c4 pode avançar para c5 ou capturar o cavalo em d5:

```xadrez
5  · · x ♞ · · · ·
4  · · ♙ · x · · ·
3  · · · · x · · ·
2  · · · · ♙ · · ·
```

- Nunca anda para trás.
- Se houver uma peça à frente, fica **bloqueado**.
- Só captura na diagonal, para a frente.

## 6. O centro e a força das peças

Uma peça no centro controla mais casas do que no canto:

| Peça | No centro | No canto |
| --- | --- | --- |
| Cavalo | 8 | 2 |
| Bispo | 13 | 7 |
| Rei | 8 | 3 |
| Dama | 27 | 21 |
| Torre | 14 | 14 |

Por isso, evita deixar os cavalos na borda do tabuleiro. Só a torre controla o mesmo número de casas em qualquer lugar de um tabuleiro vazio.

## 7. Trocas: fazer as contas

| Troca | Contas | Compensa? |
| --- | --- | --- |
| Cavalo por bispo | 3 por 3 | Igual |
| Torre por cavalo | 5 por 3 | Não: perdes a «qualidade» |
| Torre e peão por bispo e cavalo | 6 por 6 | Parecido, mas na abertura as duas peças costumam valer mais |
| Dama por duas torres | 9 por 10 | Depende da posição |
| Dama por torre e bispo | 9 por 8 | Em geral, não |

Antes de trocar, conta quantas peças **atacam** e quantas **defendem** a casa. Se atacas mais vezes do que o adversário defende, normalmente ganhas material.

## 8. Regras de etiqueta

- **Peça tocada, peça jogada:** se tocas numa peça de propósito, tens de a mover, se for possível.
- Para ajeitar uma peça, diz antes «componho».
- Cumprimenta o adversário no início e no fim.
- Não comentes a partida de outros enquanto decorre.

## Exercícios

1. De que cor é a casa em que começa a dama preta?
2. Um cavalo está em **e4**, num tabuleiro vazio. Para quantas casas pode ir?
3. Compensa trocar uma torre por um bispo?
4. Quantas casas controla um cavalo num canto?
5. Um bispo que começa numa casa clara pode chegar a uma casa escura?
6. Um peão branco está em e4 e há um peão preto em e5. O branco pode avançar?

### Soluções

1. Escura (d8).
2. Oito: c3, c5, d2, d6, f2, f6, g3 e g5.
3. Em geral não: a torre vale 5 e o bispo 3.
4. Duas. Em a1, por exemplo, controla b3 e c2.
5. Não. Fica sempre na mesma cor.
6. Não, está bloqueado. Só pode mover-se se capturar algo em d5 ou f5.
