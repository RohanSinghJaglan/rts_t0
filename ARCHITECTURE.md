# 🏗️ System Architecture

## Overview

This document describes the architecture of the Livestream Overlay Manager application.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         USER BROWSER                         │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              React Frontend (Port 5173)             │    │
│  │                                                      │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────┐ │    │
│  │  │ StreamControl│  │ VideoPlayer  │  │ Overlay  │ │    │
│  │  │              │  │              │  │ Manager  │ │    │
│  │  │ - RTSP Input │  │ - HLS Player │  │ - CRUD   │ │    │
│  │  │ - Start/Stop │  │ - Controls   │  │ - Forms  │ │    │
│  │  └──────────────┘  └──────────────┘  └──────────┘ │    │
│  │                                                      │    │
│  │                    App.jsx (Main)                   │    │
│  └────────────────────────────────────────────────────┘    │
│                            │                                 │
│                            │ HTTP/REST API                   │
│                            ▼                                 │
└─────────────────────────────────────────────────────────────┘
                             │
                             │
┌─────────────────────────────────────────────────────────────┐
│                   Flask Backend (Port 5000)                  │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │                   API Routes                        │    │
│  │                                                      │    │
│  │  /api/stream/start  ──┐                            │    │
│  │  /api/stream/stop   ──┤                            │    │
│  │  /api/stream/status ──┤                            │    │
│  │                       │                             │    │
│  │  /api/overlays (GET)  ──┐                          │    │
│  │  /api/overlays (POST) ──┤                          │    │
│  │  /api/overlays/:id    ──┤                          │    │
│  │                         │                           │    │
│  └─────────────────────────┼───────────────────────────┘    │
│                            │                                 │
│  ┌─────────────────────────┼───────────────────────────┐    │
│  │              Business Logic Layer                    │    │
│  │                         │                            │    │
│  │  ┌──────────────────┐  │  ┌──────────────────────┐ │    │
│  │  │ Stream Manager   │◄─┘  │  Overlay Manager     │ │    │
│  │  │                  │     │                      │ │    │
│  │  │ - FFmpeg Control │     │ - Validation        │ │    │
│  │  │ - HLS Generation │     │ - Sanitization      │ │    │
│  │  │ - Process Mgmt   │     │ - CRUD Operations   │ │    │
│  │  └──────────────────┘     └──────────────────────┘ │    │
│  └────────────────────────────────────────────────────┘    │
│                            │                                 │
└────────────────────────────┼─────────────────────────────────┘
                             │
                ┌────────────┴────────────┐
                │                         │
                ▼                         ▼
    ┌───────────────────┐     ┌──────────────────┐
    │     FFmpeg        │     │    MongoDB       │
    │                   │     │                  │
    │ RTSP → HLS        │     │ Overlays DB      │
    │ Transcoding       │     │ - _id            │
    │ Stream Files      │     │ - type           │
    │                   │     │ - content        │
    └───────────────────┘     │ - position       │
                              │ - size           │
                              │ - style          │
                              └──────────────────┘
```

## Component Architecture

### Frontend Components

```
App.jsx (Root Component)
│
├── StreamControl.jsx
│   ├── RTSP URL Input
│   ├── Start/Stop Buttons
│   └── Status Display
│
├── VideoPlayer.jsx
│   ├── HLS.js Video Player
│   ├── Overlay Renderer
│   │   └── Draggable Overlays
│   └── Video Controls
│       ├── Play/Pause
│       └── Volume Slider
│
└── OverlayManager.jsx
    ├── Overlay List
    ├── Create Form
    ├── Edit Form
    └── Delete Actions
```

### Backend Structure

```
app.py (Flask Application)
│
├── Configuration
│   ├── CORS Setup
│   ├── MongoDB Connection
│   └── Stream Directory
│
├── Stream Management
│   ├── start_stream()
│   ├── stop_stream()
│   └── FFmpeg Process Control
│
├── API Routes
│   ├── Stream Endpoints
│   │   ├── POST /api/stream/start
│   │   ├── POST /api/stream/stop
│   │   └── GET  /api/stream/status
│   │
│   ├── Overlay Endpoints
│   │   ├── GET    /api/overlays
│   │   ├── GET    /api/overlays/:id
│   │   ├── POST   /api/overlays
│   │   ├── PUT    /api/overlays/:id
│   │   └── DELETE /api/overlays/:id
│   │
│   └── Utility Endpoints
│       └── GET /api/health
│
└── Helper Functions
    ├── convert_objectid()
    └── Input Validation
```

## Data Flow

### Stream Initialization Flow

```
1. User enters RTSP URL
   │
   ▼
2. React → POST /api/stream/start
   │
   ▼
3. Flask validates URL
   │
   ▼
4. Flask starts FFmpeg process
   │
   ▼
5. FFmpeg converts RTSP → HLS
   │
   ▼
6. HLS files saved to /stream/
   │
   ▼
7. React polls for stream.m3u8
   │
   ▼
8. HLS.js loads and plays stream
   │
   ▼
9. Video displays in browser
```

### Overlay Creation Flow

```
1. User fills overlay form
   │
   ▼
2. React validates input
   │
   ▼
3. React → POST /api/overlays
   │
   ▼
4. Flask validates data
   │  - Type check
   │  - Length limits
   │  - Boundary checks
   │
   ▼
5. Flask sanitizes input
   │  - Trim content
   │  - Clamp positions
   │  - Clamp sizes
   │
   ▼
6. Flask → MongoDB insert
   │
   ▼
7. MongoDB returns ID
   │
   ▼
8. Flask → JSON response
   │
   ▼
9. React updates state
   │
   ▼
10. Overlay renders on video
```

### Overlay Rendering Flow

```
1. React fetches overlays from API
   │
   ▼
2. Overlays stored in state
   │
   ▼
3. VideoPlayer maps overlays
   │
   ▼
4. Each overlay wrapped in Draggable
   │
   ▼
5. Positioned absolutely on video
   │
   ▼
6. Styled based on type
   │  - Text: background + text
   │  - Logo: image element
   │
   ▼
7. User can drag to reposition
```

## Technology Stack Details

### Frontend Stack

```
React 18
├── Vite (Build Tool)
├── HLS.js (Video Streaming)
├── React-Draggable (Drag & Drop)
├── Axios (HTTP Client)
└── CSS3 (Styling)
```

### Backend Stack

```
Python 3.8+
├── Flask 3.0.0 (Web Framework)
├── Flask-CORS (CORS Support)
├── PyMongo 4.6.1 (MongoDB Driver)
└── FFmpeg (Video Processing)
```

### Database Schema

```javascript
// MongoDB Collection: overlays
{
  _id: ObjectId("..."),
  type: "text" | "logo",
  content: String,  // Max 500 chars
  position: {
    x: Number,      // 0-100%
    y: Number       // 0-100%
  },
  size: {
    width: Number,  // 10-500px
    height: Number  // 10-500px
  },
  style: {
    fontSize: String,
    color: String
  },
  created_at: ISODate,
  updated_at: ISODate
}
```

## Network Communication

### API Request/Response Flow

```
Frontend                    Backend                   Database
   │                          │                          │
   │  POST /api/overlays      │                          │
   ├─────────────────────────>│                          │
   │                          │                          │
   │                          │  Validate Input          │
   │                          │                          │
   │                          │  Insert Document         │
   │                          ├─────────────────────────>│
   │                          │                          │
   │                          │  Return ObjectId         │
   │                          │<─────────────────────────┤
   │                          │                          │
   │  201 Created             │                          │
   │<─────────────────────────┤                          │
   │  {overlay data}          │                          │
   │                          │                          │
```

### Stream Serving Flow

```
Browser                    Flask                    FFmpeg
   │                         │                         │
   │  GET /stream/stream.m3u8│                         │
   ├────────────────────────>│                         │
   │                         │                         │
   │  Return .m3u8 file      │                         │
   │<────────────────────────┤                         │
   │                         │                         │
   │  GET /stream/segment.ts │                         │
   ├────────────────────────>│                         │
   │                         │                         │
   │  Return .ts file        │                         │
   │<────────────────────────┤                         │
   │                         │                         │
   │                         │  Continuously generating │
   │                         │  new segments            │
   │                         │<────────────────────────┤
```

## Security Architecture

### Input Validation Layers

```
Layer 1: Frontend Validation
├── Required field checks
├── Type validation
└── Basic format checks

Layer 2: Backend Validation
├── Required field verification
├── Type checking
├── Length limits
├── Boundary checks
└── Format validation

Layer 3: Database Validation
├── Schema enforcement
├── ObjectId validation
└── Data type constraints
```

### Security Measures

```
┌─────────────────────────────────────┐
│         Security Layers             │
├─────────────────────────────────────┤
│ 1. Input Sanitization               │
│    - Content length limits          │
│    - Position/size clamping         │
│    - Type validation                │
├─────────────────────────────────────┤
│ 2. MongoDB Protection               │
│    - ObjectId validation            │
│    - Try-catch blocks               │
│    - No raw queries                 │
├─────────────────────────────────────┤
│ 3. Process Management               │
│    - FFmpeg timeout handling        │
│    - Graceful shutdown              │
│    - Resource cleanup               │
├─────────────────────────────────────┤
│ 4. CORS Configuration               │
│    - Controlled origins             │
│    - Method restrictions            │
├─────────────────────────────────────┤
│ 5. Environment Variables            │
│    - No hardcoded secrets           │
│    - .env file usage                │
└─────────────────────────────────────┘
```

## Deployment Architecture

### Development Environment

```
┌──────────────────────────────────────┐
│         Developer Machine            │
│                                      │
│  ┌────────────┐    ┌──────────────┐ │
│  │  Frontend  │    │   Backend    │ │
│  │  :5173     │    │   :5000      │ │
│  └────────────┘    └──────────────┘ │
│                                      │
│  ┌────────────┐    ┌──────────────┐ │
│  │  MongoDB   │    │   FFmpeg     │ │
│  │  :27017    │    │              │ │
│  └────────────┘    └──────────────┘ │
└──────────────────────────────────────┘
```

### Production Environment

```
┌─────────────────────────────────────────────┐
│              Cloud Infrastructure            │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │         CDN / Static Hosting          │ │
│  │         (Netlify/Vercel)              │ │
│  │         Frontend (React)              │ │
│  └───────────────────────────────────────┘ │
│                    │                        │
│                    │ HTTPS                  │
│                    ▼                        │
│  ┌───────────────────────────────────────┐ │
│  │         Reverse Proxy (Nginx)         │ │
│  │         SSL/TLS Termination           │ │
│  └───────────────────────────────────────┘ │
│                    │                        │
│                    ▼                        │
│  ┌───────────────────────────────────────┐ │
│  │      Application Server               │ │
│  │      Flask + Gunicorn                 │ │
│  │      + FFmpeg                         │ │
│  └───────────────────────────────────────┘ │
│                    │                        │
│                    ▼                        │
│  ┌───────────────────────────────────────┐ │
│  │      Database (MongoDB Atlas)         │ │
│  │      Managed Service                  │ │
│  └───────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

## Scalability Considerations

### Horizontal Scaling

```
Load Balancer
      │
      ├─────> Backend Instance 1 ──┐
      │                             │
      ├─────> Backend Instance 2 ──┼──> MongoDB Cluster
      │                             │
      └─────> Backend Instance 3 ──┘
```

### Caching Strategy

```
Browser Cache
    │
    ▼
CDN Cache (Static Assets)
    │
    ▼
Application Server
    │
    ▼
Database
```

## Performance Optimization

### Frontend Optimization

- Code splitting with Vite
- Lazy loading components
- Memoization of expensive operations
- Efficient re-rendering with React

### Backend Optimization

- Connection pooling for MongoDB
- FFmpeg process reuse
- Efficient stream segment cleanup
- Async operations where possible

### Video Streaming Optimization

- HLS adaptive bitrate
- Segment caching
- Low latency mode
- Efficient codec settings

## Monitoring & Logging

```
Application Logs
    │
    ├─> Error Tracking (Sentry)
    │
    ├─> Performance Monitoring
    │
    ├─> Access Logs
    │
    └─> System Metrics
        ├─> CPU Usage
        ├─> Memory Usage
        ├─> Disk I/O
        └─> Network Traffic
```

## SOLID Principles in Architecture

### Single Responsibility
- Each component handles one concern
- Separate routes for different resources
- Dedicated functions for specific tasks

### Open/Closed
- Extensible overlay types
- Pluggable authentication
- Configurable stream settings

### Liskov Substitution
- Interchangeable overlay types
- Consistent API responses
- Standard error handling

### Interface Segregation
- Minimal API endpoints
- Focused component props
- Specific route handlers

### Dependency Inversion
- Environment-based configuration
- Abstract database operations
- Props-based component communication

---

**This architecture supports:**
- ✅ Scalability
- ✅ Maintainability
- ✅ Security
- ✅ Performance
- ✅ Extensibility
