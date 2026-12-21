import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../config/firebase';

const NOT_CONFIGURED_ERROR =
  'Firebase is not configured. Add your keys in .env.local to sign in.';

/**
 * Fetches an admin profile document from the `admins` Firestore collection.
 * Returns null if Firebase is not configured or the document does not exist.
 */
export async function fetchAdminProfile(uid) {
  if (!isFirebaseConfigured || !db || !uid) {
    return null;
  }

  const adminRef = doc(db, 'admins', uid);
  const snapshot = await getDoc(adminRef);

  if (!snapshot.exists()) {
    return null;
  }

  return { id: snapshot.id, ...snapshot.data() };
}

/**
 * Signs in an admin user with Firebase Email/Password authentication
 * and fetches their profile from Firestore.
 */
export async function loginAdmin(email, password) {
  if (!isFirebaseConfigured || !auth) {
    throw new Error(NOT_CONFIGURED_ERROR);
  }

  const credential = await signInWithEmailAndPassword(
    auth,
    email.trim(),
    password
  );
  const adminProfile = await fetchAdminProfile(credential.user.uid);

  if (adminProfile && adminProfile.active === false) {
    await signOut(auth);
    throw new Error('Your admin account is inactive. Please contact a Super Admin.');
  }

  return {
    user: credential.user,
    adminProfile,
  };
}

/**
 * Signs out the currently authenticated admin user.
 */
export async function logoutAdmin() {
  if (!isFirebaseConfigured || !auth) {
    return;
  }

  await signOut(auth);
}
