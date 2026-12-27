/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo II: Álgebra y Funciones
 * Capítulo 09: Función Cuadrática y su Gráfica
 */

const ANATOMIA_PARABOLA_SVG = `
<svg viewBox="0 0 760 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Anatomía de una parábola: vértice, eje de simetría, cortes con X y corte con Y">
  <rect x="0" y="0" width="760" height="225" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">ANATOMÍA COMPLETA DE LA PARÁBOLA f(x) = ax² + bx + c</text>

  <!-- Panel principal: f(x) = x^2 - 4x + 3 (a=1, b=-4, c=3 -> V(2,-1), raices 1 y 3, corte Y (0,3)) -->
  <g transform="translate(36,38)">
    <rect x="0" y="0" width="380" height="170" rx="8" fill="#FFFFFF" stroke="#D8CEBC"/>
    <g stroke="#EFECE4" stroke-width="0.8">
      <line x1="70" y1="15" x2="70" y2="155"/><line x1="120" y1="15" x2="120" y2="155"/><line x1="170" y1="15" x2="170" y2="155"/>
      <line x1="220" y1="15" x2="220" y2="155"/><line x1="270" y1="15" x2="270" y2="155"/><line x1="320" y1="15" x2="320" y2="155"/>
      <line x1="30" y1="40" x2="350" y2="40"/><line x1="30" y1="70" x2="350" y2="70"/><line x1="30" y1="130" x2="350" y2="130"/>
    </g>
    <!-- Ejes: origen en (120, 100), escala x=50px/u, y=30px/u -->
    <line x1="25" y1="100" x2="355" y2="100" stroke="#3D3630" stroke-width="1.2"/>
    <line x1="120" y1="158" x2="120" y2="14" stroke="#3D3630" stroke-width="1.2"/>
    <!-- Eje de simetría x=2 -> x=220 -->
    <line x1="220" y1="16" x2="220" y2="156" stroke="#A67C37" stroke-width="1.4" stroke-dasharray="5 3"/>
    <!-- Parábola: (-0.3, 4.3)->(105,?) usar x=0..4 -> (120,10)->(170,100)->(220,130)->(270,100)->(320,10) -->
    <!-- Bezier cuadrática exacta: control point en (220, 160) para pasar por (220, 130) -->
    <path d="M 118 8 Q 220 252 322 8" fill="none" stroke="#16382C" stroke-width="2.5"/>
    <!-- Puntos notables -->
    <circle cx="120" cy="10" r="4" fill="#7D2638" stroke="#FFFFFF" stroke-width="1"/>
    <circle cx="170" cy="100" r="4" fill="#16382C"/>
    <circle cx="270" cy="100" r="4" fill="#16382C"/>
    <circle cx="220" cy="130" r="4.6" fill="#A67C37" stroke="#FFFFFF" stroke-width="1.2"/>
    <g font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="#16382C">
      <text x="128" y="21" font-weight="700" fill="#7D2638">(0, c)</text>
      <text x="158" y="114" text-anchor="end" font-weight="700">(x₁, 0)</text>
      <text x="282" y="114" font-weight="700">(x₂, 0)</text>
      <text x="220" y="147" text-anchor="middle" font-weight="700" fill="#8C6528">Vértice V(h, k)</text>
      <text x="226" y="32" font-weight="600" fill="#8C6528">Eje x = h</text>
    </g>
  </g>

  <!-- Panel derecho: Resumen de parámetros -->
  <g transform="translate(436,38)" font-family="IBM Plex Sans, sans-serif">
    <rect x="0" y="0" width="294" height="170" rx="8" fill="#FAF7F0" stroke="#D8CEBC"/>
    <text x="16" y="24" font-size="10.5" font-weight="700" fill="#16382C">¿QUÉ CONTROLA CADA PARÁMETRO?</text>
    <g font-size="10" fill="#3D3630">
      <text x="16" y="48"><tspan font-weight="700" fill="#16382C">a &gt; 0:</tspan> abre hacia arriba (mínimo en V)</text>
      <text x="16" y="66"><tspan font-weight="700" fill="#7D2638">a &lt; 0:</tspan> abre hacia abajo (máximo en V)</text>
      <text x="16" y="84"><tspan font-weight="700" fill="#8C6528">|a| mayor:</tspan> parábola más «angosta»</text>
      <text x="16" y="106"><tspan font-weight="700" fill="#16382C">c:</tspan> corte exacto con eje Y en (0, c)</text>
      <text x="16" y="128"><tspan font-weight="700" fill="#8C6528">h = −b / (2a):</tspan> eje de simetría y x del vértice</text>
      <text x="16" y="149"><tspan font-weight="700" fill="#16382C">k = f(h):</tspan> valor mínimo o máximo real</text>
    </g>
  </g>
</svg>`;

const TRASLACIONES_PARABOLA_SVG = `
<svg viewBox="0 0 760 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Traslación horizontal y vertical de la parábola canónica y = a(x-h)² + k">
  <rect x="0" y="0" width="760" height="156" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">FORMA CANÓNICA f(x) = a(x − h)² + k: TRASLACIÓN DESDE EL ORIGEN</text>

  <g transform="translate(28,40)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <!-- Base -->
    <rect x="0" y="0" width="222" height="100" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
    <line x1="20" y1="74" x2="202" y2="74" stroke="#3D3630" stroke-width="1"/>
    <line x1="111" y1="16" x2="111" y2="86" stroke="#3D3630" stroke-width="1"/>
    <path d="M 66 20 Q 111 128 156 20" fill="none" stroke="#16382C" stroke-width="2"/>
    <circle cx="111" cy="74" r="3.5" fill="#A67C37"/>
    <text x="111" y="94" font-size="9.5" font-weight="700" fill="#16382C">Base: y = x² · V(0, 0)</text>

    <!-- Horizontal -->
    <g transform="translate(241,0)">
      <rect x="0" y="0" width="222" height="100" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1"/>
      <line x1="20" y1="74" x2="202" y2="74" stroke="#3D3630" stroke-width="1"/>
      <line x1="80" y1="16" x2="80" y2="86" stroke="#3D3630" stroke-width="1"/>
      <path d="M 42 20 Q 80 128 118 20" fill="none" stroke="#8C8375" stroke-width="1.2" stroke-dasharray="4 3"/>
      <path d="M 98 20 Q 136 128 174 20" fill="none" stroke="#16382C" stroke-width="2.1"/>
      <circle cx="136" cy="74" r="3.5" fill="#A67C37"/>
      <text x="111" y="94" font-size="9.5" font-weight="700" fill="#16382C">y = (x − h)² · mueve h a la derecha</text>
    </g>

    <!-- Vertical -->
    <g transform="translate(482,0)">
      <rect x="0" y="0" width="222" height="100" rx="7" fill="#FAF7F0" stroke="#A67C37" stroke-width="1"/>
      <line x1="20" y1="74" x2="202" y2="74" stroke="#3D3630" stroke-width="1"/>
      <line x1="111" y1="16" x2="111" y2="86" stroke="#3D3630" stroke-width="1"/>
      <path d="M 66 26 Q 111 122 156 26" fill="none" stroke="#8C8375" stroke-width="1.2" stroke-dasharray="4 3"/>
      <path d="M 66 10 Q 111 86 156 10" fill="none" stroke="#A67C37" stroke-width="2.1"/>
      <circle cx="111" cy="48" r="3.5" fill="#16382C"/>
      <text x="111" y="94" font-size="9.5" font-weight="700" fill="#8C6528">y = x² + k · sube k unidades</text>
    </g>
  </g>
</svg>`;

const FUNC_CUADRATICA_CHAPTER = {
  id: 'm1-alg-func-cuadratica',
  axisId: 'm1-algebra',
  chapterNum: '09',
  volumeTitle: 'Tomo II · Eje de Álgebra y Funciones',
  unit: 'Funciones cuadráticas',
  title: 'Función Cuadrática y su Gráfica',
  symbol: 'ax²',
  subtitle: 'Parábola, concavidad, eje de simetría, vértice (máximo o mínimo), recorrido, tres formas algebraicas, traslaciones y problemas de optimización.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '60–75 min',
  demreWeight: 'Muy alto (4–6 preguntas en M1)',
  symbology: [
    { symbol: '$f(x) = ax^2 + bx + c$', reading: 'Forma general o polinómica', meaning: 'Con $a \\neq 0$. Su gráfica siempre es una curva simétrica llamada **parábola**.' },
    { symbol: '$a(x - h)^2 + k$', reading: 'Forma canónica (de vértice)', meaning: 'Muestra directamente el vértice $V(h, k)$. ¡Atención al signo opuesto de $h$!' },
    { symbol: '$a(x - x_1)(x - x_2)$', reading: 'Forma factorizada', meaning: 'Muestra directamente los ceros o cortes con el eje $X$: $(x_1, 0)$ y $(x_2, 0)$.' },
    { symbol: '$V(h, k)$', reading: 'Vértice de la parábola', meaning: 'Punto más bajo (mínimo, si $a > 0$) o más alto (máximo, si $a < 0$).' },
    { symbol: '$x = h = -\\frac{b}{2a}$', reading: 'Eje de simetría', meaning: 'Recta vertical que divide a la parábola en dos mitades especulares idénticas.' },
    { symbol: '$[k, +\\infty[$ / $]-\\infty, k]$', reading: 'Recorrido de $f$', meaning: 'Conjunto de valores $y$ alcanzados: hacia arriba desde $k$ (si $a > 0$) o hacia abajo hasta $k$ (si $a < 0$).' },
    { symbol: '$f(h - d) = f(h + d)$', reading: 'Propiedad de simetría', meaning: 'Dos puntos a igual distancia horizontal $d$ del eje de simetría tienen exactamente la misma altura.' },
    { symbol: '$(0, c)$', reading: 'Intercepto con el eje $Y$', meaning: 'Se obtiene siempre evaluando $x = 0$, pues $f(0) = c$.' }
  ],
  objectives: [
    'Determinar **concavidad, abertura e intercepto con el eje $Y$** a partir de los coeficientes $a, b, c$.',
    'Calcular el **eje de simetría**, el **vértice $V(h, k)$** y el **recorrido** de cualquier función cuadrática.',
    'Explotar la **simetría de la parábola** para hallar raíces o valores sin necesidad de encontrar toda la fórmula.',
    'Transitar con fluidez entre las formas **general, canónica y factorizada**, y reconocer traslaciones gráficas.',
    'Resolver problemas de **optimización** (área máxima, ingreso máximo y altura máxima).'
  ],
  sections: [
    {
      id: 'sec-9-1',
      num: '9.1',
      title: 'Elementos notables de la parábola',
      summary: 'Cómo leer de un vistazo concavidad, eje de simetría, vértice y cortes.',
      blocks: [
        {
          type: 'paragraph',
          text: 'La gráfica de $f(x) = ax^2 + bx + c$ ($a \\neq 0$) es una **parábola vertical**. Su dominio natural siempre es todo $\\mathbb{R}$, pero su **recorrido** está limitado por la ordenada $k$ del vértice.'
        },
        {
          type: 'svg',
          caption: 'Figura 9.1 — Todos los puntos clave y parámetros de una función cuadrática.',
          markup: ANATOMIA_PARABOLA_SVG
        }
      ]
    },
    {
      id: 'sec-9-2',
      num: '9.2',
      title: 'Vértice, eje de simetría y recorrido',
      summary: 'El punto más importante de toda la función cuadrática en la PAES M1.',
      blocks: [
        {
          type: 'formula',
          label: 'Coordenadas del vértice V(h, k)',
          text: '$$h = -\\frac{b}{2a}, \\qquad k = f(h) = \\frac{4ac - b^2}{4a} = -\\frac{\\Delta}{4a}$$'
        },
        {
          type: 'strategy',
          label: '¡No memorices la fórmula de k!',
          text: 'En la prueba es diez veces más rápido y seguro calcular primero $h = -\\frac{b}{2a}$ y luego **evaluar $k = f(h)$** en la función original.'
        },
        {
          type: 'table',
          caption: 'Tabla 9.1 — Extremo y recorrido según la concavidad',
          headers: ['Signo de $a$', 'Concavidad', 'Vértice $V(h, k)$', 'Recorrido $\\text{Rec}(f)$'],
          rows: [
            ['$a > 0$', 'Hacia arriba ($\\cup$)', '**Mínimo** absoluto en $x = h$', '$[k, +\\infty[$'],
            ['$a < 0$', 'Hacia abajo ($\\cap$)', '**Máximo** absoluto en $x = h$', '$]-\\infty, k]$']
          ]
        }
      ]
    },
    {
      id: 'sec-9-3',
      num: '9.3',
      title: 'Simetría especular: el arma secreta DEMRE',
      summary: 'Cómo responder preguntas de parábolas en 10 segundos usando distancias iguales al eje.',
      blocks: [
        {
          type: 'property',
          label: 'Teorema de simetría',
          text: 'Si $f(p) = f(q)$ con $p \\neq q$, entonces el **eje de simetría** está exactamente en el punto medio: $$h = \\frac{p + q}{2}$$ En particular, si la parábola tiene raíces $x_1$ y $x_2$, entonces $h = \\frac{x_1 + x_2}{2}$.'
        },
        {
          type: 'paragraph',
          text: 'Esta propiedad aparece casi todos los años en la PAES: si un chorro de agua o un proyectil está a la misma altura en $t = 2$ y $t = 8$, el máximo ocurre en $t = 5$, y si partió en $t = 0$, volverá al suelo en $t = 10$.'
        }
      ]
    },
    {
      id: 'sec-9-4',
      num: '9.4',
      title: 'Las tres formas algebraicas de una función cuadrática',
      summary: 'Cuándo conviene usar la forma general, la canónica o la factorizada.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 9.2 — Equivalencia entre las tres escrituras de la parábola',
          headers: ['Forma', 'Expresión', 'Información inmediata'],
          rows: [
            ['**General**', '$f(x) = ax^2 + bx + c$', 'Concavidad ($a$) y corte eje $Y$ $(0, c)$'],
            ['**Canónica**', '$f(x) = a(x - h)^2 + k$', 'Vértice $V(h, k)$ y eje de simetría $x = h$'],
            ['**Factorizada**', '$f(x) = a(x - x_1)(x - x_2)$', 'Raíces $(x_1, 0)$ y $(x_2, 0)$']
          ]
        }
      ]
    },
    {
      id: 'sec-9-5',
      num: '9.5',
      title: 'Traslaciones gráficas y signo de los parámetros a, b, c',
      summary: 'Cómo mover una parábola sin tabular y cómo leer el signo de b.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 9.2 — Traslaciones horizontal (h) y vertical (k) respecto a la parábola básica y = x².',
          markup: TRASLACIONES_PARABOLA_SVG
        },
        {
          type: 'list',
          items: [
            '**Atención al signo en $(x - h)^2$:** $(x - 3)^2$ se mueve **3 a la derecha** ($h = +3$); $(x + 2)^2$ se mueve **2 a la izquierda** ($h = -2$).',
            '**Signo de $b$ (regla de los signos iguales):** como $h = -\\frac{b}{2a}$, si el vértice está a la **izquierda** del eje $Y$ ($h < 0$), $a$ y $b$ tienen el **mismo signo**. Si está a la **derecha** ($h > 0$), $a$ y $b$ tienen **signos opuestos**. Si está **sobre** el eje $Y$, $b = 0$.'
          ]
        }
      ]
    },
    {
      id: 'sec-9-6',
      num: '9.6',
      title: 'Optimización PAES: máximos y mínimos en contexto',
      summary: 'Ingresos, ganancias y áreas máximas resueltas en 3 pasos.',
      blocks: [
        {
          type: 'list',
          items: [
            '**1. Modela** la cantidad que quieres maximizar o minimizar como una función cuadrática $f(x) = ax^2 + bx + c$.',
            '**2. Distingue qué pregunta el enunciado:**\n   • «¿Qué **valor de $x$** maximiza…?» $\\implies$ responde **$h = -\\frac{b}{2a}$**.\n   • «¿Cuál es el **valor máximo** de…?» $\\implies$ responde **$k = f(h)$**.',
            '**3. Verifica el dominio:** si el problema restringe $x$ (por ejemplo $x \\in [0, 10]$), comprueba que $h$ pertenezca al intervalo.'
          ]
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-alg9-1',
      code: 'E9.1',
      title: 'Evaluación cuidadosa con número negativo',
      difficulty: 'Básico',
      statement: 'Sea $f(x) = -2x^2 + 5x - 3$. Calcula $f(-4)$.',
      steps: [
        'Reemplazamos $x = -4$ siempre con paréntesis: $f(-4) = -2(-4)^2 + 5(-4) - 3$.',
        'Resolvemos primero la potencia: $(-4)^2 = +16$.',
        'Multiplicamos y sumamos: $-2(16) - 20 - 3 = -32 - 20 - 3 = -55$.'
      ],
      answer: '$-55$',
      takeaway: 'En $-2x^2$, primero se eleva $x$ al cuadrado y recién después se multiplica por $-2$.'
    },
    {
      id: 'we-alg9-2',
      code: 'E9.2',
      title: 'Vértice, eje de simetría y recorrido',
      difficulty: 'Intermedio',
      statement: 'Dada $g(x) = 2x^2 - 12x + 11$, determina su vértice, si es máximo o mínimo, y su recorrido.',
      steps: [
        'Como $a = 2 > 0$, la parábola abre hacia arriba $\\implies$ el vértice es un **mínimo**.',
        'Calculamos el eje de simetría: $h = -\\frac{-12}{2(2)} = \\frac{12}{4} = 3$.',
        'Evaluamos $k = g(3) = 2(3)^2 - 12(3) + 11 = 18 - 36 + 11 = -7$.',
        'El recorrido es desde el mínimo hacia arriba: $[-7, +\\infty[$.'
      ],
      answer: '$V(3, -7)$ (mínimo); $\\text{Rec}(g) = [-7, +\\infty[$',
      takeaway: 'El signo de $a$ decide si el recorrido parte en $k$ hacia $+\\infty$ o termina en $k$ desde $-\\infty$.'
    },
    {
      id: 'we-alg9-3',
      code: 'E9.3',
      title: 'Hallar la fórmula desde el vértice y un punto',
      difficulty: 'Intermedio',
      statement: 'Una parábola tiene vértice $V(2, -5)$ y pasa por $(4, 7)$. Determina su ecuación en forma canónica y su corte con el eje $Y$.',
      steps: [
        'Planteamos la forma canónica: $f(x) = a(x - 2)^2 - 5$.',
        'Sustituimos $(4, 7)$: $7 = a(4 - 2)^2 - 5 \\implies 12 = 4a \\implies a = 3$.',
        'Fórmula: $f(x) = 3(x - 2)^2 - 5$.',
        'Corte con eje $Y$ ($x = 0$): $f(0) = 3(-2)^2 - 5 = 12 - 5 = 7 \\implies (0, 7)$.'
      ],
      answer: '$f(x) = 3(x - 2)^2 - 5$; corte en $(0, 7)$',
      takeaway: 'No olvides hallar $a$ usando un segundo punto: infinitas parábolas comparten el mismo vértice.'
    },
    {
      id: 'we-alg9-4',
      code: 'E9.4',
      title: 'Área máxima de un corral rectangular',
      difficulty: 'Tipo PAES',
      statement: 'Se dispone de $48\\text{ m}$ de malla para cercar un corral rectangular apoyado contra una pared recta (solo se cercan $3$ lados). ¿Cuáles son sus dimensiones para lograr el **área máxima** y cuál es dicha área?',
      steps: [
        'Sea $x$ el lado perpendicular a la pared (hay $2$ lados así); el lado paralelo mide $48 - 2x$.',
        'Área: $A(x) = x(48 - 2x) = -2x^2 + 48x$.',
        'Como $a = -2 < 0$, el máximo ocurre en $h = -\\frac{48}{2(-2)} = 12\\text{ m}$.',
        'Lado paralelo: $48 - 2(12) = 24\\text{ m}$. Área máxima: $12 \\cdot 24 = 288\\text{ m}^2$.'
      ],
      answer: '$12\\text{ m} \\times 24\\text{ m}$; área máxima $= 288\\text{ m}^2$',
      takeaway: 'Con $3$ lados cercados, el área máxima no es un cuadrado sino un rectángulo con proporción $1 : 2$.'
    },
    {
      id: 'we-alg9-5',
      code: 'E9.5',
      title: 'Uso de simetría sin encontrar los coeficientes',
      difficulty: 'Tipo PAES',
      statement: 'En una función cuadrática $f$, se sabe que $f(-1) = f(7) = 0$ y que su valor máximo es $16$. Determina $f(3)$ y la expresión de $f(x)$.',
      steps: [
        'Por simetría, el eje es el promedio de las raíces: $h = \\frac{-1 + 7}{2} = 3$.',
        'Como $x = 3$ es el eje y la función tiene máximo $16$, entonces $f(3) = 16$.',
        'En forma factorizada: $f(x) = a(x + 1)(x - 7)$. Reemplazamos $(3, 16)$: $16 = a(4)(-4) = -16a \\implies a = -1$.',
        'Así, $f(x) = -(x + 1)(x - 7) = -x^2 + 6x + 7$.'
      ],
      answer: '$f(3) = 16$; $f(x) = -x^2 + 6x + 7$',
      takeaway: 'Siempre que te den las dos raíces, usa de inmediato la forma factorizada $a(x - x_1)(x - x_2)$.'
    }
  ],
  demreQuestionIds: ['M1-2026-43', 'M1-REG26-42', 'M1-2027-39', 'M1-ST-41'],
  traps: [
    {
      title: 'Cambiar el signo del desplazamiento horizontal h',
      wrong: 'El vértice de $f(x) = (x + 3)^2 - 2$ es $(3, -2)$.',
      right: 'El vértice es $(-3, -2)$, porque $(x + 3) = (x - (-3))$.',
      explanation: 'La coordenada $h$ es el valor que **anula** el paréntesis $(x - h) = 0$.'
    },
    {
      title: 'Responder h cuando preguntan el valor máximo (k)',
      wrong: 'Para $h(t) = -5t^2 + 20t$, la altura máxima es $2\\text{ m}$.',
      right: 'La altura máxima ocurre en $t = 2\\text{ s}$, y su valor es $h(2) = 20\\text{ m}$.',
      explanation: '$h$ responde «¿**cuándo** / para qué $x$?»; $k = f(h)$ responde «¿**cuál** es el máximo/mínimo?».'
    },
    {
      title: 'Multiplicar por -1 antes de elevar al cuadrado',
      wrong: 'En $f(x) = -x^2$, $f(-3) = (-(-3))^2 = +9$.',
      right: '$f(-3) = -((-3)^2) = -(9) = -9$.',
      explanation: 'Por jerarquía de operaciones, el cuadrado afecta solo a $x$, nunca al signo menos exterior.'
    },
    {
      title: 'Creer que el recorrido es siempre [0, +∞[',
      wrong: 'El recorrido de $f(x) = x^2 - 4$ es $[0, +\\infty[$.',
      right: 'Como su vértice es $(0, -4)$ y abre hacia arriba, el recorrido es $[-4, +\\infty[$.',
      explanation: 'Solo $f(x) = x^2$ tiene recorrido $[0, +\\infty[$; toda traslación vertical cambia el extremo $k$.'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Tres formas de la función cuadrática',
      items: [
        { name: 'Forma general', expr: '$f(x) = ax^2 + bx + c,\\; a \\neq 0$', note: 'Muestra $a$ y corte $Y$: $(0, c)$.' },
        { name: 'Forma canónica', expr: '$f(x) = a(x - h)^2 + k$', note: 'Muestra vértice $V(h, k)$.' },
        { name: 'Forma factorizada', expr: '$f(x) = a(x - x_1)(x - x_2)$', note: 'Muestra raíces $(x_1, 0)$ y $(x_2, 0)$.' },
        { name: 'Relación entre formas', expr: '$h = -\\dfrac{b}{2a},\\quad k = c - \\dfrac{b^2}{4a}$', note: 'Mismo coeficiente líder $a$ en las tres.' }
      ]
    },
    {
      groupTitle: '2. Vértice, eje de simetría y recorrido',
      items: [
        { name: 'Eje de simetría', expr: '$x = h = -\\dfrac{b}{2a}$', note: 'Recta vertical de simetría.' },
        { name: 'Ordenada del vértice', expr: '$k = f(h) = -\\dfrac{\\Delta}{4a}$', note: 'Más seguro evaluar $f(h)$.' },
        { name: 'Si $a > 0$ (mínimo)', expr: '$\\text{Rec}(f) = [k, +\\infty[$', note: 'Decrece en $]-\\infty, h]$ y crece en $[h, +\\infty[$.' },
        { name: 'Si $a < 0$ (máximo)', expr: '$\\text{Rec}(f) = ]-\\infty, k]$', note: 'Crece en $]-\\infty, h]$ y decrece en $[h, +\\infty[$.' },
        { name: 'Dominio natural', expr: '$\\text{Dom}(f) = \\mathbb{R}$', note: 'Salvo restricción del contexto.' }
      ]
    },
    {
      groupTitle: '3. Concavidad, abertura y signo de b y c',
      items: [
        { name: 'Concavidad', expr: '$a > 0 \\;(\\cup) \\quad \\text{vs.} \\quad a < 0 \\;(\\cap)$', note: 'Hacia arriba / hacia abajo.' },
        { name: 'Abertura relativa', expr: '$|a_1| > |a_2| \\implies \\text{más angosta}$', note: 'Más pegada al eje de simetría.' },
        { name: 'Corte con eje $Y$', expr: '$(0, c)$', note: 'Signo de $c$ = altura en $x = 0$.' },
        { name: 'Signo de $b$ (vértice a izq./der.)', expr: '$h < 0 \\Rightarrow ab > 0;\\quad h > 0 \\Rightarrow ab < 0$', note: 'Si $h = 0$, entonces $b = 0$.' }
      ]
    },
    {
      groupTitle: '4. Intersección con el eje X (ceros)',
      items: [
        { name: 'Dos cortes distintos', expr: '$\\Delta = b^2 - 4ac > 0$', note: 'En $(x_1, 0)$ y $(x_2, 0)$.' },
        { name: 'Un corte tangente (vértice)', expr: '$\\Delta = 0 \\implies V(h, 0)$', note: 'La raíz coincide con $h$.' },
        { name: 'Sin cortes con eje $X$', expr: '$\\Delta < 0$', note: 'Toda la curva arriba ($a>0$) o abajo ($a<0$).' },
        { name: 'Distancia entre raíces', expr: '$|x_2 - x_1| = \\dfrac{\\sqrt{\\Delta}}{|a|}$', note: 'Ancho del arco en $y = 0$.' }
      ]
    },
    {
      groupTitle: '5. Propiedades de simetría',
      items: [
        { name: 'Puntos equidistantes del eje', expr: '$f(h - d) = f(h + d)$', note: 'Igual altura a igual distancia $d$.' },
        { name: 'Eje desde dos puntos iguales', expr: '$f(p) = f(q) \\implies h = \\dfrac{p + q}{2}$', note: 'Especialmente con $p = x_1, q = x_2$.' },
        { name: 'Simétrico del corte en $Y$', expr: '$f(2h) = f(0) = c$', note: 'El punto $(2h, c)$ siempre pertenece.' },
        { name: 'Regla de los pasos desde $V$', expr: '$f(h \\pm d) = k + a d^2$', note: 'Útil para graficar rápido.' }
      ]
    },
    {
      groupTitle: '6. Traslaciones desde y = ax²',
      items: [
        { name: 'Vertical ($+k$)', expr: '$y = ax^2 + k$', note: '$k > 0$ sube; $k < 0$ baja.' },
        { name: 'Horizontal ($h$)', expr: '$y = a(x - h)^2$', note: '$h > 0$ derecha; $h < 0$ izquierda.' },
        { name: 'Combinada', expr: '$y = a(x - h)^2 + k$', note: 'Mueve $(0, 0) \\to (h, k)$.' },
        { name: 'Reflexión en eje $X$', expr: '$g(x) = -f(x)$', note: 'Invierte concavidad y cambia signo de $k$.' }
      ]
    },
    {
      groupTitle: '7. Intersección y optimización',
      items: [
        { name: 'Parábola con recta', expr: '$ax^2 + bx + c = mx + n$', note: 'El $\\Delta$ de la resta da $0, 1$ o $2$ cortes.' },
        { name: 'Valor óptimo', expr: '$x_{\\text{ópt}} = -\\dfrac{b}{2a},\\quad y_{\\text{ópt}} = f(x_{\\text{ópt}})$', note: 'Confirmar signo de $a$ (máx./mín.).' },
        { name: 'Producto de suma fija $S$', expr: '$P(x) = x(S - x) \\text{ máx. en } x = \\dfrac{S}{2}$', note: 'Máximo $= S^2 / 4$.' },
        { name: 'Tiro vertical', expr: '$h(t) = h_0 + v_0 t - 5t^2$', note: 'Máximo en $t = v_0 / 10$.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-alg9-1',
      prompt: '¿Cuál es el vértice de la parábola $f(x) = -3(x + 2)^2 + 7$?',
      options: [
        { id: 'A', text: '$(2, 7)$' },
        { id: 'B', text: '$(-2, 7)$' },
        { id: 'C', text: '$(-2, -7)$' },
        { id: 'D', text: '$(2, -7)$' }
      ],
      correct: 'B',
      explanation: 'En $a(x - h)^2 + k$, $(x + 2) = (x - (-2)) \\implies h = -2$ y $k = 7$.'
    },
    {
      id: 'qc-alg9-2',
      prompt: 'Si $f$ es cuadrática y $f(1) = f(9) = 0$, ¿cuál es la ecuación de su eje de simetría?',
      options: [
        { id: 'A', text: '$x = 4$' },
        { id: 'B', text: '$x = 5$' },
        { id: 'C', text: '$x = 8$' },
        { id: 'D', text: '$y = 5$' }
      ],
      correct: 'B',
      explanation: '$h = \\frac{1 + 9}{2} = 5$. El eje de simetría es la recta vertical $x = 5$.'
    },
    {
      id: 'qc-alg9-3',
      prompt: '¿Cuál es el recorrido de $g(x) = x^2 - 6x + 5$?',
      options: [
        { id: 'A', text: '$[3, +\\infty[$' },
        { id: 'B', text: '$[-4, +\\infty[$' },
        { id: 'C', text: '$]-\\infty, -4]$' },
        { id: 'D', text: '$[5, +\\infty[$' }
      ],
      correct: 'B',
      explanation: '$h = 3$, $k = 9 - 18 + 5 = -4$. Como $a = 1 > 0$, $\\text{Rec}(g) = [-4, +\\infty[$.'
    }
  ],
  guideTheory: {
    objective: 'Analizar y graficar funciones cuadráticas en sus tres formas algebraicas, aprovechando la simetría de la parábola y calculando vértice, recorrido y valores óptimos.',
    intro: 'Esta síntesis condensa las reglas esenciales para dominar todos los ítems gráficos, simbólicos y de optimización de función cuadrática en la PAES M1.',
    sections: [
      {
        num: '0.1',
        title: 'Anatomía de la parábola y vértice',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**Concavidad:** $a > 0$ abre hacia arriba (mínimo); $a < 0$ abre hacia abajo (máximo).',
              '**Eje de simetría:** recta vertical $x = h = -\\frac{b}{2a}$.',
              '**Vértice:** $V(h, k)$ donde $k = f(h)$.',
              '**Corte con eje $Y$:** punto $(0, c)$.'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 215 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parábola con vértice, raíces y eje de simetría">
          <rect width="215" height="128" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <line x1="15" y1="78" x2="200" y2="78" stroke="#111111" stroke-width="1"/>
          <line x1="58" y1="118" x2="58" y2="12" stroke="#111111" stroke-width="1"/>
          <line x1="118" y1="14" x2="118" y2="114" stroke="#666666" stroke-width="1" stroke-dasharray="4 3"/>
          <path d="M 55 18 Q 118 172 181 18" fill="none" stroke="#111111" stroke-width="1.8"/>
          <circle cx="58" cy="24" r="2.8" fill="#111111"/>
          <circle cx="88" cy="78" r="2.8" fill="#111111"/>
          <circle cx="148" cy="78" r="2.8" fill="#111111"/>
          <circle cx="118" cy="95" r="3.4" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/>
          <g font-family="sans-serif" font-size="8.5" fill="#111111">
            <text x="52" y="27" text-anchor="end">(0,c)</text>
            <text x="80" y="90" text-anchor="end">x₁</text>
            <text x="155" y="90">x₂</text>
            <text x="118" y="110" text-anchor="middle" font-weight="700">V(h, k)</text>
            <text x="122" y="22">x = h</text>
          </g>
        </svg>`,
        sideCaption: 'Puntos notables de y = ax² + bx + c.'
      },
      {
        num: '0.2',
        title: 'Las tres formas algebraicas equivalentes',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Comparación de las escrituras de una función cuadrática',
            headers: ['Forma', 'Expresión', 'Se lee de inmediato'],
            rows: [
              ['General', '$f(x) = ax^2 + bx + c$', 'Concavidad ($a$) y corte $Y$: $(0, c)$'],
              ['Canónica', '$f(x) = a(x - h)^2 + k$', 'Vértice $V(h, k)$ y eje $x = h$'],
              ['Factorizada', '$f(x) = a(x - x_1)(x - x_2)$', 'Raíces $(x_1, 0)$ y $(x_2, 0)$']
            ]
          }
        ]
      },
      {
        num: '0.3',
        title: 'Teorema de simetría y recorrido',
        items: [
          {
            type: 'boxed',
            formula: '$$f(p) = f(q)\\; (p \\neq q) \\implies h = \\frac{p + q}{2}$$',
            note: 'Recorrido: $[k, +\\infty[$ si $a > 0$, y $]-\\infty, k]$ si $a < 0$.'
          }
        ]
      },
      {
        num: '0.4',
        title: 'Regla rápida para el signo de b',
        items: [
          {
            type: 'bullets',
            items: [
              'Si el vértice está a la **izquierda** del eje $Y$ ($h < 0$): $a$ y $b$ tienen **igual signo**.',
              'Si el vértice está a la **derecha** del eje $Y$ ($h > 0$): $a$ y $b$ tienen **distinto signo**.',
              'Si el vértice está **sobre** el eje $Y$ ($h = 0$): **$b = 0$**.'
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**No confundas $h$ con $k$:** $h$ es el valor de $x$ (ej. tiempo o unidades) donde ocurre el máximo/mínimo; $k = f(h)$ es el valor máximo/mínimo alcanzado.',
      '**En forma canónica $a(x - h)^2 + k$**, el número dentro del paréntesis cambia de signo al escribir el vértice.',
      '**Explota la simetría antes de resolver ecuaciones:** si conoces dos puntos con igual altura $y$, el eje de simetría es exactamente su punto medio.',
      '**Revisa las unidades en problemas de ganancia** («en miles de pesos», «en millones») antes de marcar tu respuesta.'
    ]
  },
  guideExercises: [
    {
      id: 'g-alg9-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Considera la función $f$ definida en $\\mathbb{R}$ por $f(x) = -2x^2 + 6x - 5$. ¿Cuál es el valor de $f(-2)$?',
      options: [
        { id: 'A', text: '$-25$' },
        { id: 'B', text: '$-9$' },
        { id: 'C', text: '$7$' },
        { id: 'D', text: '$-1$' }
      ],
      correct: 'A',
      hint: 'Primero calcula $(-2)^2 = +4$, luego multiplica por $-2$ y suma los demás términos.',
      answer: '$-25$',
      steps: [
        '**Paso 1: Sustituir $x = -2$ con paréntesis.**\n$$f(-2) = -2(-2)^2 + 6(-2) - 5$$',
        '**Paso 2: Resolver la potencia antes de multiplicar.**\n$$f(-2) = -2(4) - 12 - 5 = -8 - 12 - 5$$',
        '**Paso 3: Sumar los términos negativos.**\n$$f(-2) = -25$$'
      ],
      demreTip: '**Estrategia DEMRE:** En evaluaciones cuadráticas con $x < 0$, el error más frecuente es hacer $(-2) \\cdot (-2) = +4$ y luego elevar al cuadrado. **Potencia siempre primero.**\n\n**Análisis de distractores:**\n• **Opción B ($-9$):** Multiplica $-2(-2)^2 = +8$ en vez de $-8$, obteniendo $8 - 12 - 5 = -9$.\n• **Opción C ($7$):** Calcula $-2(4) + 12$ o pierde signos en el término lineal y en el constante.\n• **Opción D ($-1$):** Suma $-8 + 12 - 5 = -1$, olvidando que $6(-2) = -12$.'
    },
    {
      id: 'g-alg9-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: '¿Cuál es el **recorrido** y la ecuación del **eje de simetría** de la función cuadrática $g(x) = -(x - 3)^2 + 4$?',
      options: [
        { id: 'A', text: '$\\text{Rec}(g) = ]-\\infty, 4]$ ; eje $x = 3$' },
        { id: 'B', text: '$\\text{Rec}(g) = [4, +\\infty[$ ; eje $x = 3$' },
        { id: 'C', text: '$\\text{Rec}(g) = ]-\\infty, 4]$ ; eje $x = -3$' },
        { id: 'D', text: '$\\text{Rec}(g) = ]-\\infty, 3]$ ; eje $x = 4$' }
      ],
      correct: 'A',
      hint: 'Desde la forma canónica lee $a = -1 < 0$, $h = 3$ y $k = 4$.',
      answer: '$]-\\infty, 4]$ ; $x = 3$',
      steps: [
        '**Paso 1: Leer el vértice y la concavidad.**\n• $a = -1 < 0 \\implies$ la parábola abre hacia **abajo** (tiene máximo).\n• $h = 3$ y $k = 4 \\implies V(3, 4)$.',
        '**Paso 2: Determinar el eje de simetría.**\nRecta vertical que pasa por la abscisa del vértice: $x = 3$.',
        '**Paso 3: Determinar el recorrido.**\nComo $4$ es el valor máximo, la función toma todos los reales menores o iguales que $4$: $]-\\infty, 4]$.'
      ],
      demreTip: '**Estrategia DEMRE:** Con forma canónica no expandas nada: lee $(h, k)$ directamente mirando qué anula el paréntesis y qué queda afuera.\n\n**Análisis de distractores:**\n• **Opción B:** Ignora el signo negativo delante del paréntesis ($a = -1$).\n• **Opción C:** Lee mal el signo de $h$ escribiendo $-3$ en lugar de $+3$.\n• **Opción D:** Intercambia las coordenadas $h$ y $k$ del vértice.'
    },
    {
      id: 'g-alg9-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'En la figura se muestra la gráfica de una función cuadrática $f$ cuyo vértice es $V(2, -4)$ y que pasa por el origen $(0, 0)$. ¿Cuál es el valor de $f(5)$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 168" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parábola con vértice en (2, -4) que pasa por el origen">
        <rect width="215" height="168" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="20" y1="84" x2="200" y2="84" stroke="#111111" stroke-width="1.1"/>
        <line x1="65" y1="158" x2="65" y2="12" stroke="#111111" stroke-width="1.1"/>
        <line x1="109" y1="14" x2="109" y2="154" stroke="#666666" stroke-width="0.9" stroke-dasharray="4 3"/>
        <!-- escala: x: 22px/u (0=65, 2=109, 4=153, 5=175); y: 14px/u (0=84, -4=140, 5=14) -->
        <!-- path para y = (x-2)^2 - 4: x=-0.5->(54, 52.5)? usar Bezier exacto desde x=-0.5 a x=4.5 -->
        <!-- x=-0.2->(60.6, 72.2), x=4.2->(157.4, 72.2); control point en x=2 -> y = 2*140 - 72.2 = 207.8? Mejor: puntos (0,0)=(65,84) y (4,0)=(153,84), vértice (2,-4)=(109,140) => control (109, 196)! -->
        <path d="M 52 46 Q 109 234 166 46" fill="none" stroke="#111111" stroke-width="2"/>
        <circle cx="65" cy="84" r="3.2" fill="#111111"/>
        <circle cx="153" cy="84" r="3.2" fill="#111111"/>
        <circle cx="109" cy="140" r="3.5" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/>
        <g font-family="sans-serif" font-size="9" fill="#111111">
          <text x="58" y="96" text-anchor="end">0</text>
          <text x="159" y="96">4</text>
          <text x="109" y="154" text-anchor="middle" font-weight="700">V(2, −4)</text>
          <text x="114" y="24">x = 2</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$3$' },
        { id: 'B', text: '$4$' },
        { id: 'C', text: '$5$' },
        { id: 'D', text: '$8$' }
      ],
      correct: 'C',
      hint: 'Usa la forma canónica $f(x) = a(x - 2)^2 - 4$, halla $a$ con $(0, 0)$ y luego evalúa $f(5)$.',
      answer: '$5$',
      steps: [
        '**Paso 1: Escribir la forma canónica.**\nCon vértice $V(2, -4)$:\n$$f(x) = a(x - 2)^2 - 4$$',
        '**Paso 2: Determinar el coeficiente $a$ usando $(0, 0)$.**\n$$0 = a(0 - 2)^2 - 4 \\implies 0 = 4a - 4 \\implies a = 1$$\nPor lo tanto, $f(x) = (x - 2)^2 - 4$.',
        '**Paso 3: Evaluar $f(5)$.**\n$$f(5) = (5 - 2)^2 - 4 = 9 - 4 = 5$$'
      ],
      demreTip: '**Estrategia DEMRE:** Con la regla de los pasos desde el vértice, si $a = 1$, al avanzar $d = 3$ unidades desde $x = 2$ hasta $x = 5$, la altura sube $d^2 = 9$: $-4 + 9 = 5$.\n\n**Análisis de distractores:**\n• **Opción A ($3$):** Suma $3$ al $0$ pensando en comportamiento lineal.\n• **Opción B ($4$):** Confunde la altura en $x = 5$ con la magnitud del vértice ($|-4|$).\n• **Opción D ($8$):** Olvida restar el $4$ o duplica la ordenada del vértice.'
    },
    {
      id: 'g-alg9-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'La figura muestra el arco parabólico de la trayectoria de un chorro de agua en una pileta. Si alcanza su altura máxima a los $3\\text{ m}$ horizontales y pasa por $(1, 3)$ y $(5, 3)$, ¿en qué par de puntos toca el agua el suelo ($y = 0$)?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 460 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arco parabólico simétrico con puntos (1, 3) y (5, 3) y vértice (3, 4)">
        <rect width="460" height="148" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="40" y1="120" x2="425" y2="120" stroke="#111111" stroke-width="1.2"/>
        <line x1="80" y1="130" x2="80" y2="14" stroke="#111111" stroke-width="1.2"/>
        <line x1="230" y1="18" x2="230" y2="120" stroke="#666666" stroke-width="1" stroke-dasharray="4 3"/>
        <!-- x: 50px/u (0=80, 1=130, 3=230, 5=330, 6=380); y: 22px/u (0=120, 3=54, 4=32) -->
        <path d="M 130 54 Q 230 10 330 54" fill="none" stroke="#111111" stroke-width="2"/>
        <path d="M 130 54 Q 112 72 104 120" fill="none" stroke="#111111" stroke-width="1.5" stroke-dasharray="4 3"/>
        <path d="M 330 54 Q 348 72 356 120" fill="none" stroke="#111111" stroke-width="1.5" stroke-dasharray="4 3"/>
        <circle cx="130" cy="54" r="3.4" fill="#111111"/>
        <circle cx="330" cy="54" r="3.4" fill="#111111"/>
        <circle cx="230" cy="32" r="3.5" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
        <g font-family="sans-serif" font-size="9.5" fill="#111111" text-anchor="middle">
          <text x="115" y="47">(1, 3)</text>
          <text x="345" y="47">(5, 3)</text>
          <text x="230" y="23" font-weight="700">V(3, 4)</text>
          <text x="230" y="136" font-weight="700">3</text>
          <text x="130" y="136">1</text>
          <text x="330" y="136">5</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$(0, 0)$ y $(6, 0)$' },
        { id: 'B', text: '$(-1, 0)$ y $(7, 0)$' },
        { id: 'C', text: '$(0, 0)$ y $(5, 0)$' },
        { id: 'D', text: '$(0{,}5, 0)$ y $(5{,}5, 0)$' }
      ],
      correct: 'B',
      hint: 'Primero determina $a$ con $f(x) = a(x - 3)^2 + 4$ y el punto $(1, 3)$; luego resuelve $f(x) = 0$.',
      answer: '$(-1, 0)$ y $(7, 0)$',
      steps: [
        '**Paso 1: Hallar la ecuación canónica usando $V(3, 4)$.**\n$$f(x) = a(x - 3)^2 + 4$$',
        '**Paso 2: Determinar $a$ con el punto $(1, 3)$.**\n$$3 = a(1 - 3)^2 + 4 \\implies -1 = 4a \\implies a = -\\frac{1}{4}$$',
        '**Paso 3: Encontrar las raíces ($y = 0$).**\n$$-\\frac{1}{4}(x - 3)^2 + 4 = 0 \\implies (x - 3)^2 = 16 \\implies x - 3 = \\pm 4$$\nPor lo tanto, $x_1 = -1$ y $x_2 = 7$: puntos **$(-1, 0)$ y $(7, 0)$**.'
      ],
      demreTip: '**Estrategia DEMRE:** No te fíes del dibujo punteado: calcula siempre la raíz exacta usando la forma canónica. Como de $y = 4$ a $y = 3$ bajó $1$ unidad con $d = 2$, para bajar $4$ unidades se requiere $d = 4$ ($3 \\pm 4$).\n\n**Análisis de distractores:**\n• **Opción A $(0, 0)$ y $(6, 0)$:** Asume visualmente que la curva pasa por el origen (donde en realidad $f(0) = 1{,}75$).\n• **Opción C $(0, 0)$ y $(5, 0)$:** Viola la simetría respecto al eje $x = 3$.\n• **Opción D $(0{,}5, 0)$ y $(5{,}5, 0)$:** Estima sin usar la ecuación cuadrática exacta.'
    },
    {
      id: 'g-alg9-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para encontrar el vértice de $f(x) = -x^2 + 6x - 4$, un estudiante desarrolla los siguientes pasos y comete un error:\n\n**Paso 1:** Identifica $a = -1$, $b = 6$ y $c = -4$.\n**Paso 2:** Calcula $h = -\\frac{6}{2(-1)} = \\frac{-6}{-2} = 3$.\n**Paso 3:** Evalúa $k = (-3)^2 + 6(3) - 4 = 9 + 18 - 4 = 23$.\n**Paso 4:** Concluye que el vértice es $(3, 23)$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'C',
      hint: 'Compara el primer término de $f(x)$ ($-x^2$) con lo que el estudiante escribió en el Paso 3.',
      answer: 'Paso 3',
      steps: [
        '**Paso 1 (Correcto):** $a = -1$, $b = 6$, $c = -4$.',
        '**Paso 2 (Correcto):** $h = -\\frac{6}{2(-1)} = 3$.',
        '**Paso 3 (PRIMER ERROR):** Escribió $(-3)^2 = +9$ en lugar de $-(3^2) = -9$. El cálculo correcto es:\n$$k = -(3)^2 + 6(3) - 4 = -9 + 18 - 4 = 5$$',
        '**Paso 4 (Arrastre):** Dado el Paso 3, $(3, 23)$ repite el error; el vértice real es $V(3, 5)$.'
      ],
      demreTip: '**Estrategia DEMRE:** Al evaluar $-x^2$, lee en voz alta «el **opuesto** del cuadrado de $x$», nunca «menos $x$ al cuadrado».\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Los signos de $a, b, c$ son exactos.\n• **Opción B (Paso 2):** La división $\\frac{-6}{-2} = +3$ está bien ejecutada.\n• **Opción D (Paso 4):** Solo transcribe las coordenadas obtenidas en los pasos anteriores.'
    },
    {
      id: 'g-alg9-6',
      num: 6,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'La ganancia mensual (en miles de pesos) de un taller que fabrica $x$ lámparas se modela por $G(x) = -2x^2 + 80x - 300$. ¿Cuántas lámparas debe fabricar para obtener la **ganancia máxima** y cuál es ese monto máximo?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 138" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Curva parabólica de ganancia con punto máximo desconocido">
        <rect width="215" height="138" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="28" y1="108" x2="198" y2="108" stroke="#111111" stroke-width="1.1"/>
        <line x1="40" y1="120" x2="40" y2="14" stroke="#111111" stroke-width="1.1"/>
        <path d="M 48 118 Q 112 -18 176 118" fill="none" stroke="#111111" stroke-width="1.9"/>
        <line x1="112" y1="50" x2="112" y2="108" stroke="#666666" stroke-width="1" stroke-dasharray="3 3"/>
        <circle cx="112" cy="50" r="3.4" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/>
        <g font-family="sans-serif" font-size="8.8" fill="#111111" text-anchor="middle">
          <text x="112" y="40" font-weight="700">Máximo (h, G)</text>
          <text x="112" y="122" font-weight="700">h = ?</text>
          <text x="188" y="122" font-style="italic">x</text>
          <text x="31" y="21" text-anchor="end" font-style="italic">G</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$20$ lámparas; \\$500.000' },
        { id: 'B', text: '$40$ lámparas; \\$300.000' },
        { id: 'C', text: '$20$ lámparas; \\$1.100.000' },
        { id: 'D', text: '$20$ lámparas; \\$500' }
      ],
      correct: 'A',
      hint: 'Calcula $h = -\\frac{b}{2a}$ y luego $G(h)$, recordando que la ganancia está expresada en **miles** de pesos.',
      answer: '$20$ lámparas; \\$500.000',
      steps: [
        '**Paso 1: Hallar la cantidad óptima $h$.**\nCon $a = -2$ y $b = 80$:\n$$h = -\\frac{80}{2(-2)} = \\frac{-80}{-4} = 20\\text{ lámparas}$$',
        '**Paso 2: Calcular el valor máximo $G(20)$.**\n$$G(20) = -2(20)^2 + 80(20) - 300 = -800 + 1.600 - 300 = 500$$',
        '**Paso 3: Convertir unidades.**\nComo $G(x)$ está en **miles de pesos**, $500$ miles equivale a **\\$500.000**.'
      ],
      demreTip: '**Estrategia DEMRE:** Subraya siempre la unidad del eje vertical («en miles de pesos», «en millones»): la alternativa D es la trampa clásica para quienes olvidan multiplicar por $1.000$.\n\n**Análisis de distractores:**\n• **Opción B ($40$ lámparas):** Olvida el factor $2$ en el denominador de $-\\frac{b}{2a}$.\n• **Opción C (\\$1.100.000):** Suma $+300$ en vez de restar $-300$ ($800 + 300 = 1.100$).\n• **Opción D (\\$500):** Olvida convertir miles de pesos a pesos.'
    },
    {
      id: 'g-alg9-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Representar',
      statement: 'En el gráfico se muestra una parábola de ecuación $f(x) = ax^2 + bx + c$. ¿Cuál de las siguientes afirmaciones sobre los signos de $a$, $b$ y $c$ es **correcta**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parábola cóncava hacia abajo con vértice en el primer cuadrante y corte negativo en Y">
        <rect width="215" height="162" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="18" y1="100" x2="200" y2="100" stroke="#111111" stroke-width="1.1"/>
        <line x1="72" y1="152" x2="72" y2="14" stroke="#111111" stroke-width="1.1"/>
        <line x1="126" y1="18" x2="126" y2="145" stroke="#666666" stroke-width="0.9" stroke-dasharray="4 3"/>
        <path d="M 60 150 Q 126 -42 192 150" fill="none" stroke="#111111" stroke-width="2"/>
        <circle cx="72" cy="117" r="3" fill="#111111"/>
        <circle cx="126" cy="54" r="3" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
        <g font-family="sans-serif" font-size="9.5" fill="#111111">
          <text x="197" y="112" text-anchor="end" font-style="italic">x</text>
          <text x="65" y="21" text-anchor="end" font-style="italic">y</text>
          <text x="126" y="46" text-anchor="middle" font-weight="700">V</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$a < 0,\\; b > 0,\\; c < 0$' },
        { id: 'B', text: '$a < 0,\\; b < 0,\\; c < 0$' },
        { id: 'C', text: '$a > 0,\\; b > 0,\\; c < 0$' },
        { id: 'D', text: '$a < 0,\\; b > 0,\\; c > 0$' }
      ],
      correct: 'A',
      hint: 'Concavidad da $a$; corte con eje $Y$ da $c$; posición del vértice respecto al eje $Y$ ($h > 0$) da el signo de $b$.',
      answer: '$a < 0,\\; b > 0,\\; c < 0$',
      steps: [
        '**Paso 1: Signo de $a$ (concavidad).**\nLa parábola abre hacia **abajo** $\\implies a < 0$.',
        '**Paso 2: Signo de $c$ (corte con el eje $Y$).**\nCorta al eje $Y$ **bajo** el origen $\\implies c < 0$.',
        '**Paso 3: Signo de $b$ (posición del eje de simetría).**\nEl vértice está a la **derecha** del eje $Y$, por lo que $h = -\\frac{b}{2a} > 0$.\nComo $a < 0$, el denominador $2a$ es negativo, así que $-\\frac{b}{\\text{negativo}} > 0 \\implies b > 0$.'
      ],
      demreTip: '**Estrategia DEMRE:** Usa la mnemotecnia «**D-D**: **D**erecha = **D**istinto signo ($a$ y $b$)». Como $a < 0$ y el vértice está a la derecha, $b$ tiene signo distinto: $b > 0$.\n\n**Análisis de distractores:**\n• **Opción B:** Confunde el signo de $b$, pensando que $h > 0$ implica $a$ y $b$ del mismo signo.\n• **Opción C:** Asigna mal la concavidad ($a > 0$).\n• **Opción D:** Lee el máximo positivo ($k > 0$) en vez del corte en eje $Y$ ($c < 0$).'
    },
    {
      id: 'g-alg9-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: '¿Qué transformación transforma la gráfica de $f(x) = x^2$ en la gráfica de $g(x) = (x - 4)^2 - 3$?',
      options: [
        { id: 'A', text: '$4$ unidades a la izquierda y $3$ hacia abajo.' },
        { id: 'B', text: '$4$ unidades a la derecha y $3$ hacia abajo.' },
        { id: 'C', text: '$4$ unidades a la derecha y $3$ hacia arriba.' },
        { id: 'D', text: '$3$ unidades a la derecha y $4$ hacia abajo.' }
      ],
      correct: 'B',
      hint: 'El vértice pasa de $(0, 0)$ a $(h, k) = (4, -3)$.',
      answer: '$4$ unidades a la derecha y $3$ hacia abajo.',
      steps: [
        '**Paso 1: Comparar ambos vértices.**\n• Vértice de $f(x) = x^2$: $(0, 0)$.\n• Vértice de $g(x) = (x - 4)^2 - 3$: $(4, -3)$.',
        '**Paso 2: Interpretar el vector de traslación.**\n$\\vec{v} = (4, -3)$ significa **$4$ unidades a la derecha** (eje $X$ positivo) y **$3$ unidades hacia abajo** (eje $Y$ negativo).'
      ],
      demreTip: '**Estrategia DEMRE:** No memorices reglas verbales confusas: simplemente encuentra **el nuevo vértice** y compara con $(0, 0)$.\n\n**Análisis de distractores:**\n• **Opción A:** Lee $(x - 4)$ como traslación a la izquierda.\n• **Opción C:** Invierte el signo de $k = -3$.\n• **Opción D:** Intercambia los desplazamientos horizontal y vertical.'
    },
    {
      id: 'g-alg9-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'Un puente colgante tiene un cable principal de forma parabólica sostenido por dos torres iguales de $20\\text{ m}$ de altura separadas por $80\\text{ m}$. En el punto medio del puente, el cable baja hasta $4\\text{ m}$ sobre la calzada. ¿A qué altura sobre la calzada está el cable a $20\\text{ m}$ de una de las torres?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 460 135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cable parabólico de puente colgante entre dos torres de 20 m">
        <rect width="460" height="135" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="40" y1="112" x2="420" y2="112" stroke="#111111" stroke-width="1.5"/>
        <!-- Torres en x=70 y x=390 (ancho 320px = 80m -> 4px/m). Altura: 20m = 80px -> y=32. Centro x=230, altura 4m = 16px -> y=96 -->
        <line x1="70" y1="112" x2="70" y2="32" stroke="#111111" stroke-width="2.5"/>
        <line x1="390" y1="112" x2="390" y2="32" stroke="#111111" stroke-width="2.5"/>
        <!-- Bezier para parábola: P0=(70,32), P2=(390,32), V=(230,96) => control y = 2*96 - 32 = 160 -->
        <path d="M 70 32 Q 230 160 390 32" fill="none" stroke="#111111" stroke-width="2"/>
        <line x1="150" y1="112" x2="150" y2="80" stroke="#666666" stroke-width="1.1" stroke-dasharray="3 3"/>
        <line x1="230" y1="112" x2="230" y2="96" stroke="#666666" stroke-width="1" stroke-dasharray="3 3"/>
        <circle cx="150" cy="80" r="3" fill="#111111"/>
        <circle cx="230" cy="96" r="3" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <g font-family="sans-serif" font-size="9.5" fill="#111111" text-anchor="middle">
          <text x="64" y="26">20 m</text><text x="396" y="26">20 m</text>
          <text x="230" y="89" font-size="8.8">4 m</text>
          <text x="150" y="72" font-weight="700">h = ?</text>
          <text x="110" y="126">20 m</text><text x="230" y="126">80 m total</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$8\\text{ m}$' },
        { id: 'B', text: '$10\\text{ m}$' },
        { id: 'C', text: '$12\\text{ m}$' },
        { id: 'D', text: '$14\\text{ m}$' }
      ],
      correct: 'A',
      hint: 'Ubica el eje $Y$ en el centro del puente: $V(0, 4)$ y la torre derecha es $(40, 20)$. Evalúa en $x = 20$.',
      answer: '$8\\text{ m}$',
      steps: [
        '**Paso 1: Elegir un sistema de coordenadas óptimo.**\nPonemos $x = 0$ en el centro del puente y $y = 0$ en la calzada:\n• Vértice: $V(0, 4) \\implies y = ax^2 + 4$.\n• Torre derecha: $(40, 20)$.',
        '**Paso 2: Determinar el coeficiente $a$.**\n$$20 = a(40)^2 + 4 \\implies 16 = 1.600a \\implies a = \\frac{16}{1.600} = \\frac{1}{100}$$',
        '**Paso 3: Evaluar a $20\\text{ m}$ de la torre ($x = 20$).**\nComo la torre está en $x = 40$, estar a $20\\text{ m}$ de ella significa $x = 20$:\n$$y(20) = \\frac{1}{100}(20)^2 + 4 = \\frac{400}{100} + 4 = 4 + 4 = 8\\text{ m}$$'
      ],
      demreTip: '**Estrategia DEMRE:** En arcos y puentes simétricos, coloca siempre el **origen del eje $X$ en el eje de simetría**: desaparece $b$, y la altura sube como $d^2$. A la **mitad** de distancia del centro ($20$ vs. $40$), la subida es la **cuarta parte** de $16\\text{ m}$ ($4\\text{ m}$): $4 + 4 = 8\\text{ m}$.\n\n**Análisis de distractores:**\n• **Opción B ($10\\text{ m}$):** Error de interpolación o promediar mal.\n• **Opción C ($12\\text{ m}$):** Interpola **linealmente** (punto medio entre $4$ y $20$ es $12$).\n• **Opción D ($14\\text{ m}$):** Estima a ojo sin aplicar la ley cuadrática.'
    },
    {
      id: 'g-alg9-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Sea $f(x) = ax^2 + bx + c$ una función cuadrática con dominio $\\mathbb{R}$, tal que $a > 0$ y $f(2) = -3$. ¿Cuál de las siguientes afirmaciones es **siempre verdadera**?',
      options: [
        { id: 'A', text: 'La ecuación $f(x) = 0$ tiene exactamente dos soluciones reales distintas.' },
        { id: 'B', text: 'El mínimo de la función es $-3$.' },
        { id: 'C', text: 'El corte con el eje $Y$ es negativo ($c < 0$).' },
        { id: 'D', text: 'El discriminante $\\Delta$ puede ser negativo.' }
      ],
      correct: 'A',
      hint: 'Como la parábola abre hacia arriba ($a > 0$) y ya toma un valor negativo ($-3$), ¿cuántas veces debe cruzar el eje $X$?',
      answer: 'La ecuación $f(x) = 0$ tiene exactamente dos soluciones reales distintas.',
      steps: [
        '**Paso 1: Analizar el signo del mínimo $k$.**\nComo $k$ es el mínimo valor de $f$ y sabemos que $f(2) = -3$, necesariamente se cumple:\n$$k \\le -3 < 0$$',
        '**Paso 2: Relacionar $a > 0$ y $k < 0$ con el eje $X$.**\nEl vértice está **bajo** el eje $X$, y como $a > 0$, ambas ramas suben indefinidamente hacia $+\\infty$. Por lo tanto, la parábola **corta al eje $X$ exactamente en $2$ puntos distintos** ($\\Delta > 0$).',
        '**Paso 3: Descartar distractoras con contraejemplos.**\n• Opción B: $f(x) = x^2 - 7$ cumple $f(2) = -3$, pero su mínimo es $-7$.\n• Opción C: $f(x) = 2x^2 - 8x + 5$ cumple $f(2) = -3$, pero $c = 5 > 0$.\n• Opción D: Falso, porque ya probamos $\\Delta > 0$.'
      ],
      demreTip: '**Estrategia DEMRE:** Si $a$ y $k$ tienen **signos opuestos** ($a \\cdot k < 0$), siempre existen exactamente **dos cortes** con el eje $X$. Recuerda: $k = -\\frac{\\Delta}{4a} \\implies \\Delta = -4ak > 0$.\n\n**Análisis de distractores:**\n• **Opción B:** Asume sin información que $x = 2$ es el eje de simetría.\n• **Opción C:** Confunde $f(2) < 0$ con $f(0) < 0$.\n• **Opción D:** Contradice que la curva debe cruzar desde $-3$ hacia $+\\infty$.'
    },
    {
      id: 'g-alg9-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: '¿En qué puntos se intersectan la parábola $f(x) = x^2 - 2x - 3$ y la recta $g(x) = x + 1$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Intersección de una parábola y una recta en dos puntos P y Q">
        <rect width="215" height="148" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="18" y1="104" x2="198" y2="104" stroke="#111111" stroke-width="1.1"/>
        <line x1="68" y1="138" x2="68" y2="12" stroke="#111111" stroke-width="1.1"/>
        <path d="M 42 54 Q 90 190 162 20" fill="none" stroke="#111111" stroke-width="1.9"/>
        <line x1="28" y1="118" x2="178" y2="28" stroke="#111111" stroke-width="1.4" stroke-dasharray="5 3"/>
        <circle cx="51" cy="104" r="3.2" fill="#111111"/>
        <circle cx="148" cy="46" r="3.2" fill="#111111"/>
        <g font-family="sans-serif" font-size="9" font-weight="700" fill="#111111">
          <text x="44" y="96" text-anchor="end">P</text>
          <text x="154" y="42">Q</text>
          <text x="180" y="34" font-style="italic" font-weight="400">g</text>
          <text x="156" y="18" font-style="italic" font-weight="400">f</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$(-1, 0)$ y $(4, 5)$' },
        { id: 'B', text: '$(1, 2)$ y $(-4, -3)$' },
        { id: 'C', text: '$(-1, 0)$ y $(3, 4)$' },
        { id: 'D', text: 'No se intersectan' }
      ],
      correct: 'A',
      hint: 'Iguala $x^2 - 2x - 3 = x + 1$, ordena a cero, factoriza y luego evalúa $y$ en la recta $g(x)$.',
      answer: '$(-1, 0)$ y $(4, 5)$',
      steps: [
        '**Paso 1: Igualar ambas funciones.**\n$$x^2 - 2x - 3 = x + 1 \\implies x^2 - 3x - 4 = 0$$',
        '**Paso 2: Factorizar.**\n$$(x - 4)(x + 1) = 0 \\implies x_1 = -1,\\; x_2 = 4$$',
        '**Paso 3: Calcular las ordenadas $y$ en la recta $g(x) = x + 1$.**\n• Para $x = -1$: $y = -1 + 1 = 0 \\implies (-1, 0)$.\n• Para $x = 4$: $y = 4 + 1 = 5 \\implies (4, 5)$.'
      ],
      demreTip: '**Estrategia DEMRE:** Al encontrar los valores de $x$, evalúa siempre $y$ en la **recta** (más simple), y comprueba en la parábola: $f(4) = 16 - 8 - 3 = 5$.\n\n**Análisis de distractores:**\n• **Opción B:** Invierte los signos de ambas raíces al factorizar $(x - 4)(x + 1) = 0$.\n• **Opción C:** Usa la raíz $x = 3$ de la parábola sola, en vez de la intersección con la recta.\n• **Opción D:** Error en el signo del discriminante.'
    },
    {
      id: 'g-alg9-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un teatro vende $200$ entradas a \\$10.000 cada una. El administrador estima que por cada aumento de \\$1.000 en el precio, se venderán $10$ entradas menos. ¿Qué precio de entrada **maximiza el ingreso** total?',
      options: [
        { id: 'A', text: '\\$15.000' },
        { id: 'B', text: '\\$18.000' },
        { id: 'C', text: '\\$20.000' },
        { id: 'D', text: '\\$25.000' }
      ],
      correct: 'A',
      hint: 'Sea $n$ la cantidad de aumentos de \\$1.000. El ingreso es $I(n) = (10.000 + 1.000n)(200 - 10n)$.',
      answer: '\\$15.000',
      steps: [
        '**Paso 1: Plantear el ingreso en función de los aumentos $n$.**\n• Precio: $10.000 + 1.000n$.\n• Entradas vendidas: $200 - 10n$.\n$$I(n) = (10.000 + 1.000n)(200 - 10n) = 10.000(10 + n)(20 - n)$$',
        '**Paso 2: Usar simetría de las raíces.**\nLas raíces de $(10 + n)(20 - n) = 0$ son $n_1 = -10$ y $n_2 = 20$.\nEl vértice (máximo) está exactamente en el punto medio:\n$$n_{\\text{máx}} = \\frac{-10 + 20}{2} = 5\\text{ aumentos}$$',
        '**Paso 3: Responder el precio óptimo (no $n$).**\n$$\\text{Precio óptimo} = 10.000 + 5 \\cdot 1.000 = \\$15.000$$\n(Se venden $150$ entradas y el ingreso máximo es \\$2.250.000.)'
      ],
      demreTip: '**Estrategia DEMRE:** No expandas el producto: encuentra las dos raíces de los paréntesis ($n = -10$ y $n = 20$) y **promédialas** para hallar el máximo en 5 segundos.\n\n**Análisis de distractores:**\n• **Opción B (\\$18.000):** Estima sin hallar el punto medio de las raíces.\n• **Opción C (\\$20.000):** Confunde la raíz $n = 20$ o duplica el precio inicial.\n• **Opción D (\\$25.000):** Comete un error en la pendiente de reducción de entradas.'
    }
  ]
};

export default FUNC_CUADRATICA_CHAPTER;
