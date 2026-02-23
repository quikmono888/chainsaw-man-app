import React, { useState, useEffect, useRef } from "react";
import { AlertTriangle, ExternalLink, Play, MonitorOff, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface VideoPlayerProps {
  url: string;
  alternativeUrl?: string | null;
  title: string;
  isBlocked: boolean;
}

export function VideoPlayer({ url, alternativeUrl, title, isBlocked }: VideoPlayerProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [useAlt, setUseAlt] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const currentUrl = useAlt && alternativeUrl ? alternativeUrl : url;

  // Reset state when url changes
  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
    setUseAlt(false);
  }, [url]);

  // Heuristic for iframe load failure (CORS/X-Frame-Options)
  useEffect(() => {
    if (isBlocked || !currentUrl) return;

    const timer = setTimeout(() => {
      if (isLoading) {
        // If it's still "loading" after 10s, it might have failed silently
        // We don't force an error, but we could. For now, we rely on user manually clicking fallback.
        console.warn("Video is taking a long time to load. Might be blocked.");
      }
    }, 10000);

    return () => clearTimeout(timer);
  }, [isLoading, currentUrl, isBlocked]);

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const handleIframeError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  if (isBlocked) {
    return (
      <div className="w-full aspect-video bg-card/50 border border-border rounded-lg flex flex-col items-center justify-center text-muted-foreground p-6 neon-box">
        <MonitorOff className="w-16 h-16 mb-4 opacity-50" />
        <h3 className="text-2xl font-display text-foreground">Vidéo Bloquée</h3>
        <p className="text-center max-w-md mt-2">
          Le lecteur vidéo est actuellement désactivé. Utilisez le bouton ci-dessous pour le réactiver.
        </p>
      </div>
    );
  }

  if (!currentUrl) {
    return (
      <div className="w-full aspect-video bg-card border border-border rounded-lg flex flex-col items-center justify-center p-6">
        <AlertTriangle className="w-12 h-12 text-destructive mb-4" />
        <p className="text-lg text-muted-foreground">Aucune source vidéo disponible pour cet épisode.</p>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden border-2 border-border focus-within:border-primary transition-colors duration-300 shadow-xl shadow-black/50 group" style={{ height: "calc(100vh - 250px)", minHeight: "500px" }}>
      
      <AnimatePresence>
        {isLoading && !hasError && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-card"
          >
            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
            <p className="text-primary font-display text-xl tracking-widest animate-pulse">CHARGEMENT...</p>
          </motion.div>
        )}
      </AnimatePresence>

      {hasError ? (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-card p-6 text-center border border-destructive/50">
          <AlertTriangle className="w-16 h-16 text-destructive mb-4 drop-shadow-[0_0_8px_rgba(255,0,0,0.8)]" />
          <h3 className="text-3xl font-display text-foreground mb-2">Erreur de lecture</h3>
          <p className="text-muted-foreground mb-6 max-w-lg">
            Le lecteur n'a pas pu charger la vidéo. Cela peut être dû à des restrictions du navigateur ou à un lien mort.
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <button 
              onClick={() => {
                setIsLoading(true);
                setHasError(false);
              }}
              className="flex items-center px-6 py-3 bg-primary text-primary-foreground rounded font-medium hover:bg-primary/90 transition-colors neon-box"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Réessayer
            </button>
          </div>
        </div>
      ) : (
        <iframe
          ref={iframeRef}
          src={currentUrl}
          title={title}
          className="absolute inset-0 w-full h-full"
          allowFullScreen
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          onLoad={handleIframeLoad}
          onError={handleIframeError}
        />
      )}
    </div>
  );
}
