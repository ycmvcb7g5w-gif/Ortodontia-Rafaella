export interface TreatmentItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  duration: string;
  highlight?: boolean;
  image: string;
  imageAlt: string;
  isBeforeAfter: boolean;
  isPediatric?: boolean;
  iconName: 'sparkles' | 'layers' | 'heart' | 'shield' | 'smile' | 'scan';
  benefits: string[];
  whatsappMessage: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  treatment: string;
  rating: number;
  comment: string;
  date: string;
  source: 'google' | 'site';
}

export const SITE_CONFIG = {
  brand: {
    professionalName: 'Dra. Rafaella Albuquerque',
    heroDisplayTitle: 'DRª RAFAELLA ALBUQUERQUE',
    shortName: 'Dra. Rafaella',
    specialtySubtitle: 'ORTODONTIA & ODONTOLOGIA · JUIZ DE FORA',
    specialtyFull: 'Cirurgiã-Dentista · Ortodontia e Estética do Sorriso',
    credential: 'CRO/MG 55653 · Juiz de Fora',
    city: 'Juiz de Fora - MG',
    neighborhood: 'Centro',
    experienceYears: 'Ortodontia & Estética',
    logoPhoto: '/assets/aistudio/IMG_5683_e5d66131.jpeg',
    heroBgPhoto: '/assets/aistudio/IMG_5688_1472c682.jpeg',
    heroPortraitPhoto: '/assets/aistudio/IMG_5700_e7bfecb7.jpeg',
    specialtyPhoto: '/assets/aistudio/IMG_5690_0fc2dd37.jpeg',
    aboutMainPhoto: '/assets/aistudio/IMG_5694_c882a26a.jpeg',
    aboutStudyPhoto: '/assets/aistudio/IMG_5698_496b1eed.jpeg',
    clinicRoomPhoto: '/assets/aistudio/IMG_5684_0981a624.jpeg',
    consultationRoomPhoto: '/assets/aistudio/IMG_5685_76cc051f.jpeg',
    receptionPhoto: '/assets/aistudio/IMG_5686_8b00eed1.jpeg',
    buildingFacadePhoto: '/assets/aistudio/IMG_5687_2e24de00.jpeg',
    cleaningAiPhoto: '/__l5e/assets-v1/0200c11f-451f-43bd-b0e0-b8a1e62e97b2/servico_limpeza.jpg',
    tagline:
      'Tratamentos reais, personalizados e sem enrolação para um sorriso alinhado e confiante no centro de Juiz de Fora.',
  },
  contact: {
    phoneDisplay: '+55 (32) 99129-5121',
    whatsappNumber: '5532991295121',
    defaultWhatsappMessage:
      'Olá, Dra. Rafaella! Vi o seu site e gostaria de agendar uma avaliação ou tirar uma dúvida sobre os tratamentos no Edifício Rossi.',
    instagramUrl: 'https://www.instagram.com/dra.rafaellaalbuquerque?avpt=MXA2ZjU1MWdwYzN3dQ==',
    instagramHandle: '@dra.rafaellaalbuquerque',
    googleReviewsUrl: 'https://share.google/vx2KOJn52cBNBHnJB',
  },
  location: {
    badge: 'CONSULTÓRIO · CENTRO DE JUIZ DE FORA',
    buildingName: 'Edifício Rossi',
    street: 'Av. Barão do Rio Branco, 1871',
    suite: 'Sala 1206 · 12º andar',
    districtAndCity: 'Centro · Juiz de Fora - MG',
    fullAddress:
      'Av. Barão do Rio Branco, 1871 / Sala 1206 — 12º andar, Edifício Rossi, Centro, Juiz de Fora - MG',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Av.+Bar%C3%A3o+do+Rio+Branco+1871+Edificio+Rossi+Centro+Juiz+de+Fora+MG',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Av.+Bar%C3%A3o+do+Rio+Branco,+1871,+Juiz+de+Fora+-+MG&output=embed',
    hours: [
      { days: 'Segunda a Sexta', time: '08h30 às 19h00' },
      { days: 'Sábado', time: '08h30 às 12h30 (horário agendado)' },
    ],
    directionsHighlights: [
      {
        title: 'Fachada Rossi Rio Branco (nº 1871)',
        description:
          'Edifício comercial moderno em vidro na Av. Barão do Rio Branco, fácil de identificar logo ao chegar.',
      },
      {
        title: 'Acesso direto ao 12º andar · Sala 1206',
        description:
          'Portaria com controle organizado e elevadores que levam diretamente ao andar do consultório.',
      },
      {
        title: 'Mobilidade no Centro de Juiz de Fora',
        description:
          'Próximo a pontos de ônibus no corredor central da avenida e estacionamentos rotativos ao redor.',
      },
    ],
    officePhotos: [
      {
        id: 'sala-clinica',
        title: 'Sala Clínica Panorâmica',
        subtitle: '12º andar · Luz natural',
        description:
          'Ambiente claro com janela ampla voltada para a cidade, cadeira odontológica confortável e bancada completa.',
        image: '/assets/aistudio/IMG_5684_0981a624.jpeg',
        alt: 'Sala clínica do consultório da Dra. Rafaella Albuquerque com vista para Juiz de Fora',
      },
      {
        id: 'sala-avaliacao',
        title: 'Sala de Avaliação & Planejamento',
        subtitle: 'Atendimento individualizado',
        description:
          'Espaço reservado para conversar sobre seu sorriso, apresentar o planejamento ortodôntico e tirar dúvidas com calma.',
        image: '/assets/aistudio/IMG_5685_76cc051f.jpeg',
        alt: 'Sala de consulta e planejamento com mesa de madeira e cadeiras brancas',
      },
      {
        id: 'recepcao',
        title: 'Recepção Acolhedora',
        subtitle: 'Conforto na chegada',
        description:
          'Ambiente climatizado com cantinho do café e espera tranquila para atendimentos no horário marcado.',
        image: '/assets/aistudio/IMG_5686_8b00eed1.jpeg',
        alt: 'Recepção e corredor do consultório com flores e estação de café',
      },
      {
        id: 'fachada-rossi',
        title: 'Edifício Rossi · Av. Barão do Rio Branco, 1871',
        subtitle: 'Referência visual da entrada',
        description:
          'Fachada externa do prédio onde está localizada a Sala 1206, no Centro de Juiz de Fora.',
        image: '/assets/aistudio/IMG_5687_2e24de00.jpeg',
        alt: 'Fachada do Edifício Rossi na Av. Barão do Rio Branco 1871 em Juiz de Fora',
      },
    ],
  },
  navLinks: [
    { label: 'Especialidade', href: '#especialidade' },
    { label: 'Tratamentos', href: '#tratamentos' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Avaliações', href: '#avaliacoes' },
    { label: 'Localização', href: '#localizacao' },
  ],
  hero: {
    badge: 'DRª RAFAELLA ALBUQUERQUE · CRO/MG 55653',
    headlinePart1: 'Tratamentos reais para um novo sorriso',
    headlineHighlight: 'alinhado e confiante.',
    subtitlePrefix:
      'Transparência, acolhimento e resultado de verdade no Edifício Rossi, Centro de Juiz de Fora. Cada paciente entende o que está sendo feito e o porquê, com ',
    subtitleBold1: 'respeito',
    subtitleMiddle: ' e ',
    subtitleBold2: 'calma',
    subtitleSuffix: ' em cada etapa do atendimento.',
    primaryCta: 'Agendar ou tirar dúvidas',
    secondaryCta: 'Ver tratamentos',
    ratingScore: '5.0',
    ratingCount: '120+ avaliações no Google',
    baseCount: 124,
    floatingCardTop: {
      title: 'Transparência & Resultado',
      subtitle: 'Tratamentos reais sem enrolação',
    },
    floatingCardBottom: {
      title: 'Edifício Rossi · Sala 1206',
      subtitle: 'Av. Barão do Rio Branco, 1871',
    },
  },
  specialty: {
    badge: 'ESPECIALIDADE PRINCIPAL',
    title: 'Ortodontia e Alinhadores Invisíveis com planejamento claro',
    description:
      'Do aparelho fixo aos alinhadores transparentes Invisalign®, você participa de cada decisão do seu tratamento sabendo exatamente o que será feito, os prazos reais e o resultado esperado para o seu sorriso.',
    benefits: [
      'Avaliação transparente, sem promessas irreais e sem pressa',
      'Planejamento personalizado para adultos, jovens e crianças',
      'Consultório equipado no 12º andar do Edifício Rossi, Centro',
    ],
    ctaLabel: 'Agendar avaliação personalizada',
  },
  treatmentsSection: {
    badge: 'SERVIÇOS DO CONSULTÓRIO',
    title: 'Aqui no consultório, você encontra mais do que ortodontia',
    subtitle: 'Ofereço tratamentos para cuidar da saúde e da estética do seu sorriso:',
  },
  treatments: [
    {
      id: 'alinhadores-invisiveis',
      title: 'Alinhadores invisíveis',
      shortDesc:
        'Placas transparentes, discretas e removíveis (incluindo Invisalign®) para alinhar seu sorriso com conforto e previsibilidade.',
      fullDesc:
        'Com os alinhadores invisíveis, seus dentes são movimentados de forma gradual e planejada sem bráquetes nem fios metálicos — mantendo a liberdade para comer, sorrir e higienizar no dia a dia.',
      duration: 'Trocas orientadas em consulta',
      highlight: true,
      image: '/__l5e/assets-v1/84edb4b5-66cd-48be-8388-b290f37c4fd1/servico_alinhadores.jpg',
      imageAlt: 'Alinhador invisível transparente',
      isBeforeAfter: false,
      iconName: 'sparkles',
      benefits: [
        'Discrição ao falar e sorrir durante todo o tratamento',
        'Removível para refeições e uso de fio dental',
        'Acompanhamento próximo da evolução em cada etapa',
      ],
      whatsappMessage:
        'Olá, Dra. Rafaella! Gostaria de agendar uma avaliação para Alinhadores Invisíveis.',
    },
    {
      id: 'ortodontia-aparelhos-fixos',
      title: 'Ortodontia com aparelhos fixos metálicos ou estéticos',
      shortDesc:
        'Correção precisa de alinhamento e mordida com aparelhos metálicos ou estéticos discretos e acompanhamento mensal.',
      fullDesc:
        'Tratamento ortodôntico completo para corrigir apinhamento, espaçamentos e encaixe da mordida com total controle clínico e explicação clara de cada evolução.',
      duration: 'Manutenções mensais agendadas',
      image: '/__l5e/assets-v1/d925176c-24a3-410d-8cff-d299d998d04f/servico_aparelho.jpg',
      imageAlt: 'Sorriso com aparelho ortodôntico estético',
      isBeforeAfter: false,
      iconName: 'layers',
      benefits: [
        'Opções metálicas ou estéticas conforme sua preferência',
        'Correção eficaz de casos simples a complexos',
        'Consultas cuidadosas respeitando seu conforto',
      ],
      whatsappMessage:
        'Olá, Dra. Rafaella! Tenho interesse em tratamento ortodôntico com aparelho fixo.',
    },
    {
      id: 'ortopedia-infantil',
      title: 'Ortopedia infantil',
      shortDesc:
        'Acompanhamento precoce do crescimento ósseo e da mordida das crianças para prevenir problemas futuros.',
      fullDesc:
        'Atuação preventiva e interceptativa na infância para guiar o desenvolvimento harmônico dos maxilares, melhorar a respiração, o espaço para os dentes permanentes e a mordida.',
      duration: 'Acompanhamento do crescimento',
      image: '/__l5e/assets-v1/2a5e6d8d-7627-429e-99a5-551f9c74e04c/servico_infantil.jpg',
      imageAlt: 'Criança sorrindo no consultório odontológico',
      isBeforeAfter: false,
      isPediatric: true,
      iconName: 'heart',
      benefits: [
        'Direciona o crescimento ósseo na fase ideal',
        'Evita extrações e tratamentos mais longos no futuro',
        'Atendimento acolhedor e paciente para os pequenos',
      ],
      whatsappMessage:
        'Olá, Dra. Rafaella! Gostaria de agendar uma avaliação de Ortopedia Infantil.',
    },
    {
      id: 'limpeza',
      title: 'Limpeza',
      shortDesc:
        'Profilaxia completa com remoção delicada de tártaro e placa bacteriana para manter dentes e gengivas saudáveis.',
      fullDesc:
        'Check-up e limpeza profissional dos dentes feitos com calma e delicadeza, essenciais para prevenir cáries, inflamação gengival e manter o hálito e o sorriso sempre renovados.',
      duration: 'Consulta de 45 a 60 minutos',
      image: '/__l5e/assets-v1/0200c11f-451f-43bd-b0e0-b8a1e62e97b2/servico_limpeza.jpg',
      imageAlt: 'Limpeza dental profissional',
      isBeforeAfter: false,
      iconName: 'shield',
      benefits: [
        'Remoção cuidadosa de tártaro, placa e manchas superficiais',
        'Avaliação minuciosa da saúde gengival e dos dentes',
        'Indispensável durante e após tratamentos ortodônticos',
      ],
      whatsappMessage: 'Olá, Dra. Rafaella! Gostaria de agendar uma Limpeza dental.',
    },
    {
      id: 'clareamento',
      title: 'Clareamento',
      shortDesc:
        'Protocolos supervisionados para devolver luminosidade natural aos dentes com controle de sensibilidade.',
      fullDesc:
        'Clareamento planejado após avaliação clínica para clarear pigmentações acumuladas ao longo do tempo, preservando o esmalte e buscando um tom luminoso e natural.',
      duration: '1 a 3 semanas conforme protocolo',
      image: '/__l5e/assets-v1/6e572c4c-a4fb-48a6-8559-935e4317c1c6/servico_clareamento.jpg',
      imageAlt: 'Sorriso branco após clareamento dental',
      isBeforeAfter: false,
      iconName: 'smile',
      benefits: [
        'Protocolo seguro com atenção à sensibilidade',
        'Resultado visível mantendo a naturalidade do sorriso',
        'Acompanhamento próximo do início ao fim',
      ],
      whatsappMessage: 'Olá, Dra. Rafaella! Quero saber mais sobre o Clareamento Dental.',
    },
    {
      id: 'restauracoes',
      title: 'Restaurações',
      shortDesc:
        'Reconstruções estéticas em resina de alta qualidade para recuperar dentes fraturados, desgastados ou cariados.',
      fullDesc:
        'Restaurações anatômicas e estéticas com acabamento fiel à cor e textura natural do dente, devolvendo resistência ao mastigar e harmonia ao sorriso.',
      duration: 'Realizada com precisão clínica',
      image: '/__l5e/assets-v1/66954c4a-12b4-4e61-aa3c-7c26c5894bcd/servico_restauracao.jpg',
      imageAlt: 'Restauração estética dental',
      isBeforeAfter: false,
      iconName: 'scan',
      benefits: [
        'Acabamento natural na tonalidade exata do dente',
        'Recuperação de pequenas fraturas e bordas desgastadas',
        'Preservação máxima da estrutura dental sadia',
      ],
      whatsappMessage:
        'Olá, Dra. Rafaella! Gostaria de agendar uma avaliação para Restaurações.',
    },
  ] as TreatmentItem[],
  about: {
    badge: 'SOBRE A RAFAELLA',
    name: 'Dra. Rafaella Albuquerque',
    role: 'Cirurgiã-Dentista · CRO/MG 55653 · Ortodontia',
    paragraphs: [
      'A jornada até aqui não foi fácil. Houve momentos em que pensei em desistir — a faculdade exigia muito, as noites sem dormir eram constantes e os desafios pareciam gigantes. Mas, no meio de tudo isso, eu sempre lembrava do meu propósito: transformar sorrisos e mudar vidas.',
      'Cada esforço valeu a pena. Hoje, olho para trás com gratidão e para frente com ainda mais vontade de seguir evoluindo. Se você tem um sonho, não desista dele: o caminho pode ser difícil, mas a realização faz tudo valer a pena.',
      'A verdade é que meu trabalho não é vender sorrisos perfeitos de um dia para o outro. É oferecer tratamentos reais, personalizados e sem enrolação, onde cada paciente entende exatamente o que está sendo feito e o porquê.',
    ],
    closingQuote:
      'Aqui, o foco é transparência, acolhimento e resultado de verdade. E, se for para sentar e conversar sobre algo, que seja sobre o seu novo sorriso alinhado e confiante.',
    metrics: [
      { value: 'CRO/MG 55653', label: 'Registro profissional ativo' },
      { value: '12º andar', label: 'Edifício Rossi · Centro' },
      { value: '100%', label: 'Transparência em cada etapa' },
    ],
    ctaLabel: 'Agendar ou tirar dúvidas',
  },
};

export function buildWhatsappUrl(message?: string): string {
  const encoded = encodeURIComponent(message || SITE_CONFIG.contact.defaultWhatsappMessage);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encoded}`;
}

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'google-1',
    author: 'Mariana Costa',
    treatment: 'Alinhadores invisíveis',
    rating: 5,
    comment:
      'Atendimento impecável! A Dra. Rafaella explica tudo com calma, mostra o planejamento e não tem pressa na consulta. Me senti muito segura desde o primeiro dia.',
    date: 'Avaliação verificada no Google',
    source: 'google',
  },
  {
    id: 'google-2',
    author: 'Lucas Ferreira',
    treatment: 'Ortodontia com aparelhos fixos metálicos ou estéticos',
    rating: 5,
    comment:
      'Consultório super organizado no Edifício Rossi, pontualidade nas manutenções e resultado real. Recomendo demais pelo cuidado e transparência.',
    date: 'Avaliação verificada no Google',
    source: 'google',
  },
  {
    id: 'google-3',
    author: 'Fernanda Oliveira',
    treatment: 'Ortopedia infantil',
    rating: 5,
    comment:
      'Levei meu filho e fiquei encantada com a paciência e o carinho. Ela conversou com ele de forma tranquila e explicou cada detalhe para nós.',
    date: 'Avaliação verificada no Google',
    source: 'google',
  },
  {
    id: 'google-4',
    author: 'Rafael Mendes',
    treatment: 'Limpeza & Clareamento',
    rating: 5,
    comment:
      'Fiz limpeza e clareamento supervisionado sem nenhuma sensibilidade. Profissional extremamente atenciosa e dedicada.',
    date: 'Avaliação verificada no Google',
    source: 'google',
  },
];
