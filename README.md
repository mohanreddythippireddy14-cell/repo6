# CogAIt classroom simulator

Explore one physics assignment from the perspectives of an administrator, a teacher and a student. Choose **Start guided tour** for contextual prompts or **Explore independently** to navigate on your own.

## Run locally

Open **CogAIt.html** in a modern browser for the standalone experience. To work from source, open **index.html** alongside the JavaScript, CSS and classroom artwork.

With Node.js installed, rebuild and serve the standalone version from the repository root.

```sh
node build.cjs
node preview.cjs
```

Visit [the local preview](http://127.0.0.1:4173/). Stop the server with Ctrl+C. No packages, API keys or backend services are required.

## Try the workflow

1. Sign in with the example institution address and generate a teacher invitation.
2. Register a teacher, create a classroom and join it as a student.
3. Return to the teacher roster and review a generated 25-question draft before publishing.
4. Open the assignment as a student, request hints and submit. Review the analysis and try private practice.
5. Return to class results, simulate peer submissions and prepare a targeted follow-up.

Use **Chapters** to jump to a sample class. The menu includes a reset option that clears simulated progress in the current browser.

## Development

- `app.js` manages classroom state, questions, assessments, analytics and practice.
- `art.js` contains the opening screen, navigation and guided walkthrough.
- `style.css` defines the responsive layout.
- `build.cjs` bundles the interface and artwork into a single HTML file.
- `verify.cjs` runs desktop and mobile-width checks using Microsoft Edge on Windows. Run `node verify.cjs` from the project root.

All accounts and historical results are fictional. AI responses are scripted. Data stays in browser storage and can differ between file and localhost previews. Use fictional names only. Fullscreen and restriction events demonstrate the assessment workflow without providing secure proctoring.
