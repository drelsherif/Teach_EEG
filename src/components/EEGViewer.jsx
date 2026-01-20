import { useEffect, useRef } from 'react';
import { MONTAGES } from '../data/montages';
import { generateEEGData } from '../utils/eegGenerator';

function EEGViewer({
  montage,
  amplitude,
  lowFilter,
  highFilter,
  timePosition,
  setTimePosition,
  artifactType
}) {
  const canvasRef = useRef(null);
  const channels = MONTAGES[montage];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    // Set canvas size with device pixel ratio for crisp rendering
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    
    const width = rect.width;
    const height = rect.height;

    // Clear canvas with dark background
    ctx.fillStyle = '#0A0E1A';
    ctx.fillRect(0, 0, width, height);

    // Constants
    const LABEL_WIDTH = 140;
    const TIME_HEIGHT = 40;
    const GRID_START_X = LABEL_WIDTH;
    const GRID_START_Y = TIME_HEIGHT;
    const GRID_WIDTH = width - LABEL_WIDTH - 20;
    const GRID_HEIGHT = height - TIME_HEIGHT - 20;
    
    // Generate data
    const data = generateEEGData(artifactType || 'none', timePosition, channels.length);
    const channelHeight = GRID_HEIGHT / channels.length;
    const secondsDisplayed = 10;
    const samplesPerSecond = 256;
    const totalSamples = data[0].length;
    const pixelsPerSecond = GRID_WIDTH / secondsDisplayed;
    const amplitudeScale = (amplitude / 50) * 0.4;

    // Draw sophisticated grid system
    ctx.save();
    
    // Major grid (1-second intervals) with glow effect
    ctx.strokeStyle = 'rgba(5, 195, 221, 0.3)';
    ctx.lineWidth = 1.5;
    ctx.shadowColor = 'rgba(5, 195, 221, 0.5)';
    ctx.shadowBlur = 3;
    
    for (let sec = 0; sec <= secondsDisplayed; sec++) {
      const x = GRID_START_X + sec * pixelsPerSecond;
      ctx.beginPath();
      ctx.moveTo(x, GRID_START_Y);
      ctx.lineTo(x, GRID_START_Y + GRID_HEIGHT);
      ctx.stroke();
    }
    
    ctx.shadowBlur = 0;
    
    // Minor grid (0.2-second intervals)
    ctx.strokeStyle = 'rgba(5, 195, 221, 0.08)';
    ctx.lineWidth = 1;
    
    for (let i = 0; i <= secondsDisplayed * 5; i++) {
      if (i % 5 !== 0) { // Skip major grid lines
        const x = GRID_START_X + (i * 0.2) * pixelsPerSecond;
        ctx.beginPath();
        ctx.moveTo(x, GRID_START_Y);
        ctx.lineTo(x, GRID_START_Y + GRID_HEIGHT);
        ctx.stroke();
      }
    }
    
    // Horizontal channel separators with gradient
    for (let i = 0; i <= channels.length; i++) {
      const y = GRID_START_Y + i * channelHeight;
      const gradient = ctx.createLinearGradient(GRID_START_X, y, GRID_START_X + GRID_WIDTH, y);
      gradient.addColorStop(0, 'rgba(5, 195, 221, 0.05)');
      gradient.addColorStop(0.5, 'rgba(5, 195, 221, 0.15)');
      gradient.addColorStop(1, 'rgba(5, 195, 221, 0.05)');
      
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(GRID_START_X, y);
      ctx.lineTo(GRID_START_X + GRID_WIDTH, y);
      ctx.stroke();
    }
    
    ctx.restore();

    // Draw time markers at top
    ctx.fillStyle = '#05C3DD';
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    
    for (let sec = 0; sec <= secondsDisplayed; sec++) {
      const x = GRID_START_X + sec * pixelsPerSecond;
      const timeLabel = `${sec}s`;
      
      // Glow effect for time labels
      ctx.shadowColor = 'rgba(5, 195, 221, 0.8)';
      ctx.shadowBlur = 8;
      ctx.fillText(timeLabel, x, TIME_HEIGHT - 15);
      ctx.shadowBlur = 0;
      
      // Tick marks
      ctx.strokeStyle = '#05C3DD';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, TIME_HEIGHT - 8);
      ctx.lineTo(x, TIME_HEIGHT - 2);
      ctx.stroke();
    }

    // Draw channel labels with modern styling
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    
    for (let ch = 0; ch < channels.length; ch++) {
      const y = GRID_START_Y + (ch + 0.5) * channelHeight;
      
      // Background for label
      const gradient = ctx.createLinearGradient(0, y - 12, LABEL_WIDTH - 10, y - 12);
      gradient.addColorStop(0, 'rgba(10, 77, 104, 0.2)');
      gradient.addColorStop(1, 'rgba(5, 195, 221, 0.3)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(10, y - 12, LABEL_WIDTH - 20, 24);
      
      // Label text with glow
      ctx.fillStyle = '#00E5FF';
      ctx.shadowColor = 'rgba(0, 229, 255, 0.5)';
      ctx.shadowBlur = 4;
      ctx.fillText(channels[ch], LABEL_WIDTH - 15, y + 4);
      ctx.shadowBlur = 0;
    }

    // Draw EEG traces with advanced styling
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    for (let ch = 0; ch < channels.length; ch++) {
      const baseline = GRID_START_Y + (ch + 0.5) * channelHeight;
      
      // Create gradient for trace
      const gradient = ctx.createLinearGradient(GRID_START_X, 0, GRID_START_X + GRID_WIDTH, 0);
      gradient.addColorStop(0, '#05C3DD');
      gradient.addColorStop(0.5, '#00E5FF');
      gradient.addColorStop(1, '#05C3DD');
      
      ctx.strokeStyle = gradient;
      ctx.shadowColor = 'rgba(0, 229, 255, 0.3)';
      ctx.shadowBlur = 2;
      
      ctx.beginPath();
      
      for (let i = 0; i < totalSamples; i++) {
        const x = GRID_START_X + (i / samplesPerSecond) * pixelsPerSecond;
        const y = baseline - data[ch][i] * amplitudeScale;
        
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    // Draw scale bar with modern styling
    const scaleX = width - 90;
    const scaleY = TIME_HEIGHT + 30;
    const scaleHeight = 50 * amplitudeScale;
    
    // Scale background
    ctx.fillStyle = 'rgba(5, 195, 221, 0.1)';
    ctx.fillRect(scaleX - 15, scaleY - 10, 70, scaleHeight + 40);
    
    // Scale line
    ctx.strokeStyle = '#00E5FF';
    ctx.lineWidth = 3;
    ctx.shadowColor = 'rgba(0, 229, 255, 0.8)';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.moveTo(scaleX, scaleY);
    ctx.lineTo(scaleX, scaleY + scaleHeight);
    ctx.stroke();
    ctx.shadowBlur = 0;
    
    // Scale brackets
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(scaleX - 5, scaleY);
    ctx.lineTo(scaleX + 5, scaleY);
    ctx.moveTo(scaleX - 5, scaleY + scaleHeight);
    ctx.lineTo(scaleX + 5, scaleY + scaleHeight);
    ctx.stroke();
    
    // Scale label
    ctx.fillStyle = '#00E5FF';
    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.shadowColor = 'rgba(0, 229, 255, 0.6)';
    ctx.shadowBlur = 4;
    ctx.fillText('50µV', scaleX + 10, scaleY + scaleHeight / 2 + 4);
    ctx.shadowBlur = 0;

  }, [montage, amplitude, lowFilter, highFilter, timePosition, artifactType, channels]);

  return (
    <div className="eeg-viewer">
      <div className="viewer-header">
        <div className="viewer-info">
          <span className="viewer-title">{montage}</span>
          <div className="viewer-params">
            <span className="param-badge">{amplitude}µV</span>
            <span className="param-badge">{lowFilter}-{highFilter}Hz</span>
            <span className="param-badge">Epoch: {timePosition}</span>
          </div>
        </div>
        <div className="time-controls">
          <button 
            className="time-button"
            onClick={() => setTimePosition(Math.max(0, timePosition - 1))}
            disabled={timePosition === 0}
          >
            ← Previous
          </button>
          <button className="time-button" onClick={() => setTimePosition(timePosition + 1)}>
            Next →
          </button>
        </div>
      </div>
      <div className="canvas-container">
        <canvas ref={canvasRef} id="eegCanvas"></canvas>
      </div>
    </div>
  );
}

export default EEGViewer;
