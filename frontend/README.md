# Smart Sky Frontend

A modern React + TypeScript flight booking application for the Smart Sky flight management system.

## Features

- 🔐 User Authentication (JWT-based)
- ✈️ Flight Search & Booking
- 💳 Secure Payment Processing
- 👨‍💼 Admin Dashboard for managing flights, cities, airports, and airplanes
- 📱 Responsive Design
- 🎨 Modern UI with Tailwind CSS

## Tech Stack

- **React 18** with TypeScript
- **Vite** for blazing fast development
- **React Router v6** for routing
- **Zustand** for state management
- **Axios** for API calls
- **React Hook Form** + **Zod** for form validation
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **date-fns** for date formatting

## Prerequisites

- Node.js 18+ and npm
- Backend services running (API Gateway, Flights Service, Booking Service, Notification Service)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```env
VITE_API_GATEWAY_URL=http://localhost:3000
VITE_FLIGHTS_SERVICE_URL=http://localhost:3001
VITE_BOOKING_SERVICE_URL=http://localhost:3002
VITE_NOTIFICATION_SERVICE_URL=http://localhost:3003
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── common/      # Common components (Button, Input, Card, etc.)
│   └── layout/      # Layout components (Navbar, Footer, Layout)
├── pages/           # Page components
│   └── admin/       # Admin dashboard pages
├── services/        # API service layer
├── store/           # Zustand state management
├── types/           # TypeScript type definitions
├── utils/           # Utility functions and constants
└── routes/          # Route protection components
```

## Features

### User Features
- Browse and search flights
- Book flights with seat selection
- Secure payment processing with idempotency
- View booking history

### Admin Features
- Manage flights (CRUD operations)
- Manage cities
- Manage airports
- Manage airplane models
- Dashboard with statistics

## API Integration

The frontend integrates with 4 microservices:

1. **API Gateway** (Port 3000) - Authentication & Authorization
2. **Flights Service** (Port 3001) - Flights, Cities, Airports, Airplanes
3. **Booking Service** (Port 3002) - Bookings & Payments
4. **Notification Service** (Port 3003) - Email notifications

## License

ISC
