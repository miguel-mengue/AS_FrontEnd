export function EstadoErro({
  titulo = 'Erro ao carregar dados',
  mensagem = 'Verifique se a API está em execução e tente novamente.',
  onTentarNovamente,
}) {
  return (
    <div
      className="mx-auto max-w-lg rounded-xl border border-red-200 bg-red-50 p-6 text-center shadow-sm"
      role="alert"
    >
      <h2 className="text-lg font-semibold text-red-900">{titulo}</h2>
      <p className="mt-2 text-sm text-red-700">{mensagem}</p>
      {onTentarNovamente && (
        <button
          type="button"
          onClick={onTentarNovamente}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          Tentar novamente
        </button>
      )}
    </div>
  )
}
