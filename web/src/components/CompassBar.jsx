import React from 'react'

const DIRECTIONS = ['N', 'NE', 'L', 'SE', 'S', 'SO', 'O', 'NO']

function getCardinal(heading) {
  const normalized = ((heading % 360) + 360) % 360
  const idx = Math.round(normalized / 45) % 8
  return DIRECTIONS[idx]
}

export default function CompassBar({ heading = 0, streetName = '', hasGps = false }) {
  // GTA heading runs counter-clockwise from North; convert to standard compass azimuth (0=N, 90=E)
  const azimuth = Math.round(((360 - (heading || 0)) % 360 + 360) % 360)
  const cardinal = getCardinal(azimuth)

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 pointer-events-none select-none flex flex-col items-center gap-1">
      <div className="px-4 py-1.5 rounded bg-black/65 border border-white/15 backdrop-blur-sm flex items-center gap-3 text-xs tracking-widest uppercase text-zinc-100 shadow-lg">
        <span className="font-bold text-amber-300 w-6 text-center">{cardinal}</span>
        <span className="text-white/30">|</span>
        <span className="font-mono text-zinc-200 w-10 text-center">
          {String(azimuth).padStart(3, '0')}°
        </span>
        {hasGps && streetName && (
          <>
            <span className="text-white/30">|</span>
            <span className="text-zinc-300 max-w-[220px] truncate normal-case tracking-normal">
              {streetName}
            </span>
          </>
        )}
      </div>
    </div>
  )
}
