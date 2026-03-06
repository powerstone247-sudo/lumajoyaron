import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Info } from 'lucide-react';

export function WelcomePopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem('hasSeenWelcomePopup');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000); // Show after 1 second

      const autoCloseTimer = setTimeout(() => {
        handleClose();
      }, 11000); // Auto close after 10 seconds of being shown

      return () => {
        clearTimeout(timer);
        clearTimeout(autoCloseTimer);
      };
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem('hasSeenWelcomePopup', 'true');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header Gradient */}
            <div className="h-2 bg-gradient-to-r from-secondary-500 to-accent-500" />

            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-8">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-secondary-500/10 p-3 rounded-full">
                  <Info className="h-8 w-8 text-secondary-500" />
                </div>
              </div>

              <h3 className="text-xl font-bold text-white text-center mb-4">
                Welcome to Lumajoyaron
              </h3>

              <p className="text-gray-300 text-center leading-relaxed mb-8">
                thank you for coming, we apologies for our platform still being under construction.. but two movies are available now, purchase one and get access
              </p>

              <div className="flex justify-center">
                <button
                  onClick={handleClose}
                  className="bg-secondary-600 hover:bg-secondary-500 text-white font-semibold py-3 px-10 rounded-xl transition-all duration-200 shadow-lg hover:shadow-secondary-500/20 active:scale-95"
                >
                  ok
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
