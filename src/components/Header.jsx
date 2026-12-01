import { Link, NavLink } from 'react-router-dom'
import { useCarrinho } from '../hooks/useCarrinho'

function linkClass({ isActive }) {
  const base =
    'inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'

  return isActive
    ? `${base} bg-indigo-50 text-indigo-700`
    : `${base} text-slate-600 hover:bg-slate-100 hover:text-slate-900`
}

/**
 * Cabeçalho fixo presente em todas as páginas com links de navegação e contador do carrinho.
 */
export function Header() {
  const { totalItens } = useCarrinho()

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-lg text-lg font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-extrabold text-white">
            B
          </span>
          <span>ByteStore</span>
        </Link>

        <nav aria-label="Navegação principal" className="flex flex-wrap items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/cadastro" className={linkClass}>
            Novo produto
          </NavLink>

          <NavLink to="/carrinho" className={linkClass}>
            <span>Carrinho</span>
            <span
              className="inline-flex min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1.5 py-0.5 text-xs font-semibold text-white"
              aria-label={`${totalItens} ${totalItens === 1 ? 'item' : 'itens'} no carrinho`}
            >
              {totalItens}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
