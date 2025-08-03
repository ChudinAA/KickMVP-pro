
export type Language = 'ru' | 'en' | 'de' | 'fr' | 'it' | 'es' | 'pt';

export interface Translations {
  // Navigation
  contactEmail: string;
  contactTelegram: string;
  contactVia: string;
  
  // Hero Chapter
  heroSubbrand: string;
  heroTitle: string;
  heroSubtitle: string;
  heroStartProject: string;
  heroViewPortfolio: string;
  
  // Promise Chapter
  promiseTitleDays: string;
  promiseTitleLaunch: string;
  promiseSubtitle: string;
  promiseHoursDesign: string;
  promiseHoursDevelopment: string;
  promiseHoursTesting: string;
  
  // Portfolio Chapter
  portfolioTitle: string;
  portfolioSubtitle: string;
  portfolioLoading: string;
  portfolioError: string;
  portfolioUnavailable: string;
  portfolioPagination: string; // "из" for pagination
  
  // Process Chapter
  processTitle: string;
  processSubtitle: string;
  processAnalyzeTitle: string;
  processAnalyzeSubtitle: string;
  processDesignTitle: string;
  processDesignSubtitle: string;
  processDevTitle: string;
  processDevSubtitle: string;
  processTestTitle: string;
  processTestSubtitle: string;
  processDeployTitle: string;
  processDeploySubtitle: string;
  
  // CTA Chapter
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButton: string;
  
  // Project Card
  projectWatchDemo: string;
  projectViewCode: string;
  projectVisitSite: string;
  
  // Contact Form
  formTitle: string;
  formName: string;
  formEmail: string;
  formPhone: string;
  formProjectType: string;
  formProjectTypePlaceholder: string;
  formMessage: string;
  formMessagePlaceholder: string;
  formSubmit: string;
  formSubmitting: string;
  formSuccessTitle: string;
  formSuccessDescription: string;
  formErrorTitle: string;
  formErrorDescription: string;
  
  // Project Data
  projectAISalesTitle: string;
  projectAISalesDescription: string;
  projectCodeAnalyzerTitle: string;
  projectCodeAnalyzerDescription: string;
  projectCreativeAITitle: string;
  projectCreativeAIDescription: string;
  projectHRAITitle: string;
  projectHRAIDescription: string;
  projectSmartInventoryTitle: string;
  projectSmartInventoryDescription: string;
  projectVideoAnalyzerTitle: string;
  projectVideoAnalyzerDescription: string;
  projectAKPATitle: string;
  projectAKPADescription: string;
  projectCorporateSystemTitle: string;
  projectCorporateSystemDescription: string;
  projectTransparencyHubTitle: string;
  projectTransparencyHubDescription: string;
  projectMakeKPTitle: string;
  projectMakeKPDescription: string;
  projectMindLLMTitle: string;
  projectMindLLMDescription: string;
  projectVirAITitle: string;
  projectVirAIDescription: string;
}

export const translations: Record<Language, Translations> = {
  ru: {
    // Navigation
    contactEmail: 'Email',
    contactTelegram: 'Telegram',
    contactVia: 'Связаться через',
    
    // Hero Chapter
    heroSubbrand: '⚡ KickMVP',
    heroTitle: 'Превращаем идеи\nв реальность',
    heroSubtitle: 'От гипотезы до результата — за 5 дней',
    heroStartProject: 'Запустить проект',
    heroViewPortfolio: 'Посмотреть портфолио',
    
    // Promise Chapter
    promiseTitleDays: '5 дней до',
    promiseTitleLaunch: 'запуска',
    promiseSubtitle: 'Протестируйте свою идею максимально быстро\nи получите реальную обратную связь от пользователей',
    promiseHoursDesign: 'Часа на дизайн',
    promiseHoursDevelopment: 'Часов на разработку',
    promiseHoursTesting: 'Часов простоя',
    
    // Portfolio Chapter
    portfolioTitle: 'Портфолио успеха',
    portfolioSubtitle: 'Каждый проект — это история превращения смелой идеи в работающий продукт',
    portfolioLoading: 'Загружаем портфолио...',
    portfolioError: 'Ошибка загрузки портфолио',
    portfolioUnavailable: 'Портфолио временно недоступно',
    portfolioPagination: 'из',

    // Process Chapter
    processTitle: 'Процесс магии',
    processSubtitle: 'Превращение идеи в рабочий MVP за 5 дней — это не волшебство, а отлаженный процесс',
    processAnalyzeTitle: 'Анализ идеи',
    processAnalyzeSubtitle: 'Глубокое понимание задачи, аудитории и ключевых функций',
    processDesignTitle: 'UX/UI Design',
    processDesignSubtitle: 'Создание wireframes, прототипов и финального дизайна',
    processDevTitle: 'Разработка',
    processDevSubtitle: 'Frontend, backend, интеграции — всё необходимое для MVP',
    processTestTitle: 'Тестирование',
    processTestSubtitle: 'QA, баг-фиксы и оптимизация производительности',
    processDeployTitle: 'Деплой',
    processDeploySubtitle: 'Запуск в продакшен и передача готового MVP',

    // CTA Chapter
    ctaTitle: 'Начните свою историю',
    ctaSubtitle: 'Не ждите идеального момента. Превратите свою идею в работающий продукт уже сегодня',
    ctaButton: 'Запустить MVP за 5 дней',
    
    // Project Card
    projectWatchDemo: 'Смотреть демо',
    projectViewCode: 'Код',
    projectVisitSite: 'Перейти на сайт',
    
    // Contact Form
    formTitle: 'Расскажите о вашем проекте',
    formName: 'Имя',
    formEmail: 'Email',
    formPhone: 'Телефон (опционально)',
    formProjectType: 'Тип проекта (опционально)',
    formProjectTypePlaceholder: 'E-commerce, FinTech, SaaS...',
    formMessage: 'Опишите вашу идею',
    formMessagePlaceholder: 'Расскажите о вашем проекте, целевой аудитории и ключевых функциях...',
    formSubmit: 'Отправить заявку',
    formSubmitting: 'Отправляем...',
    formSuccessTitle: 'Заявка отправлена!',
    formSuccessDescription: 'Мы свяжемся с вами в ближайшее время',
    formErrorTitle: 'Ошибка',
    formErrorDescription: 'Не удалось отправить заявку. Попробуйте позже.',
    
    // Project Data
    projectAISalesTitle: 'AI Sales Development Representative',
    projectAISalesDescription: 'Интеллектуальная система автоматизации продаж с AI-ассистентом для работы с клиентами',
    projectCodeAnalyzerTitle: 'Smart Code Analyzer',
    projectCodeAnalyzerDescription: 'AI-powered система анализа кода с автоматическими рекомендациями по улучшению',
    projectCreativeAITitle: 'Creative AI Assistant',
    projectCreativeAIDescription: 'Творческий AI-помощник для генерации контента и креативных решений',
    projectHRAITitle: 'HR AI Management System',
    projectHRAIDescription: 'Система управления персоналом с искусственным интеллектом для автоматизации HR-процессов',
    projectSmartInventoryTitle: 'Smart Inventory System',
    projectSmartInventoryDescription: 'Интеллектуальная система управления складскими запасами с прогнозированием',
    projectVideoAnalyzerTitle: 'Video Content Analyzer',
    projectVideoAnalyzerDescription: 'AI-система анализа видеоконтента с автоматическим распознаванием и тегированием',
    projectAKPATitle: 'AKPA Business Platform',
    projectAKPADescription: 'Комплексная бизнес-платформа для управления проектами и командной работы',
    projectCorporateSystemTitle: 'Corporate System Manager',
    projectCorporateSystemDescription: 'Корпоративная система управления ресурсами и процессами предприятия',
    projectTransparencyHubTitle: 'Corporate Transparency Hub',
    projectTransparencyHubDescription: 'Платформа для обеспечения прозрачности корпоративных процессов и ESG отчетности',
    projectMakeKPTitle: 'MakeKP Proposal Generator',
    projectMakeKPDescription: 'Автоматизированная система создания коммерческих предложений с AI-помощником',
    projectMindLLMTitle: 'MindLLM Intelligence Platform',
    projectMindLLMDescription: 'Продвинутая платформа машинного обучения с большими языковыми моделями',
    projectVirAITitle: 'VirAI Finder',
    projectVirAIDescription: 'AI-система для поиска и анализа вирусного контента в социальных сетях',
  },
  
  en: {
    // Navigation
    contactEmail: 'Email',
    contactTelegram: 'Telegram',
    contactVia: 'Contact via',
    
    // Hero Chapter
    heroSubbrand: '⚡ KickMVP',
    heroTitle: 'Turning ideas\ninto reality',
    heroSubtitle: 'From hypothesis to results — in 5 days',
    heroStartProject: 'Start project',
    heroViewPortfolio: 'View portfolio',
    
    // Promise Chapter
    promiseTitleDays: '5 days to',
    promiseTitleLaunch: 'launch',
    promiseSubtitle: 'Test your idea as quickly as possible\nand get real feedback from users',
    promiseHoursDesign: 'Hours of design',
    promiseHoursDevelopment: 'Hours of development',
    promiseHoursTesting: 'Hours of downtime',
    
    // Portfolio Chapter
    portfolioTitle: 'Success Portfolio',
    portfolioSubtitle: 'Every project is a story of turning a bold idea into a working product',
    portfolioLoading: 'Loading portfolio...',
    portfolioError: 'Portfolio loading error',
    portfolioUnavailable: 'Portfolio temporarily unavailable',
    portfolioPagination: 'of',

    // Process Chapter
    processTitle: 'The process of magic',
    processSubtitle: 'Turning an idea into a working MVP in 5 days is not magic, but a well-established process',
    processAnalyzeTitle: 'Idea analysis',
    processAnalyzeSubtitle: 'Deep understanding of the task, audience, and key functions',
    processDesignTitle: 'UX/UI Design',
    processDesignSubtitle: 'Creating wireframes, prototypes, and final design',
    processDevTitle: 'Development',
    processDevSubtitle: 'Frontend, backend, integrations — everything needed for MVP',
    processTestTitle: 'Testing',
    processTestSubtitle: 'QA, bug fixes, and performance optimization',
    processDeployTitle: 'Deploy',
    processDeploySubtitle: 'Launch to production and deliver the ready MVP',
    
    // CTA Chapter
    ctaTitle: 'Start your story',
    ctaSubtitle: "Don't wait for the perfect moment. Turn your idea into a working product today",
    ctaButton: 'Launch MVP in 5 days',
    
    // Project Card
    projectWatchDemo: 'Watch demo',
    projectViewCode: 'Code',
    projectVisitSite: 'Visit site',
    
    // Contact Form
    formTitle: 'Tell us about your project',
    formName: 'Name',
    formEmail: 'Email',
    formPhone: 'Phone (optional)',
    formProjectType: 'Project type (optional)',
    formProjectTypePlaceholder: 'E-commerce, FinTech, SaaS...',
    formMessage: 'Describe your idea',
    formMessagePlaceholder: 'Tell us about your project, target audience and key features...',
    formSubmit: 'Submit request',
    formSubmitting: 'Submitting...',
    formSuccessTitle: 'Request sent!',
    formSuccessDescription: 'We will contact you soon',
    formErrorTitle: 'Error',
    formErrorDescription: 'Could not send request. Please try again later.',
    
    // Project Data
    projectAISalesTitle: 'AI Sales Development Representative',
    projectAISalesDescription: 'Intelligent sales automation system with AI assistant for client management',
    projectCodeAnalyzerTitle: 'Smart Code Analyzer',
    projectCodeAnalyzerDescription: 'AI-powered code analysis system with automatic improvement recommendations',
    projectCreativeAITitle: 'Creative AI Assistant',
    projectCreativeAIDescription: 'Creative AI assistant for content generation and creative solutions',
    projectHRAITitle: 'HR AI Management System',
    projectHRAIDescription: 'AI-powered personnel management system for HR process automation',
    projectSmartInventoryTitle: 'Smart Inventory System',
    projectSmartInventoryDescription: 'Intelligent warehouse inventory management system with forecasting',
    projectVideoAnalyzerTitle: 'Video Content Analyzer',
    projectVideoAnalyzerDescription: 'AI video content analysis system with automatic recognition and tagging',
    projectAKPATitle: 'AKPA Business Platform',
    projectAKPADescription: 'Comprehensive business platform for project management and teamwork',
    projectCorporateSystemTitle: 'Corporate System Manager',
    projectCorporateSystemDescription: 'Corporate resource and process management system',
    projectTransparencyHubTitle: 'Corporate Transparency Hub',
    projectTransparencyHubDescription: 'Platform for ensuring transparency of corporate processes and ESG reporting',
    projectMakeKPTitle: 'MakeKP Proposal Generator',
    projectMakeKPDescription: 'Automated commercial proposal creation system with AI assistant',
    projectMindLLMTitle: 'MindLLM Intelligence Platform',
    projectMindLLMDescription: 'Advanced machine learning platform with large language models',
    projectVirAITitle: 'VirAI Finder',
    projectVirAIDescription: 'AI system for finding and analyzing viral content on social networks',
  },
  
  de: {
    // Navigation
    contactEmail: 'E-Mail',
    contactTelegram: 'Telegram',
    contactVia: 'Kontakt über',
    
    // Hero Chapter
    heroSubbrand: '⚡ KickMVP',
    heroTitle: 'Ideen in\nRealität verwandeln',
    heroSubtitle: 'Von der Hypothese zum Ergebnis — in 5 Tagen',
    heroStartProject: 'Projekt starten',
    heroViewPortfolio: 'Portfolio ansehen',
    
    // Promise Chapter
    promiseTitleDays: '5 Tage bis zum',
    promiseTitleLaunch: 'Launch',
    promiseSubtitle: 'Testen Sie Ihre Idee so schnell wie möglich\nund erhalten Sie echtes Feedback von Nutzern',
    promiseHoursDesign: 'Stunden Design',
    promiseHoursDevelopment: 'Stunden Entwicklung',
    promiseHoursTesting: 'Stunden Stillstand',
    
    // Portfolio Chapter
    portfolioTitle: 'Erfolgs-Portfolio',
    portfolioSubtitle: 'Jedes Projekt ist eine Geschichte der Verwandlung einer kühnen Idee in ein funktionierendes Produkt',
    portfolioLoading: 'Portfolio wird geladen...',
    portfolioError: 'Fehler beim Laden des Portfolios',
    portfolioUnavailable: 'Portfolio vorübergehend nicht verfügbar',
    portfolioPagination: 'von',

    // Process Chapter
    processTitle: 'Der Prozess der Magie',
    processSubtitle: 'Eine Idee in 5 Tagen in ein funktionierendes MVP zu verwandeln ist keine Zauberei, sondern ein eingespielter Prozess',
    processAnalyzeTitle: 'Ideenanalyse',
    processAnalyzeSubtitle: 'Tiefes Verständnis der Aufgabe, Zielgruppe und Kernfunktionen',
    processDesignTitle: 'UX/UI Design',
    processDesignSubtitle: 'Erstellung von Wireframes, Prototypen und finalem Design',
    processDevTitle: 'Entwicklung',
    processDevSubtitle: 'Frontend, Backend, Integrationen — alles Nötige für MVP',
    processTestTitle: 'Testing',
    processTestSubtitle: 'QA, Bug-Fixes und Performance-Optimierung',
    processDeployTitle: 'Deploy',
    processDeploySubtitle: 'Produktionsstart und Übergabe des fertigen MVP',

    // CTA Chapter
    ctaTitle: 'Beginnen Sie Ihre Geschichte',
    ctaSubtitle: 'Warten Sie nicht auf den perfekten Moment. Verwandeln Sie Ihre Idee heute in ein funktionierendes Produkt',
    ctaButton: 'MVP in 5 Tagen starten',
    
    // Project Card
    projectWatchDemo: 'Demo ansehen',
    projectViewCode: 'Code',
    projectVisitSite: 'Website besuchen',
    
    // Contact Form
    formTitle: 'Erzählen Sie uns von Ihrem Projekt',
    formName: 'Name',
    formEmail: 'E-Mail',
    formPhone: 'Telefon (optional)',
    formProjectType: 'Projekttyp (optional)',
    formProjectTypePlaceholder: 'E-Commerce, FinTech, SaaS...',
    formMessage: 'Beschreiben Sie Ihre Idee',
    formMessagePlaceholder: 'Erzählen Sie uns von Ihrem Projekt, der Zielgruppe und den Kernfunktionen...',
    formSubmit: 'Anfrage senden',
    formSubmitting: 'Wird gesendet...',
    formSuccessTitle: 'Anfrage gesendet!',
    formSuccessDescription: 'Wir werden uns bald bei Ihnen melden',
    formErrorTitle: 'Fehler',
    formErrorDescription: 'Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.',
    
    // Project Data
    projectAISalesTitle: 'AI Sales Development Representative',
    projectAISalesDescription: 'Intelligentes Vertriebsautomatisierungssystem mit KI-Assistent für Kundenmanagement',
    projectCodeAnalyzerTitle: 'Smart Code Analyzer',
    projectCodeAnalyzerDescription: 'KI-gestütztes Code-Analysesystem mit automatischen Verbesserungsempfehlungen',
    projectCreativeAITitle: 'Creative AI Assistant',
    projectCreativeAIDescription: 'Kreativer KI-Assistent für Content-Generierung und kreative Lösungen',
    projectHRAITitle: 'HR AI Management System',
    projectHRAIDescription: 'KI-gestütztes Personalverwaltungssystem zur Automatisierung von HR-Prozessen',
    projectSmartInventoryTitle: 'Smart Inventory System',
    projectSmartInventoryDescription: 'Intelligentes Lagerverwaltungssystem mit Prognosen',
    projectVideoAnalyzerTitle: 'Video Content Analyzer',
    projectVideoAnalyzerDescription: 'KI-System zur Videoinhalt-Analyse mit automatischer Erkennung und Tagging',
    projectAKPATitle: 'AKPA Business Platform',
    projectAKPADescription: 'Umfassende Business-Plattform für Projektmanagement und Teamarbeit',
    projectCorporateSystemTitle: 'Corporate System Manager',
    projectCorporateSystemDescription: 'Unternehmens-Ressourcen- und Prozessverwaltungssystem',
    projectTransparencyHubTitle: 'Corporate Transparency Hub',
    projectTransparencyHubDescription: 'Plattform zur Gewährleistung der Transparenz von Unternehmensprozessen und ESG-Berichterstattung',
    projectMakeKPTitle: 'MakeKP Proposal Generator',
    projectMakeKPDescription: 'Automatisiertes System zur Erstellung von Geschäftsvorschlägen mit KI-Assistent',
    projectMindLLMTitle: 'MindLLM Intelligence Platform',
    projectMindLLMDescription: 'Fortgeschrittene Machine-Learning-Plattform mit großen Sprachmodellen',
    projectVirAITitle: 'VirAI Finder',
    projectVirAIDescription: 'KI-System zum Finden und Analysieren von viralem Content in sozialen Netzwerken',
  },
  
  fr: {
    // Navigation
    contactEmail: 'Email',
    contactTelegram: 'Telegram',
    contactVia: 'Contacter via',
    
    // Hero Chapter
    heroSubbrand: '⚡ KickMVP',
    heroTitle: 'Transformer les idées\nen réalité',
    heroSubtitle: 'De l\'hypothèse aux résultats — en 5 jours',
    heroStartProject: 'Démarrer le projet',
    heroViewPortfolio: 'Voir le portfolio',
    
    // Promise Chapter
    promiseTitleDays: '5 jours jusqu\'au',
    promiseTitleLaunch: 'lancement',
    promiseSubtitle: 'Testez votre idée le plus rapidement possible\net obtenez de vrais retours des utilisateurs',
    promiseHoursDesign: 'Heures de design',
    promiseHoursDevelopment: 'Heures de développement',
    promiseHoursTesting: 'Heures d\'arrêt',
    
    // Portfolio Chapter
    portfolioTitle: 'Portfolio de succès',
    portfolioSubtitle: 'Chaque projet est une histoire de transformation d\'une idée audacieuse en produit fonctionnel',
    portfolioLoading: 'Chargement du portfolio...',
    portfolioError: 'Erreur de chargement du portfolio',
    portfolioUnavailable: 'Portfolio temporairement indisponible',
    portfolioPagination: 'sur',

    // Process Chapter
    processTitle: 'Le processus magique',
    processSubtitle: 'Transformer une idée en MVP fonctionnel en 5 jours n\'est pas de la magie, mais un processus bien rodé',
    processAnalyzeTitle: 'Analyse d\'idée',
    processAnalyzeSubtitle: 'Compréhension profonde de la tâche, du public et des fonctions clés',
    processDesignTitle: 'UX/UI Design',
    processDesignSubtitle: 'Création de wireframes, prototypes et design final',
    processDevTitle: 'Développement',
    processDevSubtitle: 'Frontend, backend, intégrations — tout le nécessaire pour MVP',
    processTestTitle: 'Tests',
    processTestSubtitle: 'QA, corrections de bugs et optimisation des performances',
    processDeployTitle: 'Déploiement',
    processDeploySubtitle: 'Lancement en production et livraison du MVP fini',

    // CTA Chapter
    ctaTitle: 'Commencez votre histoire',
    ctaSubtitle: 'N\'attendez pas le moment parfait. Transformez votre idée en produit fonctionnel dès aujourd\'hui',
    ctaButton: 'Lancer MVP en 5 jours',
    
    // Project Card
    projectWatchDemo: 'Voir la démo',
    projectViewCode: 'Code',
    projectVisitSite: 'Visiter le site',
    
    // Contact Form
    formTitle: 'Parlez-nous de votre projet',
    formName: 'Nom',
    formEmail: 'Email',
    formPhone: 'Téléphone (optionnel)',
    formProjectType: 'Type de projet (optionnel)',
    formProjectTypePlaceholder: 'E-commerce, FinTech, SaaS...',
    formMessage: 'Décrivez votre idée',
    formMessagePlaceholder: 'Parlez-nous de votre projet, du public cible et des fonctionnalités clés...',
    formSubmit: 'Envoyer la demande',
    formSubmitting: 'Envoi en cours...',
    formSuccessTitle: 'Demande envoyée !',
    formSuccessDescription: 'Nous vous contacterons bientôt',
    formErrorTitle: 'Erreur',
    formErrorDescription: 'Impossible d\'envoyer la demande. Veuillez réessayer plus tard.',
    
    // Project Data
    projectAISalesTitle: 'AI Sales Development Representative',
    projectAISalesDescription: 'Système intelligent d\'automatisation des ventes avec assistant IA pour la gestion client',
    projectCodeAnalyzerTitle: 'Smart Code Analyzer',
    projectCodeAnalyzerDescription: 'Système d\'analyse de code alimenté par IA avec recommandations d\'amélioration automatiques',
    projectCreativeAITitle: 'Creative AI Assistant',
    projectCreativeAIDescription: 'Assistant IA créatif pour la génération de contenu et les solutions créatives',
    projectHRAITitle: 'HR AI Management System',
    projectHRAIDescription: 'Système de gestion du personnel alimenté par IA pour l\'automatisation des processus RH',
    projectSmartInventoryTitle: 'Smart Inventory System',
    projectSmartInventoryDescription: 'Système intelligent de gestion d\'inventaire d\'entrepôt avec prévisions',
    projectVideoAnalyzerTitle: 'Video Content Analyzer',
    projectVideoAnalyzerDescription: 'Système IA d\'analyse de contenu vidéo avec reconnaissance et étiquetage automatiques',
    projectAKPATitle: 'AKPA Business Platform',
    projectAKPADescription: 'Plateforme business complète pour la gestion de projet et le travail d\'équipe',
    projectCorporateSystemTitle: 'Corporate System Manager',
    projectCorporateSystemDescription: 'Système de gestion des ressources et processus d\'entreprise',
    projectTransparencyHubTitle: 'Corporate Transparency Hub',
    projectTransparencyHubDescription: 'Plateforme pour assurer la transparence des processus d\'entreprise et le reporting ESG',
    projectMakeKPTitle: 'MakeKP Proposal Generator',
    projectMakeKPDescription: 'Système automatisé de création de propositions commerciales avec assistant IA',
    projectMindLLMTitle: 'MindLLM Intelligence Platform',
    projectMindLLMDescription: 'Plateforme avancée d\'apprentissage automatique avec de grands modèles de langage',
    projectVirAITitle: 'VirAI Finder',
    projectVirAIDescription: 'Système IA pour trouver et analyser le contenu viral sur les réseaux sociaux',
  },
  
  it: {
    // Navigation
    contactEmail: 'Email',
    contactTelegram: 'Telegram',
    contactVia: 'Contatta tramite',
    
    // Hero Chapter
    heroSubbrand: '⚡ KickMVP',
    heroTitle: 'Trasformare le idee\nin realtà',
    heroSubtitle: 'Dall\'ipotesi ai risultati — in 5 giorni',
    heroStartProject: 'Avvia progetto',
    heroViewPortfolio: 'Vedi portfolio',
    
    // Promise Chapter
    promiseTitleDays: '5 giorni al',
    promiseTitleLaunch: 'lancio',
    promiseSubtitle: 'Testa la tua idea il più velocemente possibile\ne ottieni feedback reali dagli utenti',
    promiseHoursDesign: 'Ore di design',
    promiseHoursDevelopment: 'Ore di sviluppo',
    promiseHoursTesting: 'Ore di fermo',
    
    // Portfolio Chapter
    portfolioTitle: 'Portfolio di successo',
    portfolioSubtitle: 'Ogni progetto è una storia di trasformazione di un\'idea audace in un prodotto funzionante',
    portfolioLoading: 'Caricamento portfolio...',
    portfolioError: 'Errore nel caricamento del portfolio',
    portfolioUnavailable: 'Portfolio temporaneamente non disponibile',
    portfolioPagination: 'di',

    // Process Chapter
    processTitle: 'Il processo magico',
    processSubtitle: 'Trasformare un\'idea in un MVP funzionante in 5 giorni non è magia, ma un processo collaudato',
    processAnalyzeTitle: 'Analisi dell\'idea',
    processAnalyzeSubtitle: 'Comprensione profonda del compito, del pubblico e delle funzioni chiave',
    processDesignTitle: 'UX/UI Design',
    processDesignSubtitle: 'Creazione di wireframe, prototipi e design finale',
    processDevTitle: 'Sviluppo',
    processDevSubtitle: 'Frontend, backend, integrazioni — tutto il necessario per MVP',
    processTestTitle: 'Testing',
    processTestSubtitle: 'QA, correzioni di bug e ottimizzazione delle prestazioni',
    processDeployTitle: 'Deploy',
    processDeploySubtitle: 'Lancio in produzione e consegna dell\'MVP finito',

    // CTA Chapter
    ctaTitle: 'Inizia la tua storia',
    ctaSubtitle: 'Non aspettare il momento perfetto. Trasforma la tua idea in un prodotto funzionante oggi',
    ctaButton: 'Lancia MVP in 5 giorni',
    
    // Project Card
    projectWatchDemo: 'Guarda demo',
    projectViewCode: 'Codice',
    projectVisitSite: 'Visita sito',
    
    // Contact Form
    formTitle: 'Raccontaci del tuo progetto',
    formName: 'Nome',
    formEmail: 'Email',
    formPhone: 'Telefono (opzionale)',
    formProjectType: 'Tipo di progetto (opzionale)',
    formProjectTypePlaceholder: 'E-commerce, FinTech, SaaS...',
    formMessage: 'Descrivi la tua idea',
    formMessagePlaceholder: 'Raccontaci del tuo progetto, del pubblico target e delle funzionalità chiave...',
    formSubmit: 'Invia richiesta',
    formSubmitting: 'Invio in corso...',
    formSuccessTitle: 'Richiesta inviata!',
    formSuccessDescription: 'Ti contatteremo presto',
    formErrorTitle: 'Errore',
    formErrorDescription: 'Impossibile inviare la richiesta. Riprova più tardi.',
    
    // Project Data
    projectAISalesTitle: 'AI Sales Development Representative',
    projectAISalesDescription: 'Sistema intelligente di automazione vendite con assistente IA per la gestione clienti',
    projectCodeAnalyzerTitle: 'Smart Code Analyzer',
    projectCodeAnalyzerDescription: 'Sistema di analisi del codice alimentato da IA con raccomandazioni di miglioramento automatiche',
    projectCreativeAITitle: 'Creative AI Assistant',
    projectCreativeAIDescription: 'Assistente IA creativo per la generazione di contenuti e soluzioni creative',
    projectHRAITitle: 'HR AI Management System',
    projectHRAIDescription: 'Sistema di gestione del personale alimentato da IA per l\'automazione dei processi HR',
    projectSmartInventoryTitle: 'Smart Inventory System',
    projectSmartInventoryDescription: 'Sistema intelligente di gestione inventario magazzino con previsioni',
    projectVideoAnalyzerTitle: 'Video Content Analyzer',
    projectVideoAnalyzerDescription: 'Sistema IA di analisi contenuti video con riconoscimento e tagging automatici',
    projectAKPATitle: 'AKPA Business Platform',
    projectAKPADescription: 'Piattaforma business completa per la gestione progetti e il lavoro di squadra',
    projectCorporateSystemTitle: 'Corporate System Manager',
    projectCorporateSystemDescription: 'Sistema di gestione risorse e processi aziendali',
    projectTransparencyHubTitle: 'Corporate Transparency Hub',
    projectTransparencyHubDescription: 'Piattaforma per garantire la trasparenza dei processi aziendali e il reporting ESG',
    projectMakeKPTitle: 'MakeKP Proposal Generator',
    projectMakeKPDescription: 'Sistema automatizzato di creazione proposte commerciali con assistente IA',
    projectMindLLMTitle: 'MindLLM Intelligence Platform',
    projectMindLLMDescription: 'Piattaforma avanzata di machine learning con grandi modelli linguistici',
    projectVirAITitle: 'VirAI Finder',
    projectVirAIDescription: 'Sistema IA per trovare e analizzare contenuti virali sui social network',
  },
  
  es: {
    // Navigation
    contactEmail: 'Email',
    contactTelegram: 'Telegram',
    contactVia: 'Contactar vía',
    
    // Hero Chapter
    heroSubbrand: '⚡ KickMVP',
    heroTitle: 'Convertir ideas\nen realidad',
    heroSubtitle: 'De la hipótesis a los resultados — en 5 días',
    heroStartProject: 'Iniciar proyecto',
    heroViewPortfolio: 'Ver portfolio',
    
    // Promise Chapter
    promiseTitleDays: '5 días hasta el',
    promiseTitleLaunch: 'lanzamiento',
    promiseSubtitle: 'Prueba tu idea lo más rápido posible\ny obtén retroalimentación real de los usuarios',
    promiseHoursDesign: 'Horas de diseño',
    promiseHoursDevelopment: 'Horas de desarrollo',
    promiseHoursTesting: 'Horas de inactividad',
    
    // Portfolio Chapter
    portfolioTitle: 'Portfolio de éxito',
    portfolioSubtitle: 'Cada proyecto es una historia de transformación de una idea audaz en un producto funcional',
    portfolioLoading: 'Cargando portfolio...',
    portfolioError: 'Error al cargar el portfolio',
    portfolioUnavailable: 'Portfolio temporalmente no disponible',
    portfolioPagination: 'de',

    // Process Chapter
    processTitle: 'El proceso mágico',
    processSubtitle: 'Transformar una idea en un MVP funcional en 5 días no es magia, sino un proceso bien establecido',
    processAnalyzeTitle: 'Análisis de idea',
    processAnalyzeSubtitle: 'Comprensión profunda de la tarea, audiencia y funciones clave',
    processDesignTitle: 'UX/UI Design',
    processDesignSubtitle: 'Creación de wireframes, prototipos y diseño final',
    processDevTitle: 'Desarrollo',
    processDevSubtitle: 'Frontend, backend, integraciones — todo lo necesario para MVP',
    processTestTitle: 'Testing',
    processTestSubtitle: 'QA, corrección de errores y optimización de rendimiento',
    processDeployTitle: 'Deploy',
    processDeploySubtitle: 'Lanzamiento a producción y entrega del MVP terminado',

    // CTA Chapter
    ctaTitle: 'Comienza tu historia',
    ctaSubtitle: 'No esperes el momento perfecto. Convierte tu idea en un producto funcional hoy',
    ctaButton: 'Lanzar MVP en 5 días',
    
    // Project Card
    projectWatchDemo: 'Ver demo',
    projectViewCode: 'Código',
    projectVisitSite: 'Visitar sitio',
    
    // Contact Form
    formTitle: 'Cuéntanos sobre tu proyecto',
    formName: 'Nombre',
    formEmail: 'Email',
    formPhone: 'Teléfono (opcional)',
    formProjectType: 'Tipo de proyecto (opcional)',
    formProjectTypePlaceholder: 'E-commerce, FinTech, SaaS...',
    formMessage: 'Describe tu idea',
    formMessagePlaceholder: 'Cuéntanos sobre tu proyecto, audiencia objetivo y características clave...',
    formSubmit: 'Enviar solicitud',
    formSubmitting: 'Enviando...',
    formSuccessTitle: '¡Solicitud enviada!',
    formSuccessDescription: 'Te contactaremos pronto',
    formErrorTitle: 'Error',
    formErrorDescription: 'No se pudo enviar la solicitud. Por favor intenta más tarde.',
    
    // Project Data
    projectAISalesTitle: 'AI Sales Development Representative',
    projectAISalesDescription: 'Sistema inteligente de automatización de ventas con asistente IA para gestión de clientes',
    projectCodeAnalyzerTitle: 'Smart Code Analyzer',
    projectCodeAnalyzerDescription: 'Sistema de análisis de código con IA con recomendaciones de mejora automáticas',
    projectCreativeAITitle: 'Creative AI Assistant',
    projectCreativeAIDescription: 'Asistente IA creativo para generación de contenido y soluciones creativas',
    projectHRAITitle: 'HR AI Management System',
    projectHRAIDescription: 'Sistema de gestión de personal con IA para automatización de procesos de RRHH',
    projectSmartInventoryTitle: 'Smart Inventory System',
    projectSmartInventoryDescription: 'Sistema inteligente de gestión de inventario de almacén con pronósticos',
    projectVideoAnalyzerTitle: 'Video Content Analyzer',
    projectVideoAnalyzerDescription: 'Sistema IA de análisis de contenido de video con reconocimiento y etiquetado automáticos',
    projectAKPATitle: 'AKPA Business Platform',
    projectAKPADescription: 'Plataforma de negocios integral para gestión de proyectos y trabajo en equipo',
    projectCorporateSystemTitle: 'Corporate System Manager',
    projectCorporateSystemDescription: 'Sistema de gestión de recursos y procesos corporativos',
    projectTransparencyHubTitle: 'Corporate Transparency Hub',
    projectTransparencyHubDescription: 'Plataforma para garantizar la transparencia de procesos corporativos y reportes ESG',
    projectMakeKPTitle: 'MakeKP Proposal Generator',
    projectMakeKPDescription: 'Sistema automatizado de creación de propuestas comerciales con asistente IA',
    projectMindLLMTitle: 'MindLLM Intelligence Platform',
    projectMindLLMDescription: 'Plataforma avanzada de machine learning con grandes modelos de lenguaje',
    projectVirAITitle: 'VirAI Finder',
    projectVirAIDescription: 'Sistema IA para encontrar y analizar contenido viral en redes sociales',
  },
  
  pt: {
    // Navigation
    contactEmail: 'Email',
    contactTelegram: 'Telegram',
    contactVia: 'Contactar via',
    
    // Hero Chapter
    heroSubbrand: '⚡ KickMVP',
    heroTitle: 'Transformar ideias\nem realidade',
    heroSubtitle: 'Da hipótese aos resultados — em 5 dias',
    heroStartProject: 'Iniciar projeto',
    heroViewPortfolio: 'Ver portfólio',
    
    // Promise Chapter
    promiseTitleDays: '5 dias até o',
    promiseTitleLaunch: 'lançamento',
    promiseSubtitle: 'Teste sua ideia o mais rápido possível\ne obtenha feedback real dos usuários',
    promiseHoursDesign: 'Horas de design',
    promiseHoursDevelopment: 'Horas de desenvolvimento',
    promiseHoursTesting: 'Horas de inatividade',
    
    // Portfolio Chapter
    portfolioTitle: 'Portfólio de sucesso',
    portfolioSubtitle: 'Cada projeto é uma história de transformação de uma ideia ousada em um produto funcional',
    portfolioLoading: 'Carregando portfólio...',
    portfolioError: 'Erro ao carregar portfólio',
    portfolioUnavailable: 'Portfólio temporariamente indisponível',
    portfolioPagination: 'de',

    // Process Chapter
    processTitle: 'O processo mágico',
    processSubtitle: 'Transformar uma ideia em um MVP funcional em 5 dias não é mágica, mas um processo bem estabelecido',
    processAnalyzeTitle: 'Análise da ideia',
    processAnalyzeSubtitle: 'Compreensão profunda da tarefa, audiência e funções principais',
    processDesignTitle: 'UX/UI Design',
    processDesignSubtitle: 'Criação de wireframes, protótipos e design final',
    processDevTitle: 'Desenvolvimento',
    processDevSubtitle: 'Frontend, backend, integrações — tudo necessário para MVP',
    processTestTitle: 'Testes',
    processTestSubtitle: 'QA, correção de bugs e otimização de performance',
    processDeployTitle: 'Deploy',
    processDeploySubtitle: 'Lançamento em produção e entrega do MVP pronto',

    // CTA Chapter
    ctaTitle: 'Comece sua história',
    ctaSubtitle: 'Não espere pelo momento perfeito. Transforme sua ideia em um produto funcional hoje',
    ctaButton: 'Lançar MVP em 5 dias',
    
    // Project Card
    projectWatchDemo: 'Ver demo',
    projectViewCode: 'Código',
    projectVisitSite: 'Visitar site',
    
    // Contact Form
    formTitle: 'Conte-nos sobre seu projeto',
    formName: 'Nome',
    formEmail: 'Email',
    formPhone: 'Telefone (opcional)',
    formProjectType: 'Tipo de projeto (opcional)',
    formProjectTypePlaceholder: 'E-commerce, FinTech, SaaS...',
    formMessage: 'Descreva sua ideia',
    formMessagePlaceholder: 'Conte-nos sobre seu projeto, público-alvo e recursos principais...',
    formSubmit: 'Enviar solicitação',
    formSubmitting: 'Enviando...',
    formSuccessTitle: 'Solicitação enviada!',
    formSuccessDescription: 'Entraremos em contato em breve',
    formErrorTitle: 'Erro',
    formErrorDescription: 'Não foi possível enviar a solicitação. Tente novamente mais tarde.',
    
    // Project Data
    projectAISalesTitle: 'AI Sales Development Representative',
    projectAISalesDescription: 'Sistema inteligente de automação de vendas com assistente IA para gestão de clientes',
    projectCodeAnalyzerTitle: 'Smart Code Analyzer',
    projectCodeAnalyzerDescription: 'Sistema de análise de código com IA com recomendações de melhoria automáticas',
    projectCreativeAITitle: 'Creative AI Assistant',
    projectCreativeAIDescription: 'Assistente IA criativo para geração de conteúdo e soluções criativas',
    projectHRAITitle: 'HR AI Management System',
    projectHRAIDescription: 'Sistema de gestão de pessoal com IA para automação de processos de RH',
    projectSmartInventoryTitle: 'Smart Inventory System',
    projectSmartInventoryDescription: 'Sistema inteligente de gestão de estoque de armazém com previsões',
    projectVideoAnalyzerTitle: 'Video Content Analyzer',
    projectVideoAnalyzerDescription: 'Sistema IA de análise de conteúdo de vídeo com reconhecimento e marcação automáticos',
    projectAKPATitle: 'AKPA Business Platform',
    projectAKPADescription: 'Plataforma de negócios abrangente para gestão de projetos e trabalho em equipe',
    projectCorporateSystemTitle: 'Corporate System Manager',
    projectCorporateSystemDescription: 'Sistema de gestão de recursos e processos corporativos',
    projectTransparencyHubTitle: 'Corporate Transparency Hub',
    projectTransparencyHubDescription: 'Plataforma para garantir transparência de processos corporativos e relatórios ESG',
    projectMakeKPTitle: 'MakeKP Proposal Generator',
    projectMakeKPDescription: 'Sistema automatizado de criação de propostas comerciais com assistente IA',
    projectMindLLMTitle: 'MindLLM Intelligence Platform',
    projectMindLLMDescription: 'Plataforma avançada de machine learning com grandes modelos de linguagem',
    projectVirAITitle: 'VirAI Finder',
    projectVirAIDescription: 'Sistema IA para encontrar e analisar conteúdo viral em redes sociais',
  }
};

// Language detection and management
export const detectLanguage = (): Language => {
  const supportedLanguages: Language[] = ['ru', 'en', 'de', 'fr', 'it', 'es', 'pt'];
  
  // Check URL parameters first (for direct links with lang parameter)
  const urlParams = new URLSearchParams(window.location.search);
  const urlLang = urlParams.get('lang') as Language;
  if (urlLang && supportedLanguages.includes(urlLang)) {
    return urlLang;
  }
  
  // Check localStorage second
  const saved = localStorage.getItem('language') as Language;
  if (saved && supportedLanguages.includes(saved)) {
    return saved;
  }
  
  // Detect from browser languages (check all preferred languages, not just the first one)
  const browserLanguages = navigator.languages || [navigator.language];
  
  for (const browserLang of browserLanguages) {
    const lang = browserLang.toLowerCase();
    
    // Direct matches
    if (lang.startsWith('ru')) return 'ru';
    if (lang.startsWith('de')) return 'de';
    if (lang.startsWith('fr')) return 'fr';
    if (lang.startsWith('it')) return 'it';
    if (lang.startsWith('es')) return 'es';
    if (lang.startsWith('pt')) return 'pt';
    
    // Regional variants
    if (lang.includes('ru') || lang.includes('by') || lang.includes('kz') || lang.includes('ua')) return 'ru';
    if (lang.includes('de') || lang.includes('at') || lang.includes('ch')) return 'de';
    if (lang.includes('fr') || lang.includes('ca') || lang.includes('be')) return 'fr';
    if (lang.includes('it') || lang.includes('sm') || lang.includes('va')) return 'it';
    if (lang.includes('es') || lang.includes('mx') || lang.includes('ar') || lang.includes('co') || lang.includes('cl')) return 'es';
    if (lang.includes('pt') || lang.includes('br')) return 'pt';
  }
  
  // Fallback: Try to detect region from timezone (basic heuristic)
  try {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (timezone.includes('Europe/Moscow') || timezone.includes('Europe/Kiev') || timezone.includes('Asia/Almaty')) return 'ru';
    if (timezone.includes('Europe/Berlin') || timezone.includes('Europe/Vienna') || timezone.includes('Europe/Zurich')) return 'de';
    if (timezone.includes('Europe/Paris') || timezone.includes('Europe/Brussels')) return 'fr';
    if (timezone.includes('Europe/Rome') || timezone.includes('Europe/Vatican')) return 'it';
    if (timezone.includes('Europe/Madrid') || timezone.includes('America/Mexico_City') || timezone.includes('America/Argentina')) return 'es';
    if (timezone.includes('Europe/Lisbon') || timezone.includes('America/Sao_Paulo')) return 'pt';
  } catch (error) {
    console.log('Timezone detection failed:', error);
  }
  
  // Try geolocation-based detection as last resort
  try {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // This is async, so we'll just log it for future improvements
          console.log('Geolocation detected for future language optimization:', position.coords);
        },
        (error) => {
          console.log('Geolocation detection failed:', error);
        },
        { timeout: 1000, enableHighAccuracy: false }
      );
    }
  } catch (error) {
    console.log('Geolocation not available:', error);
  }
  
  // Default to English for AI/search engine optimization
  return 'en';
};

export const setLanguage = (lang: Language) => {
  localStorage.setItem('language', lang);
};

export const useTranslation = (language: Language) => {
  return translations[language];
};

export const getLanguageInfo = (lang: Language) => {
  const languageInfo = {
    ru: { name: 'Русский', flag: '🇷🇺' },
    en: { name: 'English', flag: '🇺🇸' },
    de: { name: 'Deutsch', flag: '🇩🇪' },
    fr: { name: 'Français', flag: '🇫🇷' },
    it: { name: 'Italiano', flag: '🇮🇹' },
    es: { name: 'Español', flag: '🇪🇸' },
    pt: { name: 'Português', flag: '🇵🇹' }
  };
  return languageInfo[lang];
};
