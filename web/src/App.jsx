import React, { useState, useEffect } from 'react'
import { useNuiEvent } from './hooks/useNuiEvent'
import HudContainer from './components/HudContainer'
import Speedometer from './components/Speedometer'
import FlightInstruments from './components/FlightInstruments'
import CompassBar from './components/CompassBar'
import SettingsPanel from './components/SettingsPanel'
import { fetchNui } from './utils/nui'
import { DEV_MODE, DEV_HUD_DATA, DEV_SETTINGS } from './config/dev'

function App() {
  // Global visibility (e.g., hide when F8 or esc is open if we want, but usually FiveM handles NUI focus)
  const [visible, setVisible] = useState(DEV_MODE)
  const [showSettings, setShowSettings] = useState(false)
  const [hudData, setHudData] = useState(DEV_MODE ? DEV_HUD_DATA : {
    health: 100,
    armor: 0,
    hunger: 100,
    thirst: 100,
    fatigue: 0,
    stress: 0,
    stamina: 100,
    pain: 0,
    temperature: 36.5,
    wetness: 0,
    inVehicle: false,
    speed: 0,
    rpm: 0,
    gear: 0,
    fuel: 100
  })

  // Settings
  const [settings, setSettings] = useState(DEV_MODE ? DEV_SETTINGS : {
    layout: 'bars' // 'bars', 'circles', 'minimal'
  })

  useEffect(() => {
    fetchNui('ready', {})
  }, [])

  useNuiEvent('setVisible', (data) => {
    const nextVisible = Boolean(data?.visible)
    setVisible(nextVisible)
    if (!nextVisible) {
      setShowSettings(false)
    }
  })

  useNuiEvent('updateHUD', (data) => {
    setHudData(prev => ({ ...prev, ...data }))
  })

  useNuiEvent('openSettings', () => {
    setShowSettings(true)
  })

  useNuiEvent('loadSettings', (data) => {
    if (data.settings) {
      const validLayouts = ['bars', 'circles', 'minimal']
      const loadedLayout = validLayouts.includes(data.settings.layout)
        ? data.settings.layout
        : 'bars'
      setSettings(prev => ({
        ...prev,
        ...data.settings,
        layout: loadedLayout
      }))
    }
  })

  const handleCloseSettings = () => {
    setShowSettings(false)
    fetchNui('closeSettings', {})
  }

  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings)
    fetchNui('saveSettings', newSettings)
  }

  if (!visible) return null

  return (
    <div className="w-screen h-screen relative">
      {(hudData.hasCompass || hudData.hasGps) && (
        <CompassBar
          heading={hudData.playerHeading}
          streetName={hudData.streetName}
          hasGps={hudData.hasGps}
        />
      )}
      <HudContainer data={hudData} settings={settings} />
      {hudData.inVehicle && !hudData.isAircraft && <Speedometer data={hudData} />}
      {hudData.inVehicle && hudData.isAircraft && <FlightInstruments data={hudData} />}

      {showSettings && (
        <SettingsPanel 
          settings={settings} 
          onSave={handleSaveSettings} 
          onClose={handleCloseSettings} 
        />
      )}
    </div>
  )
}

export default App
