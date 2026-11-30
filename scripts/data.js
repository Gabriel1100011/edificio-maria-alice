/* ==========================================================================
   Catálogo Oficial de Plantas e Ambientes — Edifício Maria Alice
   Dados extraídos do material oficial Construtora Prime Lar
   ========================================================================== */

export const FLOOR_PLANS = [
  {
    id: "pavimento-1",
    tabLabel: "1º Pavimento · Privativa",
    badge: "Primeiro Pavimento · Unidades 101 e 102",
    title: "Apartamentos com Área Privativa",
    area: "Áreas privativas externas de 25,71 m² a 53,98 m²",
    description:
      "Plantas térreas exclusivas com amplo quintal privativo, lavabo externo dedicado, espaço gourmet e opção de deck com spa/hidromassagem na Unidade 102.",
    image: "assets/images/planta-1-pavimento.webp",
    alt: "Planta humanizada do 1º pavimento do Edifício Maria Alice mostrando as unidades 101 e 102 com áreas privativas",
    typologyInterest: "Apartamento com Área Privativa (25,71 m² a 53,98 m²)",
    note: "Na planta do 1º pavimento consta a área técnica indicada como 'Previsão Elevador' junto ao Hall de Circulação.",
    specs: [
      { label: "Quarto Suíte + Closet", value: "2,70 × 5,15 m" },
      { label: "Banho Suíte", value: "2,70 × 1,20 m" },
      { label: "Quarto 01", value: "3,10 × 2,60 m" },
      { label: "Quarto 02 / Escritório", value: "2,70 × 2,70 m" },
      { label: "Sala Estar e Jantar", value: "4,05 × 3,65 m" },
      { label: "Cozinha e Serviço", value: "3,10 × 3,55 m" },
      { label: "Área Privativa 101", value: "12,07 × 2,40 m + Lavabo" },
      { label: "Área Privativa 102", value: "14,43 × 11,70 m (em L) + Spa" }
    ]
  },
  {
    id: "pavimento-2",
    tabLabel: "2º Pavimento · Tipo",
    badge: "Segundo Pavimento · Apartamento Tipo",
    title: "Apartamento Tipo (3 Quartos)",
    area: "Apartamentos de 72,83 m² a 75,97 m²",
    description:
      "Planta inteligente e equilibrada com 3 quartos (sendo 1 suíte com closet dedicado), sala de estar e jantar integradas por bancada americana à cozinha e área de serviço.",
    image: "assets/images/planta-2-pavimento-tipo.webp",
    alt: "Planta humanizada do 2º pavimento Apartamento Tipo do Edifício Maria Alice",
    typologyInterest: "Apartamento Tipo (72,83 m² a 75,97 m²)",
    note: "Ambientes planejados para máxima iluminação natural e circulação fluida entre área social e íntima.",
    specs: [
      { label: "Quarto Suíte + Closet", value: "2,70 × 5,15 m" },
      { label: "Banho Suíte", value: "2,70 × 1,20 m" },
      { label: "Quarto 01", value: "3,10 × 2,60 m" },
      { label: "Quarto 02 / Escritório", value: "2,70 × 2,70 m" },
      { label: "Banho Social", value: "1,20 × 2,70 m" },
      { label: "Sala Estar e Jantar", value: "4,05 × 3,65 m" },
      { label: "Cozinha e Serviço", value: "3,10 × 2,95 m" }
    ]
  },
  {
    id: "pavimento-3",
    tabLabel: "3º Pavimento · Cobertura (Nível 01)",
    badge: "Terceiro Pavimento · Apartamento 302",
    title: "Cobertura Duplex — Nível 01",
    area: "Coberturas de 66,99 m² a 68,57 m²",
    description:
      "Pavimento inferior da cobertura com 3 quartos completos, suíte com closet, banho social, sala de estar e jantar integradas e cozinha com acesso à escada privativa para o pavimento superior.",
    image: "assets/images/planta-3-pavimento-cobertura-n1.webp",
    alt: "Planta humanizada do 3º pavimento Cobertura Nível 01 Apartamento 302",
    typologyInterest: "Cobertura Duplex (66,99 m² a 68,57 m²)",
    note: "Escada interna em alvenaria integrada à cozinha conduz diretamente à sala e terraço gourmet do Nível 02.",
    specs: [
      { label: "Quarto Suíte + Closet", value: "2,70 × 5,15 m" },
      { label: "Banho Suíte", value: "2,70 × 1,20 m" },
      { label: "Quarto 01", value: "3,10 × 2,60 m" },
      { label: "Quarto 02 / Escritório", value: "2,70 × 2,70 m" },
      { label: "Banho Social", value: "1,20 × 2,70 m" },
      { label: "Sala Estar e Jantar", value: "4,05 × 3,65 m" },
      { label: "Cozinha e Serviço", value: "3,10 × 2,95 m" }
    ]
  },
  {
    id: "pavimento-4",
    tabLabel: "4º Pavimento · Cobertura (Nível 02)",
    badge: "Quarto Pavimento · Apartamento 302",
    title: "Cobertura Duplex — Nível 02",
    area: "Pavimento Superior & Terraço Gourmet",
    description:
      "Andar exclusivo de lazer e convivência composto por sala superior, banho social, lavanderia reservada, bancada gourmet com churrasqueira e terraço descoberto com guarda-corpo em vidro e spa/hidromassagem.",
    image: "assets/images/planta-4-pavimento-cobertura-n2.webp",
    alt: "Planta humanizada do 4º pavimento Cobertura Nível 02 Apartamento 302 com terraço gourmet e spa",
    typologyInterest: "Cobertura Duplex (66,99 m² a 68,57 m²)",
    note: "Terraço projetado para receber convidados com total privacidade, área coberta gourmet e solário com hidromassagem.",
    specs: [
      { label: "Sala Cobertura", value: "4,25 × 3,40 m" },
      { label: "Área Externa Cobertura", value: "6,50 × 4,70 m" },
      { label: "Banho Social Superior", value: "1,20 × 2,45 m" },
      { label: "Área de Serviço Superior", value: "1,65 × 2,45 m" },
      { label: "Espaço Gourmet", value: "Churrasqueira + Ilha" },
      { label: "Lazer Privativo", value: "Deck com Hidromassagem" }
    ]
  }
];

export const GALLERY_ITEMS = [
  {
    id: "suite",
    category: "intima",
    categoryLabel: "Suíte & Quartos",
    title: "Suíte Master",
    caption: "Painel ripado com iluminação indireta em LED quente e bancada integrada.",
    image: "assets/images/suite.webp"
  },
  {
    id: "closet-suite",
    category: "intima",
    categoryLabel: "Suíte & Quartos",
    title: "Closet da Suíte",
    caption: "Armários planejados em dois lados e espelho oval retroiluminado.",
    image: "assets/images/closet-suite.webp"
  },
  {
    id: "banho-suite",
    category: "intima",
    categoryLabel: "Suíte & Quartos",
    title: "Banho Suíte",
    caption: "Revestimento amadeirado na área do box, bancada em pedra e metais pretos.",
    image: "assets/images/banho-suite.webp"
  },
  {
    id: "quarto-01",
    category: "intima",
    categoryLabel: "Suíte & Quartos",
    title: "Quarto 01",
    caption: "Layout versátil com duas camas de solteiro, escrivaninha central e marcenaria superior.",
    image: "assets/images/quarto-01.webp"
  },
  {
    id: "escritorio",
    category: "intima",
    categoryLabel: "Suíte & Quartos",
    title: "Quarto 02 / Escritório",
    caption: "Opção de home office duplo com guarda-roupa e iluminação em trilho.",
    image: "assets/images/escritorio.webp"
  },
  {
    id: "privativa-sala",
    category: "privativa",
    categoryLabel: "Área Privativa",
    title: "Sala Estar e Jantar — Privativa",
    caption: "Canto alemão, espelho com LED, painel em pedra escura e integração à cozinha.",
    image: "assets/images/privativa-sala.webp"
  },
  {
    id: "privativa-cozinha",
    category: "privativa",
    categoryLabel: "Área Privativa",
    title: "Cozinha — Apartamento Privativa",
    caption: "Marcenaria em dois tons, bancada marmorizada e divisão envidraçada para serviço.",
    image: "assets/images/privativa-cozinha.webp"
  },
  {
    id: "privativa-lavanderia",
    category: "privativa",
    categoryLabel: "Área Privativa",
    title: "Cozinha e Lavanderia — Privativa",
    caption: "Área de serviço organizada e iluminada com armários sob medida.",
    image: "assets/images/privativa-lavanderia.webp"
  },
  {
    id: "privativa-102-gourmet",
    category: "privativa",
    categoryLabel: "Área Privativa",
    title: "Área Privativa AP 102 — Espaço Gourmet",
    caption: "Bancada em mármore, churrasqueira, mesa de jantar externa e iluminação zenital.",
    image: "assets/images/privativa-102-gourmet.webp"
  },
  {
    id: "privativa-102-spa",
    category: "privativa",
    categoryLabel: "Área Privativa",
    title: "Área Privativa AP 102 — Lounge & Spa",
    caption: "Paredes texturizadas, pergolado metálico preto, estar externo e deck com hidromassagem.",
    image: "assets/images/privativa-102-spa.webp"
  },
  {
    id: "privativa-101-gourmet",
    category: "privativa",
    categoryLabel: "Área Privativa",
    title: "Área Privativa AP 101 — Gourmet & Adega",
    caption: "Cozinha externa funcional com nicho adega iluminado e jardim vertical.",
    image: "assets/images/privativa-101-gourmet.webp"
  },
  {
    id: "tipo-sala",
    category: "tipo",
    categoryLabel: "Apartamento Tipo",
    title: "Sala Estar e Jantar — Tipo",
    caption: "Ambientes integrados com marcenaria amadeirada e excelente iluminação natural.",
    image: "assets/images/tipo-sala.webp"
  },
  {
    id: "tipo-cozinha-bar",
    category: "tipo",
    categoryLabel: "Apartamento Tipo",
    title: "Cozinha & Bar — Tipo",
    caption: "Cristaleira iluminada com adega e bancada americana em estilo contemporâneo.",
    image: "assets/images/tipo-cozinha-bar.webp"
  },
  {
    id: "tipo-cozinha-servico",
    category: "tipo",
    categoryLabel: "Apartamento Tipo",
    title: "Cozinha e Área de Serviço — Tipo",
    caption: "Bancada em L com cooktop e divisória em vidro para a área de serviço.",
    image: "assets/images/tipo-cozinha-servico.webp"
  },
  {
    id: "cobertura-cozinha-n1",
    category: "cobertura",
    categoryLabel: "Cobertura Duplex",
    title: "Cozinha Cobertura — Nível 01",
    caption: "Estante vazada com iluminação embutida junto à escada para o 2º nível.",
    image: "assets/images/cobertura-cozinha-n1.webp"
  },
  {
    id: "cobertura-bancada-n1",
    category: "cobertura",
    categoryLabel: "Cobertura Duplex",
    title: "Cozinha & Bancada — Cobertura Nível 01",
    caption: "Forro ripado amadeirado, pendentes pretos e integração à sala do Nível 01.",
    image: "assets/images/cobertura-bancada-n1.webp"
  },
  {
    id: "cobertura-sala-n2",
    category: "cobertura",
    categoryLabel: "Cobertura Duplex",
    title: "Sala da Cobertura — Nível 02",
    caption: "Estar íntimo superior com espelho orgânico e conexão direta ao espaço gourmet.",
    image: "assets/images/cobertura-sala-n2.webp"
  },
  {
    id: "cobertura-lavanderia-n2",
    category: "cobertura",
    categoryLabel: "Cobertura Duplex",
    title: "Lavanderia da Cobertura — Nível 02",
    caption: "Área de serviço privativa no pavimento superior com ventilação e iluminação natural.",
    image: "assets/images/cobertura-lavanderia-n2.webp"
  },
  {
    id: "cobertura-gourmet-interno",
    category: "cobertura",
    categoryLabel: "Cobertura Duplex",
    title: "Cobertura Gourmet — Espaço Interno",
    caption: "Ilha em granilite, ladrilho geométrico, churrasqueira e grandes esquadrias em vidro.",
    image: "assets/images/cobertura-gourmet-interno.webp"
  },
  {
    id: "cobertura-terraco-spa",
    category: "cobertura",
    categoryLabel: "Cobertura Duplex",
    title: "Cobertura Gourmet — Terraço & Spa",
    caption: "Deck em madeira com hidromassagem, guarda-corpo em vidro e vista panorâmica.",
    image: "assets/images/cobertura-terraco-spa.webp"
  }
];
