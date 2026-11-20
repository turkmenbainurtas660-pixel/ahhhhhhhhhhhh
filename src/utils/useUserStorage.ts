import { useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../context/AuthContext';

export function useUserStorage<T>(key: string, initial: T) {
  const { user } = useAuth();
  const storageKey = `${key}:${user?.email ?? 'guest'}`;
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    AsyncStorage.getItem(storageKey).then((raw) => {
      if (!alive) return;
      if (raw) setValue(JSON.parse(raw));
      setReady(true);
    });
    return () => {
      alive = false;
    };
  }, [storageKey]);

  const save = useCallback(
    async (next: T) => {
      setValue(next);
      await AsyncStorage.setItem(storageKey, JSON.stringify(next));
    },
    [storageKey]
  );

  return { value, save, ready };
}