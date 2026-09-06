import React from 'react';

function Speedometer({ data }) {
  if (!data) return null;

  const rpmNormalized = data.rpm || 0;
  const maxRpm = 8000; // Visual max RPM
  const displayRpm = Math.round(rpmNormalized * maxRpm);
  const rpmPct = Math.min(100, rpmNormalized * 100);
  
  // Color transition logic (White -> Custom Yellow -> Custom Red)
  let currentColor = "rgba(255, 255, 255, 0.9)"; // Base white
  let isRedline = false;
  
  if (rpmNormalized >= 0.82) {
    const yellowStart = 0.82;
    const redStart = 0.95;
    
    // Interpolation factor between 0 (Yellow) and 1 (Red)
    const t = Math.min(1, Math.max(0, (rpmNormalized - yellowStart) / (redStart - yellowStart)));
    
    // Yellow: #FEFE0C -> RGB(254, 254, 12)
    // Red:    #FF1E00 -> RGB(255, 30, 0)
    const r = Math.round(254 + t * (255 - 254));
    const g = Math.round(254 + t * (30 - 254));
    const b = Math.round(12 + t * (0 - 12));
    
    currentColor = `rgb(${r}, ${g}, ${b})`;
    
    if (t >= 1) {
      isRedline = true;
    }
  }
  
  const speed = Math.round(data.speed || 0);
  const gear = data.gear === -2 || data.gear === 'P'
    ? 'P'
    : data.gear === -1 || data.gear === 'R'
      ? 'R'
      : data.gear === 0 || data.gear === 'N'
        ? 'N'
        : data.gear === 'D'
          ? 'D'
          : data.gear;

  // SVG Arc Calculation
  const radius = 80;
  const circumference = 2 * Math.PI * radius;

  // We'll use a 240 degree arc for the outer gauge
  const arcLength = (240 / 360) * circumference;
  const dashOffset = arcLength - (rpmPct / 100) * arcLength;


  return (
    <div className="absolute bottom-10 right-10 flex flex-col items-center justify-center select-none pointer-events-none font-anta">
      <div className="relative w-[280px] h-[280px] flex items-center justify-center">
        {/* Background Arcs */}
        <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full -rotate-[210deg]">
          {/* Base Track */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="12"
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeLinecap="square"
          />
          {/* RPM Fill */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={currentColor}
            strokeWidth="12"
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeDashoffset={dashOffset}
            strokeLinecap="square"
            className="transition-[stroke-dashoffset,stroke] duration-150 ease-out"
          />
        </svg>

        {/* Center Content */}
        <div className="flex flex-col items-center justify-center text-white">
          {/* Speed at Top */}
          <div className="absolute top-[20%] flex flex-col items-center">
            <span className="text-4xl font-extrabold tracking-tight">{speed}</span>
            <span className="text-xs text-slate-400 font-bold tracking-widest -mt-1">km/h</span>
          </div>

          {/* lights/high lights, abs, handbrake, traction control, */}
          <div className="absolute left-[28%] top-[30%] flex flex-col items-center gap-3 translate-x-[-50%]">
            <i className={`fa-solid fa-lightbulb text-lg opacity-90 transition-colors duration-200`} 
               style={{ color: data.highBeam ? '#3b82f6' : data.lowBeam ? '#4ade80' : 'rgba(255,255,255,0.2)' }}></i>
            <span className={`text-[10px] font-bold leading-none transition-colors duration-200`}
                  style={{ color: data.abs ? '#FEFE0C' : 'rgba(255,255,255,0.2)' }}>ABS</span>
            <i className={`fa-solid fa-car-burst text-lg opacity-90 transition-colors duration-200`}
               style={{ color: data.tc ? '#FEFE0C' : 'rgba(255,255,255,0.2)' }}></i>
            <i className={`fa-solid fa-parking text-lg opacity-90 transition-colors duration-200`}
               style={{ color: data.handbrake && gear !== 'N' ? '#FF1E00' : 'rgba(255,255,255,0.2)' }}></i>
          </div>

          {/* Large Gear in Middle */}
          <div 
            className={`text-8xl font-extrabold mt-6 transition-colors duration-100 ${isRedline ? 'animate-pulse' : ''}`}
            style={{ color: currentColor }}
          >
            {gear}
          </div>

          {/* RPM at Right */}
          <div className="absolute right-[15%] top-[45%] flex flex-col items-start w-[60px]">
            <span 
              className={`text-[22px] font-extrabold transition-colors duration-100`}
              style={{ color: currentColor }}
            >
              {displayRpm}
            </span>
            <span className="text-[10px] text-slate-400 font-bold tracking-widest -mt-1">rpm</span>
          </div>
        </div>

        {/* Engine light */}
        <div className="absolute right-[28%] bottom-[30%] flex flex-col items-center translate-x-[50%]">
          <i className={`fa-solid fa-triangle-exclamation text-xl transition-colors duration-200`}
             style={{ color: data.engineHealth <= 800 ? '#FEFE0C' : 'rgba(255,255,255,0.2)' }}></i>
        </div>

        {/* Extra Bottom Indicators (like the km in image) */}
        <div className="absolute bottom-[15%] px-9 bg-white/5 rounded-md border border-white/10">
          <span className="text-xs font-bold text-white tracking-wider">{Math.round(data.odometer || 0)} km</span>
        </div>

        {/* Fuel Bar at the bottom of the gauge */}
        <div className="absolute bottom-[2%] flex items-center gap-2">
          <i className="fa-solid fa-gas-pump text-xs text-white"></i>
          <span className="text-[10px] font-bold text-white uppercase">{Math.round(data.fuel || 0)}L</span>
          <div className="w-[120px] h-2 bg-white/10 overflow-hidden flex">
            <div className="h-full bg-white transition-[width] duration-300" style={{ width: `${Math.max(0, Math.min(100, data.fuel || 0))}%` }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Speedometer;
