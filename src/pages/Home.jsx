import { useEffect, useState } from 'react'
import { EstadoCarregando } from '../components/EstadoCarregando'
import { EstadoErro } from '../components/EstadoErro'
import { EstadoVazio } from '../components/EstadoVazio'
import { ModalConfirmacao } from '../components/ModalConfirmacao'
import { ProdutoCard } from '../components/ProdutoCard'
import { useCarrinho } from '../hooks/useCarrinho'
import { excluirProduto, listarProdutos } from '../services/produtosService'

/**
 * Página inicial com a listagem de produtos da loja.
 */
export function Home() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)
  const [produtoParaExcluir, setProdutoParaExcluir] = useState(null)
  const [excluindo, setExcluindo] = useState(false)
  const [erroExclusao, setErroExclusao] = useState('')

  const { removerItem } = useCarrinho()

  useEffect(() => {
    const controller = new AbortController()

    async function buscar() {
      try {
        const dados = await listarProdutos(controller.signal)
        setProdutos(dados)
        setErro(null)
      } catch (error) {
        if (error.name !== 'AbortError') {
          setErro('Não foi possível conectar à API de produtos.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setCarregando(false)
        }
      }
    }

    buscar()

    return () => controller.abort()
  }, [tentativa])

  function tentarNovamente() {
    setCarregando(true)
    setErro(null)
    setTentativa((atual) => atual + 1)
  }

  async function confirmarExclusao() {
    if (!produtoParaExcluir) return

    setExcluindo(true)
    setErroExclusao('')

    try {
      await excluirProduto(produtoParaExcluir.id)
      setProdutos((listaAtual) =>
        listaAtual.filter(
          (item) => String(item.id) !== String(produtoParaExcluir.id)
        )
      )
      removerItem(produtoParaExcluir.id)
      setProdutoParaExcluir(null)
    } catch {
      setErroExclusao(
        'Não foi possível excluir o produto. Verifique se a API está em execução.'
      )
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

      {carregando && <EstadoCarregando mensagem="Carregando produtos da loja..." />}

      {!carregando && erro && (
        <EstadoErro
          titulo="Erro de comunicação com a API"
          mensagem="Não foi possível carregar os produtos. Certifique-se de que o JSON Server está rodando e tente novamente."
          onTentarNovamente={tentarNovamente}
        />
      )}

      {!carregando && !erro && produtos.length === 0 && (
        <EstadoVazio
          titulo="Nenhum produto cadastrado"
          mensagem="A lista de produtos está vazia no momento. Cadastre um novo produto para exibir aqui."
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
            ? `Tem certeza que deseja excluir "${produtoParaExcluir.nome}"? Esta ação não pode ser desfeita.`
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
