import { Wand2, Loader2 } from 'lucide-react';

interface TransformButtonProps {
  onClick: () => void;
  disabled: boolean;
  isProcessing: boolean;
}

export function TransformButton({ onClick, disabled, isProcessing }: TransformButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isProcessing}
      className={`group relative flex items-center gap-3 px-12 py-5 rounded-2xl transition-all duration-700 z-10 ${
        disabled || isProcessing
          ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed grayscale'
          : 'bg-white text-black hover:bg-gold hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(0,0,0,0.3)]'
      }`}
    >
      {isProcessing ? (
        <Loader2 className="w-6 h-6 animate-spin" />
      ) : (
        <Wand2 className="w-6 h-6 group-hover:rotate-12 transition-transform duration-500" />
      )}
      <span className="text-xl font-bold tracking-tight uppercase">
        {isProcessing ? 'Processing Magic...' : 'Transform Now'}
      </span>
      
      {!disabled && !isProcessing && (
        <div className="absolute inset-0 rounded-2xl bg-gold/20 blur-xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      )}
    </button>
  );
}
