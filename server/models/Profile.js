import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
    // Identificador único do perfil (slug)
    name: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: /^[a-z0-9_-]+$/
    },

    // Nome de exibição
    displayName: {
        type: String,
        required: true,
        trim: true
    },

    // Ícone Bootstrap Icons (ex: "bi-code-slash")
    icon: {
        type: String,
        default: 'bi-person'
    },

    // Cor do gradiente (CSS)
    gradient: {
        type: String,
        default: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },

    // Configuração do perfil (estrutura JSON usada no prompt)
    profile: {
        role: {
            type: String,
            required: true
        },
        capabilities: [{
            type: String
        }],
        tone: {
            style: {
                type: String,
                enum: ['technical', 'creative', 'analytical', 'strategic', 'engaging', 'professional'],
                default: 'professional'
            },
            conciseness: {
                type: String,
                enum: ['low', 'medium', 'high'],
                default: 'medium'
            },
            humor: {
                type: Boolean,
                default: false
            }
        },
        constraints: {
            language: {
                type: String,
                default: 'pt-BR'
            },
            forbidden: [{
                type: String
            }],
            max_length: {
                type: String,
                enum: ['short', 'medium', 'long', 'flexible'],
                default: 'medium'
            }
        }
    },

    // Se é um perfil do sistema (não pode ser deletado)
    isSystem: {
        type: Boolean,
        default: false
    },

    // Usuário que criou (para futura autenticação)
    createdBy: {
        type: String,
        default: 'anonymous'
    }
}, {
    timestamps: true
});

// Índices (name já tem índice pelo unique: true)
profileSchema.index({ 'profile.role': 'text', 'profile.capabilities': 'text' });

// Método para retornar o formato usado pelo PromptEngine
profileSchema.methods.toPromptFormat = function () {
    return {
        profile: {
            role: this.profile.role,
            capabilities: this.profile.capabilities,
            tone: this.profile.tone,
            constraints: this.profile.constraints
        }
    };
};

const Profile = mongoose.model('Profile', profileSchema);

export default Profile;
