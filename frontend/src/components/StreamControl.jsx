import { useState } from 'react';
import './StreamControl.css';

function StreamControl({ onStreamStart, onStreamStop }) {
  const [rtspUrl, setRtspUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleStartStream = async () => {
    if (!rtspUrl.trim()) {
      setError('Please enter an RTSP URL');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/stream/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ rtsp_url: rtspUrl }),
      });

      if (response.ok) {
        onStreamStart();
        setError('');
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to start stream');
      }
    } catch (err) {
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleStopStream = async () => {
    setLoading(true);
    try {
      await fetch('http://localhost:5000/api/stream/stop', {
        method: 'POST',
      });
      onStreamStop();
    } catch (err) {
      setError('Failed to stop stream');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="stream-control">
      <div className="stream-input-group">
        <input
          type="text"
          placeholder="Enter RTSP URL (e.g., rtsp://example.com/stream)"
          value={rtspUrl}
          onChange={(e) => setRtspUrl(e.target.value)}
          className="stream-input"
          disabled={loading}
        />
        <div className="stream-buttons">
          <button
            onClick={handleStartStream}
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? '⏳ Starting...' : '▶️ Start Stream'}
          </button>
          <button
            onClick={handleStopStream}
            disabled={loading}
            className="btn btn-secondary"
          >
            ⏹️ Stop Stream
          </button>
        </div>
      </div>
      {error && <div className="error-message">{error}</div>}
      <div className="stream-info">
        <p>💡 <strong>Demo RTSP URLs:</strong></p>
        <ul>
          <li>rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4</li>
          <li>Use <a href="https://www.rtsp.me/" target="_blank" rel="noopener noreferrer">RTSP.me</a> to create temporary streams</li>
        </ul>
      </div>
    </div>
  );
}

export default StreamControl;
