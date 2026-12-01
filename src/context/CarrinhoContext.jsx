import { createContext, useState } from 'react'

export const CarrinhoContext = createContext(null)

/**
 * Provedor global do carrinho de compras usando Context API.
 * Centraliza os itens adicionados, cálculos de totais e operações de manipulação.
 */
export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([])

  function adicionarItem(produto) {
    if (Number(produto.estoque) <= 0) {
      return
    }

    setItens((itensAtuais) => {
      const existente = itensAtuais.find(
        (item) => String(item.id) === String(produto.id)
      )

      if (existente) {
        if (existente.quantidade >= Number(produto.estoque)) {
          return itensAtuais
        }

        return itensAtuais.map((item) =>
          String(item.id) === String(produto.id)
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        )
      }

      return [
        ...itensAtuais,
        {
          id: produto.id,
          nome: produto.nome,
          preco: Number(produto.preco),
          imagem: produto.imagem,
          estoque: Number(produto.estoque),
          quantidade: 1,
        },
      ]
    })
  }

  function aumentarQuantidade(id) {
    setItens((itensAtuais) =>
      itensAtuais.map((item) => {
        if (String(item.id) !== String(id)) {
          return item
        }
        if (item.quantidade >= item.estoque) {
          return item
        }
        return { ...item, quantidade: item.quantidade + 1 }
      })
    )
  }

  function diminuirQuantidade(id) {
    setItens((itensAtuais) =>
      itensAtuais.map((item) => {
        if (String(item.id) !== String(id)) {
          return item
        }
        if (item.quantidade <= 1) {
          return item
        }
        return { ...item, quantidade: item.quantidade - 1 }
      })
    )
  }

  function removerItem(id) {
    setItens((itensAtuais) =>
      itensAtuais.filter((item) => String(item.id) !== String(id))
    )
  }

  function limparCarrinho() {
    setItens([])
  }

  const totalItens = itens.reduce((acc, item) => acc + item.quantidade, 0)
  const totalCompra = itens.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  )

  return (
    <CarrinhoContext.Provider
      value={{
        itens,
        totalItens,
        totalCompra,
        adicionarItem,
        aumentarQuantidade,
        diminuirQuantidade,
        removerItem,
        limparCarrinho,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  )
}
