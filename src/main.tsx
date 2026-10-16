import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import '@fontsource-variable/space-grotesk'
import './index.css'
import App from './App'
import { RouterProvider } from './router'

createRoot(document.getElementById('root')!).render(<StrictMode><RouterProvider><App /></RouterProvider></StrictMode>)
