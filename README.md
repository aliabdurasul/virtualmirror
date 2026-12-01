# 🪞 Virtual Mirror

A beginner-friendly, browser-based **virtual mirror** web app. It shows your webcam feed mirrored horizontally (just like a real mirror) and lets you apply fun real-time filters — grayscale, sepia, invert, blur, brightness, contrast, and saturate. You can also take snapshots and save them to a small gallery.

No build step, no install — just open `index.html` in a modern browser.

## Features

- 📷 Live webcam mirror feed (front-facing camera by default)
- 🎨 Real-time CSS filter effects
- 📸 Snapshot capture with a gallery
- ⛶ Fullscreen mode
- 📱 Responsive layout (works on desktop and mobile)
- 🔒 All processing happens locally in your browser — no images are uploaded anywhere

## Project structure

```
virtualmirror/
├── index.html    # Page layout
├── style.css     # Styling
├── script.js     # Camera, effects, and snapshot logic
└── README.md     # This file
```

## How to run

1. Clone or download this repository.
2. Open `index.html` in your browser (double-click the file, or use a local server).
3. Allow camera access when prompted.

> **Tip:** Browsers block camera access on `file://` pages in some cases. If the camera doesn't start, run a simple local server instead.  
> With Python: `python -m http.server` then visit `http://localhost:8000`  
> With Node.js: `npx serve` or `npx http-server`

## How it works

- `script.js` asks for webcam access via `navigator.mediaDevices.getUserMedia`.
- Each video frame is drawn onto a `<canvas>` inside `requestAnimationFrame`, with a horizontal flip (`scaleX(-1)`) so it looks like a mirror.
- The selected effect is applied using the canvas `filter` property before drawing.
- Snapshots are captured with `canvas.toDataURL()` and stored in memory as data URLs.

## Ideas to extend this project

- Add more effects (edge detection, pixelate, color tints)
- Save snapshots to your device (download as PNG)
- Switch between front and back cameras
- Add a "selfie timer" (3-2-1 countdown before snapshot)
- Record short video clips
- Add face detection with a library like `face-api.js` or `mediapipe`

## License

MIT — feel free to use this as a starting point for your own projects.

---

Enjoy building! 🚀
