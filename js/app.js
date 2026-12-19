function stepList() {
  return '<ol>' + guide.steps.map(step =>
    `<li><h2>${step.title}</h2><p>${step.about}</p></li>`).join('') + '</ol>'
}

function onboarding() {
  const basics = page === 'Basics'
  return `<div class="row"><small>Getting started · ${basics ? 1 : 2} of 2</small>
    ${button('Skip', 'onboard')}</div>` +
    (basics ? `<h1>Four steps to connect</h1><p>${guide.intro}</p>${stepList()}`
      : `${illustration('kitchen')}<h1>Practice at your pace</h1><p>${guide.process}</p>`) +
    button('Next', basics ? 'go' : 'onboard', 'primary', 'Practice')
}

function onboard() {
  data.onboarded = true
  saveProgress()
  go('Home')
}

function completedLevels() {
  return levels.filter(item => data.completed.includes(item.id))
}

function progressPanel() {
  const count = completedLevels().length
  return `<section class="panel stack">
    <div class="row"><b>Learning progress</b><b>${Math.round(count / levels.length * 100)}%</b></div>
    ${progressBar(count, levels.length, 'Completed levels')}
    <p>${count} of ${levels.length} playable levels completed</p></section>`
}

function card(item) {
  const status = data.sessions[item.id] ? 'In progress' :
    data.completed.includes(item.id) ? 'Completed' : 'Available'
  return button(`<span class="row"><small>${item.category}</small><span class="badge">${status}</span></span>
    <strong>${item.title} →</strong><span>${item.objective}</span>
    <small>${item.duration} · ${item.difficulty}</small>`, 'open', 'panel level stack', item.id)
}

function recommended() {
  return levels.find(item => item.id === data.last && data.sessions[item.id])
    || levels.find(item => data.sessions[item.id])
    || levels.find(item => !data.completed.includes(item.id)) || levels[0]
}

function home() {
  const item = recommended()
  const resume = data.sessions[item.id]
  return `<h1>Welcome${completedLevels().length || resume ? ' back' : ''}!</h1>
    ${progressPanel()}
    <h2>${resume ? 'Resume your lesson' : 'Recommended lesson'}</h2>
    ${card(item)}
    ${button('Continue Learning', resume ? 'open' : 'go', 'primary', resume ? item.id : 'Learn')}
    <h2>Learning modules</h2>
    ${button(`Everyday conflicts · ${levels.length} ${levels.length === 1 ? 'level' : 'levels'} →`, 'go', 'secondary', 'Learn')}`
}

let searchQuery = ''
function libraryResults() {
  const entries = [{topic: 'NVC basics', about: guide.intro}, ...guide.steps]
  return entries.filter(item => (item.topic + ' ' + item.about).toLowerCase().includes(searchQuery.trim().toLowerCase()))
    .map(item => `<details class="panel compact"><summary>${item.topic}</summary><p>${item.about}</p></details>`).join('')
    || '<p>No matches. Try “needs” or “request”.</p>'
}

function applySettings() {
  document.documentElement.classList.toggle('large', settings.largeText)
}

const screens = {
  Welcome: () => `<header><span class="mark" aria-hidden="true">•••</span>NVC Practice</header>
    ${illustration()}
    <section class="stack welcome"><small>Everyday conversations</small>
      <h1>Find the words<br>to connect.</h1><p>${guide.intro}</p></section>
    ${button('Get Started <span aria-hidden="true">→</span>', 'go', 'primary', 'Basics')}`,
  Basics: onboarding,
  Practice: onboarding,
  Home: home,
  Learn: worldMap,
  Library: () => `<h1>Library</h1>
    <input type="search" placeholder="Search NVC topics" aria-label="Search NVC topics">
    <div class="stack" id="results">${libraryResults()}</div>`,
  Progress: () => `<h1>Your progress</h1>${progressPanel()}
    <h2>Completed levels</h2>
    ${completedLevels().map(card).join('') || '<p>Your finished lessons will appear here.</p>'}
    ${button('Any thoughts? · Journal', 'journal', 'secondary')}
    ${button('Settings', 'go', 'secondary', 'Settings')}
    <h2>The four steps</h2>${stepList()}`,
  Settings: () => `${button('← Back', 'go', '', 'Progress')}<h1>Settings</h1>
    <label class="row panel">Larger text <input type="checkbox" id="large" ${settings.largeText ? 'checked' : ''}></label>`,
  Journal: journalScreen,
  Lesson: lesson
}

// Delegate clicks so controls on newly rendered screens work immediately.
const actions = {
  go, onboard, journal: openJournal, addEntry,
  open: openLevel, start: startLevel, finish: () => finishLevel(true),
  pause: pauseLesson, restart: confirmRestart, close: () => dialog.close(),
  play: togglePlayback, replay: replayScene, hint: showHint,
  advance, back, select: selectAnswer, feedback: showFeedback,
  skip: () => finishLevel(false), edit: changeStep
}

document.addEventListener('click', event => {
  const control = event.target.closest('button[data-action]')
  if (control) actions[control.dataset.action](control.dataset.value)
})

main.addEventListener('input', ({target}) => {
  if (target.type === 'search') {
    searchQuery = target.value
    document.querySelector('#results').innerHTML = libraryResults()
  }
  if (target.id === 'scale') setScale(target)
  if (target.id === 'reflection') updateSession({reflection: target.value})
  if (target.id === 'draft') saveDraft(target.value)
  if (target.id === 'large') {
    settings.largeText = target.checked
    applySettings()
    writeStorage(settingsKey, settings)
  }
})

applySettings()
saveProgress()
go(page)
