const steps = guide.steps
const answerKeys = ['answer', 'feelings', 'needs', 'parts']
const list = new Intl.ListFormat('en')

function session() {
  return data.sessions[level.id]
}

function openLevel(id) {
  level = levels.find(item => item.id === id)
  if (session()) {
    data.last = id
    saveProgress()
    go('Lesson')
  } else go('Intro')
}

function startLevel() {
  data.last = level.id
  data.sessions[level.id] = {
    id: level.id, screen: 'scene', answer: null, feelings: [], needs: [], parts: [],
    feedback: false, editing: false, reflection: ''
  }
  saveProgress()
  go('Lesson')
}

function updateSession(patch) {
  Object.assign(session(), patch)
  saveProgress()
}

function finishLevel() {
  delete data.sessions[level.id]
  if (!data.completed.includes(level.id)) data.completed.push(level.id)
  saveProgress()
  go('Complete')
}

function changeStep(screen, editing = false) {
  updateSession({screen, editing, feedback: false})
  go('Lesson')
}

function advance() {
  const {screen, editing} = session()
  if (editing || screen === 'outcome') changeStep('review')
  else if (screen === 'scene') changeStep(0)
  else if (screen === 3) changeStep('outcome')
  else changeStep(screen + 1)
}

// The scene uses timed captions. Pause the timer while a dialog is open.
let frame = 0
let playing = false
let playTimer

function frames() {
  return session().screen === 'scene' ? level.frames : level.dialogue
}

function stopPlayback() {
  clearTimeout(playTimer)
  frame = 0
  playing = false
}

function scheduleFrame() {
  clearTimeout(playTimer)
  if (!playing) return
  playTimer = setTimeout(() => {
    if (frame + 1 === frames().length) playing = false
    else frame++
    refreshPlayer()
  }, 3500)
}

function refreshPlayer() {
  main.querySelector('figcaption').textContent = frames()[frame]
  main.querySelector('figure progress').value = frame + 1
  main.querySelector('[data-action="play"]').textContent = playing ? 'Pause' : 'Play'
  scheduleFrame()
}

function togglePlayback() {
  if (!playing && frame === frames().length - 1) frame = 0
  playing = !playing
  refreshPlayer()
}

function replayScene() {
  frame = 0
  playing = true
  refreshPlayer()
}

function scene() {
  const intro = session().screen === 'scene'
  return `<h1>${intro ? level.title : 'One possible conversation'}</h1>
    <figure class="panel stack">
      <small>Prototype animation placeholder</small>${illustration('kitchen')}
      <figcaption>${frames()[0]}</figcaption>${progressBar(1, frames().length, 'Scene')}
      <div class="row">${button('Play', 'play', 'secondary')}${button('↺ Replay', 'replay')}</div>
    </figure>` +
    (intro ? `<p>${level.description}</p><details><summary>Transcript</summary>${level.frames.join(' ')}</details>`
      : `<p><b>You</b> “${level.dialogue[0]}”</p><p><b>Roommate</b> “${level.dialogue[1]}”</p>
        <h2>What changed?</h2><p>${level.outcome}</p>`) +
    button('Continue', 'advance', 'primary')
}

function showHint() {
  const step = steps[session().screen]
  const definitions = Object.entries(step.options || {}).map(([name, text]) =>
    `<div><dt>${name}</dt><dd>${text}</dd></div>`).join('')
  showDialog(step.title + ' help', `<p>${step.hint}</p>` +
    (definitions ? `<dl>${definitions}</dl>` : '') + button('Got it', 'close', 'primary'))
}

function selectAnswer(value) {
  const index = Number(value)
  const {screen} = session()
  const key = answerKeys[screen]
  let next = index
  if (steps[screen].options) {
    const item = Object.keys(steps[screen].options)[index]
    const selected = session()[key]
    next = selected.includes(item) ? selected.filter(x => x !== item) : [...selected, item]
  }
  updateSession({[key]: next})
  main.querySelector('#choices').innerHTML = choices()
  main.querySelectorAll('.choice')[index].focus({preventScroll: true})
}

function choices() {
  const {screen, answer, parts} = session()
  const step = steps[screen]
  let content, label, disabled
  if (screen === 0) {
    content = level.answers.map(({text}, i) =>
      button(`<b aria-hidden="true">${answer === i ? '✓' : 'ABCD'[i]}</b>${text}`,
        'select', 'choice answer', i, `aria-pressed="${answer === i}"`)).join('')
    label = 'Check Answer'
    disabled = answer === null
  } else if (step.options) {
    const selected = session()[answerKeys[screen]]
    const options = Object.keys(step.options).map((item, i) => {
      const active = selected.includes(item)
      return button(`${item}<span aria-hidden="true" class="box">${active ? '✓' : ''}</span>`,
        'select', 'choice', i, `aria-pressed="${active}"`)
    }).join('')
    content = `<p>Choose one or more. ${screen === 1 ? 'Help' : 'Hint'} includes definitions.</p>
      <div class="grid">${options}</div>`
    label = 'Continue'
    disabled = !selected.length
  } else {
    content = sentenceBuilder(parts)
    label = 'Confirm Request'
  }
  return content + button(label, 'check', 'primary', '', disabled ? 'disabled' : '')
}

function sentenceBuilder(parts) {
  const pieces = level.fragments
  const order = pieces.map((_, i) => i)
  order.unshift(order.pop())
  const available = order.filter(id => !parts.includes(id)).map(id =>
    button(pieces[id], 'piece', 'secondary', 'add-' + id)).join('')
  const rows = parts.map((id, i) => `<div class="piece">
    <span>${pieces[id]}</span>
    ${button('↑', 'piece', '', 'up-' + id, `aria-label="Move up ${pieces[id]}" ${i ? '' : 'disabled'}`)}
    ${button('×', 'piece', '', 'remove-' + id, `aria-label="Remove ${pieces[id]}"`)}
    </div>`).join('')
  return `<p>Tap pieces to add them. Use ↑ to move a piece up or × to remove it.</p>
    <div class="pieces">${available}</div>
    <section class="panel"><div class="row"><h2>Your request</h2>
      ${button('Reset', 'piece', '', 'reset', parts.length ? '' : 'disabled')}</div>
      ${rows || '<p>Choose a piece above.</p>'}</section>`
}

function changePieces(value) {
  const [action, number] = value.split('-')
  const id = Number(number)
  const parts = [...session().parts]
  const index = parts.indexOf(id)
  if (action === 'reset') parts.length = 0
  if (action === 'add') parts.push(id)
  if (action === 'remove') parts.splice(index, 1)
  if (action === 'up' && index > 0) {
    parts.splice(index, 1)
    parts.splice(index - 1, 0, id)
  }
  updateSession({parts})
  const container = main.querySelector('#choices')
  container.innerHTML = choices()
  const focus = container.querySelector(`[data-value="up-${id}"]:enabled`) ||
    container.querySelector(`[data-value="remove-${id}"]`) ||
    container.querySelector('button:enabled')
  focus.focus({preventScroll: true})
}

function showFeedback(feedback) {
  updateSession({feedback})
  go('Lesson')
}

function feedbackPanel(value) {
  const {screen, parts, answer, editing} = session()
  const step = steps[screen]
  let valid = true
  let message = step.feedback
  if (screen === 0) {
    valid = level.answers[answer].observable
    message = level.answers[answer].feedback
  } else if (screen === 3) {
    const complete = parts.length === level.fragments.length
    valid = complete && parts.every((id, i) => id === i)
    if (!valid) message = complete ? step.revise : step.incomplete
  }
  return `<p>${value}</p>
    <section class="panel stack" role="status">
      <h2>${valid ? 'Take a moment' : 'Let’s look closer'}</h2><p>${message}</p>
      ${valid ? '' : `<p>${step.hint}</p>`}
      ${!valid && screen === 0 ? `<details><summary>Show Example</summary>${level.example}</details>` : ''}
    </section>
    ${valid ? button(editing ? 'Return to Review' : 'Continue', 'advance', 'primary') : ''}
    ${button(valid ? 'Change answer' : 'Try Again', 'retry', 'secondary')}`
}

function review(values) {
  const statement = level.opening + ', I feel ' + values[1].toLowerCase() +
    ' because I value ' + values[2].toLowerCase() + '. ' + values[3]
  const answers = steps.map(({title}, i) => `<section class="panel compact">
    <div class="row"><h2>${title}</h2>${button('Edit', 'edit', '', i, `aria-label="Edit ${title}"`)}</div>
    <p>${escapeText(values[i])}</p></section>`).join('')
  return `<h1>Review your words</h1><blockquote>${escapeText(statement)}</blockquote>
    <p>After an edit, check how the following steps fit together.</p>${answers}
    <label for="reflection">${guide.reflection} (optional)</label>
    <textarea id="reflection" rows="4"></textarea>
    ${button('Complete Level', 'finish', 'primary')}`
}

function lesson() {
  const {screen, answer, feelings, needs, parts, feedback} = session()
  const header = `<div class="row top"><b>${level.title}</b>${button('Ⅱ Pause', 'pause')}</div>`
  if (screen === 'scene' || screen === 'outcome') return header + scene()
  const values = [level.answers[answer]?.text, list.format(feelings), list.format(needs),
    parts.map(id => level.fragments[id]).join(' ')]
  if (screen === 'review') return header + review(values)

  const step = steps[screen]
  const context = screen === 0 ? level.summary : values.slice(0, screen).map((value, i) =>
    `<p><b>${steps[i].title}</b> ${escapeText(value)}</p>`).join('')
  return header + `<div class="row"><small>Step ${screen + 1} of 4 · ${step.title}</small>
      ${button(screen === 1 ? 'Help' : 'Hint', 'hint')}</div>
    ${progressBar(screen + 1, 4, 'Learning step')}
    <div class="panel compact">${context}</div><h1>${step.question}</h1>
    ${feedback ? feedbackPanel(escapeText(values[screen])) : `<div class="stack" id="choices">${choices()}</div>`}`
}
