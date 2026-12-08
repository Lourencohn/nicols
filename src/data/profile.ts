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
  hours?: number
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
  whatsappMessage: 'Olá, Nicoli. Vi sua página e gostaria de conversar sobre uma oportunidade.',
  heroSummary:
    'Sou de Birigui e faço parte da turma de 2026 de Psicologia da UNESP de Assis. Na graduação atendi em clínica-escola e em hospital, trabalhei com crianças da Educação Especial na rede municipal e conduzi grupos com adolescentes e idosos, sempre com supervisão. Em 2027 começo a atuar como psicóloga.',
  aboutParagraphs: [
    'Entrei em Psicologia na Faculdade de Ciências e Letras da UNESP de Assis em 2022. Antes disso fiz o técnico em Administração no IFSP, que me deu organização e facilidade com a rotina de uma instituição.',
    'Fui atrás da prática desde cedo. Por mais de um ano trabalhei com crianças da Educação Especial em escolas municipais de Assis. Depois fiz triagem e psicoterapia na clínica-escola, atendi na oncologia do Hospital Regional de Assis, fui bolsista do AfirmaSUS do Ministério da Saúde e participei da Humanus Empresa Júnior.',
    'Minha afinidade maior é com a Psicanálise, porque ela parte do que é próprio de cada pessoa e respeita o tempo que cada um leva para elaborar o que vive. Nos estágios também trabalhei com outras abordagens e em equipe multiprofissional. Isso me preparou para trabalhar em qualquer um desses lugares.',
  ],
  psychoanalysisHighlight: {
    title: 'Psicanálise como base, com abertura para outras abordagens',
    description:
      'O interesse pela Psicanálise se firmou nos atendimentos de luto na clínica-escola da UNESP e nos estudos sobre subjetivação, finitude e psicopatologia. Também tive supervisão em Análise do Comportamento, em Terapia Comportamental Contextual e, no hospital, em Terapia Cognitivo-Comportamental.',
  },
  coreCompetencies: [
    'Acolhimento e escuta qualificada',
    'Entrevista de triagem e registro em prontuário',
    'Atendimento individual e condução de grupos',
    'Trabalho em equipe multiprofissional',
    'Organização de documentos e de rotina',
    'Comunicação clara com pacientes, famílias e equipes',
  ],
}

export const whatsappUrl = `https://wa.me/${profile.phoneDigits}?text=${encodeURIComponent(profile.whatsappMessage)}`

export const practiceAreas: PracticeArea[] = [
  {
    id: 'clinica',
    label: 'Clínica e triagem',
    shortLabel: 'Clínica',
    tagline: 'Atendimento individual, luto e triagem',
    description:
      'Na clínica-escola da UNESP, o CPPA Dra. Betti Katzenstein, fiz desde o primeiro acolhimento até a psicoterapia com supervisão, com pacientes de várias idades.',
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
        approach: 'Orientação psicanalítica',
        summary:
          'Atendi adultos e idosos em processo de luto. O trabalho era abrir um espaço de escuta para quem passou por uma perda ou pelo rompimento de um vínculo importante.',
        highlights: [
          'Atendimento individual na clínica-escola',
          'Supervisão presencial, estudo teórico e discussão de casos',
          'Prática na escuta do luto e da finitude',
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
          'Psicoterapia individual com crianças, adolescentes, adultos e idosos que convivem com doenças crônicas. Também atuei em grupos operativos e terapêuticos com a UNATI de Assis.',
        highlights: [
          'Análise funcional, formulação de caso e objetivos de terapia',
          'Planejamento das intervenções com supervisão semanal',
          'Grupos operativos e terapêuticos abertos à comunidade',
        ],
      },
      {
        id: 'triagem-cppa',
        title: 'Serviço de Triagem Psicológica',
        institution: 'CPPA Dra. Betti Katzenstein, extensão UNESP Assis',
        period: '04/2025 a 12/2025',
        role: 'Extensionista voluntária (200 horas)',
        summary:
          'A triagem é a porta de entrada da comunidade na clínica da universidade. Eu fazia o primeiro atendimento e acompanhava o encaminhamento de cada paciente para os estágios da clínica ou para a rede pública de saúde.',
        highlights: [
          'Triagens com entrevista semiestruturada e escrita de relatos',
          'Prontuário, organização do serviço e fluxo de encaminhamentos',
          'Supervisão clínica semanal em grupo',
          'Capítulo de livro coletivo e palestra em evento científico sobre o serviço',
        ],
      },
    ],
  },
  {
    id: 'hospitalar',
    label: 'Hospitalar e saúde pública',
    shortLabel: 'Hospitalar e SUS',
    tagline: 'Oncologia, equipe multiprofissional e SUS',
    description:
      'Atuei num hospital de média e alta complexidade com escuta breve em situações difíceis. Também participei de um programa do Ministério da Saúde que prepara estudantes para o SUS.',
    image: '/images/nicoli-hospital.webp',
    imageAlt: 'Nicoli Oliveira de jaleco em frente ao Hospital Regional de Assis',
    imageCaption: 'Psicologia Hospitalar no Hospital Regional de Assis',
    imagePosition: 'object-[50%_28%]',
    experiences: [
      {
        id: 'hospital-regional',
        title: 'Atuação em Psicologia Hospitalar e da Saúde',
        institution: 'Hospital Regional de Assis, extensão UNESP',
        period: '2025',
        role: 'Extensionista em Psicologia Hospitalar',
        approach: 'Abordagem cognitivo-comportamental',
        summary:
          'Atendi pacientes e familiares no hospital, com acolhimento breve e escuta inicial na oncologia. Também fiz pronto atendimento a funcionários do hospital.',
        highlights: [
          'Acolhimento breve na oncologia',
          'Apoio a pacientes, acompanhantes e trabalhadores do hospital',
          'Ações junto da equipe multiprofissional',
        ],
      },
      {
        id: 'afirmasus',
        title: 'AfirmaSUS: Psicologia, Interseccionalidade e Cuidado em Liberdade',
        institution: 'Ministério da Saúde (SGTES) e UNESP Assis',
        period: '09/2026 a 02/2027',
        role: 'Bolsista (12h/semana)',
        summary:
          'Projeto do AfirmaSUS, programa nacional de permanência, diversidade e visibilidade de estudantes da saúde. A proposta é um cuidado inclusivo e antirracista feito em equipe interprofissional. Até novembro de 2026 cumpri 144 horas.',
        highlights: [
          'Ações de ensino, extensão, cultura e cuidado em liberdade',
          'Equidade de renda, raça, gênero e deficiência no cuidado em saúde',
          'Articulação com coletivos pela permanência estudantil na saúde',
        ],
      },
    ],
  },
  {
    id: 'organizacional',
    label: 'Organizacional e gestão de pessoas',
    shortLabel: 'Organizacional',
    tagline: 'Gestão de pessoas na empresa júnior e base em Administração',
    description:
      'Juntei a Psicologia Organizacional que vivi na Humanus, a primeira empresa júnior de Psicologia do Brasil, com o técnico em Administração que fiz no IFSP.',
    image: '/images/nicoli-humanus-perfil.webp',
    imageAlt: 'Nicoli Oliveira com camiseta da Humanus Empresa Júnior em evento do Movimento Empresa Júnior',
    imageCaption: 'Humanus Empresa Júnior, consultoria em gestão de pessoas na UNESP Assis',
    imagePosition: 'object-[50%_72%]',
    experiences: [
      {
        id: 'humanus-ej',
        title: 'Humanus Empresa Júnior',
        institution: 'FCLAs UNESP Assis',
        period: '01/2026 a 12/2026',
        role: 'Assessora Administrativo-Jurídico-Financeira',
        summary:
          'A Humanus faz assessoria e consultoria em gestão de pessoas. Em 2026 fui assessora da coordenadoria Administrativo-Jurídico-Financeira. Entre abril e maio fui consultora num projeto de treinamento sobre Plano de Desenvolvimento Individual (PDI) para a Solumax Produção Júnior.',
        highlights: [
          '46 horas de treinamento interno entre março e novembro de 2026',
          'Pesquisa de clima, PDI, avaliação de desempenho, feedback e processo seletivo',
          'Diversidade e inclusão no trabalho, escuta ativa e comunicação não violenta',
          'Equipe de 28 graduandos ligada ao Movimento Empresa Júnior',
        ],
      },
      {
        id: 'base-administrativa',
        title: 'Formação técnica em Administração',
        institution: 'IFSP e SENAC, Birigui (SP)',
        period: '2019 a 2021',
        role: 'Técnica em Administração e Auxiliar de Escritório',
        summary:
          'Fiz essa formação antes da Psicologia. Ela me deu prática com organização administrativa, documentos, comunicação profissional e ferramentas de escritório.',
        highlights: [
          'Técnico em Administração pelo Instituto Federal de São Paulo (2020 a 2021)',
          'Auxiliar de Escritório pelo SENAC Birigui (2019)',
        ],
      },
    ],
  },
  {
    id: 'educacao',
    label: 'Educação, juventude e envelhecimento',
    shortLabel: 'Educação e grupos',
    tagline: 'Educação Especial, orientação profissional e oficinas com idosos',
    description:
      'Trabalhei fora do consultório com idades bem diferentes, crianças da Educação Especial, adolescentes escolhendo a profissão e idosos que vivem em instituição.',
    image: '/images/nicoli-palestra-auditorio.webp',
    imageAlt: 'Nicoli Oliveira falando ao microfone no auditório da UNESP de Assis',
    imageCaption: 'Fala em grupo no auditório da UNESP de Assis',
    imagePosition: 'object-[50%_78%]',
    experiences: [
      {
        id: 'sme-tea',
        title: 'Educação Especial na Rede Municipal de Assis',
        institution: 'Secretaria Municipal de Educação de Assis (SP)',
        period: '02/2023 a 04/2024',
        role: 'Estagiária bolsista',
        summary:
          'Trabalhei com crianças da Educação Especial em duas escolas municipais. Primeiro na EMEI Eunice de Lima Silveira, com 6 horas por dia. Depois na EMEIF Prof.ª Angélica Amorim Pereira, com 4 horas por dia, onde acompanhei individualmente uma criança com Transtorno do Espectro Autista (TEA) no Ensino Fundamental I.',
        highlights: [
          'Apoio a crianças da Educação Especial na educação infantil e no ensino fundamental',
          'Acompanhamento individual de uma criança com TEA na rotina da escola',
          'Contato constante com a rotina pedagógica da rede municipal',
        ],
      },
      {
        id: 'orientacao-profissional',
        title: 'Adolescência e os Processos de Escolha Profissional',
        institution: 'E.E. Prof. Francisca Ribeiro Mello Fernandes, Assis (SP)',
        period: '02/2025 a 12/2025',
        role: 'Estagiária em Psicologia Social (10h/semana)',
        summary:
          'Conduzi grupos de orientação profissional com alunos do 2º ano do Ensino Médio. Conversávamos sobre projeto de vida, contexto social, mundo do trabalho e acesso à universidade.',
        highlights: [
          'Debates, dinâmicas e exercícios de autoconhecimento em grupo',
          'Conversa sobre vestibular, cursos e políticas de permanência estudantil',
          'Apoio para cada adolescente construir a própria escolha',
        ],
      },
      {
        id: 'oficinas-idosos',
        title: 'Oficinas com Idosos Institucionalizados',
        institution: 'UNATI e UNESP Assis',
        period: '02/2026 a 12/2026',
        role: 'Estagiária em Envelhecimento e Subjetivação (10h/semana)',
        summary:
          'Conduzi oficinas semanais com idosos que vivem numa instituição de longa permanência. Os encontros acontecem no campus da universidade, fora da instituição. As atividades saem das sugestões deles.',
        highlights: [
          'Música, jogos e rodas de conversa',
          'Espaço para elaborar as perdas e os lutos vividos na instituição',
          'Relato da prática apresentado e publicado nos anais da IV Semana sobre Morte e Luto (2026)',
        ],
      },
    ],
  },
]

export const timelineSteps: TimelineStep[] = [
  {
    year: '2019 a 2021',
    place: 'Birigui, SP',
    title: 'Administração e inglês antes da Psicologia',
    description:
      'Fiz o curso de Auxiliar de Escritório no SENAC, o técnico em Administração no IFSP e terminei o curso de inglês na All’s Well.',
  },
  {
    year: '2022',
    place: 'Assis, SP',
    title: 'Entrada em Psicologia na UNESP',
    description:
      'Comecei a graduação na Faculdade de Ciências e Letras de Assis. No primeiro ano já fui a jornadas de psicopatologia e eventos de cultura. No segundo semestre fiz 12 horas de Teletandem em inglês e português com a Baylor University, dos Estados Unidos.',
  },
  {
    year: '2023 a 2024',
    place: 'Rede pública de Assis',
    title: 'Educação Especial e cursos de base',
    description:
      'Passei mais de um ano como estagiária bolsista na Secretaria de Educação de Assis, com crianças da Educação Especial. No mesmo período fiz cursos de triagem psicológica, documentos psicológicos, SUAS, HTP, luto e psicologia hospitalar, além de Libras e francês.',
  },
  {
    year: '2025',
    place: 'CPPA, Hospital Regional e escola pública',
    title: 'Ano de muita prática',
    description:
      'Fiz 200 horas de triagem psicológica, atendi pacientes com doenças crônicas na clínica-escola, atuei na oncologia do Hospital Regional e conduzi grupos de orientação profissional no Ensino Médio. Também participei da organização de dois eventos científicos na UNESP.',
  },
  {
    year: '2026',
    place: 'UNESP Assis, SUS e Humanus',
    title: 'Clínica psicanalítica, AfirmaSUS e Humanus',
    description:
      'Atendi pessoas em luto na clínica-escola com orientação psicanalítica, conduzi oficinas com idosos, entrei no AfirmaSUS como bolsista e fui assessora na Humanus Empresa Júnior. Apresentei um trabalho sobre luto no contexto asilar e concluí a graduação.',
  },
  {
    year: '2027',
    place: 'Birigui, região e remoto',
    title: 'Começo como psicóloga',
    description:
      'Depois da formatura vem o registro no CRP. A partir daí quero atuar como psicóloga em Birigui e região, em serviços de saúde, escolas, clínicas ou organizações.',
    highlight: true,
  },
]

export const educationItems: EducationItem[] = [
  {
    period: '2022 a 2026',
    title: 'Graduação em Psicologia',
    institution: 'Universidade Estadual Paulista Júlio de Mesquita Filho (UNESP), FCLAs Assis',
    detail: 'Conclusão em 2026. Início da atuação como psicóloga em 2027.',
    primary: true,
  },
  {
    period: '2020 a 2021',
    title: 'Técnico em Administração',
    institution: 'Instituto Federal de Educação, Ciência e Tecnologia de São Paulo (IFSP)',
    detail: 'Gestão, processos administrativos e organização de instituições.',
  },
  {
    period: '2016 a 2020',
    title: 'Formação em Língua Inglesa',
    institution: "All's Well, Birigui (SP)",
    detail: 'Curso completo de leitura, compreensão oral e conversação.',
  },
  {
    period: '2019',
    title: 'Auxiliar de Escritório',
    institution: 'SENAC, Birigui (SP)',
    detail: 'Rotina administrativa, atendimento e organização de documentos.',
  },
  {
    period: '2014',
    title: 'Informática',
    institution: 'Infoprise, Birigui (SP)',
    detail: 'Uso de ferramentas de escritório e de documentação.',
  },
]

export const languages: LanguageItem[] = [
  {
    name: 'Inglês',
    levelLabel: 'Intermediário, leitura avançada',
    score: 4,
    detail:
      'Leitura e compreensão boas, fala e escrita razoáveis. Teletandem pela UNESP com a Baylor University (2022, 12 horas) e com a University of Miami (2024, 11 horas).',
  },
  {
    name: 'Libras',
    levelLabel: 'Básico',
    score: 2,
    detail: 'Módulo Básico 1 no Centro de Línguas da UNESP de Assis, com 45 horas, em 2024.',
  },
  {
    name: 'Francês',
    levelLabel: 'Básico (A2)',
    score: 2,
    detail: 'Módulos A1 (40 horas) e A2 (30 horas) concluídos na UNESP em 2024.',
  },
]

export const organizedEvents: OrganizedEvent[] = [
  {
    year: 2026,
    title: 'Luto e ritualização das perdas no contexto asilar',
    institution: 'IV Semana sobre Morte e Luto, Guardachuva e Instituto Risan',
    detail:
      'Trabalho apresentado em coautoria e publicado nos anais do evento. Relata as oficinas com idosos de uma instituição de longa permanência.',
  },
  {
    year: 2026,
    title: 'Subjetividade diante da Finitude: o que é possível nos cuidados paliativos?',
    institution: 'UNESP, Faculdade de Ciências e Letras de Assis (FCLAs)',
    detail: 'Monitora da palestra.',
  },
  {
    year: 2025,
    title: 'I Jornada de Psicologia Comportamental',
    institution: 'UNESP, Faculdade de Ciências e Letras de Assis (FCLAs)',
    detail: 'Organizadora do evento, com 32 horas de trabalho.',
  },
  {
    year: 2025,
    title: 'InspirAção: Diálogos sobre nicotinismo, saúde e bem-estar',
    institution: 'UNESP, Faculdade de Ciências e Letras de Assis (FCLAs)',
    detail: 'Integrante da comissão organizadora do simpósio.',
  },
]

export const academicEvents: AcademicEvent[] = [
  { year: 2026, title: 'Treinamentos em gestão de pessoas da Humanus Empresa Júnior', category: 'Formação', hours: 46 },
  { year: 2026, title: 'Semana dos 60 anos do curso de Psicologia da UNESP de Assis', category: 'Encontro', hours: 40 },
  { year: 2026, title: 'IV Semana sobre Morte e Luto: O luto é universal?', category: 'Apresentação de trabalho' },
  {
    year: 2026,
    title: 'Palestra Subjetividade diante da Finitude: o que é possível nos cuidados paliativos?',
    category: 'Palestra',
    hours: 3,
  },
  { year: 2026, title: 'O preconceito e as idades da vida: uma conversa sobre etarismo', category: 'Palestra', hours: 2 },
  {
    year: 2025,
    title: 'VI Pensando Gêneros: memória e resistências à produção de políticas do esquecimento',
    category: 'Simpósio',
    hours: 10,
  },
  { year: 2025, title: 'InspirAção: Diálogos sobre nicotinismo', category: 'Simpósio', hours: 10 },
  { year: 2025, title: 'Curso de Letramento Científico (NTAPS)', category: 'Formação', hours: 24 },
  { year: 2025, title: 'Cine Expressão: Traga-me a Cabeça de Lima Barreto', category: 'Debate', hours: 2 },
  { year: 2025, title: 'I Jornada de Psicologia Comportamental', category: 'Simpósio', hours: 16 },
  { year: 2025, title: 'LAPSIVI Discute: Adolescência entre a Realidade e a Ficção', category: 'Debate', hours: 4 },
  { year: 2025, title: 'Estrutura Administrativa e Normas do CPPA: Ética e Prática', category: 'Formação' },
  {
    year: 2025,
    title: 'Ciclo Interdisciplinar: Infâncias, diversidades e interseccionalidade',
    category: 'Simpósio',
    hours: 6,
  },
  {
    year: 2024,
    title: 'Fundamentos do SUAS e o papel da Psicologia nos serviços de Proteção Social',
    category: 'Extensão',
    hours: 8,
  },
  {
    year: 2024,
    title: 'IV Simpósio Os Nós da Finitude: luto, suicídio e cuidados paliativos',
    category: 'Simpósio',
    hours: 12,
  },
  {
    year: 2024,
    title: 'Minicurso: Lutas e Lutos no Processo de Adoecimento, o papel da Psicologia Hospitalar',
    category: 'Oficina',
    hours: 3,
  },
  {
    year: 2024,
    title: 'Minicurso: Saúde mental e atenção psicossocial em emergências e desastres',
    category: 'Oficina',
    hours: 2,
  },
  { year: 2024, title: 'Psicanálise em Cena', category: 'Encontro', hours: 2 },
  { year: 2024, title: 'Minicurso: A psicologia no contexto judiciário, uma introdução', category: 'Oficina', hours: 2 },
  {
    year: 2024,
    title: 'Como elaborar documentos psicológicos? Teoria e prática segundo a Resolução CFP nº 06/2019',
    category: 'Extensão',
    hours: 8,
  },
  {
    year: 2024,
    title: 'Curso de Extensão: Triagem psicológica, o que é e como fazer?',
    category: 'Extensão',
    hours: 8,
  },
  {
    year: 2024,
    title: 'A técnica do desenho da casa-árvore-pessoa (HTP): introdução ao instrumento',
    category: 'Encontro',
    hours: 3,
  },
  { year: 2024, title: 'Ciclo de Filmes: Políticas Públicas e Movimentos Sociais', category: 'Cultura', hours: 24 },
  { year: 2024, title: 'Workshop ICTEx (Iniciação Científica e Tecnológica no Exterior)', category: 'Encontro', hours: 4 },
  { year: 2024, title: 'Minicurso Concreto Racional (IFSP Birigui)', category: 'Oficina', hours: 20 },
  { year: 2024, title: 'Libras, módulo Básico 1', category: 'Idiomas', hours: 45 },
  { year: 2024, title: 'Francês, módulos A1 e A2', category: 'Idiomas', hours: 70 },
  { year: 2024, title: 'Teletandem em inglês e português com a University of Miami (EUA)', category: 'Idiomas', hours: 11 },
  {
    year: 2023,
    title: 'XV Integrando Vertentes: Um olhar sobre a diversidade e inclusão',
    category: 'Simpósio',
    hours: 6,
  },
  { year: 2023, title: 'Minicurso: Corpo na Esquizoanálise', category: 'Oficina', hours: 2 },
  { year: 2023, title: 'Minicurso: Expressão corporal como instrumento da esquizoanálise', category: 'Oficina', hours: 2 },
  {
    year: 2023,
    title: 'I Simpósio de Saúde Mental Materna de Assis: ciclo gravídico-puerperal',
    category: 'Simpósio',
    hours: 8,
  },
  { year: 2023, title: 'Sextas Básicas: cinema no mês da mulher (três sessões)', category: 'Cultura', hours: 12 },
  { year: 2022, title: 'Jornada de Psicopatologia', category: 'Seminário' },
  {
    year: 2022,
    title: 'XIV Integrando Vertentes: Humanizar e renovar é olhar pro futuro',
    category: 'Simpósio',
    hours: 10,
  },
  { year: 2022, title: 'Teletandem em inglês e português com a Baylor University (EUA)', category: 'Idiomas', hours: 12 },
  { year: 2022, title: 'Sextas Básicas: mostra de produção audiovisual (três sessões)', category: 'Cultura', hours: 10 },
  { year: 2022, title: 'I Encontro do GT Unesp 2030', category: 'Encontro', hours: 3 },
  { year: 2022, title: 'Projeto Música para o Câmpus da FCL Assis', category: 'Cultura', hours: 3 },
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
    context: 'Hospital Regional de Assis, oncologia e equipe multiprofissional',
    year: '2025',
    objectPosition: 'object-[50%_28%]',
  },
  {
    id: 'palestra-unesp',
    src: '/images/nicoli-palestra-unesp.webp',
    alt: 'Nicoli Oliveira falando ao microfone ao lado da tribuna da UNESP FCLAs',
    title: 'Fala no auditório',
    context: 'Faculdade de Ciências e Letras de Assis (UNESP)',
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
