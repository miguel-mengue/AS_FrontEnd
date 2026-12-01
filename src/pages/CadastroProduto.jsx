import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { criarProduto } from '../services/produtosService'

const ESTADO_INICIAL = {
  nome: '',
  descricao: '',
  preco: '',
  imagem: '',
  estoque: '',
}

/**
 * Valida todos os campos obrigatórios do formulário de produto.
 */
function validarCampos(valores) {
  const erros = {}

  if (valores.nome.trim().length < 3) {
    erros.nome = 'O nome é obrigatório e deve ter pelo menos 3 caracteres.'
  }

  if (!valores.descricao.trim()) {
    erros.descricao = 'A descrição do produto é obrigatória.'
  }

  const precoNumero = Number(valores.preco)
  if (
    valores.preco.trim() === '' ||
    Number.isNaN(precoNumero) ||
    precoNumero <= 0
  ) {
    erros.preco = 'Informe um preço válido maior que zero.'
  }

  const imagemLimpa = valores.imagem.trim()
  if (!imagemLimpa) {
    erros.imagem = 'A URL da imagem é obrigatória.'
  } else if (!/^https?:\/\/.+/i.test(imagemLimpa)) {
    erros.imagem = 'A URL da imagem deve iniciar com http:// ou https://.'
  }

  const estoqueNumero = Number(valores.estoque)
  if (
    valores.estoque.trim() === '' ||
    Number.isNaN(estoqueNumero) ||
    !Number.isInteger(estoqueNumero) ||
    estoqueNumero < 0
  ) {
    erros.estoque = 'Informe um número inteiro de estoque maior ou igual a zero.'
  }

  return erros
}

/**
 * Página de cadastro de novos produtos com validação e foco automático no primeiro campo inválido.
 */
export function CadastroProduto() {
  const navigate = useNavigate()

  const [valores, setValores] = useState(ESTADO_INICIAL)
  const [erros, setErros] = useState({})
  const [enviando, setEnviando] = useState(false)
  const [erroEnvio, setErroEnvio] = useState('')

  const nomeRef = useRef(null)
  const descricaoRef = useRef(null)
  const precoRef = useRef(null)
  const imagemRef = useRef(null)
  const estoqueRef = useRef(null)

  const refsPorCampo = {
    nome: nomeRef,
    descricao: descricaoRef,
    preco: precoRef,
    imagem: imagemRef,
    estoque: estoqueRef,
  }

  function handleChange(event) {
    const { name, value } = event.target

    setValores((atual) => ({ ...atual, [name]: value }))

    if (erros[name]) {
      setErros((atual) => {
        const novo = { ...atual }
        delete novo[name]
        return novo
      })
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErroEnvio('')

    const novosErros = validarCampos(valores)
    setErros(novosErros)

    const ordemCampos = ['nome', 'descricao', 'preco', 'imagem', 'estoque']
    const primeiroInvalido = ordemCampos.find((campo) => novosErros[campo])

    if (primeiroInvalido) {
      refsPorCampo[primeiroInvalido].current?.focus()
      return
    }

    setEnviando(true)

    try {
      await criarProduto({
        nome: valores.nome.trim(),
        descricao: valores.descricao.trim(),
        preco: Number(valores.preco),
        imagem: valores.imagem.trim(),
        estoque: Number(valores.estoque),
      })
      navigate('/')
    } catch {
      setErroEnvio(
        'Não foi possível cadastrar o produto. Verifique se a API está em execução e tente novamente.'
      )
    } finally {
      setEnviando(false)
    }
  }

  function inputClasses(campo) {
    const base =
      'mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 shadow-2xs transition focus:outline-none focus:ring-2'

    if (erros[campo]) {
      return `${base} border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-200`
    }

    return `${base} border-slate-300 bg-white focus:border-indigo-600 focus:ring-indigo-200`
  }

  return (
    <section aria-labelledby="titulo-cadastro" className="mx-auto max-w-2xl">
      <div className="mb-6">
        <h1 id="titulo-cadastro" className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Cadastrar Novo Produto
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Preencha os dados abaixo para adicionar um item ao catálogo da loja.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
      >
        {erroEnvio && (
          <div
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            role="alert"
          >
            {erroEnvio}
          </div>
        )}

        <div>
          <label htmlFor="nome" className="block text-sm font-semibold text-slate-800">
            Nome do produto
          </label>
          <input
            ref={nomeRef}
            id="nome"
            name="nome"
            type="text"
            value={valores.nome}
            onChange={handleChange}
            placeholder="Ex.: Teclado Mecânico RGB"
            aria-invalid={Boolean(erros.nome)}
            aria-describedby={erros.nome ? 'erro-nome' : undefined}
            className={inputClasses('nome')}
          />
          {erros.nome && (
            <p id="erro-nome" className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {erros.nome}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="descricao" className="block text-sm font-semibold text-slate-800">
            Descrição
          </label>
          <textarea
            ref={descricaoRef}
            id="descricao"
            name="descricao"
            rows={4}
            value={valores.descricao}
            onChange={handleChange}
            placeholder="Descreva as especificações e diferenciais do produto"
            aria-invalid={Boolean(erros.descricao)}
            aria-describedby={erros.descricao ? 'erro-descricao' : undefined}
            className={inputClasses('descricao')}
          />
          {erros.descricao && (
            <p
              id="erro-descricao"
              className="mt-1.5 text-xs font-medium text-red-600"
              role="alert"
            >
              {erros.descricao}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="preco" className="block text-sm font-semibold text-slate-800">
              Preço (R$)
            </label>
            <input
              ref={precoRef}
              id="preco"
              name="preco"
              type="number"
              step="0.01"
              min="0.01"
              value={valores.preco}
              onChange={handleChange}
              placeholder="299.90"
              aria-invalid={Boolean(erros.preco)}
              aria-describedby={erros.preco ? 'erro-preco' : undefined}
              className={inputClasses('preco')}
            />
            {erros.preco && (
              <p id="erro-preco" className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                {erros.preco}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="estoque" className="block text-sm font-semibold text-slate-800">
              Estoque (unidades)
            </label>
            <input
              ref={estoqueRef}
              id="estoque"
              name="estoque"
              type="number"
              step="1"
              min="0"
              value={valores.estoque}
              onChange={handleChange}
              placeholder="10"
              aria-invalid={Boolean(erros.estoque)}
              aria-describedby={erros.estoque ? 'erro-estoque' : undefined}
              className={inputClasses('estoque')}
            />
            {erros.estoque && (
              <p
                id="erro-estoque"
                className="mt-1.5 text-xs font-medium text-red-600"
                role="alert"
              >
                {erros.estoque}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="imagem" className="block text-sm font-semibold text-slate-800">
            URL da imagem
          </label>
          <input
            ref={imagemRef}
            id="imagem"
            name="imagem"
            type="url"
            value={valores.imagem}
            onChange={handleChange}
            placeholder="https://exemplo.com/imagem-produto.jpg"
            aria-invalid={Boolean(erros.imagem)}
            aria-describedby={erros.imagem ? 'erro-imagem' : undefined}
            className={inputClasses('imagem')}
          />
          {erros.imagem && (
            <p id="erro-imagem" className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {erros.imagem}
            </p>
          )}
        </div>

        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
          <Link
            to="/"
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Cancelar
          </Link>

          <button
            type="submit"
            disabled={enviando}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-indigo-400"
          >
            {enviando ? 'Cadastrando...' : 'Cadastrar produto'}
          </button>
        </div>
      </form>
    </section>
  )
}
