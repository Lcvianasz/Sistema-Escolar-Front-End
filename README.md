🎨 Sistema Escolar - Frontend

Frontend de um sistema escolar desenvolvido com HTML, CSS e TypeScript, consumindo uma API REST construída com Spring Boot.

🚀 Tecnologias utilizadas
🌐 HTML5
🎨 CSS3
🟦 TypeScript
🔗 Fetch API
⚡ Live Server
📁 Estrutura do projeto
frontend/
├── html/
├── css/
├── src/       (TypeScript)
├── dist/      (JavaScript compilado)
🧠 Arquitetura

O frontend consome uma API REST seguindo o padrão:

Frontend → API (Spring Boot) → Banco de Dados
⚙️ Funcionalidades
🔐 Login
✅ Autenticação simulada
✅ Armazenamento no localStorage
✅ Controle de acesso por perfil (ADMIN)
👨‍💼 Painel Admin
✅ Listagem de alunos
✅ Cadastro de alunos
✅ Exclusão de alunos
✅ Logout
👨‍🎓 Área do Aluno (em desenvolvimento)
🔄 Visualização de disciplinas
🔄 Visualização de notas
🔄 Status (Aprovado/Reprovado)
🔗 Integração com API

A aplicação consome o backend em:

http://localhost:8080
▶️ Como executar o projeto
1️⃣ Instalar dependências (se houver)
npm install
2️⃣ Compilar TypeScript
npx tsc
3️⃣ Rodar o servidor
npx live-server

📌 Observações importantes
O backend deve estar rodando na porta 8080
Certifique-se que o CORS está habilitado
O login atual é simulado (sem JWT)

🧪 Testes

Teste login como admin
Teste cadastro de alunos
Teste exclusão
Verifique chamadas no console do navegador

🚧 Próximas melhorias
🔐 Integração com autenticação real (JWT)
👨‍🎓 Tela do aluno completa
📊 Exibição de boletim
🎨 Melhorias de UI/UX
📱 Responsividade
🔄 Tratamento de erros
💡 Observação

Este frontend faz parte de um sistema Full Stack, com backend disponível separadamente.
