import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { seo } from './seo.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), seo(loadEnv(mode, import.meta.dirname).VITE_SITE_URL)],
}))
