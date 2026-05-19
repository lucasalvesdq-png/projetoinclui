# Inclui.AI 🧠✨

**Inclui.AI** é uma plataforma focada em educação inclusiva que utiliza Inteligência Artificial para adaptar materiais didáticos de acordo com as necessidades específicas de cada aluno.

A ferramenta permite que professores e educadores transformem textos complexos ou imagens em conteúdos acessíveis para alunos com diferentes perfis, como TDAH, Autismo, Baixa Visão, Dislexia, entre outros.

## 🚀 Funcionalidades Principais

- **Adaptação Inteligente**: Transformação de conteúdos para múltiplos perfis pedagógicos.
- **Upload Multifórmato**: Suporte para PDF, PNG, JPG e JPEG (até 10MB).
- **Limites de Uso**: Gestão de uso gratuito para garantir sustentabilidade.
- **Histórico Completo**: Acesso rápido a todas as transformações realizadas.
- **Segurança Avançada**: Proteção de dados via Supabase RLS e processamento de IA em servidor seguro.
- **Interface Polida**: Design moderno, responsivo e focado em acessibilidade.

## 🛠️ Stack Tecnológica

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS.
- **Backend**: Node.js (Express), Gemini AI SDK.
- **Banco de Dados & Auth**: Supabase (PostgreSQL + Auth + Storage).
- **Animações**: Framer Motion (motion/react).
- **Ícones**: Lucide React.

## 📁 Estrutura do Projeto

```text
├── src/
│   ├── components/       # Componentes reutilizáveis (Navbar, Sidebar, UploadBox)
│   ├── contexts/         # Contextos (AuthContext)
│   ├── lib/              # Utilitários e instâncias de clientes (Supabase, Storage)
│   ├── pages/            # Páginas da aplicação (Dashboard, NewTransformation, Login)
│   └── App.tsx           # Roteamento e estrutura principal
├── server.ts             # Servidor Express (Proxy seguro para o Gemini e validações)
├── .env.example          # Modelo de variáveis de ambiente
└── metadata.json         # Configurações de metadados da plataforma AI Studio
```

## 🔐 Segurança e Boas Práticas

1. **Proxy de IA**: A `GEMINI_API_KEY` nunca é exposta ao cliente. Todas as chamadas para a IA são feitas através de um endpoint backend (`/api/transform`) que valida a sessão do usuário.
2. **Validação de Token**: O servidor verifica o JWT do Supabase em cada requisição crítica.
3. **RLS (Row Level Security)**: Cada usuário pode ver e modificar apenas seus próprios dados diretamente no Supabase.
4. **Sanitização de Uploads**: Limites estritos de tamanho e tipo configurados tanto no frontend quanto no backend/storage.

## ⚙️ Configuração

Para rodar o projeto corretamente, você precisará configurar as seguintes variáveis de ambiente no seu provedor ou arquivo `.env`:

```env
GEMINI_API_KEY=sua_chave_do_google_ai_studio
VITE_SUPABASE_URL=seu_projeto_supabase_url
VITE_SUPABASE_ANON_KEY=sua_chave_anonima_supabase
SUPABASE_SERVICE_ROLE_KEY=sua_service_role_para_backend_seguro
```

## 📝 Banco de Dados (SQL Sugerido)

A aplicação utiliza as seguintes tabelas no Supabase:

- `transformations`: Armazena o conteúdo original e o resultado adaptado pela IA.
- `usage_limits`: Controla a quantidade de adaptações que cada usuário pode fazer por dia.
- `uploaded_files`: Metadados dos arquivos enviados para o Storage.

---

Desenvolvido para transformar a educação através da Inteligência Artificial. 🌟
