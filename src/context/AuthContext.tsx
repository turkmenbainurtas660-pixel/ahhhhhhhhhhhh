import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type User = { name: string; email: string };
type StoredUser = User & { password: string };

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signUp: (name: string, email: string, password: string) => Promise<string | null>;
  signIn: (email: string, password: string) => Promise<string | null>;
  signOut: () => Promise<void>;
};

const USERS_KEY = 'users';
const SESSION_KEY = 'session';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function readUsers(): Promise<StoredUser[]> {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SESSION_KEY);
        if (raw) setUser(JSON.parse(raw));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const startSession = async (u: User) => {
    setUser(u);
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(u));
  };

  const signUp = async (name: string, email: string, password: string) => {
    const mail = email.trim().toLowerCase();
    const users = await readUsers();
    if (users.some((u) => u.email === mail)) {
      return 'Бұл email бұрын тіркелген';
    }
    users.push({ name: name.trim(), email: mail, password });
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    await startSession({ name: name.trim(), email: mail });
    return null;
  };

  const signIn = async (email: string, password: string) => {
    const mail = email.trim().toLowerCase();
    const users = await readUsers();
    const found = users.find((u) => u.email === mail && u.password === password);
    if (!found) return 'Email немесе құпия сөз қате';
    await startSession({ name: found.name, email: found.email });
    return null;
  };

  const signOut = async () => {
    setUser(null);
    await AsyncStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}