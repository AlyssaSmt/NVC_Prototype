const steps = guide.steps
const list = new Intl.ListFormat('en')
const sequence = ['scene', 'observation', 'scale', 'feelings', 'needs', 'summary', 'request', 'reflection']
const stages = ['Scenario', 'Observation', 'Feeling', 'Need', 'Request']
const stageNumbers = [0, 1, 2, 2, 3, 4, 4, 4]

function session() {
  return data.sessions[level.id]
}

function stageIndex() {
  return stageNumbers[sequence.indexOf(session().screen)]
}

function unlocked(index) {
  return index === 0 || data.completed.includes(levels[index - 1].id) ||
    data.completed.includes(levels[index].id) || Boolean(data.sessions[levels[index].id])
}

function animal(name) {
  return `<img class="${name}" src="./assets/images/${name}.svg" alt="${name}">`
}

function mapNode(item, index) {
  const locked = !unlocked(index)
  const done = data.completed.includes(item.id)
  const active = recommended() === item && (!done || data.sessions[item.id])
  const status = locked ? 'Locked' : data.sessions[item.id] ? 'Resume' : done ? 'Completed' : 'Available'
  const state = locked ? 'locked' : done ? 'done' : 'available'
  const path = index ? '<svg class="trail" viewBox="0 0 200 140" preserveAspectRatio="none" aria-hidden="true"><path d="M0 140 C120 140 80 0 200 0"/></svg>' : ''
  return `<div class="stop">${path}
    ${button(`<strong>${index + 1}</strong><span>${item.title}</span><small>${done ? '✓ ' : ''}${status}</small>`,
      'open', 'node ' + state, item.id, locked ? 'disabled' : active ? 'aria-current="step"' : '')}
  </div>`
}

let completedNotice = ''
function worldMap() {
  const next = recommended()
  const number = levels.indexOf(next) + 1
  const prompt = data.sessions[next.id] ? `Let’s resume Level ${number}!` :
    completedLevels().length === levels.length ? 'All levels complete! Pick one to practice again.' :
    `Let's start Level ${number} together!`
  const notice = completedNotice
  completedNotice = ''
  return `<small>Everyday conflicts</small><h1>Choose a level</h1>
    <div class="map">
      <div class="route">${levels.map(mapNode).join('')}</div>
      <div class="greeting">${animal('jackal')}<div class="bubble" role="status">${notice}${prompt}</div>${animal('giraffe')}</div>
    </div>`
}

function openLevel(id) {
  const index = levels.findIndex(item => item.id === id)
  if (index < 0 || !unlocked(index)) return
  level = levels[index]
  if (!session()) return startLevel()
  data.last = id
  // Earlier drafts used numbered steps and a sentence builder.
  const draft = session()
  if (!draft.version) {
    const oldScreens = ['observation', 'feelings', 'needs', 'summary']
    draft.screen = oldScreens[draft.screen] || (draft.screen === 'scene' ? 'scene' : 'request')
    draft.scale = 2
    draft.request = null
    draft.version = 2
  }
  saveProgress()
  go('Lesson')
}

function startLevel() {
  data.last = level.id
  data.sessions[level.id] = {
    version: 2, id: level.id, screen: 'scene', answer: null, scale: 2,
    feelings: [], needs: [], request: null, reflection: ''
  }
  saveProgress()
  go('Lesson')
}

function updateSession(patch) {
  Object.assign(session(), patch)
  saveProgress()
}

function finishLevel(save) {
  if (save && session().reflection.trim()) saveEntry(session().reflection)
  delete data.sessions[level.id]
  if (!data.completed.includes(level.id)) data.completed.push(level.id)
  completedNotice = `Level ${levels.indexOf(level) + 1} complete! `
  saveProgress()
  go('Learn')
}

function changeStep(screen) {
  updateSession({screen})
  go('Lesson')
}

function back() {
  const index = sequence.indexOf(session().screen)
  if (!index) go('Learn')
  else changeStep(sequence[index - 1])
}

function advance() {
  changeStep(sequence[sequence.indexOf(session().screen) + 1])
}

function segmentHeader() {
  const current = stageIndex()
  const bars = stages.map((_, i) => `<span class="${i <= current ? 'filled' : ''}"></span>`).join('')
  return `<div class="lesson-top"><span>Level ${levels.indexOf(level) + 1}</span>
    <div class="segments" role="img" aria-label="Step ${current + 1} of 5 · ${stages[current]}">${bars}</div>
    ${button('Ⅱ', 'pause', 'pause', '', 'aria-label="Pause level"')}</div>`
}

function arrow(action, label, disabled = false) {
  return button(action === 'back' ? '←' : '→', action, 'circle', '',
    `aria-label="${label}" ${disabled ? 'disabled' : ''}`)
}

function controls(action = 'advance', disabled = false) {
  return `<footer>${arrow('back', 'Back')}${arrow(action, action === 'feedback' ? 'Check answer' : 'Next', disabled)}</footer>`
}

function heading(title, subtitle = '') {
  return `<div class="heading"><h1>${title}</h1>${subtitle ? `<p>${subtitle}</p>` : ''}</div>`
}

function player() {
  return `<figure>
    <small>Animation placeholder</small>
    ${illustration(level.art)}
    ${button('▶', 'play', 'circle play', '', 'aria-label="Play"')}
    <figcaption aria-live="polite">${session().screen === 'scene' ? level.summary : frames()[0]}</figcaption>
    ${progressBar(1, frames().length, 'Scene')}
  </figure>`
}

function scene() {
  return heading('What happened?') + player() +
    `<details><summary>Transcript</summary><p>${level.description}</p>
      <p>${level.frames.join(' ')}</p><p>${level.objective}</p></details>
    <footer>${button('↺', 'replay', 'circle', '', 'aria-label="Replay"')}${arrow('advance', 'Next')}</footer>`
}

function question() {
  return session().screen === 'observation'
    ? {key: 'answer', options: level.answers, subtitle: 'Pick one answer'}
    : {key: 'request', options: level.requests, subtitle: 'What could you ask?'}
}

function answerCards() {
  const {key, options, subtitle} = question()
  const cards = options.map(({text}, i) =>
    button(`<b>${'ABCD'[i]}</b><span>${text}</span>`, 'select', 'answer', i,
      `aria-pressed="${session()[key] === i}"`)).join('')
  return heading(stages[stageIndex()], subtitle) +
    `<div class="answers">${cards}</div>` + controls('feedback', session()[key] === null)
}

function showFeedback() {
  const {key, options} = question()
  const choice = options[session()[key]]
  const valid = choice.observable || choice.suitable
  const note = key === 'request' ? `<p>${guide.requestNote}</p>` :
    valid ? '' : `<details><summary>Show Example</summary>${level.example}</details>`
  showDialog(valid ? 'Nicely done!' : 'Let’s look closer',
    `<p>${choice.feedback}</p>${note}
    <div class="row">${button(valid ? 'Change answer' : 'Try again', 'close', 'secondary')}
      ${valid ? arrow('advance', 'Continue') : ''}</div>`, 'coach')
  dialog.insertAdjacentHTML('beforeend', animal('giraffe'))
}

function emotionalScale() {
  const value = session().scale
  return heading('Feeling', 'How do you feel?') +
    `<div class="scale">
      <output for="scale">${guide.scales[value]}</output>
      <input id="scale" type="range" min="0" max="4" step="1" value="${value}"
        aria-label="How do you feel?" aria-valuetext="${guide.scales[value]}">
      <div class="row"><small>Unpleasant</small><small>Pleasant</small></div>
    </div>` + controls()
}

function setScale(input) {
  const scale = Number(input.value)
  updateSession({scale})
  input.setAttribute('aria-valuetext', guide.scales[scale])
  main.querySelector('output').textContent = guide.scales[scale]
}

function chips() {
  const {screen, scale, feelings} = session()
  const feeling = screen === 'feelings'
  const options = Object.keys(steps[stageIndex() - 1].options)
  const suggested = feeling ? guide.feelingOrder[scale] : feelings.map(item => guide.needSuggestions[item])
  const ordered = [...new Set([...suggested.filter(item => options.includes(item)), ...options])]
  const buttons = ordered.map(item => button(item, 'select', 'chip', options.indexOf(item),
    `aria-pressed="${session()[screen].includes(item)}"`)).join('')
  return heading(stages[stageIndex()], `Pick one or more ${screen} that fit`) +
    `<section class="stack"><h2>${feeling ? 'I feel' : 'I need'}</h2>
      <div class="chips">${buttons}</div></section>` + controls('advance', !session()[screen].length)
}

function selectAnswer(value) {
  const {screen} = session()
  const multi = screen === 'feelings' || screen === 'needs'
  const key = multi ? screen : question().key
  const index = Number(value)
  let next = index
  if (multi) {
    const item = Object.keys(steps[stageIndex() - 1].options)[index]
    const current = session()[key]
    next = current.includes(item) ? current.filter(x => x !== item) : [...current, item]
  }
  updateSession({[key]: next})
  for (const control of main.querySelectorAll('[data-action="select"]')) {
    if (control.dataset.value === value || !multi) {
      const pressed = multi ? control.getAttribute('aria-pressed') !== 'true' : control.dataset.value === value
      control.setAttribute('aria-pressed', pressed)
    }
  }
  main.querySelector('footer button:last-child').disabled = multi && !next.length
}

function statement() {
  const {answer, feelings, needs} = session()
  const fact = level.answers[answer].text.replace(/[.!?]$/, '').replace(/^There /, 'there ')
  return `<blockquote>When <mark>${escapeText(fact)}</mark>,<br>
    I feel <mark>${escapeText(list.format(feelings).toLowerCase())}</mark>,<br>
    because I need <mark>${escapeText(list.format(needs).toLowerCase())}</mark>.</blockquote>`
}

function reflection() {
  const edits = ['observation','feelings','needs','request'].map((screen, i) =>
    button('Edit ' + steps[i].title, 'edit', 'secondary', screen)).join('')
  return heading('Any thoughts?') +
    `<label for="reflection">${guide.reflection} (optional)</label>
    <textarea id="reflection" rows="7"></textarea>
    ${button('Save and continue', 'finish', 'primary')}
    ${button('Skip', 'skip')}
    <details><summary>Review your words</summary>${statement()}
      <p>${level.requests[session().request].text}</p><div class="chips">${edits}</div></details>
    <details><summary>One possible conversation</summary>${player()}
      ${button('↺ Replay', 'replay')}<p>${level.dialogue.join(' ')}</p><p>${level.outcome}</p></details>
    <footer>${arrow('back', 'Back')}</footer>`
}

function lesson() {
  const screen = session().screen
  const views = {
    scene, observation: answerCards, scale: emotionalScale, feelings: chips, needs: chips,
    summary: () => heading('Request', 'Read through the summary') + statement() + controls(),
    request: answerCards, reflection
  }
  const help = ['observation','feelings','needs','request'].includes(screen)
    ? button('?', 'hint', 'help', '', 'aria-label="Hint and definitions"') : ''
  return segmentHeader() + help + views[screen]()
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
  const play = main.querySelector('[data-action="play"]')
  play.textContent = playing ? 'Ⅱ' : '▶'
  play.setAttribute('aria-label', playing ? 'Pause' : 'Play')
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

function showHint() {
  const step = steps[stageIndex() - 1]
  const definitions = Object.entries(step.options || {}).map(([name, text]) =>
    `<div><dt>${name}</dt><dd>${text}</dd></div>`).join('')
  showDialog(step.title + ' help', `<p>${step.hint}</p>` +
    (definitions ? `<dl>${definitions}</dl>` : '') + button('Got it', 'close', 'primary'))
}
