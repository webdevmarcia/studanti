import { Chess } from 'chess.js'

export const pieceNames = { k: 'rei', q: 'dama', r: 'torre', b: 'bispo', n: 'cavalo', p: 'peão' }
const theirs = { k: 'o teu rei', q: 'a tua dama', r: 'a tua torre', b: 'o teu bispo', n: 'o teu cavalo', p: 'o teu peão' }
const other = { k: 'o rei', q: 'a dama', r: 'a torre', b: 'o bispo', n: 'o cavalo', p: 'o peão' }
const letters = { K: 'R', Q: 'D', R: 'T', B: 'B', N: 'C' }

export const labels = {
  excelente: { name: 'Excelente', symbol: '★' },
  boa: { name: 'Boa jogada', symbol: '✓' },
  imprecisao: { name: 'Imprecisão', symbol: '?!' },
  erro: { name: 'Erro', symbol: '?' },
  grave: { name: 'Erro grave', symbol: '??' },
}

// "random" é a probabilidade de jogar ao acaso; "margin", quanto pode perder (em centésimos de peão) ao escolher.
export const levels = {
  iniciante: { name: 'Iniciante', detail: 'Distrai-se muitas vezes', random: 0.4, margin: 300 },
  facil: { name: 'Fácil', detail: 'Comete alguns erros', random: 0.15, margin: 150 },
  medio: { name: 'Médio', detail: 'Erra pouco', random: 0, margin: 60 },
  dificil: { name: 'Difícil', detail: 'Joga sempre muito bem', random: 0, margin: 0 },
}

// Nas aulas, a notação usa as letras portuguesas: R, D, T, B e C.
export function toPortuguese(san) {
  return san.replace(/[KQRBN]/g, (letter) => letters[letter])
}

export function toMove(uci) {
  return { from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }
}

function centipawns({ cp, mate }) {
  if (mate === undefined) return cp
  return mate > 0 ? 10000 - mate : -10000 - mate
}

// Converte a vantagem em probabilidade de ganhar (0 a 100), com a fórmula usada pelo Lichess.
function winChance(line) {
  if (line.mate !== undefined) return line.mate > 0 ? 100 : 0
  return 100 / (1 + Math.exp(-0.00368208 * line.cp))
}

// Probabilidade de ganhar de quem tem a vez, também quando a partida já acabou.
export function chanceToMove(chess, lines) {
  if (chess.isCheckmate()) return 0
  if (chess.isGameOver() || !lines[0]) return 50
  return winChance(lines[0])
}

export function chooseReply(chess, lines, level) {
  const { random, margin } = levels[level]
  const legal = chess.moves({ verbose: true })
  const pick = (list) => list[Math.floor(Math.random() * list.length)]
  if (lines.length === 0 || Math.random() < random) return pick(legal)
  const best = centipawns(lines[0])
  return toMove(pick(lines.filter((line) => best - centipawns(line) <= margin)).move)
}

function praise(move, after, chance) {
  if (after.isCheckmate()) return 'Xeque-mate!'
  if (move.isKingsideCastle() || move.isQueensideCastle()) return 'O roque protege o teu rei e aproxima a torre do centro.'
  if (move.promotion) return `O teu peão transformou-se em ${pieceNames[move.promotion]}.`
  if (move.captured) return `Capturaste ${other[move.captured]} em ${move.to}.`
  if (after.isCheck()) return 'Deste xeque: o adversário tem de responder à ameaça.'
  if ('nb'.includes(move.piece) && /[18]/.test(move.from[1])) return `Puseste ${theirs[move.piece]} em jogo.`
  if (move.piece === 'p' && /^[de][45]$/.test(move.to)) return 'O teu peão ajuda a controlar o centro.'
  return chance < 40 ? 'Continuas em desvantagem, mas esta jogada não piorou a tua posição.' : 'A tua posição continua sólida.'
}

function mateIn(count) {
  return count === 1 ? 'xeque-mate na próxima jogada' : `xeque-mate em ${count} jogadas`
}

function criticise(before, after, linesBefore, linesAfter) {
  if (after.isGameOver()) return 'Esta jogada termina a partida num empate, e tinhas uma posição melhor.'
  const reply = linesAfter[0]
  if (reply.mate > 0) return `Permite ao adversário forçar ${mateIn(reply.mate)}.`
  if (linesBefore[0].mate > 0) return `Podias forçar ${mateIn(linesBefore[0].mate)}.`
  const answer = new Chess(after.fen()).move(toMove(reply.move))
  if (answer.captured) return `Agora, o adversário pode capturar ${theirs[answer.captured]} em ${answer.to}.`
  const best = new Chess(before.fen()).move(toMove(linesBefore[0].move))
  if (best.captured) return `Podias ter capturado ${other[best.captured]} em ${best.to}.`
  if (answer.san.includes('+')) return 'Agora, o adversário pode dar xeque e ganhar vantagem.'
  return 'Havia uma jogada que te deixava numa posição melhor.'
}

export function reviewMove(beforeFen, move, linesBefore, linesAfter) {
  const before = new Chess(beforeFen)
  const after = new Chess(beforeFen)
  const played = after.move(move)
  const bestMove = linesBefore[0].move
  const isBest = after.isCheckmate() || played.lan === bestMove
  const chance = 100 - chanceToMove(after, linesAfter)
  const loss = isBest ? 0 : Math.max(0, winChance(linesBefore[0]) - chance)
  // Com a partida quase decidida, a percentagem mal se mexe e não chega para chamar excelente a uma jogada.
  const open = chance > 10 && chance < 90

  let label = 'grave'
  if (isBest || (open && loss < 2)) label = 'excelente'
  else if (loss < 6) label = 'boa'
  else if (loss < 12) label = 'imprecisao'
  else if (loss < 22) label = 'erro'

  const good = label === 'excelente' || label === 'boa'
  return {
    label,
    loss,
    text: good ? praise(played, after, chance) : criticise(before, after, linesBefore, linesAfter),
    better: good ? null : toPortuguese(before.move(toMove(bestMove)).san),
  }
}

export function giveHint(fen, lines) {
  const chess = new Chess(fen)
  const opponent = chess.turn() === 'w' ? 'b' : 'w'
  const best = toMove(lines[0].move)
  const { type } = chess.get(best.from)
  const attacked = type !== 'k' && chess.isAttacked(best.from, opponent)
  const inCheck = chess.isCheck()
  const move = chess.move(best)

  let theme = 'Há uma boa casa à espera dessa peça.'
  if (lines[0].mate > 0) theme = `Consegues forçar ${mateIn(lines[0].mate)}!`
  else if (inCheck) theme = 'O teu rei está em xeque e essa peça pode resolver o problema.'
  else if (move.isKingsideCastle() || move.isQueensideCastle()) theme = 'Pensa na segurança do rei: há uma jogada especial para isso.'
  else if (move.promotion) theme = 'Falta pouco para esse peão se transformar.'
  else if (move.captured) theme = 'Essa peça pode fazer uma captura.'
  else if (attacked) theme = 'Essa peça está a ser atacada.'
  else if (chess.isCheck()) theme = 'Procura uma forma de dar xeque.'
  else if ('nb'.includes(type) && /[18]/.test(best.from[1])) theme = 'Essa peça ainda pode entrar em jogo.'
  else if (type === 'p') theme = 'Um avanço de peão pode dar-te mais espaço.'

  return { from: best.from, to: best.to, clue: `Repara n${theirs[type]} em ${best.from}. ${theme}`, answer: `Experimenta ${toPortuguese(move.san)}: ${pieceNames[type]} de ${best.from} para ${best.to}.` }
}
