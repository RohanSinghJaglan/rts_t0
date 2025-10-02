import { useState, useEffect } from 'react';
import VideoPlayer from './components/VideoPlayer';
import OverlayManager from './components/OverlayManager';
import StreamControl from './components/StreamControl';
import './App.css';

function App() {
  const [overlays, setOverlays] = useState([]);
  const [isStreamActive, setIsStreamActive] = useState(false);

  const fetchOverlays = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/overlays');
      const data = await response.json();
      setOverlays(data);
    } catch (error) {
      console.error('Error fetching overlays:', error);
    }
  };

  useEffect(() => {
    fetchOverlays();
    checkStreamStatus();
  }, []);

  const checkStreamStatus = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/stream/status');
      const data = await response.json();
      setIsStreamActive(data.is_running);
    } catch (error) {
      console.error('Error checking stream status:', error);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎥 Livestream Overlay Manager</h1>
        <p>Stream RTSP video with custom overlays</p>
      </header>

      <div className="app-container">
        <StreamControl 
          onStreamStart={() => {
            setIsStreamActive(true);
            checkStreamStatus();
          }}
          onStreamStop={() => {
            setIsStreamActive(false);
          }}
        />

        <div className="main-content">
          <div className="video-section">
            <VideoPlayer overlays={overlays} isStreamActive={isStreamActive} />
          </div>

          <div className="overlay-section">
            <OverlayManager 
              overlays={overlays} 
              onOverlaysChange={fetchOverlays}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
