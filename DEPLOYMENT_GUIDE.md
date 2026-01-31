# 🚀 SkillBridge Deployment Guide

Complete guide for deploying SkillBridge to production environments.

---

## Table of Contents
1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Environment Configuration](#environment-configuration)
3. [Backend Deployment](#backend-deployment)
4. [Frontend Deployment](#frontend-deployment)
5. [Database Setup](#database-setup)
6. [SSL/HTTPS Configuration](#ssl-https-configuration)
7. [Monitoring & Maintenance](#monitoring--maintenance)

---

## 📋 Pre-Deployment Checklist

### Security
- [ ] Change default JWT_SECRET to strong random string
- [ ] Review and update CORS settings for production domains
- [ ] Remove all console.log statements from production code
- [ ] Ensure no sensitive data in version control (.env in .gitignore)
- [ ] Set up environment variables on hosting platform
- [ ] Enable rate limiting for API endpoints
- [ ] Configure proper error handling (no stack traces in production)

### Code Quality
- [ ] All tests passing (run manual testing protocol)
- [ ] No compilation errors or warnings
- [ ] Code reviewed and optimized
- [ ] Remove unused dependencies
- [ ] Minify and bundle assets

### Database
- [ ] Backup current database
- [ ] Set up production database (MongoDB Atlas recommended)
- [ ] Configure database indexes for performance
- [ ] Set up automated backups
- [ ] Test database connection from deployment environment

### Documentation
- [ ] README.md complete and accurate
- [ ] API documentation up to date
- [ ] Environment variables documented
- [ ] Deployment process documented

---

## ⚙️ Environment Configuration

### Backend Environment Variables

Create production `.env` file:

```env
# Production Environment Configuration

# Server
NODE_ENV=production
PORT=5000

# Database - MongoDB Atlas
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/skillbridge?retryWrites=true&w=majority

# JWT Authentication
JWT_SECRET=<generate-strong-random-string-here>

# CORS - Frontend Domain
FRONTEND_URL=https://your-frontend-domain.com

# Optional: Logging
LOG_LEVEL=info
```

**Generate Strong JWT Secret:**
```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Or using OpenSSL
openssl rand -hex 64
```

### Frontend Environment Variables

Create `.env.production` in frontend directory:

```env
REACT_APP_API_URL=https://your-backend-domain.com/api
REACT_APP_ENV=production
```

---

## 🖥️ Backend Deployment

### Option 1: Heroku (Recommended for Beginners)

#### Prerequisites
- Heroku account (free tier available)
- Heroku CLI installed

#### Steps

1. **Install Heroku CLI**
```bash
# macOS
brew tap heroku/brew && brew install heroku

# Windows (using installer)
# Download from: https://devcenter.heroku.com/articles/heroku-cli

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

2. **Login to Heroku**
```bash
heroku login
```

3. **Prepare Backend**
```bash
cd backend

# Initialize git if not already
git init

# Add .gitignore
echo "node_modules/
.env
*.log" > .gitignore
```

4. **Create Heroku App**
```bash
heroku create skillbridge-api

# Or specify a custom name
heroku create your-app-name-api
```

5. **Configure Environment Variables**
```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_generated_secret_here
heroku config:set MONGO_URI=your_mongodb_atlas_uri_here
```

6. **Add Procfile**
Create `Procfile` in backend directory:
```
web: node server.js
```

7. **Deploy**
```bash
git add .
git commit -m "Prepare for Heroku deployment"
git push heroku master

# Or if using main branch
git push heroku main
```

8. **Verify Deployment**
```bash
heroku open
heroku logs --tail
```

Your backend will be available at: `https://skillbridge-api.herokuapp.com`

---

### Option 2: AWS EC2 (Advanced)

#### Prerequisites
- AWS account
- Basic Linux knowledge
- SSH key pair

#### Steps

1. **Launch EC2 Instance**
- Login to AWS Console
- Go to EC2 Dashboard
- Click "Launch Instance"
- Choose Ubuntu Server 22.04 LTS
- Select instance type (t2.micro for free tier)
- Configure security group:
  - SSH (port 22) from your IP
  - HTTP (port 80) from anywhere
  - HTTPS (port 443) from anywhere
  - Custom TCP (port 5000) from anywhere
- Launch and download key pair

2. **Connect to Instance**
```bash
chmod 400 your-key.pem
ssh -i your-key.pem ubuntu@your-ec2-public-ip
```

3. **Install Node.js and MongoDB**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version
npm --version

# Install MongoDB (optional if using Atlas)
sudo apt install -y mongodb

# Install PM2 (process manager)
sudo npm install -g pm2
```

4. **Deploy Application**
```bash
# Clone repository
git clone <your-repo-url>
cd "Skill Bridge/backend"

# Install dependencies
npm install --production

# Create .env file
nano .env
# Paste your production environment variables

# Start with PM2
pm2 start server.js --name skillbridge-api
pm2 startup
pm2 save

# Monitor
pm2 status
pm2 logs skillbridge-api
```

5. **Configure Nginx as Reverse Proxy**
```bash
# Install Nginx
sudo apt install -y nginx

# Create Nginx configuration
sudo nano /etc/nginx/sites-available/skillbridge

# Add configuration:
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/skillbridge /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

6. **Set Up SSL with Let's Encrypt**
```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obtain SSL certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal is configured automatically
sudo certbot renew --dry-run
```

---

### Option 3: DigitalOcean App Platform

#### Steps

1. **Create Account** at digitalocean.com
2. **Create New App**
   - Choose "Apps" from dashboard
   - Click "Create App"
   - Connect your GitHub repository
   - Select backend directory

3. **Configure Build Settings**
   - Build Command: `npm install`
   - Run Command: `node server.js`
   - HTTP Port: 5000

4. **Add Environment Variables**
   - Go to "Settings" → "App-Level Environment Variables"
   - Add all variables from .env

5. **Deploy**
   - Click "Create Resources"
   - Wait for deployment to complete

---

## 🎨 Frontend Deployment

### Option 1: Vercel (Recommended)

#### Prerequisites
- Vercel account (free)
- GitHub repository

#### Steps

1. **Visit vercel.com** and sign up with GitHub

2. **Import Project**
   - Click "New Project"
   - Import your repository
   - Select frontend directory

3. **Configure Project**
   - Framework Preset: Create React App
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `build`

4. **Environment Variables**
   - Add `REACT_APP_API_URL` with your backend URL
   - Example: `https://skillbridge-api.herokuapp.com/api`

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your site will be live at: `https://your-project.vercel.app`

6. **Custom Domain** (Optional)
   - Go to Project Settings → Domains
   - Add your custom domain
   - Follow DNS configuration instructions

---

### Option 2: Netlify

#### Steps

1. **Create Account** at netlify.com

2. **Deploy via Git**
   - Click "New site from Git"
   - Connect GitHub repository
   - Select frontend directory

3. **Build Settings**
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/build`

4. **Environment Variables**
   - Go to Site settings → Environment variables
   - Add `REACT_APP_API_URL`

5. **Deploy**
   - Click "Deploy site"
   - Site will be available at: `https://random-name.netlify.app`

6. **Custom Domain**
   - Go to Domain settings
   - Add custom domain
   - Update DNS records

---

### Option 3: AWS S3 + CloudFront

#### Steps

1. **Build Production Bundle**
```bash
cd frontend
npm run build
```

2. **Create S3 Bucket**
   - Go to AWS S3 Console
   - Create bucket with unique name
   - Uncheck "Block all public access"
   - Enable static website hosting

3. **Upload Files**
```bash
# Install AWS CLI
# Then sync build folder
aws s3 sync build/ s3://your-bucket-name --acl public-read
```

4. **Configure CloudFront** (Optional but recommended)
   - Create CloudFront distribution
   - Set S3 bucket as origin
   - Configure caching
   - Add custom SSL certificate

---

## 🗄️ Database Setup

### MongoDB Atlas (Recommended)

#### Steps

1. **Create Account** at mongodb.com/cloud/atlas

2. **Create Cluster**
   - Click "Build a Cluster"
   - Choose Free tier (M0)
   - Select cloud provider and region
   - Cluster name: `skillbridge`

3. **Configure Security**
   - Database Access:
     - Create database user
     - Username: `skillbridge_admin`
     - Password: Generate secure password
     - Privileges: Read and write to any database
   
   - Network Access:
     - Add IP address
     - For production: Add your server IP
     - For development: Allow from anywhere (0.0.0.0/0)

4. **Get Connection String**
   - Click "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password
   - Replace `<dbname>` with `skillbridge`

```
mongodb+srv://skillbridge_admin:<password>@cluster0.xxxxx.mongodb.net/skillbridge?retryWrites=true&w=majority
```

5. **Test Connection**
```bash
# Using MongoDB Compass or mongosh
mongosh "mongodb+srv://skillbridge_admin:<password>@cluster0.xxxxx.mongodb.net/skillbridge"
```

6. **Configure Backups**
   - Go to cluster settings
   - Enable automated backups
   - Set backup schedule

7. **Set Up Indexes** (for performance)
```javascript
// Connect to your database
use skillbridge

// Create indexes
db.users.createIndex({ email: 1 }, { unique: true })
db.courses.createIndex({ mentorId: 1 })
db.sessions.createIndex({ studentId: 1, mentorId: 1 })
db.purchases.createIndex({ studentId: 1, courseId: 1 })
db.discussions.createIndex({ courseId: 1 })
```

---

## 🔐 SSL/HTTPS Configuration

### Using Let's Encrypt (Free)

For EC2 or VPS deployments:

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Test auto-renewal
sudo certbot renew --dry-run
```

### Using Cloudflare (Free SSL)

1. Add your domain to Cloudflare
2. Update nameservers at your domain registrar
3. Enable "Always Use HTTPS" in SSL/TLS settings
4. Set SSL mode to "Full" or "Full (strict)"

---

## 📊 Monitoring & Maintenance

### Application Monitoring

#### Using PM2 (for Node.js)
```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs

# Restart app
pm2 restart skillbridge-api

# Auto-restart on crashes
pm2 startup
pm2 save
```

#### Error Logging
Install Winston for production logging:

```bash
npm install winston
```

Add to `server.js`:
```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}
```

### Performance Monitoring

#### Free Options:
- **New Relic** - Application performance monitoring
- **DataDog** - Infrastructure monitoring
- **LogRocket** - Frontend error tracking
- **Sentry** - Error tracking

### Database Backups

#### MongoDB Atlas
- Automatic backups enabled by default
- Configure retention period
- Test restore procedure

#### Manual Backups
```bash
# Backup
mongodump --uri="mongodb+srv://..." --out=/backup/$(date +%Y%m%d)

# Restore
mongorestore --uri="mongodb+srv://..." /backup/20251009
```

### Health Checks

Add health check endpoint to backend:

```javascript
// In server.js
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'healthy',
    timestamp: new Date(),
    uptime: process.uptime()
  });
});
```

### Uptime Monitoring

Free services:
- **UptimeRobot** - 50 monitors free
- **Pingdom** - Basic monitoring
- **StatusCake** - Website monitoring

---

## 🔄 Continuous Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "skillbridge-api"
          heroku_email: "your-email@example.com"
          appdir: "backend"

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID}}
          vercel-project-id: ${{ secrets.PROJECT_ID}}
          working-directory: ./frontend
```

---

## 🐛 Troubleshooting Production Issues

### Backend Issues

**502 Bad Gateway**
- Check if backend process is running: `pm2 status`
- Check Nginx configuration: `sudo nginx -t`
- Check logs: `pm2 logs` or `sudo tail -f /var/log/nginx/error.log`

**Database Connection Failed**
- Verify MongoDB Atlas IP whitelist
- Check connection string in environment variables
- Test connection: `mongosh "your-connection-string"`

**Memory Issues**
- Increase instance size
- Add swap space (Linux)
- Check for memory leaks: `pm2 monit`

### Frontend Issues

**API Calls Failing**
- Check CORS configuration on backend
- Verify API URL in frontend environment variables
- Check browser console for errors
- Test API directly with Postman

**Build Failures**
- Clear cache: `npm cache clean --force`
- Delete node_modules: `rm -rf node_modules && npm install`
- Check Node version compatibility

---

## 📈 Scaling Considerations

### When to Scale

Scale when you experience:
- High response times (> 1 second)
- Memory usage consistently > 80%
- CPU usage consistently > 70%
- Growing user base

### Horizontal Scaling

**Backend:**
- Deploy multiple instances behind load balancer
- Use Redis for session management
- Implement caching strategy

**Database:**
- MongoDB Atlas auto-scaling
- Read replicas for read-heavy operations
- Sharding for large datasets

**Frontend:**
- CDN for static assets
- Code splitting
- Lazy loading components

---

## ✅ Post-Deployment Checklist

- [ ] All endpoints responding correctly
- [ ] SSL certificate installed and working
- [ ] Custom domain configured
- [ ] Database connected and accessible
- [ ] Environment variables set correctly
- [ ] Error logging configured
- [ ] Monitoring tools set up
- [ ] Backup strategy in place
- [ ] Documentation updated with production URLs
- [ ] Team notified of deployment
- [ ] Health check endpoint working
- [ ] CORS configured for frontend domain
- [ ] Rate limiting enabled
- [ ] Security headers configured

---

## 📞 Support

For deployment issues:
- Check logs first
- Review this guide
- Contact support@skillbridge.com
- Create issue in repository

---

**Last Updated:** October 9, 2025  
**Version:** 1.0.0
