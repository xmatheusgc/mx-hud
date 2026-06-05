import React, { useEffect, useState, useRef } from 'react';
import { STAT_CONFIG, getStatState } from '../../utils/constants';

function CircleIndicator({ statKey, value, settings }) {
  const cfg = STAT_CONFIG[statKey];
  const { status, color } = getStatState(statKey, value);
  const isDynamic = settings.dynamicKeys?.[statKey] ?? false;
  
  // Forced visibility as requested by user
  const visible = true;

  if (!cfg) return null;

  const pct = Math.max(0, Math.min(100, (value / (cfg.max || 100)) * 100));
  const isCritical = status === 'danger' || status === 'critical';
  
  // SVG Math
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (pct / 100) * circumference;

  return (
    <div 
      className={`relative w-10 h-10 flex items-center justify-center bg-slate-900/70 rounded-full transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'} ${isCritical ? 'critical-pulse' : ''}`}
    >
      <svg width="40" height="40" className="absolute top-0 left-0 -rotate-90">
        <circle 
          cx="20" cy="20" r={radius} 
          fill="none" 
          stroke="rgba(255,255,255,0.1)" 
          strokeWidth="3" 
        />
        <circle 
          cx="20" cy="20" r={radius} 
          fill="none" 
          stroke={color} 
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset,stroke] duration-300"
        />
      </svg>
      <i 
        className={`${cfg.icon} text-[0.85rem] z-10 ${isCritical ? 'text-red-500' : 'text-white'}`}
        style={{ color: isCritical ? cfg.criticalColor : 'white' }}
      ></i>
    </div>
  );
}

export default CircleIndicator;
