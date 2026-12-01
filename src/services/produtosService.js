import { request } from './api'

/**
 * Lista todos os produtos cadastrados no JSON Server.
 */
export function listarProdutos(signal) {
  return request('/produtos', { signal })
}

/**
 * Busca um produto específico pelo seu id.
 */
export function buscarProdutoPorId(id, signal) {
  return request(`/produtos/${id}`, { signal })
}

/**
 * Cadastra um novo produto via POST.
 */
export function criarProduto(produto) {
  return request('/produtos', {
    method: 'POST',
    body: JSON.stringify(produto),
  })
}

/**
 * Exclui um produto pelo id via DELETE.
 */
export function excluirProduto(id) {
  return request(`/produtos/${id}`, {
    method: 'DELETE',
  })
}
