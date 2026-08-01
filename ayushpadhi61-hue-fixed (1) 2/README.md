# ❤️ A Cinematic Love Story — Interactive Website

A premium, award-winning interactive website designed as an emotional digital journey — a gift crafted with love.

## 🌟 Features

- **Animated Night Sky** — Three.js background with stars, shooting stars, moon, particles, and parallax
- **Cinematic Intro** — Typewriter text, particle effects, and dramatic name reveal
- **Password Protection** — Glassmorphism card with shake animation and unlock effects
- **Interactive Timeline** — Scroll-driven animated timeline of your story
- **Polaroid Gallery** — Draggable photos with fullscreen viewer
- **Memory Cards** — 3D tilt effect cards with random memory button
- **Hidden Love Letters** — Click secret icons to reveal handwritten letters
- **Voice Notes Player** — Custom audio player with waveform visualization
- **Netflix-style Video** — Cinematic video section with modal player
- **Quiz Game** — "How Well Do You Know Us?" with progress bar and confetti
- **Live Countdown** — Days/hours/minutes/seconds since your first meeting
- **100 Reasons** — Click-to-reveal numbered reason cards
- **Compliment Generator** — Random compliments with sparkle effects
- **Digital Scrapbook** — Page-flip book with photos, tickets, and quotes
- **Star Constellation** — Interactive sky where each star is a memory
- **Secret Ending** — Gift box → fireworks → animated final letter
- **Background Music** — Floating player with volume control and fade effects
- **Custom Cursor** — Dot + ring with magnetic and hover effects
- **Smooth Scrolling** — Lenis-powered buttery smooth scroll
- **Micro-interactions** — Ripples, glows, tilts, and particles everywhere

## 🚀 Quick Start

1. Clone or download this project
2. Open `index.html` in a browser (or use a local server)
3. That's it! No build tools required.

### Using a local server (recommended):
```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .

# VS Code
# Install "Live Server" extension, right-click index.html → Open with Live Server
```

## 🎨 Customization

**Everything** is customizable through a single file: **`data/config.js`**

### Change Names
```js
names: {
  person1: "Your Name",
  person2: "Their Name",
  nickname: "Their Nickname",
  coupleTag: "Y & T",
},
```

### Change Password
```js
password: {
  correct: "your-secret-password",
  hint: "Your custom hint text 💕",
},
```

### Change First Meeting Date (Countdown)
```js
dates: {
  firstMeeting: "2023-06-15T18:00:00",  // ISO format
},
```

### Replace Timeline Events
```js
timeline: [
  {
    date: "June 15, 2023",
    title: "The Day We Met",
    description: "Your story...",
    photo: "assets/images/timeline-1.jpg",
  },
  // Add more events...
],
```

### Replace Gallery Photos
```js
gallery: [
  {
    src: "assets/images/gallery-1.jpg",
    caption: "Photo description",
    date: "Jul 2023"
  },
  // Add more photos...
],
```

### Replace Love Letters
```js
letters: [
  {
    trigger: "star",        // icon identifier
    icon: "⭐",             // emoji displayed
    title: "Letter Title",
    content: "Your letter text...",
  },
  // Add more letters...
],
```

### Replace Quiz Questions
```js
quiz: {
  questions: [
    {
      question: "Your question?",
      options: ["Option A", "Option B", "Option C", "Option D"],
      correct: 0,  // index of correct answer (0-based)
    },
    // Add more questions...
  ],
},
```

### Replace 100 Reasons
```js
reasons: [
  "Reason 1",
  "Reason 2",
  // ...up to 100
],
```

### Replace Final Letter
```js
ending: {
  letter: [
    "Line 1",
    "Line 2",
    "",  // empty line for spacing
    "Line 3",
    // ...
  ],
  closingMessage: "Your closing message",
},
```

## 📸 Replacing Media Files

### Images
1. Place your photos in `assets/images/`
2. Update the file paths in `data/config.js`
3. Recommended sizes:
   - Timeline photos: 800×400px
   - Gallery photos: 600×400px
   - Memory cards: 500×600px
   - Scrapbook: 600×400px

### Background Music
1. Place your MP3 file in `assets/audio/`
2. Update in config:
```js
music: {
  src: "assets/audio/your-song.mp3",
},
```

### Voice Notes
1. Place MP3 files in `assets/audio/`
2. Update in config:
```js
voiceNotes: [
  { src: "assets/audio/note-1.mp3", title: "Title", duration: "0:30" },
],
```

### Videos
1. Place MP4 files in `assets/video/`
2. Place thumbnail JPGs in `assets/images/`
3. Update in config:
```js
videos: [
  {
    src: "assets/video/our-video.mp4",
    thumbnail: "assets/images/video-thumb.jpg",
    title: "Video Title",
  },
],
```

## 🌐 Deployment

### GitHub Pages
1. Push to a GitHub repository
2. Go to Settings → Pages
3. Select branch (main) and folder (root)
4. Your site will be live at `https://username.github.io/repo-name`

### Netlify
1. Drag and drop the project folder at [netlify.com/drop](https://netlify.com/drop)
2. Or connect your GitHub repo for automatic deploys

### Vercel
1. Import your GitHub repo at [vercel.com](https://vercel.com)
2. No configuration needed — it works out of the box

## 📁 Project Structure

```
/website
├── index.html          ← Main entry point
├── README.md           ← This file
├── /assets
│   ├── /images         ← Your photos
│   ├── /audio          ← Music & voice notes
│   ├── /video          ← Videos
│   └── /lottie         ← Lottie animations (optional)
├── /css
│   ├── base.css        ← Design tokens, reset, typography
│   ├── components.css  ← Reusable UI components
│   ├── sections.css    ← Section-specific styles
│   └── responsive.css  ← Media queries
├── /js
│   ├── app.js          ← Main orchestrator
│   ├── background.js   ← Three.js night sky
│   ├── cursor.js       ← Custom cursor
│   ├── music.js        ← Audio controller
│   ├── transitions.js  ← GSAP transitions
│   ├── landing.js      ← Landing page
│   ├── password.js     ← Password gate
│   ├── intro.js        ← Cinematic intro
│   ├── home.js         ← Hero section
│   ├── timeline.js     ← Timeline
│   ├── gallery.js      ← Photo gallery
│   ├── memories.js     ← Memory cards
│   ├── letters.js      ← Love letters
│   ├── voicenotes.js   ← Voice notes
│   ├── video.js        ← Video section
│   ├── quiz.js         ← Quiz game
│   ├── countdown.js    ← Countdown timer
│   ├── reasons.js      ← 100 reasons
│   ├── compliments.js  ← Compliments
│   ├── scrapbook.js    ← Scrapbook
│   ├── constellation.js ← Star map
│   ├── ending.js       ← Secret ending
│   └── utils.js        ← Shared utilities
└── /data
    └── config.js       ← ⭐ ALL customizable content
```

## 🛠 Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Custom properties, glassmorphism, animations
- **Vanilla JavaScript** — Modular, clean, no frameworks
- **GSAP** — Professional-grade animations
- **Three.js** — 3D animated background
- **Lenis** — Smooth scrolling
- **AOS** — Scroll-triggered reveals

## 💖 Made with Love

This website was designed to feel like an emotional interactive movie — something that leaves the recipient smiling, emotional, and amazed.

---

*"The best things in life aren't things — they're moments."*
