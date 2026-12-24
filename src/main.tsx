import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { applyColorTheme } from '@/constants/themes'
import { useMobileStore } from '@/stores/mobileStore'

const initial = useMobileStore.getState()
document.documentElement.classList.toggle('dark', initial.appearance === 'dark')
applyColorTheme(initial.colorTheme)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
