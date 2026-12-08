import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { startAppUpdate } from './game/appUpdate'
import { keepScreenAwake } from './game/wakeLock'

startAppUpdate()
keepScreenAwake()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
