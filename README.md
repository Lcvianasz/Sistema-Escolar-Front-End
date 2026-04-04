# 🎨 Sistema Escolar - Frontend

Frontend de um sistema escolar desenvolvido com **HTML, CSS e TypeScript**, consumindo uma API REST construída com **Spring Boot**.

---

## 🚀 Tecnologias utilizadas

- 🌐 HTML5  
- 🎨 CSS3  
- 🟦 TypeScript  
- 🔗 Fetch API  
- ⚡ Live Server  

---

## 📁 Estrutura do projeto


frontend/
├── html/ # Páginas da aplicação
├── css/ # Estilos
├── src/ # Código TypeScript
├── dist/ # JavaScript compilado


---

## 🧠 Arquitetura

O frontend segue o modelo de consumo de API REST:


Frontend → API (Spring Boot) → Banco de Dados


---

## ⚙️ Funcionalidades

### 🔐 Autenticação
- ✅ Login simulado
- ✅ Armazenamento no `localStorage`
- ✅ Controle de acesso por perfil (ADMIN / PROFESSOR)

---

### 👨‍💼 Painel Admin
- ✅ Listagem de alunos  
- ✅ Cadastro de alunos  
- ✅ Exclusão de alunos  
- ✅ Logout  

---

### 👨‍🏫 Painel do Professor
- ✅ Visualização de disciplinas  
- ✅ Listagem de alunos  
- ✅ Lançamento de notas  
- 🔄 Filtros por disciplina (em melhoria)  

---

### 👨‍🎓 Área do Aluno *(em desenvolvimento)*
- 🔄 Visualização de disciplinas  
- 🔄 Visualização de notas  
- 🔄 Status (Aprovado/Reprovado)  

---

## 🔗 Integração com API

A aplicação consome o backend em:


http://localhost:8080


---

## ▶️ Como executar o projeto

### 1️⃣ Clonar o repositório

git clone https://github.com/Lcvianasz/Sistema-Escolar-Front-End.git


### 2️⃣ Acessar a pasta

cd Sistema-Escolar-Front-End


### 3️⃣ Compilar TypeScript

npx tsc


### 4️⃣ Rodar o projeto

npx live-server


---

## 📌 Observações importantes

- O backend deve estar rodando na porta **8080**
- Certifique-se que o **CORS está habilitado**
- O login atual é **simulado (sem JWT)**

---

## 🧪 Testes

- ✔ Testar login como admin  
- ✔ Testar cadastro de alunos  
- ✔ Testar exclusão de alunos  
- ✔ Testar lançamento de notas (professor)  
- ✔ Verificar chamadas no console do navegador  

---

## 🚧 Próximas melhorias

- 🔐 Autenticação real com JWT  
- 👨‍🎓 Tela do aluno completa  
- 📊 Exibição de boletim  
- 🎨 Melhorias de UI/UX  
- 📱 Responsividade  
- 🔄 Tratamento de erros  

---

## 💡 Sobre o projeto

Este frontend faz parte de um sistema **Full Stack**, com backend desenvolvido em **Spring Boot**.

---

## 👨‍💻 Autor

Desenvolvido por **Lucas Viana Souza**
