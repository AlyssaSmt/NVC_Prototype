# NVC Practice

A mobile-first university prototype for practicing Nonviolent Communication. In **A Shared Kitchen**, learners respond to an everyday conflict, explore feelings and needs, build a request and review their own statement.

## Run locally

Use Node.js 22.12 or newer in the 22.x line, or a newer LTS release with npm. From the project folder run

```sh
npm install
npm run dev
```

Open the local address printed by Vite. In Windows PowerShell, use `npm.cmd` if script execution is restricted. Run `npm run build` for production output in `dist/` and `npm run preview` to serve that build.

## Project map

- `index.html` hosts the React root.
- `src/main.jsx` handles navigation, localStorage, onboarding, library, progress and level selection.
- `src/Lesson.jsx` handles the scenario, four steps, sentence builder, alternative conversation and review.
- `src/ui.jsx` holds shared controls, dialogs and placeholder artwork.
- `src/style.css` contains plain mobile-first CSS.
- `src/content/guide.json` holds shared teaching text, definitions and feedback.
- `src/content/levels.json` contains the playable scenarios.

React runs in the browser with JavaScript and Vite. No account, server-side application or external service is needed.

## Add a scenario

1. Copy the kitchen object into the levels array. Give it a unique, stable id and update the title, category, duration, difficulty, objective, description and summary.
2. Replace the scene captions in `frames` and supply four answers with individual feedback. Mark exactly one with `"observable": true`. Match `example` and the sentence opening to that observation. End the opening before the comma introducing “I feel”.
3. Store the request pieces in correct reading order in `fragments`. The builder puts the last piece first for practice.
4. Provide two dialogue lines in speaker order and an outcome explanation. Update the speaker label and art in JSX when changing settings. Check the shared hints still fit.
5. Test the new level through completion. Every entry counts toward progress. Existing sessions refer to answer and fragment positions, so use a new id for incompatible revisions.

## Replace the placeholders

Place video and caption files in `public/media/`. Pass each local URL from the scenario JSON to the matching AnimationPlaceholder call in Lesson.jsx. Replace the figure and timer in ui.jsx with a native video element using controls, playsInline and a captions track. Use paths such as `/media/kitchen.mp4`. Pause playback when the paused prop becomes true. Keep the written transcript and allow continuing without playback.

## Usability testing and limitations

One English level is playable. Media uses line drawings and timed captions. Playback position resets on exit. Navigation uses React state. Refresh returns onboarded learners to Home, where Continue Learning restores unfinished work.

Progress is local to this browser and origin. The current draft includes ungraded reflection text. Completing a level removes its draft and keeps the completion id. Use fictional details on shared devices. To reset between participants, remove only `nvc.practice.v1` from localStorage in browser developer tools and reload.
