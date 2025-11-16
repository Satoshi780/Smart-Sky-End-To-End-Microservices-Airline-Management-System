import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plane as PlaneIcon, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { flightService } from '@/services';
import { Flight, Airport } from '@/types';
import { Button, Card, CardBody, Loading } from '@/components/common';
import { formatTime, formatCurrency, getFlightDuration } from '@/utils/helpers';
import { 
  PageTransition, 
  AnimatedCard, 
  AnimatedButton, 
  StaggerContainer, 
  StaggerItem 
} from '@/components/animations';

export const Flights: React.FC = () => {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [airports, setAirports] = useState<Airport[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({
    departureAirportId: '',
    arrivalAirportId: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      const [flightsRes, airportsRes] = await Promise.all([
        flightService.getAllFlights(),
        flightService.getAllAirports(),
      ]);
      setFlights(flightsRes.data);
      setAirports(airportsRes.data);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      const response = await flightService.getAllFlights(searchParams);
      setFlights(response.data);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFlightClick = (flightId: number) => {
    navigate(`/flights/${flightId}`);
  };

  if (loading && flights.length === 0) {
    return <Loading fullScreen />;
  }

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-8">
        {/* Animated Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
            Discover Your Next Journey
          </h1>
          <p className="text-gray-600">Search and book flights to destinations worldwide</p>
        </motion.div>

        {/* Search Section with Glass Effect */}
        <AnimatedCard 
          className="glass-strong rounded-2xl mb-8 shadow-elevation-3"
          delay={0.2}
        >
          <CardBody>
            <div className="flex items-center mb-4">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Search className="h-6 w-6 text-primary-600 mr-2" />
              </motion.div>
              <h2 className="text-2xl font-bold">Search Flights</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <MapPin className="h-4 w-4 mr-1 text-primary-600" />
                  From
                </label>
                <select
                  className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                  value={searchParams.departureAirportId}
                  onChange={(e) => setSearchParams({ ...searchParams, departureAirportId: e.target.value })}
                >
                  <option value="">Select departure airport</option>
                  {airports.map((airport) => (
                    <option key={airport.id} value={airport.id}>
                      {airport.name} ({airport.code})
                    </option>
                  ))}
                </select>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <MapPin className="h-4 w-4 mr-1 text-primary-600" />
                  To
                </label>
                <select
                  className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                  value={searchParams.arrivalAirportId}
                  onChange={(e) => setSearchParams({ ...searchParams, arrivalAirportId: e.target.value })}
                >
                  <option value="">Select arrival airport</option>
                  {airports.map((airport) => (
                    <option key={airport.id} value={airport.id}>
                      {airport.name} ({airport.code})
                    </option>
                  ))}
                </select>
              </motion.div>

              <div className="flex items-end">
                <AnimatedButton 
                  onClick={handleSearch} 
                  className="w-full bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-2 rounded-lg font-semibold shadow-elevation-2"
                  disabled={loading}
                >
                  <Search className="mr-2 h-4 w-4 inline" />
                  {loading ? 'Searching...' : 'Search'}
                </AnimatedButton>
              </div>
            </div>
          </CardBody>
        </AnimatedCard>

        {/* Results Section */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="glass rounded-lg px-4 py-2 inline-block">
            <h3 className="text-lg font-semibold flex items-center">
              <PlaneIcon className="h-5 w-5 mr-2 text-primary-600" />
              {flights.length} {flights.length === 1 ? 'flight' : 'flights'} found
            </h3>
          </div>
        </motion.div>

        <StaggerContainer className="space-y-4" staggerDelay={0.1}>
          {flights.map((flight, index) => (
            <StaggerItem key={flight.id}>
              <AnimatedCard
                onClick={() => handleFlightClick(flight.id)}
                className="glass-strong rounded-2xl cursor-pointer overflow-hidden shadow-elevation-2 hover:shadow-elevation-4 transition-all duration-300"
                hover3D={true}
              >
                <CardBody className="relative">
                  {/* Animated accent line */}
                  <motion.div
                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-500 to-purple-500"
                    initial={{ height: 0 }}
                    whileInView={{ height: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  />

                  <div className="flex items-center justify-between pl-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-4">
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.2 }}
                          transition={{ duration: 0.6 }}
                          className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-full p-2 shadow-neon-blue"
                        >
                          <PlaneIcon className="h-6 w-6 text-white" />
                        </motion.div>
                        <span className="font-bold text-xl text-primary-700">{flight.flightNumber}</span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 items-center">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          transition={{ type: 'spring', stiffness: 300 }}
                        >
                          <div className="text-3xl font-bold text-gray-800">{formatTime(flight.departureTime)}</div>
                          <div className="text-sm text-gray-600 font-medium">
                            {flight.departureAirport?.name || 'Departure'}
                          </div>
                          <div className="text-xs text-gray-500">
                            {flight.departureAirport?.code}
                          </div>
                        </motion.div>

                        <div className="text-center relative">
                          <motion.div
                            className="flex items-center justify-center mb-2"
                            animate={{ x: [0, 10, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                          >
                            <Clock className="h-4 w-4 text-gray-500 mr-1" />
                            <div className="text-sm text-gray-600 font-medium">
                              {getFlightDuration(flight.departureTime, flight.arrivalTime)}
                            </div>
                          </motion.div>
                          
                          <div className="relative">
                            <div className="border-t-2 border-dashed border-gray-300"></div>
                            <motion.div
                              className="absolute top-0 left-0 right-0 border-t-2 border-primary-500"
                              initial={{ width: 0 }}
                              whileInView={{ width: '100%' }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.3 }}
                            />
                          </div>
                          
                          <div className="text-xs text-gray-500 mt-1">Direct</div>
                        </div>

                        <motion.div
                          className="text-right"
                          whileHover={{ scale: 1.05 }}
                          transition={{ type: 'spring', stiffness: 300 }}
                        >
                          <div className="text-3xl font-bold text-gray-800">{formatTime(flight.arrivalTime)}</div>
                          <div className="text-sm text-gray-600 font-medium">
                            {flight.arrivalAirport?.name || 'Arrival'}
                          </div>
                          <div className="text-xs text-gray-500">
                            {flight.arrivalAirport?.code}
                          </div>
                        </motion.div>
                      </div>
                    </div>

                    <motion.div
                      className="ml-8 text-right"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="glass rounded-xl p-4 mb-2">
                        <div className="text-3xl font-bold text-primary-600 mb-1">
                          {formatCurrency(flight.price)}
                        </div>
                        <div className="text-sm text-gray-600">
                          {flight.totalSeats} seats left
                        </div>
                      </div>
                      <AnimatedButton 
                        className="w-full bg-gradient-to-r from-primary-600 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold shadow-elevation-2"
                      >
                        Book Now
                      </AnimatedButton>
                    </motion.div>
                  </div>
                </CardBody>
              </AnimatedCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {flights.length === 0 && !loading && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <AnimatedCard className="glass-strong rounded-2xl p-12 max-w-md mx-auto">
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
                <PlaneIcon className="h-24 w-24 text-gray-300 mx-auto mb-4" />
              </motion.div>
              <p className="text-gray-600 text-lg font-medium">
                No flights found. Try adjusting your search criteria.
              </p>
            </AnimatedCard>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
};
