import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const rootEl = document.getElementById('root')!
rootEl.querySelector('.seo-boot-shell')?.remove()
document.documentElement.classList.remove('js-booting')

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
