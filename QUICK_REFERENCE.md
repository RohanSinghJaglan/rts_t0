# 📋 Quick Reference Card

## 🚀 Start Application (Development)

### Terminal 1 - Backend
```bash
cd backend
source venv/bin/activate
python app.py
```
**URL**: http://localhost:5000

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
**URL**: http://localhost:5173

## 🔗 Important URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000/api |
| Health Check | http://localhost:5000/api/health |
| Stream Status | http://localhost:5000/api/stream/status |

## 📡 Demo RTSP URLs

```
rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4
```

Create custom: https://www.rtsp.me/

## 🔌 API Endpoints Quick Reference

### Stream Management
```bash
# Start Stream
POST /api/stream/start
Body: {"rtsp_url": "rtsp://..."}

# Stop Stream
POST /api/stream/stop

# Stream Status
GET /api/stream/status
```

### Overlay CRUD
```bash
# Get All
GET /api/overlays

# Get One
GET /api/overlays/{id}

# Create
POST /api/overlays
Body: {
  "type": "text",
  "content": "LIVE",
  "position": {"x": 10, "y": 10},
  "size": {"width": 200, "height": 50}
}

# Update
PUT /api/overlays/{id}
Body: {"content": "Updated"}

# Delete
DELETE /api/overlays/{id}
```

## 🧪 Test API

```bash
./test_api.sh
```

## 📁 Project Structure

```
task0/
├── backend/
│   ├── app.py              # Main Flask app
│   ├── requirements.txt    # Python deps
│   └── .env.example        # Config template
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.jsx         # Main app
│   │   └── main.jsx        # Entry point
│   └── package.json        # Node deps
└── *.md                    # Documentation
```

## 🛠️ Common Commands

### Backend
```bash
# Install dependencies
pip install -r requirements.txt

# Run server
python app.py

# Check Python version
python3 --version
```

### Frontend
```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### MongoDB
```bash
# Start (macOS)
brew services start mongodb-community

# Start (Ubuntu)
sudo systemctl start mongodb

# Check status
brew services list | grep mongodb
sudo systemctl status mongodb
```

### FFmpeg
```bash
# Check installation
ffmpeg -version

# Install (macOS)
brew install ffmpeg

# Install (Ubuntu)
sudo apt install ffmpeg
```

## 🐛 Troubleshooting Quick Fixes

### Backend won't start
```bash
# Check if port 5000 is in use
lsof -i :5000

# Kill process on port 5000
kill -9 $(lsof -t -i:5000)
```

### Frontend won't start
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### MongoDB connection failed
```bash
# macOS
brew services restart mongodb-community

# Ubuntu
sudo systemctl restart mongodb
```

### Stream won't play
```bash
# Check FFmpeg
ffmpeg -version

# Test RTSP URL in VLC
vlc rtsp://your-url-here
```

## 📊 Overlay Position Guide

```
(0,0)                    (100,0)
  ┌─────────────────────┐
  │                     │
  │                     │
  │      VIDEO          │
  │                     │
  │                     │
  └─────────────────────┘
(0,100)                (100,100)
```

**Common Positions:**
- Top-left: `x: 5, y: 5`
- Top-right: `x: 75, y: 5`
- Bottom-left: `x: 5, y: 85`
- Bottom-right: `x: 75, y: 85`
- Center: `x: 40, y: 45`

## 🎨 Overlay Examples

### Text Overlay
```json
{
  "type": "text",
  "content": "LIVE NOW!",
  "position": {"x": 10, "y": 10},
  "size": {"width": 200, "height": 50},
  "style": {
    "fontSize": "20px",
    "color": "#ff0000"
  }
}
```

### Logo Overlay
```json
{
  "type": "logo",
  "content": "https://via.placeholder.com/150",
  "position": {"x": 80, "y": 5},
  "size": {"width": 100, "height": 100}
}
```

## 🔐 Security Checklist

- [ ] No credentials in code
- [ ] .env file not committed
- [ ] Input validation enabled
- [ ] CORS configured
- [ ] MongoDB authenticated (production)
- [ ] HTTPS enabled (production)

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| README.md | Main documentation |
| API_DOCUMENTATION.md | API reference |
| USER_GUIDE.md | User manual |
| SETUP.md | Quick setup |
| SECURITY.md | Security guide |
| PROJECT_SUMMARY.md | Project overview |
| DEPLOYMENT_CHECKLIST.md | Deploy guide |
| QUICK_REFERENCE.md | This file |

## 🆘 Get Help

1. Check error messages in terminal
2. Check browser console (F12)
3. Review USER_GUIDE.md troubleshooting
4. Check API_DOCUMENTATION.md
5. Review backend logs

## 💡 Tips

- Always activate venv before running backend
- Use demo RTSP URL for testing
- Test in Chrome/Firefox for best compatibility
- Keep overlays count under 5 for performance
- Use HTTPS URLs for logo images
- Position overlays 5-10% from edges

## 🎯 Quick Test Flow

1. Start backend → Start frontend
2. Open http://localhost:5173
3. Enter RTSP URL
4. Click "Start Stream"
5. Click "Play"
6. Add overlay
7. Drag to reposition
8. Edit overlay
9. Delete overlay

**Time**: ~2 minutes

## 📞 Support

- Documentation: Check *.md files
- API Issues: See API_DOCUMENTATION.md
- Security: See SECURITY.md
- Setup: See SETUP.md

---

**Print this page for quick reference! 📄**
