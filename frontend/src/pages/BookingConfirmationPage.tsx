import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Loading } from '@/components/common/Loading';
import { ROUTES } from '@/utils/constants';
import { useAuthStore } from '@/store/authStore';
import { Flight, Booking } from '@/types';
import { formatCurrency, formatDate, formatTime } from '@/utils/helpers';
import { PageTransition, AnimatedCard, AnimatedButton, GlowingElement } from '@/components/animations';

export const BookingConfirmationPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const [loading, setLoading] = useState(true);

  // Get booking details from navigation state
  const bookingData = location.state as {
    booking: Booking;
    flight: Flight;
    seats: number;
  } | null;

  useEffect(() => {
    if (!bookingData) {
      // If no booking data, redirect to flights
      navigate(ROUTES.FLIGHTS, { replace: true });
    } else {
      setLoading(false);
    }
  }, [bookingData, navigate]);

  const handleLogout = () => {
    logout();
    navigate(ROUTES.HOME);
  };

  if (loading || !bookingData) {
    return <Loading fullScreen />;
  }

  const { booking, flight, seats } = bookingData;

  return (
    <PageTransition>
      <div className="min-h-screen py-12 px-4 relative">
        <div className="container mx-auto max-w-3xl">
          {/* Success Header with animations */}
          <motion.div
            className="text-center mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          >
            <GlowingElement color="rgba(34, 197, 94, 0.5)">
              <motion.div
                className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full mb-4 shadow-elevation-4"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <motion.path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  />
                </svg>
              </motion.div>
            </GlowingElement>
            
            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Booking Confirmed! 🎉
            </motion.h1>
            
            <motion.p
              className="text-lg text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Your flight has been successfully booked
            </motion.p>
            
            <motion.p
              className="text-sm text-gray-500 mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              A confirmation email has been sent to <strong>{user?.email}</strong>
            </motion.p>
          </motion.div>

          {/* Booking Details Card */}
          <AnimatedCard className="glass-strong mb-6 overflow-hidden rounded-2xl shadow-elevation-4" delay={0.3}>
            <motion.div
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4"
              whileHover={{ scale: 1.01 }}
            >
              <h2 className="text-2xl font-bold">Booking Details</h2>
              <p className="text-blue-100">Booking ID: #{booking.id}</p>
            </motion.div>

          <div className="p-6 space-y-6">
            {/* Flight Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <svg
                  className="w-5 h-5 mr-2 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
                Flight Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                <div>
                  <p className="text-sm text-gray-500">Flight Number</p>
                  <p className="text-lg font-semibold text-gray-900">{flight.flightNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Airplane</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {flight.airplaneDetail?.modelNumber || 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">From</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {flight.departureAirport?.name || 'N/A'}
                  </p>
                  <p className="text-sm text-gray-600">
                    {flight.departureAirport?.code || ''}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">To</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {flight.arrivalAirport?.name || 'N/A'}
                  </p>
                  <p className="text-sm text-gray-600">
                    {flight.arrivalAirport?.code || ''}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Departure</p>
                  <p className="text-base font-medium text-gray-900">{formatDate(flight.departureTime)}</p>
                  <p className="text-sm text-gray-600">{formatTime(flight.departureTime)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Arrival</p>
                  <p className="text-base font-medium text-gray-900">{formatDate(flight.arrivalTime)}</p>
                  <p className="text-sm text-gray-600">{formatTime(flight.arrivalTime)}</p>
                </div>
              </div>
            </div>

            {/* Booking Summary */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <svg
                  className="w-5 h-5 mr-2 text-blue-600"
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
                Booking Summary
              </h3>
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Number of Seats</span>
                  <span className="font-semibold text-gray-900">{seats}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Price per Seat</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(flight.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {booking.status}
                  </span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">Total Paid</span>
                    <span className="text-2xl font-bold text-blue-600">
                      {formatCurrency(booking.totalCost)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Passenger Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <svg
                  className="w-5 h-5 mr-2 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                Passenger Information
              </h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600">Email Address</p>
                <p className="font-semibold text-gray-900">{user?.email}</p>
              </div>
            </div>
          </div>
        </AnimatedCard>

        {/* Important Notice */}
        <Card className="mb-6 bg-blue-50 border-blue-200">
          <div className="p-4">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center">
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Important Information
            </h3>
            <ul className="text-sm text-blue-800 space-y-1 ml-7">
              <li>• Please check your email for the booking confirmation and e-ticket</li>
              <li>• Arrive at the airport at least 2 hours before departure</li>
              <li>• Carry a valid government-issued ID for check-in</li>
              <li>• You can view this booking anytime in "My Bookings" section</li>
            </ul>
          </div>
        </Card>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <AnimatedButton
            onClick={() => navigate(ROUTES.FLIGHTS)}
            className="flex-1 py-3 text-lg bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-semibold shadow-elevation-3"
          >
            <svg
              className="w-5 h-5 mr-2 inline"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            Search More Flights
          </AnimatedButton>
          
          <AnimatedButton
            onClick={() => navigate(ROUTES.MY_BOOKINGS)}
            className="flex-1 py-3 text-lg bg-white text-primary-700 border-2 border-primary-600 rounded-lg font-semibold shadow-elevation-2"
          >
            <svg
              className="w-5 h-5 mr-2 inline"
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
            View My Bookings
          </AnimatedButton>
        </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};
