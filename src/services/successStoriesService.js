import { collection, deleteDoc, doc, getDocs } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../config/firebase';

const COLLECTION = 'successStories';
const NOT_CONFIGURED_MSG = 'Firebase is not configured. Add your keys in .env.local.';

function toMillis(value) {
  if (!value) return 0;
  if (typeof value.toMillis === 'function') return value.toMillis();
  if (typeof value.toDate === 'function') return value.toDate().getTime();
  if (value instanceof Date) return value.getTime();
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export async function fetchSuccessStories() {
  if (!isFirebaseConfigured || !db) return [];
  const snapshot = await getDocs(collection(db, COLLECTION));
  const stories = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
  return stories.sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
}

export async function deleteSuccessStory(id) {
  if (!isFirebaseConfigured || !db) {
    throw new Error(NOT_CONFIGURED_MSG);
  }
  await deleteDoc(doc(db, COLLECTION, id));
}
