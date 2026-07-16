import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged, signOut } from 'firebase/auth';
import { auth, firestore, ensureUserDocument, createOrUpdateUserProfile, getUserRole } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

export interface AppUser {
  uid: string;
  email: string | null;
  name?: string;
  role: 'user' | 'admin' | 'super-admin';
  organizationId?: string;
  emailVerified?: boolean;
}

type AuthContextState = {
  currentUser: AppUser | null;
  rawUser: User | null;
  loading: boolean;
  signOutUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextState | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [rawUser, setRawUser] = useState<User | null>(null);
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setRawUser(user);
      if (!user) {
        setCurrentUser(null);
        setLoading(false);
        return;
      }

      try {
        const userProfile = await createOrUpdateUserProfile(user.uid, user.email, { name: user.displayName || '' });
        const role = await getUserRole(user.uid, user.email);

        setCurrentUser({
          uid: user.uid,
          email: user.email,
          name: user.displayName ?? (userProfile as any).name ?? undefined,
          role: role as 'user' | 'admin' | 'super-admin',
          organizationId: (userProfile as any).organizationId ?? undefined,
          emailVerified: user.emailVerified
        });
      } catch (getUserErr: any) {
        console.error('Firestore user access error:', getUserErr);
        const fallbackRole = user.email === 'moazzamaligujjar5@gmail.com' ? 'super-admin' : 'user';
        setCurrentUser({ uid: user.uid, email: user.email, role: fallbackRole, name: user.displayName ?? undefined, emailVerified: user.emailVerified });
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signOutUser = async () => {
    await signOut(auth);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, rawUser, loading, signOutUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
