import React, { useEffect, useState, useRef } from 'react';
import { STAT_CONFIG, getStatState } from '../../utils/constants';

function BarIndicator({ statKey, value, settings }) {
  const cfg = STAT_CONFIG[statKey];
  const { status, color } = getStatState(statKey, value);
  const isDynamic = settings.dynamicKeys?.[statKey] ?? false;
  
  // Forced visibility as requested by user
  const visible = true;

  if (!cfg) return null;

  const pct = Math.max(0, Math.min(100, (value / (cfg.max || 100)) * 100));
  const isCritical = status === 'danger' || status === 'critical';

  return (
    <div 
      className={`flex items-center gap-2 bg-slate-900/70 p-1 px-2 rounded-md w-[180px] transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'} ${isCritical ? 'critical-pulse' : ''}`}
    >
      <i 
        className={`${cfg.icon} w-5 text-center text-[0.9rem] ${isCritical ? 'text-red-500' : 'text-white'}`}
        style={{ color: isCritical ? cfg.criticalColor : 'white' }}
      ></i>
      <div className="flex-1 bg-white/10 h-1.5 rounded-sm overflow-hidden">
        <div 
          className="h-full transition-[width,background] duration-300"
          style={{ width: `${pct}%`, background: color }}
        ></div>
      </div>
    </div>
  );
}

export default BarIndicator;
