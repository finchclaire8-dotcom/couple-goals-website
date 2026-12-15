import { createRoot } from 'react-dom/client'
import App from './App'
import '@fontsource/poppins/latin-600.css'
import '@fontsource/poppins/latin-700.css'
import '@fontsource-variable/plus-jakarta-sans/index.css'
import './site.css'

createRoot(document.getElementById('root')!).render(<App />)
