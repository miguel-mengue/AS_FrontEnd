import { Link } from 'react-router-dom'
import { formatarPreco } from '../utils/formatters'
import { ImagemProduto } from './ImagemProduto'

/**
 * Card de produto exibido na listagem da Home.
 */
export function ProdutoCard({ produto, onSolicitarExclusao }) {
  const esgotado = Number(produto.estoque) === 0

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <ImagemProduto
          src={produto.imagem}
          alt={produto.nome}
          className="h-full w-full object-cover"
        />

        {esgotado && (
          <span className="absolute top-3 right-3 rounded-full bg-red-600 px-3 py-1 text-xs font-bold tracking-wide text-white uppercase shadow-xs">
            Esgotado
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h2 className="line-clamp-2 text-base font-semibold text-slate-900">
          {produto.nome}
        </h2>

        <p className="mt-2 text-xl font-bold text-indigo-600">
          {formatarPreco(produto.preco)}
        </p>

        <p className="mt-1 text-xs text-slate-500">
          {esgotado
            ? 'Sem unidades disponíveis'
            : `${produto.estoque} ${Number(produto.estoque) === 1 ? 'unidade disponível' : 'unidades disponíveis'}`}
        </p>

        <div className="mt-auto flex items-center gap-2 pt-4">
          <Link
            to={`/produto/${produto.id}`}
            className="flex-1 rounded-lg bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Ver detalhes
          </Link>

          <button
            type="button"
            onClick={() => onSolicitarExclusao(produto)}
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            Excluir
          </button>
        </div>
      </div>
    </article>
  )
}
