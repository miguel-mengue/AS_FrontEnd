const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export async function request(endpoint, options = {}) {
  const { headers, ...rest } = options

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    ...rest,
  })

  if (!response.ok) {
    const error = new Error(`Erro HTTP ${response.status}`)
    error.status = response.status
    throw error
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}
