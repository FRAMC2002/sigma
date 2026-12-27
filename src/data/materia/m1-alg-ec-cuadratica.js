/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo II: Álgebra y Funciones
 * Capítulo 08: Ecuaciones de Segundo Grado
 */

const METODOS_CUADRATICA_SVG = `
<svg viewBox="0 0 760 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Árbol de decisión para resolver ecuaciones cuadráticas">
  <rect x="0" y="0" width="760" height="132" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">RUTA RÁPIDA PARA RESOLVER ax² + bx + c = 0 (CON a ≠ 0)</text>

  <g font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <rect x="24" y="42" width="166" height="72" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.3"/>
    <text x="107" y="64" font-size="10.8" font-weight="700" fill="#16382C">1. ¿Falta b? (b = 0)</text>
    <text x="107" y="81" font-size="10" fill="#3D3630">ax² + c = 0</text>
    <text x="107" y="99" font-size="9.8" font-weight="600" fill="#16382C">Despeje + raíz (±√)</text>

    <rect x="206" y="42" width="166" height="72" rx="7" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.3"/>
    <text x="289" y="64" font-size="10.8" font-weight="700" fill="#8C6528">2. ¿Falta c? (c = 0)</text>
    <text x="289" y="81" font-size="10" fill="#3D3630">ax² + bx = 0</text>
    <text x="289" y="99" font-size="9.8" font-weight="600" fill="#8C6528">Factor común x → x₁ = 0</text>

    <rect x="388" y="42" width="166" height="72" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.3"/>
    <text x="471" y="64" font-size="10.8" font-weight="700" fill="#16382C">3. ¿Factorizable?</text>
    <text x="471" y="81" font-size="10" fill="#3D3630">x² + bx + c = 0</text>
    <text x="471" y="99" font-size="9.8" font-weight="600" fill="#16382C">(x + p)(x + q) = 0</text>

    <rect x="570" y="42" width="166" height="72" rx="7" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.3"/>
    <text x="653" y="64" font-size="10.8" font-weight="700" fill="#7D2638">4. Caso general</text>
    <text x="653" y="81" font-size="10" fill="#3D3630">Siempre funciona</text>
    <text x="653" y="99" font-size="9.8" font-weight="600" fill="#7D2638">Fórmula cuadrática (Δ)</text>
  </g>
</svg>`;

const DISCRIMINANTE_SVG = `
<svg viewBox="0 0 760 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interpretación gráfica del discriminante Delta">
  <rect x="0" y="0" width="760" height="156" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">DISCRIMINANTE Δ = b² − 4ac Y NÚMERO DE SOLUCIONES REALES</text>

  <!-- Caso Delta > 0 -->
  <g transform="translate(26,40)" font-family="IBM Plex Sans, sans-serif">
    <rect x="0" y="0" width="224" height="100" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.1"/>
    <line x1="22" y1="62" x2="202" y2="62" stroke="#3D3630" stroke-width="1"/>
    <path d="M 52 22 Q 112 108 172 22" fill="none" stroke="#16382C" stroke-width="2.2"/>
    <circle cx="80" cy="62" r="3.8" fill="#A67C37"/>
    <circle cx="144" cy="62" r="3.8" fill="#A67C37"/>
    <text x="112" y="20" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16382C">Δ &gt; 0</text>
    <text x="112" y="88" text-anchor="middle" font-size="9.8" font-weight="600" fill="#16382C">2 soluciones reales distintas</text>
  </g>

  <!-- Caso Delta = 0 -->
  <g transform="translate(268,40)" font-family="IBM Plex Sans, sans-serif">
    <rect x="0" y="0" width="224" height="100" rx="7" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.1"/>
    <line x1="22" y1="66" x2="202" y2="66" stroke="#3D3630" stroke-width="1"/>
    <path d="M 56 22 Q 112 110 168 22" fill="none" stroke="#A67C37" stroke-width="2.2"/>
    <circle cx="112" cy="66" r="4" fill="#16382C"/>
    <text x="112" y="20" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8C6528">Δ = 0</text>
    <text x="112" y="88" text-anchor="middle" font-size="9.8" font-weight="600" fill="#8C6528">1 solución real doble (tangente)</text>
  </g>

  <!-- Caso Delta < 0 -->
  <g transform="translate(510,40)" font-family="IBM Plex Sans, sans-serif">
    <rect x="0" y="0" width="224" height="100" rx="7" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.1"/>
    <line x1="22" y1="70" x2="202" y2="70" stroke="#3D3630" stroke-width="1"/>
    <path d="M 56 18 Q 112 94 168 18" fill="none" stroke="#7D2638" stroke-width="2.2"/>
    <text x="112" y="20" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7D2638">Δ &lt; 0</text>
    <text x="112" y="88" text-anchor="middle" font-size="9.8" font-weight="600" fill="#7D2638">0 soluciones reales (no corta)</text>
  </g>
</svg>`;

const EC_CUADRATICA_CHAPTER = {
  id: 'm1-alg-ec-cuadratica',
  axisId: 'm1-algebra',
  chapterNum: '08',
  volumeTitle: 'Tomo II · Eje de Álgebra y Funciones',
  unit: 'Ecuaciones cuadráticas',
  title: 'Ecuaciones de Segundo Grado',
  symbol: 'x²',
  subtitle: 'Resolución por despeje, factorización y fórmula general; análisis del discriminante Δ; propiedades de Cardano-Vieta y modelamiento de áreas y marcos.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '55–70 min',
  demreWeight: 'Alto (3–5 preguntas en M1)',
  symbology: [
    { symbol: '$ax^2 + bx + c = 0$', reading: 'Forma general ($a \\neq 0$)', meaning: 'Ecuación polinómica de grado $2$. Si $a = 0$, deja de ser cuadrática.' },
    { symbol: '$x_1,\\; x_2$', reading: 'Raíces o soluciones', meaning: 'Valores de $x$ que al reemplazarse hacen verdadera la igualdad.' },
    { symbol: '$\\pm$', reading: '«más o menos»', meaning: 'Resume dos valores posibles: uno con signo $+$ y otro con signo $-$.' },
    { symbol: '$\\Delta = b^2 - 4ac$', reading: 'Discriminante («delta»)', meaning: 'Determina cuántas soluciones reales tiene la ecuación según su signo.' },
    { symbol: '$A \\cdot B = 0$', reading: 'Propiedad del producto nulo', meaning: 'Un producto es cero **solo si** $A = 0$ o $B = 0$ (o ambos).' },
    { symbol: '$x_1 + x_2 = -\\frac{b}{a}$', reading: 'Suma de raíces (Vieta)', meaning: 'Permite hallar la suma de las soluciones sin resolver la ecuación.' },
    { symbol: '$x_1 \\cdot x_2 = \\frac{c}{a}$', reading: 'Producto de raíces (Vieta)', meaning: 'Permite hallar el producto de las soluciones directamente desde $a$ y $c$.' },
    { symbol: '$x > 0$', reading: 'Restricción geométrica', meaning: 'En problemas de lados, áreas o tiempos, se **descartan** las raíces negativas.' }
  ],
  objectives: [
    'Elegir el método más rápido para resolver $ax^2 + bx + c = 0$: despeje, factor común, trinomio o fórmula general.',
    'Aplicar la propiedad del **producto nulo** y evitar dividir por la incógnita $x$.',
    'Clasificar la naturaleza de las raíces usando el **discriminante** $\\Delta = b^2 - 4ac$.',
    'Resolver ecuaciones de la forma $(px + q)^2 = k$ sin desarrollar innecesariamente.',
    'Modelar problemas de **áreas rectangulares, senderos, marcos y números consecutivos**, validando cada raíz.'
  ],
  sections: [
    {
      id: 'sec-8-1',
      num: '8.1',
      title: 'Anatomía de la ecuación cuadrática y ruta de decisión',
      summary: 'Antes de usar la fórmula larga, identifica los coeficientes a, b y c.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Una **ecuación de segundo grado** en forma estándar se escribe $ax^2 + bx + c = 0$, con $a, b, c \\in \\mathbb{R}$ y $a \\neq 0$. El primer paso obligatorio es **llevar todos los términos a un mismo lado** e igualar a cero para leer sin error el signo de cada coeficiente.'
        },
        {
          type: 'svg',
          caption: 'Figura 8.1 — Jerarquía de métodos para ahorrar tiempo en la PAES M1.',
          markup: METODOS_CUADRATICA_SVG
        }
      ]
    },
    {
      id: 'sec-8-2',
      num: '8.2',
      title: 'Ecuaciones incompletas: puras (b = 0) y binomiales (c = 0)',
      summary: 'Los dos casos más frecuentes en ítems rápidos de la PAES M1.',
      blocks: [
        {
          type: 'list',
          items: [
            '**Pura ($ax^2 + c = 0$):** despeja $x^2 = -\\frac{c}{a}$. Si $-\\frac{c}{a} \\ge 0$, entonces $x = \\pm\\sqrt{-\\frac{c}{a}}$. ¡No olvides la raíz negativa!',
            '**Forma desplazada $(x - h)^2 = k$:** aplica raíz cuadrada directa $x - h = \\pm\\sqrt{k} \\implies x = h \\pm \\sqrt{k}$.',
            '**Binomial ($ax^2 + bx = 0$):** factoriza por $x$: $x(ax + b) = 0$. Sus dos soluciones son **siempre** $x_1 = 0$ y $x_2 = -\\frac{b}{a}$.'
          ]
        },
        {
          type: 'strategy',
          label: 'Prohibición absoluta: nunca dividas por x',
          text: 'Si en $x^2 = 5x$ divides ambos lados por $x$, obtienes solo $x = 5$ y **pierdes la solución $x = 0$**. Pasa todo a la izquierda y factoriza: $x(x - 5) = 0$.'
        }
      ]
    },
    {
      id: 'sec-8-3',
      num: '8.3',
      title: 'Resolución por factorización y propiedad del producto nulo',
      summary: 'El puente directo con el Capítulo 02 (Productos Notables y Factorización).',
      blocks: [
        {
          type: 'property',
          label: 'Propiedad del producto nulo',
          text: 'Para cualesquiera expresiones reales $A$ y $B$: $$A \\cdot B = 0 \\iff A = 0 \\;\\lor\\; B = 0$$ Esta propiedad **solo funciona con $0$** en el lado derecho (jamás con $6$ ni con $12$).'
        },
        {
          type: 'paragraph',
          text: 'Por ejemplo, para resolver $x^2 - 7x + 12 = 0$, buscamos dos números que **sumen $-7$** y **multipliquen $+12$**: son $-3$ y $-4$. Escribimos $(x - 3)(x - 4) = 0$, de donde $x_1 = 3$ y $x_2 = 4$.'
        }
      ]
    },
    {
      id: 'sec-8-4',
      num: '8.4',
      title: 'Fórmula general y discriminante Δ',
      summary: 'La herramienta universal que resuelve cualquier ecuación cuadrática.',
      blocks: [
        {
          type: 'formula',
          label: 'Fórmula general de Bhaskara',
          text: '$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}, \\qquad \\Delta = b^2 - 4ac$$'
        },
        {
          type: 'svg',
          caption: 'Figura 8.2 — Relación entre el signo del discriminante y los cortes de la parábola con el eje X.',
          markup: DISCRIMINANTE_SVG
        },
        {
          type: 'table',
          caption: 'Tabla 8.1 — Clasificación de raíces según el discriminante Δ',
          headers: ['Condición', 'Tipo de soluciones reales', 'Cantidad'],
          rows: [
            ['$\\Delta > 0$', 'Reales y **distintas** (si $\\Delta$ es cuadrado perfecto, son racionales)', '$2$'],
            ['$\\Delta = 0$', 'Reales e **iguales** (raíz doble, $x = -\\frac{b}{2a}$)', '$1$'],
            ['$\\Delta < 0$', 'No tiene soluciones en $\\mathbb{R}$', '$0$']
          ]
        }
      ]
    },
    {
      id: 'sec-8-5',
      num: '8.5',
      title: 'Propiedades de Cardano-Vieta',
      summary: 'Suma y producto de raíces al instante, ideales para preguntas con parámetros.',
      blocks: [
        {
          type: 'formula',
          label: 'Relaciones entre coeficientes y raíces',
          text: '$$x_1 + x_2 = -\\frac{b}{a} \\qquad \\text{y} \\qquad x_1 \\cdot x_2 = \\frac{c}{a}$$'
        },
        {
          type: 'paragraph',
          text: 'Además, si te dan las dos raíces $r_1$ y $r_2$ y te piden reconstruir una ecuación cuadrática, basta escribir $(x - r_1)(x - r_2) = 0$, es decir, $x^2 - (r_1 + r_2)x + r_1 r_2 = 0$.'
        }
      ]
    },
    {
      id: 'sec-8-6',
      num: '8.6',
      title: 'Modelamiento de áreas, marcos y validación contextual',
      summary: 'Cómo traducir enunciados geométricos y descartar soluciones imposibles.',
      blocks: [
        {
          type: 'list',
          items: [
            '**Áreas rectangulares:** define una variable ($x$ = ancho), expresa el largo ($x + d$), plantea $x(x + d) = A$ y ordena a cero.',
            '**Senderos o marcos de ancho uniforme $x$:** si el borde rodea una figura de $L \\times A$ por los **cuatro lados**, las nuevas dimensiones son $(L + 2x)$ y $(A + 2x)$ (no $+x$).',
            '**Validación obligatoria:** resuelve algebraicamente y luego descarta toda solución que haga negativa o nula una longitud o tiempo. Finalmente, lee si preguntan por $x$, por el largo o por el perímetro.'
          ]
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-alg8-1',
      code: 'E8.1',
      title: 'Ecuación desplazada con raíz cuadrada directa',
      difficulty: 'Básico',
      statement: 'Resuelve $(x - 5)^2 - 49 = 0$.',
      steps: [
        'Aislamos el cuadrado: $(x - 5)^2 = 49$.',
        'Aplicamos raíz cuadrada considerando ambos signos: $x - 5 = \\pm 7$.',
        'Separamos: $x_1 = 5 + 7 = 12$ y $x_2 = 5 - 7 = -2$.'
      ],
      answer: '$x_1 = 12,\\; x_2 = -2$',
      takeaway: 'No expandas $(x - 5)^2$ si la ecuación ya está completada como cuadrado.'
    },
    {
      id: 'we-alg8-2',
      code: 'E8.2',
      title: 'Ecuación incompleta binomial sin perder el cero',
      difficulty: 'Básico',
      statement: 'Halla todas las soluciones de $3x^2 = 12x$.',
      steps: [
        'Igualamos a cero: $3x^2 - 12x = 0$.',
        'Factorizamos por máximo factor común $3x$: $3x(x - 4) = 0$.',
        'Aplicamos producto nulo: $3x = 0 \\implies x_1 = 0$, o $x - 4 = 0 \\implies x_2 = 4$.'
      ],
      answer: '$x_1 = 0,\\; x_2 = 4$',
      takeaway: 'Jamás dividas por $x$ una ecuación cuadrática.'
    },
    {
      id: 'we-alg8-3',
      code: 'E8.3',
      title: 'Parámetro k para una única solución real',
      difficulty: 'Intermedio',
      statement: 'Determina los valores de $k$ para que $x^2 + kx + 9 = 0$ tenga exactamente una solución real.',
      steps: [
        'Una solución real doble equivale a $\\Delta = 0$.',
        'Con $a = 1$, $b = k$, $c = 9$: $\\Delta = k^2 - 4(1)(9) = k^2 - 36 = 0$.',
        'Despejamos: $k^2 = 36 \\implies k = 6$ o $k = -6$.'
      ],
      answer: '$k = 6$ o $k = -6$',
      takeaway: 'Al despejar $k^2 = 36$ aparecen dos valores posibles para $k$.'
    },
    {
      id: 'we-alg8-4',
      code: 'E8.4',
      title: 'Terreno rectangular y perímetro final',
      difficulty: 'Tipo PAES',
      statement: 'Un terreno rectangular mide $5\\text{ m}$ más de largo que de ancho y tiene un área de $84\\text{ m}^2$. ¿Cuál es su perímetro?',
      steps: [
        'Ancho $= x$, largo $= x + 5$ (con $x > 0$).',
        'Ecuación de área: $x(x + 5) = 84 \\implies x^2 + 5x - 84 = 0$.',
        'Factorizamos: $(x + 12)(x - 7) = 0 \\implies x_1 = -12$ (descartada), $x_2 = 7$.',
        'Dimensiones: $7\\text{ m}$ y $12\\text{ m}$. Perímetro: $2(7 + 12) = 38\\text{ m}$.'
      ],
      answer: '$38\\text{ m}$',
      takeaway: 'Relee siempre la pregunta final: aquí no piden $x$, sino el perímetro.'
    },
    {
      id: 'we-alg8-5',
      code: 'E8.5',
      title: 'Fórmula general con raíz no exacta',
      difficulty: 'Tipo PAES',
      statement: 'Determina la suma y las soluciones de $2x^2 - 6x + 3 = 0$.',
      steps: [
        'Identificamos $a = 2,\\; b = -6,\\; c = 3$.',
        'Discriminante: $\\Delta = (-6)^2 - 4(2)(3) = 36 - 24 = 12$.',
        'Aplicamos la fórmula: $x = \\frac{6 \\pm \\sqrt{12}}{4} = \\frac{6 \\pm 2\\sqrt{3}}{4} = \\frac{3 \\pm \\sqrt{3}}{2}$.',
        'Verificamos suma por Vieta: $x_1 + x_2 = -\\frac{-6}{2} = 3$, que coincide con $\\frac{3+\\sqrt{3}}{2} + \\frac{3-\\sqrt{3}}{2} = 3$.'
      ],
      answer: '$x = \\frac{3 \\pm \\sqrt{3}}{2}$ (suma $= 3$)',
      takeaway: 'Simplifica siempre $\\sqrt{12} = 2\\sqrt{3}$ antes de dividir numerador y denominador.'
    }
  ],
  demreQuestionIds: ['M1-2026-42', 'M1-REG26-41', 'M1-REG26-43', 'M1-2027-34'],
  traps: [
    {
      title: 'Dividir ambos lados por x',
      wrong: '$x^2 = 7x \\implies x = 7$ (una sola solución).',
      right: '$x^2 - 7x = 0 \\implies x(x - 7) = 0 \\implies x = 0$ o $x = 7$.',
      explanation: 'Al dividir por $x$ supones $x \\neq 0$ y pierdes la raíz $x = 0$.'
    },
    {
      title: 'Olvidar el signo negativo en b²',
      wrong: 'Si $b = -5$, entonces $b^2 = -25$.',
      right: 'Si $b = -5$, entonces $b^2 = (-5)^2 = +25$.',
      explanation: 'Todo número real elevado al cuadrado es no negativo; usa siempre paréntesis al sustituir.'
    },
    {
      title: 'No sumar 2x en marcos o senderos',
      wrong: 'Un cuadro de $10 \\times 8$ con marco de ancho $x$ tiene largo $10 + x$.',
      right: 'El marco rodea ambos extremos: largo $10 + 2x$ y ancho $8 + 2x$.',
      explanation: 'Cada dimensión recibe $x$ por un lado y $x$ por el lado opuesto ($x + x = 2x$).'
    },
    {
      title: 'Igualar factores a un número distinto de cero',
      wrong: '$(x - 2)(x + 1) = 4 \\implies x - 2 = 4$ o $x + 1 = 4$.',
      right: 'Primero expandir e igualar a cero: $x^2 - x - 6 = 0 \\implies (x - 3)(x + 2) = 0$.',
      explanation: 'La propiedad del producto nulo **solo** aplica cuando el producto es igual a $0$.'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Forma general y casos incompletos',
      items: [
        { name: 'Forma general', expr: '$ax^2 + bx + c = 0,\\; a \\neq 0$', note: 'Siempre igualar a cero primero.' },
        { name: 'Incompleta pura ($b = 0$)', expr: '$x^2 = -\\dfrac{c}{a} \\implies x = \\pm\\sqrt{-\\dfrac{c}{a}}$', note: 'Requiere $-c/a \\ge 0$ en $\\mathbb{R}$.' },
        { name: 'Incompleta binomial ($c = 0$)', expr: '$x(ax + b) = 0 \\implies x_1 = 0,\\; x_2 = -\\dfrac{b}{a}$', note: 'Siempre tiene a $0$ como solución.' },
        { name: 'Cuadrado desplazado', expr: '$(x - h)^2 = k \\implies x = h \\pm \\sqrt{k}$', note: 'Requiere $k \\ge 0$.' }
      ]
    },
    {
      groupTitle: '2. Fórmula general y discriminante',
      items: [
        { name: 'Fórmula de Bhaskara', expr: '$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$', note: 'Divide **toda** la expresión por $2a$.' },
        { name: 'Discriminante', expr: '$\\Delta = b^2 - 4ac$', note: 'Usa paréntesis en $b^2$ si $b < 0$.' },
        { name: 'Dos soluciones reales', expr: '$\\Delta > 0$', note: 'Reales y distintas.' },
        { name: 'Una solución real doble', expr: '$\\Delta = 0 \\implies x = -\\dfrac{b}{2a}$', note: 'Parábola tangente al eje $X$.' },
        { name: 'Sin soluciones reales', expr: '$\\Delta < 0$', note: 'Raíz cuadrada de negativo.' }
      ]
    },
    {
      groupTitle: '3. Propiedad del producto nulo y factorización',
      items: [
        { name: 'Producto nulo', expr: '$A \\cdot B = 0 \\iff A = 0 \\lor B = 0$', note: 'Nunca aplicar con número $\\neq 0$.' },
        { name: 'Trinomio mónico', expr: '$x^2 + (p+q)x + pq = (x+p)(x+q)$', note: 'Raíces: $x_1 = -p$, $x_2 = -q$.' },
        { name: 'Diferencia de cuadrados', expr: '$x^2 - k^2 = (x-k)(x+k) = 0$', note: 'Raíces: $x = \\pm k$.' },
        { name: 'Trinomio cuadrado perfecto', expr: '$x^2 \\pm 2kx + k^2 = (x \\pm k)^2 = 0$', note: 'Solución doble $x = \\mp k$.' }
      ]
    },
    {
      groupTitle: '4. Propiedades de Cardano-Vieta',
      items: [
        { name: 'Suma de raíces', expr: '$x_1 + x_2 = -\\dfrac{b}{a}$', note: 'No requiere resolver la ecuación.' },
        { name: 'Producto de raíces', expr: '$x_1 \\cdot x_2 = \\dfrac{c}{a}$', note: 'Útil para signos de raíces.' },
        { name: 'Reconstruir desde raíces', expr: '$x^2 - Sx + P = 0$', note: '$S = x_1 + x_2$, $P = x_1 x_2$.' },
        { name: 'Suma de cuadrados', expr: '$x_1^2 + x_2^2 = (x_1+x_2)^2 - 2x_1x_2$', note: 'Identidad clave de Nivel Avanzado.' },
        { name: 'Suma de recíprocos', expr: '$\\dfrac{1}{x_1} + \\dfrac{1}{x_2} = \\dfrac{x_1+x_2}{x_1x_2} = -\\dfrac{b}{c}$', note: 'Con $c \\neq 0$.' }
      ]
    },
    {
      groupTitle: '5. Signos de las raíces reales (con Δ ≥ 0)',
      items: [
        { name: 'Ambas positivas', expr: '$P > 0 \\;\\land\\; S > 0$', note: '$c/a > 0$ y $-b/a > 0$.' },
        { name: 'Ambas negativas', expr: '$P > 0 \\;\\land\\; S < 0$', note: '$c/a > 0$ y $-b/a < 0$.' },
        { name: 'De distinto signo', expr: '$P < 0$', note: '$c/a < 0$ (garantiza $\\Delta > 0$).' },
        { name: 'Opuestas (simétricas)', expr: '$S = 0 \\iff b = 0$', note: '$x_1 = -x_2$, con $c/a < 0$.' }
      ]
    },
    {
      groupTitle: '6. Completación de cuadrados',
      items: [
        { name: 'Identidad base', expr: '$x^2 + bx = \\left(x + \\dfrac{b}{2}\\right)^2 - \\left(\\dfrac{b}{2}\\right)^2$', note: 'Suma y resta la mitad de $b$ al cuadrado.' },
        { name: 'Forma canónica', expr: '$a(x - h)^2 = k$', note: 'Despeje inmediato sin fórmula.' },
        { name: 'Condición de solución real', expr: '$\\dfrac{k}{a} \\ge 0$', note: 'Si es negativo, sin raíces en $\\mathbb{R}$.' },
        { name: 'Ecuación con fracciones', expr: '$\\text{multiplicar por MCM}$', note: 'Descartar valores que anulen denominadores.' }
      ]
    },
    {
      groupTitle: '7. Modelamiento geométrico y numérico',
      items: [
        { name: 'Área rectangular', expr: '$L \\cdot A = \\text{Área}$', note: 'Expresar ambos lados con $x$.' },
        { name: 'Marco exterior de ancho $x$', expr: '$(L + 2x)(A + 2x) = A_{\\text{total}}$', note: 'Suma $2x$ a cada lado.' },
        { name: 'Corte interior de ancho $x$', expr: '$(L - 2x)(A - 2x) = A_{\\text{int}}$', note: 'Exige $0 < x < \\frac{\\min(L,A)}{2}$.' },
        { name: 'Enteros consecutivos', expr: '$n(n+1) = k \\implies n^2+n-k=0$', note: 'Impares/pares: $n(n+2) = k$.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-alg8-1',
      prompt: '¿Cuáles son las soluciones de $x^2 - 9x = 0$?',
      options: [
        { id: 'A', text: 'Solo $x = 9$' },
        { id: 'B', text: '$x = 0$ y $x = 9$' },
        { id: 'C', text: '$x = 0$ y $x = -9$' },
        { id: 'D', text: '$x = -3$ y $x = 3$' }
      ],
      correct: 'B',
      explanation: 'Factorizamos $x(x - 9) = 0 \\implies x = 0$ o $x = 9$.'
    },
    {
      id: 'qc-alg8-2',
      prompt: '¿Cuántas soluciones reales tiene $2x^2 - 4x + 5 = 0$?',
      options: [
        { id: 'A', text: 'Ninguna ($0$)' },
        { id: 'B', text: 'Una ($1$)' },
        { id: 'C', text: 'Dos ($2$)' },
        { id: 'D', text: 'Infinitas' }
      ],
      correct: 'A',
      explanation: '$\\Delta = (-4)^2 - 4(2)(5) = 16 - 40 = -24 < 0$, no hay soluciones reales.'
    },
    {
      id: 'qc-alg8-3',
      prompt: 'Si $(x + 4)^2 = 25$, ¿cuál es el **mayor** valor posible de $x$?',
      options: [
        { id: 'A', text: '$1$' },
        { id: 'B', text: '$5$' },
        { id: 'C', text: '$9$' },
        { id: 'D', text: '$-9$' }
      ],
      correct: 'A',
      explanation: '$x + 4 = \\pm 5 \\implies x = 1$ o $x = -9$. El mayor es $1$.'
    }
  ],
  guideTheory: {
    objective: 'Resolver ecuaciones de segundo grado con el método óptimo, analizar la existencia de soluciones reales mediante el discriminante y modelar problemas geométricos con validación de resultados.',
    intro: 'Las ecuaciones cuadráticas aparecen en la PAES M1 tanto de forma directa como escondidas en problemas de áreas, senderos y caída libre. Esta síntesis reúne las herramientas exactas que necesitas.',
    sections: [
      {
        num: '0.1',
        title: 'Los tres métodos esenciales de resolución',
        items: [
          {
            type: 'bullets',
            items: [
              '**Incompleta pura ($ax^2 + c = 0$):** despeja $x^2 = -\\frac{c}{a}$ y aplica $\\pm\\sqrt{\\phantom{x}}$. De igual modo, $(x - h)^2 = k \\implies x = h \\pm \\sqrt{k}$.',
              '**Incompleta binomial ($ax^2 + bx = 0$):** factoriza $x(ax + b) = 0$. Siempre entrega $x_1 = 0$ y $x_2 = -\\frac{b}{a}$.',
              '**Trinomio completo ($ax^2 + bx + c = 0$):** busca primero factorizar $(x + p)(x + q) = 0$; si no es inmediato, aplica la fórmula general.'
            ]
          }
        ]
      },
      {
        num: '0.2',
        title: 'Fórmula general y discriminante Δ',
        layout: 'side',
        items: [
          {
            type: 'boxed',
            formula: '$$x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}, \\qquad \\Delta = b^2 - 4ac$$',
            note: 'Divide **toda** la expresión por $2a$ y usa paréntesis en $b^2$ si $b < 0$.'
          },
          {
            type: 'bullets',
            items: [
              'Si $\\Delta > 0$: **$2$** soluciones reales distintas.',
              'Si $\\Delta = 0$: **$1$** solución real doble ($x = -\\frac{b}{2a}$).',
              'Si $\\Delta < 0$: **$0$** soluciones en $\\mathbb{R}$.'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 220 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tres casos del discriminante en parábolas">
          <rect width="220" height="116" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <line x1="12" y1="68" x2="208" y2="68" stroke="#111111" stroke-width="1"/>
          <path d="M 20 30 Q 45 102 70 30" fill="none" stroke="#111111" stroke-width="1.6"/>
          <circle cx="32" cy="68" r="2.6" fill="#111111"/><circle cx="58" cy="68" r="2.6" fill="#111111"/>
          <path d="M 85 26 Q 110 110 135 26" fill="none" stroke="#111111" stroke-width="1.6"/>
          <circle cx="110" cy="68" r="2.6" fill="#111111"/>
          <path d="M 150 18 Q 175 84 200 18" fill="none" stroke="#111111" stroke-width="1.6" stroke-dasharray="4 2"/>
          <g font-family="sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#111111">
            <text x="45" y="96">Δ &gt; 0</text><text x="45" y="107" font-weight="400">2 raíces</text>
            <text x="110" y="96">Δ = 0</text><text x="110" y="107" font-weight="400">1 doble</text>
            <text x="175" y="96">Δ &lt; 0</text><text x="175" y="107" font-weight="400">0 reales</text>
          </g>
        </svg>`,
        sideCaption: 'Interpretación de Δ en el eje X.'
      },
      {
        num: '0.3',
        title: 'Suma y producto de raíces (Cardano-Vieta)',
        items: [
          {
            type: 'boxed',
            formula: '$$x_1 + x_2 = -\\frac{b}{a} \\qquad \\text{y} \\qquad x_1 \\cdot x_2 = \\frac{c}{a}$$',
            note: 'Identidad frecuente: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$.'
          }
        ]
      },
      {
        num: '0.4',
        title: 'Regla de oro para problemas de áreas y marcos',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Expresión de dimensiones en problemas geométricos cuadráticos',
            headers: ['Situación', 'Nuevas dimensiones', 'Restricción física'],
            rows: [
              ['Marco exterior ancho $x$', '$(L + 2x)$ y $(A + 2x)$', '$x > 0$'],
              ['Borde interior ancho $x$', '$(L - 2x)$ y $(A - 2x)$', '$0 < x < \\frac{\\min(L,A)}{2}$'],
              ['Recorte en esquinas (caja)', '$(L - 2x)$ y $(A - 2x)$', '$x > 0$ y lados $> 0$']
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**Nunca dividas por $x$** ni por $(x - k)$: siempre pasa todo al lado izquierdo y factoriza para no perder raíces.',
      '**Usa paréntesis en $b^2$** dentro del discriminante cuando $b$ es negativo: $(-6)^2 = +36$, nunca $-36$.',
      '**La propiedad del producto nulo solo sirve con $0$** al lado derecho ($A \\cdot B = 0$).',
      '**Comprueba las dos raíces en el contexto:** un número negativo puede ser solución algebraica válida, pero imposible como ancho o tiempo.'
    ]
  },
  guideExercises: [
    {
      id: 'g-alg8-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: '¿Cuáles son las soluciones reales de la ecuación $(x - 4)^2 - 25 = 0$?',
      options: [
        { id: 'A', text: '$x = 9$ y $x = -1$' },
        { id: 'B', text: '$x = 9$ y $x = 1$' },
        { id: 'C', text: 'Solo $x = 9$' },
        { id: 'D', text: '$x = 29$ y $x = -21$' }
      ],
      correct: 'A',
      hint: 'Suma $25$ a ambos lados y saca raíz cuadrada considerando $+$ y $-$.',
      answer: '$x = 9$ y $x = -1$',
      steps: [
        '**Paso 1: Aislar el cuadrado perfecto.**\n$$(x - 4)^2 = 25$$',
        '**Paso 2: Aplicar raíz cuadrada con doble signo.**\n$$x - 4 = \\pm\\sqrt{25} \\implies x - 4 = \\pm 5$$',
        '**Paso 3: Despejar ambas soluciones.**\n• Con $+5$: $x_1 = 4 + 5 = 9$.\n• Con $-5$: $x_2 = 4 - 5 = -1$.'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando la ecuación ya tiene la forma $(x - h)^2 = k$, despeja la raíz en dos segundos; expandir solo aumenta el riesgo de error.\n\n**Análisis de distractores:**\n• **Opción B ($9$ y $1$):** Escribe $4 - 5 = 1$ olvidando el signo negativo.\n• **Opción C (solo $9$):** Omite la raíz negativa $-5$.\n• **Opción D ($29$ y $-21$):** Olvida extraer la raíz cuadrada de $25$.'
    },
    {
      id: 'g-alg8-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: '¿Cuál es el conjunto solución de la ecuación $2x^2 = 10x$?',
      options: [
        { id: 'A', text: '$\\{5\\}$' },
        { id: 'B', text: '$\\{0, 5\\}$' },
        { id: 'C', text: '$\\{0, -5\\}$' },
        { id: 'D', text: '$\\{-5, 5\\}$' }
      ],
      correct: 'B',
      hint: 'Pasa $10x$ restando a la izquierda y factoriza por $2x$.',
      answer: '$\\{0, 5\\}$',
      steps: [
        '**Paso 1: Igualar a cero.**\n$$2x^2 - 10x = 0$$',
        '**Paso 2: Factorizar por factor común $2x$.**\n$$2x(x - 5) = 0$$',
        '**Paso 3: Aplicar producto nulo.**\n$2x = 0 \\implies x_1 = 0$, o $x - 5 = 0 \\implies x_2 = 5$.\nConjunto solución: $\\{0, 5\\}$.'
      ],
      demreTip: '**Estrategia DEMRE:** Toda ecuación sin término independiente ($c = 0$) tiene obligatoriamente al $0$ dentro de su conjunto solución.\n\n**Análisis de distractores:**\n• **Opción A ($\\{5\\}$):** Es la trampa clásica de dividir por $x$ y perder $x = 0$.\n• **Opción C ($\\{0, -5\\}$):** Despeja mal $x - 5 = 0$ como $x = -5$.\n• **Opción D ($\\{-5, 5\\}$):** Confunde $x(x - 5) = 0$ con $x^2 - 25 = 0$.'
    },
    {
      id: 'g-alg8-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'En el plano se muestra un jardín rectangular de $12\\text{ m}$ por $8\\text{ m}$ rodeado por un sendero uniforme de ancho $x$. Si el área total (jardín más sendero) es $192\\text{ m}^2$, ¿cuál es el ancho $x$ del sendero?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 220 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Jardín de 12 por 8 rodeado por sendero de ancho x">
        <rect width="220" height="155" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <rect x="28" y="24" width="164" height="108" fill="#EAEAEA" stroke="#111111" stroke-width="1.4"/>
        <rect x="52" y="48" width="116" height="60" fill="#FFFFFF" stroke="#111111" stroke-width="1.2"/>
        <g font-family="sans-serif" font-size="10" fill="#111111" text-anchor="middle">
          <text x="110" y="81" font-weight="700">12 m × 8 m</text>
          <text x="110" y="40" font-weight="700">x</text>
          <text x="110" y="124" font-weight="700">x</text>
          <text x="40" y="82" font-weight="700">x</text>
          <text x="180" y="82" font-weight="700">x</text>
          <text x="110" y="146" font-size="9">Área total = 192 m²</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$1\\text{ m}$' },
        { id: 'B', text: '$2\\text{ m}$' },
        { id: 'C', text: '$3\\text{ m}$' },
        { id: 'D', text: '$4\\text{ m}$' }
      ],
      correct: 'B',
      hint: 'Las dimensiones totales son $(12 + 2x)$ y $(8 + 2x)$.',
      answer: '$2\\text{ m}$',
      steps: [
        '**Paso 1: Expresar las dimensiones exteriores.**\nEl sendero suma $x$ a cada lado:\n• Largo total: $12 + 2x$\n• Ancho total: $8 + 2x$',
        '**Paso 2: Plantear la ecuación de área.**\n$$(12 + 2x)(8 + 2x) = 192$$\n$$96 + 40x + 4x^2 = 192 \\implies 4x^2 + 40x - 96 = 0$$\nDividimos por $4$: $x^2 + 10x - 24 = 0$.',
        '**Paso 3: Factorizar y validar.**\n$$(x + 12)(x - 2) = 0 \\implies x_1 = -12 \\text{ (descartada)},\\; x_2 = 2\\text{ m}$$\nComprobación: $(12 + 4)(8 + 4) = 16 \\cdot 12 = 192\\text{ m}^2$.'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando las opciones son enteros pequeños ($1, 2, 3, 4$), puedes **reemplazar** en $(12 + 2x)(8 + 2x)$ para confirmar en 5 segundos: con $x = 2$, $16 \\cdot 12 = 192$.\n\n**Análisis de distractores:**\n• **Opción A ($1\\text{ m}$):** Da $(14)(10) = 140 \\neq 192$.\n• **Opción C ($3\\text{ m}$):** Da $(18)(14) = 252 \\neq 192$.\n• **Opción D ($4\\text{ m}$):** Plantea erróneamente $(12 + x)(8 + x) = 192$, obteniendo $x = 4$.'
    },
    {
      id: 'g-alg8-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'La figura muestra un terreno rectangular de área $120\\text{ m}^2$ dividido en dos parcelas: una cuadrada de lado $x$ y otra rectangular de ancho $x$ y largo $7\\text{ m}$. ¿Cuánto mide el **perímetro** total del terreno?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Terreno rectangular dividido en un cuadrado de lado x y un rectángulo de 7 por x">
        <rect width="430" height="130" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <rect x="65" y="28" width="110" height="72" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/>
        <rect x="175" y="28" width="190" height="72" fill="#F2F2F2" stroke="#111111" stroke-width="1.5"/>
        <g font-family="sans-serif" font-size="11" fill="#111111" text-anchor="middle">
          <text x="120" y="22" font-weight="700">x</text>
          <text x="270" y="22" font-weight="700">7 m</text>
          <text x="52" y="68" font-weight="700">x</text>
          <text x="120" y="68">Área = x²</text>
          <text x="270" y="68">Área = 7x</text>
          <text x="215" y="118" font-size="10">Área total = 120 m²</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$15\\text{ m}$' },
        { id: 'B', text: '$30\\text{ m}$' },
        { id: 'C', text: '$46\\text{ m}$' },
        { id: 'D', text: '$54\\text{ m}$' }
      ],
      correct: 'C',
      hint: 'Plantea $x^2 + 7x = 120$, encuentra $x > 0$ y luego calcula $2(x + (x + 7))$.',
      answer: '$46\\text{ m}$',
      steps: [
        '**Paso 1: Formular la ecuación de área total.**\n$$x^2 + 7x = 120 \\implies x^2 + 7x - 120 = 0$$',
        '**Paso 2: Factorizar y seleccionar la raíz positiva.**\nBuscamos dos números que sumen $7$ y multipliquen $-120$: $+15$ y $-8$.\n$$(x + 15)(x - 8) = 0 \\implies x = 8\\text{ m}$$',
        '**Paso 3: Calcular el perímetro del terreno completo.**\nLados: $8\\text{ m}$ y $8 + 7 = 15\\text{ m}$.\n$$P = 2(8 + 15) = 2 \\cdot 23 = 46\\text{ m}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Subraya la palabra **perímetro** al final del enunciado: muchos alumnos resuelven bien $x = 8$ y $L = 15$, pero marcan el semiperímetro o uno de los lados.\n\n**Análisis de distractores:**\n• **Opción A ($15\\text{ m}$):** Corresponde solo al largo total ($8 + 7$).\n• **Opción B ($30\\text{ m}$):** Calcula $2(8 + 7)$ sin considerar el $x$ adicional: confunde $x + 7$ con $15$ o toma solo dos lados.\n• **Opción D ($54\\text{ m}$):** Resulta de sumar erróneamente $4(8) + 2(11)$.'
    },
    {
      id: 'g-alg8-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Un estudiante analiza el número de soluciones reales de la ecuación $x^2 - 6x + 10 = 0$ usando el discriminante y comete un error:\n\n**Paso 1:** Identifica $a = 1$, $b = -6$ y $c = 10$.\n**Paso 2:** Sustituye en el discriminante: $\\Delta = (-6)^2 - 4 \\cdot 1 \\cdot 10$.\n**Paso 3:** Calcula: $\\Delta = -36 - 40 = -76$.\n**Paso 4:** Concluye que la ecuación no tiene soluciones reales.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'C',
      hint: 'Revisa el signo de $(-6)^2$.',
      answer: 'Paso 3',
      steps: [
        '**Paso 1 (Correcto):** $a = 1,\\; b = -6,\\; c = 10$.',
        '**Paso 2 (Correcto):** $\\Delta = (-6)^2 - 4 \\cdot 1 \\cdot 10$ está bien planteado con paréntesis.',
        '**Paso 3 (PRIMER ERROR):** Calculó $(-6)^2 = -36$ en vez de $+36$. El valor real es:\n$$\\Delta = 36 - 40 = -4$$',
        '**Paso 4 (Coherente con el Paso 3):** Aunque $\\Delta = -4$ también lleva a concluir que no hay soluciones reales, el primer error aritmético ocurrió en el Paso 3.'
      ],
      demreTip: '**Estrategia DEMRE:** En preguntas de «primer error», no te dejes engañar por el hecho de que la conclusión final siga siendo verdadera: revisa la validez de **cada igualdad intermedia**.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Los tres coeficientes están bien leídos con sus signos.\n• **Opción B (Paso 2):** La sustitución usa correctamente los paréntesis en $(-6)^2$.\n• **Opción D (Paso 4):** Dado $\\Delta = -76 < 0$, la conclusión de $0$ soluciones reales sí se sigue correctamente.'
    },
    {
      id: 'g-alg8-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'En un triángulo rectángulo, los catetos miden $x$ y $x + 3\\text{ cm}$, y la hipotenusa mide $15\\text{ cm}$. ¿Cuánto mide el cateto **más largo**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo rectángulo de catetos x y x+3 e hipotenusa 15">
        <rect width="215" height="150" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <polygon points="48,120 172,120 48,30" fill="#F7F7F7" stroke="#111111" stroke-width="1.6"/>
        <rect x="48" y="108" width="12" height="12" fill="none" stroke="#111111" stroke-width="1"/>
        <g font-family="sans-serif" font-size="10.5" font-weight="700" fill="#111111">
          <text x="38" y="79" text-anchor="end">x</text>
          <text x="110" y="136" text-anchor="middle">x + 3</text>
          <text x="120" y="68">15 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$9\\text{ cm}$' },
        { id: 'B', text: '$10\\text{ cm}$' },
        { id: 'C', text: '$12\\text{ cm}$' },
        { id: 'D', text: '$14\\text{ cm}$' }
      ],
      correct: 'C',
      hint: 'Aplica Pitágoras: $x^2 + (x + 3)^2 = 15^2$, simplifica dividiendo por $2$ y factoriza.',
      answer: '$12\\text{ cm}$',
      steps: [
        '**Paso 1: Aplicar el teorema de Pitágoras.**\n$$x^2 + (x + 3)^2 = 15^2$$\n$$x^2 + x^2 + 6x + 9 = 225 \\implies 2x^2 + 6x - 216 = 0$$',
        '**Paso 2: Dividir por $2$ y factorizar.**\n$$x^2 + 3x - 108 = 0 \\implies (x + 12)(x - 9) = 0$$',
        '**Paso 3: Validar y responder el cateto más largo.**\nDescartamos $x = -12$, queda $x = 9\\text{ cm}$.\nCateto mayor: $9 + 3 = 12\\text{ cm}$. (Es el trío pitagórico $9 - 12 - 15$, triple de $3 - 4 - 5$.)'
      ],
      demreTip: '**Estrategia DEMRE:** Reconocer tríos pitagóricos clásicos ($3-4-5$, $5-12-13$, $8-15-17$) ahorra mucho tiempo: $15 = 3 \\cdot 5$, así que los catetos son $9$ y $12$, cuya diferencia es justamente $3$.\n\n**Análisis de distractores:**\n• **Opción A ($9\\text{ cm}$):** Corresponde al cateto **menor** ($x$), no al mayor.\n• **Opción B ($10\\text{ cm}$):** No cumple $10^2 + 7^2 = 149 \\neq 225$.\n• **Opción D ($14\\text{ cm}$):** No cumple $14^2 + 11^2 = 317 \\neq 225$.'
    },
    {
      id: 'g-alg8-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: '¿Para qué valor real de $k$ la ecuación $x^2 - 8x + k = 0$ tiene exactamente **una solución real**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parábola tangente al eje X representando una solución real doble">
        <rect width="215" height="130" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="18" y1="90" x2="198" y2="90" stroke="#111111" stroke-width="1.2"/>
        <line x1="56" y1="118" x2="56" y2="14" stroke="#111111" stroke-width="1.2"/>
        <path d="M 68 20 Q 118 160 168 20" fill="none" stroke="#111111" stroke-width="2"/>
        <circle cx="118" cy="90" r="3.6" fill="#111111"/>
        <g font-family="sans-serif" font-size="9" fill="#111111">
          <text x="118" y="105" text-anchor="middle" font-weight="700">Tangente (Δ = 0)</text>
          <text x="118" y="118" text-anchor="middle" font-size="8.5">1 solución real doble</text>
          <text x="194" y="102" text-anchor="end" font-style="italic">x</text>
          <text x="50" y="22" text-anchor="end" font-style="italic">y</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$4$' },
        { id: 'B', text: '$8$' },
        { id: 'C', text: '$16$' },
        { id: 'D', text: '$64$' }
      ],
      correct: 'C',
      hint: 'Plantea $\\Delta = b^2 - 4ac = 0$ con $a = 1$, $b = -8$, $c = k$.',
      answer: '$16$',
      steps: [
        '**Paso 1: Condición de solución única real.**\nUna ecuación cuadrática tiene raíz doble cuando $\\Delta = 0$.',
        '**Paso 2: Sustituir en $\\Delta = b^2 - 4ac = 0$.**\n$$(-8)^2 - 4(1)(k) = 0 \\implies 64 - 4k = 0$$',
        '**Paso 3: Despejar $k$.**\n$$4k = 64 \\implies k = 16$$\nVerificación: $x^2 - 8x + 16 = (x - 4)^2 = 0$ (solución única $x = 4$).'
      ],
      demreTip: '**Estrategia DEMRE:** En $x^2 + bx + k = 0$, para formar un trinomio cuadrado perfecto siempre se cumple $k = \\left(\\frac{b}{2}\\right)^2$: aquí $\\left(\\frac{-8}{2}\\right)^2 = (-4)^2 = 16$.\n\n**Análisis de distractores:**\n• **Opción A ($4$):** Entrega la raíz doble ($x = 4$) en lugar del término $k$.\n• **Opción B ($8$):** Omite elevar al cuadrado o divide $64$ por $8$ en vez de $4$.\n• **Opción D ($64$):** Calcula $(-8)^2 = 64$ olvidando dividir por $4$.'
    },
    {
      id: 'g-alg8-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'Se lanza verticalmente un objeto hacia arriba. Su altura (en metros) respecto al suelo a los $t$ segundos está dada por $h(t) = -5t^2 + 30t$. ¿A los cuántos segundos vuelve a tocar el suelo?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 460 135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trayectoria parabólica de un objeto lanzado verticalmente">
        <rect width="460" height="135" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="45" y1="108" x2="420" y2="108" stroke="#111111" stroke-width="1.2"/>
        <line x1="65" y1="114" x2="65" y2="16" stroke="#111111" stroke-width="1.2"/>
        <path d="M 65 108 Q 215 -42 365 108" fill="none" stroke="#111111" stroke-width="2"/>
        <circle cx="65" cy="108" r="3.5" fill="#111111"/>
        <circle cx="215" cy="33" r="3.5" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
        <circle cx="365" cy="108" r="3.5" fill="#111111"/>
        <line x1="215" y1="108" x2="215" y2="33" stroke="#666666" stroke-width="1" stroke-dasharray="3 3"/>
        <g font-family="sans-serif" font-size="9.5" fill="#111111" text-anchor="middle">
          <text x="65" y="124">0</text><text x="215" y="124">t = ?</text><text x="365" y="124" font-weight="700">t = ?</text>
          <text x="215" y="24" font-size="9">Altura máxima</text>
          <text x="415" y="122" font-style="italic">t (s)</text>
          <text x="58" y="22" text-anchor="end" font-style="italic">h (m)</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$3\\text{ s}$' },
        { id: 'B', text: '$5\\text{ s}$' },
        { id: 'C', text: '$6\\text{ s}$' },
        { id: 'D', text: '$15\\text{ s}$' }
      ],
      correct: 'C',
      hint: 'El suelo corresponde a $h(t) = 0$. Factoriza $-5t^2 + 30t = 0$.',
      answer: '$6\\text{ s}$',
      steps: [
        '**Paso 1: Plantear la condición de suelo ($h = 0$).**\n$$-5t^2 + 30t = 0$$',
        '**Paso 2: Factorizar por $-5t$.**\n$$-5t(t - 6) = 0$$',
        '**Paso 3: Interpretar ambas raíces.**\n• $t_1 = 0\\text{ s}$ (momento del lanzamiento).\n• $t_2 = 6\\text{ s}$ (momento en que regresa al suelo).'
      ],
      demreTip: '**Estrategia DEMRE:** No confundas el tiempo de altura máxima ($3\\text{ s}$) con el tiempo total de vuelo ($6\\text{ s}$, el doble por simetría).\n\n**Análisis de distractores:**\n• **Opción A ($3\\text{ s}$):** Es el tiempo en que alcanza la altura máxima ($45\\text{ m}$).\n• **Opción B ($5\\text{ s}$):** Divide $30$ por $6$ o confunde con el coeficiente $-5$.\n• **Opción D ($15\\text{ s}$):** Divide $30$ por $2$ en vez de $5$.'
    },
    {
      id: 'g-alg8-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'De una cartulina cuadrada de lado $x$ se cortan cuatro cuadrados de lado $2\\text{ cm}$ en las esquinas y se doblan las pestañas para armar una caja abierta de volumen $128\\text{ cm}^3$. ¿Cuánto mide el lado $x$ de la cartulina original?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 210 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cartulina cuadrada con recortes de lado 2 cm en las esquinas">
        <rect width="210" height="165" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <rect x="42" y="20" width="126" height="126" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <g fill="#DCDCDC" stroke="#111111" stroke-width="1">
          <rect x="42" y="20" width="24" height="24"/>
          <rect x="144" y="20" width="24" height="24"/>
          <rect x="42" y="122" width="24" height="24"/>
          <rect x="144" y="122" width="24" height="24"/>
        </g>
        <rect x="66" y="44" width="78" height="78" fill="none" stroke="#111111" stroke-width="0.9" stroke-dasharray="4 3"/>
        <g font-family="sans-serif" font-size="9.5" fill="#111111" text-anchor="middle">
          <text x="54" y="35" font-weight="700">2</text>
          <text x="156" y="35" font-weight="700">2</text>
          <text x="105" y="159" font-weight="700">Lado original = x cm</text>
          <text x="105" y="86">x − 4</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$8\\text{ cm}$' },
        { id: 'B', text: '$10\\text{ cm}$' },
        { id: 'C', text: '$12\\text{ cm}$' },
        { id: 'D', text: '$14\\text{ cm}$' }
      ],
      correct: 'C',
      hint: 'La base es un cuadrado de lado $(x - 4)$ y la altura es $2\\text{ cm}$.',
      answer: '$12\\text{ cm}$',
      steps: [
        '**Paso 1: Expresar el volumen de la caja.**\n• Altura: $h = 2\\text{ cm}$.\n• Lado de la base: $x - 2 - 2 = x - 4\\text{ cm}$.\n$$V = 2(x - 4)^2 = 128$$',
        '**Paso 2: Simplificar y aplicar raíz cuadrada.**\n$$(x - 4)^2 = 64 \\implies x - 4 = \\pm 8$$',
        '**Paso 3: Validar la solución física.**\nComo $x - 4$ es una longitud positiva, solo sirve $x - 4 = 8 \\implies x = 12\\text{ cm}$.'
      ],
      demreTip: '**Estrategia DEMRE:** No expandas $(x - 4)^2$: divide por $2$ y aplica raíz directamente. Comprueba: $(12 - 4)^2 \\cdot 2 = 64 \\cdot 2 = 128\\text{ cm}^3$.\n\n**Análisis de distractores:**\n• **Opción A ($8\\text{ cm}$):** Es el lado de la **base armada** ($x - 4$), no de la cartulina original.\n• **Opción B ($10\\text{ cm}$):** Resta solo $2$ en vez de $4$ ($8 + 2 = 10$).\n• **Opción D ($14\\text{ cm}$):** Error de cálculo al resolver $x - 4 = 8$.'
    },
    {
      id: 'g-alg8-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Si $x_1$ y $x_2$ son las soluciones de la ecuación $2x^2 - 7x + 4 = 0$, ¿cuál es el valor de $x_1^2 + x_2^2$?',
      options: [
        { id: 'A', text: '$\\frac{33}{4}$' },
        { id: 'B', text: '$\\frac{49}{4}$' },
        { id: 'C', text: '$\\frac{41}{4}$' },
        { id: 'D', text: '$\\frac{17}{4}$' }
      ],
      correct: 'A',
      hint: 'Usa Cardano-Vieta ($x_1 + x_2 = \\frac{7}{2}$, $x_1x_2 = 2$) y la identidad $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$.',
      answer: '$\\frac{33}{4}$',
      steps: [
        '**Paso 1: Obtener suma y producto de raíces (Vieta).**\nCon $a = 2,\\; b = -7,\\; c = 4$:\n$$x_1 + x_2 = -\\frac{-7}{2} = \\frac{7}{2}, \\qquad x_1 \\cdot x_2 = \\frac{4}{2} = 2$$',
        '**Paso 2: Aplicar el cuadrado de binomio.**\n$$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = \\left(\\frac{7}{2}\\right)^2 - 2(2)$$',
        '**Paso 3: Calcular.**\n$$\\frac{49}{4} - 4 = \\frac{49 - 16}{4} = \\frac{33}{4}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Esta es la pregunta favorita de Cardano-Vieta: jamás uses Bhaskara si piden $x_1^2 + x_2^2$, ya que evita trabajar con raíces irracionales $\\sqrt{17}$.\n\n**Análisis de distractores:**\n• **Opción B ($\\frac{49}{4}$):** Calcula $(x_1 + x_2)^2$ creyendo que es igual a $x_1^2 + x_2^2$.\n• **Opción C ($\\frac{41}{4}$):** Resta $x_1x_2 = 2$ solo una vez en lugar de $2x_1x_2 = 4$.\n• **Opción D ($\\frac{17}{4}$):** Confunde con el discriminante dividido por $4$ ($\\Delta = 49 - 32 = 17$).'
    },
    {
      id: 'g-alg8-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Respecto de la ecuación $x^2 + px + q = 0$, con $p, q \\in \\mathbb{R}$, ¿cuál de las siguientes condiciones garantiza que tenga **dos soluciones reales distintas de signo opuesto** (una positiva y una negativa)?',
      options: [
        { id: 'A', text: '$p < 0$' },
        { id: 'B', text: '$q > 0$' },
        { id: 'C', text: '$q < 0$' },
        { id: 'D', text: '$p^2 > 4q$ y $q > 0$' }
      ],
      correct: 'C',
      hint: 'Recuerda que el producto de raíces es $x_1 \\cdot x_2 = q$ y revisa qué signo toma el discriminante si $q < 0$.',
      answer: '$q < 0$',
      steps: [
        '**Paso 1: Analizar el producto de raíces.**\nPor Cardano-Vieta ($a = 1$): $x_1 \\cdot x_2 = q$. Para que $x_1$ y $x_2$ tengan **signos opuestos**, su producto debe ser **negativo**: $q < 0$.',
        '**Paso 2: Comprobar automáticamente la existencia de raíces reales.**\nSi $q < 0$, entonces $-4q > 0$. Por lo tanto:\n$$\\Delta = p^2 - 4(1)q = \\underbrace{p^2}_{\\ge 0} + \\underbrace{(-4q)}_{> 0} > 0$$\nNo se requiere ninguna condición adicional sobre $p$.',
        '**Paso 3: Descartar distractoras.**\n• $p < 0$ no asegura raíces reales ($x^2 - x + 5 = 0$ no tiene).\n• $q > 0$ da raíces del **mismo** signo (si existen).'
      ],
      demreTip: '**Estrategia DEMRE:** Memoriza este teorema corto: en $ax^2 + bx + c = 0$, si $a$ y $c$ tienen signos opuestos ($ac < 0$), siempre hay dos raíces reales de distinto signo.\n\n**Análisis de distractores:**\n• **Opción A ($p < 0$):** Solo asegura suma positiva si existen raíces reales.\n• **Opción B ($q > 0$):** Implica producto positivo (mismo signo o complejas).\n• **Opción D ($p^2 > 4q$ y $q > 0$):** Asegura dos raíces reales distintas, pero **del mismo signo**.'
    },
    {
      id: 'g-alg8-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un grupo de amigos compró un regalo de \\$72.000 en partes iguales. Si hubieran participado $2$ amigos menos, cada uno habría tenido que pagar \\$3.000 más. ¿Cuántos amigos compraron **realmente** el regalo?',
      options: [
        { id: 'A', text: '$6$' },
        { id: 'B', text: '$8$' },
        { id: 'C', text: '$9$' },
        { id: 'D', text: '$10$' }
      ],
      correct: 'B',
      hint: 'Plantea $\\frac{72.000}{n - 2} - \\frac{72.000}{n} = 3.000$ y simplifica dividiendo por $3.000$.',
      answer: '$8$ amigos',
      steps: [
        '**Paso 1: Definir la incógnita y plantear la ecuación.**\nSea $n$ la cantidad real de amigos ($n > 2$). Cada uno pagó $\\frac{72.000}{n}$.\n$$\\frac{72.000}{n - 2} - \\frac{72.000}{n} = 3.000$$',
        '**Paso 2: Simplificar por $3.000$ y quitar denominadores.**\n$$\\frac{24}{n - 2} - \\frac{24}{n} = 1$$\nMultiplicamos por $n(n - 2)$:\n$$24n - 24(n - 2) = n(n - 2) \\implies 48 = n^2 - 2n$$',
        '**Paso 3: Resolver la cuadrática.**\n$$n^2 - 2n - 48 = 0 \\implies (n - 8)(n + 6) = 0$$\nDescartamos $n = -6$; entonces compraron **$8$ amigos** (pagaron \\$9.000 cada uno; con $6$ amigos hubieran pagado \\$12.000, exactamente \\$3.000 más).'
      ],
      demreTip: '**Estrategia DEMRE:** En problemas de reparto con pocos valores enteros, prueba rápidamente divisores de $72$: $8$ da \\$9.000 y $6$ da \\$12.000 (diferencia \\$3.000). ¡Verificación en 6 segundos!\n\n**Análisis de distractores:**\n• **Opción A ($6$):** Es el grupo hipotético reducido ($n - 2$), no los que realmente compraron.\n• **Opción C ($9$):** Confunde la cuota en miles (\\$9.000) con el número de amigos.\n• **Opción D ($10$):** Suma $2$ al $8$ en vez de restarlo.'
    }
  ]
};

export default EC_CUADRATICA_CHAPTER;
