import { request } from './api'

export function listarProdutos(signal) {
  return request('/produtos', { signal })
}

export function buscarProdutoPorId(id, signal) {
  return request(`/produtos/${id}`, { signal })
}

export function criarProduto(produto) {
  return request('/produtos', {
    method: 'POST',
    body: JSON.stringify(produto),
  })
}

export function excluirProduto(id) {
  return request(`/produtos/${id}`, {
    method: 'DELETE',
  })
}
