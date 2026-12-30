import { Component } from 'react'

// Sem isto, uma falha a carregar uma parte da aplicação deixava o ecrã em branco.
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return <div className="empty-state" role="alert">
      <h3>Não foi possível abrir esta parte do Studanti</h3>
      <p>Verifica a tua ligação à internet e tenta novamente.</p>
      <button onClick={() => window.location.reload()}>Tentar novamente</button>
    </div>
  }
}
