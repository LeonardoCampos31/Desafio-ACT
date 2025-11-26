# App de Gestão de Produtos Full Stack - Guia

Este documento fornece instruções sobre como rodar e testar a aplicação Full Stack (.NET + Angular).

## Pré-requisitos
- .NET 6.0 SDK ou superior
- Node.js e npm
- Angular CLI

## Estrutura do Projeto
- `backend/`: API Web .NET
- `frontend/`: Aplicação Angular

## Como Rodar

### Opção 1: Script Automático (Recomendado)
Abra um terminal na pasta raiz e execute:
```bash
./run.sh
```
Isso iniciará tanto o backend quanto o frontend. Pressione `Ctrl+C` para parar ambos.

### Opção 2: Manualmente

#### 1. Iniciar o Backend
Abra um terminal e navegue até a pasta `backend`:
```bash
cd backend
dotnet run
```
A API iniciará em `http://localhost:5122`.
O Swagger UI está disponível em `http://localhost:5122/swagger` (em modo de Desenvolvimento).

#### 2. Iniciar o Frontend
Abra um novo terminal e navegue até a pasta `frontend`:
```bash
cd frontend
npm start
```
A aplicação estará disponível em `http://localhost:4200`.

## Funcionalidades
- **Listar Produtos**: Visualizar todos os produtos.
- **Criar Produto**: Adicionar um novo produto com Nome, Preço e Descrição.
- **Editar Produto**: Atualizar detalhes de um produto existente.
- **Excluir Produto**: Remover um produto da lista (com confirmação na tela).

## Notas
- A aplicação usa um **Banco de Dados em Memória**. Todos os dados serão perdidos quando a aplicação backend for parada.
- Certifique-se de que o backend esteja rodando antes de usar o frontend.
