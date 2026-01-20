export function generateEEGData(artifactType, timeOffset, numChannels) {
  const sampleRate = 256;
  const duration = 10;
  const numSamples = sampleRate * duration;
  const data = [];

  for (let ch = 0; ch < numChannels; ch++) {
    const channelData = [];
    for (let i = 0; i < numSamples; i++) {
      const t = (i + timeOffset * sampleRate) / sampleRate;

      // Base EEG: alpha rhythm + some theta and beta
      let value = 0;
      value += Math.sin(2 * Math.PI * 10 * t) * 30; // Alpha
      value += Math.sin(2 * Math.PI * 6 * t) * 15; // Theta
      value += Math.sin(2 * Math.PI * 20 * t) * 8; // Beta
      value += (Math.random() - 0.5) * 5; // Noise

      // Add artifacts based on type
      if (artifactType === 'eye-blink' && ch < 4) {
        if (Math.sin(2 * Math.PI * 0.5 * t) > 0.8) {
          const temp = ((t % 2) - 0.2);
          value += 200 * Math.exp(-(temp * temp) / 0.01);
        }
      } else if (artifactType === 'lateral-eye' && (ch === 8 || ch === 12)) {
        if (Math.sin(2 * Math.PI * 0.3 * t) > 0.7) {
          const temp = ((t % 3.3) - 0.3);
          value += (ch === 8 ? 150 : -150) * Math.exp(-(temp * temp) / 0.02);
        }
      } else if (artifactType === 'muscle' && ch >= 8 && ch <= 13) {
        if (t % 10 < 2) {
          for (let f = 40; f < 100; f += 10) {
            value += Math.sin(2 * Math.PI * f * t) * 40 * Math.random();
          }
        }
      } else if (artifactType === 'electrode' && ch === 5) {
        if (Math.sin(2 * Math.PI * 0.1 * t) > 0.9) {
          value += 300 * (Math.random() - 0.5);
        }
      } else if (artifactType === 'ecg') {
        const heartRate = 75 / 60;
        if (Math.sin(2 * Math.PI * heartRate * t) > 0.98) {
          const temp = ((t % (1 / heartRate)) - 0.1);
          value += 50 * Math.exp(-(temp * temp) / 0.001);
        }
      } else if (artifactType === 'chewing' && (ch === 10 || ch === 14)) {
        if (t % 10 < 5) {
          const chewFreq = 1.5;
          if (Math.sin(2 * Math.PI * chewFreq * t) > 0) {
            for (let f = 30; f < 80; f += 10) {
              value += Math.sin(2 * Math.PI * f * t) * 30;
            }
          }
        }
      }

      channelData.push(value);
    }
    data.push(channelData);
  }
  return data;
}
