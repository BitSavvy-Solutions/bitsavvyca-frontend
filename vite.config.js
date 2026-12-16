import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import teamContent from './scripts/team-content-plugin.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [teamContent(), react()],
})
