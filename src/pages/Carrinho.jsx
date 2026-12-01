import { Link } from 'react-router-dom'
import { EstadoVazio } from '../components/EstadoVazio'
import { ImagemProduto } from '../components/ImagemProduto'
import { useCarrinho } from '../hooks/useCarrinho'
import { formatarPreco } from '../utils/formatters'

/**
 * Página do carrinho de compras gerenciada pelo CarrinhoContext.
 */
export function Carrinho() {
  const {
    itens,
    totalItens,
    totalCompra,
    aumentarQuantidade,
    diminuirQuantidade,
    removerItem,
    limparCarrinho,
  } = useCarrinho()

  if (itens.length === 0) {
    return (
      <section aria-labelledby="titulo-carrinho">
        <h1 id="titulo-carrinho" className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
          Seu Carrinho
        </h1>
        <EstadoVazio
          titulo="Seu carrinho está vazio"
          mensagem="Adicione produtos do catálogo para visualizar quantidades e o total da compra."
          textoAcao="Explorar produtos"
          destinoAcao="/"
        />
      </section>
    )
  }

  return (
    <section aria-labelledby="titulo-carrinho">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 id="titulo-carrinho" className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Seu Carrinho
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {totalItens} {totalItens === 1 ? 'item selecionado' : 'itens selecionados'}
          </p>
        </div>

        <button
          type="button"
          onClick={limparCarrinho}
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          Limpar carrinho
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {itens.map((item) => {
            const limiteAtingido = item.quantidade >= item.estoque
            const subtotal = item.preco * item.quantidade

            return (
              <article
                key={item.id}
                className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <ImagemProduto
                    src={item.imagem}
                    alt={item.nome}
                    className="h-20 w-20 shrink-0 rounded-lg bg-slate-100 object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/produto/${item.id}`}
                      className="font-semibold text-slate-900 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                      {item.nome}
                    </Link>

                    <p className="mt-1 text-sm text-slate-600">
                      Preço unitário: {formatarPreco(item.preco)}
                    </p>
                    <p className="text-xs text-slate-500">
                      Estoque máximo: {item.estoque}{' '}
                      {item.estoque === 1 ? 'unidade' : 'unidades'}
                    </p>

                    {limiteAtingido && (
                      <p
                        className="mt-1.5 text-xs font-semibold text-amber-700"
                        role="alert"
                      >
                        Estoque máximo atingido para este item.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-3 sm:flex-nowrap sm:border-t-0 sm:pt-0">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => diminuirQuantidade(item.id)}
                      disabled={item.quantidade <= 1}
                      aria-label={`Diminuir quantidade de ${item.nome}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-base font-bold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      &minus;
                    </button>

                    <span
                      className="min-w-8 text-center text-sm font-semibold text-slate-900"
                      aria-label={`Quantidade: ${item.quantidade}`}
                    >
                      {item.quantidade}
                    </span>

                    <button
                      type="button"
                      onClick={() => aumentarQuantidade(item.id)}
                      disabled={limiteAtingido}
                      aria-label={`Aumentar quantidade de ${item.nome}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-base font-bold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-slate-500">Subtotal</p>
                    <p className="text-base font-bold text-slate-900">
                      {formatarPreco(subtotal)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removerItem(item.id)}
                    className="rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                  >
                    Remover
                  </button>
                </div>
              </article>
            )
          })}
        </div>

        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">Resumo do Carrinho</h2>

          <dl className="mt-4 space-y-2 border-b border-slate-200 pb-4 text-sm">
            <div className="flex justify-between text-slate-600">
              <dt>Quantidade de itens</dt>
              <dd className="font-medium text-slate-900">{totalItens}</dd>
            </div>
            <div className="flex justify-between text-base font-bold text-slate-900">
              <dt>Total geral</dt>
              <dd className="text-indigo-600">{formatarPreco(totalCompra)}</dd>
            </div>
          </dl>

          <Link
            to="/"
            className="mt-5 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Continuar comprando
          </Link>
        </aside>
      </div>
    </section>
  )
}
