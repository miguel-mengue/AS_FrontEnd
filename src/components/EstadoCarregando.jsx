/**
 * Indicador visual de carregamento para requisições em andamento.
 */
export function EstadoCarregando({ mensagem = 'Carregando...' }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white p-12 text-center shadow-xs"
      role="status"
      aria-live="polite"
    >
      <div
        className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"
        aria-hidden="true"
      />
      <p className="text-sm font-medium text-slate-600">{mensagem}</p>
    </div>
  )
}
