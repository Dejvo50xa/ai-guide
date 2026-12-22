import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// One HTML entry per page and language; the <html lang> attribute decides which content file loads.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        beginner: 'zacatecnik/index.html',
        advanced: 'pokrocily/index.html',
        master: 'master/index.html',
        tools: 'nastroje/index.html',
        repositories: 'repozitare/index.html',
        en: 'en/index.html',
        enBeginner: 'en/beginner/index.html',
        enAdvanced: 'en/advanced/index.html',
        enMaster: 'en/master/index.html',
        enTools: 'en/tools/index.html',
        enRepositories: 'en/repositories/index.html',
      },
    },
  },
})
