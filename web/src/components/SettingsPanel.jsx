import React from 'react';

function SettingsPanel({ settings, onSave, onClose }) {
  const [localSettings, setLocalSettings] = React.useState({ ...settings });

  const handleLayoutChange = (layout) => {
    setLocalSettings(prev => ({ ...prev, layout }));
  };

  const saveAndClose = () => {
    onSave(localSettings);
    onClose();
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center z-[1000] bg-black/40 backdrop-blur-sm">
      <div className="bg-[#1d2330]/95 backdrop-blur-md text-white border border-white/10 rounded-2xl w-[600px] max-w-[90%] shadow-[0_0_40px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-white/5 bg-[#293241]/80 flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-3 drop-shadow-md">
            <i className="fa-solid fa-sliders text-sky-400"></i> Interface Customization
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors cursor-pointer text-xl">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Body */}
        <div className="p-8 flex flex-col gap-8">
          
          {/* Layout Selection */}
          <div className="flex flex-col gap-4">
            <span className="text-sm font-bold tracking-widest text-slate-400 uppercase">Survival HUD Style</span>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'bars', icon: 'fa-bars-staggered', label: 'Classic Bars' },
                { id: 'circles', icon: 'fa-circle-notch', label: 'Rings' },
                { id: 'minimal', icon: 'fa-minus', label: 'Minimalist' },
                { id: 'dayz', icon: 'fa-skull', label: 'DayZ (Icons Only)' }
              ].map(opt => (
                <button 
                  key={opt.id}
                  className={`flex items-center gap-3 p-4 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                    localSettings.layout === opt.id 
                      ? 'bg-sky-500/20 border-sky-400 text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.2)]' 
                      : 'bg-black/20 border-white/5 text-slate-300 hover:bg-white/5'
                  }`}
                  onClick={() => handleLayoutChange(opt.id)}
                >
                  <i className={`fa-solid ${opt.icon} text-lg w-6 text-center`}></i>
                  {opt.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-1">Changes how hunger, thirst, and other health variables are visually represented.</p>
          </div>

        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/5 bg-[#293241]/40 flex justify-end gap-3">
          <button 
            onClick={onClose} 
            className="px-6 py-2.5 rounded-lg text-sm font-bold text-slate-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button 
            onClick={saveAndClose} 
            className="px-8 py-2.5 rounded-lg text-sm font-bold bg-sky-500 text-white hover:bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.3)] transition-all cursor-pointer"
          >
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  );
}

export default SettingsPanel;
