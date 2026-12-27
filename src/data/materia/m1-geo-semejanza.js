/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo III: Geometría
 * Capítulo 06: Semejanza y Modelos a Escala
 */

const TALES_SEMEJANZA_SVG = `
<svg viewBox="0 0 760 166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulos en posición de Tales, reloj de arena y criterios de semejanza">
  <rect x="0" y="0" width="760" height="166" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">TEOREMA DE TALES: LAS DOS CONFIGURACIONES CLÁSICAS PAES M1</text>

  <g transform="translate(26,40)" font-family="IBM Plex Sans, sans-serif">
    <!-- Posición de Tales (anidados) -->
    <rect x="0" y="0" width="338" height="110" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
    <text x="169" y="18" text-anchor="middle" font-size="10.2" font-weight="700" fill="#16382C">1. Triángulos anidados (DE ∥ BC)</text>
    <polygon points="84,26 26,96 142,96" fill="#EDF4F0" stroke="#16382C" stroke-width="1.4"/>
    <line x1="55" y1="61" x2="113" y2="61" stroke="#7D2638" stroke-width="1.9"/>
    <g font-size="8.6" font-weight="700" fill="#16382C">
      <text x="84" y="23" text-anchor="middle">A</text>
      <text x="48" y="61" text-anchor="end">D</text><text x="119" y="61">E</text>
      <text x="20" y="99" text-anchor="end">B</text><text x="148" y="99">C</text>
    </g>
    <g font-size="9.5" fill="#3D3630">
      <text x="172" y="48" font-weight="700" fill="#7D2638">¡Ojo con la base!</text>
      <text x="172" y="66">AD / AB = AE / AC = DE / BC</text>
      <text x="172" y="84" font-size="8.6" fill="#5D554B">Usa el lado COMPLETO AB,</text>
      <text x="172" y="96" font-size="8.6" fill="#5D554B">nunca solo DB al comparar DE/BC.</text>
    </g>

    <!-- Reloj de arena -->
    <g transform="translate(366,0)">
      <rect x="0" y="0" width="342" height="110" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <text x="171" y="18" text-anchor="middle" font-size="10.2" font-weight="700" fill="#8C6528">2. Reloj de arena / moño (AB ∥ CD)</text>
      <line x1="36" y1="30" x2="116" y2="30" stroke="#A67C37" stroke-width="2"/>
      <line x1="22" y1="94" x2="130" y2="94" stroke="#A67C37" stroke-width="2"/>
      <line x1="36" y1="30" x2="130" y2="94" stroke="#16382C" stroke-width="1.3"/>
      <line x1="116" y1="30" x2="22" y2="94" stroke="#16382C" stroke-width="1.3"/>
      <circle cx="76" cy="57" r="2.8" fill="#7D2638"/>
      <g font-size="8.6" font-weight="700" fill="#16382C">
        <text x="29" y="33" text-anchor="end">A</text><text x="122" y="33">B</text>
        <text x="76" y="48" text-anchor="middle" fill="#7D2638">O</text>
        <text x="16" y="97" text-anchor="end">C</text><text x="136" y="97">D</text>
      </g>
      <g font-size="9.5" fill="#3D3630">
        <text x="162" y="48" font-weight="700" fill="#8C6528">ΔAOB ~ ΔDOC</text>
        <text x="162" y="66">OA / OD = OB / OC = AB / CD</text>
        <text x="162" y="84" font-size="8.6" fill="#5D554B">Mismos ángulos alternos</text>
        <text x="162" y="96" font-size="8.6" fill="#5D554B">internos y opuestos por O.</text>
      </g>
    </g>
  </g>
</svg>`;

const ESCALA_CONVERSION_SVG = `
<svg viewBox="0 0 760 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interpretación de una escala 1:N en planos y mapas">
  <rect x="0" y="0" width="760" height="112" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">CÓMO LEER UNA ESCALA 1 : N EN MAPAS, PLANOS Y MAQUETAS</text>

  <g transform="translate(28,38)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <rect x="0" y="0" width="214" height="54" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
    <text x="107" y="24" font-size="11.2" font-weight="700" fill="#16382C">1 cm en el plano</text>
    <text x="107" y="41" font-size="9.5" fill="#3D3630">= N cm en la realidad</text>

    <rect x="245" y="0" width="214" height="54" rx="7" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.2"/>
    <text x="352" y="24" font-size="10.8" font-weight="700" fill="#8C6528">Escala 1 : 100</text>
    <text x="352" y="41" font-size="9.5" fill="#3D3630">1 cm = 100 cm = 1 m</text>

    <rect x="490" y="0" width="214" height="54" rx="7" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.2"/>
    <text x="597" y="24" font-size="10.8" font-weight="700" fill="#7D2638">Escala 1 : 100.000</text>
    <text x="597" y="41" font-size="9.5" fill="#3D3630">1 cm = 100.000 cm = 1 km</text>
  </g>
</svg>`;

const SEMEJANZA_CHAPTER = {
  id: 'm1-geo-semejanza',
  axisId: 'm1-geometria',
  chapterNum: '06',
  volumeTitle: 'Tomo III · Eje de Geometría',
  unit: 'Semejanza y proporcionalidad',
  title: 'Semejanza y Modelos a Escala',
  symbol: '1:k',
  subtitle: 'Semejanza de triángulos (AA, LAL, LLL), Teorema de Tales, razón de perímetros (k) y áreas (k²), planos y mapas a escala 1:N, y medición indirecta de alturas.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '55–70 min',
  demreWeight: 'Alto (3–5 preguntas en M1)',
  symbology: [
    { symbol: '$\\triangle ABC \\sim \\triangle DEF$', reading: '«es semejante a»', meaning: 'Tienen exactamente los **mismos ángulos** y lados correspondientes **proporcionales** (el orden de letras indica correspondencia).' },
    { symbol: '$\\triangle ABC \\cong \\triangle DEF$', reading: '«es congruente a»', meaning: 'Caso particular $k = 1$: igual forma **y** exactamente igual tamaño.' },
    { symbol: '$k$', reading: 'Razón de semejanza', meaning: 'Cociente constante entre lados homólogos: $k = \\frac{DE}{AB} = \\frac{EF}{BC} = \\frac{DF}{AC}$.' },
    { symbol: '$\\parallel$', reading: '«es paralelo a»', meaning: 'Rectas equidistantes que generan ángulos correspondientes y alternos internos iguales (clave para Tales).' },
    { symbol: '$1 : N$', reading: 'Escala numérica', meaning: '$1$ unidad en el dibujo representa $N$ **mismas unidades** en la realidad.' },
    { symbol: '$\\text{AA},\\; \\text{LAL},\\; \\text{LLL}$', reading: 'Criterios de semejanza', meaning: 'Condiciones mínimas para asegurar que dos triángulos son semejantes.' },
    { symbol: '$\\frac{P_2}{P_1} = k,\\; \\frac{A_2}{A_1} = k^2$', reading: 'Razón de perímetros y áreas', meaning: 'El perímetro crece linealmente ($k$) y el área cuadráticamente ($k^2$).' },
    { symbol: '$1\\text{ km} = 10^5\\text{ cm}$', reading: 'Conversión para mapas', meaning: 'Fundamental al pasar de $\\text{cm}$ en un mapa a $\\text{km}$ reales.' }
  ],
  objectives: [
    'Diferenciar **semejanza** ($\\sim$) de **congruencia** ($\\cong$) y emparejar correctamente lados homólogos.',
    'Aplicar los criterios **AA, LAL y LLL** para justificar si dos triángulos son semejantes.',
    'Resolver problemas con el **Teorema de Tales** tanto en triángulos anidados como en configuración de reloj de arena.',
    'Usar la relación **$P \\propto k$** y **$A \\propto k^2$** (y **$V \\propto k^3$** en maquetas 3D).',
    'Interpretar **escalas $1 : N$** en mapas, planos y modelos arquitectónicos, y calcular alturas indirectas por sombras.'
  ],
  sections: [
    {
      id: 'sec-6-1',
      num: '6.1',
      title: 'Semejanza, congruencia y razón de semejanza k',
      summary: 'Misma forma, distinto tamaño: ángulos iguales y lados proporcionales.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Dos figuras son **semejantes** ($\\sim$) si una es una ampliación o reducción exacta de la otra. Cuando se escribe $\\triangle ABC \\sim \\triangle DEF$, el **orden de los vértices es sagrado**: $A$ corresponde con $D$, $B$ con $E$ y $C$ con $F$.'
        },
        {
          type: 'formula',
          label: 'Proporción de lados homólogos',
          text: '$$\\frac{DE}{AB} = \\frac{EF}{BC} = \\frac{DF}{AC} = k$$'
        }
      ]
    },
    {
      id: 'sec-6-2',
      num: '6.2',
      title: 'Los tres criterios de semejanza de triángulos',
      summary: 'AA es el criterio estrella en casi todos los ítems de la PAES M1.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 6.1 — Criterios suficientes para demostrar ΔABC ~ ΔDEF',
          headers: ['Criterio', 'Condición mínima', 'Uso frecuente'],
          rows: [
            ['**AA** (ángulo-ángulo)', 'Dos pares de ángulos congruentes', 'El más usado (rectas $\\parallel$, sombras)'],
            ['**LAL** (lado-ángulo-lado)', 'Dos pares de lados proporcionales y el ángulo **entre** ellos igual', 'Cuando comparten un ángulo vértice'],
            ['**LLL** (lado-lado-lado)', 'Los tres pares de lados proporcionales', 'Triángulos con medidas numéricas']
          ]
        }
      ]
    },
    {
      id: 'sec-6-3',
      num: '6.3',
      title: 'Teorema de Tales y sus configuraciones',
      summary: 'Rectas paralelas cortadas por transversales determinan segmentos proporcionales.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 6.1 — Triángulos anidados y reloj de arena en el Teorema de Tales.',
          markup: TALES_SEMEJANZA_SVG
        },
        {
          type: 'strategy',
          label: 'La trampa número 1 de Tales',
          text: 'En un triángulo anidado con $DE \\parallel BC$, **sí** puedes escribir $\\frac{AD}{DB} = \\frac{AE}{EC}$ (tramo con tramo), pero si involucras las **bases paralelas** $DE$ y $BC$, **obligatoriamente** debes usar el **lado completo**: $\\frac{AD}{AB} = \\frac{DE}{BC}$ (jamás $\\frac{AD}{DB} = \\frac{DE}{BC}$).'
        }
      ]
    },
    {
      id: 'sec-6-4',
      num: '6.4',
      title: 'Razón de perímetros, alturas y áreas',
      summary: 'Todas las longitudes van por k; todas las áreas van por k².',
      blocks: [
        {
          type: 'list',
          items: [
            '**Elementos lineales** (lados, perímetros, alturas, medianas, radios): $\\frac{L_2}{L_1} = k$.',
            '**Superficies / áreas:** $\\frac{A_2}{A_1} = k^2$.',
            '**Volúmenes (maquetas 3D semejantes):** $\\frac{V_2}{V_1} = k^3$.'
          ]
        }
      ]
    },
    {
      id: 'sec-6-5',
      num: '6.5',
      title: 'Mapas, planos y escalas (1 : N)',
      summary: 'Siempre convierte primero los centímetros del mapa a metros o kilómetros.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 6.2 — Reglas rápidas para escalas arquitectónicas y cartográficas.',
          markup: ESCALA_CONVERSION_SVG
        },
        {
          type: 'paragraph',
          text: 'Para calcular el **área real** desde un plano a escala $1 : N$, el error más frecuente es multiplicar el área del plano por $N$. Lo correcto es multiplicar cada lado por $N$, es decir, multiplicar el **área por $N^2$** (por ejemplo, en un plano $1 : 100$, $1\\text{ cm}^2$ equivale a $1\\text{ m}^2$, **no** a $100\\text{ cm}^2$).'
        }
      ]
    },
    {
      id: 'sec-6-6',
      num: '6.6',
      title: 'Medición indirecta: sombras, espejos y rampas',
      summary: 'Modelar rayos de sol paralelos o leyes de reflexión con el criterio AA.',
      blocks: [
        {
          type: 'paragraph',
          text: 'A la misma hora del día, los rayos solares llegan paralelos y generan ángulos iguales con el suelo: por eso **$\\frac{\\text{altura árbol}}{\\text{sombra árbol}} = \\frac{\\text{altura persona}}{\\text{sombra persona}}$**. Del mismo modo, en un espejo plano en el suelo, el ángulo de incidencia iguala al de reflexión, formando dos triángulos rectángulos semejantes por **AA**.'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-geo6-1',
      code: 'E6.1',
      title: 'Cálculo de base paralela en Tales',
      difficulty: 'Básico',
      statement: 'En $\\triangle ABC$, se traza $DE \\parallel BC$ con $D$ sobre $AB$ y $E$ sobre $AC$. Si $AD = 4\\text{ cm}$, $DB = 6\\text{ cm}$ y $DE = 5\\text{ cm}$, ¿cuánto mide $BC$?',
      steps: [
        'Como usamos las bases paralelas, necesitamos el lado **completo**: $AB = AD + DB = 4 + 6 = 10\\text{ cm}$.',
        'Planteamos Tales: $\\frac{AD}{AB} = \\frac{DE}{BC} \\implies \\frac{4}{10} = \\frac{5}{BC}$.',
        'Despejamos: $BC = \\frac{5 \\cdot 10}{4} = 12{,}5\\text{ cm}$.'
      ],
      answer: '$12{,}5\\text{ cm}$',
      takeaway: 'Suma $AD + DB$ antes de armar la proporción cuando pidan una base paralela.'
    },
    {
      id: 'we-geo6-2',
      code: 'E6.2',
      title: 'Distancia real y área en un plano 1 : 200',
      difficulty: 'Intermedio',
      statement: 'En un plano arquitectónico a escala $1 : 200$, un salón rectangular mide $5\\text{ cm} \\times 3\\text{ cm}$. ¿Cuáles son sus dimensiones reales y su área real en $\\text{m}^2$?',
      steps: [
        'Escala $1 : 200$ significa $1\\text{ cm} = 200\\text{ cm} = 2\\text{ m}$.',
        'Dimensiones reales: $5 \\cdot 2 = 10\\text{ m}$ y $3 \\cdot 2 = 6\\text{ m}$.',
        'Área real: $10 \\cdot 6 = 60\\text{ m}^2$. (Comprobación: $A_{\\text{plano}} = 15\\text{ cm}^2$; $15 \\cdot 200^2 = 600.000\\text{ cm}^2 = 60\\text{ m}^2$.)'
      ],
      answer: '$10\\text{ m} \\times 6\\text{ m}$; área $= 60\\text{ m}^2$',
      takeaway: 'Convertir cada lado a metros primero hace que el área salga directa en $\\text{m}^2$.'
    },
    {
      id: 'we-geo6-3',
      code: 'E6.3',
      title: 'Razón de áreas de dos triángulos semejantes',
      difficulty: 'Intermedio',
      statement: 'Dos triángulos semejantes tienen perímetros $20\\text{ cm}$ y $30\\text{ cm}$. Si el área del triángulo menor es $16\\text{ cm}^2$, ¿cuál es el área del mayor?',
      steps: [
        'Razón de semejanza desde perímetros: $k = \\frac{30}{20} = \\frac{3}{2}$.',
        'Razón de áreas: $k^2 = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}$.',
        'Área del mayor: $A_2 = 16 \\cdot \\frac{9}{4} = 36\\text{ cm}^2$.'
      ],
      answer: '$36\\text{ cm}^2$',
      takeaway: 'Si las áreas fueran $16$ y $36$, la razón lineal es $\\sqrt{36/16} = 6/4 = 3/2$.'
    },
    {
      id: 'we-geo6-4',
      code: 'E6.4',
      title: 'Altura de un edificio mediante sombras',
      difficulty: 'Tipo PAES',
      statement: 'A la misma hora, un poste vertical de $2\\text{ m}$ proyecta una sombra de $1{,}2\\text{ m}$, mientras que un edificio proyecta una sombra de $15\\text{ m}$. ¿Cuál es la altura del edificio?',
      steps: [
        'Por criterio AA (ángulos de $90^\\circ$ y rayos solares paralelos), los triángulos son semejantes.',
        'Planteamos $\\frac{H}{15} = \\frac{2}{1{,}2}$.',
        'Despejamos: $H = \\frac{30}{1{,}2} = \\frac{300}{12} = 25\\text{ m}$.'
      ],
      answer: '$25\\text{ m}$',
      takeaway: 'Alinea siempre «altura / sombra = altura / sombra» o «altura / altura = sombra / sombra».'
    },
    {
      id: 'we-geo6-5',
      code: 'E6.5',
      title: 'Configuración de reloj de arena (moño)',
      difficulty: 'Tipo PAES',
      statement: 'Dos rectas paralelas $AB \\parallel CD$ se cortan con dos transversales $AD$ y $BC$ que se cruzan en $O$. Si $AO = 6$, $OD = 9$ y $AB = 8$, calcula $CD$.',
      steps: [
        'Por ángulos alternos internos, $\\triangle AOB \\sim \\triangle DOC$ (criterio AA).',
        'Lados homólogos: $\\frac{AO}{OD} = \\frac{AB}{CD} \\implies \\frac{6}{9} = \\frac{8}{CD}$.',
        'Despejamos: $CD = \\frac{8 \\cdot 9}{6} = 12$.'
      ],
      answer: '$12$',
      takeaway: 'Cuidado con la correspondencia cruzada: $A$ se corresponde con $D$ (no con $C$).'
    }
  ],
  demreQuestionIds: ['M1-ST-53', 'M1-ST-54', 'M1-USS26-49', 'M1-USS26-50'],
  traps: [
    {
      title: 'Usar AD/DB en lugar de AD/AB al comparar bases paralelas en Tales',
      wrong: '$\\frac{AD}{DB} = \\frac{DE}{BC}$.',
      right: '$\\frac{AD}{AB} = \\frac{DE}{BC}$ (donde $AB = AD + DB$).',
      explanation: '$DE$ es base del triángulo **pequeño** ($ADE$) y $BC$ del **grande** ($ABC$); siempre compara triángulo pequeño contra triángulo grande.'
    },
    {
      title: 'Multiplicar áreas por k en lugar de k²',
      wrong: 'En un plano $1 : 100$, un rectángulo de $2\\text{ cm}^2$ mide $200\\text{ cm}^2$ reales.',
      right: 'Mide $2 \\cdot 100^2 = 20.000\\text{ cm}^2 = 2\\text{ m}^2$.',
      explanation: 'Las escalas $1 : N$ son siempre **lineales**; para pasar a áreas eleva a $N^2$.'
    },
    {
      title: 'Emparejar lados que no son homólogos',
      wrong: 'En $\\triangle ABC \\sim \\triangle DEF$, pensar que $AB$ siempre corresponde a $EF$.',
      right: 'Sigue el orden de los vértices o los ángulos opuestos: $AB$ corresponde a $DE$.',
      explanation: 'Si la figura está girada o reflejada, marca primero los **ángulos iguales** con arcos.'
    },
    {
      title: 'No unificar unidades en escalas de mapas',
      wrong: 'Escala $1 : 50.000$: $4\\text{ cm}$ equivalen a $200.000\\text{ m}$.',
      right: '$4 \\cdot 50.000 = 200.000\\text{ cm} = 2.000\\text{ m} = 2\\text{ km}$.',
      explanation: 'Un mapa en cm entrega el resultado real **en cm** hasta que dividas por $100$ (m) o $100.000$ (km).'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Definición y razón de semejanza',
      items: [
        { name: 'Proporcionalidad de lados', expr: '$\\dfrac{DE}{AB} = \\dfrac{EF}{BC} = \\dfrac{DF}{AC} = k$', note: 'Ángulos correspondientes iguales.' },
        { name: 'Razón de perímetros', expr: '$\\dfrac{P_2}{P_1} = k$', note: 'También alturas y medianas.' },
        { name: 'Razón de alturas / bisectrices', expr: '$\\dfrac{h_2}{h_1} = k$', note: 'Toda medida lineal escala por $k$.' },
        { name: 'Razón de áreas', expr: '$\\dfrac{A_2}{A_1} = k^2$', note: 'Cuadrado de la razón lineal.' },
        { name: 'Razón de volúmenes (3D)', expr: '$\\dfrac{V_2}{V_1} = k^3$', note: 'Cubo de la razón lineal.' },
        { name: 'De razón de áreas a razón lineal', expr: '$k = \\sqrt{\\dfrac{A_2}{A_1}}$', note: 'Siempre raíz positiva.' }
      ]
    },
    {
      groupTitle: '2. Criterios de semejanza de triángulos',
      items: [
        { name: 'Criterio AA', expr: '$\\angle A = \\angle D \\;\\land\\; \\angle B = \\angle E$', note: 'El tercer ángulo sale igual por $180^\\circ$.' },
        { name: 'Criterio LAL', expr: '$\\dfrac{AB}{DE} = \\dfrac{AC}{DF} \\;\\land\\; \\angle A = \\angle D$', note: 'Ángulo **comprendido** entre ambos lados.' },
        { name: 'Criterio LLL', expr: '$\\dfrac{AB}{DE} = \\dfrac{BC}{EF} = \\dfrac{AC}{DF}$', note: 'Tres pares proporcionales.' },
        { name: 'Congruencia (caso $k = 1$)', expr: '$\\triangle ABC \\cong \\triangle DEF$', note: 'Igual forma y tamaño.' }
      ]
    },
    {
      groupTitle: '3. Teorema de Tales (rectas paralelas)',
      items: [
        { name: 'Rectas paralelas (3 o más)', expr: '$\\dfrac{AB}{BC} = \\dfrac{DE}{EF}$', note: 'Tramos proporcionales entre sí.' },
        { name: 'Triángulos anidados (tramos)', expr: '$\\dfrac{AD}{DB} = \\dfrac{AE}{EC}$', note: 'Con $DE \\parallel BC$.' },
        { name: 'Triángulos anidados (bases)', expr: '$\\dfrac{AD}{AB} = \\dfrac{AE}{AC} = \\dfrac{DE}{BC}$', note: 'Usar lado **completo** $AB$.' },
        { name: 'Reloj de arena ($AB \\parallel CD$)', expr: '$\\dfrac{AO}{OD} = \\dfrac{BO}{OC} = \\dfrac{AB}{CD}$', note: 'Triángulos opuestos por $O$.' }
      ]
    },
    {
      groupTitle: '4. Escalas en mapas y planos',
      items: [
        { name: 'Definición de escala', expr: '$E = \\dfrac{\\text{medida dibujo}}{\\text{medida real}} = \\dfrac{1}{N}$', note: 'Ambas en la **misma** unidad.' },
        { name: 'Medida real desde dibujo', expr: '$D_{\\text{real}} = N \\cdot d_{\\text{dibujo}}$', note: 'Luego convertir a m o km.' },
        { name: 'Área real desde plano', expr: '$A_{\\text{real}} = N^2 \\cdot A_{\\text{plano}}$', note: 'Escala al cuadrado.' },
        { name: 'Conversión rápida 1:100 / 1:100.000', expr: '$100\\text{ cm} = 1\\text{ m},\\; 10^5\\text{ cm} = 1\\text{ km}$', note: 'Quita $2$ ceros para m; $5$ para km.' }
      ]
    },
    {
      groupTitle: '5. Aplicaciones indirectas',
      items: [
        { name: 'Sombras simultáneas', expr: '$\\dfrac{H_1}{s_1} = \\dfrac{H_2}{s_2}$', note: 'Rayos paralelos (AA).' },
        { name: 'Espejo en el suelo', expr: '$\\dfrac{H}{D} = \\dfrac{h}{d}$', note: 'Ángulo incidencia = reflexión.' },
        { name: 'Pendiente de rampa', expr: '$\\dfrac{h_1}{d_1} = \\dfrac{h_2}{d_2}$', note: 'Altura por avance horizontal.' },
        { name: 'Área del trapecio en Tales', expr: '$\\dfrac{A_{\\triangle ADE}}{A_{\\text{trap } DBCE}} = \\dfrac{k^2}{1 - k^2}$', note: 'Con $k = AD / AB$.' }
      ]
    },
    {
      groupTitle: '6. Semejanza en triángulos rectángulos',
      items: [
        { name: 'Un ángulo agudo igual', expr: '$\\text{AA automático}$', note: 'Porque ambos tienen $90^\\circ$.' },
        { name: 'Altura sobre hipotenusa', expr: '$\\triangle ABC \\sim \\triangle ACH \\sim \\triangle CBH$', note: 'Tres triángulos semejantes.' },
        { name: 'Razón de áreas por hipotenusa', expr: '$\\dfrac{A_2}{A_1} = \\left(\\dfrac{c_2}{c_1}\\right)^2$', note: 'Válido para todo par semejante.' },
        { name: 'Círculos siempre semejantes', expr: '$\\dfrac{A_2}{A_1} = \\left(\\dfrac{r_2}{r_1}\\right)^2$', note: 'Todos los cuadrados también lo son.' }
      ]
    },
    {
      groupTitle: '7. Reglas de verificación',
      items: [
        { name: 'Sentido de $k$', expr: '$k > 1 \\text{ amplía};\\; 0 < k < 1 \\text{ reduce}$', note: 'Revisa antes de multiplicar.' },
        { name: 'Regla de correspondencia', expr: '$\\text{ángulos iguales} \\implies \\text{opuestos homólogos}$', note: 'Evita invertir fracciones.' },
        { name: 'Conversión $1\\text{ cm}^2$ en $1 : N$', expr: '$\\text{en m}^2 = \\left(\\dfrac{N}{100}\\right)^2$', note: 'Ejemplo: en $1:500$, $1\\text{ cm}^2 = 25\\text{ m}^2$.' },
        { name: 'Verificación proporcional', expr: '$a \\cdot d = b \\cdot c$', note: 'Producto cruzado exacto.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-geo6-1',
      prompt: 'Dos triángulos son semejantes en razón $1 : 3$. Si el menor tiene área $8\\text{ cm}^2$, ¿cuál es el área del mayor?',
      options: [
        { id: 'A', text: '$24\\text{ cm}^2$' },
        { id: 'B', text: '$48\\text{ cm}^2$' },
        { id: 'C', text: '$72\\text{ cm}^2$' },
        { id: 'D', text: '$96\\text{ cm}^2$' }
      ],
      correct: 'C',
      explanation: 'Las áreas van en razón $k^2 = 3^2 = 9$: $8 \\cdot 9 = 72\\text{ cm}^2$.'
    },
    {
      id: 'qc-geo6-2',
      prompt: 'En un mapa a escala $1 : 50.000$, dos pueblos están a $6\\text{ cm}$. ¿Cuál es la distancia real en **kilómetros**?',
      options: [
        { id: 'A', text: '$0{,}3\\text{ km}$' },
        { id: 'B', text: '$3\\text{ km}$' },
        { id: 'C', text: '$30\\text{ km}$' },
        { id: 'D', text: '$300\\text{ km}$' }
      ],
      correct: 'B',
      explanation: '$6 \\cdot 50.000 = 300.000\\text{ cm} = 3\\text{ km}$ (divide por $100.000$).'
    },
    {
      id: 'qc-geo6-3',
      prompt: 'En $\\triangle ABC$, $DE \\parallel BC$, $AD = 2$, $DB = 6$ y $BC = 16$. ¿Cuánto mide $DE$?',
      options: [
        { id: 'A', text: '$4$' },
        { id: 'B', text: '$5{,}3$' },
        { id: 'C', text: '$6$' },
        { id: 'D', text: '$8$' }
      ],
      correct: 'A',
      explanation: '$AB = 2 + 6 = 8$. $\\frac{2}{8} = \\frac{DE}{16} \\implies DE = 4$.'
    }
  ],
  guideTheory: {
    objective: 'Aplicar criterios de semejanza (AA, LAL, LLL), Teorema de Tales, razón de perímetros y áreas, y escalas en mapas y planos en problemas tipo PAES M1.',
    intro: 'Dos figuras semejantes conservan **todos sus ángulos** y escalan **todas sus longitudes** por la misma constante $k$. Recuerda siempre distinguir si la pregunta involucra tramos parciales o lados completos.',
    sections: [
      {
        num: '0.1',
        title: 'Teorema de Tales y razón k',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**Tramos paralelos ($DE \\parallel BC$):** $\\frac{AD}{DB} = \\frac{AE}{EC}$.',
              '**Con bases paralelas:** $\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC}$ (usa **$AB$ completo**).',
              '**Criterios de semejanza:** **AA**, **LAL** y **LLL**.'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 218 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo ABC con segmento paralelo DE">
          <rect width="218" height="118" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <polygon points="109,16 38,98 180,98" fill="#F4F4F4" stroke="#111111" stroke-width="1.4"/>
          <line x1="73.5" y1="57" x2="144.5" y2="57" stroke="#111111" stroke-width="1.8"/>
          <g font-family="sans-serif" font-size="8.8" font-weight="700" fill="#111111">
            <text x="109" y="13" text-anchor="middle">A</text>
            <text x="66" y="57" text-anchor="end">D</text><text x="152" y="57">E</text>
            <text x="31" y="102" text-anchor="end">B</text><text x="187" y="102">C</text>
            <text x="109" y="112" text-anchor="middle" font-size="8.2">DE ∥ BC → ΔADE ~ ΔABC</text>
          </g>
        </svg>`,
        sideCaption: 'Ángulos correspondientes iguales (AA).'
      },
      {
        num: '0.2',
        title: 'Escalas y potencias de la razón k',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Conversión según la dimensión medida',
            headers: ['Magnitud', 'Factor', 'Ejemplo en escala 1 : 100'],
            rows: [
              ['Longitud / Perímetro', '$k$', '$1\\text{ cm} \\to 100\\text{ cm} = 1\\text{ m}$'],
              ['Área / Superficie', '$k^2$', '$1\\text{ cm}^2 \\to 10.000\\text{ cm}^2 = 1\\text{ m}^2$'],
              ['Volumen (maqueta 3D)', '$k^3$', '$1\\text{ cm}^3 \\to 10^6\\text{ cm}^3 = 1\\text{ m}^3$']
            ]
          },
          {
            type: 'boxed',
            formula: '$$\\frac{P_2}{P_1} = k, \\qquad \\frac{A_2}{A_1} = k^2$$',
            note: 'En mapas: divide $\\text{cm}$ por $100.000$ para obtener $\\text{km}$.'
          }
        ]
      }
    ],
    criticalTips: [
      '**Jamás compares $\\frac{AD}{DB}$ con $\\frac{DE}{BC}$:** las bases paralelas exigen el lado completo $AB = AD + DB$.',
      '**En un mapa a escala $1 : N$**, el área real se obtiene multiplicando por **$N^2$**, nunca por $N$.',
      '**Ordena las letras por ángulo igual** antes de armar la proporción en triángulos girados.'
    ]
  },
  guideExercises: [
    {
      id: 'g-geo6-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En el triángulo $ABC$ de la figura, $DE \\parallel BC$. Si $AD = 6\\text{ cm}$, $DB = 3\\text{ cm}$ y $DE = 8\\text{ cm}$, ¿cuánto mide $BC$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 142" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo ABC con DE paralelo a BC, AD=6, DB=3, DE=8">
        <rect width="218" height="142" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <polygon points="109,18 32,118 186,118" fill="#F4F4F4" stroke="#111111" stroke-width="1.5"/>
        <line x1="58" y1="84" x2="160" y2="84" stroke="#111111" stroke-width="1.8"/>
        <g font-family="sans-serif" font-size="8.8" font-weight="700" fill="#111111">
          <text x="109" y="13" text-anchor="middle">A</text>
          <text x="51" y="84" text-anchor="end">D</text><text x="167" y="84">E</text>
          <text x="24" y="122" text-anchor="end">B</text><text x="193" y="122">C</text>
          <text x="72" y="50" text-anchor="end">6 cm</text>
          <text x="38" y="106" text-anchor="end">3 cm</text>
          <text x="109" y="78" text-anchor="middle">8 cm</text>
          <text x="109" y="134" text-anchor="middle">BC = ?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$4\\text{ cm}$' },
        { id: 'B', text: '$10\\text{ cm}$' },
        { id: 'C', text: '$12\\text{ cm}$' },
        { id: 'D', text: '$16\\text{ cm}$' }
      ],
      correct: 'C',
      hint: 'Primero suma $AB = 6 + 3 = 9\\text{ cm}$, luego plantea $\\frac{6}{9} = \\frac{8}{BC}$.',
      answer: '$12\\text{ cm}$',
      steps: [
        '**Paso 1: Calcular el lado completo $AB$.**\n$$AB = AD + DB = 6 + 3 = 9\\text{ cm}$$',
        '**Paso 2: Plantear la semejanza $\\triangle ADE \\sim \\triangle ABC$.**\n$$\\frac{AD}{AB} = \\frac{DE}{BC} \\implies \\frac{6}{9} = \\frac{8}{BC}$$',
        '**Paso 3: Despejar $BC$.**\n$$BC = \\frac{8 \\cdot 9}{6} = 12\\text{ cm}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Simplifica $\\frac{6}{9} = \\frac{2}{3}$: si $8$ es $\\frac{2}{3}$ de $BC$, entonces $BC = 12\\text{ cm}$.\n\n**Análisis de distractores:**\n• **Opción A ($4\\text{ cm}$):** Usa la trampa clásica $\\frac{6}{3} = \\frac{8}{BC} \\implies BC = 4$ (¡menor que $DE$!).\n• **Opción B ($10\\text{ cm}$):** Suma $8 + 2$ sin usar proporcionalidad.\n• **Opción D ($16\\text{ cm}$):** Duplica $DE$ creyendo que $D$ es el punto medio.'
    },
    {
      id: 'g-geo6-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Modelar',
      statement: 'En un plano de una casa a escala **$1 : 50$**, una cocina rectangular mide $8\\text{ cm}$ de largo por $6\\text{ cm}$ de ancho. ¿Cuál es el **área real** de la cocina en $\\text{m}^2$?',
      options: [
        { id: 'A', text: '$2{,}4\\text{ m}^2$' },
        { id: 'B', text: '$12\\text{ m}^2$' },
        { id: 'C', text: '$24\\text{ m}^2$' },
        { id: 'D', text: '$48\\text{ m}^2$' }
      ],
      correct: 'B',
      hint: '$1\\text{ cm} = 50\\text{ cm} = 0{,}5\\text{ m}$, así que $8\\text{ cm} = 4\\text{ m}$ y $6\\text{ cm} = 3\\text{ m}$.',
      answer: '$12\\text{ m}^2$',
      steps: [
        '**Paso 1: Convertir cada lado a metros reales.**\n• Largo: $8 \\cdot 50 = 400\\text{ cm} = 4\\text{ m}$.\n• Ancho: $6 \\cdot 50 = 300\\text{ cm} = 3\\text{ m}$.',
        '**Paso 2: Calcular el área real.**\n$$A = 4 \\cdot 3 = 12\\text{ m}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** En escala $1 : 50$, basta dividir los centímetros por $2$ para obtener metros ($8/2 = 4\\text{ m}$, $6/2 = 3\\text{ m}$).\n\n**Análisis de distractores:**\n• **Opción A ($2{,}4\\text{ m}^2$):** Multiplica $48 \\cdot 50 = 2.400\\text{ cm}^2$ y divide mal por $1.000$.\n• **Opción C ($24\\text{ m}^2$):** Duplica el resultado correcto.\n• **Opción D ($48\\text{ m}^2$):** Toma los $\\text{cm}^2$ del plano como si fueran $\\text{m}^2$.'
    },
    {
      id: 'g-geo6-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'En la figura, $AB \\parallel CD$ y los segmentos $AD$ y $BC$ se intersectan en $O$. Si $AO = 4\\text{ cm}$, $OD = 10\\text{ cm}$ y $CD = 15\\text{ cm}$, ¿cuánto mide $AB$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 142" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reloj de arena con paralelas AB y CD">
        <rect width="218" height="142" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="66" y1="26" x2="152" y2="26" stroke="#111111" stroke-width="2"/>
        <line x1="34" y1="114" x2="184" y2="114" stroke="#111111" stroke-width="2"/>
        <line x1="66" y1="26" x2="184" y2="114" stroke="#111111" stroke-width="1.3"/>
        <line x1="152" y1="26" x2="34" y2="114" stroke="#111111" stroke-width="1.3"/>
        <circle cx="109" cy="58" r="2.8" fill="#111111"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
          <text x="59" y="29" text-anchor="end">A</text><text x="159" y="29">B</text>
          <text x="109" y="19" text-anchor="middle">AB = ?</text>
          <text x="109" y="49" text-anchor="middle">O</text>
          <text x="27" y="117" text-anchor="end">C</text><text x="191" y="117">D</text>
          <text x="109" y="130" text-anchor="middle">15 cm</text>
          <text x="79" y="47" text-anchor="end">4</text>
          <text x="154" y="83">10</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$5\\text{ cm}$' },
        { id: 'B', text: '$6\\text{ cm}$' },
        { id: 'C', text: '$7{,}5\\text{ cm}$' },
        { id: 'D', text: '$9\\text{ cm}$' }
      ],
      correct: 'B',
      hint: 'Por AA, $\\triangle AOB \\sim \\triangle DOC$. Plantea $\\frac{AO}{OD} = \\frac{AB}{CD}$.',
      answer: '$6\\text{ cm}$',
      steps: [
        '**Paso 1: Identificar lados homólogos.**\nComo $AB \\parallel CD$, $\\angle A = \\angle D$ y $\\angle B = \\angle C$ (alternos internos), por lo tanto $\\triangle AOB \\sim \\triangle DOC$.',
        '**Paso 2: Plantear la proporción y despejar.**\n$$\\frac{4}{10} = \\frac{AB}{15} \\implies AB = \\frac{4 \\cdot 15}{10} = 6\\text{ cm}$$'
      ],
      demreTip: '**Estrategia DEMRE:** En la figura de reloj de arena, los segmentos de una **misma recta transversal** ($AO$ y $OD$) siempre van juntos en la misma razón.\n\n**Análisis de distractores:**\n• **Opción A ($5\\text{ cm}$):** Divide $15$ por $3$ sin usar la razón $\\frac{4}{10}$.\n• **Opción C ($7{,}5\\text{ cm}$):** Asume razón $1 : 2$ ($15/2 = 7{,}5$).\n• **Opción D ($9\\text{ cm}$):** Resta $15 - 6 = 9$ en vez de responder $AB$.'
    },
    {
      id: 'g-geo6-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'A la misma hora del día, un niño de $1{,}5\\text{ m}$ de estatura proyecta una sombra de $0{,}9\\text{ m}$ sobre un piso plano. Al mismo tiempo, un árbol proyecta una sombra de $4{,}8\\text{ m}$. ¿Cuál es la **altura** del árbol?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Semejanza de triángulos por sombras paralelas de un niño y un árbol">
        <rect width="430" height="124" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="26" y1="100" x2="404" y2="100" stroke="#111111" stroke-width="1.3"/>
        <!-- Niño -->
        <line x1="90" y1="100" x2="90" y2="70" stroke="#111111" stroke-width="2.2"/>
        <line x1="90" y1="70" x2="128" y2="100" stroke="#666666" stroke-width="1.1" stroke-dasharray="4 2"/>
        <text x="82" y="88" text-anchor="end" font-family="sans-serif" font-size="9" font-weight="700">1,5 m</text>
        <text x="109" y="114" text-anchor="middle" font-family="sans-serif" font-size="9">0,9 m</text>
        <!-- Árbol -->
        <line x1="250" y1="100" x2="250" y2="20" stroke="#111111" stroke-width="2.6"/>
        <line x1="250" y1="20" x2="380" y2="100" stroke="#666666" stroke-width="1.1" stroke-dasharray="4 2"/>
        <text x="242" y="62" text-anchor="end" font-family="sans-serif" font-size="9.5" font-weight="700">H = ?</text>
        <text x="315" y="114" text-anchor="middle" font-family="sans-serif" font-size="9">4,8 m</text>
      </svg>`,
      options: [
        { id: 'A', text: '$6{,}4\\text{ m}$' },
        { id: 'B', text: '$7{,}2\\text{ m}$' },
        { id: 'C', text: '$8{,}0\\text{ m}$' },
        { id: 'D', text: '$9{,}6\\text{ m}$' }
      ],
      correct: 'C',
      hint: 'Plantea $\\frac{H}{4{,}8} = \\frac{1{,}5}{0{,}9} = \\frac{5}{3}$.',
      answer: '$8{,}0\\text{ m}$',
      steps: [
        '**Paso 1: Simplificar la razón altura / sombra del niño.**\n$$\\frac{1{,}5}{0{,}9} = \\frac{15}{9} = \\frac{5}{3}$$',
        '**Paso 2: Aplicar la misma razón al árbol.**\n$$H = \\frac{5}{3} \\cdot 4{,}8 = 5 \\cdot 1{,}6 = 8{,}0\\text{ m}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando la sombra es más corta que el objeto ($0{,}9 < 1{,}5$), la altura **siempre** debe salir mayor que la sombra ($8{,}0 > 4{,}8$).\n\n**Análisis de distractores:**\n• **Opción A ($6{,}4\\text{ m}$):** Error de cálculo al multiplicar $1{,}6 \\cdot 4$.\n• **Opción B ($7{,}2\\text{ m}$):** Multiplica $4{,}8 \\cdot 1{,}5$ sin dividir por $0{,}9$.\n• **Opción D ($9{,}6\\text{ m}$):** Duplica $4{,}8$ asumiendo razón $2 : 1$.'
    },
    {
      id: 'g-geo6-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para calcular el área de un terreno rectangular representado en un plano a escala $1 : 200$ por un rectángulo de $20\\text{ cm}^2$, un estudiante realiza:\n\n**Paso 1:** Reconoce que la escala lineal es $k = 200$.\n**Paso 2:** Multiplica el área del plano por $k$: $20 \\cdot 200 = 4.000\\text{ cm}^2$.\n**Paso 3:** Convierte $4.000\\text{ cm}^2$ a metros cuadrados dividiendo por $10.000$.\n**Paso 4:** Concluye que el área real es $0{,}4\\text{ m}^2$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'B',
      hint: 'Para escalar un **área**, ¿se multiplica por $k$ o por $k^2$?',
      answer: 'Paso 2',
      steps: [
        '**Paso 1 (Correcto):** La escala lineal $1 : 200$ tiene factor $k = 200$.',
        '**Paso 2 (PRIMER ERROR):** Multiplicó el área por $k = 200$ en lugar de **$k^2 = 40.000$**. Lo correcto es $20 \\cdot 40.000 = 800.000\\text{ cm}^2 = 80\\text{ m}^2$.',
        '**Paso 3–4 (Arrastre):** La conversión $1\\text{ m}^2 = 10.000\\text{ cm}^2$ es correcta; el absurdo de $0{,}4\\text{ m}^2$ delata el error previo.'
      ],
      demreTip: '**Estrategia DEMRE:** Chequeo de sentido común: un terreno dibujado en un plano **no** puede medir menos de medio metro cuadrado.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Factor lineal correcto.\n• **Opción C (Paso 3):** Dividir por $10.000$ para pasar de $\\text{cm}^2$ a $\\text{m}^2$ es correcto.\n• **Opción D (Paso 4):** $4.000 / 10.000 = 0{,}4$ es aritméticamente correcto.'
    },
    {
      id: 'g-geo6-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'En un mapa a escala $1 : 250.000$, la distancia entre dos ciudades es de $8\\text{ cm}$. Si un ciclista viaja a una rapidez constante de $20\\text{ km/h}$, ¿cuánto tiempo tardará en ir de una ciudad a la otra?',
      options: [
        { id: 'A', text: '$0{,}5\\text{ h}$' },
        { id: 'B', text: '$1\\text{ h}$' },
        { id: 'C', text: '$1{,}5\\text{ h}$' },
        { id: 'D', text: '$2\\text{ h}$' }
      ],
      correct: 'B',
      hint: '$8 \\cdot 250.000 = 2.000.000\\text{ cm} = 20\\text{ km}$.',
      answer: '$1\\text{ h}$',
      steps: [
        '**Paso 1: Calcular la distancia real en cm y convertir a km.**\n$$d = 8 \\cdot 250.000 = 2.000.000\\text{ cm} = \\frac{2.000.000}{100.000} = 20\\text{ km}$$',
        '**Paso 2: Calcular el tiempo.**\n$$t = \\frac{d}{v} = \\frac{20\\text{ km}}{20\\text{ km/h}} = 1\\text{ hora}$$'
      ],
      demreTip: '**Estrategia DEMRE:** En $1 : 250.000$, cada $1\\text{ cm}$ equivale exactamente a $2{,}5\\text{ km}$: $8 \\cdot 2{,}5 = 20\\text{ km}$.\n\n**Análisis de distractores:**\n• **Opción A ($0{,}5\\text{ h}$):** Divide mal $20$ por $40$.\n• **Opción C ($1{,}5\\text{ h}$):** Error aritmético al multiplicar $8 \\cdot 2{,}5$.\n• **Opción D ($2\\text{ h}$):** Usa $1\\text{ cm} = 5\\text{ km}$ en vez de $2{,}5\\text{ km}$.'
    },
    {
      id: 'g-geo6-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Representar',
      statement: 'En el sistema de tres rectas paralelas $L_1 \\parallel L_2 \\parallel L_3$ cortadas por dos transversales, se cumple $AB = 6$, $BC = 9$ y $DE = 4$. ¿Cuánto mide $DF$ (el segmento **completo**)?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tres rectas paralelas cortadas por dos transversales (Teorema de Tales)">
        <rect width="430" height="132" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="36" y1="28" x2="394" y2="28" stroke="#111111" stroke-width="1.3"/>
        <line x1="36" y1="62" x2="394" y2="62" stroke="#111111" stroke-width="1.3"/>
        <line x1="36" y1="112" x2="394" y2="112" stroke="#111111" stroke-width="1.3"/>
        <line x1="110" y1="16" x2="176" y2="124" stroke="#111111" stroke-width="1.6"/>
        <line x1="308" y1="16" x2="250" y2="124" stroke="#111111" stroke-width="1.6"/>
        <g font-family="sans-serif" font-size="9" font-weight="700" fill="#111111">
          <text x="102" y="23">A</text><text x="122" y="57">B</text><text x="152" y="125">C</text>
          <text x="312" y="23">D</text><text x="291" y="57">E</text><text x="264" y="125">F</text>
          <text x="115" y="48" text-anchor="end">6</text>
          <text x="142" y="92" text-anchor="end">9</text>
          <text x="303" y="48">4</text>
          <text x="278" y="92">?</text>
          <text x="42" y="24" font-size="8.2">L₁</text><text x="42" y="58" font-size="8.2">L₂</text><text x="42" y="108" font-size="8.2">L₃</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$6$' },
        { id: 'B', text: '$8$' },
        { id: 'C', text: '$10$' },
        { id: 'D', text: '$12$' }
      ],
      correct: 'C',
      hint: 'Primero calcula $EF$ con $\\frac{6}{9} = \\frac{4}{EF} \\implies EF = 6$, y luego suma $DF = 4 + 6$.',
      answer: '$10$',
      steps: [
        '**Paso 1: Calcular $EF$ por Teorema de Tales.**\n$$\\frac{AB}{BC} = \\frac{DE}{EF} \\implies \\frac{6}{9} = \\frac{4}{EF} \\implies EF = \\frac{36}{6} = 6$$',
        '**Paso 2: Sumar para obtener $DF$.**\n$$DF = DE + EF = 4 + 6 = 10$$'
      ],
      demreTip: '**Estrategia DEMRE:** Subraya la palabra **completo** ($DF$): la opción A ($6$) es el tramo $EF$ y es la trampa clásica.\n\n**Análisis de distractores:**\n• **Opción A ($6$):** Entrega solo el tramo $EF$ sin sumar $DE = 4$.\n• **Opción B ($8$):** Error aritmético al despejar $EF$.\n• **Opción D ($12$):** Multiplica mal la razón.'
    },
    {
      id: 'g-geo6-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Dos pentágonos semejantes tienen áreas de $25\\text{ cm}^2$ y $81\\text{ cm}^2$. Si el perímetro del pentágono menor es $20\\text{ cm}$, ¿cuál es el perímetro del mayor?',
      options: [
        { id: 'A', text: '$32\\text{ cm}$' },
        { id: 'B', text: '$36\\text{ cm}$' },
        { id: 'C', text: '$45\\text{ cm}$' },
        { id: 'D', text: '$64{,}8\\text{ cm}$' }
      ],
      correct: 'B',
      hint: 'Primero saca la raíz cuadrada de la razón de áreas: $k = \\sqrt{\\frac{81}{25}} = \\frac{9}{5}$.',
      answer: '$36\\text{ cm}$',
      steps: [
        '**Paso 1: Determinar la razón de semejanza lineal $k$.**\n$$k^2 = \\frac{81}{25} \\implies k = \\sqrt{\\frac{81}{25}} = \\frac{9}{5}$$',
        '**Paso 2: Calcular el perímetro mayor.**\n$$P_2 = 20 \\cdot \\frac{9}{5} = 4 \\cdot 9 = 36\\text{ cm}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Las áreas te dan $k^2$, pero los perímetros solo usan $k$: ¡nunca olvides la raíz cuadrada!\n\n**Análisis de distractores:**\n• **Opción A ($32\\text{ cm}$):** Error de cálculo.\n• **Opción C ($45\\text{ cm}$):** Multiplica por $\\frac{9}{4}$ en vez de $\\frac{9}{5}$.\n• **Opción D ($64{,}8\\text{ cm}$):** Multiplica $20$ por $\\frac{81}{25}$ sin extraer raíz.'
    },
    {
      id: 'g-geo6-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'Una maqueta a escala $1 : 20$ de una piscina olímpica tiene una capacidad de $50$ litros. ¿Cuál es la capacidad **real** de la piscina en **$\\text{m}^3$**?',
      options: [
        { id: 'A', text: '$1\\text{ m}^3$' },
        { id: 'B', text: '$20\\text{ m}^3$' },
        { id: 'C', text: '$400\\text{ m}^3$' },
        { id: 'D', text: '$800\\text{ m}^3$' }
      ],
      correct: 'C',
      hint: 'En volumen, el factor es $k^3 = 20^3 = 8.000$. Multiplica $50\\text{ L} \\cdot 8.000$ y divide por $1.000$ para pasar a $\\text{m}^3$.',
      answer: '$400\\text{ m}^3$',
      steps: [
        '**Paso 1: Elevar la escala al cubo.**\n$$k^3 = 20^3 = 8.000$$',
        '**Paso 2: Calcular la capacidad real en litros.**\n$$V_{\\text{real}} = 50 \\cdot 8.000 = 400.000\\text{ L}$$',
        '**Paso 3: Convertir a metros cúbicos ($1\\text{ m}^3 = 1.000\\text{ L}$).**\n$$V_{\\text{real}} = \\frac{400.000}{1.000} = 400\\text{ m}^3$$'
      ],
      demreTip: '**Estrategia DEMRE:** Simplifica en una sola línea: $50\\text{ L} = 0{,}05\\text{ m}^3$, luego $0{,}05 \\cdot 8.000 = 400\\text{ m}^3$.\n\n**Análisis de distractores:**\n• **Opción A ($1\\text{ m}^3$):** Usa $k = 20$ (lineal) en vez de $k^3$.\n• **Opción B ($20\\text{ m}^3$):** Usa $k^2 = 400$ (área) en vez de $k^3$.\n• **Opción D ($800\\text{ m}^3$):** Duplica por error el resultado.'
    },
    {
      id: 'g-geo6-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'En el triángulo $ABC$, se traza un segmento $DE \\parallel BC$ de modo que el **área del triángulo $ADE$** sea exactamente la **mitad** del área del triángulo $ABC$. ¿Cuánto vale la razón $\\frac{AD}{AB}$?',
      options: [
        { id: 'A', text: '$\\dfrac{1}{2}$' },
        { id: 'B', text: '$\\dfrac{1}{4}$' },
        { id: 'C', text: '$\\dfrac{\\sqrt{2}}{2}$' },
        { id: 'D', text: '$\\dfrac{\\sqrt{3}}{2}$' }
      ],
      correct: 'C',
      hint: 'Como $\\triangle ADE \\sim \\triangle ABC$, se cumple $k^2 = \\frac{A_{ADE}}{A_{ABC}} = \\frac{1}{2}$. Despeja $k$ y racionaliza.',
      answer: '$\\dfrac{\\sqrt{2}}{2}$',
      steps: [
        '**Paso 1: Plantear la razón de áreas.**\n$$k^2 = \\left(\\frac{AD}{AB}\\right)^2 = \\frac{1}{2}$$',
        '**Paso 2: Extraer raíz cuadrada y racionalizar.**\n$$k = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\approx 0{,}707$$'
      ],
      demreTip: '**Estrategia DEMRE:** Intuitivamente, cortar a la mitad de la altura ($\\frac{1}{2}$) deja solo **$\\frac{1}{4}$** del área arriba y $\\frac{3}{4}$ abajo; para repartir mitad y mitad hay que bajar hasta $\\approx 70{,}7\\%$.\n\n**Análisis de distractores:**\n• **Opción A ($\\frac{1}{2}$):** Confunde razón de áreas con razón lineal.\n• **Opción B ($\\frac{1}{4}$):** Eleva al cuadrado en lugar de sacar raíz.\n• **Opción D ($\\frac{\\sqrt{3}}{2}$):** Corresponde a $\\frac{3}{4}$ del área, no a $\\frac{1}{2}$.'
    },
    {
      id: 'g-geo6-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'En el triángulo rectángulo $ABC$ (recto en $C$), se traza la altura $CD$ sobre la hipotenusa $AB$. Si $AD = 4\\text{ cm}$ y $DB = 9\\text{ cm}$, ¿cuánto mide la altura $CD$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 136" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo rectángulo con altura CD sobre hipotenusa AB">
        <rect width="218" height="136" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <polygon points="24,104 194,104 82,30" fill="#F4F4F4" stroke="#111111" stroke-width="1.5"/>
        <line x1="82" y1="30" x2="82" y2="104" stroke="#111111" stroke-width="1.6" stroke-dasharray="4 2"/>
        <rect x="82" y="94" width="10" height="10" fill="none" stroke="#111111" stroke-width="0.9"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
          <text x="19" y="109" text-anchor="end">A</text><text x="199" y="109">B</text>
          <text x="82" y="23" text-anchor="middle">C (90°)</text>
          <text x="82" y="118" text-anchor="middle">D</text>
          <text x="53" y="118" text-anchor="middle">4</text>
          <text x="138" y="118" text-anchor="middle">9</text>
          <text x="90" y="72">h = ?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$5\\text{ cm}$' },
        { id: 'B', text: '$6\\text{ cm}$' },
        { id: 'C', text: '$6{,}5\\text{ cm}$' },
        { id: 'D', text: '$7\\text{ cm}$' }
      ],
      correct: 'B',
      hint: 'Por semejanza $\\triangle ACD \\sim \\triangle CBD$, se cumple $\\frac{AD}{CD} = \\frac{CD}{DB} \\implies CD^2 = AD \\cdot DB$ (Teorema de Euclides).',
      answer: '$6\\text{ cm}$',
      steps: [
        '**Paso 1: Establecer la semejanza entre los dos triángulos interiores.**\nAmbos son rectángulos en $D$ y comparten ángulos complementarios: $\\triangle ACD \\sim \\triangle CBD$ (criterio AA).',
        '**Paso 2: Plantear la proporción para $h = CD$.**\n$$\\frac{AD}{h} = \\frac{h}{DB} \\implies h^2 = 4 \\cdot 9 = 36 \\implies h = 6\\text{ cm}$$'
      ],
      demreTip: '**Estrategia DEMRE:** La altura sobre la hipotenusa es siempre la **media geométrica** de las proyecciones: $h = \\sqrt{p \\cdot q}$ (se deduce en 1 línea de semejanza AA).\n\n**Análisis de distractores:**\n• **Opción A ($5$):** Resta $9 - 4$.\n• **Opción C ($6{,}5$):** Calcula el promedio aritmético $\\frac{4 + 9}{2}$ en vez del geométrico.\n• **Opción D ($7$):** Error aritmético.'
    },
    {
      id: 'g-geo6-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'En un patio, un foco de luz en el piso a $3\\text{ m}$ de un muro vertical proyecta la sombra de una estaca de $1{,}2\\text{ m}$ de altura que está ubicada a $1\\text{ m}$ del foco (entre el foco y el muro). ¿Qué **altura** alcanza la sombra de la estaca sobre el muro?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Foco en el piso proyectando sombra de una estaca sobre un muro vertical">
        <rect width="430" height="124" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="36" y1="100" x2="394" y2="100" stroke="#111111" stroke-width="1.3"/>
        <line x1="350" y1="100" x2="350" y2="18" stroke="#111111" stroke-width="2.4"/>
        <line x1="160" y1="100" x2="160" y2="73" stroke="#111111" stroke-width="2"/>
        <line x1="65" y1="100" x2="350" y2="18" stroke="#666666" stroke-width="1.2" stroke-dasharray="4 3"/>
        <circle cx="65" cy="100" r="4" fill="#111111"/>
        <g font-family="sans-serif" font-size="8.8" font-weight="700" fill="#111111">
          <text x="65" y="116" text-anchor="middle">Foco</text>
          <text x="112" y="114" text-anchor="middle">1 m</text>
          <text x="255" y="114" text-anchor="middle">2 m</text>
          <text x="153" y="88" text-anchor="end">1,2 m</text>
          <text x="358" y="62">H = ?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$2{,}4\\text{ m}$' },
        { id: 'B', text: '$3{,}0\\text{ m}$' },
        { id: 'C', text: '$3{,}6\\text{ m}$' },
        { id: 'D', text: '$4{,}8\\text{ m}$' }
      ],
      correct: 'C',
      hint: 'Es Tales en triángulos anidados: distancia del foco a la estaca $= 1\\text{ m}$, distancia del foco al muro $= 3\\text{ m}$.',
      answer: '$3{,}6\\text{ m}$',
      steps: [
        '**Paso 1: Identificar la razón lineal.**\n$$\\frac{d_{\\text{muro}}}{d_{\\text{estaca}}} = \\frac{3}{1} = 3$$',
        '**Paso 2: Calcular la altura de la sombra en el muro.**\n$$H = 3 \\cdot 1{,}2 = 3{,}6\\text{ m}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Dibuja el rayo desde el foco en el suelo pasando por la punta de la estaca hasta chocar el muro: verás de inmediato la figura clásica de Tales.\n\n**Análisis de distractores:**\n• **Opción A ($2{,}4$):** Usa la distancia estaca-muro ($2\\text{ m}$) en lugar de la distancia foco-muro ($3\\text{ m}$).\n• **Opción B ($3{,}0$):** Confunde la distancia al muro con la altura.\n• **Opción D ($4{,}8$):** Suma $1 + 3 = 4$ y multiplica por $1{,}2$.'
    }
  ]
};

export default SEMEJANZA_CHAPTER;
