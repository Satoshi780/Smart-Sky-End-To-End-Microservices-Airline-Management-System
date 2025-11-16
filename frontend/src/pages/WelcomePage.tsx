import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Shield, Users, Calendar, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { ROUTES } from '@/utils/constants';
import { AnimatedCard, FloatingElement, GlowingElement } from '@/components/animations';

export const WelcomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Hero Section */}
      <div className="relative overflow-hidden min-h-screen flex items-center">
        {/* Content */}
        <div className="relative container mx-auto px-4 py-20 z-10">
          {/* Logo and Title */}
          <div className="text-center mb-16">
            <motion.div
              className="flex justify-center mb-6"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ 
                duration: 1,
                type: 'spring',
                stiffness: 200,
                damping: 15
              }}
            >
              <FloatingElement amplitude={15} duration={4}>
                <GlowingElement color="rgba(59, 130, 246, 0.5)">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-full p-6 shadow-elevation-5 border-2 border-white">
                    <Plane className="h-16 w-16 text-primary-600" />
                  </div>
                </GlowingElement>
              </FloatingElement>
            </motion.div>

            <motion.h1
              className="text-6xl md:text-7xl font-bold mb-4"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: 'none',
                filter: 'none'
              }}
            >
              Welcome to Smart Sky
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              style={{ color: 'rgba(0, 0, 0, 0.7)' }}
            >
              Your journey to the skies begins here. Experience seamless flight booking with modern technology.
            </motion.p>
          </div>

          {/* Features */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-6xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
          >
            {[
              { icon: Calendar, title: 'Easy Booking', desc: 'Book your flights in minutes with our intuitive interface', color: 'from-blue-400 to-blue-600' },
              { icon: MapPin, title: 'Global Network', desc: 'Access flights to destinations worldwide', color: 'from-purple-400 to-purple-600' },
              { icon: Users, title: 'Seat Selection', desc: 'Choose your preferred seat with our interactive map', color: 'from-pink-400 to-pink-600' }
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: { opacity: 1, y: 0 }
                }}
              >
                <AnimatedCard className="glass rounded-2xl p-6 border-2 border-white/30 h-full">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className={`bg-gradient-to-br ${feature.color} rounded-full w-16 h-16 flex items-center justify-center mb-4 shadow-elevation-3`}>
                      <feature.icon className="h-8 w-8 text-white" />
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p style={{ color: 'rgba(0, 0, 0, 0.7)' }}>{feature.desc}</p>
                </AnimatedCard>
              </motion.div>
            ))}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <AnimatedCard className="glass-strong rounded-3xl shadow-elevation-5 p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
                Choose Your Portal
              </h2>
              <p className="text-center mb-8 text-lg" style={{ color: 'rgba(0, 0, 0, 0.7)' }}>
                Select how you'd like to continue
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* User Portal */}
                <motion.button
                  onClick={() => navigate(ROUTES.HOME)}
                  className="group relative overflow-hidden bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 rounded-xl p-8 text-left transition-all duration-300 shadow-elevation-3"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 20px 40px rgba(59, 130, 246, 0.4)'
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="relative z-10">
                    <motion.div 
                      className="bg-white rounded-full p-3 inline-block mb-4"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Users className="h-8 w-8 text-blue-600" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white mb-2">User Portal</h3>
                    <p className="text-blue-100 mb-4">
                      Browse flights, book tickets, and manage your bookings
                    </p>
                    <div className="flex items-center text-white font-semibold">
                      Continue as User
                      <motion.svg 
                        className="w-5 h-5 ml-2" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </motion.svg>
                    </div>
                  </div>
                  
                  {/* Animated overlay */}
                  <motion.div
                    className="absolute inset-0 bg-white"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 0.1 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Ripple effect on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: 'radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, transparent 70%)'
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 2, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.button>

                {/* Admin Portal */}
                <motion.button
                  onClick={() => navigate(ROUTES.ADMIN_LOGIN)}
                  className="group relative overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-600 to-purple-700 rounded-xl p-8 text-left transition-all duration-300 shadow-elevation-3"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 20px 40px rgba(139, 92, 246, 0.4)'
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="relative z-10">
                    <motion.div 
                      className="bg-white rounded-full p-3 inline-block mb-4"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Shield className="h-8 w-8 text-indigo-600" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white mb-2">Admin Portal</h3>
                    <p className="text-purple-100 mb-4">
                      Manage flights, airports, airplanes, and system settings
                    </p>
                    <div className="flex items-center text-white font-semibold">
                      Admin Access
                      <motion.svg 
                        className="w-5 h-5 ml-2" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </motion.svg>
                    </div>
                  </div>
                  
                  {/* Animated overlay */}
                  <motion.div
                    className="absolute inset-0 bg-white"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 0.1 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Ripple effect on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: 'radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, transparent 70%)'
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 2, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.button>
              </div>
            </AnimatedCard>
          </motion.div>
        </div>

        {/* Animated floating planes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`
              }}
              animate={{
                x: [0, Math.random() * 200 - 100],
                y: [0, Math.random() * 200 - 100],
                rotate: [0, 360]
              }}
              transition={{
                duration: 20 + Math.random() * 10,
                repeat: Infinity,
                ease: 'linear',
                delay: Math.random() * 5
              }}
            >
              <Plane className="h-6 w-6 text-primary-400/20" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <motion.div
        className="relative py-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{ color: 'rgba(0, 0, 0, 0.5)' }}
      >
        <p>&copy; 2025 Smart Sky. All rights reserved.</p>
      </motion.div>
    </div>
  );
};
