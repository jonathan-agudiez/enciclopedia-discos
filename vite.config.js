import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// Configuración mínima para que Vite transforme JSX con React (runtime automático)
export default defineConfig({
  plugins: [react()],
})
