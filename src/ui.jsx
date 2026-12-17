import React, { useEffect, useRef, useState } from 'react'

export function PrimaryButton(props) {
  return <button className="primary" {...props} />
}
export function SecondaryButton(props) {
  return <button className="secondary" {...props} />
}

export function ProgressBar({ value, max, label }) {
  return <progress aria-label={label} value={value} max={max} />
}

export function LevelCard({ level, status, open }) {
  return <button className="panel level stack" onClick={open}>
    <span className="row"><small>{level.category}</small><span className="badge">{status}</span></span>
    <strong>{level.title} →</strong>
    <span>{level.objective}</span>
    <small>{level.duration} · {level.difficulty}</small>
  </button>
}

export function SelectionCard({ selected, children, onClick }) {
  return <button className="choice" aria-pressed={selected} onClick={onClick}>
    {children}<span aria-hidden="true" className="box">{selected && '✓'}</span>
  </button>
}
export function AnswerCard({ letter, selected, children, onClick }) {
  return <button className="choice answer" aria-pressed={selected} onClick={onClick}>
    <b aria-hidden="true">{selected ? '✓' : letter}</b>{children}
  </button>
}

export function FeedbackCard({ title, children }) {
  return <section className="panel stack" role="status"><h2>{title}</h2>{children}</section>
}

function Modal({ title, close, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} aria-labelledby="modal-title" onCancel={close}>
    <div className="stack">
      <h2 id="modal-title">{title}</h2>
      {children}
    </div>
  </dialog>
}

export function HintModal({ step, close }) {
  return <Modal title={step.title + ' help'} close={close}>
    <p>{step.hint}</p>
    {step.options && <dl>{Object.entries(step.options).map(([name, text]) =>
      <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>}
    <PrimaryButton onClick={close}>Got it</PrimaryButton>
  </Modal>
}

export function PauseModal({ close, exit, restart }) {
  const [confirm, setConfirm] = useState(false)
  if (confirm) return <Modal title="Restart this level?" close={close}>
    <p>Your current answers and reflection will be cleared.</p>
    <PrimaryButton onClick={close}>Keep my answers</PrimaryButton>
    <SecondaryButton onClick={restart}>Yes, restart</SecondaryButton>
  </Modal>
  return <Modal title="Level paused" close={close}>
    <PrimaryButton onClick={close}>Resume Level</PrimaryButton>
    <SecondaryButton onClick={exit}>Save and Exit</SecondaryButton>
    <button onClick={() => setConfirm(true)}>Restart Level</button>
  </Modal>
}

const icons = {
  Home: 'M3 10 12 3 21 10V21H15V14H9V21H3Z',
  Learn: 'M3 4Q8 3 12 6Q16 3 21 4V20Q16 19 12 21Q8 19 3 20ZM12 6V21',
  Library: 'M4 4V20M9 4V20M14 5L20 20',
  Progress: 'M5 20V14M12 20V8M19 20V4'
}
export function BottomNavigation({ page, go }) {
  return <nav aria-label="Main">{Object.entries(icons).map(([name, path]) =>
    <button key={name} aria-current={page === name ? 'page' : undefined} onClick={() => go(name)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path}/></svg>{name}
    </button>)}</nav>
}

export function Illustration({ kitchen = false }) {
  return <svg className="art" viewBox="0 0 340 226" aria-hidden="true">
    <circle cx="170" cy="126" r="95" fill="#e4e4e4" stroke="none"/>
    <path d="M25 193H315M46 183h-9m254 0h12"/>
    {kitchen ? <g fill="white">
      <path d="M95 158V80a32 32 0 0 1 64 0v7h-13v-7a19 19 0 0 0-38 0v78z"/>
      <path d="M151 99v5m0 9v5M72 154h196l-18 39H90z"/>
      {[0,1,2].map(i => <path key={i} d="M0 0h115q-7 12-24 12H24Q7 12 0 0Z" transform={`translate(146 ${142-i*12})`}/>)}
    </g> : <g fill="white">
      <path d="M53 193q2-48 43-58h21q37 8 41 58" fill="#aaa"/>
      <path d="M91 137v-22h26v23q-13 18-26-1Z"/>
      <path d="M89 119q-16-40 20-40 21 0 21 24l6 10-6 2q-1 24-26 13"/>
      <path d="M91 128q-20-10-19-33-10-20 11-21 7-14 21-7 17-11 24 2 19 11 1 23-10 4-23-4l-6 19q-13-10-9 5l6 6Z" fill="#323232"/>
      <path d="M121 104v2m1 14 6 1M78 193l3-17m51 17-3-18"/>
      <path d="M213 150q-32-66 24-68 25 0 27 33t18 43l-52 15Z" fill="#333"/>
      <path d="M181 193q5-47 46-49 45-3 56 49"/>
      <path d="M240 146v-39l-29-8-4 16-6 9 6 2q0 12 13 12v9q10 16 20-1Z"/>
      <path d="M210 99q14 19 26 15 11-9 9 5l-5 5m-24-9v2m-7 14 6-1m-7 63 3-17m43 17-3-18"/>
      <path d="M146 21h59a15 15 0 0 1 15 15v20q0 14-15 14h-6l4 14-20-14h-37q-15 0-15-14V36q0-15 15-15Z"/>
      <g fill="#333">{[158,175,192].map(x=><circle key={x} cx={x} cy="46" r="3"/>)}</g>
      <path d="m51 108-10-3m12 13-9 4m228-44 8-8m-3 17 12-3"/>
    </g>}
  </svg>
}

export function AnimationPlaceholder({ frames, paused }) {
  const [playing, play] = useState(false)
  const [frame, setFrame] = useState(0)
  useEffect(() => {
    if (!playing || paused) return
    const id = setTimeout(() => {
      if (frame + 1 === frames.length) play(false)
      else setFrame(frame + 1)
    }, 3500)
    return () => clearTimeout(id)
  }, [playing, frame, paused, frames])
  return <figure className="panel stack">
    <small>Prototype animation placeholder</small>
    <Illustration kitchen />
    <figcaption>{frames[frame]}</figcaption>
    <ProgressBar value={frame + 1} max={frames.length} label="Scene" />
    <div className="row">
      <SecondaryButton onClick={() => {
        if (!playing && frame === frames.length - 1) setFrame(0)
        play(!playing)
      }}>{playing ? 'Pause' : 'Play'}</SecondaryButton>
      <button onClick={() => {setFrame(0); play(true)}}>↺ Replay</button>
    </div>
  </figure>
}
