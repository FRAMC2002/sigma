/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo III: Geometría
 * Capítulo 05: Vectores y Transformaciones Isométricas
 */

const REGLAS_ISOMETRIAS_SVG = `
<svg viewBox="0 0 760 164" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Las tres transformaciones isométricas: traslación, rotación y reflexión">
  <rect x="0" y="0" width="760" height="164" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">TRANSFORMACIONES ISOMÉTRICAS: CONSERVAN FORMA, TAMAÑO Y ÁREA</text>

  <g transform="translate(26,40)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <!-- Traslación -->
    <rect x="0" y="0" width="222" height="108" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
    <text x="111" y="18" font-size="10.4" font-weight="700" fill="#16382C">Traslación T(a, b)</text>
    <polygon points="34,76 62,76 48,46" fill="#EDF4F0" stroke="#16382C" stroke-width="1.3"/>
    <polygon points="122,56 150,56 136,26" fill="#16382C" opacity="0.22" stroke="#16382C" stroke-width="1.3"/>
    <line x1="62" y1="62" x2="118" y2="44" stroke="#A67C37" stroke-width="1.8"/>
    <polygon points="122,43 114,41 116,49" fill="#A67C37"/>
    <text x="90" y="45" font-size="9" font-weight="700" fill="#8C6528">v = (a, b)</text>
    <text x="111" y="96" font-size="9.2" fill="#3D3630">(x, y) → (x + a, y + b)</text>

    <!-- Rotación -->
    <g transform="translate(243,0)">
      <rect x="0" y="0" width="222" height="108" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <text x="111" y="18" font-size="10.4" font-weight="700" fill="#8C6528">Rotación R(O, +90°)</text>
      <line x1="40" y1="74" x2="180" y2="74" stroke="#D8CEBC" stroke-width="1"/>
      <line x1="111" y1="26" x2="111" y2="86" stroke="#D8CEBC" stroke-width="1"/>
      <circle cx="111" cy="74" r="3" fill="#16382C"/>
      <line x1="111" y1="74" x2="155" y2="54" stroke="#A67C37" stroke-width="1.4" stroke-dasharray="3 2"/>
      <line x1="111" y1="74" x2="91" y2="30" stroke="#7D2638" stroke-width="1.4" stroke-dasharray="3 2"/>
      <path d="M 135 63 A 26 26 0 0 0 100 50" fill="none" stroke="#16382C" stroke-width="1.5"/>
      <polygon points="97,49 104,46 102,54" fill="#16382C"/>
      <circle cx="155" cy="54" r="3.4" fill="#A67C37"/>
      <circle cx="91" cy="30" r="3.4" fill="#7D2638"/>
      <text x="128" y="42" font-size="8.6" font-weight="700" fill="#16382C">+90° antihor.</text>
      <text x="111" y="96" font-size="9.2" fill="#3D3630">(x, y) → (−y, x)</text>
    </g>

    <!-- Reflexión -->
    <g transform="translate(486,0)">
      <rect x="0" y="0" width="222" height="108" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <text x="111" y="18" font-size="10.4" font-weight="700" fill="#7D2638">Reflexión (Simetría Axial)</text>
      <line x1="111" y1="26" x2="111" y2="82" stroke="#7D2638" stroke-width="1.6" stroke-dasharray="4 3"/>
      <polygon points="56,74 92,74 68,36" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.3"/>
      <polygon points="166,74 130,74 154,36" fill="#7D2638" opacity="0.2" stroke="#7D2638" stroke-width="1.3"/>
      <text x="111" y="96" font-size="9.2" fill="#3D3630">Eje Y: (x, y) → (−x, y)</text>
    </g>
  </g>
</svg>`;

const VECTORES_SUMA_SVG = `
<svg viewBox="0 0 760 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Suma de vectores por método punta-cola y vector entre dos puntos">
  <rect x="0" y="0" width="760" height="120" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">OPERATORIA VECTORIAL Y TRASLACIÓN ENTRE DOS PUNTOS</text>

  <g transform="translate(30,38)" font-family="IBM Plex Sans, sans-serif">
    <rect x="0" y="0" width="330" height="64" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
    <line x1="28" y1="48" x2="112" y2="30" stroke="#16382C" stroke-width="2"/>
    <polygon points="116,29 108,26 110,35" fill="#16382C"/>
    <line x1="116" y1="29" x2="180" y2="50" stroke="#A67C37" stroke-width="2"/>
    <polygon points="184,51 178,45 175,53" fill="#A67C37"/>
    <line x1="28" y1="48" x2="180" y2="51" stroke="#7D2638" stroke-width="2" stroke-dasharray="4 2"/>
    <text x="68" y="31" font-size="9.5" font-weight="700" fill="#16382C">u</text>
    <text x="155" y="33" font-size="9.5" font-weight="700" fill="#8C6528">v</text>
    <text x="108" y="60" font-size="9.5" font-weight="700" fill="#7D2638">u + v</text>
    <text x="258" y="30" text-anchor="middle" font-size="9.8" font-weight="700" fill="#16382C">Suma / Resta</text>
    <text x="258" y="46" text-anchor="middle" font-size="9.2" fill="#3D3630">(x₁±x₂, y₁±y₂)</text>

    <g transform="translate(366,0)">
      <rect x="0" y="0" width="334" height="64" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1"/>
      <text x="167" y="25" text-anchor="middle" font-size="10.2" font-weight="700" fill="#16382C">VECTOR QUE LLEVA P HASTA P'</text>
      <text x="167" y="44" text-anchor="middle" font-size="11.2" font-weight="700" fill="#7D2638">v = P' − P = (x' − x, y' − y)</text>
      <text x="167" y="57" text-anchor="middle" font-size="8.6" fill="#3D3630">Siempre FINAL menos INICIAL</text>
    </g>
  </g>
</svg>`;

const ISOMETRIAS_CHAPTER = {
  id: 'm1-geo-isometrias',
  axisId: 'm1-geometria',
  chapterNum: '05',
  volumeTitle: 'Tomo III · Eje de Geometría',
  unit: 'Transformaciones isométricas',
  title: 'Vectores y Transformaciones Isométricas',
  symbol: 'T(v)',
  subtitle: 'Vectores en el plano, traslación, rotación antihoraria y horaria (en torno al origen o a un centro C), reflexión axial y central, y composición de movimientos.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '55–70 min',
  demreWeight: 'Muy alto (5–7 preguntas en M1)',
  symbology: [
    { symbol: '$\\vec{v} = (a, b)$', reading: 'Vector de componentes $a$ y $b$', meaning: 'Desplaza $a$ unidades en el eje $X$ (+ derecha, − izquierda) y $b$ en el eje $Y$ (+ arriba, − abajo).' },
    { symbol: '$|\\vec{v}| = \\sqrt{a^2 + b^2}$', reading: 'Módulo o magnitud de $\\vec{v}$', meaning: 'Longitud de la flecha; siempre es $\\ge 0$.' },
    { symbol: '$T_{\\vec{v}}(P) = P + \\vec{v}$', reading: 'Traslación de $P$ según $\\vec{v}$', meaning: 'Suma componente a componente: $(x, y) + (a, b) = (x+a, y+b)$.' },
    { symbol: '$R(O, +90^\\circ)$', reading: 'Rotación positiva (antihoraria)', meaning: 'Por convención matemática, **$+$ es antihorario** y **$-$ es horario**.' },
    { symbol: '$S_x,\\; S_y,\\; S_O$', reading: 'Reflexión (simetría)', meaning: 'Respecto al eje $X$, eje $Y$ o punto $O$ (reflexión central $= R(O, 180^\\circ)$).' },
    { symbol: '$P\'$', reading: '«pe prima» (imagen)', meaning: 'Posición final de un punto $P$ después de aplicarle una transformación.' },
    { symbol: '$A \\cong B$', reading: 'Figuras congruentes', meaning: 'Toda isometría genera una imagen congruente (mismas medidas, ángulos y área).' },
    { symbol: '$\\vec{AB} = B - A$', reading: 'Vector desde $A$ hasta $B$', meaning: 'Se calcula restando siempre **destino menos origen**.' }
  ],
  objectives: [
    'Operar gráficamente y algebraicamente con **vectores** en el plano cartesiano (suma, resta, ponderación por escalar y módulo).',
    'Determinar el **vector de traslación** entre una figura original y su imagen ($\\vec{v} = P\' - P$).',
    'Aplicar sin dudar las reglas de **rotación en torno al origen** ($90^\\circ, 180^\\circ, 270^\\circ$) y en torno a un **centro cualquiera $C(h, k)$**.',
    'Aplicar **reflexiones** respecto al eje $X$, eje $Y$, rectas $x = k$, $y = k$, $y = x$ y respecto a un punto.',
    'Encadenar **composiciones de isometrías** respetando el orden y resolver problemas de dobleces y simetría axial/rotacional.'
  ],
  sections: [
    {
      id: 'sec-5-1',
      num: '5.1',
      title: 'Vectores en el plano cartesiano',
      summary: 'Módulo, dirección, sentido y las cuatro operaciones básicas.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Un **vector** $\\vec{v} = (a, b)$ representa un desplazamiento con **módulo** (largo), **dirección** (inclinación) y **sentido** (punta de flecha). Dos vectores son iguales si tienen las mismas componentes $(a, b)$, sin importar en qué parte del plano estén dibujados.'
        },
        {
          type: 'svg',
          caption: 'Figura 5.1 — Suma vectorial y cálculo del vector entre dos puntos.',
          markup: VECTORES_SUMA_SVG
        }
      ]
    },
    {
      id: 'sec-5-2',
      num: '5.2',
      title: 'Traslación: sumar el vector',
      summary: 'Todas las partes de la figura se mueven en la misma dirección y distancia.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 5.2 — Panorama visual de las tres transformaciones isométricas.',
          markup: REGLAS_ISOMETRIAS_SVG
        },
        {
          type: 'list',
          items: [
            '**Aplicar traslación:** $P\' = P + \\vec{v} = (x + a,\\; y + b)$.',
            '**Hallar el vector desde $P$ a $P\'$:** $\\vec{v} = P\' - P$ (**final menos inicial**).',
            '**Deshacer una traslación:** usa el vector opuesto $-\\vec{v} = (-a, -b)$.'
          ]
        }
      ]
    },
    {
      id: 'sec-5-3',
      num: '5.3',
      title: 'Rotación en torno al origen y a un centro C(h, k)',
      summary: 'Tabla definitiva de signos para +90°, +180° y +270° (antihorario).',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 5.1 — Rotaciones en torno al origen O(0, 0) para un punto P(x, y)',
          headers: ['Ángulo antihorario ($+$)', 'Equivalente horario ($-$)', 'Imagen $P\'$'],
          rows: [
            ['$+90^\\circ$', '$-270^\\circ$', '$(-y,\\; x)$'],
            ['$+180^\\circ$', '$-180^\\circ$', '$(-x,\\; -y)$'],
            ['$+270^\\circ$', '$-90^\\circ$', '$(y,\\; -x)$'],
            ['$+360^\\circ$', '$-360^\\circ$', '$(x,\\; y)$']
          ]
        },
        {
          type: 'strategy',
          label: 'Rotación en torno a un centro arbitrario C(h, k) en 3 pasos',
          text: '**1.** Traslada el centro al origen: $(x_0, y_0) = P - C$.\n**2.** Rota $(x_0, y_0)$ con la Tabla 5.1.\n**3.** Regresa sumando el centro: $P\' = \\text{rotado} + C$.'
        }
      ]
    },
    {
      id: 'sec-5-4',
      num: '5.4',
      title: 'Reflexión axial (ejes y rectas) y reflexión central',
      summary: 'El eje de simetría funciona como un espejo perpendicular a igual distancia.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 5.2 — Reglas de coordenadas para reflexiones más preguntadas',
          headers: ['Eje o centro de reflexión', 'Regla sobre $(x, y)$', 'Qué cambia'],
          rows: [
            ['Eje $X$ ($y = 0$)', '$(x,\\; -y)$', 'Cambia el signo de $y$'],
            ['Eje $Y$ ($x = 0$)', '$(-x,\\; y)$', 'Cambia el signo de $x$'],
            ['Recta vertical $x = k$', '$(2k - x,\\; y)$', 'Mantiene $y$'],
            ['Recta horizontal $y = k$', '$(x,\\; 2k - y)$', 'Mantiene $x$'],
            ['Bisectriz $y = x$', '$(y,\\; x)$', 'Intercambia $x$ e $y$'],
            ['Punto $O(0, 0)$ (central)', '$(-x,\\; -y)$', 'Igual que rotación $180^\\circ$']
          ]
        }
      ]
    },
    {
      id: 'sec-5-5',
      num: '5.5',
      title: 'Composición de transformaciones isométricas',
      summary: '¡El orden SÍ importa! Aplica cada movimiento estrictamente en secuencia.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Al encadenar dos o más isometrías, **no** se puede intercambiar el orden libremente: reflejar en eje $X$ y luego trasladar por $(0, 2)$ da un resultado **distinto** a trasladar primero y reflejar después. En cambio, **dos traslaciones seguidas** sí se suman directamente: $T_{\\vec{u}} \\circ T_{\\vec{v}} = T_{\\vec{u} + \\vec{v}}$, y **dos rotaciones con el mismo centro** suman sus ángulos.'
        }
      ]
    },
    {
      id: 'sec-5-6',
      num: '5.6',
      title: 'Ejes de simetría y dobleces de papel DEMRE',
      summary: 'Cómo resolver visualmente los clásicos problemas de perforar una hoja doblada.',
      blocks: [
        {
          type: 'list',
          items: [
            '**Desdobla paso a paso en orden inverso:** cada pliegue actúa como un **eje de reflexión** que duplica todos los cortes hechos hasta ese momento.',
            '**Cantidad de cortes tras $n$ dobleces:** si perforas un agujero sin tocar el pliegue, aparecen **$2^n$ agujeros** al abrir la hoja.',
            '**Ejes de simetría de polígonos regulares:** un polígono regular de $n$ lados tiene exactamente **$n$ ejes de simetría** (cuadrado: $4$; equilátero: $3$; rectángulo no cuadrado: $2$).'
          ]
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-geo5-1',
      code: 'E5.1',
      title: 'Determinar el vector de traslación y trasladar otro punto',
      difficulty: 'Básico',
      statement: 'Una traslación lleva el punto $A(3, -2)$ al punto $A\'(-1, 5)$. ¿Cuál es la imagen del punto $B(4, 1)$ bajo la misma traslación?',
      steps: [
        'Calculamos el vector (final menos inicial): $\\vec{v} = A\' - A = (-1 - 3,\\; 5 - (-2)) = (-4, 7)$.',
        'Aplicamos $\\vec{v}$ a $B(4, 1)$: $B\' = (4 - 4,\\; 1 + 7) = (0, 8)$.'
      ],
      answer: '$B\'(0, 8)$',
      takeaway: 'Usa siempre $\\vec{v} = \\text{Imagen} - \\text{Original}$.'
    },
    {
      id: 'we-geo5-2',
      code: 'E5.2',
      title: 'Combinación lineal de vectores y módulo',
      difficulty: 'Básico',
      statement: 'Dados $\\vec{a} = (2, -1)$ y $\\vec{b} = (-1, 3)$, calcula $|2\\vec{a} + \\vec{b}|$.',
      steps: [
        'Ponderamos: $2\\vec{a} = (4, -2)$.',
        'Sumamos: $2\\vec{a} + \\vec{b} = (4 - 1,\\; -2 + 3) = (3, 1)$.',
        'Calculamos el módulo: $|(3, 1)| = \\sqrt{3^2 + 1^2} = \\sqrt{10}$.'
      ],
      answer: '$\\sqrt{10}$',
      takeaway: 'Primero opera las componentes; recién al final calcula la raíz cuadrada del módulo.'
    },
    {
      id: 'we-geo5-3',
      code: 'E5.3',
      title: 'Rotación de 90° antihoraria respecto a un centro C ≠ O',
      difficulty: 'Intermedio',
      statement: 'Halla la imagen del punto $P(5, 3)$ al rotarlo $90^\\circ$ en sentido antihorario en torno al punto $C(2, 1)$.',
      steps: [
        'Restamos el centro: $P - C = (5 - 2,\\; 3 - 1) = (3, 2)$.',
        'Rotamos $+90^\\circ$ antihorario $(x, y) \\to (-y, x)$: $(3, 2) \\to (-2, 3)$.',
        'Volvemos a sumar el centro $C(2, 1)$: $P\' = (-2 + 2,\\; 3 + 1) = (0, 4)$.'
      ],
      answer: '$P\'(0, 4)$',
      takeaway: 'Restar centro → rotar como si fuera el origen → sumar centro. ¡Nunca falla!'
    },
    {
      id: 'we-geo5-4',
      code: 'E5.4',
      title: 'Reflexión respecto a una recta vertical x = k',
      difficulty: 'Intermedio',
      statement: '¿Cuál es el reflejo del punto $M(-1, 6)$ respecto de la recta vertical $x = 3$?',
      steps: [
        'La coordenada $y$ se mantiene igual ($y\' = 6$).',
        'Distancia de $-1$ a $3$: $3 - (-1) = 4$ unidades hacia la izquierda.',
        'Avanzamos $4$ unidades hacia la derecha de $3$: $x\' = 3 + 4 = 7$ (o usa $2k - x = 6 - (-1) = 7$).'
      ],
      answer: '$M\'(7, 6)$',
      takeaway: 'Si el eje es vertical, solo cambia $x$; si es horizontal, solo cambia $y$.'
    },
    {
      id: 'we-geo5-5',
      code: 'E5.5',
      title: 'Composición de reflexión y traslación',
      difficulty: 'Tipo PAES',
      statement: 'Al punto $P(2, -5)$ se le aplica primero una reflexión respecto al eje $Y$, luego una rotación de $180^\\circ$ en torno al origen y finalmente una traslación por $(-3, 2)$. ¿Cuál es su imagen final?',
      steps: [
        'Reflexión en eje $Y$: $(2, -5) \\to (-2, -5)$.',
        'Rotación $180^\\circ$ en $O$: $(-2, -5) \\to (2, 5)$.',
        'Traslación por $(-3, 2)$: $(2 - 3,\\; 5 + 2) = (-1, 7)$.'
      ],
      answer: '$(-1, 7)$',
      takeaway: 'Anota cada paso intermedio en un renglón distinto para no cruzar signos.'
    }
  ],
  demreQuestionIds: ['M1-2026-49', 'M1-2026-51', 'M1-REG26-51', 'M1-2027-46'],
  traps: [
    {
      title: 'Restar P − P\' en lugar de P\' − P para hallar el vector',
      wrong: 'Si $A(1, 2)$ se traslada a $A\'(5, 0)$, el vector es $(1-5, 2-0) = (-4, 2)$.',
      right: 'El vector es $A\' - A = (5-1, 0-2) = (4, -2)$.',
      explanation: 'Siempre final menos inicial: al comprobar $A + \\vec{v} = (1+4, 2-2) = (5, 0) = A\'$.'
    },
    {
      title: 'Confundir el sentido horario con el antihorario',
      wrong: 'Rotar $+90^\\circ$ lleva $(x, y)$ a $(y, -x)$.',
      right: '$+90^\\circ$ (antihorario) lleva $(x, y) \\to (-y, x)$; $-90^\\circ$ (horario) lleva $(x, y) \\to (y, -x)$.',
      explanation: 'Comprueba siempre con el punto $(1, 0)$: al girarlo $+90^\\circ$ antihorario cae en $(0, 1)$, lo que confirma $(-y, x)$.'
    },
    {
      title: 'Cambiar la coordenada equivocada al reflejar en el eje X o Y',
      wrong: 'Reflejar $(3, 5)$ en el eje $X$ da $(-3, 5)$.',
      right: 'Reflejar en el eje $X$ cambia **$y$**: $(3, -5)$. En el eje $Y$ cambia **$x$**: $(-3, 5)$.',
      explanation: 'El eje $X$ es horizontal: al saltar por encima del espejo horizontal, lo que cambia es la **altura** ($y$).'
    },
    {
      title: 'Rotar en torno a C(h, k) usando solo la fórmula del origen',
      wrong: 'Rotar $P$ $180^\\circ$ respecto a $C$ da $-P$.',
      right: 'Primero resta $C$, rota, y luego suma $C$: $P\' = 2C - P$.',
      explanation: 'La fórmula directa $(x, y) \\to (-x, -y)$ **solo** vale cuando el centro es el origen $(0, 0)$.'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Vectores en el plano cartesiano',
      items: [
        { name: 'Vector entre dos puntos', expr: '$\\vec{AB} = B - A = (x_B - x_A,\\; y_B - y_A)$', note: 'Final menos inicial.' },
        { name: 'Suma / resta de vectores', expr: '$\\vec{u} \\pm \\vec{v} = (u_x \\pm v_x,\\; u_y \\pm v_y)$', note: 'Componente a componente.' },
        { name: 'Ponderación por escalar $k$', expr: '$k\\vec{v} = (k v_x,\\; k v_y)$', note: 'Si $k < 0$, invierte el sentido.' },
        { name: 'Módulo (magnitud)', expr: '$|\\vec{v}| = \\sqrt{v_x^2 + v_y^2}$', note: 'Siempre $\\ge 0$.' },
        { name: 'Vector opuesto', expr: '$-\\vec{v} = (-v_x,\\; -v_y)$', note: 'Igual módulo y dirección.' }
      ]
    },
    {
      groupTitle: '2. Traslación',
      items: [
        { name: 'Traslación directa', expr: '$T_{(a, b)}(x, y) = (x + a,\\; y + b)$', note: 'Mueve $a$ en $X$, $b$ en $Y$.' },
        { name: 'Hallar vector $\\vec{v}$', expr: '$\\vec{v} = P\' - P$', note: 'Si conoces punto e imagen.' },
        { name: 'Hallar preimagen $P$', expr: '$P = P\' - \\vec{v}$', note: 'Deshacer la traslación.' },
        { name: 'Composición de traslaciones', expr: '$T_{\\vec{u}} \\circ T_{\\vec{v}} = T_{\\vec{u} + \\vec{v}}$', note: 'Sí es conmutativa.' }
      ]
    },
    {
      groupTitle: '3. Rotación respecto al origen O(0, 0)',
      items: [
        { name: 'Rotación $+90^\\circ$ (antihorario)', expr: '$(x, y) \\to (-y,\\; x)$', note: 'Igual que $-270^\\circ$ horario.' },
        { name: 'Rotación $+180^\\circ$ / $-180^\\circ$', expr: '$(x, y) \\to (-x,\\; -y)$', note: 'Igual que simetría central.' },
        { name: 'Rotación $+270^\\circ$ (antihorario)', expr: '$(x, y) \\to (y,\\; -x)$', note: 'Igual que $-90^\\circ$ horario.' },
        { name: 'Rotación $360^\\circ$', expr: '$(x, y) \\to (x,\\; y)$', note: 'Identidad (mismo punto).' }
      ]
    },
    {
      groupTitle: '4. Rotación respecto a un centro C(h, k)',
      items: [
        { name: 'Paso 1: trasladar al origen', expr: '$(x_0, y_0) = (x - h,\\; y - k)$', note: 'Restar el centro.' },
        { name: 'Paso 2: rotar en el origen', expr: '$R(O, \\alpha)(x_0, y_0)$', note: 'Usar grupo 3.' },
        { name: 'Paso 3: volver al centro', expr: '$P\' = \\text{rotado} + (h, k)$', note: 'Sumar el centro.' },
        { name: 'Atajo $180^\\circ$ en $C(h, k)$', expr: '$P\' = (2h - x,\\; 2k - y)$', note: '$C$ es el punto medio de $PP\'$.' }
      ]
    },
    {
      groupTitle: '5. Reflexiones (simetría axial y central)',
      items: [
        { name: 'Respecto al eje $X$', expr: '$(x, y) \\to (x,\\; -y)$', note: 'Mantiene $x$, cambia $y$.' },
        { name: 'Respecto al eje $Y$', expr: '$(x, y) \\to (-x,\\; y)$', note: 'Mantiene $y$, cambia $x$.' },
        { name: 'Respecto a recta $x = k$', expr: '$(x, y) \\to (2k - x,\\; y)$', note: 'Espejo vertical.' },
        { name: 'Respecto a recta $y = k$', expr: '$(x, y) \\to (x,\\; 2k - y)$', note: 'Espejo horizontal.' },
        { name: 'Respecto a bisectriz $y = x$', expr: '$(x, y) \\to (y,\\; x)$', note: 'Para $y = -x$: $(-y, -x)$.' }
      ]
    },
    {
      groupTitle: '6. Propiedades e invariantes de las isometrías',
      items: [
        { name: 'Medidas conservadas', expr: '$\\text{longitudes, ángulos, perímetro y área}$', note: 'Siempre congruentes.' },
        { name: 'Orientación (sentido)', expr: '$T, R \\text{ conservan};\\; S_{\\text{axial}} \\text{ invierte}$', note: 'El espejo invierte izq./der.' },
        { name: 'Dos reflexiones paralelas', expr: '$= \\text{traslación de } 2d$', note: '$d$: distancia entre rectas.' },
        { name: 'Dos reflexiones en ejes $X$ e $Y$', expr: '$= R(O, 180^\\circ)$', note: 'Simetría central en el origen.' }
      ]
    },
    {
      groupTitle: '7. Simetría en figuras regulares',
      items: [
        { name: 'Polígono regular de $n$ lados', expr: '$n \\text{ ejes de simetría}$', note: 'Equilátero: $3$; cuadrado: $4$.' },
        { name: 'Rectángulo no cuadrado', expr: '$2 \\text{ ejes (no diagonales)}$', note: 'El rombo sí tiene sus $2$ diagonales.' },
        { name: 'Dobleces de papel ($n$)', expr: '$2^n \\text{ perforaciones}$', note: 'Si el corte no toca el pliegue.' },
        { name: 'Ángulo de giro mínimo', expr: '$\\alpha = \\dfrac{360^\\circ}{n}$', note: 'Simetría rotacional de orden $n$.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-geo5-1',
      prompt: '¿Qué imagen se obtiene al rotar el punto $P(4, -1)$ en **$90^\\circ$ antihorario** en torno al origen?',
      options: [
        { id: 'A', text: '$(1, 4)$' },
        { id: 'B', text: '$(-1, -4)$' },
        { id: 'C', text: '$(-4, 1)$' },
        { id: 'D', text: '$(-1, 4)$' }
      ],
      correct: 'A',
      explanation: '$(x, y) \\to (-y, x) = (-(-1), 4) = (1, 4)$.'
    },
    {
      id: 'qc-geo5-2',
      prompt: '¿Cuál es el vector de traslación que lleva el punto $(-3, 5)$ al punto $(2, 1)$?',
      options: [
        { id: 'A', text: '$(-5, 4)$' },
        { id: 'B', text: '$(5, -4)$' },
        { id: 'C', text: '$(-1, 6)$' },
        { id: 'D', text: '$(5, 4)$' }
      ],
      correct: 'B',
      explanation: '$\\vec{v} = (2 - (-3),\\; 1 - 5) = (5, -4)$.'
    },
    {
      id: 'qc-geo5-3',
      prompt: 'Si reflejas $(3, -7)$ respecto al **eje $Y$** y luego respecto al **eje $X$**, obtienes:',
      options: [
        { id: 'A', text: '$(-3, -7)$' },
        { id: 'B', text: '$(3, 7)$' },
        { id: 'C', text: '$(-3, 7)$' },
        { id: 'D', text: '$(7, -3)$' }
      ],
      correct: 'C',
      explanation: 'Eje $Y$: $(-3, -7)$. Luego eje $X$: $(-3, 7)$ (equivale a rotar $180^\\circ$).'
    }
  ],
  guideTheory: {
    objective: 'Operar con vectores en el plano cartesiano y aplicar traslaciones, rotaciones, reflexiones y sus composiciones con precisión en problemas tipo PAES M1.',
    intro: 'Las **transformaciones isométricas** conservan siempre forma, tamaño, longitudes y ángulos. Utiliza la prueba rápida del punto $(1, 0)$ si alguna vez dudas de un signo al rotar.',
    sections: [
      {
        num: '0.1',
        title: 'Tabla maestra de coordenadas en el plano',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Reglas de transformación para un punto P(x, y)',
            headers: ['Transformación', 'Imagen P\'', 'Nota clave'],
            rows: [
              ['Traslación por $\\vec{v} = (a, b)$', '$(x + a,\\; y + b)$', 'Vector: $\\vec{v} = P\' - P$'],
              ['Rotación $+90^\\circ$ (antihor.) en $O$', '$(-y,\\; x)$', 'Equivale a $-270^\\circ$'],
              ['Rotación $180^\\circ$ en $O$', '$(-x,\\; -y)$', 'Igual que simetría central'],
              ['Rotación $-90^\\circ$ (horaria) en $O$', '$(y,\\; -x)$', 'Equivale a $+270^\\circ$'],
              ['Reflexión eje $X$ / eje $Y$', '$(x, -y)$ / $(-x, y)$', 'Cambia la otra coordenada'],
              ['Reflexión en recta $x = k$ / $y = k$', '$(2k - x, y)$ / $(x, 2k - y)$', 'Espejo desplazado']
            ]
          }
        ]
      },
      {
        num: '0.2',
        title: 'Rotación con centro C(h, k) ≠ O y vectores',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**Rotar en $C$:** (1) resta $P - C$, (2) rota como origen, (3) suma $+C$.',
              '**Módulo de vector $\\vec{v} = (a, b)$:** $|\\vec{v}| = \\sqrt{a^2 + b^2}$.',
              '**Composición:** el orden **sí importa** (haz una por una en secuencia).'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 218 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prueba rápida del punto (1,0) rotado 90 grados antihorario a (0,1)">
          <rect width="218" height="118" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <line x1="28" y1="68" x2="190" y2="68" stroke="#111111" stroke-width="1"/>
          <line x1="109" y1="106" x2="109" y2="12" stroke="#111111" stroke-width="1"/>
          <circle cx="152" cy="68" r="3.4" fill="#111111"/>
          <circle cx="109" cy="25" r="3.4" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/>
          <path d="M 149 62 A 43 43 0 0 0 115 26" fill="none" stroke="#111111" stroke-width="1.4"/>
          <polygon points="112,25 119,23 118,30" fill="#111111"/>
          <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
            <text x="157" y="81">(1, 0)</text>
            <text x="102" y="21" text-anchor="end">(0, 1)</text>
            <text x="148" y="37">+90°</text>
          </g>
        </svg>`,
        sideCaption: 'Prueba rápida: (1,0) → (0,1) = (−y, x).'
      }
    ],
    criticalTips: [
      '**No te equivoques al restar en traslaciones:** el vector siempre es **final menos inicial** ($\\vec{v} = P\' - P$).',
      '**Un rectángulo no cuadrado tiene solo $2$ ejes de simetría** (las diagonales NO son ejes de simetría del rectángulo).',
      '**Reflejar en $X$ y luego en $Y$** equivale exactamente a una **rotación de $180^\\circ$** respecto al origen.'
    ]
  },
  guideExercises: [
    {
      id: 'g-geo5-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Dados los vectores $\\vec{u} = (3, -2)$ y $\\vec{v} = (-1, 5)$, ¿cuál es el **módulo** del vector $2\\vec{u} + \\vec{v}$?',
      options: [
        { id: 'A', text: '$\\sqrt{26}$' },
        { id: 'B', text: '$5$' },
        { id: 'C', text: '$\\sqrt{10}$' },
        { id: 'D', text: '$6$' }
      ],
      correct: 'A',
      hint: 'Primero calcula $2\\vec{u} + \\vec{v} = (5, 1)$ y luego $\\sqrt{5^2 + 1^2}$.',
      answer: '$\\sqrt{26}$',
      steps: [
        '**Paso 1: Calcular el vector resultante.**\n$$2\\vec{u} = (6, -4) \\implies 2\\vec{u} + \\vec{v} = (6 - 1,\\; -4 + 5) = (5, 1)$$',
        '**Paso 2: Calcular el módulo.**\n$$|(5, 1)| = \\sqrt{5^2 + 1^2} = \\sqrt{25 + 1} = \\sqrt{26}$$'
      ],
      demreTip: '**Estrategia DEMRE:** No calcules los módulos por separado ($|2\\vec{u}| + |\\vec{v}| \\neq |2\\vec{u} + \\vec{v}|$); primero obtén el vector suma.\n\n**Análisis de distractores:**\n• **Opción B ($5$):** Ignora la componente vertical ($1$).\n• **Opción C ($\\sqrt{10}$):** Calcula $|\\vec{u} + \\vec{v}|$ olvidando multiplicar $\\vec{u}$ por $2$ ($|(2, 3)| = \\sqrt{13}$ o error de signo).\n• **Opción D ($6$):** Suma las componentes ($5 + 1 = 6$).'
    },
    {
      id: 'g-geo5-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En el plano cartesiano, el punto $A$ se traslada hasta $A\'$, como muestra la figura. ¿Cuáles son las coordenadas del vector de traslación $\\vec{v}$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vector de traslación desde A(-3,1) hasta A'(2,4)">
        <rect width="218" height="148" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="16" y1="108" x2="202" y2="108" stroke="#111111" stroke-width="1"/>
        <line x1="104" y1="136" x2="104" y2="14" stroke="#111111" stroke-width="1"/>
        <!-- x: 20px/u (0=104, -3=44, 2=144); y: 18px/u (0=108, 1=90, 4=36) -->
        <line x1="44" y1="90" x2="140" y2="38" stroke="#111111" stroke-width="2"/>
        <polygon points="144,36 135,36 139,44" fill="#111111"/>
        <circle cx="44" cy="90" r="3.4" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
        <circle cx="144" cy="36" r="3.4" fill="#111111"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
          <text x="42" y="103" text-anchor="middle">A(−3, 1)</text>
          <text x="150" y="34">A'(2, 4)</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$(-5, -3)$' },
        { id: 'B', text: '$(5, 3)$' },
        { id: 'C', text: '$(-1, 5)$' },
        { id: 'D', text: '$(5, -3)$' }
      ],
      correct: 'B',
      hint: 'Calcula $\\vec{v} = A\' - A = (2 - (-3),\\; 4 - 1)$.',
      answer: '$(5, 3)$',
      steps: [
        '**Paso 1: Leer origen y destino.**\n$A(-3, 1)$ y $A\'(2, 4)$.',
        '**Paso 2: Restar destino menos origen.**\n$$\\vec{v} = (2 - (-3),\\; 4 - 1) = (5, 3)$$\n(Avanza $5$ a la derecha y sube $3$.)'
      ],
      demreTip: '**Estrategia DEMRE:** La flecha va hacia la **derecha y arriba**, por lo que ambas componentes deben ser **positivas** ($+$ , $+$).\n\n**Análisis de distractores:**\n• **Opción A $(-5, -3)$:** Resta al revés ($A - A\'$).\n• **Opción C $(-1, 5)$:** Suma las coordenadas ($A + A\'$).\n• **Opción D $(5, -3)$:** Error de signo en la resta vertical.'
    },
    {
      id: 'g-geo5-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'Un barco navega según los siguientes tres desplazamientos: $5\\text{ km}$ al sur, luego $8\\text{ km}$ al oeste y finalmente $2\\text{ km}$ al norte y $4\\text{ km}$ al este. ¿Qué vector único lo lleva directamente desde su punto de partida hasta su posición final?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 136" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Recorrido vectorial cardinal en el plano">
        <rect width="218" height="136" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <polyline points="168,26 168,96 48,96 48,68 108,68" fill="none" stroke="#111111" stroke-width="1.6"/>
        <line x1="168" y1="26" x2="112" y2="65" stroke="#666666" stroke-width="1.4" stroke-dasharray="4 3"/>
        <polygon points="108,68 117,67 112,60" fill="#666666"/>
        <circle cx="168" cy="26" r="3" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <circle cx="108" cy="68" r="3" fill="#111111"/>
        <g font-family="sans-serif" font-size="8" font-weight="700" fill="#111111">
          <text x="174" y="29">Inicio</text>
          <text x="108" y="59" text-anchor="middle">Final</text>
          <text x="174" y="64">5 S</text>
          <text x="108" y="110" text-anchor="middle">8 O</text>
          <text x="36" y="84" text-anchor="end">2 N</text>
          <text x="78" y="82" text-anchor="middle">4 E</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$(-4, -3)$' },
        { id: 'B', text: '$(4, 3)$' },
        { id: 'C', text: '$(-4, 3)$' },
        { id: 'D', text: '$(-12, -7)$' }
      ],
      correct: 'A',
      hint: 'Traduce cada movimiento: Norte $(0, +)$, Sur $(0, -)$, Este $(+, 0)$, Oeste $(-, 0)$, y suma todos.',
      answer: '$(-4, -3)$',
      steps: [
        '**Paso 1: Escribir cada tramo como vector.**\n• $5$ al sur: $(0, -5)$.\n• $8$ al oeste: $(-8, 0)$.\n• $2$ al norte: $(0, +2)$.\n• $4$ al este: $(+4, 0)$.',
        '**Paso 2: Sumar todas las componentes.**\n$$\\vec{v}_{\\text{total}} = (-8 + 4,\\; -5 + 2) = (-4, -3)$$\n(Equivale a $4\\text{ km}$ al oeste y $3\\text{ km}$ al sur; distancia $= 5\\text{ km}$.)'
      ],
      demreTip: '**Estrategia DEMRE:** En mapas cardinales recuerda: **E–O es $x$** y **N–S es $y$**.\n\n**Análisis de distractores:**\n• **Opción B $(4, 3)$:** Vector opuesto (el de **regreso** al puerto).\n• **Opción C $(-4, 3)$:** Invierte el signo vertical ($5 - 2$ en vez de $-5 + 2$).\n• **Opción D $(-12, -7)$:** Suma las magnitudes sin considerar los sentidos opuestos.'
    },
    {
      id: 'g-geo5-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'El punto $P(6, 2)$ se rota **$90^\\circ$ en sentido antihorario** en torno al punto $C(2, 1)$. ¿Cuáles son las coordenadas de la imagen $P\'$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rotación de 90 grados antihoraria de P(6,2) en torno a C(2,1)">
        <rect width="218" height="148" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="20" y1="118" x2="200" y2="118" stroke="#111111" stroke-width="1"/>
        <line x1="56" y1="134" x2="56" y2="14" stroke="#111111" stroke-width="1"/>
        <!-- x: 18px/u (0=56, 1=74, 2=92, 6=164); y: 18px/u (0=118, 1=100, 2=82, 5=28) -->
        <line x1="92" y1="100" x2="164" y2="82" stroke="#111111" stroke-width="1.3" stroke-dasharray="3 2"/>
        <line x1="92" y1="100" x2="74" y2="28" stroke="#111111" stroke-width="1.3" stroke-dasharray="3 2"/>
        <path d="M 122 92 A 31 31 0 0 0 85 70" fill="none" stroke="#111111" stroke-width="1.2"/>
        <circle cx="92" cy="100" r="3" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
        <circle cx="164" cy="82" r="3.4" fill="#111111"/>
        <circle cx="74" cy="28" r="3.4" fill="#111111"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
          <text x="96" y="112">C(2, 1)</text>
          <text x="164" y="75" text-anchor="middle">P(6, 2)</text>
          <text x="80" y="29">P' = ?</text>
          <text x="115" y="72">+90°</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$(-2, 6)$' },
        { id: 'B', text: '$(1, 5)$' },
        { id: 'C', text: '$(3, -3)$' },
        { id: 'D', text: '$(-1, 5)$' }
      ],
      correct: 'B',
      hint: 'Resta $C$: $(4, 1)$. Rota $+90^\\circ$: $(-1, 4)$. Suma $C(2, 1)$: $(1, 5)$.',
      answer: '$(1, 5)$',
      steps: [
        '**Paso 1: Llevar el centro $C(2, 1)$ al origen.**\n$$P - C = (6 - 2,\\; 2 - 1) = (4, 1)$$',
        '**Paso 2: Rotar $+90^\\circ$ antihorario $(x, y) \\to (-y, x)$.**\n$$(4, 1) \\longrightarrow (-1, 4)$$',
        '**Paso 3: Devolver el centro $C(2, 1)$.**\n$$P\' = (-1 + 2,\\; 4 + 1) = (1, 5)$$'
      ],
      demreTip: '**Estrategia DEMRE:** Verifica distancias al centro $C$: $|P - C| = \\sqrt{16 + 1} = \\sqrt{17}$ y $|P\' - C| = \\sqrt{1 + 16} = \\sqrt{17}$. ¡Idénticas!\n\n**Análisis de distractores:**\n• **Opción A $(-2, 6)$:** Rota respecto al origen $(0, 0)$ ignorando el centro $C$.\n• **Opción C $(3, -3)$:** Rota en sentido **horario** ($-90^\\circ$).\n• **Opción D $(-1, 5)$:** Olvida sumar $+2$ en $x$ al regresar al centro.'
    },
    {
      id: 'g-geo5-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para hallar el reflejo de $M(-2, 5)$ respecto al eje $X$ seguido de una traslación por $(3, -1)$, un estudiante realiza:\n\n**Paso 1:** Refleja $(-2, 5)$ en el eje $X$ obteniendo $(2, 5)$.\n**Paso 2:** Aplica la traslación $(3, -1)$: $(2 + 3,\\; 5 - 1) = (5, 4)$.\n**Paso 3:** Verifica que el vector de traslación tenga módulo $\\sqrt{10}$.\n**Paso 4:** Responde que la imagen final es $(5, 4)$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'A',
      hint: 'Al reflejar respecto al **eje $X$**, ¿cuál coordenada cambia de signo?',
      answer: 'Paso 1',
      steps: [
        '**Paso 1 (PRIMER ERROR):** Reflejó respecto al **eje $Y$** en vez del **eje $X$**. Al reflejar $(-2, 5)$ en el eje $X$, $x$ se mantiene y $y$ cambia de signo:\n$$(-2, 5) \\xrightarrow{S_x} (-2, -5)$$',
        '**Paso 2–4 (Arrastre):** Con el punto correcto $(-2, -5)$, la traslación da $(-2 + 3,\\; -5 - 1) = (1, -6)$.'
      ],
      demreTip: '**Estrategia DEMRE:** Dibuja mentalmente el punto $(-2, 5)$ en el cuadrante II. Si el espejo es el eje horizontal $X$, el punto baja al cuadrante III: $(-2, -5)$.\n\n**Análisis de distractores:**\n• **Opción B (Paso 2):** La suma de traslación es coherente con el punto erróneo del Paso 1.\n• **Opción C (Paso 3):** $|(3, -1)| = \\sqrt{9 + 1} = \\sqrt{10}$ es correcto.\n• **Opción D (Paso 4):** Solo transcribe el resultado del Paso 2.'
    },
    {
      id: 'g-geo5-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'A una hoja cuadrada de papel se le hacen **dos dobleces** por la mitad (primero horizontal y luego vertical) y en la esquina libre opuesta a los pliegues se perfora un agujero circular, como se muestra. ¿Cuántos agujeros se verán al desdoblar completamente la hoja?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 108" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hoja cuadrada doblada dos veces con una perforación en la esquina libre">
        <rect width="430" height="108" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Hoja -->
        <rect x="40" y="14" width="76" height="76" fill="#F5F5F5" stroke="#111111" stroke-width="1.3"/>
        <line x1="40" y1="52" x2="116" y2="52" stroke="#111111" stroke-width="1" stroke-dasharray="4 2"/>
        <text x="78" y="102" text-anchor="middle" font-family="sans-serif" font-size="8.6">1. Doblez horiz.</text>
        <!-- Mitad -->
        <rect x="166" y="32" width="76" height="38" fill="#EAEAEA" stroke="#111111" stroke-width="1.3"/>
        <line x1="204" y1="32" x2="204" y2="70" stroke="#111111" stroke-width="1" stroke-dasharray="4 2"/>
        <text x="204" y="102" text-anchor="middle" font-family="sans-serif" font-size="8.6">2. Doblez vert.</text>
        <!-- Cuarto con agujero -->
        <rect x="304" y="32" width="38" height="38" fill="#DCDCDC" stroke="#111111" stroke-width="1.3"/>
        <circle cx="332" cy="42" r="5" fill="#FFFFFF" stroke="#111111" stroke-width="1.2"/>
        <text x="323" y="102" text-anchor="middle" font-family="sans-serif" font-size="8.6">3. Perforar (1)</text>
      </svg>`,
      options: [
        { id: 'A', text: '$2$ agujeros' },
        { id: 'B', text: '$3$ agujeros' },
        { id: 'C', text: '$4$ agujeros (uno cerca de cada esquina)' },
        { id: 'D', text: '$1$ agujero en el centro' }
      ],
      correct: 'C',
      hint: 'Como la perforación no toca ningún pliegue, cada doblez duplica el número de agujeros ($2^2 = 4$).',
      answer: '$4$ agujeros',
      steps: [
        '**Paso 1: Desdoblar el doblez vertical.**\nEl agujero en la esquina libre se refleja al lado opuesto: ahora hay $2$ agujeros.',
        '**Paso 2: Desdoblar el doblez horizontal.**\nAmbos agujeros se reflejan simétricamente: quedan **$4$ agujeros**, uno cerca de cada esquina exterior.'
      ],
      demreTip: '**Estrategia DEMRE:** Fíjate si el agujero toca los **pliegues** (se juntan en menos agujeros) o está en la **esquina libre** ($2^n$ agujeros separados).\n\n**Análisis de distractores:**\n• **Opción A ($2$):** Solo desdobla un pliegue.\n• **Opción B ($3$):** Imposible por simetría bilateral.\n• **Opción D ($1$ en el centro):** Ocurriría solo si el corte estuviera en la esquina interior de ambos pliegues.'
    },
    {
      id: 'g-geo5-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: '¿Cuál es el reflejo del punto $Q(2, -3)$ respecto de la recta horizontal $y = 1$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 136" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reflexión del punto Q(2,-3) respecto de la recta horizontal y = 1">
        <rect width="218" height="136" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="22" y1="78" x2="198" y2="78" stroke="#888888" stroke-width="0.9"/>
        <line x1="68" y1="126" x2="68" y2="12" stroke="#111111" stroke-width="1"/>
        <!-- y=1 en y=66 (12px/u -> y=-3 en 114, y=5 en 18) -->
        <line x1="22" y1="66" x2="198" y2="66" stroke="#111111" stroke-width="1.6" stroke-dasharray="5 3"/>
        <line x1="108" y1="114" x2="108" y2="18" stroke="#666666" stroke-width="1" stroke-dasharray="3 3"/>
        <circle cx="108" cy="114" r="3.2" fill="#111111"/>
        <circle cx="108" cy="18" r="3.2" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
        <g font-family="sans-serif" font-size="8.4" font-weight="700" fill="#111111">
          <text x="196" y="61" text-anchor="end">y = 1</text>
          <text x="115" y="117">Q(2, −3)</text>
          <text x="115" y="21">Q' = ?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$(2, 5)$' },
        { id: 'B', text: '$(2, 3)$' },
        { id: 'C', text: '$(0, -3)$' },
        { id: 'D', text: '$(2, 4)$' }
      ],
      correct: 'A',
      hint: 'Usa la regla $(x, 2k - y)$ con $k = 1$, o mide la distancia vertical de $-3$ a $1$ ($4$ unidades).',
      answer: '$(2, 5)$',
      steps: [
        '**Paso 1: Mantener la coordenada $x$.**\nComo el eje $y = 1$ es horizontal, $x\' = 2$.',
        '**Paso 2: Calcular $y\' = 2k - y$.**\n$$y\' = 2(1) - (-3) = 2 + 3 = 5$$\nComprobación: el punto medio entre $-3$ y $5$ es $\\frac{-3 + 5}{2} = 1$.'
      ],
      demreTip: '**Estrategia DEMRE:** Chequeo rápido: el **promedio** entre la coordenada original y la reflejada debe dar siempre el valor de la recta espejo ($y = 1$).\n\n**Análisis de distractores:**\n• **Opción B $(2, 3)$:** Refleja respecto al eje $X$ ($y = 0$).\n• **Opción C $(0, -3)$:** Trata la recta como si fuera vertical $x = 1$.\n• **Opción D $(2, 4)$:** Suma la distancia $4$ a $0$ en vez de a $y = 1$.'
    },
    {
      id: 'g-geo5-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'El punto $A(-2, 5)$ se traslada **$3$ veces consecutivas** según el mismo vector $\\vec{v}$ y termina en el punto $A\'(7, -4)$. ¿Cuáles son las componentes de $\\vec{v}$?',
      options: [
        { id: 'A', text: '$(3, -3)$' },
        { id: 'B', text: '$(9, -9)$' },
        { id: 'C', text: '$(-3, 3)$' },
        { id: 'D', text: '$(5/3, 1/3)$' }
      ],
      correct: 'A',
      hint: 'Plantea $A + 3\\vec{v} = A\'$, es decir, $\\vec{v} = \\frac{A\' - A}{3}$.',
      answer: '$(3, -3)$',
      steps: [
        '**Paso 1: Calcular el desplazamiento total.**\n$$3\\vec{v} = (7 - (-2),\\; -4 - 5) = (9, -9)$$',
        '**Paso 2: Dividir por $3$.**\n$$\\vec{v} = \\left(\\frac{9}{3},\\; \\frac{-9}{3}\\right) = (3, -3)$$'
      ],
      demreTip: '**Estrategia DEMRE:** Aplicar $n$ veces $\\vec{v}$ equivale a una sola traslación por $n\\vec{v}$. Comprueba: $(-2, 5) + 3(3, -3) = (7, -4)$.\n\n**Análisis de distractores:**\n• **Opción B $(9, -9)$:** Entrega el vector total $3\\vec{v}$ sin dividir por $3$.\n• **Opción C $(-3, 3)$:** Resta en orden inverso ($A - A\'$).\n• **Opción D:** Suma $A + A\'$ en vez de restar.'
    },
    {
      id: 'g-geo5-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'Al punto $(x, y)$ se le aplica primero una **reflexión en el eje $X$**, luego una **traslación por $(2, -3)$** y finalmente una **rotación de $180^\\circ$** en torno al origen. ¿Qué expresión representa la imagen final?',
      options: [
        { id: 'A', text: '$(-x - 2,\\; y + 3)$' },
        { id: 'B', text: '$(-x + 2,\\; y - 3)$' },
        { id: 'C', text: '$(x - 2,\\; -y + 3)$' },
        { id: 'D', text: '$(-x - 2,\\; -y + 3)$' }
      ],
      correct: 'A',
      hint: 'Aplica paso a paso sobre $(x, y)$: $S_x \\to (x, -y)$; $T_{(2,-3)} \\to (x+2, -y-3)$; $R_{180^\\circ} \\to$ cambia ambos signos.',
      answer: '$(-x - 2,\\; y + 3)$',
      steps: [
        '**Paso 1: Reflexión en el eje $X$.**\n$$(x, y) \\longrightarrow (x,\\; -y)$$',
        '**Paso 2: Traslación por $(2, -3)$.**\n$$(x, -y) \\longrightarrow (x + 2,\\; -y - 3)$$',
        '**Paso 3: Rotación de $180^\\circ$ en el origen $(a, b) \\to (-a, -b)$.**\n$$(-(x + 2),\\; -(-y - 3)) = (-x - 2,\\; y + 3)$$'
      ],
      demreTip: '**Estrategia DEMRE:** Si temes equivocarte con letras, prueba un punto numérico sin simetrías como $(1, 4)$: $S_x \\to (1, -4) \\to (3, -7) \\to (-3, 7)$. Solo la opción A da $(-3, 7)$.\n\n**Análisis de distractores:**\n• **Opción B:** Olvida cambiar el signo del vector de traslación al rotar $180^\\circ$.\n• **Opción C:** Solo cambia el signo de $y$, no de $x$.\n• **Opción D:** Omite el primer cambio de signo de $y$ en la reflexión en eje $X$.'
    },
    {
      id: 'g-geo5-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: '¿Cuál de las siguientes afirmaciones sobre transformaciones isométricas en el plano cartesiano es **siempre verdadera**?',
      options: [
        { id: 'A', text: 'El orden en que se aplican una traslación y una rotación no afecta el resultado final.' },
        { id: 'B', text: 'Una reflexión axial cambia el área de una figura si su eje cruza la figura.' },
        { id: 'C', text: 'Aplicar dos reflexiones respecto a dos rectas paralelas separadas por $d$ equivale a una traslación de módulo $2d$.' },
        { id: 'D', text: 'Un punto nunca puede ser su propia imagen tras una rotación de ángulo distinto de $360^\\circ$.' }
      ],
      correct: 'C',
      hint: 'Prueba reflejar un punto $x = 0$ primero en $x = 1$ y luego en $x = 4$ (distancia $d = 3$).',
      answer: 'Dos reflexiones en rectas paralelas separadas por $d$ equivalen a una traslación de módulo $2d$.',
      steps: [
        '**Paso 1: Verificar la opción C con un ejemplo y en general.**\nSea $x = 0$, rectas $x = a$ y $x = b$ (separadas por $d = b - a$):\n• Primera reflexión en $x = a$: $x_1 = 2a - x$.\n• Segunda reflexión en $x = b$: $x_2 = 2b - (2a - x) = x + 2(b - a) = x + 2d$.\nEs una traslación exacta de módulo $2d$.',
        '**Paso 2: Descartar A, B y D.**\n• Opción A: falsa (contraejemplo: $(1, 0)$ trasladado por $(1, 0)$ y rotado $+90^\\circ$ da $(0, 2)$; en orden inverso da $(1, 1)$).\n• Opción B: toda isometría conserva el área.\n• Opción D: el propio centro de rotación $C$ es siempre un punto fijo.'
      ],
      demreTip: '**Estrategia DEMRE:** Conocer que $S_{L_2} \\circ S_{L_1} = T_{2d}$ (si $L_1 \\parallel L_2$) resuelve ejercicios avanzados en segundos.\n\n**Análisis de distractores:**\n• **Opción A:** Traslación y rotación no conmutan.\n• **Opción B:** Ninguna isometría altera el área.\n• **Opción D:** Olvida el centro de rotación (punto fijo).'
    },
    {
      id: 'g-geo5-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'En el plano cartesiano se tiene el triángulo de vértices $A(1, 1)$, $B(4, 1)$ y $C(1, 5)$. Si se aplica una reflexión respecto a la recta $y = x$, ¿cuál es el **área** del triángulo imagen $A\'B\'C\'$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo ABC reflejado respecto a la recta y = x">
        <rect width="218" height="148" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="20" y1="122" x2="200" y2="122" stroke="#111111" stroke-width="1"/>
        <line x1="36" y1="136" x2="36" y2="12" stroke="#111111" stroke-width="1"/>
        <line x1="28" y1="130" x2="150" y2="8" stroke="#666666" stroke-width="1" stroke-dasharray="4 3"/>
        <!-- x: 20px/u (0=36), y: 20px/u (0=122) -->
        <polygon points="56,102 116,102 56,22" fill="#E6E6E6" stroke="#111111" stroke-width="1.4"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
          <text x="50" y="114" text-anchor="end">A</text><text x="122" y="114">B</text>
          <text x="49" y="25" text-anchor="end">C</text>
          <text x="148" y="22" font-style="italic" font-weight="400">y = x</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$4\\text{ u}^2$' },
        { id: 'B', text: '$6\\text{ u}^2$' },
        { id: 'C', text: '$10\\text{ u}^2$' },
        { id: 'D', text: '$12\\text{ u}^2$' }
      ],
      correct: 'B',
      hint: 'Toda isometría conserva el área: calcula directamente el área del triángulo rectángulo original $ABC$.',
      answer: '$6\\text{ u}^2$',
      steps: [
        '**Paso 1: Usar la invariancia del área en isometrías.**\nEl área de $A\'B\'C\'$ es **exactamente igual** al área de $ABC$ (no hace falta reflejar los vértices).',
        '**Paso 2: Calcular catetos y área de $\\triangle ABC$.**\n• Base $AB = 4 - 1 = 3$.\n• Altura $AC = 5 - 1 = 4$.\n$$A = \\frac{3 \\cdot 4}{2} = 6\\text{ u}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando te pidan perímetro o área después de una secuencia larga de rotaciones/reflexiones, **calcula en la figura original** y ahorra un minuto completo.\n\n**Análisis de distractores:**\n• **Opción A ($4$):** Error al medir los catetos ($1$ y $4$).\n• **Opción C ($10$):** Confunde área con un valor intermedio del perímetro ($P = 12$).\n• **Opción D ($12$):** Olvida dividir por $2$ en el área del triángulo (o entrega el perímetro).'
    },
    {
      id: 'g-geo5-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un punto $P$ se somete a $4$ transformaciones consecutivas: primero se refleja en el eje $X$, luego se rota $90^\\circ$ antihorario en el origen, luego se refleja en el eje $Y$ y finalmente se rota $90^\\circ$ horario en el origen. Si el punto final es $P\'(3, -5)$, ¿cuál era el punto **original** $P$?',
      options: [
        { id: 'A', text: '$(3, -5)$' },
        { id: 'B', text: '$(-3, 5)$' },
        { id: 'C', text: '$(3, 5)$' },
        { id: 'D', text: '$(-3, -5)$' }
      ],
      correct: 'A',
      hint: 'Aplica las $4$ reglas algebraicas sobre $(x, y)$ para simplificar la cadena completa antes de igualar a $(3, -5)$.',
      answer: '$(3, -5)$',
      steps: [
        '**Paso 1: Simplificar las $4$ transformaciones sobre $(x, y)$.**\n1. Reflexión eje $X$: $(x,\\; -y)$.\n2. Rotación $+90^\\circ$ antihorario $(a, b) \\to (-b, a)$: $(-(-y),\\; x) = (y,\\; x)$.\n3. Reflexión eje $Y$: $(-y,\\; x)$.\n4. Rotación $-90^\\circ$ horario $(a, b) \\to (b, -a)$: $(x,\\; -(-y)) = (x,\\; y)$.',
        '**Paso 2: Concluir y comprobar.**\nLa composición completa equivale a la **identidad**, por lo que $P = P\' = (3, -5)$.\nComprobación: $(3, -5) \\xrightarrow{S_x} (3, 5) \\xrightarrow{+90^\\circ} (-5, 3) \\xrightarrow{S_y} (5, 3) \\xrightarrow{-90^\\circ} (3, -5)$.'
      ],
      demreTip: '**Estrategia DEMRE:** Simplificar una cadena de transformaciones algebraicamente sobre $(x, y)$ revela identidades ocultas y evita trabajar hacia atrás.\n\n**Análisis de distractores:**\n• **Opción B $(-3, 5)$:** Invierte ambos signos creyendo que equivale a $180^\\circ$.\n• **Opción C $(3, 5)$:** Omite el efecto de la segunda rotación.\n• **Opción D $(-3, -5)$:** Aplica solo una reflexión en el eje $Y$.'
    }
  ]
};

export default ISOMETRIAS_CHAPTER;
