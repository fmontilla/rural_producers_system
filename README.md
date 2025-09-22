# Sistema de Gestão de Produtores Rurais

Sistema completo para gerenciamento de cadastro de produtores rurais, propriedades e culturas plantadas, desenvolvido com NestJS, React e PostgreSQL.

## Tecnologias

### Backend
- **NestJS** - Framework Node.js
- **TypeScript** - Linguagem de programação
- **PostgreSQL** - Banco de dados
- **TypeORM** - ORM para banco de dados
- **Swagger** - Documentação da API
- **Docker** - Containerização

### Frontend
- **React 18+** - Framework frontend
- **TypeScript** - Linguagem de programação
- **Redux Toolkit** - Gerenciamento de estado
- **Styled Components** - CSS-in-JS
- **React Router** - Roteamento SPA
- **Recharts** - Gráficos e visualizações
- **Axios** - Cliente HTTP
- **React Hook Form** - Formulários performáticos

## Arquitetura

### Estrutura do Projeto
```
rural_producers_system/
├── backend/              # API NestJS
│   ├── src/
│   │   ├── modules/      # Módulos da aplicação
│   │   │   ├── producers/
│   │   │   ├── farms/
│   │   │   └── crops/
│   │   ├── config/       # Configurações
│   │   └── database/     # Migrations e seeds
│   ├── Dockerfile
│   └── package.json
├── frontend/             # App React (em desenvolvimento)
├── docker/               # Scripts Docker
├── docs/                 # Documentação
└── docker-compose.yml    # Orquestração de containers
```

### Entidades do Banco de Dados
- **Producer**: Produtores rurais (CPF/CNPJ, nome, contato)
- **Farm**: Propriedades/fazendas (nome, localização, áreas)
- **Crop**: Culturas plantadas (safra, tipo, área plantada)

## Como Executar

### Pré-requisitos
- Node.js 18+
- Docker e Docker Compose
- NPM ou Yarn

### 1. Clonar e Configurar
```bash
git clone <repositorio>
cd rural_producers_system
```

### 2. Configurar Variáveis de Ambiente
```bash
cd backend
cp env.example .env
# Editar .env se necessário
```

### 3. Iniciar Banco de Dados
```bash
# No diretório raiz
docker-compose up -d database
```

### 4. Instalar Dependências e Iniciar Backend
```bash
cd backend
npm install
npm run start:dev
```

### 5. Acessar a Aplicação
- **API**: http://localhost:3001
- **Documentação Swagger**: http://localhost:3001/api/docs
- **Banco PostgreSQL**: localhost:5432 (postgres/postgres)

## Frontend React

### Acesso
- **Aplicação**: http://localhost:3000
- **Interface responsiva** com design system próprio
- **Tema customizado** com paleta verde (rural)

### Estrutura Atomic Design
```
src/
├── components/
│   ├── atoms/          # Componentes básicos (Button, Input)
│   ├── molecules/      # Combinações de atoms
│   ├── organisms/      # Componentes complexos (Header, Sidebar)
│   └── templates/      # Layouts de página
├── pages/              # Páginas da aplicação
├── store/              # Redux store e slices
├── services/           # Integrações com APIs
├── styles/             # Tema e estilos globais
└── types/              # Tipos TypeScript
```

## Endpoints Disponíveis

### Produtores (`/producers`)
- `GET /producers` - Listar produtores (com paginação e busca)
- `POST /producers` - Criar novo produtor
- `GET /producers/:id` - Buscar produtor por ID
- `PATCH /producers/:id` - Atualizar produtor
- `DELETE /producers/:id` - Remover produtor

### Fazendas (`/farms`)
- `GET /farms` - Listar fazendas (com filtros e paginação)
- `POST /farms` - Criar nova fazenda (com validação de áreas)
- `GET /farms/statistics` - Estatísticas das fazendas
- `GET /farms/by-producer/:producerId` - Fazendas por produtor
- `GET /farms/:id` - Buscar fazenda por ID
- `PATCH /farms/:id` - Atualizar fazenda (com validação)
- `DELETE /farms/:id` - Remover fazenda

### Culturas (`/crops`)
- `GET /crops` - Listar culturas (com filtros e paginação)
- `POST /crops` - Registrar nova cultura/safra (com validação de área)
- `GET /crops/statistics` - Estatísticas das culturas e produtividade
- `GET /crops/by-farm/:farmId` - Culturas por fazenda
- `GET /crops/by-year/:year` - Culturas por ano/safra
- `GET /crops/:id` - Buscar cultura por ID
- `PATCH /crops/:id` - Atualizar cultura (com validação)
- `DELETE /crops/:id` - Remover cultura

### Dashboard (`/dashboard`)
- `GET /dashboard` - Dados consolidados do dashboard
- `GET /dashboard/activity` - Atividade recente do sistema

### Validação de Documentos (`/validation`)
- `GET /validation/cpf/:cpf` - Validar CPF (algoritmo local + formatação)
- `GET /validation/cnpj/:cnpj` - Validar CNPJ (algoritmo local + dados da empresa via API externa)

**Exemplo de uso:**
```bash
# Validar CPF
curl http://localhost:3001/validation/cpf/11144477735

# Validar CNPJ (retorna dados da empresa)
curl http://localhost:3001/validation/cnpj/06990590000123
```

## Testes

```bash
# Testes unitários
npm run test

# Testes em modo watch
npm run test:watch

# Cobertura de testes
npm run test:cov

# Testes E2E
npm run test:e2e
```

## 📝 Validações Implementadas

### Produtores
- CPF/CNPJ: 11-14 dígitos, apenas números
- Nome: 2-255 caracteres, obrigatório
- Email: formato válido (opcional)
- Telefone: 10-20 caracteres (opcional)
- Tipo: INDIVIDUAL ou COMPANY

### Fazendas (Planejado)
- Validação: área_agricultável + área_vegetação ≤ área_total
- Relacionamento obrigatório com produtor

## Docker

### Desenvolvimento Local
```bash
# Apenas banco de dados
docker-compose up -d database

# Aplicação completa (quando pronta)
docker-compose up -d
```

### Verificar Logs
```bash
# Logs do banco
docker logs rural_producers_db

# Logs da aplicação
docker-compose logs backend
```

### Scripts de Teste Disponíveis**

```bash
# Executar todos os testes
npm run test

# Executar apenas testes unitários
npm run test:unit

# Executar apenas testes E2E
npm run test:e2e

# Executar testes com cobertura
npm run test:coverage

# Executar testes em modo watch
npm run test:watch
```
