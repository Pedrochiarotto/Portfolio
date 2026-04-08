document.addEventListener('DOMContentLoaded', () => {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  const menuButton = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const openIcon = document.getElementById('iconOpen');
  const closeIcon = document.getElementById('iconClose');

  if (menuButton && mobileMenu && openIcon && closeIcon) {
    menuButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      openIcon.classList.toggle('hidden');
      closeIcon.classList.toggle('hidden');
    });
  }

  const carouselElements = document.querySelectorAll('[data-carousel]');

  carouselElements.forEach((carouselElement) => {
    const carouselName = carouselElement.getAttribute('data-carousel');
    const track = carouselElement.querySelector('.project-carousel-track');
    const slides = carouselElement.querySelectorAll('.project-slide');
    const prevButton = document.querySelector(`[data-carousel-prev="${carouselName}"]`);
    const nextButton = document.querySelector(`[data-carousel-next="${carouselName}"]`);

    if (!track || !slides.length || !prevButton || !nextButton) return;

    let currentIndex = 0;
    const totalSlides = slides.length;

    function updateCarousel() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      prevButton.disabled = currentIndex === 0;
      nextButton.disabled = currentIndex === totalSlides - 1;
    }

    prevButton.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex -= 1;
        updateCarousel();
      }
    });

    nextButton.addEventListener('click', () => {
      if (currentIndex < totalSlides - 1) {
        currentIndex += 1;
        updateCarousel();
      }
    });

    updateCarousel();
  });

  const translations = {
    'pt-BR': {
      metaTitle: 'Pedro Henrique Chiarotto — Portfólio',
      metaDescription: 'Portfólio de Pedro Henrique Chiarotto — dashboards, aplicações web e projetos de tecnologia.',

      'lang.select': 'Selecionar idioma',
      'theme.toggle': 'Alternar tema',
      'menu.open': 'Abrir menu',

      'nav.projects': 'Projetos',
      'nav.about': 'Sobre',
      'nav.skills': 'Skills',
      'nav.contact': 'Contato',

      'hero.badge': 'Disponível para novos projetos',
      'hero.title': 'Dashboards e Aplicações<br><span class="text-brand-600 dark:text-brand-400">que geram resultado</span>',
      'hero.text': 'Sou analista de sistemas especializado em construir dashboards e apps com foco em logística, analytics e operações. Aqui estão alguns trabalhos e experimentos recentes.',
      'hero.ctaProjects': 'Ver projetos',
      'hero.ctaContact': 'Entrar em contato',
      'hero.stack': 'Desenvolvedor C# • Python',

      'projects.title': 'Projetos em destaque',
      'projects.subtitle': 'Separei os projetos por área para facilitar a navegação.',
      'projects.area1': 'Área 01',
      'projects.area2': 'Área 02',
      'projects.dashboards.title': 'Dashboards',
      'projects.dashboards.subtitle': 'Projetos focados em indicadores, analytics e tomada de decisão.',
      'projects.dev.title': 'Desenvolvimento',
      'projects.dev.subtitle': 'Aplicações, automações e produtos com foco em operação e experiência.',

      'projects.p1.tag1': 'Dashboard',
      'projects.p1.tag2': 'PMO',
      'projects.p1.tag3': 'Power BI / Web',
      'projects.p1.title': 'PMO — Portfolio & Delivery Health',
      'projects.p1.text': 'Painel executivo com visão de portfólio, status RAG, roadmap, custos, riscos e KPIs de entrega.',
      'projects.p1.li1': 'Visão consolidada de programas, projetos e squads',
      'projects.p1.li2': 'Indicadores de prazo, custos, riscos e capacidade',
      'projects.p1.li3': 'Drill-down por área, owner e criticidade',

      'projects.p2.tag1': 'Dashboard',
      'projects.p2.tag2': 'Financeiro',
      'projects.p2.tag3': 'Transportadora',
      'projects.p2.title': 'Receita vs Custos — Transportadora',
      'projects.p2.text': 'Dashboard para leitura de margem, custos operacionais e desempenho financeiro.',
      'projects.p2.li1': 'Comparativo entre receita, custos e lucratividade',
      'projects.p2.li2': 'Curva ABC de clientes e visão de margem',
      'projects.p2.li3': 'Exportações e apoio à tomada de decisão',

      'projects.p3.tag1': 'Dashboard',
      'projects.p3.tag2': 'Comercial',
      'projects.p3.tag3': 'Power BI',
      'projects.p3.title': 'Performance Comercial',
      'projects.p3.text': 'Acompanhamento de metas, conversão e evolução comercial por regional.',
      'projects.p3.li1': 'Indicadores por período, equipe e representante',
      'projects.p3.li2': 'Leitura rápida do funil comercial',
      'projects.p3.li3': 'Suporte à gestão e acompanhamento de metas',

      'projects.p4.tag1': 'Aplicação',
      'projects.p4.tag2': 'Logística',
      'projects.p4.title': 'Cronograma de Expedição',
      'projects.p4.text': 'Aplicação para planejamento de expedições, atualização de status e alertas operacionais em tempo quase real.',
      'projects.p4.li1': 'Fluxo operacional com feedback visual',
      'projects.p4.li2': 'Atualização de status e alertas de operação',
      'projects.p4.li3': 'Integração com dados e interface customizada',

      'projects.p5.tag1': 'Aplicação',
      'projects.p5.tag2': 'Integrações',
      'projects.p5.tag3': 'Automação',
      'projects.p5.title': 'Agente de Monitoramento de Jobs',
      'projects.p5.text': 'Solução para monitorar pipelines, resumir falhas e distribuir insights automaticamente.',
      'projects.p5.li1': 'Coleta de falhas em pipelines',
      'projects.p5.li2': 'Resumo automatizado para o time',
      'projects.p5.li3': 'Integração com Jenkins, Teams e serviços internos',

      'projects.p6.tag1': 'Aplicação',
      'projects.p6.tag2': 'Frontend',
      'projects.p6.title': 'Smart Solar',
      'projects.p6.text': 'Plataforma web para cálculo de ROI e gerenciamento de catálogo de painéis solares.',
      'projects.p6.li1': 'Catálogo com filtros e autenticação',
      'projects.p6.li2': 'Calculadora de ROI',
      'projects.p6.li3': 'Integração com API e experiência responsiva',

      'about.title': 'Sobre mim',
      'about.text': 'Sou desenvolvedor no Brasil, atuando com engenharia de software, dados e IA. Tenho experiência em logística, planejamento de carga 3D, integrações (Teams/Jenkins), e construção de dashboards (Power BI e web) com foco em tomada de decisão.',
      'about.li1': 'Stack: Python, JS, Tailwind, Power BI.',
      'about.li2': 'Interesse: agentes de IA, otimização de rotas e automação de processos.',
      'about.li3': 'Trabalho remoto, foco em entregas de alto impacto.',
      'about.stats.yearsUnit': 'anos',
      'about.stats.yearsText': 'Experiência combinando produto, dados e engenharia.',
      'about.stats.projectsUnit': 'projetos',
      'about.stats.projectsText': 'Dashboards e apps entregues/mentorados.',
      'about.stats.domainsTitle': 'Logística • Analytics • IA',
      'about.stats.domainsText': 'Domínios principais e onde posso ajudar mais.',

      'skills.title': 'Skills',

      'contact.title': 'Bora construir algo juntos?',
      'contact.text': 'Fale comigo sobre projetos, freelas ou parcerias. Respondo rápido!',
      'contact.email': 'E-mail',
      'contact.linkedin': 'LinkedIn',
      'contact.github': 'GitHub',

      'common.viewDemo': 'Ver demo',
      'common.case': 'Case',
      'common.code': 'Código',
      'common.repo': 'Repo',
      'common.prevProject': 'Projeto anterior',
      'common.nextProject': 'Próximo projeto',

      'footer.rights': 'Pedro — Todos os direitos reservados.',
      'footer.madeWith': 'Feito com Tailwind + JavaScript'
    },

    en: {
      metaTitle: 'Pedro Henrique Chiarotto — Portfolio',
      metaDescription: 'Pedro Henrique Chiarotto portfolio — dashboards, web applications, and technology projects.',

      'lang.select': 'Select language',
      'theme.toggle': 'Toggle theme',
      'menu.open': 'Open menu',

      'nav.projects': 'Projects',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.contact': 'Contact',

      'hero.badge': 'Available for new projects',
      'hero.title': 'Dashboards and Applications<br><span class="text-brand-600 dark:text-brand-400">that drive results</span>',
      'hero.text': 'I am a systems analyst focused on building dashboards and apps for logistics, analytics, and operations. Here are some recent works and experiments.',
      'hero.ctaProjects': 'View projects',
      'hero.ctaContact': 'Get in touch',
      'hero.stack': 'C# • Python Developer',

      'projects.title': 'Featured projects',
      'projects.subtitle': 'I organized the projects by area to make navigation easier.',
      'projects.area1': 'Area 01',
      'projects.area2': 'Area 02',
      'projects.dashboards.title': 'Dashboards',
      'projects.dashboards.subtitle': 'Projects focused on indicators, analytics, and decision-making.',
      'projects.dev.title': 'Development',
      'projects.dev.subtitle': 'Applications, automation, and products focused on operations and experience.',

      'projects.p1.tag1': 'Dashboard',
      'projects.p1.tag2': 'PMO',
      'projects.p1.tag3': 'Power BI / Web',
      'projects.p1.title': 'PMO — Portfolio & Delivery Health',
      'projects.p1.text': 'Executive dashboard with portfolio overview, RAG status, roadmap, costs, risks, and delivery KPIs.',
      'projects.p1.li1': 'Consolidated view of programs, projects, and squads',
      'projects.p1.li2': 'Schedule, cost, risk, and capacity indicators',
      'projects.p1.li3': 'Drill-down by area, owner, and criticality',

      'projects.p2.tag1': 'Dashboard',
      'projects.p2.tag2': 'Finance',
      'projects.p2.tag3': 'Carrier',
      'projects.p2.title': 'Revenue vs Costs — Carrier',
      'projects.p2.text': 'Dashboard for margin analysis, operating costs, and financial performance.',
      'projects.p2.li1': 'Comparison between revenue, costs, and profitability',
      'projects.p2.li2': 'Customer ABC curve and margin view',
      'projects.p2.li3': 'Exports and support for decision-making',

      'projects.p3.tag1': 'Dashboard',
      'projects.p3.tag2': 'Sales',
      'projects.p3.tag3': 'Power BI',
      'projects.p3.title': 'Sales Performance',
      'projects.p3.text': 'Tracking goals, conversion, and sales evolution by region.',
      'projects.p3.li1': 'Indicators by period, team, and sales rep',
      'projects.p3.li2': 'Fast sales funnel overview',
      'projects.p3.li3': 'Support for management and goal tracking',

      'projects.p4.tag1': 'Application',
      'projects.p4.tag2': 'Logistics',
      'projects.p4.title': 'Shipping Schedule',
      'projects.p4.text': 'Application for shipment planning, status updates, and near real-time operational alerts.',
      'projects.p4.li1': 'Operational flow with visual feedback',
      'projects.p4.li2': 'Status updates and operation alerts',
      'projects.p4.li3': 'Data integration and custom interface',

      'projects.p5.tag1': 'Application',
      'projects.p5.tag2': 'Integrations',
      'projects.p5.tag3': 'Automation',
      'projects.p5.title': 'Job Monitoring Agent',
      'projects.p5.text': 'Solution to monitor pipelines, summarize failures, and distribute insights automatically.',
      'projects.p5.li1': 'Pipeline failure collection',
      'projects.p5.li2': 'Automated summary for the team',
      'projects.p5.li3': 'Integration with Jenkins, Teams, and internal services',

      'projects.p6.tag1': 'Application',
      'projects.p6.tag2': 'Frontend',
      'projects.p6.title': 'Smart Solar',
      'projects.p6.text': 'Web platform for ROI calculation and solar panel catalog management.',
      'projects.p6.li1': 'Catalog with filters and authentication',
      'projects.p6.li2': 'ROI calculator',
      'projects.p6.li3': 'API integration and responsive experience',

      'about.title': 'About me',
      'about.text': 'I am a developer based in Brazil, working with software engineering, data, and AI. I have experience in logistics, 3D load planning, integrations (Teams/Jenkins), and dashboard development (Power BI and web) focused on decision-making.',
      'about.li1': 'Stack: Python, JS, Tailwind, Power BI.',
      'about.li2': 'Interest: AI agents, route optimization, and process automation.',
      'about.li3': 'Remote work, focused on high-impact deliveries.',
      'about.stats.yearsUnit': 'years',
      'about.stats.yearsText': 'Experience combining product, data, and engineering.',
      'about.stats.projectsUnit': 'projects',
      'about.stats.projectsText': 'Dashboards and apps delivered/mentored.',
      'about.stats.domainsTitle': 'Logistics • Analytics • AI',
      'about.stats.domainsText': 'Main domains and where I can help the most.',

      'skills.title': 'Skills',

      'contact.title': 'Let’s build something together?',
      'contact.text': 'Talk to me about projects, freelance work, or partnerships. I reply quickly!',
      'contact.email': 'Email',
      'contact.linkedin': 'LinkedIn',
      'contact.github': 'GitHub',

      'common.viewDemo': 'View demo',
      'common.case': 'Case study',
      'common.code': 'Code',
      'common.repo': 'Repo',
      'common.prevProject': 'Previous project',
      'common.nextProject': 'Next project',

      'footer.rights': 'Pedro — All rights reserved.',
      'footer.madeWith': 'Built with Tailwind + JavaScript'
    }
  };

  function updateLanguageButtons(language) {
    document.querySelectorAll('.lang-btn').forEach((button) => {
      button.classList.toggle('active', button.dataset.lang === language);
    });
  }

  function applyLanguage(language) {
    const currentLanguage = translations[language] ? language : 'pt-BR';
    const dictionary = translations[currentLanguage];

    document.documentElement.lang = currentLanguage === 'en' ? 'en' : 'pt-br';
    document.title = dictionary.metaTitle;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', dictionary.metaDescription);
    }

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (dictionary[key] !== undefined) {
        element.textContent = dictionary[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((element) => {
      const key = element.dataset.i18nHtml;
      if (dictionary[key] !== undefined) {
        element.innerHTML = dictionary[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
      const key = element.dataset.i18nAriaLabel;
      if (dictionary[key] !== undefined) {
        element.setAttribute('aria-label', dictionary[key]);
      }
    });

    localStorage.setItem('portfolio-language', currentLanguage);
    updateLanguageButtons(currentLanguage);
  }

  const savedLanguage = localStorage.getItem('portfolio-language') || 'pt-BR';

  document.querySelectorAll('.lang-btn').forEach((button) => {
    button.addEventListener('click', () => {
      applyLanguage(button.dataset.lang);
    });
  });

  applyLanguage(savedLanguage);
});