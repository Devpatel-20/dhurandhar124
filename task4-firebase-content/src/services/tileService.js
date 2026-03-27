/**
 * tileService.js
 * All Firestore + Storage interactions for the content system.
 */
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  increment,
  orderBy,
  query,
} from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { db, storage } from './firebase.js'

const TILES_COLLECTION = 'tiles'

// ── Fetch all tiles ──────────────────────────────────────────────────────────
/**
 * Fetches all tile documents from Firestore, ordered by `order` field.
 * @returns {Promise<Array>} Array of tile objects with their document IDs
 */
export async function fetchTiles() {
  if (!db) throw new Error('Firebase not configured. Please fill in your .env file.')
  const q = query(collection(db, TILES_COLLECTION), orderBy('order', 'asc'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data(),
  }))
}

// ── Like a tile ───────────────────────────────────────────────────────────────
/**
 * Atomically increments the `likes` counter of a tile document.
 * Uses Firestore's increment() to avoid race conditions with concurrent likes.
 * @param {string} tileId - Firestore document ID of the tile
 */
export async function likeTile(tileId) {
  const tileRef = doc(db, TILES_COLLECTION, tileId)
  await updateDoc(tileRef, { likes: increment(1) })
}

// ── Upload image to Storage ───────────────────────────────────────────────────
/**
 * Uploads an image file to Firebase Storage under /tiles/<filename>
 * and returns its public download URL.
 * @param {File} file - Image file from file input
 * @returns {Promise<string>} Public download URL
 */
export async function uploadTileImage(file) {
  const storageRef = ref(storage, `tiles/${Date.now()}_${file.name}`)
  await uploadBytes(storageRef, file)
  return getDownloadURL(storageRef)
}

// ── Add a new tile ────────────────────────────────────────────────────────────
/**
 * Adds a new tile document to Firestore.
 * @param {object} tileData - Tile fields: title, imageUrl, description, type, videoId, order
 * @returns {Promise<string>} New document ID
 */
export async function addTile(tileData) {
  const docRef = await addDoc(collection(db, TILES_COLLECTION), {
    ...tileData,
    likes: 0,
    createdAt: new Date().toISOString(),
  })
  return docRef.id
}
