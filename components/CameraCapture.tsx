
import React, { useRef } from 'react';
import { ICONS, COLORS } from '../constants';

interface CameraCaptureProps {
  label: string;
  onCapture: (base64: string) => void;
  onViewFull?: () => void;
  photo?: string;
  disabled?: boolean;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ label, onCapture, onViewFull, photo, disabled }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addTimestampToImage = (base64: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(base64);
          return;
        }

        // Set canvas size to match image
        canvas.width = img.width;
        canvas.height = img.height;

        // Draw original image
        ctx.drawImage(img, 0, 0);

        // Prepare timestamp text
        const now = new Date();
        const timestamp = now.toLocaleString('pt-BR');
        
        // Text styling based on image size
        const fontSize = Math.max(20, Math.floor(canvas.width / 30));
        ctx.font = `bold ${fontSize}px Inter, sans-serif`;
        
        // Add text background for readability
        const textPadding = fontSize * 0.5;
        const metrics = ctx.measureText(timestamp);
        const textWidth = metrics.width;
        const textHeight = fontSize;
        
        const x = canvas.width - textWidth - textPadding * 2;
        const y = canvas.height - textPadding;

        // Draw shadow/background rectangle
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(x - textPadding, y - textHeight - textPadding/2, textWidth + textPadding * 2, textHeight + textPadding);

        // Draw text
        ctx.fillStyle = '#ffffff';
        ctx.fillText(timestamp, x, y - textPadding/2);

        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = () => resolve(base64);
      img.src = base64;
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const originalBase64 = reader.result as string;
        const stampedBase64 = await addTimestampToImage(originalBase64);
        onCapture(stampedBase64);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-400">{label}</label>
      <div 
        onClick={() => !disabled && fileInputRef.current?.click()}
        className={`relative h-40 w-full rounded-xl border-2 border-dashed flex items-center justify-center cursor-pointer transition-all overflow-hidden
          ${photo ? 'border-transparent' : 'border-gray-700 hover:border-red-500'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        {photo ? (
          <>
            <img src={photo} alt="Capture" className="w-full h-full object-cover" />
            {onViewFull && (
              <button 
                onClick={(e) => { e.stopPropagation(); onViewFull(); }}
                className="absolute top-2 right-2 p-2 bg-black/60 backdrop-blur-md rounded-lg text-white border border-white/20 hover:bg-red-600 transition-all z-10"
                title="Ver em tela cheia"
              >
                <ICONS.Search className="w-4 h-4" />
              </button>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center text-gray-500">
            <ICONS.Camera className="w-8 h-8 mb-2" />
            <span className="text-xs">Tirar foto obrigatória</span>
          </div>
        )}
        <input 
          type="file" 
          ref={fileInputRef} 
          accept="image/*" 
          capture="environment" 
          className="hidden" 
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
};

export default CameraCapture;
