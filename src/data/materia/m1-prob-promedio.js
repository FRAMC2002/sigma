/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo IV: Probabilidad y Estadística
 * Capítulo 02: Promedio de un Conjunto de Datos
 */

const PROMEDIO_BALANZA_SVG = `
<svg viewBox="0 0 760 154" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="El promedio como punto de equilibrio de los datos y su sensibilidad a valores extremos">
  <rect x="0" y="0" width="760" height="154" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">EL PROMEDIO COMO PUNTO DE EQUILIBRIO (SUMA DE DESVIACIONES = 0)</text>

  <!-- Balanza equilibrada -->
  <g transform="translate(26,40)">
    <rect x="0" y="0" width="352" height="98" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
    <text x="176" y="18" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" font-weight="700" fill="#16382C">Datos: 2, 4, 6, 8  →  Promedio = 5</text>
    <line x1="40" y1="60" x2="312" y2="60" stroke="#16382C" stroke-width="2.4"/>
    <polygon points="176,62 162,84 190,84" fill="#A67C37"/>
    <!-- Puntos: 2->76, 4->143, 5->176, 6->209, 8->276 -->
    <circle cx="76" cy="52" r="7" fill="#16382C"/>
    <circle cx="143" cy="52" r="7" fill="#16382C"/>
    <circle cx="209" cy="52" r="7" fill="#16382C"/>
    <circle cx="276" cy="52" r="7" fill="#16382C"/>
    <g font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#FFFFFF" text-anchor="middle">
      <text x="76" y="55">2</text><text x="143" y="55">4</text><text x="209" y="55">6</text><text x="276" y="55">8</text>
    </g>
    <text x="176" y="94" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#5D554B">(−3) + (−1) + (+1) + (+3) = 0</text>
  </g>

  <!-- Efecto outlier -->
  <g transform="translate(398,40)">
    <rect x="0" y="0" width="336" height="98" rx="7" fill="#F9EFF1" stroke="#7D2638" stroke-width="1"/>
    <text x="168" y="20" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="700" fill="#7D2638">SENSIBILIDAD A VALORES EXTREMOS</text>
    <text x="168" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="#3D3630">Datos: 2, 4, 6, 8, <tspan font-weight="700" fill="#7D2638">30</tspan></text>
    <text x="168" y="61" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" font-weight="700" fill="#7D2638">Promedio sube de 5 → 10</text>
    <text x="168" y="79" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.2" fill="#16382C">Mediana apenas sube de 5 → 6</text>
  </g>
</svg>`;

const PROMEDIO_PONDERADO_SVG = `
<svg viewBox="0 0 760 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Combinación de dos grupos de distinto tamaño mediante promedio ponderado">
  <rect x="0" y="0" width="760" height="112" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">EL TRUCO MAESTRO: TRANSFORMA SIEMPRE EL PROMEDIO EN SUMA TOTAL</text>

  <g transform="translate(28,38)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <rect x="0" y="0" width="214" height="54" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
    <text x="107" y="24" font-size="10.8" font-weight="700" fill="#16382C">Suma grupo 1</text>
    <text x="107" y="42" font-size="10" fill="#3D3630">S₁ = n₁ · x̄₁</text>

    <text x="234" y="34" font-size="18" font-weight="700" fill="#A67C37">+</text>

    <rect x="254" y="0" width="214" height="54" rx="7" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.2"/>
    <text x="361" y="24" font-size="10.8" font-weight="700" fill="#8C6528">Suma grupo 2</text>
    <text x="361" y="42" font-size="10" fill="#3D3630">S₂ = n₂ · x̄₂</text>

    <text x="488" y="34" font-size="18" font-weight="700" fill="#16382C">=</text>

    <rect x="508" y="0" width="196" height="54" rx="7" fill="#16382C"/>
    <text x="606" y="24" font-size="10.4" font-weight="700" fill="#FCFBF7">Promedio total</text>
    <text x="606" y="42" font-size="9.6" fill="#E6DEC8">(S₁ + S₂) / (n₁ + n₂)</text>
  </g>
</svg>`;

const PROMEDIO_CHAPTER = {
  id: 'm1-prob-promedio',
  axisId: 'm1-probabilidad',
  chapterNum: '02',
  volumeTitle: 'Tomo IV · Eje de Probabilidad y Estadística',
  unit: 'Representación de datos',
  title: 'Promedio de un Conjunto de Datos',
  symbol: 'μ',
  subtitle: 'Media aritmética simple, en tablas de frecuencia y en intervalos; promedio ponderado de grupos distintos, propiedades lineales, datos faltantes y comparación con mediana y moda.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '50–65 min',
  demreWeight: 'Muy alto (4–6 preguntas en M1)',
  symbology: [
    { symbol: '$\\bar{x}$ o $\\mu$', reading: 'Media aritmética o promedio', meaning: '$\\bar{x}$ se usa para una muestra y $\\mu$ para una población: $\\frac{\\sum x_i}{n}$.' },
    { symbol: '$\\sum x_i = n \\cdot \\bar{x}$', reading: 'Suma total de los datos', meaning: 'La herramienta más útil para hallar un dato faltante o combinar grupos.' },
    { symbol: '$\\sum (x_i \\cdot f_i)$', reading: 'Suma en tabla de frecuencias', meaning: 'Multiplica cada valor por cuántas veces aparece antes de dividir por $n$.' },
    { symbol: '$w_i$', reading: 'Peso o ponderación', meaning: 'Porcentaje o importancia relativa de cada evaluación en el promedio ponderado.' },
    { symbol: '$Me$', reading: 'Mediana', meaning: 'Valor central al ordenar los datos de menor a mayor (robusta frente a extremos).' },
    { symbol: '$x_{\\text{mín}} \\le \\bar{x} \\le x_{\\text{máx}}$', reading: 'Propiedad de acotamiento', meaning: 'El promedio **jamás** puede ser menor que el dato mínimo ni mayor que el dato máximo.' },
    { symbol: '$\\bar{y} = k\\bar{x} + c$', reading: 'Transformación lineal', meaning: 'Si a cada dato se le multiplica por $k$ y se suma $c$, el promedio sufre exactamente la misma operación.' },
    { symbol: '$x_i - \\bar{x}$', reading: 'Desviación respecto al promedio', meaning: 'La suma de todas las desviaciones es siempre exactamente **$0$**.' }
  ],
  objectives: [
    'Calcular el **promedio** en listas de datos, tablas de frecuencia, pictogramas e intervalos agrupados (marca de clase).',
    'Aplicar la fórmula de **suma total ($S = n \\cdot \\bar{x}$)** para hallar un dato faltante o la nota mínima necesaria.',
    'Calcular **promedios ponderados** y combinar dos o más grupos de **distinto tamaño** sin caer en el promedio simple.',
    'Usar las **propiedades lineales** del promedio (sumar una constante o multiplicar todos los datos por un factor).',
    'Interpretar cuándo el promedio **no representa** bien a los datos por presencia de valores extremos (outliers).'
  ],
  sections: [
    {
      id: 'sec-2-1',
      num: '2.1',
      title: 'Definición, punto de equilibrio y la suma total',
      summary: 'La mayoría de las preguntas DEMRE se resuelven despejando ∑xᵢ = n · x̄.',
      blocks: [
        {
          type: 'formula',
          label: 'Media aritmética y su despeje maestro',
          text: '$$\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n} \\qquad \\Longleftrightarrow \\qquad \\sum x_i = n \\cdot \\bar{x}$$'
        },
        {
          type: 'svg',
          caption: 'Figura 2.1 — Interpretación física del promedio como centro de equilibrio y efecto de un dato extremo.',
          markup: PROMEDIO_BALANZA_SVG
        }
      ]
    },
    {
      id: 'sec-2-2',
      num: '2.2',
      title: 'Promedio en tablas de frecuencia e intervalos agrupados',
      summary: 'No promedies solo la primera columna: multiplica siempre por la frecuencia fᵢ.',
      blocks: [
        {
          type: 'formula',
          label: 'Promedio con frecuencias absolutas',
          text: '$$\\bar{x} = \\frac{\\sum (x_i \\cdot f_i)}{\\sum f_i} = \\frac{x_1 f_1 + x_2 f_2 + \\dots + x_k f_k}{n}$$'
        },
        {
          type: 'paragraph',
          text: 'En **datos agrupados en intervalos**, como no se conocen los valores individuales, se reemplaza $x_i$ por la **marca de clase** $x_{mc} = \\frac{a + b}{2}$ de cada intervalo. El resultado es un **promedio aproximado**, no exacto.'
        }
      ]
    },
    {
      id: 'sec-2-3',
      num: '2.3',
      title: 'Promedio ponderado y combinación de grupos',
      summary: 'El error más frecuente en la PAES M1: promediar promedios sin pesar el tamaño n.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 2.2 — Cómo combinar correctamente dos cursos o grupos de distinto tamaño.',
          markup: PROMEDIO_PONDERADO_SVG
        },
        {
          type: 'strategy',
          label: 'Regla de atracción del grupo más grande',
          text: 'Si el Grupo A tiene promedio $30$ y el Grupo B tiene promedio $50$, el promedio total queda **estrictamente entre $30$ y $50$**, y siempre está **más cerca del grupo con más personas**. Solo es $40$ si $n_A = n_B$.'
        }
      ]
    },
    {
      id: 'sec-2-4',
      num: '2.4',
      title: 'Propiedades lineales y efecto de agregar o quitar datos',
      summary: 'Predecir el nuevo promedio sin recalcular todo desde cero.',
      blocks: [
        {
          type: 'list',
          items: [
            '**Sumar/restar $c$ a todos los datos:** el nuevo promedio es $\\bar{x} \\pm c$.',
            '**Multiplicar todos los datos por $k$:** el nuevo promedio es $k \\cdot \\bar{x}$.',
            '**Agregar un dato $x^*$:** si $x^* > \\bar{x}$ el promedio **sube**; si $x^* < \\bar{x}$ **baja**; si $x^* = \\bar{x}$ **no cambia**.',
            '**Eliminar el promedio exacto:** el promedio del grupo restante se mantiene idéntico.'
          ]
        }
      ]
    },
    {
      id: 'sec-2-5',
      num: '2.5',
      title: 'Promedio vs. mediana y moda',
      summary: 'Cuándo la media aritmética se distorsiona por un dato atípico.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 2.1 — Comparación de las tres medidas de tendencia central',
          headers: ['Medida', 'Qué mide', '¿Afectada por extremos?'],
          rows: [
            ['**Promedio ($\\bar{x}$)**', 'Centro de equilibrio numérico', '**Sí, mucho** (se arrastra hacia el outlier)'],
            ['**Mediana ($Me$)**', 'Valor central de datos ordenados', '**No** (muy robusta)'],
            ['**Moda ($Mo$)**', 'Valor más frecuente', '**No**']
          ]
        }
      ]
    },
    {
      id: 'sec-2-6',
      num: '2.6',
      title: 'Datos faltantes, notas ponderadas y pictogramas',
      summary: 'Atajos clásicos para los problemas numéricos del DEMRE.',
      blocks: [
        {
          type: 'paragraph',
          text: 'En un **pictograma** donde cada ícono vale $m$ personas (por ejemplo, $m = 1$), el promedio por fila es la cantidad total de íconos multiplicada por $m$ y dividida por el número de filas. Para encontrar una **nota faltante $x$** para alcanzar un promedio meta $M$ en $n$ pruebas: $x = n \\cdot M - (\\text{suma actual})$.'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-prob2-1',
      code: 'E2.1',
      title: 'Nota mínima necesaria en la última evaluación',
      difficulty: 'Básico',
      statement: 'Un estudiante tiene notas $5{,}2$, $4{,}8$, $5{,}5$ y $6{,}1$ en $4$ pruebas de igual peso. ¿Qué nota necesita en la $5^a$ prueba para lograr exactamente promedio $5{,}6$?',
      steps: [
        'Suma objetivo para $5$ pruebas: $S_{\\text{meta}} = 5 \\cdot 5{,}6 = 28{,}0$.',
        'Suma actual: $5{,}2 + 4{,}8 + 5{,}5 + 6{,}1 = 21{,}6$.',
        'Nota necesaria: $28{,}0 - 21{,}6 = 6{,}4$.'
      ],
      answer: '$6{,}4$',
      takeaway: 'Convierte la meta en suma objetivo ($n \\cdot M$) y resta lo acumulado.'
    },
    {
      id: 'we-prob2-2',
      code: 'E2.2',
      title: 'Promedio combinado de dos cursos distintos',
      difficulty: 'Básico',
      statement: 'El $4^\\circ A$ ($20$ alumnos) obtuvo promedio $5{,}0$ y el $4^\\circ B$ ($30$ alumnos) obtuvo promedio $6{,}0$. ¿Cuál es el promedio general de los $50$ alumnos?',
      steps: [
        'Suma $4^\\circ A$: $20 \\cdot 5{,}0 = 100$.',
        'Suma $4^\\circ B$: $30 \\cdot 6{,}0 = 180$.',
        'Promedio total: $\\frac{100 + 180}{20 + 30} = \\frac{280}{50} = 5{,}6$.'
      ],
      answer: '$5{,}6$',
      takeaway: 'Queda más cerca de $6{,}0$ porque el $4^\\circ B$ tiene más estudiantes ($30 > 20$).'
    },
    {
      id: 'we-prob2-3',
      code: 'E2.3',
      title: 'Promedio con incógnita en tabla de frecuencias',
      difficulty: 'Intermedio',
      statement: 'Una tabla indica: valor $0$ (frecuencia $k$), valor $1$ (frecuencia $2$) y valor $3$ (frecuencia $2$). Si el promedio es $1{,}0$, ¿cuánto vale $k$?',
      steps: [
        'Suma total: $0 \\cdot k + 1 \\cdot 2 + 3 \\cdot 2 = 8$.',
        'Total de datos: $n = k + 2 + 2 = k + 4$.',
        'Planteamos $\\frac{8}{k + 4} = 1 \\implies k + 4 = 8 \\implies k = 4$.'
      ],
      answer: '$k = 4$',
      takeaway: 'Aunque $0 \\cdot k = 0$ no aporta a la suma, **$k$ sí aporta al denominador $n$**.'
    },
    {
      id: 'we-prob2-4',
      code: 'E2.4',
      title: 'Transformación lineal del promedio',
      difficulty: 'Intermedio',
      statement: 'El sueldo promedio de una empresa es \\$800.000. Si a todos los trabajadores se les reajusta el sueldo en un $+10\\%$ y luego se les suma un bono fijo de \\$50.000, ¿cuál es el nuevo promedio?',
      steps: [
        'Aplicamos la misma transformación lineal $\\bar{y} = 1{,}10\\,\\bar{x} + 50.000$:',
        '$\\bar{y} = 1{,}10 \\cdot 800.000 + 50.000 = 880.000 + 50.000 = \\$930.000$.'
      ],
      answer: '\\$930.000',
      takeaway: 'No importa cuántos trabajadores sean: el promedio sigue exactamente la transformación lineal.'
    },
    {
      id: 'we-prob2-5',
      code: 'E2.5',
      title: 'Promedio ponderado de notas',
      difficulty: 'Tipo PAES',
      statement: 'En un ramo, la Prueba 1 vale $25\\%$ ($5{,}2$), la Prueba 2 vale $35\\%$ ($6{,}0$) y el Examen vale $40\\%$ ($5{,}5$). ¿Cuál es el promedio final?',
      steps: [
        'Multiplicamos cada nota por su ponderación decimal:',
        '$0{,}25(5{,}2) + 0{,}35(6{,}0) + 0{,}40(5{,}5) = 1{,}30 + 2{,}10 + 2{,}20 = 5{,}60$.'
      ],
      answer: '$5{,}6$',
      takeaway: 'Verifica siempre que los pesos sumen $100\\%$ ($0{,}25 + 0{,}35 + 0{,}40 = 1{,}00$).'
    }
  ],
  demreQuestionIds: ['M1-2026-58', 'M1-2026-59', 'M1-2027-58', 'M1-2027-60'],
  traps: [
    {
      title: 'Olvidar contar los ceros en el divisor n',
      wrong: 'El promedio de $0, 0, 6, 6$ es $\\frac{6 + 6}{2} = 6$.',
      right: 'Los ceros **son datos**: $\\frac{0 + 0 + 6 + 6}{4} = 3$.',
      explanation: 'Cada $0$ no suma arriba, pero sí ocupa un lugar en el divisor $n$.'
    },
    {
      title: 'Promediar dos promedios de grupos con distinto tamaño',
      wrong: 'Grupo A ($10$ personas, $\\bar{x}=20$) y Grupo B ($30$ personas, $\\bar{x}=40$) promedian $30$.',
      right: '$\\frac{10 \\cdot 20 + 30 \\cdot 40}{40} = \\frac{1.400}{40} = 35$.',
      explanation: 'Sin pesar por $n_1$ y $n_2$, das el mismo peso a un grupo pequeño que a uno grande.'
    },
    {
      title: 'Creer que el promedio de una tabla es el promedio de la primera columna',
      wrong: 'En una tabla de notas $4, 5, 6$ con frecuencias $1, 1, 8$, el promedio es $5$.',
      right: '$\\frac{4 \\cdot 1 + 5 \\cdot 1 + 6 \\cdot 8}{10} = \\frac{57}{10} = 5{,}7$.',
      explanation: 'Cada dato se repite según su frecuencia $f_i$.'
    },
    {
      title: 'Asegurar que el promedio debe coincidir con algún dato',
      wrong: '«Si el promedio de notas es $5{,}3$, alguien sacó $5{,}3$.»',
      right: 'Falso: el promedio de $5{,}0$ y $5{,}6$ es $5{,}3$ y nadie sacó esa nota.',
      explanation: 'El promedio es un valor teórico de equilibrio; no tiene por qué pertenecer al conjunto.'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Definición y suma total',
      items: [
        { name: 'Promedio simple', expr: '$\\bar{x} = \\dfrac{\\sum_{i=1}^n x_i}{n}$', note: 'Incluye ceros y repetidos.' },
        { name: 'Despeje de suma total', expr: '$\\sum x_i = n \\cdot \\bar{x}$', note: 'Atajo clave PAES.' },
        { name: 'Dato faltante', expr: '$x_n = n \\cdot M - \\sum_{i=1}^{n-1} x_i$', note: '$M$: promedio deseado.' },
        { name: 'Propiedad de desviaciones', expr: '$\\sum (x_i - \\bar{x}) = 0$', note: 'Lo que sobra compensa lo que falta.' }
      ]
    },
    {
      groupTitle: '2. Tablas de frecuencia e intervalos',
      items: [
        { name: 'Promedio con $f_i$', expr: '$\\bar{x} = \\dfrac{\\sum x_i f_i}{n}$', note: '$n = \\sum f_i$.' },
        { name: 'Promedio con $h_i$', expr: '$\\bar{x} = \\sum x_i h_i$', note: 'Equivalente al ponderado.' },
        { name: 'Promedio aproximado (agrupados)', expr: '$\\bar{x} \\approx \\dfrac{\\sum x_{mc} \\cdot f_i}{n}$', note: '$x_{mc} = \\frac{a + b}{2}$.' },
        { name: 'Error por ignorar $f_i$', expr: '$\\bar{x} \\neq \\dfrac{\\sum x_i}{k}$', note: 'Salvo que todas las $f_i$ sean iguales.' }
      ]
    },
    {
      groupTitle: '3. Promedio ponderado y grupos',
      items: [
        { name: 'Promedio ponderado', expr: '$\\bar{x}_p = \\dfrac{\\sum w_i x_i}{\\sum w_i}$', note: 'Si pesos en %, $\\sum w_i = 100\\%$.' },
        { name: 'Combinación de 2 grupos', expr: '$\\bar{x}_T = \\dfrac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$', note: 'Entre $\\bar{x}_1$ y $\\bar{x}_2$.' },
        { name: 'Combinación de $k$ grupos', expr: '$\\bar{x}_T = \\dfrac{\\sum n_j \\bar{x}_j}{\\sum n_j}$', note: 'Solo igual si $n_j$ iguales.' },
        { name: 'Efecto del tamaño', expr: '$n_2 > n_1 \\implies \\bar{x}_T \\text{ más cerca de } \\bar{x}_2$', note: 'Clave en ítems de *Argumentar*.' }
      ]
    },
    {
      groupTitle: '4. Propiedades lineales',
      items: [
        { name: 'Sumar constante $c$', expr: '$\\overline{x + c} = \\bar{x} + c$', note: 'Incluye $c < 0$ (restar).' },
        { name: 'Multiplicar por $k$', expr: '$\\overline{k \\cdot x} = k \\cdot \\bar{x}$', note: 'Aumentar $p\\% \\to (1 + \\frac{p}{100})\\bar{x}$.' },
        { name: 'Transformación afín', expr: '$\\overline{kx + c} = k\\bar{x} + c$', note: 'Independiente de $n$.' },
        { name: 'Todos los datos iguales a $a$', expr: '$\\bar{x} = a$', note: 'Sin dispersión.' }
      ]
    },
    {
      groupTitle: '5. Modificar el conjunto de datos',
      items: [
        { name: 'Agregar un dato $x^*$', expr: '$\\bar{x}\' = \\dfrac{n\\bar{x} + x^*}{n + 1}$', note: 'Sube si $x^* > \\bar{x}$.' },
        { name: 'Quitar un dato $x^*$', expr: '$\\bar{x}\' = \\dfrac{n\\bar{x} - x^*}{n - 1}$', note: 'Baja si quitas un dato $> \\bar{x}$.' },
        { name: 'Reemplazar $x_{\\text{viejo}}$ por $x_{\\text{nuevo}}$', expr: '$\\Delta \\bar{x} = \\dfrac{x_{\\text{nuevo}} - x_{\\text{viejo}}}{n}$', note: 'El divisor $n$ no cambia.' },
        { name: 'Quitar el promedio exacto', expr: '$\\bar{x}\' = \\bar{x}$', note: 'No altera el equilibrio.' }
      ]
    },
    {
      groupTitle: '6. Acotamiento y promedios especiales',
      items: [
        { name: 'Límites del promedio', expr: '$x_{\\text{mín}} \\le \\bar{x} \\le x_{\\text{máx}}$', note: 'Descarta opciones absurdas.' },
        { name: 'Igualdad en extremos', expr: '$\\bar{x} = x_{\\text{mín}} \\iff \\text{todos iguales}$', note: 'Mismo criterio para $x_{\\text{máx}}$.' },
        { name: 'Promedio de enteros consecutivos', expr: '$\\bar{x} = \\dfrac{a_1 + a_n}{2} = Me$', note: 'Iguala a la mediana.' },
        { name: 'Suma desde promedio y $n$', expr: '$x_1 + \\dots + x_n = n\\bar{x}$', note: 'Para inecuaciones de nota.' }
      ]
    },
    {
      groupTitle: '7. Comparación con mediana y moda',
      items: [
        { name: 'Distribución simétrica', expr: '$\\bar{x} \\approx Me \\approx Mo$', note: 'Sin sesgo marcado.' },
        { name: 'Sesgo positivo (cola derecha)', expr: '$\\bar{x} > Me$', note: 'Un dato muy alto sube $\\bar{x}$.' },
        { name: 'Sesgo negativo (cola izquierda)', expr: '$\\bar{x} < Me$', note: 'Un dato muy bajo baja $\\bar{x}$.' },
        { name: 'Estimar suma en dato agrupado', expr: '$\\sum x_i \\in [\\sum a_i f_i,\\; \\sum b_i f_i]$', note: 'Cotas mínima y máxima exactas.' },
        { name: 'Dato faltante en tabla', expr: '$f_k = n - \\sum_{i \\neq k} f_i$', note: 'Antes de hallar $\\sum x_i f_i$.' },
        { name: 'Promedio de notas ponderadas', expr: '$N_f = \\sum_{i=1}^k p_i N_i$', note: 'Con $\\sum p_i = 1$ (o $100\\%$).' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-prob2-1',
      prompt: 'El promedio de $5$ números es $12$. Si se agrega el número $24$, ¿cuál es el **nuevo promedio**?',
      options: [
        { id: 'A', text: '$13$' },
        { id: 'B', text: '$14$' },
        { id: 'C', text: '$15$' },
        { id: 'D', text: '$18$' }
      ],
      correct: 'B',
      explanation: 'Suma anterior: $5 \\cdot 12 = 60$. Nueva suma: $60 + 24 = 84$. Nuevo promedio: $\\frac{84}{6} = 14$.'
    },
    {
      id: 'qc-prob2-2',
      prompt: 'Un curso de $10$ alumnos tiene promedio $40$ puntos y otro de $30$ alumnos tiene promedio $60$. El promedio total es:',
      options: [
        { id: 'A', text: '$45$' },
        { id: 'B', text: '$50$' },
        { id: 'C', text: '$55$' },
        { id: 'D', text: '$58$' }
      ],
      correct: 'C',
      explanation: '$\\frac{10(40) + 30(60)}{40} = \\frac{2.200}{40} = 55$.'
    },
    {
      id: 'qc-prob2-3',
      prompt: 'Si el promedio de $x_1, x_2, x_3$ es $10$, ¿cuál es el promedio de $(2x_1 + 3), (2x_2 + 3), (2x_3 + 3)$?',
      options: [
        { id: 'A', text: '$13$' },
        { id: 'B', text: '$20$' },
        { id: 'C', text: '$23$' },
        { id: 'D', text: '$29$' }
      ],
      correct: 'C',
      explanation: 'Por linealidad: $2(10) + 3 = 23$.'
    }
  ],
  guideTheory: {
    objective: 'Calcular e interpretar la media aritmética en listas, tablas de frecuencia, datos agrupados y promedios ponderados, aplicando propiedades lineales y el despeje de la suma total.',
    intro: 'El truco universal para casi todos los problemas de promedio en la PAES M1 es **convertir de inmediato el promedio en suma total** ($\\sum x_i = n \\cdot \\bar{x}$).',
    sections: [
      {
        num: '0.1',
        title: 'Fórmulas fundamentales y combinación de grupos',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**Simple:** $\\bar{x} = \\frac{\\sum x_i}{n} \\iff \\sum x_i = n \\cdot \\bar{x}$.',
              '**Tabla con frecuencias:** $\\bar{x} = \\frac{\\sum x_i f_i}{n}$.',
              '**Datos agrupados:** reemplaza $x_i$ por marca de clase $x_{mc}$.',
              '**Linealidad:** $\\overline{kx + c} = k\\bar{x} + c$.'
            ]
          },
          {
            type: 'boxed',
            formula: '$$\\bar{x}_T = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$$',
            note: 'Siempre queda más cerca del grupo con mayor $n$.'
          }
        ],
        sideSvg: `<svg viewBox="0 0 218 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Balanza ilustrando el promedio como punto de equilibrio">
          <rect width="218" height="118" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <line x1="26" y1="62" x2="192" y2="62" stroke="#111111" stroke-width="2"/>
          <polygon points="109,64 96,86 122,86" fill="#CCCCCC" stroke="#111111" stroke-width="1"/>
          <circle cx="48" cy="54" r="6" fill="#111111"/>
          <circle cx="88" cy="54" r="6" fill="#111111"/>
          <circle cx="130" cy="54" r="6" fill="#111111"/>
          <circle cx="170" cy="54" r="6" fill="#111111"/>
          <g font-family="sans-serif" font-size="8.2" font-weight="700" text-anchor="middle">
            <text x="109" y="102">Promedio = equilibrio</text>
            <text x="109" y="24">min ≤ x̄ ≤ max</text>
          </g>
        </svg>`,
        sideCaption: 'Las desviaciones siempre suman cero.'
      },
      {
        num: '0.2',
        title: 'Efectos al modificar un conjunto',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Cambios frecuentes en problemas tipo DEMRE',
            headers: ['Operación', 'Nuevo promedio'],
            rows: [
              ['Agregar un dato $x^*$', '$\\frac{n\\bar{x} + x^*}{n + 1}$ (sube si $x^* > \\bar{x}$)'],
              ['Quitar un dato $x^*$', '$\\frac{n\\bar{x} - x^*}{n - 1}$ (baja si $x^* > \\bar{x}$)'],
              ['Reemplazar $a$ por $b$', '$\\bar{x} + \\frac{b - a}{n}$ ($n$ no cambia)']
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**No olvides contar los ceros** en el divisor $n$: no aportan arriba, pero sí abajo.',
      '**Nunca promedies dos promedios de manera simple** si no sabes que ambos grupos tienen exactamente el mismo tamaño $n$.',
      '**Un valor extremo (outlier)** altera fuertemente al promedio, pero casi no mueve a la mediana.'
    ]
  },
  guideExercises: [
    {
      id: 'g-prob2-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Las temperaturas mínimas (en $^\\circ\\text{C}$) registradas durante una semana fueron: $4, 6, 2, 0, 5, 7$ y $4$. ¿Cuál fue el promedio semanal?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de barras de temperaturas mínimas semanales: Lun 4, Mar 6, Mié 2, Jue 0, Vie 5, Sáb 7, Dom 4">
        <rect width="430" height="116" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="42" y1="86" x2="404" y2="86" stroke="#111111" stroke-width="1.2"/>
        <line x1="42" y1="86" x2="42" y2="16" stroke="#111111" stroke-width="1.2"/>
        <!-- 1°C = 8.5px -->
        <rect x="60" y="52" width="28" height="34" fill="#DCDCDC" stroke="#111111" stroke-width="1"/>
        <rect x="110" y="35" width="28" height="51" fill="#C4C4C4" stroke="#111111" stroke-width="1"/>
        <rect x="160" y="69" width="28" height="17" fill="#E6E6E6" stroke="#111111" stroke-width="1"/>
        <line x1="210" y1="86" x2="238" y2="86" stroke="#111111" stroke-width="2.4"/>
        <rect x="260" y="43.5" width="28" height="42.5" fill="#CCCCCC" stroke="#111111" stroke-width="1"/>
        <rect x="310" y="26.5" width="28" height="59.5" fill="#B5B5B5" stroke="#111111" stroke-width="1"/>
        <rect x="360" y="52" width="28" height="34" fill="#DCDCDC" stroke="#111111" stroke-width="1"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" text-anchor="middle" fill="#111111">
          <text x="74" y="47">4°</text><text x="124" y="30">6°</text><text x="174" y="64">2°</text>
          <text x="224" y="79">0°</text><text x="274" y="38">5°</text><text x="324" y="21">7°</text>
          <text x="374" y="47">4°</text>
          <text x="74" y="101">Lun</text><text x="124" y="101">Mar</text><text x="174" y="101">Mié</text>
          <text x="224" y="101">Jue</text><text x="274" y="101">Vie</text><text x="324" y="101">Sáb</text>
          <text x="374" y="101">Dom</text>
        </g>
        <text x="34" y="89" text-anchor="end" font-family="sans-serif" font-size="8" font-weight="700" fill="#111111">0</text>
        <text x="34" y="29" text-anchor="end" font-family="sans-serif" font-size="8" font-weight="700" fill="#111111">7</text>
      </svg>`,
      options: [
        { id: 'A', text: '$4{,}0\\,{}^\\circ\\text{C}$' },
        { id: 'B', text: '$4{,}7\\,{}^\\circ\\text{C}$' },
        { id: 'C', text: '$5{,}0\\,{}^\\circ\\text{C}$' },
        { id: 'D', text: '$3{,}8\\,{}^\\circ\\text{C}$' }
      ],
      correct: 'A',
      hint: 'Suma los $7$ valores (incluyendo el $0$) y divide por $7$.',
      answer: '$4{,}0\\,{}^\\circ\\text{C}$',
      steps: [
        '**Paso 1: Sumar las $7$ temperaturas.**\n$$4 + 6 + 2 + 0 + 5 + 7 + 4 = 28$$',
        '**Paso 2: Dividir por $7$ días.**\n$$\\bar{x} = \\frac{28}{7} = 4{,}0\\,{}^\\circ\\text{C}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Aunque el jueves marcó $0\\,{}^\\circ\\text{C}$, ese día **sí** cuenta en el divisor $n = 7$.\n\n**Análisis de distractores:**\n• **Opción B ($4{,}7$):** Omite el $0$ y divide $28$ por $6$ ($28/6 \\approx 4{,}67$).\n• **Opción C ($5{,}0$):** Error aritmético en la suma.\n• **Opción D ($3{,}8$):** Suma mal los valores.'
    },
    {
      id: 'g-prob2-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'El gráfico de barras muestra el número de goles anotados por un equipo en $10$ partidos. ¿Cuál es el promedio de goles por partido?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de barras de goles por partido: 0 goles (2), 1 gol (3), 2 goles (3), 3 goles (2)">
        <rect width="218" height="140" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="34" y1="108" x2="198" y2="108" stroke="#111111" stroke-width="1.2"/>
        <line x1="34" y1="108" x2="34" y2="18" stroke="#111111" stroke-width="1.2"/>
        <!-- 1 partido = 20px -->
        <rect x="48" y="68" width="24" height="40" fill="#DCDCDC" stroke="#111111" stroke-width="1.1"/>
        <rect x="86" y="48" width="24" height="60" fill="#B5B5B5" stroke="#111111" stroke-width="1.1"/>
        <rect x="124" y="48" width="24" height="60" fill="#B5B5B5" stroke="#111111" stroke-width="1.1"/>
        <rect x="162" y="68" width="24" height="40" fill="#DCDCDC" stroke="#111111" stroke-width="1.1"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" text-anchor="middle" fill="#111111">
          <text x="60" y="63">2</text><text x="98" y="43">3</text>
          <text x="136" y="43">3</text><text x="174" y="63">2</text>
          <text x="60" y="121">0</text><text x="98" y="121">1</text>
          <text x="136" y="121">2</text><text x="174" y="121">3</text>
          <text x="116" y="134" font-size="8">Goles anotados</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$1{,}2$' },
        { id: 'B', text: '$1{,}5$' },
        { id: 'C', text: '$1{,}8$' },
        { id: 'D', text: '$2{,}5$' }
      ],
      correct: 'B',
      hint: 'Multiplica cada cantidad de goles por su frecuencia (número de partidos) y divide por $10$.',
      answer: '$1{,}5$ goles',
      steps: [
        '**Paso 1: Calcular el total de goles.**\n$$0(2) + 1(3) + 2(3) + 3(2) = 0 + 3 + 6 + 6 = 15$$',
        '**Paso 2: Dividir por el total de partidos ($10$).**\n$$\\bar{x} = \\frac{15}{10} = 1{,}5\\text{ goles/partido}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Como la distribución es completamente simétrica ($2, 3, 3, 2$) sobre $0, 1, 2, 3$, el promedio es inmediatamente el centro: $1{,}5$.\n\n**Análisis de distractores:**\n• **Opción A ($1{,}2$):** Error de suma.\n• **Opción C ($1{,}8$):** Omite los partidos con $0$ goles ($15 / 8 \\approx 1{,}88$).\n• **Opción D ($2{,}5$):** Promedia las alturas de las barras ($10/4 = 2{,}5$) en lugar de los goles.'
    },
    {
      id: 'g-prob2-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'En un curso de $30$ estudiantes el promedio de edad es $16$ años. Si se retira un estudiante de $22$ años y se agrega uno de $16$ años, ¿cuál es el nuevo promedio de edad del curso?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 82" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de reemplazo en un curso de 30 estudiantes: sale 22 años, entra 16 años">
        <rect width="430" height="82" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <rect x="24" y="18" width="136" height="46" rx="4" fill="#F2F2F2" stroke="#111111" stroke-width="1.2"/>
        <rect x="190" y="18" width="96" height="46" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="1" stroke-dasharray="4 3"/>
        <rect x="316" y="18" width="90" height="46" rx="4" fill="#EAEAEA" stroke="#111111" stroke-width="1.2"/>
        <line x1="160" y1="41" x2="188" y2="41" stroke="#111111" stroke-width="1.2"/>
        <polygon points="188,41 182,37 182,45" fill="#111111"/>
        <line x1="286" y1="41" x2="314" y2="41" stroke="#111111" stroke-width="1.2"/>
        <polygon points="314,41 308,37 308,45" fill="#111111"/>
        <g font-family="sans-serif" text-anchor="middle" fill="#111111">
          <text x="92" y="38" font-size="9.5" font-weight="700">Curso inicial</text>
          <text x="92" y="53" font-size="8.6">n = 30 · x̄ = 16 años</text>
          <text x="238" y="37" font-size="9" font-weight="700">Sale: 22 años</text>
          <text x="238" y="53" font-size="9" font-weight="700">Entra: 16 años</text>
          <text x="361" y="38" font-size="9.5" font-weight="700">Curso final</text>
          <text x="361" y="53" font-size="8.6">n = 30 · x̄' = ?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$15{,}6$ años' },
        { id: 'B', text: '$15{,}8$ años' },
        { id: 'C', text: '$16{,}0$ años' },
        { id: 'D', text: '$16{,}2$ años' }
      ],
      correct: 'B',
      hint: 'La suma total baja en $6$ años ($16 - 22 = -6$) y siguen siendo $30$ estudiantes: $\\Delta \\bar{x} = \\frac{-6}{30} = -0{,}2$.',
      answer: '$15{,}8$ años',
      steps: [
        '**Paso 1: Calcular el cambio neto en la suma de edades.**\n$$\\Delta S = 16 - 22 = -6\\text{ años}$$',
        '**Paso 2: Dividir el cambio por $n = 30$.**\n$$\\Delta \\bar{x} = \\frac{-6}{30} = -0{,}2 \\implies \\bar{x}\' = 16 - 0{,}2 = 15{,}8\\text{ años}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Al **reemplazar** un dato por otro, $n$ no cambia y solo divides la diferencia ($-6/30 = -0{,}2$). ¡Mucho más rápido que calcular $480 - 22 + 16 = 474$!\n\n**Análisis de distractores:**\n• **Opción A ($15{,}6$):** Error al dividir $6$ por $30$.\n• **Opción C ($16{,}0$):** Cree que entra un dato igual al promedio y no afecta.\n• **Opción D ($16{,}2$):** Invierte el signo de la diferencia ($+0{,}2$).'
    },
    {
      id: 'g-prob2-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'La tabla muestra el tiempo de espera (en minutos) en una clínica agrupado en intervalos. ¿Cuál es el **promedio aproximado** usando marcas de clase?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 92" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabla de tiempos de espera agrupados en 3 intervalos">
        <rect width="430" height="92" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="0" y1="46" x2="430" y2="46" stroke="#111111" stroke-width="0.9"/>
        <line x1="130" y1="0" x2="130" y2="92" stroke="#111111" stroke-width="0.9"/>
        <line x1="230" y1="0" x2="230" y2="92" stroke="#111111" stroke-width="0.6"/>
        <line x1="330" y1="0" x2="330" y2="92" stroke="#111111" stroke-width="0.6"/>
        <g font-family="sans-serif" font-size="10" text-anchor="middle" fill="#111111">
          <text x="65" y="28" font-weight="700">Tiempo (min)</text>
          <text x="180" y="28">[0, 10[</text><text x="280" y="28">[10, 20[</text><text x="380" y="28">[20, 30]</text>
          <text x="65" y="73" font-weight="700">Pacientes f</text>
          <text x="180" y="73">8</text><text x="280" y="73">6</text><text x="380" y="73">6</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$13\\text{ min}$' },
        { id: 'B', text: '$14\\text{ min}$' },
        { id: 'C', text: '$15\\text{ min}$' },
        { id: 'D', text: '$16\\text{ min}$' }
      ],
      correct: 'B',
      hint: 'Marcas de clase: $5$, $15$ y $25$. Total pacientes $n = 20$.',
      answer: '$14\\text{ min}$',
      steps: [
        '**Paso 1: Obtener marcas de clase.**\n$x_1 = 5$, $x_2 = 15$, $x_3 = 25$. Total: $n = 8 + 6 + 6 = 20$.',
        '**Paso 2: Calcular $\\frac{\\sum x_{mc} f_i}{n}$.**\n$$\\bar{x} = \\frac{5(8) + 15(6) + 25(6)}{20} = \\frac{40 + 90 + 150}{20} = \\frac{280}{20} = 14\\text{ min}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Como la primera fila tiene mayor frecuencia ($8 > 6$), el promedio debe quedar **bajo** el punto medio central ($15$).\n\n**Análisis de distractores:**\n• **Opción A ($13$):** Error de multiplicación en $15(6)$ o $25(6)$.\n• **Opción C ($15$):** Promedia las marcas de clase ignorando las frecuencias.\n• **Opción D ($16$):** Invierte el peso hacia la derecha.'
    },
    {
      id: 'g-prob2-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Un taller tiene $10$ obreros (promedio \\$600.000) y $2$ jefes (promedio \\$1.800.000). Para calcular el sueldo promedio de los $12$ trabajadores, un estudiante realiza:\n\n**Paso 1:** Calcula la suma de los obreros: $10 \\cdot 600.000 = 6.000.000$.\n**Paso 2:** Calcula la suma de los jefes: $2 \\cdot 1.800.000 = 3.600.000$.\n**Paso 3:** Suma ambos montos: $6.000.000 + 3.600.000 = 9.600.000$.\n**Paso 4:** Divide por $2$ (los dos grupos) y obtiene \\$4.800.000.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'D',
      hint: 'Al promediar los $12$ sueldos, ¿por qué número se divide la suma total?',
      answer: 'Paso 4',
      steps: [
        '**Paso 1–3 (Correctos):** Las sumas individuales y la suma total (\\$9.600.000) son exactas.',
        '**Paso 4 (PRIMER ERROR):** Dividió por **$2$** grupos en vez de dividir por **$12$** personas. El promedio real es $\\frac{9.600.000}{12} = \\$800.000$. (¡Imposible un promedio de \\$4.800.000 si el máximo es \\$1.800.000!)'
      ],
      demreTip: '**Estrategia DEMRE:** La propiedad $x_{\\text{mín}} \\le \\bar{x} \\le x_{\\text{máx}}$ detecta ese error en medio segundo.\n\n**Análisis de distractores:**\n• **Opción A–C:** Las tres operaciones previas son exactas.'
    },
    {
      id: 'g-prob2-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'En una asignatura, el promedio final se calcula ponderando: Controles $30\\%$, Tarea $20\\%$ y Examen $50\\%$. Si una estudiante obtuvo $6{,}0$ en Controles y $5{,}5$ en la Tarea, ¿qué nota **mínima** necesita en el Examen para obtener promedio final **$5{,}5$**?',
      options: [
        { id: 'A', text: '$5{,}0$' },
        { id: 'B', text: '$5{,}2$' },
        { id: 'C', text: '$5{,}4$' },
        { id: 'D', text: '$5{,}6$' }
      ],
      correct: 'B',
      hint: 'Plantea $0{,}30(6{,}0) + 0{,}20(5{,}5) + 0{,}50x = 5{,}5$.',
      answer: '$5{,}2$',
      steps: [
        '**Paso 1: Calcular el aporte acumulado.**\n$$0{,}30(6{,}0) + 0{,}20(5{,}5) = 1{,}8 + 1{,}1 = 2{,}9$$',
        '**Paso 2: Despejar la nota del examen.**\n$$2{,}9 + 0{,}5x = 5{,}5 \\implies 0{,}5x = 2{,}6 \\implies x = 5{,}2$$'
      ],
      demreTip: '**Estrategia DEMRE:** Dividir por $0{,}5$ equivale simplemente a **multiplicar por $2$**: $2{,}6 \\cdot 2 = 5{,}2$.\n\n**Análisis de distractores:**\n• **Opción A ($5{,}0$):** Error aritmético en $5{,}5 - 2{,}9$.\n• **Opción C ($5{,}4$):** Promedio simple inválido.\n• **Opción D ($5{,}6$):** Suma errónea de los aportes.'
    },
    {
      id: 'g-prob2-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Representar',
      statement: 'En el siguiente pictograma se representa la cantidad de libros vendidos por $4$ librerías, donde cada símbolo ■ equivale a **$15$ libros**. ¿Cuál es el promedio de libros vendidos por librería?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pictograma de libros vendidos en 4 librerías, cada cuadro vale 15">
        <rect width="430" height="118" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <g font-family="sans-serif" font-size="9.5" font-weight="700" fill="#111111">
          <text x="26" y="28">Librería A</text>
          <text x="26" y="50">Librería B</text>
          <text x="26" y="72">Librería C</text>
          <text x="26" y="94">Librería D</text>
        </g>
        <g fill="#666666" stroke="#111111" stroke-width="1">
          <!-- A: 3 -->
          <rect x="120" y="17" width="16" height="14"/><rect x="142" y="17" width="16" height="14"/><rect x="164" y="17" width="16" height="14"/>
          <!-- B: 5 -->
          <rect x="120" y="39" width="16" height="14"/><rect x="142" y="39" width="16" height="14"/><rect x="164" y="39" width="16" height="14"/><rect x="186" y="39" width="16" height="14"/><rect x="208" y="39" width="16" height="14"/>
          <!-- C: 2 -->
          <rect x="120" y="61" width="16" height="14"/><rect x="142" y="61" width="16" height="14"/>
          <!-- D: 6 -->
          <rect x="120" y="83" width="16" height="14"/><rect x="142" y="83" width="16" height="14"/><rect x="164" y="83" width="16" height="14"/><rect x="186" y="83" width="16" height="14"/><rect x="208" y="83" width="16" height="14"/><rect x="230" y="83" width="16" height="14"/>
        </g>
        <text x="348" y="60" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700">Clave: ■ = 15 libros</text>
      </svg>`,
      options: [
        { id: 'A', text: '$4$ libros' },
        { id: 'B', text: '$45$ libros' },
        { id: 'C', text: '$60$ libros' },
        { id: 'D', text: '$75$ libros' }
      ],
      correct: 'C',
      hint: 'Suma los cuadrados: $3 + 5 + 2 + 6 = 16$. Promedio $= \\frac{16}{4} = 4$ cuadrados $= 4 \\cdot 15$.',
      answer: '$60$ libros',
      steps: [
        '**Paso 1: Promediar primero la cantidad de símbolos.**\nTotal de símbolos: $3 + 5 + 2 + 6 = 16$.\nPromedio de símbolos: $\\frac{16}{4} = 4$.',
        '**Paso 2: Multiplicar por el valor de cada símbolo ($15$).**\n$$4 \\cdot 15 = 60\\text{ libros}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Promedia los íconos primero y multiplica por la escala al final ($4 \\cdot 15 = 60$): cero números grandes.\n\n**Análisis de distractores:**\n• **Opción A ($4$):** Olvida multiplicar por $15$.\n• **Opción B ($45$):** Cuenta $3$ íconos en promedio.\n• **Opción D ($75$):** Cuenta $5$ íconos en promedio.'
    },
    {
      id: 'g-prob2-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'En una familia de $5$ personas, la edad promedio es $26$ años. Si la edad promedio de los $2$ padres es $44$ años, ¿cuál es la edad promedio de los **$3$ hijos**?',
      options: [
        { id: 'A', text: '$12$ años' },
        { id: 'B', text: '$14$ años' },
        { id: 'C', text: '$16$ años' },
        { id: 'D', text: '$18$ años' }
      ],
      correct: 'B',
      hint: 'Suma familia $= 5 \\cdot 26 = 130$. Suma padres $= 2 \\cdot 44 = 88$. Resta y divide por $3$.',
      answer: '$14$ años',
      steps: [
        '**Paso 1: Calcular la suma de las edades de la familia y de los padres.**\n• Familia ($5$): $5 \\cdot 26 = 130$ años.\n• Padres ($2$): $2 \\cdot 44 = 88$ años.',
        '**Paso 2: Calcular el promedio de los $3$ hijos.**\n$$\\text{Suma hijos} = 130 - 88 = 42 \\implies \\bar{x}_{\\text{hijos}} = \\frac{42}{3} = 14\\text{ años}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Comprobación: $\\frac{2(44) + 3(14)}{5} = \\frac{88 + 42}{5} = \\frac{130}{5} = 26$. Exacto.\n\n**Análisis de distractores:**\n• **Opción A ($12$):** Error de resta ($130 - 94$).\n• **Opción C ($16$):** Error de división.\n• **Opción D ($18$):** Promedio mal despejado.'
    },
    {
      id: 'g-prob2-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'El grupo $A$ tiene promedio de estatura $170\\text{ cm}$ y el grupo $B$ tiene promedio $160\\text{ cm}$. Si se juntan ambos grupos y sabemos que el grupo **$A$ tiene menos personas** que el grupo **$B$**, ¿cuál afirmación es **siempre verdadera**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 98" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Balanza conceptual entre grupo B (160 cm, mayor tamaño) y grupo A (170 cm, menor tamaño)">
        <rect width="430" height="98" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Eje horizontal de estaturas -->
        <line x1="65" y1="62" x2="365" y2="62" stroke="#111111" stroke-width="1.6"/>
        <circle cx="95" cy="62" r="4.5" fill="#111111"/>
        <circle cx="215" cy="62" r="3" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <circle cx="335" cy="62" r="4.5" fill="#111111"/>
        <!-- Pesos proporcionales conceptuales -->
        <rect x="65" y="20" width="60" height="32" rx="4" fill="#BBBBBB" stroke="#111111" stroke-width="1.2"/>
        <rect x="313" y="30" width="44" height="22" rx="4" fill="#E6E6E6" stroke="#111111" stroke-width="1.2"/>
        <!-- Fulcro desplazado hacia B -->
        <polygon points="168,64 159,80 177,80" fill="#111111"/>
        <line x1="215" y1="54" x2="215" y2="70" stroke="#111111" stroke-width="0.9" stroke-dasharray="2 2"/>
        <g font-family="sans-serif" text-anchor="middle" fill="#111111" font-weight="700">
          <text x="95" y="39" font-size="8.6">Grupo B</text>
          <text x="335" y="45" font-size="8.4">Grupo A</text>
          <text x="95" y="78" font-size="8.6">160 cm</text>
          <text x="215" y="84" font-size="8.2" font-weight="400">165 cm</text>
          <text x="335" y="78" font-size="8.6">170 cm</text>
          <text x="168" y="92" font-size="7.8">Equilibrio x̄T</text>
        </g>
        <text x="95" y="13" text-anchor="middle" font-family="sans-serif" font-size="7.8" fill="#111111">(más personas)</text>
        <text x="335" y="23" text-anchor="middle" font-family="sans-serif" font-size="7.8" fill="#111111">(menos personas)</text>
      </svg>`,
      options: [
        { id: 'A', text: 'El promedio total es exactamente $165\\text{ cm}$.' },
        { id: 'B', text: 'El promedio total está entre $160\\text{ cm}$ y $165\\text{ cm}$ (sin incluir extremos).' },
        { id: 'C', text: 'El promedio total está entre $165\\text{ cm}$ y $170\\text{ cm}$.' },
        { id: 'D', text: 'No se puede saber si es mayor o menor que $165\\text{ cm}$.' }
      ],
      correct: 'B',
      hint: 'Como $n_B > n_A$, el promedio total se inclina hacia el promedio del grupo $B$ ($160$).',
      answer: 'Entre $160\\text{ cm}$ y $165\\text{ cm}$ (estrictamente).',
      steps: [
        '**Paso 1: Comparar pesos relativos.**\nSi $n_A = n_B$, el promedio sería exactamente $\\frac{170 + 160}{2} = 165\\text{ cm}$.',
        '**Paso 2: Usar la condición $n_B > n_A$.**\nComo $B$ tiene **más personas**, ejerce mayor peso en la media ponderada, arrastrándola estrictamente hacia $160$: $$160 < \\bar{x}_T < 165$$'
      ],
      demreTip: '**Estrategia DEMRE:** Esta es una de las preguntas conceptuales favoritas del DEMRE: imagina una **palanca** donde el grupo más numeroso mueve el punto de equilibrio hacia su lado.\n\n**Análisis de distractores:**\n• **Opción A:** Solo ocurre si $n_A = n_B$.\n• **Opción C:** Invierte la desigualdad (ocurriría si $n_A > n_B$).\n• **Opción D:** Sí se puede determinar el intervalo sin conocer los números exactos.'
    },
    {
      id: 'g-prob2-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'En una tabla de valores $0, 1, 2$ con frecuencias $p, 2p, 3p$ (para algún entero $p > 0$), ¿cuál es el promedio del conjunto?',
      options: [
        { id: 'A', text: '$1$' },
        { id: 'B', text: '$\\dfrac{4}{3}$' },
        { id: 'C', text: '$\\dfrac{3}{2}$' },
        { id: 'D', text: 'Depende del valor de $p$' }
      ],
      correct: 'B',
      hint: 'Factoriza $p$ arriba y abajo: $\\frac{0p + 2p + 6p}{6p} = \\frac{8}{6}$.',
      answer: '$\\dfrac{4}{3}$',
      steps: [
        '**Paso 1: Calcular suma y total en función de $p$.**\n• Suma: $0(p) + 1(2p) + 2(3p) = 8p$.\n• Total: $n = p + 2p + 3p = 6p$.',
        '**Paso 2: Simplificar $p$ (pues $p > 0$).**\n$$\\bar{x} = \\frac{8p}{6p} = \\frac{8}{6} = \\frac{4}{3}$$'
      ],
      demreTip: '**Estrategia DEMRE:** El promedio depende solo de la **proporción** entre las frecuencias ($1 : 2 : 3$), jamás de su factor $p$.\n\n**Análisis de distractores:**\n• **Opción A ($1$):** Promedio simple de $0, 1, 2$ ignorando frecuencias.\n• **Opción C ($\\frac{3}{2}$):** Olvida el $0$ en el denominador ($\\frac{8}{5}$ o error).\n• **Opción D:** No nota que $p$ se cancela.'
    },
    {
      id: 'g-prob2-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'Un conjunto de $n$ números tiene promedio $20$. Si cada número se duplica y luego se agrega el número $40$, ¿cuál expresión representa el **nuevo promedio** de los $(n + 1)$ números?',
      options: [
        { id: 'A', text: '$40$' },
        { id: 'B', text: '$\\dfrac{20n + 40}{n + 1}$' },
        { id: 'C', text: '$20 + \\dfrac{40}{n + 1}$' },
        { id: 'D', text: '$40 + \\dfrac{40}{n + 1}$' }
      ],
      correct: 'A',
      hint: 'Después de duplicar, el promedio ya es **$40$**. Agregar un número igual al promedio ($40$) no lo altera.',
      answer: '$40$',
      steps: [
        '**Paso 1: Duplicar todos los datos.**\nNuevo promedio de los $n$ datos: $2 \\cdot 20 = 40$ (suma $= 40n$).',
        '**Paso 2: Agregar el dato $40$.**\n$$\\bar{x}\' = \\frac{40n + 40}{n + 1} = \\frac{40(n + 1)}{n + 1} = 40$$\n(En todo conjunto, agregar exactamente el promedio lo deja inalterado.)'
      ],
      demreTip: '**Estrategia DEMRE:** ¡Elegante e instantáneo! Al duplicar todos los datos, el promedio se duplica a $40$; luego agregar el propio $40$ deja inalterado el promedio ($\\frac{40n + 40}{n + 1} = 40$).\n\n**Análisis de distractores:**\n• **Opción B:** Olvida duplicar la suma inicial ($20n$).\n• **Opción C:** No duplica el promedio inicial.\n• **Opción D:** Suma $\\frac{40}{n+1}$ como si $40$ fuera una variación extra.'
    },
    {
      id: 'g-prob2-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'De un conjunto de $5$ números ordenados $a < b < c < d < e$, se sabe que su promedio es $14$, el promedio de los $3$ menores es $10$ y el promedio de los $3$ mayores es $18$. ¿Cuánto vale el dato central **$c$**?',
      options: [
        { id: 'A', text: '$12$' },
        { id: 'B', text: '$14$' },
        { id: 'C', text: '$15$' },
        { id: 'D', text: '$16$' }
      ],
      correct: 'B',
      hint: 'Suma $(a + b + c) + (c + d + e) = 30 + 54 = 84$, y resta $(a + b + c + d + e) = 70$.',
      answer: '$c = 14$',
      steps: [
        '**Paso 1: Convertir los tres promedios en sumas.**\n• $a + b + c + d + e = 5 \\cdot 14 = 70$.\n• $a + b + c = 3 \\cdot 10 = 30$.\n• $c + d + e = 3 \\cdot 18 = 54$.',
        '**Paso 2: Sumar las dos ternas y restar el total.**\n$$(a + b + c) + (c + d + e) = (a + b + c + d + e) + c$$\n$$30 + 54 = 70 + c \\implies 84 = 70 + c \\implies c = 14$$'
      ],
      demreTip: '**Estrategia DEMRE:** Al sumar los $3$ menores con los $3$ mayores, el dato central $c$ se cuenta **dos veces**; restar la suma total lo despeja en un renglón.\n\n**Análisis de distractores:**\n• **Opción A ($12$):** Error de cálculo al restar $84 - 70$.\n• **Opción C ($15$):** Error de división.\n• **Opción D ($16$):** Suma mal las ternas.'
    }
  ]
};

export default PROMEDIO_CHAPTER;
