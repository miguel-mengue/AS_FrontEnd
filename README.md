# ByteStore — Mini E-commerce com React e JSON Server

Aplicação frontend desenvolvida para a **Avaliação Semestral (AS)** da disciplina de **Aplicações Frontend** (Curso de ADS — ULBRA Campus Torres, Prof. Juliano Ramos Matos).

O projeto simula uma loja virtual de periféricos e equipamentos de tecnologia (**ByteStore**), construída no **formato Individual** conforme a seção 1 do enunciado (incluindo listagem, detalhes, carrinho com Context API, cadastro com validação e exclusão com confirmação, sem a rota `/editar/:id` e sem o gerenciamento avançado de edição de estoque).

---

## 1. Tecnologias Utilizadas e Versões

| Tecnologia | Versão | Finalidade |
| --- | --- | --- |
| **React** | `^19.3.1` | Construção da interface e gerenciamento de estado |
| **React DOM** | `^19.3.1` | Renderização da árvore de componentes no navegador |
| **React Router DOM** | `^7.18.7` | Roteamento SPA com `BrowserRouter`, `Routes`, `Route` e `Outlet` |
| **TailwindCSS** | `^4.3.5` | Estilização utilitária e responsiva |
| **@tailwindcss/vite** | `^4.3.5` | Integração oficial do TailwindCSS v4 com o Vite |
| **Vite** | `^8.4.0` | Bundler e servidor de desenvolvimento |
| **JSON Server** | `0.17.4` (versão fixada) | API REST simulada baseada no arquivo `db.json` |
| **Oxlint** | `^1.94.0` | Análise estática de código |

> **Observação sobre o JSON Server:** A versão `0.17.4` foi fixada no `package.json` (sem `^` ou `~`). Nessa versão, os `id`s gerados no `db.json` são numéricos, enquanto `useParams()` retorna texto; por isso, todas as comparações de `id` no carrinho normalizam os valores com `String(...)`.

---

## 2. Como Rodar o Projeto do Zero

### Pré-requisitos

- **Node.js** (v20 ou superior) e **npm** instalados.

### Passo a passo

1. **Instale as dependências:**

   ```bash
   npm install
   ```

2. **Inicie a API simulada (JSON Server) em um terminal:**

   ```bash
   npm run server
   ```

   A API ficará disponível em `http://localhost:3001/produtos`, lendo e persistindo os dados no arquivo `db.json` na raiz do projeto.

3. **Inicie o frontend (Vite) em um segundo terminal:**

   ```bash
   npm run dev
   ```

   Acesse a URL exibida no terminal (por padrão `http://localhost:5173`).

### Variável de ambiente (opcional)

Por padrão, o endereço da API aponta para `http://localhost:3001`. Caso queira usar outra URL ou porta, defina `VITE_API_URL` antes de iniciar o Vite.

---

## 3. Estrutura de Pastas e Fluxo de Navegação

```text
AS_FrontEnd/
├── db.json                        # Base inicial com 9 produtos (inclui estoque 0 e estoque baixo)
├── docs/
│   └── screenshots/               # Capturas de tela usadas nesta documentação
├── public/
│   ├── favicon.svg
│   └── placeholder-produto.svg    # Imagem substituta usada no evento onError
├── src/
│   ├── components/
│   │   ├── EstadoCarregando.jsx   # Indicador de carregamento (role="status")
│   │   ├── EstadoErro.jsx         # Mensagem de erro de API com botão "Tentar novamente"
│   │   ├── EstadoVazio.jsx        # Estado vazio reutilizável com link de ação
│   │   ├── Header.jsx             # Cabeçalho fixo com links e contador do carrinho
│   │   ├── ImagemProduto.jsx      # <img> com fallback automático via onError
│   │   ├── Layout.jsx             # Estrutura comum com Header, Outlet e rodapé
│   │   ├── ModalConfirmacao.jsx   # Diálogo acessível de confirmação de exclusão
│   │   └── ProdutoCard.jsx        # Card de produto exibido na Home
│   ├── context/
│   │   ├── carrinhoContextInstance.js
│   │   └── CarrinhoContext.jsx    # Provedor global do estado do carrinho
│   ├── hooks/
│   │   └── useCarrinho.js         # Hook personalizado para acessar o CarrinhoContext
│   ├── pages/
│   │   ├── CadastroProduto.jsx    # Formulário com validações e foco via useRef
│   │   ├── Carrinho.jsx           # Listagem do carrinho, quantidades e total geral
│   │   ├── DetalhesProduto.jsx    # Detalhes do produto e adição ao carrinho
│   │   ├── Home.jsx               # Listagem de produtos e exclusão com confirmação
│   │   └── NotFound.jsx           # Página 404 para rotas inexistentes
│   ├── services/
│   │   ├── api.js                 # URL única da API e wrapper genérico com fetch nativo
│   │   └── produtosService.js     # Funções de acesso aos endpoints de /produtos
│   ├── utils/
│   │   └── formatters.js          # Formatação monetária em BRL (R$)
│   ├── App.jsx                    # Configuração das rotas e CarrinhoProvider
│   ├── index.css                  # Importação do TailwindCSS
│   └── main.jsx                   # Ponto de entrada da aplicação
├── index.html
├── package.json
└── vite.config.js
```

### Fluxo de navegação entre rotas

- `/` (**Home**): Lista todos os produtos da API, exibe o selo **Esgotado** quando `estoque === 0`, permite navegar para os detalhes e excluir produtos com modal de confirmação.
- `/produto/:id` (**Detalhes do produto**): Lê o `id` via `useParams`, busca o item na API, exibe descrição e estoque, bloqueia adição quando o estoque é `0` ou quando a quantidade no carrinho atinge o estoque, e trata `id` inexistente (`404`) sem quebrar a página.
- `/cadastro` (**Cadastro de produto**): Formulário controlado para criar novos produtos via `POST /produtos`. Em caso de sucesso, redireciona para `/` com `useNavigate`.
- `/carrinho` (**Carrinho**): Exibe os itens adicionados, permite aumentar/diminuir quantidade, remover item ou limpar todo o carrinho, mostrando o total geral.
- `*` (**Página 404**): Rota coringa que exibe aviso amigável e link de retorno para a Home.

Todas as rotas compartilham o componente `Layout`, que renderiza o `Header` uma única vez e injeta a página ativa através de `<Outlet />`.

---

## 4. Uso da Context API (`CarrinhoContext`)

- **Criação:** O contexto é criado em `src/context/carrinhoContextInstance.js` (`createContext(null)`) e encapsulado pelo componente `CarrinhoProvider` em `src/context/CarrinhoContext.jsx`. O `CarrinhoProvider` envolve toda a aplicação em `src/App.jsx`.
- **Acesso via hook próprio:** As páginas e componentes consomem o estado através do hook personalizado `useCarrinho()` (`src/hooks/useCarrinho.js`), evitando imports diretos de `useContext` nos componentes.
- **Dados armazenados:** Um array `itens`, onde cada objeto guarda `id`, `nome`, `preco`, `imagem`, `estoque` e `quantidade`. A partir de `itens`, o provider calcula e expõe `totalItens` e `totalCompra`.
- **Manipulação do carrinho:**
  - `adicionarItem(produto)`: impede adição se `estoque <= 0`; se o item já existir (comparando `String(item.id) === String(produto.id)`), incrementa `quantidade` respeitando o limite de `estoque`; caso contrário, adiciona com `quantidade: 1`.
  - `aumentarQuantidade(id)` e `diminuirQuantidade(id)`: ajustam a quantidade entre o mínimo de `1` e o limite de `estoque`.
  - `removerItem(id)` e `limparCarrinho()`: removem um item específico ou esvaziam todo o carrinho.
- **Componentes consumidores:** `Header` (exibe `totalItens` no badge do link Carrinho), `Home` (chama `removerItem` caso um produto excluído estivesse no carrinho), `DetalhesProduto` (lê `itens` e chama `adicionarItem`) e `Carrinho` (exibe e manipula todos os itens e totais).

---

## 5. Consumo da API (`fetch` nativo)

O endereço base é definido **em um único lugar** em `src/services/api.js` (`import.meta.env.VITE_API_URL || 'http://localhost:3001'`). Nenhum componente monta URLs ou chama `fetch` diretamente; toda comunicação passa por `src/services/produtosService.js`.

### Endpoints utilizados

| Operação | Método e Endpoint | Função em `produtosService.js` | Uso na aplicação |
| --- | --- | --- | --- |
| Listar produtos | `GET /produtos` | `listarProdutos(signal)` | Listagem inicial na Home |
| Buscar produto | `GET /produtos/:id` | `buscarProdutoPorId(id, signal)` | Carregamento da página de Detalhes |
| Cadastrar produto | `POST /produtos` | `criarProduto(produto)` | Envio do formulário em `/cadastro` |
| Excluir produto | `DELETE /produtos/:id` | `excluirProduto(id)` | Exclusão confirmada na Home |

### Exemplos de payloads

**`GET /produtos` (resposta):**

```json
[
  {
    "id": 1,
    "nome": "Teclado Mecânico Keychron K2 RGB",
    "descricao": "Teclado mecânico compacto 75% sem fio com switches Brown táteis...",
    "preco": 549.9,
    "imagem": "https://images.unsplash.com/...",
    "estoque": 8
  }
]
```

**`POST /produtos` (corpo enviado):**

```json
{
  "nome": "Mousepad Gamer XL Control",
  "descricao": "Superficie em tecido micro-texturizado com base emborrachada...",
  "preco": 129.9,
  "imagem": "https://images.unsplash.com/...",
  "estoque": 15
}
```

### Tratamento de loading, erros e cancelamento

- As buscas em `Home` e `DetalhesProduto` usam `useEffect` com `AbortController`, cancelando requisições pendentes caso o componente seja desmontado ou o `id` mude.
- Quando `response.ok` é falso, `request()` lança um `Error` contendo `error.status`, permitindo diferenciar um `404` (exibido como *"Produto não encontrado"*) de uma queda do servidor (exibida via `EstadoErro` com o botão **Tentar novamente**).
- Em `CadastroProduto`, o botão de envio fica desabilitado durante a requisição `POST` e, caso ocorra falha de rede, uma mensagem de erro é exibida mantendo os valores digitados pelo usuário.

---

## 6. Funcionalidades, Validações e Acessibilidade

- **Validações do formulário (`/cadastro`):**
  - **Nome:** obrigatório, mínimo de 3 caracteres.
  - **Descrição:** obrigatória.
  - **Preço:** número válido maior que zero.
  - **URL da imagem:** obrigatória e iniciada por `http://` ou `https://`.
  - **Estoque:** número inteiro maior ou igual a zero.
  - As mensagens de erro aparecem logo abaixo de cada campo com `role="alert"`; quando há erros, o envio é bloqueado e o foco é movido automaticamente para o primeiro campo inválido usando `useRef`.
- **Regras de estoque e exclusão aplicadas:**
  - Produtos com `estoque === 0` exibem o selo **Esgotado** na Home e mantêm o botão **Adicionar ao carrinho** desativado nos Detalhes.
  - No Carrinho, a quantidade mínima é `1`, não ultrapassa o estoque cadastrado no item (exibindo alerta claro quando atinge o máximo) e um produto excluído na Home é removido também do carrinho.
- **Acessibilidade e responsividade:**
  - Todos os campos possuem `<label htmlFor="...">`, `aria-invalid` e `aria-describedby`.
  - Todas as imagens possuem texto alternativo (`alt`) e fallback automático via `onError` (`ImagemProduto.jsx`).
  - Navegação por teclado com `focus-visible` e fechamento do modal de exclusão pela tecla `Escape`.
  - Grid responsivo para celular (`375px`), tablet (`768px`) e desktop (`1280px`).

---

## 7. Decisões Técnicas e Dificuldades Encontradas

Optou-se por isolar toda a comunicação HTTP em `src/services/api.js` e `src/services/produtosService.js` utilizando `fetch` nativo com `AbortController`, evitando bibliotecas externas e mantendo o código previsível ao navegar rapidamente entre rotas. A criação de um modal acessível de confirmação em TailwindCSS (`ModalConfirmacao.jsx`) substituiu o `window.confirm` nativo para melhorar a experiência visual, o foco por teclado e o suporte à tecla `Escape`. Como dificuldade encontrada durante o desenvolvimento, destacou-se a resolução de arquivos *case-insensitive* no Windows durante o build com Vite ao separar a definição do contexto (`carrinhoContextInstance.js`) do componente provider (`CarrinhoContext.jsx`) para atender às regras do Fast Refresh, problema resolvido ajustando o nome do módulo de instância.

---

## 8. Declaração de Uso de Ferramentas de IA

Foi utilizado assistente de IA (Antigravity / Gemini) como ferramenta de apoio para estruturação inicial do projeto Vite + TailwindCSS, revisão das validações de formulário, refinamento da acessibilidade dos componentes, criação de roteiro de verificação ponta a ponta com Playwright e revisão da documentação em Markdown. Todo o código, fluxo de dados e regras de negócio foram inspecionados, testados localmente e compreendidos integralmente pelo autor.

---

## 9. Capturas de Tela do Fluxo de Uso

### 9.1. Home com listagem de produtos (incluindo produto esgotado)

![Home listagem de produtos em desktop](docs/screenshots/01-home-desktop.png)
*Listagem principal na rota `/` exibindo os cards com imagem, preço, botões de ação e o selo **Esgotado** no produto com estoque zero.*

### 9.2. Home em tela de celular (`375px`)

![Home responsiva em tela de celular](docs/screenshots/02-home-celular.png)
*Visualização responsiva em largura de celular (`375px`), mantendo o cabeçalho legível e os cards empilhados em coluna única sem rolagem horizontal.*

### 9.3. Detalhes de um produto

![Página de detalhes do produto](docs/screenshots/03-detalhes-produto.png)
*Página `/produto/:id` exibindo imagem, disponibilidade em estoque, descrição completa e botão para adicionar ao carrinho.*

### 9.4. Cadastro com o formulário preenchido corretamente

![Formulário de cadastro preenchido](docs/screenshots/04-cadastro-preenchido.png)
*Tela `/cadastro` com todos os campos obrigatórios preenchidos com dados válidos antes do envio via `POST /produtos`.*

### 9.5. Cadastro com erros de validação exibidos

![Formulário de cadastro com erros de validação](docs/screenshots/05-cadastro-erros.png)
*Validação disparada ao tentar enviar campos vazios/inválidos: mensagens exibidas abaixo de cada campo (`role="alert"`) e foco posicionado automaticamente no primeiro campo inválido (`Nome do produto`) com `useRef`.*

### 9.6. Confirmação de exclusão de um produto

![Modal de confirmação de exclusão](docs/screenshots/06-confirmacao-exclusao.png)
*Modal acessível exibido ao clicar em **Excluir** na Home, exigindo confirmação explícita antes de disparar `DELETE /produtos/:id`.*

### 9.7. Carrinho com itens adicionados

![Carrinho com itens adicionados](docs/screenshots/07-carrinho-itens.png)
*Tela `/carrinho` exibindo nome, preço unitário, estoque máximo, controles de quantidade, subtotal por item, botão de remover, botão **Limpar carrinho** e total geral.*

### 9.8. Carrinho com mensagem de estoque máximo atingido

![Carrinho com estoque máximo atingido](docs/screenshots/08-carrinho-estoque-maximo.png)
*Verificação da regra de limite no carrinho: ao atingir a quantidade igual ao estoque do item, o botão `+` é desativado e a mensagem de alerta é exibida.*

### 9.9. Estado de erro da API (JSON Server desligado)

![Estado de erro com API desligada](docs/screenshots/09-erro-api.png)
*Comportamento da Home quando o JSON Server está desligado: exibição da mensagem de erro de comunicação com o botão **Tentar novamente**.*

### 9.10. Página 404

![Página 404 para rota inexistente](docs/screenshots/10-pagina-404.png)
*Rota coringa (`*`) exibindo aviso de página não encontrada e link de retorno para a Home.*
