
import React, { useState, useRef } from 'react';
import { ImageFile } from '../types';

interface InputSectionProps {
  onProcess: (text: string, images: ImageFile[], funMode: boolean) => void;
}

const InputSection: React.FC<InputSectionProps> = ({ onProcess }) => {
  const [text, setText] = useState('');
  const [images, setImages] = useState<ImageFile[]>([]);
  const [funMode, setFunMode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => [...prev, {
          base64: reader.result as string,
          mimeType: file.type
        }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text && images.length === 0) return;
    onProcess(text, images, funMode);
  };

  return (
    <div className="max-w-3xl mx-auto py-12 space-y-12">
      <div className="space-y-4">
        <h2 className="text-6xl font-extrabold tracking-tighter text-zinc-900 dark:text-white">
          Sunny Analyzer.
        </h2>
        <p className="text-zinc-500 dark:text-zinc-400 text-xl font-medium max-w-xl leading-relaxed">
          Provide your study materials. I'll break them down into simple tables, chapters, and games.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 p-8 rounded-[40px] shadow-sm focus-within:border-zinc-900 dark:focus-within:border-zinc-100 transition-all">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your lesson notes or paste text here..."
            className="w-full h-56 bg-transparent border-0 focus:ring-0 text-zinc-800 dark:text-zinc-200 text-xl resize-none placeholder:text-zinc-300 dark:placeholder:text-zinc-700 font-medium"
          />
          
          <div className="mt-6 pt-6 border-t border-zinc-50 dark:border-zinc-800 flex justify-between items-center">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-sm font-black flex items-center gap-3 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors uppercase tracking-widest"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Upload Photos
            </button>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} multiple accept="image/*" className="hidden" />
            
            <label className="flex items-center gap-3 cursor-pointer group">
               <input 
                type="checkbox" 
                checked={funMode} 
                onChange={(e) => setFunMode(e.target.checked)}
                className="w-5 h-5 rounded border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 focus:ring-zinc-900 dark:focus:ring-zinc-100 transition-all"
               />
               <span className="text-sm font-black text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors uppercase tracking-widest">Extra Fun Tone</span>
            </label>
          </div>

          {images.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {images.map((img, idx) => (
                <div key={idx} className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-zinc-100 dark:border-zinc-800 group shadow-sm">
                  <img src={img.base64} className="w-full h-full object-cover grayscale" alt="Uploaded" />
                  <button type="button" onClick={() => removeImage(idx)} className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white font-bold transition-opacity">
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={!text && images.length === 0}
          className="w-full py-5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-black text-2xl rounded-[40px] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-20 shadow-xl shadow-zinc-200 dark:shadow-none"
        >
          START ANALYSIS
        </button>
      </form>
    </div>
  );
};

export default InputSection;
