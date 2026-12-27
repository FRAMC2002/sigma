/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo III: Geometría
 * Capítulo 02: Perímetros y Áreas de Figuras Planas
 */

const CUADRILATEROS_SVG = `
<svg viewBox="0 0 760 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fórmulas de área de triángulo, paralelogramo, rombo y trapecio">
  <rect x="0" y="0" width="760" height="156" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">FIGURAS PLANAS FUNDAMENTALES: BASE, ALTURA Y ÁREA</text>

  <g transform="translate(24,40)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <!-- Triángulo -->
    <rect x="0" y="0" width="166" height="100" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
    <polygon points="36,68 130,68 96,20" fill="#EDF4F0" stroke="#16382C" stroke-width="1.4"/>
    <line x1="96" y1="20" x2="96" y2="68" stroke="#7D2638" stroke-width="1.3" stroke-dasharray="3 2"/>
    <text x="83" y="80" font-size="9" fill="#3D3630">base b · altura h</text>
    <text x="83" y="93" font-size="10.2" font-weight="700" fill="#16382C">A = (b · h) / 2</text>

    <!-- Paralelogramo -->
    <g transform="translate(182,0)">
      <rect x="0" y="0" width="166" height="100" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <polygon points="28,68 118,68 138,20 48,20" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.4"/>
      <line x1="48" y1="20" x2="48" y2="68" stroke="#7D2638" stroke-width="1.3" stroke-dasharray="3 2"/>
      <text x="83" y="80" font-size="9" fill="#3D3630">altura h ⊥ base b</text>
      <text x="83" y="93" font-size="10.2" font-weight="700" fill="#8C6528">A = b · h</text>
    </g>

    <!-- Rombo -->
    <g transform="translate(364,0)">
      <rect x="0" y="0" width="166" height="100" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <polygon points="83,16 130,44 83,72 36,44" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.4"/>
      <line x1="36" y1="44" x2="130" y2="44" stroke="#16382C" stroke-width="1.1" stroke-dasharray="3 2"/>
      <line x1="83" y1="16" x2="83" y2="72" stroke="#16382C" stroke-width="1.1" stroke-dasharray="3 2"/>
      <text x="83" y="80" font-size="9" fill="#3D3630">diagonales D y d</text>
      <text x="83" y="93" font-size="10.2" font-weight="700" fill="#7D2638">A = (D · d) / 2</text>
    </g>

    <!-- Trapecio -->
    <g transform="translate(546,0)">
      <rect x="0" y="0" width="166" height="100" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <polygon points="50,20 116,20 138,68 28,68" fill="#EDF4F0" stroke="#16382C" stroke-width="1.4"/>
      <line x1="50" y1="20" x2="50" y2="68" stroke="#7D2638" stroke-width="1.3" stroke-dasharray="3 2"/>
      <text x="83" y="80" font-size="9" fill="#3D3630">bases B y b · alt. h</text>
      <text x="83" y="93" font-size="10.2" font-weight="700" fill="#16382C">A = ((B + b) / 2) · h</text>
    </g>
  </g>
</svg>`;

const CIRCULO_SECTOR_SVG = `
<svg viewBox="0 0 760 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Círculo, sector circular y corona circular">
  <rect x="0" y="0" width="760" height="156" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">CIRCUNFERENCIA, CÍRCULO, SECTOR Y CORONA CIRCULAR</text>

  <g transform="translate(26,40)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <!-- Círculo -->
    <rect x="0" y="0" width="222" height="100" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
    <circle cx="58" cy="50" r="32" fill="#EDF4F0" stroke="#16382C" stroke-width="1.8"/>
    <line x1="58" y1="50" x2="90" y2="50" stroke="#7D2638" stroke-width="1.6"/>
    <circle cx="58" cy="50" r="2.6" fill="#16382C"/>
    <text x="74" y="44" font-size="9.5" font-weight="700" fill="#7D2638">r</text>
    <text x="155" y="40" font-size="10" font-weight="700" fill="#16382C">P = 2πr</text>
    <text x="155" y="58" font-size="10.8" font-weight="700" fill="#7D2638">A = πr²</text>
    <text x="155" y="75" font-size="8.6" fill="#5D554B">d = 2r (diámetro)</text>

    <!-- Sector circular -->
    <g transform="translate(243,0)">
      <rect x="0" y="0" width="222" height="100" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <circle cx="58" cy="52" r="32" fill="none" stroke="#CFC7B8" stroke-width="1" stroke-dasharray="3 2"/>
      <path d="M 58 52 L 90 52 A 32 32 0 0 0 58 20 Z" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.8"/>
      <text x="69" y="45" font-size="8.6" font-weight="700" fill="#8C6528">α</text>
      <text x="155" y="38" font-size="9.5" font-weight="700" fill="#16382C">Arco = 2πr·(α/360°)</text>
      <text x="155" y="58" font-size="10" font-weight="700" fill="#8C6528">A = πr²·(α/360°)</text>
      <text x="155" y="75" font-size="8.5" fill="#5D554B">P sector = Arco + 2r</text>
    </g>

    <!-- Corona circular -->
    <g transform="translate(486,0)">
      <rect x="0" y="0" width="222" height="100" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <circle cx="58" cy="50" r="32" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.6"/>
      <circle cx="58" cy="50" r="17" fill="#FFFFFF" stroke="#16382C" stroke-width="1.3"/>
      <circle cx="58" cy="50" r="2.2" fill="#16382C"/>
      <text x="155" y="40" font-size="10" font-weight="700" fill="#16382C">Corona circular</text>
      <text x="155" y="59" font-size="10.2" font-weight="700" fill="#7D2638">A = π(R² − r²)</text>
      <text x="155" y="76" font-size="8.5" fill="#5D554B">R mayor, r menor</text>
    </g>
  </g>
</svg>`;

const AREAS_CHAPTER = {
  id: 'm1-geo-areas',
  axisId: 'm1-geometria',
  chapterNum: '02',
  volumeTitle: 'Tomo III · Eje de Geometría',
  unit: 'Figuras geométricas',
  title: 'Perímetros y Áreas de Figuras Planas',
  symbol: 'πr²',
  subtitle: 'Perímetro vs. área, triángulos, cuadriláteros, circunferencia, sector y corona circular, regiones sombreadas por sustracción y efecto del escalamiento k → k².',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '55–70 min',
  demreWeight: 'Muy alto (4–6 preguntas en M1)',
  symbology: [
    { symbol: '$P$', reading: 'Perímetro', meaning: 'Suma de las longitudes de **todo el contorno exterior** de una figura (en $\\text{cm},\\; \\text{m}$).' },
    { symbol: '$A$', reading: 'Área o superficie', meaning: 'Medida de la región interior encerrada por una figura (en $\\text{cm}^2,\\; \\text{m}^2$).' },
    { symbol: '$\\pi \\approx 3{,}14$', reading: 'Número pi', meaning: 'Constante que relaciona el perímetro con el diámetro: $\\pi = \\frac{P}{d}$. En PAES suele dejarse **expresado en función de $\\pi$**.' },
    { symbol: '$r,\\; d = 2r$', reading: 'Radio y diámetro', meaning: 'El radio une el centro con la circunferencia; el diámetro es exactamente el **doble** del radio.' },
    { symbol: '$\\alpha$', reading: 'Ángulo central (en grados)', meaning: 'Ángulo con vértice en el centro del círculo; determina la fracción $\\frac{\\alpha}{360^\\circ}$ del círculo completo.' },
    { symbol: '$B,\\; b,\\; h$', reading: 'Bases y altura', meaning: 'En trapecios, $B$ es base mayor, $b$ base menor y $h$ la distancia **perpendicular** entre ambas.' },
    { symbol: '$D,\\; d$', reading: 'Diagonales (rombo)', meaning: 'Segmentos que unen vértices opuestos; se cortan en $90^\\circ$ y en su punto medio.' },
    { symbol: '$1\\text{ m}^2 = 10^4\\text{ cm}^2$', reading: 'Conversión de áreas', meaning: 'Como $1\\text{ m} = 100\\text{ cm}$, al elevar al cuadrado resulta $100^2 = 10.000\\text{ cm}^2$.' }
  ],
  objectives: [
    'Distinguir sin error **perímetro** (longitud, unidad lineal) de **área** (superficie, unidad cuadrada).',
    'Calcular áreas y perímetros de **triángulos, paralelogramos, rombos y trapecios**, despejando lados o alturas desconocidos.',
    'Dominar **circunferencia, círculo, arco, sector circular y corona circular** dejando resultados exactos en función de $\\pi$.',
    'Resolver problemas de **figuras compuestas y áreas sombreadas** mediante descomposición o sustracción (todo menos lo blanco).',
    'Predecir cómo varían el perímetro ($\\times k$) y el área ($\\times k^2$) al escalar una figura.'
  ],
  sections: [
    {
      id: 'sec-2-1',
      num: '2.1',
      title: 'Perímetro vs. área y conversión de unidades cuadradas',
      summary: 'Contorno vs. interior, y la trampa más común al pasar de metros a centímetros cuadrados.',
      blocks: [
        {
          type: 'paragraph',
          text: 'El **perímetro** ($P$) mide el borde exterior de una región (piensa en cercar un terreno o enmarcar un cuadro), mientras que el **área** ($A$) mide la superficie interior (piensa en pintar una pared o poner pasto). Las líneas divisorias internas **no** se suman al perímetro exterior.'
        },
        {
          type: 'property',
          label: 'Regla de conversión de unidades de superficie',
          text: 'Si una longitud cambia por factor $f$, el área cambia por factor **$f^2$**: $$1\\text{ m} = 100\\text{ cm} \\implies 1\\text{ m}^2 = 100^2\\text{ cm}^2 = 10.000\\text{ cm}^2$$ Análogamente, $1\\text{ km}^2 = 10^6\\text{ m}^2$.'
        }
      ]
    },
    {
      id: 'sec-2-2',
      num: '2.2',
      title: 'Triángulos y cuadriláteros esenciales',
      summary: 'Una altura siempre forma 90° con su base correspondiente.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 2.1 — Fórmulas de área de las cuatro familias poligonales más preguntadas.',
          markup: CUADRILATEROS_SVG
        },
        {
          type: 'list',
          items: [
            '**Triángulo cualquiera:** $A = \\frac{b \\cdot h}{2}$ (la altura puede caer **fuera** del triángulo si es obtusángulo).',
            '**Triángulo equilátero de lado $a$:** $A = \\frac{a^2\\sqrt{3}}{4}$.',
            '**Cuadrado de lado $a$ y diagonal $d$:** $A = a^2 = \\frac{d^2}{2}$.',
            '**Trapecio:** la **mediana** es $m = \\frac{B + b}{2}$, por lo que $A = m \\cdot h$.'
          ]
        }
      ]
    },
    {
      id: 'sec-2-3',
      num: '2.3',
      title: 'Circunferencia, círculo, sector y corona circular',
      summary: 'Diferenciar perímetro de un sector (incluye dos radios) de la longitud de su arco.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 2.2 — Fórmulas exactas en función de π para regiones circulares.',
          markup: CIRCULO_SECTOR_SVG
        },
        {
          type: 'strategy',
          label: 'Atención: perímetro de una semicircunferencia o sector',
          text: 'El **arco** de un semicírculo mide $\\pi r$, pero el **perímetro** de la figura cerrada (semicírculo) es **$\\pi r + 2r$** (arco más diámetro).'
        }
      ]
    },
    {
      id: 'sec-2-4',
      num: '2.4',
      title: 'Áreas sombreadas: descomposición, sustracción y traslado',
      summary: 'Las tres técnicas para desarmar figuras raras de la PAES M1 en piezas simples.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 2.1 — Estrategia óptima según el tipo de figura sombreada',
          headers: ['Técnica', 'Cuándo usarla', 'Ejemplo clásico'],
          rows: [
            ['**Suma (descomposición)**', 'La figura se parte en rectángulos/triángulos sin solaparse', 'Planta en forma de «L» o «T»'],
            ['**Resta (sustracción)**', 'Región interior limpia dentro de un borde regular', 'Círculo inscrito en cuadrado: $a^2 - \\pi r^2$'],
            ['**Traslado / compensación**', 'Curvas congruentes que encajan al moverlas', 'Dos semicírculos iguales forman $1$ círculo']
          ]
        }
      ]
    },
    {
      id: 'sec-2-5',
      num: '2.5',
      title: 'Relación entre área y perímetro: ¿mismo perímetro implica misma área?',
      summary: 'Entre todos los rectángulos de igual perímetro, el cuadrado encierra el área máxima.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Un error clásico es creer que si dos figuras tienen igual perímetro, también tienen igual área. Compara un rectángulo de $1 \\times 9$ ($P = 20,\\; A = 9$) con un cuadrado de $5 \\times 5$ ($P = 20,\\; A = 25$). **A perímetro fijo**, entre los rectángulos el **cuadrado maximiza el área**, y entre todas las figuras planas el **círculo** logra la mayor área.'
        }
      ]
    },
    {
      id: 'sec-2-6',
      num: '2.6',
      title: 'Efecto del escalamiento y variaciones porcentuales',
      summary: 'Si el lado o radio se multiplica por k, el perímetro se multiplica por k y el área por k².',
      blocks: [
        {
          type: 'formula',
          label: 'Ley de escalamiento lineal vs. superficial',
          text: '$$L\' = k \\cdot L \\implies P\' = k \\cdot P \\qquad \\text{y} \\qquad A\' = k^2 \\cdot A$$'
        },
        {
          type: 'paragraph',
          text: 'Por ejemplo, si el radio de un círculo aumenta en un $20\\%$ ($k = 1{,}2$), su perímetro aumenta un $20\\%$, pero su área se multiplica por $(1{,}2)^2 = 1{,}44$, es decir, **aumenta un $44\\%$** (no un $20\\%$ ni un $40\\%$).'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-geo2-1',
      code: 'E2.1',
      title: 'Altura y base mayor en un trapecio',
      difficulty: 'Básico',
      statement: 'Un trapecio tiene área $90\\text{ cm}^2$, altura $6\\text{ cm}$ y base menor $11\\text{ cm}$. ¿Cuánto mide su base mayor $B$?',
      steps: [
        'Planteamos $A = \\frac{B + b}{2} \\cdot h$: $90 = \\frac{B + 11}{2} \\cdot 6 = 3(B + 11)$.',
        'Dividimos por $3$: $30 = B + 11$.',
        'Despejamos: $B = 19\\text{ cm}$.'
      ],
      answer: '$19\\text{ cm}$',
      takeaway: 'Simplificar $\\frac{6}{2} = 3$ antes de despejar hace la ecuación lineal trivial.'
    },
    {
      id: 'we-geo2-2',
      code: 'E2.2',
      title: 'Círculo inscrito en un cuadrado (área sombreada)',
      difficulty: 'Básico',
      statement: 'Un círculo está inscrito dentro de un cuadrado de lado $12\\text{ cm}$ (toca los cuatro lados). ¿Cuál es el área de la región exterior al círculo e interior al cuadrado?',
      steps: [
        'Área del cuadrado: $A_{\\text{cuad}} = 12^2 = 144\\text{ cm}^2$.',
        'El diámetro del círculo es igual al lado del cuadrado ($12\\text{ cm}$), por lo que $r = 6\\text{ cm}$.',
        'Área del círculo: $A_{\\text{círc}} = \\pi \\cdot 6^2 = 36\\pi\\text{ cm}^2$.',
        'Área pedida: $144 - 36\\pi\\text{ cm}^2$.'
      ],
      answer: '$(144 - 36\\pi)\\text{ cm}^2$',
      takeaway: 'El radio del círculo inscrito en un cuadrado siempre es la **mitad** del lado.'
    },
    {
      id: 'we-geo2-3',
      code: 'E2.3',
      title: 'Perímetro de una figura compuesta con semicírculo',
      difficulty: 'Intermedio',
      statement: 'Una ventana tiene forma de rectángulo de $4\\text{ m}$ de ancho por $3\\text{ m}$ de alto coronado por un semicírculo de diámetro $4\\text{ m}$. ¿Cuál es su perímetro exterior?',
      steps: [
        'Del rectángulo, solo $3$ lados son **exteriores**: base $4\\text{ m}$ y dos verticales de $3\\text{ m}$ ($4 + 3 + 3 = 10\\text{ m}$).',
        'La línea de unión interior **no** se cuenta en el perímetro exterior.',
        'Arco del semicírculo ($r = 2\\text{ m}$): $\\frac{2\\pi(2)}{2} = 2\\pi\\text{ m}$.',
        'Perímetro total: $(10 + 2\\pi)\\text{ m}$.'
      ],
      answer: '$(10 + 2\\pi)\\text{ m}$',
      takeaway: 'Recorre siempre con el dedo solo el contorno exterior para no sumar costuras internas.'
    },
    {
      id: 'we-geo2-4',
      code: 'E2.4',
      title: 'Área de un sector circular y longitud de arco',
      difficulty: 'Tipo PAES',
      statement: 'Un sector circular tiene radio $9\\text{ cm}$ y ángulo central de $120^\\circ$. Calcula su área y su perímetro.',
      steps: [
        'Fracción del círculo completo: $\\frac{120^\\circ}{360^\\circ} = \\frac{1}{3}$.',
        'Área del sector: $\\frac{1}{3} \\cdot \\pi (9)^2 = \\frac{81\\pi}{3} = 27\\pi\\text{ cm}^2$.',
        'Longitud del arco: $\\frac{1}{3} \\cdot 2\\pi(9) = 6\\pi\\text{ cm}$.',
        'Perímetro del sector (arco más dos radios): $(6\\pi + 18)\\text{ cm}$.'
      ],
      answer: 'Área $= 27\\pi\\text{ cm}^2$; Perímetro $= (6\\pi + 18)\\text{ cm}$',
      takeaway: 'Simplifica $\\frac{\\alpha}{360^\\circ}$ primero: $90^\\circ = \\frac{1}{4}$, $120^\\circ = \\frac{1}{3}$, $60^\\circ = \\frac{1}{6}$, $45^\\circ = \\frac{1}{8}$.'
    },
    {
      id: 'we-geo2-5',
      code: 'E2.5',
      title: 'Variación porcentual del área de un círculo',
      difficulty: 'Tipo PAES',
      statement: 'Si el diámetro de una pizza circular aumenta en un $50\\%$, ¿en qué porcentaje aumenta su área?',
      steps: [
        'Al aumentar el diámetro en $50\\%$, el radio también se multiplica por $k = 1{,}5$.',
        'El área nueva es $A\' = \\pi (1{,}5r)^2 = 2{,}25\\pi r^2 = 2{,}25\\,A$.',
        'Como $2{,}25 = 225\\%$, el aumento es $225\\% - 100\\% = 125\\%$.'
      ],
      answer: 'Aumenta en un $125\\%$',
      takeaway: 'Duplicar un lado/radio **cuadruplica** el área (+300%); aumentarlo 50% multiplica el área por $2{,}25$ (+125%).'
    }
  ],
  demreQuestionIds: ['M1-2026-45', 'M1-REG26-45', 'M1-2027-42', 'M1-ST-46'],
  traps: [
    {
      title: 'Usar el diámetro en lugar del radio en πr²',
      wrong: 'Círculo de diámetro $10$: $A = \\pi \\cdot 10^2 = 100\\pi$.',
      right: 'Radio $r = 5$: $A = \\pi \\cdot 5^2 = 25\\pi$.',
      explanation: 'El error de usar el diámetro en vez del radio multiplica el área por **$4$**.'
    },
    {
      title: 'Olvidar dividir por 2 en triángulos y rombos',
      wrong: 'Rombo de diagonales $10$ y $24$: $A = 10 \\cdot 24 = 240$.',
      right: '$A = \\frac{10 \\cdot 24}{2} = 120$.',
      explanation: 'Tanto el triángulo como el rombo equivalen exactamente a la **mitad** del rectángulo que los enmarca.'
    },
    {
      title: 'Sumar los lados interiores al perímetro de una figura compuesta',
      wrong: 'Dos cuadrados de lado $5$ pegados tienen perímetro $20 + 20 = 40$.',
      right: 'Al pegar dos cuadrados se oculta $1$ lado en cada uno: $P = 6 \\cdot 5 = 30$.',
      explanation: 'Solo las aristas del **borde exterior** forman parte del perímetro.'
    },
    {
      title: 'Convertir m² a cm² multiplicando solo por 100',
      wrong: '$0{,}5\\text{ m}^2 = 50\\text{ cm}^2$.',
      right: '$0{,}5\\text{ m}^2 = 0{,}5 \\cdot 10.000 = 5.000\\text{ cm}^2$.',
      explanation: 'Una superficie tiene dos dimensiones, así que el factor de conversión siempre va **al cuadrado** ($100^2$).'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Triángulos',
      items: [
        { name: 'Área general', expr: '$A = \\dfrac{b \\cdot h}{2}$', note: '$h \\perp b$ (altura correspondiente).' },
        { name: 'Triángulo rectángulo', expr: '$A = \\dfrac{a \\cdot b}{2}$', note: 'Producto de catetos dividido en $2$.' },
        { name: 'Triángulo equilátero', expr: '$A = \\dfrac{a^2\\sqrt{3}}{4},\\quad P = 3a$', note: 'Altura $h = \\frac{a\\sqrt{3}}{2}$.' },
        { name: 'Fórmula de Herón', expr: '$A = \\sqrt{s(s - a)(s - b)(s - c)}$', note: 'Semiperímetro $s = \\frac{a + b + c}{2}$.' },
        { name: 'Perímetro general', expr: '$P = a + b + c$', note: 'Suma de los tres lados.' }
      ]
    },
    {
      groupTitle: '2. Cuadrado y rectángulo',
      items: [
        { name: 'Cuadrado (lado $a$)', expr: '$P = 4a,\\quad A = a^2$', note: 'También $A = d^2 / 2$.' },
        { name: 'Rectángulo (lados $a, b$)', expr: '$P = 2(a + b),\\quad A = a \\cdot b$', note: 'Diagonal $d = \\sqrt{a^2 + b^2}$.' },
        { name: 'Lado de cuadrado desde área', expr: '$a = \\sqrt{A}$', note: 'Solo raíz positiva.' },
        { name: 'Máxima área a $P$ fijo', expr: '$\\text{cuadrado}$', note: 'Entre todos los rectángulos.' }
      ]
    },
    {
      groupTitle: '3. Paralelogramos, rombo y trapecio',
      items: [
        { name: 'Romboide / paralelogramo', expr: '$A = b \\cdot h,\\quad P = 2(a + b)$', note: '$h$ es altura, **no** lado inclinado.' },
        { name: 'Rombo (diagonales $D, d$)', expr: '$A = \\dfrac{D \\cdot d}{2},\\quad P = 4L$', note: 'También $A = L \\cdot h$.' },
        { name: 'Trapecio', expr: '$A = \\dfrac{B + b}{2} \\cdot h$', note: 'Mediana $m = \\frac{B + b}{2}$.' },
        { name: 'Deltoide (cometa)', expr: '$A = \\dfrac{D \\cdot d}{2}$', note: 'Diagonales perpendiculares.' }
      ]
    },
    {
      groupTitle: '4. Circunferencia y círculo',
      items: [
        { name: 'Perímetro (longitud)', expr: '$P = 2\\pi r = \\pi d$', note: 'Contorno de la circunferencia.' },
        { name: 'Área del círculo', expr: '$A = \\pi r^2 = \\dfrac{\\pi d^2}{4}$', note: 'Usar siempre radio $r = d/2$.' },
        { name: 'Semicírculo', expr: '$A = \\dfrac{\\pi r^2}{2},\\quad P = \\pi r + 2r$', note: 'Incluye el diámetro al cerrar.' },
        { name: 'Cuarto de círculo', expr: '$A = \\dfrac{\\pi r^2}{4},\\quad P = \\dfrac{\\pi r}{2} + 2r$', note: 'Incluye los dos radios.' }
      ]
    },
    {
      groupTitle: '5. Sectores, arcos y coronas',
      items: [
        { name: 'Longitud de arco', expr: '$L = 2\\pi r \\cdot \\dfrac{\\alpha}{360^\\circ}$', note: '$\\alpha$ en grados sexagesimales.' },
        { name: 'Área de sector circular', expr: '$A = \\pi r^2 \\cdot \\dfrac{\\alpha}{360^\\circ}$', note: 'También $A = \\frac{L \\cdot r}{2}$.' },
        { name: 'Perímetro de sector', expr: '$P = L + 2r$', note: 'Arco más dos radios.' },
        { name: 'Corona circular (anillo)', expr: '$A = \\pi(R^2 - r^2)$', note: '$R$: radio mayor; $r$: radio menor.' }
      ]
    },
    {
      groupTitle: '6. Unidades de superficie',
      items: [
        { name: 'Metros a centímetros²', expr: '$1\\text{ m}^2 = 10.000\\text{ cm}^2$', note: 'Multiplica o divide por $10^4$.' },
        { name: 'Centímetros a milímetros²', expr: '$1\\text{ cm}^2 = 100\\text{ mm}^2$', note: 'Factor $10^2$.' },
        { name: 'Kilómetros a metros²', expr: '$1\\text{ km}^2 = 1.000.000\\text{ m}^2$', note: 'Factor $10^6$.' },
        { name: 'Hectárea', expr: '$1\\text{ ha} = 10.000\\text{ m}^2$', note: 'Equivale a $100\\text{ m} \\times 100\\text{ m}$.' }
      ]
    },
    {
      groupTitle: '7. Escalamiento y polígonos regulares',
      items: [
        { name: 'Polígono regular', expr: '$A = \\dfrac{P \\cdot a_p}{2}$', note: '$a_p$: apotema (perpendicular al lado).' },
        { name: 'Hexágono regular (lado $a$)', expr: '$A = 6 \\cdot \\dfrac{a^2\\sqrt{3}}{4} = \\dfrac{3a^2\\sqrt{3}}{2}$', note: '$6$ triángulos equiláteros.' },
        { name: 'Escalamiento de perímetro', expr: '$P\' = k \\cdot P$', note: 'Relación lineal ($k$).' },
        { name: 'Escalamiento de área', expr: '$A\' = k^2 \\cdot A$', note: 'Relación cuadrática ($k^2$).' },
        { name: 'Radio desde perímetro $L$', expr: '$r = \\dfrac{L}{2\\pi},\\quad A = \\dfrac{L^2}{4\\pi}$', note: 'Clave en problemas literales DEMRE.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-geo2-1',
      prompt: 'Las diagonales de un rombo miden $14\\text{ cm}$ y $20\\text{ cm}$. ¿Cuál es su área?',
      options: [
        { id: 'A', text: '$68\\text{ cm}^2$' },
        { id: 'B', text: '$140\\text{ cm}^2$' },
        { id: 'C', text: '$280\\text{ cm}^2$' },
        { id: 'D', text: '$70\\text{ cm}^2$' }
      ],
      correct: 'B',
      explanation: '$A = \\frac{14 \\cdot 20}{2} = 140\\text{ cm}^2$.'
    },
    {
      id: 'qc-geo2-2',
      prompt: 'Si el lado de un cuadrado se **triplica**, ¿por cuánto se multiplica su área?',
      options: [
        { id: 'A', text: 'Por $3$' },
        { id: 'B', text: 'Por $6$' },
        { id: 'C', text: 'Por $9$' },
        { id: 'D', text: 'Por $12$' }
      ],
      correct: 'C',
      explanation: 'Con $k = 3$, el área se multiplica por $k^2 = 3^2 = 9$.'
    },
    {
      id: 'qc-geo2-3',
      prompt: '¿Cuál es el perímetro exacto de un **semicírculo** de radio $6\\text{ cm}$?',
      options: [
        { id: 'A', text: '$6\\pi\\text{ cm}$' },
        { id: 'B', text: '$(6\\pi + 12)\\text{ cm}$' },
        { id: 'C', text: '$(12\\pi + 12)\\text{ cm}$' },
        { id: 'D', text: '$18\\pi\\text{ cm}$' }
      ],
      correct: 'B',
      explanation: 'Arco semicircular $= \\pi r = 6\\pi$, más el diámetro $2r = 12$: $(6\\pi + 12)\\text{ cm}$.'
    }
  ],
  guideTheory: {
    objective: 'Calcular perímetros y áreas de figuras planas simples y compuestas, regiones circulares y variaciones por escalamiento en problemas tipo PAES M1.',
    intro: 'Esta síntesis concentra las fórmulas exactas que debes dominar para resolver los 12 ejercicios de la guía. Revisa siempre si piden **perímetro** o **área**, y si el resultado debe quedar en función de **$\\pi$**.',
    sections: [
      {
        num: '0.1',
        title: 'Tabla maestra de áreas y perímetros',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Fórmulas fundamentales de figuras planas',
            headers: ['Figura', 'Área', 'Perímetro / Observación'],
            rows: [
              ['Triángulo', '$\\frac{b \\cdot h}{2}$', 'Equilátero: $A = \\frac{a^2\\sqrt{3}}{4}$'],
              ['Cuadrado', '$a^2 = \\frac{d^2}{2}$', '$P = 4a$'],
              ['Rectángulo / Romboide', '$b \\cdot h$', '$h \\perp b$ (nunca lado inclinado)'],
              ['Rombo', '$\\frac{D \\cdot d}{2}$', '$P = 4L$ (diagonales $\\perp$)'],
              ['Trapecio', '$\\frac{B + b}{2} \\cdot h$', '$B, b$ bases paralelas'],
              ['Círculo', '$\\pi r^2$', '$P = 2\\pi r = \\pi d$']
            ]
          }
        ]
      },
      {
        num: '0.2',
        title: 'Sectores y coronas circulares',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**Sector circular ($\\alpha$ en grados):** $A = \\pi r^2 \\cdot \\frac{\\alpha}{360^\\circ}$.',
              '**Arco y perímetro del sector:** $L = 2\\pi r \\cdot \\frac{\\alpha}{360^\\circ}$; $P = L + 2r$.',
              '**Corona circular (anillo):** $A = \\pi(R^2 - r^2)$.'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 215 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Corona circular de radios R y r">
          <rect width="215" height="118" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <circle cx="72" cy="59" r="42" fill="#E6E6E6" stroke="#111111" stroke-width="1.4"/>
          <circle cx="72" cy="59" r="22" fill="#FFFFFF" stroke="#111111" stroke-width="1.2"/>
          <line x1="72" y1="59" x2="114" y2="59" stroke="#111111" stroke-width="1.2"/>
          <line x1="72" y1="59" x2="72" y2="37" stroke="#111111" stroke-width="1.2"/>
          <circle cx="72" cy="59" r="2.2" fill="#111111"/>
          <g font-family="serif" font-size="11" font-style="italic" font-weight="700" fill="#111111">
            <text x="98" y="54">R</text>
            <text x="64" y="49" text-anchor="end">r</text>
          </g>
          <text x="166" y="54" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700">Corona</text>
          <text x="166" y="69" text-anchor="middle" font-family="serif" font-size="10.5">π(R² − r²)</text>
        </svg>`,
        sideCaption: 'Resta de áreas concéntricas.'
      },
      {
        num: '0.3',
        title: 'Escalamiento y unidades de superficie',
        items: [
          {
            type: 'boxed',
            formula: '$$L\' = kL \\implies P\' = kP \\qquad \\text{y} \\qquad A\' = k^2 A$$',
            note: 'Conversión crítica: $1\\text{ m}^2 = 10.000\\text{ cm}^2$ (no $100$).'
          }
        ]
      }
    ],
    criticalTips: [
      '**No uses el diámetro $d$ en $\\pi r^2$:** divide siempre por $2$ para obtener $r$ antes de elevar al cuadrado.',
      '**En figuras compuestas**, las uniones interiores **no** cuentan para el perímetro exterior.',
      '**Al restar áreas sombreadas**, verifica si el espacio blanco forma un círculo completo o dos semicírculos congruentes.'
    ]
  },
  guideExercises: [
    {
      id: 'g-geo2-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Un trapecio rectángulo tiene base mayor $16\\text{ cm}$, base menor $10\\text{ cm}$ y altura $8\\text{ cm}$, como muestra la figura. ¿Cuál es su **área** y su **perímetro**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 136" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trapecio rectángulo de bases 10 y 16 cm y altura 8 cm">
        <rect width="218" height="136" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <polygon points="44,30 124,30 172,102 44,102" fill="#F4F4F4" stroke="#111111" stroke-width="1.6"/>
        <line x1="124" y1="30" x2="124" y2="102" stroke="#666666" stroke-width="1" stroke-dasharray="3 3"/>
        <rect x="44" y="92" width="10" height="10" fill="none" stroke="#111111" stroke-width="0.9"/>
        <rect x="44" y="30" width="10" height="10" fill="none" stroke="#111111" stroke-width="0.9"/>
        <g font-family="sans-serif" font-size="9.5" font-weight="700" fill="#111111">
          <text x="84" y="23" text-anchor="middle">10 cm</text>
          <text x="108" y="119" text-anchor="middle">16 cm</text>
          <text x="36" y="69" text-anchor="end">8 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: 'Área $104\\text{ cm}^2$; Perímetro $44\\text{ cm}$' },
        { id: 'B', text: 'Área $104\\text{ cm}^2$; Perímetro $42\\text{ cm}$' },
        { id: 'C', text: 'Área $208\\text{ cm}^2$; Perímetro $44\\text{ cm}$' },
        { id: 'D', text: 'Área $96\\text{ cm}^2$; Perímetro $40\\text{ cm}$' }
      ],
      correct: 'A',
      hint: 'Usa Pitágoras en el triángulo lateral de catetos $6$ y $8$ para hallar el lado oblicuo ($10$).',
      answer: '$104\\text{ cm}^2$ y $44\\text{ cm}$',
      steps: [
        '**Paso 1: Calcular el área del trapecio.**\n$$A = \\frac{16 + 10}{2} \\cdot 8 = 13 \\cdot 8 = 104\\text{ cm}^2$$',
        '**Paso 2: Hallar el lado oblicuo $L$ con Pitágoras.**\nLa diferencia de bases es $16 - 10 = 6\\text{ cm}$ y la altura es $8\\text{ cm}$:\n$$L = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$$',
        '**Paso 3: Sumar los cuatro lados exteriores.**\n$$P = 10 + 16 + 8 + 10 = 44\\text{ cm}$$'
      ],
      demreTip: '**Estrategia DEMRE:** En trapecios rectángulos, el lado oblicuo casi siempre sale de un trío pitagórico clásico ($6-8-10$).\n\n**Análisis de distractores:**\n• **Opción B ($42\\text{ cm}$):** Usa mal el lado oblicuo ($8$ en vez de $10$).\n• **Opción C ($208\\text{ cm}^2$):** Olvida dividir por $2$ en el área del trapecio.\n• **Opción D:** Calcula $12 \\cdot 8 = 96$ y confunde la mediana.'
    },
    {
      id: 'g-geo2-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'La figura muestra un cuadrado de lado $10\\text{ cm}$ al que se le ha inscrito un círculo completo tangente a los cuatro lados. ¿Cuál es el área de la región **sombreada**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 185 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cuadrado de lado 10 cm sombreado menos círculo inscrito">
        <rect width="185" height="152" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <rect x="42" y="18" width="100" height="100" fill="#CFCFCF" stroke="#111111" stroke-width="1.5"/>
        <circle cx="92" cy="68" r="50" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
        <text x="92" y="137" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#111111">lado = 10 cm</text>
      </svg>`,
      options: [
        { id: 'A', text: '$(100 - 100\\pi)\\text{ cm}^2$' },
        { id: 'B', text: '$(100 - 25\\pi)\\text{ cm}^2$' },
        { id: 'C', text: '$(100 - 10\\pi)\\text{ cm}^2$' },
        { id: 'D', text: '$(40 - 25\\pi)\\text{ cm}^2$' }
      ],
      correct: 'B',
      hint: 'Resta al área del cuadrado ($10^2$) el área del círculo de radio $r = 5$.',
      answer: '$(100 - 25\\pi)\\text{ cm}^2$',
      steps: [
        '**Paso 1: Calcular el área del cuadrado.**\n$$A_{\\text{cuad}} = 10^2 = 100\\text{ cm}^2$$',
        '**Paso 2: Determinar el radio y el área del círculo.**\nEl diámetro es $10\\text{ cm} \\implies r = 5\\text{ cm}$.\n$$A_{\\text{círc}} = \\pi (5)^2 = 25\\pi\\text{ cm}^2$$',
        '**Paso 3: Restar.**\n$$A_{\\text{sombreada}} = (100 - 25\\pi)\\text{ cm}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** Comprueba el signo: $100 - 25\\pi \\approx 100 - 78{,}5 = 21{,}5 > 0$, valor lógico para las cuatro esquinas.\n\n**Análisis de distractores:**\n• **Opción A:** Usa el diámetro ($10$) en lugar del radio ($5$), dando área negativa.\n• **Opción C:** Resta el perímetro del círculo ($10\\pi$) en vez del área.\n• **Opción D:** Usa el perímetro del cuadrado ($40$) en vez de su área ($100$).'
    },
    {
      id: 'g-geo2-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'En la figura, un rectángulo de $14\\text{ cm} \\times 6\\text{ cm}$ contiene un triángulo cuyos vértices inferiores coinciden con la base y su vértice superior toca el lado opuesto. ¿Cuál es el área **no sombreada** (las dos regiones triangulares blancas)?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 420 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rectángulo de 14 por 6 con triángulo interior sombreado">
        <rect width="420" height="124" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <rect x="85" y="20" width="250" height="78" fill="#FFFFFF" stroke="#111111" stroke-width="1.6"/>
        <polygon points="85,98 335,98 180,20" fill="#CFCFCF" stroke="#111111" stroke-width="1.4"/>
        <g font-family="sans-serif" font-size="10" font-weight="700" fill="#111111">
          <text x="210" y="114" text-anchor="middle">14 cm</text>
          <text x="76" y="62" text-anchor="end">6 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$28\\text{ cm}^2$' },
        { id: 'B', text: '$42\\text{ cm}^2$' },
        { id: 'C', text: '$56\\text{ cm}^2$' },
        { id: 'D', text: '$84\\text{ cm}^2$' }
      ],
      correct: 'B',
      hint: 'Todo triángulo con base y altura iguales a las del rectángulo ocupa exactamente la **mitad** del rectángulo.',
      answer: '$42\\text{ cm}^2$',
      steps: [
        '**Paso 1: Calcular el área del rectángulo completo.**\n$$A_{\\text{rect}} = 14 \\cdot 6 = 84\\text{ cm}^2$$',
        '**Paso 2: Calcular el área del triángulo sombreado.**\nNo importa en qué punto del lado superior esté el vértice: su altura sigue siendo $6\\text{ cm}$.\n$$A_{\\text{triáng}} = \\frac{14 \\cdot 6}{2} = 42\\text{ cm}^2$$',
        '**Paso 3: Obtener el área blanca.**\n$$A_{\\text{blanca}} = 84 - 42 = 42\\text{ cm}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** Este es un invariante geométrico clásico: mover el vértice superior sobre el lado paralelo **no cambia jamás el área** del triángulo (sigue siendo la mitad del rectángulo).\n\n**Análisis de distractores:**\n• **Opción A ($28\\text{ cm}^2$):** Calcula un tercio de $84$, creyendo que los tres triángulos son iguales.\n• **Opción C ($56\\text{ cm}^2$):** Calcula dos tercios de $84$.\n• **Opción D ($84\\text{ cm}^2$):** Informa el área del rectángulo completo sin restar.'
    },
    {
      id: 'g-geo2-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'La figura está formada por una **semicircunferencia mayor** de diámetro $12\\text{ cm}$ a la cual se le quitó una **semicircunferencia menor** de diámetro $6\\text{ cm}$ apoyada sobre la misma base. ¿Cuál es el **perímetro** completo de la región sombreada?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 420 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Semicírculo de diámetro 12 menos semicírculo interior de diámetro 6">
        <rect width="420" height="132" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Semicírculo mayor R=78, centro (210,98); menor r=39, centro (171,98) -->
        <path d="M 132 98 A 78 78 0 0 1 288 98 L 210 98 A 39 39 0 0 0 132 98 Z" fill="#D5D5D5" stroke="#111111" stroke-width="1.6"/>
        <line x1="132" y1="98" x2="288" y2="98" stroke="#111111" stroke-width="1" stroke-dasharray="3 3"/>
        <g font-family="sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="171" y="114">6 cm</text>
          <text x="249" y="114">6 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$9\\pi\\text{ cm}$' },
        { id: 'B', text: '$(9\\pi + 6)\\text{ cm}$' },
        { id: 'C', text: '$(18\\pi + 6)\\text{ cm}$' },
        { id: 'D', text: '$(9\\pi + 12)\\text{ cm}$' }
      ],
      correct: 'B',
      hint: 'El contorno exterior tiene tres partes: arco mayor ($R = 6$), arco menor ($r = 3$) y el segmento recto derecho ($6\\text{ cm}$).',
      answer: '$(9\\pi + 6)\\text{ cm}$',
      steps: [
        '**Paso 1: Calcular el arco mayor ($R = 6\\text{ cm}$).**\n$$L_1 = \\frac{2\\pi (6)}{2} = 6\\pi\\text{ cm}$$',
        '**Paso 2: Calcular el arco interior recortado ($r = 3\\text{ cm}$).**\n$$L_2 = \\frac{2\\pi (3)}{2} = 3\\pi\\text{ cm}$$',
        '**Paso 3: Sumar ambos arcos y el tramo recto de la base.**\nEl tramo recto de la derecha mide $12 - 6 = 6\\text{ cm}$.\n$$P = 6\\pi + 3\\pi + 6 = (9\\pi + 6)\\text{ cm}$$'
      ],
      demreTip: '**Estrategia DEMRE:** En figuras recortadas, los arcos **nunca se restan** para el perímetro: todo borde que toca el vacío se **suma**.\n\n**Análisis de distractores:**\n• **Opción A ($9\\pi$):** Omite el segmento recto de $6\\text{ cm}$ en la base derecha.\n• **Opción C ($18\\pi + 6$):** Olvida dividir por $2$ al calcular ambos arcos semicirculares.\n• **Opción D ($9\\pi + 12$):** Suma el diámetro completo ($12\\text{ cm}$) en lugar de solo el tramo recto exterior ($6\\text{ cm}$).'
    },
    {
      id: 'g-geo2-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para calcular el área de un sector circular de radio $12\\text{ cm}$ y ángulo central $60^\\circ$, una estudiante desarrolla los siguientes pasos:\n\n**Paso 1:** Determina la fracción del círculo: $\\frac{60^\\circ}{360^\\circ} = \\frac{1}{6}$.\n**Paso 2:** Calcula el área del círculo completo: $A = \\pi \\cdot 12^2 = 144\\pi\\text{ cm}^2$.\n**Paso 3:** Multiplica $\\frac{1}{6}$ por el **perímetro** del círculo: $\\frac{1}{6} \\cdot 24\\pi = 4\\pi$.\n**Paso 4:** Concluye que el área del sector es $4\\pi\\text{ cm}^2$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'C',
      hint: 'Compara lo que obtuvo en el Paso 2 ($144\\pi$) con lo que multiplicó en el Paso 3 ($24\\pi$).',
      answer: 'Paso 3',
      steps: [
        '**Paso 1 (Correcto):** $\\frac{60^\\circ}{360^\\circ} = \\frac{1}{6}$.',
        '**Paso 2 (Correcto):** $A_{\\text{círculo}} = \\pi \\cdot 12^2 = 144\\pi\\text{ cm}^2$.',
        '**Paso 3 (PRIMER ERROR):** Multiplicó $\\frac{1}{6}$ por $24\\pi$ (el perímetro), en vez de usar $144\\pi$ (el área). Lo correcto es $\\frac{144\\pi}{6} = 24\\pi\\text{ cm}^2$.',
        '**Paso 4 (Arrastre):** Solo reporta el resultado incorrecto del Paso 3 (que en realidad corresponde a la longitud del **arco**, $4\\pi\\text{ cm}$).'
      ],
      demreTip: '**Estrategia DEMRE:** Chequeo rápido de unidades: $\\text{arco} = 4\\pi\\text{ cm}$ (lineal) vs. $\\text{área} = 24\\pi\\text{ cm}^2$ (cuadrática).\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** La simplificación $\\frac{60}{360} = \\frac{1}{6}$ es exacta.\n• **Opción B (Paso 2):** $12^2 = 144$ está bien calculado.\n• **Opción D (Paso 4):** Solo transcribe el valor calculado en el Paso 3.'
    },
    {
      id: 'g-geo2-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'Un patio rectangular de $6\\text{ m} \\times 4\\text{ m}$ se cubrirá completamente con baldosas cuadradas de $50\\text{ cm}$ de lado, sin desperdicio. ¿Cuántas baldosas se necesitan?',
      options: [
        { id: 'A', text: '$48$' },
        { id: 'B', text: '$96$' },
        { id: 'C', text: '$120$' },
        { id: 'D', text: '$192$' }
      ],
      correct: 'B',
      hint: 'Convierte todo a **metros** ($50\\text{ cm} = 0{,}5\\text{ m}$) o todo a **centímetros** ($600 \\times 400$).',
      answer: '$96$ baldosas',
      steps: [
        '**Paso 1: Unificar unidades (en cm).**\nPatio: $600\\text{ cm} \\times 400\\text{ cm}$. Baldosa: $50\\text{ cm} \\times 50\\text{ cm}$.',
        '**Paso 2: Contar cuántas caben por fila y por columna.**\n• Por el largo: $\\frac{600}{50} = 12$ baldosas.\n• Por el ancho: $\\frac{400}{50} = 8$ baldosas.',
        '**Paso 3: Multiplicar.**\n$$12 \\cdot 8 = 96\\text{ baldosas}$$'
      ],
      demreTip: '**Estrategia DEMRE:** En problemas de baldosas, contar «cuántas caben por lado» es más rápido y menos propenso a errores que dividir áreas grandes ($240.000 / 2.500 = 96$).\n\n**Análisis de distractores:**\n• **Opción A ($48$):** Divide $24$ por $0{,}5$ en vez de $0{,}25$ (área de cada baldosa).\n• **Opción C ($120$):** Error al dividir $24 / 0{,}2$.\n• **Opción D ($192$):** Duplica innecesariamente el resultado correcto.'
    },
    {
      id: 'g-geo2-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'Se dispone de una cuerda de longitud $L$ para formar dos opciones: un **cuadrado** o un **círculo**. ¿Cuál es la razón entre el área del círculo y el área del cuadrado?',
      options: [
        { id: 'A', text: '$\\dfrac{4}{\\pi}$' },
        { id: 'B', text: '$\\dfrac{\\pi}{4}$' },
        { id: 'C', text: '$\\dfrac{2}{\\pi}$' },
        { id: 'D', text: '$\\pi$' }
      ],
      correct: 'A',
      hint: 'Cuadrado: lado $\\frac{L}{4} \\implies A_{\\text{cuad}} = \\frac{L^2}{16}$. Círculo: radio $\\frac{L}{2\\pi} \\implies A_{\\text{círc}} = \\frac{L^2}{4\\pi}$.',
      answer: '$\\dfrac{4}{\\pi}$',
      steps: [
        '**Paso 1: Área del cuadrado de perímetro $L$.**\n$$a = \\frac{L}{4} \\implies A_{\\text{cuad}} = \\left(\\frac{L}{4}\\right)^2 = \\frac{L^2}{16}$$',
        '**Paso 2: Área del círculo de perímetro $L$.**\n$$2\\pi r = L \\implies r = \\frac{L}{2\\pi} \\implies A_{\\text{círc}} = \\pi \\left(\\frac{L}{2\\pi}\\right)^2 = \\frac{L^2}{4\\pi}$$',
        '**Paso 3: Calcular la razón $A_{\\text{círc}} / A_{\\text{cuad}}$.**\n$$\\frac{L^2 / (4\\pi)}{L^2 / 16} = \\frac{16}{4\\pi} = \\frac{4}{\\pi} \\approx 1{,}27$$'
      ],
      demreTip: '**Estrategia DEMRE:** Comprobación lógica: el círculo **siempre** encierra más área que el cuadrado de igual perímetro, así que la razón debe ser **$> 1$** ($\\frac{4}{\\pi} \\approx 1{,}27 > 1$). Descarta al instante $\\frac{\\pi}{4} \\approx 0{,}79$.\n\n**Análisis de distractores:**\n• **Opción B ($\\frac{\\pi}{4}$):** Invierte la razón ($A_{\\text{cuad}} / A_{\\text{círc}}$).\n• **Opción C ($\\frac{2}{\\pi}$):** Olvida un factor $2$ al elevar $(2\\pi)^2$.\n• **Opción D ($\\pi$):** Error de cancelación entre $16$ y $4$.'
    },
    {
      id: 'g-geo2-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Un diseñador crea un sendero circular (corona) alrededor de una fuente de radio $3\\text{ m}$. Si el sendero tiene un ancho uniforme de $2\\text{ m}$, ¿cuál es el **área** del sendero?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 185 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fuente circular de radio 3 m rodeada por sendero de ancho 2 m">
        <rect width="185" height="152" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <circle cx="92" cy="70" r="52" fill="#D5D5D5" stroke="#111111" stroke-width="1.4"/>
        <circle cx="92" cy="70" r="30" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
        <line x1="92" y1="70" x2="122" y2="70" stroke="#111111" stroke-width="1.2"/>
        <line x1="122" y1="70" x2="144" y2="70" stroke="#111111" stroke-width="1.8"/>
        <circle cx="92" cy="70" r="2.2" fill="#111111"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="107" y="65">3 m</text>
          <text x="133" y="65">2 m</text>
          <text x="92" y="139" font-size="9.2">R = 3 + 2 = 5 m</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$4\\pi\\text{ m}^2$' },
        { id: 'B', text: '$16\\pi\\text{ m}^2$' },
        { id: 'C', text: '$25\\pi\\text{ m}^2$' },
        { id: 'D', text: '$40\\pi\\text{ m}^2$' }
      ],
      correct: 'B',
      hint: 'El radio exterior es $R = 3 + 2 = 5\\text{ m}$. Calcula $\\pi(R^2 - r^2)$.',
      answer: '$16\\pi\\text{ m}^2$',
      steps: [
        '**Paso 1: Identificar ambos radios.**\n• Radio interior (fuente): $r = 3\\text{ m}$.\n• Radio exterior (fuente + sendero): $R = 3 + 2 = 5\\text{ m}$.',
        '**Paso 2: Aplicar la fórmula de la corona circular.**\n$$A = \\pi(R^2 - r^2) = \\pi(5^2 - 3^2) = \\pi(25 - 9) = 16\\pi\\text{ m}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** No calcules $\\pi(R - r)^2$ (es un error clásico); siempre es diferencia de cuadrados: $\\pi(R^2 - r^2)$.\n\n**Análisis de distractores:**\n• **Opción A ($4\\pi$):** Calcula $\\pi(5 - 3)^2 = 4\\pi$.\n• **Opción C ($25\\pi$):** Es el área total (fuente + sendero) sin restar la fuente.\n• **Opción D ($40\\pi$):** Usa $R = 3 + 4 = 7$ ($49 - 9 = 40$), duplicando erróneamente el ancho del sendero.'
    },
    {
      id: 'g-geo2-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'En el cuadrado $ABCD$ de lado $8\\text{ cm}$, se trazan dos cuartos de círculo centrados en $A$ y en $C$ con radio $8\\text{ cm}$, formando una «hoja» sombreada. ¿Cuál es el área de la **hoja**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 185 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cuadrado de lado 8 cm con hoja sombreada formada por dos cuartos de círculo">
        <rect width="185" height="152" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <rect x="42" y="18" width="100" height="100" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/>
        <!-- Hoja intersección de cuarto círculo en A=(42,118) y C=(142,18), radio=100 -->
        <path d="M 42 18 A 100 100 0 0 1 142 118 A 100 100 0 0 1 42 18 Z" fill="#C9C9C9" stroke="#111111" stroke-width="1.4"/>
        <g font-family="sans-serif" font-size="9.5" font-weight="700" fill="#111111">
          <text x="34" y="122" text-anchor="end">A</text><text x="148" y="122">B</text>
          <text x="148" y="22">C</text><text x="34" y="22" text-anchor="end">D</text>
          <text x="92" y="137" text-anchor="middle">lado = 8 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$(32\\pi - 64)\\text{ cm}^2$' },
        { id: 'B', text: '$(64 - 16\\pi)\\text{ cm}^2$' },
        { id: 'C', text: '$(16\\pi - 32)\\text{ cm}^2$' },
        { id: 'D', text: '$32\\pi\\text{ cm}^2$' }
      ],
      correct: 'A',
      hint: 'Al sumar los dos cuartos de círculo cubres el cuadrado completo y la hoja **dos veces**: $A_{\\text{hoja}} = 2 \\cdot \\frac{\\pi \\cdot 8^2}{4} - 8^2$.',
      answer: '$(32\\pi - 64)\\text{ cm}^2$',
      steps: [
        '**Paso 1: Calcular la suma de los dos cuartos de círculo.**\nDos cuartos de círculo equivalen a **un semicírculo** de radio $8\\text{ cm}$:\n$$A_{\\text{semi}} = \\frac{\\pi \\cdot 8^2}{2} = 32\\pi\\text{ cm}^2$$',
        '**Paso 2: Aplicar principio de inclusión-exclusión.**\nAl sumar los dos sectores se cubre una vez cada región blanca y **dos veces** la hoja central:\n$$A_{\\text{hoja}} = A_{\\text{semi}} - A_{\\text{cuadrado}} = (32\\pi - 64)\\text{ cm}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** La fórmula general para la hoja inscrita en un cuadrado de lado $a$ es $a^2(\\frac{\\pi}{2} - 1) \\approx 0{,}57\\,a^2$. Aquí $0{,}57 \\cdot 64 \\approx 36{,}5$, coherente con un poco más de la mitad del cuadrado.\n\n**Análisis de distractores:**\n• **Opción B ($64 - 16\\pi$):** Corresponde al área de **una** región blanca (esquina), no de la hoja.\n• **Opción C ($16\\pi - 32$):** Calcula solo **media hoja** (entre la diagonal y un arco).\n• **Opción D ($32\\pi$):** Olvida restar el cuadrado ($64$).'
    },
    {
      id: 'g-geo2-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Se tiene un rectángulo de lados $a$ y $b$. Si el largo $a$ **aumenta en un $20\\%$** y el ancho $b$ **disminuye en un $20\\%$**, ¿qué afirmación sobre el nuevo rectángulo es **siempre verdadera**?',
      options: [
        { id: 'A', text: 'Su área no varía.' },
        { id: 'B', text: 'Su área disminuye en un $4\\%$.' },
        { id: 'C', text: 'Su perímetro no varía.' },
        { id: 'D', text: 'Su área aumenta en un $4\\%$.' }
      ],
      correct: 'B',
      hint: 'Multiplica los factores de variación: $1{,}2 \\cdot 0{,}8 = 0{,}96$.',
      answer: 'Su área disminuye en un $4\\%$.',
      steps: [
        '**Paso 1: Expresar las nuevas dimensiones.**\n$a\' = 1{,}2a$ y $b\' = 0{,}8b$.',
        '**Paso 2: Calcular la nueva área.**\n$$A\' = (1{,}2a)(0{,}8b) = 0{,}96\\,ab = 96\\%\\,A$$\nPor lo tanto, el área **siempre disminuye en un $4\\%$**, sin importar los valores iniciales de $a$ y $b$.',
        '**Paso 3: Verificar el perímetro (contraejemplo para C).**\n$P\' = 2(1{,}2a + 0{,}8b)$, que solo iguala a $2(a + b)$ si $a = b$.'
      ],
      demreTip: '**Estrategia DEMRE:** Subir $p\\%$ y bajar $p\\%$ **nunca** se compensa: el producto $(1 + \\frac{p}{100})(1 - \\frac{p}{100}) = 1 - \\frac{p^2}{10.000}$ siempre baja un $\\frac{p^2}{100}\\%$.\n\n**Análisis de distractores:**\n• **Opción A:** Error clásico de sumar $+20\\% - 20\\% = 0\\%$.\n• **Opción C:** Solo es cierta si el rectángulo original es un cuadrado ($a = b$).\n• **Opción D:** Invierte el signo del cambio ($0{,}96 < 1$).'
    },
    {
      id: 'g-geo2-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un círculo tiene área $A_1$. Si se construye un segundo círculo cuyo radio es tal que su área $A_2$ es **el doble** de $A_1$ ($A_2 = 2A_1$), ¿por qué factor se multiplicó el radio original?',
      options: [
        { id: 'A', text: '$2$' },
        { id: 'B', text: '$\\sqrt{2}$' },
        { id: 'C', text: '$4$' },
        { id: 'D', text: '$\\frac{\\sqrt{2}}{2}$' }
      ],
      correct: 'B',
      hint: 'Plantea $\\pi r_2^2 = 2\\pi r_1^2$ y despeja $\\frac{r_2}{r_1}$.',
      answer: '$\\sqrt{2}$',
      steps: [
        '**Paso 1: Igualar las expresiones de área.**\n$$\\pi r_2^2 = 2\\pi r_1^2$$',
        '**Paso 2: Cancelar $\\pi$ y despejar la razón.**\n$$\\left(\\frac{r_2}{r_1}\\right)^2 = 2 \\implies \\frac{r_2}{r_1} = \\sqrt{2}$$',
        '**Paso 3: Verificación.**\nSi $r_2 = \\sqrt{2}\\,r_1$, entonces $A_2 = \\pi (\\sqrt{2}\\,r_1)^2 = 2\\pi r_1^2 = 2A_1$.'
      ],
      demreTip: '**Estrategia DEMRE:** Al revés de $L \\to k^2 A$: cuando el **área** se multiplica por $m$, las **longitudes** (radio y perímetro) se multiplican por **$\\sqrt{m}$**.\n\n**Análisis de distractores:**\n• **Opción A ($2$):** Duplicar el radio **cuadruplica** el área ($4A_1$), no la duplica.\n• **Opción C ($4$):** Eleva $2^2$ en vez de sacar $\\sqrt{2}$.\n• **Opción D ($\\frac{\\sqrt{2}}{2}$):** Reduce el área a la **mitad**, no al doble.'
    },
    {
      id: 'g-geo2-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'En un **hexágono regular** de lado $4\\text{ cm}$, se traza un triángulo que une tres vértices alternos (formando un triángulo equilátero inscrito). ¿Cuál es la razón entre el área del hexágono y el área de ese triángulo?',
      options: [
        { id: 'A', text: '$3 : 2$' },
        { id: 'B', text: '$2 : 1$' },
        { id: 'C', text: '$3 : 1$' },
        { id: 'D', text: '$\\sqrt{3} : 1$' }
      ],
      correct: 'B',
      hint: 'Un hexágono regular se divide en $6$ triángulos equiláteros iguales desde el centro; observa cuántos ocupa el triángulo inscrito al doblar las tres puntas exteriores.',
      answer: '$2 : 1$',
      steps: [
        '**Paso 1: Calcular el área del hexágono regular ($a = 4$).**\nSon $6$ triángulos equiláteros de lado $4$:\n$$A_{\\text{hex}} = 6 \\cdot \\frac{4^2\\sqrt{3}}{4} = 24\\sqrt{3}\\text{ cm}^2$$',
        '**Paso 2: Calcular el área de los $3$ triángulos exteriores.**\nCada esquina exterior es un triángulo isósceles de lados $4, 4$ y ángulo $120^\\circ$ cuya área equivale exactamente a $\\frac{1}{6}$ del hexágono ($4\\sqrt{3}\\text{ cm}^2$). Como hay $3$ esquinas, suman $12\\sqrt{3}\\text{ cm}^2$.',
        '**Paso 3: Obtener el área del triángulo y la razón.**\n$$A_{\\text{triáng}} = 24\\sqrt{3} - 12\\sqrt{3} = 12\\sqrt{3}\\text{ cm}^2 \\implies \\frac{A_{\\text{hex}}}{A_{\\text{triáng}}} = \\frac{24\\sqrt{3}}{12\\sqrt{3}} = \\frac{2}{1}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Truco visual de olimpiada: si doblas las $3$ puntas exteriores del hexágono hacia el centro, cubren **exactamente** el triángulo equilátero inscrito. Por eso siempre es la **mitad** ($2 : 1$).\n\n**Análisis de distractores:**\n• **Opción A ($3 : 2$):** Confunde la proporción de triángulos.\n• **Opción C ($3 : 1$):** Cree que cada esquina exterior tiene el mismo tamaño que el triángulo central.\n• **Opción D ($\\sqrt{3} : 1$):** Confunde la razón de **lados** ($4\\sqrt{3} : 4$) con la razón de **áreas**.'
    }
  ]
};

export default AREAS_CHAPTER;
