// Dados institucionais — edite aqui telefone, e-mail, redes e textos curtos.
export const SITE = {
  marca: 'Natalia Silva Advocacia e Consultoria Jurídica',
  nome: 'Natalia da Silva Cirilo Dias',
  oab: '37.670',
  cidade: 'Lucas do Rio Verde/MT',
  domain: 'natalia.adv.br',
  url: 'https://natalia.adv.br/',
  email: 'juridico@natalia.adv.br',
  telefone: '(65) 99694-8866',
  wa: '5565996948866',
  waMsg: 'Olá, Dra. Natalia. Encontrei seu contato pelo site e gostaria de conversar sobre uma questão jurídica.',
  // Atualize quando definir o novo nome de usuário do Instagram
  instagram: 'https://www.instagram.com/nataliaadv.mt/',
  linkedin: 'https://www.linkedin.com/in/natalia-silva-316887229/',
  frase: 'Assessoria jurídica para a vida pessoal, familiar e empresarial.'
};

SITE.orgLD = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: SITE.marca,
  url: SITE.url,
  logo: SITE.url + 'img/mono-512.png',
  image: SITE.url + 'img/og-natalia-silva.png',
  email: SITE.email,
  telephone: '+55-65-99694-8866',
  slogan: SITE.frase,
  address: { '@type': 'PostalAddress', addressLocality: 'Lucas do Rio Verde', addressRegion: 'MT', addressCountry: 'BR' },
  areaServed: [{ '@type': 'City', name: 'Lucas do Rio Verde' }, { '@type': 'State', name: 'Mato Grosso' }, { '@type': 'Country', name: 'Brasil' }],
  knowsAbout: ['Direito de Família', 'Direito das Sucessões', 'Planejamento patrimonial e sucessório', 'Holding familiar', 'Inventário', 'Divórcio', 'Direito Imobiliário', 'Regularização de imóveis', 'Contratos', 'Direito Empresarial', 'Direito do Consumidor', 'Direito Civil', 'Direito Agrário', 'Regularização fundiária', 'Cadastro Ambiental Rural'],
  founder: {
    '@type': 'Person', name: SITE.nome, jobTitle: 'Advogada',
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Centro Universitário La Salle de Lucas do Rio Verde' },
    sameAs: [SITE.linkedin, SITE.instagram]
  },
  sameAs: [SITE.instagram, SITE.linkedin]
};

// Categorias da seção Atualidades Jurídicas (o código é usado no painel e no endereço #filtro)
export const CATS = {
  familia: { nome: 'Família, Sucessões e Patrimônio', curto: 'Família e Patrimônio' },
  imoveis: { nome: 'Imóveis, Contratos e Direito Civil', curto: 'Imóveis e Contratos' },
  agrario: { nome: 'Agrário, Fundiário e Ambiental', curto: 'Agrário e Ambiental' },
  legislacao: { nome: 'Legislação e Decisões', curto: 'Legislação e Decisões' }
};

export const NAV = [
  { key: 'inicio', label: 'Início', href: '' },
  { key: 'atuacao', label: 'Atuação', href: 'atuacao/' },
  { key: 'atualidades', label: 'Atualidades Jurídicas', href: 'atualidades/' },
  { key: 'faq', label: 'Perguntas frequentes', href: 'perguntas-frequentes/' },
  { key: 'contato', label: 'Contato', href: 'contato/' }
];
