import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { flightService, bookingService } from '@/services';
import { useAuthStore } from '@/store';
import { Flight, Seat } from '@/types';
import { Button, Card, CardBody, CardHeader, Loading } from '@/components/common';
import { SeatSelection } from '@/components/SeatSelection';
import { formatDateTime, formatCurrency, getFlightDuration, generateIdempotencyKey } from '@/utils/helpers';
import { Plane, Calendar, MapPin, Users } from 'lucide-react';
import { ROUTES } from '@/utils/constants';
import { PageTransition, AnimatedCard, AnimatedButton } from '@/components/animations';

export const BookingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [flight, setFlight] = useState<Flight | null>(null);
  const [seats, setSeats] = useState<Seat[]>([]);
  const [selectedSeatIds, setSelectedSeatIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [seatsLoading, setSeatsLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const { user, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN);
      return;
    }
    if (id) {
      loadFlight(Number(id));
      loadSeats(Number(id));
    }
  }, [id, isAuthenticated]);

  const loadFlight = async (flightId: number) => {
    try {
      const response = await flightService.getFlight(flightId);
      setFlight(response.data);
    } catch (error) {
      console.error('Failed to load flight:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadSeats = async (flightId: number) => {
    try {
      const response = await flightService.getAvailableSeatsForFlight(flightId);
      setSeats(response.data);
    } catch (error) {
      console.error('Failed to load seats:', error);
    } finally {
      setSeatsLoading(false);
    }
  };

  const handleSeatSelect = (seatId: number) => {
    setSelectedSeatIds((prev) => {
      if (prev.includes(seatId)) {
        return prev.filter((id) => id !== seatId);
      }
      return [...prev, seatId];
    });
  };

  const handleBooking = async () => {
    if (!flight || !user) return;

    if (selectedSeatIds.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    try {
      setBookingLoading(true);
      
      // Create booking with selected seats
      const bookingResponse = await bookingService.createBooking({
        flightId: flight.id,
        userId: user.id,
        noOfSeats: selectedSeatIds.length,
        seatIds: selectedSeatIds,
      });

      if (bookingResponse.success) {
        const booking = bookingResponse.data;
        
        // Make payment
        const idempotencyKey = generateIdempotencyKey();
        const paymentResponse = await bookingService.makePayment(
          {
            bookingId: booking.id,
            userId: user.id,
            totalCost: booking.totalCost,
            userEmail: user.email,
          },
          idempotencyKey
        );

        if (paymentResponse.success) {
          // Redirect to confirmation page with booking details
          navigate(ROUTES.BOOKING_CONFIRMATION, {
            state: {
              booking: paymentResponse.data,
              flight: flight,
              seats: selectedSeatIds.length,
            },
          });
        }
      }
    } catch (error: any) {
      alert(error.response?.data?.error?.explanation || 'Booking failed. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading || seatsLoading) {
    return <Loading fullScreen />;
  }

  if (!flight) {
    return <div className="container mx-auto px-4 py-8">Flight not found</div>;
  }

  const totalCost = flight.price * selectedSeatIds.length;

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-8">
        <motion.h1
          className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Complete Your Booking
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Flight Details */}
          <div className="lg:col-span-2">
            <AnimatedCard className="glass-strong rounded-2xl shadow-elevation-3" delay={0.2}>
            <CardHeader>
              <h2 className="text-xl font-semibold">Flight Details</h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Plane className="h-5 w-5 text-primary-600 mr-2" />
                  <span className="font-semibold">{flight.flightNumber}</span>
                </div>

                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-primary-600 mr-2" />
                  <span>
                    {flight.departureAirport?.name} → {flight.arrivalAirport?.name}
                  </span>
                </div>

                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-primary-600 mr-2" />
                  <div>
                    <div>Departure: {formatDateTime(flight.departureTime)}</div>
                    <div>Arrival: {formatDateTime(flight.arrivalTime)}</div>
                    <div className="text-sm text-gray-600">
                      Duration: {getFlightDuration(flight.departureTime, flight.arrivalTime)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center">
                  <Users className="h-5 w-5 text-primary-600 mr-2" />
                  <span>{flight.totalSeats} seats available</span>
                </div>
              </div>
            </CardBody>
          </AnimatedCard>

          {/* Passenger Details */}
          <Card className="mt-6">
            <CardHeader>
              <h2 className="text-xl font-semibold">Select Your Seats</h2>
            </CardHeader>
            <CardBody>
              <SeatSelection
                seats={seats}
                selectedSeatIds={selectedSeatIds}
                onSeatSelect={handleSeatSelect}
                maxSeats={9}
              />
            </CardBody>
          </Card>
        </div>

        {/* Booking Summary */}
        <div>
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">Booking Summary</h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Price per seat:</span>
                  <span>{formatCurrency(flight.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Number of seats:</span>
                  <span>{selectedSeatIds.length}</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total:</span>
                    <span className="text-primary-600">{formatCurrency(totalCost)}</span>
                  </div>
                </div>

                <Button
                  onClick={handleBooking}
                  isLoading={bookingLoading}
                  className="w-full"
                  size="lg"
                  disabled={selectedSeatIds.length === 0}
                >
                  Confirm Booking & Pay
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  By clicking &quot;Confirm Booking&quot;, you agree to our terms and conditions
                </p>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
      </div>
    </PageTransition>
  );
};
