# 💰 Budget Buddy

A modern, full-stack expense tracking application built with the MERN stack, featuring real-time updates, interactive charts, and secure authentication.

![CI Status](https://github.com/TheHarsh224/Budget_Buddy/workflows/CI/badge.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![React Version](https://img.shields.io/badge/react-18.2.0-blue.svg)

## 🚀 Live Demo

- **Frontend**: [https://budgetbuddy.web.app](https://budgetbuddy.web.app)
- **Backend API**: [https://budget-buddy-api.herokuapp.com](https://budget-buddy-api.herokuapp.com)

## 📸 Screenshots

<!-- Add screenshots here -->
![Dashboard](docs/screenshots/dashboard.png)
![Expense Form](docs/screenshots/expense-form.png)
![Analytics](docs/screenshots/analytics.png)

## ✨ Features

- 🔐 **Secure Authentication** - JWT-based login/register with bcrypt password hashing
- 💸 **Expense Management** - Add, edit, delete income and expenses with categories
- 📊 **Interactive Analytics** - Real-time charts showing spending patterns and trends
- 🔄 **Real-time Updates** - Socket.IO powered live updates across multiple tabs
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🛡️ **Security** - Rate limiting, input validation, and CORS protection
- 🧪 **Comprehensive Testing** - Unit tests, integration tests, and E2E tests
- 🚀 **CI/CD Pipeline** - Automated testing and deployment with GitHub Actions

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **React Router** - Client-side routing
- **Chart.js** - Interactive data visualization
- **Socket.IO Client** - Real-time communication
- **Axios** - HTTP client for API calls
- **CSS3** - Responsive styling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Socket.IO** - Real-time bidirectional communication
- **JWT** - JSON Web Token authentication
- **bcrypt** - Password hashing
- **Helmet** - Security middleware

### DevOps & Testing
- **Jest** - JavaScript testing framework
- **Supertest** - HTTP assertion library
- **Cypress** - End-to-end testing
- **GitHub Actions** - CI/CD pipeline
- **Firebase Hosting** - Frontend deployment
- **Heroku** - Backend deployment

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- MongoDB (local or Atlas)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/TheHarsh224/Budget_Buddy.git
cd Budget_Buddy
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your values
# MONGO_URI=mongodb://localhost:27017/budget_buddy
# JWT_SECRET=your-super-secret-jwt-key
# PORT=4000

# Start development server
npm run dev
```

The backend will be available at `http://localhost:4000`

### 3. Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Start development server
npm start
```

The frontend will be available at `http://localhost:3000`

### 4. Database Setup

#### Option A: Local MongoDB
```bash
# Install MongoDB locally
# Start MongoDB service
mongod
```

#### Option B: MongoDB Atlas (Recommended)
1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a free cluster
3. Get your connection string
4. Update `MONGO_URI` in backend `.env`

## 🔧 Environment Variables

### Backend (.env)
```env
# Database
MONGO_URI=mongodb://localhost:27017/budget_buddy
# or for Atlas: mongodb+srv://username:password@cluster.mongodb.net/budget_buddy

# Authentication
JWT_SECRET=your-super-secret-jwt-key-here

# Server
PORT=4000

# CORS (for production)
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```env
# API Configuration
REACT_APP_API_BASE=http://localhost:4000
REACT_APP_SOCKET_URL=http://localhost:4000
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd client
npm test
```

### E2E Tests
```bash
cd client
npx cypress open
```

### Run All Tests
```bash
# From root directory
npm run test:backend
npm run test:frontend
npm run test:e2e
```

## 🚀 Deployment

### Backend (Heroku)

```bash
cd backend

# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGO_URI="your-mongodb-uri"
heroku config:set JWT_SECRET="your-jwt-secret"
heroku config:set FRONTEND_URL="https://your-frontend-url"

# Deploy
git push heroku main
```

### Frontend (Firebase)

```bash
cd client

# Login to Firebase
firebase login

# Initialize hosting
firebase init hosting

# Build and deploy
npm run build
firebase deploy --only hosting
```

### Alternative: One-Click Deploy

[![Deploy to Heroku](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/TheHarsh224/Budget_Buddy)

## 📁 Project Structure

```
Budget_Buddy/
├── backend/                 # Node.js/Express API
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── tests/              # Backend tests
│   └── server.js           # Entry point
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context
│   │   ├── hooks/          # Custom hooks
│   │   └── api.js          # API client
│   ├── cypress/            # E2E tests
│   └── public/             # Static assets
├── .github/
│   └── workflows/          # CI/CD pipelines
├── docs/                   # Documentation
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### Expenses
- `GET /api/expenses` - Get user expenses
- `POST /api/expenses` - Create expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense

### Analytics
- `GET /api/analytics/monthly?year=2024` - Monthly analytics
- `GET /api/analytics/by-category` - Category breakdown

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow ESLint configuration
- Write tests for new features
- Update documentation
- Follow conventional commit messages

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Maintainer

**Harsh Taneja**
- GitHub: [@TheHarsh224](https://github.com/TheHarsh224)
- Email: nowayhome422@gmail.com

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - Frontend framework
- [Express.js](https://expressjs.com/) - Backend framework
- [MongoDB](https://www.mongodb.com/) - Database
- [Chart.js](https://www.chartjs.org/) - Data visualization
- [Socket.IO](https://socket.io/) - Real-time communication

## 📊 Project Status

- ✅ Authentication & Authorization
- ✅ Expense CRUD Operations
- ✅ Real-time Updates
- ✅ Data Visualization
- ✅ Responsive Design
- ✅ Testing Suite
- ✅ CI/CD Pipeline
- ✅ Production Deployment
- 🔄 User Management (Planned)
- 🔄 Data Export (Planned)
- 🔄 Mobile App (Planned)

## 🐛 Bug Reports

Found a bug? Please create an issue with:
- Clear description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)

## 💡 Feature Requests

Have an idea? We'd love to hear it! Create an issue with:
- Feature description
- Use case
- Proposed implementation (optional)

---

⭐ **Star this repository if you found it helpful!**