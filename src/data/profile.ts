export type PracticeAreaId = 'clinica' | 'hospitalar' | 'organizacional' | 'educacao'

export interface ExperienceItem {
  id: string
  title: string
  institution: string
  period: string
  role: string
  approach?: string
  summary: string
  highlights: string[]
}

export interface PracticeArea {
  id: PracticeAreaId
  label: string
  shortLabel: string
  tagline: string
  description: string
  image: string
  imageAlt: string
  imageCaption: string
  imagePosition: string
  experiences: ExperienceItem[]
}

export interface TimelineStep {
  year: string
  place: string
  title: string
  description: string
  highlight?: boolean
}

export interface EducationItem {
  period: string
  title: string
  institution: string
  detail: string
  primary?: boolean
}

export interface LanguageItem {
  name: string
  levelLabel: string
  score: number
  detail: string
}

export interface AcademicEvent {
  year: number
  title: string
  category: string
}

export interface OrganizedEvent {
  year: number
  title: string
  institution: string
  detail: string
}

export interface GalleryMoment {
  id: string
  src: string
  alt: string
  title: string
  context: string
  year: string
  objectPosition: string
}

export const profile = {
  fullName: 'Nicoli da Silva Oliveira',
  shortName: 'Nicoli Oliveira',
  headline: 'Formanda em Psicologia pela UNESP de Assis',
  hometown: 'Birigui, SP',
  university: 'Universidade Estadual Paulista (UNESP), campus de Assis',
  graduationRange: '2022 a 2026',
  availabilityYear: '2027',
  phoneDisplay: '(18) 99671-4571',
  phoneDigits: '5518996714571',
  email: 'nicoli.oliveira@unesp.br',
  lattesId: '9162795668791859',
  lattesUrl: 'https://busca-cv-lattes.cnpq.br/curriculo/9162795668791859',
  orcidId: '0009-0003-7776-1369',
  orcidUrl: 'https://orcid.org/0009-0003-7776-1369',
  whatsappMessage:
    'Olá, Nicoli! Conheci sua página de apresentação profissional e gostaria de conversar sobre uma oportunidade.',
  heroSummary:
    'Natural de Birigui e em fase final da graduação em Psicologia na UNESP de Assis, construí minha formação unindo escuta clínica orientada pela Psicanálise, rigor ético e prática supervisionada em saúde pública, hospitais, escolas e gestão de pessoas. A partir de 2027, estarei pronta para atuar como psicóloga.',
  aboutParagraphs: [
    'Iniciei a graduação em Psicologia na Faculdade de Ciências e Letras de Assis (UNESP) em 2022, trazendo de Birigui uma formação técnica em Administração que me deu organização, clareza na comunicação e facilidade para lidar com rotinas institucionais.',
    'Ao longo dos cinco anos de universidade, busquei viver a Psicologia para além da sala de aula. Passei pela escola pública no acompanhamento de inclusão, pela clínica-escola em triagem e psicoterapia, pela enfermaria oncológica no Hospital Regional de Assis, pelo programa AfirmaSUS do Ministério da Saúde e pela Humanus Empresa Júnior.',
    'Minha afinidade principal está na Psicanálise, pela atenção à singularidade de cada sujeito, ao tempo da elaboração e ao cuidado na construção do vínculo. Ao mesmo tempo, a formação prática em diferentes referenciais teóricos e equipes multiprofissionais me preparou para contribuir com seriedade em qualquer contexto onde a Psicologia faça diferença.',
  ],
  psychoanalysisHighlight: {
    title: 'Afinidade pela Psicanálise e abertura ao diálogo interdisciplinar',
    description:
      'Interesse consolidado nos atendimentos clínicos de luto na clínica-escola da UNESP e em estudos sobre subjetivação, finitude e psicopatologia, somado à experiência supervisionada em Análise do Comportamento, Terapia Comportamental Contextual e Psicologia Cognitivo-Comportamental no contexto hospitalar.',
  },
  coreCompetencies: [
    'Acolhimento psicológico e escuta qualificada',
    'Entrevistas semiestruturadas, triagem e registro em prontuário',
    'Atendimento individual e condução de grupos',
    'Atuação em equipes multiprofissionais e intersetoriais',
    'Organização documental, gestão de rotinas e postura ética',
    'Comunicação clara com pacientes, famílias, jovens e organizações',
  ],
}

export const practiceAreas: PracticeArea[] = [
  {
    id: 'clinica',
    label: 'Clínica e Triagem',
    shortLabel: 'Clínica',
    tagline: 'Escuta individual, acolhimento do luto e triagem clínica',
    description:
      'Vivência direta na clínica-escola da UNESP (CPPA Dra. Betti Katzenstein), atuando desde o acolhimento inicial e encaminhamento até atendimentos psicoterápicos supervisionados em diferentes faixas etárias.',
    image: '/images/nicoli-formatura-sorriso.webp',
    imageAlt: 'Nicoli Oliveira segurando o canudo de Psicologia no campus da UNESP de Assis',
    imageCaption: 'Formação clínica no CPPA Dra. Betti Katzenstein, UNESP Assis',
    imagePosition: 'object-top',
    experiences: [
      {
        id: 'clinica-luto',
        title: 'Clínica-Escola: Envelhecimento, Finitude e Processos de Subjetivação',
        institution: 'CPPA Dra. Betti Katzenstein, UNESP Assis',
        period: '02/2026 a 12/2026',
        role: 'Estagiária em Psicologia Clínica (10h/semana)',
        approach: 'Orientação Psicanalítica',
        summary:
          'Atendimento clínico individual a adultos e idosos em processo de luto, oferecendo um espaço ético de escuta, acolhimento e elaboração diante de perdas significativas e rupturas de vínculos afetivos.',
        highlights: [
          'Atendimentos clínicos individuais em clínica-escola',
          'Supervisões presenciais, estudos teóricos e discussão de casos clínicos',
          'Aprofundamento na escuta singular do luto e da finitude',
        ],
      },
      {
        id: 'doencas-cronicas',
        title: 'Assistência e Pesquisa aos Indivíduos com Doenças Crônicas',
        institution: 'CPPA Dra. Betti Katzenstein, UNESP Assis',
        period: '02/2025 a 12/2026',
        role: 'Estagiária em Psicologia Clínica (10h/semana)',
        approach: 'Análise do Comportamento e Terapia Comportamental Contextual',
        summary:
          'Psicoterapia individual para crianças, adolescentes, adultos e idosos com demandas ligadas a doenças crônicas e saúde, além de grupos operativos e terapêuticos junto à UNATI de Assis.',
        highlights: [
          'Análise funcional, formulação de casos e definição de objetivos terapêuticos',
          'Planejamento e condução de intervenções sob supervisão semanal',
          'Extensão com grupos operativos e terapêuticos para a comunidade',
        ],
      },
      {
        id: 'triagem-cppa',
        title: 'Serviço de Triagem Psicológica',
        institution: 'Extensão no CPPA, FCLAs UNESP Assis',
        period: '2025',
        role: 'Extensionista em Triagem Clínica',
        summary:
          'Porta de entrada dos atendimentos oferecidos à comunidade pela universidade, conduzindo o primeiro contato clínico com organização e cuidado técnico.',
        highlights: [
          'Acolhimento inicial e aplicação de entrevistas semiestruturadas',
          'Identificação de demandas e encaminhamentos clínicos adequados',
          'Registro em prontuário psicológico, gestão documental e supervisão docente',
        ],
      },
    ],
  },
  {
    id: 'hospitalar',
    label: 'Hospitalar e Saúde Pública',
    shortLabel: 'Hospitalar e SUS',
    tagline: 'Atuação em oncologia, equipe multiprofissional e cuidado no SUS',
    description:
      'Experiência prática em ambiente hospitalar de média e alta complexidade e formação voltada às políticas públicas de saúde, unindo escuta breve em situações críticas e olhar interseccional.',
    image: '/images/nicoli-hospital.webp',
    imageAlt: 'Nicoli Oliveira de jaleco em frente ao Hospital Regional de Assis',
    imageCaption: 'Atuação em Psicologia Hospitalar no Hospital Regional de Assis',
    imagePosition: 'object-[50%_28%]',
    experiences: [
      {
        id: 'hospital-regional',
        title: 'Atuação em Psicologia Hospitalar e da Saúde',
        institution: 'Hospital Regional de Assis, extensão UNESP',
        period: '2025',
        role: 'Extensionista em Psicologia Hospitalar',
        approach: 'Abordagem Cognitivo-Comportamental',
        summary:
          'Atendimentos psicológicos a pacientes e familiares no contexto hospitalar, com foco em acolhimento breve e escuta inicial na oncologia, além de pronto atendimento a funcionários da instituição.',
        highlights: [
          'Acolhimento breve e escuta qualificada na oncologia',
          'Apoio a pacientes, acompanhantes e trabalhadores do hospital',
          'Participação em ações interdisciplinares com a equipe multiprofissional',
        ],
      },
      {
        id: 'afirmasus',
        title: 'AfirmaSUS: Psicologia, Interseccionalidade e Cuidado em Liberdade',
        institution: 'Ministério da Saúde (SGTES) e UNESP Assis',
        period: '2026',
        role: 'Bolsista de Extensão',
        summary:
          'Programa do Ministério da Saúde voltado a reorientar a formação em saúde para o SUS com recorte interseccional, intercultural e interprofissional, fortalecendo práticas inclusivas e antirracistas.',
        highlights: [
          'Ações integradas de ensino, extensão, cultura e cuidado em liberdade',
          'Trabalho interprofissional focado em equidade socioeconômica, étnico-racial, de gênero e de deficiência',
          'Articulação com coletivos e visibilidade para a permanência estudantil na saúde',
        ],
      },
    ],
  },
  {
    id: 'organizacional',
    label: 'Organizacional e Gestão de Pessoas',
    shortLabel: 'Organizacional',
    tagline: 'Consultoria em Gestão de Pessoas e base técnica em Administração',
    description:
      'Integração entre a Psicologia Organizacional vivida na primeira Empresa Júnior de Psicologia do Brasil e a formação técnica prévia em Administração pelo IFSP, trazendo visão prática de processos e pessoas.',
    image: '/images/nicoli-humanus-perfil.webp',
    imageAlt: 'Nicoli Oliveira com camiseta da Humanus Empresa Júnior em evento do Movimento Empresa Júnior',
    imageCaption: 'Humanus Empresa Júnior, consultoria em Gestão de Pessoas na UNESP Assis',
    imagePosition: 'object-[50%_72%]',
    experiences: [
      {
        id: 'humanus-ej',
        title: 'Humanus Empresa Júnior',
        institution: 'FCLAs UNESP Assis',
        period: '2026',
        role: 'Integrante e Assessora de ADM',
        summary:
          'Participação na primeira Empresa Júnior de Psicologia do Brasil, especializada em assessoria e consultoria em Gestão de Pessoas na área de Psicologia Organizacional e do Trabalho.',
        highlights: [
          'Vivência em assessoria e consultoria em Gestão de Pessoas',
          'Atuação na rotina administrativa e trabalho colaborativo em equipe de 28 graduandos',
          'Participação no ecossistema do Movimento Empresa Júnior (MEJ Oeste)',
        ],
      },
      {
        id: 'base-administrativa',
        title: 'Formação Técnica em Administração e Rotinas Corporativas',
        institution: 'IFSP e SENAC, Birigui (SP)',
        period: '2019 a 2021',
        role: 'Técnica em Administração e Auxiliar de Escritório',
        summary:
          'Formação técnica concluída antes da graduação em Psicologia, construindo familiaridade com organização administrativa, documentação, comunicação profissional e ferramentas de escritório.',
        highlights: [
          'Técnico em Administração pelo Instituto Federal de São Paulo (2020 a 2021)',
          'Curso profissionalizante de Auxiliar de Escritório pelo SENAC Birigui (2019)',
          'Facilidade para conectar escuta humana a fluxos e demandas organizacionais',
        ],
      },
    ],
  },
  {
    id: 'educacao',
    label: 'Educação, Juventude e Envelhecimento',
    shortLabel: 'Educação e Grupos',
    tagline: 'Inclusão escolar (TEA), orientação profissional e oficinas com idosos',
    description:
      'Atuação em diferentes ciclos da vida fora do consultório tradicional, acompanhando desde a infância no ensino fundamental até adolescentes em escolha profissional e idosos institucionalizados.',
    image: '/images/nicoli-palestra-auditorio.webp',
    imageAlt: 'Nicoli Oliveira falando ao microfone no auditório da UNESP de Assis',
    imageCaption: 'Mediação de grupos, escuta coletiva e fala em espaços acadêmicos na UNESP',
    imagePosition: 'object-[50%_78%]',
    experiences: [
      {
        id: 'sme-tea',
        title: 'Acompanhamento Individual em Inclusão Escolar (TEA)',
        institution: 'Secretaria Municipal de Educação de Assis (SP)',
        period: '02/2023 a 04/2024',
        role: 'Estagiária Bolsista (20h/semana)',
        summary:
          'Acompanhamento individual de uma criança com Transtorno do Espectro Autista (TEA) no Ensino Fundamental I, apoiando sua rotina de aprendizagem, socialização e permanência na escola.',
        highlights: [
          'Acompanhamento diário e individualizado no ambiente escolar',
          'Desenvolvimento de escuta sensível às singularidades da infância e neurodiversidade',
          'Diálogo contínuo com a rotina pedagógica da rede pública municipal',
        ],
      },
      {
        id: 'orientacao-profissional',
        title: 'Adolescência e os Processos de Escolha Profissional',
        institution: 'E.E. Prof. Francisca Ribeiro Mello Fernandes, Assis (SP)',
        period: '02/2025 a 12/2025',
        role: 'Estagiária em Psicologia Social (10h/semana)',
        summary:
          'Condução de grupos de orientação profissional com estudantes do 2º ano do Ensino Médio, estimulando reflexão crítica sobre projetos de vida, contexto social, mundo do trabalho e acesso ao ensino superior.',
        highlights: [
          'Mediação de debates, dinâmicas e exercícios de autoconhecimento em grupo',
          'Discussão sobre vestibulares, cursos universitários e políticas de permanência estudantil',
          'Fortalecimento da autonomia dos adolescentes na construção de escolhas',
        ],
      },
      {
        id: 'oficinas-idosos',
        title: 'Oficinas com Idosos Institucionalizados',
        institution: 'UNATI e UNESP Assis',
        period: '02/2026 a 12/2026',
        role: 'Estagiária em Envelhecimento e Subjetivação (10h/semana)',
        summary:
          'Condução de oficinas grupais semanais com idosos institucionalizados, construídas a partir de suas próprias sugestões, valorizando memórias, desejos, vínculos e autonomia.',
        highlights: [
          'Atividades musicais, jogos e rodas de conversa participativas',
          'Ressignificação da rotina institucional por meio do vínculo e da escuta',
          'Cuidado humanizado voltado às singularidades do envelhecimento',
        ],
      },
    ],
  },
]

export const timelineSteps: TimelineStep[] = [
  {
    year: '2019 a 2021',
    place: 'Birigui, SP',
    title: 'Base técnica em Administração e idiomas',
    description:
      'Formação em Auxiliar de Escritório (SENAC), Técnico em Administração (IFSP) e conclusão do curso de Inglês (All’s Well), consolidando organização e comunicação profissional.',
  },
  {
    year: '2022',
    place: 'Assis, SP',
    title: 'Ingresso em Psicologia na UNESP',
    description:
      'Início da graduação na Faculdade de Ciências e Letras de Assis (FCLAs), mergulhando desde o primeiro ano em jornadas de psicopatologia, cultura e diversidade.',
  },
  {
    year: '2023 a 2024',
    place: 'Rede Pública de Assis',
    title: 'Inclusão escolar e aprofundamento teórico',
    description:
      'Mais de um ano como estagiária bolsista na SME de Assis acompanhando criança com TEA, aliado a cursos sobre triagem psicológica, HTP, psicanálise, luto e psicologia hospitalar.',
  },
  {
    year: '2025',
    place: 'CPPA, Hospital Regional e Escola Pública',
    title: 'Prática intensa em clínica, hospital e grupos',
    description:
      'Triagem psicológica, atendimento clínico em Doenças Crônicas, Psicologia Hospitalar na oncologia, Orientação Profissional no Ensino Médio e organização de dois eventos científicos na UNESP.',
  },
  {
    year: '2026',
    place: 'UNESP Assis, SUS e Humanus EJ',
    title: 'Clínica psicanalítica, AfirmaSUS, Humanus e conclusão',
    description:
      'Estágio clínico de orientação psicanalítica no atendimento ao luto, oficinas com idosos na UNATI, bolsa no AfirmaSUS (Ministério da Saúde), atuação na Humanus Empresa Júnior e conclusão da graduação.',
  },
  {
    year: '2027',
    place: 'Birigui, região e remoto',
    title: 'Início da atuação profissional como psicóloga',
    description:
      'Aguardando emissão do CRP após a conclusão em 2026, aberta a processos seletivos em clínicas, hospitais, RH/organizacional, escolas e serviços de saúde em Birigui e região.',
    highlight: true,
  },
]

export const educationItems: EducationItem[] = [
  {
    period: '2022 a 2026',
    title: 'Graduação em Psicologia',
    institution: 'Universidade Estadual Paulista Júlio de Mesquita Filho (UNESP), FCLAs Assis',
    detail: 'Em fase de conclusão em 2026, com previsão de início de atuação profissional em 2027.',
    primary: true,
  },
  {
    period: '2020 a 2021',
    title: 'Técnico em Administração',
    institution: 'Instituto Federal de Educação, Ciência e Tecnologia de São Paulo (IFSP)',
    detail: 'Formação técnica voltada a gestão, processos administrativos e organização institucional.',
  },
  {
    period: '2016 a 2020',
    title: 'Formação em Língua Inglesa',
    institution: "All's Well, Birigui (SP)",
    detail: 'Curso completo com desenvolvimento de leitura, compreensão auditiva e comunicação.',
  },
  {
    period: '2019',
    title: 'Auxiliar de Escritório',
    institution: 'SENAC, Birigui (SP)',
    detail: 'Rotinas administrativas, atendimento e organização documental.',
  },
  {
    period: '2014',
    title: 'Informática',
    institution: 'Infoprise, Birigui (SP)',
    detail: 'Domínio prático de ferramentas digitais de produtividade e documentação.',
  },
]

export const languages: LanguageItem[] = [
  {
    name: 'Inglês',
    levelLabel: 'Intermediário / Leitura avançada',
    score: 4,
    detail: 'Compreende bem, lê bem, fala e escreve razoavelmente.',
  },
  {
    name: 'Libras',
    levelLabel: 'Intermediário funcional',
    score: 3,
    detail: 'Compreende e se comunica razoavelmente, diferencial para inclusão e acessibilidade.',
  },
  {
    name: 'Francês',
    levelLabel: 'Básico',
    score: 1,
    detail: 'Noções iniciais de leitura, compreensão e expressão.',
  },
]

export const organizedEvents: OrganizedEvent[] = [
  {
    year: 2025,
    title: 'I Jornada de Psicologia Comportamental',
    institution: 'UNESP, Faculdade de Ciências e Letras de Assis (FCLAs)',
    detail: 'Organização de evento científico acadêmico na área de Psicologia.',
  },
  {
    year: 2025,
    title: 'InspirAção: Diálogos sobre nicotinismo, saúde e bem-estar',
    institution: 'UNESP, Faculdade de Ciências e Letras de Assis (FCLAs)',
    detail: 'Organização de simpósio voltado à promoção de saúde e debate científico.',
  },
]

export const academicEvents: AcademicEvent[] = [
  { year: 2025, title: 'InspirAção: Diálogos sobre nicotinismo', category: 'Simpósio' },
  { year: 2025, title: 'Curso de Letramento Científico (NTAPS)', category: 'Formação' },
  { year: 2025, title: 'Cine Expressão: Traga-me a Cabeça de Lima Barreto', category: 'Debate' },
  { year: 2025, title: 'I Jornada de Psicologia Comportamental', category: 'Simpósio' },
  { year: 2025, title: 'LAPSIVI Discute: Adolescência entre a Realidade e a Ficção', category: 'Debate' },
  { year: 2025, title: 'Estrutura Administrativa e Normas do CPPA: Ética e Prática', category: 'Formação' },
  { year: 2025, title: 'Ciclo Interdisciplinar: Infâncias, diversidades e interseccionalidade', category: 'Simpósio' },
  { year: 2024, title: 'IV Simpósio Os Nós da Finitude: luto, suicídio e cuidados paliativos', category: 'Simpósio' },
  { year: 2024, title: 'Psicanálise em Cena', category: 'Encontro' },
  { year: 2024, title: 'Curso de Extensão: Triagem psicológica, o que é e como fazer?', category: 'Extensão' },
  { year: 2024, title: 'A técnica do desenho da casa-árvore-pessoa (HTP): introdução ao instrumento', category: 'Encontro' },
  { year: 2024, title: 'Lutas e Lutos no Processo de Adoecimento: o papel da Psicologia Hospitalar', category: 'Oficina' },
  { year: 2024, title: 'Minicurso: Lutas e Lutos no Processo de Adoecimento na Psicologia Hospitalar', category: 'Oficina' },
  { year: 2024, title: 'Ciclo de Filmes: Políticas Públicas e Movimentos Sociais', category: 'Oficina' },
  { year: 2024, title: 'Workshop ICTEx (Iniciação Científica e Tecnológica no Exterior)', category: 'Encontro' },
  { year: 2024, title: 'Minicurso Concreto Racional', category: 'Oficina' },
  { year: 2023, title: 'XV Integrando Vertentes: Um olhar sobre a diversidade e inclusão', category: 'Simpósio' },
  { year: 2023, title: 'I Simpósio de Saúde Mental Materna de Assis: ciclo gravídico-puerperal', category: 'Simpósio' },
  { year: 2023, title: 'Minicurso: Corpo na Esquizoanálise', category: 'Oficina' },
  { year: 2022, title: 'Jornada de Psicopatologia', category: 'Seminário' },
  { year: 2022, title: 'XIV Integrando Vertentes: Humanizar e renovar é olhar pro futuro', category: 'Simpósio' },
  { year: 2022, title: 'I Encontro do GT Unesp 2030', category: 'Encontro' },
  { year: 2022, title: 'Projeto Música para o Câmpus da FCL Assis', category: 'Encontro' },
]

export const galleryMoments: GalleryMoment[] = [
  {
    id: 'formatura-canudo',
    src: '/images/nicoli-formatura-canudo.webp',
    alt: 'Nicoli Oliveira de beca erguendo o canudo de Psicologia no campus da UNESP de Assis',
    title: 'Conclusão em Psicologia',
    context: 'UNESP Assis, turma de formandos 2026',
    year: '2026',
    objectPosition: 'object-top',
  },
  {
    id: 'hospital',
    src: '/images/nicoli-hospital.webp',
    alt: 'Nicoli Oliveira de jaleco em frente ao Hospital Regional de Assis',
    title: 'Psicologia Hospitalar',
    context: 'Hospital Regional de Assis, atuação em oncologia e equipe multiprofissional',
    year: '2025',
    objectPosition: 'object-[50%_28%]',
  },
  {
    id: 'palestra-unesp',
    src: '/images/nicoli-palestra-unesp.webp',
    alt: 'Nicoli Oliveira falando ao microfone ao lado da tribuna da UNESP FCLAs',
    title: 'Voz em espaços acadêmicos',
    context: 'Auditório da Faculdade de Ciências e Letras de Assis (UNESP)',
    year: '2025',
    objectPosition: 'object-[50%_58%]',
  },
  {
    id: 'humanus-cracha',
    src: '/images/nicoli-humanus-cracha.webp',
    alt: 'Nicoli Oliveira com crachá de Assessora de ADM da Humanus Empresa Júnior',
    title: 'Humanus Empresa Júnior',
    context: 'Assessora de ADM no encontro do Movimento Empresa Júnior',
    year: '2026',
    objectPosition: 'object-top',
  },
]
