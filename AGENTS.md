# Working on NVC Practice

## Code and data

- Use React function components, JavaScript, Vite and plain CSS. Prefer small components and descriptive names. Reuse controls from src/ui.jsx.
- Keep scenarios in src/content/levels.json and shared teaching text in guide.json. Maintain stable level ids, answer order and fragment order for saved sessions.
- Keep navigation in React state. Persist onboarding, unfinished sessions and unique completed ids under nvc.practice.v1. Migrate or version incompatible changes.
- Keep learning local. Avoid collecting personal information, external services and unnecessary dependencies.

## Learning experience

- Explain observations using visible or audible facts. Treat feelings and needs as open choices. Allow retries without penalties.
- Preserve other answers on edits and confirm before restarting. Ensure requests allow disagreement.
- Keep layouts grayscale and scrollable. Check 390 × 844 and 320 px wide. Use native buttons, visible keyboard focus, text alternatives and large targets. Support keyboard reordering and Escape in dialogs.

## Verification

Run npm run build after changes. Check onboarding and skip, all feedback branches, multi-selection, request corrections, review edits, pause and refresh, restart confirmation, library search and repeat completion. Confirm completed ids count once. Distinguish automated checks from manual usability tests.
