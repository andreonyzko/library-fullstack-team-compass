# 📌 Desafio 4 - Squad B

Este repositório contém um projeto **Fullstack**, dividido em duas partes:

- **Front-end:** React + Vite + TypeScript
- **Back-end:** Spring Boot (Java)

---

## ⚡ Pré-requisitos

Antes de começar, certifique-se de ter os seguintes softwares instalados:

- [Node.js (LTS)](https://nodejs.org/) e [npm](https://www.npmjs.com/) → para rodar o front-end
- [Java 17+](https://www.oracle.com/java/technologies/downloads/) → para rodar o back-end
- [Maven](https://maven.apache.org/) ou [Gradle](https://gradle.org/) (se não usar o wrapper do Spring)
- [Git](https://git-scm.com/)

---

## 🚀 Passo 1: Clonar o Repositório

Clone o repositório para sua máquina:

```
git clone <URL-do-repositório>
cd <diretório-do-projeto>
```

Com a estrutura sendo:

PB-MAI25-Desafio-4-Squad-B/
<br>
|-- front-end/
<br>
|-- back-end/

## 🎨 Passo 2: Rodar o Front-End

1. Acesse a pasta do front:

```
cd front-end
```

```
cd Biblioteca-App-Front-End
```

2. Instale as dependências:

```
npm install
```

3. Rode a aplicação:

```
npm run dev
```

## 🖥️ Passo 3: Rodar o Back-End

1. Acesse a pasta do back:

```
cd back-end
```

2. Rode a aplicação com o comando:

Shift + F10


## 🚀 Rodando o Projeto com Docker

Para garantir um ambiente consistente para todos os desenvolvedores, o projeto pode ser executado inteiramente com Docker.

### Requisitos Prévios

- *WSL2 (para usuários Windows):* Essencial para o funcionamento do Docker Desktop.
- *Docker Desktop:* Deve estar instalado e em execução no seu sistema.

### Configuração Inicial (Apenas na primeira vez)

1.  *Clone o Repositório:*
    bash
    git clone [URL_DO_REPOSITORIO]
    cd [NOME_DA_PASTA]
    

2.  **Crie o Arquivo de Ambiente (.env):**
    Na raiz do projeto, crie uma cópia do arquivo de exemplo .env.example.
    bash
    # No Windows (CMD/PowerShell)
    copy .env.example .env

    # No Linux/macOS
    cp .env.example .env
    
    Este arquivo .env é pessoal e ignorado pelo Git. Verifique as variáveis dentro dele. *Atenção:* Se a porta 3306 já estiver em uso no seu computador, altere a variável DB_HOST_PORT para 3307.

### Executando a Aplicação (Modo de Produção Simulado)

Este comando irá construir as imagens de produção otimizadas e iniciar todos os serviços (Banco, Back-end e Front-end).

1.  *Inicie os Serviços:*
    Na raiz do projeto, execute o comando:
    bash
    docker-compose up --build -d
    
    *   --build: Força a reconstrução das imagens, essencial após puxar novas mudanças no código.
    *   -d: Roda os containers em segundo plano.

2.  *Verifique se Tudo Subiu:*
    bash
    docker-compose ps
    
    Você deve ver os containers db, api e web com o status "running" ou "healthy".

3.  *Acesse a Aplicação:*
    *   *Front-end:* Abra seu navegador em *[http://localhost:8081](http://localhost:8081)*.
        *(Nota: A porta 8081 é definida pela variável WEB_PORT_PROD no arquivo .env. Verifique o seu .env se este endereço não funcionar).*
    *   *Back-end API:* A API estará acessível em http://localhost:8080 (definido por API_PORT).

4.  *Para Desligar o Ambiente:*
    bash
    docker-compose down
    

---

## 📝 Plano de Deploy na AWS

Para implantar a aplicação em um ambiente de produção real, nossa estratégia utilizaria os seguintes serviços da Amazon Web Services (AWS).

### Back-end (API Spring Boot)

1.  *Banco de Dados (Amazon RDS):* Utilizaríamos o serviço *RDS* com a engine PostgreSQL. O RDS é um serviço gerenciado que automatiza tarefas como backups, patches de segurança e escalabilidade.

2.  *Aplicação (AWS App Runner):* A aplicação Spring Boot, empacotada em seu container Docker de produção, seria implantada no *AWS App Runner*. Este serviço simplifica o deploy e o escalonamento, gerenciando a infraestrutura automaticamente a partir da imagem do container.

### Front-end (Aplicação React)

1.  *Hospedagem (Amazon S3):* Os arquivos estáticos do front-end (gerados após o "build") seriam hospedados em um bucket do *Amazon S3*, configurado para servir um site estático.

2.  *Distribuição (Amazon CloudFront):* Para garantir alta performance e baixa latência, o serviço *Amazon CloudFront* (uma CDN) seria colocado na frente do bucket S3, distribuindo o conteúdo globalmente e aproximando-o dos usuários.

### Infraestrutura e Serviços Adicionais

*   *DNS (Amazon Route 53):* Para gerenciar o domínio da nossa aplicação.
*   *Segurança (AWS IAM):* Para criar políticas de segurança e permissões granulares entre os serviços.
*   *Custos:* A estratégia se baseia no *AWS Free Tier* para os custos iniciais e no modelo *"pague pelo que usar"*, garantindo que o custo seja proporcional ao crescimento da aplicação.
