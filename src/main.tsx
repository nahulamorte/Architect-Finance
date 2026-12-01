import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BankingProvider } from './context/BankingContext.tsx'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BankingProvider>
        <App />
      </BankingProvider>
  </StrictMode>,
)
