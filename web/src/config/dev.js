// Modo desenvolvimento - ativa quando não está rodando no FiveM
export const DEV_MODE = !window.GetParent; // GetParent é uma função do NUI do FiveM

// Dados mockados para desenvolvimento
export const DEV_HUD_DATA = {
  health: 100,
  armor: 85,
  hunger: 75,
  thirst: 60,
  fatigue: 30,
  stress: 25,
  stamina: 90,
  pain: 10,
  temperature: 36.5,
  wetness: 0,
  inVehicle: true,
  speed: 85,
  rpm: 3500,
  gear: 3,
  fuel: 80
};

export const DEV_SETTINGS = {
  layout: 'bars' // 'bars', 'circles', 'minimal'
};
