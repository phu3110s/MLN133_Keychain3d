import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import MLN133Website from './pages/mln133.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MLN133Website />
  </StrictMode>,
)
