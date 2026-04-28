# prometheus-class

## Visão Geral

`prometheus-class` é um projeto de monitoramento completo que integra uma API .NET hospedada em contêiner, um banco de dados MongoDB, Prometheus, Alertmanager e um exporter de métricas para MongoDB. O objetivo é demonstrar uma arquitetura de observabilidade com coleta, armazenamento e alertas para serviços em execução em Docker.

## Arquitetura

O projeto é composto pelos seguintes componentes:

- `api`: aplicação de backend hospedada em um contêiner Docker que expõe métricas e HTTP.
- `pedelogo-mongodb`: banco de dados MongoDB usado pela API.
- `mongoexporter`: exportador de métricas para MongoDB, permitindo o Prometheus coletar dados da base.
- `prometheus`: servidor de monitoramento que coleta métricas da API, do MongoDB Exporter e de si mesmo.
- `alertmanager`: serviço responsável pelo envio e gerenciamento de alertas configurados no Prometheus.

## Tecnologias e Ferramentas

- Docker Compose
- Prometheus
- Alertmanager
- MongoDB
- MongoDB Exporter
- .NET / API HTTP

## Funcionalidades

- Coleta de métricas do serviço de API e do MongoDB
- Regras de alerta configuradas para monitorar a saúde do ambiente
- Persistência de configuração via arquivos `prometheus.yaml` e `alertmanager.yaml`
- Orquestração da stack com `docker-compose`

## Estrutura de Arquivos

- `docker-compose.yaml` - define a stack de contêineres e rede de integração
- `prometheus.yaml` - configura o Prometheus, `scrape_configs` e alerting
- `alert.rules.yaml` - regras de alerta do Prometheus
- `alertmanager.yaml` - configuração do Alertmanager
- `k8s/` - recursos Kubernetes para deploy opcional em cluster

## Como Executar

1. Clone o repositório:

   ```bash
   git clone https://github.com/seu-usuario/prometheus-class.git
   cd prometheus-class
   ```

2. Inicialize a stack com Docker Compose:

   ```bash
   docker compose up -d
   ```

3. Acesse os serviços:

- API: `http://localhost:8080`
- Prometheus: `http://localhost:9090`
- Alertmanager: `http://localhost:9093`
- MongoDB Exporter: `http://localhost:9216`

## Configuração de Monitoramento

O Prometheus está configurado em `prometheus.yaml` para coletar métricas dos seguintes alvos:

- `api:80`
- `mongoexporter:9216`
- `localhost:9090` (Próprio Prometheus)

O Alertmanager está configurado para receber alertas do Prometheus e pode ser ajustado em `alertmanager.yaml`.

## Observabilidade e Alertas

Este projeto demonstra uma stack de observabilidade pronta para produção, com métricas e alertas integrados. A configuração de alertas permite detectar rapidamente problemas na API ou na camada de banco de dados.

## Customização

- Ajuste as credenciais do MongoDB dentro de `docker-compose.yaml`
- Adicione regras de alerta em `alert.rules.yaml`
- Atualize os `scrape_configs` em `prometheus.yaml` para novos serviços

## Contato

Para dúvidas ou aprimoramentos, use este repositório como base para evoluir a arquitetura de monitoramento e observabilidade.

## Assista a apresentação no YouTube.

https://youtu.be/FPSF2fm-C2Q


