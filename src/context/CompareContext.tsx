import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { College } from "@/data/colleges";

type Ctx = {
  selected: College[];
  toggle: (c: College) => void;
  remove: (id: string) => void;
  clear: () => void;
  isSelected: (id: string) => boolean;
};

const CompareContext = createContext<Ctx | null>(null);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<College[]>([]);
  const toggle = useCallback((c: College) => {
    setSelected(prev => {
      if (prev.find(x => x.id === c.id)) return prev.filter(x => x.id !== c.id);
      if (prev.length >= 4) return prev;
      return [...prev, c];
    });
  }, []);
  const remove = useCallback((id: string) => setSelected(prev => prev.filter(x => x.id !== id)), []);
  const clear = useCallback(() => setSelected([]), []);
  const isSelected = useCallback((id: string) => selected.some(x => x.id === id), [selected]);
  return (
    <CompareContext.Provider value={{ selected, toggle, remove, clear, isSelected }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be inside CompareProvider");
  return ctx;
}
