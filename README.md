<<<<<<< HEAD
# 💻 DevLink Frontend – Angular

O **DevLink Frontend** é a interface moderna da plataforma **DevLink**, desenvolvida com **Angular 17+**, que permite ao usuário criar e gerenciar seu **portfólio profissional de desenvolvedor**.

Integra-se totalmente ao backend em **FastAPI**, permitindo registro, login, atualização de perfil, adição de skills e projetos, geração de currículo em PDF e publicação de portfólio online.

---

## 🚀 Tecnologias Utilizadas

- **Angular 17+**
- **TypeScript**
- **RxJS**
- **Angular Router**
- **Angular HttpClient**
- **SCSS**
- **Interceptors (JWT Auth)**
- **FormsModule / Two-Way Binding**
- **Componentes Standalone**
- **API REST (integração com FastAPI)**

---

## 📁 Estrutura Principal

```text
src/
├── app/
│   ├── app.routes.ts           # Definição das rotas
│   ├── app.ts                  # Componente principal
│   ├── services/
│   │   ├── auth.service.ts         # Login, registro, token JWT
│   │   ├── auth.interceptor.ts     # Injeta o token JWT nas requisições
│   │   ├── user.service.ts         # Perfil do usuário (dados, foto, bio, cargo)
│   │   ├── skills.service.ts       # CRUD de skills
│   │   └── projects.service.ts     # CRUD de projetos
│   ├── pages/
│   │   ├── login/                  # Tela de login
│   │   ├── register/               # Tela de registro
│   │   ├── dashboard/              # Painel do usuário
│   │   ├── skills/                 # Gerenciamento de skills
│   │   ├── projects/               # Gerenciamento de projetos
│   │   ├── portfolio/              # Visualização e PDF do portfólio
│   │   └── settings/               # Edição de perfil (foto, bio, role)
│   └── assets/                 # Ícones, imagens e estilos globais
├── index.html
└── main.ts
=======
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
>>>>>>> 6998319fdd7c8a19409f0e270ee0b05903a5b6b9
```

---

<<<<<<< HEAD
## ⚙️ Configuração do Ambiente

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/seuusuario/devlink-frontend.git
cd devlink-frontend
```

### 2️⃣ Instalar dependências

=======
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
>>>>>>> 6998319fdd7c8a19409f0e270ee0b05903a5b6b9
```bash
npm install
```

<<<<<<< HEAD
### 3️⃣ Rodar o servidor local

```bash
ng serve -o
```

A aplicação abrirá automaticamente em [http://localhost:4200](http://localhost:4200)

---

## 🔗 Integração com o Backend

A aplicação se comunica com o DevLink Backend (FastAPI) em:  
`http://127.0.0.1:8000`

### Principais endpoints usados

| Funcionalidade      | Método         | Endpoint                       |
|---------------------|---------------|--------------------------------|
| Registro           | POST          | `/auth/register`               |
| Login              | POST          | `/auth/login`                  |
| Perfil             | GET / PUT     | `/users/update`                |
| Skills             | GET / POST / DELETE | `/skills`                |
| Projetos           | GET / POST / DELETE | `/projects`              |
| Portfólio PDF      | GET           | `/portfolio/pdf`               |
| Portfólio HTML     | GET           | `/portfolio/html`              |
| Tornar Público     | POST          | `/portfolio/public/toggle`     |
| Visualizar Público | GET           | `/portfolio/public/{id}`       |

---

## 🧭 Navegação e Funcionalidades

| Página             | Descrição                                         |
|--------------------|--------------------------------------------------|
| Login              | Autenticação JWT                                 |
| Register           | Registro de novo usuário                         |
| Dashboard          | Resumo de skills, projetos e acesso rápido       |
| Settings           | Atualização de nome, bio, cargo e foto           |
| Skills             | CRUD completo de habilidades                     |
| Projects           | CRUD de projetos pessoais                        |
| Portfolio          | Gera currículo PDF e exibe portfólio             |
| Portfolio Público  | Link compartilhável para recrutadores            |

---

## 🔒 Segurança

- O AuthInterceptor injeta automaticamente o token JWT em todas as requisições autenticadas.
- Tokens são armazenados de forma segura no localStorage.
- Rotas protegidas exigem autenticação.

---

## 📄 Geração de PDF e Portfólio Online

- O botão **📄 Gerar Currículo PDF** envia requisição ao backend e baixa o PDF com:
    - Nome, cargo e bio
    - Foto de perfil
    - Skills e projetos
    - Link público do portfólio (se ativado)
- O botão **🌍 Tornar Público** ativa o link:  
    `http://127.0.0.1:8000/portfolio/public/{id}`  
    permitindo compartilhar o portfólio online com recrutadores.

---

## 🎨 Design e UX

- Layout responsivo com SCSS modular
- Botões e cards padronizados
- Feedbacks visuais para ações (alertas e carregamento)
- Interface inspirada em dashboards modernos e limpos

---

## 🧰 Ferramentas de Desenvolvimento

| Ferramenta     | Uso                                 |
|----------------|-------------------------------------|
| Angular CLI    | Criação e build do projeto          |
| RxJS           | Manipulação reativa de dados        |
| HttpClient     | Comunicação com o backend           |
| FormsModule    | Formulários e validação             |
| RouterModule   | Navegação entre páginas             |
| Interceptors   | Segurança e JWT                     |
| SCSS           | Estilização moderna e componentizada|

---

## 🧱 Build de Produção

Gerar build otimizada:

=======
### 3. Rodar ambiente de desenvolvimento
```bash
ng serve -o
```
O projeto abrirá em [http://localhost:4200](http://localhost:4200).

### 4. Build para produção
>>>>>>> 6998319fdd7c8a19409f0e270ee0b05903a5b6b9
```bash
ng build --configuration production
```

<<<<<<< HEAD
Os arquivos serão gerados em:  
`dist/devlink-frontend/`

---

## 🧪 Testes

- **Unitários:**  
    ```bash
    ng test
    ```
- **End-to-End (e2e):**  
    ```bash
    ng e2e
    ```

---

## 🚧 Próximos Passos

- Criar URL amigável do portfólio (`/u/joaosilva`)
- Permitir temas personalizados do portfólio (dark, minimalista etc.)
- Adicionar estatísticas de visualização
- Melhorar experiência mobile (PWA)
- Deploy na Vercel / Netlify
- Integração com CI/CD e GitHub Actions
- Adicionar notificações e feedbacks inteligentes

---

## 🧑‍💻 Autor

**José Tayllan Pinto Almeida**  
Desenvolvedor em evolução 🚀 | Construindo o portfólio DevLink com FastAPI + Angular

- [LinkedIn](https://www.linkedin.com/in/josé-tayllan-241a65298)
- [GitHub](https://github.com/JoseTayllan)
- [Portfólio](https://portfolio-hub-silk.vercel.app/)

---

## 🏁 Licença

Este projeto está sob a licença MIT — sinta-se livre para usar e adaptar.

---
=======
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
>>>>>>> 6998319fdd7c8a19409f0e270ee0b05903a5b6b9

# Frontend

Este projeto foi gerado usando [Angular CLI](https://github.com/angular/angular-cli) versão 20.3.3.

## Development server

Para iniciar o servidor local de desenvolvimento, execute:

```bash
ng serve
```

Após iniciar, acesse [http://localhost:4200/](http://localhost:4200/). A aplicação recarrega automaticamente ao modificar os arquivos fonte.

## Code scaffolding

Angular CLI inclui ferramentas poderosas de scaffolding. Para gerar um novo componente, execute:

```bash
ng generate component component-name
```

Para uma lista completa de schematics disponíveis (como `components`, `directives` ou `pipes`):

```bash
ng generate --help
```

## Building

Para compilar o projeto:

```bash
ng build
```

Os artefatos serão gerados em `dist/`. O build de produção otimiza a aplicação para performance e velocidade.

## Running unit tests

Para executar testes unitários com [Karma](https://karma-runner.github.io):

```bash
ng test
```

## Running end-to-end tests

Para testes end-to-end (e2e):

```bash
ng e2e
```

Angular CLI não inclui framework e2e por padrão. Escolha o que melhor se adequa às suas necessidades.

## Additional Resources

Para mais informações sobre Angular CLI, consulte a [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli).

