import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Account, { accountMode } from "./Account.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {accountMode ? <Account /> : <App />}
  </StrictMode>,
)

