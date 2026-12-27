/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo III: Geometría
 * Capítulo 04: Volumen de Cuerpos Geométricos
 */

const VOLUMEN_CUERPOS_SVG = `
<svg viewBox="0 0 760 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fórmulas de volumen de cubo, paralelepípedo, prisma recto y cilindro">
  <rect x="0" y="0" width="760" height="162" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">VOLUMEN = ÁREA DE LA BASE × ALTURA (V = A base · h)</text>

  <g transform="translate(24,40)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <!-- Cubo -->
    <rect x="0" y="0" width="168" height="106" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
    <polygon points="56,68 96,68 96,30 56,30" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
    <polygon points="56,30 72,18 112,18 96,30" fill="#DCE9E2" stroke="#16382C" stroke-width="1.2"/>
    <polygon points="96,30 112,18 112,56 96,68" fill="#C9DDD2" stroke="#16382C" stroke-width="1.2"/>
    <text x="84" y="83" font-size="10.2" font-weight="700" fill="#16382C">Cubo: V = a³</text>
    <text x="84" y="96" font-size="8.6" fill="#5D554B">Arista a</text>

    <!-- Paralelepípedo -->
    <g transform="translate(182,0)">
      <rect x="0" y="0" width="168" height="106" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <polygon points="36,68 108,68 108,36 36,36" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.2"/>
      <polygon points="36,36 56,22 128,22 108,36" fill="#F2E7D0" stroke="#A67C37" stroke-width="1.2"/>
      <polygon points="108,36 128,22 128,54 108,68" fill="#E8D7B2" stroke="#A67C37" stroke-width="1.2"/>
      <text x="84" y="83" font-size="10.2" font-weight="700" fill="#8C6528">Caja: V = a·b·c</text>
      <text x="84" y="96" font-size="8.6" fill="#5D554B">Largo × ancho × alto</text>
    </g>

    <!-- Prisma recto -->
    <g transform="translate(364,0)">
      <rect x="0" y="0" width="168" height="106" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <polygon points="52,66 116,66 84,50" fill="#DCE9E2" stroke="#16382C" stroke-width="1.1"/>
      <polygon points="52,28 116,28 84,12" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
      <line x1="52" y1="28" x2="52" y2="66" stroke="#16382C" stroke-width="1.2"/>
      <line x1="116" y1="28" x2="116" y2="66" stroke="#16382C" stroke-width="1.2"/>
      <line x1="84" y1="12" x2="84" y2="50" stroke="#16382C" stroke-width="0.9" stroke-dasharray="3 2"/>
      <text x="84" y="83" font-size="9.8" font-weight="700" fill="#16382C">Prisma: A base · h</text>
      <text x="84" y="96" font-size="8.6" fill="#5D554B">Cualquier polígono base</text>
    </g>

    <!-- Cilindro -->
    <g transform="translate(546,0)">
      <rect x="0" y="0" width="168" height="106" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <path d="M 52 24 L 52 60 A 32 10 0 0 0 116 60 L 116 24 Z" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.2"/>
      <ellipse cx="84" cy="24" rx="32" ry="10" fill="#FFFFFF" stroke="#7D2638" stroke-width="1.2"/>
      <text x="84" y="83" font-size="10.2" font-weight="700" fill="#7D2638">Cilindro: V = πr²h</text>
      <text x="84" y="96" font-size="8.6" fill="#5D554B">Radio r · altura h</text>
    </g>
  </g>
</svg>`;

const CONVERSION_VOLUMEN_SVG = `
<svg viewBox="0 0 760 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Equivalencias entre centímetros cúbicos, litros y metros cúbicos">
  <rect x="0" y="0" width="760" height="112" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">CONVERSIÓN DE UNIDADES DE VOLUMEN Y CAPACIDAD (FACTOR 1.000 = 10³)</text>

  <g transform="translate(28,38)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <rect x="0" y="0" width="194" height="54" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
    <text x="97" y="25" font-size="12" font-weight="700" fill="#16382C">1 cm³ = 1 mL</text>
    <text x="97" y="42" font-size="9.2" fill="#3D3630">Un dado de 1 cm de arista</text>

    <line x1="202" y1="27" x2="244" y2="27" stroke="#A67C37" stroke-width="2"/>
    <polygon points="248,27 240,22 240,32" fill="#A67C37"/>
    <text x="223" y="19" font-size="9" font-weight="700" fill="#8C6528">× 1.000</text>

    <rect x="256" y="0" width="194" height="54" rx="7" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.2"/>
    <text x="353" y="25" font-size="12" font-weight="700" fill="#8C6528">1 dm³ = 1 Litro</text>
    <text x="353" y="42" font-size="9.2" fill="#3D3630">1.000 cm³ = 1.000 mL</text>

    <line x1="458" y1="27" x2="500" y2="27" stroke="#A67C37" stroke-width="2"/>
    <polygon points="504,27 496,22 496,32" fill="#A67C37"/>
    <text x="479" y="19" font-size="9" font-weight="700" fill="#8C6528">× 1.000</text>

    <rect x="512" y="0" width="192" height="54" rx="7" fill="#16382C"/>
    <text x="608" y="25" font-size="12" font-weight="700" fill="#FCFBF7">1 m³ = 1.000 L</text>
    <text x="608" y="42" font-size="9.2" fill="#E6DEC8">1.000.000 cm³ (10⁶)</text>
  </g>
</svg>`;

const VOL_CUERPOS_CHAPTER = {
  id: 'm1-geo-vol-cuerpos',
  axisId: 'm1-geometria',
  chapterNum: '04',
  volumeTitle: 'Tomo III · Eje de Geometría',
  unit: 'Cuerpos geométricos',
  title: 'Volumen de Cuerpos Geométricos',
  symbol: 'πr²h',
  subtitle: 'Capacidad y volumen, conversiones cm³ ↔ L ↔ m³, prismas rectos, cilindros, sólidos compuestos o inscritos y ley de escalamiento cúbico k → k³.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '50–65 min',
  demreWeight: 'Alto (3–5 preguntas en M1)',
  symbology: [
    { symbol: '$V$', reading: 'Volumen', meaning: 'Medida del espacio interior que ocupa un cuerpo tridimensional (en $\\text{cm}^3,\\; \\text{m}^3$ o litros).' },
    { symbol: '$A_{\\text{base}} \\cdot h$', reading: 'Área basal por altura', meaning: 'Fórmula unificada para el volumen de **todo prisma recto y cilindro**.' },
    { symbol: '$1\\text{ L} = 1.000\\text{ cm}^3$', reading: 'Equivalencia capacidad-volumen', meaning: 'Permite convertir envases, piscinas y estanques entre $\\text{cm}^3$, $\\text{mL}$, $\\text{L}$ y $\\text{m}^3$.' },
    { symbol: '$1\\text{ m}^3 = 1.000\\text{ L}$', reading: 'Metro cúbico a litros', meaning: 'Equivale también a $10^6\\text{ cm}^3$ (un cubo de $100\\text{ cm}$ por lado).' },
    { symbol: '$V_{\\text{hueco}} = V_{\\text{ext}} - V_{\\text{int}}$', reading: 'Volumen neto / residual', meaning: 'Usado en tuberías, paredes huecas y cilindros inscritos dentro de prismas.' },
    { symbol: '$V\' = k^3 \\cdot V$', reading: 'Escalamiento cúbico', meaning: 'Si todas las aristas crecen por $k$, el volumen se multiplica por **$k^3$**.' },
    { symbol: '$\\Delta V = A_{\\text{base}} \\cdot \\Delta h$', reading: 'Principio de desplazamiento', meaning: 'Al sumergir un objeto en agua, el volumen del objeto es igual al volumen de agua desplazado.' },
    { symbol: '$a = \\sqrt[3]{V}$', reading: 'Raíz cúbica', meaning: 'Permite despejar la arista de un cubo a partir de su volumen.' }
  ],
  objectives: [
    'Convertir con precisión entre **$\\text{cm}^3$, $\\text{mL}$, $\\text{L}$ y $\\text{m}^3$** sin caer en errores de potencias de $10$.',
    'Calcular el volumen de **cubos, paralelepípedos, prismas rectos y cilindros**, despejando altura, radio o arista.',
    'Resolver problemas de **cuerpos compuestos, recipientes parcialmente llenos y desplazamiento de agua**.',
    'Calcular el espacio libre entre un **cilindro inscrito y un prisma circunscrito**.',
    'Evaluar variaciones porcentuales del volumen al modificar largo, ancho, alto o radio.'
  ],
  sections: [
    {
      id: 'sec-4-1',
      num: '4.1',
      title: 'Concepto de volumen y conversión de unidades',
      summary: 'Cada salto entre unidades lineales equivale a un factor de 1.000 en volumen.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Mientras el área mide cuánta superficie cubre un cuerpo ($2$ dimensiones, exponente $2$), el **volumen** mide cuánto espacio **ocupa o puede contener** ($3$ dimensiones, exponente $3$). En la PAES M1 aparecen constantemente envases en $\\text{cm}^3$, bidones en litros y estanques en $\\text{m}^3$.'
        },
        {
          type: 'svg',
          caption: 'Figura 4.1 — Escalera de conversión entre cm³, litros y m³.',
          markup: CONVERSION_VOLUMEN_SVG
        }
      ]
    },
    {
      id: 'sec-4-2',
      num: '4.2',
      title: 'Cubo, paralelepípedo y prismas rectos',
      summary: 'Imagina apilar capas idénticas de área A base hasta alcanzar altura h.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 4.2 — Las cuatro familias tridimensionales del Temario PAES M1.',
          markup: VOLUMEN_CUERPOS_SVG
        },
        {
          type: 'formula',
          label: 'Fórmula universal de prismas y cilindros',
          text: '$$V = A_{\\text{base}} \\cdot h$$'
        }
      ]
    },
    {
      id: 'sec-4-3',
      num: '4.3',
      title: 'Cilindro recto: sensibilidad cuadrática del radio',
      summary: 'En V = πr²h, el radio está al cuadrado y la altura está elevada a 1.',
      blocks: [
        {
          type: 'paragraph',
          text: 'El volumen de un cilindro recto es $V = \\pi r^2 h$. Observa la enorme diferencia entre cambiar $r$ y cambiar $h$: si **duplicas la altura**, el volumen se **duplica** ($\\times 2$). Pero si **duplicas el radio**, el volumen se **cuadruplica** ($\\times 2^2 = 4$).'
        },
        {
          type: 'strategy',
          label: 'Despejar altura desde el volumen',
          text: 'Si un líquido de volumen $V$ se vierte en un estanque de base $A_{\\text{base}}$, el **nivel alcanzado** es simplemente $h = \\frac{V}{A_{\\text{base}}}$ (verifica siempre que $V$ y $A_{\\text{base}}$ estén en unidades compatibles).'
        }
      ]
    },
    {
      id: 'sec-4-4',
      num: '4.4',
      title: 'Cilindro inscrito en un prisma y cuerpos huecos',
      summary: 'Volumen restante = volumen exterior menos volumen interior.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando un cilindro se inscribe exactamente dentro de un prisma de base cuadrada de lado $a$ y altura $h$, el diámetro del cilindro coincide con $a$ ($r = \\frac{a}{2}$). El espacio libre entre ambos es $V_{\\text{prisma}} - V_{\\text{cilindro}} = a^2 h - \\pi (\\frac{a}{2})^2 h = a^2 h\\left(1 - \\frac{\\pi}{4}\\right)$. Por eso, el cilindro ocupa siempre **$\\frac{\\pi}{4} \\approx 78{,}5\\%$** del prisma.'
        }
      ]
    },
    {
      id: 'sec-4-5',
      num: '4.5',
      title: 'Variaciones porcentuales en las tres dimensiones',
      summary: 'Multiplica los tres factores decimales (largo · ancho · alto).',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 4.1 — Ejemplos de variación multiplicativa en volumen',
          headers: ['Cambio aplicado', 'Factor en volumen', 'Cambio porcentual'],
          rows: [
            ['Largo $+20\\%$, ancho $-20\\%$, alto igual', '$1{,}2 \\cdot 0{,}8 \\cdot 1 = 0{,}96$', 'Disminuye $4\\%$'],
            ['Todas las aristas $+10\\%$', '$(1{,}1)^3 = 1{,}331$', 'Aumenta $33{,}1\\%$'],
            ['Radio $+50\\%$, altura $-20\\%$', '$(1{,}5)^2 \\cdot 0{,}8 = 1{,}8$', 'Aumenta $80\\%$']
          ]
        }
      ]
    },
    {
      id: 'sec-4-6',
      num: '4.6',
      title: 'Principio de Arquímedes (desplazamiento) y trasvasije',
      summary: 'Un problema favorito del DEMRE: cambiar agua de un recipiente a otro.',
      blocks: [
        {
          type: 'property',
          label: 'Conservación del volumen al verter un líquido',
          text: 'Al pasar todo el líquido desde un envase $1$ a un envase $2$ sin derrames, se cumple $V_1 = V_2$. Si un objeto se sumerge por completo en un recipiente prismático o cilíndrico, el agua sube una altura $\\Delta h$ tal que: $$V_{\\text{objeto}} = A_{\\text{base recip}} \\cdot \\Delta h$$'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-geo4-1',
      code: 'E4.1',
      title: 'Capacidad en litros de un estanque rectangular',
      difficulty: 'Básico',
      statement: 'Un estanque rectangular mide $2\\text{ m}$ de largo, $1{,}5\\text{ m}$ de ancho y $0{,}8\\text{ m}$ de alto. ¿Cuántos litros de agua contiene cuando está lleno hasta el $75\\%$?',
      steps: [
        'Volumen total en $\\text{m}^3$: $V = 2 \\cdot 1{,}5 \\cdot 0{,}8 = 2{,}4\\text{ m}^3$.',
        'Convertimos a litros ($1\\text{ m}^3 = 1.000\\text{ L}$): $2{,}4 \\cdot 1.000 = 2.400\\text{ L}$.',
        'Calculamos el $75\\%$ ($\\frac{3}{4}$): $\\frac{3}{4} \\cdot 2.400 = 1.800\\text{ L}$.'
      ],
      answer: '$1.800\\text{ L}$',
      takeaway: 'Puedes multiplicar la altura por $0{,}75$ o el volumen final por $0{,}75$: dan el mismo resultado.'
    },
    {
      id: 'we-geo4-2',
      code: 'E4.2',
      title: 'Despejar la altura de un cilindro',
      difficulty: 'Básico',
      statement: 'Un cilindro recto tiene un volumen de $180\\pi\\text{ cm}^3$ y un diámetro de $12\\text{ cm}$. ¿Cuál es su altura?',
      steps: [
        'Radio: $r = \\frac{12}{2} = 6\\text{ cm}$.',
        'Planteamos $V = \\pi r^2 h$: $180\\pi = \\pi (6)^2 h = 36\\pi h$.',
        'Dividimos por $36\\pi$: $h = \\frac{180}{36} = 5\\text{ cm}$.'
      ],
      answer: '$5\\text{ cm}$',
      takeaway: 'Divide por $r^2$ ($36$), nunca por $d$ ni por $2r$.'
    },
    {
      id: 'we-geo4-3',
      code: 'E4.3',
      title: 'Prisma recto de base triangular',
      difficulty: 'Intermedio',
      statement: 'Una barra de chocolate tiene forma de prisma recto de $15\\text{ cm}$ de largo cuya base es un triángulo de base $4\\text{ cm}$ y altura $3\\text{ cm}$. ¿Cuál es su volumen?',
      steps: [
        'Área basal triangular: $A_{\\text{base}} = \\frac{4 \\cdot 3}{2} = 6\\text{ cm}^2$.',
        'Multiplicamos por el largo (altura del prisma): $V = 6 \\cdot 15 = 90\\text{ cm}^3$.'
      ],
      answer: '$90\\text{ cm}^3$',
      takeaway: 'Un prisma acostado sigue cumpliendo $V = A_{\\text{base}} \\cdot h$ (donde $h$ es el largo).'
    },
    {
      id: 'we-geo4-4',
      code: 'E4.4',
      title: 'Nivel de agua al sumergir una esfera o cubo',
      difficulty: 'Tipo PAES',
      statement: 'Un acuario rectangular de base $40\\text{ cm} \\times 25\\text{ cm}$ tiene agua. Se sumerge completamente un bloque cúbico de arista $10\\text{ cm}$ sin que rebalse. ¿Cuántos centímetros sube el nivel del agua?',
      steps: [
        'Volumen del bloque cúbico: $V_{\\text{cubo}} = 10^3 = 1.000\\text{ cm}^3$.',
        'Área de la base del acuario: $A_{\\text{base}} = 40 \\cdot 25 = 1.000\\text{ cm}^2$.',
        'Subida del nivel: $\\Delta h = \\frac{V_{\\text{cubo}}}{A_{\\text{base}}} = \\frac{1.000}{1.000} = 1\\text{ cm}$.'
      ],
      answer: 'Sube $1\\text{ cm}$',
      takeaway: 'No necesitas conocer la altura inicial del agua para calcular cuánto sube.'
    },
    {
      id: 'we-geo4-5',
      code: 'E4.5',
      title: 'Comparar dos cilindros enrollando la misma hoja',
      difficulty: 'Tipo PAES',
      statement: 'Una cartulina de $12\\text{ cm} \\times 8\\text{ cm}$ se enrolla formando un cilindro sin solape de dos modos: (A) altura $8\\text{ cm}$ y contorno $12\\text{ cm}$; (B) altura $12\\text{ cm}$ y contorno $8\\text{ cm}$. ¿Cuál tiene **mayor volumen** y en qué razón?',
      steps: [
        'Cilindro A: $2\\pi r_A = 12 \\implies r_A = \\frac{6}{\\pi}$. Volumen: $V_A = \\pi (\\frac{36}{\\pi^2})(8) = \\frac{288}{\\pi}$.',
        'Cilindro B: $2\\pi r_B = 8 \\implies r_B = \\frac{4}{\\pi}$. Volumen: $V_B = \\pi (\\frac{16}{\\pi^2})(12) = \\frac{192}{\\pi}$.',
        'Razón: $\\frac{V_A}{V_B} = \\frac{288}{192} = \\frac{3}{2}$ (el cilindro **más bajo y ancho** tiene $50\\%$ más volumen).'
      ],
      answer: 'Cilindro A, en razón $3 : 2$',
      takeaway: 'Como $r$ va al cuadrado, enrollar por el lado largo como base produce siempre mayor volumen.'
    }
  ],
  demreQuestionIds: ['M1-2027-43', 'M1-2027-44', 'M1-2027-45', 'M1-USS26-48'],
  traps: [
    {
      title: 'Confundir duplicar el radio con duplicar el volumen',
      wrong: 'Si el radio de un cilindro se duplica, su volumen se duplica.',
      right: 'El volumen se **cuadruplica** ($\\pi (2r)^2 h = 4\\pi r^2 h$).',
      explanation: 'En $V = \\pi r^2 h$, el radio aparece al cuadrado; solo la altura tiene efecto lineal.'
    },
    {
      title: 'Convertir m³ a cm³ multiplicando por 100 o 10.000',
      wrong: '$1\\text{ m}^3 = 10.000\\text{ cm}^3$.',
      right: '$1\\text{ m}^3 = 100^3\\text{ cm}^3 = 1.000.000\\text{ cm}^3 = 1.000\\text{ L}$.',
      explanation: 'Cada eje aporta un factor $100$: $100 \\cdot 100 \\cdot 100 = 10^6$.'
    },
    {
      title: 'Usar el diámetro en lugar del radio en πr²h',
      wrong: 'Cilindro de diámetro $10$ y altura $4$: $V = \\pi (10)^2 (4) = 400\\pi$.',
      right: 'Con $r = 5$: $V = \\pi (5)^2 (4) = 100\\pi$.',
      explanation: 'Reemplazar $d$ por $r$ multiplica el volumen por **$4$**.'
    },
    {
      title: 'No restar el grosor en recipientes huecos',
      wrong: 'Un cajón de $20 \\times 20 \\times 20$ con paredes de $1\\text{ cm}$ tiene capacidad $20^3$.',
      right: 'Las dimensiones interiores son $18 \\times 18$ (y $18$ o $19$ de alto si es sin tapa).',
      explanation: 'Cada par de paredes opuestas descuenta $2$ veces el espesor.'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Cubo y paralelepípedo recto',
      items: [
        { name: 'Volumen del cubo (arista $a$)', expr: '$V = a^3$', note: 'Arista $a = \\sqrt[3]{V}$.' },
        { name: 'Volumen paralelepípedo', expr: '$V = a \\cdot b \\cdot c$', note: 'Largo $\\times$ ancho $\\times$ alto.' },
        { name: 'Altura desde $V$ y base', expr: '$h = \\dfrac{V}{a \\cdot b}$', note: 'Mismas unidades.' },
        { name: 'Volumen con aristas en razón', expr: '$V = (pk)(qk)(rk) = pqr\\,k^3$', note: 'Útil para despejar $k$.' }
      ]
    },
    {
      groupTitle: '2. Prismas rectos',
      items: [
        { name: 'Fórmula universal', expr: '$V = A_{\\text{base}} \\cdot h$', note: 'Válida para cualquier base poligonal.' },
        { name: 'Prisma triangular', expr: '$V = \\dfrac{b_{\\text{tri}} \\cdot h_{\\text{tri}}}{2} \\cdot H$', note: '$H$: altura/largo del prisma.' },
        { name: 'Prisma triangular equilátero', expr: '$V = \\dfrac{a^2\\sqrt{3}}{4} \\cdot H$', note: 'Base equilátera de lado $a$.' },
        { name: 'Prisma trapezoidal', expr: '$V = \\dfrac{B + b}{2} \\cdot h_{\\text{trap}} \\cdot H$', note: 'Mediana por altura por largo.' },
        { name: 'Prisma hexagonal regular', expr: '$V = \\dfrac{3a^2\\sqrt{3}}{2} \\cdot H$', note: '6 triángulos equiláteros.' }
      ]
    },
    {
      groupTitle: '3. Cilindro recto',
      items: [
        { name: 'Volumen (desde radio $r$)', expr: '$V = \\pi r^2 h$', note: 'Base circular $\\pi r^2$ por $h$.' },
        { name: 'Volumen (desde diámetro $d$)', expr: '$V = \\dfrac{\\pi d^2 h}{4}$', note: 'Evita olvidar dividir por $2$.' },
        { name: 'Altura desde volumen', expr: '$h = \\dfrac{V}{\\pi r^2}$', note: 'Para llenado de estanques.' },
        { name: 'Radio desde volumen', expr: '$r = \\sqrt{\\dfrac{V}{\\pi h}}$', note: 'Solo raíz positiva.' }
      ]
    },
    {
      groupTitle: '4. Cilindro hueco y cuerpos inscritos',
      items: [
        { name: 'Tubería / cilindro hueco', expr: '$V = \\pi (R^2 - r^2) h$', note: '$R$ exterior, $r$ interior.' },
        { name: 'Cilindro en cubo (arista $a$)', expr: '$V_{\\text{cil}} = \\dfrac{\\pi a^3}{4}$', note: 'Ocupa $\\frac{\\pi}{4} \\approx 78{,}5\\%$.' },
        { name: 'Espacio libre (cubo − cilindro)', expr: '$V_{\\text{libre}} = a^3\\left(1 - \\dfrac{\\pi}{4}\\right)$', note: 'Aproximadamente $21{,}5\\%$.' },
        { name: 'Pared de prisma hueco', expr: '$V = (A_{\\text{ext}} - A_{\\text{int}}) \\cdot h$', note: 'Restar área de la boca.' }
      ]
    },
    {
      groupTitle: '5. Unidades de volumen y capacidad',
      items: [
        { name: 'Centímetro cúbico y mililitro', expr: '$1\\text{ cm}^3 = 1\\text{ mL}$', note: 'Exactamente iguales.' },
        { name: 'Litro y cm³', expr: '$1\\text{ L} = 1.000\\text{ cm}^3 = 1\\text{ dm}^3$', note: 'Factor $10^3$.' },
        { name: 'Metro cúbico y litros', expr: '$1\\text{ m}^3 = 1.000\\text{ L}$', note: 'Factor $10^3$.' },
        { name: 'Metro cúbico y cm³', expr: '$1\\text{ m}^3 = 1.000.000\\text{ cm}^3$', note: 'Factor $10^6$.' },
        { name: 'Fracción de capacidad', expr: '$V_{\\text{lleno}} = p \\cdot V_{\\text{total}}$', note: 'Porcentaje como decimal.' }
      ]
    },
    {
      groupTitle: '6. Desplazamiento y llenado temporal',
      items: [
        { name: 'Volumen desplazado', expr: '$V_{\\text{obj}} = A_{\\text{recip}} \\cdot \\Delta h$', note: 'Objeto totalmente sumergido.' },
        { name: 'Nivel tras verter líquido', expr: '$h_2 = \\dfrac{V_1}{A_{\\text{base 2}}}$', note: 'Conservación del volumen.' },
        { name: 'Tiempo de llenado (caudal $Q$)', expr: '$t = \\dfrac{V}{Q}$', note: 'Revisa unidades (L/min vs. m³).' },
        { name: 'Cantidad de envases', expr: '$n = \\dfrac{V_{\\text{total}}}{V_{\\text{envase}}}$', note: 'Redondea según pida el ítem.' }
      ]
    },
    {
      groupTitle: '7. Escalamiento cúbico y variaciones',
      items: [
        { name: 'Todas las dimensiones $\\times k$', expr: '$V\' = k^3 \\cdot V$', note: 'Duplicar arista $\\to 8V$.' },
        { name: 'Producto de factores independientes', expr: '$V\' = (f_a \\cdot f_b \\cdot f_c)\\,V$', note: 'En porcentajes: multiplicar factores.' },
        { name: 'Cilindro variando $r$ y $h$', expr: '$V\' = (f_r^2 \\cdot f_h)\\,V$', note: 'El radio influye al cuadrado.' },
        { name: 'Razón área vs. volumen', expr: '$A \\propto k^2,\\quad V \\propto k^3$', note: 'Clave en comparaciones DEMRE.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-geo4-1',
      prompt: '¿Cuántos litros caben en un cubo de arista $1\\text{ m}$?',
      options: [
        { id: 'A', text: '$10\\text{ L}$' },
        { id: 'B', text: '$100\\text{ L}$' },
        { id: 'C', text: '$1.000\\text{ L}$' },
        { id: 'D', text: '$10.000\\text{ L}$' }
      ],
      correct: 'C',
      explanation: '$V = 1\\text{ m}^3 = 1.000\\text{ L}$.'
    },
    {
      id: 'qc-geo4-2',
      prompt: 'Si el radio de un cilindro se **duplica** y su altura se mantiene igual, ¿qué ocurre con su volumen?',
      options: [
        { id: 'A', text: 'Se duplica' },
        { id: 'B', text: 'Se triplica' },
        { id: 'C', text: 'Se cuadruplica' },
        { id: 'D', text: 'Se multiplica por $8$' }
      ],
      correct: 'C',
      explanation: '$V\' = \\pi (2r)^2 h = 4\\pi r^2 h$ (se cuadruplica).'
    },
    {
      id: 'qc-geo4-3',
      prompt: 'Un prisma recto de altura $8\\text{ cm}$ tiene una base rectangular de $5\\text{ cm} \\times 3\\text{ cm}$. ¿Cuál es su volumen?',
      options: [
        { id: 'A', text: '$60\\text{ cm}^3$' },
        { id: 'B', text: '$120\\text{ cm}^3$' },
        { id: 'C', text: '$158\\text{ cm}^3$' },
        { id: 'D', text: '$240\\text{ cm}^3$' }
      ],
      correct: 'B',
      explanation: '$V = 5 \\cdot 3 \\cdot 8 = 120\\text{ cm}^3$.'
    }
  ],
  guideTheory: {
    objective: 'Calcular volúmenes y capacidades de cubos, paralelepípedos, prismas rectos y cilindros, convertir unidades cúbicas a litros y resolver problemas de cuerpos inscritos y variación porcentual.',
    intro: 'Todos los cuerpos estudiados en PAES M1 comparten una sola fórmula maestra: **$V = A_{\\text{base}} \\cdot h$**. Revisa siempre si te dan **radio o diámetro** y en qué unidad piden la respuesta.',
    sections: [
      {
        num: '0.1',
        title: 'Fórmula maestra y cuerpos principales',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**Cubo (arista $a$):** $V = a^3$.',
              '**Paralelepípedo:** $V = a \\cdot b \\cdot c$.',
              '**Prisma recto cualquiera:** $V = A_{\\text{base}} \\cdot h$.',
              '**Cilindro recto:** $V = \\pi r^2 h = \\frac{\\pi d^2 h}{4}$.'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 218 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cilindro recto con radio r y altura h">
          <rect width="218" height="118" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <path d="M 50 30 L 50 86 A 36 12 0 0 0 122 86 L 122 30 Z" fill="#EFEFEF" stroke="#111111" stroke-width="1.3"/>
          <ellipse cx="86" cy="30" rx="36" ry="12" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
          <line x1="86" y1="30" x2="122" y2="30" stroke="#111111" stroke-width="1.1"/>
          <circle cx="86" cy="30" r="2" fill="#111111"/>
          <g font-family="serif" font-size="10.5" font-style="italic" font-weight="700" fill="#111111">
            <text x="104" y="25" text-anchor="middle">r</text>
            <text x="130" y="61">h</text>
            <text x="176" y="54" text-anchor="middle" font-style="normal" font-family="sans-serif" font-size="9">Volumen</text>
            <text x="176" y="69" text-anchor="middle" font-style="normal">πr²h</text>
          </g>
        </svg>`,
        sideCaption: 'El radio va al cuadrado.'
      },
      {
        num: '0.2',
        title: 'Conversión de unidades y escalamiento cúbico',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Equivalencias esenciales para problemas de agua y estanques',
            headers: ['Equivalencia', 'Factor / Uso'],
            rows: [
              ['$1\\text{ cm}^3 = 1\\text{ mL}$', 'Envases pequeños y probetas'],
              ['$1\\text{ L} = 1.000\\text{ cm}^3$', 'Botellas y garrafas'],
              ['$1\\text{ m}^3 = 1.000\\text{ L} = 10^6\\text{ cm}^3$', 'Piscinas, estanques y camiones']
            ]
          },
          {
            type: 'boxed',
            formula: '$$V\' = k^3 \\cdot V$$',
            note: 'Si una caja aumenta sus aristas por $k$, su volumen crece por $k^3$.'
          }
        ]
      }
    ],
    criticalTips: [
      '**No uses el diámetro $d$ en $\\pi r^2 h$:** divide por $2$ primero para obtener $r$.',
      '**En desplazamiento de agua**, $\\Delta h = \\frac{V_{\\text{objeto}}}{A_{\\text{base recipiente}}}$.',
      '**En variaciones porcentuales de 3 dimensiones**, multiplica los tres factores decimales ($f_a \\cdot f_b \\cdot f_c$); nunca sumes porcentajes.'
    ]
  },
  guideExercises: [
    {
      id: 'g-geo4-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Un acuario con forma de paralelepípedo recto mide $50\\text{ cm}$ de largo, $30\\text{ cm}$ de ancho y $40\\text{ cm}$ de alto. Si se llena con agua hasta el $80\\%$ de su altura, ¿cuántos **litros** de agua contiene?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 136" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Acuario rectangular de 50 por 30 por 40 cm lleno al 80%">
        <rect width="218" height="136" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Contorno -->
        <polygon points="40,104 140,104 140,36 40,36" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <!-- Agua 80% -->
        <polygon points="40,104 140,104 140,50 40,50" fill="#DCDCDC" stroke="#111111" stroke-width="1"/>
        <polygon points="140,50 172,30 172,84 140,104" fill="#CFCFCF" stroke="#111111" stroke-width="1"/>
        <polygon points="140,36 172,16 172,30 140,50" fill="#FFFFFF" stroke="#111111" stroke-width="1.2"/>
        <polygon points="40,36 72,16 172,16 140,36" fill="none" stroke="#111111" stroke-width="1.2"/>
        <g font-family="sans-serif" font-size="8.8" font-weight="700" fill="#111111">
          <text x="90" y="119" text-anchor="middle">50 cm</text>
          <text x="164" y="100">30 cm</text>
          <text x="33" y="73" text-anchor="end">40 cm</text>
          <text x="90" y="80" text-anchor="middle" font-size="8.2">80% agua</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$40\\text{ L}$' },
        { id: 'B', text: '$48\\text{ L}$' },
        { id: 'C', text: '$60\\text{ L}$' },
        { id: 'D', text: '$480\\text{ L}$' }
      ],
      correct: 'B',
      hint: 'Calcula el volumen total en $\\text{cm}^3$, divide por $1.000$ para pasar a litros y multiplica por $0{,}8$.',
      answer: '$48\\text{ L}$',
      steps: [
        '**Paso 1: Calcular el volumen total en $\\text{cm}^3$.**\n$$V_{\\text{total}} = 50 \\cdot 30 \\cdot 40 = 60.000\\text{ cm}^3$$',
        '**Paso 2: Convertir a litros ($1\\text{ L} = 1.000\\text{ cm}^3$).**\n$$V_{\\text{total}} = \\frac{60.000}{1.000} = 60\\text{ L}$$',
        '**Paso 3: Calcular el $80\\%$.**\n$$V_{\\text{agua}} = 0{,}8 \\cdot 60 = 48\\text{ L}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Convertir las medidas a **decímetros** ($5 \\times 3 \\times 4 = 60\\text{ dm}^3 = 60\\text{ L}$) te ahorra todos los ceros.\n\n**Análisis de distractores:**\n• **Opción A ($40\\text{ L}$):** Calcula mal $0{,}8 \\cdot 60$.\n• **Opción C ($60\\text{ L}$):** Es la capacidad total ($100\\%$), sin aplicar el $80\\%$.\n• **Opción D ($480\\text{ L}$):** Divide por $100$ en vez de $1.000$ al convertir $\\text{cm}^3$ a litros.'
    },
    {
      id: 'g-geo4-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Un envase cilíndrico tiene diámetro $10\\text{ cm}$ y altura $14\\text{ cm}$. ¿Cuál es su volumen exacto en $\\text{cm}^3$?',
      options: [
        { id: 'A', text: '$140\\pi$' },
        { id: 'B', text: '$350\\pi$' },
        { id: 'C', text: '$700\\pi$' },
        { id: 'D', text: '$1.400\\pi$' }
      ],
      correct: 'B',
      hint: 'Primero calcula el radio $r = \\frac{10}{2} = 5\\text{ cm}$, luego $V = \\pi r^2 h$.',
      answer: '$350\\pi\\text{ cm}^3$',
      steps: [
        '**Paso 1: Obtener el radio.**\n$$r = \\frac{10}{2} = 5\\text{ cm}$$',
        '**Paso 2: Sustituir en $V = \\pi r^2 h$.**\n$$V = \\pi (5)^2 (14) = 25 \\cdot 14\\,\\pi = 350\\pi\\text{ cm}^3$$'
      ],
      demreTip: '**Estrategia DEMRE:** Para multiplicar $25 \\cdot 14$ mentalmente, usa $100 \\cdot \\frac{14}{4} = 25 \\cdot 14 = 350$.\n\n**Análisis de distractores:**\n• **Opción A ($140\\pi$):** Confunde volumen con el área lateral ($2\\pi r h = 140\\pi$).\n• **Opción C ($700\\pi$):** Duplica el resultado correcto.\n• **Opción D ($1.400\\pi$):** Usa el diámetro $10$ en lugar del radio $5$ ($100 \\cdot 14\\pi$).'
    },
    {
      id: 'g-geo4-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'La figura muestra un **cilindro inscrito** exactamente dentro de un prisma de base cuadrada de lado $8\\text{ cm}$ y altura $10\\text{ cm}$. ¿Cuál es el volumen del **espacio vacío** comprendido entre el prisma y el cilindro?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 210 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cilindro inscrito en un prisma de base cuadrada de lado 8 cm y altura 10 cm">
        <rect width="210" height="150" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Prisma base cuadrada -->
        <rect x="52" y="42" width="84" height="84" fill="#E6E6E6" stroke="#111111" stroke-width="1.3"/>
        <polygon points="52,42 80,22 164,22 136,42" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <polygon points="136,42 164,22 164,106 136,126" fill="#D5D5D5" stroke="#111111" stroke-width="1.3"/>
        <!-- Cilindro interior -->
        <ellipse cx="108" cy="32" rx="34" ry="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <line x1="74" y1="32" x2="74" y2="112" stroke="#555555" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="142" y1="32" x2="142" y2="112" stroke="#555555" stroke-width="1" stroke-dasharray="3 3"/>
        <g font-family="sans-serif" font-size="9" font-weight="700" fill="#111111">
          <text x="94" y="140" text-anchor="middle">8 cm</text>
          <text x="171" y="70">10 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$(640 - 640\\pi)\\text{ cm}^3$' },
        { id: 'B', text: '$(640 - 160\\pi)\\text{ cm}^3$' },
        { id: 'C', text: '$(640 - 80\\pi)\\text{ cm}^3$' },
        { id: 'D', text: '$(320 - 160\\pi)\\text{ cm}^3$' }
      ],
      correct: 'B',
      hint: 'El radio del cilindro es $r = \\frac{8}{2} = 4\\text{ cm}$. Resta $V_{\\text{prisma}} - V_{\\text{cilindro}}$.',
      answer: '$(640 - 160\\pi)\\text{ cm}^3$',
      steps: [
        '**Paso 1: Volumen del prisma de base cuadrada.**\n$$V_{\\text{prisma}} = 8 \\cdot 8 \\cdot 10 = 640\\text{ cm}^3$$',
        '**Paso 2: Volumen del cilindro inscrito ($r = 4\\text{ cm}$, $h = 10\\text{ cm}$).**\n$$V_{\\text{cilindro}} = \\pi (4)^2 (10) = 160\\pi\\text{ cm}^3$$',
        '**Paso 3: Restar.**\n$$V_{\\text{vacío}} = (640 - 160\\pi)\\text{ cm}^3$$'
      ],
      demreTip: '**Estrategia DEMRE:** Chequeo numérico rápido: $160\\pi \\approx 502{,}7$, así que $640 - 502{,}7 \\approx 137{,}3\\text{ cm}^3$ ($\\approx 21{,}5\\%$ del prisma). ¡Exacto!\n\n**Análisis de distractores:**\n• **Opción A:** Usa el diámetro $8$ como radio, dando un volumen negativo.\n• **Opción C:** Olvida multiplicar por $2$ en $r^2$ ($80\\pi$ es área lateral).\n• **Opción D:** Divide mal el volumen del prisma ($320$).'
    },
    {
      id: 'g-geo4-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'Se vierte completamente el contenido de una lata cilíndrica llena de radio $6\\text{ cm}$ y altura $10\\text{ cm}$ en un recipiente rectangular de base $12\\text{ cm} \\times 9\\text{ cm}$. Usando $\\pi \\approx 3$, ¿qué **altura** alcanza el líquido en el recipiente rectangular?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trasvasije de cilindro a recipiente rectangular">
        <rect width="430" height="124" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Cilindro izq -->
        <path d="M 62 34 L 62 94 A 34 10 0 0 0 130 94 L 130 34 Z" fill="#D5D5D5" stroke="#111111" stroke-width="1.3"/>
        <ellipse cx="96" cy="34" rx="34" ry="10" fill="#EAEAEA" stroke="#111111" stroke-width="1.3"/>
        <text x="96" y="114" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700">r = 6, h = 10</text>
        <!-- Flecha -->
        <line x1="168" y1="64" x2="238" y2="64" stroke="#111111" stroke-width="2"/>
        <polygon points="244,64 234,58 234,70" fill="#111111"/>
        <text x="203" y="54" text-anchor="middle" font-family="sans-serif" font-size="8.6">V₁ = V₂</text>
        <!-- Prisma der -->
        <rect x="278" y="34" width="90" height="62" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <rect x="278" y="58" width="90" height="38" fill="#D5D5D5" stroke="#111111" stroke-width="1"/>
        <text x="323" y="114" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700">12 × 9 cm · h₂ = ?</text>
      </svg>`,
      options: [
        { id: 'A', text: '$5\\text{ cm}$' },
        { id: 'B', text: '$8\\text{ cm}$' },
        { id: 'C', text: '$10\\text{ cm}$' },
        { id: 'D', text: '$12\\text{ cm}$' }
      ],
      correct: 'C',
      hint: 'Calcula $V_{\\text{cil}} = 3 \\cdot 6^2 \\cdot 10 = 1.080\\text{ cm}^3$ y divide por $12 \\cdot 9 = 108\\text{ cm}^2$.',
      answer: '$10\\text{ cm}$',
      steps: [
        '**Paso 1: Calcular el volumen del líquido ($\\pi \\approx 3$).**\n$$V_1 = 3 \\cdot 6^2 \\cdot 10 = 3 \\cdot 36 \\cdot 10 = 1.080\\text{ cm}^3$$',
        '**Paso 2: Calcular el área de la base del recipiente rectangular.**\n$$A_2 = 12 \\cdot 9 = 108\\text{ cm}^2$$',
        '**Paso 3: Despejar la altura $h_2$.**\n$$h_2 = \\frac{1.080}{108} = 10\\text{ cm}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Simplifica antes de multiplicar: $\\frac{3 \\cdot 36 \\cdot 10}{12 \\cdot 9} = \\frac{108 \\cdot 10}{108} = 10\\text{ cm}$ (¡sin cuentas grandes!).\n\n**Análisis de distractores:**\n• **Opción A ($5\\text{ cm}$):** Divide por $2$ erróneamente.\n• **Opción B ($8\\text{ cm}$):** Usa mal el área basal.\n• **Opción D ($12\\text{ cm}$):** Confunde el largo de la base ($12$) con la altura.'
    },
    {
      id: 'g-geo4-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para calcular el volumen de un estanque cilíndrico de diámetro $8\\text{ m}$ y altura $3\\text{ m}$, un estudiante escribe:\n\n**Paso 1:** Identifica $d = 8\\text{ m}$ y $h = 3\\text{ m}$.\n**Paso 2:** Calcula el radio $r = \\frac{8}{2} = 4\\text{ m}$.\n**Paso 3:** Sustituye en la fórmula: $V = \\pi \\cdot 4^2 \\cdot 3 = 48\\pi\\text{ m}^3$.\n**Paso 4:** Convierte a litros multiplicando por $100$: $48\\pi \\cdot 100 = 4.800\\pi\\text{ L}$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'D',
      hint: 'Revisa cuántos **litros** caben en $1\\text{ m}^3$.',
      answer: 'Paso 4',
      steps: [
        '**Paso 1 (Correcto):** $d = 8\\text{ m}$ y $h = 3\\text{ m}$.',
        '**Paso 2 (Correcto):** $r = 8/2 = 4\\text{ m}$.',
        '**Paso 3 (Correcto):** $V = \\pi (4)^2 (3) = 48\\pi\\text{ m}^3$.',
        '**Paso 4 (PRIMER ERROR):** $1\\text{ m}^3 = 1.000\\text{ L}$, **no** $100\\text{ L}$. El resultado correcto es $48.000\\pi\\text{ L}$.'
      ],
      demreTip: '**Estrategia DEMRE:** No olvides la regla visual: una caja de $1\\text{ m} \\times 1\\text{ m} \\times 1\\text{ m}$ guarda **mil** cajas de leche de $1\\text{ L}$.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Lectura exacta del enunciado.\n• **Opción B (Paso 2):** Radio bien calculado.\n• **Opción C (Paso 3):** Volumen en $\\text{m}^3$ exacto.'
    },
    {
      id: 'g-geo4-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'Una tubería cilíndrica hueca de hormigón mide $2\\text{ m}$ de largo, tiene un radio exterior de $50\\text{ cm}$ y un radio interior de $40\\text{ cm}$. ¿Cuál es el volumen de **hormigón** empleado?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 185 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sección transversal de tubería hueca con radios 50 y 40 cm">
        <rect width="185" height="148" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <circle cx="92" cy="68" r="50" fill="#CFCFCF" stroke="#111111" stroke-width="1.4"/>
        <circle cx="92" cy="68" r="36" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <line x1="92" y1="68" x2="142" y2="68" stroke="#111111" stroke-width="1.2"/>
        <line x1="92" y1="68" x2="92" y2="32" stroke="#111111" stroke-width="1.1"/>
        <circle cx="92" cy="68" r="2.2" fill="#111111"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
          <text x="117" y="63" text-anchor="middle">50 cm</text>
          <text x="86" y="50" text-anchor="end">40 cm</text>
          <text x="92" y="136" text-anchor="middle">Largo = 2 m = 200 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$0{,}018\\pi\\text{ m}^3$' },
        { id: 'B', text: '$0{,}18\\pi\\text{ m}^3$' },
        { id: 'C', text: '$0{,}50\\pi\\text{ m}^3$' },
        { id: 'D', text: '$1{,}8\\pi\\text{ m}^3$' }
      ],
      correct: 'B',
      hint: 'Pasa los radios a **metros** ($R = 0{,}5\\text{ m}$, $r = 0{,}4\\text{ m}$) y calcula $\\pi(R^2 - r^2) \\cdot h$.',
      answer: '$0{,}18\\pi\\text{ m}^3$',
      steps: [
        '**Paso 1: Unificar todo en metros.**\n$R = 0{,}5\\text{ m}$, $r = 0{,}4\\text{ m}$, $h = 2\\text{ m}$.',
        '**Paso 2: Calcular el área de la corona circular.**\n$$A = \\pi(0{,}5^2 - 0{,}4^2) = \\pi(0{,}25 - 0{,}16) = 0{,}09\\pi\\text{ m}^2$$',
        '**Paso 3: Multiplicar por el largo $2\\text{ m}$.**\n$$V = 0{,}09\\pi \\cdot 2 = 0{,}18\\pi\\text{ m}^3$$'
      ],
      demreTip: '**Estrategia DEMRE:** Pasar de centímetros a metros **al inicio** ($0{,}5$ y $0{,}4$) evita dividir por $1.000.000$ al final.\n\n**Análisis de distractores:**\n• **Opción A ($0{,}018\\pi$):** Error de una potencia de $10$ en la coma decimal.\n• **Opción C ($0{,}50\\pi$):** Calcula el cilindro exterior completo sin restar el hueco.\n• **Opción D ($1{,}8\\pi$):** Error de una potencia de $10$ hacia arriba.'
    },
    {
      id: 'g-geo4-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Un prisma recto de base triangular **equilátera** tiene arista basal $4\\text{ cm}$ y altura $10\\text{ cm}$. ¿Cuál es su volumen exacto?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 210 142" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prisma recto de base triangular equilátera de lado 4 cm y altura 10 cm">
        <rect width="210" height="142" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <polygon points="56,112 136,112 96,86" fill="#E4E4E4" stroke="#111111" stroke-width="1.2"/>
        <polygon points="56,42 136,42 96,16" fill="#F4F4F4" stroke="#111111" stroke-width="1.3"/>
        <line x1="56" y1="42" x2="56" y2="112" stroke="#111111" stroke-width="1.3"/>
        <line x1="136" y1="42" x2="136" y2="112" stroke="#111111" stroke-width="1.3"/>
        <line x1="96" y1="16" x2="96" y2="86" stroke="#666666" stroke-width="0.9" stroke-dasharray="3 3"/>
        <g font-family="sans-serif" font-size="8.8" font-weight="700" fill="#111111">
          <text x="96" y="128" text-anchor="middle">4 cm (equilátero)</text>
          <text x="144" y="80">10 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$20\\sqrt{3}\\text{ cm}^3$' },
        { id: 'B', text: '$40\\sqrt{3}\\text{ cm}^3$' },
        { id: 'C', text: '$80\\sqrt{3}\\text{ cm}^3$' },
        { id: 'D', text: '$160\\text{ cm}^3$' }
      ],
      correct: 'B',
      hint: 'Área de un triángulo equilátero de lado $4$: $\\frac{4^2\\sqrt{3}}{4} = 4\\sqrt{3}\\text{ cm}^2$.',
      answer: '$40\\sqrt{3}\\text{ cm}^3$',
      steps: [
        '**Paso 1: Calcular el área de la base equilátera.**\n$$A_{\\text{base}} = \\frac{4^2\\sqrt{3}}{4} = 4\\sqrt{3}\\text{ cm}^2$$',
        '**Paso 2: Multiplicar por la altura $h = 10\\text{ cm}$.**\n$$V = 4\\sqrt{3} \\cdot 10 = 40\\sqrt{3}\\text{ cm}^3$$'
      ],
      demreTip: '**Estrategia DEMRE:** Memorizar $A_{\\text{eq}} = \\frac{a^2\\sqrt{3}}{4}$ resuelve prismas triangulares y hexagonales en dos líneas.\n\n**Análisis de distractores:**\n• **Opción A ($20\\sqrt{3}$):** Divide por $2$ una vez de más.\n• **Opción C ($80\\sqrt{3}$):** Usa $h = 20$ o no divide por $4$ correctamente.\n• **Opción D ($160$):** Calcula $4^2 \\cdot 10$ como si la base fuera un cuadrado.'
    },
    {
      id: 'g-geo4-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'Un estanque cilíndrico vertical de área basal $0{,}5\\text{ m}^2$ se llena mediante una llave que entrega $25$ litros por minuto. Si está vacío y tiene una altura de $2\\text{ m}$, ¿cuántos **minutos** tardará en llenarse por completo?',
      options: [
        { id: 'A', text: '$20\\text{ min}$' },
        { id: 'B', text: '$30\\text{ min}$' },
        { id: 'C', text: '$40\\text{ min}$' },
        { id: 'D', text: '$50\\text{ min}$' }
      ],
      correct: 'C',
      hint: 'Volumen $= 0{,}5 \\cdot 2 = 1\\text{ m}^3 = 1.000\\text{ L}$. Divide por $25\\text{ L/min}$.',
      answer: '$40\\text{ min}$',
      steps: [
        '**Paso 1: Calcular el volumen del estanque en $\\text{m}^3$.**\n$$V = A_{\\text{base}} \\cdot h = 0{,}5 \\cdot 2 = 1\\text{ m}^3$$',
        '**Paso 2: Convertir a litros.**\n$$V = 1.000\\text{ L}$$',
        '**Paso 3: Dividir por el caudal.**\n$$t = \\frac{1.000}{25} = 40\\text{ min}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Con $25\\text{ L/min}$ se llenan $100\\text{ L}$ cada $4$ min, así que $1.000\\text{ L}$ tardan $10 \\cdot 4 = 40\\text{ min}$.\n\n**Análisis de distractores:**\n• **Opción A ($20$):** Divide por $50$ en vez de $25$ (usa $h = 1$).\n• **Opción B ($30$):** Error aritmético al convertir $\\text{m}^3$ a litros.\n• **Opción D ($50$):** Divide $1.000$ por $20$.'
    },
    {
      id: 'g-geo4-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'En un vaso cilíndrico de radio $5\\text{ cm}$ que contiene agua, se sumergen completamente $3$ cubos metálicos iguales de arista $a$. Si el nivel del agua sube exactamente $\\frac{24}{\\pi}\\text{ cm}$ sin rebalsar, ¿cuánto mide la arista $a$ de cada cubo?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 210 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vaso cilíndrico con tres cubos sumergidos y subida delta h">
        <rect width="210" height="148" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <path d="M 54 24 L 54 118 A 40 10 0 0 0 134 118 L 134 24" fill="none" stroke="#111111" stroke-width="1.4"/>
        <rect x="54" y="64" width="80" height="54" fill="#E4E4E4" stroke="none"/>
        <ellipse cx="94" cy="64" rx="40" ry="8" fill="#D2D2D2" stroke="#111111" stroke-width="1"/>
        <line x1="54" y1="86" x2="134" y2="86" stroke="#555555" stroke-width="1" stroke-dasharray="3 3"/>
        <!-- 3 cubitos al fondo -->
        <rect x="64" y="102" width="16" height="16" fill="#FFFFFF" stroke="#111111" stroke-width="1.2"/>
        <rect x="86" y="102" width="16" height="16" fill="#FFFFFF" stroke="#111111" stroke-width="1.2"/>
        <rect x="108" y="102" width="16" height="16" fill="#FFFFFF" stroke="#111111" stroke-width="1.2"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
          <text x="142" y="78">Δh</text>
          <text x="94" y="138" text-anchor="middle">r = 5 cm · 3 cubos</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$\\sqrt[3]{200}\\text{ cm}$' },
        { id: 'B', text: '$\\sqrt[3]{600}\\text{ cm}$' },
        { id: 'C', text: '$5\\text{ cm}$' },
        { id: 'D', text: '$4\\text{ cm}$' }
      ],
      correct: 'A',
      hint: 'El volumen desplazado es $3a^3 = \\pi (5)^2 \\cdot \\frac{24}{\\pi}$. ¡Se cancela $\\pi$!',
      answer: '$\\sqrt[3]{200}\\text{ cm}$',
      steps: [
        '**Paso 1: Igualar el volumen desplazado con los $3$ cubos.**\n$$3a^3 = \\pi \\cdot 5^2 \\cdot \\frac{24}{\\pi} = 25 \\cdot 24 = 600$$',
        '**Paso 2: Dividir por $3$ y extraer raíz cúbica.**\n$$a^3 = \\frac{600}{3} = 200 \\implies a = \\sqrt[3]{200}\\text{ cm}$$'
      ],
      demreTip: '**Estrategia DEMRE:** No aproximes $\\pi$: cuando aparece en un cociente como $\\frac{24}{\\pi}$, casi siempre se **cancela exactamente** con el $\\pi$ de la fórmula del cilindro.\n\n**Análisis de distractores:**\n• **Opción B ($\\sqrt[3]{600}$):** Olvida dividir por los $3$ cubos.\n• **Opción C ($5\\text{ cm}$):** Da $5^3 = 125 \\neq 200$.\n• **Opción D ($4\\text{ cm}$):** Da $4^3 = 64 \\neq 200$.'
    },
    {
      id: 'g-geo4-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Un prisma rectangular tiene largo $a$, ancho $b$ y alto $c$. Si el largo **aumenta un $25\\%$**, el ancho **disminuye un $20\\%$** y la altura **aumenta un $10\\%$**, ¿cómo varía el volumen final respecto del inicial?',
      options: [
        { id: 'A', text: 'Aumenta un $15\\%$' },
        { id: 'B', text: 'Aumenta un $10\\%$' },
        { id: 'C', text: 'Se mantiene igual' },
        { id: 'D', text: 'Disminuye un $5\\%$' }
      ],
      correct: 'B',
      hint: 'Multiplica los tres factores: $1{,}25 \\cdot 0{,}8 \\cdot 1{,}1$. ¡Nota que $\\frac{5}{4} \\cdot \\frac{4}{5} = 1$!',
      answer: 'Aumenta un $10\\%$',
      steps: [
        '**Paso 1: Convertir cada porcentaje a fracción o decimal.**\n• $+25\\% \\to \\frac{5}{4} = 1{,}25$.\n• $-20\\% \\to \\frac{4}{5} = 0{,}8$.\n• $+10\\% \\to 1{,}1$.',
        '**Paso 2: Multiplicar los tres factores.**\n$$f = \\frac{5}{4} \\cdot \\frac{4}{5} \\cdot 1{,}1 = 1 \\cdot 1{,}1 = 1{,}10$$\nPor lo tanto, el volumen final es $110\\%$, es decir, **aumenta exactamente un $10\\%$**.'
      ],
      demreTip: '**Estrategia DEMRE:** Pasar porcentajes a fracciones te regala cancelaciones instantáneas: $+25\\%$ y $-20\\%$ se anulan mutuamente ($\\frac{5}{4} \\cdot \\frac{4}{5} = 1$).\n\n**Análisis de distractores:**\n• **Opción A ($+15\\%$):** Suma linealmente $+25 - 20 + 10 = +15\\%$.\n• **Opción C (igual):** Olvida el $+10\\%$ de la altura.\n• **Opción D ($-5\\%$):** Error de signo al multiplicar $1{,}25 \\cdot 0{,}8$.'
    },
    {
      id: 'g-geo4-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'De un bloque rectangular macizo de madera de $12 \\times 8 \\times 6\\text{ cm}$ se extrae un agujero cilíndrico pasante de diámetro $4\\text{ cm}$ que atraviesa perpendicularmente la cara de $12 \\times 8\\text{ cm}$ (es decir, longitud del agujero $= 6\\text{ cm}$). ¿Cuál es el volumen de madera restante?',
      options: [
        { id: 'A', text: '$(576 - 24\\pi)\\text{ cm}^3$' },
        { id: 'B', text: '$(576 - 96\\pi)\\text{ cm}^3$' },
        { id: 'C', text: '$(576 - 48\\pi)\\text{ cm}^3$' },
        { id: 'D', text: '$(480 - 24\\pi)\\text{ cm}^3$' }
      ],
      correct: 'A',
      hint: 'Radio del agujero $= 2\\text{ cm}$, altura del agujero $= 6\\text{ cm}$. Resta $V_{\\text{bloque}} - V_{\\text{agujero}}$.',
      answer: '$(576 - 24\\pi)\\text{ cm}^3$',
      steps: [
        '**Paso 1: Volumen del bloque completo.**\n$$V_{\\text{bloque}} = 12 \\cdot 8 \\cdot 6 = 576\\text{ cm}^3$$',
        '**Paso 2: Volumen del cilindro extraído ($r = 2\\text{ cm}$, $h = 6\\text{ cm}$).**\n$$V_{\\text{agujero}} = \\pi (2)^2 (6) = 24\\pi\\text{ cm}^3$$',
        '**Paso 3: Restar.**\n$$V_{\\text{restante}} = (576 - 24\\pi)\\text{ cm}^3$$'
      ],
      demreTip: '**Estrategia DEMRE:** Identifica siempre **qué altura atraviesa** el agujero: si entra por la cara $12 \\times 8$, la longitud del túnel es la tercera dimensión ($6\\text{ cm}$).\n\n**Análisis de distractores:**\n• **Opción B ($576 - 96\\pi$):** Usa el diámetro $4$ en vez del radio $2$ ($16 \\cdot 6\\pi$).\n• **Opción C ($576 - 48\\pi$):** Usa $h = 12$ en lugar de $h = 6$.\n• **Opción D ($480 - 24\\pi$):** Error al calcular $12 \\cdot 8 \\cdot 6$.'
    },
    {
      id: 'g-geo4-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'Se construyen dos cajas cúbicas: la caja $A$ tiene arista $a$ y la caja $B$ tiene un área superficial **$4$ veces mayor** que la de $A$. ¿Cuántas veces mayor es el **volumen** de la caja $B$ respecto de la caja $A$?',
      options: [
        { id: 'A', text: '$4$ veces' },
        { id: 'B', text: '$6$ veces' },
        { id: 'C', text: '$8$ veces' },
        { id: 'D', text: '$16$ veces' }
      ],
      correct: 'C',
      hint: 'Primero obtén la razón lineal $k = \\sqrt{4} = 2$; luego elévate al cubo: $k^3 = 2^3 = 8$.',
      answer: '$8$ veces',
      steps: [
        '**Paso 1: Obtener el factor de escala lineal $k$ desde el área.**\n$$\\frac{A_B}{A_A} = k^2 = 4 \\implies k = \\sqrt{4} = 2$$',
        '**Paso 2: Calcular la razón de volúmenes ($k^3$).**\n$$\\frac{V_B}{V_A} = k^3 = 2^3 = 8$$',
        '**Paso 3: Comprobar con $a = 1$.**\nCaja A: $A = 6,\\; V = 1$. Caja B ($a = 2$): $A = 24$ ($4\\times$), $V = 8$ ($8\\times$).'
      ],
      demreTip: '**Estrategia DEMRE:** Ruta obligatoria entre área y volumen: **siempre pasa por la longitud $k$** ($A \\xrightarrow{\\sqrt{\\;}} k \\xrightarrow{(\\;)^3} V$).\n\n**Análisis de distractores:**\n• **Opción A ($4$ veces):** Asume que volumen escala igual que área.\n• **Opción B ($6$ veces):** Multiplica $2 \\cdot 3$ en lugar de elevar $2^3$.\n• **Opción D ($16$ veces):** Eleva $4^2 = 16$ sin sacar primero la raíz cuadrada.'
    }
  ]
};

export default VOL_CUERPOS_CHAPTER;
