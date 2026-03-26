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
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const storage = getStorage(app)
