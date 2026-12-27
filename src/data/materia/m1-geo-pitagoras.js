/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo III: Geometría
 * Capítulo 01: Teorema de Pitágoras
 */

const PITAGORAS_VISUAL_SVG = `
<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Demostración visual del Teorema de Pitágoras con cuadrados sobre los catetos y la hipotenusa">
  <rect x="0" y="0" width="760" height="220" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">TEOREMA DE PITÁGORAS: INTERPRETACIÓN GEOMÉTRICA (a² + b² = c²)</text>

  <!-- Panel izquierdo: Triángulo 3-4-5 con cuadrados exactos -->
  <rect x="18" y="34" width="380" height="174" rx="8" fill="#FFFFFF" stroke="#D8CEBC"/>
  <g>
    <!-- Escala 1u = 13px -> a=3 (39px), b=4 (52px), c=5 (65px) -->
    <!-- Vértices triángulo: C=(122,126), A=(122,87), B=(174,126) -->
    <!-- Cuadrado a (izq): (83,87)-(122,87)-(122,126)-(83,126) -->
    <rect x="83" y="87" width="39" height="39" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.4"/>
    <text x="102" y="110" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#8C6528">a² = 9</text>
    <!-- Cuadrado b (abajo): (122,126)-(174,126)-(174,178)-(122,178) -->
    <rect x="122" y="126" width="52" height="52" fill="#EDF4F0" stroke="#16382C" stroke-width="1.4"/>
    <text x="148" y="156" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.2" font-weight="700" fill="#16382C">b² = 16</text>
    <!-- Cuadrado c (hipotenusa): vec AB=(52,39), normal=(39,-52) => (122,87)-(174,126)-(213,74)-(161,35) -->
    <polygon points="122,87 174,126 213,74 161,35" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.4"/>
    <text x="167" y="83" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#7D2638">c² = 25</text>
    <!-- Triángulo rectángulo -->
    <polygon points="122,87 122,126 174,126" fill="#FFFFFF" stroke="#16382C" stroke-width="2.1"/>
    <rect x="122" y="117" width="9" height="9" fill="none" stroke="#16382C" stroke-width="1"/>
    <text x="117" y="109" text-anchor="end" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#8C6528">3</text>
    <text x="148" y="139" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#16382C">4</text>
    <text x="155" y="102" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#7D2638">5</text>
    <text x="292" y="92" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="13" font-weight="700" fill="#16382C">9 + 16 = 25</text>
    <text x="292" y="114" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="600" fill="#3D3630">a² + b² = c²</text>
    <text x="292" y="134" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" fill="#5D554B">Solo válido en triángulos</text>
    <text x="292" y="148" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" fill="#5D554B">con ángulo recto (90°)</text>
  </g>

  <!-- Panel derecho: Clasificación angular -->
  <g transform="translate(418,34)" font-family="IBM Plex Sans, sans-serif">
    <rect x="0" y="0" width="324" height="174" rx="8" fill="#FAF7F0" stroke="#D8CEBC"/>
    <text x="16" y="24" font-size="10.5" font-weight="700" fill="#16382C">RECÍPROCO: CLASIFICAR POR EL LADO MAYOR c</text>
    <g font-size="10" fill="#3D3630">
      <rect x="14" y="38" width="296" height="36" rx="5" fill="#EDF4F0" stroke="#16382C" stroke-width="0.9"/>
      <text x="26" y="54" font-weight="700" fill="#16382C">c² = a² + b²  →  Triángulo Rectángulo</text>
      <text x="26" y="67" font-size="9.2">El ángulo opuesto a c mide exactamente 90°.</text>

      <rect x="14" y="82" width="296" height="36" rx="5" fill="#FFFFFF" stroke="#A67C37" stroke-width="0.9"/>
      <text x="26" y="98" font-weight="700" fill="#8C6528">c² &lt; a² + b²  →  Triángulo Acutángulo</text>
      <text x="26" y="111" font-size="9.2">Todos sus ángulos internos son menores que 90°.</text>

      <rect x="14" y="126" width="296" height="36" rx="5" fill="#F9EFF1" stroke="#7D2638" stroke-width="0.9"/>
      <text x="26" y="142" font-weight="700" fill="#7D2638">c² &gt; a² + b²  →  Triángulo Obtusángulo</text>
      <text x="26" y="155" font-size="9.2">El ángulo opuesto a c es mayor que 90°.</text>
    </g>
  </g>
</svg>`;

const APLICACIONES_PITAGORAS_SVG = `
<svg viewBox="0 0 760 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagonal del cuadrado, altura del triángulo equilátero y distancia entre puntos">
  <rect x="0" y="0" width="760" height="156" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">TRES FÓRMULAS DERIVADAS QUE APARECEN SIEMPRE EN LA PAES M1</text>

  <g transform="translate(26,40)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <!-- 1. Diagonal del cuadrado -->
    <rect x="0" y="0" width="222" height="100" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
    <rect x="32" y="20" width="54" height="54" fill="#EDF4F0" stroke="#16382C" stroke-width="1.4"/>
    <line x1="32" y1="74" x2="86" y2="20" stroke="#7D2638" stroke-width="1.8" stroke-dasharray="4 2"/>
    <text x="59" y="86" font-size="9.2" fill="#3D3630">lado a</text>
    <text x="152" y="42" font-size="10.2" font-weight="700" fill="#16382C">Diagonal</text>
    <text x="152" y="59" font-size="11.5" font-weight="700" fill="#7D2638">d = a√2</text>
    <text x="152" y="76" font-size="8.8" fill="#5D554B">Cuadrado de lado a</text>

    <!-- 2. Altura triángulo equilátero -->
    <g transform="translate(243,0)">
      <rect x="0" y="0" width="222" height="100" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <polygon points="24,74 90,74 57,18" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.4"/>
      <line x1="57" y1="18" x2="57" y2="74" stroke="#16382C" stroke-width="1.6" stroke-dasharray="4 2"/>
      <rect x="57" y="67" width="7" height="7" fill="none" stroke="#16382C" stroke-width="0.9"/>
      <text x="57" y="86" font-size="9.2" fill="#3D3630">lado a</text>
      <text x="152" y="42" font-size="10.2" font-weight="700" fill="#16382C">Altura</text>
      <text x="152" y="59" font-size="11.5" font-weight="700" fill="#8C6528">h = (a√3) / 2</text>
      <text x="152" y="76" font-size="8.8" fill="#5D554B">Triángulo equilátero</text>
    </g>

    <!-- 3. Distancia en plano cartesiano -->
    <g transform="translate(486,0)">
      <rect x="0" y="0" width="222" height="100" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <line x1="20" y1="74" x2="94" y2="74" stroke="#3D3630" stroke-width="1"/>
      <line x1="26" y1="80" x2="26" y2="16" stroke="#3D3630" stroke-width="1"/>
      <line x1="36" y1="62" x2="82" y2="28" stroke="#7D2638" stroke-width="1.8"/>
      <line x1="36" y1="62" x2="82" y2="62" stroke="#16382C" stroke-width="1" stroke-dasharray="3 2"/>
      <line x1="82" y1="62" x2="82" y2="28" stroke="#16382C" stroke-width="1" stroke-dasharray="3 2"/>
      <circle cx="36" cy="62" r="2.8" fill="#16382C"/><circle cx="82" cy="28" r="2.8" fill="#16382C"/>
      <text x="58" y="88" font-size="9" fill="#3D3630">Δx, Δy</text>
      <text x="156" y="42" font-size="10.2" font-weight="700" fill="#16382C">Distancia</text>
      <text x="156" y="59" font-size="10.8" font-weight="700" fill="#7D2638">√(Δx² + Δy²)</text>
      <text x="156" y="76" font-size="8.8" fill="#5D554B">Entre P₁ y P₂</text>
    </g>
  </g>
</svg>`;

const PITAGORAS_CHAPTER = {
  id: 'm1-geo-pitagoras',
  axisId: 'm1-geometria',
  chapterNum: '01',
  volumeTitle: 'Tomo III · Eje de Geometría',
  unit: 'Figuras geométricas',
  title: 'Teorema de Pitágoras',
  symbol: 'c²',
  subtitle: 'Catetos e hipotenusa, teorema directo y recíproco, tríos pitagóricos esenciales, diagonales y alturas notables, distancia en el plano cartesiano y aplicaciones 2D/3D.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '50–65 min',
  demreWeight: 'Alto (3–5 preguntas en M1)',
  symbology: [
    { symbol: '$\\triangle ABC$', reading: 'Triángulo de vértices $A, B, C$', meaning: 'Polígono cerrado de tres lados y tres ángulos interiores cuya suma es siempre $180^\\circ$.' },
    { symbol: '$\\perp$', reading: '«es perpendicular a»', meaning: 'Dos segmentos o rectas que se cortan formando un ángulo recto de $90^\\circ$.' },
    { symbol: '$a,\\; b$', reading: 'Catetos', meaning: 'Los **dos lados menores** de un triángulo rectángulo, que forman el ángulo recto ($90^\\circ$).' },
    { symbol: '$c$', reading: 'Hipotenusa', meaning: 'El **lado más largo** del triángulo rectángulo; siempre se ubica **frente al ángulo recto**.' },
    { symbol: '$\\angle ACB = 90^\\circ$', reading: 'Ángulo recto en $C$', meaning: 'Indica que el vértice $C$ sostiene el ángulo de $90^\\circ$; entonces la hipotenusa es el lado opuesto $AB$.' },
    { symbol: '$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$', reading: 'Distancia euclidiana', meaning: 'Longitud del segmento recto que une los puntos $P_1(x_1, y_1)$ y $P_2(x_2, y_2)$.' },
    { symbol: '$a : b : c$', reading: 'Razón entre lados', meaning: 'Permite escalar un trío pitagórico por una constante $k > 0$ (por ejemplo, $3k, 4k, 5k$).' },
    { symbol: '$\\approx$', reading: '«es aproximadamente igual a»', meaning: 'Se usa cuando una raíz no es exacta y se estima un decimal (por ejemplo, $\\sqrt{2} \\approx 1{,}41$).' }
  ],
  objectives: [
    'Identificar sin error los **catetos** y la **hipotenusa** en triángulos rectángulos girados o inscritos en figuras compuestas.',
    'Aplicar el **Teorema de Pitágoras** para calcular tanto la hipotenusa ($c = \\sqrt{a^2 + b^2}$) como un cateto ($a = \\sqrt{c^2 - b^2}$).',
    'Reconocer y escalar **tríos pitagóricos clásicos** ($3-4-5$, $5-12-13$, $8-15-17$, $7-24-25$) para resolver en segundos.',
    'Usar el **recíproco** de Pitágoras para decidir si un triángulo es rectángulo, acutángulo u obtusángulo.',
    'Resolver problemas contextualizados con **diagonales, alturas, escaleras, pantallas $16:9$ y distancia entre puntos**.'
  ],
  sections: [
    {
      id: 'sec-1-1',
      num: '1.1',
      title: 'Anatomía del triángulo rectángulo y enunciado del teorema',
      summary: 'La hipotenusa siempre es el lado opuesto al ángulo de 90°.',
      blocks: [
        {
          type: 'paragraph',
          text: 'En todo **triángulo rectángulo**, la suma de los cuadrados de las longitudes de los catetos es igual al cuadrado de la longitud de la hipotenusa. El requisito indispensable es la presencia del **ángulo recto** ($90^\\circ$); si el triángulo no es rectángulo, el teorema directo no se cumple.'
        },
        {
          type: 'formula',
          label: 'Teorema de Pitágoras y sus despejes',
          text: '$$a^2 + b^2 = c^2 \\qquad \\Longrightarrow \\qquad c = \\sqrt{a^2 + b^2}, \\qquad a = \\sqrt{c^2 - b^2}$$'
        },
        {
          type: 'svg',
          caption: 'Figura 1.1 — Relación entre áreas de los cuadrados construidos sobre los lados y recíproco angular.',
          markup: PITAGORAS_VISUAL_SVG
        }
      ]
    },
    {
      id: 'sec-1-2',
      num: '1.2',
      title: 'Tríos pitagóricos primitivos y sus múltiplos',
      summary: 'El atajo más poderoso para ahorrar tiempo en Geometría PAES M1.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Un **trío pitagórico** es una terna de enteros positivos $(a, b, c)$ que cumple $a^2 + b^2 = c^2$. Si multiplicas (o divides) los tres números por cualquier constante positiva $k$, obtienes un nuevo triángulo rectángulo semejante: $(ka, kb, kc)$.'
        },
        {
          type: 'table',
          caption: 'Tabla 1.1 — Tríos pitagóricos imprescindibles y múltiplos más preguntados en DEMRE',
          headers: ['Trío primitivo', 'Múltiplo $\\times 2$', 'Múltiplo $\\times 3$', 'Múltiplo $\\times 5$'],
          rows: [
            ['$3 - 4 - 5$', '$6 - 8 - 10$', '$9 - 12 - 15$', '$15 - 20 - 25$'],
            ['$5 - 12 - 13$', '$10 - 24 - 26$', '$15 - 36 - 39$', '$25 - 60 - 65$'],
            ['$8 - 15 - 17$', '$16 - 30 - 34$', '$24 - 45 - 51$', '$40 - 75 - 85$'],
            ['$7 - 24 - 25$', '$14 - 48 - 50$', '$21 - 72 - 75$', '$35 - 120 - 125$']
          ]
        },
        {
          type: 'strategy',
          label: 'Truco para evitar errores con 3–4–5',
          text: 'Si ves dos lados que miden $3$ y $5$, el tercer lado es $4$ **solo si $5$ es la hipotenusa**. Si ambos ($3$ y $5$) son **catetos**, la hipotenusa es $\\sqrt{9 + 25} = \\sqrt{34} \\neq 4$.'
        }
      ]
    },
    {
      id: 'sec-1-3',
      num: '1.3',
      title: 'Recíproco y clasificación angular de un triángulo',
      summary: 'Cómo determinar si hay un ángulo recto, agudo u obtuso con solo conocer los tres lados.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Dados tres segmentos positivos $a \\le b \\le c$ que cumplan la **desigualdad triangular** ($a + b > c$), siempre comparamos el cuadrado del **lado mayor** ($c^2$) con la suma de los cuadrados de los otros dos ($a^2 + b^2$):'
        },
        {
          type: 'list',
          items: [
            'Si $c^2 = a^2 + b^2$: el triángulo es **rectángulo** (ángulo de $90^\\circ$ opuesto a $c$).',
            'Si $c^2 < a^2 + b^2$: el triángulo es **acutángulo** (todos los ángulos $< 90^\\circ$).',
            'Si $c^2 > a^2 + b^2$: el triángulo es **obtusángulo** (ángulo $> 90^\\circ$ opuesto a $c$).'
          ]
        }
      ]
    },
    {
      id: 'sec-1-4',
      num: '1.4',
      title: 'Diagonales, alturas y polígonos especiales',
      summary: 'Triángulos rectángulos ocultos dentro de cuadrados, rectángulos, rombos, trapecios y triángulos equiláteros.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 1.2 — Diagonal del cuadrado, altura del triángulo equilátero y distancia entre dos puntos.',
          markup: APLICACIONES_PITAGORAS_SVG
        },
        {
          type: 'table',
          caption: 'Tabla 1.2 — Dónde trazar la altura o diagonal auxiliar',
          headers: ['Figura', 'Triángulo rectángulo formado', 'Fórmula clave'],
          rows: [
            ['Cuadrado de lado $a$', 'Catetos $a$ y $a$, hipotenusa $d$', '$d = a\\sqrt{2}$'],
            ['Rectángulo de lados $a, b$', 'Catetos $a$ y $b$, hipotenusa $d$', '$d = \\sqrt{a^2 + b^2}$'],
            ['Triángulo equilátero ($a$)', 'Catetos $h$ y $\\frac{a}{2}$, hipotenusa $a$', '$h = \\frac{a\\sqrt{3}}{2}$'],
            ['Rombo de diagonales $D, d$', 'Catetos $\\frac{D}{2}$ y $\\frac{d}{2}$, hipotenusa lado $L$', '$L = \\sqrt{(\\frac{D}{2})^2 + (\\frac{d}{2})^2}$'],
            ['Trapecio isósceles ($B, b$)', 'Catetos $h$ y $\\frac{B - b}{2}$, hipotenusa lado $L$', '$L^2 = h^2 + (\\frac{B - b}{2})^2$']
          ]
        }
      ]
    },
    {
      id: 'sec-1-5',
      num: '1.5',
      title: 'Distancia en el plano cartesiano y recorridos cardinales',
      summary: 'Todo desplazamiento este-oeste y norte-sur forma un triángulo rectángulo.',
      blocks: [
        {
          type: 'formula',
          label: 'Distancia entre A(x₁, y₁) y B(x₂, y₂)',
          text: '$$d(A, B) = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$'
        },
        {
          type: 'paragraph',
          text: 'En problemas de navegación o mapas («camina $6\\text{ km}$ al norte y luego $8\\text{ km}$ al este»), las direcciones perpendiculares actúan como catetos y la **distancia en línea recta** al punto de partida es la hipotenusa ($\\sqrt{6^2 + 8^2} = 10\\text{ km}$).'
        }
      ]
    },
    {
      id: 'sec-1-6',
      num: '1.6',
      title: 'Proporciones con incógnita k y Pitágoras en 3D',
      summary: 'Resolver pantallas 16:9, tensores y diagonales interiores de cajas rectangulares.',
      blocks: [
        {
          type: 'property',
          label: 'Diagonal interior de un paralelepípedo (a × b × c)',
          text: 'Aplicando Pitágoras dos veces (primero en la base y luego con la altura): $$D = \\sqrt{a^2 + b^2 + c^2}$$'
        },
        {
          type: 'strategy',
          label: 'Pantallas y proporciones a : b',
          text: 'Si el ancho y el alto están en razón $16 : 9$, escribe **ancho $= 16k$** y **alto $= 9k$**. Luego $d^2 = (16k)^2 + (9k)^2 = 337k^2 \\implies k = \\frac{d}{\\sqrt{337}}$. No olvides multiplicar $k$ por $16$ o por $9$ al final.'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-geo1-1',
      code: 'E1.1',
      title: 'Cálculo de un cateto en un trío escalado',
      difficulty: 'Básico',
      statement: 'Una escalera de $15\\text{ m}$ está apoyada sobre una pared vertical. Si su base se ubica a $9\\text{ m}$ del muro, ¿a qué altura alcanza el extremo superior?',
      steps: [
        'La escalera es la hipotenusa ($c = 15\\text{ m}$) y la distancia al muro es un cateto ($b = 9\\text{ m}$).',
        'Aplicamos Pitágoras: $h^2 + 9^2 = 15^2 \\implies h^2 = 225 - 81 = 144$.',
        'Extraemos raíz positiva: $h = \\sqrt{144} = 12\\text{ m}$. (También se reconoce el trío $9 - 12 - 15$, triple de $3 - 4 - 5$.)'
      ],
      answer: '$12\\text{ m}$',
      takeaway: 'Asegúrate de identificar cuál es la hipotenusa antes de sumar o restar cuadrados.'
    },
    {
      id: 'we-geo1-2',
      code: 'E1.2',
      title: 'Altura de un triángulo equilátero',
      difficulty: 'Básico',
      statement: 'Determina la altura de un triángulo equilátero de lado $10\\text{ cm}$.',
      steps: [
        'Al trazar la altura, el triángulo se divide en dos triángulos rectángulos congruentes de hipotenusa $10\\text{ cm}$ y cateto base $5\\text{ cm}$.',
        'Aplicamos Pitágoras: $h^2 = 10^2 - 5^2 = 100 - 25 = 75$.',
        'Descomponemos la raíz: $h = \\sqrt{25 \\cdot 3} = 5\\sqrt{3}\\text{ cm}$.'
      ],
      answer: '$5\\sqrt{3}\\text{ cm}$',
      takeaway: 'Con la fórmula $h = \\frac{a\\sqrt{3}}{2}$ obtienes $5\\sqrt{3}\\text{ cm}$ de inmediato.'
    },
    {
      id: 'we-geo1-3',
      code: 'E1.3',
      title: 'Deslizamiento de una escalera',
      difficulty: 'Intermedio',
      statement: 'Una escalera de $10\\text{ m}$ apoya su extremo superior a $8\\text{ m}$ de altura. Si la base se aleja $2\\text{ m}$ más de la pared, ¿cuánto baja su extremo superior?',
      steps: [
        'Posición inicial: $b_1 = \\sqrt{10^2 - 8^2} = \\sqrt{36} = 6\\text{ m}$ de la pared.',
        'Nueva base: $b_2 = 6 + 2 = 8\\text{ m}$. La escalera sigue midiendo $10\\text{ m}$.',
        'Nueva altura: $h_2 = \\sqrt{10^2 - 8^2} = 6\\text{ m}$.',
        'Descenso: $8 - 6 = 2\\text{ m}$.'
      ],
      answer: '$2\\text{ m}$',
      takeaway: 'Si la base se aleja $2\\text{ m}$, la altura no siempre baja $2\\text{ m}$; aquí coincide porque $6-8-10$ es simétrico.'
    },
    {
      id: 'we-geo1-4',
      code: 'E1.4',
      title: 'Lado de un rombo desde sus diagonales',
      difficulty: 'Tipo PAES',
      statement: 'Las diagonales de un rombo miden $16\\text{ cm}$ y $30\\text{ cm}$. ¿Cuál es su perímetro?',
      steps: [
        'Las diagonales de un rombo se dimidian y son perpendiculares: forman $4$ triángulos rectángulos con catetos $8\\text{ cm}$ y $15\\text{ cm}$.',
        'Calculamos el lado (hipotenusa): $L = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17\\text{ cm}$.',
        'Como los $4$ lados son iguales: $P = 4 \\cdot 17 = 68\\text{ cm}$.'
      ],
      answer: '$68\\text{ cm}$',
      takeaway: 'Reconocer el trío $8 - 15 - 17$ entrega el lado del rombo al instante.'
    },
    {
      id: 'we-geo1-5',
      code: 'E1.5',
      title: 'Diagonal interior de una caja rectangular (3D)',
      difficulty: 'Tipo PAES',
      statement: '¿Cuál es la longitud de la varilla más larga que cabe completamente dentro de una caja de $3\\text{ m} \\times 4\\text{ m} \\times 12\\text{ m}$?',
      steps: [
        'Diagonal de la base rectangular ($3 \\times 4$): $d_{\\text{base}} = \\sqrt{3^2 + 4^2} = 5\\text{ m}$.',
        'Ahora usamos $d_{\\text{base}} = 5\\text{ m}$ y la altura $12\\text{ m}$ como catetos: $D = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13\\text{ m}$.'
      ],
      answer: '$13\\text{ m}$',
      takeaway: 'La diagonal espacial de una caja combina dos tríos clásicos: $(3, 4, 5)$ y $(5, 12, 13)$.'
    }
  ],
  demreQuestionIds: ['M1-2026-46', 'M1-2027-40', 'M1-2027-41', 'M1-2027-51'],
  traps: [
    {
      title: 'Sumar cuadrados cuando en realidad falta un cateto',
      wrong: 'Si la hipotenusa es $13$ y un cateto es $5$, el otro es $\\sqrt{13^2 + 5^2} = \\sqrt{194}$.',
      right: 'Se debe **restar**: $\\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$.',
      explanation: 'La hipotenusa siempre es mayor que cada cateto; si tu cateto sale más largo que $c$, restaste al revés o sumaste.'
    },
    {
      title: 'Creer que √(a² + b²) = a + b',
      wrong: '$\\sqrt{6^2 + 8^2} = 6 + 8 = 14$.',
      right: '$\\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$.',
      explanation: 'La raíz cuadrada **no se distribuye** respecto a la suma ni a la resta.'
    },
    {
      title: 'Aplicar Pitágoras a un triángulo que no es rectángulo',
      wrong: 'En un triángulo equilátero de lado $6$, $6^2 + 6^2 = 6^2$.',
      right: 'Primero traza una **altura** para crear un triángulo rectángulo de cateto $3$ e hipotenusa $6$.',
      explanation: 'Pitágoras exige un ángulo exacto de $90^\\circ$. En isósceles o equiláteros, siempre divide por la altura.'
    },
    {
      title: 'Usar las diagonales completas en lugar de sus mitades en un rombo',
      wrong: 'Rombo de diagonales $6$ y $8$: lado $= \\sqrt{6^2 + 8^2} = 10$.',
      right: 'Catetos son las **mitades** ($3$ y $4$): lado $= \\sqrt{3^2 + 4^2} = 5$.',
      explanation: 'Las diagonales se cortan en su punto medio, formando cuatro triángulos rectángulos de catetos $\\frac{D}{2}$ y $\\frac{d}{2}$.'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Teorema de Pitágoras',
      items: [
        { name: 'Forma fundamental', expr: '$a^2 + b^2 = c^2$', note: '$a, b$: catetos; $c$: hipotenusa.' },
        { name: 'Hallar la hipotenusa', expr: '$c = \\sqrt{a^2 + b^2}$', note: 'Siempre $c > a$ y $c > b$.' },
        { name: 'Hallar un cateto', expr: '$a = \\sqrt{c^2 - b^2}$', note: 'Siempre hipotenusa² menos cateto².' },
        { name: 'Diferencia de cuadrados útil', expr: '$c^2 - b^2 = (c - b)(c + b)$', note: 'Cálculo mental rápido con números grandes.' }
      ]
    },
    {
      groupTitle: '2. Recíproco y desigualdad triangular',
      items: [
        { name: 'Existencia del triángulo', expr: '$a + b > c$', note: 'Con $a \\le b \\le c$.' },
        { name: 'Triángulo rectángulo', expr: '$c^2 = a^2 + b^2$', note: 'Ángulo recto opuesto a $c$.' },
        { name: 'Triángulo acutángulo', expr: '$c^2 < a^2 + b^2$', note: 'Tres ángulos agudos ($< 90^\\circ$).' },
        { name: 'Triángulo obtusángulo', expr: '$c^2 > a^2 + b^2$', note: 'Ángulo obtuso ($> 90^\\circ$) opuesto a $c$.' },
        { name: 'Triángulo de 3 lados consecutivos', expr: '$(3, 4, 5)$', note: 'Único trío entero consecutivo.' },
        { name: 'Generación euclidiana básica', expr: '$(m^2 - n^2,\\; 2mn,\\; m^2 + n^2)$', note: 'Con enteros $m > n > 0$.' }
      ]
    },
    {
      groupTitle: '3. Tríos pitagóricos primitivos',
      items: [
        { name: 'Familia 3–4–5', expr: '$(3k,\\; 4k,\\; 5k)$', note: '$6-8-10,\\; 9-12-15,\\; 12-16-20$.' },
        { name: 'Familia 5–12–13', expr: '$(5k,\\; 12k,\\; 13k)$', note: '$10-24-26,\\; 15-36-39$.' },
        { name: 'Familia 8–15–17', expr: '$(8k,\\; 15k,\\; 17k)$', note: '$16-30-34,\\; 24-45-51$.' },
        { name: 'Familia 7–24–25', expr: '$(7k,\\; 24k,\\; 25k)$', note: '$14-48-50$.' }
      ]
    },
    {
      groupTitle: '4. Triángulos notables (45°–45°–90° y 30°–60°–90°)',
      items: [
        { name: 'Rectángulo isósceles (45°)', expr: '$\\text{lados}:\\; a,\\; a,\\; a\\sqrt{2}$', note: 'Mitad de un cuadrado.' },
        { name: 'Triángulo 30°–60°–90°', expr: '$\\text{lados}:\\; a,\\; a\\sqrt{3},\\; 2a$', note: 'Mitad de un triángulo equilátero.' },
        { name: 'Altura de equilátero', expr: '$h = \\dfrac{a\\sqrt{3}}{2}$', note: 'Desde lado $a$.' },
        { name: 'Lado desde altura', expr: '$a = \\dfrac{2h\\sqrt{3}}{3}$', note: 'Racionalización directa.' }
      ]
    },
    {
      groupTitle: '5. Diagonales en polígonos y cuerpos',
      items: [
        { name: 'Diagonal del cuadrado', expr: '$d = a\\sqrt{2}$', note: 'Área $= d^2 / 2$.' },
        { name: 'Diagonal del rectángulo', expr: '$d = \\sqrt{a^2 + b^2}$', note: 'Dos diagonales iguales.' },
        { name: 'Diagonal del cubo', expr: '$D = a\\sqrt{3}$', note: 'Diagonal interior espacial.' },
        { name: 'Diagonal del paralelepípedo', expr: '$D = \\sqrt{a^2 + b^2 + c^2}$', note: 'Largo $a$, ancho $b$, alto $c$.' }
      ]
    },
    {
      groupTitle: '6. Geometría analítica básica',
      items: [
        { name: 'Distancia entre puntos', expr: '$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$', note: 'Aplica a $P_1(x_1, y_1)$ y $P_2(x_2, y_2)$.' },
        { name: 'Distancia al origen', expr: '$d(O, P) = \\sqrt{x^2 + y^2}$', note: 'Módulo del vector $(x, y)$.' },
        { name: 'Perímetro de rombo', expr: '$P = 4\\sqrt{(D/2)^2 + (d/2)^2}$', note: 'Usa mitades de diagonales.' },
        { name: 'Lado oblicuo trapecio isósceles', expr: '$L = \\sqrt{h^2 + \\left(\\dfrac{B - b}{2}\\right)^2}$', note: 'Bases $B > b$, altura $h$.' }
      ]
    },
    {
      groupTitle: '7. Estrategias rápidas PAES M1',
      items: [
        { name: 'Escalar razón $p : q$', expr: '$d = k\\sqrt{p^2 + q^2}$', note: 'Ejemplo: pantallas $16:9$.' },
        { name: 'Raíz cuadrada de producto', expr: '$\\sqrt{m^2 n} = m\\sqrt{n}$', note: 'Simplifica siempre antes de aproximar.' },
        { name: 'Aproximación rápida', expr: '$\\sqrt{2} \\approx 1{,}41,\\quad \\sqrt{3} \\approx 1{,}73$', note: 'Útil para estimar decimales.' },
        { name: 'Verificación de escala', expr: '$\\text{cercar/cruzar}: \\text{misma unidad}$', note: 'Convierte cm y m antes de elevar.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-geo1-1',
      prompt: 'En un triángulo rectángulo, la hipotenusa mide $17\\text{ cm}$ y un cateto mide $8\\text{ cm}$. ¿Cuánto mide el otro cateto?',
      options: [
        { id: 'A', text: '$9\\text{ cm}$' },
        { id: 'B', text: '$12\\text{ cm}$' },
        { id: 'C', text: '$15\\text{ cm}$' },
        { id: 'D', text: '$25\\text{ cm}$' }
      ],
      correct: 'C',
      explanation: '$b = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15\\text{ cm}$ (trío $8-15-17$).'
    },
    {
      id: 'qc-geo1-2',
      prompt: '¿Cuánto mide la diagonal de un cuadrado de lado $7\\text{ cm}$?',
      options: [
        { id: 'A', text: '$14\\text{ cm}$' },
        { id: 'B', text: '$7\\sqrt{2}\\text{ cm}$' },
        { id: 'C', text: '$7\\sqrt{3}\\text{ cm}$' },
        { id: 'D', text: '$\\sqrt{14}\\text{ cm}$' }
      ],
      correct: 'B',
      explanation: '$d = \\sqrt{7^2 + 7^2} = \\sqrt{2 \\cdot 49} = 7\\sqrt{2}\\text{ cm}$.'
    },
    {
      id: 'qc-geo1-3',
      prompt: 'Un triángulo tiene lados $5$, $7$ y $9\\text{ cm}$. ¿Qué tipo de triángulo es según sus ángulos?',
      options: [
        { id: 'A', text: 'Rectángulo' },
        { id: 'B', text: 'Acutángulo' },
        { id: 'C', text: 'Obtusángulo' },
        { id: 'D', text: 'No existe' }
      ],
      correct: 'C',
      explanation: '$c^2 = 9^2 = 81$ y $a^2 + b^2 = 25 + 49 = 74$. Como $81 > 74$, es **obtusángulo**.'
    }
  ],
  guideTheory: {
    objective: 'Aplicar el Teorema de Pitágoras, su recíproco y los tríos pitagóricos en polígonos, plano cartesiano y situaciones reales tipo PAES M1.',
    intro: 'Esta síntesis reúne las fórmulas esenciales para resolver los 12 ejercicios de la guía. Antes de calcular, **dibuja o marca siempre el ángulo recto de $90^\\circ$** para distinguir catetos de hipotenusa.',
    sections: [
      {
        num: '0.1',
        title: 'Teorema de Pitágoras y recíproco',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**Catetos ($a, b$):** lados que forman el ángulo recto.',
              '**Hipotenusa ($c$):** lado más largo, opuesto a $90^\\circ$.',
              '**Clasificación con $c$ mayor:** $c^2 = a^2 + b^2$ (rectángulo), $c^2 < a^2 + b^2$ (acutángulo), $c^2 > a^2 + b^2$ (obtusángulo).'
            ]
          },
          {
            type: 'boxed',
            formula: '$$a^2 + b^2 = c^2$$',
            note: 'Despejes: $c = \\sqrt{a^2 + b^2}$ y $a = \\sqrt{c^2 - b^2}$.'
          }
        ],
        sideSvg: `<svg viewBox="0 0 215 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo rectángulo con catetos a, b e hipotenusa c">
          <rect width="215" height="130" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <polygon points="48,104 166,104 48,26" fill="#F6F6F6" stroke="#111111" stroke-width="1.8"/>
          <rect x="48" y="92" width="12" height="12" fill="none" stroke="#111111" stroke-width="1"/>
          <g font-family="serif" font-size="12" font-style="italic" font-weight="700" fill="#111111">
            <text x="36" y="70" text-anchor="end">a</text>
            <text x="108" y="121" text-anchor="middle">b</text>
            <text x="115" y="58">c</text>
          </g>
          <text x="65" y="99" font-family="sans-serif" font-size="8.2" font-weight="700" fill="#111111">90°</text>
        </svg>`,
        sideCaption: 'Identifica primero el ángulo de 90°.'
      },
      {
        num: '0.2',
        title: 'Tríos pitagóricos y triángulos notables',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Ternas enteras y sus múltiplos frecuentes',
            headers: ['Primitivo', 'Múltiplo ×2', 'Múltiplo ×3'],
            rows: [
              ['$3 - 4 - 5$', '$6 - 8 - 10$', '$9 - 12 - 15$'],
              ['$5 - 12 - 13$', '$10 - 24 - 26$', '$15 - 36 - 39$'],
              ['$8 - 15 - 17$', '$16 - 30 - 34$', '$24 - 45 - 51$'],
              ['$7 - 24 - 25$', '$14 - 48 - 50$', '$21 - 72 - 75$']
            ]
          },
          {
            type: 'bullets',
            items: [
              '**Cuadrado de lado $a$:** diagonal $d = a\\sqrt{2}$.',
              '**Triángulo equilátero de lado $a$:** altura $h = \\frac{a\\sqrt{3}}{2}$.',
              '**Distancia entre $P_1(x_1, y_1)$ y $P_2(x_2, y_2)$:** $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.'
            ]
          }
        ]
      },
      {
        num: '0.3',
        title: 'Pitágoras en el espacio (3D)',
        items: [
          {
            type: 'boxed',
            formula: '$$D = \\sqrt{a^2 + b^2 + c^2}$$',
            note: 'Longitud de la diagonal interior de un paralelepípedo de aristas $a, b, c$.'
          }
        ]
      }
    ],
    criticalTips: [
      '**Jamás distribuyas la raíz cuadrada sobre la suma:** $\\sqrt{a^2 + b^2} \\neq a + b$.',
      '**En rombos**, usa las **mitades** de las diagonales como catetos para encontrar el lado.',
      '**En problemas con razones ($16:9$, $3:4$)**, escribe los lados como $16k$ y $9k$ antes de aplicar Pitágoras.',
      '**Verifica las unidades:** si un dato está en centímetros y otro en metros, conviértelos antes de elevar al cuadrado.'
    ]
  },
  guideExercises: [
    {
      id: 'g-geo1-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'En el triángulo rectángulo de la figura, la hipotenusa mide $26\\text{ cm}$ y uno de sus catetos mide $10\\text{ cm}$. ¿Cuánto mide el cateto $x$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 142" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo rectángulo de hipotenusa 26 y catetos 10 y x">
        <rect width="215" height="142" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <polygon points="42,112 178,112 42,32" fill="#F5F5F5" stroke="#111111" stroke-width="1.7"/>
        <rect x="42" y="100" width="12" height="12" fill="none" stroke="#111111" stroke-width="1"/>
        <g font-family="sans-serif" font-size="10.5" font-weight="700" fill="#111111">
          <text x="34" y="76" text-anchor="end">10 cm</text>
          <text x="110" y="129" text-anchor="middle">x</text>
          <text x="120" y="64">26 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$16\\text{ cm}$' },
        { id: 'B', text: '$22\\text{ cm}$' },
        { id: 'C', text: '$24\\text{ cm}$' },
        { id: 'D', text: '$28\\text{ cm}$' }
      ],
      correct: 'C',
      hint: 'Reconoce el doble del trío $5-12-13$, o calcula $\\sqrt{26^2 - 10^2}$.',
      answer: '$24\\text{ cm}$',
      steps: [
        '**Paso 1: Plantear el Teorema de Pitágoras.**\n$$x^2 + 10^2 = 26^2 \\implies x^2 = 26^2 - 10^2$$',
        '**Paso 2: Calcular usando diferencia de cuadrados.**\n$$x^2 = (26 - 10)(26 + 10) = 16 \\cdot 36 = 576$$',
        '**Paso 3: Extraer la raíz cuadrada positiva.**\n$$x = \\sqrt{576} = 24\\text{ cm}$$\n(Equivale al doble del trío pitagórico $5 - 12 - 13$.)'
      ],
      demreTip: '**Estrategia DEMRE:** Usar $c^2 - b^2 = (c - b)(c + b)$ evita elevar $26^2$ y $10^2$ a mano: $\\sqrt{16 \\cdot 36} = 4 \\cdot 6 = 24$.\n\n**Análisis de distractores:**\n• **Opción A ($16\\text{ cm}$):** Resta directamente $26 - 10$ sin elevar al cuadrado.\n• **Opción B ($22\\text{ cm}$):** Error aritmético al estimar $\\sqrt{576}$.\n• **Opción D ($28\\text{ cm}$):** Suma $26^2 + 10^2 = 776$ y redondea $\\sqrt{776} \\approx 27{,}9$ a $28$.'
    },
    {
      id: 'g-geo1-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En el plano cartesiano se ubican los puntos $A(-2, 1)$ y $B(4, 9)$. ¿Cuál es la distancia entre $A$ y $B$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Puntos A(-2,1) y B(4,9) en el plano cartesiano">
        <rect width="215" height="152" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="18" y1="126" x2="198" y2="126" stroke="#111111" stroke-width="1"/>
        <line x1="76" y1="140" x2="76" y2="14" stroke="#111111" stroke-width="1"/>
        <!-- escala x: 18px/u (0=76, -2=40, 4=148); y: 11px/u (0=126, 1=115, 9=27) -->
        <line x1="40" y1="115" x2="148" y2="115" stroke="#666666" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="148" y1="115" x2="148" y2="27" stroke="#666666" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="40" y1="115" x2="148" y2="27" stroke="#111111" stroke-width="2"/>
        <circle cx="40" cy="115" r="3.4" fill="#111111"/>
        <circle cx="148" cy="27" r="3.4" fill="#111111"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
          <text x="36" y="108" text-anchor="end">A(−2, 1)</text>
          <text x="154" y="30">B(4, 9)</text>
          <text x="94" y="110" text-anchor="middle" font-weight="400">Δx</text>
          <text x="154" y="74" font-weight="400">Δy</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$8$' },
        { id: 'B', text: '$10$' },
        { id: 'C', text: '$14$' },
        { id: 'D', text: '$\\sqrt{28}$' }
      ],
      correct: 'B',
      hint: 'Calcula $\\Delta x = 4 - (-2) = 6$ y $\\Delta y = 9 - 1 = 8$, luego aplica Pitágoras.',
      answer: '$10$',
      steps: [
        '**Paso 1: Obtener las diferencias horizontal y vertical.**\n$$\\Delta x = 4 - (-2) = 6, \\qquad \\Delta y = 9 - 1 = 8$$',
        '**Paso 2: Aplicar la fórmula de distancia (Pitágoras).**\n$$d(A, B) = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$$'
      ],
      demreTip: '**Estrategia DEMRE:** Al restar una coordenada negativa, usa siempre paréntesis: $4 - (-2) = 6$.\n\n**Análisis de distractores:**\n• **Opción A ($8$):** Toma solo la variación vertical $\\Delta y = 8$.\n• **Opción C ($14$):** Suma $\\Delta x + \\Delta y = 6 + 8$ (distancia Manhattan, no diagonal).\n• **Opción D ($\\sqrt{28}$):** Calcula $\\Delta x = 4 - 2 = 2$ y hace $\\sqrt{2^2 + 8^2}$ o resta $64 - 36 = 28$.'
    },
    {
      id: 'g-geo1-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'Un cable tensor sujeta un poste vertical de $8\\text{ m}$ de altura desde su punta hasta una estaca clavada en el suelo a $6\\text{ m}$ de la base. Si además se instala un segundo cable desde la misma punta hasta una estaca ubicada a $15\\text{ m}$ de la base (al lado opuesto), ¿cuánto cable se necesita **en total**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 460 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Poste de 8 m con dos cables tensores a 6 m y 15 m">
        <rect width="460" height="132" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="30" y1="104" x2="430" y2="104" stroke="#111111" stroke-width="1.3"/>
        <line x1="160" y1="104" x2="160" y2="24" stroke="#111111" stroke-width="2.6"/>
        <line x1="160" y1="24" x2="88" y2="104" stroke="#111111" stroke-width="1.6" stroke-dasharray="5 3"/>
        <line x1="160" y1="24" x2="340" y2="104" stroke="#111111" stroke-width="1.6" stroke-dasharray="5 3"/>
        <rect x="149" y="93" width="11" height="11" fill="none" stroke="#111111" stroke-width="0.9"/>
        <rect x="160" y="93" width="11" height="11" fill="none" stroke="#111111" stroke-width="0.9"/>
        <g font-family="sans-serif" font-size="9.5" fill="#111111">
          <text x="166" y="72" font-weight="700">8 m</text>
          <text x="124" y="120" text-anchor="middle">6 m</text>
          <text x="250" y="120" text-anchor="middle">15 m</text>
          <text x="108" y="58" text-anchor="end">c₁ = ?</text>
          <text x="262" y="58">c₂ = ?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$25\\text{ m}$' },
        { id: 'B', text: '$27\\text{ m}$' },
        { id: 'C', text: '$29\\text{ m}$' },
        { id: 'D', text: '$31\\text{ m}$' }
      ],
      correct: 'B',
      hint: 'Calcula cada cable por separado usando los tríos $6-8-10$ y $8-15-17$.',
      answer: '$27\\text{ m}$',
      steps: [
        '**Paso 1: Calcular el primer cable $c_1$.**\n$$c_1 = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ m}$$',
        '**Paso 2: Calcular el segundo cable $c_2$.**\n$$c_2 = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17\\text{ m}$$',
        '**Paso 3: Sumar ambos cables.**\n$$c_1 + c_2 = 10 + 17 = 27\\text{ m}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Ambos triángulos son tríos pitagóricos exactos ($6-8-10$ y $8-15-17$); reconocerlos te da la respuesta en 5 segundos.\n\n**Análisis de distractores:**\n• **Opción A ($25\\text{ m}$):** Error al calcular $\\sqrt{289} = 15$ en vez de $17$.\n• **Opción C ($29\\text{ m}$):** Suma las bases y la altura ($6 + 15 + 8 = 29$) sin usar Pitágoras.\n• **Opción D ($31\\text{ m}$):** Calcula mal uno de los cuadrados ($8^2 + 6^2$ o $\\sqrt{289}$).'
    },
    {
      id: 'g-geo1-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'La pantalla rectangular de un televisor tiene una proporción de $3 : 4$ entre su alto y su ancho. Si su **diagonal** mide $50$ pulgadas, ¿cuál es el **ancho** de la pantalla?',
      options: [
        { id: 'A', text: '$30$ pulgadas' },
        { id: 'B', text: '$35$ pulgadas' },
        { id: 'C', text: '$40$ pulgadas' },
        { id: 'D', text: '$45$ pulgadas' }
      ],
      correct: 'C',
      hint: 'Escribe alto $= 3k$ y ancho $= 4k$. Entonces la diagonal es $5k = 50$.',
      answer: '$40$ pulgadas',
      steps: [
        '**Paso 1: Parametrizar los lados con la constante $k$.**\nAlto $= 3k$ y ancho $= 4k$ ($k > 0$).',
        '**Paso 2: Aplicar Pitágoras a la diagonal.**\n$$(3k)^2 + (4k)^2 = 50^2 \\implies 25k^2 = 2.500 \\implies k^2 = 100 \\implies k = 10$$',
        '**Paso 3: Calcular el ancho.**\n$$\\text{Ancho} = 4k = 4 \\cdot 10 = 40\\text{ pulgadas}$$'
      ],
      demreTip: '**Estrategia DEMRE:** No olvides releer si piden el **alto** ($30$) o el **ancho** ($40$). La alternativa A es el distractor para quien se equivoca de lado.\n\n**Análisis de distractores:**\n• **Opción A ($30$):** Corresponde al **alto** ($3k$), no al ancho.\n• **Opción B ($35$):** Promedia erróneamente $30$ y $40$.\n• **Opción D ($45$):** Estima sin respetar la razón exacta $3 : 4$.'
    },
    {
      id: 'g-geo1-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para determinar la longitud del lado $AB$ de un rombo cuyas diagonales miden $12\\text{ cm}$ y $16\\text{ cm}$, un estudiante efectúa los siguientes pasos:\n\n**Paso 1:** Reconoce que las diagonales se cortan perpendicularmente en su punto medio.\n**Paso 2:** Toma como catetos las diagonales completas: $a = 12$ y $b = 16$.\n**Paso 3:** Plantea $AB = \\sqrt{12^2 + 16^2} = \\sqrt{144 + 256}$.\n**Paso 4:** Calcula $AB = \\sqrt{400} = 20\\text{ cm}$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'B',
      hint: 'En un rombo, cada lado es la hipotenusa de un triángulo cuyos catetos son la **mitad** de cada diagonal.',
      answer: 'Paso 2',
      steps: [
        '**Paso 1 (Correcto):** En todo rombo, las diagonales son perpendiculares y se dimidian.',
        '**Paso 2 (PRIMER ERROR):** Debió tomar las **mitades** de las diagonales: $a = 6\\text{ cm}$ y $b = 8\\text{ cm}$, no las diagonales completas.',
        '**Paso 3 (Arrastre):** Con los valores erróneos, la fórmula $AB = \\sqrt{a^2 + b^2}$ está bien escrita.',
        '**Paso 4 (Arrastre):** $\\sqrt{400} = 20$ es correcto; el lado real es $\\sqrt{6^2 + 8^2} = 10\\text{ cm}$.'
      ],
      demreTip: '**Estrategia DEMRE:** Dibuja siempre el rombo con sus dos diagonales: verás al instante que las $4$ mitades forman el triángulo rectángulo del lado.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Propiedad verdadera de todo rombo.\n• **Opción C (Paso 3):** El planteamiento pitagórico es coherente con los catetos tomados en el Paso 2.\n• **Opción D (Paso 4):** La raíz $\\sqrt{400} = 20$ está bien calculada.'
    },
    {
      id: 'g-geo1-6',
      num: 6,
      level: 'Tipo PAES',
      habilidad: 'Representar',
      statement: 'En el trapecio isósceles de la figura, las bases miden $10\\text{ cm}$ y $22\\text{ cm}$, y cada lado no paralelo mide $10\\text{ cm}$. ¿Cuál es la **altura** $h$ del trapecio?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trapecio isósceles de bases 10 y 22 cm y lados oblicuos 10 cm">
        <rect width="430" height="132" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <polygon points="150,30 280,30 340,104 90,104" fill="#F5F5F5" stroke="#111111" stroke-width="1.7"/>
        <line x1="150" y1="30" x2="150" y2="104" stroke="#111111" stroke-width="1.2" stroke-dasharray="4 3"/>
        <line x1="280" y1="30" x2="280" y2="104" stroke="#111111" stroke-width="1.2" stroke-dasharray="4 3"/>
        <rect x="150" y="94" width="10" height="10" fill="none" stroke="#111111" stroke-width="0.9"/>
        <g font-family="sans-serif" font-size="10" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="215" y="23">10 cm</text>
          <text x="215" y="122">22 cm</text>
          <text x="108" y="64">10 cm</text>
          <text x="322" y="64">10 cm</text>
          <text x="163" y="72">h</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$6\\text{ cm}$' },
        { id: 'B', text: '$7\\text{ cm}$' },
        { id: 'C', text: '$8\\text{ cm}$' },
        { id: 'D', text: '$9\\text{ cm}$' }
      ],
      correct: 'C',
      hint: 'Las dos proyecciones laterales son iguales: $\\frac{22 - 10}{2} = 6\\text{ cm}$. Luego aplica Pitágoras con hipotenusa $10$.',
      answer: '$8\\text{ cm}$',
      steps: [
        '**Paso 1: Calcular la base de cada triángulo rectángulo lateral.**\nPor simetría del trapecio isósceles:\n$$p = \\frac{22 - 10}{2} = \\frac{12}{2} = 6\\text{ cm}$$',
        '**Paso 2: Aplicar Pitágoras.**\n$$h^2 + 6^2 = 10^2 \\implies h^2 = 100 - 36 = 64 \\implies h = 8\\text{ cm}$$'
      ],
      demreTip: '**Estrategia DEMRE:** En todo trapecio isósceles, bajar **las dos alturas** lo divide en un rectángulo central y dos triángulos rectángulos idénticos.\n\n**Análisis de distractores:**\n• **Opción A ($6\\text{ cm}$):** Corresponde a la base lateral $p$, no a la altura $h$.\n• **Opción B ($7\\text{ cm}$):** Error de cálculo al restar $100 - 36$.\n• **Opción D ($9\\text{ cm}$):** Aproxima sin reconocer el trío $6 - 8 - 10$.'
    },
    {
      id: 'g-geo1-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'En el cuadrilátero $ABCD$ de la figura, $\\angle ABC = 90^\\circ$ y $\\angle ACD = 90^\\circ$. Si $AB = 3\\text{ cm}$, $BC = 4\\text{ cm}$ y $CD = 12\\text{ cm}$, ¿cuánto mide el lado $AD$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cuadrilátero ABCD con dos ángulos rectos encadenados">
        <rect width="218" height="152" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <polygon points="32,126 106,126 106,68 188,26" fill="#F5F5F5" stroke="#111111" stroke-width="1.6"/>
        <line x1="32" y1="126" x2="106" y2="68" stroke="#111111" stroke-width="1.2" stroke-dasharray="4 3"/>
        <rect x="97" y="117" width="9" height="9" fill="none" stroke="#111111" stroke-width="0.9"/>
        <polygon points="106,68 114,64 118,72 110,76" fill="none" stroke="#111111" stroke-width="0.9"/>
        <g font-family="sans-serif" font-size="9" font-weight="700" fill="#111111">
          <text x="22" y="132">A</text><text x="110" y="132">B</text>
          <text x="98" y="61" text-anchor="end">C</text><text x="192" y="29">D</text>
          <text x="69" y="140" text-anchor="middle" font-weight="400">3 cm</text>
          <text x="113" y="100" font-weight="400">4 cm</text>
          <text x="150" y="59" font-weight="400">12 cm</text>
          <text x="96" y="39" font-weight="400">AD = ?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$13\\text{ cm}$' },
        { id: 'B', text: '$14\\text{ cm}$' },
        { id: 'C', text: '$15\\text{ cm}$' },
        { id: 'D', text: '$19\\text{ cm}$' }
      ],
      correct: 'A',
      hint: 'Primero calcula la diagonal $AC$ en $\\triangle ABC$, luego úsala como cateto en $\\triangle ACD$.',
      answer: '$13\\text{ cm}$',
      steps: [
        '**Paso 1: Calcular la diagonal $AC$ en $\\triangle ABC$.**\n$$AC = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5\\text{ cm}$$',
        '**Paso 2: Calcular $AD$ en $\\triangle ACD$.**\n$$AD = \\sqrt{AC^2 + CD^2} = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13\\text{ cm}$$'
      ],
      demreTip: '**Estrategia DEMRE:** En figuras con ángulos rectos encadenados («espiral de Pitágoras»), **no** saques la raíz intermedia si no es exacta: usa directamente $AC^2 = a^2 + b^2$ en el segundo triángulo.\n\n**Análisis de distractores:**\n• **Opción B ($14\\text{ cm}$):** Error aritmético al sumar $25 + 144$.\n• **Opción C ($15\\text{ cm}$):** Confunde $5-12-13$ con $9-12-15$.\n• **Opción D ($19\\text{ cm}$):** Suma los tres lados conocidos ($3 + 4 + 12 = 19$).'
    },
    {
      id: 'g-geo1-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'Un barco navega $12\\text{ km}$ hacia el norte, luego $9\\text{ km}$ hacia el este y finalmente $3\\text{ km}$ hacia el este nuevamente (total $12\\text{ km}$ al este) y $4\\text{ km}$ al sur. ¿A qué distancia en línea recta se encuentra del puerto de partida?',
      options: [
        { id: 'A', text: '$4\\sqrt{13}\\text{ km}$' },
        { id: 'B', text: '$15\\text{ km}$' },
        { id: 'C', text: '$20\\text{ km}$' },
        { id: 'D', text: '$28\\text{ km}$' }
      ],
      correct: 'A',
      hint: 'Suma por separado los desplazamientos norte-sur ($12 - 4 = 8$) y este-oeste ($9 + 3 = 12$).',
      answer: '$4\\sqrt{13}\\text{ km}$',
      steps: [
        '**Paso 1: Calcular el desplazamiento neto en cada eje.**\n• Vertical (N–S): $12 - 4 = 8\\text{ km}$ al norte.\n• Horizontal (E–O): $9 + 3 = 12\\text{ km}$ al este.',
        '**Paso 2: Aplicar Pitágoras y simplificar la raíz.**\n$$d = \\sqrt{8^2 + 12^2} = \\sqrt{64 + 144} = \\sqrt{208} = \\sqrt{16 \\cdot 13} = 4\\sqrt{13}\\text{ km}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Factoriza el máximo común divisor antes de elevar: $(8, 12) = 4 \\cdot (2, 3)$, así $d = 4\\sqrt{2^2 + 3^2} = 4\\sqrt{13}$. ¡Sin números grandes!\n\n**Análisis de distractores:**\n• **Opción B ($15\\text{ km}$):** Omite el tramo de $4\\text{ km}$ al sur o redondea $\\sqrt{208} \\approx 14{,}4$ a $15$.\n• **Opción C ($20\\text{ km}$):** Suma $8 + 12$ (distancia en cuadrícula, no en línea recta).\n• **Opción D ($28\\text{ km}$):** Suma todas las distancias recorridas ($12 + 9 + 3 + 4 = 28$).'
    },
    {
      id: 'g-geo1-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'Una caja rectangular cerrada tiene largo $6\\text{ cm}$, ancho $8\\text{ cm}$ y alto $24\\text{ cm}$. ¿Cuánto mide la diagonal interior $D$ que une dos vértices opuestos de la caja?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Caja rectangular de 6 por 8 por 24 cm con diagonal interior D">
        <rect width="218" height="152" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Paralelepípedo en perspectiva -->
        <polygon points="56,120 144,120 144,34 56,34" fill="#F8F8F8" stroke="#111111" stroke-width="1.3"/>
        <polygon points="56,34 86,18 174,18 144,34" fill="#EDEDED" stroke="#111111" stroke-width="1.2"/>
        <polygon points="144,34 174,18 174,104 144,120" fill="#E3E3E3" stroke="#111111" stroke-width="1.2"/>
        <!-- Aristas ocultas -->
        <line x1="86" y1="18" x2="86" y2="104" stroke="#888888" stroke-width="0.9" stroke-dasharray="3 3"/>
        <line x1="56" y1="120" x2="86" y2="104" stroke="#888888" stroke-width="0.9" stroke-dasharray="3 3"/>
        <line x1="86" y1="104" x2="174" y2="104" stroke="#888888" stroke-width="0.9" stroke-dasharray="3 3"/>
        <!-- Diagonal interior D -->
        <line x1="56" y1="120" x2="174" y2="18" stroke="#111111" stroke-width="2" stroke-dasharray="5 2"/>
        <g font-family="sans-serif" font-size="9" font-weight="700" fill="#111111">
          <text x="100" y="135" text-anchor="middle">8 cm</text>
          <text x="167" y="122">6 cm</text>
          <text x="48" y="80" text-anchor="end">24 cm</text>
          <text x="104" y="64">D</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$25\\text{ cm}$' },
        { id: 'B', text: '$26\\text{ cm}$' },
        { id: 'C', text: '$30\\text{ cm}$' },
        { id: 'D', text: '$38\\text{ cm}$' }
      ],
      correct: 'B',
      hint: 'Primero la diagonal de la base ($6-8-10$), luego Pitágoras con la altura $24$.',
      answer: '$26\\text{ cm}$',
      steps: [
        '**Paso 1: Calcular la diagonal de la base.**\n$$d_{\\text{base}} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = 10\\text{ cm}$$',
        '**Paso 2: Aplicar Pitágoras espacial con la altura $24\\text{ cm}$.**\n$$D = \\sqrt{10^2 + 24^2} = \\sqrt{100 + 576} = \\sqrt{676} = 26\\text{ cm}$$\n(Doble del trío $5 - 12 - 13$.)'
      ],
      demreTip: '**Estrategia DEMRE:** Con la fórmula directa $D = \\sqrt{a^2 + b^2 + c^2}$, factoriza $2$ de $(6, 8, 24) = 2(3, 4, 12)$: $D = 2\\sqrt{9 + 16 + 144} = 2\\sqrt{169} = 26\\text{ cm}$.\n\n**Análisis de distractores:**\n• **Opción A ($25\\text{ cm}$):** Usa solo $8$ y $24$ o recuerda mal el trío ($7-24-25$).\n• **Opción C ($30\\text{ cm}$):** Suma $6 + 24$ sin aplicar Pitágoras.\n• **Opción D ($38\\text{ cm}$):** Suma las tres dimensiones ($6 + 8 + 24$).'
    },
    {
      id: 'g-geo1-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Un carpintero tiene tres listones de madera de longitudes $x$, $x + 1$ y $x + 2$ centímetros ($x > 0$). ¿Para qué valor de $x$ el triángulo formado por los tres listones será **rectángulo**?',
      options: [
        { id: 'A', text: '$x = 2$' },
        { id: 'B', text: '$x = 3$' },
        { id: 'C', text: '$x = 4$' },
        { id: 'D', text: '$x = 5$' }
      ],
      correct: 'B',
      hint: 'Por el recíproco de Pitágoras debe cumplirse $x^2 + (x + 1)^2 = (x + 2)^2$.',
      answer: '$x = 3$',
      steps: [
        '**Paso 1: Plantear el recíproco de Pitágoras (el lado mayor es $x + 2$).**\n$$x^2 + (x + 1)^2 = (x + 2)^2$$',
        '**Paso 2: Expandir y reducir a una cuadrática.**\n$$x^2 + x^2 + 2x + 1 = x^2 + 4x + 4$$\n$$x^2 - 2x - 3 = 0 \\implies (x - 3)(x + 1) = 0$$',
        '**Paso 3: Validar la condición geométrica $x > 0$.**\nSe descarta $x = -1$; queda únicamente **$x = 3$** (el único trío pitagórico de enteros consecutivos: $3 - 4 - 5$).'
      ],
      demreTip: '**Estrategia DEMRE:** Memoriza este hecho elegante: **$(3, 4, 5)$** es el **único** triángulo rectángulo de lados enteros consecutivos (y sus múltiplos $3k, 4k, 5k$ van de $k$ en $k$).\n\n**Análisis de distractores:**\n• **Opción A ($x = 2$):** $(2, 3, 4)$ cumple $4^2 = 16 > 4 + 9 = 13$ (obtusángulo).\n• **Opción C ($x = 4$):** $(4, 5, 6)$ cumple $6^2 = 36 < 16 + 25 = 41$ (acutángulo).\n• **Opción D ($x = 5$):** $(5, 6, 7)$ cumple $7^2 = 49 < 25 + 36 = 61$ (acutángulo).'
    },
    {
      id: 'g-geo1-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'En el rectángulo $ABCD$ de la figura, $AB = 12\\text{ cm}$, $BC = 5\\text{ cm}$ y $E$ es un punto sobre $DC$ tal que $DE = 8\\text{ cm}$. ¿Cuál es la suma $AE + EB$?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rectángulo ABCD con punto E sobre el lado superior DC">
        <rect width="430" height="132" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <rect x="85" y="28" width="260" height="78" fill="#F6F6F6" stroke="#111111" stroke-width="1.6"/>
        <!-- E en 8/12 = 2/3 del ancho -> 85 + 173 = 258 -->
        <line x1="85" y1="106" x2="258" y2="28" stroke="#111111" stroke-width="1.5"/>
        <line x1="345" y1="106" x2="258" y2="28" stroke="#111111" stroke-width="1.5"/>
        <rect x="85" y="28" width="10" height="10" fill="none" stroke="#111111" stroke-width="0.9"/>
        <rect x="335" y="28" width="10" height="10" fill="none" stroke="#111111" stroke-width="0.9"/>
        <circle cx="258" cy="28" r="3.2" fill="#111111"/>
        <g font-family="sans-serif" font-size="9.5" font-weight="700" fill="#111111">
          <text x="77" y="114" text-anchor="end">A</text><text x="353" y="114">B</text>
          <text x="77" y="26" text-anchor="end">D</text><text x="353" y="26">C</text>
          <text x="258" y="19" text-anchor="middle">E</text>
          <text x="172" y="22" text-anchor="middle" font-weight="400">8 cm</text>
          <text x="301" y="22" text-anchor="middle" font-weight="400">4 cm</text>
          <text x="76" y="70" text-anchor="end" font-weight="400">5 cm</text>
          <text x="215" y="122" text-anchor="middle" font-weight="400">12 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$\\sqrt{89} + \\sqrt{41}\\text{ cm}$' },
        { id: 'B', text: '$17\\text{ cm}$' },
        { id: 'C', text: '$\\sqrt{130}\\text{ cm}$' },
        { id: 'D', text: '$22\\text{ cm}$' }
      ],
      correct: 'A',
      hint: 'Aplica Pitágoras en $\\triangle ADE$ (catetos $5$ y $8$) y en $\\triangle BCE$ (catetos $5$ y $4$).',
      answer: '$\\sqrt{89} + \\sqrt{41}\\text{ cm}$',
      steps: [
        '**Paso 1: Determinar $EC$.**\nComo $DC = AB = 12\\text{ cm}$ y $DE = 8\\text{ cm}$, entonces $EC = 12 - 8 = 4\\text{ cm}$.',
        '**Paso 2: Calcular $AE$ en el triángulo rectángulo $ADE$.**\n$$AE = \\sqrt{5^2 + 8^2} = \\sqrt{25 + 64} = \\sqrt{89}\\text{ cm}$$',
        '**Paso 3: Calcular $EB$ en el triángulo rectángulo $BCE$.**\n$$EB = \\sqrt{5^2 + 4^2} = \\sqrt{25 + 16} = \\sqrt{41}\\text{ cm}$$\nSuma: **$\\sqrt{89} + \\sqrt{41}\\text{ cm}$** (ambas raíces son irreductibles).'
      ],
      demreTip: '**Estrategia DEMRE:** Dos raíces de radicandos distintos y primos ($89$ y $41$) **no se pueden sumar** en una sola raíz ($\\sqrt{89} + \\sqrt{41} \\neq \\sqrt{130}$).\n\n**Análisis de distractores:**\n• **Opción B ($17\\text{ cm}$):** Suma $5 + 12$ ignorando el camino oblicuo.\n• **Opción C ($\\sqrt{130}\\text{ cm}$):** Comete el error grave de sumar los radicandos ($89 + 41 = 130$).\n• **Opción D ($22\\text{ cm}$):** Suma las longitudes de los catetos ($5 + 8 + 5 + 4 = 22$).'
    },
    {
      id: 'g-geo1-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un triángulo rectángulo tiene un área de $54\\text{ cm}^2$ y sus catetos están en la razón $3 : 4$. ¿Cuál es el **perímetro** de este triángulo?',
      options: [
        { id: 'A', text: '$24\\text{ cm}$' },
        { id: 'B', text: '$30\\text{ cm}$' },
        { id: 'C', text: '$36\\text{ cm}$' },
        { id: 'D', text: '$48\\text{ cm}$' }
      ],
      correct: 'C',
      hint: 'Escribe catetos $3k$ y $4k$, plantea $\\frac{(3k)(4k)}{2} = 54$ para hallar $k$, y recuerda que la hipotenusa es $5k$.',
      answer: '$36\\text{ cm}$',
      steps: [
        '**Paso 1: Parametrizar los catetos y usar el área.**\n$$A = \\frac{(3k)(4k)}{2} = 6k^2 = 54 \\implies k^2 = 9 \\implies k = 3$$',
        '**Paso 2: Obtener las medidas reales de los tres lados.**\n• Catetos: $3(3) = 9\\text{ cm}$ y $4(3) = 12\\text{ cm}$.\n• Hipotenusa: $5(3) = 15\\text{ cm}$.',
        '**Paso 3: Calcular el perímetro.**\n$$P = 9 + 12 + 15 = 36\\text{ cm}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Al escalar un triángulo por $k$, el **perímetro** se multiplica por $k$ ($12 \\cdot 3 = 36$) y el **área** por $k^2$ ($6 \\cdot 9 = 54$).\n\n**Análisis de distractores:**\n• **Opción A ($24\\text{ cm}$):** Multiplica el perímetro primitivo ($12$) por $2$ en vez de $3$.\n• **Opción B ($30\\text{ cm}$):** Calcula el doble de la hipotenusa o usa mal $k$.\n• **Opción D ($48\\text{ cm}$):** Usa $k = 4$ (dando área $96\\text{ cm}^2$).'
    }
  ]
};

export default PITAGORAS_CHAPTER;
