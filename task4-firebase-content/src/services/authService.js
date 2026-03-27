/**
 * authService.js
 * Firebase Authentication helpers — sign up, sign in, sign out.
 * Also manages the Firestore `users` document for role storage.
 */
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { db, auth } from './firebase.js'

// ── Sign Up ───────────────────────────────────────────────────────────────────
/**
 * Creates a new user with email/password, then creates a Firestore
 * user document. New users always get the 'user' role.
 * @param {string} email
 * @param {string} password
 * @param {string} displayName
 * @returns {Promise<import('firebase/auth').UserCredential>}
 */
export async function signUp(email, password, displayName) {
  const credential = await createUserWithEmailAndPassword(auth, email, password)
  // Create user profile in Firestore
  await setDoc(doc(db, 'users', credential.user.uid), {
    uid: credential.user.uid,
    email,
    displayName,
    role: 'user',           // default role — change to 'admin' in Firestore to promote
    createdAt: new Date().toISOString(),
  })
  return credential
}

// ── Sign In ───────────────────────────────────────────────────────────────────
/**
 * Signs in an existing user and returns their Firestore profile
 * (which includes the `role` field).
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{user: object, profile: object}>}
 */
export async function signIn(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password)
  const profile = await getUserProfile(credential.user.uid)
  return { user: credential.user, profile }
}

// ── Sign Out ──────────────────────────────────────────────────────────────────
export async function logOut() {
  await signOut(auth)
}

// ── Get User Profile ──────────────────────────────────────────────────────────
/**
 * Fetches the Firestore user document by UID.
 * Returns null if not found.
 * @param {string} uid
 * @returns {Promise<object|null>}
 */
export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, 'users', uid))
  return snap.exists() ? snap.data() : null
}
