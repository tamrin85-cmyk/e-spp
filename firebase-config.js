// firebase-config.js (Firebase Modular SDK v10+)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore, collection, doc, getDocs, getDoc,
  setDoc, addDoc, updateDoc, deleteDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// Ganti nilai di bawah dengan konfigurasi dari Firebase Console > Project Settings
export const firebaseConfig = {
  apiKey: "AIzaSyBLp2Mct2IvXs3gM0xGs4t78UQ-UCXFAI4",
  authDomain: "e-spp-643d4.firebaseapp.com",
  projectId: "e-spp-643d4",
  storageBucket: "e-spp-643d4.firebasestorage.app",
  messagingSenderId: "194380849174",
  appId: "1:194380849174:web:19caa8edc54a6e7c43d537"
};

export const isFirebaseConfigured = () =>
  firebaseConfig.apiKey &&
  !firebaseConfig.apiKey.startsWith("GANTI_DENGAN");

let app = null;
let auth = null;
let db = null;

if (isFirebaseConfigured()) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

export { auth, db };

export const loginAdmin = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

export const logoutAdmin = () => signOut(auth);

export const watchAuth = (callback) => onAuthStateChanged(auth, callback);

export async function getAllDocs(colName) {
  const snap = await getDocs(collection(db, colName));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function addDocument(colName, data) {
  return await addDoc(collection(db, colName), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}

export async function setDocument(colName, id, data) {
  return await setDoc(doc(db, colName, id), {
    ...data,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

export async function updateDocument(colName, id, data) {
  return await updateDoc(doc(db, colName, id), {
    ...data,
    updatedAt: serverTimestamp()
  });
}

export async function deleteDocument(colName, id) {
  return await deleteDoc(doc(db, colName, id));
}

export async function getSettings() {
  const snap = await getDoc(doc(db, "settings", "general"));
  return snap.exists() ? snap.data() : null;
}

export async function saveSettings(data) {
  return await setDoc(doc(db, "settings", "general"), {
    ...data,
    updatedAt: serverTimestamp()
  }, { merge: true });
}
