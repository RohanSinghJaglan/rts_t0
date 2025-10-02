# 🚀 Deployment Checklist

## Pre-Deployment Setup

### ✅ Local Development Testing

- [ ] Backend runs without errors
- [ ] Frontend runs without errors
- [ ] MongoDB connection successful
- [ ] FFmpeg installed and working
- [ ] Can start RTSP stream
- [ ] Can create overlays
- [ ] Can edit overlays
- [ ] Can delete overlays
- [ ] Overlays display on video
- [ ] Video controls work (play/pause/volume)
- [ ] Run `./test_api.sh` - all tests pass

### ✅ Code Quality

- [ ] No console errors in browser
- [ ] No Python errors in terminal
- [ ] Code follows SOLID principles
- [ ] All components are modular
- [ ] No hardcoded credentials
- [ ] Environment variables used
- [ ] .gitignore configured
- [ ] No sensitive data in code

### ✅ Documentation

- [ ] README.md complete
- [ ] API_DOCUMENTATION.md complete
- [ ] USER_GUIDE.md complete
- [ ] SECURITY.md reviewed
- [ ] All setup steps documented
- [ ] Troubleshooting guide included

## Production Deployment

### 🔧 Backend Deployment

#### 1. Server Setup
- [ ] Ubuntu/Debian server provisioned
- [ ] Python 3.8+ installed
- [ ] FFmpeg installed
- [ ] MongoDB installed or Atlas configured
- [ ] Nginx installed (reverse proxy)
- [ ] SSL certificate obtained (Let's Encrypt)

#### 2. Application Setup
```bash
# On server
- [ ] Clone repository
- [ ] Create virtual environment
- [ ] Install dependencies
- [ ] Configure .env file
- [ ] Set FLASK_ENV=production
- [ ] Configure MongoDB URI
- [ ] Set SECRET_KEY
```

#### 3. Security Configuration
- [ ] Disable Flask debug mode
- [ ] Configure CORS for specific domain
- [ ] Enable HTTPS/SSL
- [ ] Set up firewall rules
- [ ] Enable MongoDB authentication
- [ ] Implement rate limiting
- [ ] Add security headers
- [ ] Set up logging

#### 4. Process Management
```bash
- [ ] Install Gunicorn
- [ ] Create systemd service
- [ ] Enable auto-restart
- [ ] Configure log rotation
```

**Example Gunicorn command:**
```bash
gunicorn -w 4 -b 127.0.0.1:5000 app:app
```

**Example systemd service:**
```ini
[Unit]
Description=Livestream Backend
After=network.target

[Service]
User=www-data
WorkingDirectory=/var/www/livestream/backend
Environment="PATH=/var/www/livestream/backend/venv/bin"
ExecStart=/var/www/livestream/backend/venv/bin/gunicorn -w 4 -b 127.0.0.1:5000 app:app

[Install]
WantedBy=multi-user.target
```

#### 5. Nginx Configuration
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name api.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/api.yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /stream/ {
        proxy_pass http://127.0.0.1:5000/stream/;
        add_header Cache-Control no-cache;
        add_header Access-Control-Allow-Origin *;
    }
}
```

### 🎨 Frontend Deployment

#### 1. Build Application
```bash
cd frontend
- [ ] Update API URL in code (to production backend)
- [ ] Run `npm run build`
- [ ] Test build locally
- [ ] Verify all assets load
```

#### 2. Deploy Options

**Option A: Netlify**
```bash
- [ ] Create Netlify account
- [ ] Connect GitHub repository
- [ ] Set build command: `npm run build`
- [ ] Set publish directory: `dist`
- [ ] Configure environment variables
- [ ] Deploy
```

**Option B: Vercel**
```bash
- [ ] Create Vercel account
- [ ] Import project
- [ ] Configure build settings
- [ ] Deploy
```

**Option C: Self-hosted (Nginx)**
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    root /var/www/livestream/frontend/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### 🗄️ Database Setup

#### MongoDB Atlas (Recommended)
```bash
- [ ] Create MongoDB Atlas account
- [ ] Create cluster
- [ ] Create database user
- [ ] Whitelist IP addresses
- [ ] Get connection string
- [ ] Update MONGO_URI in .env
- [ ] Test connection
- [ ] Enable backup
```

#### Self-hosted MongoDB
```bash
- [ ] Install MongoDB
- [ ] Enable authentication
- [ ] Create admin user
- [ ] Create application user
- [ ] Configure firewall
- [ ] Enable SSL/TLS
- [ ] Set up backup strategy
- [ ] Configure monitoring
```

### 🔐 Security Hardening

- [ ] Change all default passwords
- [ ] Enable firewall (ufw/iptables)
- [ ] Configure fail2ban
- [ ] Set up SSH key authentication
- [ ] Disable root SSH login
- [ ] Enable automatic security updates
- [ ] Configure log monitoring
- [ ] Set up intrusion detection
- [ ] Regular security audits
- [ ] Implement backup strategy

### 📊 Monitoring & Logging

- [ ] Set up application logging
- [ ] Configure error tracking (Sentry)
- [ ] Set up uptime monitoring
- [ ] Configure performance monitoring
- [ ] Set up alerts for errors
- [ ] Monitor disk space
- [ ] Monitor CPU/memory usage
- [ ] Monitor MongoDB performance

### 🧪 Post-Deployment Testing

- [ ] Test HTTPS connection
- [ ] Test API endpoints
- [ ] Test RTSP streaming
- [ ] Test overlay creation
- [ ] Test overlay editing
- [ ] Test overlay deletion
- [ ] Test video controls
- [ ] Test on mobile devices
- [ ] Test on different browsers
- [ ] Load testing
- [ ] Security testing

### 📝 Documentation Updates

- [ ] Update README with production URLs
- [ ] Document deployment process
- [ ] Create runbook for common issues
- [ ] Document backup/restore procedures
- [ ] Create incident response plan

## Environment Variables

### Backend (.env)
```bash
FLASK_ENV=production
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/livestream_db
SECRET_KEY=your-secret-key-here
ALLOWED_ORIGINS=https://yourdomain.com
```

### Frontend
Update in code before build:
```javascript
const API_URL = 'https://api.yourdomain.com/api';
```

## Backup Strategy

### Database Backup
```bash
- [ ] Daily automated backups
- [ ] Weekly full backups
- [ ] Monthly archive backups
- [ ] Test restore procedures
- [ ] Off-site backup storage
```

### Application Backup
```bash
- [ ] Code in version control (Git)
- [ ] Configuration files backed up
- [ ] SSL certificates backed up
- [ ] Environment variables documented
```

## Maintenance Schedule

### Daily
- [ ] Check application logs
- [ ] Monitor error rates
- [ ] Check disk space
- [ ] Verify backups completed

### Weekly
- [ ] Review security logs
- [ ] Check for updates
- [ ] Performance review
- [ ] Database optimization

### Monthly
- [ ] Security audit
- [ ] Update dependencies
- [ ] Review access logs
- [ ] Capacity planning

## Rollback Plan

In case of deployment issues:

1. **Immediate Actions**
   - [ ] Stop new deployment
   - [ ] Assess impact
   - [ ] Notify stakeholders

2. **Rollback Steps**
   - [ ] Revert to previous Git commit
   - [ ] Restore previous build
   - [ ] Restart services
   - [ ] Verify functionality

3. **Post-Rollback**
   - [ ] Document issue
   - [ ] Fix in development
   - [ ] Test thoroughly
   - [ ] Re-deploy when ready

## Support Contacts

- **Hosting Provider**: _____________
- **Domain Registrar**: _____________
- **SSL Certificate**: _____________
- **MongoDB**: _____________
- **On-call Engineer**: _____________

## Final Checklist

- [ ] All tests passing
- [ ] Documentation complete
- [ ] Security hardened
- [ ] Monitoring configured
- [ ] Backups automated
- [ ] Team trained
- [ ] Rollback plan ready
- [ ] Support contacts documented

---

## Quick Commands Reference

### Start Services
```bash
# Backend
sudo systemctl start livestream-backend

# Nginx
sudo systemctl restart nginx

# MongoDB
sudo systemctl start mongodb
```

### View Logs
```bash
# Application logs
sudo journalctl -u livestream-backend -f

# Nginx logs
sudo tail -f /var/log/nginx/error.log

# MongoDB logs
sudo tail -f /var/log/mongodb/mongod.log
```

### Check Status
```bash
# Services
sudo systemctl status livestream-backend
sudo systemctl status nginx
sudo systemctl status mongodb

# Disk space
df -h

# Memory
free -h
```

---

**Deployment Time Estimate**: 2-4 hours (first time)

**Maintenance Time**: 1-2 hours/week

**Good luck with your deployment! 🚀**
