import React from 'react';

/**
 * DayzIndicator
 * Shows an outlined icon that "fills up" precisely depending on the stat level.
 */
function DayzIndicator({ statKey, value }) {
  const getIcon = (key) => {
    switch(key) {
      case 'health': return 'fa-heart';
      case 'armor': return 'fa-shield';
      case 'hunger': return 'fa-utensils';
      case 'thirst': return 'fa-droplet';
      case 'fatigue': return 'fa-bed';
      case 'stress': return 'fa-brain';
      case 'stamina': return 'fa-person-running';
      case 'pain': return 'fa-syringe';
      case 'bodyTemperature':
      case 'temperature': return 'fa-temperature-half';
      case 'wetness': return 'fa-cloud-rain';
      default: return 'fa-circle-info';
    }
  };

  const isReverseGood = ['fatigue', 'stress', 'pain', 'wetness'].includes(statKey);
  const safeVal = Math.max(0, Math.min(100, value || 0));

  let fillColor = '#ffffff'; // default white
  let isPulsing = false;

  if (!isReverseGood) {
    if (safeVal < 20) {
      fillColor = '#ef4444'; // red
      isPulsing = true;
    } else if (safeVal < 50) {
      fillColor = '#facc15'; // yellow
    }
  } else {
    // High is bad
    if (safeVal > 80) {
      fillColor = '#ef4444';
      isPulsing = true;
    } else if (safeVal > 50) {
      fillColor = '#facc15';
    } else {
      fillColor = '#ffffff';
    }
  }

  // Hide logic
  if (statKey === 'armor' && safeVal <= 2) return null;
  if (isReverseGood && safeVal < 5) return null;

  // For reverse good (like sickness), 100% full means 100% full icon.
  const clipPercentage = 100 - safeVal;

  return (
    <div className={`relative w-8 h-8 flex items-center justify-center ${isPulsing ? 'animate-pulse' : ''} drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]`}>
      {/* Background Icon (Outline) */}
      <i 
        className={`fa-solid ${getIcon(statKey)} text-xl absolute`} 
        style={{ 
          WebkitTextStroke: '2px rgba(255,255,255,0.9)', 
          color: 'rgba(0,0,0,0.3)' 
        }}
      ></i>

      {/* Foreground Icon (Filled from bottom) */}
      <i 
        className={`fa-solid ${getIcon(statKey)} text-xl absolute`} 
        style={{ 
          color: fillColor,
          clipPath: `inset(${clipPercentage}% 0 0 0)`
        }}
      ></i>
    </div>
  );
}

export default DayzIndicator;
