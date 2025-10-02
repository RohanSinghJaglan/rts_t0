# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
No authentication required for this demo application.

## Endpoints

### Stream Management

#### Start Stream
Start streaming from an RTSP URL.

**Endpoint:** `POST /api/stream/start`

**Request Body:**
```json
{
  "rtsp_url": "rtsp://example.com/stream"
}
```

**Success Response:**
- **Code:** 200 OK
- **Content:**
```json
{
  "message": "Stream started successfully",
  "rtsp_url": "rtsp://example.com/stream"
}
```

**Error Response:**
- **Code:** 400 Bad Request
- **Content:**
```json
{
  "error": "RTSP URL is required"
}
```

- **Code:** 500 Internal Server Error
- **Content:**
```json
{
  "error": "Failed to start stream"
}
```

#### Stop Stream
Stop the current stream.

**Endpoint:** `POST /api/stream/stop`

**Success Response:**
- **Code:** 200 OK
- **Content:**
```json
{
  "message": "Stream stopped"
}
```

#### Get Stream Status
Check if stream is currently running.

**Endpoint:** `GET /api/stream/status`

**Success Response:**
- **Code:** 200 OK
- **Content:**
```json
{
  "is_running": true,
  "rtsp_url": "rtsp://example.com/stream"
}
```

### Overlay Management

#### Get All Overlays
Retrieve all saved overlays.

**Endpoint:** `GET /api/overlays`

**Success Response:**
- **Code:** 200 OK
- **Content:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "type": "text",
    "content": "Live Now!",
    "position": {
      "x": 10,
      "y": 10
    },
    "size": {
      "width": 200,
      "height": 50
    },
    "style": {
      "fontSize": "16px",
      "color": "#ffffff"
    },
    "created_at": "2024-01-01T00:00:00",
    "updated_at": "2024-01-01T00:00:00"
  }
]
```

#### Get Single Overlay
Retrieve a specific overlay by ID.

**Endpoint:** `GET /api/overlays/{overlay_id}`

**URL Parameters:**
- `overlay_id` (string, required): MongoDB ObjectId of the overlay

**Success Response:**
- **Code:** 200 OK
- **Content:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "type": "text",
  "content": "Live Now!",
  "position": {
    "x": 10,
    "y": 10
  },
  "size": {
    "width": 200,
    "height": 50
  },
  "style": {
    "fontSize": "16px",
    "color": "#ffffff"
  },
  "created_at": "2024-01-01T00:00:00",
  "updated_at": "2024-01-01T00:00:00"
}
```

**Error Response:**
- **Code:** 404 Not Found
- **Content:**
```json
{
  "error": "Overlay not found"
}
```

- **Code:** 400 Bad Request
- **Content:**
```json
{
  "error": "Invalid overlay ID"
}
```

#### Create Overlay
Create a new overlay.

**Endpoint:** `POST /api/overlays`

**Request Body:**
```json
{
  "type": "text",
  "content": "Live Now!",
  "position": {
    "x": 10,
    "y": 10
  },
  "size": {
    "width": 200,
    "height": 50
  },
  "style": {
    "fontSize": "16px",
    "color": "#ffffff"
  }
}
```

**Field Descriptions:**
- `type` (string, required): "text" or "logo"
- `content` (string, required): Text content or image URL (max 500 chars)
- `position` (object, required): X and Y coordinates (0-100%)
  - `x` (number): Horizontal position
  - `y` (number): Vertical position
- `size` (object, required): Width and height (10-500px)
  - `width` (number): Overlay width
  - `height` (number): Overlay height
- `style` (object, optional): Custom styling
  - `fontSize` (string): Font size for text overlays
  - `color` (string): Text color in hex format

**Success Response:**
- **Code:** 201 Created
- **Content:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "type": "text",
  "content": "Live Now!",
  "position": {
    "x": 10,
    "y": 10
  },
  "size": {
    "width": 200,
    "height": 50
  },
  "style": {
    "fontSize": "16px",
    "color": "#ffffff"
  },
  "created_at": "2024-01-01T00:00:00",
  "updated_at": "2024-01-01T00:00:00"
}
```

**Error Response:**
- **Code:** 400 Bad Request
- **Content:**
```json
{
  "error": "Missing required fields"
}
```

#### Update Overlay
Update an existing overlay.

**Endpoint:** `PUT /api/overlays/{overlay_id}`

**URL Parameters:**
- `overlay_id` (string, required): MongoDB ObjectId of the overlay

**Request Body:**
```json
{
  "content": "Updated Text",
  "position": {
    "x": 20,
    "y": 20
  }
}
```

**Note:** All fields are optional. Only include fields you want to update.

**Success Response:**
- **Code:** 200 OK
- **Content:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "type": "text",
  "content": "Updated Text",
  "position": {
    "x": 20,
    "y": 20
  },
  "size": {
    "width": 200,
    "height": 50
  },
  "style": {
    "fontSize": "16px",
    "color": "#ffffff"
  },
  "created_at": "2024-01-01T00:00:00",
  "updated_at": "2024-01-01T12:00:00"
}
```

**Error Response:**
- **Code:** 404 Not Found
- **Content:**
```json
{
  "error": "Overlay not found"
}
```

- **Code:** 400 Bad Request
- **Content:**
```json
{
  "error": "Invalid overlay ID"
}
```

#### Delete Overlay
Delete an overlay.

**Endpoint:** `DELETE /api/overlays/{overlay_id}`

**URL Parameters:**
- `overlay_id` (string, required): MongoDB ObjectId of the overlay

**Success Response:**
- **Code:** 200 OK
- **Content:**
```json
{
  "message": "Overlay deleted successfully"
}
```

**Error Response:**
- **Code:** 404 Not Found
- **Content:**
```json
{
  "error": "Overlay not found"
}
```

- **Code:** 400 Bad Request
- **Content:**
```json
{
  "error": "Invalid overlay ID"
}
```

### Health Check

#### Health Check
Check if the API is running.

**Endpoint:** `GET /api/health`

**Success Response:**
- **Code:** 200 OK
- **Content:**
```json
{
  "status": "healthy"
}
```

## Example Usage with cURL

### Start Stream
```bash
curl -X POST http://localhost:5000/api/stream/start \
  -H "Content-Type: application/json" \
  -d '{"rtsp_url": "rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4"}'
```

### Create Text Overlay
```bash
curl -X POST http://localhost:5000/api/overlays \
  -H "Content-Type: application/json" \
  -d '{
    "type": "text",
    "content": "Live Now!",
    "position": {"x": 10, "y": 10},
    "size": {"width": 200, "height": 50},
    "style": {"fontSize": "20px", "color": "#ff0000"}
  }'
```

### Get All Overlays
```bash
curl http://localhost:5000/api/overlays
```

### Update Overlay
```bash
curl -X PUT http://localhost:5000/api/overlays/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{"content": "Updated!"}'
```

### Delete Overlay
```bash
curl -X DELETE http://localhost:5000/api/overlays/507f1f77bcf86cd799439011
```

## Rate Limiting
No rate limiting implemented in this demo version.

## CORS
CORS is enabled for all origins in development mode.
