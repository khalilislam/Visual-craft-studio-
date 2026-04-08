import { Sparkles } from 'lucide-react';

export function Header() {
  return (
    <header className="text-center mb-12 z-10 relative">
      <div className="inline-flex items-center justify-center p-3 bg-gold/10 rounded-2xl mb-6 border border-gold/20">
        <Sparkles className="w-8 h-8 text-gold animate-pulse" />
      </div>
      <h1 className="text-6xl md:text-8xl font-bebas tracking-tighter text-white mb-4 drop-shadow-2xl">
        VISUAL<span className="text-gold">CRAFT</span> STUDIO
      </h1>
      <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto font-light tracking-wide">
        Elevate your content with professional AI-powered studio shots and UGC video transformations.
      </p>
    </header>
  );
}
