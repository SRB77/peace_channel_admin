import { addDoc, collection, getDocs, serverTimestamp } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, storage, isFirebaseConfigured } from '../config/firebase';

const COLLECTION = 'circulars';
const NOT_CONFIGURED_MSG = 'Firebase is not configured. Add your keys in .env.local.';

function toMillis(value) {
  if (!value) return 0;
  if (typeof value.toMillis === 'function') return value.toMillis();
  if (typeof value.toDate === 'function') return value.toDate().getTime();
  if (value instanceof Date) return value.getTime();
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export async function fetchCirculars() {
  if (!isFirebaseConfigured || !db) return [];
  const snapshot = await getDocs(collection(db, COLLECTION));
  const circulars = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
  return circulars.sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
}

export async function addCircular({ title, file }) {
  if (!isFirebaseConfigured || !db || !storage) {
    throw new Error(NOT_CONFIGURED_MSG);
  }
  const trimmedTitle = (title || '').trim();
  if (!trimmedTitle) {
    throw new Error('Circular title is required.');
  }
  if (!file) {
    throw new Error('Circular file is required.');
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storagePath = `circulars/${Date.now()}_${safeName}`;
  const storageRef = ref(storage, storagePath);

  await uploadBytes(storageRef, file, { contentType: file.type });
  const fileUrl = await getDownloadURL(storageRef);

  const payload = {
    title: trimmedTitle,
    fileUrl,
    fileName: file.name,
    storagePath,
    fileType: file.type,
    createdAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, COLLECTION), payload);
  return {
    id: docRef.id,
    ...payload,
    createdAt: new Date(),
  };
}
