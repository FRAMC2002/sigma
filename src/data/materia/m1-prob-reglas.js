/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo IV: Probabilidad y Estadística
 * Capítulo 05: Probabilidad: regla aditiva y multiplicativa
 */

const ESCALA_PROB_SVG = `
<svg viewBox="0 0 760 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Escala de probabilidad de 0 (imposible) a 1 (seguro)">
  <rect x="0" y="0" width="760" height="116" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">ESCALA DE PROBABILIDAD: SIEMPRE SE CUMPLE 0 ≤ P(A) ≤ 1</text>

  <line x1="80" y1="62" x2="680" y2="62" stroke="#16382C" stroke-width="3"/>
  <g font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <circle cx="80" cy="62" r="6" fill="#7D2638"/>
    <text x="80" y="47" font-size="10.2" font-weight="700" fill="#7D2638">0 (0%)</text>
    <text x="80" y="84" font-size="9.5" fill="#3D3630">Evento imposible</text>

    <circle cx="230" cy="62" r="5" fill="#A67C37"/>
    <text x="230" y="47" font-size="10" font-weight="700" fill="#8C6528">1/4 (25%)</text>
    <text x="230" y="84" font-size="9.2" fill="#3D3630">Poco probable</text>

    <circle cx="380" cy="62" r="5.5" fill="#16382C"/>
    <text x="380" y="47" font-size="10" font-weight="700" fill="#16382C">1/2 (50%)</text>
    <text x="380" y="84" font-size="9.2" fill="#3D3630">Equiprobable</text>

    <circle cx="530" cy="62" r="5" fill="#A67C37"/>
    <text x="530" y="47" font-size="10" font-weight="700" fill="#8C6528">3/4 (75%)</text>
    <text x="530" y="84" font-size="9.2" fill="#3D3630">Muy probable</text>

    <circle cx="680" cy="62" r="6" fill="#16382C"/>
    <text x="680" y="47" font-size="10.2" font-weight="700" fill="#16382C">1 (100%)</text>
    <text x="680" y="84" font-size="9.5" fill="#3D3630">Evento seguro</text>
  </g>
</svg>`;

const VENN_PROB_SVG = `
<svg viewBox="0 0 760 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagramas de Venn mostrando eventos no excluyentes y mutuamente excluyentes">
  <rect x="0" y="0" width="760" height="156" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">REGLA ADITIVA: P(A o B) = P(A) + P(B) − P(A y B)</text>

  <!-- No excluyentes -->
  <g transform="translate(36,36)">
    <rect x="0" y="0" width="320" height="106" rx="7" fill="#FAF7F0" stroke="#D8CEBC" stroke-width="1"/>
    <text x="160" y="18" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" font-weight="700" fill="#16382C">Con intersección (se resta una vez)</text>
    <circle cx="132" cy="60" r="32" fill="#16382C" fill-opacity="0.16" stroke="#16382C" stroke-width="1.8"/>
    <circle cx="188" cy="60" r="32" fill="#A67C37" fill-opacity="0.22" stroke="#8C6528" stroke-width="1.8"/>
    <text x="115" y="63" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C">A</text>
    <text x="160" y="63" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#7D2638">A∩B</text>
    <text x="205" y="63" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#8C6528">B</text>
  </g>

  <!-- Mutuamente excluyentes -->
  <g transform="translate(404,36)">
    <rect x="0" y="0" width="320" height="106" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1"/>
    <text x="160" y="18" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" font-weight="700" fill="#16382C">Mutuamente excluyentes (A ∩ B = ∅)</text>
    <circle cx="106" cy="60" r="30" fill="#16382C" fill-opacity="0.18" stroke="#16382C" stroke-width="1.8"/>
    <circle cx="214" cy="60" r="30" fill="#7D2638" fill-opacity="0.15" stroke="#7D2638" stroke-width="1.8"/>
    <text x="106" y="63" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C">A</text>
    <text x="214" y="63" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#7D2638">B</text>
    <text x="160" y="63" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#3D3630">P(A∩B)=0</text>
  </g>
</svg>`;

const REGLAS_PROB_CHAPTER = {
  id: 'm1-prob-reglas',
  axisId: 'm1-probabilidad',
  chapterNum: '05',
  volumeTitle: 'Tomo IV · Eje de Probabilidad y Estadística',
  unit: 'Reglas de las probabilidades',
  title: 'Probabilidad: regla aditiva y multiplicativa',
  symbol: 'P(A)',
  subtitle: 'Regla de Laplace, evento complementario, regla aditiva (unión e intersección), regla multiplicativa con y sin reposición, diagramas de árbol y estrategia de «al menos uno».',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '55–70 min',
  demreWeight: 'Muy alto (4–6 preguntas en M1)',
  symbology: [
    { symbol: '$\\Omega$', reading: 'Espacio muestral', meaning: 'Conjunto de **todos** los resultados posibles de un experimento aleatorio.' },
    { symbol: '$A,\\; B$', reading: 'Eventos o sucesos', meaning: 'Subconjuntos de $\\Omega$ cuya probabilidad queremos medir.' },
    { symbol: '$P(A)$', reading: 'Probabilidad de $A$', meaning: 'Número entre $0$ y $1$ que mide cuán probable es que ocurra $A$.' },
    { symbol: '$A^c$ o $A\'$', reading: 'Evento complementario («no $A$»)', meaning: 'Todos los casos donde **no** ocurre $A$: $P(A^c) = 1 - P(A)$.' },
    { symbol: '$A \\cup B$', reading: 'Unión («$A$ **o** $B$»)', meaning: 'Ocurre $A$, ocurre $B$, o ocurren ambos (regla **aditiva**).' },
    { symbol: '$A \\cap B$', reading: 'Intersección («$A$ **y** $B$»)', meaning: 'Ocurren $A$ y $B$ simultáneamente o en secuencia (regla **multiplicativa**).' },
    { symbol: '$A \\cap B = \\emptyset$', reading: 'Eventos mutuamente excluyentes', meaning: 'No pueden ocurrir a la vez ($P(A \\cap B) = 0$); por ejemplo, sacar $2$ y $5$ en un dado.' },
    { symbol: '$P(B \\mid A)$', reading: 'Probabilidad de $B$ dado $A$', meaning: 'En extracciones **sin reposición**, el denominador y casos favorables cambian.' }
  ],
  objectives: [
    'Aplicar la **regla de Laplace** ($P(A) = \\frac{\\text{favorables}}{\\text{posibles}}$) en experimentos equiprobables.',
    'Utilizar el **complemento** $P(A^c) = 1 - P(A)$ como atajo clave para preguntas de **«al menos uno»**.',
    'Distinguir cuándo aplicar la **regla aditiva general** ($P(A) + P(B) - P(A \\cap B)$) y cuándo basta sumar.',
    'Aplicar la **regla multiplicativa** en eventos independientes (**con reposición**) y dependientes (**sin reposición**).',
    'Organizar experimentos compuestos usando **diagramas de árbol** y **tablas de doble entrada**.'
  ],
  sections: [
    {
      id: 'sec-5-1',
      num: '5.1',
      title: 'Regla de Laplace y escala de probabilidad',
      summary: 'Solo válida cuando todos los resultados del espacio muestral son equiprobables.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Si un experimento aleatorio tiene un espacio muestral $\\Omega$ finito con resultados **equiprobables** (la misma probabilidad cada uno), entonces: $$P(A) = \\frac{\\text{n° de casos favorables a } A}{\\text{n° de casos totales en } \\Omega}$$ En un **dado cargado** o una **ruleta con sectores de distinta área**, **no** todos los resultados son equiprobables y debes usar la tabla de probabilidades o la proporción de áreas.'
        },
        {
          type: 'svg',
          caption: 'Figura 5.1 — Rango válido para cualquier probabilidad.',
          markup: ESCALA_PROB_SVG
        }
      ]
    },
    {
      id: 'sec-5-2',
      num: '5.2',
      title: 'Regla aditiva: eventos con «o» (A ∪ B)',
      summary: 'Suma los casos de A y B, y resta siempre la intersección para no contar doble.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 5.2 — Diferencia visual entre eventos no excluyentes y mutuamente excluyentes.',
          markup: VENN_PROB_SVG
        },
        {
          type: 'paragraph',
          text: 'Si dos eventos **no** pueden ocurrir juntos ($A \\cap B = \\emptyset$), simplemente suma: $P(A \\cup B) = P(A) + P(B)$. Si **sí** tienen casos en común (por ejemplo, «sacar carta de corazones **o** un as»), esos casos se cuentan dos veces y debes restarlos: $$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$'
        }
      ]
    },
    {
      id: 'sec-5-3',
      num: '5.3',
      title: 'Regla multiplicativa: con reposición vs. sin reposición',
      summary: 'Multiplica a lo largo de la rama; revisa siempre si el total baja en la segunda extracción.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 5.1 — Comparación clave entre experimentos secuenciales',
          headers: ['Modalidad', 'Dependencia', 'Fórmula para $P(A \\text{ y } B)$', 'Ejemplo con 3 rojas y 5 azules'],
          rows: [
            ['**Con reposición**', 'Independientes', '$P(A) \\cdot P(B)$', '$P(R, R) = \\frac{3}{8} \\cdot \\frac{3}{8} = \\frac{9}{64}$'],
            ['**Sin reposición**', 'Dependientes', '$P(A) \\cdot P(B \\mid A)$', '$P(R, R) = \\frac{3}{8} \\cdot \\frac{2}{7} = \\frac{6}{56}$']
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Si el orden NO importa (ej. «una roja y una azul»)',
          text: 'Debes **sumar ambos caminos** del árbol: $(R, A)$ **o** $(A, R)$. Por ejemplo, sin reposición: $\\frac{3}{8} \\cdot \\frac{5}{7} + \\frac{5}{8} \\cdot \\frac{3}{7} = \\frac{30}{56} = \\frac{15}{28}$.'
        }
      ]
    },
    {
      id: 'sec-5-4',
      num: '5.4',
      title: 'Diagramas de árbol y tablas de doble entrada',
      summary: 'Dos esquemas infalibles para no perder ningún caso favorable en la PAES.',
      blocks: [
        {
          type: 'bullets',
          items: [
            '**Diagrama de árbol:** ideal para 2 o 3 etapas sucesivas (monedas, urnas, clima). **Multiplica** a lo largo de una misma rama y **suma** entre ramas distintas.',
            '**Suma de las ramas desde un mismo nodo:** siempre debe dar **$1$** (control instantáneo de error).',
            '**Tabla de doble entrada:** ideal para cruzar dos variables (ej. curso vs. deporte). Revisa bien si preguntan «del total» (divisor $N$) o «de quienes cumplen $A$» (divisor subtotal de $A$).'
          ]
        }
      ]
    },
    {
      id: 'sec-5-5',
      num: '5.5',
      title: 'El atajo del complemento: problemas de «al menos uno»',
      summary: 'Restar el único caso contrario ahorra hasta 3 minutos de cálculo.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando un enunciado pide la probabilidad de obtener **«al menos una cara»**, **«al menos un $6$»** o **«al menos un artículo defectuoso»**, calcular todas las combinaciones positivas suele ser lento. El complemento es **un solo camino**: $$P(\\text{al menos uno}) = 1 - P(\\text{ninguno})$$'
        }
      ]
    },
    {
      id: 'sec-5-6',
      num: '5.6',
      title: 'Lanzamiento de dos dados y monedas (espacios clásicos)',
      summary: 'Memoriza el patrón simétrico de sumas de dos dados para ganar velocidad.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 5.2 — Casos favorables (de 36) para la suma de 2 dados honestos',
          headers: ['Suma', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
          rows: [
            ['Casos / 36', '$1$', '$2$', '$3$', '$4$', '$5$', '$6$', '$5$', '$4$', '$3$', '$2$', '$1$']
          ]
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-prob5-1',
      title: 'Regla aditiva con intersección (un dado)',
      problem: 'Al lanzar un dado honesto de $6$ caras, ¿cuál es la probabilidad de obtener un **número par** o un **número mayor que $4$**?',
      steps: [
        '**Paso 1: Listar los eventos.**\n• $A$ (par) $= \\{2, 4, 6\\} \\implies P(A) = \\frac{3}{6}$.\n• $B$ ($> 4$) $= \\{5, 6\\} \\implies P(B) = \\frac{2}{6}$.\n• $A \\cap B = \\{6\\} \\implies P(A \\cap B) = \\frac{1}{6}$.',
        '**Paso 2: Aplicar la regla aditiva general.**\n$$P(A \\cup B) = \\frac{3}{6} + \\frac{2}{6} - \\frac{1}{6} = \\frac{4}{6} = \\frac{2}{3}$$'
      ],
      result: '$\\dfrac{2}{3}$.'
    },
    {
      id: 'we-prob5-2',
      title: 'Extracción sin reposición sin importar el orden',
      problem: 'Una bolsa contiene $4$ bolitas verdes y $6$ amarillas. Si se extraen $2$ bolitas al azar **sin reposición**, ¿cuál es la probabilidad de que sean de **distinto color**?',
      steps: [
        '**Paso 1: Identificar los dos caminos favorables.**\n• Camino 1 (verde, luego amarilla): $\\frac{4}{10} \\cdot \\frac{6}{9} = \\frac{24}{90}$.\n• Camino 2 (amarilla, luego verde): $\\frac{6}{10} \\cdot \\frac{4}{9} = \\frac{24}{90}$.',
        '**Paso 2: Sumar ambos caminos (excluyentes).**\n$$P = \\frac{24}{90} + \\frac{24}{90} = \\frac{48}{90} = \\frac{8}{15}$$'
      ],
      result: '$\\dfrac{8}{15}$.'
    },
    {
      id: 'we-prob5-3',
      title: 'Atajo del complemento: «al menos un 6»',
      problem: 'Se lanzan $3$ dados honestos independientes. ¿Cuál es la probabilidad de obtener **al menos un $6$**?',
      steps: [
        '**Paso 1: Calcular el evento contrario («ningún $6$»).**\nEn cada dado, $P(\\text{no } 6) = \\frac{5}{6}$. En los $3$ dados:\n$$P(\\text{ningún } 6) = \\left(\\frac{5}{6}\\right)^3 = \\frac{125}{216}$$',
        '**Paso 2: Restar a $1$.**\n$$P(\\text{al menos un } 6) = 1 - \\frac{125}{216} = \\frac{91}{216}$$'
      ],
      result: '$\\dfrac{91}{216}$.'
    },
    {
      id: 'we-prob5-4',
      title: 'Tabla de doble entrada y cambio de denominador',
      problem: 'En un curso hay $12$ mujeres y $8$ hombres. El $50\\%$ de las mujeres y el $25\\%$ de los hombres usan lentes. Si se elige al azar una persona **que usa lentes**, ¿cuál es la probabilidad de que sea hombre?',
      steps: [
        '**Paso 1: Completar las frecuencias.**\n• Mujeres con lentes: $0{,}50 \\cdot 12 = 6$.\n• Hombres con lentes: $0{,}25 \\cdot 8 = 2$.\n• Total que usa lentes: $6 + 2 = 8$.',
        '**Paso 2: Usar el nuevo universo (los $8$ con lentes).**\n$$P(\\text{hombre} \\mid \\text{lentes}) = \\frac{2}{8} = \\frac{1}{4}$$'
      ],
      result: '$\\dfrac{1}{4}$ ($25\\%$).'
    },
    {
      id: 'we-prob5-5',
      title: 'Suma de dos dados mayor o igual que 10',
      problem: 'Se lanzan dos dados cúbicos estándar. ¿Cuál es la probabilidad de que la suma sea **mayor o igual que $10$**?',
      steps: [
        '**Paso 1: Contar casos para suma $10, 11$ y $12$.**\n• Suma $10$: $3$ casos $\\{(4,6),(5,5),(6,4)\\}$.\n• Suma $11$: $2$ casos $\\{(5,6),(6,5)\\}$.\n• Suma $12$: $1$ caso $\\{(6,6)\\}$.\nTotal favorables: $3 + 2 + 1 = 6$.',
        '**Paso 2: Dividir por $36$.**\n$$P = \\frac{6}{36} = \\frac{1}{6}$$'
      ],
      result: '$\\dfrac{1}{6}$.'
    }
  ],
  demreQuestionIds: ['M1-2026-62', 'M1-2026-65', 'M1-2027-63', 'M1-2027-64'],
  traps: [
    {
      title: 'Sumar P(A) + P(B) olvidando restar la intersección',
      wrong: 'Al sacar un número par o $> 4$ en un dado: $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.',
      right: 'El $6$ se contó dos veces: $\\frac{3}{6} + \\frac{2}{6} - \\frac{1}{6} = \\frac{4}{6}$.',
      explanation: 'Solo puedes omitir la resta cuando los eventos son mutuamente excluyentes.'
    },
    {
      title: 'No reducir el denominador en extracciones sin reposición',
      wrong: 'Con $3$ rojas y $2$ azules, sacar $2$ rojas sin reposición: $\\frac{3}{5} \\cdot \\frac{3}{5}$.',
      right: 'Ya salió $1$ roja y queda $1$ menos en total: $\\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{3}{10}$.',
      explanation: 'Lee siempre con lupa si dice «con reposición» o «sin reposición / simultáneamente».'
    },
    {
      title: 'Confundir «excluyentes» con «independientes»',
      wrong: '«Si dos eventos son excluyentes, entonces $P(A \\text{ y } B) = P(A) \\cdot P(B)$.»',
      right: 'Si son **excluyentes** (y ambos posibles), **no** son independientes: $P(A \\cap B) = 0$.',
      explanation: 'Que ocurra uno impide completamente al otro.'
    },
    {
      title: 'Calcular «al menos una cara» sumando probabilidades',
      wrong: 'Al lanzar $2$ monedas: $\\frac{1}{2} + \\frac{1}{2} = 1$ (¡evento seguro!).',
      right: 'Usa el complemento: $1 - P(\\text{dos sellos}) = 1 - \\frac{1}{4} = \\frac{3}{4}$.',
      explanation: 'En eventos independientes, «al menos uno» siempre se resuelve con $1 - P(\\text{ninguno})$.'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Definiciones fundamentales (Laplace)',
      items: [
        { name: 'Regla de Laplace', expr: '$P(A) = \\dfrac{n(A)}{n(\\Omega)}$', note: 'Exige equiprobabilidad.' },
        { name: 'Rango válido', expr: '$0 \\le P(A) \\le 1$', note: 'En %: de $0\\%$ a $100\\%$.' },
        { name: 'Evento imposible', expr: '$P(\\emptyset) = 0$', note: 'Nunca ocurre.' },
        { name: 'Evento seguro', expr: '$P(\\Omega) = 1$', note: 'Siempre ocurre.' },
        { name: 'Evento complementario', expr: '$P(A^c) = 1 - P(A)$', note: '$P(A) + P(A^c) = 1$.' }
      ]
    },
    {
      groupTitle: '2. Regla aditiva («o» / unión)',
      items: [
        { name: 'Regla aditiva general', expr: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$', note: 'Evita doble conteo.' },
        { name: 'Mutuamente excluyentes', expr: '$P(A \\cup B) = P(A) + P(B)$', note: 'Cuando $A \\cap B = \\emptyset$.' },
        { name: 'Solo $A$ (sin $B$)', expr: '$P(A \\setminus B) = P(A) - P(A \\cap B)$', note: 'Diferencia de eventos.' },
        { name: 'Ni $A$ ni $B$', expr: '$P((A \\cup B)^c) = 1 - P(A \\cup B)$', note: 'Complemento de la unión.' }
      ]
    },
    {
      groupTitle: '3. Regla multiplicativa («y» / intersección)',
      items: [
        { name: 'Eventos independientes', expr: '$P(A \\cap B) = P(A) \\cdot P(B)$', note: 'Con reposición, dados, monedas.' },
        { name: 'Eventos dependientes', expr: '$P(A \\cap B) = P(A) \\cdot P(B \\mid A)$', note: 'Sin reposición.' },
        { name: '$k$ eventos independientes', expr: '$P(A_1 \\cap \\dots \\cap A_k) = \\prod_{i=1}^k P(A_i)$', note: 'Multiplicar por cada etapa.' },
        { name: 'Mismo resultado $k$ veces', expr: '$P = [P(A)]^k$', note: 'Con reposición.' }
      ]
    },
    {
      groupTitle: '4. Estrategia del complemento («al menos uno»)',
      items: [
        { name: 'Al menos un éxito en $k$', expr: '$1 - [1 - P(A)]^k$', note: 'Con independencia.' },
        { name: 'Al menos una cara ($n$ monedas)', expr: '$1 - \\left(\\dfrac{1}{2}\\right)^n$', note: 'Total $2^n$ casos.' },
        { name: 'Al menos un $6$ ($n$ dados)', expr: '$1 - \\left(\\dfrac{5}{6}\\right)^n$', note: 'Total $6^n$ casos.' },
        { name: 'No todos iguales', expr: '$1 - P(\\text{todos iguales})$', note: 'Atajo en dados/monedas.' }
      ]
    },
    {
      groupTitle: '5. Extracciones en urnas ($r$ rojas, $a$ azules, $N = r + a$)',
      items: [
        { name: '2 rojas sin reposición', expr: '$\\dfrac{r}{N} \\cdot \\dfrac{r-1}{N-1}$', note: 'Bajan numerador y total.' },
        { name: '1 roja y 1 azul (con rep.)', expr: '$2 \\cdot \\dfrac{r}{N} \\cdot \\dfrac{a}{N}$', note: 'Factor $2$: $(R,A)$ o $(A,R)$.' },
        { name: '1 roja y 1 azul (sin rep.)', expr: '$2 \\cdot \\dfrac{r}{N} \\cdot \\dfrac{a}{N-1}$', note: 'Equivalente a sumar ramas.' },
        { name: 'Igual color (sin rep.)', expr: '$\\dfrac{r(r-1) + a(a-1)}{N(N-1)}$', note: '$P(RR) + P(AA)$.' }
      ]
    },
    {
      groupTitle: '6. Árboles, frecuencias y tablas',
      items: [
        { name: 'Probabilidad total (2 ramas)', expr: '$P(B) = P(A)P(B|A) + P(A^c)P(B|A^c)$', note: 'Suma de hojas que cumplen $B$.' },
        { name: 'Cierre de nodo en árbol', expr: '$\\sum P(\\text{ramas hijas}) = 1$', note: 'Verificación obligatoria.' },
        { name: 'Desde tabla de frecuencias', expr: '$P(A) = h_i = \\dfrac{f_i}{n}$', note: 'Enfoque frecuentista.' },
        { name: 'Probabilidad geométrica', expr: '$P = \\dfrac{\\text{Área favorable}}{\\text{Área total}}$', note: 'Ruletas y blancos.' }
      ]
    },
    {
      groupTitle: '7. Espacios muestrales clásicos PAES',
      items: [
        { name: 'Cardinalidad $n$ monedas', expr: '$|\\Omega| = 2^n$', note: '2 monedas: 4; 3 monedas: 8.' },
        { name: 'Cardinalidad $n$ dados', expr: '$|\\Omega| = 6^n$', note: '2 dados: 36; 3 dados: 216.' },
        { name: 'Suma más probable (2 dados)', expr: '$P(\\text{suma } 7) = \\dfrac{6}{36} = \\dfrac{1}{6}$', note: 'Máxima frecuencia.' },
        { name: 'Suma $\\le 12$ y doble', expr: '$P(\\text{doble}) = \\dfrac{6}{36} = \\dfrac{1}{6}$', note: 'Seis pares $(i,i)$.' },
        { name: 'Dado cargado', expr: '$\\sum_{i=1}^6 p_i = 1$', note: 'No equiprobable.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-prob5-1',
      prompt: 'Si $P(A) = 0{,}5$, $P(B) = 0{,}4$ y $P(A \\cap B) = 0{,}2$, ¿cuánto vale $P(A \\cup B)$?',
      options: [
        { id: 'A', text: '$0{,}9$' },
        { id: 'B', text: '$0{,}7$' },
        { id: 'C', text: '$0{,}6$' },
        { id: 'D', text: '$0{,}2$' }
      ],
      correct: 'B',
      explanation: '$P(A \\cup B) = 0{,}5 + 0{,}4 - 0{,}2 = 0{,}7$.'
    },
    {
      id: 'qc-prob5-2',
      prompt: 'Se lanzan $2$ monedas honestas. La probabilidad de obtener **al menos una cara** es:',
      options: [
        { id: 'A', text: '$1/4$' },
        { id: 'B', text: '$1/2$' },
        { id: 'C', text: '$3/4$' },
        { id: 'D', text: '$1$' }
      ],
      correct: 'C',
      explanation: 'Complemento de dos sellos: $1 - (1/2)^2 = 3/4$.'
    },
    {
      id: 'qc-prob5-3',
      prompt: 'Una urna tiene $2$ rojas y $3$ azules. Se sacan $2$ **sin reposición**. ¿Cuál es $P(\\text{ambas rojas})$?',
      options: [
        { id: 'A', text: '$4/25$' },
        { id: 'B', text: '$1/10$' },
        { id: 'C', text: '$2/5$' },
        { id: 'D', text: '$1/5$' }
      ],
      correct: 'B',
      explanation: '$\\frac{2}{5} \\cdot \\frac{1}{4} = \\frac{2}{20} = \\frac{1}{10}$.'
    }
  ],
  guideTheory: {
    objective: 'Calcular probabilidades de eventos simples y compuestos aplicando la regla de Laplace, el complemento, la regla aditiva (unión) y la regla multiplicativa (con y sin reposición).',
    intro: 'Antes de operar, identifica dos palabras clave en el enunciado: **«o»** activa la regla **aditiva** (suma); **«y»** activa la regla **multiplicativa** (producto).',
    sections: [
      {
        num: '0.1',
        title: 'Reglas aditiva, multiplicativa y complemento',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**Laplace:** $P(A) = \\frac{\\text{favorables}}{\\text{totales}}$ (solo si equiprobables).',
              '**Complemento:** $P(\\text{al menos } 1) = 1 - P(\\text{ninguno})$.',
              '**Regla aditiva («o»):** $P(A) + P(B) - P(A \\cap B)$.',
              '**Regla multiplicativa («y»):** multiplica por etapa.'
            ]
          },
          {
            type: 'boxed',
            formula: '$$P(A \\cap B) = P(A) \\cdot P(B \\mid A)$$',
            note: 'Sin reposición, recuerda restar $1$ al denominador.'
          }
        ],
        sideSvg: `<svg viewBox="0 0 218 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mini diagrama de árbol de dos extracciones">
          <rect width="218" height="118" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <circle cx="24" cy="59" r="3" fill="#111111"/>
          <line x1="27" y1="59" x2="90" y2="30" stroke="#111111" stroke-width="1.2"/>
          <line x1="27" y1="59" x2="90" y2="88" stroke="#111111" stroke-width="1.2"/>
          <line x1="104" y1="30" x2="170" y2="18" stroke="#111111" stroke-width="1.1"/>
          <line x1="104" y1="30" x2="170" y2="44" stroke="#111111" stroke-width="1.1"/>
          <line x1="104" y1="88" x2="170" y2="74" stroke="#111111" stroke-width="1.1"/>
          <line x1="104" y1="88" x2="170" y2="100" stroke="#111111" stroke-width="1.1"/>
          <g font-family="sans-serif" font-size="8.2" font-weight="700" fill="#111111">
            <text x="97" y="33" text-anchor="middle">A</text>
            <text x="97" y="91" text-anchor="middle">B</text>
            <text x="176" y="21">A</text><text x="176" y="47">B</text>
            <text x="176" y="77">A</text><text x="176" y="103">B</text>
            <text x="52" y="39" font-size="7.4">p</text>
            <text x="50" y="83" font-size="7.4">1−p</text>
          </g>
        </svg>`,
        sideCaption: 'En el árbol: × en rama, + entre ramas.'
      },
      {
        num: '0.2',
        title: 'Con vs. sin reposición en un vistazo',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Comparación rápida de extracción de 2 elementos',
            headers: ['Condición', '1.ª extracción', '2.ª extracción', 'Fórmula'],
            rows: [
              ['Con reposición', 'Total $N$', 'Total $N$ (igual)', '$P(A) \\cdot P(B)$'],
              ['Sin reposición', 'Total $N$', 'Total $N - 1$', '$P(A) \\cdot P(B \\mid A)$']
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**No olvides el factor $2$** cuando piden «una roja y una azul» **sin especificar el orden**.',
      '**En ruletas o blancos**, la probabilidad depende del **área/ángulo** del sector, no del número de colores.',
      '**Revisa que la suma de las ramas** que salen de un mismo nodo sea siempre exactamente **$1$**.'
    ]
  },
  guideExercises: [
    {
      id: 'g-prob5-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'La ruleta está dividida en $8$ sectores circulares de **igual área**. Si se gira una vez, ¿cuál es la probabilidad de obtener un **número par** o el número **$7$**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ruleta de 8 sectores iguales numerados del 1 al 8">
        <rect width="218" height="148" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <circle cx="109" cy="74" r="56" fill="#F2F2F2" stroke="#111111" stroke-width="1.5"/>
        <!-- 8 radios -->
        <g stroke="#111111" stroke-width="1.1">
          <line x1="109" y1="18" x2="109" y2="130"/>
          <line x1="53" y1="74" x2="165" y2="74"/>
          <line x1="69.4" y1="34.4" x2="148.6" y2="113.6"/>
          <line x1="148.6" y1="34.4" x2="69.4" y2="113.6"/>
        </g>
        <g font-family="sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#111111">
          <text x="124" y="42">1</text><text x="142" y="61">2</text>
          <text x="142" y="92">3</text><text x="124" y="112">4</text>
          <text x="94" y="112">5</text><text x="76" y="92">6</text>
          <text x="76" y="61">7</text><text x="94" y="42">8</text>
        </g>
        <circle cx="109" cy="74" r="4" fill="#111111"/>
      </svg>`,
      options: [
        { id: 'A', text: '$\\dfrac{1}{2}$' },
        { id: 'B', text: '$\\dfrac{5}{8}$' },
        { id: 'C', text: '$\\dfrac{3}{4}$' },
        { id: 'D', text: '$\\dfrac{3}{8}$' }
      ],
      correct: 'B',
      hint: 'Eventos excluyentes: $4$ pares ($2, 4, 6, 8$) + el $7$ $= 5$ casos de $8$.',
      answer: '$\\dfrac{5}{8}$',
      steps: [
        '**Paso 1: Verificar exclusión mutua.**\nEl $7$ es impar, por lo que no pertenece a los pares.',
        '**Paso 2: Aplicar regla aditiva.**\n$$P(\\text{par o } 7) = \\frac{4}{8} + \\frac{1}{8} = \\frac{5}{8}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Al ver «igual área», aplica Laplace directamente.\n\n**Análisis de distractores:**\n• **Opción A ($1/2$):** Solo cuenta los pares ($4/8$).\n• **Opción C ($3/4$):** Cuenta un caso extra.\n• **Opción D ($3/8$):** Resta en vez de sumar ($4/8 - 1/8$).'
    },
    {
      id: 'g-prob5-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'Según el diagrama de Venn para un curso de $40$ estudiantes ($M$: Matemática, $L$: Lenguaje), ¿cuál es la probabilidad de elegir al azar a un estudiante que **NO** esté en ninguno de los dos talleres?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de Venn: 12 solo M, 6 en ambos, 10 solo L, total 40">
        <rect width="430" height="116" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <rect x="20" y="14" width="390" height="88" rx="4" fill="#F8F8F8" stroke="#111111" stroke-width="1"/>
        <circle cx="176" cy="58" r="36" fill="#E6E6E6" fill-opacity="0.7" stroke="#111111" stroke-width="1.4"/>
        <circle cx="234" cy="58" r="36" fill="#CCCCCC" fill-opacity="0.55" stroke="#111111" stroke-width="1.4"/>
        <g font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#111111">
          <text x="158" y="61" font-size="11">12</text>
          <text x="205" y="61" font-size="11">6</text>
          <text x="252" y="61" font-size="11">10</text>
          <text x="134" y="29" font-size="9">M</text>
          <text x="276" y="29" font-size="9">L</text>
          <text x="380" y="30" font-size="9">n = 40</text>
          <text x="355" y="88" font-size="9.5">Fuera: ?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$\\dfrac{1}{5}$' },
        { id: 'B', text: '$\\dfrac{3}{10}$' },
        { id: 'C', text: '$\\dfrac{7}{10}$' },
        { id: 'D', text: '$\\dfrac{3}{20}$' }
      ],
      correct: 'B',
      hint: 'Primero suma los de la unión: $12 + 6 + 10 = 28$. Fuera quedan $40 - 28 = 12$.',
      answer: '$\\dfrac{3}{10}$',
      steps: [
        '**Paso 1: Contar el total en al menos un taller.**\n$$12 + 6 + 10 = 28\\text{ estudiantes}$$',
        '**Paso 2: Hallar el complemento.**\nFuera de ambos círculos: $40 - 28 = 12$.\n$$P(\\text{ninguno}) = \\frac{12}{40} = \\frac{3}{10}$$'
      ],
      demreTip: '**Estrategia DEMRE:** En diagramas de Venn con regiones ya separadas, **no** restes la intersección (el $6$ ya aparece una sola vez).\n\n**Análisis de distractores:**\n• **Opción A ($1/5$):** Suma dos veces el $6$ ($34$ dentro, $6$ fuera).\n• **Opción C ($7/10$):** Es $P(M \\cup L)$ (sí participa).\n• **Opción D ($3/20$):** Es la intersección ($6/40$).'
    },
    {
      id: 'g-prob5-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'En una encuesta a $100$ personas se registraron las preferencias en la tabla. Si se elige una persona al azar, ¿cuál es la probabilidad de que sea **mujer** **o** prefiera **café**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabla de contingencia: Té y Café por Hombre y Mujer, total 100">
        <rect width="430" height="96" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="0" y1="32" x2="430" y2="32" stroke="#111111" stroke-width="1"/>
        <line x1="0" y1="64" x2="430" y2="64" stroke="#111111" stroke-width="0.6"/>
        <line x1="120" y1="0" x2="120" y2="96" stroke="#111111" stroke-width="1"/>
        <line x1="220" y1="0" x2="220" y2="96" stroke="#111111" stroke-width="0.6"/>
        <line x1="320" y1="0" x2="320" y2="96" stroke="#111111" stroke-width="0.6"/>
        <g font-family="sans-serif" font-size="9.5" text-anchor="middle" fill="#111111">
          <text x="60" y="20" font-weight="700">Grupo</text>
          <text x="170" y="20" font-weight="700">Té</text>
          <text x="270" y="20" font-weight="700">Café</text>
          <text x="375" y="20" font-weight="700">Total</text>
          <text x="60" y="52" font-weight="700">Mujer</text><text x="170" y="52">24</text><text x="270" y="52">36</text><text x="375" y="52">60</text>
          <text x="60" y="84" font-weight="700">Hombre</text><text x="170" y="84">18</text><text x="270" y="84">22</text><text x="375" y="84">40</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$0{,}82$' },
        { id: 'B', text: '$0{,}96$' },
        { id: 'C', text: '$1{,}18$' },
        { id: 'D', text: '$0{,}36$' }
      ],
      correct: 'A',
      hint: 'Regla aditiva: $P(M) + P(C) - P(M \\cap C) = \\frac{60 + 58 - 36}{100}$ (o complemento: $1 - \\frac{18}{100}$).',
      answer: '$0{,}82$',
      steps: [
        '**Paso 1: Método rápido por complemento.**\nEl único casillero que **no** es mujer ni prefiere café es «Hombre y Té» ($18$ personas).',
        '**Paso 2: Restar a $100\\%$.**\n$$P = \\frac{100 - 18}{100} = 0{,}82$$\n(Verificación aditiva: $0{,}60 + 0{,}58 - 0{,}36 = 0{,}82$.)'
      ],
      demreTip: '**Estrategia DEMRE:** En tablas $2 \\times 2$, pedir «$A$ o $B$» es siempre **$1$ menos la única casilla opuesta**.\n\n**Análisis de distractores:**\n• **Opción B ($0{,}96$):** Suma mal la columna Café.\n• **Opción C ($1{,}18$):** No resta la intersección ($36$) — ¡imposible una probabilidad $> 1$!\n• **Opción D ($0{,}36$):** Calcula «mujer **y** café» (intersección).'
    },
    {
      id: 'g-prob5-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'En una urna hay $3$ fichas rojas y $2$ azules. Se extraen $2$ fichas **sin reposición**. Para calcular la probabilidad de obtener **una roja y una azul** (sin importar el orden), un alumno hace:\n\n**Paso 1:** $P(R \\text{ en la 1.ª}) = \\frac{3}{5}$.\n**Paso 2:** $P(A \\text{ en la 2.ª dado } R) = \\frac{2}{4}$.\n**Paso 3:** Multiplica ambos valores: $\\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{6}{20} = \\frac{3}{10}$.\n**Paso 4:** Entrega $\\frac{3}{10}$ como probabilidad final.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'D',
      hint: 'El cálculo de $\\frac{3}{10}$ corresponde solo al orden $(R, A)$. ¿Qué pasa con $(A, R)$?',
      answer: 'Paso 4',
      steps: [
        '**Paso 1–3 (Correctos):** $P(R, A) = \\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{3}{10}$.',
        '**Paso 4 (PRIMER ERROR):** Omite el segundo orden posible $(A, R)$: $\\frac{2}{5} \\cdot \\frac{3}{4} = \\frac{3}{10}$. La probabilidad total correcta es $\\frac{3}{10} + \\frac{3}{10} = \\frac{3}{5}$.'
      ],
      demreTip: '**Estrategia DEMRE:** «Una de cada color» siempre incluye **ambos órdenes** ($R, A$ y $A, R$).\n\n**Análisis de distractores:**\n• **Opciones A, B y C:** Los tres pasos previos son correctos para la rama $(R, A)$.'
    },
    {
      id: 'g-prob5-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'Una caja **I** contiene $2$ bolitas negras y $3$ blancas; una caja **II** contiene $4$ negras y $1$ blanca. Se lanza una moneda honesta para elegir caja (cara → I, sello → II) y luego se extrae una bolita. Según el árbol, ¿cuál es la probabilidad de sacar una **bolita negra**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de árbol: Caja I (1/2) con N 2/5 y B 3/5; Caja II (1/2) con N 4/5 y B 1/5">
        <rect width="430" height="120" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <circle cx="44" cy="60" r="3.5" fill="#111111"/>
        <line x1="48" y1="60" x2="176" y2="34" stroke="#111111" stroke-width="1.3"/>
        <line x1="48" y1="60" x2="176" y2="86" stroke="#111111" stroke-width="1.3"/>
        <line x1="210" y1="34" x2="340" y2="20" stroke="#111111" stroke-width="1.2"/>
        <line x1="210" y1="34" x2="340" y2="48" stroke="#111111" stroke-width="1.2"/>
        <line x1="210" y1="86" x2="340" y2="72" stroke="#111111" stroke-width="1.2"/>
        <line x1="210" y1="86" x2="340" y2="100" stroke="#111111" stroke-width="1.2"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
          <text x="193" y="37" text-anchor="middle">Caja I</text>
          <text x="193" y="89" text-anchor="middle">Caja II</text>
          <text x="108" y="40">1/2</text><text x="108" y="84">1/2</text>
          <text x="275" y="21">2/5</text><text x="275" y="49">3/5</text>
          <text x="275" y="73">4/5</text><text x="275" y="101">1/5</text>
          <text x="350" y="23">Negra</text><text x="350" y="51">Blanca</text>
          <text x="350" y="75">Negra</text><text x="350" y="103">Blanca</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$\\dfrac{2}{5}$' },
        { id: 'B', text: '$\\dfrac{3}{5}$' },
        { id: 'C', text: '$\\dfrac{6}{5}$' },
        { id: 'D', text: '$\\dfrac{1}{2}$' }
      ],
      correct: 'B',
      hint: 'Multiplica cada rama a «Negra» y suma: $\\frac{1}{2} \\cdot \\frac{2}{5} + \\frac{1}{2} \\cdot \\frac{4}{5}$.',
      answer: '$\\dfrac{3}{5}$',
      steps: [
        '**Paso 1: Calcular las dos ramas que terminan en Negra.**\n• Caja I y Negra: $\\frac{1}{2} \\cdot \\frac{2}{5} = \\frac{2}{10}$.\n• Caja II y Negra: $\\frac{1}{2} \\cdot \\frac{4}{5} = \\frac{4}{10}$.',
        '**Paso 2: Sumar ambas ramas.**\n$$P(\\text{Negra}) = \\frac{2}{10} + \\frac{4}{10} = \\frac{6}{10} = \\frac{3}{5}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Al tener igual probabilidad de elegir cada caja ($1/2$), basta promediar las probabilidades: $\\frac{0{,}4 + 0{,}8}{2} = 0{,}6 = \\frac{3}{5}$.\n\n**Análisis de distractores:**\n• **Opción A ($2/5$):** Es el complemento (Blanca).\n• **Opción C ($6/5$):** Suma $\\frac{2}{5} + \\frac{4}{5}$ olvidando el $\\frac{1}{2}$ (imposible $> 1$).\n• **Opción D ($1/2$):** Confunde con la probabilidad de elegir caja.'
    },
    {
      id: 'g-prob5-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'Se lanzan dos dados cúbicos estándar (espacio muestral de $36$ pares ordenados). ¿Cuál es la probabilidad de que la **suma sea $8$** o el **primer dado muestre $6$**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Matriz 6x6 simplificada resaltando la fila 6 y la diagonal suma 8">
        <rect width="430" height="120" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Grid 6x6 en x=140..284, y=14..104 -->
        <g stroke="#111111" stroke-width="0.7" fill="#FFFFFF">
          <!-- Dibujamos casillas destacadas -->
          <rect x="140" y="89" width="144" height="15" fill="#DCDCDC"/>
          <!-- Diagonal suma 8: (2,6),(3,5),(4,4),(5,3),(6,2) -->
          <rect x="260" y="29" width="24" height="15" fill="#BFBFBF"/>
          <rect x="236" y="44" width="24" height="15" fill="#BFBFBF"/>
          <rect x="212" y="59" width="24" height="15" fill="#BFBFBF"/>
          <rect x="188" y="74" width="24" height="15" fill="#BFBFBF"/>
          <rect x="164" y="89" width="24" height="15" fill="#8C8C8C"/>
        </g>
        <g stroke="#111111" stroke-width="0.7">
          <line x1="140" y1="14" x2="284" y2="14"/><line x1="140" y1="29" x2="284" y2="29"/>
          <line x1="140" y1="44" x2="284" y2="44"/><line x1="140" y1="59" x2="284" y2="59"/>
          <line x1="140" y1="74" x2="284" y2="74"/><line x1="140" y1="89" x2="284" y2="89"/>
          <line x1="140" y1="104" x2="284" y2="104"/>
          <line x1="140" y1="14" x2="140" y2="104"/><line x1="164" y1="14" x2="164" y2="104"/>
          <line x1="188" y1="14" x2="188" y2="104"/><line x1="212" y1="14" x2="212" y2="104"/>
          <line x1="236" y1="14" x2="236" y2="104"/><line x1="260" y1="14" x2="260" y2="104"/>
          <line x1="284" y1="14" x2="284" y2="104"/>
        </g>
        <g font-family="sans-serif" font-size="8" font-weight="700" fill="#111111">
          <text x="128" y="99" text-anchor="end">Dado 1 = 6</text>
          <text x="128" y="25" text-anchor="end">Dado 1 = 1</text>
          <text x="302" y="42">■ Suma = 8 (5)</text>
          <text x="302" y="60">□ Fila 6 (6)</text>
          <text x="302" y="78">■ (6, 2) común</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$\\dfrac{11}{36}$' },
        { id: 'B', text: '$\\dfrac{10}{36}$' },
        { id: 'C', text: '$\\dfrac{5}{36}$' },
        { id: 'D', text: '$\\dfrac{1}{36}$' }
      ],
      correct: 'B',
      hint: 'Regla aditiva: $5$ (suma $8$) $+ 6$ (dado $1 = 6$) $- 1$ (par común $(6, 2)$) $= 10$.',
      answer: '$\\dfrac{10}{36}$ ($= \\dfrac{5}{18}$)',
      steps: [
        '**Paso 1: Contar ambos eventos y su intersección.**\n• Suma $8$: $\\{(2,6),(3,5),(4,4),(5,3),(6,2)\\}$ ($5$).\n• Dado $1 = 6$: $6$ pares.\n• Intersección: $\\{(6, 2)\\}$ ($1$).',
        '**Paso 2: Aplicar regla aditiva.**\n$$P = \\frac{5 + 6 - 1}{36} = \\frac{10}{36}$$'
      ],
      demreTip: '**Estrategia DEMRE:** En la matriz $6 \\times 6$, siempre busca si se cruza la fila con la diagonal (el cruce es $(6, 2)$).\n\n**Análisis de distractores:**\n• **Opción A ($11/36$):** Olvida restar $(6, 2)$.\n• **Opción C ($5/36$):** Solo cuenta suma $8$.\n• **Opción D ($1/36$):** Entrega la intersección.'
    },
    {
      id: 'g-prob5-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'Un examen de $2$ preguntas de verdadero o falso se responde al azar. Luego, si un estudiante acierta la pregunta $1$ con probabilidad $0{,}7$ y la pregunta $2$ (de forma independiente) con probabilidad $0{,}8$, ¿cuál es la probabilidad de acertar **al menos una**?',
      options: [
        { id: 'A', text: '$0{,}56$' },
        { id: 'B', text: '$0{,}88$' },
        { id: 'C', text: '$0{,}94$' },
        { id: 'D', text: '$0{,}98$' }
      ],
      correct: 'C',
      hint: 'Complemento: $P(\\text{fallar ambas}) = 0{,}3 \\cdot 0{,}2 = 0{,}06$.',
      answer: '$0{,}94$',
      steps: [
        '**Paso 1: Calcular $P(\\text{fallar ambas})$.**\n$$0{,}3 \\cdot 0{,}2 = 0{,}06$$',
        '**Paso 2: Restar a $1$.**\n$$P(\\text{al menos una}) = 1 - 0{,}06 = 0{,}94$$'
      ],
      demreTip: '**Estrategia DEMRE:** Verificación por regla aditiva: $0{,}7 + 0{,}8 - (0{,}7 \\cdot 0{,}8) = 1{,}5 - 0{,}56 = 0{,}94$.\n\n**Análisis de distractores:**\n• **Opción A ($0{,}56$):** Calcula «acertar **ambas**».\n• **Opción B ($0{,}88$):** Error aritmético en $0{,}3 \\cdot 0{,}2$.\n• **Opción D ($0{,}98$):** Usa $0{,}2 \\cdot 0{,}1$.'
    },
    {
      id: 'g-prob5-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'En un dado cargado, la tabla indica la probabilidad de cada cara ($x > 0$). ¿Cuál es la probabilidad de obtener un **número primo**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 78" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabla de probabilidades de un dado cargado">
        <rect width="430" height="78" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="0" y1="39" x2="430" y2="39" stroke="#111111" stroke-width="0.9"/>
        <line x1="76" y1="0" x2="76" y2="78" stroke="#111111" stroke-width="0.9"/>
        <g stroke="#111111" stroke-width="0.6">
          <line x1="135" y1="0" x2="135" y2="78"/><line x1="194" y1="0" x2="194" y2="78"/>
          <line x1="253" y1="0" x2="253" y2="78"/><line x1="312" y1="0" x2="312" y2="78"/>
          <line x1="371" y1="0" x2="371" y2="78"/>
        </g>
        <g font-family="sans-serif" font-size="9.5" text-anchor="middle" fill="#111111">
          <text x="38" y="23" font-weight="700">Cara</text>
          <text x="105" y="23">1</text><text x="164" y="23">2</text><text x="223" y="23">3</text>
          <text x="282" y="23">4</text><text x="341" y="23">5</text><text x="400" y="23">6</text>
          <text x="38" y="62" font-weight="700">Prob.</text>
          <text x="105" y="62">0,10</text><text x="164" y="62">x</text><text x="223" y="62">0,15</text>
          <text x="282" y="62">0,20</text><text x="341" y="62">2x</text><text x="400" y="62">0,10</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$0{,}45$' },
        { id: 'B', text: '$0{,}50$' },
        { id: 'C', text: '$0{,}60$' },
        { id: 'D', text: '$0{,}70$' }
      ],
      correct: 'C',
      hint: 'Suma $0{,}55 + 3x = 1 \\implies x = 0{,}15$. Los números primos del dado son **$2, 3$ y $5$**.',
      answer: '$0{,}60$',
      steps: [
        '**Paso 1: Hallar $x$ imponiendo suma $= 1$.**\n$$0{,}10 + 0{,}15 + 0{,}20 + 0{,}10 + 3x = 1 \\implies 0{,}55 + 3x = 1 \\implies x = 0{,}15$$',
        '**Paso 2: Sumar probabilidades de las caras primas ($2, 3, 5$).**\n$$P(\\text{primo}) = x + 0{,}15 + 2x = 3(0{,}15) + 0{,}15 = 0{,}60$$'
      ],
      demreTip: '**Estrategia DEMRE:** ¡Recuerda que **$1$ NO es primo**! Los primos entre $1$ y $6$ son únicamente $2, 3$ y $5$.\n\n**Análisis de distractores:**\n• **Opción A ($0{,}45$):** Olvida la cara $3$ ($0{,}15$).\n• **Opción B ($0{,}50$):** Usa Laplace ($3/6$) ignorando que está cargado.\n• **Opción D ($0{,}70$):** Incluye al $1$ como primo ($+0{,}10$).'
    },
    {
      id: 'g-prob5-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Se extraen $3$ cartas **sin reposición** de un mazo que contiene $4$ ases y $6$ reyes ($10$ cartas en total). ¿Cuál es la probabilidad de obtener **exactamente un as**?',
      options: [
        { id: 'A', text: '$\\dfrac{1}{2}$' },
        { id: 'B', text: '$\\dfrac{1}{6}$' },
        { id: 'C', text: '$\\dfrac{2}{5}$' },
        { id: 'D', text: '$\\dfrac{3}{10}$' }
      ],
      correct: 'A',
      hint: 'Hay $3$ órdenes equiprobables: $(A, R, R)$, $(R, A, R)$ y $(R, R, A)$. Cada uno vale $\\frac{4 \\cdot 6 \\cdot 5}{10 \\cdot 9 \\cdot 8} = \\frac{1}{6}$.',
      answer: '$\\dfrac{1}{2}$',
      steps: [
        '**Paso 1: Calcular un orden específico, por ejemplo $(A, R, R)$.**\n$$P(A, R, R) = \\frac{4}{10} \\cdot \\frac{6}{9} \\cdot \\frac{5}{8} = \\frac{120}{720} = \\frac{1}{6}$$',
        '**Paso 2: Multiplicar por los $3$ órdenes posibles.**\n$$P(\\text{exactamente 1 as}) = 3 \\cdot \\frac{1}{6} = \\frac{1}{2}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Los $3$ órdenes tienen exactamente los mismos factores arriba ($4, 6, 5$) y abajo ($10, 9, 8$): calcula uno solo y multiplica por $3$.\n\n**Análisis de distractores:**\n• **Opción B ($1/6$):** Calcula solo un orden $(A, R, R)$.\n• **Opción C ($2/5$):** Probabilidad de sacar $1$ as en $1$ extracción.\n• **Opción D ($3/10$):** Error al simplificar $\\frac{120}{720}$.'
    },
    {
      id: 'g-prob5-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Para dos eventos posibles $A$ y $B$ ($P(A) > 0$ y $P(B) > 0$), se sabe que son **mutuamente excluyentes**. ¿Cuál de las siguientes afirmaciones es **necesariamente verdadera**?',
      options: [
        { id: 'A', text: '$P(A \\cap B) = P(A) \\cdot P(B)$' },
        { id: 'B', text: '$P(A) + P(B) \\le 1$' },
        { id: 'C', text: '$P(A) + P(B) = 1$' },
        { id: 'D', text: '$P(A \\cup B) = P(A) \\cdot P(B)$' }
      ],
      correct: 'B',
      hint: 'Como $A \\cap B = \\emptyset$, $P(A \\cup B) = P(A) + P(B)$, y ninguna probabilidad puede superar $1$.',
      answer: '$P(A) + P(B) \\le 1$',
      steps: [
        '**Paso 1: Usar la propiedad de exclusión mutua.**\n$$P(A \\cup B) = P(A) + P(B)$$',
        '**Paso 2: Acotar con el máximo posible ($1$).**\nComo todo evento cumple $P(A \\cup B) \\le 1$, necesariamente **$P(A) + P(B) \\le 1$** (no tiene por qué ser $= 1$, podrían existir otros resultados).'
      ],
      demreTip: '**Estrategia DEMRE:** No confundas «mutuamente excluyentes» con «complementarios»: solo si son **complementarios** suman exactamente $1$.\n\n**Análisis de distractores:**\n• **Opción A:** Exigiría independencia, lo que contradice que $P(A \\cap B) = 0$ con ambos positivos.\n• **Opción C:** Solo vale si $A \\cup B = \\Omega$.\n• **Opción D:** Confunde unión con intersección.'
    },
    {
      id: 'g-prob5-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'En una urna hay $x$ bolitas rojas y $6$ bolitas azules. Se extraen $2$ bolitas **con reposición**. Si la probabilidad de que **ambas sean azules** es $\\dfrac{9}{25}$, ¿cuántas bolitas rojas ($x$) hay en la urna?',
      options: [
        { id: 'A', text: '$3$' },
        { id: 'B', text: '$4$' },
        { id: 'C', text: '$5$' },
        { id: 'D', text: '$6$' }
      ],
      correct: 'B',
      hint: 'Plantea $\\left(\\frac{6}{x + 6}\\right)^2 = \\frac{9}{25}$ y extrae raíz cuadrada.',
      answer: '$x = 4$',
      steps: [
        '**Paso 1: Plantear la ecuación (con reposición).**\n$$\\left(\\frac{6}{x + 6}\\right)^2 = \\frac{9}{25}$$',
        '**Paso 2: Extraer raíz cuadrada (ambos términos positivos).**\n$$\\frac{6}{x + 6} = \\frac{3}{5} \\implies 30 = 3(x + 6) \\implies x + 6 = 10 \\implies x = 4$$'
      ],
      demreTip: '**Estrategia DEMRE:** Extraer la raíz cuadrada convierte una ecuación cuadrática en una proporción lineal de 5 segundos.\n\n**Análisis de distractores:**\n• **Opción A ($3$):** Confunde el numerador de $\\frac{3}{5}$.\n• **Opción C ($5$):** Confunde el denominador de $\\frac{3}{5}$.\n• **Opción D ($6$):** Cree que hay igual cantidad de rojas y azules.'
    },
    {
      id: 'g-prob5-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un juego consiste en lanzar $2$ dados honestos. Gana el jugador A si la **suma es múltiplo de $3$**; gana el jugador B si la **suma es par**; si ocurre **ambos** (múltiplo de $3$ y par), hay empate. ¿Cuál es la probabilidad de que **NO haya empate**?',
      options: [
        { id: 'A', text: '$\\dfrac{1}{6}$' },
        { id: 'B', text: '$\\dfrac{5}{6}$' },
        { id: 'C', text: '$\\dfrac{2}{3}$' },
        { id: 'D', text: '$\\dfrac{3}{4}$' }
      ],
      correct: 'B',
      hint: 'Múltiplo de $3$ y par = **múltiplo de $6$** (sumas $6$ y $12$: $5 + 1 = 6$ casos de $36$).',
      answer: '$\\dfrac{5}{6}$',
      steps: [
        '**Paso 1: Identificar el evento «empate».**\nUna suma entre $2$ y $12$ es múltiplo de $3$ y par si y solo si es **múltiplo de $6$**: sumas $6$ ($5$ casos) y $12$ ($1$ caso). Total empate: $6$ casos de $36$.',
        '**Paso 2: Calcular el complemento.**\n$$P(\\text{no empate}) = 1 - \\frac{6}{36} = 1 - \\frac{1}{6} = \\frac{5}{6}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Combina divisibilidad ($\\text{MCM}(2, 3) = 6$) con el complemento ($1 - 1/6$).\n\n**Análisis de distractores:**\n• **Opción A ($1/6$):** Calcula la probabilidad de empate (no su complemento).\n• **Opción C ($2/3$):** Error al contar casos de suma $6$ o $12$.\n• **Opción D ($3/4$):** Cuenta incorrectamente $9$ casos.'
    }
  ]
};

export default REGLAS_PROB_CHAPTER;
