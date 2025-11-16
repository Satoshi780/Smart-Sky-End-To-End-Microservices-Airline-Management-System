import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { flightService } from '@/services';
import { Card, CardBody, CardHeader, Loading, Button } from '@/components/common';
import { Plane, MapPin, Building2, Users } from 'lucide-react';
import { ROUTES } from '@/utils/constants';
import { PageTransition, AnimatedCard, StaggerContainer, StaggerItem, GlowingElement } from '@/components/animations';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    flights: 0,
    cities: 0,
    airports: 0,
    airplanes: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [flights, cities, airports, airplanes] = await Promise.all([
        flightService.getAllFlights(),
        flightService.getAllCities(),
        flightService.getAllAirports(),
        flightService.getAllAirplanes(),
      ]);

      setStats({
        flights: flights.data.length,
        cities: cities.data.length,
        airports: airports.data.length,
        airplanes: airplanes.data.length,
      });
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-8">
        <motion.h1
          className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Admin Dashboard
        </motion.h1>

        {/* Stats Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" staggerDelay={0.1}>
          <StaggerItem>
            <AnimatedCard className="glass-strong rounded-xl shadow-elevation-3" hover3D={true}>
              <CardBody>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Flights</p>
                    <motion.p
                      className="text-3xl font-bold text-primary-600"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
                    >
                      {stats.flights}
                    </motion.p>
                  </div>
                  <GlowingElement color="rgba(37, 99, 235, 0.3)">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Plane className="h-12 w-12 text-primary-600" />
                    </motion.div>
                  </GlowingElement>
                </div>
              </CardBody>
            </AnimatedCard>
          </StaggerItem>

          <StaggerItem>
            <AnimatedCard className="glass-strong rounded-xl shadow-elevation-3" hover3D={true}>
              <CardBody>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Cities</p>
                    <motion.p
                      className="text-3xl font-bold text-primary-600"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.4 }}
                    >
                      {stats.cities}
                    </motion.p>
                  </div>
                  <GlowingElement color="rgba(37, 99, 235, 0.3)">
                    <motion.div whileHover={{ rotate: 360, scale: 1.2 }} transition={{ duration: 0.6 }}>
                      <MapPin className="h-12 w-12 text-primary-600" />
                    </motion.div>
                  </GlowingElement>
                </div>
              </CardBody>
            </AnimatedCard>
          </StaggerItem>

          <StaggerItem>
            <AnimatedCard className="glass-strong rounded-xl shadow-elevation-3" hover3D={true}>
              <CardBody>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Airports</p>
                    <motion.p
                      className="text-3xl font-bold text-primary-600"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.5 }}
                    >
                      {stats.airports}
                    </motion.p>
                  </div>
                  <GlowingElement color="rgba(37, 99, 235, 0.3)">
                    <motion.div whileHover={{ rotate: 360, scale: 1.2 }} transition={{ duration: 0.6 }}>
                      <Building2 className="h-12 w-12 text-primary-600" />
                    </motion.div>
                  </GlowingElement>
                </div>
              </CardBody>
            </AnimatedCard>
          </StaggerItem>

          <StaggerItem>
            <AnimatedCard className="glass-strong rounded-xl shadow-elevation-3" hover3D={true}>
              <CardBody>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Airplanes</p>
                    <motion.p
                      className="text-3xl font-bold text-primary-600"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.6 }}
                    >
                      {stats.airplanes}
                    </motion.p>
                  </div>
                  <GlowingElement color="rgba(37, 99, 235, 0.3)">
                    <motion.div whileHover={{ rotate: 360, scale: 1.2 }} transition={{ duration: 0.6 }}>
                      <Users className="h-12 w-12 text-primary-600" />
                    </motion.div>
                  </GlowingElement>
                </div>
              </CardBody>
            </AnimatedCard>
          </StaggerItem>
        </StaggerContainer>

        {/* Management Links */}
        <AnimatedCard className="glass-strong rounded-2xl shadow-elevation-3" delay={0.4}>
          <CardHeader>
            <h2 className="text-xl font-semibold">Management</h2>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link to={ROUTES.ADMIN_FLIGHTS}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="w-full bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-elevation-2">
                    <Plane className="mr-2 h-4 w-4" />
                    Manage Flights
                  </Button>
                </motion.div>
              </Link>
              <Link to={ROUTES.ADMIN_CITIES}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white shadow-elevation-2">
                    <MapPin className="mr-2 h-4 w-4" />
                    Manage Cities
                  </Button>
                </motion.div>
              </Link>
              <Link to={ROUTES.ADMIN_AIRPORTS}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-elevation-2">
                    <Building2 className="mr-2 h-4 w-4" />
                    Manage Airports
                  </Button>
                </motion.div>
              </Link>
              <Link to={ROUTES.ADMIN_AIRPLANES}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-elevation-2">
                    <Users className="mr-2 h-4 w-4" />
                    Manage Airplanes
                  </Button>
                </motion.div>
              </Link>
            </div>
          </CardBody>
        </AnimatedCard>
      </div>
    </PageTransition>
  );
};
