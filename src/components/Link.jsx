import { navigate } from '../navegar'

// Uma ligação verdadeira: os motores de busca seguem-na e pode abrir-se noutro separador.
export default function Link({ to, onClick, children, ...props }) {
  function handleClick(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onClick?.()
    navigate(to)
  }

  return <a href={to} onClick={handleClick} {...props}>{children}</a>
}
