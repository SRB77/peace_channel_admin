import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../config/firebase';
import { fetchAdminProfile, loginAdmin, logoutAdmin } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [adminProfile, setAdminProfile] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(isFirebaseConfigured && auth));

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        try {
          const profile = await fetchAdminProfile(firebaseUser.uid);
          setAdminProfile(profile);
        } catch (error) {
          console.error('Failed to fetch admin profile:', error);
          setAdminProfile(null);
        }
      } else {
        setUser(null);
        setAdminProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = useCallback(async (email, password) => {
    const result = await loginAdmin(email, password);
    setUser(result.user);
    setAdminProfile(result.adminProfile);
    return result;
  }, []);

  const logout = useCallback(async () => {
    await logoutAdmin();
    setUser(null);
    setAdminProfile(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      adminProfile,
      loading,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [user, adminProfile, loading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
