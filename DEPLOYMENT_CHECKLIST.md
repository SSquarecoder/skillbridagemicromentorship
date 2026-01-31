# 🚀 Production Deployment Checklist

Use this checklist to ensure a smooth deployment of SkillBridge to production.

---

## 📋 Pre-Deployment Checklist

### Code Quality
- [ ] All features working in development
- [ ] No console.log statements in production code
- [ ] No commented-out code
- [ ] Code follows style guidelines
- [ ] Error handling comprehensive
- [ ] Loading states implemented
- [ ] Empty states handled

### Testing
- [ ] Manual testing completed (TESTING_REPORT.md)
- [ ] Authentication tested (all roles)
- [ ] Student features tested
- [ ] Mentor features tested
- [ ] Admin features tested
- [ ] Discussion forum tested
- [ ] Edge cases covered
- [ ] Mobile responsiveness tested
- [ ] Browser compatibility tested (Chrome, Firefox, Safari)

### Security
- [ ] JWT_SECRET changed from default
- [ ] Strong, random JWT_SECRET generated
- [ ] No sensitive data in version control
- [ ] .env files not committed
- [ ] Input validation on all forms
- [ ] SQL injection prevention (using Mongoose)
- [ ] XSS protection implemented
- [ ] CORS configured for production
- [ ] Security headers added

### Documentation
- [ ] README.md complete
- [ ] API documentation accurate
- [ ] Environment variables documented
- [ ] Deployment instructions clear
- [ ] CHANGELOG.md updated
- [ ] Version number correct

---

## 🗄️ Database Setup

### MongoDB Atlas (Recommended)

- [ ] MongoDB Atlas account created
- [ ] Cluster created (M0 free tier or higher)
- [ ] Database user created with strong password
- [ ] IP whitelist configured
  - Development: Your IP or 0.0.0.0/0
  - Production: Server IP only
- [ ] Connection string obtained
- [ ] Connection string tested
- [ ] Backups configured
- [ ] Monitoring enabled

### Database Indexes (Performance)

```javascript
// Run in MongoDB shell or Compass
use skillbridge

// User indexes
db.users.createIndex({ email: 1 }, { unique: true })

// Course indexes
db.courses.createIndex({ mentorId: 1 })
db.courses.createIndex({ price: 1 })

// Session indexes
db.sessions.createIndex({ studentId: 1, mentorId: 1 })
db.sessions.createIndex({ status: 1 })

// Purchase indexes
db.purchases.createIndex({ studentId: 1, courseId: 1 })

// Discussion indexes
db.discussions.createIndex({ courseId: 1, createdAt: -1 })
```

- [ ] Indexes created
- [ ] Query performance tested

---

## 🖥️ Backend Deployment

### Environment Variables

Create production `.env` file with:

```env
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/skillbridge?retryWrites=true&w=majority
JWT_SECRET=<your-strong-random-secret>
FRONTEND_URL=https://your-frontend-domain.com
```

- [ ] All environment variables set
- [ ] JWT_SECRET is strong and random
- [ ] MONGO_URI points to production database
- [ ] FRONTEND_URL is production domain
- [ ] No default/example values

### Choose Your Hosting Platform

#### Option A: Heroku

- [ ] Heroku account created
- [ ] Heroku CLI installed
- [ ] App created: `heroku create skillbridge-api`
- [ ] Environment variables set via `heroku config:set`
- [ ] Procfile created: `web: node server.js`
- [ ] Git repository initialized
- [ ] Pushed to Heroku: `git push heroku main`
- [ ] Logs checked: `heroku logs --tail`
- [ ] App URL obtained
- [ ] Health check tested: `https://your-app.herokuapp.com/health`

#### Option B: AWS EC2

- [ ] EC2 instance launched (Ubuntu 22.04 LTS)
- [ ] Security groups configured (ports 22, 80, 443, 5000)
- [ ] SSH key pair downloaded
- [ ] Connected to instance via SSH
- [ ] Node.js installed
- [ ] PM2 installed globally
- [ ] Repository cloned
- [ ] Dependencies installed
- [ ] .env file created
- [ ] App started with PM2: `pm2 start server.js`
- [ ] PM2 set to startup: `pm2 startup && pm2 save`
- [ ] Nginx installed and configured
- [ ] SSL certificate obtained (Let's Encrypt)
- [ ] HTTPS redirect configured
- [ ] Firewall configured

#### Option C: DigitalOcean

- [ ] DigitalOcean account created
- [ ] App created from GitHub repo
- [ ] Build settings configured
- [ ] Environment variables added
- [ ] Deployed successfully
- [ ] Custom domain added (optional)

### Backend Verification

- [ ] Backend accessible at production URL
- [ ] Health check endpoint working: `/health`
- [ ] API info endpoint working: `/api`
- [ ] No errors in logs
- [ ] Database connected successfully
- [ ] All API endpoints responding
- [ ] CORS working for frontend domain
- [ ] Security headers present
- [ ] HTTPS working (if configured)

---

## 🎨 Frontend Deployment

### Build Configuration

Update `frontend/src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: 'https://your-backend-domain.com/api',
  // Or use environment variable
  // baseURL: process.env.REACT_APP_API_URL,
});
```

- [ ] API URL updated to production backend
- [ ] Environment variables created (if using)
- [ ] Production build tested locally: `npm run build`
- [ ] Build completed without errors
- [ ] No warnings in build output

### Choose Your Hosting Platform

#### Option A: Vercel (Recommended)

- [ ] Vercel account created
- [ ] Project imported from GitHub
- [ ] Root directory set to `frontend`
- [ ] Build settings configured
  - Build command: `npm run build`
  - Output directory: `build`
- [ ] Environment variables added: `REACT_APP_API_URL`
- [ ] Deployed successfully
- [ ] Custom domain added (optional)
- [ ] SSL certificate auto-provisioned
- [ ] Deployment URL obtained

#### Option B: Netlify

- [ ] Netlify account created
- [ ] Site created from Git
- [ ] Build settings configured
  - Base directory: `frontend`
  - Build command: `npm run build`
  - Publish directory: `frontend/build`
- [ ] Environment variables added
- [ ] Deployed successfully
- [ ] Custom domain configured (optional)
- [ ] SSL enabled

#### Option C: AWS S3 + CloudFront

- [ ] S3 bucket created
- [ ] Static website hosting enabled
- [ ] Public access configured
- [ ] Build uploaded: `aws s3 sync build/ s3://bucket-name`
- [ ] CloudFront distribution created
- [ ] SSL certificate added
- [ ] Custom domain configured
- [ ] Cache invalidation tested

### Frontend Verification

- [ ] Frontend accessible at production URL
- [ ] All pages loading correctly
- [ ] No console errors
- [ ] API calls working
- [ ] Authentication working
- [ ] Registration working
- [ ] Login working
- [ ] All dashboards accessible
- [ ] Routing working correctly
- [ ] Mobile responsive
- [ ] Images loading
- [ ] CSS styles applied
- [ ] HTTPS working

---

## 🔒 Security Checklist

### Backend Security

- [ ] HTTPS enabled (SSL certificate)
- [ ] CORS restricted to frontend domain only
- [ ] Security headers configured
  ```javascript
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  ```
- [ ] Request body size limited
- [ ] Rate limiting implemented (recommended)
- [ ] Helmet.js installed (recommended)
- [ ] Error messages don't expose sensitive info
- [ ] Stack traces hidden in production
- [ ] JWT_SECRET is strong and unique
- [ ] Database credentials secure
- [ ] Environment variables not in code

### Frontend Security

- [ ] API calls use HTTPS
- [ ] No sensitive data in localStorage (except token)
- [ ] Token cleared on logout
- [ ] No API keys in frontend code
- [ ] Input validation on forms
- [ ] XSS prevention via React
- [ ] No eval() or dangerouslySetInnerHTML
- [ ] Dependencies audited: `npm audit`
- [ ] Vulnerabilities fixed

### Database Security

- [ ] MongoDB authentication enabled
- [ ] Strong database password
- [ ] IP whitelist configured (production server only)
- [ ] Encryption at rest enabled (Atlas)
- [ ] Encryption in transit (SSL/TLS)
- [ ] Backups enabled and tested
- [ ] Access logs monitored

---

## 🧪 Production Testing

### Smoke Tests

- [ ] Homepage loads
- [ ] Registration works
  - [ ] As Student
  - [ ] As Mentor
  - [ ] As Admin
- [ ] Login works for all roles
- [ ] Logout works
- [ ] Token expiration handled
- [ ] 401 errors redirect to login

### Feature Tests

#### Student Features
- [ ] View mentors list
- [ ] Book session
- [ ] View sessions
- [ ] Browse courses
- [ ] Purchase course
- [ ] View purchased courses
- [ ] Navigate to course page
- [ ] Post discussion message
- [ ] Duplicate booking prevented
- [ ] Duplicate purchase prevented

#### Mentor Features
- [ ] View session requests
- [ ] Accept session with date/time
- [ ] Reject session
- [ ] Create course
- [ ] View created courses
- [ ] Navigate to discussions
- [ ] Post discussion message
- [ ] Past date prevented
- [ ] Price validation works

#### Admin Features
- [ ] View statistics
- [ ] View students list
- [ ] View mentors list
- [ ] Delete user
- [ ] Statistics update correctly

### Error Handling
- [ ] Network errors shown
- [ ] Validation errors shown
- [ ] Server errors handled
- [ ] Empty states displayed
- [ ] Loading states work

---

## 📊 Monitoring Setup

### Essential Monitoring

- [ ] Backend health check endpoint accessible
- [ ] Uptime monitoring configured (UptimeRobot, Pingdom, etc.)
- [ ] Email/SMS alerts set up
- [ ] Error logging configured
- [ ] Performance monitoring enabled (optional)

### Recommended Tools

- [ ] New Relic (application monitoring)
- [ ] DataDog (infrastructure monitoring)
- [ ] Sentry (error tracking)
- [ ] LogRocket (frontend errors)
- [ ] Google Analytics (user tracking)

### Backup Strategy

- [ ] Database backups automated
- [ ] Backup retention policy set
- [ ] Backup restoration tested
- [ ] Code repository backed up (GitHub)
- [ ] Environment variables documented separately

---

## 🚀 Go-Live Checklist

### Final Verification

- [ ] All checklists above completed
- [ ] Production URLs documented
- [ ] DNS configured (if custom domain)
- [ ] SSL certificates valid
- [ ] Backups running
- [ ] Monitoring active
- [ ] Team notified
- [ ] Support email configured
- [ ] Documentation updated with production URLs

### Production URLs

Document your production URLs:

```
Backend API: https://_________________
Frontend App: https://_________________
Health Check: https://_________________/health
MongoDB Atlas: https://cloud.mongodb.com
```

### Access Credentials

Securely store:

- [ ] MongoDB Atlas login
- [ ] Hosting platform logins
- [ ] Domain registrar login
- [ ] SSL certificate details
- [ ] SSH keys (if applicable)
- [ ] Admin user credentials

---

## 📝 Post-Deployment

### Immediate Actions (Day 1)

- [ ] Monitor logs for errors
- [ ] Check uptime monitoring
- [ ] Test all critical features
- [ ] Verify backups running
- [ ] Check analytics tracking
- [ ] Create admin account
- [ ] Test user workflows
- [ ] Document any issues

### Short-term Actions (Week 1)

- [ ] Monitor user feedback
- [ ] Check error rates
- [ ] Review performance metrics
- [ ] Test backup restoration
- [ ] Update documentation if needed
- [ ] Plan any hot-fixes
- [ ] Schedule regular maintenance

### Long-term Actions (Month 1)

- [ ] Analyze usage patterns
- [ ] Review security logs
- [ ] Plan feature updates
- [ ] Optimize performance
- [ ] Update dependencies
- [ ] Security audit
- [ ] User feedback survey

---

## 🆘 Rollback Plan

If something goes wrong:

### Backend Rollback

Heroku:
```bash
heroku releases
heroku rollback v123
```

Git-based:
```bash
git revert <commit>
git push
```

### Frontend Rollback

Vercel/Netlify:
- Go to Deployments
- Find previous working deployment
- Click "Rollback"

### Database Rollback

```bash
# Restore from backup
mongorestore --uri="<connection-string>" /backup/<date>
```

---

## ✅ Deployment Complete

Once all checkboxes are checked:

🎉 **Congratulations! SkillBridge is live in production!** 🎉

### Share With Team

- [ ] Production URLs shared
- [ ] Access credentials distributed
- [ ] Documentation updated
- [ ] Team trained on monitoring
- [ ] Support process established

### Celebrate

- [ ] Take a screenshot
- [ ] Update project status
- [ ] Thank your team
- [ ] Plan next features

---

## 📞 Emergency Contacts

Document your emergency contacts:

```
Backend Hosting Support: _________________
Frontend Hosting Support: _________________
Database Support: _________________
Domain Registrar: _________________
SSL Provider: _________________
Team Lead: _________________
```

---

**Deployment Date**: _______________  
**Deployed By**: _______________  
**Version**: 1.0.0  
**Status**: _______________

---

*Keep this checklist for future deployments!*
