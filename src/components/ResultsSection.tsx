import { useState, useRef, useEffect } from 'react';
import { Download, RefreshCw, Maximize2, Share2 } from 'lucide-react';

interface ResultsSectionProps {
  originalImage: string;
  resultUrl: string;
  type: 'image' | 'video';
  onReset: () => void;
}

export function ResultsSection({ originalImage, resultUrl, type, onReset }: ResultsSectionProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  const handleMouseMove = (e: MouseEvent) => isDragging && handleMove(e.clientX);
  const handleTouchMove = (e: TouchEvent) => isDragging && handleMove(e.touches[0].clientX);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('mouseup', () => setIsDragging(false));
      window.addEventListener('touchend', () => setIsDragging(false));
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('mouseup', () => setIsDragging(false));
      window.removeEventListener('touchend', () => setIsDragging(false));
    };
  }, [isDragging]);

  return (
    <div className="w-full max-w-5xl z-10 relative">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <div 
            ref={containerRef}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl group cursor-col-resize"
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
          >
            {/* Result */}
            {type === 'image' ? (
              <img 
                src={resultUrl} 
                alt="Result" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <video 
                src={resultUrl} 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}

            {/* Original with Clip Path */}
            <div 
              className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img 
                src={originalImage} 
                alt="Original" 
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 px-4 py-2 bg-black/50 backdrop-blur-md rounded-full text-white text-xs font-bold uppercase tracking-widest border border-white/10">
                Original
              </div>
            </div>

            <div className="absolute top-6 right-6 px-4 py-2 bg-gold/80 backdrop-blur-md rounded-full text-black text-xs font-bold uppercase tracking-widest border border-gold/20 pointer-events-none">
              AI Enhanced
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_20px_rgba(255,255,255,0.5)] z-20"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-black/20">
                <div className="flex gap-1">
                  <div className="w-0.5 h-4 bg-neutral-400 rounded-full" />
                  <div className="w-0.5 h-4 bg-neutral-400 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <a 
            href={resultUrl} 
            download 
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-3 w-full py-5 bg-white text-black rounded-2xl font-bold hover:bg-gold transition-all duration-500 shadow-xl"
          >
            <Download className="w-5 h-5" />
            Download
          </a>
          
          <button className="flex items-center justify-center gap-3 w-full py-5 bg-white/5 text-white border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all duration-500">
            <Share2 className="w-5 h-5" />
            Share
          </button>

          <button className="flex items-center justify-center gap-3 w-full py-5 bg-white/5 text-white border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all duration-500">
            <Maximize2 className="w-5 h-5" />
            Full Screen
          </button>

          <div className="mt-auto">
            <button 
              onClick={onReset}
              className="flex items-center justify-center gap-3 w-full py-5 bg-gold/10 text-gold border border-gold/20 rounded-2xl font-bold hover:bg-gold/20 transition-all duration-500"
            >
              <RefreshCw className="w-5 h-5" />
              New Transform
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
