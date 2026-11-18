import { createContext, useContext, useMemo, useState, ReactNode } from 'react';

type FavValue = {
  ids: string[];
  toggle: (id: string) => void;
  isFav: (id: string) => boolean;
};

const FavouritesContext = createContext<FavValue | null>(null);

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const toggle = (id: string) =>
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const isFav = (id: string) => ids.includes(id);
  const value = useMemo(() => ({ ids, toggle, isFav }), [ids]);
  return <FavouritesContext.Provider value={value}>{children}</FavouritesContext.Provider>;
}

export function useFavourites() {
  const ctx = useContext(FavouritesContext);
  if (!ctx) throw new Error('useFavourites FavouritesProvider ішінде қолданылуы керек');
  return ctx;
}
