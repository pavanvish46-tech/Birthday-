# A Day for Pankaj Chachu

A responsive React + Vite birthday experience. The site now uses full-screen scene transitions: each button replaces the current scene with an animated next scene (no long scrolling page).

## Run locally

```bash
npm install
npm run dev
```

## Deploy on GitHub Pages

This project uses a relative Vite base (`./`) so it can run from a GitHub Pages repository URL such as `username.github.io/repository/`. Build it with `npm run build`, then publish the generated `dist` folder using GitHub Actions or a Pages deployment workflow.

## Deploy on Netlify

1. Push this folder to a GitHub repository.
2. In Netlify, choose **Add new project → Import an existing project**.
3. Select the repository.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy.

## Included

- All 10 supplied photographs, shown with `object-fit: contain` so full photos remain visible.
- Enlarged photo mats and responsive galleries.
- Full-screen animated scene transitions with Back / Next buttons.
- Hinglish personal note signed by Pawan.
- Interactive cake candles.
- Uploaded Love You Zindagi instrumental at `public/music/birthday-song.mp3`.

## Customise

- Replace images in `public/photos/` using the same filenames, or edit the photo arrays in `src/main.jsx`.
- Edit the Hinglish note in the `letter` scene in `src/main.jsx`.
- Replace the audio file at `public/music/birthday-song.mp3` if needed.

The project ZIP contains source files, not a prebuilt `dist` folder. Netlify should build it using the settings above.
