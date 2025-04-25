import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home } from './Home';

export const Splash = () => {
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false); // State to control content visibility after splash
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    // Simulate loading with a delay
    const timer = setTimeout(() => {
      setOpacity(0); // Fade out the splash screen
      setTimeout(() => {
        setLoading(false);
        setShowContent(true); // Show main content after the splash screen
      }, 500); // Short delay for fade out
    }, 3000); // 3 seconds

    return () => clearTimeout(timer);
  }, []);

  // Animation variants
  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeInOut' } },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.5, // Delay for children's animation
        staggerChildren: 0.3, // Stagger animation of each child
      },
    },
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: opacity }} // Use the opacity state for the transition
        transition={{ duration: 0.5 }} // Fade out over 0.5 seconds
        className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black flex flex-col items-center justify-center fixed inset-0 z-50" // Make sure it's on top
        style={{
          pointerEvents: 'none', // Important: Allows clicks to pass through during transition
        }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center space-y-4"
        >
          <motion.h1 variants={textVariants}>
            Richa Goyal Sikri
          </motion.h1>
       
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
      {showContent && <Home />}
    </div>
  );
};

