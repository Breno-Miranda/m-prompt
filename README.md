# 🚀 Prompt Builder - JSON Prompt Engineering

> Ferramenta gratuita para transformar linguagem natural em prompts JSON otimizados. Economize até 50% em tokens com estruturas semânticas densas.

![JSON Prompt Engineering](https://img.shields.io/badge/JSON-Prompt%20Engineering-6366f1?style=for-the-badge&logo=json&logoColor=white)
![Token Savings](https://img.shields.io/badge/Economia-Até%2050%25%20Tokens-10b981?style=for-the-badge)
![MIT License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

## 🌐 Live Demo

**[prompt.brenossan.com.br](https://prompt.brenossan.com.br)** *(em breve)*

## ✨ Features

### 🎯 Core Features
- **Conversão Texto → JSON** - Transforme prompts em linguagem natural para JSON estruturado
- **Auto-Detect** - Detecção automática de intenção (debug, generate, review, etc.)
- **Perfis de Persona** - 6 perfis pré-definidos (DevOps, Full-Stack, Copywriter, etc.)
- **Estimativa de Tokens** - Comparativo em tempo real entre texto e JSON

### 📊 Economia de Tokens

| Abordagem | Exemplo | Tokens Estimados |
|-----------|---------|------------------|
| **Conversacional** | "Olá, atue como um engenheiro DevOps sênior..." | ~45 tokens |
| **JSON Minificado** | `{"role":"DevOps","task":"debug","out":["code","cause"]}` | ~20 tokens |

> **Ganho:** Redução de **mais de 50%** no uso de tokens mantendo a clareza semântica.

### 🎨 Interface Premium
- **Dark Theme Moderno** - Design elegante com glassmorphism
- **Animações Suaves** - Transições e micro-interações fluidas
- **100% Responsivo** - Mobile-first design
- **Tabs de Output** - System Prompt, User Prompt, Payload Completo, Snippets

## 📁 Estrutura do Projeto

```
m-prompt/
├── index.html                      # Entry point
├── src/
│   ├── assets/
│   │   └── css/
│   │       └── prompt-builder.css  # Estilos do builder
│   ├── components/
│   │   ├── header.html
│   │   └── footer.html
│   ├── pages/
│   │   └── home.html               # Prompt Builder (página principal)
│   ├── services/
│   │   └── prompt-engine.js        # ⭐ Core Engine
│   └── core/
│       ├── core.js                 # SPA Framework
│       └── skeleton.js             # Loading states
└── README.md
```

## 🚀 Quick Start

### Rodar Localmente

```bash
# Clone o repositório
git clone https://github.com/Breno-Miranda/prompt-builder.git

# Entre na pasta
cd prompt-builder

# Inicie um servidor local
npx serve

# Ou use Python
python -m http.server 3000
```

Acesse: **http://localhost:3000**

## 🛠️ PromptEngine API

### Uso Básico

```javascript
// Criar payload completo
const payload = promptEngine.createPayload({
  profile: 'devops',
  taskType: 'debug',
  target: 'pipeline.yaml',
  goal: 'reduzir tempo de build',
  context: {
    input: 'stages:\n  - build\n  - test',
    environment: 'staging'
  }
});

console.log(promptEngine.minify(payload));
```

### Conversão de Texto Natural

```javascript
// Auto-detectar intenção e converter para JSON
const jsonPrompt = promptEngine.textToJson(
  "Preciso debugar este código YAML que está dando timeout no CI/CD",
  { autoDetect: true }
);
```

### Comparar Economia de Tokens

```javascript
const comparison = promptEngine.compareTokenSavings(
  "Olá, atue como um engenheiro DevOps sênior...",
  jsonPayload
);

console.log(comparison.savings.percentage); // "~50%"
```

### Gerar Snippets para APIs

```javascript
// JavaScript, Python ou cURL
const snippet = promptEngine.generateSnippet(payload, 'python');
```

## 📦 Perfis Disponíveis

| Perfil | Descrição | Capabilities |
|--------|-----------|--------------|
| `fullstack` | Senior Full-Stack Developer | React, Node.js, TypeScript, PostgreSQL |
| `devops` | Senior DevOps Engineer | Kubernetes, AWS, Terraform, Docker |
| `copywriter` | Senior Copywriter | SEO, Persuasion, Social Media |
| `analyst` | Data Analyst | SQL, Python, Statistics, BI |
| `pm` | Product Manager | Roadmapping, User Research, Agile |
| `ux` | UX Designer | User Research, Prototyping, Accessibility |

## 🎯 Templates de Tarefas

| Task | Ação | Output Schema |
|------|------|---------------|
| `generate` | Gerar código | `code`, `explanation`, `dependencies` |
| `debug` | Debugar | `root_cause`, `suggested_fix`, `confidence_score` |
| `review` | Code review | `issues`, `suggestions`, `score` |
| `explain` | Explicar | `summary`, `details`, `examples` |
| `optimize` | Otimizar | `optimized_code`, `improvements`, `performance_gain` |
| `content` | Criar conteúdo | `title`, `content`, `tags`, `call_to_action` |
| `analyze` | Analisar dados | `findings`, `insights`, `recommendations` |

## 🔧 Filosofia: Por que JSON?

1. **Densidade Semântica** - Maior significado por token
2. **Atenção Estruturada** - O modelo entende claramente contexto vs instrução
3. **Facilidade de Parsing** - Respostas prontas para uso programático
4. **Schema Enforcement** - Força respostas no formato esperado

### Exemplo de Estrutura

```json
{
  "system": {
    "profile": {
      "role": "Senior_DevOps_Engineer",
      "capabilities": ["Kubernetes", "AWS", "Terraform"],
      "tone": { "style": "technical", "conciseness": "high" }
    }
  },
  "user": {
    "task": {
      "action": "debug",
      "target": "pipeline.yaml",
      "goal": "reduce_build_time"
    },
    "context": {
      "environment": "staging",
      "input_data": "<code>"
    },
    "output_format": {
      "type": "json",
      "schema": ["root_cause", "suggested_fix", "confidence_score"]
    }
  }
}
```

## 🚀 Deploy

### Vercel / Netlify
```bash
# Conectar repositório GitHub
# Deploy automático a cada push
```

### GitHub Pages
```bash
# Settings > Pages > Source: main branch
```

## 📄 Licença

MIT License - Use, modifique e distribua livremente.

---

<p align="center">
  <b>Desenvolvido com ☕ e 💜 por <a href="https://brenossan.com.br">Breno Miranda</a></b>
</p>

<p align="center">
  <a href="https://prompt.brenossan.com.br">Demo</a> •
  <a href="https://github.com/Breno-Miranda/prompt-builder">GitHub</a> •
  <a href="https://linkedin.com/in/breno-miranda-7047b161">LinkedIn</a>
</p>
