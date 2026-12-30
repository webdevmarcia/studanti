// O Stockfish corre num worker, à parte da aplicação, e fala com ela por mensagens de texto (protocolo UCI).
const engineUrl = `${import.meta.env.BASE_URL}stockfish/stockfish-19-lite-single.js`
const startTimeout = 30000

// Transforma "info depth 12 multipv 1 score cp 35 ... pv e2e4 e7e5" numa linha de análise.
function parseInfo(text) {
  const match = text.match(/^info .*?\bmultipv (\d+) .*?\bscore (cp|mate) (-?\d+)\b(?! (?:lower|upper)bound).*? pv (\S+)/)
  if (!match) return null
  const [, rank, kind, value, move] = match
  return { rank: Number(rank), [kind]: Number(value), move }
}

export function createEngine({ onFail }) {
  const worker = new Worker(engineUrl)
  const cache = new Map()
  const waiting = []
  let current = null
  let ready = false
  let closed = false

  const close = () => {
    closed = true
    clearTimeout(timer)
    worker.terminate()
  }
  const fail = () => {
    if (closed) return
    close()
    onFail()
  }
  const timer = setTimeout(fail, startTimeout)

  const next = () => {
    if (!ready || current || waiting.length === 0) return
    current = { ...waiting.shift(), lines: [] }
    worker.postMessage(`position fen ${current.fen}`)
    worker.postMessage('go depth 13 movetime 700')
  }

  worker.onerror = fail
  worker.onmessage = ({ data }) => {
    const text = String(data)
    if (text === 'uciok') {
      worker.postMessage('setoption name MultiPV value 5')
      worker.postMessage('isready')
    } else if (text === 'readyok') {
      ready = true
      clearTimeout(timer)
      next()
    } else if (current && text.startsWith('info ')) {
      const line = parseInfo(text)
      if (line) current.lines[line.rank - 1] = line
    } else if (current && text.startsWith('bestmove')) {
      const { lines, resolve } = current
      current = null
      resolve(lines.filter(Boolean))
      next()
    }
  }
  worker.postMessage('uci')

  return {
    close,
    // Devolve até cinco jogadas, da melhor para a pior, do ponto de vista de quem joga.
    analyse(fen) {
      if (!cache.has(fen)) cache.set(fen, new Promise((resolve) => { waiting.push({ fen, resolve }) }))
      next()
      return cache.get(fen)
    },
  }
}
