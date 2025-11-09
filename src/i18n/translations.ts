export type Language = 'en' | 'ru';

export const translations = {
  ru: {
    nav: {
      investors: 'Инвесторам',
      portfolio: 'Портфолио',
      projects: 'Проекты',
      ideas: 'Идеи',
      contacts: 'Контакты',
    },
    common: {
      studioName: 'Q354 Студия стартапов',
      languageSwitch: 'EN',
      conceptPrototype: ' Концептуальный прототип — этот веб-сайт отражает наше видение Q354 Startup Studio. Реальные проекты и предложения будут запущены в ближайшем будущем.',
    },
    pages: {
      homePage: 'Q354 — это стартап-студия, где инновации рождаются из практики. Мы объединяем команду экспертов, менеджеров по продуктам, инженеров и визионеров, чтобы запускать быстрые, тестируемые и масштабируемые цифровые продукты. Наша миссия: создавать технологии, которые решают реальные проблемы. Быстро проверять идеи и превращать их в устойчивый бизнес.',
      investors: {
        title: 'Инвесторам',
        description: 'Мы стремимся к сотрудничеству с инвесторами, которые разделяют нашу страсть к инновациям и нашу приверженность созданию успешных компаний.',
        whyInvest: {
          title: 'Почему стоит инвестировать с нами?',
          description: 'Мы предлагаем уникальную возможность стать частью экосистемы стартапов, где каждая идея тщательно отбирается и развивается для максимального успеха. Наша команда экспертов обеспечивает полный цикл разработки — от концепции до выхода на рынок.'
        },
        approach: {
          title: 'Наш подход',
          description: 'Мы следуем принципам Lean Startup и Agile-разработки, что позволяет нам быстро тестировать гипотезы и адаптироваться к изменениям рынка. Наша цель — создавать устойчивые бизнесы на основе подтвержденного спроса.'
        },
        // contact: {
        //   title: 'Контакты',
        //   description: 'Если вы хотите узнать больше о возможностях сотрудничества, пожалуйста, свяжитесь с нами по адресу:',
        //   email: 'invest@Q354studio.com'
        // },
        //footer: 'Мы с нетерпением ждем возможности построить будущее вместе с вами.'
      },
      portfolio: {
        title: 'Портфолио',
        description: 'Портфолио — наши текущие и завершённые проекты. Каждый — шаг к будущему.',
        currentProjects: 'Текущие проекты',
        currentDescription: 'Изучите наши текущие инициативы, которые формируют будущее технологий и инноваций.',
        completedProjects: 'Завершенные проекты',
        completedDescription: 'Успешные проекты, оказавшие значительное влияние в своих отраслях.',
        achievements: 'Наши достижения',
        projectsCompleted: 'Проектов завершено',
        activeProjects: 'Активных проектов',
        industries: 'Отраслей',
        awards: 'Наград',
        //footer: 'Каждый проект — это шаг к инновациям и совершенству.'
      },
      projects: {
        title: 'Проекты',
        description: 'Активные разработки, прототипы и MVP, над которыми работает команда.',
        activeDevelopment: 'Активные разработки',
        activeDescription: 'Проекты, находящиеся в фазе активной разработки с нашими командами.',
        prototypes: 'Прототипы',
        prototypesDescription: 'Ранние прототипы и проекты для проверки концепции.',
        mvp: 'MVP проекты',
        mvpDescription: 'Минимально жизнеспособные продукты, готовые к проверке на рынке.',
        technologies: 'Технологии, которые мы используем',
        //footer: 'Инновации сегодня для лучшего завтра.'
      },
      ideas: {
        title: 'Идеи',
        description: 'Идеи — открытая площадка для предложений. Поделитесь своими идеями!',
        shareIdeas: 'Поделитесь своими идеями',
        shareDescription: 'Это открытая платформа для инноваций и сотрудничества. Мы приветствуем свежие взгляды и креативные решения.',
        howItWorks: 'Как это работает',
        howItWorksList: [
          'Предлагайте свои инновационные идеи',
          'Получайте обратную связь от нашей команды',
          'Сотрудничайте в превращении концепций в реальность',
          'Присоединяйтесь к нашему сообществу создателей'
        ],
        callToAction: 'Готовы поделиться своим видением? Создадим удивительное вместе!'
      },
      contacts: {
        title: 'Контакты',
        description: 'Свяжитесь с нами, если у вас есть идея, хотите присоединиться или стать партнером.',
        getInTouch: 'Свяжитесь с нами',
        email: 'Электронная почта',
        telegram: 'Telegram',
        github: 'GitHub',
        contactReasons: 'Чем мы можем помочь?',
        ideas: 'Идеи проектов',
        ideasDescription: 'Есть инновационная идея? Обсудим, как мы можем воплотить её в жизнь вместе.',
        collaboration: 'Сотрудничество',
        collaborationDescription: 'Хотите присоединиться к нашей команде или стать технологическим партнером?',
        investment: 'Инвестиции',
        investmentDescription: 'Ищете возможности для инвестиций в инновационные стартапы и технологии?',
        support: 'Техническая поддержка',
        supportDescription: 'Нужна помощь с нашими продуктами или есть технические вопросы?',
        responseTime: 'Время ответа',
        responseDescription: 'Мы обычно отвечаем на все запросы в течение 24 часов. Для срочных вопросов используйте Telegram для более быстрой связи.',
        //footer: 'Давайте создадим что-то удивительное вместе!'
      }
    }
  },
  en: {
    nav: {
      investors: '4 VC',
      portfolio: 'Portfolio',
      projects: 'Projects',
      ideas: 'Ideas', 
      contacts: 'Contacts',
    },
    common: {
      studioName: 'Q354 Startup Studio',
      languageSwitch: 'RU',
      conceptPrototype: 'Concept prototype — this site reflects our vision for Q354 Startup Studio. Actual projects and offerings will be launched soon.',
    },
    pages: {
      homePage: 'Q354 is a startup studio where innovation is born from practice. We bring together a team of experts, product managers, engineers, and visionaries to launch fast, testable, and scalable digital products. Our mission: Create technologies that solve real problems. Quickly validate ideas and turn them into sustainable businesses.',
      investors: {
        title: 'For Investors',
        description: 'We are eager to collaborate with investors who share our passion for innovation and our commitment to building successful companies.',
        whyInvest: {
          title: 'Why invest with us?',
          description: 'We offer a unique opportunity to become part of a startup ecosystem where each idea is carefully selected and cultivated for maximum success. Our team of experts ensures a full cycle of development, from concept to market launch.'
        },
        approach: {
          title: 'Our approach',
          description: 'We follow the principles of Lean Startup and Agile development, allowing us to quickly test hypotheses and adapt to market changes. Our goal is to create sustainable businesses based on validated demand.'
        },
        // contact: {
        //   title: 'Contact',
        //   description: 'If you would like to learn more about collaboration opportunities, please contact us at:',
        //   email: 'invest@Q354studio.com'
        // },
        //footer: 'We look forward to building the future together with you.'
      },
      portfolio: {
        title: 'Portfolio',
        description: 'Portfolio — our current and completed projects. Each one is a step toward the future.',
        currentProjects: 'Current Projects',
        currentDescription: 'Explore our ongoing initiatives that are shaping the future of technology and innovation.',
        completedProjects: 'Completed Projects',
        completedDescription: 'Successful projects that have made a significant impact in their respective industries.',
        achievements: 'Our Achievements',
        projectsCompleted: 'Projects Completed',
        activeProjects: 'Active Projects',
        industries: 'Industries',
        awards: 'Awards',
        //footer: 'Every project is a step toward innovation and excellence.'
      },
      projects: {
          title: 'Projects',
          description: 'Active developments, prototypes, and MVPs that the team is working on.',
          activeDevelopment: 'Active Development',
          activeDescription: 'Projects currently in active development phase with our dedicated teams.',
          prototypes: 'Prototypes',
          prototypesDescription: 'Early-stage prototypes and proof-of-concept projects.',
          mvp: 'MVP Projects',
          mvpDescription: 'Minimum Viable Products ready for market validation.',
          technologies: 'Technologies We Use',
          //footer: 'Innovating today for a better tomorrow.'
        },
      ideas: {
        title: 'Ideas',
        description: 'Ideas — an open platform for suggestions. Share your ideas!',
        shareIdeas: 'Share Your Ideas',
        shareDescription: 'This is an open platform for innovation and collaboration. We welcome fresh perspectives and creative solutions.',
        howItWorks: 'How It Works',
        howItWorksList: [
          'Submit your innovative ideas',
          'Get feedback from our team',
          'Collaborate on turning concepts into reality',
          'Join our community of creators'
        ],
        callToAction: 'Ready to share your vision? Let\'s build something amazing together!'
      },
      contacts: {
        title: 'Contacts',
        description: 'Contact us if you have an idea, want to join, or want to become a partner.',
        getInTouch: 'Get In Touch',
        email: 'Email',
        telegram: 'Telegram',
        github: 'GitHub',
        contactReasons: 'How Can We Help?',
        ideas: 'Project Ideas',
        ideasDescription: 'Have an innovative idea? Let\'s discuss how we can bring it to life together.',
        collaboration: 'Collaboration',
        collaborationDescription: 'Interested in joining our team or becoming a technology partner?',
        investment: 'Investment',
        investmentDescription: 'Looking to invest in innovative startups and technologies?',
        support: 'Technical Support',
        supportDescription: 'Need help with our products or have technical questions?',
        responseTime: 'Response Time',
        responseDescription: 'We typically respond to all inquiries within 24 hours. For urgent matters, please use Telegram for faster communication.',
        //footer: 'Let\'s create something amazing together!'
      }
    }
  }
} as const;