import { Link } from 'react-router-dom'

/**
 * Página exibida para rotas não mapeadas (404).
 */
export function NotFound() {
  return (
    <section
      aria-labelledby="titulo-404"
      className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-xs"
    >
      <p className="text-sm font-bold tracking-widest text-indigo-600 uppercase">
        Erro 404
      </p>
      <h1 id="titulo-404" className="mt-2 text-3xl font-extrabold text-slate-900">
        Página não encontrada
      </h1>
      <p className="mt-3 text-sm text-slate-600">
        O endereço acessado não existe ou foi movido.
      </p>

      <Link
        to="/"
        className="mt-6 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        Voltar para a Home
      </Link>
    </section>
  )
}
