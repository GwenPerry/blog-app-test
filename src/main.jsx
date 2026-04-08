import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './components/footer/footer.css'
import './components/header/header.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
