import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  auth, 
  db, 
  rtdb,
  googleProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut,
  onAuthStateChanged,
  doc, 
  getDoc, 
  setDoc, 
  updateDoc,
  ref,
  set,
  onDisconnect
} from '../lib/firebase';
import { UserProfile } from '../types';

interface AuthContextType {
  currentUser: UserProfile | null;
  firebaseUser: any | null;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  registerWithEmail: (email: string, pass: string, name: string, age: number, country: string, interests: string[]) => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (data: Partial<UserProfile>) => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      try {
        setFirebaseUser(fbUser);
        if (fbUser) {
          const userRef = doc(db, 'users', fbUser.uid);
          const userSnap = await getDoc(userRef);
          
          if (userSnap.exists()) {
            const userData = userSnap.data() as UserProfile;
            setCurrentUser(userData);
          } else {
            // Create default profile in Firestore
            const newProfile: UserProfile = {
              uid: fbUser.uid,
              displayName: fbUser.displayName || 'Stranger',
              email: fbUser.email || '',
              avatar: fbUser.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${fbUser.uid}`,
              age: 20,
              gender: 'prefer_not_to_say',
              country: 'Bangladesh',
              interests: ['Chat', 'Music', 'Tech'],
              createdAt: Date.now(),
              isOnline: true,
              isAdmin: fbUser.email?.includes('admin') || false,
              privacy: { showCountry: true, allowFriendRequests: true }
            };
            await setDoc(userRef, newProfile);
            setCurrentUser(newProfile);
          }

          // Setup Realtime Database Presence
          const presenceRef = ref(rtdb, `presence/${fbUser.uid}`);
          const connectedRef = ref(rtdb, '.info/connected');
          import('firebase/database').then(({ onValue }) => {
            onValue(connectedRef, (snap) => {
              if (snap.val() === true) {
                onDisconnect(presenceRef).set({ isOnline: false, lastSeen: Date.now() });
                set(presenceRef, { isOnline: true, lastSeen: Date.now() });
              }
            });
          });

        } else {
          setCurrentUser(null);
        }
      } catch (error) {
        console.error("Auth state change error:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const fbUser = result.user;
      const userRef = doc(db, 'users', fbUser.uid);
      const userSnap = await getDoc(userRef);
      
      if (!userSnap.exists()) {
        const newProfile: UserProfile = {
          uid: fbUser.uid,
          displayName: fbUser.displayName || 'Stranger',
          email: fbUser.email || '',
          avatar: fbUser.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${fbUser.uid}`,
          age: 21,
          gender: 'prefer_not_to_say',
          country: 'Bangladesh',
          interests: ['General'],
          createdAt: Date.now(),
          isOnline: true,
          isAdmin: fbUser.email?.includes('admin') || false,
          privacy: { showCountry: true, allowFriendRequests: true }
        };
        await setDoc(userRef, newProfile);
        setCurrentUser(newProfile);
      } else {
        setCurrentUser(userSnap.data() as UserProfile);
      }
    } catch (error: any) {
      console.error("Google Sign-In Error:", error);
      if (error.code === 'auth/configuration-not-found') {
        throw new Error("Google Sign-In is not enabled in your Firebase Console yet. Please enable Google under Firebase Console -> Authentication -> Sign-in method, or use Email/Password.");
      }
      if (error.code === 'auth/unauthorized-domain') {
        throw new Error("This app's domain is not authorized in your Firebase Console. Please add this domain under Firebase Console -> Authentication -> Settings -> Authorized domains, or use Email/Password.");
      }
      throw new Error(error.message || "Google Sign-In failed.");
    }
  };

  const loginWithEmail = async (email: string, pass: string) => {
    try {
      const res = await signInWithEmailAndPassword(auth, email, pass);
      const userSnap = await getDoc(doc(db, 'users', res.user.uid));
      if (userSnap.exists()) {
        setCurrentUser(userSnap.data() as UserProfile);
      }
    } catch (error: any) {
      console.error("Email Login Error:", error);
      throw new Error(error.message || "Invalid email or password.");
    }
  };

  const registerWithEmail = async (email: string, pass: string, name: string, age: number, country: string, interests: string[]) => {
    if (age < 18) {
      throw new Error("You must be at least 18 years old to use PODA AI CHAT.");
    }
    try {
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      const newUser: UserProfile = {
        uid: res.user.uid,
        displayName: name,
        email,
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${res.user.uid}`,
        age,
        gender: 'prefer_not_to_say',
        country,
        interests,
        createdAt: Date.now(),
        isOnline: true,
        isAdmin: email.includes('admin'),
        privacy: { showCountry: true, allowFriendRequests: true }
      };
      await setDoc(doc(db, 'users', res.user.uid), newUser);
      setCurrentUser(newUser);
    } catch (error: any) {
      console.error("Registration Error:", error);
      throw new Error(error.message || "Registration failed.");
    }
  };

  const logout = async () => {
    try {
      if (currentUser) {
        const presenceRef = ref(rtdb, `presence/${currentUser.uid}`);
        await set(presenceRef, { isOnline: false, lastSeen: Date.now() });
      }
      await firebaseSignOut(auth);
      setCurrentUser(null);
      setFirebaseUser(null);
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  const updateUserProfile = async (data: Partial<UserProfile>) => {
    if (!currentUser) return;
    try {
      const updated = { ...currentUser, ...data };
      setCurrentUser(updated);
      const userRef = doc(db, 'users', currentUser.uid);
      await updateDoc(userRef, data);
    } catch (error) {
      console.error("Update profile error:", error);
    }
  };

  const deleteAccount = async () => {
    if (!currentUser) return;
    try {
      const userRef = doc(db, 'users', currentUser.uid);
      await updateDoc(userRef, { isBanned: true });
      await firebaseSignOut(auth);
      setCurrentUser(null);
    } catch (error) {
      console.error("Delete account error:", error);
    }
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      firebaseUser,
      loading,
      loginWithGoogle,
      loginWithEmail,
      registerWithEmail,
      logout,
      updateUserProfile,
      deleteAccount
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
