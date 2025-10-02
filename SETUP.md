# Quick Setup Guide

## 🚀 Fast Track Setup (5 minutes)

### Step 1: Install Prerequisites

**macOS:**
```bash
# Install Homebrew if not installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install dependencies
brew install python node mongodb-community ffmpeg

# Start MongoDB
brew services start mongodb-community
```

**Ubuntu/Debian:**
```bash
# Update package list
sudo apt update

# Install dependencies
sudo apt install -y python3 python3-pip python3-venv nodejs npm mongodb ffmpeg

# Start MongoDB
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

### Step 2: Setup Backend

```bash
cd backend

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate  # macOS/Linux
# OR
venv\Scripts\activate  # Windows

# Install Python packages
pip install -r requirements.txt
```

### Step 3: Setup Frontend

```bash
cd ../frontend

# Install Node packages
npm install
```

### Step 4: Run Application

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate  # macOS/Linux
python app.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Step 5: Open Application

Open browser and go to: **http://localhost:5173**

## ✅ Verify Installation

### Check FFmpeg
```bash
ffmpeg -version
```
Should show FFmpeg version info.

### Check MongoDB
```bash
# macOS
brew services list | grep mongodb

# Linux
sudo systemctl status mongodb
```
Should show "started" or "active".

### Check Python
```bash
python3 --version
```
Should be 3.8 or higher.

### Check Node
```bash
node --version
npm --version
```
Should be Node 16+ and npm 8+.

## 🎬 Quick Test

1. Open http://localhost:5173
2. Enter RTSP URL: `rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4`
3. Click "Start Stream"
4. Click "Play" button
5. Add a text overlay with content "TEST"

If you see the video playing with the overlay, everything works! 🎉

## 🐛 Common Issues

### "FFmpeg not found"
```bash
# macOS
brew install ffmpeg

# Ubuntu
sudo apt install ffmpeg
```

### "MongoDB connection failed"
```bash
# macOS
brew services start mongodb-community

# Ubuntu
sudo systemctl start mongodb
```

### "Port 5000 already in use"
Edit `backend/app.py` and change port:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

### "Module not found" errors
```bash
cd backend
source venv/bin/activate
pip install -r requirements.txt
```

## 📚 Next Steps

- Read [README.md](README.md) for detailed documentation
- Check [USER_GUIDE.md](USER_GUIDE.md) for usage instructions
- Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API details

## 🆘 Need Help?

If setup fails:
1. Check error messages carefully
2. Verify all prerequisites are installed
3. Ensure ports 5000 and 5173 are available
4. Check firewall settings
5. Review logs in terminal windows

---

**Setup Time: ~5 minutes** ⏱️
