import { useState } from 'react'

const IMAGEM_FALLBACK = '/placeholder-produto.svg'

export function ImagemProduto({ src, alt, className = '' }) {
  const [srcFalho, setSrcFalho] = useState(null)

  const falhou = Boolean(src) && srcFalho === src
  const srcExibida = !src || falhou ? IMAGEM_FALLBACK : src

  return (
    <img
      src={srcExibida}
      alt={alt}
      onError={() => setSrcFalho(src)}
      className={className}
    />
  )
}
