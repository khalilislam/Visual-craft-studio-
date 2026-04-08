import { Camera, Play } from 'lucide-react';
import { motion } from 'motion/react';

export type Mode = 'studio' | 'ugc';

interface ModeSelectorProps {
  selectedMode: Mode;
  onSelectMode: (mode: Mode) => void;
}

export function ModeSelector({ selectedMode, onSelectMode }: ModeSelectorProps) {
  return (
    <div className="flex gap-4 mb-12 z-10 relative">
      <button
        onClick={() => onSelectMode('studio')}
        className={`flex items-center gap-3 px-8 py-4 rounded-full transition-all duration-500 border ${
          selectedMode === 'studio'
            ? 'bg-gold text-black border-gold shadow-[0_0_30px_rgba(212,175,55,0.3)]'
            : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
        }`}
      >
        <Camera className="w-5 h-5" />
        <span className="font-medium tracking-wide">Studio Shot</span>
      </button>
      
      <button
        onClick={() => onSelectMode('ugc')}
        className={`flex items-center gap-3 px-8 py-4 rounded-full transition-all duration-500 border ${
          selectedMode === 'ugc'
            ? 'bg-gold text-black border-gold shadow-[0_0_30px_rgba(212,175,55,0.3)]'
            : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
        }`}
      >
        <Play className="w-5 h-5" />
        <span className="font-medium tracking-wide">UGC Video</span>
      </button>
    </div>
  );
}
