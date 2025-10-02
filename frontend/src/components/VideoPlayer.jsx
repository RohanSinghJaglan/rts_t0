import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import Draggable from 'react-draggable';
import './VideoPlayer.css';

function VideoPlayer({ overlays, isStreamActive }) {
  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isStreamActive) {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      setIsPlaying(false);
      setError('');
      return;
    }

    const video = videoRef.current;
    const streamUrl = 'http://localhost:5000/stream/stream.m3u8';

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });

      hls.loadSource(streamUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setError('');
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          setError('Stream error. Please check RTSP URL and try again.');
        }
      });

      hlsRef.current = hls;
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = streamUrl;
    } else {
      setError('HLS not supported in this browser');
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
    };
  }, [isStreamActive]);

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    videoRef.current.volume = newVolume;
  };

  return (
    <div className="video-player">
      <h2>📺 Livestream Player</h2>
      
      <div className="video-container">
        <video
          ref={videoRef}
          className="video-element"
          controls={false}
        />
        
        {overlays.map((overlay) => (
          <Draggable
            key={overlay._id}
            defaultPosition={{
              x: (overlay.position.x / 100) * 640,
              y: (overlay.position.y / 100) * 360,
            }}
            bounds="parent"
          >
            <div
              className={`overlay overlay-${overlay.type}`}
              style={{
                width: `${overlay.size.width}px`,
                height: `${overlay.size.height}px`,
                ...overlay.style,
              }}
            >
              {overlay.type === 'text' ? (
                <span>{overlay.content}</span>
              ) : (
                <img src={overlay.content} alt="Logo" />
              )}
            </div>
          </Draggable>
        ))}

        {!isStreamActive && (
          <div className="video-placeholder">
            <div className="placeholder-content">
              <h3>🎬 No Stream Active</h3>
              <p>Enter an RTSP URL above and click "Start Stream"</p>
            </div>
          </div>
        )}

        {error && (
          <div className="video-error">
            <p>⚠️ {error}</p>
          </div>
        )}
      </div>

      <div className="video-controls">
        <button
          onClick={handlePlayPause}
          className="control-btn"
          disabled={!isStreamActive}
        >
          {isPlaying ? '⏸️ Pause' : '▶️ Play'}
        </button>

        <div className="volume-control">
          <span>🔊</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="volume-slider"
            disabled={!isStreamActive}
          />
          <span>{Math.round(volume * 100)}%</span>
        </div>
      </div>
    </div>
  );
}

export default VideoPlayer;
