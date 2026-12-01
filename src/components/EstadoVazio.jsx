import { Link } from 'react-router-dom'

/**
 * Estado vazio reutilizável com mensagem e ação opcional de navegação.
 */
export function EstadoVazio({
  titulo,
  mensagem,
  textoAcao,
  destinoAcao = '/',
}) {
  return (
    <div className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs">
      <h2 className="text-lg font-semibold text-slate-900">{titulo}</h2>
      <p className="mt-2 text-sm text-slate-600">{mensagem}</p>
      {textoAcao && (
        <Link
          to={destinoAcao}
          className="mt-5 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          {textoAcao}
        </Link>
      )}
    </div>
  )
}
