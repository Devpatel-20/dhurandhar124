# Stempedia Internship Assignment

> **Full-stack multi-part project** demonstrating React/Redux, Scratch VM extension, and Firebase integration.

---

## Project Structure

```
root/
├── task1-react-redux/       # React + Redux Toolkit input sync app
├── task2-scratch-extension/ # Scratch VM/Blocks extension patches
├── task4-firebase-content/  # Firebase + React content delivery system
└── README.md
```

---

## Task 1 – React + Redux Application

### What it does
A real-time input synchronization app demonstrating Redux Toolkit state management across components.

| Component | Role |
|-----------|------|
| **Component A** | Parent layout — composes B & C, shows live stats |
| **Component B** | Input component — debounced dispatch, char counter, clear buttons |
| **Component C** | Display component — reads Redux state, shows history list |

### Additional Features
- ✅ 300ms debounce (no Redux spam on every keystroke)
- ✅ Character counter with color-coded progress bar (green → yellow → red)
- ✅ Input history with timestamps (newest first)
- ✅ "Clear Input" and "Clear History" buttons
- ✅ Glassmorphism dark UI with purple gradient theme
- ✅ Responsive grid layout (stacks on mobile)
- ✅ Animated entrance effects

### Setup

```bash
cd task1-react-redux
npm install
npm run dev
# → http://localhost:5173
```

### Tech Stack
- React 18 · Vite · Redux Toolkit · React-Redux · TailwindCSS

---

## Task 2 – Scratch Blocks Extension

### What it does
Adds three new operator blocks to Scratch:

| Block | Output | Edge Case |
|-------|--------|-----------|
| `square of [n]` | n² | — |
| `square root of [n]` | √n | Returns `"Invalid Input"` for negative numbers |
| `cube of [n]` | n³ | — (Bonus block) |

### Files Modified
| File | Location in Scratch repo |
|------|--------------------------|
| `patches/operators_blocks.js` | `scratch-blocks/blocks_vertical/operators.js` |
| `patches/scratch3_operators.js` | `scratch-vm/src/blocks/scratch3_operators.js` |

### Setup
See [`task2-scratch-extension/README.md`](task2-scratch-extension/README.md) for full clone + link + run instructions.

### Demo Script
1. Add a variable `num`
2. Use `ask [] and wait` to get user input → set `num`
3. Use `say [join [Square: ] [square of (num)]]`
4. Use `say [join [Sqrt: ] [square root of (num)]]`
5. Use `say [join [Cube: ] [cube of (num)]]`

---

## Task 4 – Firebase + React Content System

### What it does
A dynamic content delivery system with tiles fetched from Firestore.

### Features
- ✅ 6-tile responsive grid (auto-fill, mobile-friendly)
- ✅ Skeleton loading cards during Firestore fetch
- ✅ Error state with retry button
- ✅ Real-time search to filter tiles by title
- ✅ Click tile → opens modal (full image or embedded YouTube player)
- ✅ Like button (atomic Firestore increment, optimistic UI)
- ✅ Dark / Light mode toggle (persisted in localStorage)
- ✅ Admin panel at `/admin` — add tiles + upload images to Firebase Storage
- ✅ Tile 6 = YouTube video with embedded iframe player (no redirect)

### Setup

```bash
cd task4-firebase-content

# 1. Copy and fill in your Firebase credentials
cp .env.example .env
# Edit .env with your Firebase project config

# 2. Install and run
npm install
npm run dev
# → http://localhost:5173
```

### Firebase Setup
1. Create project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable **Firestore Database** (test mode for dev)
3. Enable **Storage**
4. Get Web App SDK config → paste into `.env`
5. Create `tiles` collection in Firestore with documents:

```json
{
  "title": "Sample Tile",
  "description": "A short description",
  "imageUrl": "https://...",
  "type": "image",
  "likes": 0,
  "order": 1
}
```
For video tiles: `"type": "video"`, `"videoId": "dQw4w9WgXcQ"`

### Tech Stack
- React 18 · Vite · Firebase v10 (Firestore + Storage) · React Router v6

---

## Additional Features Implemented

| Feature | Task |
|---------|------|
| Input debounce (300ms) | Task 1 |
| Character counter + progress bar | Task 1 |
| Timestamped input history | Task 1 |
| Glassmorphism dark theme | Task 1 |
| Cube block (bonus) | Task 2 |
| Square root edge case → "Invalid Input" | Task 2 |
| Skeleton loading cards | Task 4 |
| Optimistic like button | Task 4 |
| YouTube embed in modal (no redirect) | Task 4 |
| Dark/light mode toggle + persistence | Task 4 |
| Admin panel with image upload | Task 4 |
| Search filtering | Task 4 |

---

## License
MIT — free to use for educational purposes.
