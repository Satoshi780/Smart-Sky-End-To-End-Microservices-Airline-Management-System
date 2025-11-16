# Smart Sky - Flight Booking System

A comprehensive microservices-based flight booking platform built with Node.js, React, and TypeScript. The system enables users to search flights, make bookings, process payments, and receive email confirmations through a modern, responsive web interface.

## 🏗️ Architecture Overview

Smart Sky is built using a microservices architecture with 4 backend services and a React frontend:

```
┌─────────────────┐
│   Frontend      │
│  React + TS     │ (Port 5173)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  API Gateway    │ (Port 3000)
│   - Auth        │
│   - Routing     │
└────────┬────────┘
         │
    ┌────┴────┬──────────────┬─────────────┐
    ▼         ▼              ▼             ▼
┌────────┐ ┌────────┐ ┌──────────┐ ┌──────────┐
│Flights │ │Booking │ │   Noti   │ │RabbitMQ  │
│Service │ │Service │ │ Service  │ │  Queue   │
│(3001)  │ │(3002)  │ │  (3003)  │ │  (5672)  │
└────────┘ └────────┘ └──────────┘ └──────────┘
    │         │             │
    ▼         ▼             ▼
┌─────────────────────────────┐
│         MySQL DB            │
└─────────────────────────────┘
```

## 📁 Project Structure

```
Smart Sky/
├── API-Gateway/              # Authentication & Request Routing
├── Flights/                  # Flight Management Service
├── Flights-Booking-Service/  # Booking & Payment Service
├── Noti-Service/             # Email Notification Service
├── frontend/                 # React TypeScript UI
└── README.md                 # This file
```

## 🚀 Services Overview

### 1. API Gateway (Port 3000)
**Purpose**: Central entry point for authentication and request routing

**Key Features**:
- User authentication (signup/signin) with JWT
- Role-based access control (Admin/Customer)
- Request proxying to microservices
- CORS configuration

**Tech Stack**:
- Express.js
- Sequelize ORM
- MySQL
- bcrypt for password hashing
- JWT for token generation

**Database Tables**:
- `Users` - User accounts
- `Roles` - User roles (admin, customer)
- `User_Roles` - Many-to-many relationship

**Key Endpoints**:
- `POST /api/v1/signup` - Create new user
- `POST /api/v1/signin` - User login
- `GET /api/v1/isAuthenticated` - Verify token
- `/flightsService/*` - Proxy to Flights Service
- `/bookingService/*` - Proxy to Booking Service

---

### 2. Flights Service (Port 3001)
**Purpose**: Manage flights, airports, cities, and airplanes

**Key Features**:
- CRUD operations for flights
- Airport and city management
- Airplane inventory
- Flight search with filters
- Seat availability tracking

**Tech Stack**:
- Express.js
- Sequelize ORM
- MySQL

**Database Tables**:
- `Flights` - Flight schedules
- `Airplanes` - Aircraft details
- `Airports` - Airport information
- `Cities` - City master data
- `Seats` - Seat inventory

**Key Endpoints**:
- `GET /api/v1/flights` - Search flights
- `GET /api/v1/flights/:id` - Get flight details
- `POST /api/v1/flights` - Create flight (Admin)
- `PATCH /api/v1/flights/:id/seats` - Update seat availability
- `GET /api/v1/cities` - List cities
- `GET /api/v1/airports` - List airports
- `GET /api/v1/airplanes` - List airplanes

---

### 3. Flights Booking Service (Port 3002)
**Purpose**: Handle flight bookings and payment processing

**Key Features**:
- Booking creation with status tracking
- Payment processing with idempotency
- Transaction management
- Booking expiry (5 minutes)
- RabbitMQ integration for notifications

**Tech Stack**:
- Express.js
- Sequelize ORM
- MySQL
- RabbitMQ (amqplib)

**Database Tables**:
- `Bookings` - Booking records with status (INITIATED, BOOKED, CANCELLED, PENDING)

**Key Endpoints**:
- `POST /api/v1/bookings` - Create booking
- `POST /api/v1/bookings/payments` - Process payment
- `GET /api/v1/bookings/:id` - Get booking details
- `GET /api/v1/bookings/user/:userId` - Get user bookings

**Booking Flow**:
1. User creates booking (status: INITIATED)
2. 5-minute timer starts
3. User makes payment with idempotency key
4. Status updates to BOOKED
5. Message sent to RabbitMQ for email notification
6. Booking expires if no payment within 5 minutes

---

### 4. Notification Service (Port 3003)
**Purpose**: Send email notifications via RabbitMQ

**Key Features**:
- RabbitMQ message consumption
- Email sending via Gmail SMTP
- Booking confirmation emails
- Asynchronous processing

**Tech Stack**:
- Express.js
- Nodemailer
- RabbitMQ (amqplib)

**Configuration**:
- SMTP: Gmail
- Queue: `noti-queue`
- From Email: airlinenoti228@gmail.com

**Message Format**:
```json
{
  "bookingId": 123,
  "userId": 45,
  "recipientEmail": "user@example.com",
  "message": "Your booking confirmation message"
}
```

---

### 5. Frontend (Port 5173)
**Purpose**: User interface for flight booking system

**Key Features**:
- User authentication (login/signup)
- Flight search with filters
- Flight booking and payment
- Booking confirmation page
- My Bookings dashboard
- Admin dashboard (future)
- Responsive design

**Tech Stack**:
- React 18
- TypeScript
- Vite (build tool)
- React Router v6
- Zustand (state management)
- Axios (HTTP client)
- Tailwind CSS
- React Hook Form + Zod

**Pages**:
- `/` - Home page
- `/login` - User login
- `/signup` - User registration
- `/flights` - Search flights
- `/flights/:id` - Flight booking page
- `/booking-confirmation` - Thank you page
- `/my-bookings` - User bookings
- `/admin` - Admin dashboard

**Key Components**:
- `Navbar` - Navigation header
- `Footer` - Footer links
- `Button`, `Input`, `Card` - Reusable UI components
- `Loading` - Loading spinner
- `ProtectedRoute` - Route guard for authenticated users
- `AdminRoute` - Route guard for admin users

---

## 🛠️ Prerequisites

Before running the application, ensure you have:

- **Node.js** (v16 or higher)
- **MySQL** (v8 or higher)
- **RabbitMQ** (v3.8 or higher)
- **npm** or **yarn**

## 📦 Installation

### 1. Clone the Repository
```bash
cd "Smart Sky"
```

### 2. Install Dependencies

**API Gateway**:
```bash
cd API-Gateway
npm install
```

**Flights Service**:
```bash
cd Flights
npm install
```

**Booking Service**:
```bash
cd Flights-Booking-Service
npm install
```

**Notification Service**:
```bash
cd Noti-Service
npm install
```

**Frontend**:
```bash
cd frontend
npm install
```

### 3. Database Setup

Create MySQL databases for each service:

```sql
CREATE DATABASE airline_api_gateway;
CREATE DATABASE airline_flights;
CREATE DATABASE airline_bookings;
CREATE DATABASE airline_notifications;
```

### 4. Environment Configuration

Create `.env` files in each service directory:

**API-Gateway/.env**:
```env
PORT=3000
SALT_ROUNDS=9
JWT_EXPIRY=1d
JWT_SECRET=your_jwt_secret_key
FLIGHT_SERVICE=http://localhost:3001/
BOOKING_SERVICE=http://localhost:3002/
```

**Flights/.env**:
```env
PORT=3001
SYNC_DB=true
```

**Flights-Booking-Service/.env**:
```env
PORT=3002
FLIGHT_SERVICE=http://localhost:3001/
SYNC_DB=true
```

**Noti-Service/.env**:
```env
PORT=3003
GMAIL_EMAIL=your_gmail@gmail.com
GMAIL_PASS=your_app_password
```

**frontend/.env**:
```env
VITE_API_GATEWAY_URL=http://localhost:3000
VITE_FLIGHTS_SERVICE_URL=http://localhost:3001
VITE_BOOKING_SERVICE_URL=http://localhost:3002
VITE_NOTIFICATION_SERVICE_URL=http://localhost:3003
```

### 5. Database Configuration

Update `src/config/config.json` in each service with your MySQL credentials:

```json
{
  "development": {
    "username": "your_mysql_username",
    "password": "your_mysql_password",
    "database": "database_name",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}
```

### 6. Run Migrations

**API Gateway**:
```bash
cd API-Gateway
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

**Flights Service**:
```bash
cd Flights
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

**Booking Service**:
```bash
cd Flights-Booking-Service
npx sequelize-cli db:migrate
```

**Notification Service**:
```bash
cd Noti-Service
npx sequelize-cli db:migrate
```

### 7. Start RabbitMQ

**Windows**:
```bash
# If installed via Chocolatey or installer
rabbitmq-server
```

**Linux/Mac**:
```bash
sudo service rabbitmq-server start
# or
brew services start rabbitmq
```

Verify RabbitMQ is running:
- Management UI: http://localhost:15672
- Default credentials: guest/guest

## 🚀 Running the Application

### Start All Services

Open 5 separate terminal windows:

**Terminal 1 - API Gateway**:
```bash
cd API-Gateway
npm run dev
```

**Terminal 2 - Flights Service**:
```bash
cd Flights
npm run dev
```

**Terminal 3 - Booking Service**:
```bash
cd Flights-Booking-Service
npm run dev
```

**Terminal 4 - Notification Service**:
```bash
cd Noti-Service
npm run dev
```

**Terminal 5 - Frontend**:
```bash
cd frontend
npm run dev
```

### Verify Services

- API Gateway: http://localhost:3000
- Flights Service: http://localhost:3001
- Booking Service: http://localhost:3002
- Notification Service: http://localhost:3003
- Frontend: http://localhost:5173
- RabbitMQ Management: http://localhost:15672

## 📝 API Documentation

### Authentication Flow

1. **Signup**: `POST /api/v1/signup`
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

2. **Signin**: `POST /api/v1/signin`
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
Response includes JWT token

3. **Authenticated Requests**:
Add header: `Authorization: Bearer <token>`

### Flight Booking Flow

1. **Search Flights**: `GET /api/v1/flights?departureAirportId=DEL&arrivalAirportId=BOM`

2. **Get Flight Details**: `GET /api/v1/flights/:id`

3. **Create Booking**: `POST /api/v1/bookings`
```json
{
  "flightId": 1,
  "userId": 10,
  "noOfSeats": 2
}
```

4. **Make Payment**: `POST /api/v1/bookings/payments`
Headers: `x-idempotency-key: unique_key_here`
```json
{
  "bookingId": 20,
  "userId": 10,
  "totalCost": 9000,
  "userEmail": "user@example.com"
}
```

5. **Email Notification**: Automatically sent via RabbitMQ

6. **View Bookings**: `GET /api/v1/bookings/user/:userId`

## 🔐 Security Features

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt with salt rounds
- **Role-Based Access**: Admin and Customer roles
- **CORS Protection**: Configured for all services
- **Idempotency Keys**: Prevent duplicate payments
- **Transaction Management**: ACID compliance for bookings
- **Environment Variables**: Sensitive data protection

## 🎨 Frontend Features

### User Features
- ✅ User registration and login
- ✅ Search flights by route, date, travelers
- ✅ View flight details with pricing
- ✅ Book flights with seat selection
- ✅ Secure payment processing
- ✅ Booking confirmation page
- ✅ Email notifications
- ✅ View booking history
- ✅ Responsive mobile design

### UI/UX Highlights
- Modern gradient design
- Loading states and error handling
- Form validation with Zod
- Protected routes
- Success animations
- Toast notifications
- Accessible components

## 📊 Database Schema

### API Gateway
- **Users**: id, email, password, createdAt, updatedAt
- **Roles**: id, name (admin/customer)
- **User_Roles**: userId, roleId

### Flights Service
- **Flights**: id, flightNumber, airplaneId, departureAirportId, arrivalAirportId, arrivalTime, departureTime, price, boardingGate, totalSeats
- **Airplanes**: id, modelNumber, capacity
- **Airports**: id, name, code, address, cityId
- **Cities**: id, name
- **Seats**: id, airplaneId, row, col, type

### Booking Service
- **Bookings**: id, flightId, userId, status, noOfSeats, totalCost, createdAt, updatedAt

## 🔧 Configuration Details

### RabbitMQ Setup
- **Queue Name**: noti-queue
- **Connection**: amqp://localhost:5672
- **Consumer**: Notification Service
- **Producer**: Booking Service

### Email Configuration
- **Service**: Gmail SMTP
- **Port**: 587 (TLS)
- **Authentication**: App Password required
- **From**: airlinenoti228@gmail.com

### Port Assignments
- Frontend: 5173
- API Gateway: 3000
- Flights Service: 3001
- Booking Service: 3002
- Notification Service: 3003
- RabbitMQ: 5672
- RabbitMQ Management: 15672
- MySQL: 3306

## 🐛 Troubleshooting

### Common Issues

**1. CORS Errors**
- Ensure all services have CORS middleware configured
- Check frontend `.env` URLs match service ports

**2. Database Connection Failed**
- Verify MySQL is running
- Check credentials in `config.json`
- Ensure databases are created

**3. RabbitMQ Not Connected**
- Start RabbitMQ service
- Check port 5672 is not blocked
- Verify connection string in services

**4. Email Not Sending**
- Use Gmail App Password (not regular password)
- Enable "Less secure app access" or use OAuth2
- Check GMAIL_EMAIL and GMAIL_PASS in `.env`

**5. Port Already in Use**
- Kill process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  
  # Linux/Mac
  lsof -ti:3000 | xargs kill -9
  ```

**6. Token Expired**
- Re-login to get new JWT token
- Check JWT_EXPIRY in API Gateway `.env`

**7. Booking Expired**
- Complete payment within 5 minutes of booking creation
- Adjust expiry time in booking service if needed

## 🧪 Testing

### Manual Testing Flow

1. **Start all services** (API Gateway, Flights, Booking, Notification, Frontend)
2. **Open frontend**: http://localhost:5173
3. **Sign up**: Create new account
4. **Login**: Get JWT token
5. **Search flights**: Use flight search
6. **Book flight**: Select flight and seats
7. **Make payment**: Process payment
8. **Verify**:
   - Confirmation page appears
   - Email received
   - Booking visible in "My Bookings"
   - Database updated
   - RabbitMQ message consumed

### Testing Endpoints with Postman

Import the following endpoints:

**Auth**:
- POST http://localhost:3000/api/v1/signup
- POST http://localhost:3000/api/v1/signin

**Flights**:
- GET http://localhost:3000/flightsService/api/v1/flights
- GET http://localhost:3000/flightsService/api/v1/flights/1

**Bookings**:
- POST http://localhost:3000/bookingService/api/v1/bookings
- POST http://localhost:3000/bookingService/api/v1/bookings/payments

## 📈 Future Enhancements

- [ ] Admin dashboard for managing flights, cities, airports
- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Flight cancellation and refunds
- [ ] Seat selection UI
- [ ] Multi-city and round-trip support
- [ ] Price alerts and notifications
- [ ] Loyalty points system
- [ ] Mobile app (React Native)
- [ ] Docker containerization
- [ ] Kubernetes orchestration
- [ ] CI/CD pipeline
- [ ] Unit and integration tests
- [ ] API rate limiting
- [ ] Redis caching
- [ ] Logging with ELK stack
- [ ] Monitoring with Prometheus/Grafana

## 👨‍💻 Development

### Project Structure Details

**Backend Services** (API Gateway, Flights, Booking, Notification):
```
service/
├── src/
│   ├── config/           # Configuration files
│   ├── controllers/      # Request handlers
│   ├── middlewares/      # Auth, validation
│   ├── models/           # Sequelize models
│   ├── repositories/     # Database operations
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   ├── utils/            # Helpers, errors
│   ├── migrations/       # DB migrations
│   ├── seeders/          # Seed data
│   └── index.js          # Entry point
├── .env                  # Environment variables
├── package.json          # Dependencies
└── README.md             # Service docs
```

**Frontend**:
```
frontend/
├── src/
│   ├── components/       # Reusable components
│   │   ├── common/       # Button, Input, Card
│   │   └── layout/       # Navbar, Footer
│   ├── pages/            # Page components
│   ├── services/         # API services
│   ├── store/            # Zustand stores
│   ├── types/            # TypeScript types
│   ├── utils/            # Helpers, constants
│   ├── App.tsx           # Main app component
│   └── main.tsx          # Entry point
├── public/               # Static assets
├── index.html            # HTML template
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── vite.config.ts        # Vite config
└── tailwind.config.js    # Tailwind config
```

### Code Style

- **Backend**: CommonJS modules, Express.js patterns
- **Frontend**: ES6+ modules, TypeScript, functional components
- **Naming**: camelCase for variables, PascalCase for components
- **Database**: snake_case for columns, PascalCase for models

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/AmazingFeature`
3. Commit changes: `git commit -m 'Add AmazingFeature'`
4. Push to branch: `git push origin feature/AmazingFeature`
5. Open Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

**Susparsh Jakhmola**

## 📞 Support

For issues and questions:
- Create an issue in the repository
- Contact: airlinenoti228@gmail.com

## 🙏 Acknowledgments

- Express.js community
- React ecosystem
- Sequelize ORM
- RabbitMQ team
- Nodemailer developers
- Tailwind CSS creators

---

**Smart Sky** - Your trusted partner for seamless flight bookings and unforgettable journeys ✈️

*Built with ❤️ using Node.js, React, and TypeScript*
