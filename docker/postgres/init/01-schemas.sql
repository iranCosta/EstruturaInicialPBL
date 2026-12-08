-- Executado apenas na primeira inicialização do volume pgdata.
-- Esquema da aplicação e esquema próprio do Keycloak (ADR-002).
CREATE SCHEMA IF NOT EXISTS sgc;
CREATE SCHEMA IF NOT EXISTS keycloak;

-- Sequência atômica do protocolo único (RN01)
CREATE SEQUENCE IF NOT EXISTS sgc.seq_protocolo_chamado NO CYCLE;
