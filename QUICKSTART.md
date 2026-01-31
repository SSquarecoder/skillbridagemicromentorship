# ⚡ SkillBridge Quick Start Guide

Get SkillBridge up and running in 5 minutes!

## 🎯 Prerequisites Check

Before starting, verify you have:

```bash
# Check Node.js version (need 14+)
node --version

# Check npm version (need 6+)
npm --version

# Check MongoDB (need 4+)
mongod --version
```

If any are missing, install them first from the [Prerequisites](#prerequisites) section below.

---

## 🚀 Quick Start Steps

### Step 1: Clone & Navigate (30 seconds)

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project
cd "Skill Bridge"
```

### Step 2: Backend Setup (2 minutes)

```bash
# Go to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file - change JWT_SECRET!
# Use: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
nano .env  # or use your preferred editor
```

**Minimal .env setup:**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/skillbridge
JWT_SECRET=<paste_your_generated_secret_here>
```

### Step 3: Start MongoDB (30 seconds)

```bash
# macOS (Homebrew)
brew services start mongodb-community

# Windows
net start MongoDB

# Linux
sudo systemctl start mongod
```

### Step 4: Start Backend (30 seconds)

```bash
# From backend directory
npm start

# Should see:
# ╔════════════════════════════════════════╗
# ║     SkillBridge API Server Running     ║
# ╚════════════════════════════════════════╝
```

### Step 5: Frontend Setup (1 minute)

Open a **NEW terminal** window:

```bash
# Navigate to frontend (from project root)
cd "Skill Bridge/frontend"

# Install dependencies
npm install

# Start frontend
npm start
```

Browser opens automatically at `http://localhost:3000` 🎉

---

## 🎓 First Time Usage

### 1. Create Admin Account (30 seconds)

1. Click **"Get Started"** button
2. Fill in:
   - Name: `Admin User`
   - Email: `admin@skillbridge.com`
   - Password: `admin123`
   - Role: **Admin**
3. Click **"Register"**
4. Login with same credentials

### 2. Create Mentor Account (30 seconds)

1. Logout from admin
2. Click **"Get Started"**
3. Fill in:
   - Name: `Jane Smith`
   - Email: `jane@example.com`
   - Password: `password123`
   - Role: **Mentor**
4. Register and login

### 3. Create a Course (1 minute)

As the mentor:

1. Click **"Create New Course"**
2. Fill in:
   - Title: `React Basics`
   - Description: `Learn React fundamentals`
   - Price: `99.99`
   - Content: `Module 1: Introduction to React...`
3. Click **"Create Course"**

### 4. Create Student and Test (2 minutes)

1. Logout and register as **Student**
2. Book a session with Jane
3. Purchase the React Basics course
4. Navigate to course and post a message

---

## 📁 Project URLs

Once running:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health
- **API Info**: http://localhost:5000/api

---

## 🆘 Troubleshooting

### Backend won't start

**Error**: `Cannot find module 'express'`
```bash
# Solution:
cd backend
rm -rf node_modules package-lock.json
npm install
```

### MongoDB connection failed

**Error**: `MongoNetworkError`
```bash
# Check MongoDB is running:
# macOS:
brew services list | grep mongodb

# Windows:
sc query MongoDB

# Linux:
sudo systemctl status mongod

# If not running, start it (see Step 3)
```

### Frontend shows Network Error

**Problem**: Cannot connect to backend

```bash
# Check backend is running on port 5000
# Check this URL in browser: http://localhost:5000/health

# If not working:
cd backend
npm start
```

### Port already in use

**Error**: `Port 5000 is already in use`
```bash
# Find and kill process:
# macOS/Linux:
lsof -ti:5000 | xargs kill -9

# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Or change port in backend/.env:
PORT=5001
```

---

## 🛑 Stop Everything

```bash
# Stop frontend: Ctrl+C in terminal
# Stop backend: Ctrl+C in terminal

# Stop MongoDB:
# macOS:
brew services stop mongodb-community

# Windows:
net stop MongoDB

# Linux:
sudo systemctl stop mongod
```

---

## 📚 Next Steps

Now that you're running:

1. **Read the full documentation**: [README.md](README.md)
2. **Learn the API**: [API Documentation](README.md#api-documentation)
3. **Deploy to production**: [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)
4. **Test everything**: [TESTING_REPORT.md](TESTING_REPORT.md)
5. **Contribute**: [CONTRIBUTING.md](CONTRIBUTING.md)

---

## 💡 Tips

- **Keep both terminals open** (one for backend, one for frontend)
- **Check the console** for errors if something doesn't work
- **The backend must run first** before starting the frontend
- **MongoDB must be running** before starting the backend
- **Use the health check** (`/health`) to verify backend is running

---

## 📋 Prerequisites (Detailed)

### Install Node.js

**macOS:**
```bash
brew install node
```

**Windows:**
Download from [nodejs.org](https://nodejs.org/) and run installer

**Linux:**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Install MongoDB

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
```

**Windows:**
Download from [mongodb.com](https://www.mongodb.com/try/download/community)

**Linux:**
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
```

---

## ✅ Verification Checklist

After setup, verify:

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] MongoDB connected (check backend console)
- [ ] Can access http://localhost:3000
- [ ] Can register a new user
- [ ] Can login successfully
- [ ] Can navigate between pages
- [ ] No console errors

---

## 🎉 Success!

You should now see:
- ✅ Backend API running
- ✅ Frontend application loaded
- ✅ MongoDB connected
- ✅ Able to register and login

**Ready to learn and teach on SkillBridge! 🎓**

---

## 📞 Need Help?

- **Documentation**: Check [README.md](README.md)
- **Issues**: Create a GitHub issue
- **Email**: support@skillbridge.com

---

**Last Updated**: October 9, 2025  
**Version**: 1.0.0  
**Time to Complete**: ~5 minutes
