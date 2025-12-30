
import React, { useState, useEffect } from 'react';

interface StickyAnchorAdProps {
  onClose: () => void;
}

export const StickyAnchorAd: React.FC<StickyAnchorAdProps> = ({ onClose }) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-[100] md:hidden animate-bounce-in">
      <div className="bg-white border-t border-gray-200 shadow-[0_-4px_10px_rgba(0,0,0,0.1)] relative">
        <button 
          onClick={() => {
            setIsVisible(false);
            onClose();
          }}
          className="absolute -top-8 right-2 bg-gray-800 text-white w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-lg"
          aria-label="Close Ad"
        >
          ✕
        </button>
        {/* Fixed aspect ratio container for 320x50 or 300x100 mobile ad to prevent CLS */}
        <div className="w-full aspect-[320/100] max-h-[100px] bg-gray-50 flex items-center justify-center border-b border-gray-100">
          <div className="text-center">
            <span className="text-[10px] font-bold text-gray-400 block tracking-widest uppercase">Sponsored</span>
            <p className="text-[#004a99] font-bold text-sm">Compare Top Cancer Insurance Plans</p>
            <p className="text-gray-500 text-xs">Protect your family's future today.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface VignetteAdProps {
  onClose: () => void;
  targetPageLabel: string;
}

export const VignetteAd: React.FC<VignetteAdProps> = ({ onClose, targetPageLabel }) => {
  return (
    <div className="fixed inset-0 z-[200] bg-black bg-opacity-90 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl overflow-hidden shadow-2xl relative animate-fade-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 transition-colors p-2"
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <div className="p-8 text-center">
          <span className="text-xs font-bold text-blue-500 tracking-widest uppercase mb-4 block">Advertisement</span>
          <h2 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">
            Comprehensive Medical Checkups starting at ₹999
          </h2>
          <div className="w-full aspect-video bg-blue-50 rounded-xl mb-6 flex items-center justify-center border-2 border-dashed border-blue-100">
             <div className="text-blue-400 font-bold italic">Promo: BHARAT2024</div>
          </div>
          <p className="text-gray-600 mb-8">
            Book a full body checkup and get a free doctor consultation. Valid across all major labs in Chennai and Delhi.
          </p>
          
          <div className="space-y-4">
            <button 
              className="w-full py-4 bg-[#004a99] text-white font-bold rounded-xl hover:bg-blue-800 transition-all shadow-lg"
              onClick={onClose}
            >
              Claim Offer
            </button>
            <button 
              className="w-full py-2 text-gray-400 font-medium hover:text-gray-600 transition-colors text-sm"
              onClick={onClose}
            >
              Continue to {targetPageLabel} →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
