import React, { useState, useEffect } from 'react';
import Icon from './common/Icon';

interface FeedbackFormProps {
  onClose: () => void;
}

const ratings = [
    { name: 'Bad', icon: 'sentiment_very_dissatisfied' },
    { name: 'Okay', icon: 'sentiment_neutral' },
    { name: 'Good', icon: 'sentiment_satisfied' },
    { name: 'Great!', icon: 'sentiment_very_satisfied' },
];

const FeedbackForm: React.FC<FeedbackFormProps> = ({ onClose }) => {
    const [selectedRating, setSelectedRating] = useState<string | null>(null);
    const [feedbackText, setFeedbackText] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    
    const canSubmit = selectedRating || feedbackText.trim() !== '';

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!canSubmit) return;

        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setTimeout(() => {
                onClose();
            }, 2000); // Show success message for 2 seconds
        }, 1500); // Simulate API call
    };
    
    // Prevent scrolling on the body when modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    const renderContent = () => {
        if (isSubmitting) {
            return (
                <div className="text-center p-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-primary mx-auto"></div>
                    <p className="mt-4 text-slate-700 font-semibold">Submitting your feedback...</p>
                </div>
            );
        }

        if (isSubmitted) {
            return (
                <div className="text-center p-8">
                    <Icon name="check_circle" className="text-6xl text-green-500" />
                    <h3 className="text-2xl font-bold text-slate-800 mt-4">Thank you!</h3>
                    <p className="mt-2 text-slate-600">Your feedback helps us improve.</p>
                </div>
            );
        }
        
        return (
             <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div className="text-center">
                    <h2 className="text-xl font-bold text-slate-800">Share Your Feedback</h2>
                    <p className="text-sm text-slate-500 mt-1">How has your experience been?</p>
                </div>

                <div>
                    <div className="flex justify-around">
                        {ratings.map(({ name, icon }) => (
                            <button
                                type="button"
                                key={name}
                                onClick={() => setSelectedRating(name)}
                                className={`flex flex-col items-center gap-2 p-3 rounded-lg w-20 transition-all ${selectedRating === name ? 'bg-secondary/20 text-secondary scale-110' : 'hover:bg-slate-100'}`}
                            >
                                <Icon name={icon} className="text-4xl" />
                                <span className="text-xs font-medium">{name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label htmlFor="feedback-text" className="block text-sm font-medium text-slate-700 mb-1">
                        Any other comments? (optional)
                    </label>
                    <textarea
                        id="feedback-text"
                        value={feedbackText}
                        onChange={(e) => setFeedbackText(e.target.value)}
                        className="w-full p-3 rounded-md bg-white border-slate-200 focus:ring-secondary focus:border-secondary placeholder-slate-400 shadow-fun resize-none"
                        placeholder="Tell us what you liked or what we can improve..."
                        rows={4}
                    ></textarea>
                </div>
                
                <div className="flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="py-2 px-4 rounded-lg bg-slate-100 text-slate-700 font-semibold text-sm shadow-fun hover:bg-slate-200 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={!canSubmit}
                        className="py-2 px-4 rounded-lg bg-primary text-white font-semibold text-sm shadow-lg shadow-primary/40 hover:bg-primary/90 transition-all disabled:bg-slate-300 disabled:shadow-none disabled:cursor-not-allowed"
                    >
                        Submit
                    </button>
                </div>
            </form>
        );
    };

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="relative bg-background-light rounded-xl shadow-lg w-full max-w-md m-4">
                {!isSubmitted && !isSubmitting && (
                    <button
                        onClick={onClose}
                        className="absolute top-2 right-2 p-2 text-slate-500 hover:bg-slate-100 rounded-full z-10"
                        aria-label="Close feedback form"
                    >
                        <Icon name="close" />
                    </button>
                )}
                {renderContent()}
            </div>
        </div>
    );
};

export default FeedbackForm;