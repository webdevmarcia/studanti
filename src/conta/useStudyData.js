import { useEffect, useMemo, useState } from 'react'
import { courses } from '../cursos'
import { supabase } from './supabase'

const sampleNotes = [
  { id: 'sample-html', courseId: 'html-css', title: 'As etiquetas HTML essenciais', detail: 'Uma página começa com <!doctype html>, seguida das etiquetas html, head e body. Usa h1 para o título principal e p para parágrafos.', updatedAt: null },
]

const emptyAccount = { completions: [], scores: {}, notes: [], profile: null }

export function localDateKey(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-')
}

function readProgress() {
  try {
    const storedProgress = JSON.parse(localStorage.getItem('studanti-progress') || '{}')
    // O progresso antigo guardava só o número de aulas concluídas.
    return Object.fromEntries(Object.entries(storedProgress).map(([courseId, item]) => {
      if (Array.isArray(item.completed)) return [courseId, item]
      const lessons = courses.find((course) => course.id === courseId)?.lessons || []
      return [courseId, { ...item, completed: lessons.slice(0, item.completed || 0).map((lesson) => lesson.id) }]
    }))
  } catch {
    return {}
  }
}

function readStudyLog() {
  try {
    const storedLog = JSON.parse(localStorage.getItem('studanti-study-log') || '[]')
    return Array.isArray(storedLog) ? storedLog : []
  } catch {
    return []
  }
}

function readNotes() {
  try {
    const storedNotes = JSON.parse(localStorage.getItem('studanti-notes'))
    return Array.isArray(storedNotes) ? storedNotes : sampleNotes
  } catch {
    return sampleNotes
  }
}

function readGuest() {
  return { progress: readProgress(), studyLog: readStudyLog(), notes: readNotes() }
}

function store(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // O armazenamento pode estar bloqueado; os dados ficam disponíveis até fechar a página.
  }
}

function noteRow(userId, note) {
  return { user_id: userId, id: note.id, course_id: note.courseId, title: note.title, detail: note.detail, updated_at: note.updatedAt }
}

function sortNotes(notes) {
  return [...notes].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
}

// O que foi feito neste dispositivo sem conta, no formato das tabelas.
function guestRows(userId, guest) {
  const days = [...guest.studyLog].sort()
  const completions = Object.entries(guest.progress)
    .flatMap(([courseId, item]) => item.completed.map((lessonId) => ({ user_id: userId, course_id: courseId, lesson_id: lessonId })))
    // O registo local não diz que aula pertence a cada dia; só interessa manter o total por dia.
    .map((row, index) => ({ ...row, completed_on: days[index] ?? null }))
  const results = Object.entries(guest.progress)
    .filter(([, item]) => Number.isInteger(item.score))
    .map(([courseId, item]) => ({ user_id: userId, course_id: courseId, score: item.score }))
  const notes = guest.notes
    .filter((note) => note.updatedAt)
    // Os exemplos têm o mesmo id em todos os dispositivos.
    .map((note) => noteRow(userId, note.id.startsWith('sample-') ? { ...note, id: `${note.id}-${Date.parse(note.updatedAt)}` } : note))
  return { completions, results, notes }
}

async function loadAccount(userId) {
  const [profile, completions, results, notes] = await Promise.all([
    supabase.from('profiles').select('name, birth_date').eq('id', userId).maybeSingle(),
    supabase.from('lesson_completions').select('course_id, lesson_id, completed_on').eq('user_id', userId),
    supabase.from('quiz_results').select('course_id, score').eq('user_id', userId),
    supabase.from('notes').select('id, course_id, title, detail, updated_at').eq('user_id', userId),
  ])
  const error = profile.error || completions.error || results.error || notes.error
  if (error) {
    console.error('Não foi possível carregar os dados da conta.', error)
    return { ...emptyAccount, userId, status: 'error' }
  }
  return {
    userId,
    status: 'ready',
    profile: { name: profile.data?.name || '', birthDate: profile.data?.birth_date || '' },
    completions: completions.data.map((row) => ({ courseId: row.course_id, lessonId: row.lesson_id, day: row.completed_on })),
    scores: Object.fromEntries(results.data.map((row) => [row.course_id, row.score])),
    notes: sortNotes(notes.data.map((row) => ({ id: row.id, courseId: row.course_id, title: row.title, detail: row.detail, updatedAt: row.updated_at }))),
  }
}

function succeeded({ error }) {
  if (error) console.error('Não foi possível guardar na conta.', error)
  return !error
}

// Sem sessão, os dados ficam neste dispositivo. Com sessão, ficam na conta.
// As funções que guardam devolvem false quando não foi possível guardar.
export function useStudyData(userId) {
  const [guest, setGuest] = useState(readGuest)
  const [loaded, setLoaded] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!userId) return undefined
    let cancelled = false
    loadAccount(userId).then((account) => { if (!cancelled) setLoaded(account) })
    return () => { cancelled = true }
  }, [userId, attempt])

  // Nunca mostra os dados de outra conta enquanto a nova está a carregar.
  const account = userId && loaded?.userId === userId ? loaded : null
  const status = !userId ? 'guest' : account?.status || 'loading'

  const progress = useMemo(() => {
    if (!userId) return guest.progress
    const result = {}
    const entry = (courseId) => (result[courseId] ??= { completed: [], score: null })
    for (const item of account?.completions || []) entry(item.courseId).completed.push(item.lessonId)
    for (const [courseId, score] of Object.entries(account?.scores || {})) entry(courseId).score = score
    return result
  }, [userId, guest, account])

  const studyLog = useMemo(
    () => (userId ? (account?.completions || []).map((item) => item.day).filter(Boolean) : guest.studyLog),
    [userId, guest, account],
  )

  function updateAccount(change) {
    setLoaded((current) => (current?.userId === userId ? { ...current, ...change(current) } : current))
  }

  function saveGuest(change) {
    const next = { ...guest, ...change }
    setGuest(next)
    if (change.progress) store('studanti-progress', next.progress)
    if (change.studyLog) store('studanti-study-log', next.studyLog)
    if (change.notes) store('studanti-notes', next.notes)
    return true
  }

  function reload() {
    setLoaded(null)
    setAttempt((current) => current + 1)
  }

  async function completeLesson(courseId, lessonId) {
    const current = progress[courseId] || { completed: [], score: null }
    if (current.completed.includes(lessonId)) return true
    const day = localDateKey(new Date())
    if (!userId) {
      return saveGuest({
        progress: { ...progress, [courseId]: { ...current, completed: [...current.completed, lessonId] } },
        studyLog: [...studyLog, day],
      })
    }
    const ok = succeeded(await supabase.from('lesson_completions').upsert(
      { user_id: userId, course_id: courseId, lesson_id: lessonId, completed_on: day },
      { onConflict: 'user_id,course_id,lesson_id', ignoreDuplicates: true },
    ))
    if (ok) {
      updateAccount(({ completions }) => (
        completions.some((item) => item.courseId === courseId && item.lessonId === lessonId)
          ? {}
          : { completions: [...completions, { courseId, lessonId, day }] }
      ))
    }
    return ok
  }

  async function saveScore(courseId, score) {
    if (!userId) {
      const current = progress[courseId] || { completed: [], score: null }
      return saveGuest({ progress: { ...progress, [courseId]: { ...current, score } } })
    }
    const ok = succeeded(await supabase.from('quiz_results').upsert(
      { user_id: userId, course_id: courseId, score, updated_at: new Date().toISOString() },
      { onConflict: 'user_id,course_id' },
    ))
    if (ok) updateAccount(({ scores }) => ({ scores: { ...scores, [courseId]: score } }))
    return ok
  }

  async function saveNote(draft) {
    const note = { ...draft, id: draft.id || `note-${Date.now()}`, updatedAt: new Date().toISOString() }
    const placeIn = (notes) => (draft.id ? notes.map((item) => (item.id === note.id ? note : item)) : [note, ...notes])
    if (!userId) return saveGuest({ notes: placeIn(guest.notes) })
    const ok = succeeded(await supabase.from('notes').upsert(noteRow(userId, note), { onConflict: 'user_id,id' }))
    if (ok) updateAccount(({ notes }) => ({ notes: placeIn(notes) }))
    return ok
  }

  async function deleteNote(noteId) {
    const removeFrom = (notes) => notes.filter((item) => item.id !== noteId)
    if (!userId) return saveGuest({ notes: removeFrom(guest.notes) })
    const ok = succeeded(await supabase.from('notes').delete().eq('user_id', userId).eq('id', noteId))
    if (ok) updateAccount(({ notes }) => ({ notes: removeFrom(notes) }))
    return ok
  }

  async function saveProfile(profile) {
    const ok = succeeded(await supabase.from('profiles')
      .update({ name: profile.name, birth_date: profile.birthDate })
      .eq('id', userId).select('id').single())
    if (ok) updateAccount(() => ({ profile }))
    return ok
  }

  // Junta à conta o que foi feito sem sessão. O que já existe na conta tem prioridade.
  async function importGuest() {
    const rows = guestRows(userId, guest)
    const tables = [
      ['lesson_completions', rows.completions, 'user_id,course_id,lesson_id'],
      ['quiz_results', rows.results, 'user_id,course_id'],
      ['notes', rows.notes, 'user_id,id'],
    ]
    for (const [table, items, onConflict] of tables) {
      if (items.length === 0) continue
      if (!succeeded(await supabase.from(table).upsert(items, { onConflict, ignoreDuplicates: true }))) return false
    }
    for (const key of ['studanti-progress', 'studanti-study-log', 'studanti-notes']) localStorage.removeItem(key)
    setGuest(readGuest())
    reload()
    return true
  }

  const hasGuestData = guest.notes.some((note) => note.updatedAt)
    || Object.values(guest.progress).some((item) => item.completed.length > 0 || Number.isInteger(item.score))

  return {
    status,
    progress,
    studyLog,
    notes: userId ? account?.notes || [] : guest.notes,
    profile: account?.profile || null,
    hasGuestData,
    reload,
    completeLesson,
    saveScore,
    saveNote,
    deleteNote,
    saveProfile,
    importGuest,
  }
}
