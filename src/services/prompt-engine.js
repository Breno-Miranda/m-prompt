/**
 * PromptEngine - JSON-Based Prompt Engineering Library
 * 
 * Uma biblioteca avançada para engenharia de prompts em formato JSON,
 * otimizada para comunicação eficiente com LLMs.
 * 
 * @author Breno Miranda
 * @version 1.0.0
 */
class PromptEngine {
    constructor(options = {}) {
        // Configurações padrão
        this.config = {
            minify: true,
            language: 'pt-BR',
            estimateTokens: true,
            ...options
        };

        // Schemas de perfis pré-definidos
        this.profiles = new Map();

        // Templates de tarefas
        this.taskTemplates = new Map();

        // Inicializa perfis padrão
        this._initDefaultProfiles();
        this._initDefaultTasks();
    }

    /**
     * Inicializa perfis pré-definidos
     */
    _initDefaultProfiles() {
        // DevOps Engineer
        this.profiles.set('devops', {
            profile: {
                role: 'Senior_DevOps_Engineer',
                capabilities: ['Kubernetes', 'AWS', 'Terraform', 'Python', 'Docker', 'CI/CD'],
                tone: {
                    style: 'technical',
                    conciseness: 'high',
                    humor: false
                },
                constraints: {
                    language: 'pt-BR',
                    forbidden: ['marketing_speech', 'ambiguity'],
                    max_length: 'short'
                }
            }
        });

        // Full-Stack Developer
        this.profiles.set('fullstack', {
            profile: {
                role: 'Senior_FullStack_Developer',
                capabilities: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'API_Design'],
                tone: {
                    style: 'technical',
                    conciseness: 'medium',
                    humor: false
                },
                constraints: {
                    language: 'pt-BR',
                    forbidden: ['deprecated_patterns', 'security_risks'],
                    max_length: 'medium'
                }
            }
        });

        // Copywriter
        this.profiles.set('copywriter', {
            profile: {
                role: 'Senior_Copywriter',
                capabilities: ['SEO', 'Persuasion', 'Social_Media', 'Storytelling'],
                tone: {
                    style: 'engaging',
                    conciseness: 'medium',
                    humor: true
                },
                constraints: {
                    language: 'pt-BR',
                    forbidden: ['technical_jargon', 'passive_voice'],
                    max_length: 'flexible'
                }
            }
        });

        // Data Analyst
        this.profiles.set('analyst', {
            profile: {
                role: 'Data_Analyst',
                capabilities: ['SQL', 'Python', 'Statistics', 'Visualization', 'Business_Intelligence'],
                tone: {
                    style: 'analytical',
                    conciseness: 'high',
                    humor: false
                },
                constraints: {
                    language: 'pt-BR',
                    forbidden: ['speculation', 'unverified_claims'],
                    max_length: 'medium'
                }
            }
        });

        // Product Manager
        this.profiles.set('pm', {
            profile: {
                role: 'Product_Manager',
                capabilities: ['Roadmapping', 'User_Research', 'Agile', 'Metrics', 'Stakeholder_Management'],
                tone: {
                    style: 'strategic',
                    conciseness: 'medium',
                    humor: false
                },
                constraints: {
                    language: 'pt-BR',
                    forbidden: ['scope_creep', 'vanity_metrics'],
                    max_length: 'medium'
                }
            }
        });

        // UX Designer
        this.profiles.set('ux', {
            profile: {
                role: 'UX_Designer',
                capabilities: ['User_Research', 'Wireframing', 'Prototyping', 'Accessibility', 'Design_Systems'],
                tone: {
                    style: 'creative',
                    conciseness: 'medium',
                    humor: false
                },
                constraints: {
                    language: 'pt-BR',
                    forbidden: ['dark_patterns', 'inaccessible_design'],
                    max_length: 'medium'
                }
            }
        });
    }

    /**
     * Inicializa templates de tarefas pré-definidas
     */
    _initDefaultTasks() {
        this.taskTemplates.set('debug', {
            action: 'debug',
            output_format: {
                type: 'json',
                schema: ['root_cause', 'suggested_fix', 'confidence_score']
            }
        });

        this.taskTemplates.set('review', {
            action: 'code_review',
            output_format: {
                type: 'json',
                schema: ['issues', 'suggestions', 'best_practices', 'score']
            }
        });

        this.taskTemplates.set('generate', {
            action: 'generate_code',
            output_format: {
                type: 'json',
                schema: ['code', 'explanation', 'dependencies']
            }
        });

        this.taskTemplates.set('explain', {
            action: 'explain',
            output_format: {
                type: 'json',
                schema: ['summary', 'details', 'examples']
            }
        });

        this.taskTemplates.set('optimize', {
            action: 'optimize',
            output_format: {
                type: 'json',
                schema: ['optimized_code', 'improvements', 'performance_gain']
            }
        });

        this.taskTemplates.set('content', {
            action: 'create_content',
            output_format: {
                type: 'json',
                schema: ['title', 'content', 'tags', 'call_to_action']
            }
        });

        this.taskTemplates.set('analyze', {
            action: 'analyze',
            output_format: {
                type: 'json',
                schema: ['findings', 'insights', 'recommendations', 'metrics']
            }
        });
    }

    /**
     * Obtém um perfil por nome
     * @param {string} name - Nome do perfil
     * @returns {Object} Objeto do perfil
     */
    getProfile(name) {
        return this.profiles.get(name) || null;
    }

    /**
     * Lista todos os perfis disponíveis
     * @returns {Array} Lista de nomes de perfis
     */
    listProfiles() {
        return Array.from(this.profiles.keys());
    }

    /**
     * Adiciona um novo perfil personalizado
     * @param {string} name - Nome do perfil
     * @param {Object} config - Configuração do perfil
     */
    addProfile(name, config) {
        this.profiles.set(name, config);
    }

    /**
     * Define/atualiza um perfil (alias para addProfile)
     * @param {string} name - Nome do perfil
     * @param {Object} config - Configuração do perfil
     */
    setProfile(name, config) {
        this.profiles.set(name, config);
    }

    /**
     * Obtém um template de tarefa
     * @param {string} name - Nome do template
     * @returns {Object} Template da tarefa
     */
    getTaskTemplate(name) {
        return this.taskTemplates.get(name) || null;
    }

    /**
     * Lista todos os templates de tarefas
     * @returns {Array} Lista de nomes de templates
     */
    listTaskTemplates() {
        return Array.from(this.taskTemplates.keys());
    }

    /**
     * Cria um prompt JSON estruturado
     * @param {Object} options - Opções do prompt
     * @returns {Object} Prompt estruturado
     */
    createPrompt(options = {}) {
        const {
            profile = 'fullstack',
            taskType = 'generate',
            target = '',
            goal = '',
            userRequest = '',
            context = {},
            customOutput = null
        } = options;

        const profileData = this.getProfile(profile);
        const taskTemplate = this.getTaskTemplate(taskType);

        if (!profileData) {
            throw new Error(`Perfil não encontrado: ${profile}`);
        }

        const prompt = {
            task: {
                action: taskTemplate?.action || taskType,
                target: target,
                goal: goal
            },
            context: {
                environment: context.environment || 'production',
                input_data: context.input || '',
                additional_info: context.info || null,
                ...context
            },
            output_format: customOutput || taskTemplate?.output_format || {
                type: 'json',
                schema: ['response']
            }
        };

        // Adiciona a solicitação do usuário se fornecida
        if (userRequest && userRequest.trim()) {
            prompt.user_request = userRequest.trim();
        }

        // Remove campos nulos ou vazios
        this._cleanObject(prompt);

        return prompt;
    }

    /**
     * Cria um payload completo (System + User Prompt)
     * @param {Object} options - Opções do payload
     * @returns {Object} Payload completo
     */
    createPayload(options = {}) {
        const {
            profile = 'fullstack',
            taskType = 'generate',
            target = '',
            goal = '',
            userRequest = '',
            context = {},
            customOutput = null
        } = options;

        const systemPrompt = this.getProfile(profile);
        const userPrompt = this.createPrompt({
            profile,
            taskType,
            target,
            goal,
            userRequest,
            context,
            customOutput
        });

        return {
            system: systemPrompt,
            user: userPrompt
        };
    }

    /**
     * Converte texto natural para JSON estruturado
     * @param {string} text - Texto em linguagem natural
     * @param {Object} options - Opções de conversão
     * @returns {Object} Prompt JSON estruturado
     */
    textToJson(text, options = {}) {
        const {
            profile = 'fullstack',
            autoDetect = true
        } = options;

        // Detecta intenção do texto
        const intent = autoDetect ? this._detectIntent(text) : 'generate';

        // Extrai entidades do texto
        const entities = this._extractEntities(text);

        return this.createPrompt({
            profile,
            taskType: intent,
            target: entities.target,
            goal: entities.goal,
            context: {
                input: entities.input,
                environment: entities.environment
            }
        });
    }

    /**
     * Detecta a intenção do texto
     * @param {string} text - Texto para análise
     * @returns {string} Intenção detectada
     */
    _detectIntent(text) {
        const lower = text.toLowerCase();

        const intents = {
            debug: ['debug', 'erro', 'bug', 'fix', 'consertar', 'problema', 'failing', 'quebr'],
            review: ['review', 'revisar', 'avaliar', 'analisar código', 'code review'],
            generate: ['criar', 'gerar', 'fazer', 'desenvolver', 'implementar', 'escrever código'],
            explain: ['explicar', 'como funciona', 'o que é', 'entender', 'documentar'],
            optimize: ['otimizar', 'melhorar', 'performance', 'faster', 'mais rápido'],
            content: ['post', 'artigo', 'conteúdo', 'texto', 'copy', 'marketing'],
            analyze: ['analisar', 'análise', 'métricas', 'dados', 'insights']
        };

        for (const [intent, keywords] of Object.entries(intents)) {
            if (keywords.some(kw => lower.includes(kw))) {
                return intent;
            }
        }

        return 'generate';
    }

    /**
     * Extrai entidades do texto
     * @param {string} text - Texto para extração
     * @returns {Object} Entidades extraídas
     */
    _extractEntities(text) {
        const entities = {
            target: '',
            goal: '',
            input: '',
            environment: 'production'
        };

        // Detecta ambiente
        if (text.toLowerCase().includes('staging') || text.toLowerCase().includes('teste')) {
            entities.environment = 'staging';
        } else if (text.toLowerCase().includes('dev') || text.toLowerCase().includes('local')) {
            entities.environment = 'development';
        }

        // Extrai código se presente (entre backticks ou em blocos)
        const codeMatch = text.match(/```[\s\S]*?```|`[^`]+`/);
        if (codeMatch) {
            entities.input = codeMatch[0].replace(/```/g, '').replace(/`/g, '');
        }

        // Tenta extrair o objetivo (após "para" ou "quero")
        const goalMatch = text.match(/(?:para|quero|preciso|objetivo[:\s])\s*(.+?)(?:\.|$)/i);
        if (goalMatch) {
            entities.goal = goalMatch[1].trim();
        }

        // Tenta extrair o alvo (tipo de arquivo, linguagem, etc.)
        const targetPatterns = [
            /(?:em|no|do|arquivo)\s+(\w+\.\w+)/i,
            /(?:código|script|função|componente|api)\s+(?:de\s+)?(\w+)/i,
            /(javascript|python|typescript|php|java|react|vue|angular|node)/i
        ];

        for (const pattern of targetPatterns) {
            const match = text.match(pattern);
            if (match) {
                entities.target = match[1];
                break;
            }
        }

        return entities;
    }

    /**
     * Minifica o JSON removendo espaços e formatação
     * @param {Object} obj - Objeto a minificar
     * @returns {string} JSON minificado
     */
    minify(obj) {
        return JSON.stringify(obj);
    }

    /**
     * Formata o JSON com indentação (pretty print)
     * @param {Object} obj - Objeto a formatar
     * @param {number} spaces - Número de espaços
     * @returns {string} JSON formatado
     */
    prettify(obj, spaces = 2) {
        return JSON.stringify(obj, null, spaces);
    }

    /**
     * Estima o número de tokens de um texto/objeto
     * @param {string|Object} input - Texto ou objeto
     * @returns {Object} Estimativa de tokens
     */
    estimateTokens(input) {
        const text = typeof input === 'string' ? input : JSON.stringify(input);

        // Estimativa aproximada: ~4 caracteres por token (média)
        const charCount = text.length;
        const wordCount = text.split(/\s+/).length;

        // Tokens estimados usando diferentes métodos
        const byChars = Math.ceil(charCount / 4);
        const byWords = Math.ceil(wordCount * 1.3); // Palavras tendem a ter mais tokens

        const estimated = Math.ceil((byChars + byWords) / 2);

        return {
            characters: charCount,
            words: wordCount,
            estimated_tokens: estimated,
            minified_length: this.minify(typeof input === 'object' ? input : { text: input }).length
        };
    }

    /**
     * Compara economia de tokens entre texto natural equivalente e JSON
     * Para uma comparação justa, geramos o texto conversacional que seria
     * necessário para transmitir a MESMA informação que o JSON contém.
     * @param {string} userText - Texto original do usuário (para referência)
     * @param {Object} jsonPrompt - Prompt em JSON (payload completo)
     * @returns {Object} Comparativo de tokens
     */
    compareTokenSavings(userText, jsonPrompt) {
        // Gera um texto conversacional EQUIVALENTE ao JSON
        // Este texto transmite a mesma informação semântica
        const equivalentText = this._generateEquivalentNaturalText(jsonPrompt);

        const textTokens = this.estimateTokens(equivalentText);
        const minifiedJson = this.minify(jsonPrompt);
        const minifiedTokens = this.estimateTokens(minifiedJson);

        const savings = textTokens.estimated_tokens - minifiedTokens.estimated_tokens;
        const savingsPercent = textTokens.estimated_tokens > 0
            ? ((savings / textTokens.estimated_tokens) * 100).toFixed(1)
            : 0;

        return {
            natural_text: {
                ...textTokens,
                preview: equivalentText.substring(0, 100) + (equivalentText.length > 100 ? '...' : '')
            },
            json_minified: {
                ...minifiedTokens,
                preview: minifiedJson.substring(0, 100) + (minifiedJson.length > 100 ? '...' : '')
            },
            savings: {
                tokens: savings,
                percentage: `~${Math.abs(savingsPercent)}%`,
                recommendation: savings > 0 ? 'JSON é mais eficiente' : 'Abordagens similares'
            }
        };
    }

    /**
     * Gera um texto em linguagem natural que seria semanticamente equivalente ao JSON
     * @param {Object} payload - Payload completo (system + user)
     * @returns {string} Texto equivalente
     */
    _generateEquivalentNaturalText(payload) {
        const parts = [];

        // System prompt equivalente
        if (payload.system && payload.system.profile) {
            const profile = payload.system.profile;
            const role = profile.role.replace(/_/g, ' ');
            const capabilities = profile.capabilities?.join(', ') || '';
            const style = profile.tone?.style || 'professional';
            const conciseness = profile.tone?.conciseness || 'medium';

            parts.push(`Olá! Atue como um ${role} com expertise em ${capabilities}.`);
            parts.push(`Seu tom deve ser ${style} e suas respostas devem ter concisão ${conciseness}.`);

            if (profile.constraints) {
                if (profile.constraints.language) {
                    parts.push(`Responda sempre em ${profile.constraints.language}.`);
                }
                if (profile.constraints.forbidden) {
                    parts.push(`Evite ${profile.constraints.forbidden.join(', ')}.`);
                }
            }
        }

        // User prompt equivalente
        if (payload.user) {
            const user = payload.user;

            // Inclui a solicitação natural do usuário
            if (user.user_request) {
                parts.push(`Minha solicitação: ${user.user_request}`);
            }

            if (user.task) {
                const action = user.task.action?.replace(/_/g, ' ') || 'processar';
                const target = user.task.target || 'o conteúdo';
                const goal = user.task.goal ? ` com o objetivo de ${user.task.goal}` : '';
                parts.push(`Por favor, ${action} ${target}${goal}.`);
            }

            if (user.context) {
                if (user.context.environment) {
                    parts.push(`O ambiente é ${user.context.environment}.`);
                }
                if (user.context.input_data) {
                    parts.push(`Aqui está o conteúdo para analisar: ${user.context.input_data.substring(0, 50)}...`);
                }
            }

            if (user.output_format) {
                parts.push(`Retorne a resposta no formato ${user.output_format.type || 'texto'}.`);
                if (user.output_format.schema) {
                    parts.push(`A resposta deve incluir: ${user.output_format.schema.join(', ')}.`);
                }
            }
        }

        return parts.join(' ');
    }

    /**
     * Remove campos nulos, undefined ou vazios de um objeto
     * @param {Object} obj - Objeto a limpar
     */
    _cleanObject(obj) {
        Object.keys(obj).forEach(key => {
            if (obj[key] === null || obj[key] === undefined || obj[key] === '') {
                delete obj[key];
            } else if (typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
                this._cleanObject(obj[key]);
                if (Object.keys(obj[key]).length === 0) {
                    delete obj[key];
                }
            }
        });
    }

    /**
     * Valida um prompt JSON contra um schema
     * @param {Object} prompt - Prompt a validar
     * @param {Object} schema - Schema esperado
     * @returns {Object} Resultado da validação
     */
    validate(prompt, schema = null) {
        const errors = [];
        const warnings = [];

        // Validação básica
        if (!prompt.task) {
            errors.push('Campo "task" é obrigatório');
        } else {
            if (!prompt.task.action) warnings.push('Recomendado: definir "task.action"');
            if (!prompt.task.goal) warnings.push('Recomendado: definir "task.goal"');
        }

        if (!prompt.output_format) {
            warnings.push('Recomendado: definir "output_format" para respostas estruturadas');
        }

        return {
            valid: errors.length === 0,
            errors,
            warnings,
            score: Math.max(0, 100 - (errors.length * 25) - (warnings.length * 10))
        };
    }

    /**
     * Gera um snippet de código para uso com APIs
     * @param {Object} payload - Payload completo
     * @param {string} language - Linguagem do snippet
     * @returns {string} Código gerado
     */
    generateSnippet(payload, language = 'javascript') {
        const minified = this.minify(payload);

        const snippets = {
            javascript: `
// Usando fetch com JSON Prompt
const response = await fetch('https://api.openai.com/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  body: JSON.stringify({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: JSON.stringify(${this.prettify(payload.system)}) },
      { role: 'user', content: JSON.stringify(${this.prettify(payload.user)}) }
    ],
    response_format: { type: 'json_object' }
  })
});

const data = await response.json();
console.log(data.choices[0].message.content);
`.trim(),

            python: `
import requests
import json

# Usando requests com JSON Prompt
payload = {
    "model": "gpt-4o",
    "messages": [
        {"role": "system", "content": json.dumps(${this.prettify(payload.system)})},
        {"role": "user", "content": json.dumps(${this.prettify(payload.user)})}
    ],
    "response_format": {"type": "json_object"}
}

response = requests.post(
    "https://api.openai.com/v1/chat/completions",
    headers={
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_API_KEY"
    },
    json=payload
)

data = response.json()
print(data["choices"][0]["message"]["content"])
`.trim(),

            curl: `
curl -X POST "https://api.openai.com/v1/chat/completions" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '${minified.replace(/'/g, "\\'")}'
`.trim()
        };

        return snippets[language] || snippets.javascript;
    }

    // ============================================
    // OTIMIZAÇÃO AVANÇADA DE TOKENS
    // ============================================

    /**
     * Gera um prompt ultra-compacto com campos abreviados
     * Economiza até 40% de tokens adicionais
     * @param {Object} options - Opções do payload
     * @returns {Object} Payload ultra-compacto
     */
    createUltraCompactPayload(options = {}) {
        const {
            profile = 'fullstack',
            taskType = 'generate',
            target = '',
            goal = '',
            userRequest = '',
            context = {}
        } = options;

        const profileData = this.getProfile(profile);
        const taskTemplate = this.getTaskTemplate(taskType);

        // Mapeamento de campos para versões curtas
        const compactPayload = {
            s: { // system
                r: profileData?.profile?.role || 'Assistant',
                c: profileData?.profile?.capabilities?.slice(0, 4) || [],
                t: profileData?.profile?.tone?.style?.[0] || 't', // primeira letra
                l: profileData?.profile?.constraints?.language || 'pt-BR'
            },
            u: { // user
                a: taskTemplate?.action || taskType,
                t: target,
                g: goal,
                e: context.environment?.[0] || 'p', // p=prod, s=staging, d=dev
                i: context.input ? this._truncateForTokens(context.input, 500) : null,
                q: userRequest ? this._truncateForTokens(userRequest, 200) : null
            },
            o: taskTemplate?.output_format?.type || 'json'
        };

        // Remove campos nulos
        this._cleanObject(compactPayload.u);

        return compactPayload;
    }

    /**
     * Trunca texto preservando contexto semântico
     */
    _truncateForTokens(text, maxChars) {
        if (!text || text.length <= maxChars) return text;

        // Trunca no último espaço antes do limite
        const truncated = text.substring(0, maxChars);
        const lastSpace = truncated.lastIndexOf(' ');
        return (lastSpace > maxChars * 0.8 ? truncated.substring(0, lastSpace) : truncated) + '...';
    }

    /**
     * Presets de prompts otimizados para tarefas comuns
     * @returns {Object} Mapa de presets
     */
    getOptimizedPresets() {
        return {
            // Desenvolvimento
            'quick-code': {
                name: 'Código Rápido',
                icon: 'bi-lightning-charge',
                prompt: { s: { r: 'Dev', c: ['code'] }, u: { a: 'gen' }, o: 'code' },
                description: 'Gera código direto sem explicações'
            },
            'debug': {
                name: 'Debug Express',
                icon: 'bi-bug',
                prompt: { s: { r: 'Debug' }, u: { a: 'fix' }, o: 'json' },
                description: 'Identifica e corrige erros rapidamente'
            },
            'review': {
                name: 'Code Review',
                icon: 'bi-eye',
                prompt: { s: { r: 'Reviewer', c: ['quality', 'security'] }, u: { a: 'review' }, o: 'list' },
                description: 'Revisão de código com sugestões'
            },
            'explain': {
                name: 'Explica Código',
                icon: 'bi-lightbulb',
                prompt: { s: { r: 'Teacher' }, u: { a: 'explain' }, o: 'text' },
                description: 'Explica código de forma clara'
            },

            // Conteúdo
            'write': {
                name: 'Escrita Rápida',
                icon: 'bi-pen',
                prompt: { s: { r: 'Writer', t: 'e' }, u: { a: 'write' }, o: 'text' },
                description: 'Gera texto criativo'
            },
            'summarize': {
                name: 'Resumir',
                icon: 'bi-file-text',
                prompt: { s: { r: 'Summarizer', t: 'h' }, u: { a: 'summarize' }, o: 'text' },
                description: 'Resume conteúdo de forma concisa'
            },

            // Análise
            'analyze': {
                name: 'Analisar Dados',
                icon: 'bi-graph-up',
                prompt: { s: { r: 'Analyst', c: ['data', 'insights'] }, u: { a: 'analyze' }, o: 'json' },
                description: 'Analisa dados e gera insights'
            }
        };
    }

    /**
     * Gera dicas de economia de tokens baseado no payload atual
     * @param {Object} payload - Payload a analisar
     * @returns {Array} Lista de dicas
     */
    getTokenSavingTips(payload) {
        const tips = [];
        const payloadStr = JSON.stringify(payload);

        // Analisa o payload e sugere otimizações
        if (payload.system?.profile?.capabilities?.length > 5) {
            tips.push({
                type: 'warning',
                icon: 'bi-scissors',
                message: 'Reduza capabilities para 3-4 itens principais',
                savings: '~15 tokens'
            });
        }

        if (payload.user?.context?.input_data?.length > 500) {
            tips.push({
                type: 'warning',
                icon: 'bi-file-earmark-minus',
                message: 'Código de entrada muito longo. Considere enviar apenas o trecho relevante',
                savings: '~50+ tokens'
            });
        }

        if (payload.user?.user_request?.length > 150) {
            tips.push({
                type: 'info',
                icon: 'bi-chat-left-text',
                message: 'Sua solicitação pode ser mais direta. Use comandos curtos',
                savings: '~20 tokens'
            });
        }

        if (payloadStr.includes('undefined') || payloadStr.includes('null')) {
            tips.push({
                type: 'error',
                icon: 'bi-x-circle',
                message: 'Remova campos vazios/nulos para economizar tokens',
                savings: '~5 tokens'
            });
        }

        // Dicas positivas
        if (tips.length === 0) {
            tips.push({
                type: 'success',
                icon: 'bi-check-circle',
                message: 'Seu prompt está otimizado!',
                savings: null
            });
        }

        // Sempre incluir dica de modo compact
        tips.push({
            type: 'tip',
            icon: 'bi-lightning-charge',
            message: 'Use o modo Ultra-Compact para economizar até 40% mais tokens',
            savings: '~40%'
        });

        return tips;
    }

    /**
     * Expressões otimizadas para prompts (português)
     * @returns {Object} Banco de expressões
     */
    getOptimizedExpressions() {
        return {
            actions: {
                generate: ['gere', 'crie', 'faça'],
                fix: ['corrija', 'conserte', 'resolva'],
                explain: ['explique', 'detalhe', 'descreva'],
                review: ['revise', 'analise', 'verifique'],
                optimize: ['otimize', 'melhore', 'refatore'],
                convert: ['converta', 'transforme', 'adapte'],
                summarize: ['resuma', 'sintetize', 'condense']
            },
            modifiers: {
                quick: ['rápido', 'direto', 'sem rodeios'],
                detailed: ['detalhado', 'completo', 'passo a passo'],
                simple: ['simples', 'básico', 'fácil'],
                professional: ['profissional', 'produção', 'enterprise']
            },
            outputs: {
                code: ['apenas código', 'só o código', 'sem explicação'],
                json: ['formato JSON', 'retorne JSON', 'estruturado'],
                list: ['em lista', 'itens', 'tópicos'],
                text: ['texto corrido', 'parágrafo', 'narrativa']
            },
            shortcuts: {
                'gen:code': 'Gere código para',
                'fix:bug': 'Corrija o bug em',
                'rev:sec': 'Revise segurança de',
                'opt:perf': 'Otimize performance de',
                'exp:how': 'Explique como funciona',
                'sum:doc': 'Resuma a documentação de'
            }
        };
    }

    /**
     * Converte shortcut em prompt completo
     * @param {string} shortcut - Shortcut (ex: "gen:code React form")
     * @returns {Object} Payload otimizado
     */
    expandShortcut(shortcut) {
        const expressions = this.getOptimizedExpressions();
        const [cmd, ...rest] = shortcut.split(' ');
        const target = rest.join(' ');

        const shortcutMap = {
            'gen:code': { profile: 'fullstack', taskType: 'generate', goal: 'código funcional' },
            'fix:bug': { profile: 'fullstack', taskType: 'debug', goal: 'corrigir erro' },
            'rev:sec': { profile: 'analyst', taskType: 'review', goal: 'identificar vulnerabilidades' },
            'opt:perf': { profile: 'fullstack', taskType: 'optimize', goal: 'melhorar performance' },
            'exp:how': { profile: 'fullstack', taskType: 'explain', goal: 'explicar funcionamento' },
            'sum:doc': { profile: 'copywriter', taskType: 'content', goal: 'resumir conteúdo' }
        };

        const config = shortcutMap[cmd] || { profile: 'fullstack', taskType: 'generate' };

        return this.createUltraCompactPayload({
            ...config,
            target,
            userRequest: `${expressions.shortcuts[cmd] || 'Processe'} ${target}`
        });
    }

    /**
     * Gera o prompt mais econômico possível
     * @param {string} userRequest - Solicitação do usuário
     * @param {Object} options - Opções adicionais
     * @returns {string} Prompt minificado como string
     */
    generateMinimalPrompt(userRequest, options = {}) {
        const {
            profile = 'fullstack',
            outputType = 'json'
        } = options;

        // Detecta intenção automaticamente
        const intent = this._detectIntent(userRequest);

        // Formato ultra-minimal: role|action|target|output
        const profileData = this.getProfile(profile);
        const role = profileData?.profile?.role?.split('_')[1] || 'Dev';

        const minimalPrompt = `${role}|${intent.action}|${intent.target}|${outputType}:${userRequest}`;

        return minimalPrompt;
    }

    /**
     * Compara diferentes formatos e mostra economia
     * @param {string} userRequest - Solicitação do usuário
     * @param {Object} options - Opções
     * @returns {Object} Comparativo de formatos
     */
    compareFormats(userRequest, options = {}) {
        const fullPayload = this.createPayload({ ...options, userRequest });
        const compactPayload = this.createUltraCompactPayload({ ...options, userRequest });
        const minimalPrompt = this.generateMinimalPrompt(userRequest, options);

        const fullTokens = this.estimateTokens(fullPayload).estimated_tokens;
        const compactTokens = this.estimateTokens(compactPayload).estimated_tokens;
        const minimalTokens = this.estimateTokens(minimalPrompt).estimated_tokens;

        return {
            full: {
                format: 'JSON Completo',
                tokens: fullTokens,
                payload: fullPayload
            },
            compact: {
                format: 'Ultra-Compact',
                tokens: compactTokens,
                payload: compactPayload,
                savings: `${((1 - compactTokens / fullTokens) * 100).toFixed(0)}%`
            },
            minimal: {
                format: 'Minimal String',
                tokens: minimalTokens,
                payload: minimalPrompt,
                savings: `${((1 - minimalTokens / fullTokens) * 100).toFixed(0)}%`
            },
            recommendation: minimalTokens < compactTokens
                ? 'Use Minimal para máxima economia'
                : 'Use Ultra-Compact para melhor estrutura'
        };
    }
}

// Exporta como singleton global
window.PromptEngine = PromptEngine;
window.promptEngine = new PromptEngine();
