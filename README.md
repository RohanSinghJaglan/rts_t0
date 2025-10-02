# 🎥 Livestream Overlay Manager

A full-stack application for streaming RTSP video with customizable overlays. Built with Flask, MongoDB, and React.

## 📋 Features

- **RTSP Livestreaming**: Stream video from any RTSP URL
- **Custom Overlays**: Add text and logo overlays on top of the video
- **Drag & Resize**: Position and resize overlays in real-time
- **CRUD API**: Full Create, Read, Update, Delete operations for overlays
- **Video Controls**: Play, pause, and volume adjustment
- **Responsive Design**: Works on desktop and mobile devices

## 🛠️ Tech Stack

- **Backend**: Python (Flask), MongoDB
- **Frontend**: React (Vite), HLS.js, React-Draggable
- **Video Processing**: FFmpeg (RTSP to HLS conversion)

## 📦 Prerequisites

Before running this application, ensure you have:

- Python 3.8+
- Node.js 16+
- MongoDB (running locally or remote)
- FFmpeg installed on your system

### Installing FFmpeg

**macOS:**
```bash
brew install ffmpeg
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install ffmpeg
```

**Windows:**
Download from [ffmpeg.org](https://ffmpeg.org/download.html) and add to PATH

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
cd task0
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file (optional)
cp .env.example .env
# Edit .env if you need custom MongoDB URI
```

### 3. MongoDB Setup

**Option A: Local MongoDB**
```bash
# Install MongoDB
brew install mongodb-community  # macOS
# or
sudo apt install mongodb  # Ubuntu

# Start MongoDB
brew services start mongodb-community  # macOS
# or
sudo systemctl start mongodb  # Ubuntu
```

**Option B: MongoDB Atlas (Cloud)**
1. Create free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGO_URI` in `.env` file

### 4. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install
```

## 🎬 Running the Application

### Start Backend (Terminal 1)

```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
python app.py
```

Backend will run on `http://localhost:5000`

### Start Frontend (Terminal 2)

```bash
cd frontend
npm run dev
```

Frontend will run on `http://localhost:5173`

## 📺 Using the Application

### 1. Start a Stream

1. Open `http://localhost:5173` in your browser
2. Enter an RTSP URL in the input field
3. Click "▶️ Start Stream"

**Demo RTSP URLs:**
- `rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4`
- Create temporary streams at [rtsp.me](https://www.rtsp.me/)

### 2. Add Overlays

1. Click "+ Add Overlay" button
2. Choose overlay type (Text or Logo)
3. Enter content (text or image URL)
4. Set position (X, Y coordinates in %)
5. Set size (width, height in pixels)
6. For text: customize font size and color
7. Click "✨ Create Overlay"

### 3. Manage Overlays

- **Edit**: Click ✏️ button to modify overlay
- **Delete**: Click 🗑️ button to remove overlay
- **Drag**: Click and drag overlays on the video to reposition

### 4. Video Controls

- **Play/Pause**: Control video playback
- **Volume**: Adjust audio level (0-100%)

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Stream Management

**Start Stream**
```http
POST /api/stream/start
Content-Type: application/json

{
  "rtsp_url": "rtsp://example.com/stream"
}

Response: 200 OK
{
  "message": "Stream started successfully",
  "rtsp_url": "rtsp://example.com/stream"
}
```

**Stop Stream**
```http
POST /api/stream/stop

Response: 200 OK
{
  "message": "Stream stopped"
}
```

**Stream Status**
```http
GET /api/stream/status

Response: 200 OK
{
  "is_running": true,
  "rtsp_url": "rtsp://example.com/stream"
}
```

#### Overlay CRUD Operations

**Get All Overlays**
```http
GET /api/overlays

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "type": "text",
    "content": "Live Now!",
    "position": {"x": 10, "y": 10},
    "size": {"width": 200, "height": 50},
    "style": {"fontSize": "16px", "color": "#ffffff"},
    "created_at": "2024-01-01T00:00:00",
    "updated_at": "2024-01-01T00:00:00"
  }
]
```

**Get Single Overlay**
```http
GET /api/overlays/{overlay_id}

Response: 200 OK
{
  "_id": "507f1f77bcf86cd799439011",
  "type": "text",
  "content": "Live Now!",
  ...
}
```

**Create Overlay**
```http
POST /api/overlays
Content-Type: application/json

{
  "type": "text",
  "content": "Live Now!",
  "position": {"x": 10, "y": 10},
  "size": {"width": 200, "height": 50},
  "style": {"fontSize": "16px", "color": "#ffffff"}
}

Response: 201 Created
{
  "_id": "507f1f77bcf86cd799439011",
  ...
}
```

**Update Overlay**
```http
PUT /api/overlays/{overlay_id}
Content-Type: application/json

{
  "content": "Updated Text",
  "position": {"x": 20, "y": 20}
}

Response: 200 OK
{
  "_id": "507f1f77bcf86cd799439011",
  ...
}
```

**Delete Overlay**
```http
DELETE /api/overlays/{overlay_id}

Response: 200 OK
{
  "message": "Overlay deleted successfully"
}
```

### Error Responses

```http
400 Bad Request
{
  "error": "Missing required fields"
}

404 Not Found
{
  "error": "Overlay not found"
}

500 Internal Server Error
{
  "error": "Failed to start stream"
}
```

## 🏗️ Project Structure

```
task0/
├── backend/
│   ├── app.py              # Flask application
│   ├── requirements.txt    # Python dependencies
│   ├── .env.example        # Environment variables template
│   └── stream/             # HLS stream files (auto-generated)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── VideoPlayer.jsx       # Video player with overlays
│   │   │   ├── VideoPlayer.css
│   │   │   ├── OverlayManager.jsx    # Overlay CRUD UI
│   │   │   ├── OverlayManager.css
│   │   │   ├── StreamControl.jsx     # RTSP URL input
│   │   │   └── StreamControl.css
│   │   ├── App.jsx         # Main application
│   │   ├── App.css
│   │   └── main.jsx        # Entry point
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🔒 Security Features

- **Input Validation**: All user inputs are validated and sanitized
- **Content Length Limits**: Overlay content limited to 500 characters
- **Position Constraints**: X/Y positions clamped between 0-100%
- **Size Constraints**: Width/height clamped between 10-500px
- **CORS Configuration**: Properly configured for local development
- **MongoDB ObjectId Validation**: Prevents injection attacks
- **No Credential Storage**: No hardcoded credentials in code

## 🐛 Troubleshooting

### Stream Not Playing

1. **Check FFmpeg Installation**
   ```bash
   ffmpeg -version
   ```

2. **Verify RTSP URL**: Test URL with VLC or another player

3. **Check Backend Logs**: Look for FFmpeg errors in terminal

4. **Firewall**: Ensure ports 5000 and 5173 are not blocked

### MongoDB Connection Issues

1. **Check MongoDB Status**
   ```bash
   brew services list  # macOS
   sudo systemctl status mongodb  # Ubuntu
   ```

2. **Verify Connection String**: Check `MONGO_URI` in `.env`

3. **Network Access**: For MongoDB Atlas, whitelist your IP

### CORS Errors

- Ensure backend is running on port 5000
- Check browser console for specific errors
- Verify CORS is enabled in Flask app

## 🎯 SOLID Principles Implementation

This project follows SOLID principles:

- **Single Responsibility**: Each component/function has one clear purpose
- **Open/Closed**: Extensible overlay types without modifying core code
- **Liskov Substitution**: Overlay types are interchangeable
- **Interface Segregation**: Minimal, focused API endpoints
- **Dependency Inversion**: Components depend on abstractions (props/API)

## 📝 License

MIT License - Feel free to use this project for your needs.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues or questions, please open an issue on the repository.

---

**Built with ❤️ for livestreaming enthusiasts**
