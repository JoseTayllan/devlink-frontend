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

# Frontend

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.3.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
