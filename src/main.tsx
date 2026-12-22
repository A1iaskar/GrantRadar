import '@fontsource-variable/golos-text/index.css'
// Has the Kazakh letters (ә, қ, ң, ұ…), unlike most condensed faces.
import '@fontsource/fira-sans-extra-condensed/700.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import './style.css'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
