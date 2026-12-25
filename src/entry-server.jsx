import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from './App.jsx'

export function render(url) {
  const basename = (process.env.BASE_PATH || '/').replace(/\/+$/, '') || undefined
  const entry = basename ? `${basename}${url === '/' ? '/' : url}` : url
  return renderToString(
    <MemoryRouter basename={basename} initialEntries={[entry]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}
