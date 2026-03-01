/**
 * API configuration.
 * Set VITE_USE_MOCK=true in .env.local to use mock data instead of the real backend.
 */

export const QUERY_URL  = import.meta.env.VITE_QUERY_URL  ?? 'http://192.168.20.146:8000'
export const UPLOAD_URL = import.meta.env.VITE_UPLOAD_URL ?? 'http://192.168.20.164:8000'

// Default: real API. Override with VITE_USE_MOCK=true for offline dev.
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export const ENDPOINTS = {
  decisions: import.meta.env.VITE_DECISIONS_URL ?? '/api/v1/decisions',
  chat:      import.meta.env.VITE_CHAT_URL      ?? '/api/v1/chat',
}

export function mockDelay(min = 600, max = 1400) {
  return new Promise(r => setTimeout(r, min + Math.random() * (max - min)))
}
