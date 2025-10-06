# DevLink Frontend

## 📌 Descrição do Projeto
O **DevLink Frontend** é a interface do usuário do sistema **DevLink**, responsável por permitir cadastro, login, gerenciamento de skills e projetos, geração de portfólio e currículos.  
Este frontend foi desenvolvido em **Angular 17 (standalone)** e integra-se com o backend em **FastAPI**.

---

## 🛠️ Tecnologias Utilizadas
- **Angular 17+** (standalone components)
- **TypeScript**
- **SCSS**
- **Angular Router**
- **Angular HttpClient**
- **JWT Authentication (simulação + interceptor pronto)**
- **LocalStorage** (armazenamento de sessão)
- **Responsividade (Mobile First)**

---

## 📂 Estrutura de Pastas

```
frontend/
 ├── src/
 │   ├── app/
 │   │   ├── app.ts                # Root component
 │   │   ├── app.html              # Root template com <router-outlet>
 │   │   ├── app.scss              # Estilos globais
 │   │   ├── app.routes.ts         # Configuração das rotas
 │   │   ├── layout/               # Layout global (header responsivo)
 │   │   ├── pages/                # Páginas principais
 │   │   │   ├── login/            # Login
 │   │   │   ├── register/         # Registro
 │   │   │   ├── dashboard/        # Dashboard
 │   │   │   ├── portfolio/        # Portfólio
 │   │   │   ├── skills/           # Skills (CRUD)
 │   │   │   ├── projects/         # Projetos (CRUD)
 │   │   │   └── settings/         # Configurações de usuário
 │   │   └── services/             # Serviços (Auth, Skills, Guards, Interceptor)
 │   └── main.ts                   # Bootstrap da aplicação
 └── angular.json / package.json    # Configuração do Angular/NPM
```

---

## 🌐 Rotas do Sistema

- **Públicas:**
  - `/login` → Tela de Login
  - `/register` → Tela de Registro

- **Protegidas (AuthGuard):**
  - `/dashboard` → Resumo do sistema
  - `/portfolio` → Portfólio do usuário
  - `/skills` → CRUD de skills
  - `/projects` → CRUD de projetos
  - `/settings` → Configurações da conta

- **Fallback:**
  - `**` → Redireciona para `/dashboard`

---

## 🔒 Padrões de Segurança
- **AuthGuard**: protege rotas privadas, redirecionando para login se o usuário não estiver autenticado.  
- **JWT Interceptor**: adiciona automaticamente `Authorization: Bearer <token>` em cada requisição HTTP.  
- **LocalStorage**: armazena token de sessão do usuário.  
- **Logout**: limpa o token e redireciona para login.  

> ⚠️ Obs.: No momento, o login é simulado com usuário de teste:  
> - Email: `teste@devlink.com`  
> - Senha: `123456`

---

## 📐 Metodologia
- **Componentes Standalone**: cada página é independente, com HTML, SCSS e lógica TypeScript próprios.  
- **Responsividade Mobile First**: SCSS preparado para telas menores primeiro, depois ajustes para desktop.  
- **Separation of Concerns**: Services cuidam das regras de negócio, Components cuidam da exibição.  
- **Guards & Interceptors**: aplicados globalmente para segurança e autenticação.  

---

## ▶️ Como Rodar o Projeto Localmente

### 1. Clonar o repositório
```bash
git clone https://github.com/seu-usuario/devlink-frontend.git
cd devlink-frontend
```

### 2. Instalar dependências
```bash
npm install
```

### 3. Rodar ambiente de desenvolvimento
```bash
ng serve -o
```
O projeto abrirá em [http://localhost:4200](http://localhost:4200).

### 4. Build para produção
```bash
ng build --configuration production
```

Os arquivos finais estarão na pasta `dist/`.

---

## 🚀 Próximos Passos
- Conectar com backend FastAPI real.  
- Implementar CRUD real de skills e projetos.  
- Adicionar feedback visual (toasts, loading spinners).  
- Melhorar design com Angular Material ou Tailwind.

---

## ✨ Autor & Contato
Projeto desenvolvido como parte do sistema **DevLink**.  
📧 Contato: seuemail@dominio.com  
🌐 Portfólio: [seu-site.com](https://seu-site.com)
