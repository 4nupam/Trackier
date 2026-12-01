import { useCallback, useState, type ReactNode } from 'react';
import { DemoModal } from '@/components/shared/DemoModal';
import { DemoContext } from './demoContext';

export function DemoProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [contextTopic, setContextTopic] = useState<string>('');

  const openDemoModal = useCallback((contextNote = '') => {
    setContextTopic(contextNote);
    setIsOpen(true);
  }, []);

  const closeDemoModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <DemoContext.Provider value={{ openDemoModal }}>
      {children}
      <DemoModal isOpen={isOpen} onClose={closeDemoModal} initialTopic={contextTopic} />
    </DemoContext.Provider>
  );
}
