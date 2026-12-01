import { useEffect, useState } from 'react'
import { EstadoCarregando } from '../components/EstadoCarregando'
import { EstadoErro } from '../components/EstadoErro'
import { EstadoVazio } from '../components/EstadoVazio'
import { ModalConfirmacao } from '../components/ModalConfirmacao'
import { ProdutoCard } from '../components/ProdutoCard'
import { excluirProduto, listarProdutos } from '../services/produtosService'

export function Home() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)
  const [produtoParaExcluir, setProdutoParaExcluir] = useState(null)
  const [excluindo, setExcluindo] = useState(false)
  const [erroExclusao, setErroExclusao] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function carregar() {
      try {
        const dados = await listarProdutos(controller.signal)
        setProdutos(dados)
        setErro(false)
      } catch (error) {
        if (error.name !== 'AbortError') {
          setErro(true)
        }
      } finally {
        if (!controller.signal.aborted) {
          setCarregando(false)
        }
      }
    }

    carregar()

    return () => controller.abort()
  }, [])

  async function tentarNovamente() {
    setCarregando(true)
    setErro(false)

    try {
      const dados = await listarProdutos()
      setProdutos(dados)
    } catch {
      setErro(true)
    } finally {
      setCarregando(false)
    }
  }

  async function confirmarExclusao() {
    if (!produtoParaExcluir) return

    setExcluindo(true)
    setErroExclusao('')

    try {
      await excluirProduto(produtoParaExcluir.id)
      setProdutos((atual) =>
        atual.filter((item) => String(item.id) !== String(produtoParaExcluir.id))
      )
      setProdutoParaExcluir(null)
    } catch {
      setErroExclusao('Não foi possível excluir o produto. Tente novamente.')
      setProdutoParaExcluir(null)
    } finally {
      setExcluindo(false)
    }
  }

  return (
    <section aria-labelledby="titulo-home">
      <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 id="titulo-home" className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Catálogo de Produtos
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Periféricos e equipamentos para o seu setup.
          </p>
        </div>

        {!carregando && !erro && produtos.length > 0 && (
          <p className="text-sm font-medium text-slate-500">
            {produtos.length} {produtos.length === 1 ? 'produto' : 'produtos'}
          </p>
        )}
      </div>

      {erroExclusao && (
        <div
          className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          {erroExclusao}
        </div>
      )}

      {carregando && <EstadoCarregando mensagem="Carregando produtos..." />}

      {!carregando && erro && (
        <EstadoErro
          titulo="Erro de comunicação com a API"
          mensagem="Não foi possível carregar os produtos. Verifique se o JSON Server está rodando."
          onTentarNovamente={tentarNovamente}
        />
      )}

      {!carregando && !erro && produtos.length === 0 && (
        <EstadoVazio
          titulo="Nenhum produto cadastrado"
          mensagem="A lista de produtos está vazia no momento."
          textoAcao="Cadastrar produto"
          destinoAcao="/cadastro"
        />
      )}

      {!carregando && !erro && produtos.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {produtos.map((produto) => (
            <ProdutoCard
              key={produto.id}
              produto={produto}
              onSolicitarExclusao={(item) => {
                setErroExclusao('')
                setProdutoParaExcluir(item)
              }}
            />
          ))}
        </div>
      )}

      <ModalConfirmacao
        aberto={Boolean(produtoParaExcluir)}
        titulo="Confirmar exclusão"
        descricao={
          produtoParaExcluir
            ? `Tem certeza que deseja excluir "${produtoParaExcluir.nome}"?`
            : ''
        }
        textoConfirmar="Excluir produto"
        textoCancelar="Cancelar"
        carregando={excluindo}
        onConfirmar={confirmarExclusao}
        onCancelar={() => setProdutoParaExcluir(null)}
      />
    </section>
  )
}
