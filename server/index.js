/**
 * Prompt Builder API
 * 
 * Backend para gerenciamento de perfis e histórico de prompts
 * Desenvolvido por Breno Miranda
 */

import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Importa rotas
import profilesRouter from './routes/profiles.js';
import historyRouter from './routes/history.js';

// Importa seed
import { seedProfiles } from './seeds/profiles.js';

// Carrega variáveis de ambiente
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/prompt-builder';

// Middlewares
app.use(cors({
    origin: ['http://localhost:3000', 'http://localhost:5000', 'http://127.0.0.1:3000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} | ${req.method} ${req.path}`);
    next();
});

// Rotas da API
app.use('/api/profiles', profilesRouter);
app.use('/api/history', historyRouter);

// Rota de health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
    });
});

// Rota raiz
app.get('/', (req, res) => {
    res.json({
        name: 'Prompt Builder API',
        version: '1.0.0',
        endpoints: {
            profiles: '/api/profiles',
            history: '/api/history',
            health: '/api/health'
        }
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        success: false,
        error: err.message || 'Erro interno do servidor'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Rota não encontrada'
    });
});

// Conecta ao MongoDB e inicia o servidor
async function startServer() {
    try {
        console.log('🔌 Conectando ao MongoDB...');
        await mongoose.connect(MONGODB_URI);
        console.log('✅ MongoDB conectado');

        // Executa seeds
        console.log('🌱 Executando seeds...');
        await seedProfiles();

        // Inicia o servidor
        app.listen(PORT, () => {
            console.log('');
            console.log('╔════════════════════════════════════════════════╗');
            console.log('║       PROMPT BUILDER API - READY               ║');
            console.log('╠════════════════════════════════════════════════╣');
            console.log(`║  🚀 Server: http://localhost:${PORT}              ║`);
            console.log(`║  📦 MongoDB: ${mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'}                   ║`);
            console.log('║  📚 API: /api/profiles, /api/history           ║');
            console.log('╚════════════════════════════════════════════════╝');
            console.log('');
        });
    } catch (error) {
        console.error('❌ Erro ao iniciar servidor:', error);
        process.exit(1);
    }
}

// Handlers de encerramento gracioso
process.on('SIGINT', async () => {
    console.log('\n🛑 Encerrando servidor...');
    await mongoose.connection.close();
    console.log('✅ MongoDB desconectado');
    process.exit(0);
});

// Inicia
startServer();
