# NVC Practice

A mobile-first university prototype for practicing Nonviolent Communication. In **A Shared Kitchen**, learners respond to an everyday conflict, explore feelings and needs, build a request and review their own statement.

## Start NVC Practice on Windows

You need a web browser such as Edge, Node.js and the project files. You'll need an internet connection for the first setup. You can skip Git and VS Code if you just want to run the app.

### 1. Install Node.js once

1. Open the [official Node.js download page](https://nodejs.org/en/download).
2. Choose the **LTS** release for **Windows** and download the **Windows Installer (.msi)**. Choose **x64** for most Intel or AMD PCs, or **ARM64** for a Windows on Arm device.
3. Run the downloaded installer. Keep the default options, including **npm** and **Add to PATH**. You can skip the optional tools for native modules.
4. Finish the installation. If you already had a terminal or VS Code open, close and reopen it so it can find Node.js.

### 2. Get the project files

If you already have the project folder, skip to step 3.

1. Open [NVC_Prototype on GitHub](https://github.com/AlyssaSmt/NVC_Prototype).
2. Select **Code** → **Download ZIP**.
3. In File Explorer, right-click the downloaded ZIP, choose **Extract All** and select **Extract**.
4. Open the extracted folder. Go inside any nested project folder until you see `package.json`, `package-lock.json`, `index.html` and the `src` folder together.

### 3. Open a terminal in the project folder

In File Explorer, open the folder containing `package.json`. Click the address bar, type `cmd` and press **Enter**. A Command Prompt will open in that folder.

If you already have the project open in VS Code, you can use **Terminal** → **New Terminal** instead. The commands below work in both Command Prompt and PowerShell.

Run each line separately by pressing **Enter** after it.

```powershell
node -v
npm.cmd -v
```

Both commands should print version numbers. If you already have Node.js, use version 22.12 or later in the 22.x line, or a newer LTS release.

### 4. Install the project dependencies

```powershell
npm.cmd ci
```

Wait until the prompt returns. This installs React, Vite and the other packages listed in the project's lockfile into `node_modules`. You only need to repeat this step if the dependencies change or you remove that folder.

### 5. Start the app

```powershell
npm.cmd run dev
```

Keep the terminal open. Find the line labelled **Local** and copy its address into your browser. It's usually [http://localhost:5173/](http://localhost:5173/). If the terminal shows a different port, use the address it prints.

You should see the NVC Practice introduction or, if you've already finished or skipped it, the Home screen.

### Stop and start again

To stop the app, press **Ctrl+C** in the terminal. If asked to terminate the batch job, confirm it. Next time, open a terminal in the same project folder and run only `npm.cmd run dev`. Open the **Local** address again.

### Troubleshooting

| What you see | What to do |
| --- | --- |
| Windows can't find `node` or `npm.cmd` | Reopen the terminal after installation. If that doesn't help, rerun the Node.js installer and check that npm and PATH are enabled. |
| PowerShell says `npm.ps1` cannot be loaded | Use `npm.cmd` exactly as shown above. You can keep your PowerShell settings. |
| npm can't find `package.json` or the lockfile | Run `dir` and check for both files. If they're missing, repeat step 3 in the extracted folder that contains them. |
| The browser can't connect | Check that the terminal is still running Vite and use the exact **Local** address. Opening `index.html` directly won't start the app. |

### Optional production preview

Stop the development server first. Run the following commands in order to build the app into `dist/` and preview it locally.

```powershell
npm.cmd run build
npm.cmd run preview
```

Open the **Local** address printed by the preview command.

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
