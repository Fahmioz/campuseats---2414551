import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore'
import { db } from '../firebase.js'

export function subscribeToVendors(onData, onError) {
  const vendorsQuery = query(collection(db, 'vendors'), where('approved', '==', true))
  return onSnapshot(vendorsQuery, (snapshot) => {
    const vendors = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))
    vendors.sort((a, b) => a.name.localeCompare(b.name))
    onData(vendors)
  }, onError)
}

export function subscribeToMyVendor(uid, onData, onError) {
  const vendorsQuery = query(collection(db, 'vendors'), where('ownerUid', '==', uid))
  return onSnapshot(vendorsQuery, (snapshot) => {
    const vendor = snapshot.docs[0]
    onData(vendor ? { id: vendor.id, ...vendor.data() } : null)
  }, onError)
}

export function subscribeToPendingVendors(onData, onError) {
  const pendingQuery = query(collection(db, 'vendors'), where('approved', '==', false))
  return onSnapshot(pendingQuery, (snapshot) => {
    const vendors = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))
    onData(vendors)
  }, onError)
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(doc(db, 'vendors', vendorId), (snapshot) => {
    onData(snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null)
  }, onError)
}

export function subscribeToMenu(vendorId, category, onData, onError) {
  const menuRef = collection(db, 'vendors', vendorId, 'menu')
  const menuQuery = category ? query(menuRef, where('category', '==', category)) : menuRef

  return onSnapshot(menuQuery, (snapshot) => {
    onData(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })))
  }, onError)
}

export async function seedDemoData(data) {
  const vendors = Array.isArray(data) ? data : data.vendors
  if (!Array.isArray(vendors)) throw new Error('Vendor data must be an array.')

  const batch = writeBatch(db)
  vendors.forEach((vendor) => {
    const { menu, id, ...vendorData } = vendor
    const vendorRef = doc(db, 'vendors', id)
    batch.set(vendorRef, { ...vendorData, approved: true, ownerUid: null })
    if (!Array.isArray(menu)) throw new Error(`Vendor "${id}" has no menu array.`)

    menu.forEach((item) => {
      const { id: itemId, ...itemData } = item
      batch.set(doc(vendorRef, 'menu', itemId), itemData)
    })
  })

  await batch.commit()
  return vendors.length
}

export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, 'vendors'), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  })
}

export async function approveVendor(vendor) {
  const batch = writeBatch(db)
  batch.update(doc(db, 'vendors', vendor.id), { approved: true })
  batch.update(doc(db, 'users', vendor.ownerUid), { role: 'vendor' })
  await batch.commit()
}

export function setVendorOpen(vendorId, isOpen) {
  return updateDoc(doc(db, 'vendors', vendorId), { isOpen })
}

export async function addMenuItem(vendorId, item) {
  const itemRef = doc(collection(db, 'vendors', vendorId, 'menu'))
  await setDoc(itemRef, { ...item, photoUrl: item.photoUrl || null, available: true })
}

export function setItemAvailable(vendorId, itemId, available) {
  return updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { available })
}

export function deleteMenuItem(vendorId, itemId) {
  return deleteDoc(doc(db, 'vendors', vendorId, 'menu', itemId))
}
