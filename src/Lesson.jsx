import React, { useState } from 'react'
import guide from './content/guide.json'
import { PrimaryButton, SecondaryButton, ProgressBar, HintModal, AnswerCard,
  SelectionCard, FeedbackCard, AnimationPlaceholder } from './ui'

const { steps } = guide
const list = new Intl.ListFormat('en')
const keys = ['answer', 'feelings', 'needs', 'parts']

export function newSession(id) {
  return { id, screen: 'scene', answer: null, feelings: [], needs: [], parts: [],
    feedback: false, editing: false, reflection: '' }
}

function SentenceBuilder({ fragments, parts, change }) {
  function move(index) {
    const next = [...parts]
    const [item] = next.splice(index, 1)
    next.splice(index - 1, 0, item)
    change(next)
  }
  return <>
    <p>Tap pieces to add them. Use ↑ to move a piece up or × to remove it.</p>
    <div className="pieces">
      {[fragments.length - 1, ...fragments.slice(1).map((_, i) => i)]
        .filter(id => !parts.includes(id)).map(id =>
          <SecondaryButton key={id} onClick={() => change([...parts, id])}>{fragments[id]}</SecondaryButton>)}
    </div>
    <section className="panel">
      <div className="row"><h2>Your request</h2><button disabled={!parts.length} onClick={() => change([])}>Reset</button></div>
      {!parts.length && <p>Choose a piece above.</p>}
      {parts.map((id, i) => <div key={id} className="piece">
        <span>{fragments[id]}</span>
        <button disabled={!i} aria-label={'Move up ' + fragments[id]} onClick={() => move(i)}>↑</button>
        <button aria-label={'Remove ' + fragments[id]} onClick={() => change(parts.filter(n => n !== id))}>×</button>
      </div>)}
    </section>
  </>
}

function LearningStepLayout({ index, context, children }) {
  const [hint, showHint] = useState(false)
  const step = steps[index]
  return <>
    <div className="row">
      <small>Step {index + 1} of 4 · {step.title}</small>
      <button onClick={() => showHint(true)}>{index === 1 ? 'Help' : 'Hint'}</button>
    </div>
    <ProgressBar value={index + 1} max={4} label="Learning step" />
    <div className="panel compact">{context}</div>
    <h1>{step.question}</h1>
    {children}
    {hint && <HintModal step={step} close={() => showHint(false)} />}
  </>
}

export default function Lesson({ level, session, update, finish, paused }) {
  const { screen, answer, feelings, needs, parts, feedback, editing, reflection } = session
  const { fragments, answers, dialogue } = level
  const observation = answers[answer]
  const request = parts.map(id => fragments[id]).join(' ')
  const values = [observation?.text, list.format(feelings), list.format(needs), request]
  const statement = level.opening + ', I feel ' + values[1].toLowerCase() +
    ' because I value ' + values[2].toLowerCase() + '. ' + request

  function go(screen, editing = false) {
    update({ screen, editing, feedback: false })
  }
  if (screen === 'scene') return <>
    <h1>{level.title}</h1>
    <AnimationPlaceholder frames={level.frames} paused={paused} />
    <p>{level.description}</p>
    <details><summary>Transcript</summary>{level.frames.join(' ')}</details>
    <PrimaryButton onClick={() => go(0)}>Continue</PrimaryButton>
  </>
  if (screen === 'outcome') return <>
    <h1>One possible conversation</h1>
    <AnimationPlaceholder frames={dialogue} paused={paused} />
    <p><b>You</b> “{dialogue[0]}”</p>
    <p><b>Roommate</b> “{dialogue[1]}”</p>
    <h2>What changed?</h2><p>{level.outcome}</p>
    <PrimaryButton onClick={() => go('review')}>Continue</PrimaryButton>
  </>
  if (screen === 'review') return <>
    <h1>Review your words</h1>
    <blockquote>{statement}</blockquote>
    <p>After an edit, check how the following steps fit together.</p>
    {steps.map(({title}, i) => <section key={title} className="panel compact">
      <div className="row"><h2>{title}</h2><button aria-label={'Edit ' + title} onClick={() => go(i, true)}>Edit</button></div>
      <p>{values[i]}</p>
    </section>)}
    <label htmlFor="reflection">{guide.reflection} (optional)</label>
    <textarea id="reflection" rows="4" value={reflection} onChange={e => update({ reflection: e.target.value })} />
    <PrimaryButton onClick={finish}>Complete Level</PrimaryButton>
  </>

  const step = steps[screen]
  const selected = session[keys[screen]]
  const multi = Boolean(step.options)
  function change(value) {
    update({ [keys[screen]]: value, feedback: false })
  }
  const complete = parts.length === fragments.length
  const valid = screen === 0 ? observation?.observable :
    screen === 3 ? complete && parts.every((id, i) => i === id) : true
  const message = screen === 0 ? observation?.feedback :
    valid ? step.feedback : complete ? step.revise : step.incomplete
  const context = screen === 0 ? level.summary :
    values.slice(0, screen).map((value, i) => <p key={i}><b>{steps[i].title}</b> {value}</p>)

  return <LearningStepLayout index={screen} context={context}>
    {feedback ? <>
      <p>{values[screen]}</p>
      <FeedbackCard title={valid ? 'Take a moment' : 'Let’s look closer'}>
        <p>{message}</p>
        {!valid && <p>{step.hint}</p>}
        {!valid && screen === 0 && <details><summary>Show Example</summary>{level.example}</details>}
      </FeedbackCard>
      {valid && <PrimaryButton onClick={() => go(editing ? 'review' : screen === 3 ? 'outcome' : screen + 1)}>
        {editing ? 'Return to Review' : 'Continue'}
      </PrimaryButton>}
      <SecondaryButton onClick={() => update({ feedback: false })}>{valid ? 'Change answer' : 'Try Again'}</SecondaryButton>
    </> : <>
      {screen === 0 && answers.map(({text}, i) =>
        <AnswerCard key={text} selected={answer === i} letter={'ABCD'[i]} onClick={() => change(i)}>{text}</AnswerCard>)}
      {multi && <>
        <p>Choose one or more. {screen === 1 ? 'Help' : 'Hint'} includes definitions.</p>
        <div className="grid">{Object.keys(step.options).map(item =>
          <SelectionCard key={item} selected={selected.includes(item)} onClick={() =>
            change(selected.includes(item) ? selected.filter(x => x !== item) : [...selected, item])}>
            {item}
          </SelectionCard>)}</div>
      </>}
      {screen === 3 && <SentenceBuilder fragments={fragments} parts={parts} change={change} />}
      <PrimaryButton disabled={selected === null || (multi && !selected.length)} onClick={() => update({ feedback: true })}>
        {multi ? 'Continue' : screen === 0 ? 'Check Answer' : 'Confirm Request'}
      </PrimaryButton>
    </>}
  </LearningStepLayout>
}
