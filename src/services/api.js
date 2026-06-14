/**
 * Content service.
 *
 * Today this resolves to the bundled content in src/data/content.js. When the
 * Laravel backend is ready, set VITE_API_URL in your .env and expose a
 * `GET /portfolio` endpoint that returns the same shape as `content`. The app
 * will then prefer the live data and gracefully fall back to local content if
 * the request fails.
 */
import { content as localContent } from '../data/content.js'

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '') || ''

export async function fetchPortfolio() {
  if (!API_URL) return localContent

  try {
    const res = await fetch(`${API_URL}/portfolio`, {
      headers: { Accept: 'application/json' },
    })
    if (!res.ok) throw new Error(`Portfolio request failed: ${res.status}`)
    const data = await res.json()
    // Allow the Laravel API to wrap the payload in a `data` key (Laravel Resources).
    return data?.data ?? data
  } catch (err) {
    console.warn('[portfolio] Falling back to local content:', err.message)
    return localContent
  }
}

/**
 * Submit the contact form. Wire this to a Laravel route such as
 * `POST /contact` when the backend exists; for now it no-ops successfully.
 */
export async function submitContact(payload) {
  if (!API_URL) {
    console.info('[contact] No API configured — payload:', payload)
    return { ok: true, local: true }
  }
  const res = await fetch(`${API_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(`Contact request failed: ${res.status}`)
  return res.json()
}
