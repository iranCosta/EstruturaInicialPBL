# SuporteTech

Sistema de gerenciamento de chamados de suporte técnico. O cliente abre chamados (app mobile, painel web ou chatbot no WhatsApp/Telegram), acompanha o status e recebe notificações. O atendente trata os chamados, registra observações e vê os que estão perto de vencer o prazo de SLA. Toda alteração é auditada.

> Projeto PBL — Arquitetura e Modelagem de Sistemas (SENAI) — **Grupo G**.
> Professor: Abraão de Oliveira Ferreira.

## Integrantes

- Ederlane
- Iran
- Christoffer Henrique da Silva Souza
- Ferdinando
- Paulo Ricardo Wosniak Soares

## Requisitos atendidos pelo design

| Código | Requisito |
|--------|-----------|
| RF01 | Gestão de usuários e perfis (CLIENTE, ATENDENTE, ADMIN) |
| RF02 | Abertura de chamados, com protocolo único |
| RF03 | Acompanhamento de status pelo cliente |
| RF04 | Notificação multicanal (Push, e-mail e WhatsApp) |
| RF05 | Categorização e priorização, com política de SLA |
| RF06 | Triagem e atribuição |
| RF07 | Atualização e histórico do chamado |
| RF08 | Monitoramento e alerta de SLA |
| RF09 | Reabertura e encerramento |
| RF10 | Gestão de consentimento LGPD |
| RNF01 | Segurança (TLS 1.3, OAuth 2.0/OIDC com PKCE e isolamento de dados) |
| RNF02 | Auditoria inalterável (somente inserção) |
| RNF03 | Disponibilidade 24x7 |
| RNF04 | Desempenho (p95 ≤ 500 ms nas APIs REST) |
| RNF05 | Manutenibilidade (4 camadas, SOLID e testes automatizados) |
| RNF06 | Usabilidade e acessibilidade (WCAG 2.1 AA) |

## Arquitetura

O sistema segue o **design em quatro camadas** definido no Refino do Design (diagrama em [`docs/`](docs/)). A estrutura de `src/` e `tests/` espelha essas camadas:

```
src/
├── apresentacao/     # App Mobile, Interface Chatbot, Painel de Acompanhamento (Web), Painel do Atendente
├── aplicacao/        # API Gateway, Gestão de Usuários, Gestão de Chamados, Serviço de Notificações, Serviço de Auditoria
├── dominio/          # Entidades de Domínio, Regras de SLA, Validador de Permissões (LGPD)
└── infraestrutura/   # Repositório (PostgreSQL), Log de Auditoria, Adaptadores de Canal, Gateway de Mensageria
```

Decisões principais do design:

- **API Gateway** como entrada única: HTTPS, validação de token e limite de requisições.
- **Autenticação via provedor de identidade** (OAuth 2.0 + OpenID Connect com PKCE), sem login próprio.
- **Auditoria separada**: Serviço de Auditoria + Log de Auditoria com tabela **somente de inserção** (RNF02).
- **Regras de SLA** com várias políticas (por categoria e prioridade) e alerta antes do vencimento.
- **Padrão Strategy** nas notificações: interface `Canal` com `CanalApp`, `CanalEmail` e `CanalWhatsApp`.
- **Validador de Permissões (LGPD)** no backend: cada cliente só acessa os próprios chamados.

## Estrutura do repositório

| Caminho | Finalidade |
|---------|------------|
| `docs/` | Requisitos, diagramas, refino do design e decisões de arquitetura |
| `src/` | Código-fonte, organizado nas 4 camadas do design |
| `tests/` | Testes automatizados, espelhando `src/` |
| `.env.example` | Modelo de variáveis de ambiente (sem credenciais reais) |
| `.gitignore` | Arquivos que não devem ser versionados |

## Tecnologias

- Backend: Node.js v20 LTS e TypeScript (NestJS previsto para as camadas de aplicação e apresentação)
- Banco de dados: PostgreSQL 16 · Fila de eventos: Redis 7
- Identidade: Keycloak (OAuth 2.0 / OpenID Connect com PKCE)
- Execução e disponibilidade: Docker e Docker Compose
- Canais de notificação: push, e-mail, WhatsApp e Telegram
- Modelagem: UML (draw.io) · Versionamento: Git/GitHub

## Pré-requisitos

- [Git](https://git-scm.com/)
- [Node.js v20 LTS](https://nodejs.org/) (inclui o npm)
- [Docker](https://www.docker.com/) com Docker Compose v2

## Instalação e execução

1. Clone o repositório:
   ```bash
   git clone https://github.com/iranCosta/EstruturaInicialPBL.git
   cd EstruturaInicialPBL
   ```
2. Crie o arquivo de ambiente a partir do modelo e preencha os valores locais
   (em especial `POSTGRES_PASSWORD` e `KEYCLOAK_ADMIN_PASSWORD`). **Nunca** faça commit do `.env`:
   ```bash
   cp .env.example .env
   ```
3. Suba a infraestrutura (PostgreSQL e Redis) e confira se os containers estão saudáveis:
   ```bash
   docker compose up -d postgres redis
   docker compose ps
   ```
   O Keycloak (provedor de identidade) é opcional nesta etapa: `docker compose up -d keycloak`
   (console em http://localhost:8081).
4. Instale as dependências e compile:
   ```bash
   npm install
   npm run build
   ```
5. Para encerrar a infraestrutura: `docker compose down` (os dados ficam no volume `pgdata`).

## Testes

```bash
npm test
```

Compila o projeto e executa os testes automatizados (test runner nativo do Node). Os testes
espelham `src/` e, nesta fase, cobrem as regras de negócio da camada de Domínio: máquina de
estados do chamado (RN03), protocolo único (RN01), SLA e alerta de 80% (RF08, RN05) e
isolamento de propriedade (RN02).

## Documentação

Requisitos, diagramas, refino do design e figuras do relatório ficam em [`docs/`](docs/)
(diagramas de componentes e de implantação em [`docs/diagramas/`](docs/diagramas/)).

## Versionamento

- `main`: versão estável (protegida).
- Novas funcionalidades em branches `feature/<nome>`, integradas por Pull Request.
- Commits descritivos no padrão Conventional Commits: `tipo: descrição` (`feat`, `fix`, `docs`, `chore`, `test`).

## Status

Estrutura em 4 camadas criada; infraestrutura local (PostgreSQL, Redis e Keycloak) e regras de
domínio iniciais com testes automatizados. Os containers da aplicação (API Gateway, Backend e
Worker de Notificações) serão adicionados conforme a implementação avançar.
