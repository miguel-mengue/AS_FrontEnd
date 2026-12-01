import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { EstadoCarregando } from '../components/EstadoCarregando'
import { EstadoErro } from '../components/EstadoErro'
import { EstadoVazio } from '../components/EstadoVazio'
import { ImagemProduto } from '../components/ImagemProduto'
import { useCarrinho } from '../hooks/useCarrinho'
import { buscarProdutoPorId } from '../services/produtosService'
import { formatarPreco } from '../utils/formatters'

/**
 * Página de detalhes de um produto selecionado pelo parâmetro :id da URL.
 */
export function DetalhesProduto() {
  const { id } = useParams()
  const { itens, adicionarItem } = useCarrinho()

  const [tentativa, setTentativa] = useState(0)
  const [adicionadoId, setAdicionadoId] = useState(null)
  const [resultado, setResultado] = useState({
    chave: null,
    produto: null,
    naoEncontrado: false,
    erroApi: false,
  })

  const chaveAtual = `${id}-${tentativa}`

  useEffect(() => {
    const controller = new AbortController()

    async function carregar() {
      try {
        const dados = await buscarProdutoPorId(id, controller.signal)
        setResultado({
          chave: chaveAtual,
          produto: dados,
          naoEncontrado: false,
          erroApi: false,
        })
      } catch (error) {
        if (error.name === 'AbortError') return

        setResultado({
          chave: chaveAtual,
          produto: null,
          naoEncontrado: error.status === 404,
          erroApi: error.status !== 404,
        })
      }
    }

    carregar()

    return () => controller.abort()
  }, [id, chaveAtual])

  const carregando = resultado.chave !== chaveAtual

  if (carregando) {
    return <EstadoCarregando mensagem="Carregando detalhes do produto..." />
  }

  if (resultado.naoEncontrado) {
    return (
      <EstadoVazio
        titulo="Produto não encontrado"
        mensagem="O produto solicitado não existe ou foi removido do catálogo."
        textoAcao="Voltar para a Home"
        destinoAcao="/"
      />
    )
  }

  if (resultado.erroApi) {
    return (
      <EstadoErro
        titulo="Erro ao carregar produto"
        mensagem="Não foi possível se comunicar com o servidor. Verifique se o JSON Server está rodando."
        onTentarNovamente={() => setTentativa((atual) => atual + 1)}
      />
    )
  }

  const { produto } = resultado

  if (!produto) {
    return null
  }

  const esgotado = Number(produto.estoque) === 0
  const itemNoCarrinho = itens.find(
    (item) => String(item.id) === String(produto.id)
  )
  const limiteAtingido =
    !esgotado &&
    Boolean(itemNoCarrinho) &&
    itemNoCarrinho.quantidade >= Number(produto.estoque)

  const botaoDesativado = esgotado || limiteAtingido
  const adicionadoRecentemente = adicionadoId === id

  function handleAdicionar() {
    if (botaoDesativado) return
    adicionarItem(produto)
    setAdicionadoId(id)
  }

  return (
    <section aria-labelledby="titulo-produto">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1 rounded-md text-sm font-medium text-indigo-600 hover:text-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          &larr; Voltar para a listagem
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs md:grid md:grid-cols-2">
        <div className="relative aspect-[4/3] bg-slate-100 md:aspect-auto md:min-h-[380px]">
          <ImagemProduto
            src={produto.imagem}
            alt={produto.nome}
            className="h-full w-full object-cover"
          />

          {esgotado && (
            <span className="absolute top-4 right-4 rounded-full bg-red-600 px-3.5 py-1 text-xs font-bold tracking-wide text-white uppercase">
              Esgotado
            </span>
          )}
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                esgotado
                  ? 'bg-red-100 text-red-700'
                  : 'bg-emerald-100 text-emerald-700'
              }`}
            >
              {esgotado
                ? 'Sem estoque'
                : `Estoque disponível: ${produto.estoque} ${
                    Number(produto.estoque) === 1 ? 'unidade' : 'unidades'
                  }`}
            </span>

            <h1
              id="titulo-produto"
              className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl"
            >
              {produto.nome}
            </h1>

            <p className="mt-4 text-3xl font-extrabold text-indigo-600">
              {formatarPreco(produto.preco)}
            </p>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <h2 className="text-sm font-semibold tracking-wide text-slate-700 uppercase">
                Descrição
              </h2>
              <p className="mt-2 leading-relaxed text-slate-600">
                {produto.descricao}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            {limiteAtingido && (
              <p
                className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800"
                role="alert"
              >
                Estoque máximo atingido ({itemNoCarrinho.quantidade} de{' '}
                {produto.estoque} no carrinho).
              </p>
            )}

            {adicionadoRecentemente && !limiteAtingido && (
              <p
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800"
                role="status"
              >
                Produto adicionado ao carrinho!{' '}
                <Link to="/carrinho" className="underline hover:text-emerald-950">
                  Ir para o carrinho
                </Link>
              </p>
            )}

            <button
              type="button"
              disabled={botaoDesativado}
              onClick={handleAdicionar}
              className="w-full rounded-xl bg-indigo-600 px-5 py-3 text-base font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
            >
              {esgotado
                ? 'Produto esgotado'
                : limiteAtingido
                  ? 'Estoque máximo atingido'
                  : 'Adicionar ao carrinho'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
