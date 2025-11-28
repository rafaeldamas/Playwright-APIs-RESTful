# 🚀 Playwright-APIs-RESTful

### Testes Automatizados de APIs RESTful utilizando Playwright + JavaScript

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-ES2023-yellow?logo=javascript" />
  <img src="https://img.shields.io/badge/Playwright-Testing-brightgreen?logo=playwright" />
  <img src="https://img.shields.io/badge/Podman-Containers-blue?logo=podman" />
  <img src="https://img.shields.io/badge/Bruno-API%20Client-orange" />
  <img src="https://img.shields.io/badge/Status-Completo-success" />
</p>

---

## 📌 Sobre o Projeto

Este repositório contém o projeto desenvolvido no **Bootcamp do TestBeyond**, focado no aprendizado de testes automatizados em **APIs RESTful** utilizando:

* ✔️ **Playwright (JavaScript)**
* ✔️ **Contêineres com Podman**
* ✔️ **Client de requisições Bruno**

O objetivo é criar, testar e validar endpoints REST usando ferramentas modernas de automação e orquestração.

---

## 📁 Tabela de Conteúdos

* [Sobre o Projeto](#-sobre-o-projeto)
* [Tecnologias Utilizadas](#-tecnologias-utilizadas)
* [Pré-requisitos](#-pré-requisitos)
* [Configuração do Ambiente](#-configuração-do-ambiente)
* [Executando os Contêineres](#-executando-os-contêineres)
* [Acessando o Adminer](#-acessando-o-adminer)
* [Documentação da API](#-documentação-swagger)
* [Instalando o Playwright](#-instalando-o-playwright)
* [Executando os Testes](#-executando-os-testes)
* [Estrutura do Projeto](#-estrutura-do-projeto)
* [Autor](#-autor)

---

## 🛠 Tecnologias Utilizadas

* **JavaScript**
* **Playwright** – Testes automatizados
* **Podman** – Orquestração de contêineres
* **Bruno** – Client para APIs
* **PostgreSQL**
* **Adminer** – Interface visual para banco de dados

---

## 📦 Pré-requisitos

Antes de continuar, instale o **Podman** no seu sistema:

* 🪟 **Windows** — https://testbeyond.short.gy/podman-windows
* 🐧 **Linux** — https://testbeyond.short.gy/podman-linux
* 🍎 **Mac** — https://testbeyond.short.gy/podman-mac

---

## ⚙️ Configuração do Ambiente

1. Clone este repositório.
2. Abra o terminal e navegue até a pasta do projeto:

```bash
cd nome-da-pasta
````

---

## 🐳 Executando os Contêineres

Este projeto já inclui o arquivo responsável por subir toda a infraestrutura da API e do banco.

➡️ **[📥 Download: shortbeyond.yaml](./shortbeyond.yaml)**

Execute:

```bash
podman play kube shortbeyond.yaml
```

Após isso, você poderá visualizar:

* Contêineres criados
* Imagens utilizadas
* Rede configurada

Tudo disponível na interface do Podman Desktop.

---

## 🗄️ Acessando o Adminer

Abra no navegador:

👉 [http://localhost:8080/](http://localhost:8080/)

**Credenciais:**

| Campo         | Valor      |
| ------------- | ---------- |
| Sistema       | PostgreSQL |
| Servidor      | shortdb-db |
| Usuário       | dba        |
| Senha         | dba        |
| Base de dados | ShortDB    |

---

## 📚 Documentação Swagger

A API estará disponível em:

👉 [http://localhost:3333/docs](http://localhost:3333/docs)

---

## 🎭 Instalando o Playwright

Siga a instalação oficial:

👉 [https://playwright.dev/docs/intro](https://playwright.dev/docs/intro)

Ou execute diretamente:

```bash
npm init playwright@latest
```

---

## 🧪 Executando os Testes

### Rodar testes no terminal:

```bash
npx playwright test
```

### Rodar testes com interface gráfica (recomendado):

```bash
npx playwright test --ui
```

---

## ✨ Autor

Projeto desenvolvido para o **Bootcamp TestBeyond**
por **Rafael Damas**

🔗 [https://github.com/rafaeldamas](https://github.com/rafaeldamas)
