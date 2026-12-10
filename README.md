# SQL Terminal Agent 🤖

Agente inteligente de linha de comando desenvolvido em Node.js, capaz de interpretar perguntas em linguagem natural, gerar consultas SQL utilizando inteligência artificial e consultar registros armazenados em um banco de dados SQLite.

## 🚀 Funcionalidades

- Leitura de arquivos de log utilizando Streams.
- Processamento e armazenamento dos registros em SQLite.
- Interpretação de perguntas em linguagem natural.
- Geração automática de consultas SQL com Google Gemini.
- Validação das consultas antes da execução.
- Execução de consultas em modo somente leitura.
- Proteção contra registros duplicados.
- Formatação dos resultados no terminal.

## 🛠️ Tecnologias utilizadas

- Node.js
- JavaScript
- SQLite
- `better-sqlite3`
- Google Gemini API
- `@google/genai`
- `dotenv`
- Streams
- Readline

## 📁 Estrutura do projeto

```text
sql-terminal-agent/
├── logs/
│   └── app.log
├── src/
│   ├── database/
│   │   ├── database.js
│   │   └── logQueries.js
│   ├── services/
│   │   ├── aiService.js
│   │   ├── logReader.js
│   │   ├── questionValidator.js
│   │   ├── responseFormatter.js
│   │   ├── sqlExecutor.js
│   │   ├── sqlGenerator.js
│   │   └── sqlValidator.js
│   ├── utils/
│   ├── index.js
│   ├── testAI.js
│   └── testSQL.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/jhherbert/sql-terminal-agent.git
```

### 2. Entre na pasta do projeto

```bash
cd sql-terminal-agent
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto e adicione sua chave da API Gemini:

```dotenv
GEMINI_API_KEY=sua_chave_aqui
```

> Não compartilhe sua chave de API nem versione o arquivo `.env`. Certifique-se de que ele está listado no `.gitignore`.

### 5. Execute o agente

```bash
npm start
```

## 💬 Exemplos de perguntas

- Quantos erros existem?
- Quantos logs existem por serviço?
- Qual serviço tem mais registros?
- Liste os erros do serviço payment.
- Quantos avisos existem?

## 🔒 Segurança

O projeto utiliza validação de perguntas, validação de consultas SQL e uma conexão SQLite em modo somente leitura para impedir operações de escrita pelo executor.

> **Atenção:** essas proteções são iniciais e devem ser aprimoradas antes de utilizar o agente com dados sensíveis ou em produção.

## 🎯 Objetivo

Projeto desenvolvido para praticar Node.js, JavaScript assíncrono, Streams, integração com APIs de inteligência artificial, SQL e manipulação de bancos de dados.
