/**
 * API Service - Cliente para comunicação com o backend
 * 
 * Gerencia chamadas à API de perfis e histórico
 * Com fallback para LocalStorage quando offline
 */
class ApiService {
    constructor(baseUrl = 'http://localhost:3001/api') {
        this.baseUrl = baseUrl;
        this.isOnline = false;
        this.STORAGE_KEY = 'promptBuilder_customProfiles';
        this.HISTORY_KEY = 'promptBuilder_history';
        this.checkConnection();
    }

    /**
     * Verifica se a API está online
     */
    async checkConnection() {
        try {
            const response = await fetch(`${this.baseUrl}/health`, {
                method: 'GET',
                signal: AbortSignal.timeout(3000)
            });
            this.isOnline = response.ok;
            console.log('[ApiService]', this.isOnline ? '✅ API Online' : '❌ API Offline (usando LocalStorage)');
            return this.isOnline;
        } catch (error) {
            this.isOnline = false;
            console.log('[ApiService] ⚠️ API não disponível, usando LocalStorage');
            return false;
        }
    }

    /**
     * Faz uma requisição à API
     */
    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;

        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        if (options.body && typeof options.body === 'object') {
            config.body = JSON.stringify(options.body);
        }

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Erro na requisição');
            }

            return data;
        } catch (error) {
            console.error('[ApiService] Error:', error);
            throw error;
        }
    }

    // ============================================
    // LOCALSTORAGE FALLBACK
    // ============================================

    _getLocalProfiles() {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch {
            return [];
        }
    }

    _saveLocalProfiles(profiles) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(profiles));
    }

    _getLocalHistory() {
        try {
            const data = localStorage.getItem(this.HISTORY_KEY);
            return data ? JSON.parse(data) : [];
        } catch {
            return [];
        }
    }

    _saveLocalHistory(history) {
        localStorage.setItem(this.HISTORY_KEY, JSON.stringify(history));
    }

    // ============================================
    // PROFILES API
    // ============================================

    /**
     * Lista todos os perfis
     */
    async getProfiles() {
        await this.checkConnection();

        if (!this.isOnline) {
            // Retorna perfis do LocalStorage
            const localProfiles = this._getLocalProfiles();
            return {
                success: true,
                data: localProfiles,
                count: localProfiles.length,
                source: 'localStorage'
            };
        }

        return this.request('/profiles');
    }

    /**
     * Busca um perfil específico
     */
    async getProfile(name) {
        if (!this.isOnline) {
            const profiles = this._getLocalProfiles();
            const profile = profiles.find(p => p.name === name);
            return profile
                ? { success: true, data: profile }
                : { success: false, error: 'Perfil não encontrado' };
        }
        return this.request(`/profiles/${name}`);
    }

    /**
     * Busca um perfil no formato do PromptEngine
     */
    async getProfilePromptFormat(name) {
        if (!this.isOnline) {
            const profiles = this._getLocalProfiles();
            const profile = profiles.find(p => p.name === name);
            if (!profile) return { success: false, error: 'Perfil não encontrado' };
            return {
                success: true,
                data: { profile: profile.profile }
            };
        }
        return this.request(`/profiles/${name}/prompt`);
    }

    /**
     * Cria um novo perfil
     */
    async createProfile(profileData) {
        if (!this.isOnline) {
            const profiles = this._getLocalProfiles();
            const name = profileData.name.toLowerCase();

            if (profiles.find(p => p.name === name)) {
                return { success: false, error: 'Já existe um perfil com este nome' };
            }

            const newProfile = {
                ...profileData,
                name,
                _id: 'local_' + Date.now(),
                createdAt: new Date().toISOString(),
                isLocal: true
            };

            profiles.push(newProfile);
            this._saveLocalProfiles(profiles);

            return {
                success: true,
                data: newProfile,
                message: 'Perfil salvo localmente'
            };
        }

        return this.request('/profiles', {
            method: 'POST',
            body: profileData
        });
    }

    /**
     * Atualiza um perfil
     */
    async updateProfile(name, profileData) {
        if (!this.isOnline) {
            const profiles = this._getLocalProfiles();
            const index = profiles.findIndex(p => p.name === name);

            if (index === -1) {
                return { success: false, error: 'Perfil não encontrado' };
            }

            profiles[index] = { ...profiles[index], ...profileData, updatedAt: new Date().toISOString() };
            this._saveLocalProfiles(profiles);

            return { success: true, data: profiles[index], message: 'Perfil atualizado' };
        }

        return this.request(`/profiles/${name}`, {
            method: 'PUT',
            body: profileData
        });
    }

    /**
     * Remove um perfil
     */
    async deleteProfile(name) {
        if (!this.isOnline) {
            const profiles = this._getLocalProfiles();
            const filtered = profiles.filter(p => p.name !== name);

            if (filtered.length === profiles.length) {
                return { success: false, error: 'Perfil não encontrado' };
            }

            this._saveLocalProfiles(filtered);
            return { success: true, message: 'Perfil removido' };
        }

        return this.request(`/profiles/${name}`, {
            method: 'DELETE'
        });
    }

    // ============================================
    // HISTORY API
    // ============================================

    /**
     * Lista histórico de prompts
     */
    async getHistory(options = {}) {
        if (!this.isOnline) {
            let history = this._getLocalHistory();

            if (options.favorites) {
                history = history.filter(h => h.isFavorite);
            }
            if (options.profile) {
                history = history.filter(h => h.profileName === options.profile);
            }

            const limit = options.limit || 50;
            const page = options.page || 1;
            const start = (page - 1) * limit;

            return {
                success: true,
                data: history.slice(start, start + limit),
                pagination: {
                    page,
                    limit,
                    total: history.length,
                    pages: Math.ceil(history.length / limit)
                },
                source: 'localStorage'
            };
        }

        const params = new URLSearchParams();
        if (options.limit) params.append('limit', options.limit);
        if (options.page) params.append('page', options.page);
        if (options.favorites) params.append('favorites', 'true');
        if (options.profile) params.append('profile', options.profile);

        const query = params.toString() ? `?${params.toString()}` : '';
        return this.request(`/history${query}`);
    }

    /**
     * Salva um prompt no histórico
     */
    async saveToHistory(promptData) {
        if (!this.isOnline) {
            const history = this._getLocalHistory();
            const newEntry = {
                ...promptData,
                _id: 'local_' + Date.now(),
                createdAt: new Date().toISOString(),
                isFavorite: false
            };

            history.unshift(newEntry); // Adiciona no início

            // Limita a 100 itens
            if (history.length > 100) {
                history.splice(100);
            }

            this._saveLocalHistory(history);
            return { success: true, data: newEntry, message: 'Salvo localmente' };
        }

        return this.request('/history', {
            method: 'POST',
            body: promptData
        });
    }

    /**
     * Alterna favorito
     */
    async toggleFavorite(id) {
        if (!this.isOnline) {
            const history = this._getLocalHistory();
            const item = history.find(h => h._id === id);

            if (!item) {
                return { success: false, error: 'Registro não encontrado' };
            }

            item.isFavorite = !item.isFavorite;
            this._saveLocalHistory(history);

            return {
                success: true,
                data: item,
                message: item.isFavorite ? 'Adicionado aos favoritos' : 'Removido dos favoritos'
            };
        }

        return this.request(`/history/${id}/favorite`, {
            method: 'PUT'
        });
    }

    /**
     * Remove do histórico
     */
    async deleteFromHistory(id) {
        if (!this.isOnline) {
            const history = this._getLocalHistory();
            const filtered = history.filter(h => h._id !== id);
            this._saveLocalHistory(filtered);
            return { success: true, message: 'Removido do histórico' };
        }

        return this.request(`/history/${id}`, {
            method: 'DELETE'
        });
    }

    /**
     * Limpa todo o histórico
     */
    async clearHistory() {
        if (!this.isOnline) {
            const history = this._getLocalHistory();
            const favorites = history.filter(h => h.isFavorite);
            this._saveLocalHistory(favorites);
            return {
                success: true,
                message: `${history.length - favorites.length} registros removidos`,
                count: history.length - favorites.length
            };
        }

        return this.request('/history', {
            method: 'DELETE'
        });
    }
}

// Exporta como singleton global
window.ApiService = ApiService;
window.apiService = new ApiService();
