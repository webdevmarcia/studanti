import { createClient } from '@supabase/supabase-js'
import { sectionPath } from '../rotas'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// Os links dos emails voltam à aplicação com o resultado depois do #.
// É lido aqui porque o createClient limpa o endereço.
const linkParams = new URLSearchParams(window.location.hash.slice(1))
export const emailLink = {
  type: linkParams.has('access_token') ? linkParams.get('type') : null,
  failed: linkParams.has('error_code') || linkParams.has('error'),
}
// Se o link falhou, abre a página da conta, onde se pode pedir outro.
if (emailLink.failed) window.history.replaceState(null, '', sectionPath('account'))

// Sem configuração, a aplicação funciona na mesma, só sem contas.
export const supabase = url && key ? createClient(url, key) : null
