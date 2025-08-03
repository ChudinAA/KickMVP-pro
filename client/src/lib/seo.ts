
import { Language } from './i18n';

export const updateMetaForLanguage = (language: Language) => {
  const titles = {
    ru: 'KickMVP - Превращаем идеи в реальность за 5 дней | MVP разработка',
    en: 'KickMVP - Turning ideas into reality in 5 days | MVP development',
    de: 'KickMVP - Ideen in 5 Tagen in die Realität umsetzen | MVP Entwicklung',
    fr: 'KickMVP - Transformer les idées en réalité en 5 jours | Développement MVP',
    it: 'KickMVP - Trasformare le idee in realtà in 5 giorni | Sviluppo MVP',
    es: 'KickMVP - Convertir ideas en realidad en 5 días | Desarrollo MVP',
    pt: 'KickMVP - Transformar ideias em realidade em 5 dias | Desenvolvimento MVP'
  };

  const descriptions = {
    ru: '🚀 Создаем MVP за 5 дней. От гипотезы до результата - протестируйте свою идею максимально быстро и получите реальную обратную связь от пользователей.',
    en: '🚀 Create MVP in 5 days. From hypothesis to results - test your idea as quickly as possible and get real feedback from users.',
    de: '🚀 MVP in 5 Tagen erstellen. Von der Hypothese zu Ergebnissen - testen Sie Ihre Idee so schnell wie möglich und erhalten Sie echtes Feedback von Nutzern.',
    fr: '🚀 Créer un MVP en 5 jours. De l\'hypothèse aux résultats - testez votre idée le plus rapidement possible et obtenez de vrais retours des utilisateurs.',
    it: '🚀 Creare MVP in 5 giorni. Dall\'ipotesi ai risultati - testa la tua idea il più velocemente possibile e ottieni feedback reali dagli utenti.',
    es: '🚀 Crear MVP en 5 días. De la hipótesis a los resultados - prueba tu idea lo más rápido posible y obtén retroalimentación real de los usuarios.',
    pt: '🚀 Criar MVP em 5 dias. Da hipótese aos resultados - teste sua ideia o mais rápido possível e obtenha feedback real dos usuários.'
  };

  const keywords = {
    ru: 'MVP разработка, создание MVP, быстрая разработка, стартап, AI разработка, веб-разработка, мобильная разработка, прототип, тестирование идей, KickMVP',
    en: 'MVP development, create MVP, rapid development, startup, AI development, web development, mobile development, prototype, idea testing, KickMVP',
    de: 'MVP Entwicklung, MVP erstellen, schnelle Entwicklung, Startup, AI Entwicklung, Webentwicklung, mobile Entwicklung, Prototyp, Ideentest, KickMVP',
    fr: 'développement MVP, créer MVP, développement rapide, startup, développement IA, développement web, développement mobile, prototype, test d\'idée, KickMVP',
    it: 'sviluppo MVP, creare MVP, sviluppo rapido, startup, sviluppo AI, sviluppo web, sviluppo mobile, prototipo, test idea, KickMVP',
    es: 'desarrollo MVP, crear MVP, desarrollo rápido, startup, desarrollo AI, desarrollo web, desarrollo móvil, prototipo, prueba de idea, KickMVP',
    pt: 'desenvolvimento MVP, criar MVP, desenvolvimento rápido, startup, desenvolvimento AI, desenvolvimento web, desenvolvimento móvel, protótipo, teste de ideia, KickMVP'
  };

  // Update document title
  document.title = titles[language];

  // Update meta description
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute('content', descriptions[language]);
  }

  // Update meta keywords
  const metaKeywords = document.querySelector('meta[name="keywords"]');
  if (metaKeywords) {
    metaKeywords.setAttribute('content', keywords[language]);
  }

  // Update Open Graph title
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', titles[language]);
  }

  // Update Open Graph description
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) {
    ogDescription.setAttribute('content', descriptions[language]);
  }

  // Update Twitter title
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) {
    twitterTitle.setAttribute('content', titles[language]);
  }

  // Update Twitter description
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (twitterDescription) {
    twitterDescription.setAttribute('content', descriptions[language]);
  }

  // Update lang attribute
  document.documentElement.lang = language;

  // Update canonical URL
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    const url = language === 'en' ? 'https://kickmvp.com' : `https://kickmvp.com?lang=${language}`;
    canonical.setAttribute('href', url);
  }

  console.log(`SEO optimized for language: ${language}`);
};

export const generateStructuredData = (language: Language) => {
  const data = {
    ru: {
      name: 'KickMVP',
      description: 'Создаем MVP за 5 дней. От гипотезы до результата - протестируйте свою идею максимально быстро.',
      offers: [
        {
          name: 'AI MVP Development',
          description: 'Создание AI-powered MVP за 5 дней'
        },
        {
          name: 'Web MVP Development',
          description: 'Создание веб-приложений MVP за 5 дней'
        },
        {
          name: 'Mobile MVP Development',
          description: 'Создание мобильных MVP за 5 дней'
        }
      ]
    },
    en: {
      name: 'KickMVP',
      description: 'Create MVP in 5 days. From hypothesis to results - test your idea as quickly as possible.',
      offers: [
        {
          name: 'AI MVP Development',
          description: 'Creating AI-powered MVP in 5 days'
        },
        {
          name: 'Web MVP Development',
          description: 'Creating web application MVP in 5 days'
        },
        {
          name: 'Mobile MVP Development',
          description: 'Creating mobile MVP in 5 days'
        }
      ]
    },
    de: {
      name: 'KickMVP',
      description: 'MVP in 5 Tagen erstellen. Von der Hypothese zu Ergebnissen - testen Sie Ihre Idee so schnell wie möglich.',
      offers: [
        {
          name: 'AI MVP Entwicklung',
          description: 'Erstellung von AI-powered MVP in 5 Tagen'
        },
        {
          name: 'Web MVP Entwicklung',
          description: 'Erstellung von Webanwendungs-MVP in 5 Tagen'
        },
        {
          name: 'Mobile MVP Entwicklung',
          description: 'Erstellung von mobilen MVP in 5 Tagen'
        }
      ]
    },
    fr: {
      name: 'KickMVP',
      description: 'Créer un MVP en 5 jours. De l\'hypothèse aux résultats - testez votre idée le plus rapidement possible.',
      offers: [
        {
          name: 'Développement MVP IA',
          description: 'Création de MVP alimenté par IA en 5 jours'
        },
        {
          name: 'Développement MVP Web',
          description: 'Création d\'applications web MVP en 5 jours'
        },
        {
          name: 'Développement MVP Mobile',
          description: 'Création de MVP mobiles en 5 jours'
        }
      ]
    },
    it: {
      name: 'KickMVP',
      description: 'Creare MVP in 5 giorni. Dall\'ipotesi ai risultati - testa la tua idea il più velocemente possibile.',
      offers: [
        {
          name: 'Sviluppo MVP AI',
          description: 'Creazione di MVP alimentato da AI in 5 giorni'
        },
        {
          name: 'Sviluppo MVP Web',
          description: 'Creazione di applicazioni web MVP in 5 giorni'
        },
        {
          name: 'Sviluppo MVP Mobile',
          description: 'Creazione di MVP mobili in 5 giorni'
        }
      ]
    },
    es: {
      name: 'KickMVP',
      description: 'Crear MVP en 5 días. De la hipótesis a los resultados - prueba tu idea lo más rápido posible.',
      offers: [
        {
          name: 'Desarrollo MVP IA',
          description: 'Creación de MVP impulsado por IA en 5 días'
        },
        {
          name: 'Desarrollo MVP Web',
          description: 'Creación de aplicaciones web MVP en 5 días'
        },
        {
          name: 'Desarrollo MVP Móvil',
          description: 'Creación de MVP móviles en 5 días'
        }
      ]
    },
    pt: {
      name: 'KickMVP',
      description: 'Criar MVP em 5 dias. Da hipótese aos resultados - teste sua ideia o mais rápido possível.',
      offers: [
        {
          name: 'Desenvolvimento MVP IA',
          description: 'Criação de MVP alimentado por IA em 5 dias'
        },
        {
          name: 'Desenvolvimento MVP Web',
          description: 'Criação de aplicações web MVP em 5 dias'
        },
        {
          name: 'Desenvolvimento MVP Mobile',
          description: 'Criação de MVP móveis em 5 dias'
        }
      ]
    }
  };

  return data[language];
};
