# SkillBridge

<div align="center">

![SkillBridge](https://img.shields.io/badge/SkillBridge-Platform-2563eb?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production%20Ready-10b981?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-1.0.0-2563eb?style=for-the-badge)

**A comprehensive platform connecting students with mentors for personalized learning sessions and courses**

[Features](#features) • [Tech Stack](#tech-stack) • [Installation](#installation) • [Usage](#usage) • [API Documentation](#api-documentation)

</div>

---

## 📖 Project Description

SkillBridge is a full-stack web application designed to bridge the gap between students seeking knowledge and mentors offering expertise. The platform facilitates one-on-one mentoring sessions, course purchases, and interactive discussions, creating a comprehensive learning ecosystem.

### Key Highlights:
- 🎓 **Student-Mentor Matching**: Students can browse and book sessions with qualified mentors
- 📚 **Course Marketplace**: Mentors create and sell courses, students purchase and access content
- 💬 **Discussion Forums**: Each course has a dedicated discussion board for Q&A
- 👨‍💼 **Admin Dashboard**: Complete platform management and user oversight
- 🔐 **Secure Authentication**: JWT-based authentication with role-based access control

---

## ✨ Features

### 🎓 Student Features
- **User Registration & Authentication**
  - Secure account creation with email validation
  - Password strength requirements (minimum 6 characters)
  - JWT token-based session management

- **Mentor Discovery**
  - Browse all available mentors on the platform
  - View mentor profiles and expertise areas
  - One-click session booking

- **Session Management**
  - Request mentoring sessions with mentors
  - View all session requests (pending, scheduled, rejected)
  - Track session status with real-time updates
  - Duplicate booking prevention for same mentor

- **Course Marketplace**
  - Browse all available courses
  - View course details (title, description, price, content)
  - Purchase courses securely
  - Access purchased course content anytime
  - Duplicate purchase prevention

- **Discussion Participation**
  - Engage in course-specific discussions
  - Post questions and comments (3-1000 characters)
  - View all discussion threads
  - Real-time discussion updates

### 👨‍🏫 Mentor Features
- **User Registration & Authentication**
  - Register as a mentor with expertise credentials
  - Secure login and session management

- **Session Request Management**
  - View all incoming session requests from students
  - Accept requests with date and time scheduling
  - Reject requests with automatic student notification
  - Past date prevention for scheduling
  - Required date/time validation

- **Course Creation**
  - Create unlimited courses
  - Set course details (title, description, price, content)
  - Price validation (must be positive)
  - Input trimming and validation
  - View all created courses

- **Course Management**
  - View course enrollment numbers
  - Access course discussions
  - Interact with students via forum

- **Discussion Participation**
  - Respond to student questions
  - Moderate course discussions
  - Foster learning community

### 👨‍💼 Admin Features
- **Platform Dashboard**
  - Real-time statistics overview
  - Total users count
  - Students count
  - Mentors count

- **User Management**
  - View all students with details
  - View all mentors with details
  - Delete user accounts
  - See join dates and user information

- **Data Oversight**
  - Monitor platform activity
  - Track user growth
  - Ensure platform integrity

### 💬 Discussion Forum Features
- **Course-Specific Discussions**
  - Separate discussion board for each course
  - Only enrolled students and course creators can participate

- **Message Management**
  - Post messages (3-1000 characters)
  - Character count validation
  - Automatic message trimming
  - User identification (name displayed)

- **Discussion View**
  - Chronological message display
  - Formatted timestamps
  - Auto-scroll to new messages
  - Manual refresh option

---

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js v14+
- **Framework**: Express.js v4.18.2
- **Database**: MongoDB v4+ with Mongoose ODM v7.0.0
- **Authentication**: 
  - JSON Web Tokens (jsonwebtoken v9.0.0)
  - Password Hashing (bcryptjs v2.4.3)
- **Middleware**: 
  - CORS enabled
  - JSON body parsing
  - Custom authentication middleware

### Frontend
- **Library**: React v18.2.0
- **Routing**: React Router DOM v6.10.0
- **HTTP Client**: Axios v1.3.0
- **Styling**: Custom CSS with CSS Variables
- **Components**: 
  - Functional components with hooks
  - Reusable UI components (Navbar, LoadingSpinner, ErrorMessage)

### Development Tools
- **Package Manager**: npm
- **Code Editor**: VS Code (recommended)
- **Version Control**: Git

---

## 📋 Prerequisites

Before installing SkillBridge, ensure you have the following installed:

### Required Software
- **Node.js**: Version 14.0.0 or higher
  - Check version: `node --version`
  - Download: [nodejs.org](https://nodejs.org/)

- **MongoDB**: Version 4.0.0 or higher
  - Check version: `mongod --version`
  - Download: [mongodb.com](https://www.mongodb.com/try/download/community)

- **npm**: Version 6.0.0 or higher (comes with Node.js)
  - Check version: `npm --version`

### Optional Tools
- **Postman**: For API testing
- **MongoDB Compass**: For database visualization
- **Git**: For version control

---

## 🚀 Installation

### 1. Clone the Repository
```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd "Skill Bridge"
```

### 2. Backend Setup

#### Install Dependencies
```bash
# Navigate to backend directory
cd backend

# Install all required packages
npm install
```

#### Configure Environment Variables
Create a `.env` file in the `backend` directory:

```env
# Server Configuration
PORT=5000

# Database Configuration
MONGO_URI=mongodb://localhost:27017/skillbridge

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Optional: MongoDB Atlas Connection (for production)
# MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/skillbridge?retryWrites=true&w=majority
```

**⚠️ Important Security Notes:**
- Change `JWT_SECRET` to a long, random string in production
- Never commit `.env` file to version control
- Use environment-specific values for different deployments

#### Start MongoDB Service

**macOS (with Homebrew):**
```bash
# Start MongoDB service
brew services start mongodb-community

# Verify MongoDB is running
mongosh
```

**Windows:**
```bash
# Start MongoDB service
net start MongoDB

# Or run manually
"C:\Program Files\MongoDB\Server\<version>\bin\mongod.exe"
```

**Linux (Ubuntu):**
```bash
# Start MongoDB service
sudo systemctl start mongod

# Enable MongoDB to start on boot
sudo systemctl enable mongod
```

#### Start Backend Server
```bash
# From backend directory
npm start

# Expected output:
# Server running on port 5000
# MongoDB connected: localhost
```

The backend API will be available at: `http://localhost:5000`

---

### 3. Frontend Setup

Open a new terminal window/tab:

#### Install Dependencies
```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install all required packages
npm install
```

#### Configure API Endpoint (Optional)
If your backend runs on a different port, update the API base URL:

Edit `frontend/src/services/api.js`:
```javascript
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Change port if needed
});
```

#### Start Frontend Development Server
```bash
# From frontend directory
npm start

# Expected output:
# Compiled successfully!
# Local:            http://localhost:3000
# On Your Network:  http://192.168.x.x:3000
```

The application will automatically open in your browser at: `http://localhost:3000`

---

## 🎯 Usage

### First Time Setup

1. **Access the Application**
   - Open browser and navigate to `http://localhost:3000`
   - You'll see the SkillBridge homepage

2. **Create Admin Account (First)**
   ```
   - Click "Get Started" button
   - Fill in registration form:
     * Name: Admin User
     * Email: admin@skillbridge.com
     * Password: admin123 (change this!)
     * Role: Select "Admin"
   - Click "Register"
   - Login with admin credentials
   ```

3. **Create Mentor Account**
   ```
   - Logout from admin account
   - Click "Get Started"
   - Fill in registration form:
     * Name: Jane Smith
     * Email: jane@example.com
     * Password: password123
     * Role: Select "Mentor"
   - Click "Register"
   - Login as mentor
   ```

4. **Create Student Account**
   ```
   - Logout
   - Register as Student
   - Login as student
   ```

---

### User Workflows

#### 👨‍🎓 Student Workflow

**Booking a Session:**
1. Login to student dashboard
2. Scroll to "Book a Session with a Mentor"
3. Browse available mentors
4. Click "Book Session" on desired mentor
5. Check "My Sessions" section for status updates
6. Wait for mentor to accept and schedule

**Purchasing a Course:**
1. Scroll to "Browse Courses" section
2. Review course details
3. Click "Purchase Course"
4. Confirm purchase in dialog
5. Course appears in "My Purchased Courses"
6. Click "View Course & Discussion" to access

**Participating in Discussions:**
1. Navigate to purchased course page
2. Read existing discussion threads
3. Type your message (3-1000 characters)
4. Click "Post Message"
5. Your message appears in the discussion
6. Click "Refresh Discussions" for updates

---

#### 👨‍🏫 Mentor Workflow

**Managing Session Requests:**
1. Login to mentor dashboard
2. View "Session Requests" section
3. For each request, choose to:
   - **Accept**: Select future date and time, click "Accept"
   - **Reject**: Click "Reject" button
4. Sessions update automatically

**Creating a Course:**
1. Click "Create New Course" button
2. Fill in course details:
   - Title: Clear, descriptive name
   - Description: What students will learn
   - Price: Amount in dollars (must be > 0)
   - Content: Detailed course material
3. Click "Create Course"
4. Course appears in "My Courses"

**Managing Discussions:**
1. Click "View Discussions" on any course
2. Read student questions
3. Respond with helpful answers
4. Foster learning community

---

#### 👨‍💼 Admin Workflow

**Monitoring Platform:**
1. Login to admin dashboard
2. View statistics dashboard:
   - Total Users
   - Total Students
   - Total Mentors
3. Numbers update automatically

**Managing Users:**
1. Scroll to "Students" or "Mentors" section
2. Review user list with details:
   - Name
   - Email
   - Joined Date
3. To remove a user:
   - Click "Delete" button
   - Confirm deletion
   - User is removed from platform

---

## 📁 Project Structure

```
Skill Bridge/
├── backend/                    # Backend API server
│   ├── config/
│   │   └── db.js              # MongoDB connection configuration
│   ├── controllers/           # Request handlers (currently unused)
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   ├── models/                # MongoDB schemas
│   │   ├── User.js            # User model (Student/Mentor/Admin)
│   │   ├── Course.js          # Course model
│   │   ├── Session.js         # Mentoring session model
│   │   ├── Purchase.js        # Course purchase model
│   │   └── Discussion.js      # Discussion message model
│   ├── routes/                # API route definitions
│   │   ├── auth.js            # Authentication routes (register, login)
│   │   ├── student.js         # Student-specific routes
│   │   ├── mentor.js          # Mentor-specific routes
│   │   ├── admin.js           # Admin-specific routes
│   │   └── discussion.js      # Discussion forum routes
│   ├── .env                   # Environment variables (create this)
│   ├── package.json           # Backend dependencies
│   └── server.js              # Entry point
│
├── frontend/                  # React frontend application
│   ├── public/
│   │   └── index.html         # HTML template
│   ├── src/
│   │   ├── components/        # Reusable React components
│   │   │   ├── Navbar.js      # Navigation bar
│   │   │   ├── LoadingSpinner.js  # Loading indicator
│   │   │   └── ErrorMessage.js    # Error display
│   │   ├── pages/             # Page components
│   │   │   ├── HomePage.js          # Landing page
│   │   │   ├── RegisterPage.js      # Registration form
│   │   │   ├── LoginPage.js         # Login form
│   │   │   ├── StudentDashboard.js  # Student interface
│   │   │   ├── MentorDashboard.js   # Mentor interface
│   │   │   ├── AdminDashboard.js    # Admin interface
│   │   │   └── CoursePage.js        # Course details & discussions
│   │   ├── services/
│   │   │   └── api.js         # API service layer (Axios)
│   │   ├── styles/            # Component-specific CSS
│   │   │   ├── Navbar.css
│   │   │   ├── LoadingSpinner.css
│   │   │   ├── ErrorMessage.css
│   │   │   ├── StudentDashboard.css
│   │   │   ├── MentorDashboard.css
│   │   │   ├── AdminDashboard.css
│   │   │   └── CoursePage.css
│   │   ├── utils/
│   │   │   └── helpers.js     # Utility functions
│   │   ├── App.js             # Main application component
│   │   ├── App.css            # Global styles
│   │   ├── index.js           # React entry point
│   │   └── index.css          # Base CSS
│   ├── package.json           # Frontend dependencies
│   └── README files...        # Component documentation
│
├── README.md                  # This file
├── TESTING_REPORT.md         # Testing documentation
├── STYLING_COMPLETION_SUMMARY.md  # Styling documentation
└── FINAL_STYLING_POLISH.md   # Implementation details
```

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication
All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

### Authentication Routes

#### Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "userId": "507f1f77bcf86cd799439011"
}
```

---

#### Login User
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "student",
  "name": "John Doe"
}
```

---

### Student Routes

#### Get All Mentors
```http
GET /api/student/mentors
Headers: Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "role": "mentor"
  }
]
```

---

#### Book Session
```http
POST /api/student/session
Headers: Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "mentorId": "507f1f77bcf86cd799439011"
}
```

**Response (201):**
```json
{
  "message": "Session request sent successfully"
}
```

---

#### Get Student Sessions
```http
GET /api/student/sessions
Headers: Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "mentorId": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Jane Smith"
    },
    "status": "not_seen",
    "scheduledDate": null,
    "scheduledTime": null
  }
]
```

---

#### Get All Courses
```http
GET /api/student/courses
Headers: Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "React Basics",
    "description": "Learn React fundamentals",
    "price": 99.99,
    "mentorId": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Jane Smith"
    }
  }
]
```

---

#### Purchase Course
```http
POST /api/student/purchase/:courseId
Headers: Authorization: Bearer <token>
```

**Response (201):**
```json
{
  "message": "Course purchased successfully"
}
```

---

#### Get Purchased Courses
```http
GET /api/student/purchased
Headers: Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "React Basics",
    "description": "Learn React fundamentals",
    "price": 99.99,
    "content": "Module 1: Introduction...",
    "mentorId": {
      "name": "Jane Smith"
    }
  }
]
```

---

### Mentor Routes

#### Get Mentor Sessions
```http
GET /api/mentor/sessions
Headers: Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "studentId": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "John Doe"
    },
    "status": "not_seen",
    "scheduledDate": null,
    "scheduledTime": null
  }
]
```

---

#### Accept Session
```http
PUT /api/mentor/session/:id/accept
Headers: Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "scheduledDate": "2025-10-15",
  "scheduledTime": "14:00"
}
```

**Response (200):**
```json
{
  "message": "Session accepted and scheduled"
}
```

---

#### Reject Session
```http
PUT /api/mentor/session/:id/reject
Headers: Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Session rejected"
}
```

---

#### Create Course
```http
POST /api/mentor/course
Headers: Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "React Basics",
  "description": "Learn React fundamentals",
  "price": 99.99,
  "content": "Module 1: Introduction\nModule 2: Components..."
}
```

**Response (201):**
```json
{
  "message": "Course created successfully",
  "courseId": "507f1f77bcf86cd799439011"
}
```

---

#### Get Mentor Courses
```http
GET /api/mentor/courses
Headers: Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "React Basics",
    "description": "Learn React fundamentals",
    "price": 99.99,
    "content": "Module 1: Introduction...",
    "mentorId": "507f1f77bcf86cd799439012"
  }
]
```

---

### Admin Routes

#### Get All Users
```http
GET /api/admin/users
Headers: Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "students": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2025-10-01T10:30:00.000Z"
    }
  ],
  "mentors": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "createdAt": "2025-10-02T14:20:00.000Z"
    }
  ]
}
```

---

#### Delete User
```http
DELETE /api/admin/user/:id
Headers: Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "User deleted successfully"
}
```

---

### Discussion Routes

#### Get Course Discussions
```http
GET /api/discussion/:courseId
Headers: Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "userId": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "John Doe"
    },
    "message": "Great course! Quick question about React hooks...",
    "createdAt": "2025-10-09T10:30:00.000Z"
  }
]
```

---

#### Post Message
```http
POST /api/discussion/:courseId
Headers: Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "message": "This is a great explanation, thanks!"
}
```

**Response (201):**
```json
{
  "message": "Discussion message posted"
}
```

---

## 🎨 Styling Guide

### CSS Variables
The application uses CSS variables for consistent theming:

```css
:root {
  --primary-blue: #2563eb;
  --primary-dark: #1e40af;
  --primary-light: #3b82f6;
  --success-green: #10b981;
  --danger-red: #ef4444;
  --warning-yellow: #f59e0b;
  --gray-light: #f3f4f6;
  --gray-medium: #9ca3af;
  --gray-dark: #374151;
  --text-dark: #1f2937;
  --border-color: #e5e7eb;
  --shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
}
```

### Button Classes
- `.btn-primary` - Blue primary button
- `.btn-success` - Green success button
- `.btn-danger` - Red danger button
- `.btn-secondary` - Gray secondary button
- `.btn-outline` - Outlined button
- `.btn-sm` - Small button
- `.btn-lg` - Large button

### Grid System
- `.grid-2` - 2-column grid
- `.grid-3` - 3-column grid
- `.grid-4` - 4-column grid

### Status Badges
- `.badge-success` - Green badge
- `.badge-danger` - Red badge
- `.badge-warning` - Yellow badge
- `.badge-info` - Blue badge

---

## 🧪 Testing

### Manual Testing
Refer to `TESTING_REPORT.md` for comprehensive testing guide covering:
- Authentication flows
- Student features
- Mentor features
- Admin features
- Discussion forums
- Edge cases and validation

### Testing Checklist
- ✅ User registration (all roles)
- ✅ User login (role-based redirect)
- ✅ Token expiration handling
- ✅ Session booking (with duplicate prevention)
- ✅ Course purchase (with duplicate prevention)
- ✅ Course creation (with validation)
- ✅ Discussion posting (with validation)
- ✅ Admin user management
- ✅ Error handling throughout

---

## 🐛 Troubleshooting

### Common Issues

#### Backend won't start
```bash
Error: Cannot find module 'express'
Solution: Run npm install in backend directory
```

#### MongoDB connection failed
```bash
Error: connect ECONNREFUSED 127.0.0.1:27017
Solution: Ensure MongoDB service is running
# Mac: brew services start mongodb-community
# Windows: net start MongoDB
# Linux: sudo systemctl start mongod
```

#### Frontend shows "Network Error"
```bash
Problem: Cannot connect to backend API
Solution: 
1. Check backend is running on port 5000
2. Verify baseURL in frontend/src/services/api.js
3. Check CORS is enabled in backend
```

#### Token expired error
```bash
Problem: 401 Unauthorized errors
Solution: 
1. Logout and login again
2. Token automatically expires and redirects
3. Check JWT_SECRET matches in .env
```

#### Port already in use
```bash
Error: Port 5000 is already in use
Solution:
# Find process using port
lsof -i :5000  # Mac/Linux
netstat -ano | findstr :5000  # Windows

# Kill process or change PORT in .env
```

---

## 🚀 Deployment

### Production Checklist

#### Backend
- [ ] Set strong `JWT_SECRET` in environment variables
- [ ] Use MongoDB Atlas or managed MongoDB instance
- [ ] Update `MONGO_URI` to production database
- [ ] Set `NODE_ENV=production`
- [ ] Enable CORS for frontend domain only
- [ ] Add rate limiting middleware
- [ ] Add request logging
- [ ] Set up SSL/TLS certificates

#### Frontend
- [ ] Update API base URL to production backend
- [ ] Build production bundle: `npm run build`
- [ ] Optimize images and assets
- [ ] Enable service worker for caching
- [ ] Configure domain and hosting
- [ ] Set up CDN for static assets
- [ ] Add analytics (optional)

### Deployment Options

#### Backend Deployment
- **Heroku**: Easy deployment with add-ons
- **AWS EC2**: Full control, scalable
- **DigitalOcean**: Simple VPS hosting
- **Railway**: Modern deployment platform

#### Frontend Deployment
- **Vercel**: Optimized for React
- **Netlify**: Simple drag-and-drop
- **AWS S3 + CloudFront**: Scalable static hosting
- **GitHub Pages**: Free for public repos

#### Database Hosting
- **MongoDB Atlas**: Managed MongoDB (recommended)
- **AWS DocumentDB**: MongoDB-compatible
- **mLab**: MongoDB hosting service

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/AmazingFeature`
3. **Commit changes**: `git commit -m 'Add some AmazingFeature'`
4. **Push to branch**: `git push origin feature/AmazingFeature`
5. **Open a Pull Request**

### Code Standards
- Follow existing code style
- Add comments for complex logic
- Update documentation for new features
- Test thoroughly before submitting

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👥 Authors

- **Development Team** - Initial work and implementation
- **Contributors** - Thanks to all who have contributed!

---

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB for the flexible database
- Express.js for the robust backend framework
- All open-source contributors

---

## 📞 Support

For support, email support@skillbridge.com or create an issue in the repository.

---

## 🔄 Version History

### Version 1.0.0 (October 9, 2025)
- ✅ Initial release
- ✅ Complete authentication system
- ✅ Student dashboard with session booking and course purchase
- ✅ Mentor dashboard with session management and course creation
- ✅ Admin dashboard with user management
- ✅ Discussion forum for courses
- ✅ Comprehensive validation and error handling
- ✅ Responsive design with blue theme
- ✅ Production-ready codebase

---

<div align="center">

**Built with ❤️ for learners and mentors worldwide**

⭐ Star this repo if you found it helpful!

</div>
