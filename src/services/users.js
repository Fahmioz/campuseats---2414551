import { doc, getDoc, onSnapshot, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore'
import { db } from '../firebase.js'

export async function ensureUserProfile(user, name) {
  const profileRef = doc(db, 'users', user.uid)
  const profileSnapshot = await getDoc(profileRef)

  if (!profileSnapshot.exists()) {
    await setDoc(profileRef, {
      name: name ?? user.displayName ?? '',
      email: user.email,
      role: 'student',
      createdAt: serverTimestamp(),
    })
  } else if (name && !profileSnapshot.data().name) {
    await updateDoc(profileRef, { name })
  }
}

export function subscribeToProfile(uid, onData, onError) {
  return onSnapshot(doc(db, 'users', uid), (snapshot) => {
    onData(snapshot.exists() ? snapshot.data() : null)
  }, onError)
}
