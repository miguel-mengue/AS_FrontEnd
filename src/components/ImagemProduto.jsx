import { useEffect, useState } from 'react'

const IMAGEM_FALLBACK = '/placeholder-produto.svg'

/**
 * Renderiza a imagem de um produto com fallback automático caso a URL falhe ao carregar.
 */
export function ImagemProduto({ src, alt, className = '' }) {
  const [falhou, setFalhou] = useState(false)

  useEffect(() => {
    setFalhou(false)
  }, [src])

  const srcExibida = !src || falhou ? IMAGEM_FALLBACK : src

  return (
    <img
      src={srcExibida}
      alt={alt}
      onError={() => setFalhou(true)}
      className={className}
    />
  )
}
