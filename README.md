# NVC Practice

A mobile-first university prototype for practicing Nonviolent Communication. Five roommate scenarios start with **A Shared Kitchen**. Learners identify observations, explore feelings and needs, choose a request and optionally save a reflection. Finishing a level unlocks the next one on the Learn map.

[Open NVC Practice on GitHub Pages](https://alyssasmt.github.io/NVC_Prototype/)

## Start locally on Windows

1. Download the [project](https://github.com/AlyssaSmt/NVC_Prototype) with **Code → Download ZIP**, or use an existing checkout.
2. In File Explorer, right-click the ZIP and choose **Extract All**. Open the folder containing `index.html`, `assets`, `css` and `js`.
3. Double-click `index.html` to open it in a current browser. Keep the folders together. No install, server, terminal or build is required.

The introduction appears on first use. Finish or skip it to reach Home. On later visits, **Continue Learning** resumes the last unfinished lesson. If styling or drawings are missing, check that you extracted the whole folder.

## Project map

HTML5, plain CSS and vanilla JavaScript run entirely in the browser. The deferred scripts load in the order listed in `index.html`. The two content files use JavaScript constants so opening a local file does not require fetching JSON.

- `index.html` provides the app, main screen, navigation and dialog.
- `css/style.css` contains the mobile-first pastel blue layout.
- `js/app.js` defines screens, event handlers, library search, settings and progress.
- `js/navigation.js` handles screen changes, accessible dialogs and reusable controls.
- `js/levels.js` runs lessons, feedback, timed captions, request editing and review.
- `js/storage.js` reads and writes local browser data.
- `js/journal.js` keeps journal entries and drafts.
- `js/content/guide.js` holds shared teaching text, definitions and feedback.
- `js/content/levels.js` contains the scenarios.
- `assets/images/` contains the scenario and character illustrations.

## Publish with GitHub Pages

Push the static files to `main`. In the repository, open **Settings → Pages → Build and deployment**. Select **Deploy from a branch**, choose **main** and **/ (root)**, then **Save**. Keep the empty `.nojekyll` file. After the Pages deployment finishes, open the link above, start a lesson and refresh. Navigation keeps the same URL on every screen.

## Add a scenario

1. Copy the kitchen object into the array in `js/content/levels.js`. Separate objects with a comma. Give the new object a unique, stable id and update the title, category, duration, difficulty, objective, description and summary.
2. Add captions to `frames` and choose the name of an SVG in `assets/images` for `art`, without the extension. Write four observation answers with individual feedback. Mark exactly one with `"observable": true`. Match `example` to it and make sure it reads naturally after “When”.
3. Write four entries in `requests` with individual feedback. Mark exactly one with `"suitable": true`. Offer a specific action and allow disagreement.
4. Provide two dialogue lines in speaker order and an outcome explanation for the optional conversation on the reflection screen. Check that the shared hints fit.
5. Append new scenarios in unlock order and test through completion. Keep ids and option positions stable for existing saves. For incompatible revisions, migrate saved answers.

## Replace the placeholders

For future video, place media and captions under `assets/animations/`. Add relative paths such as `./assets/animations/kitchen.mp4` to the scenario. Replace the figure and timer in `js/levels.js` with a native video element with controls, playsinline and a captions track. Pause playback when the lesson pauses. Keep the transcript and allow continuing without playback.

## Limitations and usability testing

Five English levels are playable. Media uses line drawings and timed captions. Playback position resets on exit. Refresh returns onboarded learners to Home. Progress counts each completed level once.

Browser storage is local to this browser profile and origin. Opening a local file, moving it or switching to the published site can give you a different storage area. Local file storage varies by browser. Private browsing and clearing site data can erase saves. There is no account, sync or backup.

- `nvc.practice.v1` holds onboarding, completed ids and unfinished sessions. Save and continue copies a nonempty reflection to Journal. Skip discards it. Both remove the lesson draft. Older sentence-builder drafts resume with the new request exercise.
- `nvc.practice.journal.v1` holds the separate **Any thoughts?** journal and its draft. Open it from Progress. Entries stay in browser storage and are never sent to GitHub. Other users of the same browser profile and scripts on the same origin can access them. Use fictional details on shared devices.
- `nvc.practice.settings.v1` holds the larger text preference under **Progress → Settings**.

To reset between participants, remove only these three keys from localStorage in browser developer tools and reload. See [AGENTS.md](AGENTS.md) for the verification checklist.
