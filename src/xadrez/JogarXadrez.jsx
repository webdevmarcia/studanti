import { useEffect, useMemo, useRef, useState } from 'react'
import { Chess } from 'chess.js'
import { createEngine } from './motor'
import { chanceToMove, chooseReply, giveHint, labels, levels, pieceNames, reviewMove, toPortuguese } from './avaliar'
import './xadrez.css'

const storageKey = 'studanti-xadrez'
const shapes = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }
const feminine = 'qr'

// Refaz a partida a partir das jogadas, para as regras de repetição funcionarem.
function replay(moves) {
  const chess = new Chess()
  moves.forEach((move) => chess.move(move))
  return chess
}

function readGame() {
  try {
    const game = JSON.parse(localStorage.getItem(storageKey))
    if (!game || !levels[game.level] || !'wb'.includes(game.color)) return null
    replay(game.moves)
    return { ...game, reviews: game.reviews || {} }
  } catch {
    return null
  }
}

function writeGame(game) {
  try {
    if (game) localStorage.setItem(storageKey, JSON.stringify(game))
    else localStorage.removeItem(storageKey)
  } catch {
    // Sem armazenamento, a partida só dura até fechar a página.
  }
}

function describePiece(piece) {
  if (!piece) return 'vazia'
  const ending = feminine.includes(piece.type) ? 'a' : 'o'
  return `${pieceNames[piece.type]} ${piece.color === 'w' ? 'branc' : 'pret'}${ending}`
}

function endOfGame(chess, color) {
  if (chess.isCheckmate()) return chess.turn() === color ? 'Xeque-mate. Desta vez, ganhou o computador.' : 'Xeque-mate. Ganhaste!'
  if (chess.isStalemate()) return 'Empate por afogamento: quem tem a vez não pode jogar e não está em xeque.'
  if (chess.isInsufficientMaterial()) return 'Empate: já não há peças suficientes para dar mate.'
  if (chess.isThreefoldRepetition()) return 'Empate: a mesma posição repetiu-se três vezes.'
  return 'Empate pela regra das 50 jogadas.'
}

function balance(chance) {
  if (chance >= 90) return 'Estás a ganhar'
  if (chance >= 60) return 'Tens vantagem'
  if (chance > 40) return 'Jogo equilibrado'
  if (chance > 10) return 'O computador tem vantagem'
  return 'O computador está a ganhar'
}

export default function JogarXadrez({ onOpenCourse }) {
  const [game, setGame] = useState(readGame)
  const [level, setLevel] = useState('iniciante')
  const [color, setColor] = useState('w')

  const update = (next) => {
    writeGame(next)
    setGame(next)
  }

  if (game) return <Partida game={game} onChange={update} onQuit={() => update(null)} />

  return <form className="play-setup" onSubmit={(event) => { event.preventDefault(); update({ level, color, moves: [], reviews: {} }) }}>
    <fieldset>
      <legend>Escolhe o nível do computador</legend>
      <div className="play-options">{Object.entries(levels).map(([id, item]) => <label key={id} className={level === id ? 'play-chosen' : ''}><input type="radio" name="level" checked={level === id} onChange={() => setLevel(id)} /><span><strong>{item.name}</strong><small>{item.detail}</small></span></label>)}</div>
    </fieldset>
    <fieldset>
      <legend>Escolhe as tuas peças</legend>
      <div className="play-options">{[['w', 'Brancas', 'Jogas primeiro'], ['b', 'Pretas', 'O computador começa']].map(([id, name, detail]) => <label key={id} className={color === id ? 'play-chosen' : ''}><input type="radio" name="color" checked={color === id} onChange={() => setColor(id)} /><span><strong>{name}</strong><small>{detail}</small></span></label>)}</div>
    </fieldset>
    <div className="play-actions">
      <button type="submit" className="primary-button">Começar a jogar</button>
      {onOpenCourse && <button type="button" className="secondary-button" onClick={onOpenCourse}>Aprender as regras primeiro</button>}
    </div>
    <p className="play-credit">O adversário é o <a href="https://github.com/nmrugg/stockfish.js/tree/v19.0.2" target="_blank" rel="noreferrer">Stockfish.js</a>, um programa livre com <a href={`${import.meta.env.BASE_URL}stockfish/Copying.txt`} target="_blank" rel="noreferrer">licença GPLv3</a>.</p>
  </form>
}

function Partida({ game, onChange, onQuit }) {
  const { level, color, moves, reviews } = game
  const chess = useMemo(() => replay(moves), [moves])
  const [selected, setSelected] = useState(null)
  const [promotion, setPromotion] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [hintStep, setHintStep] = useState(0)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const engine = useRef(null)
  const latest = useRef({ game, onChange })

  const fen = chess.fen()
  const over = chess.isGameOver()
  const myTurn = chess.turn() === color && !over
  const lastMove = moves.at(-1)
  const lines = analysis?.fen === fen ? analysis.lines : null

  useEffect(() => { latest.current = { game, onChange } }, [game, onChange])

  useEffect(() => {
    engine.current = createEngine({ onFail: () => setFailed(true) })
    return () => engine.current.close()
  }, [attempt])

  // Em cada posição: analisa, avalia a última jogada do aluno e, se for a vez dele, o computador responde.
  useEffect(() => {
    let active = true
    let timer
    const position = replay(moves)
    const ended = position.isGameOver()
    const computerTurn = position.turn() !== color

    async function run() {
      const found = ended ? [] : await engine.current.analyse(position.fen())
      if (!active) return
      setAnalysis({ fen: position.fen(), lines: found })
      if (!computerTurn) return

      const ply = moves.length - 1
      let nextReviews = latest.current.game.reviews
      if (ply >= 0 && !nextReviews[ply]) {
        const beforeFen = replay(moves.slice(0, -1)).fen()
        const linesBefore = await engine.current.analyse(beforeFen)
        if (!active) return
        nextReviews = { ...nextReviews, [ply]: reviewMove(beforeFen, moves[ply], linesBefore, found) }
        latest.current.onChange({ ...latest.current.game, reviews: nextReviews })
      }
      if (ended) return

      const reply = chooseReply(position, found, level)
      timer = setTimeout(() => {
        if (active) latest.current.onChange({ ...latest.current.game, reviews: nextReviews, moves: [...moves, { from: reply.from, to: reply.to, promotion: reply.promotion }] })
      }, 600)
    }
    run()
    return () => { active = false; clearTimeout(timer) }
  }, [moves, color, level, attempt])

  const targets = selected && myTurn ? chess.moves({ square: selected, verbose: true }) : []
  const hint = hintStep > 0 && myTurn && lines?.length ? giveHint(fen, lines) : null
  const reviewed = Object.keys(reviews).map(Number)
  const lastPly = reviewed.length ? Math.max(...reviewed) : -1
  const review = reviews[lastPly]
  const reviewIsCurrent = lastPly >= moves.length - 2
  const firstOwnPly = color === 'w' ? 0 : 1
  const canUndo = moves.length > firstOwnPly

  const clearSelection = () => { setSelected(null); setPromotion(null); setHintStep(0) }

  const play = (move) => {
    clearSelection()
    onChange({ ...game, moves: [...moves, move] })
  }

  const pressSquare = (square) => {
    if (!myTurn || failed) return
    const options = targets.filter((move) => move.to === square)
    setPromotion(null)
    if (options.length > 1) setPromotion({ from: selected, to: square })
    else if (options.length === 1) play({ from: selected, to: square })
    else setSelected(chess.get(square)?.color === color && square !== selected ? square : null)
  }

  const undo = () => {
    // Volta sempre a uma posição em que é o aluno a jogar.
    const length = moves.length - (chess.turn() === color ? 2 : 1)
    clearSelection()
    onChange({ ...game, moves: moves.slice(0, length), reviews: Object.fromEntries(Object.entries(reviews).filter(([ply]) => Number(ply) < length)) })
  }

  const quit = () => {
    if (over || moves.length === 0 || window.confirm('Terminar esta partida e começar outra?')) onQuit()
  }

  const files = color === 'w' ? [...'abcdefgh'] : [...'hgfedcba']
  const ranks = color === 'w' ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8]
  const chance = over || lines ? (chess.turn() === color ? chanceToMove(chess, lines ?? []) : 100 - chanceToMove(chess, lines ?? [])) : null

  let status = 'É a tua vez.'
  if (failed) status = 'O computador não respondeu.'
  else if (over) status = endOfGame(chess, color)
  else if (!myTurn) status = 'O computador está a pensar…'
  else if (chess.isCheck()) status = 'Estás em xeque! Protege o teu rei.'

  const sans = chess.history()

  return <div className="play-layout">
    <div className="play-side">
      <div className="play-status" role="status"><strong>{status}</strong><small>Nível {levels[level].name.toLowerCase()} · Jogas com as {color === 'w' ? 'brancas' : 'pretas'}</small></div>
      <div className="play-board" role="group" aria-label="Tabuleiro de xadrez">
        {ranks.flatMap((rank, row) => files.map((file, column) => {
          const square = `${file}${rank}`
          const piece = chess.get(square)
          const isTarget = targets.some((move) => move.to === square)
          const isLast = lastMove && (lastMove.from === square || lastMove.to === square)
          const isHint = hint && (hint.from === square || (hintStep > 1 && hint.to === square))
          const isCheck = piece?.type === 'k' && piece.color === chess.turn() && chess.isCheck()
          const classes = ['play-square', (row + column) % 2 === 0 ? 'chess-light' : 'chess-dark', piece?.color === 'w' && 'chess-white', isLast && 'play-last', isCheck && 'play-check', selected === square && 'play-selected', isHint && 'play-hint', isTarget && (piece ? 'play-capture' : 'play-target')].filter(Boolean).join(' ')
          return <button type="button" key={square} data-square={square} className={classes} aria-pressed={selected === square} aria-label={`${square}, ${describePiece(piece)}${isTarget ? ', jogada possível' : ''}`} onClick={() => pressSquare(square)}>
            {piece && <span className="play-piece" aria-hidden="true">{`${shapes[piece.type]}\uFE0E`}</span>}
            {column === 0 && <span className="play-rank" aria-hidden="true">{rank}</span>}
            {row === 7 && <span className="play-file" aria-hidden="true">{file}</span>}
          </button>
        }))}
      </div>
      {promotion && <div className="play-promotion" role="group" aria-label="Escolher a promoção"><span>Transformar o peão em:</span>{['q', 'r', 'b', 'n'].map((type) => <button type="button" key={type} className="secondary-button" onClick={() => play({ ...promotion, promotion: type })}>{pieceNames[type]}</button>)}</div>}
    </div>

    <div className="play-panel">
      {failed && <div className="play-card play-error" role="alert"><p>Não foi possível carregar o adversário. Verifica a ligação à internet. A tua partida ficou guardada.</p><button type="button" className="primary-button" onClick={() => { setFailed(false); setAttempt(attempt + 1) }}>Tentar novamente</button></div>}

      <div className="play-balance">
        <div className="play-bar" aria-hidden="true"><span style={{ width: `${chance ?? 50}%` }} /></div>
        <p>{chance === null ? 'A analisar a posição…' : balance(chance)}</p>
      </div>

      <div className="play-card" aria-live="polite">
        <span className="eyebrow">A TUA ÚLTIMA JOGADA</span>
        {review && reviewIsCurrent
          ? <><h2 className={`play-label play-${review.label}`}><span aria-hidden="true">{labels[review.label].symbol}</span> {labels[review.label].name}: {toPortuguese(sans[lastPly])}</h2><p>{review.text}</p>{review.better && <p>Melhor seria <strong>{review.better}</strong>. Podes voltar atrás e experimentar.</p>}</>
          : <p>Faz uma jogada e digo-te o que acho dela.</p>}
      </div>

      {hint && <div className="play-card play-hint-card" aria-live="polite"><span className="eyebrow">DICA</span><p>{hintStep === 1 ? hint.clue : hint.answer}</p></div>}

      <div className="play-actions">
        <button type="button" className="primary-button" disabled={!myTurn || !lines?.length || hintStep > 1} onClick={() => setHintStep(hintStep + 1)}>{hintStep === 0 ? 'Dá-me uma dica' : 'Mostra a jogada'}</button>
        <button type="button" className="secondary-button" disabled={!canUndo} onClick={undo}>Voltar atrás</button>
        <button type="button" className="secondary-button" onClick={quit}>Nova partida</button>
      </div>

      {over && reviewed.length > 0 && <div className="play-card"><span className="eyebrow">RESUMO DAS TUAS JOGADAS</span><ul className="play-summary">{Object.entries(labels).map(([id, item]) => <li key={id}><span className={`play-label play-${id}`}>{item.symbol} {item.name}</span><strong>{Object.values(reviews).filter((entry) => entry.label === id).length}</strong></li>)}</ul></div>}

      {sans.length > 0 && <div className="play-card"><span className="eyebrow">JOGADAS</span><ol className="play-moves">{Array.from({ length: Math.ceil(sans.length / 2) }, (_, index) => <li key={index}>{[2 * index, 2 * index + 1].map((ply) => sans[ply] && <span key={ply}>{toPortuguese(sans[ply])}{reviews[ply] && <i className={`play-${reviews[ply].label}`} title={labels[reviews[ply].label].name}> {labels[reviews[ply].label].symbol}</i>}</span>)}</li>)}</ol></div>}
    </div>
  </div>
}
