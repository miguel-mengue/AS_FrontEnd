import { useEffect, useRef } from 'react'

/**
 * Modal acessível para confirmação de ações destrutivas (como exclusão de produto).
 */
export function ModalConfirmacao({
  aberto,
  titulo,
  descricao,
  textoConfirmar = 'Confirmar',
  textoCancelar = 'Cancelar',
  carregando = false,
  onConfirmar,
  onCancelar,
}) {
  const cancelarRef = useRef(null)

  useEffect(() => {
    if (!aberto) return

    cancelarRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape' && !carregando) {
        onCancelar()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [aberto, carregando, onCancelar])

  if (!aberto) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-titulo"
      aria-describedby="modal-descricao"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <h2 id="modal-titulo" className="text-lg font-bold text-slate-900">
          {titulo}
        </h2>
        <p id="modal-descricao" className="mt-2 text-sm text-slate-600">
          {descricao}
        </p>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            ref={cancelarRef}
            type="button"
            disabled={carregando}
            onClick={onCancelar}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50"
          >
            {textoCancelar}
          </button>
          <button
            type="button"
            disabled={carregando}
            onClick={onConfirmar}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:opacity-50"
          >
            {carregando ? 'Excluindo...' : textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  )
}
