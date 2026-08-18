import { CampusLocation, CourseItem, TestimonialItem, StatItem } from '../types';

import graduationImg from '../assets/images/graduation_casulo_1787068462060.jpg';
import computerLabImg from '../assets/images/real_computer_lab.jpg';
import teamInaugurationImg from '../assets/images/team_inauguration_casulo_1787068503132.jpg';
import adminTrainingImg from '../assets/images/admin_training_casulo_1787068517525.jpg';
import gestaoRhImg from '../assets/images/real_gestao_rh.jpg';
import marketingDigitalImg from '../assets/images/real_marketing_digital.jpg';
import atendimentoClienteImg from '../assets/images/real_atendimento_cliente.jpg';
import contabilidadePraticaImg from '../assets/images/real_contabilidade_pratica.jpg';
import gestaoLiderancaImg from '../assets/images/real_gestao_lideranca.jpg';

import gallery01Img from '../assets/images/real_gallery_01.jpg';
import gallery02Img from '../assets/images/real_gallery_02.jpg';
import gallery03Img from '../assets/images/real_gallery_03.jpg';
import gallery04Img from '../assets/images/real_gallery_04.jpg';
import gallery05Img from '../assets/images/real_gallery_05.jpg';
import gallery06Img from '../assets/images/real_gallery_06.jpg';
import gallery07Img from '../assets/images/real_gallery_07.jpg';

export const casuloImages = {
  graduation: graduationImg,
  computerLab: computerLabImg,
  teamInauguration: teamInaugurationImg,
  adminTraining: adminTrainingImg,
  gestaoRh: gestaoRhImg,
  marketingDigital: marketingDigitalImg,
  atendimentoCliente: atendimentoClienteImg,
  contabilidadePratica: contabilidadePraticaImg,
  gestaoLideranca: gestaoLiderancaImg,
};

export const campusesData: CampusLocation[] = [
  {
    id: 'zango-0',
    name: 'Polo Zango 0',
    badge: 'Vida Pacífica (Sede)',
    phone: ['(+244) 931 325 716', '(+244) 923 942 544'],
    tollFree: 'Atendimento Geral & WhatsApp',
    address: 'Centralidade Vida Pacífica, Prédio da Cuca, Bloco 10, Zona 2, Apartamento 201',
    reference: 'Próximo ao Prédio da Cuca e rotunda central da Vida Pacífica',
    email: 'casulo-geral@outlook.com',
    hours: 'Seg - Sáb: 07:30 - 18:30',
  },
  {
    id: 'zango-1',
    name: 'Polo Zango 1',
    badge: 'Hotel Pousada',
    phone: ['(+244) 931 325 716', '(+244) 923 942 544'],
    address: 'Zango 1, Estrada Principal do Zango, Viana • Luanda',
    reference: 'Próximo ao Hotel Pousada',
    email: 'casulo-geral@outlook.com',
    hours: 'Seg - Sáb: 08:00 - 18:00',
  },
  {
    id: 'zango-4',
    name: 'Polo Zango IV',
    badge: 'Paragem do SIAC',
    phone: ['(+244) 931 325 716', '(+244) 923 942 544'],
    address: 'Zango IV, Paragem do SIAC, Edifício Amarelo • Luanda',
    reference: 'Junto à Paragem do SIAC Zango no Edifício Amarelo',
    email: 'casulo-geral@outlook.com',
    hours: 'Seg - Sáb: 07:30 - 19:00',
  },
];

export const statsData: StatItem[] = [
  {
    id: 'hours',
    number: 504,
    suffix: '+',
    title: 'Horas de Formação Prática',
    description: 'Aulas 100% práticas ministradas em salas climatizadas com acompanhamento individualizado',
    color: '#84cc16',
    iconType: 'clock',
  },
  {
    id: 'certificate',
    number: 100,
    suffix: '%',
    title: 'Certificado 100% Reconhecido',
    description: 'Homologação oficial pelo INEFOP e MAPTSS com validação em todo o mercado nacional e internacional',
    color: '#00a3e0',
    iconType: 'certificate',
  },
  {
    id: 'students',
    number: 100,
    suffix: '+',
    title: 'Mais de 100 Alunos e Certificados',
    description: 'Profissionais e jovens qualificados com certificação oficial aptos para o mercado de trabalho',
    color: '#eab308',
    iconType: 'students',
  },
];

export const coursesData: CourseItem[] = [
  {
    id: 'assistente-administrativo',
    title: 'Curso de Assistente Administrativo',
    category: 'Administrativas',
    duration: '3 Semanas',
    investment: '26.345 Kz',
    startDate: 'Junho de 2026 / Turmas Contínuas',
    level: 'Iniciante ao Intermédio',
    description: 'Capacitação completa em rotinas de escritório, redação de correspondência oficial, organização documental, secretariado executivo e atendimento corporativo.',
    highlights: [
      'Redação empresarial e protocolo institucional',
      'Organização e arquivo digital de documentos',
      'Gestão de agenda e correspondência'
    ],
    benefits: [
      'Certificado Homologado pelo INEFOP',
      'Manual de Apoio Didático Incluso',
      'Mentoria Profissional com Instrutores do Mercado'
    ],
    certification: 'Certificado Nacional Homologado INEFOP / MAPTSS',
    popular: true,
    image: adminTrainingImg,
  },
  {
    id: 'gestao-rh',
    title: 'Curso de Gestão de Recursos Humanos',
    category: 'Gestão & Negócios',
    duration: '3 Semanas',
    investment: '29.645 Kz',
    startDate: 'Junho de 2026 / Turmas Contínuas',
    level: 'Profissionalizante',
    description: 'Domínio das práticas de recrutamento, seleção por competências, legislação laboral angolana, processamento de salários (IRT e INSS) e gestão do clima organizacional.',
    highlights: [
      'Cálculo e processamento prático de folhas de salário',
      'Legislação Geral do Trabalho em Angola',
      'Técnicas de entrevistas e avaliação de desempenho'
    ],
    benefits: [
      'Certificado Homologado pelo INEFOP',
      'Manual de Apoio Didático Completo',
      'Mentoria Prática de RH'
    ],
    certification: 'Certificado Nacional Homologado INEFOP / MAPTSS',
    popular: true,
    image: gestaoRhImg,
  },
  {
    id: 'marketing-digital',
    title: 'Curso de Marketing Digital',
    category: 'Tecnológicas',
    duration: '3 Semanas',
    investment: '32.250 Kz',
    startDate: 'Junho de 2026 / Turmas Contínuas',
    level: 'Prático e Aplicado',
    description: 'Estratégias de atração e vendas online com foco no ecossistema de redes sociais em Angola: Facebook Ads, Instagram profissional, WhatsApp Business e criação de conteúdos.',
    highlights: [
      'Gestão profissional de páginas do Facebook e Instagram',
      'Configuração de anúncios e tráfego pago (Meta Ads)',
      'Funil de vendas no WhatsApp Business e conversão de clientes'
    ],
    benefits: [
      'Certificado Homologado pelo INEFOP',
      'Manual de Apoio Didático',
      'Mentoria para Negócios e Freelancing'
    ],
    certification: 'Certificado Nacional Homologado INEFOP / MAPTSS',
    popular: true,
    image: marketingDigitalImg,
  },
  {
    id: 'atendimento-cliente',
    title: 'Curso de Atendimento Qualificado ao Cliente',
    category: 'Administrativas',
    duration: '3 Semanas (Aos Sábados)',
    discountBadge: '50% DE DESCONTO',
    startDate: 'Turmas Especiais de Sábado',
    level: 'Essencial e Corporativo',
    description: 'Desenvolva técnicas de comunicação de alto padrão, resolução de conflitos, etiqueta profissional presencial e telefónica para elevar a imagem e as vendas de qualquer empresa.',
    highlights: [
      'Comunicação assertiva e postura profissional de excelência',
      'Gestão de reclamações e fidelização de clientes exigentes',
      'Atendimento presencial, telefónico e digital multicanal'
    ],
    benefits: [
      'Certificado Homologado pelo INEFOP',
      'Manual Digital Completo',
      'Oferta de uma Camisola Oficial do Centro de Formação Casulo'
    ],
    certification: 'Certificado Nacional Homologado INEFOP / MAPTSS',
    popular: true,
    image: atendimentoClienteImg,
  },
  {
    id: 'contabilidade-pratica',
    title: 'Contabilidade Prática & Finanças Empresariais',
    category: 'Gestão & Negócios',
    duration: '4 Semanas / 2 Meses',
    startDate: 'Turmas Regulares & Pós-Laboral',
    level: 'Técnico Profissional',
    description: 'A linguagem universal dos negócios e a ferramenta mais poderosa para ascensão corporativa. Compreenda a lógica financeira, balanços, conciliação bancária, apuramento de impostos e controlo de caixa.',
    highlights: [
      'Lançamentos a débito e crédito no Plano Geral de Contabilidade (PGC)',
      'Elaboração de balancetes de verificação e demonstração de resultados',
      'Tratamento fiscal e cumprimento de obrigações tributárias'
    ],
    benefits: [
      'Certificado Homologado pelo INEFOP',
      'Exercícios Práticos com Casos Reais de Empresas Angolanas',
      'Mentoria com Contabilistas Certificados'
    ],
    certification: 'Certificado Nacional Homologado INEFOP / MAPTSS',
    popular: true,
    image: contabilidadePraticaImg,
  },
  {
    id: 'gestao-lideranca',
    title: 'Gestão e Liderança Estratégica',
    category: 'Gestão & Negócios',
    duration: '3 Semanas',
    startDate: 'Turmas Executivas & Sábados',
    level: 'Executivo & Supervisão',
    description: 'A combinação mais poderosa para o topo corporativo. Enquanto a gestão garante a ordem e a eficácia dos recursos e processos, a liderança inspira as equipas, dita a visão e conduz ao alcance de metas desafiadoras.',
    highlights: [
      'Delegação eficaz e gestão do tempo de alta performance',
      'Técnicas de motivação e resolução de conflitos em equipas',
      'Tomada de decisão estratégica baseada em indicadores (KPIs)'
    ],
    benefits: [
      'Certificado Homologado pelo INEFOP',
      'Caderno de Liderança Executiva Casulo',
      'Dinâmicas Práticas de Gestão de Equipas'
    ],
    certification: 'Certificado Nacional Homologado INEFOP / MAPTSS',
    popular: true,
    image: gestaoLiderancaImg,
  },
];

export const careerBoostersData = [
  {
    id: '1',
    num: '01',
    title: 'Informática',
    subtitle: 'A Ferramenta Essencial',
    description: 'A informática desempenha um papel fundamental e transformador no ambiente de trabalho moderno. Automatiza tarefas rotineiras, melhora a comunicação interna e externa, permite análise de dados precisa e conecta equipas em qualquer lugar.',
    accentColor: '#38bdf8',
    image: computerLabImg,
    badge: '1 PC por Formando',
    keyTakeaways: [
      'Domínio do pacote Microsoft Office corporativo',
      'Produtividade e agilidade em ambiente digital',
      'Preparação para o mercado de trabalho contemporâneo'
    ]
  },
  {
    id: '2',
    num: '02',
    title: 'Contabilidade',
    subtitle: 'A Linguagem dos Negócios',
    description: 'A contabilidade deixou de ser apenas uma obrigação fiscal para se tornar o coração estratégico das empresas. Quem domina números, demonstrações de resultados e balancetes tem a chave para orientar decisões cruciais da administração.',
    accentColor: '#f59e0b',
    image: contabilidadePraticaImg,
    badge: 'Prática com Casos Reais',
    keyTakeaways: [
      'Plano Geral de Contabilidade (PGC)',
      'Apuramento fiscal e conciliação bancária',
      'Visão global da saúde financeira empresarial'
    ]
  },
  {
    id: '3',
    num: '03',
    title: 'Gestão & Liderança',
    subtitle: 'A Combinação Mais Poderosa',
    description: 'A gestão e a liderança formam a combinação mais poderosa para o sucesso de qualquer organização. Enquanto a gestão garante a ordem, a eficiência e o bom uso dos recursos, a liderança inspira as pessoas a superarem limites.',
    accentColor: '#10b981',
    image: gestaoLiderancaImg,
    badge: 'Para Chefias e Aspirantes',
    keyTakeaways: [
      'Gestão de conflitos e inteligência emocional',
      'Delegação eficaz e monitoramento de KPIs',
      'Construção de equipas motivadas de alto rendimento'
    ]
  },
  {
    id: '4',
    num: '04',
    title: 'Administração & Secretariado',
    subtitle: 'A Espinha Dorsal Corporativa',
    description: 'As rotinas administrativas e o atendimento de excelência sustentam a operação diária de qualquer instituição. Do protocolo executivo à organização documental, o profissional administrativo é indispensável para o bom funcionamento da empresa.',
    accentColor: '#ec4899',
    image: adminTrainingImg,
    badge: 'Alta Empregabilidade',
    keyTakeaways: [
      'Redação corporativa e arquivo digital',
      'Atendimento e protocolo institucional',
      'Gestão eficiente de tempo e processos'
    ]
  }
];

export const photoGalleryData = [
  {
    id: 'grad',
    title: 'Entrega de Certificados Oficiais INEFOP',
    category: 'Formaturas & Conquistas',
    image: graduationImg,
    description: 'Cerimónia de entrega dos certificados homologados aos nossos formandos comemorando a sua qualificação profissional.'
  },
  {
    id: 'lab',
    title: 'Salas de Informática Climatizadas',
    category: 'Aulas Práticas',
    image: computerLabImg,
    description: 'Metodologia prática com 1 computador por formando para garantir aprendizagem real e individualizada.'
  },
  {
    id: 'equipa-docente',
    title: 'Corpo Docente & Aulas Práticas no Zango',
    category: 'Nossa Casa',
    image: gallery01Img,
    description: 'Corpo docente especializado e equipa de atendimento dedicada a ressignificar vidas no Zango.'
  },
  {
    id: 'admin',
    title: 'Laboratório Administrativo & Secretariado',
    category: 'Capacitação Executiva',
    image: adminTrainingImg,
    description: 'Simulações reais de escritório, processamento salarial, entrevistas e gestão corporativa.'
  },
  {
    id: 'rh',
    title: 'Formação Prática de Gestão de RH',
    category: 'Gestão & Negócios',
    image: gestaoRhImg,
    description: 'Processamento de salários, recrutamento e seleção por competências com casos reais do mercado.'
  },
  {
    id: 'mkt',
    title: 'Aulas Práticas de Marketing Digital',
    category: 'Tecnológicas',
    image: marketingDigitalImg,
    description: 'Estratégias de vendas no Meta Ads, Instagram profissional e atendimento no WhatsApp Business.'
  },
  {
    id: 'atend',
    title: 'Atendimento Qualificado ao Cliente',
    category: 'Administrativas',
    image: atendimentoClienteImg,
    description: 'Técnicas de comunicação, etiqueta presencial e telefónica para elevar a imagem institucional.'
  },
  {
    id: 'cont',
    title: 'Contabilidade Prática & Finanças',
    category: 'Gestão & Negócios',
    image: contabilidadePraticaImg,
    description: 'Práticas de lançamentos no PGC, demonstração de resultados e conciliações bancárias.'
  },
  {
    id: 'lid',
    title: 'Gestão e Liderança Estratégica',
    category: 'Capacitação Executiva',
    image: gestaoLiderancaImg,
    description: 'Treinamento executivo em liderança de equipas, motivação e acompanhamento de indicadores.'
  },
  {
    id: 'gal01',
    title: 'Atividades Académicas no Casulo (Polo Zango)',
    category: 'Vida no Casulo',
    image: gallery01Img,
    description: 'Alunos e formadores em ambiente de aprendizagem dinâmica nos polos do Zango.'
  },
  {
    id: 'gal02',
    title: 'Formações Práticas e Interação em Sala',
    category: 'Vida no Casulo',
    image: gallery02Img,
    description: 'Ambiente climatizado e focado em resultados práticos desde a primeira aula.'
  },
  {
    id: 'gal03',
    title: 'Momentos de Aprendizagem e Mentoria',
    category: 'Vida no Casulo',
    image: gallery03Img,
    description: 'Acompanhamento próximo dos instrutores para esclarecimento de dúvidas e orientação individual.'
  },
  {
    id: 'gal04',
    title: 'Formandos em Sessão de Aprendizagem',
    category: 'Vida no Casulo',
    image: gallery04Img,
    description: 'Jovens e profissionais a aprimorar as suas competências técnicas para o mercado angolano.'
  },
  {
    id: 'gal05',
    title: 'Práticas Orientadas por Formadores',
    category: 'Vida no Casulo',
    image: gallery05Img,
    description: 'Exercícios aplicados ao contexto real das empresas em Luanda.'
  },
  {
    id: 'gal06',
    title: 'Comunidade e Ambiente Casulo',
    category: 'Vida no Casulo',
    image: gallery06Img,
    description: 'Acolhimento e networking entre alunos dos diversos cursos e polos.'
  },
  {
    id: 'gal07',
    title: 'Certificação e Conquistas no Zango',
    category: 'Vida no Casulo',
    image: gallery07Img,
    description: 'Orgulho na conquista de certificação homologada pelo INEFOP / MAPTSS.'
  }
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: '1',
    name: 'Teresa Lukamba',
    course: 'Contabilidade Prática & Finanças',
    quote: 'A Contabilidade no Casulo abriu-me os olhos para o mundo corporativo. Não ficámos presos a teorias antigas: aprendi a fazer lançamentos reais, balancetes e conciliações bancárias. Pouco tempo depois de concluir a formação e apresentar o meu certificado do INEFOP, fui promovida a responsável pela tesouraria da empresa onde trabalho no Zango.',
    role: 'Técnica de Contabilidade e Tesouraria',
    company: 'Empresa Comercial em Viana',
    year: 'Graduada em 2025',
    rating: 5,
  },
  {
    id: '2',
    name: 'Dr. Manuel António',
    course: 'Gestão e Liderança Estratégica',
    quote: 'Como nos foi ensinado no Casulo: enquanto a gestão organiza os processos, a liderança inspira as pessoas a atingirem metas. A metodologia prática e as dinâmicas de tomada de decisão deram-me a maturidade necessária para coordenar uma equipa de 18 colaboradores com muito mais harmonia e produtividade.',
    role: 'Supervisor de Operações',
    company: 'Grupo Empresarial Luanda',
    year: 'Graduado em 2025',
    rating: 5,
  },
  {
    id: '3',
    name: 'Marcela da Silva Cândido',
    course: 'Informática na Óptica do Utilizador & Assistente Administrativo',
    quote: 'O ambiente das salas de informática do Casulo é super acolhedor e cada aluno tem o seu próprio computador. O domínio do Excel e da correspondência empresarial permitiu-me concorrer a uma vaga administrativa e ser selecionada de imediato com o certificado do INEFOP.',
    role: 'Assistente Administrativa',
    company: 'Escritório de Consultoria',
    year: 'Graduada em 2026',
    rating: 5,
  },
  {
    id: '4',
    name: 'Edson de Oliveira',
    course: 'Marketing Digital & Gestão de Redes Sociais',
    quote: 'O curso de Marketing Digital superou todas as expectativas. Aprendi a gerir anúncios no Meta Ads, tráfego e conversão de vendas no WhatsApp Business. Hoje presto serviços para vários comércios e negócios locais aqui em Luanda.',
    role: 'Gestor de Tráfego e Social Media',
    company: 'Consultor Autónomo',
    year: 'Graduado em 2025',
    rating: 5,
  },
  {
    id: '5',
    name: 'Jureima André Francisco',
    course: 'Atendimento Qualificado ao Cliente',
    quote: 'Fazer o curso aos sábados com 50% de desconto e receber o manual digital mais a camisola oficial foi uma oportunidade incrível. Aprendi a lidar com situações difíceis, postura vocal e fidelização. A minha performance no balcão de atendimento aumentou significativamente!',
    role: 'Recepcionista e Atendimento ao Cliente',
    company: 'Clínica e Centro de Diagnóstico',
    year: 'Graduada em 2026',
    rating: 5,
  },
];
