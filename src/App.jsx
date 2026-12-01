import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { CarrinhoProvider } from './context/CarrinhoContext'
import { CadastroProduto } from './pages/CadastroProduto'
import { Carrinho } from './pages/Carrinho'
import { DetalhesProduto } from './pages/DetalhesProduto'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

/**
 * Componente raiz responsável pelas rotas e pelo provedor global do carrinho.
 */
export default function App() {
  return (
    <CarrinhoProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/produto/:id" element={<DetalhesProduto />} />
            <Route path="/carrinho" element={<Carrinho />} />
            <Route path="/cadastro" element={<CadastroProduto />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CarrinhoProvider>
  )
}
