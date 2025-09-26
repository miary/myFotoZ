import React, { useState, useCallback, useEffect } from 'react';
import { View } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeScreen from './components/HomeScreen';
import GalleryScreen from './components/GalleryScreen';
import HelpScreen from './components/HelpScreen';
import LoginScreen from './components/LoginScreen';
import RegistrationScreen from './components/RegistrationScreen';
import * as authService from './services/authService';

const MAX_GALLERY_IMAGES = 10;

interface GalleryImage {
  data: string;
  resolution: 'SD' | '4K';
}

type AuthView = 'login' | 'register';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState<AuthView>('login');
  const [currentView, setCurrentView] = useState<View>('home');
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (user) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleNavigate = (view: View) => {
    setCurrentView(view);
  };
  
  const addGalleryImage = useCallback((image: string, resolution: 'SD' | '4K') => {
    setGalleryImages(prev => {
      const newGallery = [{ data: image, resolution }, ...prev];
      if (newGallery.length > MAX_GALLERY_IMAGES) {
        return newGallery.slice(0, MAX_GALLERY_IMAGES);
      }
      return newGallery;
    });
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentView('home'); // Reset to home screen on login
  };

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setGalleryImages([]); // Clear gallery on logout
  };

  if (!isAuthenticated) {
    return (
        <div className="flex flex-col h-screen max-w-lg mx-auto bg-background-light shadow-2xl">
            {authView === 'login' ? (
                <LoginScreen onLogin={handleLogin} onSwitchToRegister={() => setAuthView('register')} />
            ) : (
                <RegistrationScreen onRegister={handleLogin} onSwitchToLogin={() => setAuthView('login')} />
            )}
        </div>
    );
  }

  return (
    <div className="flex flex-col h-screen max-w-lg mx-auto bg-background-light shadow-2xl">
      <Header onLogout={handleLogout} />
      <div className="flex-1 relative">
        {currentView === 'home' && <HomeScreen addGalleryImage={addGalleryImage} />}
        {currentView === 'gallery' && <GalleryScreen images={galleryImages} />}
        {currentView === 'help' && <HelpScreen onBack={() => setCurrentView('home')} />}
      </div>
      <Footer currentView={currentView} onNavigate={handleNavigate} />
    </div>
  );
};

export default App;