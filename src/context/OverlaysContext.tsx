import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface OverlaysContextValue {
  lightboxContent: ReactNode | null;
  isLightboxOpen: boolean;
  openLightbox: (content: ReactNode) => void;
  closeLightbox: () => void;
  isResumeOpen: boolean;
  openResume: () => void;
  closeResume: () => void;
}

const OverlaysContext = createContext<OverlaysContextValue | null>(null);

export function OverlaysProvider({ children }: { children: ReactNode }) {
  const [lightboxContent, setLightboxContent] = useState<ReactNode | null>(null);
  const [isResumeOpen, setResumeOpen] = useState(false);

  const openLightbox = useCallback((content: ReactNode) => setLightboxContent(content), []);
  const closeLightbox = useCallback(() => setLightboxContent(null), []);
  const openResume = useCallback(() => setResumeOpen(true), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  const value = useMemo<OverlaysContextValue>(
    () => ({
      lightboxContent,
      isLightboxOpen: lightboxContent !== null,
      openLightbox,
      closeLightbox,
      isResumeOpen,
      openResume,
      closeResume,
    }),
    [lightboxContent, isResumeOpen, openLightbox, closeLightbox, openResume, closeResume],
  );

  return <OverlaysContext.Provider value={value}>{children}</OverlaysContext.Provider>;
}

export function useOverlays() {
  const ctx = useContext(OverlaysContext);
  if (!ctx) throw new Error("useOverlays must be used inside OverlaysProvider");
  return ctx;
}
