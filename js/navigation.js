const main = document.querySelector('main')
const nav = document.querySelector('nav')
const dialog = document.querySelector('dialog')
let page = data.onboarded ? 'Home' : 'Welcome'
let level = levels.find(item => item.id === data.last) || levels[0]

const icons = {
  Home: 'M3 10 12 3 21 10V21H15V14H9V21H3Z',
  Learn: 'M3 4Q8 3 12 6Q16 3 21 4V20Q16 19 12 21Q8 19 3 20ZM12 6V21',
  Library: 'M4 4V20M9 4V20M14 5L20 20',
  Progress: 'M5 20V14M12 20V8M19 20V4'
}

// Only use trusted interface markup as button labels. Escape user text first.
function escapeText(value) {
  const span = document.createElement('span')
  span.textContent = value
  return span.innerHTML
}

function button(label, action, style = '', value = '', attributes = '') {
  return `<button class="${style}" data-action="${action}" data-value="${value}" ${attributes}>${label}</button>`
}

function progressBar(value, max, label) {
  return `<progress aria-label="${label}" value="${value}" max="${max}"></progress>`
}

function illustration(name = 'conversation') {
  return `<img class="art" src="./assets/images/${name}.svg" alt="">`
}

function go(destination) {
  if (dialog.open) dialog.close()
  stopPlayback()
  page = destination
  main.classList.toggle('learning', page === 'Lesson')
  main.innerHTML = screens[page]()
  if (page === 'Journal') main.querySelector('#draft').value = journal.draft
  if (page === 'Lesson' && session().screen === 'reflection') {
    main.querySelector('#reflection').value = session().reflection
  }
  if (page === 'Library') main.querySelector('input').value = searchQuery
  nav.hidden = !Object.hasOwn(icons, page)
  nav.innerHTML = nav.hidden ? '' : Object.entries(icons).map(([name, path]) =>
    button(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>${name}`,
      'go', '', name, page === name ? 'aria-current="page"' : '')
  ).join('')
  main.focus({preventScroll: true})
  window.scrollTo(0, 0)
}

function showDialog(title, body, style = '') {
  dialog.className = style
  clearTimeout(playTimer)
  dialog.innerHTML = `<div class="stack"><h2 id="modal-title">${title}</h2>${body}</div>`
  if (!dialog.open) dialog.showModal()
  dialog.querySelector('button').focus()
}

dialog.addEventListener('close', () => {
  if (playing && !dialog.open) scheduleFrame()
})

function pauseLesson() {
  showDialog('Level paused',
    button('Resume Level', 'close', 'primary') +
    button('Save and Exit', 'go', 'secondary', 'Home') +
    button('Restart Level', 'restart'))
}

function confirmRestart() {
  showDialog('Restart this level?',
    '<p>Your current answers and reflection will be cleared.</p>' +
    button('Keep my answers', 'close', 'primary') +
    button('Yes, restart', 'start', 'secondary'))
}
