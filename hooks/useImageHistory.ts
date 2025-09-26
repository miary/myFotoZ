import { useState, useCallback } from 'react';

const MAX_HISTORY_LEVELS = 6;

export const useImageHistory = (initialImage: string | null) => {
  const [history, setHistory] = useState<string[]>(initialImage ? [initialImage] : []);
  const [currentIndex, setCurrentIndex] = useState<number>(initialImage ? 0 : -1);

  const currentImage = history[currentIndex] || null;
  const canUndo = currentIndex > 0;
  const canRedo = currentIndex < history.length - 1;

  const push = useCallback((newImage: string) => {
    setHistory(prevHistory => {
      const newHistory = prevHistory.slice(0, currentIndex + 1);
      newHistory.push(newImage);
      if (newHistory.length > MAX_HISTORY_LEVELS + 1) { // +1 for the initial state
        return newHistory.slice(newHistory.length - (MAX_HISTORY_LEVELS + 1));
      }
      return newHistory;
    });
    setCurrentIndex(prevIndex => Math.min(prevIndex + 1, MAX_HISTORY_LEVELS));
  }, [currentIndex]);

  const reset = useCallback((image: string) => {
    setHistory([image]);
    setCurrentIndex(0);
  }, []);

  const undo = useCallback(() => {
    if (canUndo) {
      setCurrentIndex(prev => prev - 1);
    }
  }, [canUndo]);

  const redo = useCallback(() => {
    if (canRedo) {
      setCurrentIndex(prev => prev + 1);
    }
  }, [canRedo]);

  return { currentImage, push, reset, undo, redo, canUndo, canRedo, history };
};
