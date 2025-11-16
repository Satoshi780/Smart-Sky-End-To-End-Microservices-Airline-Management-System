import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedBackground } from './AnimatedBackground';

type ThemeType = 'day' | 'evening' | 'night';

interface BackgroundTheme {
  type: ThemeType;
  gradient: string;
  overlayColor: string;
}

const themes: BackgroundTheme[] = [
  {
    type: 'day',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 100%)',
    overlayColor: 'rgba(255, 255, 255, 0.05)'
  },
  {
    type: 'evening',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 25%, #fa9372 50%, #ffd194 100%)',
    overlayColor: 'rgba(255, 183, 77, 0.05)'
  },
  {
    type: 'night',
    gradient: 'linear-gradient(135deg, #0f2027 0%, #203a43 25%, #2c5364 50%, #1e3c72 100%)',
    overlayColor: 'rgba(30, 60, 114, 0.05)'
  }
];

export const DynamicBackground: React.FC = () => {
  const [currentThemeIndex, setCurrentThemeIndex] = useState(0);
  const currentTheme = themes[currentThemeIndex];

  // Cycle through themes every 20 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentThemeIndex((prev) => (prev + 1) % themes.length);
    }, 20000); // 20 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Animated gradient background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentThemeIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="absolute inset-0"
          style={{
            background: currentTheme.gradient,
            backgroundSize: '400% 400%',
            animation: 'gradientShift 15s ease infinite'
          }}
        />
      </AnimatePresence>

      {/* Animated overlay for depth */}
      <motion.div
        animate={{
          background: [
            currentTheme.overlayColor,
            'rgba(0, 0, 0, 0.02)',
            currentTheme.overlayColor
          ]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute inset-0"
      />

      {/* Canvas-based particle and flight path animations */}
      <AnimatedBackground theme={currentTheme.type} />

      {/* Floating geometric shapes for depth */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)`,
              filter: 'blur(40px)'
            }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

      {/* Grid overlay for futuristic feel */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />
    </div>
  );
};
