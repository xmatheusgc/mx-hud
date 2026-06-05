import React from 'react';
import BarIndicator from './indicators/BarIndicator';
import CircleIndicator from './indicators/CircleIndicator';
import MinimalIndicator from './indicators/MinimalIndicator';
import DayzIndicator from './indicators/DayzIndicator';
import StatusEffectsStrip from './StatusEffectsStrip';

function HudContainer({ data, settings }) {
  const layout = settings.layout || 'bars';

  // Order of stats
  const keys = [
    'health', 'armor', 'hunger', 'thirst', 
    'fatigue', 'stress', 'stamina', 'pain', 
    'temperature', 'wetness'
  ];

  const renderIndicator = (key) => {
    // Icons must permanently stay on screen, ignoring settings.

    const props = {
      key: key,
      statKey: key,
      value: data[key] ?? 0,
      settings: settings
    };

    switch (layout) {
      case 'circles': return <CircleIndicator {...props} />;
      case 'minimal': return <MinimalIndicator {...props} />;
      case 'dayz': return <DayzIndicator {...props} />;
      case 'bars':
      default:
        return <BarIndicator {...props} />;
    }
  };

  const getContainerClasses = () => {
    const base = "absolute bottom-5 left-5 flex flex-wrap gap-1.5 items-start content-start z-10";
    const layoutClasses = layout === 'bars' ? 'flex-col max-w-[200px]' : (layout === 'dayz' ? 'flex-col max-w-[50px] gap-2' : 'flex-row max-w-[400px]');
    return `${base} ${layoutClasses}`;
  };

  return (
    <div className={getContainerClasses()}>
      <StatusEffectsStrip data={data} />
      {keys.map(k => renderIndicator(k))}
    </div>
  );
}

export default HudContainer;
