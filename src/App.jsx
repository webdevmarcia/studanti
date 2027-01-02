import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { courses, quizzes } from './cursos'
import { AuthForms, NewPasswordForm, ProfileForm } from './conta/Conta'
import { emailLink, supabase } from './conta/supabase'
import { useSession } from './conta/useSession'
import { localDateKey, useStudyData } from './conta/useStudyData'
import ChessBoard from './components/ChessBoard'
import ErrorBoundary from './components/ErrorBoundary'
import ExerciseResult from './components/ExerciseResult'
import ListenText from './components/ListenText'
import Link from './components/Link'
import Modal from './components/Modal'
import { navigate, usePathname } from './navegar'
import privacyText from './privacidade.md?raw'
import { coursePath, exercisePath, exercisesPath, findPage, lessonPath, sectionPath } from './rotas'
import './App.css'
import './conta/conta.css'

const JogarXadrez = lazy(() => import('./xadrez/JogarXadrez'))
const chessCourse = courses.find((course) => course.id === 'xadrez-basico')

const categories = [...new Set(courses.map((course) => course.category))]

const navigation = [
  { id: 'overview', label: 'Visão geral', icon: 'grid' },
  { id: 'courses', label: 'Os meus cursos', icon: 'book' },
  { id: 'notes', label: 'Apontamentos', icon: 'note' },
  { id: 'quizzes', label: 'Questionários', icon: 'quiz' },
  { id: 'chess', label: 'Jogar xadrez', icon: 'chess' },
]

function Icon({ name, size = 20 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z" /><path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20" /></>,
    note: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h8" /></>,
    quiz: <><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3" /><path d="M12 17h.01" /><circle cx="12" cy="12" r="10" /></>,
    chess: <><circle cx="12" cy="6" r="3" /><path d="M9 10h6M10.5 10c0 4-1.5 6-3 8h9c-1.5-2-3-4-3-8M6 21h12" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    arrow: <><path d="M5 12h14M12 5l7 7-7 7" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5M12 15V3" /></>,
    code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" /></>,
  }

  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function countCompleted(course, courseProgress) {
  return course.lessons.filter((lesson) => courseProgress?.completed?.includes(lesson.id)).length
}

function percentOf(completed, total) {
  return total > 0 ? Math.round((completed / total) * 100) : 0
}

function App() {
  const pathname = usePathname()
  const page = useMemo(() => findPage(pathname, courses), [pathname])
  const { section: activeSection, course: selectedCourse, lesson: selectedLesson } = page
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Todos')
  const { user, loading: sessionLoading, recovering, finishRecovery } = useSession()
  const study = useStudyData(user?.id)
  const { progress, studyLog, notes } = study
  const [saveFailed, setSaveFailed] = useState(false)
  const [savingNote, setSavingNote] = useState(false)
  const [importState, setImportState] = useState('ask')
  const [emailConfirmed, setEmailConfirmed] = useState(emailLink.type === 'signup')
  const [activeQuiz, setActiveQuiz] = useState(null)
  const [quizAnswers, setQuizAnswers] = useState({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [installPrompt, setInstallPrompt] = useState(null)
  const [installHelp, setInstallHelp] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [notesFilter, setNotesFilter] = useState('all')
  const [noteEditor, setNoteEditor] = useState(null)

  useEffect(() => {
    const handleInstallPrompt = (event) => {
      event.preventDefault()
      setInstallPrompt(event)
    }

    window.addEventListener('beforeinstallprompt', handleInstallPrompt)
    return () => window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
  }, [])

  useEffect(() => {
    document.title = page.title
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.href = new URL(page.path, canonical.href).href
  }, [page])

  const selectedQuiz = quizzes.find((quiz) => quiz.courseId === selectedCourse?.id)

  const filteredCourses = useMemo(() => courses.filter((course) => {
    const matchesCategory = category === 'Todos' || course.category === category
    const matchesSearch = `${course.title} ${course.description}`.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  }), [category, search])

  const completedLessons = courses.reduce((total, course) => total + countCompleted(course, progress[course.id]), 0)
  const totalLessons = courses.reduce((total, course) => total + course.lessons.length, 0)
  const overallProgress = percentOf(completedLessons, totalLessons)
  const today = new Date()
  const mondayOffset = (today.getDay() + 6) % 7
  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() - mondayOffset + index)
    return date
  })
  const weeklyActivity = weekDays.map((date) => studyLog.filter((day) => day === localDateKey(date)).length)
  const todayKey = localDateKey(today)
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)
  let streakDate = studyLog.includes(todayKey) ? today : yesterday
  let streak = 0
  const studyDays = new Set(studyLog)
  while (studyDays.has(localDateKey(streakDate))) {
    streak += 1
    streakDate = new Date(streakDate)
    streakDate.setDate(streakDate.getDate() - 1)
  }

  function openCourse(course) {
    navigate(coursePath(course.id))
  }

  async function track(request) {
    const ok = await request
    setSaveFailed(!ok)
    return ok
  }

  function openQuiz(quiz) {
    setActiveQuiz({ ...quiz, openedAt: pathname })
    setQuizAnswers({})
    setQuizSubmitted(false)
  }

  function submitQuiz() {
    if (Object.keys(quizAnswers).length !== activeQuiz.questions.length) return
    const score = activeQuiz.questions.reduce((total, question, index) => total + (quizAnswers[index] === question.answer ? 1 : 0), 0)
    track(study.saveScore(activeQuiz.courseId, score))
    setQuizSubmitted(true)
  }

  async function saveNote(draft) {
    setSavingNote(true)
    const ok = await track(study.saveNote({ ...draft, title: draft.title.trim(), detail: draft.detail.trim() }))
    setSavingNote(false)
    if (ok) setNoteEditor(null)
  }

  async function deleteNote(note) {
    if (!window.confirm(`Apagar o apontamento “${note.title}”?`)) return
    const ok = await track(study.deleteNote(note.id))
    if (ok && noteEditor?.id === note.id) setNoteEditor(null)
  }

  async function importGuest() {
    setImportState('busy')
    setImportState(await study.importGuest() ? 'ask' : 'failed')
  }

  function leaveAccount() {
    setNoteEditor(null)
    setSaveFailed(false)
    setImportState('ask')
    setEmailConfirmed(false)
  }

  function writeCourseNote(courseId) {
    setNotesFilter(courseId)
    // Não apaga um apontamento que ainda não foi guardado.
    setNoteEditor((current) => (current?.title || current?.detail ? current : { courseId, title: '', detail: '' }))
    navigate(sectionPath('notes'))
  }

  async function installApp() {
    if (!installPrompt) {
      setInstallHelp(true)
      return
    }
    await installPrompt.prompt()
    setInstallPrompt(null)
  }

  const firstName = study.profile?.name.split(/\s+/)[0] || ''
  const sectionTitles = {
    courses: ['Os meus cursos', 'Escolhe um curso e continua de onde ficaste.'],
    notes: ['Apontamentos', 'Escreve as tuas notas de cada curso para rever sempre que quiseres.'],
    account: ['A tua conta', 'O teu progresso e os teus apontamentos, em qualquer dispositivo.'],
    chess: ['Jogar xadrez', 'Joga contra o computador e aprende com cada jogada.'],
    quizzes: ['Questionários', 'Põe os teus conhecimentos à prova, sem pressão.'],
  }

  return (
    <div className="app-shell">
      {menuOpen && <button className="sidebar-backdrop" aria-label="Fechar menu" onClick={() => setMenuOpen(false)} />}
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">s<span>.</span></span>
          <span>studanti<small>APRENDER, TODOS OS DIAS</small></span>
        </Link>
        <div className="sidebar-label">MENU</div>
        <nav className="side-nav" aria-label="Navegação principal">
          {navigation.map((item) => (
            <Link key={item.id} to={sectionPath(item.id)} className={`nav-item ${activeSection === item.id ? 'nav-active' : ''}`} aria-current={activeSection === item.id ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
              <Icon name={item.icon} size={19} />{item.label}
              {item.id === 'quizzes' && <span className="nav-count">{quizzes.length}</span>}
            </Link>
          ))}
        </nav>
        <div className="sidebar-label category-label">CATEGORIAS</div>
        {categories.map((item) => <button key={item} className={`category-link ${category === item ? 'category-selected' : ''}`} onClick={() => { setCategory(item); setMenuOpen(false); navigate(sectionPath('courses')) }}><i className="category-dot dot-coral" />{item}</button>)}
        <div className="sidebar-bottom">
          <div className="install-card">
            <div className="install-icon"><Icon name="download" size={18} /></div>
            <strong>Leva o Studanti contigo</strong>
            <p>Instala a aplicação no teu dispositivo.</p>
            <button onClick={installApp}>Instalar aplicação <Icon name="arrow" size={15} /></button>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" aria-label="Abrir menu" onClick={() => setMenuOpen(true)}><Icon name="menu" /></button>
          <div className="topbar-right">
            {(supabase || import.meta.env.DEV) && !sessionLoading && <Link className="account-button" to={sectionPath('account')}>{user ? firstName || 'A tua conta' : 'Entrar'}</Link>}
          </div>
        </header>

        <div className="page-content">
          {saveFailed && <Notice error text="Não foi possível guardar na tua conta. Verifica a tua ligação à internet e tenta novamente."><button className="secondary-button" onClick={() => setSaveFailed(false)}>Fechar</button></Notice>}
          {study.status === 'error' && <Notice error text="Não conseguimos carregar os dados da tua conta."><button className="primary-button" onClick={study.reload}>Tentar novamente</button></Notice>}
          {user && emailConfirmed && <Notice text="Email confirmado. A tua conta está pronta!"><button className="secondary-button" onClick={() => setEmailConfirmed(false)}>Fechar</button></Notice>}
          {study.status === 'ready' && study.hasGuestData && importState !== 'dismissed' && <Notice error={importState === 'failed'} text={importState === 'failed' ? 'Não foi possível juntar tudo à tua conta. Nada foi apagado deste dispositivo.' : 'Há progresso ou apontamentos guardados neste dispositivo, feitos sem sessão iniciada. Queres juntá-los à tua conta?'}>
            <button className="secondary-button" onClick={() => setImportState('dismissed')}>Agora não</button>
            <button className="primary-button" onClick={importGuest} disabled={importState === 'busy'}>{importState === 'failed' ? 'Tentar novamente' : 'Juntar à conta'}</button>
          </Notice>}
          {user && recovering ? (
            <NewPasswordForm onDone={() => { finishRecovery(); navigate('/') }} />
          ) : study.status === 'loading' ? (
            <p className="empty-state" role="status">A carregar a tua conta…</p>
          ) : selectedLesson ? (
            <LessonView course={selectedCourse} lesson={selectedLesson} progress={progress[selectedCourse.id]} onComplete={() => track(study.completeLesson(selectedCourse.id, selectedLesson.id))} />
          ) : page.exercise ? (
            <ExerciseView key={page.exercise.id} course={selectedCourse} exercise={page.exercise} />
          ) : page.exercises ? (
            <ExerciseList course={selectedCourse} />
          ) : selectedCourse ? (
            <CourseDetail course={selectedCourse} progress={progress[selectedCourse.id]} noteCount={notes.filter((note) => note.courseId === selectedCourse.id).length} onWriteNote={() => writeCourseNote(selectedCourse.id)} onQuiz={selectedQuiz ? () => openQuiz(selectedQuiz) : null} canPlay={selectedCourse === chessCourse} />
          ) : !activeSection ? (
            <div className="empty-state"><h1>Página não encontrada</h1><p>O endereço pode estar errado ou a aula pode ter mudado de sítio.</p><Link className="text-link" to={sectionPath('courses')}>Ver todos os cursos <Icon name="arrow" size={16} /></Link></div>
          ) : activeSection === 'overview' ? (
            <Overview
              name={firstName}
              progress={progress}
              completedLessons={completedLessons}
              overallProgress={overallProgress}
              weeklyActivity={weeklyActivity}
              weeklyTotal={weeklyActivity.reduce((total, count) => total + count, 0)}
              streak={streak}
              onCourseClick={openCourse}
              onQuizClick={openQuiz}
              onInstall={installApp}
            />
          ) : activeSection === 'courses' ? (
            <section>
              <PageHeading title={sectionTitles.courses[0]} description={sectionTitles.courses[1]} />
              <CourseLibrary courses={filteredCourses} search={search} setSearch={setSearch} category={category} setCategory={setCategory} progress={progress} />
            </section>
          ) : activeSection === 'chess' ? (
            <section>
              <PageHeading title={sectionTitles.chess[0]} description={sectionTitles.chess[1]} />
              <ErrorBoundary><Suspense fallback={<p className="empty-state" role="status">A preparar o tabuleiro…</p>}><JogarXadrez onOpenCourse={chessCourse && (() => openCourse(chessCourse))} /></Suspense></ErrorBoundary>
            </section>
          ) : activeSection === 'privacy' ? (
            <section className="lesson-page">
              <header className="lesson-header"><h1>Política de privacidade</h1></header>
              <article className="lesson-content"><Markdown remarkPlugins={[remarkGfm]}>{privacyText}</Markdown></article>
            </section>
          ) : activeSection === 'account' ? (
            <section>
              <PageHeading title={sectionTitles.account[0]} description={sectionTitles.account[1]} />
              {user
                ? <ProfileForm key={user.id} email={user.email} profile={study.profile} onSave={study.saveProfile} onSignedOut={leaveAccount} />
                : <AuthForms onSignedIn={() => navigate('/')} />}
            </section>
          ) : activeSection === 'notes' ? (
            <section>
              <PageHeading title={sectionTitles.notes[0]} description={sectionTitles.notes[1]} />
              <NotesBoard notes={notes} filter={notesFilter} setFilter={setNotesFilter} editor={noteEditor} setEditor={setNoteEditor} saving={savingNote} onSave={saveNote} onDelete={deleteNote} onCourseClick={openCourse} />
              <div className="notes-tip"><span>✦</span><p><strong>Dica de aprendizagem</strong> Rever as tuas notas alguns minutos por dia ajuda a fixar o que aprendeste.</p></div>
            </section>
          ) : (
            <section>
              <PageHeading title={sectionTitles.quizzes[0]} description={sectionTitles.quizzes[1]} />
              <div className="quiz-grid">{quizzes.map((quiz) => <QuizCard key={quiz.id} quiz={quiz} score={progress[quiz.courseId]?.score} onClick={() => openQuiz(quiz)} />)}</div>
            </section>
          )}
        </div>
        <footer className="site-footer"><span>Studanti</span><Link to={sectionPath('privacy')}>Política de privacidade</Link></footer>
      </main>

      {activeQuiz?.openedAt === pathname && <QuizDialog quiz={activeQuiz} answers={quizAnswers} setAnswers={setQuizAnswers} submitted={quizSubmitted} onSubmit={submitQuiz} onClose={() => setActiveQuiz(null)} />}
      {installHelp && <Modal className="install-dialog" labelledBy="install-title" onClose={() => setInstallHelp(false)}><button className="modal-close" aria-label="Fechar" onClick={() => setInstallHelp(false)}><Icon name="close" /></button><div className="install-dialog-icon"><Icon name="download" size={23} /></div><h2 id="install-title">Instala o Studanti</h2><p>No menu do teu navegador, escolhe <strong>“Adicionar ao ecrã principal”</strong> ou <strong>“Instalar aplicação”</strong> para teres acesso rápido ao Studanti.</p><button className="primary-button" onClick={() => setInstallHelp(false)}>Percebi</button></Modal>}
    </div>
  )
}

function Notice({ text, error, children }) {
  return <div className={`account-notice ${error ? 'account-notice-error' : ''}`} role={error ? 'alert' : 'status'}><p>{text}</p><div>{children}</div></div>
}

function PageHeading({ title, description }) {
  return <div className="page-heading"><div><div className="eyebrow">A TUA JORNADA DE APRENDIZAGEM</div><h1>{title}</h1><p>{description}</p></div></div>
}

function Overview({ name, progress, completedLessons, overallProgress, weeklyActivity, weeklyTotal, streak, onCourseClick, onQuizClick, onInstall }) {
  const unfinished = courses.filter((course) => countCompleted(course, progress[course.id]) < course.lessons.length)
  const continueCourse = unfinished.find((course) => countCompleted(course, progress[course.id]) > 0) || unfinished[0] || courses[0]
  return (
    <>
      <section className="welcome-row">
        <div><div className="eyebrow">{new Intl.DateTimeFormat('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())} <span className="eyebrow-spark">✳</span></div><h1>{name ? `Olá, ${name}` : 'Olá!'} <span className="wave">✦</span></h1><p>Continua a aprender ao teu ritmo. Cada passo conta!</p></div>
        <div className="streak-pill"><span>✦</span> {streak} {streak === 1 ? 'dia' : 'dias'} seguidos</div>
      </section>
      <section className="hero-card">
        <div className="hero-copy"><span className="hero-kicker">O TEU PRÓXIMO PASSO</span><h2>Um bocadinho<br />todos os dias.</h2><p>Estás a construir algo incrível. Continua — o teu próximo objetivo está mesmo à tua frente.</p><button onClick={() => onCourseClick(continueCourse)}>Continuar a aprender <Icon name="arrow" size={17} /></button></div>
        <div className="hero-art" aria-hidden="true"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-sun">✳</div><div className="hero-book"><span /><span /><span /></div><div className="hero-star star-one">✦</div><div className="hero-star star-two">✳</div><div className="hero-sticker">o teu<br />futuro<br /><strong>começa<br />aqui</strong></div></div>
        <div className="hero-caption">PEQUENOS PASSOS, GRANDES CONQUISTAS</div>
      </section>
      <section className="stats-row" aria-label="O teu progresso">
        <StatCard label="Cursos disponíveis" value={String(courses.length).padStart(2, '0')} icon="book" tone="stat-lilac" detail="Aprende algo novo" />
        <StatCard label="Aulas concluídas" value={String(completedLessons).padStart(2, '0')} icon="check" tone="stat-mint" detail="Continua assim!" />
        <StatCard label="Progresso geral" value={`${overallProgress}%`} icon="spark" tone="stat-peach" detail="Estás no bom caminho" progress={overallProgress} />
      </section>
      <section className="section-block">
        <div className="section-title-row"><div><span className="eyebrow">FEITO PARA TI</span><h2>Continua a aprender</h2></div><Link className="text-link" to={sectionPath('courses')}>Ver todos os cursos <Icon name="arrow" size={16} /></Link></div>
        <div className="course-grid">{courses.slice(0, 3).map((course) => <CourseCard key={course.id} course={course} progress={progress[course.id]} />)}</div>
      </section>
      <section className="bottom-grid">
        <div className="activity-card"><div className="section-title-row compact"><div><span className="eyebrow">UM POUCO DE CADA VEZ</span><h2>A tua atividade</h2></div><span className="activity-period">Esta semana</span></div><div className="activity-chart"><div className="chart-labels"><span>Mais</span><span /><span>Menos</span></div><div className="chart-plot"><div className="chart-gridline line-one" /><div className="chart-gridline line-two" /><div className="chart-bars">{weeklyActivity.map((count, index) => <div className="bar-column" key={index}><span className={`activity-bar ${count > 0 ? 'bar-highlight' : ''}`} style={{ height: `${count ? Math.max(12, (count / Math.max(...weeklyActivity, 1)) * 100) : 3}%` }} /><small>{['S', 'T', 'Q', 'Q', 'S', 'S', 'D'][index]}</small></div>)}</div></div></div><div className="activity-footer"><span><i /> Aulas concluídas</span><strong>{weeklyTotal} <span>esta semana</span></strong></div></div>
        <div className="quiz-promo"><div className="quiz-promo-icon"><Icon name="spark" size={21} /></div><span className="eyebrow">DESAFIO RÁPIDO</span><h2>Sabes mesmo<br />o que aprendeste?</h2><p>Um questionário rápido ajuda-te a fixar as ideias.</p><button onClick={() => onQuizClick(quizzes[0])}>Fazer um questionário <Icon name="arrow" size={16} /></button><div className="quiz-promo-decoration" aria-hidden="true">?</div></div>
      </section>
      <button className="mobile-install" onClick={onInstall}><Icon name="download" size={17} /> Instalar Studanti</button>
    </>
  )
}

function StatCard({ label, value, icon, tone, detail, progress }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon name={icon} size={18} /></div><span className="stat-label">{label}</span><strong className="stat-value">{value}</strong>{progress !== undefined ? <div className="stat-progress"><span style={{ width: `${progress}%` }} /></div> : null}<span className="stat-detail">{detail}</span></article>
}

function CourseCard({ course, progress }) {
  const completed = countCompleted(course, progress)
  const percent = percentOf(completed, course.lessons.length)
  return <Link className="course-card" to={coursePath(course.id)}><div className={`course-art art-${course.color}`}><span className="course-art-icon">{course.icon}</span><span className="course-art-shape shape-one" /><span className="course-art-shape shape-two" /><span className="course-art-label">{course.category}</span></div><div className="course-card-body"><div className="course-meta"><span>{course.level}</span></div><h3>{course.title}</h3><p>{course.description}</p><div className="course-progress-copy"><span>{completed > 0 ? `${completed} de ${course.lessons.length} aulas` : `${course.lessons.length} aulas`}</span><span>{percent}%</span></div><div className="progress-track"><span style={{ width: `${percent}%` }} /></div><span className="course-open">Abrir curso <Icon name="arrow" size={15} /></span></div></Link>
}

function CourseLibrary({ courses: visibleCourses, search, setSearch, category, setCategory, progress }) {
  return <><div className="library-toolbar"><label className="library-search"><Icon name="search" size={18} /><input id="course-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Pesquisar cursos..." /></label><div className="filter-pills">{['Todos', ...categories].map((item) => <button key={item} className={category === item ? 'filter-active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div></div>{visibleCourses.length > 0 ? <div className="course-grid library-grid">{visibleCourses.map((course) => <CourseCard key={course.id} course={course} progress={progress[course.id]} />)}</div> : <div className="empty-state"><span>⌕</span><h3>Não encontrámos cursos</h3><p>Experimenta pesquisar por outro tema ou escolhe uma categoria diferente.</p><button onClick={() => { setSearch(''); setCategory('Todos') }}>Limpar pesquisa</button></div>}</>
}

function NotesBoard({ notes, filter, setFilter, editor, setEditor, saving, onSave, onDelete, onCourseClick }) {
  const visibleNotes = filter === 'all' ? notes : notes.filter((note) => note.courseId === filter)
  const canSave = !saving && editor && editor.title.trim() && editor.detail.trim()
  const formatDate = (value) => new Date(value).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short', year: 'numeric' })

  return <>
    <div className="library-toolbar notes-toolbar">
      <div className="filter-pills">{[{ id: 'all', title: 'Todos' }, ...courses].map((item) => <button key={item.id} className={filter === item.id ? 'filter-active' : ''} onClick={() => setFilter(item.id)}>{item.title}</button>)}</div>
      {!editor && <button className="primary-button" onClick={() => setEditor({ courseId: filter === 'all' ? courses[0].id : filter, title: '', detail: '' })}>Novo apontamento <Icon name="note" size={15} /></button>}
    </div>
    {editor && <form className="note-editor" onSubmit={(event) => { event.preventDefault(); if (canSave) onSave(editor) }}>
      <div className="note-editor-row">
        <label>Curso<select value={editor.courseId} onChange={(event) => setEditor({ ...editor, courseId: event.target.value })}>{courses.map((course) => <option key={course.id} value={course.id}>{course.title}</option>)}</select></label>
        <label>Título<input value={editor.title} onChange={(event) => setEditor({ ...editor, title: event.target.value })} placeholder="Ex.: Layouts com Flexbox" autoFocus /></label>
      </div>
      <label>Apontamento<textarea value={editor.detail} onChange={(event) => setEditor({ ...editor, detail: event.target.value })} rows={7} placeholder="Escreve aqui o que aprendeste..." /></label>
      <div className="note-editor-actions">
        <button type="button" className="secondary-button" onClick={() => setEditor(null)}>Cancelar</button>
        <button type="submit" className="primary-button" disabled={!canSave}>{editor.id ? 'Guardar alterações' : 'Guardar apontamento'} <Icon name="check" size={15} /></button>
      </div>
    </form>}
    {visibleNotes.length > 0 ? <div className="notes-grid">{visibleNotes.map((note) => {
      const course = courses.find((item) => item.id === note.courseId)
      return <article className={`note-card note-${course?.color || 'purple'}`} key={note.id}>
        <div className="note-top"><span className="note-subject">{course?.title || 'Sem curso'}</span>{note.updatedAt ? <small className="note-date">{formatDate(note.updatedAt)}</small> : <Icon name="note" size={17} />}</div>
        <h3>{note.title}</h3><p>{note.detail}</p>
        <div className="note-actions">
          {course && <button onClick={() => onCourseClick(course)}>Abrir curso <Icon name="arrow" size={15} /></button>}
          <span>
            <button onClick={() => setEditor({ ...note })}>Editar</button>
            <button className="note-delete" onClick={() => onDelete(note)}>Apagar</button>
          </span>
        </div>
      </article>
    })}</div> : !editor && <div className="empty-state"><span>✎</span><h3>Ainda não tens apontamentos aqui</h3><p>Escreve a tua primeira nota para este curso.</p><button onClick={() => setEditor({ courseId: filter === 'all' ? courses[0].id : filter, title: '', detail: '' })}>Novo apontamento</button></div>}
  </>
}

function CourseDetail({ course, progress, noteCount, onWriteNote, onQuiz, canPlay }) {
  const completed = countCompleted(course, progress)
  const percent = percentOf(completed, course.lessons.length)
  const exerciseCount = course.exercises.length
  return <section className="course-detail"><Link className="back-link" to={sectionPath('courses')}>← Voltar aos cursos</Link><div className={`detail-banner art-${course.color}`}><div><span className="course-art-label">{course.category}</span><h1>{course.title}</h1><p>{course.description}</p><div className="detail-meta"><span>{course.level}</span><span>{course.lessons.length} aulas</span></div></div><div className="detail-mark">{course.icon}</div></div><div className="detail-layout"><div><div className="section-title-row detail-title"><div><span className="eyebrow">O TEU PERCURSO</span><h2>Conteúdo do curso</h2></div><span className="detail-count">{completed} / {course.lessons.length} aulas</span></div><div className="lesson-list">{course.lessons.map((lesson, index) => { const isDone = progress?.completed?.includes(lesson.id); return <Link className={`lesson-row ${isDone ? 'lesson-done' : ''}`} key={lesson.id} to={lessonPath(course.id, lesson.id)}><span className="lesson-number">{isDone ? <Icon name="check" size={17} /> : String(index + 1).padStart(2, '0')}</span><div><strong>{lesson.title}</strong><small>Aula {index + 1}</small></div><span className="lesson-open">{isDone ? 'Rever aula' : 'Abrir aula'}</span></Link>})}</div></div><aside className="detail-aside"><div className="detail-progress-card"><span className="eyebrow">O TEU PROGRESSO</span><div className="detail-progress-number">{percent}<small>%</small></div><div className="progress-track"><span style={{ width: `${percent}%` }} /></div><p>{completed} aulas concluídas de {course.lessons.length}</p></div><div className="detail-notes-card"><div className="quiz-promo-icon"><Icon name="code" size={20} /></div><h3>Exercícios</h3><p>{exerciseCount === 0 ? 'Ainda não há exercícios nesta área.' : `${exerciseCount} ${exerciseCount === 1 ? 'exercício' : 'exercícios'} para praticares o que aprendeste.`}</p><button onClick={() => navigate(exercisesPath(course.id))}>Ver exercícios <Icon name="arrow" size={15} /></button></div>{onQuiz && <div className="detail-quiz-card"><div className="quiz-promo-icon"><Icon name="spark" size={20} /></div><h3>Vamos testar os teus conhecimentos?</h3><p>Faz um questionário rápido sobre o que aprendeste.</p><button onClick={onQuiz}>Ver questionários <Icon name="arrow" size={15} /></button></div>}{canPlay && <div className="detail-notes-card"><div className="quiz-promo-icon"><Icon name="chess" size={20} /></div><h3>Jogar contra o computador</h3><p>Pratica o que aprendeste, com dicas e avaliação das jogadas.</p><button onClick={() => navigate(sectionPath('chess'))}>Jogar xadrez <Icon name="arrow" size={15} /></button></div>}<div className="detail-notes-card"><div className="quiz-promo-icon"><Icon name="note" size={20} /></div><h3>Os teus apontamentos</h3><p>{noteCount === 0 ? 'Ainda não escreveste notas para este curso.' : `Tens ${noteCount} ${noteCount === 1 ? 'apontamento' : 'apontamentos'} neste curso.`}</p><button onClick={onWriteNote}>Escrever apontamento <Icon name="arrow" size={15} /></button></div></aside></div></section>
}

// Um bloco de código com a linguagem "xadrez" aparece como tabuleiro.
const lessonComponents = {
  pre({ children }) {
    if (children?.props?.className === 'language-xadrez') return <ChessBoard text={children.props.children} />
    const listen = children?.props?.className?.match(/^language-ouvir-(en|fr|es)$/)
    if (listen) return <ListenText key={children.props.children} language={listen[1]} text={children.props.children} />
    return <pre>{children}</pre>
  },
}

function LessonView({ course, lesson, progress, onComplete }) {
  const index = course.lessons.indexOf(lesson)
  const previous = course.lessons[index - 1]
  const next = course.lessons[index + 1]
  const isDone = progress?.completed?.includes(lesson.id)

  return <section className="lesson-page">
    <Link className="back-link" to={coursePath(course.id)}>← Voltar a {course.title}</Link>
    <header className="lesson-header">
      <span className="eyebrow">Aula {index + 1} de {course.lessons.length}</span>
      <h1>{lesson.title}</h1>
    </header>
    <article className="lesson-content"><Markdown remarkPlugins={[remarkGfm]} components={lessonComponents}>{lesson.body}</Markdown></article>
    <LessonHelp />
    <div className="lesson-actions">
      {previous && <Link className="secondary-button" to={lessonPath(course.id, previous.id)}>← Aula anterior</Link>}
      {!isDone ? (
        <button className="primary-button" onClick={() => { onComplete(); if (next) navigate(lessonPath(course.id, next.id)) }}>{next ? 'Concluir e avançar' : 'Concluir aula'} <Icon name="check" size={15} /></button>
      ) : next ? (
        <Link className="primary-button" to={lessonPath(course.id, next.id)}>Próxima aula <Icon name="arrow" size={15} /></Link>
      ) : (
        <Link className="primary-button" to={coursePath(course.id)}>Voltar ao curso <Icon name="arrow" size={15} /></Link>
      )}
    </div>
  </section>
}

function LessonHelp() {
  return <aside className="lesson-help">
    <strong>Precisas de ajuda?</strong>
    <p>Se tiveres dúvidas durante o teu estudo ou dificuldades na resolução dos exercícios, entra em contacto em <a href="https://www.explicacoescomamarcia.pt" target="_blank" rel="noreferrer">www.explicacoescomamarcia.pt</a>.</p>
  </aside>
}

function ExerciseList({ course }) {
  return <section className="lesson-page">
    <Link className="back-link" to={coursePath(course.id)}>← Voltar a {course.title}</Link>
    <header className="lesson-header">
      <span className="eyebrow">{course.title}</span>
      <h1>Exercícios</h1>
    </header>
    {course.exercises.length > 0 ? <div className="lesson-list">{course.exercises.map((exercise, index) => <Link className="lesson-row" key={exercise.id} to={exercisePath(course.id, exercise.id)}>
      <span className="lesson-number">{String(index + 1).padStart(2, '0')}</span>
      <div><strong>{exercise.title}</strong></div>
      <span className="lesson-open">Abrir exercício</span>
    </Link>)}</div> : <div className="empty-state"><h3>Ainda não há exercícios nesta área</h3><p>Entretanto, podes praticar com os exercícios que estão no fim das aulas.</p><Link className="text-link" to={coursePath(course.id)}>Ver as aulas <Icon name="arrow" size={16} /></Link></div>}
  </section>
}

function ExerciseView({ course, exercise }) {
  return <section className="lesson-page">
    <Link className="back-link" to={exercisesPath(course.id)}>← Voltar aos exercícios</Link>
    <header className="lesson-header">
      <span className="eyebrow">Exercícios de {course.title}</span>
      <h1>{exercise.title}</h1>
    </header>
    <article className="lesson-content">
      {exercise.result && <><h2>Resultado</h2><ExerciseResult path={exercise.result} title={exercise.title} /><h2>Como fazer</h2></>}
      <Markdown remarkPlugins={[remarkGfm]} components={lessonComponents}>{exercise.body}</Markdown>
    </article>
    <LessonHelp />
  </section>
}

function QuizCard({ quiz, score, onClick }) {
  return <article className="quiz-card"><div className="quiz-card-icon"><Icon name="quiz" size={21} /></div><span className="note-subject">{quiz.subject}</span><h3>{quiz.title}</h3><p>{quiz.questions.length} perguntas</p><button onClick={onClick}>{score !== null && score !== undefined ? `Último resultado: ${score}/${quiz.questions.length}` : 'Começar questionário'} <Icon name="arrow" size={15} /></button></article>
}

function QuizDialog({ quiz, answers, setAnswers, submitted, onSubmit, onClose }) {
  const answered = Object.keys(answers).length
  const complete = answered === quiz.questions.length
  const score = quiz.questions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0)

  function close() {
    if (submitted || answered === 0 || window.confirm('Sair do questionário? As tuas respostas perdem-se.')) onClose()
  }

  function showResult(event) {
    const dialog = event.currentTarget.closest('.quiz-dialog')
    onSubmit()
    // A pontuação aparece no topo da janela.
    dialog.scrollTo(0, 0)
    dialog.focus()
  }

  return <Modal className="quiz-dialog" labelledBy="quiz-title" onClose={close}>
    <button className="modal-close" aria-label="Fechar questionário" onClick={close}><Icon name="close" /></button>
    <span className="eyebrow">{quiz.subject} · {quiz.questions.length} PERGUNTAS</span>
    <h2 id="quiz-title">{submitted ? 'Questionário concluído!' : quiz.title}</h2>
    {submitted && <div className="quiz-result" role="status">
      <div className="result-score">{score}<span>/{quiz.questions.length}</span></div>
      <p>{score === quiz.questions.length ? 'Excelente! Acertaste em todas. Continua assim!' : 'Boa tentativa! Vê as respostas certas em baixo e experimenta novamente.'}</p>
    </div>}
    <div className="quiz-questions">{quiz.questions.map((question, index) => <fieldset className="question-block" key={index}>
      <legend><span>{String(index + 1).padStart(2, '0')}</span>{question.question}</legend>
      <div className="answer-options">{question.options.map((option, optionIndex) => {
        const chosen = answers[index] === optionIndex
        const correct = optionIndex === question.answer
        const state = submitted && correct ? 'answer-correct' : submitted && chosen ? 'answer-wrong' : chosen ? 'answer-selected' : ''
        return <label className={state} key={optionIndex}>
          <input type="radio" name={`question-${index}`} checked={chosen} disabled={submitted} onChange={() => setAnswers({ ...answers, [index]: optionIndex })} />
          {option}
          {submitted && correct && <small>Resposta certa</small>}
          {submitted && chosen && !correct && <small>A tua resposta</small>}
        </label>
      })}</div>
    </fieldset>)}</div>
    {submitted
      ? <button className="primary-button quiz-submit" onClick={onClose}>Continuar a aprender</button>
      : <button className="primary-button quiz-submit" onClick={showResult} disabled={!complete}>Ver as minhas respostas <Icon name="arrow" size={16} /></button>}
    {!complete && <span className="quiz-reminder">Responde a todas as perguntas para continuar.</span>}
  </Modal>
}

export default App
