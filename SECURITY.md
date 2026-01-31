# Security Policy

## Supported Versions

We release patches for security vulnerabilities. Currently supported versions:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

The SkillBridge team takes security bugs seriously. We appreciate your efforts to responsibly disclose your findings.

### How to Report

**Please do NOT report security vulnerabilities through public GitHub issues.**

Instead, please report them via email to:
**security@skillbridge.com**

You should receive a response within 48 hours. If for some reason you do not, please follow up via email to ensure we received your original message.

### What to Include

Please include the following information in your report:

- **Type of issue** (e.g., buffer overflow, SQL injection, cross-site scripting, etc.)
- **Full paths of source file(s)** related to the manifestation of the issue
- **Location of the affected source code** (tag/branch/commit or direct URL)
- **Step-by-step instructions** to reproduce the issue
- **Proof-of-concept or exploit code** (if possible)
- **Impact of the issue**, including how an attacker might exploit it

### What to Expect

- **Acknowledgment**: We'll acknowledge receipt of your vulnerability report
- **Investigation**: We'll investigate and validate the vulnerability
- **Communication**: We'll keep you informed about our progress
- **Fix**: We'll work on a fix and coordinate disclosure
- **Credit**: With your permission, we'll publicly credit you for the discovery

## Security Best Practices

### For Developers

#### Environment Variables
```bash
# Never commit .env files
# Always use .env.example as a template
# Use strong, random JWT secrets in production
JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(64).toString('hex'))")
```

#### Authentication
- JWT tokens expire after 7 days (configurable)
- Passwords are hashed using bcryptjs with salt rounds of 10
- Role-based access control enforces authorization
- 401 responses trigger automatic logout

#### Input Validation
- All user inputs are validated on both client and server
- MongoDB injection prevention through Mongoose
- XSS prevention through proper input sanitization
- Email validation using regex patterns
- Password minimum length of 6 characters

#### API Security
- CORS configured for specific frontend domains
- Request body size limits (10mb max)
- Security headers (X-Content-Type-Options, X-Frame-Options, X-XSS-Protection)
- Protected routes require valid JWT tokens
- Rate limiting recommended for production

### For Users

#### Password Security
- Use strong, unique passwords (minimum 6 characters)
- Never share your password with anyone
- Change your password if you suspect it's compromised
- Don't use the same password across multiple services

#### Account Security
- Logout when finished using the platform
- Don't access your account on public computers
- Be cautious of phishing attempts
- Report suspicious activity immediately

#### Session Management
- Sessions expire after 7 days of inactivity
- You'll be automatically logged out on token expiration
- Always logout on shared devices

## Known Security Considerations

### Current Implementation

✅ **Implemented Security Features:**
- JWT-based authentication
- Password hashing with bcryptjs
- Role-based access control
- Input validation (client and server)
- CORS configuration
- Security headers
- Protected API routes
- MongoDB injection prevention
- XSS protection through React
- Token expiration handling

⚠️ **Security Enhancements for Production:**

1. **Rate Limiting**
   ```javascript
   // Recommended: Install express-rate-limit
   const rateLimit = require('express-rate-limit');
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     max: 100 // limit each IP to 100 requests per windowMs
   });
   
   app.use('/api/', limiter);
   ```

2. **Helmet.js for Security Headers**
   ```javascript
   // Recommended: Install helmet
   const helmet = require('helmet');
   app.use(helmet());
   ```

3. **MongoDB Connection Security**
   - Use MongoDB Atlas with IP whitelisting
   - Enable authentication on MongoDB
   - Use connection string with credentials
   - Never expose database directly to internet

4. **HTTPS/SSL**
   - Always use HTTPS in production
   - Use Let's Encrypt for free SSL certificates
   - Redirect HTTP to HTTPS
   - Set secure flag on cookies

5. **Environment Variables**
   - Never commit .env files
   - Use different secrets for each environment
   - Rotate JWT secrets periodically
   - Use strong, random values for production

6. **Logging and Monitoring**
   ```javascript
   // Recommended: Install winston for logging
   const winston = require('winston');
   
   const logger = winston.createLogger({
     level: 'info',
     format: winston.format.json(),
     transports: [
       new winston.transports.File({ filename: 'error.log', level: 'error' }),
       new winston.transports.File({ filename: 'combined.log' })
     ]
   });
   ```

7. **SQL/NoSQL Injection Prevention**
   - Use Mongoose for MongoDB queries
   - Never use string concatenation for queries
   - Validate and sanitize all inputs
   - Use parameterized queries

8. **Cross-Site Request Forgery (CSRF)**
   - Implement CSRF tokens for state-changing operations
   - Use SameSite cookie attribute
   - Verify origin headers

9. **Dependency Security**
   ```bash
   # Regularly check for vulnerabilities
   npm audit
   
   # Fix vulnerabilities automatically
   npm audit fix
   
   # Keep dependencies updated
   npm update
   ```

## Security Checklist for Deployment

### Backend Security
- [ ] Strong JWT_SECRET generated and set
- [ ] HTTPS/SSL configured
- [ ] CORS restricted to frontend domain only
- [ ] Rate limiting enabled
- [ ] Helmet.js installed and configured
- [ ] MongoDB authentication enabled
- [ ] MongoDB IP whitelist configured
- [ ] Environment variables secured
- [ ] Error messages don't expose sensitive info
- [ ] Logging configured (errors only, no sensitive data)
- [ ] Dependencies audited (`npm audit`)
- [ ] No console.log in production code
- [ ] Security headers configured
- [ ] Request size limits set

### Frontend Security
- [ ] API URL points to HTTPS backend
- [ ] No sensitive data in localStorage (except token)
- [ ] Token cleared on logout
- [ ] XSS prevention through React's escaping
- [ ] No eval() or dangerous HTML rendering
- [ ] Dependencies audited (`npm audit`)
- [ ] Build optimized for production
- [ ] No API keys in frontend code
- [ ] HTTPS enforced
- [ ] CSP headers configured

### Database Security
- [ ] MongoDB authentication enabled
- [ ] Strong database password
- [ ] IP whitelist configured
- [ ] Backups enabled
- [ ] Encryption at rest enabled (Atlas)
- [ ] Encryption in transit (SSL/TLS)
- [ ] Regular backups tested
- [ ] Access logs monitored

### Infrastructure Security
- [ ] Firewall configured
- [ ] SSH keys instead of passwords
- [ ] Root login disabled
- [ ] Automatic security updates enabled
- [ ] Fail2ban or similar installed
- [ ] Server monitoring enabled
- [ ] Intrusion detection configured
- [ ] Regular security audits scheduled

## Vulnerability Disclosure Timeline

1. **Day 0**: Vulnerability reported
2. **Day 1-2**: Acknowledgment sent, investigation begins
3. **Day 3-7**: Vulnerability validated and fix developed
4. **Day 8-14**: Fix tested and deployed to production
5. **Day 15-30**: Public disclosure (coordinated with reporter)

## Security Updates

Security updates will be released as soon as possible after a vulnerability is confirmed. Users will be notified through:

- GitHub Security Advisories
- Release notes in CHANGELOG.md
- Email notifications (if email list exists)
- Security section on website

## Responsible Disclosure

We follow responsible disclosure practices:

- We work with security researchers to verify and fix issues
- We coordinate disclosure timing with reporters
- We publicly acknowledge researchers (with permission)
- We maintain transparency about security issues
- We provide detailed information in security advisories

## Security Resources

### Recommended Reading
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [Express.js Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)
- [React Security Best Practices](https://reactjs.org/docs/dom-elements.html#dangerouslysetinnerhtml)
- [MongoDB Security Checklist](https://docs.mongodb.com/manual/administration/security-checklist/)

### Security Tools
- **npm audit**: Check for vulnerabilities in dependencies
- **Snyk**: Continuous security monitoring
- **OWASP ZAP**: Web application security scanner
- **Burp Suite**: Security testing toolkit
- **SonarQube**: Code quality and security analysis

## Bug Bounty Program

Currently, we do not have a formal bug bounty program. However, we greatly appreciate security research and will:

- Publicly acknowledge your contribution (with permission)
- Provide a reference letter for your portfolio
- Give priority support for any issues you encounter

## Contact

For security concerns, contact:
- **Email**: security@skillbridge.com
- **Emergency**: For critical issues, use email with [URGENT] in subject

For general questions:
- **Email**: support@skillbridge.com
- **GitHub Issues**: For non-security bugs

---

**Last Updated**: October 9, 2025  
**Version**: 1.0.0

Thank you for helping keep SkillBridge and our users safe! 🔒
