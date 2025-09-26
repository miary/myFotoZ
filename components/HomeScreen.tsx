import React, { useState, useRef, useCallback } from 'react';
import { useImageHistory } from '../hooks/useImageHistory';
import { editImage } from '../services/geminiService';
import Icon from './common/Icon';
import CaptureModal from './CaptureModal';

interface HomeScreenProps {
  addGalleryImage: (image: string, resolution: 'SD' | '4K') => void;
}

const BeforeAfterSlider: React.FC<{ before: string; after: string }> = ({ before, after }) => {
    const [sliderPos, setSliderPos] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = (clientX: number) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
        const percent = (x / rect.width) * 100;
        setSliderPos(percent);
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => handleMove(e.clientX);
    const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => handleMove(e.touches[0].clientX);

    return (
        <div ref={containerRef} onMouseMove={handleMouseMove} onTouchMove={handleTouchMove} className="relative w-full aspect-[4/3] rounded-xl bg-slate-200 select-none overflow-hidden cursor-ew-resize shadow-lg-dark">
            <img src={before} alt="Original" className="absolute inset-0 w-full h-full object-cover pointer-events-none" draggable="false" />
            <div className="absolute inset-0 w-full h-full pointer-events-none" style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}>
                <img src={after} alt="Enhanced" className="w-full h-full object-cover" draggable="false" />
            </div>
            <div className="absolute inset-y-0 bg-white w-1 pointer-events-none" style={{ left: `calc(${sliderPos}% - 2px)` }}>
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 bg-white p-1 rounded-full shadow-md border-2 border-slate-200">
                    <Icon name="unfold_more" className="rotate-90 text-primary" />
                </div>
            </div>
            <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                aria-label="Before/After Slider"
            />
        </div>
    );
};

const HomeScreen: React.FC<HomeScreenProps> = ({ addGalleryImage }) => {
    const [originalImage, setOriginalImage] = useState<{data: string; mime: string} | null>(null);
    const { currentImage, push, reset, undo: historyUndo, redo: historyRedo, canUndo, canRedo } = useImageHistory(null);
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [showSlider, setShowSlider] = useState(false);
    const [isCapturing, setIsCapturing] = useState(false);
    const [showSaveButton, setShowSaveButton] = useState(false);
    const [justSaved, setJustSaved] = useState(false);
    const [justSaved4K, setJustSaved4K] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const undo = () => {
        historyUndo();
        setJustSaved(false);
        setJustSaved4K(false);
    };

    const redo = () => {
        historyRedo();
        setJustSaved(false);
        setJustSaved4K(false);
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const dataUrl = e.target?.result as string;
                handleNewImage(dataUrl, file.type);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleNewImage = useCallback(async (dataUrl: string, mimeType: string) => {
      const base64Data = dataUrl.split(',')[1];
      setOriginalImage({ data: dataUrl, mime: mimeType });
      setShowSlider(false);
      setShowSaveButton(false);
      setJustSaved(false);
      setJustSaved4K(false);
      setIsSaving(false);
      setIsLoading(true);
      setLoadingMessage('Performing initial auto-enhancement...');
      try {
        const enhancedImage = await editImage(base64Data, mimeType, "Enhance this image by automatically increasing color vibrancy, improving contrast, and sharpening details for a clear, high-quality result.");
        reset(`data:${mimeType};base64,${enhancedImage}`);
        setShowSlider(true);
        setShowSaveButton(true);
      } catch (error) {
        console.error(error);
        setOriginalImage(null); // Clear on error
      } finally {
        setIsLoading(false);
      }
    }, [reset]);

    const handleEnhance = async (action: 'enhance' | 'restore') => {
        if (!currentImage || !originalImage) return;

        setIsLoading(true);
        setIsSaving(false);
        setJustSaved(false);
        setJustSaved4K(false);
        const base64Data = currentImage.split(',')[1];
        let apiPrompt = '';

        if (action === 'restore') {
            setLoadingMessage('Restoring your vintage photo...');
            apiPrompt = "Restore this old, potentially scratched or black and white photo. Repair any damage, colorize it realistically, and enhance details to bring it back to life.";
        } else {
            setLoadingMessage('Applying your magic touch...');
            apiPrompt = prompt;
            setPrompt('');
        }

        try {
            const newImage = await editImage(base64Data, originalImage.mime, apiPrompt);
            push(`data:${originalImage.mime};base64,${newImage}`);
            setShowSaveButton(true);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSaveToGallery = useCallback(async () => {
        if (currentImage) {
            setIsLoading(true);
            setIsSaving(true);
            setLoadingMessage('Saving to gallery...');
            await new Promise(resolve => setTimeout(resolve, 500));
            addGalleryImage(currentImage, 'SD');
            setJustSaved(true);
            setJustSaved4K(false);
            setIsLoading(false);
            setIsSaving(false);
        }
    }, [currentImage, addGalleryImage]);

    const handleSave4KVersion = useCallback(async () => {
        if (!currentImage || !originalImage) return;

        setIsLoading(true);
        setIsSaving(true);
        setJustSaved(false);
        setLoadingMessage('Upscaling to 4K... This may take a moment.');
        const base64Data = currentImage.split(',')[1];
        const apiPrompt = "Upscale this image to a high-resolution 4K version. Enhance fine details, improve clarity, and ensure the final image is sharp and clean without adding artificial textures.";

        try {
            const new4KImage = await editImage(base64Data, originalImage.mime, apiPrompt);
            addGalleryImage(`data:${originalImage.mime};base64,${new4KImage}`, '4K');
            setJustSaved4K(true);
        } catch (error) {
            console.error("Error upscaling image:", error);
        } finally {
            setIsLoading(false);
            setIsSaving(false);
        }
    }, [currentImage, originalImage, addGalleryImage]);

    return (
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
            {isCapturing && (
                <CaptureModal 
                    onCapture={(imageData) => {
                        setIsCapturing(false);
                        handleNewImage(imageData, 'image/jpeg');
                    }} 
                    onClose={() => setIsCapturing(false)} 
                />
            )}
            {isLoading && (
                <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center text-center p-4">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary"></div>
                    <p className="mt-4 text-slate-700 font-semibold">{loadingMessage}</p>
                    {isSaving && (
                        <p className="mt-2 text-sm text-slate-500">
                            Your creations are saved in the 'Gallery' tab.
                        </p>
                    )}
                </div>
            )}
            
            <div className="relative aspect-[4/3] rounded-xl bg-slate-200 bg-cover bg-center shadow-lg-dark flex items-center justify-center text-slate-400">
                {!originalImage && !currentImage ? (
                    <div className="text-center">
                        <Icon name="image" className="text-5xl" />
                        <p className="mt-2 font-medium">Capture or Upload a Photo</p>
                    </div>
                ) : originalImage && currentImage && showSlider ? (
                    <BeforeAfterSlider before={originalImage.data} after={currentImage} />
                ) : currentImage && (
                    <img src={currentImage} alt="Current" className="w-full h-full object-contain rounded-xl" />
                )}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <button title="Open camera to take a photo" onClick={() => setIsCapturing(true)} className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-secondary text-white font-semibold text-sm shadow-fun hover:bg-secondary/90 transition-transform transform hover:scale-105">
                    <Icon name="photo_camera" /> Capture
                </button>
                <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                <button title="Upload an image from your device" onClick={() => fileInputRef.current?.click()} className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-white text-slate-700 font-semibold text-sm shadow-fun hover:bg-slate-100 transition-transform transform hover:scale-105">
                    <Icon name="upload" /> Upload
                </button>
            </div>
            
            <div>
                <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="w-full p-3 rounded-md bg-white border-slate-200 focus:ring-secondary focus:border-secondary placeholder-slate-400 shadow-fun" 
                    placeholder="Describe the magic you want..." 
                    rows={3}
                    disabled={!currentImage}
                ></textarea>
            </div>

            <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                    <button title="Enhance image with your description" onClick={() => handleEnhance('enhance')} disabled={!prompt || !currentImage || isLoading} className="w-full py-3 px-5 rounded-lg bg-primary text-white font-bold shadow-lg shadow-primary/40 hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 text-sm disabled:bg-slate-300 disabled:shadow-none disabled:scale-100 disabled:cursor-not-allowed">
                        <Icon name="auto_fix_high" /> Enhance
                    </button>
                    <button title="Restore an old, damaged, or B&W photo" onClick={() => handleEnhance('restore')} disabled={!currentImage || isLoading} className="w-full py-3 px-5 rounded-lg bg-accent text-white font-bold shadow-lg shadow-accent/40 hover:bg-accent/90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 text-sm disabled:bg-slate-300 disabled:shadow-none disabled:scale-100 disabled:cursor-not-allowed">
                        <Icon name="history" /> Restore
                    </button>
                </div>

                {showSaveButton && (
                    <div className="grid grid-cols-2 gap-4">
                        <button 
                            title="Save the current image to your gallery"
                            onClick={handleSaveToGallery} 
                            disabled={isLoading || justSaved || !currentImage} 
                            className="w-full py-3 px-5 rounded-lg bg-secondary text-white font-bold shadow-lg shadow-secondary/40 hover:bg-secondary/90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 text-sm disabled:bg-slate-300 disabled:shadow-none disabled:scale-100 disabled:cursor-not-allowed"
                        >
                            <Icon name={justSaved ? 'check_circle' : 'download'} /> 
                            {justSaved ? 'Saved!' : 'Save Image'}
                        </button>
                         <button 
                            title="Generate and save a 4K upscaled version"
                            onClick={handleSave4KVersion} 
                            disabled={isLoading || justSaved4K || !currentImage} 
                            className="w-full py-3 px-5 rounded-lg bg-accent text-slate-800 font-bold shadow-lg shadow-accent/40 hover:bg-accent/90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 text-sm disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none disabled:scale-100 disabled:cursor-not-allowed"
                        >
                            <Icon name={justSaved4K ? 'check_circle' : 'hd'} /> 
                            {justSaved4K ? '4K Saved!' : 'Save 4K'}
                        </button>
                    </div>
                )}

                <div className="flex justify-center gap-4">
                    <button title="Undo last change" onClick={undo} disabled={!canUndo || isLoading} className="p-2 rounded-full bg-white text-slate-500 shadow-fun hover:bg-slate-100 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed">
                        <Icon name="undo" />
                    </button>
                    <button title="Redo last change" onClick={redo} disabled={!canRedo || isLoading} className="p-2 rounded-full bg-white text-slate-500 shadow-fun hover:bg-slate-100 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed">
                        <Icon name="redo" />
                    </button>
                </div>
            </div>
        </main>
    );
};

export default HomeScreen;