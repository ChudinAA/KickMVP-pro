import {
  type Project,
  type InsertProject,
  type Contact,
  type InsertContact,
} from "@shared/schema";
import { randomUUID } from "crypto";

const getLocalizedProjectData = (lang: string = 'ru') => {
  const projects = {
    ru: {
      aiSales: {
        title: "AI Sales Development Representative",
        description: "Интеллектуальная система автоматизации продаж с AI-ассистентом для работы с клиентами"
      },
      codeAnalyzer: {
        title: "Smart Code Analyzer",
        description: "AI-powered система анализа кода с автоматическими рекомендациями по улучшению"
      },
      creativeAI: {
        title: "Creative AI Assistant",
        description: "Творческий AI-помощник для генерации контента и креативных решений"
      },
      hrAI: {
        title: "HR AI Management System",
        description: "Система управления персоналом с искусственным интеллектом для автоматизации HR-процессов"
      },
      smartInventory: {
        title: "Smart Inventory System",
        description: "Интеллектуальная система управления складскими запасами с прогнозированием"
      },
      videoAnalyzer: {
        title: "Video Content Analyzer",
        description: "AI-система анализа видеоконтента с автоматическим распознаванием и тегированием"
      },
      akpa: {
        title: "AKPA Business Platform",
        description: "Комплексная бизнес-платформа для управления проектами и командной работы"
      },
      corporateSystem: {
        title: "Corporate System Manager",
        description: "Корпоративная система управления ресурсами и процессами предприятия"
      },
      transparencyHub: {
        title: "Corporate Transparency Hub",
        description: "Платформа для обеспечения прозрачности корпоративных процессов и ESG отчетности"
      },
      makeKP: {
        title: "MakeKP Proposal Generator",
        description: "Автоматизированная система создания коммерческих предложений с AI-помощником"
      },
      mindLLM: {
        title: "MindLLM Intelligence Platform",
        description: "Продвинутая платформа машинного обучения с большими языковыми моделями"
      },
      virAI: {
        title: "VirAI Finder",
        description: "AI-система для поиска и анализа вирусного контента в социальных сетях"
      }
    },
    en: {
      aiSales: {
        title: "AI Sales Development Representative",
        description: "Intelligent sales automation system with AI assistant for client management"
      },
      codeAnalyzer: {
        title: "Smart Code Analyzer",
        description: "AI-powered code analysis system with automatic improvement recommendations"
      },
      creativeAI: {
        title: "Creative AI Assistant",
        description: "Creative AI assistant for content generation and creative solutions"
      },
      hrAI: {
        title: "HR AI Management System",
        description: "AI-powered personnel management system for HR process automation"
      },
      smartInventory: {
        title: "Smart Inventory System",
        description: "Intelligent warehouse inventory management system with forecasting"
      },
      videoAnalyzer: {
        title: "Video Content Analyzer",
        description: "AI video content analysis system with automatic recognition and tagging"
      },
      akpa: {
        title: "AKPA Business Platform",
        description: "Comprehensive business platform for project management and teamwork"
      },
      corporateSystem: {
        title: "Corporate System Manager",
        description: "Corporate resource and process management system"
      },
      transparencyHub: {
        title: "Corporate Transparency Hub",
        description: "Platform for ensuring transparency of corporate processes and ESG reporting"
      },
      makeKP: {
        title: "MakeKP Proposal Generator",
        description: "Automated commercial proposal creation system with AI assistant"
      },
      mindLLM: {
        title: "MindLLM Intelligence Platform",
        description: "Advanced machine learning platform with large language models"
      },
      virAI: {
        title: "VirAI Finder",
        description: "AI system for finding and analyzing viral content on social networks"
      }
    },
    de: {
      aiSales: {
        title: "AI Sales Development Representative",
        description: "Intelligentes Vertriebsautomatisierungssystem mit KI-Assistent für Kundenmanagement"
      },
      codeAnalyzer: {
        title: "Smart Code Analyzer",
        description: "KI-gestütztes Code-Analysesystem mit automatischen Verbesserungsempfehlungen"
      },
      creativeAI: {
        title: "Creative AI Assistant",
        description: "Kreativer KI-Assistent für Content-Generierung und kreative Lösungen"
      },
      hrAI: {
        title: "HR AI Management System",
        description: "KI-gestütztes Personalverwaltungssystem zur Automatisierung von HR-Prozessen"
      },
      smartInventory: {
        title: "Smart Inventory System",
        description: "Intelligentes Lagerverwaltungssystem mit Prognosen"
      },
      videoAnalyzer: {
        title: "Video Content Analyzer",
        description: "KI-System zur Videoinhalt-Analyse mit automatischer Erkennung und Tagging"
      },
      akpa: {
        title: "AKPA Business Platform",
        description: "Umfassende Business-Plattform für Projektmanagement und Teamarbeit"
      },
      corporateSystem: {
        title: "Corporate System Manager",
        description: "Unternehmens-Ressourcen- und Prozessmanagementsystem"
      },
      transparencyHub: {
        title: "Corporate Transparency Hub",
        description: "Plattform für Transparenz von Unternehmensprozessen und ESG-Berichterstattung"
      },
      makeKP: {
        title: "MakeKP Proposal Generator",
        description: "Automatisiertes System zur Erstellung von Geschäftsvorschlägen mit KI-Assistent"
      },
      mindLLM: {
        title: "MindLLM Intelligence Platform",
        description: "Fortgeschrittene maschinelle Lernplattform mit großen Sprachmodellen"
      },
      virAI: {
        title: "VirAI Finder",
        description: "KI-System zum Finden und Analysieren von viralen Inhalten in sozialen Netzwerken"
      }
    },
    fr: {
      aiSales: {
        title: "AI Sales Development Representative",
        description: "Système intelligent d'automatisation des ventes avec assistant IA pour la gestion client"
      },
      codeAnalyzer: {
        title: "Smart Code Analyzer",
        description: "Système d'analyse de code alimenté par IA avec recommandations d'amélioration automatiques"
      },
      creativeAI: {
        title: "Creative AI Assistant",
        description: "Assistant IA créatif pour la génération de contenu et les solutions créatives"
      },
      hrAI: {
        title: "HR AI Management System",
        description: "Système de gestion du personnel alimenté par IA pour l'automatisation des processus RH"
      },
      smartInventory: {
        title: "Smart Inventory System",
        description: "Système intelligent de gestion d'inventaire d'entrepôt avec prévisions"
      },
      videoAnalyzer: {
        title: "Video Content Analyzer",
        description: "Système IA d'analyse de contenu vidéo avec reconnaissance et étiquetage automatiques"
      },
      akpa: {
        title: "AKPA Business Platform",
        description: "Plateforme business complète pour la gestion de projet et le travail d'équipe"
      },
      corporateSystem: {
        title: "Corporate System Manager",
        description: "Système de gestion des ressources et processus d'entreprise"
      },
      transparencyHub: {
        title: "Corporate Transparency Hub",
        description: "Plateforme pour assurer la transparence des processus d'entreprise et les rapports ESG"
      },
      makeKP: {
        title: "MakeKP Proposal Generator",
        description: "Système automatisé de création de propositions commerciales avec assistant IA"
      },
      mindLLM: {
        title: "MindLLM Intelligence Platform",
        description: "Plateforme d'apprentissage automatique avancée avec de grands modèles de langage"
      },
      virAI: {
        title: "VirAI Finder",
        description: "Système IA pour trouver et analyser le contenu viral sur les réseaux sociaux"
      }
    },
    it: {
      aiSales: {
        title: "AI Sales Development Representative",
        description: "Sistema intelligente di automazione vendite con assistente IA per la gestione clienti"
      },
      codeAnalyzer: {
        title: "Smart Code Analyzer",
        description: "Sistema di analisi del codice alimentato da IA con raccomandazioni di miglioramento automatiche"
      },
      creativeAI: {
        title: "Creative AI Assistant",
        description: "Assistente IA creativo per la generazione di contenuti e soluzioni creative"
      },
      hrAI: {
        title: "HR AI Management System",
        description: "Sistema di gestione del personale alimentato da IA per l'automazione dei processi HR"
      },
      smartInventory: {
        title: "Smart Inventory System",
        description: "Sistema intelligente di gestione inventario magazzino con previsioni"
      },
      videoAnalyzer: {
        title: "Video Content Analyzer",
        description: "Sistema IA di analisi contenuti video con riconoscimento e tagging automatici"
      },
      akpa: {
        title: "AKPA Business Platform",
        description: "Piattaforma business completa per la gestione progetti e il lavoro di squadra"
      },
      corporateSystem: {
        title: "Corporate System Manager",
        description: "Sistema di gestione risorse e processi aziendali"
      },
      transparencyHub: {
        title: "Corporate Transparency Hub",
        description: "Piattaforma per garantire la trasparenza dei processi aziendali e reporting ESG"
      },
      makeKP: {
        title: "MakeKP Proposal Generator",
        description: "Sistema automatizzato di creazione proposte commerciali con assistente IA"
      },
      mindLLM: {
        title: "MindLLM Intelligence Platform",
        description: "Piattaforma avanzata di machine learning con grandi modelli linguistici"
      },
      virAI: {
        title: "VirAI Finder",
        description: "Sistema IA per trovare e analizzare contenuti virali sui social network"
      }
    },
    es: {
      aiSales: {
        title: "AI Sales Development Representative",
        description: "Sistema inteligente de automatización de ventas con asistente IA para gestión de clientes"
      },
      codeAnalyzer: {
        title: "Smart Code Analyzer",
        description: "Sistema de análisis de código impulsado por IA con recomendaciones de mejora automáticas"
      },
      creativeAI: {
        title: "Creative AI Assistant",
        description: "Asistente IA creativo para generación de contenido y soluciones creativas"
      },
      hrAI: {
        title: "HR AI Management System",
        description: "Sistema de gestión de personal impulsado por IA para automatización de procesos HR"
      },
      smartInventory: {
        title: "Smart Inventory System",
        description: "Sistema inteligente de gestión de inventario de almacén con pronósticos"
      },
      videoAnalyzer: {
        title: "Video Content Analyzer",
        description: "Sistema IA de análisis de contenido de video con reconocimiento y etiquetado automáticos"
      },
      akpa: {
        title: "AKPA Business Platform",
        description: "Plataforma empresarial integral para gestión de proyectos y trabajo en equipo"
      },
      corporateSystem: {
        title: "Corporate System Manager",
        description: "Sistema de gestión de recursos y procesos corporativos"
      },
      transparencyHub: {
        title: "Corporate Transparency Hub",
        description: "Plataforma para asegurar la transparencia de procesos corporativos y reportes ESG"
      },
      makeKP: {
        title: "MakeKP Proposal Generator",
        description: "Sistema automatizado de creación de propuestas comerciales con asistente IA"
      },
      mindLLM: {
        title: "MindLLM Intelligence Platform",
        description: "Plataforma avanzada de aprendizaje automático con grandes modelos de lenguaje"
      },
      virAI: {
        title: "VirAI Finder",
        description: "Sistema IA para encontrar y analizar contenido viral en redes sociales"
      }
    },
    pt: {
      aiSales: {
        title: "AI Sales Development Representative",
        description: "Sistema inteligente de automação de vendas com assistente IA para gestão de clientes"
      },
      codeAnalyzer: {
        title: "Smart Code Analyzer",
        description: "Sistema de análise de código alimentado por IA com recomendações de melhoria automáticas"
      },
      creativeAI: {
        title: "Creative AI Assistant",
        description: "Assistente IA criativo para geração de conteúdo e soluções criativas"
      },
      hrAI: {
        title: "HR AI Management System",
        description: "Sistema de gestão de pessoal alimentado por IA para automação de processos RH"
      },
      smartInventory: {
        title: "Smart Inventory System",
        description: "Sistema inteligente de gestão de inventário de armazém com previsões"
      },
      videoAnalyzer: {
        title: "Video Content Analyzer",
        description: "Sistema IA de análise de conteúdo de vídeo com reconhecimento e marcação automáticos"
      },
      akpa: {
        title: "AKPA Business Platform",
        description: "Plataforma empresarial abrangente para gestão de projetos e trabalho em equipe"
      },
      corporateSystem: {
        title: "Corporate System Manager",
        description: "Sistema de gestão de recursos e processos corporativos"
      },
      transparencyHub: {
        title: "Corporate Transparency Hub",
        description: "Plataforma para garantir transparência de processos corporativos e relatórios ESG"
      },
      makeKP: {
        title: "MakeKP Proposal Generator",
        description: "Sistema automatizado de criação de propostas comerciais com assistente IA"
      },
      mindLLM: {
        title: "MindLLM Intelligence Platform",
        description: "Plataforma avançada de aprendizado de máquina com grandes modelos de linguagem"
      },
      virAI: {
        title: "VirAI Finder",
        description: "Sistema IA para encontrar e analisar conteúdo viral em redes sociais"
      }
    }
  };
  
  return projects[lang as keyof typeof projects] || projects.ru;
};

export interface IStorage {
  // Projects
  getProjects(lang?: string): Promise<Project[]>;
  getProject(id: string, lang?: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;

  // Contacts
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
}

export class MemStorage implements IStorage {
  private projectIds: string[];
  private contacts: Map<string, Contact>;

  constructor() {
    this.projectIds = [];
    this.contacts = new Map();
    this.initProjectIds();
  }

  private initProjectIds() {
    // Generate consistent project IDs
    const projectKeys = ['aiSales', 'codeAnalyzer', 'creativeAI', 'hrAI', 'smartInventory', 'videoAnalyzer', 'akpa', 'corporateSystem', 'transparencyHub', 'makeKP', 'mindLLM', 'virAI'];
    this.projectIds = projectKeys.map(() => randomUUID());
  }

  private generateProjects(lang: string = 'ru'): Project[] {
    const localizedData = getLocalizedProjectData(lang);
    
    const sampleProjectsData: Omit<Project, "id">[] = [
      {
        title: localizedData.aiSales.title,
        description: localizedData.aiSales.description,
        category: "AI/Sales",
        imageUrl: "/videos/aiSDR_pro_gif.gif",
        videoUrl: "/videos/aiSDR_pro.mp4",
        gifUrl: "/videos/aiSDR_pro_gif.gif",
        technologies: ["React", "OpenAI API", "Node.js", "PostgreSQL"],
        timeSpent: 42,
        features: lang === 'ru' ? [
          "AI-ассистент продаж",
          "Автоматизация лидов",
          "CRM интеграция",
          "Аналитика конверсий",
        ] : lang === 'de' ? [
          "KI-Verkaufsassistent",
          "Lead-Automatisierung",
          "CRM-Integration",
          "Conversion-Analytik",
        ] : lang === 'fr' ? [
          "Assistant IA ventes",
          "Automatisation des leads",
          "Intégration CRM",
          "Analytique de conversion",
        ] : lang === 'it' ? [
          "Assistente IA vendite",
          "Automazione lead",
          "Integrazione CRM",
          "Analisi conversioni",
        ] : lang === 'es' ? [
          "Asistente IA ventas",
          "Automatización de leads",
          "Integración CRM",
          "Analítica de conversión",
        ] : lang === 'pt' ? [
          "Assistente IA vendas",
          "Automação de leads",
          "Integração CRM",
          "Análise de conversão",
        ] : [
          "AI sales assistant",
          "Lead automation",
          "CRM integration",
          "Conversion analytics",
        ],
        demoUrl: "https://demo.aisdr.pro",
        githubUrl: null,
      },
      {
        title: localizedData.codeAnalyzer.title,
        description: localizedData.codeAnalyzer.description,
        category: "DevTools",
        imageUrl: "/videos/code_anlzr_gif.gif",
        videoUrl: "/videos/code_anlzr.mp4",
        gifUrl: "/videos/code_anlzr_gif.gif",
        technologies: ["TypeScript", "Python", "Machine Learning", "Docker"],
        timeSpent: 38,
        features: lang === 'ru' ? [
          "Анализ качества кода",
          "AI рекомендации",
          "Рефакторинг",
          "Метрики производительности",
        ] : lang === 'de' ? [
          "Code-Qualitätsanalyse",
          "KI-Empfehlungen",
          "Refactoring",
          "Performance-Metriken",
        ] : lang === 'fr' ? [
          "Analyse qualité code",
          "Recommandations IA",
          "Refactorisation",
          "Métriques performance",
        ] : lang === 'it' ? [
          "Analisi qualità codice",
          "Raccomandazioni IA",
          "Refactoring",
          "Metriche performance",
        ] : lang === 'es' ? [
          "Análisis calidad código",
          "Recomendaciones IA",
          "Refactorización",
          "Métricas rendimiento",
        ] : lang === 'pt' ? [
          "Análise qualidade código",
          "Recomendações IA",
          "Refatoração",
          "Métricas performance",
        ] : [
          "Code quality analysis",
          "AI recommendations",
          "Refactoring",
          "Performance metrics",
        ],
        demoUrl: "https://code-analyzer.demo.com",
        githubUrl: null,
      },
      {
        title: localizedData.creativeAI.title,
        description: localizedData.creativeAI.description,
        category: "AI/Creative",
        imageUrl: "/videos/creative_ai_gif.gif",
        videoUrl: "/videos/creative_ai.mp4",
        gifUrl: "/videos/creative_ai_gif.gif",
        technologies: ["Next.js", "OpenAI", "Stable Diffusion", "Redis"],
        timeSpent: 44,
        features: lang === 'ru' ? [
          "Генерация текста",
          "Создание изображений",
          "Креативные идеи",
          "Контент-планирование",
        ] : lang === 'de' ? [
          "Textgenerierung",
          "Bilderstellung",
          "Kreative Ideen",
          "Content-Planung",
        ] : lang === 'fr' ? [
          "Génération de texte",
          "Création d'images",
          "Idées créatives",
          "Planification contenu",
        ] : lang === 'it' ? [
          "Generazione testo",
          "Creazione immagini",
          "Idee creative",
          "Pianificazione contenuti",
        ] : lang === 'es' ? [
          "Generación texto",
          "Creación imágenes",
          "Ideas creativas",
          "Planificación contenido",
        ] : lang === 'pt' ? [
          "Geração de texto",
          "Criação de imagens",
          "Ideias criativas",
          "Planejamento conteúdo",
        ] : [
          "Text generation",
          "Image creation",
          "Creative ideas",
          "Content planning",
        ],
        demoUrl: "https://creative.ai-demo.com",
        githubUrl: null,
      },
      {
        title: localizedData.hrAI.title,
        description: localizedData.hrAI.description,
        category: "HR/AI",
        imageUrl: "/videos/hr_ai_gif.gif",
        videoUrl: "/videos/hr_ai.mp4",
        gifUrl: "/videos/hr_ai_gif.gif",
        technologies: ["React", "Python", "TensorFlow", "MongoDB"],
        timeSpent: 46,
        features: lang === 'ru' ? [
          "Подбор кандидатов",
          "Оценка персонала",
          "Планирование карьеры",
          "HR аналитика",
        ] : lang === 'de' ? [
          "Kandidatenauswahl",
          "Personalbewertung",
          "Karriereplanung",
          "HR-Analytik",
        ] : lang === 'fr' ? [
          "Sélection candidats",
          "Évaluation personnel",
          "Planification carrière",
          "Analytique RH",
        ] : lang === 'it' ? [
          "Selezione candidati",
          "Valutazione personale",
          "Pianificazione carriera",
          "Analisi HR",
        ] : lang === 'es' ? [
          "Selección candidatos",
          "Evaluación personal",
          "Planificación carrera",
          "Analítica HR",
        ] : lang === 'pt' ? [
          "Seleção candidatos",
          "Avaliação pessoal",
          "Planejamento carreira",
          "Análise RH",
        ] : [
          "Candidate selection",
          "Personnel evaluation",
          "Career planning",
          "HR analytics",
        ],
        demoUrl: "https://hr-ai.demo.com",
        githubUrl: null,
      },
      {
        title: localizedData.smartInventory.title,
        description: localizedData.smartInventory.description,
        category: "Logistics",
        imageUrl: "/videos/smart_inv_gif.gif",
        videoUrl: "/videos/smart_inventory.mp4",
        gifUrl: "/videos/smart_inv_gif.gif",
        technologies: ["Vue.js", "Django", "ML Algorithms", "PostgreSQL"],
        timeSpent: 40,
        features: lang === 'ru' ? [
          "Управление запасами",
          "Прогнозирование спроса",
          "Автоматические заказы",
          "Оптимизация склада",
        ] : lang === 'de' ? [
          "Bestandsverwaltung",
          "Nachfrageprognose",
          "Automatische Bestellungen",
          "Lageroptimierung",
        ] : lang === 'fr' ? [
          "Gestion inventaire",
          "Prévision demande",
          "Commandes automatiques",
          "Optimisation entrepôt",
        ] : lang === 'it' ? [
          "Gestione inventario",
          "Previsione domanda",
          "Ordini automatici",
          "Ottimizzazione magazzino",
        ] : lang === 'es' ? [
          "Gestión inventario",
          "Pronóstico demanda",
          "Pedidos automáticos",
          "Optimización almacén",
        ] : lang === 'pt' ? [
          "Gestão inventário",
          "Previsão demanda",
          "Pedidos automáticos",
          "Otimização armazém",
        ] : [
          "Inventory management",
          "Demand forecasting",
          "Automatic orders",
          "Warehouse optimization",
        ],
        demoUrl: "https://inventory.smart-demo.com",
        githubUrl: null,
      },
      {
        title: localizedData.videoAnalyzer.title,
        description: localizedData.videoAnalyzer.description,
        category: "AI/Media",
        imageUrl: "/videos/video_analyzer_gif.gif",
        videoUrl: "/videos/video_analyzer.mp4",
        gifUrl: "/videos/video_analyzer_gif.gif",
        technologies: ["React", "Python", "OpenCV", "AWS"],
        timeSpent: 43,
        features: lang === 'ru' ? [
          "Анализ видео",
          "Автотегирование",
          "Распознавание объектов",
          "Контент-модерация",
        ] : lang === 'de' ? [
          "Video-Analyse",
          "Auto-Tagging",
          "Objekterkennung",
          "Content-Moderation",
        ] : lang === 'fr' ? [
          "Analyse vidéo",
          "Étiquetage automatique",
          "Reconnaissance objets",
          "Modération contenu",
        ] : lang === 'it' ? [
          "Analisi video",
          "Tagging automatico",
          "Riconoscimento oggetti",
          "Moderazione contenuti",
        ] : lang === 'es' ? [
          "Análisis video",
          "Etiquetado automático",
          "Reconocimiento objetos",
          "Moderación contenido",
        ] : lang === 'pt' ? [
          "Análise vídeo",
          "Marcação automática",
          "Reconhecimento objetos",
          "Moderação conteúdo",
        ] : [
          "Video analysis",
          "Auto-tagging",
          "Object recognition",
          "Content moderation",
        ],
        demoUrl: "https://video-analyzer.demo.com",
        githubUrl: null,
      },
      {
        title: localizedData.akpa.title,
        description: localizedData.akpa.description,
        category: "Business",
        imageUrl: "/videos/akpa_gif.gif",
        videoUrl: "/videos/akpa_short_ver.mp4",
        gifUrl: "/videos/akpa_gif.gif",
        technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
        timeSpent: 47,
        features: lang === 'ru' ? [
          "Управление проектами",
          "Командная работа",
          "Аналитика",
          "Интеграции",
        ] : lang === 'de' ? [
          "Projektmanagement",
          "Teamarbeit",
          "Analytik",
          "Integrationen",
        ] : lang === 'fr' ? [
          "Gestion de projet",
          "Collaboration équipe",
          "Analytique",
          "Intégrations",
        ] : lang === 'it' ? [
          "Gestione progetti",
          "Collaborazione team",
          "Analisi",
          "Integrazioni",
        ] : lang === 'es' ? [
          "Gestión proyectos",
          "Colaboración equipo",
          "Analítica",
          "Integraciones",
        ] : lang === 'pt' ? [
          "Gestão projetos",
          "Colaboração equipe",
          "Análise",
          "Integrações",
        ] : [
          "Project management",
          "Team collaboration",
          "Analytics",
          "Integrations",
        ],
        demoUrl: "https://akpa.business-demo.com",
        githubUrl: null,
      },
      {
        title: localizedData.corporateSystem.title,
        description: localizedData.corporateSystem.description,
        category: "Enterprise",
        imageUrl: "/videos/corp_syst_gif.gif",
        videoUrl: "/videos/corp_syst_short_v.mp4",
        gifUrl: "/videos/corp_syst_gif.gif",
        technologies: ["Angular", "Java", "Spring Boot", "Oracle"],
        timeSpent: 48,
        features: lang === 'ru' ? [
          "ERP система",
          "Управление ресурсами",
          "Отчетность",
          "Безопасность",
        ] : lang === 'de' ? [
          "ERP-System",
          "Ressourcenverwaltung",
          "Berichterstattung",
          "Sicherheit",
        ] : lang === 'fr' ? [
          "Système ERP",
          "Gestion ressources",
          "Rapports",
          "Sécurité",
        ] : lang === 'it' ? [
          "Sistema ERP",
          "Gestione risorse",
          "Reportistica",
          "Sicurezza",
        ] : lang === 'es' ? [
          "Sistema ERP",
          "Gestión recursos",
          "Reportes",
          "Seguridad",
        ] : lang === 'pt' ? [
          "Sistema ERP",
          "Gestão recursos",
          "Relatórios",
          "Segurança",
        ] : [
          "ERP system",
          "Resource management",
          "Reporting",
          "Security",
        ],
        demoUrl: "https://corp-system.demo.com",
        githubUrl: null,
      },
      {
        title: localizedData.transparencyHub.title,
        description: localizedData.transparencyHub.description,
        category: "Corporate",
        imageUrl: "/videos/corp_transp_gif.gif",
        videoUrl: "/videos/corp_transp.mp4",
        gifUrl: "/videos/corp_transp_gif.gif",
        technologies: ["Vue.js", "Python", "Django", "PostgreSQL"],
        timeSpent: 41,
        features: lang === 'ru' ? [
          "ESG отчетность",
          "Прозрачность процессов",
          "Аудит",
          "Соответствие стандартам",
        ] : lang === 'de' ? [
          "ESG-Berichterstattung",
          "Prozesstransparenz",
          "Audit",
          "Standards-Compliance",
        ] : lang === 'fr' ? [
          "Rapports ESG",
          "Transparence processus",
          "Audit",
          "Conformité standards",
        ] : lang === 'it' ? [
          "Reporting ESG",
          "Trasparenza processi",
          "Audit",
          "Conformità standard",
        ] : lang === 'es' ? [
          "Reportes ESG",
          "Transparencia procesos",
          "Auditoría",
          "Cumplimiento estándares",
        ] : lang === 'pt' ? [
          "Relatórios ESG",
          "Transparência processos",
          "Auditoria",
          "Conformidade padrões",
        ] : [
          "ESG reporting",
          "Process transparency",
          "Audit",
          "Standards compliance",
        ],
        demoUrl: "https://transparency.corp-demo.com",
        githubUrl: null,
      },
      {
        title: localizedData.makeKP.title,
        description: localizedData.makeKP.description,
        category: "Sales/AI",
        imageUrl: "/videos/make_kp_gif.gif",
        videoUrl: "/videos/make_kp.mp4",
        gifUrl: "/videos/make_kp_gif.gif",
        technologies: ["React", "OpenAI", "Express", "MongoDB"],
        timeSpent: 39,
        features: lang === 'ru' ? [
          "Генерация КП",
          "AI-ассистент",
          "Шаблоны",
          "CRM интеграция"
        ] : lang === 'de' ? [
          "Angebotserstellung",
          "KI-Assistent",
          "Vorlagen",
          "CRM-Integration"
        ] : lang === 'fr' ? [
          "Génération propositions",
          "Assistant IA",
          "Modèles",
          "Intégration CRM"
        ] : lang === 'it' ? [
          "Generazione proposte",
          "Assistente IA",
          "Template",
          "Integrazione CRM"
        ] : lang === 'es' ? [
          "Generación propuestas",
          "Asistente IA",
          "Plantillas",
          "Integración CRM"
        ] : lang === 'pt' ? [
          "Geração propostas",
          "Assistente IA",
          "Modelos",
          "Integração CRM"
        ] : [
          "Proposal generation",
          "AI assistant",
          "Templates",
          "CRM integration"
        ],
        demoUrl: "https://makekp.demo.com",
        githubUrl: null,
      },
      {
        title: localizedData.mindLLM.title,
        description: localizedData.mindLLM.description,
        category: "AI/ML",
        imageUrl: "/videos/mindLL_gif.gif",
        videoUrl: "/videos/mindLLM.mp4",
        gifUrl: "/videos/mindLL_gif.gif",
        technologies: ["Python", "TensorFlow", "Transformers", "CUDA"],
        timeSpent: 45,
        features: lang === 'ru' ? [
          "LLM обучение",
          "NLP задачи",
          "Fine-tuning",
          "API интеграция",
        ] : lang === 'de' ? [
          "LLM-Training",
          "NLP-Aufgaben",
          "Fine-tuning",
          "API-Integration",
        ] : lang === 'fr' ? [
          "Formation LLM",
          "Tâches NLP",
          "Ajustement fin",
          "Intégration API",
        ] : lang === 'it' ? [
          "Training LLM",
          "Compiti NLP",
          "Fine-tuning",
          "Integrazione API",
        ] : lang === 'es' ? [
          "Entrenamiento LLM",
          "Tareas NLP",
          "Ajuste fino",
          "Integración API",
        ] : lang === 'pt' ? [
          "Treinamento LLM",
          "Tarefas NLP",
          "Ajuste fino",
          "Integração API",
        ] : [
          "LLM training",
          "NLP tasks",
          "Fine-tuning",
          "API integration",
        ],
        demoUrl: "https://mindllm.ai-demo.com",
        githubUrl: null,
      },
      {
        title: localizedData.virAI.title,
        description: localizedData.virAI.description,
        category: "AI/Social",
        imageUrl: "/videos/virAI_fndr_gif.gif",
        videoUrl: "/videos/virAI_fndr.mp4",
        gifUrl: "/videos/virAI_fndr_gif.gif",
        technologies: ["React", "Python", "ML", "Social APIs"],
        timeSpent: 42,
        features: lang === 'ru' ? [
          "Анализ трендов",
          "Вирусный контент",
          "Социальные метрики",
          "Прогнозирование",
        ] : lang === 'de' ? [
          "Trend-Analyse",
          "Viraler Content",
          "Social-Metriken",
          "Prognosen",
        ] : lang === 'fr' ? [
          "Analyse tendances",
          "Contenu viral",
          "Métriques sociales",
          "Prévisions",
        ] : lang === 'it' ? [
          "Analisi trend",
          "Contenuto virale",
          "Metriche sociali",
          "Previsioni",
        ] : lang === 'es' ? [
          "Análisis tendencias",
          "Contenido viral",
          "Métricas sociales",
          "Pronósticos",
        ] : lang === 'pt' ? [
          "Análise tendências",
          "Conteúdo viral",
          "Métricas sociais",
          "Previsões",
        ] : [
          "Trend analysis",
          "Viral content",
          "Social metrics",
          "Forecasting",
        ],
        demoUrl: "https://virai-finder.demo.com",
        githubUrl: null,
      },
    ];

    return sampleProjectsData.map((project, index) => ({
      ...project,
      id: this.projectIds[index]
    }));
  }

  async getProjects(lang: string = 'ru'): Promise<Project[]> {
    return this.generateProjects(lang);
  }

  async getProject(id: string, lang: string = 'ru'): Promise<Project | undefined> {
    const projects = this.generateProjects(lang);
    return projects.find(project => project.id === id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = { 
      id,
      title: insertProject.title,
      description: insertProject.description,
      category: insertProject.category,
      imageUrl: insertProject.imageUrl,
      videoUrl: insertProject.videoUrl ?? null,
      gifUrl: insertProject.gifUrl ?? null,
      technologies: insertProject.technologies,
      timeSpent: insertProject.timeSpent,
      features: insertProject.features,
      demoUrl: insertProject.demoUrl ?? null,
      githubUrl: insertProject.githubUrl ?? null
    };
    this.projects.set(id, project);
    return project;
  }
  
  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = {
      ...insertContact,
      id,
      phone: insertContact.phone ?? null,
      projectType: insertContact.projectType ?? null,
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values());
  }
}

export const storage = new MemStorage();
