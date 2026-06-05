import React, { useEffect, useState, useRef } from 'react';
import { STAT_CONFIG, getStatState } from '../../utils/constants';

function MinimalIndicator({ statKey, value, settings }) {
  const cfg = STAT_CONFIG[statKey];
  const { status, color } = getStatState(statKey, value);
  const isDynamic = settings.dynamicKeys?.[statKey] ?? false;
  
  // Forced visibility as requested by user
  const visible = true;

  if (!cfg) return null;

  const isCritical = status === 'danger' || status === 'critical';
  let displayValue = Math.round(value);
  if (statKey === 'temperature') displayValue = value.toFixed(1) + '\u00b0';
  else displayValue = displayValue + '%';

  return (
    <div 
      className={`flex items-center gap-1.5 bg-transparent drop-shadow-[1px_1px_2px_rgba(0,0,0,0.8)] transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'} ${isCritical ? 'critical-pulse' : ''}`}
    >
      <i className={`${cfg.icon} text-[0.9rem]`} style={{ color: color }}></i>
      <span className="text-[0.85rem] font-semibold text-white">
        {displayValue}
      </span>
    </div>
  );
}

export default MinimalIndicator;
