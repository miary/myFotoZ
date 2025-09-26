import React, { useRef, useEffect, useState, useCallback } from 'react';
import Icon from './common/Icon';

interface CaptureModalProps {
  onCapture: (imageDataUrl: string) => void;
  onClose: () => void;
}

const CaptureModal: React.FC<CaptureModalProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;
    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: "environment" },
            audio: false 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
        setError("Could not access the camera. Please check your browser permissions.");
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        onCapture(dataUrl);
      }
    }
  }, [onCapture]);

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex flex-col items-center justify-center p-4">
      <div className="relative w-full max-w-lg aspect-[9/16] bg-black rounded-xl overflow-hidden shadow-lg">
        {error ? (
          <div className="w-full h-full flex items-center justify-center text-white text-center p-4">{error}</div>
        ) : (
          <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover"></video>
        )}
        <canvas ref={canvasRef} className="hidden"></canvas>
      </div>
      <div className="flex items-center justify-around w-full max-w-lg mt-6">
        <button title="Close camera" onClick={onClose} className="p-3 rounded-full bg-white/20 text-white hover:bg-white/30">
          <Icon name="close" className="text-3xl"/>
        </button>
        <button title="Take photo" onClick={handleCapture} className="p-5 rounded-full bg-white text-primary ring-4 ring-white/30 shadow-lg hover:scale-105 transition-transform">
          <Icon name="photo_camera" className="text-4xl"/>
        </button>
        <div className="w-16 h-16"></div>
      </div>
    </div>
  );
};

export default CaptureModal;