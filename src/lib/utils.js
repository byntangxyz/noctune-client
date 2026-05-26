const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3000'

export function formatUrl(url) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${SERVER_URL}${url}`
}
