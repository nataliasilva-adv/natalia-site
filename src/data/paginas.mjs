// Conteúdo das páginas institucionais
import { SITE } from './site.mjs';

// ---------- áreas de atuação ----------
// Atuação principal
export const PRINCIPAL = {
  id: 'familia', titulo: 'Direito de Família, Sucessões e Planejamento Patrimonial',
  resumo: 'Organização do patrimônio em vida, condução da sucessão e questões que surgem com o casamento, a união estável e a sua dissolução.',
  texto: 'As decisões patrimoniais de uma família raramente são apenas jurídicas: envolvem relações, expectativas e, muitas vezes, a continuidade de um negócio. O trabalho consiste em dar forma jurídica segura a essas decisões, seja na organização do patrimônio em vida, seja na partilha após o falecimento, seja nas questões que surgem com o casamento, a união estável e a sua dissolução.',
  servicos: [
    ['Planejamento sucessório e patrimonial', 'Diagnóstico do patrimônio e da estrutura familiar e definição dos instrumentos adequados para organizar a transmissão dos bens.'],
    ['Holding familiar e patrimonial', 'Estruturação completa: análise de viabilidade, contrato social, integralização de bens e doação de quotas com as cláusulas de proteção pertinentes.'],
    ['Inventário e partilha', 'Inventários judiciais e extrajudiciais, arrolamentos, sobrepartilhas e alvarás.'],
    ['Testamentos e doações', 'Orientação e elaboração de testamentos e de doações com reserva de usufruto e cláusulas restritivas.'],
    ['Casamento, união estável e regime de bens', 'Pacto antenupcial, contrato de convivência, reconhecimento e dissolução de união estável e alteração de regime de bens.'],
    ['Divórcio e partilha de bens', 'Divórcios consensuais e litigiosos, judiciais e extrajudiciais, com partilha do patrimônio comum.'],
    ['Alimentos, guarda e convivência', 'Fixação, revisão e execução de alimentos, guarda e regulamentação da convivência familiar.']
  ]
};

// Atuação ampla
export const FRENTES = [
  {
    id: 'imoveis', titulo: 'Imóveis e Regularização',
    resumo: 'Contratos imobiliários, questões registrais e regularização de imóveis urbanos e rurais.',
    texto: 'Muitos imóveis carregam pendências antigas: área registrada diferente da realidade, ausência de título, falhas na cadeia dominial, negócios nunca levados a registro. Essas pendências costumam aparecer no momento menos oportuno, como em uma venda, em um financiamento ou em um inventário.',
    servicos: [
      ['Contratos imobiliários', 'Compra e venda, promessa de compra e venda, permuta e locação, com análise prévia da documentação do imóvel e das partes.'],
      ['Regularização de imóveis', 'Levantamento da situação dominial e registral de imóveis urbanos e rurais e definição do caminho de regularização.'],
      ['Retificação de área', 'Procedimentos administrativos ou judiciais de retificação de área e de descrição do imóvel, com o profissional responsável pelo levantamento técnico.'],
      ['Questões registrais e notariais', 'Análise de matrículas, escrituras e exigências cartorárias e requerimentos ao registro de imóveis.']
    ]
  },
  {
    id: 'contratos', titulo: 'Contratos e Direito Empresarial',
    resumo: 'Elaboração e revisão de contratos, questões societárias e registros perante o INPI.',
    texto: 'Um contrato bem redigido previne a maior parte dos conflitos. O trabalho envolve a compreensão do negócio antes da redação, para que as cláusulas reflitam o que foi efetivamente ajustado e protejam o cliente nos pontos de maior risco.',
    servicos: [
      ['Contratos civis e empresariais', 'Elaboração, revisão e negociação de contratos de prestação de serviços, parceria, fornecimento e outros instrumentos.'],
      ['Contratos de trabalho e de prestação de serviços', 'Elaboração de contratos de trabalho, de estágio e de prestação de serviços por pessoa jurídica, no âmbito consultivo.'],
      ['Questões societárias', 'Constituição de sociedades, alterações contratuais e instrumentos entre sócios.'],
      ['Propriedade intelectual', 'Registros e procedimentos perante o Instituto Nacional da Propriedade Industrial (INPI).']
    ]
  },
  {
    id: 'civil', titulo: 'Direito Civil e do Consumidor',
    resumo: 'Cobranças, rescisões, indenizações e demandas de consumo, inclusive nos Juizados Especiais.',
    texto: 'Questões do dia a dia, como um serviço não prestado, uma cobrança indevida ou um contrato descumprido, também exigem análise técnica. O trabalho busca a solução mais adequada ao caso, extrajudicial ou judicial.',
    servicos: [
      ['Cobranças e execuções', 'Cobrança extrajudicial e judicial de valores, inclusive execução de títulos.'],
      ['Rescisões e restituições', 'Rescisão de contratos descumpridos e restituição de valores pagos.'],
      ['Responsabilidade civil', 'Pedidos de indenização por danos materiais e morais.'],
      ['Direito do Consumidor', 'Demandas envolvendo produtos e serviços, nos Juizados Especiais Cíveis e na Justiça Comum.']
    ]
  }
];

// Experiência diferencial
export const RURAL = {
  titulo: 'Experiência em Direito Agrário, Fundiário e Ambiental',
  texto: 'Ao longo da trajetória jurídica, houve atuação prática em regularização fundiária e ambiental de imóveis rurais. Essa experiência permite conduzir com segurança as demandas que envolvem imóveis e atividades rurais, da sucessão de uma propriedade aos contratos com produtores.',
  itens: ['Processos judiciais e administrativos de titulação', 'Retificação de áreas', 'Código Florestal', 'Cadastro Ambiental Rural (CAR)', 'Programa de Regularização Ambiental (PRA)', 'Assessoria a Projetos de Assentamento', 'Cédula de Produto Rural (CPR)']
};

const ICONS = {
  imoveis: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M5 20V9l7-5 7 5v11M9 20v-6h6v6"/></svg>',
  contratos: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 15.5h5"/></svg>',
  civil: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M5 8h14M5 8l-2.5 6a3 3 0 0 0 5 0zM19 8l-2.5 6a3 3 0 0 0 5 0zM8 20h8"/></svg>',
  familia: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="6.5" r="2.5"/><circle cx="5.5" cy="9" r="2"/><circle cx="18.5" cy="9" r="2"/><path d="M8 19c0-2.5 1.8-4.5 4-4.5s4 2 4 4.5M2.5 19c0-2 1.3-3.6 3-3.6M21.5 19c0-2-1.3-3.6-3-3.6"/></svg>',
  rural: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V10M12 13c-3.5-.5-5.5-3-5.5-6.5 3.5.4 5.5 2.9 5.5 6.5zM12 15.5c3.5-.5 5.5-3 5.5-6.5-3.5.4-5.5 2.9-5.5 6.5zM4 21h16"/></svg>'
};

export const FAQ = [
  { g: 'Família, Sucessões e Planejamento Patrimonial', itens: [
    ['Qual é a diferença entre inventário judicial e extrajudicial?', '<p>O inventário extrajudicial é feito por escritura pública em tabelionato de notas e exige consenso entre os herdeiros e a assistência de advogado. O judicial tramita perante o Poder Judiciário e é necessário, por exemplo, quando há divergência entre os herdeiros. Desde 2024, a Resolução CNJ nº 571 admite a via extrajudicial mesmo com herdeiro menor ou incapaz, mediante requisitos específicos, como a manifestação favorável do Ministério Público.</p>'],
    ['Existe prazo para abrir o inventário?', '<p>O Código de Processo Civil (art. 611) prevê que o inventário seja instaurado em até dois meses do falecimento. O atraso pode gerar multa sobre o imposto de transmissão (ITCMD), conforme a legislação de cada estado, além de dificultar a administração e a venda dos bens.</p>'],
    ['O que é planejamento sucessório e para quem ele é indicado?', '<p>É a organização, ainda em vida, da forma como o patrimônio será transmitido. Pode envolver testamento, doações, escolha de regime de bens, constituição de holding e outros instrumentos. É especialmente útil quando há imóveis rurais, atividade econômica familiar, filhos de relacionamentos diferentes ou o desejo de evitar conflitos na sucessão.</p>'],
    ['A holding familiar é indicada para qualquer família?', '<p>Não. A holding é uma pessoa jurídica que concentra e administra bens da família e pode facilitar a gestão e a sucessão, mas envolve custos de constituição e manutenção, obrigações contábeis e efeitos tributários que precisam ser avaliados caso a caso. A viabilidade depende do patrimônio, da atividade desenvolvida e dos objetivos da família.</p>'],
    ['O divórcio pode ser feito em cartório?', '<p>Sim, quando é consensual e observados os requisitos da Resolução CNJ nº 35/2007, com a assistência de advogado. Questões relativas a filhos menores ou incapazes têm regras próprias, que devem ser verificadas antes da escolha do procedimento.</p>']
  ]},
  { g: 'Imóveis, Contratos e Direito Civil', itens: [
    ['A compra de um imóvel só se completa com o registro?', '<p>Sim. Pelo Código Civil (art. 1.245), a propriedade do imóvel se transfere com o registro do título no Registro de Imóveis. Enquanto o contrato ou a escritura não for registrado, o vendedor continua sendo, perante terceiros, o proprietário do bem.</p>'],
    ['Quando é possível recorrer ao Juizado Especial Cível?', '<p>Os Juizados Especiais Cíveis julgam causas de menor complexidade de até 40 salários mínimos (Lei nº 9.099/1995, art. 3º). Nas causas de até 20 salários mínimos, a assistência de advogado é facultativa (art. 9º), mas a orientação técnica ajuda a reunir as provas e a formular corretamente os pedidos.</p>']
  ]},
  { g: 'Agrário, Fundiário e Ambiental', itens: [
    ['O que é regularização fundiária de um imóvel rural?', '<p>É o conjunto de providências para que a situação jurídica da terra corresponda à realidade: obtenção de título, correção da descrição e da área, regularização da cadeia dominial e do registro. Pode envolver órgãos fundiários federais ou estaduais, o registro de imóveis e, em alguns casos, o Poder Judiciário.</p>'],
    ['Quando é necessária a retificação de área?', '<p>Quando a área ou a descrição constante da matrícula não corresponde ao imóvel real, o que é comum em registros antigos. A Lei de Registros Públicos (Lei nº 6.015/1973, arts. 212 e 213) prevê a retificação pela via administrativa, perante o registro de imóveis, ou judicial, conforme o caso.</p>'],
    ['O que é a Cédula de Produto Rural (CPR)?', '<p>É um título de crédito previsto na Lei nº 8.929/1994, pelo qual o emitente se compromete a entregar produtos rurais ou a pagar o valor correspondente, podendo contar com garantias. É muito utilizada no financiamento da produção, e sua redação e suas garantias merecem atenção de quem emite e de quem recebe o título.</p>'],
    ['O CAR comprova a propriedade do imóvel?', '<p>Não. O Cadastro Ambiental Rural é um registro eletrônico obrigatório para todos os imóveis rurais, de natureza declaratória e ambiental. O próprio Código Florestal (Lei nº 12.651/2012, art. 29, § 2º) estabelece que o cadastramento não é considerado título para reconhecimento de propriedade ou posse.</p>'],
    ['O que é o PRA?', '<p>O Programa de Regularização Ambiental reúne as ações para regularizar passivos em Áreas de Preservação Permanente, de Reserva Legal e de uso restrito, mediante termo de compromisso com o órgão ambiental, nos termos do Código Florestal e da regulamentação estadual.</p>']
  ]},
  { g: 'Atendimento', itens: [
    ['O atendimento pode ser feito a distância?', '<p>Sim. O primeiro contato é feito pelo WhatsApp ou por e-mail e, a partir dele, é definida a forma de atendimento mais adequada ao caso, inclusive por videoconferência.</p>'],
    ['Como são definidos os honorários?', '<p>Após a compreensão da demanda, é apresentada proposta de honorários por escrito, com a descrição do escopo, das condições e dos prazos, observada a Tabela de Honorários da OAB/MT.</p>'],
    ['Posso receber uma orientação pelo site ou pelas redes sociais?', '<p>Os conteúdos publicados são informativos. A orientação jurídica depende da análise individual de documentos e circunstâncias e, por isso, é realizada no atendimento profissional.</p>']
  ]}
];

export const PASSOS = [
  ['Primeiro contato', 'Você apresenta a situação de forma breve, pelo WhatsApp, por e-mail ou pelo formulário do site.'],
  ['Compreensão da demanda', 'Em reunião, no formato mais adequado ao caso, são ouvidos os fatos e objetivos e identificados os documentos necessários.'],
  ['Análise e orientação', 'A análise jurídica indica os caminhos possíveis e seus riscos. A proposta de honorários é apresentada por escrito.'],
  ['Acompanhamento', 'Durante a execução do trabalho, você recebe informações periódicas sobre o andamento e cada etapa relevante.']
];

// ---------- componentes ----------
export const card = (p, L, { CATS, fmtDate, coverOf, esc }) => `<a class="post" href="${L(`atualidades/${p.slug}/`)}" data-cat="${esc(p.categoria)}">
 <div class="cover">${coverOf(p, L)}</div>
 <div class="body"><div class="meta"><span class="cat">${esc(CATS[p.categoria]?.curto || '')}</span><time datetime="${p.data}">${fmtDate(p.data)}</time></div>
 <h3>${esc(p.titulo)}</h3><p>${esc(p.resumo)}</p><span class="go">Ler publicação →</span></div></a>`;

const passos = (light = false) => `<ol class="steps">${PASSOS.map((s, i) => `<li><b>${i + 1}</b><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol>`;
const phead = (L, crumb, h1, lead) => `<header class="phead"><div class="wrap"><nav class="crumbs" aria-label="Trilha"><a href="${L('')}">Início</a><span>/</span>${crumb}</nav><h1>${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div></header>`;
const ctaBand = (L, ctx) => `<section class="band navy"><div class="wrap cta"><div><h2>Vamos conversar sobre a sua situação?</h2></div><div class="btns" style="margin:0"><a class="btn gold" href="${ctx.waLink()}" target="_blank" rel="noopener">${ctx.ICON.wa}Conversar pelo WhatsApp</a><a class="btn ghost" href="${L('contato/')}">Outros canais</a></div></div></section>`;
const photo = (L, name, alt, eager = false) => `<picture><source type="image/webp" srcset="${L(`img/${name}-480.webp`)} 480w, ${L(`img/${name}-960.webp`)} 960w" sizes="(max-width:760px) 80vw, 420px"><img src="${L(`img/${name}-960.jpg`)}" alt="${alt}" width="960" height="1280"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}></picture>`;

const faqLD = () => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.flatMap((g) => g.itens.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } }))) });

// ---------- páginas ----------
export const PAGES = [
  {
    key: 'inicio', path: '', title: '',
    desc: 'Advocacia e consultoria jurídica em Lucas do Rio Verde/MT: Família, Sucessões e Planejamento Patrimonial, imóveis, contratos e Direito Civil. Natalia da Silva Cirilo Dias, OAB/MT 37.670.',
    body: (L, ctx) => `
<section class="hero"><div class="wrap">
 <div>
  <h1>${SITE.frase}</h1>
  <p class="lead">Família, Sucessões e Planejamento Patrimonial, imóveis, contratos e Direito Civil.</p>
  <div class="btns"><a class="btn gold" href="${L('atuacao/')}">Conheça a atuação</a><a class="btn ghost" href="${ctx.waLink()}" target="_blank" rel="noopener">${ctx.ICON.wa}Fale pelo WhatsApp</a></div>
  <p class="id"><b>${SITE.nome}</b> · Advogada · OAB/MT ${SITE.oab} · ${SITE.cidade}</p>
 </div>
 <div class="portrait">${photo(L, 'natalia-perfil', 'Natalia da Silva Cirilo Dias, advogada', true)}</div>
</div></section>

<section class="band gray" id="atuacao"><div class="wrap">
 <div class="section-head"><div><span class="kicker">Áreas de atuação</span><h2>Atuação cível e consultiva, com foco na família e no patrimônio</h2></div><a class="btn ghost" href="${L('atuacao/')}">Ver todas as áreas</a></div>
 <a class="feature" href="${L('atuacao/')}#familia">
  <div class="fi">${ICONS.familia}</div>
  <div><span class="kicker">Atuação principal</span><h3>${PRINCIPAL.titulo}</h3><p>${PRINCIPAL.resumo}</p>
  <ul class="ftags">${PRINCIPAL.servicos.map((s) => `<li>${s[0]}</li>`).join('')}</ul><span class="more">Saiba mais</span></div>
 </a>
 <div class="fronts">${FRENTES.map((f) => `<a class="front" href="${L('atuacao/')}#${f.id}"><div class="fi">${ICONS[f.id]}</div><h3>${f.titulo}</h3><p>${f.resumo}</p><span class="more">Saiba mais</span></a>`).join('')}</div>
</div></section>

<section class="band"><div class="wrap rural">
 <div><span class="kicker">Experiência</span><h2>${RURAL.titulo}</h2><p class="lead">${RURAL.texto}</p><p><a class="more" href="${L('atualidades/')}#agrario">Publicações sobre o tema</a></p></div>
 <ul class="tags">${RURAL.itens.map((i) => `<li>${i}</li>`).join('')}</ul>
</div></section>

<section class="band"><div class="wrap">
 <div class="section-head"><div><span class="kicker">Atualidades Jurídicas</span><h2>Notícias e análises</h2></div><a class="btn ghost" href="${L('atualidades/')}">Ver todas as publicações</a></div>
 ${ctx.posts.length ? `<div class="posts">${ctx.posts.slice(0, 3).map((p) => card(p, L, ctx)).join('')}</div>` : '<p class="empty">As primeiras publicações estarão disponíveis em breve.</p>'}
</div></section>

<section class="band gray"><div class="wrap">
 <div class="section-head"><div><span class="kicker">Perguntas frequentes</span><h2>Dúvidas comuns</h2></div><a class="btn ghost" href="${L('perguntas-frequentes/')}">Todas as perguntas</a></div>
 <div class="faq">${[FAQ[0].itens[0], FAQ[1].itens[0], FAQ[0].itens[2]].map(([q, a]) => `<details><summary>${q}</summary><div class="a">${a}</div></details>`).join('')}</div>
</div></section>
${ctaBand(L, ctx)}`
  },

  {
    key: 'atuacao', path: 'atuacao/', title: 'Áreas de atuação',
    desc: 'Áreas de atuação: inventário, divórcio, planejamento sucessório e holding familiar; contratos imobiliários e regularização de imóveis; contratos e Direito Empresarial; Direito Civil e do Consumidor. Lucas do Rio Verde/MT.',
    body: (L, ctx) => `
${phead(L, '<span aria-current="page">Atuação</span>', 'Áreas de atuação', 'Atuação cível e consultiva, com foco em Família, Sucessões e Planejamento Patrimonial.')}
<div class="wrap">
 ${[{ ...PRINCIPAL, n: 'Atuação principal' }, ...FRENTES.map((f) => ({ ...f, n: 'Atuação ampla' }))].map((n) => `<section class="area" id="${n.id}">
  <div><span class="num">${n.n}</span><h2>${n.titulo}</h2><p>${n.texto}</p></div>
  <div><ul class="svc">${n.servicos.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join('')}</ul></div>
 </section>`).join('')}
</div>
<section class="band gray" id="agrario"><div class="wrap rural">
 <div><span class="kicker">Experiência</span><h2>${RURAL.titulo}</h2><p class="lead">${RURAL.texto}</p><p><a class="more" href="${L('atualidades/')}#agrario">Publicações sobre o tema</a></p></div>
 <ul class="tags">${RURAL.itens.map((i) => `<li>${i}</li>`).join('')}</ul>
</div></section>
${ctaBand(L, ctx)}`
  },

  {
    key: 'atualidades', path: 'atualidades/', title: 'Atualidades Jurídicas',
    desc: 'Notícias, informações e análises jurídicas sobre Família, Sucessões e Planejamento Patrimonial, Direito Agrário, Regularização Fundiária e Direito Ambiental rural.',
    body: (L, ctx) => `
${phead(L, '<span aria-current="page">Atualidades Jurídicas</span>', 'Atualidades Jurídicas', '')}
<section class="band"><div class="wrap">
 <div class="filters" role="group" aria-label="Filtrar por categoria">
  <button type="button" data-f="" aria-pressed="true">Todas</button>
  ${Object.entries(ctx.CATS).map(([k, c]) => `<button type="button" data-f="${k}" aria-pressed="false">${c.curto}</button>`).join('')}
 </div>
 <div class="posts">${ctx.posts.map((p) => card(p, L, ctx)).join('')}</div>
 <p class="empty"${ctx.posts.length ? ' hidden' : ''}>Ainda não há publicações nesta categoria.</p>
 <p class="notice">Cada publicação indica seu formato — notícia comentada, informação jurídica ou análise — e as fontes oficiais consultadas. Os conteúdos são informativos e não substituem a análise do caso concreto.</p>
</div></section>`
  },

  {
    key: 'faq', path: 'perguntas-frequentes/', title: 'Perguntas frequentes',
    desc: 'Perguntas frequentes sobre inventário, planejamento sucessório, holding familiar, regularização fundiária, retificação de área, CPR, CAR e PRA.',
    jsonld: () => [faqLD()],
    body: (L, ctx) => `
${phead(L, '<span aria-current="page">Perguntas frequentes</span>', 'Perguntas frequentes', 'Respostas gerais sobre as áreas de atuação. Para orientação sobre um caso específico, é necessária análise individual.')}
<section class="band"><div class="wrap faq">
 ${FAQ.map((g) => `<h2>${g.g}</h2>${g.itens.map(([q, a]) => `<details><summary>${q}</summary><div class="a">${a}</div></details>`).join('')}`).join('')}
</div></section>
${ctaBand(L, ctx)}`
  },

  {
    key: 'contato', path: 'contato/', title: 'Contato',
    desc: 'Contato da advogada Natalia da Silva Cirilo Dias, OAB/MT 37.670: WhatsApp (65) 99694-8866, e-mail juridico@natalia.adv.br. Lucas do Rio Verde/MT.',
    body: (L, ctx) => `
${phead(L, '<span aria-current="page">Contato</span>', 'Contato', 'Apresente brevemente a sua situação. O retorno é feito em horário comercial.')}
<section class="band"><div class="wrap contact">
 <div>
  <ul class="channels">
   <li><span class="ic">${ctx.ICON.wa}</span><div><small>WhatsApp</small><a href="${ctx.waLink()}" target="_blank" rel="noopener">${SITE.telefone}</a></div></li>
   <li><span class="ic">${ctx.ICON.mail}</span><div><small>E-mail</small><a href="mailto:${SITE.email}">${SITE.email}</a></div></li>
   <li><span class="ic">${ctx.ICON.pin}</span><div><small>Localização</small><span class="v">${SITE.cidade}</span></div></li>
   <li><span class="ic">${ctx.ICON.ig}</span><div><small>Instagram</small><a href="${SITE.instagram}" target="_blank" rel="noopener">${SITE.instagram.replace('https://www.instagram.com/', '@').replace(/\/$/, '')}</a></div></li>
   <li><span class="ic">${ctx.ICON.in}</span><div><small>LinkedIn</small><a href="${SITE.linkedin}" target="_blank" rel="noopener">Natalia Silva</a></div></li>
  </ul>
 </div>
 <form class="form" id="contato-form" data-wa="${SITE.wa}">
  <h2 style="margin:0">Envie uma mensagem</h2>
  <p class="note" style="margin:0">Ao enviar, a mensagem é aberta no WhatsApp para que você a revise e envie. Nenhum dado fica armazenado no site.</p>
  <div class="row">
   <label>Nome<input name="nome" autocomplete="name" required></label>
   <label>Cidade<input name="cidade" autocomplete="address-level2"></label>
  </div>
  <label>Assunto<select name="assunto">
   <option>Família, Sucessões e Planejamento Patrimonial</option>
   <option>Direito Agrário e Regularização Fundiária</option>
   <option>Direito Ambiental rural</option>
   <option>Contratos, imobiliário ou outro assunto</option>
  </select></label>
  <label>Mensagem<textarea name="mensagem" required placeholder="Descreva brevemente a situação. Evite enviar dados sensíveis nesta primeira mensagem."></textarea></label>
  <button class="btn primary" type="submit" style="justify-self:start">${ctx.ICON.wa}Enviar pelo WhatsApp</button>
  <p class="note" id="form-out" aria-live="polite"></p>
 </form>
</div></section>`
  }
];
