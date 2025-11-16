import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Search, Shield, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { ROUTES } from '@/utils/constants';
import { Button } from '@/components/common';
import { 
  AnimatedCard, 
  AnimatedButton, 
  PageTransition, 
  StaggerContainer, 
  StaggerItem,
  FloatingElement,
  GlowingElement 
} from '@/components/animations';

export const Home: React.FC = () => {
  return (
    <PageTransition>
      <div className="relative">
        {/* Hero Section with Animated Elements */}
        <section className="relative bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 text-white py-20 overflow-hidden">
          {/* Animated overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'linear'
            }}
            style={{ backgroundSize: '200% 200%' }}
          />

          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <FloatingElement amplitude={15} duration={4}>
                <GlowingElement color="rgba(255, 255, 255, 0.3)">
                  <h1 className="text-5xl md:text-6xl font-bold mb-6 text-glow">
                    Find Your Perfect Flight
                  </h1>
                </GlowingElement>
              </FloatingElement>
            </motion.div>

            <motion.p
              className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Book flights to destinations worldwide with the best prices and seamless experience
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link to={ROUTES.FLIGHTS}>
                <AnimatedButton
                  className="bg-white text-primary-700 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg shadow-elevation-3"
                  ripple={true}
                >
                  <Search className="mr-2 h-5 w-5 inline" />
                  Search Flights
                </AnimatedButton>
              </Link>
            </motion.div>
          </div>

          {/* Floating decorative elements */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  left: `${10 + i * 15}%`,
                  top: `${20 + (i % 3) * 30}%`
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.2, 0.5, 0.2]
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.2
                }}
              >
                <Plane className="h-8 w-8 text-white/20 transform rotate-45" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Features Section with Stagger Animation */}
        <section className="py-16 relative">
          <div className="container mx-auto px-4">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Why Choose Smart Sky?
            </motion.h2>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.2}>
              <StaggerItem>
                <AnimatedCard 
                  className="glass rounded-2xl p-8 text-center hover:glass-strong transition-all duration-300 h-full"
                  hover3D={true}
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="inline-block"
                  >
                    <div className="bg-gradient-to-br from-primary-400 to-primary-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 shadow-neon-blue">
                      <Plane className="h-10 w-10 text-white" />
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-2">Wide Selection</h3>
                  <p className="text-gray-700">
                    Choose from thousands of flights to destinations around the world
                  </p>
                </AnimatedCard>
              </StaggerItem>

              <StaggerItem>
                <AnimatedCard 
                  className="glass rounded-2xl p-8 text-center hover:glass-strong transition-all duration-300 h-full"
                  hover3D={true}
                  delay={0.1}
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="inline-block"
                  >
                    <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 shadow-neon-green">
                      <Shield className="h-10 w-10 text-white" />
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-2">Secure Booking</h3>
                  <p className="text-gray-700">
                    Your payments and personal information are always protected
                  </p>
                </AnimatedCard>
              </StaggerItem>

              <StaggerItem>
                <AnimatedCard 
                  className="glass rounded-2xl p-8 text-center hover:glass-strong transition-all duration-300 h-full"
                  hover3D={true}
                  delay={0.2}
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="inline-block"
                  >
                    <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 shadow-neon-purple">
                      <Clock className="h-10 w-10 text-white" />
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
                  <p className="text-gray-700">
                    Our customer service team is always ready to help you
                  </p>
                </AnimatedCard>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* CTA Section with Holographic Effect */}
        <section className="py-16 relative">
          <div className="container mx-auto px-4 text-center">
            <AnimatedCard className="glass-strong rounded-3xl p-12 max-w-3xl mx-auto holographic">
              <motion.h2
                className="text-3xl md:text-4xl font-bold mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                Ready to Start Your Journey?
              </motion.h2>
              <motion.p
                className="text-gray-700 mb-8 text-lg"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Join thousands of satisfied travelers who trust Smart Sky for their flight bookings
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Link to={ROUTES.SIGNUP}>
                  <AnimatedButton className="bg-gradient-to-r from-primary-600 to-primary-800 text-white px-10 py-4 rounded-lg font-semibold text-lg shadow-elevation-4">
                    Get Started Today
                  </AnimatedButton>
                </Link>
              </motion.div>
            </AnimatedCard>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};
