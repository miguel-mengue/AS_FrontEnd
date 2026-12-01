const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

/**
 * Executa uma requisição HTTP usando fetch nativo contra a API configurada.
 * Lança erro enriquecido com `status` quando a resposta HTTP não for 2xx.
 */
export async function request(endpoint, options = {}) {
  const { headers, ...restOptions } = options

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    ...restOptions,
  })

  if (!response.ok) {
    const error = new Error(`Erro na requisição (${response.status})`)
    error.status = response.status
    throw error
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export { API_BASE_URL }
