import React, { useState } from 'react';
import Icon from './common/Icon';
import FeedbackForm from './FeedbackForm';

interface HelpScreenProps {
    onBack: () => void;
}

const HelpScreen: React.FC<HelpScreenProps> = ({ onBack }) => {
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);

  return (
    <>
        <div className="absolute inset-0 bg-background-light z-40 flex flex-col">
            <header className="flex-shrink-0 px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <button 
                        title="Go back"
                        className="p-2 rounded-full bg-white shadow-fun hover:bg-slate-100 text-slate-600"
                        onClick={onBack}
                    >
                        <Icon name="arrow_back" />
                    </button>
                    <h1 className="text-xl font-bold text-slate-900">App Help & Guide</h1>
                    <div className="w-12"></div>
                </div>
            </header>
            <main className="flex-1 overflow-y-auto space-y-6 p-6">
                <div className="space-y-4">
                    <h2 className="text-lg font-semibold text-slate-800">Dashboard Buttons</h2>
                    <div className="space-y-4">
                        <div className="p-4 bg-white rounded-lg shadow-fun">
                            <h3 className="font-bold text-secondary mb-1">Enhance</h3>
                            <p className="text-sm text-slate-600">Tap this button to apply AI-powered enhancements to your photo. Use the text area above to describe any specific adjustments you'd like, such as "make the sky more vibrant" or "add a warm sunset glow."</p>
                        </div>
                        <div className="p-4 bg-white rounded-lg shadow-fun">
                            <h3 className="font-bold text-accent mb-1">Restore</h3>
                            <p className="text-sm text-slate-600">Use the 'Restore' button to magically fix old, black and white, vintage, or scratched photos. Our AI will analyze the image and attempt to colorize, repair, and bring your precious memories back to life.</p>
                        </div>
                        <div className="p-4 bg-white rounded-lg shadow-fun">
                            <h3 className="font-bold text-slate-700 mb-1">Capture & Upload</h3>
                            <p className="text-sm text-slate-600">Use 'Capture' to take a new photo with your camera or 'Upload' to select an existing photo from your device's gallery.</p>
                        </div>
                        <div className="p-4 bg-white rounded-lg shadow-fun">
                            <h3 className="font-bold text-slate-700 mb-1">Undo & Redo</h3>
                            <p className="text-sm text-slate-600">Made a change you don't like? Tap 'Undo' to go back one step. Changed your mind again? 'Redo' will bring back the change you just undid.</p>
                        </div>
                    </div>
                </div>
                <div className="space-y-4">
                    <h2 className="text-lg font-semibold text-slate-800">Navigation</h2>
                    <div className="p-4 bg-white rounded-lg shadow-fun">
                        <p className="text-sm text-slate-600">Use the bottom navigation bar to switch between the Home screen (where you enhance photos), your Gallery of saved creations, and this Help page.</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <h2 className="text-lg font-semibold text-slate-800">Saving & Your Gallery</h2>
                    <div className="space-y-4">
                        <div className="p-4 bg-white rounded-lg shadow-fun">
                            <h3 className="font-bold text-secondary mb-1">Saving to the Gallery</h3>
                            <p className="text-sm text-slate-600">The 'Save Image' and 'Save 4K Version' buttons add your edited photo to the in-app 'Gallery' tab. They do not save directly to your device's photo library.</p>
                        </div>
                        <div className="p-4 bg-white rounded-lg shadow-fun">
                            <h3 className="font-bold text-accent mb-1">Resolution Badges</h3>
                            <p className="text-sm text-slate-600">In the Gallery, each thumbnail has a badge in the corner. 'SD' indicates a standard resolution save, while '4K' means it's a high-resolution, upscaled version.</p>
                        </div>
                        <div className="p-4 bg-white rounded-lg shadow-fun">
                            <h3 className="font-bold text-slate-700 mb-1">Downloading to Device</h3>
                            <p className="text-sm text-slate-600">To save an image from the Gallery to your device, tap the small download icon located on the image thumbnail.</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-4 pt-4">
                    <div className="text-center">
                        <Icon name="tips_and_updates" className="text-5xl text-primary" />
                        <h2 className="text-2xl font-bold text-slate-800 mt-2">Prompt Engineering</h2>
                        <p className="mt-2 text-sm text-slate-600">Crafting the right prompt is key to getting the best results. Here are some tips:</p>
                    </div>
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Be Specific and Descriptive</h3>
                            <p className="text-sm text-slate-600 mb-3">Vague prompts lead to generic results. Tell the AI exactly what you want.</p>
                            <div className="space-y-3">
                                <div className="p-3 rounded-lg bg-green-50 border border-green-200">
                                    <p className="font-bold text-sm text-green-700">Good Prompt:</p>
                                    <p className="mt-1 text-xs text-slate-700">"Change the sky to a dramatic sunset with vibrant orange and purple clouds, and add a soft golden hour glow to the entire landscape."</p>
                                </div>
                                <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                                    <p className="font-bold text-sm text-red-700">Ineffective Prompt:</p>
                                    <p className="mt-1 text-xs text-slate-700">"Make it look better."</p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Specify the Style</h3>
                            <p className="text-sm text-slate-600 mb-3">Mention artistic styles or moods to guide the AI's creativity.</p>
                            <div className="space-y-3">
                                <div className="p-3 rounded-lg bg-green-50 border border-green-200">
                                    <p className="font-bold text-sm text-green-700">Good Prompt:</p>
                                    <p className="mt-1 text-xs text-slate-700">"Apply a vintage film look, with faded colors and slight grain."</p>
                                </div>
                                <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                                    <p className="font-bold text-sm text-red-700">Ineffective Prompt:</p>
                                    <p className="mt-1 text-xs text-slate-700">"Change the style."</p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Focus on One Major Change</h3>
                            <p className="text-sm text-slate-600 mb-3">Trying to do too much at once can confuse the AI. Break down complex edits into steps.</p>
                            <div className="space-y-3">
                                <div className="p-3 rounded-lg bg-green-50 border border-green-200">
                                    <p className="font-bold text-sm text-green-700">Good Prompt:</p>
                                    <p className="mt-1 text-xs text-slate-700">"Remove the person in the background."</p>
                                </div>
                                <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                                    <p className="font-bold text-sm text-red-700">Ineffective Prompt:</p>
                                    <p className="mt-1 text-xs text-slate-700">"Remove the person, make the sky blue, and add a dog."</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-8 pb-4 text-center">
                    <button 
                        onClick={() => setShowFeedbackForm(true)}
                        className="py-3 px-6 rounded-lg bg-secondary text-white font-bold shadow-lg shadow-secondary/40 hover:bg-secondary/90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 text-sm disabled:bg-slate-300 disabled:shadow-none disabled:scale-100 disabled:cursor-not-allowed mx-auto"
                    >
                        <Icon name="feedback" />
                        Give Feedback
                    </button>
                </div>
            </main>
        </div>
        {showFeedbackForm && <FeedbackForm onClose={() => setShowFeedbackForm(false)} />}
    </>
  );
};

export default HelpScreen;