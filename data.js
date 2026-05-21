const STOCKS = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    exchange: "NASDAQ",
    sector: "Tecnología",
    price: 214.24,
    change: 1.82,
    summary: "Ecosistema de hardware, servicios y software con flujos de caja defensivos y exposición creciente a IA on-device.",
    score: 82,
    metrics: {
      "Capitalización": "$3.29T",
      "Volumen": "58.4M",
      "Dividendo": "0.48%",
      "P/E": "32.1",
      "EPS": "$6.67",
      "Beta": "1.18"
    },
    analysis: [
      "Apple mantiene márgenes altos gracias a servicios, recompra de acciones y un ecosistema con fuerte retención.",
      "El principal riesgo del corto plazo está en el crecimiento moderado de hardware y la presión regulatoria sobre tiendas de apps.",
      "La tesis defensiva sigue apoyada por caja, marca, recompra y capacidad de monetizar nuevas capas de IA en dispositivos."
    ],
    thesis: ["Caja neta robusta", "Servicios con margen superior", "Riesgo regulatorio relevante"],
    news: [
      ["Servicios y hardware empujan el guidance trimestral", "MarketWatch / Hace 12 min"],
      ["Opciones muestran incremento de calls semanales", "Options Desk / Hace 39 min"],
      ["Nuevo ciclo de iPhone anima flujos institucionales", "Reuters / Hace 1 h"]
    ],
    ranges: {
      "1H": [205, 207, 206, 209, 211, 210, 212, 213, 214.24],
      "4H": [198, 202, 201, 205, 208, 207, 211, 213, 214.24],
      "1D": [192, 196, 199, 203, 201, 207, 209, 212, 214.24],
      "1W": [184, 188, 191, 197, 195, 202, 207, 211, 214.24]
    }
  },
  {
    symbol: "TSLA",
    name: "Tesla, Inc.",
    exchange: "NASDAQ",
    sector: "Automotriz / Energía",
    price: 182.63,
    change: -0.74,
    summary: "Fabricante de vehículos eléctricos y soluciones energéticas con perfil de crecimiento agresivo y alta volatilidad.",
    score: 68,
    metrics: {
      "Capitalización": "$581B",
      "Volumen": "91.2M",
      "Dividendo": "0.00%",
      "P/E": "47.8",
      "EPS": "$3.82",
      "Beta": "2.31"
    },
    analysis: [
      "Tesla conserva una narrativa de crecimiento potente, pero sus múltiplos dependen de expansión en software, autonomía y energía.",
      "La presión de precios en vehículos eléctricos puede comprimir márgenes si la demanda no acelera.",
      "Es una acción de mayor beta, adecuada para portafolios que toleran oscilaciones fuertes."
    ],
    thesis: ["Alta opcionalidad", "Márgenes bajo presión", "Volatilidad elevada"],
    news: [
      ["Tesla ajusta precios en modelos clave para defender participación", "EV Wire / Hace 21 min"],
      ["Mercado espera señales sobre robotaxi y autonomía", "Tech Brief / Hace 52 min"],
      ["Volumen de opciones sube antes de reporte de entregas", "Options Desk / Hace 2 h"]
    ],
    ranges: {
      "1H": [188, 186, 187, 185, 184, 183, 185, 182, 182.63],
      "4H": [190, 192, 188, 187, 184, 186, 183, 181, 182.63],
      "1D": [176, 180, 184, 188, 185, 183, 180, 181, 182.63],
      "1W": [168, 174, 171, 180, 188, 184, 179, 183, 182.63]
    }
  },
  {
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    exchange: "NASDAQ",
    sector: "Semiconductores",
    price: 129.88,
    change: 2.36,
    summary: "Líder en aceleradores de IA, centros de datos y software de cómputo acelerado con demanda estructural fuerte.",
    score: 88,
    metrics: {
      "Capitalización": "$3.19T",
      "Volumen": "212.6M",
      "Dividendo": "0.03%",
      "P/E": "45.2",
      "EPS": "$2.87",
      "Beta": "1.74"
    },
    analysis: [
      "NVIDIA combina crecimiento extraordinario en data centers con una posición competitiva dominante en el stack de IA.",
      "La valoración exige ejecución casi perfecta y visibilidad sostenida en demanda de chips avanzados.",
      "El riesgo central está en normalización de crecimiento, competencia interna de hyperscalers y restricciones de suministro."
    ],
    thesis: ["Liderazgo en IA", "Crecimiento premium", "Valoración exigente"],
    news: [
      ["Demanda de aceleradores mantiene backlog elevado", "Semis Daily / Hace 9 min"],
      ["Nuevos servidores IA impulsan pedidos de hyperscalers", "Cloud Desk / Hace 35 min"],
      ["Analistas elevan estimados de data center", "Market Pulse / Hace 1 h"]
    ],
    ranges: {
      "1H": [122, 124, 123, 126, 127, 126, 128, 129, 129.88],
      "4H": [116, 119, 121, 124, 123, 127, 128, 130, 129.88],
      "1D": [108, 112, 116, 119, 123, 121, 126, 128, 129.88],
      "1W": [101, 106, 111, 115, 119, 122, 125, 128, 129.88]
    }
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corporation",
    exchange: "NASDAQ",
    sector: "Software / Cloud",
    price: 451.19,
    change: 0.96,
    summary: "Plataforma diversificada de software, cloud e IA empresarial con ingresos recurrentes y alta calidad operativa.",
    score: 86,
    metrics: {
      "Capitalización": "$3.35T",
      "Volumen": "24.9M",
      "Dividendo": "0.71%",
      "P/E": "36.4",
      "EPS": "$12.39",
      "Beta": "0.92"
    },
    analysis: [
      "Microsoft combina crecimiento cloud con una base empresarial profunda y monetización gradual de copilotos de IA.",
      "Azure sigue siendo el motor de expansión, mientras Office y Windows aportan resiliencia.",
      "El riesgo principal es que las inversiones en infraestructura de IA tarden más en convertirse en margen incremental."
    ],
    thesis: ["Ingresos recurrentes", "IA empresarial", "Capex elevado"],
    news: [
      ["Azure acelera contratos empresariales de IA", "Cloud Wire / Hace 17 min"],
      ["Copilot gana adopción en grandes cuentas", "Enterprise Tech / Hace 44 min"],
      ["Inversores vigilan capex de infraestructura", "MarketWatch / Hace 1 h"]
    ],
    ranges: {
      "1H": [444, 446, 445, 448, 449, 450, 449, 451, 451.19],
      "4H": [438, 441, 443, 446, 448, 447, 450, 452, 451.19],
      "1D": [430, 434, 439, 442, 445, 448, 447, 450, 451.19],
      "1W": [421, 426, 433, 438, 441, 445, 448, 449, 451.19]
    }
  }
];
