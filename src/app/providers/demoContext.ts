import { createContext, useContext } from 'react';

export interface DemoContextValue {
  openDemoModal: (contextNote?: string) => void;
}

export const DemoContext = createContext<DemoContextValue | null>(null);

export function useDemoModal(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error('useDemoModal must be used inside DemoProvider');
  }
  return ctx;
}
