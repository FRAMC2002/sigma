/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo IV: Probabilidad y Estadística
 * Capítulo 03: Cuartiles y Percentiles
 */

const CUARTILES_ESCALA_SVG = `
<svg viewBox="0 0 760 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="División de un conjunto ordenado de datos en cuatro cuartiles Q1, Q2 y Q3">
  <rect x="0" y="0" width="760" height="132" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">LOS CUARTILES DIVIDEN LOS DATOS ORDENADOS EN 4 TRAMOS DE ≈ 25% CADA UNO</text>

  <g transform="translate(38,44)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <!-- Barra 4 tramos de 171px -->
    <rect x="0" y="18" width="171" height="32" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
    <rect x="171" y="18" width="171" height="32" fill="#DCE9E2" stroke="#16382C" stroke-width="1.2"/>
    <rect x="342" y="18" width="171" height="32" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.2"/>
    <rect x="513" y="18" width="171" height="32" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.2"/>

    <g font-size="10.5" font-weight="700">
      <text x="85" y="38" fill="#16382C">25%</text>
      <text x="256" y="38" fill="#16382C">25%</text>
      <text x="427" y="38" fill="#8C6528">25%</text>
      <text x="598" y="38" fill="#7D2638">25%</text>
    </g>

    <!-- Etiquetas de posición -->
    <g font-size="9.5" font-weight="700" fill="#3D3630">
      <text x="0" y="10">Mín</text>
      <text x="171" y="10" fill="#16382C">Q₁ (P₂₅)</text>
      <text x="342" y="10" fill="#A67C37">Q₂ = Me (P₅₀)</text>
      <text x="513" y="10" fill="#7D2638">Q₃ (P₇₅)</text>
      <text x="684" y="10">Máx</text>
    </g>

    <!-- Llave RIC -->
    <line x1="171" y1="62" x2="513" y2="62" stroke="#A67C37" stroke-width="1.8"/>
    <line x1="171" y1="56" x2="171" y2="68" stroke="#A67C37" stroke-width="1.8"/>
    <line x1="513" y1="56" x2="513" y2="68" stroke="#A67C37" stroke-width="1.8"/>
    <text x="342" y="77" font-size="9.6" font-weight="700" fill="#8C6528">RIC = Q₃ − Q₁ (concentra el 50% central de los datos)</text>
  </g>
</svg>`;

const REGLA_POSICION_SVG = `
<svg viewBox="0 0 760 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Procedimiento oficial DEMRE para calcular percentiles y cuartiles">
  <rect x="0" y="0" width="760" height="120" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">REGLA OFICIAL DEMRE PARA LA POSICIÓN p = (k · n) / 100 EN DATOS ORDENADOS</text>

  <g transform="translate(26,38)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <rect x="0" y="0" width="210" height="62" rx="7" fill="#16382C"/>
    <text x="105" y="26" font-size="10.2" font-weight="700" fill="#FCFBF7">1. ORDENAR Y CALCULAR p</text>
    <text x="105" y="45" font-size="10.8" font-weight="600" fill="#E6DEC8">p = (k · n) / 100</text>

    <rect x="236" y="0" width="234" height="62" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
    <text x="353" y="23" font-size="10" font-weight="700" fill="#16382C">2A. Si p es ENTERO</text>
    <text x="353" y="40" font-size="9.5" fill="#3D3630">Promedio entre dato en</text>
    <text x="353" y="53" font-size="9.5" font-weight="700" fill="#16382C">posición p y posición p + 1</text>

    <rect x="496" y="0" width="212" height="62" rx="7" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.2"/>
    <text x="602" y="23" font-size="10" font-weight="700" fill="#8C6528">2B. Si p es DECIMAL</text>
    <text x="602" y="40" font-size="9.5" fill="#3D3630">Tomar el dato en el entero</text>
    <text x="602" y="53" font-size="9.5" font-weight="700" fill="#8C6528">siguiente: techo ⌈p⌉</text>
  </g>
</svg>`;

const CUARTILES_CHAPTER = {
  id: 'm1-prob-cuartiles',
  axisId: 'm1-probabilidad',
  chapterNum: '03',
  volumeTitle: 'Tomo IV · Eje de Probabilidad y Estadística',
  unit: 'Medidas de posición',
  title: 'Cuartiles y Percentiles',
  symbol: 'Q·P',
  subtitle: 'Cálculo de cuartiles (Q₁, Q₂, Q₃) y percentiles (P₁…P₉₉) con la regla oficial DEMRE, rango intercuartílico, tablas acumuladas, datos repetidos e interpretación correcta de «al menos k%».',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '50–65 min',
  demreWeight: 'Alto (3–5 preguntas en M1)',
  symbology: [
    { symbol: '$Q_1,\\; Q_2,\\; Q_3$', reading: 'Primer, segundo y tercer cuartil', meaning: 'Valores que acumulan al menos el $25\\%$, $50\\%$ y $75\\%$ de los datos ordenados.' },
    { symbol: '$P_k$', reading: 'Percentil $k$ ($1 \\le k \\le 99$)', meaning: 'Valor bajo el cual (o igual al cual) se encuentra **al menos** el $k\\%$ de los datos.' },
    { symbol: '$D_k$', reading: 'Decil $k$', meaning: 'Equivale a $P_{10k}$ (por ejemplo, $D_3 = P_{30}$, $D_5 = Q_2 = Me$).' },
    { symbol: '$RIC = Q_3 - Q_1$', reading: 'Rango intercuartílico', meaning: 'Mide la dispersión del **$50\\%$ central** de los datos; no se afecta por extremos.' },
    { symbol: '$p = \\frac{k \\cdot n}{100}$', reading: 'Índice de posición DEMRE', meaning: 'Determina qué **ubicación** (no el valor del dato) corresponde al percentil $P_k$.' },
    { symbol: '$x_{(i)}$', reading: 'Dato en la posición $i$', meaning: 'Tras ordenar de menor a mayor $x_{(1)} \\le x_{(2)} \\le \\dots \\le x_{(n)}$.' },
    { symbol: '$\\lceil p \\rceil$', reading: 'Entero siguiente (techo)', meaning: 'Si $p = 7{,}2$, se sube **siempre** a la posición $8$ (no se redondea a $7$).' },
    { symbol: '$F_i \\ge p$', reading: 'Criterio en tabla acumulada', meaning: 'El valor buscado es el primero cuya frecuencia acumulada alcanza o supera la posición $p$.' }
  ],
  objectives: [
    'Ordenar los datos y aplicar la **regla oficial DEMRE** para calcular cuartiles y percentiles (caso entero y decimal).',
    'Calcular cuartiles y percentiles directamente desde **tablas de frecuencia acumulada $F_i$**.',
    'Reconocer equivalencias exactas entre medidas: **$Q_1 = P_{25}$, $Q_2 = P_{50} = Me$, $Q_3 = P_{75}$**.',
    'Calcular e interpretar el **rango intercuartílico** ($RIC = Q_3 - Q_1$) como medida de dispersión central.',
    'Interpretar con rigor afirmaciones con **datos repetidos** («al menos el $k\\%$ es $\\le P_k$», nunca «exactamente el $k\\%$»).'
  ],
  sections: [
    {
      id: 'sec-3-1',
      num: '3.1',
      title: '¿Qué es una medida de posición? Orden obligatorio',
      summary: 'Nunca calcules un cuartil o percentil con los datos desordenados.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Las **medidas de posición** indican en qué lugar relativo se ubica un dato dentro de una distribución **previamente ordenada de menor a mayor**. A diferencia del promedio, **no** se calculan sumando valores.'
        },
        {
          type: 'svg',
          caption: 'Figura 3.1 — Los tres cuartiles y el rango intercuartílico (RIC).',
          markup: CUARTILES_ESCALA_SVG
        }
      ]
    },
    {
      id: 'sec-3-2',
      num: '3.2',
      title: 'Regla oficial DEMRE para calcular percentiles y cuartiles',
      summary: 'Atención a la diferencia entre posición p entera y decimal.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 3.2 — Procedimiento paso a paso usado por el DEMRE en la PAES M1.',
          markup: REGLA_POSICION_SVG
        },
        {
          type: 'strategy',
          label: '¡No confundas posición con valor del dato!',
          text: 'Si $n = 20$ y buscas $Q_1 = P_{25}$, el cálculo $p = \\frac{25 \\cdot 20}{100} = 5$ **NO** significa que $Q_1 = 5$: significa que $Q_1$ es el **promedio entre el $5^\\circ$ y el $6^\\circ$ dato ordenado**.'
        }
      ]
    },
    {
      id: 'sec-3-3',
      num: '3.3',
      title: 'Cálculo de Q₁, Q₂, Q₃ y Pₖ desde tablas acumuladas',
      summary: 'La columna Fᵢ funciona como una guía instantánea de posiciones.',
      blocks: [
        {
          type: 'list',
          items: [
            '**1. Obtén el total $n$** (último valor de $F_i$).',
            '**2. Calcula la posición $p = \\frac{k \\cdot n}{100}$.**',
            '**3. Si $p$ es decimal:** busca la primera fila con **$F_i \\ge \\lceil p \\rceil$** y lee el dato $x_i$ (o el intervalo).',
            '**4. Si $p$ es entero:** lee el dato en la posición $p$ y el de la posición $p + 1$. Si ambos caen en la **misma fila**, el percentil es ese mismo valor $x_i$; si caen en **filas distintas**, promedia ambos.'
          ]
        }
      ]
    },
    {
      id: 'sec-3-4',
      num: '3.4',
      title: 'Rango intercuartílico (RIC) y comparación de grupos',
      summary: 'Por qué el RIC es más confiable que el rango total cuando hay valores extremos.',
      blocks: [
        {
          type: 'formula',
          label: 'Rango total vs. Rango intercuartílico',
          text: '$$R = x_{\\text{máx}} - x_{\\text{mín}} \\qquad \\text{vs.} \\qquad RIC = Q_3 - Q_1$$'
        },
        {
          type: 'paragraph',
          text: 'Mientras el rango $R$ puede dispararse por un único dato extremo, el $RIC$ mide únicamente el ancho del **$50\\%$ central** de los datos. Dos grupos pueden tener la misma mediana y distinto $RIC$ (el de menor $RIC$ es más homogéneo en el centro).'
        }
      ]
    },
    {
      id: 'sec-3-5',
      num: '3.5',
      title: 'Interpretación rigurosa DEMRE: «al menos» vs. «exactamente»',
      summary: 'La clave para acertar todas las preguntas de Argumentar sobre cuartiles.',
      blocks: [
        {
          type: 'property',
          label: 'Definición estricta con datos repetidos',
          text: 'Por definición oficial DEMRE: **al menos el $k\\%$** de los datos es **menor o igual que $P_k$**, y **al menos el $(100 - k)\\%$** es **mayor o igual que $P_k$**. Cuando hay muchos datos repetidos, incluso $Q_1$, $Q_2$ y $Q_3$ pueden tomar el **mismo valor**.'
        },
        {
          type: 'paragraph',
          text: 'Ejemplo: en $[5, 5, 5, 5, 8, 9, 10, 12]$, el $Q_1$ es $5$. Observa que **$50\\%$** de los datos son $\\le 5$ (no exactamente $25\\%$), y **$0\\%$** son estrictamente $< 5$. Por eso la frase correcta es siempre **«al menos el $25\\%$ es $\\le Q_1$»**.'
        }
      ]
    },
    {
      id: 'sec-3-6',
      num: '3.6',
      title: 'Equivalencias entre cuartiles, deciles y percentiles',
      summary: 'Convierte cualquier medida de posición a percentil para no memorizar 3 fórmulas.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 3.1 — Equivalencias exactas',
          headers: ['Cuartil / Medida', 'Decil', 'Percentil', 'Acumulado mínimo'],
          rows: [
            ['$Q_1$', '—', '$P_{25}$', 'Al menos $25\\%$'],
            ['$Q_2 = Me$', '$D_5$', '$P_{50}$', 'Al menos $50\\%$'],
            ['$Q_3$', '—', '$P_{75}$', 'Al menos $75\\%$'],
            ['—', '$D_k$', '$P_{10k}$', 'Al menos $10k\\%$']
          ]
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-prob3-1',
      code: 'E3.1',
      title: 'Cuartiles de una lista con n múltiplo de 4 (caso entero)',
      difficulty: 'Básico',
      statement: 'Calcula $Q_1$, $Q_2$, $Q_3$ y el $RIC$ del conjunto ordenado: $4, 7, 9, 12, 15, 18, 22, 30$ ($n = 8$).',
      steps: [
        '$Q_1$ ($k=25$): $p = \\frac{25 \\cdot 8}{100} = 2$ (entero) $\\implies \\frac{x_{(2)} + x_{(3)}}{2} = \\frac{7 + 9}{2} = 8$.',
        '$Q_2$ ($k=50$): $p = 4$ (entero) $\\implies \\frac{x_{(4)} + x_{(5)}}{2} = \\frac{12 + 15}{2} = 13{,}5$.',
        '$Q_3$ ($k=75$): $p = 6$ (entero) $\\implies \\frac{x_{(6)} + x_{(7)}}{2} = \\frac{18 + 22}{2} = 20$.',
        '$RIC = Q_3 - Q_1 = 20 - 8 = 12$.'
      ],
      answer: '$Q_1 = 8,\\; Q_2 = 13{,}5,\\; Q_3 = 20,\\; RIC = 12$',
      takeaway: 'Cuando $p$ es entero, promedia las posiciones $p$ y $p + 1$.'
    },
    {
      id: 'we-prob3-2',
      code: 'E3.2',
      title: 'Percentil con posición decimal (techo)',
      difficulty: 'Básico',
      statement: 'En el conjunto ordenado de $n = 11$ datos: $10, 12, 13, 15, 18, 19, 21, 24, 26, 29, 35$, determina $P_{40}$ y $Q_3$.',
      steps: [
        '$P_{40}$: $p = \\frac{40 \\cdot 11}{100} = 4{,}4$ (decimal) $\\implies$ subimos al entero siguiente: posición $5$. El $5^\\circ$ dato es $18$.',
        '$Q_3 = P_{75}$: $p = \\frac{75 \\cdot 11}{100} = 8{,}25$ (decimal) $\\implies$ posición $9$. El $9^\\circ$ dato es $26$.'
      ],
      answer: '$P_{40} = 18$; $Q_3 = 26$',
      takeaway: 'Si $p = 4{,}4$ o $8{,}25$, **siempre** sube al entero siguiente ($5$ y $9$), jamás redondees hacia abajo.'
    },
    {
      id: 'we-prob3-3',
      code: 'E3.3',
      title: 'Cuartiles desde tabla de frecuencias acumuladas',
      difficulty: 'Intermedio',
      statement: 'Un curso tiene $n = 40$ notas resumidas en: nota $3$ ($F=4$), nota $4$ ($F=12$), nota $5$ ($F=26$), nota $6$ ($F=36$) y nota $7$ ($F=40$). Determina $Q_1$ y $Q_3$.',
      steps: [
        '$Q_1$: $p = \\frac{25 \\cdot 40}{100} = 10$ (entero). Posiciones $10$ y $11$: ambas están en nota $4$ (pues $F_3 = 4 < 10, 11 \\le F_4 = 12$). Por lo tanto, $Q_1 = 4$.',
        '$Q_3$: $p = \\frac{75 \\cdot 40}{100} = 30$ (entero). Posiciones $30$ y $31$: ambas están en nota $6$ (pues $26 < 30, 31 \\le 36$). Por lo tanto, $Q_3 = 6$.'
      ],
      answer: '$Q_1 = 4$; $Q_3 = 6$',
      takeaway: 'Si las posiciones $p$ y $p + 1$ caen dentro del mismo $F_i$, no necesitas promediar.'
    },
    {
      id: 'we-prob3-4',
      code: 'E3.4',
      title: 'Percentil en frontera de dos filas (caso entero)',
      difficulty: 'Tipo PAES',
      statement: 'En una tabla con $n = 20$ datos: $x=1$ ($F=5$), $x=2$ ($F=12$) y $x=3$ ($F=20$). Determina $Q_1$.',
      steps: [
        'Posición: $p = \\frac{25 \\cdot 20}{100} = 5$ (entero). Debemos promediar las posiciones **$5$ y $6$**.',
        'La posición $5$ corresponde a $x = 1$ ($F_1 = 5$), pero la posición $6$ ya corresponde a $x = 2$.',
        'Promediamos: $Q_1 = \\frac{1 + 2}{2} = 1{,}5$.'
      ],
      answer: '$Q_1 = 1{,}5$',
      takeaway: 'Siempre que $p$ coincida **exactamente** con un valor de $F_i$, la posición $p + 1$ salta a la fila siguiente.'
    },
    {
      id: 'we-prob3-5',
      code: 'E3.5',
      title: 'Interpretación de clasificación por percentil',
      difficulty: 'Tipo PAES',
      statement: 'En una carrera de $120$ atletas clasifican a la final quienes superan o igualan el percentil $85$ ($P_{85}$). Si no hay empates, ¿cuántos atletas clasifican?',
      steps: [
        'El percentil $85$ deja por debajo al $85\\%$ de los atletas ($0{,}85 \\cdot 120 = 102$).',
        'En el $15\\%$ superior clasifican $120 - 102 = 18$ atletas.'
      ],
      answer: '$18$ atletas',
      takeaway: 'Ojo si hubiera empates en el puntaje de corte: podrían clasificar **al menos** $18$ atletas.'
    }
  ],
  demreQuestionIds: ['M1-ST-58', 'M1-ST-60', 'M1-USS26-59', 'M1-2026-60'],
  traps: [
    {
      title: 'No ordenar los datos antes de buscar Q₁, Q₂ o Pₖ',
      wrong: 'En $[10, 2, 8, 4, 6]$, la mediana es $8$ (el del medio).',
      right: 'Ordenado $[2, 4, 6, 8, 10]$: la mediana es $6$.',
      explanation: 'Todas las medidas de posición carecen de sentido sobre datos desordenados.'
    },
    {
      title: 'Redondear p = 4,2 hacia abajo a la posición 4',
      wrong: 'Si $p = 4{,}2$, se toma el $4^\\circ$ dato.',
      right: 'La regla DEMRE indica **siempre** subir al entero siguiente: posición $5$ ($\\lceil 4{,}2 \\rceil$).',
      explanation: 'Se toma el techo porque el $4^\\circ$ dato aún no alcanza a cubrir el $k\\%$ requerido.'
    },
    {
      title: 'Confundir el índice p con el valor del cuartil',
      wrong: '«Si $p = 12{,}5$, entonces $Q_1 = 12{,}5$.»',
      right: '$p = 12{,}5$ indica la **posición $13$**; el valor de $Q_1$ se lee en la lista o tabla.',
      explanation: 'Nunca respondas un número de posición en lugar del dato real.'
    },
    {
      title: 'Afirmar que «exactamente el 25%» es estrictamente menor que Q₁',
      wrong: 'Si $Q_1 = 15$ en $100$ datos, exactamente $25$ datos son $< 15$.',
      right: '**Al menos** $25$ datos son **$\\le 15$** (pueden ser muchos más si $15$ se repite).',
      explanation: 'Los empates en el valor del cuartil rompen la partición exacta en cuartos.'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Posición de percentiles y cuartiles (DEMRE)',
      items: [
        { name: 'Índice de posición', expr: '$p = \\dfrac{k \\cdot n}{100}$', note: '$k$ de $1$ a $99$; $n$ total.' },
        { name: 'Caso $p$ entero', expr: '$P_k = \\dfrac{x_{(p)} + x_{(p+1)}}{2}$', note: 'Promedio entre $p$ y $p + 1$.' },
        { name: 'Caso $p$ decimal', expr: '$P_k = x_{(\\lceil p \\rceil)}$', note: 'Siempre subir al entero siguiente.' },
        { name: 'Orden obligatorio', expr: '$x_{(1)} \\le x_{(2)} \\le \\dots \\le x_{(n)}$', note: 'De menor a mayor.' }
      ]
    },
    {
      groupTitle: '2. Los tres cuartiles',
      items: [
        { name: 'Primer cuartil ($Q_1$)', expr: '$Q_1 = P_{25},\\quad p = \\dfrac{n}{4}$', note: 'Al menos $25\\% \\le Q_1$.' },
        { name: 'Segundo cuartil ($Q_2$)', expr: '$Q_2 = P_{50} = Me,\\quad p = \\dfrac{n}{2}$', note: 'Mediana ($50\\%$).' },
        { name: 'Tercer cuartil ($Q_3$)', expr: '$Q_3 = P_{75},\\quad p = \\dfrac{3n}{4}$', note: 'Al menos $75\\% \\le Q_3$.' },
        { name: 'Orden entre cuartiles', expr: '$\\text{Mín} \\le Q_1 \\le Q_2 \\le Q_3 \\le \\text{Máx}$', note: 'Pueden coincidir si hay empates.' }
      ]
    },
    {
      groupTitle: '3. Rango y rango intercuartílico',
      items: [
        { name: 'Rango total', expr: '$R = x_{\\text{máx}} - x_{\\text{mín}}$', note: 'Sensible a outliers.' },
        { name: 'Rango intercuartílico', expr: '$RIC = Q_3 - Q_1$', note: 'Abarca el $50\\%$ central.' },
        { name: 'Condición de $RIC = 0$', expr: '$Q_1 = Q_3$', note: 'Al menos $50\\%$ repite el mismo valor.' },
        { name: 'Rango semintercuartílico', expr: '$\\dfrac{Q_3 - Q_1}{2}$', note: 'Mitad del ancho de la caja.' }
      ]
    },
    {
      groupTitle: '4. Deciles y quintiles',
      items: [
        { name: 'Decil $k$ ($D_k$)', expr: '$D_k = P_{10k},\\quad p = \\dfrac{kn}{10}$', note: '$D_1 = P_{10},\\dots, D_9 = P_{90}$.' },
        { name: 'Quintil $k$', expr: '$P_{20k},\\quad p = \\dfrac{kn}{5}$', note: 'Divide en $5$ tramos de $20\\%$.' },
        { name: 'Mediana como decil', expr: '$Me = Q_2 = D_5 = P_{50}$', note: 'Equivalencia exacta.' },
        { name: 'Tramo entre $P_a$ y $P_b$', expr: '$\\text{al menos } (b - a)\\%$', note: 'Entre ambos percentiles.' }
      ]
    },
    {
      groupTitle: '5. Tablas de frecuencia acumulada',
      items: [
        { name: 'Criterio decimal', expr: '$\\text{primera fila con } F_i \\ge \\lceil p \\rceil$', note: 'Valor $x_i$ o intervalo.' },
        { name: 'Criterio entero (frontera)', expr: '$F_i = p \\implies \\dfrac{x_i + x_{i+1}}{2}$', note: 'Salta a la siguiente fila.' },
        { name: 'Desde porcentajes acumulados $H_i\\%$', expr: '$\\text{primera fila con } H_i\\% \\ge k\\%$', note: 'Atajo sin calcular $p$.' },
        { name: 'Intervalo cuartílico', expr: '$\\text{primera fila con } F_i \\ge p$', note: 'No entrega valor exacto.' }
      ]
    },
    {
      groupTitle: '6. Propiedades lineales de cuartiles y percentiles',
      items: [
        { name: 'Sumar constante $c$', expr: '$P_k(x + c) = P_k(x) + c$', note: 'El $RIC$ **no cambia**.' },
        { name: 'Multiplicar por $a > 0$', expr: '$P_k(ax) = a \\cdot P_k(x)$', note: 'El $RIC$ se multiplica por $a$.' },
        { name: 'Invariancia al valor extremo', expr: '$\\text{cambiar } x_{\\text{máx}} \\text{ no altera } Q_1, Q_2, Q_3$', note: 'Si sigue siendo el mayor.' },
        { name: 'Mediana impar / par', expr: '$n \\text{ impar}: x_{((n+1)/2)}$', note: '$n \\text{ par}: \\frac{x_{(n/2)} + x_{(n/2+1)}}{2}$.' }
      ]
    },
    {
      groupTitle: '7. Reglas de oro de interpretación DEMRE',
      items: [
        { name: 'Interpretación inferior', expr: '$\\text{al menos } k\\% \\text{ es } \\le P_k$', note: 'Incluye igualdad $\\le$.' },
        { name: 'Interpretación superior', expr: '$\\text{al menos } (100 - k)\\% \\text{ es } \\ge P_k$', note: 'Incluye igualdad $\\ge$.' },
        { name: 'Con datos repetidos', expr: '$\\text{puede haber } > 25\\% \\text{ bajo o igual a } Q_1$', note: 'Nunca decir «exactamente».' },
        { name: 'Comparar grupos', expr: '$Q_3(A) < Q_1(B) \\implies 75\\% A < 75\\% B$', note: 'Útil en *Argumentar*.' },
        { name: 'Efecto en $RIC$ por escala', expr: '$RIC(ax + c) = |a| \\cdot RIC(x)$', note: 'La constante $c$ se cancela.' },
        { name: 'Cantidad mínima en $[Q_1, Q_3]$', expr: '$\\text{al menos } \\lceil 0{,}5\\,n \\rceil \\text{ datos}$', note: 'Bloque central del diagrama.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-prob3-1',
      prompt: 'En un conjunto ordenado de $n = 15$ datos, ¿en qué **posición** se encuentra el tercer cuartil $Q_3$?',
      options: [
        { id: 'A', text: 'Posición $11$' },
        { id: 'B', text: 'Promedio entre $11$ y $12$' },
        { id: 'C', text: 'Posición $12$' },
        { id: 'D', text: 'Posición $13$' }
      ],
      correct: 'C',
      explanation: '$p = \\frac{75 \\cdot 15}{100} = 11{,}25$. Como es decimal, sube siempre al entero siguiente: posición $12$.'
    },
    {
      id: 'qc-prob3-2',
      prompt: 'Si $Q_1 = 20$ y $Q_3 = 52$, ¿cuánto vale el **rango intercuartílico** ($RIC$)?',
      options: [
        { id: 'A', text: '$16$' },
        { id: 'B', text: '$32$' },
        { id: 'C', text: '$36$' },
        { id: 'D', text: '$72$' }
      ],
      correct: 'B',
      explanation: '$RIC = Q_3 - Q_1 = 52 - 20 = 32$.'
    },
    {
      id: 'qc-prob3-3',
      prompt: 'En un grupo de $100$ personas, si el percentil $80$ de puntajes es $720$, ¿cuál afirmación es **siempre verdadera**?',
      options: [
        { id: 'A', text: 'Exactamente $20$ personas obtuvieron más de $720$.' },
        { id: 'B', text: 'Al menos $80$ personas obtuvieron $720$ o menos.' },
        { id: 'C', text: 'El promedio del grupo es menor que $720$.' },
        { id: 'D', text: 'Nadie obtuvo $720$.' }
      ],
      correct: 'B',
      explanation: 'Por definición oficial DEMRE, al menos el $80\\%$ ($80$ personas) es $\\le P_{80} = 720$.'
    }
  ],
  guideTheory: {
    objective: 'Calcular cuartiles y percentiles usando la regla oficial DEMRE en listas ordenadas y tablas acumuladas, calcular el rango intercuartílico e interpretar correctamente afirmaciones con «al menos».',
    intro: 'Recuerda siempre los dos mandamientos de las medidas de posición: **ordenar de menor a mayor** y **nunca confundir la posición $p$ con el valor del dato**.',
    sections: [
      {
        num: '0.1',
        title: 'Regla oficial DEMRE para Pₖ y cuartiles',
        layout: 'side',
        items: [
          {
            type: 'boxed',
            formula: '$$p = \\frac{k \\cdot n}{100}$$',
            note: 'Para $Q_1$: $k=25$; $Q_2 = Me$: $k=50$; $Q_3$: $k=75$.'
          },
          {
            type: 'bullets',
            items: [
              '**Si $p$ es entero:** promedia los datos en las posiciones $p$ y $p + 1$.',
              '**Si $p$ es decimal:** toma el dato en la posición **$\\lceil p \\rceil$** (entero siguiente).'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 218 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Barra de cuartiles Q1, Q2 y Q3 con RIC">
          <rect width="218" height="118" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <rect x="20" y="42" width="44" height="24" fill="#F2F2F2" stroke="#111111" stroke-width="1"/>
          <rect x="64" y="42" width="44" height="24" fill="#DCDCDC" stroke="#111111" stroke-width="1"/>
          <rect x="108" y="42" width="44" height="24" fill="#DCDCDC" stroke="#111111" stroke-width="1"/>
          <rect x="152" y="42" width="44" height="24" fill="#F2F2F2" stroke="#111111" stroke-width="1"/>
          <g font-family="sans-serif" font-size="8" font-weight="700" text-anchor="middle">
            <text x="64" y="34">Q₁</text><text x="108" y="34">Me</text><text x="152" y="34">Q₃</text>
            <text x="42" y="57">25%</text><text x="86" y="57">25%</text>
            <text x="130" y="57">25%</text><text x="174" y="57">25%</text>
            <text x="108" y="84">RIC = Q₃ − Q₁ (50% central)</text>
          </g>
        </svg>`,
        sideCaption: 'División teórica en cuatro cuartos.'
      },
      {
        num: '0.2',
        title: 'Equivalencias e interpretación rigurosa',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Cuartiles, deciles, percentiles y significado',
            headers: ['Medida', 'Equivalente', 'Interpretación correcta'],
            rows: [
              ['$Q_1$', '$P_{25}$', 'Al menos $25\\%$ es $\\le Q_1$'],
              ['$Q_2 = Me$', '$D_5 = P_{50}$', 'Al menos $50\\%$ es $\\le Q_2$'],
              ['$Q_3$', '$P_{75}$', 'Al menos $75\\%$ es $\\le Q_3$']
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**Si $p = 7{,}1$**, siempre se sube a la **posición $8$** (no se redondea a $7$).',
      '**En tablas acumuladas**, si $p$ es entero y coincide exacto con $F_i$, promedia **$x_i$ y $x_{i+1}$** (porque $p + 1$ ya pasó a la fila siguiente).',
      '**Con datos repetidos**, $Q_1, Q_2$ y $Q_3$ pueden ser iguales y **siempre** debes usar «al menos $k\\%$», nunca «exactamente $k\\%$».'
    ]
  },
  guideExercises: [
    {
      id: 'g-prob3-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Determina el primer cuartil $Q_1$, la mediana $Q_2$ y el rango intercuartílico $RIC$ de los siguientes $12$ puntajes (desordenados): $18, 12, 25, 14, 20, 10, 22, 16, 28, 15, 24, 30$.',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 74" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tarjetas con los 12 puntajes desordenados">
        <rect width="430" height="74" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <g fill="#F4F4F4" stroke="#111111" stroke-width="0.9">
          <rect x="20" y="12" width="56" height="22" rx="3"/><rect x="86" y="12" width="56" height="22" rx="3"/><rect x="152" y="12" width="56" height="22" rx="3"/><rect x="218" y="12" width="56" height="22" rx="3"/><rect x="284" y="12" width="56" height="22" rx="3"/><rect x="350" y="12" width="56" height="22" rx="3"/>
          <rect x="20" y="40" width="56" height="22" rx="3"/><rect x="86" y="40" width="56" height="22" rx="3"/><rect x="152" y="40" width="56" height="22" rx="3"/><rect x="218" y="40" width="56" height="22" rx="3"/><rect x="284" y="40" width="56" height="22" rx="3"/><rect x="350" y="40" width="56" height="22" rx="3"/>
        </g>
        <g font-family="sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#111111">
          <text x="48" y="27">18</text><text x="114" y="27">12</text><text x="180" y="27">25</text><text x="246" y="27">14</text><text x="312" y="27">20</text><text x="378" y="27">10</text>
          <text x="48" y="55">22</text><text x="114" y="55">16</text><text x="180" y="55">28</text><text x="246" y="55">15</text><text x="312" y="55">24</text><text x="378" y="55">30</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$Q_1 = 14{,}5$; $Q_2 = 19$; $RIC = 10$' },
        { id: 'B', text: '$Q_1 = 14$; $Q_2 = 18$; $RIC = 10$' },
        { id: 'C', text: '$Q_1 = 14{,}5$; $Q_2 = 19$; $RIC = 12$' },
        { id: 'D', text: '$Q_1 = 15$; $Q_2 = 20$; $RIC = 10$' }
      ],
      correct: 'A',
      hint: 'Primero ordena los $12$ números: $10, 12, 14, 15, 16, 18, 20, 22, 24, 25, 28, 30$.',
      answer: '$Q_1 = 14{,}5$; $Q_2 = 19$; $RIC = 10$',
      steps: [
        '**Paso 1: Ordenar los $12$ datos de menor a mayor.**\n$10, 12, \\mathbf{14, 15}, 16, \\mathbf{18, 20}, 22, \\mathbf{24, 25}, 28, 30$.',
        '**Paso 2: Calcular $Q_1$, $Q_2$ y $Q_3$ ($n = 12$).**\n• $Q_1$: $p = 3$ (entero) $\\implies \\frac{14 + 15}{2} = 14{,}5$.\n• $Q_2$: $p = 6$ (entero) $\\implies \\frac{18 + 20}{2} = 19$.\n• $Q_3$: $p = 9$ (entero) $\\implies \\frac{24 + 25}{2} = 24{,}5$.',
        '**Paso 3: Calcular $RIC$.**\n$$RIC = 24{,}5 - 14{,}5 = 10$$'
      ],
      demreTip: '**Estrategia DEMRE:** Con $n = 12$, las tres posiciones ($3, 6, 9$) son enteras y promedian siempre pares consecutivos.\n\n**Análisis de distractores:**\n• **Opción B:** Toma directamente el dato $p$ sin promediar con $p + 1$.\n• **Opción C:** Error al restar $Q_3 - Q_1$.\n• **Opción D:** Toma la posición $p + 1$ directamente.'
    },
    {
      id: 'g-prob3-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En el siguiente diagrama de puntos ordenados ($n = 9$ datos), ¿cuál es el valor del **percentil $60$** ($P_{60}$)?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 108" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de puntos de 9 datos entre 1 y 6">
        <rect width="430" height="108" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="40" y1="80" x2="390" y2="80" stroke="#111111" stroke-width="1.3"/>
        <!-- x: 1=75, 2=135, 3=195, 4=255, 5=315, 6=375 -->
        <circle cx="75" cy="68" r="5" fill="#111111"/>
        <circle cx="135" cy="68" r="5" fill="#111111"/><circle cx="135" cy="54" r="5" fill="#111111"/>
        <circle cx="195" cy="68" r="5" fill="#111111"/>
        <circle cx="255" cy="68" r="5" fill="#111111"/><circle cx="255" cy="54" r="5" fill="#111111"/><circle cx="255" cy="40" r="5" fill="#111111"/>
        <circle cx="315" cy="68" r="5" fill="#111111"/>
        <circle cx="375" cy="68" r="5" fill="#111111"/>
        <g font-family="sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#111111">
          <text x="75" y="96">1</text><text x="135" y="96">2</text><text x="195" y="96">3</text>
          <text x="255" y="96">4</text><text x="315" y="96">5</text><text x="375" y="96">6</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$3$' },
        { id: 'B', text: '$3{,}5$' },
        { id: 'C', text: '$4$' },
        { id: 'D', text: '$5$' }
      ],
      correct: 'C',
      hint: '$p = \\frac{60 \\cdot 9}{100} = 5{,}4 \\implies$ sube a la **posición $6$**.',
      answer: '$4$',
      steps: [
        '**Paso 1: Listar los $9$ datos ordenados.**\n$1, 2, 2, 3, 4, \\mathbf{4}, 4, 5, 6$.',
        '**Paso 2: Calcular la posición de $P_{60}$.**\n$$p = \\frac{60 \\cdot 9}{100} = 5{,}4 \\implies \\lceil 5{,}4 \\rceil = 6$$',
        '**Paso 3: Leer el $6^\\circ$ dato.**\nEl dato en la posición $6$ es **$4$**.'
      ],
      demreTip: '**Estrategia DEMRE:** En diagramas de puntos, cuenta de izquierda a derecha columna por columna: $1, (2, 3), 4, (5, \\mathbf{6}, 7) \\to 4$.\n\n**Análisis de distractores:**\n• **Opción A ($3$):** Toma la posición $4$.\n• **Opción B ($3{,}5$):** Promedia posiciones $4$ y $5$.\n• **Opción D ($5$):** Toma la posición $8$.'
    },
    {
      id: 'g-prob3-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'La tabla resume los días de licencia tomados por $40$ trabajadores. ¿Cuáles son los valores de **$Q_1$** y **$Q_3$**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 92" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabla de días de licencia con frecuencias absolutas y acumuladas">
        <rect width="430" height="92" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="0" y1="46" x2="430" y2="46" stroke="#111111" stroke-width="0.9"/>
        <line x1="130" y1="0" x2="130" y2="92" stroke="#111111" stroke-width="0.9"/>
        <line x1="190" y1="0" x2="190" y2="92" stroke="#111111" stroke-width="0.6"/>
        <line x1="250" y1="0" x2="250" y2="92" stroke="#111111" stroke-width="0.6"/>
        <line x1="310" y1="0" x2="310" y2="92" stroke="#111111" stroke-width="0.6"/>
        <line x1="370" y1="0" x2="370" y2="92" stroke="#111111" stroke-width="0.6"/>
        <g font-family="sans-serif" font-size="10.5" text-anchor="middle" fill="#111111">
          <text x="65" y="28" font-weight="700">Días</text>
          <text x="160" y="28">0</text><text x="220" y="28">1</text><text x="280" y="28">2</text><text x="340" y="28">3</text><text x="400" y="28">4</text>
          <text x="65" y="73" font-weight="700">F (acum.)</text>
          <text x="160" y="73">10</text><text x="220" y="73">22</text><text x="280" y="73">30</text><text x="340" y="73">36</text><text x="400" y="73">40</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$Q_1 = 0$; $Q_3 = 2$' },
        { id: 'B', text: '$Q_1 = 0{,}5$; $Q_3 = 2{,}5$' },
        { id: 'C', text: '$Q_1 = 1$; $Q_3 = 3$' },
        { id: 'D', text: '$Q_1 = 0{,}5$; $Q_3 = 2$' }
      ],
      correct: 'B',
      hint: '¡Ojo! $p_1 = 10$ y $p_3 = 30$ coinciden **exactamente** con valores de $F_i$, así que debes promediar con la fila siguiente.',
      answer: '$Q_1 = 0{,}5$; $Q_3 = 2{,}5$',
      steps: [
        '**Paso 1: Calcular $Q_1$ ($p = 10$, entero).**\n• Posición $10$: valor $0$ ($F_0 = 10$).\n• Posición $11$: valor $1$ (salta a la siguiente fila).\n$$Q_1 = \\frac{0 + 1}{2} = 0{,}5$$',
        '**Paso 2: Calcular $Q_3$ ($p = 30$, entero).**\n• Posición $30$: valor $2$ ($F_2 = 30$).\n• Posición $31$: valor $3$.\n$$Q_3 = \\frac{2 + 3}{2} = 2{,}5$$'
      ],
      demreTip: '**Estrategia DEMRE:** Esta es la trampa número 1 de las tablas acumuladas: cuando $p$ empata exacto con $F_i$, la posición $p + 1$ siempre cae en la **siguiente fila**.\n\n**Análisis de distractores:**\n• **Opción A:** Olvida promediar con la posición $p + 1$.\n• **Opción C:** Toma directamente la posición $p + 1$.\n• **Opción D:** Aplica bien el salto en $Q_1$ pero lo olvida en $Q_3$.'
    },
    {
      id: 'g-prob3-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para hallar $Q_3$ de $n = 10$ datos ordenados ($2, 4, 5, 7, 8, 9, 10, 12, 15, 20$), un estudiante realiza:\n\n**Paso 1:** Calcula la posición: $p = \\frac{75 \\cdot 10}{100} = 7{,}5$.\n**Paso 2:** Redondea $7{,}5$ al entero superior: posición $8$.\n**Paso 3:** Lee el dato en la posición $8$: $12$.\n**Paso 4:** Como $7{,}5$ es decimal, promedia el dato $7$ y el dato $8$ obteniendo $11$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'D',
      hint: 'El promedio entre dos posiciones se hace cuando $p$ es **entero**, no cuando es decimal.',
      answer: 'Paso 4',
      steps: [
        '**Paso 1 (Correcto):** $p = 7{,}5$.',
        '**Paso 2 (Correcto):** Como $p$ es decimal, se sube a la posición $8$.',
        '**Paso 3 (Correcto):** El $8^\\circ$ dato ordenado es $12$.',
        '**Paso 4 (PRIMER ERROR):** Contradice la regla DEMRE al promediar dos datos cuando $p$ ya era decimal. El resultado correcto es simplemente **$Q_3 = 12$**.'
      ],
      demreTip: '**Estrategia DEMRE:** Regla binaria limpia: **decimal → techo (un solo dato)**; **entero → promedio ($p$ y $p+1$)**.\n\n**Análisis de distractores:**\n• **Opción A–C:** Los tres primeros pasos aplican la regla oficial correctamente.'
    },
    {
      id: 'g-prob3-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'En un grupo de $80$ postulantes a una beca, la tabla muestra los puntajes agrupados en intervalos. ¿En qué intervalo se encuentra el **percentil $60$** ($P_{60}$)?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 92" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabla de puntajes agrupados de 80 postulantes">
        <rect width="430" height="92" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="0" y1="46" x2="430" y2="46" stroke="#111111" stroke-width="0.9"/>
        <line x1="110" y1="0" x2="110" y2="92" stroke="#111111" stroke-width="0.9"/>
        <line x1="190" y1="0" x2="190" y2="92" stroke="#111111" stroke-width="0.6"/>
        <line x1="270" y1="0" x2="270" y2="92" stroke="#111111" stroke-width="0.6"/>
        <line x1="350" y1="0" x2="350" y2="92" stroke="#111111" stroke-width="0.6"/>
        <g font-family="sans-serif" font-size="9.2" text-anchor="middle" fill="#111111">
          <text x="55" y="28" font-weight="700">Puntaje</text>
          <text x="150" y="28">[400, 500[</text><text x="230" y="28">[500, 600[</text>
          <text x="310" y="28">[600, 700[</text><text x="390" y="28">[700, 800]</text>
          <text x="55" y="73" font-weight="700">Frec. f</text>
          <text x="150" y="73">14</text><text x="230" y="73">26</text>
          <text x="310" y="73">22</text><text x="390" y="73">18</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$[400, 500[$' },
        { id: 'B', text: '$[500, 600[$' },
        { id: 'C', text: '$[600, 700[$' },
        { id: 'D', text: '$[700, 800]$' }
      ],
      correct: 'C',
      hint: '$p = 0{,}60 \\cdot 80 = 48$. Calcula $F_i = [14, 40, 62, 80]$.',
      answer: '$[600, 700[$',
      steps: [
        '**Paso 1: Calcular la columna acumulada.**\n$F_1 = 14$, $F_2 = 40$, $F_3 = 62$, $F_4 = 80$.',
        '**Paso 2: Ubicar la posición $p = 48$ (y $49$).**\nComo $F_2 = 40 < 48 < 49 \\le F_3 = 62$, ambos datos están en **$[600, 700[$**.'
      ],
      demreTip: '**Estrategia DEMRE:** No olvides construir $F_i$ cuando la tabla solo trae $f_i$.\n\n**Análisis de distractores:**\n• **Opción B:** Confunde el intervalo modal ($f = 26$, llega solo hasta $40$).\n• **Opción D:** Corresponde a percentiles superiores a $77{,}5$.'
    },
    {
      id: 'g-prob3-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'En un concurso de fotografía participan $50$ personas. Reciben mención honrosa quienes están en el **$20\\%$ superior** de los puntajes. Si el percentil $80$ es $84$ puntos y **no hay empates**, ¿cuántas personas obtienen mención honrosa?',
      options: [
        { id: 'A', text: '$8$' },
        { id: 'B', text: '$10$' },
        { id: 'C', text: '$20$' },
        { id: 'D', text: '$40$' }
      ],
      correct: 'B',
      hint: 'El $20\\%$ de $50$ es $10$ personas.',
      answer: '$10$ personas',
      steps: [
        '**Paso 1: Calcular el $20\\%$ de $50$.**\n$$0{,}20 \\cdot 50 = 10\\text{ personas}$$',
        '**Paso 2: Verificar con $P_{80}$.**\nBajo $P_{80}$ queda el $80\\%$ ($40$ personas); sobre él quedan $50 - 40 = 10$ personas.'
      ],
      demreTip: '**Estrategia DEMRE:** En preguntas con «percentil $k$» y «sin empates», el tramo superior es simplemente $(100 - k)\\%$ de $n$.\n\n**Análisis de distractores:**\n• **Opción A ($8$):** Confunde el $84$ o resta mal.\n• **Opción C ($20$):** Toma el porcentaje ($20\\%$) como cantidad.\n• **Opción D ($40$):** Es el $80\\%$ inferior (quienes **no** reciben mención).'
    },
    {
      id: 'g-prob3-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Representar',
      statement: 'El gráfico de frecuencias acumuladas porcentuales ($H_i\\%$) muestra las notas de un colegio. ¿Cuál es aproximadamente la **mediana** ($Q_2$) y el **primer cuartil** ($Q_1$)?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ojiva de frecuencia acumulada porcentual">
        <rect width="430" height="132" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="56" y1="104" x2="396" y2="104" stroke="#111111" stroke-width="1.2"/>
        <line x1="56" y1="104" x2="56" y2="16" stroke="#111111" stroke-width="1.2"/>
        <!-- Líneas guía 25%, 50%, 75% -->
        <g stroke="#BBBBBB" stroke-width="0.8" stroke-dasharray="3 3">
          <line x1="56" y1="84" x2="396" y2="84"/>
          <line x1="56" y1="64" x2="396" y2="64"/>
          <line x1="56" y1="44" x2="396" y2="44"/>
        </g>
        <!-- Puntos: (3,10)->(90,96), (4,25)->(160,84), (5,50)->(230,64), (6,80)->(300,40), (7,100)->(370,24) -->
        <polyline points="90,96 160,84 230,64 300,40 370,24" fill="none" stroke="#111111" stroke-width="2"/>
        <circle cx="90" cy="96" r="3" fill="#111111"/><circle cx="160" cy="84" r="3" fill="#111111"/>
        <circle cx="230" cy="64" r="3" fill="#111111"/><circle cx="300" cy="40" r="3" fill="#111111"/>
        <circle cx="370" cy="24" r="3" fill="#111111"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
          <text x="50" y="87" text-anchor="end">25%</text>
          <text x="50" y="67" text-anchor="end">50%</text>
          <text x="50" y="47" text-anchor="end">75%</text>
          <text x="50" y="27" text-anchor="end">100%</text>
          <text x="90" y="120" text-anchor="middle">3</text><text x="160" y="120" text-anchor="middle">4</text>
          <text x="230" y="120" text-anchor="middle">5</text><text x="300" y="120" text-anchor="middle">6</text>
          <text x="370" y="120" text-anchor="middle">7</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$Q_1 = 4$; $Q_2 = 5$' },
        { id: 'B', text: '$Q_1 = 3$; $Q_2 = 5$' },
        { id: 'C', text: '$Q_1 = 4$; $Q_2 = 6$' },
        { id: 'D', text: '$Q_1 = 5$; $Q_2 = 6$' }
      ],
      correct: 'A',
      hint: 'Cruza horizontalmente desde $25\\%$ y $50\\%$ hasta tocar la curva y baja al eje de notas.',
      answer: '$Q_1 = 4$; $Q_2 = 5$',
      steps: [
        '**Paso 1: Leer $Q_1$ en $H\\% = 25\\%$.**\nLa curva pasa exactamente por el punto $(4, 25\\%) \\implies Q_1 = 4$.',
        '**Paso 2: Leer $Q_2 = Me$ en $H\\% = 50\\%$.**\nLa curva pasa exactamente por el punto $(5, 50\\%) \\implies Q_2 = 5$.'
      ],
      demreTip: '**Estrategia DEMRE:** En una ojiva porcentual, traza las horizontales $25\\%, 50\\%, 75\\%$ con la vista para leer $Q_1, Q_2, Q_3$ en 3 segundos.\n\n**Análisis de distractores:**\n• **Opción B:** Lee $25\\%$ en nota $3$ (que solo acumula $10\\%$).\n• **Opción C:** Lee $50\\%$ en nota $6$ (que acumula $80\\%$).\n• **Opción D:** Desplaza ambos cuartiles una unidad a la derecha.'
    },
    {
      id: 'g-prob3-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Un conjunto de datos tiene $Q_1 = 12$, $Q_2 = 18$ y $Q_3 = 26$. Si a **cada dato** del conjunto se le multiplica por $2$ y luego se le suma $5$, ¿cuál es el nuevo **$RIC$** y la nueva **mediana**?',
      options: [
        { id: 'A', text: '$RIC = 28$; $Me = 41$' },
        { id: 'B', text: '$RIC = 33$; $Me = 41$' },
        { id: 'C', text: '$RIC = 14$; $Me = 36$' },
        { id: 'D', text: '$RIC = 28$; $Me = 36$' }
      ],
      correct: 'A',
      hint: 'Las medidas de **posición** siguen $2x + 5$; las de **dispersión** ($RIC$) solo se multiplican por $2$ (el $+5$ se cancela).',
      answer: '$RIC = 28$; $Me = 41$',
      steps: [
        '**Paso 1: Transformar $Q_1$, $Q_2$ y $Q_3$ por $y = 2x + 5$.**\n• $Q_1\' = 2(12) + 5 = 29$.\n• $Q_2\' = 2(18) + 5 = 41$ (nueva mediana).\n• $Q_3\' = 2(26) + 5 = 57$.',
        '**Paso 2: Calcular el nuevo $RIC$.**\n$$RIC\' = 57 - 29 = 28 = 2 \\cdot (26 - 12)$$'
      ],
      demreTip: '**Estrategia DEMRE:** Sumar una constante ($+5$) **traslada** todos los datos pero **no los separa** más, por lo que no afecta al rango ni al $RIC$.\n\n**Análisis de distractores:**\n• **Opción B ($RIC = 33$):** Suma $+5$ al $RIC$.\n• **Opción C:** Olvida multiplicar el $RIC$ y sumar $5$ a la mediana.\n• **Opción D:** Olvida sumar $+5$ a la mediana.'
    },
    {
      id: 'g-prob3-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'En un grupo de $60$ datos numéricos, $Q_1 = 15$ y $Q_3 = 15$ (ambos cuartiles valen lo mismo). ¿Cuál de las siguientes afirmaciones es **necesariamente verdadera**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 88" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Partición de 60 datos ordenados en 4 tramos de 25%, destacando el 50% central fijo en 15">
        <rect width="430" height="88" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- 4 tramos -->
        <rect x="28" y="28" width="94" height="28" fill="#F4F4F4" stroke="#111111" stroke-width="1"/>
        <rect x="122" y="28" width="188" height="28" fill="#D0D0D0" stroke="#111111" stroke-width="1.3"/>
        <rect x="310" y="28" width="92" height="28" fill="#F4F4F4" stroke="#111111" stroke-width="1"/>
        <!-- Marcas Q1 y Q3 -->
        <line x1="122" y1="18" x2="122" y2="66" stroke="#111111" stroke-width="1.8"/>
        <line x1="310" y1="18" x2="310" y2="66" stroke="#111111" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle" fill="#111111">
          <text x="122" y="14" font-size="8.6" font-weight="700">Q1 = 15</text>
          <text x="310" y="14" font-size="8.6" font-weight="700">Q3 = 15</text>
          <text x="75" y="45" font-size="8.5">≤ 15 (15 datos)</text>
          <text x="216" y="45" font-size="9" font-weight="700">50% central: todos = 15</text>
          <text x="356" y="45" font-size="8.5">≥ 15 (15 datos)</text>
          <text x="215" y="78" font-size="8">n = 60 datos ordenados (el 25% inferior y superior pueden variar libremente)</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: 'Todos los $60$ datos son iguales a $15$.' },
        { id: 'B', text: 'Al menos $30$ datos son iguales a $15$.' },
        { id: 'C', text: 'El promedio de los $60$ datos es $15$.' },
        { id: 'D', text: 'El rango total del grupo es $0$.' }
      ],
      correct: 'B',
      hint: 'Como $Q_1 = Q_3 = 15$, todos los datos desde la posición $15$ hasta la posición $46$ valen $15$!',
      answer: 'Al menos $30$ datos son iguales a $15$.',
      steps: [
        '**Paso 1: Ubicar las posiciones de $Q_1$ y $Q_3$ ($n = 60$).**\n• $Q_1$ está entre $x_{(15)}$ y $x_{(16)}$; como $Q_1 = 15$ y $Q_3 = 15$ en datos ordenados, todo el bloque central cumple $15 \\le x_{(i)} \\le 15 \\implies x_{(i)} = 15$.',
        '**Paso 2: Contar el bloque central.**\nAl menos el $50\\%$ de $60$ ($30$ datos) valen exactamente $15$.',
        '**Paso 3: Descartar A, C y D con contraejemplo.**\nEjemplo: $15$ datos iguales a $1$, $32$ datos iguales a $15$ y $13$ datos iguales a $100$: $Q_1 = Q_3 = 15$, pero ni el promedio es $15$ ni el rango es $0$.'
      ],
      demreTip: '**Estrategia DEMRE:** Si $RIC = 0$ ($Q_1 = Q_3$), eso **no** obliga a que todo el conjunto sea constante: solo garantiza que el **$50\\%$ central** repite ese valor.\n\n**Análisis de distractores:**\n• **Opción A y D:** Exageran lo central a todo el grupo ($100\\%$).\n• **Opción C:** Los extremos pueden arrastrar al promedio muy lejos de $15$.'
    },
    {
      id: 'g-prob3-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Se afirma que «en cualquier conjunto de $100$ datos numéricos distintos, el número de datos estrictamente mayores que $Q_3$ es igual al número de datos estrictamente menores que $Q_1$». ¿Es verdadera esta afirmación?',
      options: [
        { id: 'A', text: 'Sí, porque siempre son $25$ y $25$.' },
        { id: 'B', text: 'No, porque $Q_3$ es siempre mayor que $Q_1$.' },
        { id: 'C', text: 'No, porque pueden ser distintos si hay valores extremos.' },
        { id: 'D', text: 'Sí, porque el $RIC$ siempre es simétrico.' }
      ],
      correct: 'A',
      hint: '¡Lee el supuesto clave: «$100$ datos **distintos**»! Como no hay empates, $Q_1 = \\frac{x_{25} + x_{26}}{2}$ y $Q_3 = \\frac{x_{75} + x_{76}}{2}$.',
      answer: 'Sí, porque al ser todos distintos, hay exactamente $25$ y $25$.',
      steps: [
        '**Paso 1: Usar que los $100$ datos son estrictamente distintos.**\n$x_{(1)} < x_{(2)} < \\dots < x_{(25)} < Q_1 < x_{(26)} < \\dots < x_{(75)} < Q_3 < x_{(76)} < \\dots < x_{(100)}$.',
        '**Paso 2: Contar ambos extremos.**\n• Menores que $Q_1$: $x_{(1)}$ a $x_{(25)} \\implies 25$ datos.\n• Mayores que $Q_3$: $x_{(76)}$ a $x_{(100)} \\implies 25$ datos.'
      ],
      demreTip: '**Estrategia DEMRE:** Con datos **repetidos** sería falsa, pero con $100$ datos **distintos** (múltiplo de $4$) la partición es exactamente $25 - 25 - 25 - 25$.\n\n**Análisis de distractores:**\n• **Opción B:** Irrelevante para el conteo.\n• **Opción C:** Los outliers cambian el *valor* de $Q_1, Q_3$, no la *cantidad* de datos en cada tramo.\n• **Opción D:** El $RIC$ no tiene por qué ser simétrico.'
    },
    {
      id: 'g-prob3-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'De un grupo de $20$ datos ordenados, se reemplaza el dato **mayor** ($x_{(20)} = 40$) por $x_{(20)} = 400$, sin alterar ninguno de los otros $19$ datos. ¿Cuáles de las siguientes medidas **NO cambian**?',
      options: [
        { id: 'A', text: 'Solo la mediana ($Q_2$).' },
        { id: 'B', text: '$Q_1$, $Q_2$, $Q_3$ y el $RIC$.' },
        { id: 'C', text: 'El promedio y el rango total.' },
        { id: 'D', text: 'Solo $Q_1$ y $Q_2$.' }
      ],
      correct: 'B',
      hint: 'En $n = 20$, $Q_3$ usa las posiciones $15$ y $16$; la posición $20$ ni siquiera se toca.',
      answer: '$Q_1$, $Q_2$, $Q_3$ y el $RIC$.',
      steps: [
        '**Paso 1: Revisar qué posiciones usan los cuartiles ($n = 20$).**\n• $Q_1$: posiciones $5$ y $6$.\n• $Q_2$: posiciones $10$ y $11$.\n• $Q_3$: posiciones $15$ y $16$.',
        '**Paso 2: Verificar el impacto del cambio en $x_{(20)}$.**\nNingún cuartil usa la posición $20$, por lo tanto **$Q_1$, $Q_2$, $Q_3$ y $RIC$ permanecen intactos**. En cambio, el **promedio** y el **rango** sí aumentan drásticamente.'
      ],
      demreTip: '**Estrategia DEMRE:** Esta es la razón por la cual la mediana y el $RIC$ se llaman medidas **robustas**: son inmunes a datos extremos.\n\n**Análisis de distractores:**\n• **Opción A y D:** Subestiman que $Q_3$ tampoco usa $x_{(20)}$.\n• **Opción C:** Precisamente el promedio y el rango son los que **SÍ** cambian.'
    },
    {
      id: 'g-prob3-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'En una prueba nacional rendida por $200$ estudiantes, una universidad exige ubicarse **sobre el percentil $85$**. ¿Cuál es el máximo número de estudiantes que podría estar **por debajo o igual** a ese corte, y cuál es el mínimo porcentaje que cumple la exigencia si no hay empates?',
      options: [
        { id: 'A', text: '$170$ estudiantes; $15\\%$' },
        { id: 'B', text: '$170$ estudiantes; $85\\%$' },
        { id: 'C', text: '$30$ estudiantes; $15\\%$' },
        { id: 'D', text: '$180$ estudiantes; $10\\%$' }
      ],
      correct: 'A',
      hint: '$85\\%$ de $200 = 170$ estudiantes; complemento $= 15\\%$.',
      answer: '$170$ estudiantes; $15\\%$',
      steps: [
        '**Paso 1: Calcular el $85\\%$ de $200$.**\n$$0{,}85 \\cdot 200 = 170\\text{ estudiantes}$$',
        '**Paso 2: Calcular el tramo superior (sin empates).**\n$$100\\% - 85\\% = 15\\% \\quad (30\\text{ estudiantes})$$'
      ],
      demreTip: '**Estrategia DEMRE:** $85\\%$ de $200$ es simplemente el doble de $85$ ($170$).\n\n**Análisis de distractores:**\n• **Opción B:** Confunde el tramo inferior ($85\\%$) con el superior ($15\\%$).\n• **Opción C:** Entrega el número del tramo superior ($30$) en vez del inferior ($170$).\n• **Opción D:** Usa $P_{90}$ en vez de $P_{85}$.'
    }
  ]
};

export default CUARTILES_CHAPTER;
