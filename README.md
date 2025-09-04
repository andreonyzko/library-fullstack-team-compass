# 📌 Desafio 4 - Biblioteca Fullstack - Squad B

Este repositório contém a solução completa para o Desafio 4, uma aplicação *Fullstack* para gerenciamento de biblioteca, dividida em duas partes principais:

-   *Back-end:* API RESTful robusta construída com *Spring Boot (Java)*, gerenciando livros, usuários e empréstimos, com autenticação via JWT.
-   *Front-end:* Interface de usuário moderna e reativa, desenvolvida com *React, Vite e TypeScript*.
-   *Protótipo no Figma*: https://www.figma.com/design/AZOrSjYyhUMfzoYrespJTM/Livraria-Compass?node-id=0-1&p=f&t=Xcd9eTiiLCUqjG5U-0
---

## ⚡ Pré-requisitos

Para executar o projeto localmente em modo de desenvolvimento, certifique-se de ter os seguintes softwares instalados:

-   [Node.js (LTS)](https://nodejs.org/) e npm
-   [Java 17 (JDK)](https://www.oracle.com/java/technologies/downloads/)
-   Um cliente de banco de dados MySQL (como [MySQL Workbench](https://dev.mysql.com/downloads/workbench/))
-   [Git](https://git-scm.com/)

---

## 🚀 Rodando Localmente (Modo de Desenvolvimento)

Siga os passos abaixo para iniciar a aplicação sem o uso de Docker.

### 🖥 Back-end

1.  Abra a pasta back-end/Biblioteca-App-Backend em sua IDE Java (ex: IntelliJ IDEA).
2.  Garanta que as dependências do Maven sejam baixadas.
3.  Configure o arquivo application.properties com as credenciais do seu banco de dados MySQL local.
4.  Execute a classe principal LibraryCompassApplication.java. Por padrão, a API rodará em http://localhost:8080.

### 🎨 Front-end

1.  Navegue até a pasta do front-end em um terminal:
    bash
    cd front-end/Biblioteca-App-Front-End
    
2.  Instale as dependências do projeto:
    bash
    npm install
    
3.  Inicie o servidor de desenvolvimento:
    bash
    npm run dev
    
    A aplicação estará acessível em http://localhost:5173.

---

## 🐳 Rodando com Docker

Para uma experiência padronizada, o projeto é totalmente containerizado com Docker.

### Requisitos Prévios

-   WSL2 (para usuários Windows)
-   Docker Desktop instalado e em execução.

### Configuração (Apenas na primeira vez)

1.  **Crie o Arquivo de Ambiente (.env):**
    Na raiz do projeto, crie uma cópia do arquivo de exemplo .env.example.
    bash
    # No Windows (CMD/PowerShell)
    copy .env.example .env

    # No Linux/macOS
    cp .env.example .env
    
    *Nota: Se a porta 3306 já estiver em uso, altere a variável DB_HOST_PORT no seu .env para 3307.*

### Executando a Aplicação (Produção Simulada)

1.  *Inicie os Serviços:*
    Na raiz do projeto, execute o comando:
    bash
    docker-compose up --build -d
    
2.  *Verifique os Containers:*
    bash
    docker-compose ps
    
3.  *Acesse a Aplicação:*
    -   *Front-end:* Abra o navegador em *[http://localhost:8081](http://localhost:8081)* (ou a porta definida em WEB_PORT_PROD).
    -   *Back-end API:* Acessível em *[http://localhost:8080](http://localhost:8080)* (ou a porta definida em API_PORT).

4.  *Para Desligar o Ambiente:*
    bash
    docker-compose down
    

---

## 👥 Trabalho em Equipe e Contribuições

A colaboração foi a chave para o desenvolvimento deste projeto. Nossa equipe utilizou o Git e o GitHub para o versionamento de código, com um fluxo de trabalho baseado em branches de features e Pull Requests para a revisão do código antes da integração.

*Comunicação:*
A comunicação foi constante e ágil, realizada principalmente através de canais no WhatsApp e Discord. As reuniões diárias (dailies) serviram como ponto central para o alinhamento de tarefas, resolução de impedimentos e planejamento dos próximos passos.

*Divisão de Tarefas:*
Para atacar os diferentes desafios do projeto, a equipe se organizou com as seguintes especialidades:

-   *Design e UI/UX:* Caio Junqueira foi o responsável principal pelo design da aplicação no Figma e pela implementação de componentes visuais-chave no front-end.
-   *Front-end:* Gustavo Deda liderou o desenvolvimento de funcionalidades essenciais da interface, como as páginas de Login e Cadastro de Usuários.
-   *Full-stack (Back-end & Front-end):* André Onyszko, Gabriel Maurina e Evelise Ribino trabalharam em ambas as frentes. No back-end, focaram na refatoração da API, implementação da segurança e regras de negócio. No front-end, foram responsáveis pela integração das telas com a API, implementando o CRUD completo de Livros e outras funcionalidades.
-   *DevOps (Containerização):* Ana Cássia Ribeiro ficou responsável pela tarefa de DevOps, criando o ambiente Docker para garantir a consistência da aplicação em diferentes máquinas.

---

## 📝 Plano de Deploy na AWS

Para implantar a aplicação em um ambiente de produção real, nossa estratégia utilizaria os seguintes serviços da Amazon Web Services (AWS).

### Back-end (API Spring Boot)

-   *Banco de Dados (Amazon RDS):* Utilizaríamos o serviço *RDS* com a engine PostgreSQL. O RDS é um serviço gerenciado que automatiza tarefas como backups, patches de segurança e escalabilidade.
-   *Aplicação (AWS App Runner):* A aplicação Spring Boot, empacotada em seu container Docker de produção, seria implantada no *AWS App Runner*. Este serviço simplifica o deploy e o escalonamento, gerenciando a infraestrutura automaticamente.

### Front-end (Aplicação React)

-   *Hospedagem (Amazon S3):* Os arquivos estáticos do front-end seriam hospedados em um bucket do *Amazon S3*, configurado para servir um site estático.
-   *Distribuição (Amazon CloudFront):* Para garantir alta performance e baixa latência, o serviço *Amazon CloudFront* (uma CDN) seria colocado na frente do bucket S3.

### Infraestrutura e Serviços Adicionais

-   *DNS (Amazon Route 53):* Para gerenciar o domínio da nossa aplicação.
-   *Segurança (AWS IAM):* Para criar políticas de segurança e permissões granulares entre os serviços.
-   *Custos:* A estratégia se baseia no *AWS Free Tier* para os custos iniciais e no modelo "pague pelo que usar", garantindo que o custo seja proporcional ao crescimento da aplicação.
