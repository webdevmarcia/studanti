const whitePieces = '♔♕♖♗♘♙'
const blackPieces = '♚♛♜♝♞♟'
const names = ['rei', 'dama', 'torre', 'bispo', 'cavalo', 'peão']
const files = 'abcdefgh'

function readPiece(symbol) {
  if (symbol === 'x') return { mark: true, shape: '●' }
  const white = whitePieces.indexOf(symbol)
  const index = white >= 0 ? white : blackPieces.indexOf(symbol)
  if (index < 0) return null
  // As duas cores usam o desenho preenchido; o U+FE0E evita que o peão apareça como emoji.
  return { white: white >= 0, name: names[index], shape: `${blackPieces[index]}\uFE0E` }
}

// Lê linhas como "8  ♜ · · x ♚ · · ·": o número da linha e as oito casas. O x assinala uma casa.
export default function ChessBoard({ text }) {
  const rows = text.split('\n')
    .map((line) => line.trim().split(/\s+/))
    .filter((parts) => /^[1-8]$/.test(parts[0]))
    .map(([rank, ...squares]) => ({ rank: Number(rank), pieces: Array.from({ length: 8 }, (_, index) => readPiece(squares[index])) }))

  const description = rows.flatMap(({ rank, pieces }) => pieces.map((piece, index) => (
    piece && (piece.mark ? `casa assinalada ${files[index]}${rank}` : `${piece.name} das ${piece.white ? 'brancas' : 'pretas'} em ${files[index]}${rank}`)
  ))).filter(Boolean).join(', ')

  return <div className="chess-board" role="img" aria-label={`Tabuleiro de xadrez: ${description}.`}>
    {rows.map(({ rank, pieces }) => <div className="chess-row" key={rank}>
      <span className="chess-label">{rank}</span>
      {pieces.map((piece, index) => <span key={files[index]} className={`chess-square ${(index + rank) % 2 === 0 ? 'chess-light' : 'chess-dark'} ${piece?.white ? 'chess-white' : ''} ${piece?.mark ? 'chess-mark' : ''}`}>{piece?.shape}</span>)}
    </div>)}
    <div className="chess-row"><span className="chess-label" />{[...files].map((file) => <span className="chess-label" key={file}>{file}</span>)}</div>
  </div>
}
