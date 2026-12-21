import { collection, doc, getDocs, updateDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../config/firebase';

const COLLECTION = 'users';
const NOT_CONFIGURED_MSG = 'Firebase is not configured. Add your keys in .env.local.';

function toMillis(value) {
  if (!value) return 0;
  if (typeof value.toMillis === 'function') return value.toMillis();
  if (typeof value.toDate === 'function') return value.toDate().getTime();
  if (value instanceof Date) return value.getTime();
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export async function fetchUsers() {
  if (!isFirebaseConfigured || !db) return [];
  const snapshot = await getDocs(collection(db, COLLECTION));
  const users = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
  return users.sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
}

export async function toggleUserStatus(id, currentStatus) {
  if (!isFirebaseConfigured || !db) {
    throw new Error(NOT_CONFIGURED_MSG);
  }
  const nextStatus = currentStatus === 'active' ? 'inactive' : 'active';
  await updateDoc(doc(db, COLLECTION, id), { status: nextStatus });
  return nextStatus;
}

export async function toggleUserStar(id, currentStarred) {
  if (!isFirebaseConfigured || !db) {
    throw new Error(NOT_CONFIGURED_MSG);
  }
  const nextStarred = !currentStarred;
  await updateDoc(doc(db, COLLECTION, id), { starred: nextStarred });
  return nextStarred;
}
