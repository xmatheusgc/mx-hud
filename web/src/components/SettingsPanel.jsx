import React, { useEffect, useState } from 'react';

const LAYOUT_OPTIONS = [
  { id: 'bars', icon: 'fa-bars-staggered', label: 'Barras Clássicas' },
  { id: 'circles', icon: 'fa-circle-notch', label: 'Anéis' },
  { id: 'minimal', icon: 'fa-minus', label: 'Minimalista' }
];

function SettingsPanel({ settings, onSave, onClose }) {
  const [localSettings, setLocalSettings] = useState({ ...settings });

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleLayoutChange = (layout) => {
    setLocalSettings(prev => ({ ...prev, layout }));
  };

  const saveAndClose = () => {
    onSave(localSettings);
    onClose();
  };

  return (
    <div
      className="absolute inset-0 flex items-center justify-center z-[1000] bg-black/60"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#121212] text-[#e4e4e7] border border-white/15 rounded-none w-[520px] max-w-[92%] shadow-[0_12px_40px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden">
        
        {/* Header (mx-inventory style bar) */}
        <div className="flex items-stretch border-b border-white/15 bg-[#18181b]">
          <div className="flex-1 px-4 py-2.5 bg-white text-black flex items-center gap-2.5">
            <i className="fa-solid fa-sliders text-xs"></i>
            <span className="text-xs font-bold tracking-widest uppercase">
              [I] HUD / INTERFACE
            </span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2.5 bg-[#18181b] hover:bg-white/10 text-white/60 hover:text-white border-l border-white/15 transition-colors cursor-pointer flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase"
            aria-label="Fechar"
          >
            <span>[ESC]</span>
            <i className="fa-solid fa-xmark text-xs"></i>
          </button>
        </div>

        {/* Body */}
        <div className="p-5 flex flex-col gap-4 bg-[#141414]">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
              <span className="text-[11px] font-bold tracking-widest text-white/50 uppercase">
                ESTILO DA HUD
              </span>
              <span className="text-[10px] tracking-widest text-white/30 uppercase">
                SELECIONE UM LAYOUT
              </span>
            </div>

            <div className="grid grid-cols-3 gap-0 border border-white/15 bg-[#0e0e0e]">
              {LAYOUT_OPTIONS.map((opt, idx) => {
                const isSelected = localSettings.layout === opt.id;
                return (
                  <button
                    key={opt.id}
                    className={`flex flex-col items-center justify-center gap-2.5 py-5 px-3 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                      idx !== 0 ? 'border-l border-white/10' : ''
                    } ${
                      isSelected
                        ? 'bg-white text-black'
                        : 'bg-transparent text-white/60 hover:bg-white/[0.06] hover:text-white'
                    }`}
                    onClick={() => handleLayoutChange(opt.id)}
                  >
                    <i className={`fa-solid ${opt.icon} text-lg`}></i>
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] text-white/40 pt-1">
              Altera como vida, fome, sede e os demais indicadores de sobrevivência são exibidos na tela.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-white/15 bg-[#18181b] flex items-center justify-between">
          <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-white/40 uppercase">
            <kbd className="px-1.5 py-0.5 bg-black/50 border border-white/20 text-white/70 font-mono text-[10px]">
              ESC
            </kbd>
            <span>FECHAR</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-[11px] font-bold tracking-widest uppercase text-white/70 hover:text-white bg-black/40 hover:bg-white/10 border border-white/15 transition-colors cursor-pointer"
            >
              CANCELAR
            </button>
            <button
              onClick={saveAndClose}
              className="px-5 py-2 text-[11px] font-bold tracking-widest uppercase bg-white hover:bg-zinc-200 text-black border border-white transition-colors cursor-pointer"
            >
              APLICAR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingsPanel;
