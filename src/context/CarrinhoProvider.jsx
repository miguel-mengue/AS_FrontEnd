import { useState } from 'react'
import { CarrinhoContext } from './carrinhoContext'

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([])

  function adicionarItem(produto) {
    setItens((atual) => {
      const existente = atual.find(
        (item) => String(item.id) === String(produto.id)
      )

      if (existente) {
        return atual.map((item) =>
          String(item.id) === String(produto.id)
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        )
      }

      return [
        ...atual,
        {
          id: produto.id,
          nome: produto.nome,
          preco: Number(produto.preco),
          imagem: produto.imagem,
          quantidade: 1,
        },
      ]
    })
  }

  function aumentarQuantidade(id) {
    setItens((atual) =>
      atual.map((item) =>
        String(item.id) === String(id)
          ? { ...item, quantidade: item.quantidade + 1 }
          : item
      )
    )
  }

  function diminuirQuantidade(id) {
    setItens((atual) =>
      atual.map((item) => {
        if (String(item.id) !== String(id) || item.quantidade <= 1) {
          return item
        }
        return { ...item, quantidade: item.quantidade - 1 }
      })
    )
  }

  function removerItem(id) {
    setItens((atual) => atual.filter((item) => String(item.id) !== String(id)))
  }

  function limparCarrinho() {
    setItens([])
  }

  const totalItens = itens.reduce((soma, item) => soma + item.quantidade, 0)
  const totalCompra = itens.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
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
