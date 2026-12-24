import { Analytics } from '@vercel/analytics/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from './context/AuthProvider.tsx'
import { ThemeProvider } from './context/ThemeContext.tsx'
import { queryClient } from './context/reactQueryContext'
import './index.css'
import { ROUTER_BASENAME } from './i18n'
import App from './App.tsx'
import LanguageRoot from './components/LanguageRoot'
import AppToaster from './components/AppToaster'
import { removeStaticPageJsonLd } from './utils/jsonLd'

// index.html ka home FAQ sirf bina-JS agents ke liye hai; har page apna khud lagata hai
removeStaticPageJsonLd()

// --- NEW: Initial Loader ko smoothly remove karne ka function ---
const hideInitialLoader = () => {
  const loader = document.getElementById('initial-loader')
  if (loader) {
    loader.classList.add('hidden') // CSS transition trigger karega
    // 400ms baad (transition time ke baad) DOM se hata dein
    setTimeout(() => {
      loader.remove()
    }, 400)
  }
}


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter basename={ROUTER_BASENAME}>
        <ThemeProvider>
          <AuthProvider>
            <LanguageRoot>
              <App />
            </LanguageRoot>
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
      <AppToaster />
      <Analytics />
    </QueryClientProvider>
  </StrictMode>,
)


// App render hote hi loader hatao (koi banawti intezar nahi: page jaldi dikhe)
requestAnimationFrame(hideInitialLoader)