import express from 'express';
import PromptHistory from '../models/PromptHistory.js';

const router = express.Router();

/**
 * GET /api/history
 * Lista histórico de prompts
 */
router.get('/', async (req, res) => {
    try {
        const { limit = 50, page = 1, favorites, profile } = req.query;
        const skip = (page - 1) * limit;

        const filter = {};
        if (favorites === 'true') filter.isFavorite = true;
        if (profile) filter.profileName = profile;

        const [history, total] = await Promise.all([
            PromptHistory.find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(parseInt(limit)),
            PromptHistory.countDocuments(filter)
        ]);

        res.json({
            success: true,
            data: history,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * POST /api/history
 * Salva um prompt no histórico
 */
router.post('/', async (req, res) => {
    try {
        const { profileName, taskType, payload, userRequest, target, goal, environment, tokenStats, tags } = req.body;

        const history = new PromptHistory({
            profileName,
            taskType,
            payload,
            userRequest,
            target,
            goal,
            environment,
            tokenStats,
            tags: tags || []
        });

        await history.save();

        res.status(201).json({
            success: true,
            data: history,
            message: 'Prompt salvo no histórico'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * PUT /api/history/:id/favorite
 * Marca/desmarca como favorito
 */
router.put('/:id/favorite', async (req, res) => {
    try {
        const history = await PromptHistory.findById(req.params.id);

        if (!history) {
            return res.status(404).json({
                success: false,
                error: 'Registro não encontrado'
            });
        }

        history.isFavorite = !history.isFavorite;
        await history.save();

        res.json({
            success: true,
            data: history,
            message: history.isFavorite ? 'Adicionado aos favoritos' : 'Removido dos favoritos'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * DELETE /api/history/:id
 * Remove do histórico
 */
router.delete('/:id', async (req, res) => {
    try {
        const result = await PromptHistory.findByIdAndDelete(req.params.id);

        if (!result) {
            return res.status(404).json({
                success: false,
                error: 'Registro não encontrado'
            });
        }

        res.json({
            success: true,
            message: 'Removido do histórico'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * DELETE /api/history
 * Limpa todo o histórico (exceto favoritos)
 */
router.delete('/', async (req, res) => {
    try {
        const result = await PromptHistory.deleteMany({ isFavorite: false });

        res.json({
            success: true,
            message: `${result.deletedCount} registros removidos`,
            count: result.deletedCount
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

export default router;
