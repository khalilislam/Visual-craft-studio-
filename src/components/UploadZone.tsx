import { motion } from 'motion/react';
import { UploadCloud, X } from 'lucide-react';
import React, { useCallback, useState } from 'react';

interface UploadZoneProps {
  file: File | null;
  onFileSelect: (file: File | null) => void;
  onError?: (error: string) => void;
  disabled?: boolean;
}

export function UploadZone({ file, onFileSelect, onError, disabled }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const processFile = (selectedFile: File) => {
    if (!selectedFile.type.startsWith('image/')) {
      if (onError) onError('Please upload an image file');
      return;
    }
    onFileSelect(selectedFile);
    const url = URL.createObjectURL(selectedFile);
    setPreviewUrl(url);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  }, [disabled, onFileSelect]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileSelect(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="w-full max-w-4xl mx-auto mb-12 z-10 relative"
    >
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !disabled && !file && document.getElementById('file-upload')?.click()}
        className={`relative w-full h-64 rounded-2xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center overflow-hidden
          ${disabled ? 'opacity-50 cursor-not-allowed border-gray-700 bg-gray-900/50' : 
            isDragging ? 'border-gold bg-gold/5 scale-[1.02] animate-pulse-glow' : 
            file ? 'border-white/20 bg-white/5' : 'border-white/20 bg-white/5 hover:border-gold/50 hover:bg-white/10 cursor-pointer'
          }
        `}
      >
        <input
          id="file-upload"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileInput}
          disabled={disabled}
        />

        {file && previewUrl ? (
          <div className="absolute inset-0 w-full h-full">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-10 flex flex-col items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={clearFile}
                disabled={disabled}
                className="p-3 bg-red-500/80 hover:bg-red-500 text-white rounded-full transition-colors"
              >
                <X size={24} />
              </button>
              <p className="mt-2 text-sm font-medium">Remove Image</p>
            </div>
            <img 
              src={previewUrl} 
              alt="Preview" 
              className="w-full h-full object-contain p-4"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-center z-0">
              <p className="text-sm font-medium truncate px-4">{file.name}</p>
              <p className="text-xs text-gray-400">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center text-gray-400 pointer-events-none">
            <UploadCloud size={48} className="mb-4 text-white/50" />
            <p className="text-lg font-medium text-white mb-1">Drop your product image here</p>
            <p className="text-sm">or click to browse</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
