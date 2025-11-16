import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Layout } from './components/layout';
import { ProtectedRoute, AdminRoute } from './routes';
import { 
  Home, 
  Login, 
  Signup, 
  Flights, 
  BookingPage, 
  BookingConfirmationPage, 
  MyBookingsPage, 
  AdminDashboard 
} from './pages';
import { 
  ManageFlights, 
  ManageCities, 
  ManageAirports, 
  ManageAirplanes 
} from './pages/admin';
import { WelcomePage } from './pages/WelcomePage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { useAuthStore } from './store';
import { ROUTES } from './utils/constants';
import { DynamicBackground, PageTransition } from './components/animations';

// Animated Routes Wrapper
const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Welcome Page (Root) */}
        <Route path="/" element={<WelcomePage />} />
        
        {/* Admin Login (No Layout) */}
        <Route path={ROUTES.ADMIN_LOGIN} element={<AdminLoginPage />} />

        {/* User Routes with Layout */}
        <Route element={<Layout />}>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.LOGIN} element={<Login />} />
          <Route path={ROUTES.SIGNUP} element={<Signup />} />
          <Route path={ROUTES.FLIGHTS} element={<Flights />} />

          {/* Protected Routes */}
          <Route
            path="/flights/:id"
            element={
              <ProtectedRoute>
                <BookingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.BOOKING_CONFIRMATION}
            element={
              <ProtectedRoute>
                <BookingConfirmationPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.MY_BOOKINGS}
            element={
              <ProtectedRoute>
                <MyBookingsPage />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* Admin Routes with Admin Layout */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="flights" element={<ManageFlights />} />
          <Route path="cities" element={<ManageCities />} />
          <Route path="airports" element={<ManageAirports />} />
          <Route path="airplanes" element={<ManageAirplanes />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<Navigate to={ROUTES.WELCOME} replace />} />
      </Routes>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <BrowserRouter>
      {/* Dynamic animated background */}
      <DynamicBackground />
      
      {/* Main app content */}
      <div className="relative z-10">
        <AnimatedRoutes />
      </div>
    </BrowserRouter>
  );
};

export default App;
