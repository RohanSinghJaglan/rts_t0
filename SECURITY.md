# Security Documentation

## 🔒 Security Features Implemented

### Input Validation & Sanitization

#### Backend (Flask)

1. **Overlay Content Length Limiting**
   - Content limited to 500 characters
   - Prevents memory exhaustion attacks
   ```python
   'content': data['content'][:500]
   ```

2. **Position Constraints**
   - X/Y positions clamped between 0-100%
   - Prevents rendering issues
   ```python
   'x': max(0, min(100, float(data['position'].get('x', 0))))
   ```

3. **Size Constraints**
   - Width/height clamped between 10-500px
   - Prevents resource exhaustion
   ```python
   'width': max(10, min(500, float(data['size'].get('width', 100))))
   ```

4. **MongoDB ObjectId Validation**
   - Try-catch blocks for invalid IDs
   - Prevents injection attacks
   ```python
   try:
       ObjectId(overlay_id)
   except:
       return jsonify({'error': 'Invalid overlay ID'}), 400
   ```

5. **Required Field Validation**
   - Checks for required fields before processing
   - Returns 400 Bad Request if missing
   ```python
   required_fields = ['type', 'content', 'position', 'size']
   if not all(field in data for field in required_fields):
       return jsonify({'error': 'Missing required fields'}), 400
   ```

### CORS Configuration

- Properly configured for development
- Should be restricted in production
```python
CORS(app)  # Development only
# Production: CORS(app, origins=['https://yourdomain.com'])
```

### Environment Variables

- Sensitive data in `.env` file
- `.env` excluded from git via `.gitignore`
- Example file provided (`.env.example`)

### No Hardcoded Credentials

- MongoDB URI from environment variable
- No API keys or secrets in code
```python
MONGO_URI = os.environ.get('MONGO_URI', 'mongodb://localhost:27017/')
```

### Process Management

- FFmpeg process properly terminated
- Timeout handling for graceful shutdown
```python
ffmpeg_process.terminate()
ffmpeg_process.wait(timeout=5)
```

### File System Security

- Stream files in dedicated directory
- Automatic cleanup of old segments
- No user-controlled file paths

## 🛡️ Security Best Practices

### For Production Deployment

#### 1. Environment Configuration

**Update CORS:**
```python
from flask_cors import CORS

CORS(app, origins=[
    'https://yourdomain.com',
    'https://www.yourdomain.com'
])
```

**Set Environment Variables:**
```bash
export FLASK_ENV=production
export MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
export SECRET_KEY=your-secret-key-here
```

#### 2. MongoDB Security

**Enable Authentication:**
```javascript
// In MongoDB
use admin
db.createUser({
  user: "appuser",
  pwd: "strong-password",
  roles: [{ role: "readWrite", db: "livestream_db" }]
})
```

**Connection String:**
```
mongodb://appuser:strong-password@localhost:27017/livestream_db?authSource=admin
```

**Network Security:**
- Bind MongoDB to localhost only
- Use firewall rules to restrict access
- Enable SSL/TLS for connections

#### 3. Flask Security Headers

Add security headers:
```python
from flask import Flask
from flask_talisman import Talisman

app = Flask(__name__)
Talisman(app, 
    force_https=True,
    strict_transport_security=True,
    content_security_policy={
        'default-src': "'self'",
        'img-src': '*',
        'media-src': '*'
    }
)
```

#### 4. Rate Limiting

Implement rate limiting:
```python
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

limiter = Limiter(
    app,
    key_func=get_remote_address,
    default_limits=["200 per day", "50 per hour"]
)

@app.route('/api/overlays', methods=['POST'])
@limiter.limit("10 per minute")
def create_overlay():
    # ...
```

#### 5. Authentication & Authorization

Add JWT authentication:
```python
from flask_jwt_extended import JWTManager, jwt_required

app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY')
jwt = JWTManager(app)

@app.route('/api/overlays', methods=['POST'])
@jwt_required()
def create_overlay():
    # ...
```

#### 6. HTTPS/SSL

- Use HTTPS in production
- Obtain SSL certificate (Let's Encrypt)
- Redirect HTTP to HTTPS

#### 7. Input Validation Enhancement

Add more robust validation:
```python
import re
from urllib.parse import urlparse

def validate_image_url(url):
    """Validate image URL"""
    try:
        result = urlparse(url)
        if result.scheme not in ['http', 'https']:
            return False
        if not re.match(r'.*\.(jpg|jpeg|png|gif|svg)$', result.path, re.I):
            return False
        return True
    except:
        return False

def sanitize_text(text):
    """Sanitize text content"""
    # Remove HTML tags
    text = re.sub(r'<[^>]+>', '', text)
    # Remove script tags
    text = re.sub(r'<script.*?</script>', '', text, flags=re.DOTALL)
    return text[:500]
```

#### 8. Logging & Monitoring

Implement proper logging:
```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('app.log'),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger(__name__)

@app.route('/api/overlays', methods=['POST'])
def create_overlay():
    logger.info(f"Creating overlay from IP: {request.remote_addr}")
    # ...
```

#### 9. Error Handling

Don't expose internal errors:
```python
@app.errorhandler(Exception)
def handle_error(e):
    logger.error(f"Error: {str(e)}")
    return jsonify({'error': 'Internal server error'}), 500
```

#### 10. Dependency Security

Keep dependencies updated:
```bash
# Check for vulnerabilities
pip install safety
safety check

# Update packages
pip list --outdated
pip install --upgrade package-name
```

## 🚨 Known Limitations (Development Mode)

1. **No Authentication**: Anyone can access API
2. **No Rate Limiting**: Vulnerable to abuse
3. **CORS Wide Open**: Accepts requests from any origin
4. **No HTTPS**: Data transmitted in plain text
5. **Debug Mode**: Exposes stack traces
6. **No Input Sanitization**: Basic validation only
7. **No Audit Logging**: No tracking of actions
8. **No Session Management**: Stateless API

## ✅ Security Checklist for Production

- [ ] Enable authentication (JWT/OAuth)
- [ ] Implement rate limiting
- [ ] Restrict CORS to specific domains
- [ ] Enable HTTPS/SSL
- [ ] Disable Flask debug mode
- [ ] Add security headers (CSP, HSTS, etc.)
- [ ] Implement input sanitization
- [ ] Enable MongoDB authentication
- [ ] Use environment variables for secrets
- [ ] Set up logging and monitoring
- [ ] Regular security audits
- [ ] Keep dependencies updated
- [ ] Implement backup strategy
- [ ] Add error handling
- [ ] Use reverse proxy (Nginx)
- [ ] Implement firewall rules
- [ ] Regular penetration testing
- [ ] Data encryption at rest
- [ ] Secure file uploads
- [ ] SQL injection prevention (N/A - using MongoDB)
- [ ] XSS prevention

## 🔍 Security Testing

### Manual Testing

1. **Test Input Validation**
   ```bash
   # Try invalid overlay ID
   curl -X GET http://localhost:5000/api/overlays/invalid-id
   
   # Try missing required fields
   curl -X POST http://localhost:5000/api/overlays \
     -H "Content-Type: application/json" \
     -d '{"type": "text"}'
   
   # Try oversized content
   curl -X POST http://localhost:5000/api/overlays \
     -H "Content-Type: application/json" \
     -d '{"type": "text", "content": "'$(python3 -c 'print("A"*1000)')'"}'
   ```

2. **Test Position Constraints**
   ```bash
   # Try invalid positions
   curl -X POST http://localhost:5000/api/overlays \
     -H "Content-Type: application/json" \
     -d '{
       "type": "text",
       "content": "Test",
       "position": {"x": -10, "y": 150},
       "size": {"width": 100, "height": 50}
     }'
   ```

### Automated Testing

Use OWASP ZAP or similar tools for automated security testing.

## 📞 Reporting Security Issues

If you discover a security vulnerability:

1. **DO NOT** open a public issue
2. Email security concerns privately
3. Include detailed description
4. Provide steps to reproduce
5. Allow time for fix before disclosure

## 📚 Security Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Flask Security Best Practices](https://flask.palletsprojects.com/en/latest/security/)
- [MongoDB Security Checklist](https://docs.mongodb.com/manual/administration/security-checklist/)
- [React Security Best Practices](https://reactjs.org/docs/dom-elements.html#dangerouslysetinnerhtml)

---

**Security is an ongoing process. Regular audits and updates are essential.**
