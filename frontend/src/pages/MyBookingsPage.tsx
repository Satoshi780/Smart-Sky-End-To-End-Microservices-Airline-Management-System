import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Loading } from '@/components/common/Loading';
import { useAuthStore } from '@/store/authStore';
import { bookingService } from '@/services';
import { Booking } from '@/types';
import { formatCurrency, formatDate } from '@/utils/helpers';
import { ROUTES } from '@/utils/constants';
import { PageTransition, AnimatedCard, AnimatedButton, StaggerContainer, StaggerItem } from '@/components/animations';

export const MyBookingsPage = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user) return;
      
      try {
        setLoading(true);
        const response = await bookingService.getUserBookings(user.id);
        if (response.success) {
          setBookings(response.data);
        }
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load bookings');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'BOOKED':
        return 'bg-green-100 text-green-800';
      case 'CANCELLED':
        return 'bg-red-100 text-red-800';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-8">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
            My Bookings
          </h1>
          <p className="text-gray-600">View and manage your flight bookings</p>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="mb-6 bg-red-50 border-red-200">
              <div className="p-4 text-red-800">{error}</div>
            </Card>
          </motion.div>
        )}

        {bookings.length === 0 ? (
          <AnimatedCard className="glass-strong text-center py-12 rounded-2xl shadow-elevation-3" delay={0.3}>
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            >
              <svg
                className="w-20 h-20 mx-auto mb-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </motion.div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">No bookings yet</h2>
            <p className="text-gray-600 mb-6">Start your journey by booking a flight</p>
            <AnimatedButton
              onClick={() => navigate(ROUTES.FLIGHTS)}
              className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-3 rounded-lg font-semibold shadow-elevation-3"
            >
              Search Flights
            </AnimatedButton>
          </AnimatedCard>
        ) : (
          <StaggerContainer className="space-y-4" staggerDelay={0.1}>
            {bookings.map((booking, index) => (
              <StaggerItem key={booking.id}>
                <AnimatedCard
                  className="glass-strong rounded-2xl shadow-elevation-3 hover:shadow-elevation-4 transition-all duration-300 overflow-hidden"
                  hover3D={true}
                >
                  {/* Accent line */}
                  <motion.div
                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-500 to-purple-500"
                    initial={{ height: 0 }}
                    whileInView={{ height: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  />
                  
                  <div className="p-6 pl-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          Booking #{booking.id}
                        </h3>
                        <p className="text-sm text-gray-500">
                          Booked on {formatDate(booking.createdAt)}
                        </p>
                      </div>
                      <motion.span
                        whileHover={{ scale: 1.05 }}
                        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0 ${getStatusColor(
                          booking.status
                        )}`}
                      >
                        {booking.status}
                      </motion.span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <motion.div whileHover={{ scale: 1.05 }} className="glass rounded-lg p-3">
                        <p className="text-sm text-gray-500">Flight ID</p>
                        <p className="font-semibold text-gray-900">{booking.flightId}</p>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} className="glass rounded-lg p-3">
                        <p className="text-sm text-gray-500">Number of Seats</p>
                        <p className="font-semibold text-gray-900">{booking.noOfSeats}</p>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} className="glass rounded-lg p-3">
                        <p className="text-sm text-gray-500">Total Cost</p>
                        <p className="font-semibold text-primary-600 text-lg">
                          {formatCurrency(booking.totalCost)}
                        </p>
                      </motion.div>
                    </div>
                  </div>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </PageTransition>
  );
};
