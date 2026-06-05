import React from 'react';

function FlightInstruments({ data }) {
  if (!data || !data.isAircraft) return null;

  const pitch = data.pitch || 0;
  const roll = data.roll || 0;
  const heading = data.heading || 0;
  const altitude = Math.round(data.altitude || 0);
  const airspeed = Math.round(data.airspeed || 0); // Knots
  const gearState = data.landingGear; // undefined for helis without retractable gear, 0 for deployed

  const isHeli = data.isHeli;

  // Render pitch ladder lines for technical look
  const pitchLadders = [];
  for (let i = -60; i <= 60; i += 15) {
    if (i !== 0) {
      pitchLadders.push(
        <div key={i} className="absolute w-full flex justify-center items-center" style={{ top: `calc(50% + ${i}px)` }}>
          <div className="w-5 h-[2px] bg-white text-white"></div>
          <span className="text-[10px] font-bold text-white mx-2">{Math.abs(i)}</span>
          <div className="w-5 h-[2px] bg-white text-white"></div>
        </div>
      );
    }
  }

  return (
    <div className="absolute flex flex-col items-center justify-end bottom-12 right-12 w-[340px] select-none pointer-events-none font-anta gap-2">
      
      {/* Main Top Container */}
      <div className="relative w-full h-[180px] bg-[#293241]/90 rounded-2xl border border-white/5 overflow-hidden backdrop-blur-md flex items-center justify-between p-3 shadow-2xl">
        
        {/* Left Tape: Airspeed */}
        <div className="w-16 h-[150px] flex flex-col items-center justify-center relative bg-[#1d2330]/90 rounded-xl border border-white/5">
          <div className="absolute top-2 text-[10px] text-white opacity-80 font-bold tracking-widest">KTS</div>
          
          <div className="absolute top-[20%] left-1 w-2 h-[1px] bg-white/50"></div>
          <div className="absolute top-[35%] left-1 w-1 h-[1px] bg-white/50"></div>
          
          <div className="absolute w-full h-12 flex items-center justify-center z-10 border-y border-white/10 relative">
            <span className="text-2xl font-extrabold text-white z-20 drop-shadow-md">{airspeed}</span>
            <div className="absolute right-0 w-0 h-0 border-y-4 border-y-transparent border-r-4 border-r-white/50"></div>
          </div>
          
          <div className="absolute bottom-[35%] left-1 w-1 h-[1px] bg-white/50"></div>
          <div className="absolute bottom-[20%] left-1 w-2 h-[1px] bg-white/50"></div>
        </div>

        {/* Center: Circular Attitude Indicator */}
        <div className="relative w-40 h-40 rounded-full bg-[#303a4b]/50 overflow-hidden flex-shrink-0">
          
          {/* Horizon Background */}
          <div 
            className="absolute inset-[0] transition-transform duration-75 ease-linear"
            style={{ 
              transform: `translateY(${pitch * 1.5}px) rotate(${-roll}deg)`, 
              transformOrigin: '50% 50%'
            }}
          >
            {/* The oversized square that rotates inside the circle */}
            <div className="w-[400px] h-[400px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              {/* Sky - Vibrant Blue */}
              <div className="w-full h-1/2 bg-[#00a2ed]"></div>
              {/* Thick solid white horizon line */}
              <div className="w-full h-[3px] bg-white shadow-[0_0_10px_rgba(255,255,255,1)]"></div>
              {/* Ground - Solid Brown */}
              <div className="w-full h-1/2 bg-[#79553a]"></div>
              
              {/* Pitch Ladder */}
              <div className="absolute inset-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                {pitchLadders}
              </div>
            </div>
          </div>

          {/* Fixed Aircraft Reticle overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
             <div className="flex items-center gap-6">
                <div className="w-6 h-3 border-t-4 border-l-4 rounded-tl-sm drop-shadow-[0_0_3px_rgba(0,0,0,1)]" style={{ borderColor: '#facc15' }}></div>
                <div className="w-6 h-3 border-t-4 border-r-4 rounded-tr-sm drop-shadow-[0_0_3px_rgba(0,0,0,1)]" style={{ borderColor: '#facc15' }}></div>
             </div>
          </div>
        </div>

        {/* Right Tape: Altitude */}
        <div className="w-16 h-[150px] flex flex-col items-center justify-center relative bg-[#1d2330]/90 rounded-xl border border-white/5">
          <div className="absolute top-2 text-[10px] text-white opacity-80 font-bold tracking-widest">ALT</div>
          
          <div className="absolute top-[20%] right-1 w-2 h-[1px] bg-white/50"></div>
          <div className="absolute top-[35%] right-1 w-1 h-[1px] bg-white/50"></div>
          
          <div className="absolute w-full h-12 flex items-center justify-center z-10 border-y border-white/10 relative">
            <span className="text-2xl font-extrabold text-white z-20 drop-shadow-md">{altitude}</span>
            <div className="absolute left-0 w-0 h-0 border-y-4 border-y-transparent border-l-4 border-l-white/50"></div>
          </div>
          
          <div className="absolute bottom-[35%] right-1 w-1 h-[1px] bg-white/50"></div>
          <div className="absolute bottom-[20%] right-1 w-2 h-[1px] bg-white/50"></div>
        </div>
      </div>
      
      {/* Bottom Panel: Heading and Status */}
      <div className="w-full h-10 mt-2 bg-[#293241]/90 rounded-xl border border-white/5 flex items-center justify-around px-4 shadow-xl backdrop-blur-md">
        
        {/* Heading */}
        <div className="flex items-center gap-2">
          <i className="fa-solid fa-compass text-white opacity-80 text-sm"></i>
          <span className="text-xl font-bold text-white leading-none w-10 text-center drop-shadow-md">{Math.round(heading > 0 ? heading : 360 + heading)}°</span>
        </div>
        
        {/* Fuel Gauge */}
        <div className="flex flex-col items-center justify-center gap-[2px]">
          <span className="text-[8px] text-white opacity-80 font-bold tracking-widest">FUEL</span>
          <div className="w-20 h-2 bg-black/60 rounded-full overflow-hidden border border-white/10 relative shadow-inner">
            <div 
              className={`h-full transition-all duration-300`} 
              style={{ width: `${Math.max(0, Math.min(100, data.fuel || 0))}%`, backgroundColor: data.fuel < 20 ? '#ef4444' : data.fuel < 50 ? '#facc15' : '#22c55e' }}
            ></div>
          </div>
        </div>

        {/* Gear Status */}
        {gearState !== undefined && !isHeli && (
           <div className={`flex items-center gap-2 px-3 py-1 rounded-md text-xs border bg-black/20`} style={{ borderColor: gearState === 0 ? '#22c55e' : '#f97316' }}>
             <i className="fa-solid fa-plane-arrival" style={{ color: gearState === 0 ? '#22c55e' : '#f97316' }}></i>
             <span className="font-bold tracking-wider" style={{ color: gearState === 0 ? '#22c55e' : '#f97316' }}>{gearState === 0 ? 'GEAR DN' : gearState === 3 ? 'GEAR UP' : 'TRANSIT'}</span>
           </div>
        )}
      </div>

    </div>
  );
}

export default FlightInstruments;
