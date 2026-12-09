import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

/** Build-time render of one route to an HTML string (used by scripts/prerender-meta.mjs). Waits for lazy routes. */
export async function render(url) {
  const { prelude } = await prerender(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
  const reader = prelude.getReader()
  const dec = new TextDecoder()
  let html = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    html += dec.decode(value, { stream: true })
  }
  return html + dec.decode()
}
