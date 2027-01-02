import { useState } from 'react'

// Mostra a página do exercício já resolvido, guardada em public/exercicios-projetos/.
export default function ExerciseResult({ path, title }) {
  const [height, setHeight] = useState(320)

  function handleLoad(event) {
    const page = event.currentTarget.contentDocument
    if (!page?.body) return
    setHeight(page.documentElement.scrollHeight + 2)
    // Muitos sites não abrem dentro de outra página: as ligações externas abrem num novo separador.
    for (const link of page.querySelectorAll('a[href^="http"]')) {
      link.target = '_blank'
      link.rel = 'noreferrer'
    }
  }

  return <div className="exercise-result">
    <iframe src={path} title={`Resultado: ${title}`} style={{ height }} onLoad={handleLoad} />
    <a href={path} target="_blank" rel="noreferrer">Abrir o resultado num novo separador</a>
  </div>
}
