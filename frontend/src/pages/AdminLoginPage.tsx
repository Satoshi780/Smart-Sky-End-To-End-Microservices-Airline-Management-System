import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store';
import { Button, Card, CardBody, CardHeader } from '@/components/common';
import { Shield, Mail, Lock, AlertCircle } from 'lucide-react';
import { ROUTES } from '@/utils/constants';
import { AnimatedCard, AnimatedButton, FloatingElement, GlowingElement } from '@/components/animations';

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || 'admin@smartsky.com';
const ADMIN_PASSWORD = 'susparsh123';

export const AdminLoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validate admin credentials
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        // Set admin user in store
        const adminUser = {
          id: 1,
          email: ADMIN_EMAIL,
          role: 'admin',
          iat: Math.floor(Date.now() / 1000),
          exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60), // 24 hours
        };
        
        // Store token in localStorage
        localStorage.setItem('smart_sky_token', 'admin-token-' + Date.now());
        localStorage.setItem('smart_sky_user', JSON.stringify(adminUser));
        
        setUser(adminUser);
        navigate(ROUTES.ADMIN);
      } else {
        setError('Invalid admin credentials');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-md"
      >
        <motion.button
          onClick={() => navigate(ROUTES.WELCOME)}
          className="absolute -top-16 left-0 flex items-center text-gray-700 hover:text-primary-600 transition-colors"
          whileHover={{ x: -5 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Welcome
        </motion.button>

        <AnimatedCard className="glass-strong shadow-elevation-5 rounded-3xl overflow-hidden">
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-8"
          >
            <div className="flex items-center justify-center mb-4">
              <FloatingElement amplitude={10} duration={3}>
                <GlowingElement color="rgba(255, 255, 255, 0.4)">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white rounded-full p-3 shadow-elevation-3"
                  >
                    <Shield className="h-10 w-10 text-indigo-600" />
                  </motion.div>
                </GlowingElement>
              </FloatingElement>
            </div>
            <h1 className="text-3xl font-bold text-center">Admin Portal</h1>
            <p className="text-purple-100 text-center mt-2">Secure Administrative Access</p>
          </motion.div>

          <CardBody className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start"
                >
                  <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
                  <p className="text-sm text-red-800">{error}</p>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
              >
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Admin Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    placeholder="admin@smartsky.com"
                    required
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.02 }}
              >
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </motion.div>

              <AnimatedButton
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 rounded-lg font-semibold shadow-elevation-3"
              >
                {loading ? 'Logging in...' : 'Login to Admin Panel'}
              </AnimatedButton>
            </form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-6 text-center"
            >
              <p className="text-sm text-gray-600">
                Not an admin?{' '}
                <button
                  onClick={() => navigate(ROUTES.HOME)}
                  className="text-indigo-600 hover:text-indigo-700 font-semibold underline"
                >
                  Go to User Portal
                </button>
              </p>
            </motion.div>
          </CardBody>
        </AnimatedCard>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-center text-gray-600 text-sm"
        >
          <p className="flex items-center justify-center">
            <Shield className="h-4 w-4 mr-2" />
            Secure Admin Access Only
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};
