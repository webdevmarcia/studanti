import { useState } from 'react'
import { emailLink, supabase } from './supabase'
import { localDateKey } from './useStudyData'
import { sectionPath } from '../rotas'

const PASSWORD_MIN = 8
// A base de dados aplica a mesma idade mínima (supabase/migrations).
const AGE_MIN = 13

function isTooYoung(birthDate) {
  const today = localDateKey(new Date())
  const latest = `${Number(today.slice(0, 4)) - AGE_MIN}${today.slice(4)}`
  return birthDate > latest
}

const errorMessages = {
  invalid_credentials: 'O email ou a palavra-passe não estão certos.',
  email_not_confirmed: 'Ainda falta confirmar o teu email. Abre o link que te enviámos ou pede um novo.',
  weak_password: 'Escolhe uma palavra-passe mais forte.',
  same_password: 'A nova palavra-passe tem de ser diferente da anterior.',
  email_address_invalid: 'Este endereço de email não é válido.',
  validation_failed: 'Confirma se o email está bem escrito.',
  user_already_exists: 'Já existe uma conta com este email. Experimenta entrar.',
  email_exists: 'Já existe uma conta com este email. Experimenta entrar.',
  over_email_send_rate_limit: 'Já foram enviados muitos emails. Espera um pouco e tenta novamente.',
  over_request_rate_limit: 'Foram feitas muitas tentativas. Espera um pouco e tenta novamente.',
  email_address_not_authorized: 'O envio de emails do Studanti ainda não está configurado para este endereço.',
  signup_disabled: 'De momento não é possível criar contas.',
}

function messageFor(error) {
  if (error.name === 'AuthRetryableFetchError') return 'Não foi possível contactar o servidor. Verifica a tua ligação à internet.'
  return errorMessages[error.code] || 'Algo correu mal. Tenta novamente daqui a pouco.'
}

const appUrl = () => window.location.origin + import.meta.env.BASE_URL

function useRequest() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function run(request) {
    setBusy(true)
    setError('')
    const result = await request()
    setBusy(false)
    if (result.error) {
      console.error(result.error)
      setError(messageFor(result.error))
    }
    return result
  }

  return { busy, error, setError, run }
}

function Message({ error, children }) {
  if (!children) return null
  return <p className={`account-message ${error ? 'account-error' : ''}`} role={error ? 'alert' : 'status'}>{children}</p>
}

function Field({ label, hint, ...input }) {
  return <label>{label}<input {...input} />{hint && <small>{hint}</small>}</label>
}

function ProfileFields({ name, setName, birthDate, setBirthDate }) {
  return <>
    <Field label="Nome" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" maxLength={100} required />
    <Field label="Data de nascimento" type="date" value={birthDate} onChange={(event) => setBirthDate(event.target.value)} autoComplete="bday" min="1900-01-01" max={localDateKey(new Date())} hint={`Tens de ter pelo menos ${AGE_MIN} anos.`} required />
  </>
}

function NewPasswordField({ label, value, onChange }) {
  return <Field label={label} type="password" value={value} onChange={(event) => onChange(event.target.value)} autoComplete="new-password" minLength={PASSWORD_MIN} hint={`Pelo menos ${PASSWORD_MIN} caracteres.`} required />
}

export function AuthForms({ onSignedIn }) {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState('')
  const [linkFailed, setLinkFailed] = useState(emailLink.failed)
  const [unconfirmed, setUnconfirmed] = useState(false)
  const { busy, error, setError, run } = useRequest()

  if (!supabase) {
    return <div className="account-card"><h2>Contas indisponíveis</h2><p>As contas ainda não estão ligadas. Segue os passos de “Contas de utilizador” no README para as ativar.</p></div>
  }

  function changeMode(nextMode) {
    setMode(nextMode)
    setPassword('')
    setError('')
    setNotice('')
    setLinkFailed(false)
    setUnconfirmed(false)
  }

  async function login(event) {
    event.preventDefault()
    setLinkFailed(false)
    const result = await run(() => supabase.auth.signInWithPassword({ email: email.trim(), password }))
    setUnconfirmed(result.error?.code === 'email_not_confirmed')
    if (!result.error) onSignedIn()
  }

  async function register(event) {
    event.preventDefault()
    if (!name.trim()) {
      setError('Escreve o teu nome.')
      return
    }
    if (isTooYoung(birthDate)) {
      setError(`Só podes criar conta a partir dos ${AGE_MIN} anos. Podes continuar a usar todas as aulas sem conta.`)
      return
    }
    const { data, error: failed } = await run(() => supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { name: name.trim(), birth_date: birthDate }, emailRedirectTo: appUrl() },
    }))
    if (failed) return
    if (data.session) onSignedIn()
    else changeMode('confirm')
  }

  async function resend() {
    setNotice('')
    const result = await run(() => supabase.auth.resend({ type: 'signup', email: email.trim(), options: { emailRedirectTo: appUrl() } }))
    if (result.error) return
    changeMode('confirm')
    setNotice('Pedido feito. O novo email deve chegar dentro de momentos.')
  }

  async function requestReset(event) {
    event.preventDefault()
    const result = await run(() => supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: appUrl() }))
    if (!result.error) changeMode('reset-sent')
  }

  const emailField = <Field label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />

  if (mode === 'confirm') {
    return <div className="account-card">
      <h2>Confirma o teu email</h2>
      <p>Enviámos um link para <strong>{email.trim()}</strong>. Abre-o para ativares a conta. Se não o encontrares, vê também no spam.</p>
      <p>Se já tinhas uma conta com este email, não recebes nenhuma mensagem: basta entrares.</p>
      <Message>{notice}</Message>
      <Message error>{error}</Message>
      <div className="account-actions">
        <button type="button" className="secondary-button" onClick={resend} disabled={busy}>Enviar novamente</button>
        <button type="button" className="primary-button" onClick={() => changeMode('login')}>Já confirmei, entrar</button>
      </div>
    </div>
  }

  if (mode === 'reset-sent') {
    return <div className="account-card">
      <h2>Vê o teu email</h2>
      <p>Se existir uma conta com <strong>{email.trim()}</strong>, vais receber um link para escolheres uma nova palavra-passe.</p>
      <button type="button" className="primary-button" onClick={() => changeMode('login')}>Voltar a entrar</button>
    </div>
  }

  if (mode === 'forgot') {
    return <form className="account-card" onSubmit={requestReset}>
      <h2>Recuperar palavra-passe</h2>
      <p>Escreve o email da tua conta para receberes um link.</p>
      {emailField}
      <Message error>{error}</Message>
      <button type="submit" className="primary-button" disabled={busy}>Enviar link</button>
      <button type="button" className="account-link" onClick={() => changeMode('login')}>Voltar a entrar</button>
    </form>
  }

  if (mode === 'register') {
    return <form className="account-card" onSubmit={register}>
      <h2>Criar conta</h2>
      <ProfileFields name={name} setName={setName} birthDate={birthDate} setBirthDate={setBirthDate} />
      {emailField}
      <NewPasswordField label="Palavra-passe" value={password} onChange={setPassword} />
      <p>Ao criares conta, confirmas que leste a <a href={sectionPath('privacy')} target="_blank" rel="noreferrer">política de privacidade</a>.</p>
      <Message error>{error}</Message>
      <button type="submit" className="primary-button" disabled={busy}>{busy ? 'A criar conta…' : 'Criar conta'}</button>
      <button type="button" className="account-link" onClick={() => changeMode('login')}>Já tenho conta</button>
    </form>
  }

  return <form className="account-card" onSubmit={login}>
    <h2>Entrar</h2>
    {linkFailed && <Message error>O link do email expirou ou já foi usado. Experimenta entrar; se não conseguires, pede um novo.</Message>}
    {emailField}
    <Field label="Palavra-passe" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
    <Message error>{error}</Message>
    {unconfirmed && <button type="button" className="secondary-button" onClick={resend} disabled={busy}>Enviar novo email de confirmação</button>}
    <button type="submit" className="primary-button" disabled={busy}>{busy ? 'A entrar…' : 'Entrar'}</button>
    <button type="button" className="account-link" onClick={() => changeMode('forgot')}>Esqueci-me da palavra-passe</button>
    <button type="button" className="account-link" onClick={() => changeMode('register')}>Criar uma conta nova</button>
  </form>
}

export function NewPasswordForm({ onDone }) {
  const [password, setPassword] = useState('')
  const { busy, error, run } = useRequest()

  async function submit(event) {
    event.preventDefault()
    const result = await run(() => supabase.auth.updateUser({ password }))
    if (!result.error) onDone()
  }

  return <form className="account-card" onSubmit={submit}>
    <h2>Escolhe uma nova palavra-passe</h2>
    <NewPasswordField label="Nova palavra-passe" value={password} onChange={setPassword} />
    <Message error>{error}</Message>
    <button type="submit" className="primary-button" disabled={busy}>Guardar palavra-passe</button>
  </form>
}

export function ProfileForm({ email, profile, onSave, onSignedOut }) {
  const [name, setName] = useState(profile?.name || '')
  const [birthDate, setBirthDate] = useState(profile?.birthDate || '')
  const [saving, setSaving] = useState(false)
  const [result, setResult] = useState(null)
  const { busy, error, run } = useRequest()

  async function submit(event) {
    event.preventDefault()
    if (!name.trim()) return
    if (birthDate !== profile.birthDate && isTooYoung(birthDate)) {
      setResult('young')
      return
    }
    setSaving(true)
    setResult(null)
    const ok = await onSave({ name: name.trim(), birthDate })
    setSaving(false)
    setResult(ok ? 'saved' : 'failed')
  }

  async function signOut() {
    const { error: failed } = await run(() => supabase.auth.signOut({ scope: 'local' }))
    if (!failed) onSignedOut()
  }

  return <form className="account-card" onSubmit={submit}>
    <h2>Os teus dados</h2>
    <p>Sessão iniciada com <strong>{email}</strong>.</p>
    {profile && <ProfileFields name={name} setName={setName} birthDate={birthDate} setBirthDate={setBirthDate} />}
    {result === 'saved' && <Message>Dados guardados.</Message>}
    <Message error>{result === 'young' ? `Para teres conta, tens de ter pelo menos ${AGE_MIN} anos. Confirma a data de nascimento.` : result === 'failed' ? 'Não foi possível guardar. Verifica a tua ligação e tenta novamente.' : error}</Message>
    <div className="account-actions">
      <button type="button" className="secondary-button" onClick={signOut} disabled={busy}>Terminar sessão</button>
      {profile && <button type="submit" className="primary-button" disabled={saving}>Guardar alterações</button>}
    </div>
  </form>
}
