import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { TeacherSupportContext } from '@/lib/whatsapp';

interface WhatsAppSupportContextValue {
  context: TeacherSupportContext;
  setContext: (next: TeacherSupportContext) => void;
  clearContext: () => void;
}

const WhatsAppSupportContext = createContext<WhatsAppSupportContextValue>({
  context: {},
  setContext: () => {},
  clearContext: () => {},
});

export function WhatsAppSupportProvider({ children }: { children: ReactNode }) {
  const [context, setContextState] = useState<TeacherSupportContext>({});

  const setContext = useCallback((next: TeacherSupportContext) => {
    setContextState(next);
  }, []);

  const clearContext = useCallback(() => {
    setContextState({});
  }, []);

  const value = useMemo(
    () => ({ context, setContext, clearContext }),
    [context, setContext, clearContext],
  );

  return (
    <WhatsAppSupportContext.Provider value={value}>{children}</WhatsAppSupportContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWhatsAppSupportContext(): TeacherSupportContext {
  return useContext(WhatsAppSupportContext).context;
}

/**
 * Registers the active course/lesson/exercise context so the floating WhatsApp
 * teacher-support button automatically pre-fills the student's current study topic.
 */
// eslint-disable-next-line react-refresh/only-export-components
export function useRegisterWhatsAppSupportContext(
  courseTitle?: string | null,
  lessonTitle?: string | null,
  exerciseTitle?: string | null,
) {
  const { setContext, clearContext } = useContext(WhatsAppSupportContext);

  useEffect(() => {
    if (courseTitle || lessonTitle || exerciseTitle) {
      setContext({ courseTitle, lessonTitle, exerciseTitle });
    } else {
      clearContext();
    }
    return () => {
      clearContext();
    };
  }, [courseTitle, lessonTitle, exerciseTitle, setContext, clearContext]);
}
