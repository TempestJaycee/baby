import React from 'react';
import { Music, Pause, Play } from 'lucide-react';
import { siteConfig } from '../config';

/**
 * Floating play/pause music button with 48px+ touch target.
 */
export default function MusicButton({ isPlaying, usingFallback, onToggle }) {
  return (
    <div className="fixed bottom-4 right-4 z-40">
      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        className="min-h-12 px-4 py-2.5 rounded-full dreamy-card flex items-center gap-2.5 text-berry hover:bg-blush/80 active:scale-95 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
      >
        <span
          className={`w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-rose to-rose-deep text-white shadow-sm ${
            isPlaying ? 'animate-pulse motion-reduce:animate-none' : ''
          }`}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </span>
        <span className="hidden sm:flex flex-col text-left leading-tight pr-1">
          <span className="text-xs font-bold text-berry max-w-[140px] truncate">
            {usingFallback ? 'Birthday Chime' : siteConfig.music.title}
          </span>
          <span className="text-[11px] text-berry-muted flex items-center gap-1">
            <Music className="w-3 h-3" />
            {isPlaying ? 'Playing' : 'Tap to play'}
          </span>
        </span>
      </button>
    </div>
  );
}
