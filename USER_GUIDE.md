# User Guide - Livestream Overlay Manager

## Table of Contents
1. [Getting Started](#getting-started)
2. [Starting a Livestream](#starting-a-livestream)
3. [Managing Overlays](#managing-overlays)
4. [Video Controls](#video-controls)
5. [Tips & Best Practices](#tips--best-practices)
6. [Troubleshooting](#troubleshooting)

## Getting Started

### Prerequisites
Before using the application, ensure:
- Backend server is running on `http://localhost:5000`
- Frontend is running on `http://localhost:5173`
- MongoDB is connected and running
- FFmpeg is installed on your system

### Accessing the Application
Open your web browser and navigate to:
```
http://localhost:5173
```

## Starting a Livestream

### Step 1: Obtain an RTSP URL

You need a valid RTSP stream URL. Here are some options:

**Option A: Use Demo Stream**
```
rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4
```

**Option B: Create Temporary Stream**
1. Visit [rtsp.me](https://www.rtsp.me/)
2. Upload a video file
3. Copy the generated RTSP URL

**Option C: Use Your Own Camera/Server**
- IP Camera: `rtsp://username:password@camera-ip:554/stream`
- Local RTSP Server: `rtsp://localhost:8554/stream`

### Step 2: Start the Stream

1. Locate the **RTSP URL input field** at the top of the page
2. Paste or type your RTSP URL
3. Click the **"▶️ Start Stream"** button
4. Wait a few seconds for the stream to initialize
5. The video player will display "Loading..." then start playing

### Step 3: Control Playback

Once the stream starts:
- Click **"▶️ Play"** to start playback
- Click **"⏸️ Pause"** to pause
- Use the **volume slider** to adjust audio (0-100%)

### Stopping the Stream

Click the **"⏹️ Stop Stream"** button to stop the current stream.

## Managing Overlays

### Creating an Overlay

#### Text Overlay

1. Click **"+ Add Overlay"** button in the Overlay Manager panel
2. Select **"Text"** from the Type dropdown
3. Enter your text in the **"Text Content"** field
4. Set the position:
   - **X Position**: Horizontal position (0-100%)
   - **Y Position**: Vertical position (0-100%)
5. Set the size:
   - **Width**: Overlay width in pixels (10-500px)
   - **Height**: Overlay height in pixels (10-500px)
6. Customize text style:
   - **Font Size**: e.g., "16px", "20px", "24px"
   - **Text Color**: Click color picker to choose
7. Click **"✨ Create Overlay"**

**Example Text Overlay:**
- Type: Text
- Content: "LIVE NOW!"
- Position: X=10, Y=10
- Size: Width=200, Height=50
- Font Size: 20px
- Color: #ff0000 (red)

#### Logo Overlay

1. Click **"+ Add Overlay"** button
2. Select **"Logo (URL)"** from the Type dropdown
3. Enter image URL in the **"Image URL"** field
   - Example: `https://example.com/logo.png`
   - Supported formats: PNG, JPG, GIF, SVG
4. Set position and size (same as text overlay)
5. Click **"✨ Create Overlay"**

**Example Logo Overlay:**
- Type: Logo
- Content: https://via.placeholder.com/150
- Position: X=80, Y=5
- Size: Width=100, Height=100

### Editing an Overlay

1. Find the overlay in the **"Saved Overlays"** list
2. Click the **✏️ Edit** button
3. Modify any fields you want to change
4. Click **"💾 Update Overlay"**

### Deleting an Overlay

1. Find the overlay in the **"Saved Overlays"** list
2. Click the **🗑️ Delete** button
3. Confirm deletion in the popup dialog

### Repositioning Overlays

Overlays can be dragged directly on the video:

1. Ensure the stream is playing
2. Click and hold on any overlay
3. Drag it to the desired position
4. Release to drop

**Note:** Dragged positions are temporary. To save a new position, edit the overlay and update the X/Y coordinates.

## Video Controls

### Play/Pause
- **Play Button (▶️)**: Starts video playback
- **Pause Button (⏸️)**: Pauses video playback
- Keyboard shortcut: Click video and press spacebar

### Volume Control
- **Volume Slider**: Drag to adjust volume (0-100%)
- **Volume Icon (🔊)**: Shows current volume status
- **Percentage Display**: Shows exact volume level

### Video Quality
The stream quality depends on:
- Original RTSP stream quality
- Network bandwidth
- FFmpeg conversion settings

## Tips & Best Practices

### Stream Performance

1. **Use Stable RTSP Sources**
   - Test RTSP URL in VLC player first
   - Ensure stable network connection
   - Use wired connection for best results

2. **Optimize Overlay Count**
   - Limit to 3-5 overlays for best performance
   - Too many overlays can impact rendering

3. **Position Overlays Carefully**
   - Keep important overlays away from edges
   - Consider safe zones (10% margin from edges)
   - Test on different screen sizes

### Overlay Design

1. **Text Overlays**
   - Use high contrast colors (white text on dark background)
   - Keep text short and readable
   - Font size 16px-24px works best
   - Use bold fonts for better visibility

2. **Logo Overlays**
   - Use PNG format with transparency
   - Optimize image size (< 100KB recommended)
   - Use square or rectangular logos
   - Test logo visibility on video content

3. **Positioning**
   - Top-left (0-20%, 0-20%): Branding
   - Top-right (80-100%, 0-20%): Social media
   - Bottom-left (0-20%, 80-100%): Ticker/info
   - Bottom-right (80-100%, 80-100%): Sponsor logo

### Security Best Practices

1. **RTSP URLs**
   - Don't share URLs with embedded credentials
   - Use IP whitelisting when possible
   - Change default camera passwords

2. **Image URLs**
   - Use HTTPS URLs for logos
   - Host images on trusted domains
   - Avoid hotlinking to external sites

## Troubleshooting

### Stream Won't Start

**Problem:** Clicking "Start Stream" shows error

**Solutions:**
1. Verify RTSP URL is correct
2. Test URL in VLC Media Player
3. Check if FFmpeg is installed: `ffmpeg -version`
4. Check backend logs for errors
5. Ensure port 5000 is not blocked

### Video Shows Black Screen

**Problem:** Stream started but video is black

**Solutions:**
1. Click the "Play" button
2. Wait 10-15 seconds for buffering
3. Check network connection
4. Try stopping and restarting stream
5. Verify RTSP source is active

### Overlays Not Appearing

**Problem:** Created overlays don't show on video

**Solutions:**
1. Ensure stream is playing
2. Check overlay position (might be off-screen)
3. Verify overlay size is not 0
4. Refresh the page
5. Check browser console for errors

### Overlay Position Wrong

**Problem:** Overlay appears in wrong location

**Solutions:**
1. Position is in percentage (0-100%)
2. X=0 is left edge, X=100 is right edge
3. Y=0 is top edge, Y=100 is bottom edge
4. Edit overlay and adjust coordinates
5. Use drag feature to reposition visually

### Can't Delete Overlay

**Problem:** Delete button doesn't work

**Solutions:**
1. Check MongoDB connection
2. Verify overlay ID is valid
3. Check browser console for errors
4. Refresh page and try again
5. Check backend logs

### Performance Issues

**Problem:** Video stutters or lags

**Solutions:**
1. Reduce number of overlays
2. Use smaller logo images
3. Check CPU usage (FFmpeg can be intensive)
4. Close other browser tabs
5. Use lower quality RTSP stream
6. Check network bandwidth

### MongoDB Connection Error

**Problem:** "Failed to connect to MongoDB"

**Solutions:**
1. Verify MongoDB is running:
   ```bash
   brew services list  # macOS
   sudo systemctl status mongodb  # Linux
   ```
2. Check MONGO_URI in .env file
3. For MongoDB Atlas, whitelist your IP
4. Test connection with MongoDB Compass

### CORS Errors

**Problem:** Browser shows CORS policy errors

**Solutions:**
1. Ensure backend is running on port 5000
2. Verify frontend is on port 5173
3. Check Flask CORS configuration
4. Clear browser cache
5. Try different browser

## Keyboard Shortcuts

Currently, the application supports:
- **Spacebar**: Play/Pause (when video is focused)

## Browser Compatibility

Recommended browsers:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## Getting Help

If you encounter issues not covered in this guide:

1. Check the [README.md](README.md) for setup instructions
2. Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API details
3. Check browser console for error messages
4. Review backend terminal logs
5. Open an issue on the repository

## Feature Requests

To request new features:
1. Check existing issues first
2. Open a new issue with detailed description
3. Include use case and examples

---

**Happy Streaming! 🎥**
