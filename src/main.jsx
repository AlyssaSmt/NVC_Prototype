import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import guide from './content/guide.json'
import levels from './content/levels.json'
import Lesson, { newSession } from './Lesson'
import { PrimaryButton, SecondaryButton, LevelCard, Illustration, ProgressBar, PauseModal, BottomNavigation } from './ui'
import './style.css'

const storageKey = 'nvc.practice.v1'
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (Array.isArray(saved?.completed) && saved.sessions) return saved
  } catch { /* Storage may be disabled. */ }
  return { onboarded: false, completed: [], sessions: {} }
}

function StepList() {
  return <ol>{guide.steps.map(step => <li key={step.title}>
    <h2>{step.title}</h2><p>{step.about}</p>
  </li>)}</ol>
}

function Library() {
  const [query, search] = useState('')
  const entries = [{topic: 'NVC basics', about: guide.intro}, ...guide.steps]
    .filter(item => (item.topic + ' ' + item.about).toLowerCase().includes(query.trim().toLowerCase()))
  return <>
    <h1>Library</h1>
    <input type="search" placeholder="Search NVC topics" aria-label="Search NVC topics" value={query} onChange={e => search(e.target.value)}/>
    {!entries.length && <p>No matches. Try “needs” or “request”.</p>}
    {entries.map(item => <details key={item.topic} className="panel compact">
      <summary>{item.topic}</summary><p>{item.about}</p>
    </details>)}
  </>
}

function App() {
  const [data, save] = useState(load)
  const [page, go] = useState(data.onboarded ? 'Home' : 'Welcome')
  const [id, select] = useState(data.last || levels[0].id)
  const [paused, pause] = useState(false)
  const [warning, warn] = useState(false)
  const main = useRef(null)
  const { completed, sessions } = data
  const level = levels.find(item => item.id === id) || levels[0]
  const current = sessions[level.id]
  const recommended = levels.find(item => item.id === data.last && sessions[item.id])
    || levels.find(item => sessions[item.id]) || levels.find(item => !completed.includes(item.id)) || levels[0]
  const count = levels.filter(item => completed.includes(item.id)).length
  const inLesson = page === 'Lesson'
  const tabs = ['Home','Learn','Library','Progress'].includes(page)

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(data)) }
    catch { warn(true) }
  }, [data])
  useEffect(() => {
    main.current.focus({preventScroll: true})
    window.scrollTo(0, 0)
  }, [page, current?.screen, current?.feedback])

  function onboard() {
    save({...data, onboarded: true})
    go('Home')
  }
  function update(patch) {
    save({...data, last: level.id, sessions: {...sessions, [level.id]: {...current, ...patch}}})
  }
  function open(item) {
    select(item.id)
    go(sessions[item.id] ? 'Lesson' : 'Intro')
    if (sessions[item.id]) save({...data, last: item.id})
  }
  function start() {
    update(newSession(level.id))
    pause(false)
    go('Lesson')
  }
  function finish() {
    const remaining = {...sessions}
    delete remaining[level.id]
    save({...data, sessions: remaining, completed: [...new Set([...completed, level.id])]})
    go('Complete')
  }
  const progress = <section className="panel stack">
    <div className="row"><b>Learning progress</b><b>{Math.round(count / levels.length * 100)}%</b></div>
    <ProgressBar value={count} max={levels.length} label="Completed levels"/>
    <p>{count} of {levels.length} playable levels completed</p>
  </section>
  function card(item) {
    const status = sessions[item.id] ? 'In progress' : completed.includes(item.id) ? 'Completed' : 'Available'
    return <LevelCard key={item.id} level={item} status={status} open={() => open(item)} />
  }
  return <div className="app">
    <main className="stack" ref={main} tabIndex={-1}>
      {warning && <p role="alert">Storage unavailable. Progress may be lost on refresh.</p>}
      {page === 'Welcome' && <>
        <header><span className="mark" aria-hidden="true">•••</span>NVC Practice</header>
        <Illustration />
        <section className="stack welcome">
          <small>Everyday conversations</small>
          <h1>Find the words<br/>to connect.</h1>
          <p>{guide.intro}</p>
        </section>
        <PrimaryButton onClick={() => go('Basics')}>Get Started <span aria-hidden="true">→</span></PrimaryButton>
      </>}
      {['Basics','Practice'].includes(page) && <>
        <div className="row"><small>Getting started · {page === 'Basics' ? 1 : 2} of 2</small><button onClick={onboard}>Skip</button></div>
        {page === 'Basics' ? <><h1>Four steps to connect</h1><p>{guide.intro}</p><StepList/></>
          : <><Illustration kitchen/><h1>Practice at your pace</h1><p>{guide.process}</p></>}
        <PrimaryButton onClick={page === 'Basics' ? () => go('Practice') : onboard}>Next</PrimaryButton>
      </>}
      {page === 'Home' && <>
        <h1>Welcome{count || current ? ' back' : ''}!</h1>
        {progress}
        <h2>{sessions[recommended.id] ? 'Resume your lesson' : 'Recommended lesson'}</h2>
        {card(recommended)}
        <PrimaryButton onClick={() => sessions[recommended.id] ? open(recommended) : go('Learn')}>Continue Learning</PrimaryButton>
        <h2>Learning modules</h2>
        <SecondaryButton onClick={() => go('Learn')}>Everyday conflicts · {levels.length} {levels.length === 1 ? 'level' : 'levels'} →</SecondaryButton>
      </>}
      {page === 'Learn' && <><small>Everyday conflicts</small><h1>Choose a level</h1>{levels.map(card)}</>}
      {page === 'Library' && <Library/>}
      {page === 'Progress' && <>
        <h1>Your progress</h1>{progress}
        <h2>Completed levels</h2>
        {count ? levels.filter(item => completed.includes(item.id)).map(card) : <p>Your finished lessons will appear here.</p>}
        <h2>The four steps</h2><StepList/>
      </>}
      {page === 'Intro' && <>
        <div className="row"><button onClick={() => go('Learn')}>← Back</button><small>{level.category}</small></div>
        <Illustration kitchen/><h1>{level.title}</h1>
        <small>{level.duration} · {level.difficulty}</small>
        <p>{level.description}</p><h2>Learning objective</h2><p>{level.objective}</p>
        <PrimaryButton onClick={start}>Start Level</PrimaryButton>
      </>}
      {inLesson && <>
        <div className="row top"><b>{level.title}</b><button onClick={() => pause(true)}>Ⅱ Pause</button></div>
        <Lesson level={level} session={current} update={update} finish={finish} paused={paused}/>
        {paused && <PauseModal close={() => pause(false)} exit={() => {pause(false); go('Home')}} restart={start}/>}
      </>}
      {page === 'Complete' && <>
        <Illustration/><h1>Level complete!</h1>
        <p>You practiced all four steps in {level.title}.</p>
        <h2>Learning objective</h2><p>{level.objective}</p>{progress}
        <PrimaryButton onClick={() => go('Home')}>Return to Home</PrimaryButton>
        <SecondaryButton onClick={start}>Repeat Level</SecondaryButton>
        {levels[levels.indexOf(level)+1] && <SecondaryButton onClick={() => open(levels[levels.indexOf(level)+1])}>Next Level</SecondaryButton>}
      </>}
    </main>
    {tabs && <BottomNavigation page={page} go={go}/>}
  </div>
}
createRoot(document.getElementById('root')).render(<App/>)
