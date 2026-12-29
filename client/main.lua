--[[
    mx-hud — Client Main
    Reads data from mx-survival-core and vehicle state, sends to React NUI.
]]

local displayRadar = false
local hasCompass = false
local hasGps = false
local nuiReady = false
local hudVisible = false
local cachedSurvivalState = {}

local function isLoadingScreenActive()
    return (not NetworkIsSessionStarted()) or GetIsLoadingScreenActive()
end

local function isCharacterSelected()
    if GetResourceState('nc-character') ~= 'started' then
        return true
    end
    return LocalPlayer and LocalPlayer.state and LocalPlayer.state.nc_character_selected == true
end

local function isHudBlocked()
    return isLoadingScreenActive() or (not isCharacterSelected())
end

local function setHudVisible(visible)
    visible = visible == true
    if hudVisible == visible then return end
    hudVisible = visible
    if nuiReady then
        SendNUIMessage({
            action = 'setVisible',
            visible = hudVisible,
        })
    end
end

-- Event-driven survival state updates (replaces continuous 200ms export polling)
AddEventHandler('survival:client:updateState', function(state)
    cachedSurvivalState = type(state) == 'table' and state or {}
end)

-- Initial one-shot hydration in case mx-hud restarts after mx-survival-core
CreateThread(function()
    while isHudBlocked() do
        Wait(250)
    end
    Wait(1000)
    if GetResourceState('mx-survival-core') == 'started' and exports['mx-survival-core'] and exports['mx-survival-core'].GetPlayerState then
        local ok, state = pcall(function() return exports['mx-survival-core']:GetPlayerState() end)
        if ok and type(state) == 'table' then
            cachedSurvivalState = state
        end
    end
end)

-- Item-gated navigation check (compass -> top compass bar; gps_device -> minimap + street name)
CreateThread(function()
    while true do
        if isHudBlocked() then
            hasCompass = false
            hasGps = false
            displayRadar = false
            Wait(500)
        else
            local c, g = false, false
            if GetResourceState('mx-inventory') == 'started' and exports['mx-inventory'] and exports['mx-inventory'].GetItemCount then
                local okC, countC = pcall(function() return exports['mx-inventory']:GetItemCount('compass') end)
                local okG, countG = pcall(function() return exports['mx-inventory']:GetItemCount('gps_device') end)
                c = okC and (tonumber(countC) or 0) > 0
                g = okG and (tonumber(countG) or 0) > 0
            end
            hasCompass = c
            hasGps = g
            displayRadar = g
            Wait(2000)
        end
    end
end)

-- Odometer & Tracking
local lastVehCoords = nil
local lastVehId = nil
local currentOdometer = 0.0

exports('IsCrosshairEnabled', function()
    return Config.ShowCrosshair == true
end)

local SNIPER_WEAPON_GROUP = 2685387236
local SNIPER_WEAPONS = {
    [GetHashKey('WEAPON_SNIPERRIFLE')] = true,
    [GetHashKey('WEAPON_HEAVYSNIPER')] = true,
    [GetHashKey('WEAPON_HEAVYSNIPER_MK2')] = true,
    [GetHashKey('WEAPON_MARKSMANRIFLE')] = true,
    [GetHashKey('WEAPON_MARKSMANRIFLE_MK2')] = true,
    [GetHashKey('WEAPON_PRECISIONRIFLE')] = true
}

local function IsUsingSniper(ped)
    local weapon = GetSelectedPedWeapon(ped)
    return SNIPER_WEAPONS[weapon] == true
        or GetWeapontypeGroup(weapon) == SNIPER_WEAPON_GROUP
end

-- Mantém a retícula nativa do GTA oculta quando desabilitada na configuração.
CreateThread(function()
    while true do
        if isHudBlocked() then
            Wait(250)
        else
            local ped = PlayerPedId()
            local isAiming = IsPlayerFreeAiming(PlayerId()) or IsControlPressed(0, 25)
            if IsUsingSniper(ped) and isAiming then
                ShowHudComponentThisFrame(14)
            elseif Config.ShowCrosshair ~= true or IsUsingSniper(ped) then
                HideHudComponentThisFrame(14)
            end
            Wait(0)
        end
    end
end)

-- Hide radar
CreateThread(function()
    while true do
        if isLoadingScreenActive() then
            Wait(250)
        else
            Wait(0)
            DisplayRadar(isCharacterSelected() and displayRadar or false)
        end
    end
end)

-- Main data loop
CreateThread(function()
    while true do
        Wait(200) -- 5 FPS for UI updates is usually enough for smooth bars, vehicle needs faster

        if isHudBlocked() then
            setHudVisible(false)
        elseif nuiReady then
            local ped = PlayerPedId()
            if ped == 0 or not DoesEntityExist(ped) then
                setHudVisible(false)
            else
                setHudVisible(true)
                local inVehicle = IsPedInAnyVehicle(ped, false)

                -- 1. Survival Core State (event-driven cache)
                local survivalState = cachedSurvivalState or {}

                local pedCoords = GetEntityCoords(ped)
                local streetName = ''
                if hasGps then
                    local streetHash = GetStreetNameAtCoord(pedCoords.x, pedCoords.y, pedCoords.z)
                    streetName = streetHash and GetStreetNameFromHashKey(streetHash) or ''
                end

                -- Also gather health/armor
                local health = GetEntityHealth(ped)
                local maxHealth = GetEntityMaxHealth(ped)
                local deadHealth = (maxHealth >= 200) and 100 or 0
                local healthPct = 0
                if maxHealth > deadHealth then
                    healthPct = ((health - deadHealth) / (maxHealth - deadHealth)) * 100.0
                end

                local armor = GetPedArmour(ped)
                local maxArmor = GetPlayerMaxArmour(PlayerId())
                local armorPct = maxArmor > 0 and (armor / maxArmor) * 100.0 or 0.0

                local payload = {
                    action = 'updateHUD',
                    health = healthPct,
                    armor = armorPct,
                    hunger = survivalState.hunger or 100,
                    thirst = survivalState.thirst or 100,
                    fatigue = survivalState.fatigue or 0,
                    stress = survivalState.stress or 0,
                    stamina = survivalState.stamina or 100,
                    pain = survivalState.pain or 0,
                    temperature = survivalState.bodyTemperature or 36.5,
                    wetness = survivalState.wetness or 0,
                    immunity = survivalState.immunity or 80.0,
                    diseases = survivalState.diseases or {},
                    injuries = survivalState.injuries or {},
                    inVehicle = inVehicle,
                    hasCompass = hasCompass,
                    hasGps = hasGps,
                    playerHeading = GetEntityHeading(ped),
                    streetName = streetName,
                }

                if inVehicle then
                    local veh = GetVehiclePedIsIn(ped, false)
                    local vehClass = GetVehicleClass(veh)
                    local isAircraft = (vehClass == 15 or vehClass == 16)
                    local isHeli = (vehClass == 15)

                    local speed = GetEntitySpeed(veh) * 3.6 -- km/h
                    local rpm = GetVehicleCurrentRpm(veh)
                    local vehicleState = Entity(veh).state or {}
                    local gear = vehicleState.gear
                    if gear == nil then
                        gear = GetVehicleCurrentGear(veh)
                    end
                    if vehicleState.transmissionMode == 'automatic' and (gear == 1 or gear == '1') then
                        gear = 'D'
                    end
                    local numericGear = tonumber(gear)
                    if numericGear == nil then
                        numericGear = (gear == 'D' and 1) or (gear == 'R' and -1) or (gear == 'N' and 0) or (gear == 'P' and -2) or 0
                    end

                    -- Odometer Tracking (Session-based)
                    local coords = GetEntityCoords(veh)
                    if lastVehCoords and veh == lastVehId then
                        local dist = #(coords - lastVehCoords)
                        if dist < 100.0 then
                            currentOdometer = currentOdometer + (dist / 1000.0)
                        end
                    end
                    lastVehCoords = coords
                    lastVehId = veh

                    -- Indicators & Lights
                    local _, lowBeam, highBeam = GetVehicleLightsState(veh)
                    local indicators = GetVehicleIndicatorLights(veh)

                    -- Engine Health & Temp
                    local engH = GetVehicleEngineHealth(veh)
                    local engT = GetVehicleEngineTemperature(veh)

                    -- Fuel logic
                    local fuel = GetVehicleFuelLevel(veh)

                    -- Handbrake & ABS & TC (Simple detection)
                    local handbrake = GetVehicleHandbrake(veh)
                    local isBraking = IsControlPressed(0, 72) -- INPUT_VEH_BRAKE
                    local isAccelerating = IsControlPressed(0, 71) -- INPUT_VEH_ACCELERATE

                    -- ABS only active when moving forward at a decent speed and braking
                    local abs = (isBraking and numericGear > 0 and speed > 15.0)

                    -- TC (Traction Control) flashes on wheel slip (high RPM, low speed, or burnout)
                    local isBurnout = IsVehicleInBurnout(veh)
                    local tc = isBurnout or (isAccelerating and numericGear > 0 and speed < 45.0 and rpm > 0.85)

                    -- Base Vehicle UI Payload
                    payload.isAircraft = isAircraft
                    payload.isHeli = isHeli
                    payload.speed = speed
                    payload.rpm = rpm
                    payload.gear = gear
                    payload.fuel = fuel
                    payload.odometer = currentOdometer
                    payload.indicators = indicators -- 0:None, 1:Left, 2:Right, 3:Both
                    payload.highBeam = highBeam == 1
                    payload.lowBeam = lowBeam == 1
                    payload.engineHealth = engH
                    payload.engineTemp = engT
                    payload.abs = abs
                    payload.tc = tc
                    payload.handbrake = handbrake

                    -- Aircraft specific data
                    if isAircraft then
                        local rot = GetEntityRotation(veh, 2)
                        -- For airspeed, knots is standard (1 km/h = 0.539957 knots)
                        payload.airspeed = speed * 0.539957
                        payload.altitude = coords.z -- Standard barometric (m)
                        payload.pitch = rot.x
                        payload.roll = rot.y
                        payload.heading = rot.z
                        payload.landingGear = GetLandingGearState(veh) -- 0: Deployed, 1: Closing, 3: Retracted, 4: Deploying
                    end
                end

                SendNUIMessage(payload)
            end
        end
    end
end)

-- NUI Callbacks
RegisterNUICallback('ready', function(data, cb)
    nuiReady = true

    -- Load KVP settings
    local savedSettings = GetResourceKvpString('mx_hud_settings')
    if savedSettings then
        SendNUIMessage({
            action = 'loadSettings',
            settings = json.decode(savedSettings)
        })
    end

    hudVisible = not isHudBlocked()
    SendNUIMessage({
        action = 'setVisible',
        visible = hudVisible,
    })

    cb('ok')
end)

RegisterNUICallback('saveSettings', function(data, cb)
    SetResourceKvp('mx_hud_settings', json.encode(data))
    cb('ok')
end)

RegisterNUICallback('closeSettings', function(data, cb)
    SetNuiFocus(false, false)
    cb('ok')
end)

-- Key mapping for settings
RegisterCommand('hudsettings', function()
    if isHudBlocked() then return end
    SetNuiFocus(true, true)
    SendNUIMessage({ action = 'openSettings' })
end, false)

RegisterKeyMapping('hudsettings', 'Abrir config da HUD', 'keyboard', 'I')
