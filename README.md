# microservice-portifolio

Este projeto é um microserviço backend desenvolvido com [NestJS](https://nestjs.com/) e gerenciado com [Yarn](https://yarnpkg.com/). Ele expõe uma API REST para receber dados em formato JSON e encaminhá-los, de forma formatada, para seu e-mail pessoal.

## Funcionalidades

- Recebe requisições HTTP com payload em JSON.
- Formata os dados recebidos.
- Envia o conteúdo formatado para um e-mail configurado.
- Documentação automática da API com Swagger.

## Tecnologias Utilizadas

- [NestJS](https://nestjs.com/)
- [Yarn](https://yarnpkg.com/)
- [Swagger](https://swagger.io/) (via @nestjs/swagger)
- [Nodemailer](https://nodemailer.com/) (para envio de e-mails)

## Como rodar o projeto

1. **Clone o repositório:**
   ```bash
   git clone <url-do-repositorio>
   cd microservice-portifolio