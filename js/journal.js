function journalScreen() {
  const entries = journal.entries.map(entry => `
    <article class="panel stack">
      <small>${new Date(entry.date).toLocaleString()}</small>
      <p class="entry">${escapeText(entry.text)}</p>
    </article>`).join('')
  return `${button('← Back', 'go', '', journalReturn)}
    <h1>Any thoughts?</h1>
    <p>Your journal stays in this browser. Anyone using this browser profile can read it.</p>
    <label for="draft">New entry</label>
    <textarea id="draft" rows="5"></textarea>
    ${button('Add entry', 'addEntry', 'primary', '', journal.draft.trim() ? '' : 'disabled')}
    <h2>Journal entries</h2>${entries || '<p>No entries yet.</p>'}`
}

let journalReturn = 'Progress'
function openJournal() {
  journalReturn = page
  go('Journal')
}

function saveDraft(text) {
  journal.draft = text
  writeStorage(journalKey, journal)
  main.querySelector('[data-action="addEntry"]').disabled = !text.trim()
}

function addEntry() {
  if (!journal.draft.trim()) return
  journal.entries.unshift({ date: Date.now(), text: journal.draft.trim() })
  journal.draft = ''
  writeStorage(journalKey, journal)
  go('Journal')
}
