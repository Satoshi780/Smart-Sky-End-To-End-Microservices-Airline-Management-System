import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { authService } from '@/services';
import { useAuthStore } from '@/store';
import { signinSchema } from '@/utils/validators';
import { ROUTES } from '@/utils/constants';
import { Button, Input } from '@/components/common';
import { Plane, Lock, Mail } from 'lucide-react';
import { PageTransition, AnimatedCard, AnimatedButton, FloatingElement } from '@/components/animations';

type SigninFormData = {
  email: string;
  password: string;
};

export const Login: React.FC = () => {
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SigninFormData>({
    resolver: zodResolver(signinSchema),
  });

  const onSubmit = async (data: SigninFormData) => {
    try {
      setIsLoading(true);
      setError('');
      const response = await authService.signin(data);
      
      if (response.success) {
        const user = authService.getCurrentUser();
        setUser(user);
        navigate(ROUTES.HOME);
      } else {
        setError('Invalid credentials');
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.explanation || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-md w-full space-y-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center">
              <FloatingElement amplitude={10} duration={3}>
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="glass-strong rounded-full p-4 shadow-elevation-3"
                >
                  <Plane className="h-12 w-12 text-primary-600" />
                </motion.div>
              </FloatingElement>
            </div>
            <h2 className="mt-6 text-center text-3xl font-extrabold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              Sign in to Smart Sky
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Or{' '}
              <Link to={ROUTES.SIGNUP} className="font-medium text-primary-600 hover:text-primary-500 underline">
                create a new account
              </Link>
            </p>
          </motion.div>

          <AnimatedCard className="glass-strong rounded-2xl p-8 shadow-elevation-4" delay={0.2}>
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              {error && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg"
                >
                  {error}
                </motion.div>
              )}

              <div className="space-y-4">
                <motion.div whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 300 }}>
                  <Input
                    {...register('email')}
                    type="email"
                    label="Email address"
                    placeholder="you@example.com"
                    error={errors.email?.message}
                  />
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 300 }}>
                  <Input
                    {...register('password')}
                    type="password"
                    label="Password"
                    placeholder="••••••••"
                    error={errors.password?.message}
                  />
                </motion.div>
              </div>

              <AnimatedButton
                type="submit"
                className="w-full bg-gradient-to-r from-primary-600 to-purple-600 text-white py-3 rounded-lg font-semibold shadow-elevation-3"
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign in'}
              </AnimatedButton>
            </form>
          </AnimatedCard>
        </div>
      </div>
    </PageTransition>
  );
};
