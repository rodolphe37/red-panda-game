import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { startAppUpdate } from './game/appUpdate'
import { isIOS, launchedInstalled } from './game/platform'
import { keepScreenAwake } from './game/wakeLock'
import { pinPage } from './game/pinPage'
import { watchStatusBand } from './game/statusBand'
import { startGamepad } from './game/gamepad'

// Jeu installé sur l'écran d'accueil d'un iPhone ou d'un iPad : iOS 26 y mesure la page trop courte et laisse une bande
// noire en bas ; le correctif est dans index.css (`.ios-app`), repris de Gemmora Blast.
if (isIOS() && launchedInstalled) document.documentElement.classList.add('ios-app')

startAppUpdate()
pinPage()
keepScreenAwake()
watchStatusBand()
startGamepad()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
