const formatadorMoeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

/**
 * Formata um valor numérico para moeda brasileira (R$).
 */
export function formatarPreco(valor) {
  return formatadorMoeda.format(Number(valor) || 0)
}
