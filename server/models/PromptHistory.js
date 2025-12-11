import mongoose from 'mongoose';

const promptHistorySchema = new mongoose.Schema({
    // Perfil usado
    profileName: {
        type: String,
        required: true
    },

    // Tipo de tarefa
    taskType: {
        type: String,
        required: true
    },

    // Payload completo gerado
    payload: {
        system: mongoose.Schema.Types.Mixed,
        user: mongoose.Schema.Types.Mixed
    },

    // Texto original do usuário
    userRequest: {
        type: String
    },

    // Alvo e objetivo
    target: String,
    goal: String,

    // Ambiente
    environment: {
        type: String,
        default: 'production'
    },

    // Estatísticas de tokens
    tokenStats: {
        naturalTokens: Number,
        jsonTokens: Number,
        savings: String
    },

    // Marcadores/tags
    tags: [{
        type: String
    }],

    // Favorito
    isFavorite: {
        type: Boolean,
        default: false
    },

    // Usuário (para futura autenticação)
    createdBy: {
        type: String,
        default: 'anonymous'
    }
}, {
    timestamps: true
});

// Índices
promptHistorySchema.index({ createdAt: -1 });
promptHistorySchema.index({ profileName: 1 });
promptHistorySchema.index({ isFavorite: 1 });
promptHistorySchema.index({ tags: 1 });

const PromptHistory = mongoose.model('PromptHistory', promptHistorySchema);

export default PromptHistory;
