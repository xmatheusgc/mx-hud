import React from 'react';

/**
 * StatusEffectsStrip
 * Renders pulsing icons for critical conditions that are transient (e.g. bleeding, diseases).
 */
const StatusEffectsStrip = ({ data }) => {
  const activeEffects = [];

  // 1. Pain
  if (data.pain > 50) {
    activeEffects.push({
      id: 'pain',
      icon: 'fa-solid fa-dizzy',
      color: data.pain > 80 ? '#dc2626' : '#f87171', // red-600 or red-400
      pulse: data.pain > 80,
      label: 'DOR'
    });
  }

  // 2. Bleeding & Bones
  let hasBrokenBone = false;
  let hasBleeding = false;

  if (data.injuries && typeof data.injuries === 'object') {
    Object.values(data.injuries).forEach(inj => {
      if (inj.severity >= 1) hasBleeding = true;
      if (inj.severity >= 2) hasBrokenBone = true;
    });
  }

  if (hasBleeding) {
    activeEffects.push({
      id: 'bleeding',
      icon: 'fa-solid fa-droplet',
      color: '#dc2626', // red-600
      pulse: true,
      label: 'SANGRAMENTO'
    });
  }

  if (hasBrokenBone) {
    activeEffects.push({
      id: 'bone',
      icon: 'fa-solid fa-bone',
      color: '#f97316', // orange-500
      pulse: false,
      label: 'FRATURA'
    });
  }

  // 3. Diseases
  if (Array.isArray(data.diseases)) {
    data.diseases.forEach(diseaseObj => {
      const diseaseStr = typeof diseaseObj === 'string' ? diseaseObj : (diseaseObj.id || diseaseObj.name || '');
      activeEffects.push({
        id: diseaseStr || Math.random().toString(),
        icon: diseaseStr.toLowerCase().includes('zombie') ? 'fa-solid fa-skull' : 'fa-solid fa-virus',
        color: '#facc15', // yellow-400
        pulse: true,
        label: diseaseObj.name || diseaseObj.label || diseaseStr || 'DOENÇA'
      });
    });
  }

  // 4. Extreme Temperature
  if (data.temperature <= 33) {
    activeEffects.push({
      id: 'hypothermia',
      icon: 'fa-solid fa-temperature-arrow-down',
      color: '#60a5fa', // blue-400
      pulse: true,
      label: 'FRIO'
    });
  } else if (data.temperature >= 38.5) {
    activeEffects.push({
      id: 'heatstroke',
      icon: 'fa-solid fa-temperature-arrow-up',
      color: '#ef4444', // red-500
      pulse: true,
      label: 'CALOR'
    });
  }

  if (activeEffects.length === 0) return null;

  return (
    <div className="absolute bottom-[calc(100%+8px)] left-0 flex items-center gap-2">
      {activeEffects.map(effect => (
        <div 
          key={effect.id} 
          className={`flex items-center justify-center w-8 h-8 rounded-full bg-black/60 border border-white/10 shadow-lg ${effect.pulse ? 'animate-pulse' : ''}`}
        >
          <i className={effect.icon} style={{ color: effect.color }}></i>
        </div>
      ))}
    </div>
  );
};

export default StatusEffectsStrip;
