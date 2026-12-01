import { useContext } from 'react'
import { CarrinhoContext } from '../context/carrinhoContextInstance'

/**
 * Hook personalizado para consumir o estado global do carrinho.
 */
export function useCarrinho() {
  const contexto = useContext(CarrinhoContext)

  if (!contexto) {
    throw new Error('useCarrinho deve ser usado dentro de um CarrinhoProvider')
  }

  return contexto
}
