# ByteStore - Mini E-commerce com React e JSON Server

Aplicação frontend desenvolvida para a Avaliação Semestral (AS) da disciplina de Aplicações Frontend (ADS - ULBRA Campus Torres, Prof. Juliano Ramos Matos).

O projeto simula uma loja virtual de periféricos e equipamentos de tecnologia no formato **Individual**, cobrindo listagem, detalhes, carrinho global com Context API, cadastro com validação e exclusão com confirmação. Conforme a seção 1 do enunciado, a rota de edição (`/editar/:id`) e a seção de gerenciamento avançado de estoque não fazem parte do escopo individual.

## Tecnologias usadas

- **React** (`^19.3.1`) e **React DOM** (`^19.3.1`)
- **React Router DOM** (`^7.18.7`) para navegação SPA entre páginas
- **TailwindCSS** (`^4.3.5`) e **@tailwindcss/vite** (`^4.3.5`) para estilização e layout responsivo
- **Vite** (`^8.4.0`) como bundler e servidor de desenvolvimento
- **JSON Server** (`0.17.4`, versão fixada no `package.json`) para simular a API REST com o arquivo `db.json`
- **Oxlint** (`^1.94.0`) para verificação estática do código

> Na versão `0.17.4` do JSON Server, os ids do `db.json` são numéricos, enquanto `useParams` retorna texto. Por isso, as comparações de id no carrinho usam `String(...)`.

## Como rodar o projeto

Pré-requisitos: Node.js (v20 ou superior) e npm instalados.

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Em um terminal, inicie a API simulada com JSON Server:

   ```bash
   npm run server
   ```

   A API ficará disponível em `http://localhost:3001/produtos`.

3. Em outro terminal, inicie o frontend:

   ```bash
   npm run dev
   ```

   Acesse o endereço exibido no terminal (por padrão `http://localhost:5173`).

Caso queira alterar a URL da API, defina a variável de ambiente `VITE_API_URL` antes de rodar o frontend.

## Estrutura de pastas e fluxo de navegação

```text
AS_FrontEnd/
├── db.json
├── docs/
│   └── screenshots/
├── public/
│   ├── favicon.svg
│   └── placeholder-produto.svg
├── src/
│   ├── components/
│   │   ├── EstadoCarregando.jsx
│   │   ├── EstadoErro.jsx
│   │   ├── EstadoVazio.jsx
│   │   ├── Header.jsx
│   │   ├── ImagemProduto.jsx
│   │   ├── Layout.jsx
│   │   ├── ModalConfirmacao.jsx
│   │   └── ProdutoCard.jsx
│   ├── context/
│   │   ├── carrinhoContext.js
│   │   └── CarrinhoProvider.jsx
│   ├── hooks/
│   │   └── useCarrinho.js
│   ├── pages/
│   │   ├── CadastroProduto.jsx
│   │   ├── Carrinho.jsx
│   │   ├── DetalhesProduto.jsx
│   │   ├── Home.jsx
│   │   └── NotFound.jsx
│   ├── services/
│   │   ├── api.js
│   │   └── produtosService.js
│   ├── utils/
│   │   └── formatters.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

### Fluxo entre as rotas

- `/` (Home): lista os produtos cadastrados na API, mostra o selo `Esgotado` quando `estoque` é zero, leva para a tela de detalhes e permite excluir com confirmação.
- `/produto/:id` (Detalhes): lê o `id` com `useParams`, busca o produto na API, exibe descrição, preço, estoque e o botão para adicionar ao carrinho. Caso o id não exista (`404`), mostra aviso de produto não encontrado com link para a Home.
- `/cadastro` (Cadastro): formulário para cadastrar novos produtos via `POST` e redirecionar para a Home com `useNavigate`.
- `/carrinho` (Carrinho): lista os itens adicionados, permite aumentar e diminuir a quantidade (mínimo 1), remover itens, limpar tudo e visualizar o total geral.
- `*` (404): trata endereços inexistentes com link para voltar à Home.

Todas as páginas compartilham o cabeçalho através do componente `Layout`, que renderiza o `Header` e o conteúdo atual com `<Outlet />`.

## Uso do Context API

- **Criação:** o contexto é criado em `src/context/carrinhoContext.js` e o provedor `CarrinhoProvider` fica em `src/context/CarrinhoProvider.jsx`, envolvendo as rotas no `src/App.jsx`.
- **Hook próprio:** os componentes acessam o contexto pelo hook `useCarrinho` (`src/hooks/useCarrinho.js`).
- **Dados guardados:** lista `itens` contendo `{ id, nome, preco, imagem, quantidade }`, além dos valores derivados `totalItens` e `totalCompra`.
- **Manipulação:** `adicionarItem(produto)`, `aumentarQuantidade(id)`, `diminuirQuantidade(id)` (respeitando o mínimo de 1), `removerItem(id)` e `limparCarrinho()`.
- **Consumidores:** `Header` (mostra `totalItens` no link do Carrinho), `DetalhesProduto` (chama `adicionarItem`) e `Carrinho` (exibe os itens, subtotais, total geral e controles).

## Consumo da API

A URL base fica centralizada apenas em `src/services/api.js` (`http://localhost:3001` por padrão, ou `VITE_API_URL`), usando `fetch` nativo. Nenhuma página ou componente monta URLs ou chama `fetch` diretamente.

### Endpoints

- `GET /produtos` (`listarProdutos`): busca todos os produtos para a Home.
- `GET /produtos/:id` (`buscarProdutoPorId`): busca os dados de um produto pelo id.
- `POST /produtos` (`criarProduto`): envia um novo produto no formato JSON.
- `DELETE /produtos/:id` (`excluirProduto`): remove o produto escolhido na Home.

### Exemplos de requisições

**`GET /produtos` (resposta `200 OK`):**

```json
[
  {
    "id": 1,
    "nome": "Teclado Mecânico Keychron K2 RGB",
    "descricao": "Teclado mecânico compacto 75% sem fio com switches Brown táteis, retroiluminação RGB e conexão Bluetooth ou USB-C.",
    "preco": 549.9,
    "imagem": "https://images.unsplash.com/...",
    "estoque": 8
  }
]
```

**`POST /produtos` (corpo enviado e resposta `201 Created`):**

```json
{
  "nome": "Mousepad Gamer XL Control",
  "descricao": "Superfície em tecido micro-texturizado com base emborrachada antiderrapante.",
  "preco": 129.9,
  "imagem": "https://images.unsplash.com/...",
  "estoque": 15
}
```

**`DELETE /produtos/:id`:**

```http
DELETE http://localhost:3001/produtos/10
```

Retorna `200 OK` no JSON Server após remover o registro do `db.json`.

### Tratamento de loading e erros

Enquanto a requisição acontece, `Home` e `DetalhesProduto` exibem o componente `EstadoCarregando`. Se a API estiver desligada ou falhar, o `EstadoErro` mostra a mensagem e um botão `Tentar novamente`. Nas buscas com `useEffect`, o `AbortController` cancela requisições pendentes caso o usuário mude de rota antes da resposta.

## Funcionalidades e validações

- **Validação do formulário (`/cadastro`):**
  - Nome obrigatório com pelo menos 3 caracteres.
  - Descrição obrigatória.
  - Preço numérico válido maior que zero.
  - URL da imagem obrigatória começando com `http://` ou `https://`.
  - Estoque inteiro maior ou igual a zero.
  - Os erros aparecem abaixo de cada campo com `role="alert"` e o foco vai para o primeiro campo inválido usando `useRef`. Durante o envio o botão é desabilitado, e se houver erro na API os dados digitados são mantidos na tela.
- **Outros recursos:** fallback de imagem com evento `onError` (`ImagemProduto.jsx`), modal de confirmação antes do `DELETE` (`ModalConfirmacao.jsx`), labels associados aos campos, textos alternativos nas imagens e foco visível para navegação por teclado.

## Decisões técnicas e dificuldades encontradas

Centralizar o `fetch` em `src/services/api.js` facilitou tratar códigos HTTP como o `404` na página de detalhes sem repetir código nas páginas. Substituir o `window.confirm` por um modal simples em TailwindCSS deixou a confirmação de exclusão mais clara e fácil de navegar pelo teclado. A principal dificuldade foi ajustar a separação entre o contexto e o componente provider em arquivos distintos para evitar aviso de Fast Refresh no Vite e conflito de nomes no Windows.

## Capturas de tela

### 1. Home com listagem de produtos (incluindo produto esgotado)

![Home listagem de produtos](docs/screenshots/01-home-desktop.png)
*Listagem na rota `/` mostrando os produtos da API e o selo Esgotado no item com estoque zero.*

### 2. Home em tela de celular

![Home responsiva no celular](docs/screenshots/02-home-celular.png)
*Visualização em tela de celular (`375px`), com os cards empilhados em uma coluna e cabeçalho ajustado.*

### 3. Detalhes de um produto

![Detalhes do produto](docs/screenshots/03-detalhes-produto.png)
*Página `/produto/:id` exibindo foto, estoque disponível, descrição, preço e botão para adicionar ao carrinho.*

### 4. Cadastro com o formulário preenchido corretamente

![Cadastro preenchido](docs/screenshots/04-cadastro-preenchido.png)
*Formulário na rota `/cadastro` preenchido com valores válidos antes do envio via POST.*

### 5. Cadastro com erros de validação exibidos

![Cadastro com erros](docs/screenshots/05-cadastro-erros.png)
*Mensagens de erro exibidas abaixo de cada campo inválido e foco automático no primeiro campo com erro via `useRef`.*

### 6. Confirmação de exclusão de um produto

![Confirmação de exclusão](docs/screenshots/06-confirmacao-exclusao.png)
*Modal de confirmação exibido antes de enviar a requisição DELETE na Home.*

### 7. Carrinho com itens adicionados

![Carrinho com itens](docs/screenshots/07-carrinho-itens.png)
*Página `/carrinho` listando os produtos, preços unitários, controles de quantidade, subtotais, botão de remover, limpar carrinho e total geral.*

### 8. Estado de erro da API (JSON Server desligado)

![Estado de erro da API](docs/screenshots/08-erro-api.png)
*Aviso exibido na Home quando o JSON Server está desligado, com o botão Tentar novamente.*

### 9. Página 404

![Página 404](docs/screenshots/09-pagina-404.png)
*Rota coringa para endereços inexistentes com link de retorno para a Home.*
