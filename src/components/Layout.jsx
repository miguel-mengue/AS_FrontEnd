import { Outlet } from 'react-router-dom'
import { Header } from './Header'

/**
 * Layout comum compartilhado pelas rotas, renderizando o cabeçalho e o conteúdo via Outlet.
 */
export function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        ByteStore &mdash; Mini E-commerce em React + JSON Server
      </footer>
    </div>
  )
}
