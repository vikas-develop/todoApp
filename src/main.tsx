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
        toastOptions={{
          style: {
            background: '#E5E5E5',
            color: '#000000',
            border: '2px solid #000000',
            borderRadius: '12px',
          },
        }}
      />
    </Provider>
  </StrictMode>,
)
