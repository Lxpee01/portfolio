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
  lightboxOriginId: string | null;
  isLightboxOpen: boolean;
  openLightbox: (content: ReactNode, originId?: string) => void;
  closeLightbox: () => void;
  isResumeOpen: boolean;
  openResume: () => void;
  closeResume: () => void;
}

const OverlaysContext = createContext<OverlaysContextValue | null>(null);

export function OverlaysProvider({ children }: { children: ReactNode }) {
  const [lightboxContent, setLightboxContent] = useState<ReactNode | null>(null);
  const [lightboxOriginId, setLightboxOriginId] = useState<string | null>(null);
  const [isLightboxOpen, setLightboxOpen] = useState(false);
  const [isResumeOpen, setResumeOpen] = useState(false);

  const openLightbox = useCallback((content: ReactNode, originId?: string) => {
    setLightboxContent(content);
    setLightboxOriginId(originId ?? null);
    setLightboxOpen(true);
  }, []);
  const closeLightbox = useCallback(() => setLightboxOpen(false), []);
  const openResume = useCallback(() => setResumeOpen(true), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  const value = useMemo<OverlaysContextValue>(
    () => ({
      lightboxContent,
      lightboxOriginId,
      isLightboxOpen,
      openLightbox,
      closeLightbox,
      isResumeOpen,
      openResume,
      closeResume,
    }),
    [
      lightboxContent,
      lightboxOriginId,
      isLightboxOpen,
      openLightbox,
      closeLightbox,
      isResumeOpen,
      openResume,
      closeResume,
    ],
  );

  return <OverlaysContext.Provider value={value}>{children}</OverlaysContext.Provider>;
}

export function useOverlays() {
  const ctx = useContext(OverlaysContext);
  if (!ctx) throw new Error("useOverlays must be used inside OverlaysProvider");
  return ctx;
}
