import '@fontsource-variable/inter'
import '@fontsource/roboto-slab/latin-500.css'
import '@fontsource/roboto-slab/latin-600.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { initAnalytics } from './services/analytics'
import './styles/index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Pages are prerendered at build time; hydrate them. In dev the root is empty, so render.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)

initAnalytics()
