import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterApp } from './Router/RouterApp.jsx'
import { Header } from './components/Header.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterApp/>
  </StrictMode>
)
