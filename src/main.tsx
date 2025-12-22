import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Provider } from "@/components/ui/provider"
import { Toaster } from 'sonner'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider>
      <App />
      <Toaster 
        position="top-right"
        theme="light"
        toastOptions={{
          style: {
            background: 'var(--bg-secondary)',
            color: 'var(--text-secondary)',
            border: '2px solid var(--border-primary)',
            borderRadius: '12px',
          },
        }}
      />
    </Provider>
  </StrictMode>,
)
