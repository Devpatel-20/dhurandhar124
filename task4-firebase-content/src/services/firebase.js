/**
 * Firebase configuration for Task 4.
 *
 * HOW TO SET UP:
 * 1. Create a project at https://console.firebase.google.com
 * 2. Enable Firestore Database (start in test mode for dev)
 * 3. Enable Storage
 * 4. Go to Project Settings → General → Your Apps → Web app → SDK config
 * 5. Copy your config values below
 * 6. In Firestore, create a collection called "tiles"
 *    Each document should have these fields:
 *      - title      (string)
 *      - imageUrl   (string)   ← URL from Firebase Storage or external
 *      - description (string)
 *      - likes      (number, default 0)
 *      - type       (string: "image" or "video")
 *      - videoId    (string, only for type="video" — YouTube video ID)
 *      - order      (number, for display sorting)
 */
import { initializeApp, getApps, getApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyAzkVmUuWBrqVKJZf_zN5Lv47ICbrNoNtY",
  authDomain: "stempedia-5ba5a.firebaseapp.com",
  projectId: "stempedia-5ba5a",
  storageBucket: "stempedia-5ba5a.firebasestorage.app",
  messagingSenderId: "862645671811",
  appId: "1:862645671811:web:6f3e54f6feaff81de708b6",
  measurementId: "G-V52MWQH705"
}

// Reuse existing Firebase app on Vite HMR re-execution — prevents the
// "app already exists" error that causes auth/db to silently stay null.
const app = getApps().length ? getApp() : initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const storage = getStorage(app)
export const auth = getAuth(app)
export const firebaseReady = true
