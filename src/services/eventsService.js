import { collection, getDocs } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../config/firebase';

const COLLECTION = 'events';

function toDate(value) {
  if (!value) return null;
  if (typeof value.toDate === 'function') return value.toDate();
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function startOfDay(value) {
  const date = toDate(value);
  if (!date) return null;
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function endOfDay(value) {
  const date = toDate(value);
  if (!date) return null;
  const copy = new Date(date);
  copy.setHours(23, 59, 59, 999);
  return copy;
}

export async function fetchEvents(filters = {}) {
  if (!isFirebaseConfigured || !db) return [];

  const { fromDate, toDate: toDateFilter, eventType } = filters || {};
  const snapshot = await getDocs(collection(db, COLLECTION));
  let events = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));

  const hasTypeFilter =
    eventType &&
    eventType !== 'All Events' &&
    String(eventType).toLowerCase() !== 'all';

  if (hasTypeFilter) {
    events = events.filter((event) => event.eventType === eventType);
  }

  const from = startOfDay(fromDate);
  const to = endOfDay(toDateFilter);

  if (from || to) {
    events = events.filter((event) => {
      const eventDate = toDate(event.date || event.createdAt);
      if (!eventDate) return false;
      if (from && eventDate < from) return false;
      if (to && eventDate > to) return false;
      return true;
    });
  }

  return events.sort((a, b) => {
    const aTime = toDate(a.date || a.createdAt)?.getTime() || 0;
    const bTime = toDate(b.date || b.createdAt)?.getTime() || 0;
    return bTime - aTime;
  });
}
