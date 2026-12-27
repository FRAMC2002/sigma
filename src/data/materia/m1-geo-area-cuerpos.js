/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo III: Geometría
 * Capítulo 03: Área de Cuerpos Geométricos
 */

const REDES_CUERPOS_SVG = `
<svg viewBox="0 0 760 172" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cuerpo 3D y red desplegada de cubo, paralelepípedo y cilindro">
  <rect x="0" y="0" width="760" height="172" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">DE 3D A 2D: LA RED GEOMÉTRICA REVELA EL ÁREA TOTAL EXACTA</text>

  <g transform="translate(26,40)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <!-- 1. Cubo -->
    <rect x="0" y="0" width="222" height="116" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
    <text x="111" y="18" font-size="10.2" font-weight="700" fill="#16382C">Cubo (arista a) · 6 caras iguales</text>
    <!-- Red en cruz -->
    <g fill="#EDF4F0" stroke="#16382C" stroke-width="1.1">
      <rect x="44" y="28" width="20" height="20"/>
      <rect x="24" y="48" width="20" height="20"/>
      <rect x="44" y="48" width="20" height="20"/>
      <rect x="64" y="48" width="20" height="20"/>
      <rect x="84" y="48" width="20" height="20"/>
      <rect x="44" y="68" width="20" height="20"/>
    </g>
    <text x="160" y="54" font-size="10.2" font-weight="700" fill="#16382C">A total = 6a²</text>
    <text x="160" y="70" font-size="9.1" fill="#5D554B">Sin tapa: 5a²</text>
    <text x="160" y="84" font-size="9.1" fill="#5D554B">Lateral: 4a²</text>

    <!-- 2. Paralelepípedo -->
    <g transform="translate(243,0)">
      <rect x="0" y="0" width="222" height="116" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <text x="111" y="18" font-size="10.2" font-weight="700" fill="#8C6528">Paralelepípedo (a × b × c)</text>
      <!-- Sólido 3D pequeño -->
      <polygon points="24,84 72,84 72,48 24,48" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.2"/>
      <polygon points="24,48 42,36 90,36 72,48" fill="#F2E7D0" stroke="#A67C37" stroke-width="1.2"/>
      <polygon points="72,48 90,36 90,72 72,84" fill="#E8D7B2" stroke="#A67C37" stroke-width="1.2"/>
      <text x="48" y="96" font-size="8.6" fill="#3D3630">a</text>
      <text x="86" y="88" font-size="8.6" fill="#3D3630">b</text>
      <text x="16" y="68" font-size="8.6" fill="#3D3630">c</text>
      <text x="156" y="54" font-size="9.8" font-weight="700" fill="#8C6528">2(ab + ac + bc)</text>
      <text x="156" y="72" font-size="8.7" fill="#5D554B">3 pares de caras</text>
      <text x="156" y="85" font-size="8.7" fill="#5D554B">rectangulares</text>
    </g>

    <!-- 3. Cilindro -->
    <g transform="translate(486,0)">
      <rect x="0" y="0" width="222" height="116" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <text x="111" y="18" font-size="10.2" font-weight="700" fill="#7D2638">Cilindro recto (radio r, altura h)</text>
      <!-- Red: rectángulo manto + 2 círculos -->
      <rect x="22" y="46" width="84" height="36" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.3"/>
      <circle cx="64" cy="34" r="12" fill="#FFFFFF" stroke="#7D2638" stroke-width="1.2"/>
      <circle cx="64" cy="94" r="12" fill="#FFFFFF" stroke="#7D2638" stroke-width="1.2"/>
      <text x="64" y="67" font-size="8.5" font-weight="700" fill="#7D2638">2πr × h</text>
      <text x="164" y="54" font-size="9.8" font-weight="700" fill="#7D2638">2πr² + 2πrh</text>
      <text x="164" y="70" font-size="8.7" fill="#5D554B">Factorizada:</text>
      <text x="164" y="84" font-size="9" font-weight="600" fill="#3D3630">2πr(r + h)</text>
    </g>
  </g>
</svg>`;

const PRISMA_RECTO_SVG = `
<svg viewBox="0 0 760 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fórmula universal para el área de cualquier prisma recto">
  <rect x="0" y="0" width="760" height="120" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">FÓRMULA UNIVERSAL PARA TODO PRISMA RECTO (TRIANGULAR, CUADRANGULAR, HEXAGONAL…)</text>

  <g transform="translate(28,38)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <rect x="0" y="0" width="214" height="62" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
    <text x="107" y="26" font-size="10.2" font-weight="700" fill="#16382C">ÁREA LATERAL</text>
    <text x="107" y="45" font-size="11" font-weight="700" fill="#3D3630">P base × altura (h)</text>

    <text x="234" y="37" font-size="18" font-weight="700" fill="#A67C37">+</text>

    <rect x="254" y="0" width="214" height="62" rx="7" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.2"/>
    <text x="361" y="26" font-size="10.2" font-weight="700" fill="#8C6528">DOS BASES</text>
    <text x="361" y="45" font-size="11" font-weight="700" fill="#3D3630">2 × Área base</text>

    <text x="488" y="37" font-size="18" font-weight="700" fill="#16382C">=</text>

    <rect x="508" y="0" width="196" height="62" rx="7" fill="#16382C"/>
    <text x="606" y="26" font-size="10.2" font-weight="700" fill="#FCFBF7">ÁREA TOTAL</text>
    <text x="606" y="45" font-size="10.5" font-weight="600" fill="#E6DEC8">Si falta tapa: + 1 base</text>
  </g>
</svg>`;

const AREA_CUERPOS_CHAPTER = {
  id: 'm1-geo-area-cuerpos',
  axisId: 'm1-geometria',
  chapterNum: '03',
  volumeTitle: 'Tomo III · Eje de Geometría',
  unit: 'Cuerpos geométricos',
  title: 'Área de Cuerpos Geométricos',
  symbol: '6a²',
  subtitle: 'Redes desplegadas, área total y lateral de cubos, paralelepípedos, prismas rectos y cilindros, cajas sin tapa, cuerpos compuestos y efecto del escalamiento k².',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '50–65 min',
  demreWeight: 'Medio–Alto (2–4 preguntas en M1)',
  symbology: [
    { symbol: '$A_{\\text{total}}$', reading: 'Área total (superficie total)', meaning: 'Suma de las áreas de **todas las caras exteriores** (bases + caras laterales).' },
    { symbol: '$A_{\\text{lat}}$', reading: 'Área lateral (manto)', meaning: 'Suma de las áreas de las caras laterales, **sin incluir las tapas** (bases).' },
    { symbol: '$A_{\\text{base}}$', reading: 'Área basal', meaning: 'Área de **una sola** cara basal del prisma o cilindro.' },
    { symbol: '$P_{\\text{base}}$', reading: 'Perímetro basal', meaning: 'Perímetro de la base; al multiplicarlo por $h$ entrega el área lateral de cualquier prisma recto.' },
    { symbol: '$a$', reading: 'Arista del cubo', meaning: 'Longitud de cada una de las $12$ aristas congruentes de un cubo.' },
    { symbol: '$h$', reading: 'Altura del cuerpo', meaning: 'Distancia perpendicular entre ambas bases paralelas.' },
    { symbol: '$2\\pi r h$', reading: 'Manto del cilindro', meaning: 'Área del rectángulo que se forma al desenrollar la superficie lateral de un cilindro.' },
    { symbol: '$V = a^3$', reading: 'Relación con volumen (cubo)', meaning: 'Permite hallar la arista $a = \\sqrt[3]{V}$ cuando entregan el volumen y piden el área.' }
  ],
  objectives: [
    'Visualizar y desplegar **redes geométricas** de cubos, prismas rectos y cilindros para contar con exactitud sus caras.',
    'Calcular área total, lateral y **sin tapa** de cubos, paralelepípedos y cilindros rectos.',
    'Aplicar la fórmula universal **$A_{\\text{total}} = 2A_{\\text{base}} + P_{\\text{base}} \\cdot h$** a prismas de base triangular o trapezoidal.',
    'Resolver problemas de **embalaje, pintura, etiquetas cilíndricas y cuerpos compuestos** descontando caras ocultas.',
    'Determinar cómo varía la superficie total ($\\times k^2$) al escalar todas las dimensiones de un cuerpo.'
  ],
  sections: [
    {
      id: 'sec-3-1',
      num: '3.1',
      title: '¿Qué es el área superficial? Redes geométricas (3D → 2D)',
      summary: 'El área de un cuerpo se calcula sumando todas las figuras planas de su red desplegada.',
      blocks: [
        {
          type: 'paragraph',
          text: 'El **área superficial** de un cuerpo geométrico equivale exactamente a la cantidad de papel necesaria para **forrarlo sin superposiciones ni sobrantes**. Por eso, si despliegas un sólido sobre la mesa obtienes su **red geométrica** plana.'
        },
        {
          type: 'svg',
          caption: 'Figura 3.1 — Redes desplegadas y fórmulas de área para cubo, paralelepípedo y cilindro.',
          markup: REDES_CUERPOS_SVG
        }
      ]
    },
    {
      id: 'sec-3-2',
      num: '3.2',
      title: 'Cubo y paralelepípedo recto (con y sin tapa)',
      summary: 'Cuenta siempre cuántas caras realmente se pintan, se forran o se restauran.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 3.1 — Casos frecuentes de cubos y cajas rectangulares (largo a, ancho b, alto c)',
          headers: ['Situación', 'Cubo (arista $a$)', 'Paralelepípedo ($a \\times b \\times c$)'],
          rows: [
            ['**Caja cerrada (6 caras)**', '$6a^2$', '$2(ab + ac + bc)$'],
            ['**Sin tapa / piscina (5 caras)**', '$5a^2$', '$ab + 2(ac + bc)$'],
            ['**Solo paredes (4 caras)**', '$4a^2$', '$2(ac + bc)$']
          ]
        },
        {
          type: 'strategy',
          label: 'Truco para no equivocarte en cajas sin tapa',
          text: 'Pregúntate siempre: **¿cuál cara falta?** Si la piscina es de base $a \\times b$ y profundidad $c$, falta **una** cara $a \\cdot b$, nunca una lateral.'
        }
      ]
    },
    {
      id: 'sec-3-3',
      num: '3.3',
      title: 'Fórmula universal para prismas rectos',
      summary: 'Funciona igual para base triangular, pentagonal, hexagonal o trapezoidal.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 3.2 — Esquema general para calcular la superficie total de cualquier prisma recto.',
          markup: PRISMA_RECTO_SVG
        },
        {
          type: 'paragraph',
          text: 'Para un **prisma recto de base triangular**, recuerda que el área lateral no es $3a h$ salvo que la base sea equilátera: siempre debes sumar los **tres lados reales** de la base ($P_{\\text{base}}$) y multiplicar por la altura $h$ del prisma.'
        }
      ]
    },
    {
      id: 'sec-3-4',
      num: '3.4',
      title: 'Cilindro recto: tapas circulares y manto rectangular',
      summary: 'La etiqueta de una lata es simplemente un rectángulo de base 2πr y altura h.',
      blocks: [
        {
          type: 'formula',
          label: 'Áreas del cilindro recto de radio r y altura h',
          text: '$$A_{\\text{lat}} = 2\\pi r h, \\qquad A_{\\text{total}} = 2\\pi r^2 + 2\\pi r h = 2\\pi r(r + h)$$'
        },
        {
          type: 'list',
          items: [
            '**Etiqueta o tubo abierto por ambos extremos:** solo manto $A = 2\\pi r h$.',
            '**Vaso o depósito abierto arriba (1 tapa):** $A = \\pi r^2 + 2\\pi r h$.',
            '**Lata completamente cerrada (2 tapas):** $A = 2\\pi r^2 + 2\\pi r h$.'
          ]
        }
      ]
    },
    {
      id: 'sec-3-5',
      num: '3.5',
      title: 'Cuerpos compuestos: caras ocultas y cortes',
      summary: 'Al pegar dos sólidos desaparecen dos caras de contacto; al hacer un corte aparecen dos nuevas.',
      blocks: [
        {
          type: 'property',
          label: 'Regla de caras pegadas',
          text: 'Cuando dos cuerpos se unen por una cara común de área $S$, el área total del nuevo sólido es: $$A_{\\text{compuesto}} = A_1 + A_2 - 2S$$ Porque esa superficie queda **oculta en ambos cuerpos**.'
        },
        {
          type: 'paragraph',
          text: 'Por ejemplo, si pegas dos cubos de arista $a$ cara con cara, no queda $6a^2 + 6a^2 = 12a^2$, sino $12a^2 - 2a^2 = 10a^2$.'
        }
      ]
    },
    {
      id: 'sec-3-6',
      num: '3.6',
      title: 'Escalamiento superficial en 3D y costos de pintura',
      summary: 'Por qué duplicar las aristas de un tanque requiere 4 veces más pintura.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Si todas las dimensiones lineales de un cuerpo se multiplican por un factor $k$, su **área superficial** se multiplica por **$k^2$** (mientras que su volumen crece por $k^3$). En problemas de pintura, divide el área a pintar por el **rendimiento** ($\\text{m}^2$ por litro) y **redondea siempre hacia arriba** si piden tarros enteros.'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-geo3-1',
      code: 'E3.1',
      title: 'Piscina rectangular sin tapa',
      difficulty: 'Básico',
      statement: 'Se desea pintar el interior (fondo y $4$ paredes) de una piscina rectangular de $8\\text{ m}$ de largo, $5\\text{ m}$ de ancho y $2\\text{ m}$ de profundidad. ¿Cuántos $\\text{m}^2$ se deben pintar?',
      steps: [
        'Fondo (base): $8 \\cdot 5 = 40\\text{ m}^2$.',
        'Paredes largas ($2$): $2 \\cdot (8 \\cdot 2) = 32\\text{ m}^2$.',
        'Paredes cortas ($2$): $2 \\cdot (5 \\cdot 2) = 20\\text{ m}^2$.',
        'Total: $40 + 32 + 20 = 92\\text{ m}^2$.'
      ],
      answer: '$92\\text{ m}^2$',
      takeaway: 'En una piscina solo hay **una** base ($8 \\cdot 5$), nunca dos.'
    },
    {
      id: 'we-geo3-2',
      code: 'E3.2',
      title: 'Lata cilíndrica y etiqueta lateral',
      difficulty: 'Básico',
      statement: 'Una conserva cilíndrica cerrada tiene diámetro $8\\text{ cm}$ y altura $10\\text{ cm}$. Calcula el área de su etiqueta (manto) y el área total de hojalata.',
      steps: [
        'El radio es $r = \\frac{8}{2} = 4\\text{ cm}$.',
        'Área lateral (etiqueta): $A_{\\text{lat}} = 2\\pi (4)(10) = 80\\pi\\text{ cm}^2$.',
        'Dos tapas circulares: $2\\pi (4)^2 = 32\\pi\\text{ cm}^2$.',
        'Área total: $80\\pi + 32\\pi = 112\\pi\\text{ cm}^2$.'
      ],
      answer: 'Etiqueta $= 80\\pi\\text{ cm}^2$; Total $= 112\\pi\\text{ cm}^2$',
      takeaway: 'Divide el diámetro por $2$ antes de usar $2\\pi r h$ o $2\\pi r^2$.'
    },
    {
      id: 'we-geo3-3',
      code: 'E3.3',
      title: 'Área total de un prisma de base triangular rectángulo',
      difficulty: 'Intermedio',
      statement: 'Un prisma recto de altura $10\\text{ cm}$ tiene como base un triángulo rectángulo de catetos $3\\text{ cm}$ y $4\\text{ cm}$. Determina su área total.',
      steps: [
        'Hipotenusa de la base: $c = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$.',
        'Perímetro basal: $P_{\\text{base}} = 3 + 4 + 5 = 12\\text{ cm}$.',
        'Área lateral: $12 \\cdot 10 = 120\\text{ cm}^2$.',
        'Dos bases triangulares: $2 \\cdot \\frac{3 \\cdot 4}{2} = 12\\text{ cm}^2$. Total: $132\\text{ cm}^2$.'
      ],
      answer: '$132\\text{ cm}^2$',
      takeaway: 'Fórmula universal $A = 2A_{\\text{base}} + P_{\\text{base}} \\cdot h$ evita olvidar la cara sobre la hipotenusa.'
    },
    {
      id: 'we-geo3-4',
      code: 'E3.4',
      title: 'Encontrar el área de un cubo a partir de su diagonal',
      difficulty: 'Tipo PAES',
      statement: 'La diagonal de **una cara** de un cubo mide $6\\sqrt{2}\\text{ cm}$. ¿Cuál es el área total del cubo?',
      steps: [
        'En un cuadrado de lado $a$, la diagonal es $d = a\\sqrt{2}$.',
        'Comparando: $a\\sqrt{2} = 6\\sqrt{2} \\implies a = 6\\text{ cm}$.',
        'Área total: $6a^2 = 6 \\cdot 6^2 = 6 \\cdot 36 = 216\\text{ cm}^2$.'
      ],
      answer: '$216\\text{ cm}^2$',
      takeaway: 'Lee con cuidado si te dan la diagonal de **una cara** ($a\\sqrt{2}$) o la diagonal **del cubo** ($a\\sqrt{3}$).'
    },
    {
      id: 'we-geo3-5',
      code: 'E3.5',
      title: 'Cuerpo formado al cortar un cubo por la mitad',
      difficulty: 'Tipo PAES',
      statement: 'Un cubo de arista $10\\text{ cm}$ (área total $600\\text{ cm}^2$) se corta con un plano paralelo a una cara, obteniéndose dos paralelepípedos iguales. ¿Cuánto vale la **suma** de las áreas totales de ambas mitades?',
      steps: [
        'Cada corte plano transversal crea exactamente **$2$ caras nuevas**, cada una de área $10 \\cdot 10 = 100\\text{ cm}^2$.',
        'Área agregada por el corte: $2 \\cdot 100 = 200\\text{ cm}^2$.',
        'Suma de áreas totales: $600 + 200 = 800\\text{ cm}^2$.'
      ],
      answer: '$800\\text{ cm}^2$',
      takeaway: 'Cortar un sólido siempre **aumenta** la superficie total al exponer dos caras interiores nuevas.'
    }
  ],
  demreQuestionIds: ['M1-2026-47', 'M1-REG26-47', 'M1-REG26-48', 'M1-USS26-51'],
  traps: [
    {
      title: 'Contar 6 caras cuando la caja no tiene tapa',
      wrong: 'Caja abierta de arista $5$: $A = 6 \\cdot 25 = 150$.',
      right: 'Caja sin tapa tiene $5$ caras: $A = 5 \\cdot 25 = 125$.',
      explanation: 'Palabras como «sin tapa», «piscina», «estanque abierto» o «macetero» eliminan la base superior.'
    },
    {
      title: 'Olvidar el factor 2 en la fórmula de las tapas o caras opuestas',
      wrong: 'Cilindro cerrado: $A = \\pi r^2 + 2\\pi r h$.',
      right: 'Cilindro cerrado tiene **dos** tapas: $A = 2\\pi r^2 + 2\\pi r h$.',
      explanation: 'Revisa siempre si el enunciado describe un tubo ($0$ tapas), vaso ($1$ tapa) o lata ($2$ tapas).'
    },
    {
      title: 'Confundir el área de la red con el volumen',
      wrong: 'Un cubo de área $96\\text{ cm}^2$ tiene volumen $96\\text{ cm}^3$.',
      right: '$6a^2 = 96 \\implies a^2 = 16 \\implies a = 4\\text{ cm} \\implies V = 4^3 = 64\\text{ cm}^3$.',
      explanation: 'Área se mide en $\\text{cm}^2$ (superficie exterior) y volumen en $\\text{cm}^3$ (capacidad interior).'
    },
    {
      title: 'Sumar las caras ocultas al pegar dos cuerpos',
      wrong: 'Dos cubos de arista $3$ pegados tienen área $2 \\cdot 54 = 108$.',
      right: 'Al pegar dos caras se pierden $2 \\cdot 9 = 18$: $A = 108 - 18 = 90$.',
      explanation: 'Cada unión oculta una cara del primer sólido **y** una del segundo.'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Cubo (hexaedro regular, arista a)',
      items: [
        { name: 'Área de una cara', expr: '$A_c = a^2$', note: 'Cuadrado congruente.' },
        { name: 'Área lateral (4 caras)', expr: '$A_{\\text{lat}} = 4a^2$', note: 'Sin suelo ni techo.' },
        { name: 'Sin tapa (5 caras)', expr: '$A = 5a^2$', note: 'Caja abierta o piscina.' },
        { name: 'Área total (6 caras)', expr: '$A_{\\text{total}} = 6a^2$', note: 'Cubo cerrado.' },
        { name: 'Suma de todas las aristas', expr: '$S = 12a$', note: 'Un cubo tiene $12$ aristas.' }
      ]
    },
    {
      groupTitle: '2. Paralelepípedo recto (largo a, ancho b, alto c)',
      items: [
        { name: 'Área total (cerrado)', expr: '$A = 2(ab + ac + bc)$', note: 'Tres pares de rectángulos.' },
        { name: 'Área lateral', expr: '$A_{\\text{lat}} = 2(a + b)c$', note: 'Perímetro basal por altura.' },
        { name: 'Sin tapa superior', expr: '$A = ab + 2(ac + bc)$', note: 'Resta una base $ab$.' },
        { name: 'Suma de aristas', expr: '$S = 4(a + b + c)$', note: '$4$ aristas de cada medida.' }
      ]
    },
    {
      groupTitle: '3. Prisma recto general',
      items: [
        { name: 'Área lateral', expr: '$A_{\\text{lat}} = P_{\\text{base}} \\cdot h$', note: 'Sirve para cualquier base poligonal.' },
        { name: 'Área total (2 bases)', expr: '$A_{\\text{total}} = 2A_{\\text{base}} + P_{\\text{base}} \\cdot h$', note: 'Fórmula universal.' },
        { name: 'Prisma triangular equilátero', expr: '$A = \\dfrac{a^2\\sqrt{3}}{2} + 3ah$', note: 'Dos triángulos + $3$ rectángulos.' },
        { name: 'Prisma hexagonal regular', expr: '$A = 3a^2\\sqrt{3} + 6ah$', note: 'Dos hexágonos + $6$ rectángulos.' },
        { name: 'Prisma trapezoidal', expr: '$A = (B + b)h_{\\text{trap}} + P_{\\text{base}} \\cdot H$', note: '$H$: largo/altura del prisma.' }
      ]
    },
    {
      groupTitle: '4. Cilindro recto (radio r, altura h)',
      items: [
        { name: 'Área de una base (tapa)', expr: '$A_{\\text{base}} = \\pi r^2$', note: 'Círculo de radio $r = d/2$.' },
        { name: 'Área lateral (manto)', expr: '$A_{\\text{lat}} = 2\\pi r h = \\pi d h$', note: 'Rectángulo de lados $2\\pi r$ y $h$.' },
        { name: 'Abierto arriba (1 tapa)', expr: '$A = \\pi r^2 + 2\\pi r h$', note: 'Vaso o tambor abierto.' },
        { name: 'Área total (2 tapas)', expr: '$A = 2\\pi r^2 + 2\\pi r h = 2\\pi r(r + h)$', note: 'Forma factorizada útil.' }
      ]
    },
    {
      groupTitle: '5. Cuerpos compuestos y cortes',
      items: [
        { name: 'Dos cuerpos unidos', expr: '$A = A_1 + A_2 - 2A_{\\text{contacto}}$', note: 'Descuenta ambas caras ocultas.' },
        { name: 'Corte plano transversal', expr: '$A_{\\text{nueva}} = A_{\\text{orig}} + 2A_{\\text{sección}}$', note: 'Cada corte expone $2$ caras.' },
        { name: 'Cubo con agujero pasante', expr: '$A_{\\text{ext}} - 2A_{\\text{boca}} + A_{\\text{túnel}}$', note: 'El interior también suma área.' },
        { name: 'Torre de $n$ cubos', expr: '$A = (4n + 2)a^2$', note: 'Una columna vertical.' }
      ]
    },
    {
      groupTitle: '6. Relación con aristas, diagonales y volumen',
      items: [
        { name: 'Arista desde $A_{\\text{total}}$ (cubo)', expr: '$a = \\sqrt{\\dfrac{A}{6}}$', note: 'Luego $V = a^3$.' },
        { name: 'Arista desde $V$ (cubo)', expr: '$a = \\sqrt[3]{V}$', note: 'Luego $A = 6a^2$.' },
        { name: 'Diagonal de cara / cubo', expr: '$d_c = a\\sqrt{2},\\quad D = a\\sqrt{3}$', note: 'No confundir ambas.' },
        { name: 'Pintura / material', expr: '$\\text{tarros} = \\left\\lceil \\dfrac{A_{\\text{pintar}}}{\\text{rendimiento}} \\right\\rceil$', note: 'Siempre redondear hacia arriba.' }
      ]
    },
    {
      groupTitle: '7. Escalamiento superficial en 3D',
      items: [
        { name: 'Todas las dimensiones $\\times k$', expr: '$A\' = k^2 \\cdot A$', note: 'Ejemplo: duplicar arista $\\to 4A$.' },
        { name: 'Solo altura $h$ de cilindro $\\times k$', expr: '$A_{\\text{lat}}\' = k \\cdot A_{\\text{lat}}$', note: 'Las tapas no cambian.' },
        { name: 'Solo radio $r$ de cilindro $\\times k$', expr: '$A_{\\text{base}}\' = k^2 A_{\\text{base}},\\; A_{\\text{lat}}\' = k A_{\\text{lat}}$', note: 'Cambian en distinto grado.' },
        { name: 'Unidades en 3D', expr: '$1\\text{ m}^2 = 10.000\\text{ cm}^2$', note: 'Para superficies de cuerpos.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-geo3-1',
      prompt: 'Si el área total de un cubo cerrado es $150\\text{ cm}^2$, ¿cuánto mide su arista?',
      options: [
        { id: 'A', text: '$4\\text{ cm}$' },
        { id: 'B', text: '$5\\text{ cm}$' },
        { id: 'C', text: '$6\\text{ cm}$' },
        { id: 'D', text: '$25\\text{ cm}$' }
      ],
      correct: 'B',
      explanation: '$6a^2 = 150 \\implies a^2 = 25 \\implies a = 5\\text{ cm}$.'
    },
    {
      id: 'qc-geo3-2',
      prompt: '¿Cuál es el área **lateral** de un cilindro de radio $3\\text{ cm}$ y altura $10\\text{ cm}$?',
      options: [
        { id: 'A', text: '$30\\pi\\text{ cm}^2$' },
        { id: 'B', text: '$60\\pi\\text{ cm}^2$' },
        { id: 'C', text: '$78\\pi\\text{ cm}^2$' },
        { id: 'D', text: '$90\\pi\\text{ cm}^2$' }
      ],
      correct: 'B',
      explanation: '$A_{\\text{lat}} = 2\\pi r h = 2\\pi (3)(10) = 60\\pi\\text{ cm}^2$.'
    },
    {
      id: 'qc-geo3-3',
      prompt: 'Si la arista de un cubo se **duplica**, ¿por cuánto se multiplica su área total?',
      options: [
        { id: 'A', text: 'Por $2$' },
        { id: 'B', text: 'Por $4$' },
        { id: 'C', text: 'Por $6$' },
        { id: 'D', text: 'Por $8$' }
      ],
      correct: 'B',
      explanation: 'El área escala por $k^2 = 2^2 = 4$ (el volumen es el que escala por $k^3 = 8$).'
    }
  ],
  guideTheory: {
    objective: 'Calcular áreas laterales y totales de cubos, paralelepípedos, prismas rectos y cilindros usando redes desplegadas y modelando contextos de embalaje, pintura y cuerpos compuestos.',
    intro: 'El área de cualquier cuerpo geométrico es simplemente la **suma de las áreas de todas sus caras visibles**. Dibuja mentalmente su red desplegada y revisa si lleva $2$, $1$ o $0$ tapas.',
    sections: [
      {
        num: '0.1',
        title: 'Redes geométricas y fórmula universal',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**Cubo (arista $a$):** $A_{\\text{total}} = 6a^2$; sin tapa $5a^2$; lateral $4a^2$.',
              '**Paralelepípedo ($a \\times b \\times c$):** $A_{\\text{total}} = 2(ab + ac + bc)$.',
              '**Cilindro ($r, h$):** $A_{\\text{lat}} = 2\\pi r h$; $A_{\\text{total}} = 2\\pi r^2 + 2\\pi r h$.'
            ]
          },
          {
            type: 'boxed',
            formula: '$$A_{\\text{prisma recto}} = 2A_{\\text{base}} + P_{\\text{base}} \\cdot h$$',
            note: 'Funciona para **cualquier** polígono de base.'
          }
        ],
        sideSvg: `<svg viewBox="0 0 218 122" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Red desplegada de un cilindro recto">
          <rect width="218" height="122" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <rect x="44" y="42" width="130" height="40" fill="#EFEFEF" stroke="#111111" stroke-width="1.3"/>
          <circle cx="109" cy="26" r="16" fill="#FFFFFF" stroke="#111111" stroke-width="1.2"/>
          <circle cx="109" cy="98" r="16" fill="#FFFFFF" stroke="#111111" stroke-width="1.2"/>
          <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
            <text x="109" y="65" text-anchor="middle">2πr × h</text>
            <text x="180" y="65">h</text>
            <text x="109" y="29" text-anchor="middle" font-size="7.8">πr²</text>
            <text x="109" y="101" text-anchor="middle" font-size="7.8">πr²</text>
          </g>
        </svg>`,
        sideCaption: 'Red plana del cilindro recto.'
      },
      {
        num: '0.2',
        title: 'Casos con caras faltantes, pegadas o cortadas',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Ajustes clave al contar caras visibles',
            headers: ['Situación', 'Regla exacta'],
            rows: [
              ['Piscina / caja sin tapa', 'Restar **$1$ base** ($ab$ o $\\pi r^2$).'],
              ['Tubo / etiqueta lateral', 'Usar **solo $A_{\\text{lat}}$** ($0$ tapas).'],
              ['Dos cuerpos pegados por cara $S$', '$A_1 + A_2 - 2S$ (dos caras ocultas).'],
              ['Un corte plano transversal $S$', '$A_{\\text{orig}} + 2S$ (dos caras nuevas).']
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**No confundas área ($\\text{cm}^2$) con volumen ($\\text{cm}^3$):** si escalas todas las aristas por $k$, el área crece por **$k^2$** y el volumen por **$k^3$**.',
      '**En cilindros**, lee si te dan el **radio** o el **diámetro** antes de aplicar $2\\pi r^2 + 2\\pi r h$.',
      '**En problemas de pintura con tarros enteros**, redondea siempre **hacia arriba** (aunque el decimal sea $0{,}1$).'
    ]
  },
  guideExercises: [
    {
      id: 'g-geo3-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Se construye una caja de madera **sin tapa superior** con forma de paralelepípedo recto de largo $10\\text{ cm}$, ancho $6\\text{ cm}$ y alto $4\\text{ cm}$. ¿Cuántos $\\text{cm}^2$ de madera se necesitan como mínimo?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 136" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Caja sin tapa de 10 por 6 por 4 cm">
        <rect width="218" height="136" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Base y frente -->
        <polygon points="44,98 140,98 140,56 44,56" fill="#F2F2F2" stroke="#111111" stroke-width="1.4"/>
        <!-- Lateral derecho -->
        <polygon points="140,56 174,34 174,76 140,98" fill="#E0E0E0" stroke="#111111" stroke-width="1.4"/>
        <!-- Interior abierto superior -->
        <polygon points="44,56 78,34 174,34 140,56" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
        <line x1="78" y1="34" x2="78" y2="70" stroke="#666666" stroke-width="0.9" stroke-dasharray="3 3"/>
        <g font-family="sans-serif" font-size="9.2" font-weight="700" fill="#111111">
          <text x="92" y="114" text-anchor="middle">10 cm</text>
          <text x="166" y="96">6 cm</text>
          <text x="36" y="80" text-anchor="end">4 cm</text>
          <text x="109" y="48" text-anchor="middle" font-size="8" font-weight="400">sin tapa</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$128\\text{ cm}^2$' },
        { id: 'B', text: '$188\\text{ cm}^2$' },
        { id: 'C', text: '$208\\text{ cm}^2$' },
        { id: 'D', text: '$248\\text{ cm}^2$' }
      ],
      correct: 'B',
      hint: 'Suma $1$ fondo ($10 \\cdot 6$) más las $4$ paredes laterales ($2 \\cdot 10 \\cdot 4 + 2 \\cdot 6 \\cdot 4$).',
      answer: '$188\\text{ cm}^2$',
      steps: [
        '**Paso 1: Calcular la base inferior (única).**\n$$A_{\\text{base}} = 10 \\cdot 6 = 60\\text{ cm}^2$$',
        '**Paso 2: Calcular las cuatro paredes laterales.**\n$$A_{\\text{lat}} = 2(10 \\cdot 4) + 2(6 \\cdot 4) = 80 + 48 = 128\\text{ cm}^2$$',
        '**Paso 3: Sumar.**\n$$A = 60 + 128 = 188\\text{ cm}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** Puedes calcular el área cerrada $2(60 + 40 + 24) = 248$ y restar la tapa superior ($60$): $248 - 60 = 188\\text{ cm}^2$.\n\n**Análisis de distractores:**\n• **Opción A ($128$):** Calcula solo las $4$ paredes laterales olvidando el fondo.\n• **Opción C ($208$):** Resta una pared lateral ($40$) en vez de la tapa superior ($60$).\n• **Opción D ($248$):** Incluye la tapa superior (caja cerrada).'
    },
    {
      id: 'g-geo3-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'La red de la figura está formada por $6$ cuadrados congruentes y permite armar un cubo. Si el **perímetro** de la red completa mide $70\\text{ cm}$, ¿cuál es el área **total** del cubo armado?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 380 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Red de un cubo en forma de cruz con 14 segmentos de borde">
        <rect width="380" height="124" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <g transform="translate(130,17)" fill="#F3F3F3" stroke="#111111" stroke-width="1.4">
          <rect x="30" y="0" width="30" height="30"/>
          <rect x="0" y="30" width="30" height="30"/>
          <rect x="30" y="30" width="30" height="30"/>
          <rect x="60" y="30" width="30" height="30"/>
          <rect x="90" y="30" width="30" height="30"/>
          <rect x="30" y="60" width="30" height="30"/>
        </g>
        <text x="190" y="117" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#111111">Perímetro exterior de la red = 70 cm</text>
      </svg>`,
      options: [
        { id: 'A', text: '$100\\text{ cm}^2$' },
        { id: 'B', text: '$125\\text{ cm}^2$' },
        { id: 'C', text: '$150\\text{ cm}^2$' },
        { id: 'D', text: '$216\\text{ cm}^2$' }
      ],
      correct: 'C',
      hint: 'Cuenta cuántos segmentos de arista forman el **borde exterior** de la cruz ($14$ aristas).',
      answer: '$150\\text{ cm}^2$',
      steps: [
        '**Paso 1: Contar las aristas en el contorno exterior de la red.**\n• Cuadrado izquierdo: $3$ bordes. Aleta superior: $3$ bordes. Aleta inferior: $3$ bordes. Tercer cuadrado medio: $2$ bordes (superior e inferior). Cuadrado derecho: $3$ bordes.\n• Total exacto: $3 + 3 + 3 + 2 + 3 = 14$ aristas exteriores.',
        '**Paso 2: Hallar la longitud de cada arista $a$.**\n$$14a = 70 \\implies a = 5\\text{ cm}$$',
        '**Paso 3: Calcular el área total del cubo ($6$ caras).**\n$$A_{\\text{total}} = 6a^2 = 6 \\cdot 5^2 = 6 \\cdot 25 = 150\\text{ cm}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** Toda red válida de un cubo tiene **exactamente $14$ segmentos** en su contorno exterior (porque $6$ cuadrados tienen $24$ lados y se pegan en $5$ uniones internas: $24 - 2 \\cdot 5 = 14$).\n\n**Análisis de distractores:**\n• **Opción A ($100$):** Cuenta solo $4$ caras laterales ($4 \\cdot 25$).\n• **Opción B ($125$):** Cuenta $5$ caras ($5 \\cdot 25$).\n• **Opción D ($216$):** Divide $70$ por $12$ aproximando $a = 6$ ($6 \\cdot 36 = 216$).'
    },
    {
      id: 'g-geo3-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'Un prisma recto de altura $12\\text{ cm}$ tiene por base un triángulo rectángulo de catetos $6\\text{ cm}$ y $8\\text{ cm}$. ¿Cuál es su área **total**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 142" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prisma recto de base triangular rectángulo de catetos 6 y 8 cm y altura 12 cm">
        <rect width="218" height="142" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Base inferior triangular -->
        <polygon points="48,112 138,112 86,86" fill="#E6E6E6" stroke="#111111" stroke-width="1.2"/>
        <!-- Tapa superior -->
        <polygon points="48,46 138,46 86,20" fill="#F4F4F4" stroke="#111111" stroke-width="1.3"/>
        <line x1="48" y1="46" x2="48" y2="112" stroke="#111111" stroke-width="1.3"/>
        <line x1="138" y1="46" x2="138" y2="112" stroke="#111111" stroke-width="1.3"/>
        <line x1="86" y1="20" x2="86" y2="86" stroke="#666666" stroke-width="0.9" stroke-dasharray="3 3"/>
        <g font-family="sans-serif" font-size="9" font-weight="700" fill="#111111">
          <text x="93" y="126" text-anchor="middle">10 cm (hip.)</text>
          <text x="58" y="34" text-anchor="end">6</text>
          <text x="118" y="32">8</text>
          <text x="148" y="82">12 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$288\\text{ cm}^2$' },
        { id: 'B', text: '$312\\text{ cm}^2$' },
        { id: 'C', text: '$336\\text{ cm}^2$' },
        { id: 'D', text: '$360\\text{ cm}^2$' }
      ],
      correct: 'C',
      hint: 'Hipotenusa $= 10\\text{ cm}$. Perímetro basal $= 24\\text{ cm}$. Suma $A_{\\text{lat}} = 24 \\cdot 12$ y dos bases triangulares.',
      answer: '$336\\text{ cm}^2$',
      steps: [
        '**Paso 1: Hallar la hipotenusa y el perímetro de la base.**\n$$c = \\sqrt{6^2 + 8^2} = 10\\text{ cm} \\implies P_{\\text{base}} = 6 + 8 + 10 = 24\\text{ cm}$$',
        '**Paso 2: Calcular el área lateral.**\n$$A_{\\text{lat}} = P_{\\text{base}} \\cdot h = 24 \\cdot 12 = 288\\text{ cm}^2$$',
        '**Paso 3: Sumar las dos bases triangulares.**\n$$2 A_{\\text{base}} = 2 \\cdot \\frac{6 \\cdot 8}{2} = 48\\text{ cm}^2$$\n$$A_{\\text{total}} = 288 + 48 = 336\\text{ cm}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** $2 A_{\\text{base}}$ para un triángulo rectángulo cancela el dividir por $2$: es simplemente $a \\cdot b = 6 \\cdot 8 = 48$.\n\n**Análisis de distractores:**\n• **Opción A ($288$):** Calcula solo el área lateral sin las dos tapas triangulares.\n• **Opción B ($312$):** Suma solo **una** base ($288 + 24 = 312$).\n• **Opción D ($360$):** Error aritmético al sumar las caras.'
    },
    {
      id: 'g-geo3-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'Un estanque cilíndrico **cerrado** para agua potable tiene diámetro $6\\text{ m}$ y altura $5\\text{ m}$. ¿Cuántos metros cuadrados de plancha metálica se requieren para fabricarlo?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 210 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cilindro recto cerrado de diámetro 6 m y altura 5 m">
        <rect width="210" height="148" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Cuerpo cilíndrico -->
        <path d="M 55 40 L 55 106 A 48 16 0 0 0 151 106 L 151 40 Z" fill="#EFEFEF" stroke="#111111" stroke-width="1.4"/>
        <path d="M 55 106 A 48 16 0 0 1 151 106" fill="none" stroke="#666666" stroke-width="0.9" stroke-dasharray="3 3"/>
        <ellipse cx="103" cy="40" rx="48" ry="16" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
        <!-- Diámetro -->
        <line x1="55" y1="40" x2="151" y2="40" stroke="#111111" stroke-width="1" stroke-dasharray="4 2"/>
        <circle cx="103" cy="40" r="2.2" fill="#111111"/>
        <g font-family="sans-serif" font-size="9" font-weight="700" fill="#111111">
          <text x="103" y="34" text-anchor="middle">d = 6 m</text>
          <text x="160" y="76">5 m</text>
          <text x="103" y="138" text-anchor="middle" font-size="8.4">Cerrado (2 tapas)</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$39\\pi\\text{ m}^2$' },
        { id: 'B', text: '$48\\pi\\text{ m}^2$' },
        { id: 'C', text: '$54\\pi\\text{ m}^2$' },
        { id: 'D', text: '$132\\pi\\text{ m}^2$' }
      ],
      correct: 'B',
      hint: 'El radio es $r = 3\\text{ m}$ (mitad del diámetro). Usa $A = 2\\pi r(r + h)$.',
      answer: '$48\\pi\\text{ m}^2$',
      steps: [
        '**Paso 1: Obtener el radio.**\n$$r = \\frac{d}{2} = \\frac{6}{2} = 3\\text{ m}$$',
        '**Paso 2: Aplicar la fórmula de área total del cilindro.**\n$$A_{\\text{total}} = 2\\pi r(r + h) = 2\\pi (3)(3 + 5) = 6\\pi \\cdot 8 = 48\\pi\\text{ m}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** La forma factorizada $2\\pi r(r + h)$ es el cálculo más limpio y rápido para un cilindro cerrado.\n\n**Análisis de distractores:**\n• **Opción A ($39\\pi$):** Incluye solo **una** tapa ($9\\pi + 30\\pi = 39\\pi$).\n• **Opción C ($54\\pi$):** Calcula erróneamente $2\\pi(3)(9)$.\n• **Opción D ($132\\pi$):** Usa el diámetro $6$ en lugar del radio $3$ ($72\\pi + 60\\pi = 132\\pi$).'
    },
    {
      id: 'g-geo3-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para calcular el área total de un cilindro cerrado de diámetro $10\\text{ cm}$ y altura $4\\text{ cm}$, un estudiante sigue estos pasos:\n\n**Paso 1:** Determina el radio $r = \\frac{10}{2} = 5\\text{ cm}$.\n**Paso 2:** Calcula el área de una base: $A_{\\text{base}} = \\pi \\cdot 5^2 = 25\\pi\\text{ cm}^2$.\n**Paso 3:** Calcula el área lateral: $A_{\\text{lat}} = 2\\pi \\cdot 5 \\cdot 4 = 40\\pi\\text{ cm}^2$.\n**Paso 4:** Suma $25\\pi + 40\\pi = 65\\pi\\text{ cm}^2$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'D',
      hint: 'Revisa cuántas bases (tapas) tiene un cilindro **cerrado**.',
      answer: 'Paso 4',
      steps: [
        '**Paso 1 (Correcto):** $r = 10 / 2 = 5\\text{ cm}$.',
        '**Paso 2 (Correcto):** Una base circular mide $\\pi (5)^2 = 25\\pi\\text{ cm}^2$.',
        '**Paso 3 (Correcto):** El manto rectangular mide $2\\pi (5)(4) = 40\\pi\\text{ cm}^2$.',
        '**Paso 4 (PRIMER ERROR):** Sumó **una sola base** en lugar de **dos**. El área total correcta es:\n$$2(25\\pi) + 40\\pi = 50\\pi + 40\\pi = 90\\pi\\text{ cm}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** En cilindros siempre subraya la palabra **cerrado** ($2$ tapas), **abierto** ($1$ tapa) o **tubo** ($0$ tapas).\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** El radio está bien calculado.\n• **Opción B (Paso 2):** El área de **una** base es exactamente $25\\pi$.\n• **Opción C (Paso 3):** El manto $2\\pi r h = 40\\pi$ es exacto.'
    },
    {
      id: 'g-geo3-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'Tres cubos congruentes de arista $4\\text{ cm}$ se pegan cara con cara formando una torre vertical como la de la figura. ¿Cuál es el área **superficial total** de la torre (incluyendo la base que toca el suelo)?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 185 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Torre de tres cubos iguales de arista 4 cm">
        <rect width="185" height="156" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- 3 cubos apilados -->
        <g stroke="#111111" stroke-width="1.2">
          <!-- Cubo inf -->
          <rect x="64" y="102" width="38" height="36" fill="#F2F2F2"/>
          <polygon points="102,102 122,90 122,126 102,138" fill="#DCDCDC"/>
          <!-- Cubo medio -->
          <rect x="64" y="66" width="38" height="36" fill="#F2F2F2"/>
          <polygon points="102,66 122,54 122,90 102,102" fill="#DCDCDC"/>
          <!-- Cubo sup -->
          <rect x="64" y="30" width="38" height="36" fill="#F2F2F2"/>
          <polygon points="64,30 84,18 122,18 102,30" fill="#FFFFFF"/>
          <polygon points="102,30 122,18 122,54 102,66" fill="#DCDCDC"/>
        </g>
        <text x="54" y="123" text-anchor="end" font-family="sans-serif" font-size="9" font-weight="700" fill="#111111">4 cm</text>
      </svg>`,
      options: [
        { id: 'A', text: '$192\\text{ cm}^2$' },
        { id: 'B', text: '$224\\text{ cm}^2$' },
        { id: 'C', text: '$256\\text{ cm}^2$' },
        { id: 'D', text: '$288\\text{ cm}^2$' }
      ],
      correct: 'B',
      hint: 'Hay $2$ uniones entre cubos, que ocultan $4$ caras cuadradas de $16\\text{ cm}^2$ ($18 - 4 = 14$ caras visibles).',
      answer: '$224\\text{ cm}^2$',
      steps: [
        '**Paso 1: Contar caras cuadradas visibles.**\n• $3$ cubos sueltos tienen $3 \\cdot 6 = 18$ caras.\n• Hay $2$ uniones cara con cara: cada unión oculta $2$ caras ($2 \\cdot 2 = 4$).\n• Caras visibles: $18 - 4 = 14$ caras.',
        '**Paso 2: Multiplicar por el área de cada cara ($4^2 = 16\\text{ cm}^2$).**\n$$A_{\\text{total}} = 14 \\cdot 16 = 224\\text{ cm}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** Verificación rápida: la torre es un prisma de $4 \\times 4 \\times 12$: $2(16 + 48 + 48) = 2 \\cdot 112 = 224\\text{ cm}^2$.\n\n**Análisis de distractores:**\n• **Opción A ($192$):** Cuenta $12$ caras laterales olvidando tapa y base.\n• **Opción C ($256$):** Descuenta solo $1$ cara por unión ($18 - 2 = 16$).\n• **Opción D ($288$):** Suma los $3$ cubos por separado sin descontar caras ocultas ($18 \\cdot 16$).'
    },
    {
      id: 'g-geo3-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'Una fábrica imprime etiquetas rectangulares que cubren exactamente la **superficie lateral** de latas cilíndricas de radio $5\\text{ cm}$ y altura $12\\text{ cm}$. Si se usan $\\pi \\approx 3{,}14$, ¿cuántos $\\text{cm}^2$ de papel se necesitan aproximadamente para $10$ etiquetas?',
      options: [
        { id: 'A', text: '$1.884\\text{ cm}^2$' },
        { id: 'B', text: '$3.768\\text{ cm}^2$' },
        { id: 'C', text: '$5.338\\text{ cm}^2$' },
        { id: 'D', text: '$9.420\\text{ cm}^2$' }
      ],
      correct: 'B',
      hint: 'Una etiqueta tiene área $2\\pi r h = 120\\pi$. Multiplica por $10$ y luego por $3{,}14$.',
      answer: '$3.768\\text{ cm}^2$',
      steps: [
        '**Paso 1: Calcular el área de una etiqueta (solo manto).**\n$$A_1 = 2\\pi (5)(12) = 120\\pi\\text{ cm}^2$$',
        '**Paso 2: Multiplicar por $10$ etiquetas.**\n$$A_{10} = 1.200\\pi\\text{ cm}^2$$',
        '**Paso 3: Reemplazar $\\pi \\approx 3{,}14$.**\n$$1.200 \\cdot 3{,}14 = 12 \\cdot 314 = 3.768\\text{ cm}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** Deja **siempre** $\\pi$ para el último paso: multiplicar $1.200 \\cdot 3{,}14$ es mucho más fácil que multiplicar decimales en cada paso.\n\n**Análisis de distractores:**\n• **Opción A ($1.884$):** Olvida el factor $2$ en $2\\pi r h$ ($60\\pi$ por etiqueta).\n• **Opción C ($5.338$):** Suma ambas tapas circulares ($170\\pi$ por etiqueta).\n• **Opción D ($9.420$):** Confunde área lateral con volumen ($\\pi r^2 h = 300\\pi$).'
    },
    {
      id: 'g-geo3-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Se quieren pintar las $4$ paredes y el cielo raso de una habitación de $5\\text{ m}$ de largo, $4\\text{ m}$ de ancho y $3\\text{ m}$ de alto (sin contar el piso ni las aberturas). Si cada tarro de pintura cubre $15\\text{ m}^2$, ¿cuántos tarros **como mínimo** hay que comprar?',
      options: [
        { id: 'A', text: '$4$ tarros' },
        { id: 'B', text: '$5$ tarros' },
        { id: 'C', text: '$6$ tarros' },
        { id: 'D', text: '$7$ tarros' }
      ],
      correct: 'B',
      hint: 'Calcula $4$ paredes ($2(5 + 4) \\cdot 3 = 54$) + cielo ($20$) $= 74\\text{ m}^2$ y divide por $15$.',
      answer: '$5$ tarros',
      steps: [
        '**Paso 1: Calcular el área total a pintar.**\n• Paredes: $2(5 + 4) \\cdot 3 = 18 \\cdot 3 = 54\\text{ m}^2$.\n• Cielo raso: $5 \\cdot 4 = 20\\text{ m}^2$.\n• Total: $54 + 20 = 74\\text{ m}^2$.',
        '**Paso 2: Dividir por el rendimiento y redondear hacia arriba.**\n$$\\frac{74}{15} = 4{,}93\\ldots \\text{ tarros}$$\nComo no se venden fracciones de tarro, se necesitan **$5$ tarros**.'
      ],
      demreTip: '**Estrategia DEMRE:** Con $4$ tarros cubres solo $60\\text{ m}^2 < 74\\text{ m}^2$; con $5$ tarros cubres $75\\text{ m}^2 \\ge 74\\text{ m}^2$ (alcanza justo).\n\n**Análisis de distractores:**\n• **Opción A ($4$):** Trunca $4{,}93$ hacia abajo o solo cuenta las paredes ($54 / 15 = 3{,}6 \\to 4$).\n• **Opción C ($6$):** Incluye el piso ($94 / 15 = 6{,}26$) o redondea de más.\n• **Opción D ($7$):** Incluye el piso y redondea erróneamente hacia arriba.'
    },
    {
      id: 'g-geo3-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un cubo macizo tiene un volumen de $512\\text{ cm}^3$. Si se quiere envolver completamente con papel de regalo, ¿cuál es el área mínima de papel necesaria?',
      options: [
        { id: 'A', text: '$256\\text{ cm}^2$' },
        { id: 'B', text: '$320\\text{ cm}^2$' },
        { id: 'C', text: '$384\\text{ cm}^2$' },
        { id: 'D', text: '$512\\text{ cm}^2$' }
      ],
      correct: 'C',
      hint: 'Halla la arista $a = \\sqrt[3]{512} = 8\\text{ cm}$, y luego calcula $6a^2$.',
      answer: '$384\\text{ cm}^2$',
      steps: [
        '**Paso 1: Obtener la arista del cubo desde su volumen.**\n$$a^3 = 512 \\implies a = \\sqrt[3]{512} = 8\\text{ cm}$$\n(Porque $8 \\cdot 8 \\cdot 8 = 64 \\cdot 8 = 512$.)',
        '**Paso 2: Calcular el área total ($6$ caras).**\n$$A_{\\text{total}} = 6a^2 = 6 \\cdot 8^2 = 6 \\cdot 64 = 384\\text{ cm}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** Memoriza los cubos perfectos del $1$ al $10$: $5^3=125,\\; 6^3=216,\\; 7^3=343,\\; 8^3=512,\\; 9^3=729,\\; 10^3=1.000$.\n\n**Análisis de distractores:**\n• **Opción A ($256$):** Calcula solo el área lateral ($4 \\cdot 64$).\n• **Opción B ($320$):** Calcula solo $5$ caras ($5 \\cdot 64$).\n• **Opción D ($512$):** Confunde volumen ($\\text{cm}^3$) con área superficial ($\\text{cm}^2$).'
    },
    {
      id: 'g-geo3-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Un cilindro recto $C_1$ tiene radio $r$ y altura $h$. Se construye un segundo cilindro $C_2$ con el **doble de radio** ($2r$) y la **mitad de altura** ($\\frac{h}{2}$). ¿Cuál de las siguientes afirmaciones es **siempre verdadera**?',
      options: [
        { id: 'A', text: 'Ambos cilindros tienen el mismo área lateral.' },
        { id: 'B', text: 'Ambos cilindros tienen el mismo área total.' },
        { id: 'C', text: 'El área lateral de $C_2$ es el doble que la de $C_1$.' },
        { id: 'D', text: 'Las tapas de $C_2$ tienen el doble de área que las de $C_1$.' }
      ],
      correct: 'A',
      hint: 'Calcula $A_{\\text{lat}}(C_2) = 2\\pi(2r)(\\frac{h}{2})$ y compara también las tapas $2\\pi(2r)^2$.',
      answer: 'Ambos cilindros tienen el mismo área lateral.',
      steps: [
        '**Paso 1: Comparar áreas laterales.**\n$$A_{\\text{lat}}(C_2) = 2\\pi (2r)\\left(\\frac{h}{2}\\right) = 2\\pi r h = A_{\\text{lat}}(C_1)$$\nEl factor $2$ se cancela con $\\frac{1}{2}$: **siempre son iguales**.',
        '**Paso 2: Comparar áreas de las tapas.**\n$$A_{\\text{tapas}}(C_2) = 2\\pi (2r)^2 = 8\\pi r^2 = 4 \\cdot A_{\\text{tapas}}(C_1)$$\nPor lo tanto, el área **total** de $C_2$ es estrictamente mayor que la de $C_1$.'
      ],
      demreTip: '**Estrategia DEMRE:** En preguntas algebraicas con parámetros ($r, h$), sustituye directamente los nuevos factores: en $2\\pi r h$, $r$ y $h$ tienen exponente $1$, así que $2 \\cdot \\frac{1}{2} = 1$.\n\n**Análisis de distractores:**\n• **Opción B:** Falsa porque las tapas se cuadruplican.\n• **Opción C:** Solo mira que $r$ se duplica, olvidando que $h$ se reduce a la mitad.\n• **Opción D:** Las tapas crecen por $2^2 = 4$, no por $2$.'
    },
    {
      id: 'g-geo3-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'A un cubo de arista $6\\text{ cm}$ se le retira una esquina cúbica pequeña de arista $2\\text{ cm}$, como muestra la figura. ¿Cuál es el **área superficial total** del sólido resultante?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cubo de arista 6 cm con una esquina cúbica de arista 2 cm retirada">
        <rect width="218" height="148" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Cubo grande 6x6 -->
        <polygon points="54,122 132,122 132,44 54,44" fill="#EFEFEF" stroke="#111111" stroke-width="1.3"/>
        <polygon points="54,44 82,24 160,24 132,44" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <polygon points="132,44 160,24 160,102 132,122" fill="#DDDDDD" stroke="#111111" stroke-width="1.3"/>
        <!-- Muesca cúbica retirada en esquina superior frontal derecha (2x2x2) -->
        <polygon points="106,44 132,44 132,70 106,70" fill="#CCCCCC" stroke="#111111" stroke-width="1.1"/>
        <polygon points="106,44 116,37 142,37 132,44" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
        <polygon points="132,44 142,37 142,63 132,70" fill="#BDBDBD" stroke="#111111" stroke-width="1"/>
        <g font-family="sans-serif" font-size="9" font-weight="700" fill="#111111">
          <text x="93" y="136" text-anchor="middle">6 cm</text>
          <text x="119" y="83" text-anchor="middle" font-size="8">2 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$204\\text{ cm}^2$' },
        { id: 'B', text: '$216\\text{ cm}^2$' },
        { id: 'C', text: '$228\\text{ cm}^2$' },
        { id: 'D', text: '$240\\text{ cm}^2$' }
      ],
      correct: 'B',
      hint: 'Observa que las $3$ caras interiores nuevas del hueco se proyectan exactamente sobre las $3$ caras exteriores eliminadas.',
      answer: '$216\\text{ cm}^2$',
      steps: [
        '**Paso 1: Calcular el área del cubo original.**\n$$A_{\\text{orig}} = 6 \\cdot 6^2 = 6 \\cdot 36 = 216\\text{ cm}^2$$',
        '**Paso 2: Analizar el cambio en la esquina retirada.**\n• Desaparecen $3$ caritas exteriores de $2 \\times 2$ ($-3 \\cdot 4 = -12\\text{ cm}^2$).\n• Aparecen $3$ caritas interiores nuevas de $2 \\times 2$ ($+3 \\cdot 4 = +12\\text{ cm}^2$).',
        '**Paso 3: Balance neto.**\n$$A_{\\text{final}} = 216 - 12 + 12 = 216\\text{ cm}^2$$ (¡No cambia!)'
      ],
      demreTip: '**Estrategia DEMRE:** Al retirar una **esquina** de un cubo (sin perforar de lado a lado), el área superficial **se conserva exactamente igual**, porque cada cara removida se empuja hacia adentro.\n\n**Análisis de distractores:**\n• **Opción A ($204$):** Resta $3$ caritas exteriores olvidando sumar las $3$ interiores.\n• **Opción C ($228$):** Suma $3$ caritas interiores sin descontar las $3$ removidas.\n• **Opción D ($240$):** Suma el área completa del cubito retirado ($24\\text{ cm}^2$).'
    },
    {
      id: 'g-geo3-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'A una caja cúbica **cerrada** de arista $a$ se le duplica la arista ($2a$) y el costo de pintarla es directamente proporcional al área superficial. Si pintar la caja pequeña cuesta \\$3.500, ¿cuánto costará pintar la caja grande?',
      options: [
        { id: 'A', text: '\\$7.000' },
        { id: 'B', text: '\\$10.500' },
        { id: 'C', text: '\\$14.000' },
        { id: 'D', text: '\\$28.000' }
      ],
      correct: 'C',
      hint: 'Al duplicar la arista ($k = 2$), el área superficial se multiplica por $k^2 = 4$.',
      answer: '\\$14.000',
      steps: [
        '**Paso 1: Comparar el área de ambas cajas.**\n• Caja pequeña: $A_1 = 6a^2$.\n• Caja grande: $A_2 = 6(2a)^2 = 6 \\cdot 4a^2 = 4 \\cdot A_1$.',
        '**Paso 2: Multiplicar el costo por el factor $k^2 = 4$.**\n$$\\text{Costo}_2 = 4 \\cdot \\$3.500 = \\$14.000$$'
      ],
      demreTip: '**Estrategia DEMRE:** Pintar o forrar = **área** ($\\times k^2 = \\times 4$). Llenar de agua o tierra = **volumen** ($\\times k^3 = \\times 8$).\n\n**Análisis de distractores:**\n• **Opción A (\\$7.000):** Multiplica el costo por $2$ (escala lineal).\n• **Opción B (\\$10.500):** Multiplica por $3$ errando en la potencia.\n• **Opción D (\\$28.000):** Multiplica por $2^3 = 8$ (confunde pintar superficie con llenar volumen).'
    }
  ]
};

export default AREA_CUERPOS_CHAPTER;
