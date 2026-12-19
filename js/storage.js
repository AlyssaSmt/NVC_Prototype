// Keep the original progress key so existing sessions still work on the same origin.
const progressKey = 'nvc.practice.v1'
const journalKey = 'nvc.practice.journal.v1'
const settingsKey = 'nvc.practice.settings.v1'

function warnStorage() {
  document.querySelector('[role="alert"]').hidden = false
}

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    warnStorage()
    return fallback
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    warnStorage()
  }
}

const saved = readStorage(progressKey, {})
const data = Array.isArray(saved.completed) && saved.sessions
  ? saved : { onboarded: false, completed: [], sessions: {} }
const settings = readStorage(settingsKey, { largeText: false })
const journal = readStorage(journalKey, { entries: [], draft: '' })

function saveProgress() {
  writeStorage(progressKey, data)
}
