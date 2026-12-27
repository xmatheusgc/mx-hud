fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'Matheus / AI Assistant'
description 'Survival HUD — Zombie Apocalypse'
version '1.0.0'

dependencies { 'mx-survival-core' }

ui_page 'web/dist/index.html'

files { 'web/dist/**/*' }

client_scripts {
    'config.lua',
    'client/main.lua'
}
