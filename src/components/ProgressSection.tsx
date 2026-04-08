import { motion } from 'motion/react';

export function ProgressSection() {
  return (
    <div className="flex flex-col items-center justify-center p-12 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-xl w-full max-w-2xl z-10 relative">
      <div className="relative w-32 h-32 mb-8">
        <motion.div
          className="absolute inset-0 border-4 border-gold/20 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-0 border-t-4 border-gold rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-gold font-bebas text-2xl animate-pulse">AI</span>
        </div>
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-3">Crafting Your Vision</h3>
      <p className="text-neutral-400 text-center max-w-sm leading-relaxed">
        Our AI is currently analyzing your content and applying professional studio enhancements. This usually takes 30-60 seconds.
      </p>
      
      <div className="mt-8 w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gold"
          initial={{ width: "0%" }}
          animate={{ width: "95%" }}
          transition={{ duration: 45, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
