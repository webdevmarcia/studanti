import { useEffect, useRef, useState } from 'react'

const languages = {
  en: { code: 'en-GB', name: 'inglês' },
  fr: { code: 'fr-FR', name: 'francês' },
  es: { code: 'es-ES', name: 'espanhol' },
}

const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null

function chooseVoice(voices, code) {
  // No Android, o idioma pode vir como "en_GB".
  const langOf = (voice) => voice.lang.replace('_', '-').toLowerCase()
  const score = (voice) => (langOf(voice) === code.toLowerCase() ? 2 : 0)
    // As vozes online soam melhor, mas precisam de internet.
    + (voice.localService === navigator.onLine ? 0 : 4)
  return voices
    .filter((voice) => langOf(voice).split('-')[0] === code.slice(0, 2))
    .sort((a, b) => score(b) - score(a))[0]
}

// A primeira linha é o título. As outras são "frase = tradução".
function parseText(text) {
  const [title, ...lines] = text.split('\n').map((line) => line.trim()).filter(Boolean)
  return {
    title,
    sentences: lines.map((line) => {
      const [sentence, translation = ''] = line.split(' = ')
      return { sentence, translation }
    }),
  }
}

export default function ListenText({ language, text }) {
  const { code, name } = languages[language]
  const { title, sentences } = parseText(text)
  const [voices, setVoices] = useState(() => synth?.getVoices() ?? [])
  const [current, setCurrent] = useState(-1)
  const [playingAll, setPlayingAll] = useState(false)
  const [slow, setSlow] = useState(false)
  const [translated, setTranslated] = useState(false)
  const [failed, setFailed] = useState(false)
  // Cada leitura tem um número, para ignorar os avisos de leituras já paradas.
  const run = useRef(0)
  const utterance = useRef(null)

  useEffect(() => {
    if (!synth) return undefined
    const update = () => setVoices(synth.getVoices())
    synth.addEventListener?.('voiceschanged', update)
    return () => {
      synth.removeEventListener?.('voiceschanged', update)
      run.current += 1
      synth.cancel()
    }
  }, [])

  const stop = () => {
    run.current += 1
    synth.cancel()
    setCurrent(-1)
    setPlayingAll(false)
  }

  const speak = (index, all, id) => {
    const next = new SpeechSynthesisUtterance(sentences[index].sentence)
    const voice = chooseVoice(synth.getVoices(), code)
    next.lang = voice?.lang.replace('_', '-') ?? code
    if (voice) next.voice = voice
    next.rate = slow ? 0.6 : 0.9
    next.onend = () => {
      if (id !== run.current) return
      if (all && index + 1 < sentences.length) speak(index + 1, all, id)
      else stop()
    }
    next.onerror = () => {
      if (id !== run.current) return
      stop()
      setFailed(true)
    }
    // Sem esta referência, o Chrome pode perder o aviso de fim da frase.
    utterance.current = next
    setCurrent(index)
    synth.speak(next)
  }

  const play = (index, all) => {
    stop()
    setFailed(false)
    setPlayingAll(all)
    speak(index, all, run.current)
  }

  // Uma lista vazia não é prova de falta de voz: alguns telemóveis não a mostram.
  const noVoice = !synth || (voices.length > 0 && !chooseVoice(voices, code))

  return <section className="listen" aria-label={`Ouvir o texto: ${title}`}>
    <h3 lang={code}>{title}</h3>
    <div className="listen-controls">
      <button type="button" className="listen-main" disabled={noVoice} onClick={() => (playingAll ? stop() : play(0, true))}>{playingAll ? 'Parar' : 'Ouvir tudo'}</button>
      <button type="button" aria-pressed={slow} disabled={noVoice} onClick={() => { stop(); setSlow(!slow) }}>Devagar</button>
      <button type="button" aria-pressed={translated} onClick={() => setTranslated(!translated)}>Tradução</button>
    </div>
    {noVoice && <p className="listen-notice" role="status">Este navegador não tem uma voz em {name}. Abre o Studanti no Chrome ou no Edge, com ligação à internet, ou instala uma voz em {name} nas definições do teu dispositivo.</p>}
    {failed && <p className="listen-notice" role="alert">Não foi possível ler o texto. Verifica a ligação à internet e tenta outra vez.</p>}
    <ol>
      {sentences.map(({ sentence, translation }, index) => <li key={index} className={index === current ? 'listen-current' : ''}>
        <button type="button" disabled={noVoice} onClick={() => (index === current ? stop() : play(index, false))}><span className="listen-symbol" aria-hidden="true">{index === current ? '■' : '▶'}</span><span lang={code}>{sentence}</span></button>
        {translated && translation && <p>{translation}</p>}
      </li>)}
    </ol>
  </section>
}
