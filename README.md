# مغامرات لولو في عالم الطبيعة | Lulu's Adventures in Nature

Interactive, audio-guided educational HTML5 game for children aged **5–6 years old**, designed without reading requirements.

## Project Structure

```
lulu-nature-adventure/
├── index.html
├── manifest.json
├── capacitor.config.json
├── package.json
├── css/
│   ├── styles.css
│   ├── animations.css
│   └── scenes.css
├── js/
│   ├── audio-manifest.js
│   ├── audio.js
│   ├── assets-svg.js
│   ├── state.js
│   ├── demo-hand.js
│   ├── app.js
│   └── scenes/
│       ├── welcome.js
│       ├── map.js
│       ├── recycling.js
│       ├── choice-engine.js
│       ├── garden.js
│       ├── ocean.js
│       ├── city.js
│       └── reward.js
└── assets/
    ├── icons/app-icon.svg
    └── audio/README.md
```

## How to Run & Preview Locally

1. **Direct Browser Open**: Double-click `index.html` to open directly in Chrome, Edge, or Safari (all scripts and vector graphics work locally without external dependencies).
2. **Local Web Server** (recommended for PWA/Capacitor testing):
   - With VS Code **Live Server**, or
   - With Python: `python -m http.server 8080` inside `lulu-nature-adventure/`, then visit `http://localhost:8080`.

## Packaging as an Android APK (Capacitor)

1. Install Node.js (LTS) and Android Studio.
2. Copy the `lulu-nature-adventure` folder (or run inside it):
   ```bash
   npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap add android
   npx cap sync android
   npx cap open android
   ```
3. In Android Studio, click **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
