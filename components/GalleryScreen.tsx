import React from 'react';
import Icon from './common/Icon';

interface GalleryImage {
  data: string;
  resolution: 'SD' | '4K';
}

interface GalleryScreenProps {
  images: GalleryImage[];
}

const GalleryScreen: React.FC<GalleryScreenProps> = ({ images }) => {
  return (
    <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <h2 className="text-2xl font-bold text-slate-800 text-center">Your Recent Creations</h2>
        {images.length === 0 ? (
            <div className="text-center text-slate-500 py-10">
                <p>Your enhanced photos will appear here.</p>
                <p>Go to the Home screen to get started!</p>
            </div>
        ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {images.map((image, index) => {
                    const mimeType = image.data.substring(image.data.indexOf(':') + 1, image.data.indexOf(';'));
                    const extension = mimeType.split('/')[1] || 'jpg';
                    const fileName = `photospark-${Date.now()}-${image.resolution}.${extension}`;

                    return (
                        <div key={index} className="relative aspect-square bg-slate-200 rounded-lg shadow-fun overflow-hidden">
                            <img src={image.data} alt={`Gallery image ${index + 1}`} className="w-full h-full object-cover" />
                            <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded text-xs font-bold text-white bg-black/50 backdrop-blur-sm shadow">
                                {image.resolution}
                            </span>
                            <a
                                href={image.data}
                                download={fileName}
                                title="Download image"
                                aria-label="Download image"
                                className="absolute bottom-1.5 right-1.5 p-1.5 rounded-full bg-black/50 text-white backdrop-blur-sm hover:bg-black/70 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black/50 focus:ring-white"
                            >
                                <Icon name="download" className="text-base" />
                            </a>
                        </div>
                    );
                })}
            </div>
        )}
    </main>
  );
};

export default GalleryScreen;