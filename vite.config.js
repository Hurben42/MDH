import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import webpBuild from './scripts/vite-webp.mjs'

// https://vite.dev/config/
export default defineConfig({
  // webpBuild : les PNG du build passent en WebP (voir scripts/vite-webp.mjs).
  plugins: [react(), webpBuild()],
  // Servi sur 127.0.0.1 : l'adresse de retour des comptes (Lovable Cloud refuse « localhost »). localhost marche aussi.
  server: { host: '127.0.0.1' },
})
