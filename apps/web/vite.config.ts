import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@shared': fileURLToPath(new URL('../../packages/shared/src', import.meta.url)),
      '@guardian-core': fileURLToPath(
        new URL('../../packages/guardian-core/src', import.meta.url),
      ),
      '@planner-core': fileURLToPath(
        new URL('../../packages/planner-core/src', import.meta.url),
      ),
    },
  },
})
