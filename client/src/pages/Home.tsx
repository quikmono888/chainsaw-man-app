import React, { useState, useEffect } from "react";
import { Play, ShieldAlert, MonitorOff, MonitorPlay, Users, Skull, Loader2, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEpisodes } from "@/hooks/use-episodes";
import { useDemons } from "@/hooks/use-demons";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { VideoPlayer } from "@/components/VideoPlayer";
import { InfoPanel } from "@/components/InfoPanel";

export default function Home() {
  const { data: episodes, isLoading: isLoadingEpisodes, error: episodesError } = useEpisodes();
  const { data: demons } = useDemons();
  
  const [activeEpisodeId, setActiveEpisodeId] = useState<number | null>(null);
  const [videoBlocked, setVideoBlocked] = useLocalStorage<boolean>("csm_video_blocked", false);
  const [activePanel, setActivePanel] = useState<'characters' | 'demons' | 'movie' | null>(null);
  const [showMovieTrailer, setShowMovieTrailer] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Movie links
  const movieTrailerUrl = "https://www.youtube.com/embed/KCPT7Dbx_RA";
  const moviePlayerUrl = "https://lpayer.embed4me.com/#6ztak";

  // Set initial active episode when data loads
  useEffect(() => {
    if (episodes && episodes.length > 0 && activeEpisodeId === null) {
      // Find episode 1, or just the first one in the array
      const ep1 = episodes.find(e => e.episodeNumber === 1);
      setActiveEpisodeId(ep1?.id || episodes[0].id);
    }
  }, [episodes, activeEpisodeId]);

  const activeEpisode = episodes?.find(e => e.id === activeEpisodeId);

  // Prepare data for info panel
  const characterItems = activeEpisode?.characters.map(name => ({ name })) || [];
  const demonItems = demons?.map(d => ({ name: d.name, description: d.description || undefined })) || [];

  return (
    <div className="min-h-screen flex flex-col pb-24 relative overflow-hidden">
      {/* Header */}
      <header className="pt-12 pb-8 px-6 text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block"
        >
          <h1 className="text-5xl md:text-7xl font-display text-white neon-text mb-2 drop-shadow-2xl">
            CHAINSAW MAN
          </h1>
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent mb-4 opacity-50" />
          <p className="text-muted-foreground uppercase tracking-[0.2em] text-sm md:text-base">
            Archives des Épisodes
          </p>
        </motion.div>
      </header>

      <main className="flex-1 container mx-auto px-4 md:px-6 max-w-7xl relative z-10 flex flex-col gap-8">
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Left Column: Video & Controls */}
          <div className="flex-1 w-full flex flex-col gap-6">
            
            {/* Video Section */}
            <div className="relative">
              {isLoadingEpisodes ? (
                <div className="w-full aspect-video bg-card border border-border rounded-lg flex items-center justify-center">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                </div>
              ) : episodesError ? (
                <div className="w-full aspect-video bg-card border border-destructive/50 rounded-lg flex flex-col items-center justify-center p-6 text-center">
                  <ShieldAlert className="w-12 h-12 text-destructive mb-4" />
                  <p className="text-foreground">Impossible de charger les épisodes.</p>
                </div>
              ) : activeEpisode ? (
                <VideoPlayer 
                  url={activeEpisode.videoUrl}
                  alternativeUrl={activeEpisode.alternativeUrl}
                  title={`Episode ${activeEpisode.episodeNumber}: ${activeEpisode.title}`}
                  isBlocked={videoBlocked}
                />
              ) : (
                <div className="w-full aspect-video bg-card border border-border rounded-lg flex items-center justify-center text-muted-foreground">
                  Sélectionnez un épisode
                </div>
              )}
            </div>

            {/* Controls below video */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-card/50 p-4 border border-border/50 rounded-lg backdrop-blur-sm">
              <div className="flex-1">
                <h2 className="text-2xl font-display text-white">
                  {activeEpisode ? `ÉPISODE ${activeEpisode.episodeNumber}` : '...'}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {activeEpisode?.title || 'En attente de sélection'}
                </p>
              </div>
              
              <div className="flex gap-4">
                <button
                  onClick={() => setVideoBlocked(!videoBlocked)}
                  className={`flex items-center px-4 py-2 rounded-md font-medium transition-all duration-300 ${
                    videoBlocked 
                      ? 'bg-primary/20 text-primary border border-primary/50 hover:bg-primary/30 neon-box' 
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-transparent'
                  }`}
                >
                  {videoBlocked ? (
                    <>
                      <MonitorPlay className="w-4 h-4 mr-2" />
                      Activer la vidéo
                    </>
                  ) : (
                    <>
                      <MonitorOff className="w-4 h-4 mr-2" />
                      Bloquer la vidéo
                    </>
                  )}
                </button>

                <button
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="flex lg:hidden items-center px-4 py-2 bg-primary text-white rounded-md font-medium transition-all duration-300 neon-box"
                >
                  <Menu className="w-4 h-4 mr-2" />
                  Épisodes
                </button>
              </div>
            </div>
          </div>

          {/* Right Sidebar Desktop */}
          <div className="hidden lg:flex w-80 flex-col gap-4 sticky top-8">
            <div className="flex items-center gap-2 mb-2">
              <Play className="w-5 h-5 text-primary" />
              <h3 className="text-2xl font-display m-0 text-white">ÉPISODES</h3>
            </div>
            
            <div className="bg-card/30 border border-border/50 rounded-lg p-4 backdrop-blur-sm max-h-[calc(100vh-250px)] overflow-y-auto">
              {isLoadingEpisodes ? (
                <div className="space-y-3">
                  {[...Array(12)].map((_, i) => (
                    <div key={i} className="h-12 bg-secondary/50 rounded animate-pulse" />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {episodes?.sort((a, b) => a.episodeNumber - b.episodeNumber).map((ep) => {
                    const isActive = activeEpisodeId === ep.id;
                    return (
                      <button
                        key={ep.id}
                        onClick={() => setActiveEpisodeId(ep.id)}
                        className={`
                          flex items-center justify-between p-3 rounded-md transition-all duration-200 text-left grunge-border
                          ${isActive 
                            ? 'bg-primary/10 border-primary text-white neon-box-active' 
                            : 'bg-secondary/40 border-transparent text-muted-foreground hover:bg-secondary hover:text-white border'
                          }
                        `}
                      >
                        <span className="font-display text-xl leading-none">EP {ep.episodeNumber}</span>
                        {isActive && <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_5px_#ff3b3b]" />}
                      </button>
                    );
                  })}

                  {/* Movie Button Desktop */}
                  <button
                    onClick={() => setActivePanel('movie')}
                    className="flex items-center justify-between p-3 rounded-md transition-all duration-200 text-left grunge-border bg-primary/20 border-primary/50 text-primary hover:bg-primary/30 mt-4"
                  >
                    <span className="font-display text-xl leading-none uppercase">LE FILM</span>
                    <Play className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Floating Sidebar Toggle Button (Desktop) */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 z-40 bg-primary text-white p-3 rounded-full shadow-lg neon-box hover:scale-110 transition-transform"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Mobile/Floating Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-80 bg-card border-l border-border z-50 p-6 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-3xl font-display text-white">ÉPISODES</h3>
                <button onClick={() => setIsSidebarOpen(false)} className="text-muted-foreground hover:text-primary transition-colors">
                  <X className="w-8 h-8" />
                </button>
              </div>

                <div className="flex flex-col gap-2">
                  {episodes?.sort((a, b) => a.episodeNumber - b.episodeNumber).map((ep) => {
                    const isActive = activeEpisodeId === ep.id;
                    return (
                      <button
                        key={ep.id}
                        onClick={() => {
                          setActiveEpisodeId(ep.id);
                          setIsSidebarOpen(false);
                        }}
                        className={`
                          flex items-center justify-between p-4 rounded-md transition-all duration-200 text-left border
                          ${isActive 
                            ? 'bg-primary/10 border-primary text-white neon-box-active shadow-[0_0_15px_rgba(255,59,59,0.2)]' 
                            : 'bg-secondary/40 border-transparent text-muted-foreground hover:bg-secondary hover:text-white'
                          }
                        `}
                      >
                        <span className="font-display text-2xl leading-none">EPISODE {ep.episodeNumber}</span>
                        {isActive && <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
                      </button>
                    );
                  })}

                  {/* Movie Button Mobile */}
                  <button
                    onClick={() => {
                      setActivePanel('movie');
                      setIsSidebarOpen(false);
                    }}
                    className="flex items-center justify-between p-4 rounded-md transition-all duration-200 text-left border bg-primary/20 border-primary/50 text-primary hover:bg-primary/30 mt-4"
                  >
                    <span className="font-display text-2xl leading-none uppercase">LE FILM</span>
                    <Play className="w-4 h-4" />
                  </button>
                </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Footer Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/90 backdrop-blur-md border-t border-border z-30 flex justify-center gap-4">
        <button
          onClick={() => setActivePanel('characters')}
          className="flex items-center px-6 py-3 bg-secondary/80 hover:bg-secondary text-white rounded-md border border-border/50 hover:border-primary/50 transition-all group"
        >
          <Users className="w-5 h-5 mr-2 text-muted-foreground group-hover:text-primary transition-colors" />
          <span className="font-medium">Voir les personnages</span>
        </button>
        
        <button
          onClick={() => setActivePanel('demons')}
          className="flex items-center px-6 py-3 bg-secondary/80 hover:bg-secondary text-white rounded-md border border-border/50 hover:border-destructive/50 transition-all group"
        >
          <Skull className="w-5 h-5 mr-2 text-muted-foreground group-hover:text-destructive transition-colors" />
          <span className="font-medium">Voir les démons</span>
        </button>
      </div>

      {/* Sliding Panels */}
      <InfoPanel 
        type={activePanel === 'movie' ? null : activePanel} 
        onClose={() => setActivePanel(null)} 
        title={activePanel === 'characters' ? `Personnages - Ep ${activeEpisode?.episodeNumber}` : 'Encyclopédie des Démons'}
        items={activePanel === 'characters' ? characterItems : demonItems}
      />

      {/* Movie Modal */}
      <AnimatePresence>
        {activePanel === 'movie' && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setActivePanel(null);
                setShowMovieTrailer(false);
              }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-5xl bg-card border border-primary/30 rounded-xl overflow-hidden shadow-[0_0_100px_rgba(255,59,59,0.3)]"
            >
              <div className="flex items-center justify-between p-6 border-b border-border/50">
                <h3 className="text-3xl font-display text-white uppercase tracking-tighter">
                  CHAINSAW MAN : LE FILM
                </h3>
                <button 
                  onClick={() => {
                    setActivePanel(null);
                    setShowMovieTrailer(false);
                  }}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>
              </div>

              <div className="aspect-video bg-black relative">
                {showMovieTrailer ? (
                  <iframe
                    src={movieTrailerUrl}
                    className="w-full h-full border-0"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                ) : (
                  <iframe
                    src={moviePlayerUrl}
                    className="w-full h-full border-0"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                )}
              </div>

              <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6 bg-secondary/20">
                <div className="flex-1 text-center sm:text-left">
                  <h4 className="text-xl font-bold text-white mb-2">PRÊT POUR LE MASSACRE ?</h4>
                  <p className="text-muted-foreground">Regardez la bande-annonce ou plongez directement dans le film.</p>
                </div>
                
                <div className="flex gap-4">
                  <button
                    onClick={() => setShowMovieTrailer(!showMovieTrailer)}
                    className="px-6 py-3 bg-secondary hover:bg-secondary/80 text-white rounded-md font-bold transition-all border border-border/50"
                  >
                    {showMovieTrailer ? "VOIR LE FILM" : "BANDE-ANNONCE"}
                  </button>
                  {!showMovieTrailer && (
                    <button
                      onClick={() => {
                        window.open(moviePlayerUrl, '_blank');
                      }}
                      className="px-6 py-3 bg-primary text-white rounded-md font-bold transition-all neon-box"
                    >
                      LIEN EXTERNE
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
