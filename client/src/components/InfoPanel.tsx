import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Users, Skull } from "lucide-react";

type PanelType = 'characters' | 'demons' | null;

interface InfoPanelProps {
  type: PanelType;
  onClose: () => void;
  title: string;
  items: Array<{ name: string; description?: string }>;
}

export function InfoPanel({ type, onClose, title, items }: InfoPanelProps) {
  return (
    <AnimatePresence>
      {type && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Sliding Panel */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-[0_-10px_40px_rgba(0,0,0,0.5)] max-h-[80vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 md:p-6 border-b border-border/50">
              <div className="flex items-center gap-3">
                {type === 'characters' ? (
                  <Users className="w-6 h-6 text-primary" />
                ) : (
                  <Skull className="w-6 h-6 text-destructive drop-shadow-[0_0_5px_rgba(255,0,0,0.5)]" />
                )}
                <h2 className="text-3xl font-display neon-text text-white m-0 leading-none tracking-wider">
                  {title}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="p-4 md:p-6 overflow-y-auto flex-1">
              {items.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  Aucune information disponible.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="bg-secondary/50 border border-border/50 p-4 rounded-md hover:border-primary/50 transition-colors group"
                    >
                      <h4 className="font-display text-xl text-foreground group-hover:text-primary transition-colors">
                        {item.name}
                      </h4>
                      {item.description && (
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-3">
                          {item.description}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
