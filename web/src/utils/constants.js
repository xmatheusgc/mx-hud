export const STAT_CONFIG = {
  health: {
    icon: 'fa-solid fa-heart',
    color: '#4ade80',
    criticalColor: '#ef4444',
    isReverse: false,         // is high value bad?
    criticalThreshold: 20,
    dangerThreshold: 10,
    max: 100
  },
  armor: {
    icon: 'fa-solid fa-shield-halved',
    color: '#60a5fa',
    criticalColor: '#3b82f6',
    isReverse: false,
    criticalThreshold: 20,
    dangerThreshold: 0,
    max: 100
  },
  hunger: {
    icon: 'fa-solid fa-utensils',
    color: '#f59e0b',
    criticalColor: '#ef4444',
    isReverse: false,
    criticalThreshold: 20,
    dangerThreshold: 10,
    max: 100
  },
  thirst: {
    icon: 'fa-solid fa-droplet',
    color: '#38bdf8',
    criticalColor: '#ef4444',
    isReverse: false,
    criticalThreshold: 20,
    dangerThreshold: 10,
    max: 100
  },
  fatigue: {
    icon: 'fa-solid fa-bed',
    color: '#a78bfa',
    criticalColor: '#ef4444',
    isReverse: true,          // fatigue going up is bad
    criticalThreshold: 65,     // from fatigue config
    dangerThreshold: 85,
    max: 100
  },
  stress: {
    icon: 'fa-solid fa-brain',
    color: '#f472b6',
    criticalColor: '#ef4444',
    isReverse: true,
    criticalThreshold: 60,
    dangerThreshold: 85,
    max: 100
  },
  stamina: {
    icon: 'fa-solid fa-person-running',
    color: '#34d399',
    criticalColor: '#f59e0b',
    isReverse: false,
    criticalThreshold: 30,
    dangerThreshold: 10,
    max: 100
  },
  pain: {
    icon: 'fa-solid fa-syringe',
    color: '#fb923c',
    criticalColor: '#ef4444',
    isReverse: true,
    criticalThreshold: 50,
    dangerThreshold: 80,
    max: 100
  },
  temperature: {
    icon: 'fa-solid fa-thermometer-half',
    color: '#facc15',
    criticalColor: '#ef4444',
    isReverse: false, // it's a dual threshold, handled custom mostly, but we'll use normal
    criticalThreshold: 33.0,
    dangerThreshold: 31.0,
    max: 42 // roughly max human temp
  },
  wetness: {
    icon: 'fa-solid fa-shirt',
    color: '#67e8f9',
    criticalColor: '#3b82f6',
    isReverse: true,
    criticalThreshold: 45,
    dangerThreshold: 75,
    max: 100
  }
};

export function getStatState(key, value) {
  const cfg = STAT_CONFIG[key];
  if (!cfg) return { status: 'normal', color: '#ffffff' };

  let status = 'normal';
  let color = cfg.color;

  if (key === 'temperature') {
    // Special temp logic
    if (value <= cfg.dangerThreshold) { status = 'danger'; color = cfg.criticalColor; }
    else if (value <= cfg.criticalThreshold) { status = 'critical'; color = cfg.criticalColor; }
    else if (value >= 39.5) { status = 'danger'; color = '#f97316'; } // heatstroke
    else if (value >= 38.5) { status = 'critical'; color = '#f97316'; }
  } else if (cfg.isReverse) {
    if (value >= cfg.dangerThreshold) { status = 'danger'; color = cfg.criticalColor; }
    else if (value >= cfg.criticalThreshold) { status = 'critical'; color = cfg.criticalColor; }
  } else {
    // Standard (health, hunger, thirst)
    if (value <= cfg.dangerThreshold) { status = 'danger'; color = cfg.criticalColor; }
    else if (value <= cfg.criticalThreshold) { status = 'critical'; color = cfg.criticalColor; }
  }

  return { status, color };
}
