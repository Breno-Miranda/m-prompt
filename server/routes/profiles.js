import express from 'express';
import Profile from '../models/Profile.js';

const router = express.Router();

/**
 * GET /api/profiles
 * Lista todos os perfis
 */
router.get('/', async (req, res) => {
    try {
        const profiles = await Profile.find().sort({ isSystem: -1, name: 1 });
        res.json({
            success: true,
            data: profiles,
            count: profiles.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * GET /api/profiles/:name
 * Busca um perfil específico
 */
router.get('/:name', async (req, res) => {
    try {
        const profile = await Profile.findOne({ name: req.params.name });

        if (!profile) {
            return res.status(404).json({
                success: false,
                error: 'Perfil não encontrado'
            });
        }

        res.json({
            success: true,
            data: profile
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * GET /api/profiles/:name/prompt
 * Retorna o perfil no formato do PromptEngine
 */
router.get('/:name/prompt', async (req, res) => {
    try {
        const profile = await Profile.findOne({ name: req.params.name });

        if (!profile) {
            return res.status(404).json({
                success: false,
                error: 'Perfil não encontrado'
            });
        }

        res.json({
            success: true,
            data: profile.toPromptFormat()
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * POST /api/profiles
 * Cria um novo perfil
 */
router.post('/', async (req, res) => {
    try {
        const { name, displayName, icon, gradient, profile } = req.body;

        // Validação básica
        if (!name || !displayName || !profile?.role) {
            return res.status(400).json({
                success: false,
                error: 'Campos obrigatórios: name, displayName, profile.role'
            });
        }

        // Verifica se já existe
        const existing = await Profile.findOne({ name: name.toLowerCase() });
        if (existing) {
            return res.status(409).json({
                success: false,
                error: 'Já existe um perfil com este nome'
            });
        }

        const newProfile = new Profile({
            name: name.toLowerCase(),
            displayName,
            icon: icon || 'bi-person',
            gradient: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            profile: {
                role: profile.role,
                capabilities: profile.capabilities || [],
                tone: {
                    style: profile.tone?.style || 'professional',
                    conciseness: profile.tone?.conciseness || 'medium',
                    humor: profile.tone?.humor || false
                },
                constraints: {
                    language: profile.constraints?.language || 'pt-BR',
                    forbidden: profile.constraints?.forbidden || [],
                    max_length: profile.constraints?.max_length || 'medium'
                }
            }
        });

        await newProfile.save();

        res.status(201).json({
            success: true,
            data: newProfile,
            message: 'Perfil criado com sucesso'
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                error: 'Já existe um perfil com este nome'
            });
        }
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * PUT /api/profiles/:name
 * Atualiza um perfil
 */
router.put('/:name', async (req, res) => {
    try {
        const profile = await Profile.findOne({ name: req.params.name });

        if (!profile) {
            return res.status(404).json({
                success: false,
                error: 'Perfil não encontrado'
            });
        }

        // Não permite editar perfis do sistema
        if (profile.isSystem) {
            return res.status(403).json({
                success: false,
                error: 'Perfis do sistema não podem ser editados'
            });
        }

        const { displayName, icon, gradient, profile: profileData } = req.body;

        if (displayName) profile.displayName = displayName;
        if (icon) profile.icon = icon;
        if (gradient) profile.gradient = gradient;

        if (profileData) {
            if (profileData.role) profile.profile.role = profileData.role;
            if (profileData.capabilities) profile.profile.capabilities = profileData.capabilities;
            if (profileData.tone) profile.profile.tone = { ...profile.profile.tone, ...profileData.tone };
            if (profileData.constraints) profile.profile.constraints = { ...profile.profile.constraints, ...profileData.constraints };
        }

        await profile.save();

        res.json({
            success: true,
            data: profile,
            message: 'Perfil atualizado com sucesso'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * DELETE /api/profiles/:name
 * Remove um perfil
 */
router.delete('/:name', async (req, res) => {
    try {
        const profile = await Profile.findOne({ name: req.params.name });

        if (!profile) {
            return res.status(404).json({
                success: false,
                error: 'Perfil não encontrado'
            });
        }

        // Não permite deletar perfis do sistema
        if (profile.isSystem) {
            return res.status(403).json({
                success: false,
                error: 'Perfis do sistema não podem ser deletados'
            });
        }

        await Profile.deleteOne({ _id: profile._id });

        res.json({
            success: true,
            message: 'Perfil removido com sucesso'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

export default router;
