import Profile from '../models/Profile.js';

/**
 * Perfis padrão do sistema
 */
const defaultProfiles = [
    {
        name: 'fullstack',
        displayName: 'Full-Stack Developer',
        icon: 'bi-code-slash',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        isSystem: true,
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
    },
    {
        name: 'devops',
        displayName: 'DevOps Engineer',
        icon: 'bi-cloud-arrow-up',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        isSystem: true,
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
    },
    {
        name: 'copywriter',
        displayName: 'Copywriter',
        icon: 'bi-pen',
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        isSystem: true,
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
    },
    {
        name: 'analyst',
        displayName: 'Data Analyst',
        icon: 'bi-graph-up-arrow',
        gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        isSystem: true,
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
    },
    {
        name: 'pm',
        displayName: 'Product Manager',
        icon: 'bi-kanban',
        gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        isSystem: true,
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
    },
    {
        name: 'ux',
        displayName: 'UX Designer',
        icon: 'bi-palette',
        gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        isSystem: true,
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
    }
];

/**
 * Inicializa os perfis padrão no banco de dados
 */
export async function seedProfiles() {
    try {
        for (const profileData of defaultProfiles) {
            const existing = await Profile.findOne({ name: profileData.name });

            if (!existing) {
                await Profile.create(profileData);
                console.log(`  ✓ Perfil criado: ${profileData.displayName}`);
            } else if (existing.isSystem) {
                // Atualiza perfis do sistema se necessário
                await Profile.updateOne({ name: profileData.name }, profileData);
                console.log(`  ↻ Perfil atualizado: ${profileData.displayName}`);
            }
        }

        console.log('✅ Seed de perfis concluído');
    } catch (error) {
        console.error('❌ Erro no seed de perfis:', error);
        throw error;
    }
}

export default seedProfiles;
