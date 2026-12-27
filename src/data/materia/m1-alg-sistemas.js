/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo II: Álgebra y Funciones
 * Capítulo 06: Sistemas de Ecuaciones 2×2
 */

const INTERSECCION_SISTEMA_SVG = `
<svg viewBox="0 0 760 228" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Representación geométrica de un sistema 2x2: dos rectas cortándose en (2, 3)">
  <rect x="0" y="0" width="760" height="228" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="26" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">SOLUCIÓN DE UN SISTEMA 2×2 · PUNTO DONDE AMBAS RECTAS SE INTERSECTAN</text>

  <!-- Plano cartesiano: x in [0, 5] -> 48px/u; y in [0, 6] -> 23px/u -->
  <g transform="translate(88, 48)">
    <g stroke="#E5DEC9" stroke-width="0.9">
      <line x1="0" y1="23" x2="240" y2="23"/><line x1="0" y1="46" x2="240" y2="46"/>
      <line x1="0" y1="69" x2="240" y2="69"/><line x1="0" y1="92" x2="240" y2="92"/>
      <line x1="0" y1="115" x2="240" y2="115"/>
      <line x1="48" y1="0" x2="48" y2="138"/><line x1="96" y1="0" x2="96" y2="138"/>
      <line x1="144" y1="0" x2="144" y2="138"/><line x1="192" y1="0" x2="192" y2="138"/>
      <line x1="240" y1="0" x2="240" y2="138"/>
    </g>
    <line x1="0" y1="138" x2="254" y2="138" stroke="#1C1917" stroke-width="1.8"/>
    <polygon points="252,133 252,143 262,138" fill="#1C1917"/>
    <line x1="0" y1="138" x2="0" y2="-8" stroke="#1C1917" stroke-width="1.8"/>
    <polygon points="-5,-6 5,-6 0,-16" fill="#1C1917"/>
    <!-- Recta 1: x + y = 5 -> (0,5)=(0,23) a (5,0)=(240,138) -->
    <line x1="0" y1="23" x2="240" y2="138" stroke="#16382C" stroke-width="2.5"/>
    <!-- Recta 2: y = x + 1 -> (0,1)=(0,115) a (5,6)=(240,0) -->
    <line x1="0" y1="115" x2="240" y2="0" stroke="#7D2638" stroke-width="2.5"/>
    <!-- Intersección (2, 3) -> (96, 69) -->
    <line x1="96" y1="69" x2="96" y2="138" stroke="#A67C37" stroke-width="1.3" stroke-dasharray="4 3"/>
    <line x1="0" y1="69" x2="96" y2="69" stroke="#A67C37" stroke-width="1.3" stroke-dasharray="4 3"/>
    <circle cx="96" cy="69" r="5.5" fill="#A67C37" stroke="#FFFFFF" stroke-width="1.6"/>
    <text x="96" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.2" font-weight="700" fill="#8C6528">(2, 3)</text>
    <g font-family="IBM Plex Mono, monospace" font-size="9.2" fill="#1C1917" text-anchor="middle">
      <text x="0" y="153">0</text><text x="48" y="153">1</text><text x="96" y="153" font-weight="700" fill="#8C6528">2</text>
      <text x="144" y="153">3</text><text x="192" y="153">4</text><text x="240" y="153">5</text>
      <text x="-10" y="141" text-anchor="end">0</text><text x="-10" y="118" text-anchor="end">1</text>
      <text x="-10" y="72" text-anchor="end" font-weight="700" fill="#8C6528">3</text>
      <text x="-10" y="26" text-anchor="end">5</text>
    </g>
    <text x="265" y="142" font-family="Newsreader, Georgia, serif" font-size="13" font-weight="700" font-style="italic" fill="#1C1917">x</text>
    <text x="-12" y="-12" font-family="Newsreader, Georgia, serif" font-size="13" font-weight="700" font-style="italic" fill="#1C1917">y</text>
  </g>

  <!-- Panel derecho -->
  <rect x="404" y="52" width="326" height="148" rx="10" fill="#FFFFFF" stroke="#DFD5C3" stroke-width="1.4"/>
  <text x="567" y="78" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.8" font-weight="700" fill="#16382C">COMPROBACIÓN SIMULTÁNEA</text>
  <line x1="424" y1="88" x2="710" y2="88" stroke="#DFD5C3" stroke-width="1"/>
  <g font-family="IBM Plex Mono, monospace" font-size="11.2" text-anchor="middle">
    <text x="567" y="113" fill="#16382C" font-weight="700">L₁: x + y = 5   →   2 + 3 = 5 ✓</text>
    <text x="567" y="137" fill="#7D2638" font-weight="700">L₂: y = x + 1   →   3 = 2 + 1 ✓</text>
  </g>
  <line x1="424" y1="152" x2="710" y2="152" stroke="#DFD5C3" stroke-width="1"/>
  <text x="567" y="176" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.4" fill="#5A5347">La solución es el par ordenado único (x, y) = (2, 3)</text>
</svg>`;

const TRES_POSICIONES_RECTAS_SVG = `
<svg viewBox="0 0 760 198" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tres posiciones relativas de rectas en sistemas 2x2: secantes, paralelas y coincidentes">
  <rect x="0" y="0" width="760" height="198" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="25" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">INTERPRETACIÓN GEOMÉTRICA Y CRITERIO DE COEFICIENTES · a₁x + b₁y = c₁ ; a₂x + b₂y = c₂</text>

  <!-- Caso 1: Secantes -->
  <g transform="translate(28, 44)">
    <rect x="0" y="0" width="222" height="134" rx="9" fill="#FFFFFF" stroke="#16382C" stroke-width="1.5"/>
    <line x1="56" y1="74" x2="174" y2="74" stroke="#BBAE97" stroke-width="1"/>
    <line x1="76" y1="14" x2="76" y2="86" stroke="#BBAE97" stroke-width="1"/>
    <line x1="54" y1="68" x2="168" y2="20" stroke="#16382C" stroke-width="2.2"/>
    <line x1="60" y1="22" x2="168" y2="70" stroke="#7D2638" stroke-width="2.2"/>
    <circle cx="113" cy="44" r="4.5" fill="#A67C37" stroke="#FFFFFF" stroke-width="1.2"/>
    <text x="111" y="99" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.4" font-weight="700" fill="#16382C">SOLUCIÓN ÚNICA (Secantes)</text>
    <text x="111" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.8" fill="#1C1917">a₁ / a₂  ≠  b₁ / b₂</text>
  </g>

  <!-- Caso 2: Paralelas -->
  <g transform="translate(269, 44)">
    <rect x="0" y="0" width="222" height="134" rx="9" fill="#FFFFFF" stroke="#7D2638" stroke-width="1.5"/>
    <line x1="56" y1="74" x2="174" y2="74" stroke="#BBAE97" stroke-width="1"/>
    <line x1="76" y1="14" x2="76" y2="86" stroke="#BBAE97" stroke-width="1"/>
    <line x1="56" y1="60" x2="168" y2="18" stroke="#16382C" stroke-width="2.2"/>
    <line x1="56" y1="78" x2="168" y2="36" stroke="#7D2638" stroke-width="2.2"/>
    <text x="111" y="99" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.4" font-weight="700" fill="#7D2638">SIN SOLUCIÓN (Paralelas)</text>
    <text x="111" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.8" fill="#1C1917">a₁ / a₂  =  b₁ / b₂  ≠  c₁ / c₂</text>
  </g>

  <!-- Caso 3: Coincidentes -->
  <g transform="translate(510, 44)">
    <rect x="0" y="0" width="222" height="134" rx="9" fill="#FFFFFF" stroke="#A67C37" stroke-width="1.5"/>
    <line x1="56" y1="74" x2="174" y2="74" stroke="#BBAE97" stroke-width="1"/>
    <line x1="76" y1="14" x2="76" y2="86" stroke="#BBAE97" stroke-width="1"/>
    <line x1="56" y1="68" x2="168" y2="20" stroke="#16382C" stroke-width="3.6" opacity="0.7"/>
    <line x1="56" y1="68" x2="168" y2="20" stroke="#A67C37" stroke-width="1.6" stroke-dasharray="5 3"/>
    <text x="111" y="99" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.4" font-weight="700" fill="#8C6528">INFINITAS (Coincidentes)</text>
    <text x="111" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.8" fill="#1C1917">a₁ / a₂  =  b₁ / b₂  =  c₁ / c₂</text>
  </g>
</svg>`;

const PUNTO_EQUILIBRIO_SVG = `
<svg viewBox="0 0 760 198" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Punto de equilibrio entre costos totales e ingresos en un sistema 2x2">
  <rect x="0" y="0" width="760" height="198" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="25" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">APLICACIÓN PAES · PUNTO DE EQUILIBRIO ENTRE COSTOS E INGRESOS</text>

  <g transform="translate(88, 44)">
    <line x1="0" y1="120" x2="310" y2="120" stroke="#1C1917" stroke-width="1.6"/>
    <line x1="0" y1="120" x2="0" y2="0" stroke="#1C1917" stroke-width="1.6"/>
    <!-- Costos: C(q) = 20 + 0.5q -> (0, 96) a (100, 36) -->
    <line x1="0" y1="96" x2="300" y2="36" stroke="#7D2638" stroke-width="2.4"/>
    <!-- Ingresos: I(q) = q -> (0, 120) a (100, 0) -> cruzan en q=40 -> x=120, y=72 -->
    <line x1="0" y1="120" x2="200" y2="0" stroke="#16382C" stroke-width="2.4"/>
    <line x1="120" y1="72" x2="120" y2="120" stroke="#A67C37" stroke-width="1.3" stroke-dasharray="4 3"/>
    <circle cx="120" cy="72" r="5" fill="#A67C37" stroke="#FFFFFF" stroke-width="1.5"/>
    <text x="120" y="136" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.2" font-weight="700" fill="#8C6528">q₀ (equilibrio)</text>
    <text x="58" y="102" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#7D2638">Pérdida</text>
    <text x="206" y="42" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#16382C">Ganancia</text>
    <text x="304" y="39" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#7D2638">Costos</text>
    <text x="206" y="8" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#16382C">Ingresos</text>
    <text x="-10" y="99" text-anchor="end" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#7D2638">CF</text>
  </g>

  <rect x="470" y="54" width="260" height="114" rx="10" fill="#FFFFFF" stroke="#DFD5C3" stroke-width="1.4"/>
  <text x="600" y="79" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#16382C">INTERPRETACIÓN</text>
  <line x1="488" y1="88" x2="712" y2="88" stroke="#DFD5C3" stroke-width="1"/>
  <text x="600" y="112" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" fill="#1C1917">• Antes de q₀: Costos &gt; Ingresos</text>
  <text x="600" y="131" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#8C6528">• En q₀: Costos = Ingresos (sistema)</text>
  <text x="600" y="150" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" fill="#16382C">• Después de q₀: Ingresos &gt; Costos</text>
</svg>`;

const SISTEMAS_CHAPTER = {
  id: 'm1-alg-sistemas',
  axisId: 'm1-algebra',
  chapterNum: '06',
  volumeTitle: 'Tomo II · Eje de Álgebra y Funciones',
  unit: 'Sistemas de ecuaciones lineales (2×2)',
  title: 'Sistemas de Ecuaciones 2×2',
  symbol: '2×2',
  subtitle: 'Métodos de reducción, sustitución e igualación, interpretación geométrica (rectas secantes, paralelas y coincidentes), criterio de coeficientes y planteo PAES.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '50–65 min',
  demreWeight: 'Alta frecuencia PAES M1 (3–5 ítems directos cada admisión)',
  symbology: [
    { symbol: '$\\begin{cases} a_1x + b_1y = c_1 \\\\ a_2x + b_2y = c_2 \\end{cases}$', reading: 'Sistema lineal $2 \\times 2$', meaning: 'Dos ecuaciones de primer grado con las mismas dos incógnitas ($x$ e $y$) que deben cumplirse **simultáneamente**.' },
    { symbol: '$(x_0, y_0)$', reading: 'Par ordenado solución', meaning: 'Único par de valores reales que satisface **ambas** ecuaciones y corresponde al punto de corte de sus rectas.' },
    { symbol: '$L_1 \\cap L_2$', reading: 'Intersección de rectas', meaning: 'Conjunto de puntos comunes entre ambas rectas en el plano cartesiano.' },
    { symbol: '$L_1 \\parallel L_2$', reading: 'Rectas paralelas', meaning: 'Igual pendiente y distinto intercepto: el sistema **no tiene solución**.' },
    { symbol: '$L_1 \\equiv L_2$', reading: 'Rectas coincidentes', meaning: 'Una ecuación es múltiplo exacto de la otra: **infinitas soluciones**.' },
    { symbol: '$\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}$', reading: 'Criterio de solución única', meaning: 'Los coeficientes de $x$ e $y$ no son proporcionales; las rectas se cortan en un solo punto.' },
    { symbol: '$a_1x + b_1y = c_1$', reading: 'Forma estándar', meaning: 'Ordenar siempre $x$, luego $y$, luego $=$ y término libre antes de aplicar reducción o el criterio.' },
    { symbol: '$E_1, E_2$', reading: 'Etiquetas de ecuaciones', meaning: 'Permite indicar operaciones limpias como $2E_1 - E_2$ para eliminar una incógnita.' },
    { symbol: '$\\varnothing$', reading: 'Sistema incompatible', meaning: 'Sin solución; ocurre al llegar a una contradicción como $0 = 5$.' },
    { symbol: '$\\Delta = a_1b_2 - a_2b_1$', reading: 'Determinante $2 \\times 2$', meaning: 'Si $\\Delta \\neq 0$, el sistema tiene exactamente una solución única.' },
    { symbol: '$\\iff$', reading: 'Equivalente a', meaning: 'Multiplicar toda una ecuación por un número no nulo conserva intacta la recta y la solución.' }
  ],
  objectives: [
    'Comprender el significado algebraico y geométrico de resolver un sistema $2 \\times 2$ como la intersección de dos rectas en el plano cartesiano.',
    'Dominar los tres métodos clásicos (**reducción, sustitución e igualación**), eligiendo el más veloz según la forma del sistema.',
    'Clasificar un sistema (solución única, infinitas soluciones o sin solución) mediante el criterio de razones $\\frac{a_1}{a_2},\\; \\frac{b_1}{b_2},\\; \\frac{c_1}{c_2}$ y hallar parámetros $k$.',
    'Aplicar atajos PAES para encontrar combinaciones lineales como $x + y$ o $x - y$ sumando o restando ecuaciones directamente.',
    'Modelar problemas DEMRE de compras mixtas, monedas/billetes, edades, geometría y puntos de equilibrio entre costos e ingresos.'
  ],
  sections: [
    {
      id: 'sec-6-1',
      num: '6.1',
      title: '¿Qué es un sistema 2×2 y su solución gráfica?',
      summary: 'Una ecuación lineal en dos variables es una recta; resolver dos a la vez es encontrar dónde se cruzan.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Una sola ecuación lineal con dos incógnitas, como $x + y = 5$, tiene **infinitas soluciones** que forman una línea recta en el plano cartesiano. Cuando exigimos que **dos** ecuaciones lineales se cumplan al mismo tiempo, formamos un **sistema $2 \\times 2$**, y su solución es el punto $(x_0, y_0)$ donde ambas rectas se encuentran.'
        },
        {
          type: 'svg',
          caption: 'Figura 6.1 — Intersección de las rectas $x + y = 5$ e $y = x + 1$ en el único punto común $(2, 3)$.',
          markup: INTERSECCION_SISTEMA_SVG
        }
      ]
    },
    {
      id: 'sec-6-2',
      num: '6.2',
      title: 'Método de reducción (eliminación): el más rápido en PAES',
      summary: 'Cómo igualar coeficientes opuestos en una incógnita y eliminarla sumando o restando ambas ecuaciones.',
      blocks: [
        {
          type: 'paragraph',
          text: 'En la PAES M1, el **método de reducción** suele ser el camino más corto y con menos fracciones. Consiste en multiplicar una o ambas ecuaciones por constantes adecuadas para que una misma incógnita quede con **coeficientes opuestos** (ej. $+6y$ y $-6y$), y luego **sumar verticalmente** las dos ecuaciones.'
        },
        {
          type: 'list',
          items: [
            '**1. Ordena** ambas ecuaciones en la forma $ax + by = c$.',
            '**2. Elige la incógnita más cómoda** (coeficientes más pequeños o de signos ya opuestos).',
            '**3. Multiplica** *toda* la ecuación (¡incluido el término independiente $c$!) por el factor necesario.',
            '**4. Suma verticalmente** para cancelar esa incógnita y despeja la que queda.',
            '**5. Sustituye** en la ecuación original más simple para hallar la segunda incógnita y comprueba en la otra.'
          ]
        }
      ]
    },
    {
      id: 'sec-6-3',
      num: '6.3',
      title: 'Métodos de sustitución e igualación: cuándo elegir cada uno',
      summary: 'Comparación práctica de los tres métodos algebraicos para ahorrar minutos valiosos en la prueba.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 6.1 — Guía estratégica para elegir el método óptimo en 3 segundos',
          headers: ['Método', 'Cuándo conviene usarlo', 'Ejemplo ideal'],
          rows: [
            ['**Reducción**', 'Ambas ecuaciones vienen en forma estándar $ax + by = c$', '$3x + 2y = 12$; $5x - 2y = 4$'],
            ['**Sustitución**', 'Una incógnita ya está despejada o tiene coeficiente $1$ o $-1$', '$y = 2x - 1$; $3x + y = 9$'],
            ['**Igualación**', 'La misma variable aparece despejada en **ambas** ecuaciones', '$y = 4x + 5$; $y = 3x + 8$']
          ]
        }
      ]
    },
    {
      id: 'sec-6-4',
      num: '6.4',
      title: 'Interpretación geométrica y criterio de existencia de soluciones',
      summary: 'Cómo saber sin resolver el sistema si tiene una, ninguna o infinitas soluciones.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Al graficar dos rectas en el plano cartesiano solo pueden ocurrir **tres situaciones geométricas**: se cruzan en un punto, son paralelas y nunca se tocan, o están una exactamente encima de la otra. El **criterio de razones entre coeficientes** (con las ecuaciones ordenadas como $a_1x + b_1y = c_1$ y $a_2x + b_2y = c_2$) distingue los tres casos al instante.'
        },
        {
          type: 'svg',
          caption: 'Figura 6.2 — Clasificación algebraica y geométrica completa de un sistema lineal $2 \\times 2$.',
          markup: TRES_POSICIONES_RECTAS_SVG
        },
        {
          type: 'strategy',
          label: 'Alerta DEMRE · ¡Ordena antes de aplicar las razones!',
          text: 'Si una ecuación viene como $y = 2x + 3$ y la otra como $4x - 2y = 5$, **primero** escríbelas en el mismo orden ($2x - y = -3$ y $4x - 2y = 5$). Recién entonces compara $\\frac{2}{4} = \\frac{-1}{-2} \\neq \\frac{-3}{5}$ (rectas paralelas, sin solución).'
        }
      ]
    },
    {
      id: 'sec-6-5',
      num: '6.5',
      title: 'Atajos PAES: hallar x + y o x − y sin resolver todo el sistema',
      summary: 'Cuando la pregunta pide una suma o diferencia de incógnitas, una sola operación entre ecuaciones entrega la respuesta.',
      blocks: [
        {
          type: 'formula',
          label: 'Ejemplo de atajo directo (cero despejes)',
          text: '$$\\begin{cases} 7x + 3y = 29 \\\\ 3x + 7y = 21 \\end{cases} \\;\\xrightarrow{\\text{sumar}}\\ 10x + 10y = 50 \\implies x + y = 5$$'
        },
        {
          type: 'paragraph',
          text: 'De igual manera, si restas ambas ecuaciones obtienes $4x - 4y = 8 \\implies x - y = 2$. ¡Observa siempre si los coeficientes de $x$ e $y$ son simétricos o tienen suma/resta uniforme antes de lanzarte a resolver!'
        }
      ]
    },
    {
      id: 'sec-6-6',
      num: '6.6',
      title: 'Modelamiento PAES y punto de equilibrio',
      summary: 'Traducción de compras mixtas, monedas/billetes y comparación entre costos e ingresos de un emprendimiento.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 6.3 — El punto de equilibrio $q_0$ en un negocio es la intersección entre las rectas de costos totales e ingresos totales.',
          markup: PUNTO_EQUILIBRIO_SVG
        },
        {
          type: 'table',
          caption: 'Tabla 6.2 — Estructuras típicas de planteo en sistemas 2×2 PAES M1',
          headers: ['Contexto', 'Ecuación 1 (cantidad / relación)', 'Ecuación 2 (valor / total)'],
          rows: [
            ['Billetes o monedas', '$x + y = \\text{total de piezas}$', '$v_1 x + v_2 y = \\text{dinero total}$'],
            ['Entradas / frutas', '$x + y = \\text{total kg o entradas}$', '$p_1 x + p_2 y = \\text{costo total}$'],
            ['Suma y diferencia', '$x + y = S$', '$x - y = D$'],
            ['Costos vs. ingresos', '$C = CF + cv \\cdot q$', '$I = p \\cdot q$ (igualar $C = I$)']
          ]
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'ex-6-1',
      code: 'Ejemplo 6.1',
      title: 'Método de reducción con multiplicación en ambas filas',
      difficulty: 'Básico',
      statement: 'Resuelve el siguiente sistema de ecuaciones:\n$$\\begin{cases} 3x + 2y = 16 \\\\ 2x - 5y = -2 \\end{cases}$$',
      steps: [
        '**Paso 1: Elegir eliminar $y$ (ya tienen signos opuestos $+$ y $-$).**\nMultiplicamos $E_1$ por $5$ y $E_2$ por $2$ para obtener $+10y$ y $-10y$:\n$$\\begin{cases} 15x + 10y = 80 \\\\ 4x - 10y = -4 \\end{cases}$$',
        '**Paso 2: Sumar ambas ecuaciones verticalmente.**\n$$19x = 76 \\implies x = \\dfrac{76}{19} = 4$$',
        '**Paso 3: Reemplazar $x = 4$ en $E_1$ y comprobar en $E_2$.**\n$3(4) + 2y = 16 \\implies 2y = 4 \\implies y = 2$.\nComprobación en $E_2$: $2(4) - 5(2) = 8 - 10 = -2$. ✓'
      ],
      answer: '$(x, y) = (4, 2)$.',
      takeaway: 'Si dos variables ya tienen signos opuestos, elimínalas sumando: es mucho más seguro que restar.'
    },
    {
      id: 'ex-6-2',
      code: 'Ejemplo 6.2',
      title: 'Método de igualación para dos tarifas o modelos',
      difficulty: 'Básico',
      statement: 'Determina el punto de intersección de las rectas $y = 4x + 5$ e $y = 3x + 8$.',
      steps: [
        '**Paso 1: Igualar ambas expresiones de $y$.**\n$$4x + 5 = 3x + 8$$',
        '**Paso 2: Despejar $x$.**\n$$4x - 3x = 8 - 5 \\implies x = 3$$',
        '**Paso 3: Hallar $y$ en cualquiera de las dos y comprobar en la otra.**\n$y = 4(3) + 5 = 17$. Comprobación: $3(3) + 8 = 17$. ✓'
      ],
      answer: '$(3, 17)$.',
      takeaway: 'Cuando ambas ecuaciones vienen escritas como $y = \\dots$, el método de igualación resuelve el sistema en dos líneas.'
    },
    {
      id: 'ex-6-3',
      code: 'Ejemplo 6.3',
      title: 'Parámetro $k$ para un sistema sin solución (rectas paralelas)',
      difficulty: 'Intermedio',
      statement: '¿Para qué valor real de $k$ el siguiente sistema **no tiene solución**?\n$$\\begin{cases} 6x - 4y = 10 \\\\ 3x + ky = 8 \\end{cases}$$',
      steps: [
        '**Paso 1: Aplicar el criterio de rectas paralelas.**\n$$\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}$$',
        '**Paso 2: Igualar las dos primeras razones.**\n$$\\dfrac{6}{3} = \\dfrac{-4}{k} \\implies 2 = \\dfrac{-4}{k} \\implies k = -2$$',
        '**Paso 3: Comprobar que la tercera razón sea distinta.**\n$\\dfrac{c_1}{c_2} = \\dfrac{10}{8} = 1,25 \\neq 2$. ✓\n(Efectivamente son paralelas distintas, **sin solución**.)'
      ],
      answer: '$k = -2$.',
      takeaway: 'Siempre comprueba la desigualdad con $\\frac{c_1}{c_2}$: si las tres razones fueran iguales, serían rectas coincidentes (infinitas soluciones).'
    },
    {
      id: 'ex-6-4',
      code: 'Ejemplo 6.4',
      title: 'Atajo de combinación lineal sin despejar x ni y',
      difficulty: 'Tipo PAES',
      statement: 'Dado el sistema:\n$$\\begin{cases} 5x + 3y = 31 \\\\ 3x + 5y = 25 \\end{cases}$$\n¿cuál es el valor exacto de **$x^2 - y^2$**?',
      steps: [
        '**Paso 1: Recordar que $x^2 - y^2 = (x + y)(x - y)$.**\n¡No necesitamos hallar $x$ ni $y$ por separado!',
        '**Paso 2: Sumar ambas ecuaciones para obtener $x + y$.**\n$$8x + 8y = 56 \\implies x + y = 7$$',
        '**Paso 3: Restar ambas ecuaciones ($E_1 - E_2$) para obtener $x - y$.**\n$$2x - 2y = 6 \\implies x - y = 3$$',
        '**Paso 4: Multiplicar ambos resultados.**\n$$x^2 - y^2 = 7 \\cdot 3 = 21$$\n(Verificación: $x = 5, y = 2 \\Rightarrow 25 - 4 = 21$. ✓)'
      ],
      answer: '$21$.',
      takeaway: 'Combinar capítulos (sistemas + productos notables) es una firma típica de los ítems de mayor puntaje en la PAES M1.'
    },
    {
      id: 'ex-6-5',
      code: 'Ejemplo 6.5',
      title: 'Problema de billetes y conteo total (estilo DEMRE)',
      difficulty: 'Avanzado',
      statement: 'En una alcancía hay un total de **$18$ billetes** entre billetes de \\$2.000 y de \\$5.000, sumando exactamente **\\$60.000**. ¿Cuántos billetes de cada tipo hay?',
      steps: [
        '**Paso 1: Definir las incógnitas y plantear las dos ecuaciones.**\nSea $x$ la cantidad de billetes de \\$2.000 e $y$ la de \\$5.000:\n$$\\begin{cases} x + y = 18 \\\\ 2.000x + 5.000y = 60.000 \\end{cases}$$',
        '**Paso 2: Simplificar la segunda ecuación dividiendo por $1.000$.**\n$$2x + 5y = 60$$',
        '**Paso 3: Multiplicar la primera por $-2$ y sumar verticalmente.**\n$$(-2x - 2y) + (2x + 5y) = -36 + 60 \\implies 3y = 24 \\implies y = 8$$',
        '**Paso 4: Hallar $x$ y verificar.**\n$x = 18 - 8 = 10$. Total: $10(2.000) + 8(5.000) = 20.000 + 40.000 = \\$60.000$. ✓'
      ],
      answer: '$10$ billetes de \\$2.000 y $8$ billetes de \\$5.000.',
      takeaway: 'Dividir primero la ecuación de dinero por $1.000$ convierte montos grandes en coeficientes pequeños y manejables en segundos.'
    }
  ],
  demreQuestionIds: ['M1-2026-35', 'M1-2026-36', 'M1-REG26-34', 'M1-2027-33'],
  traps: [
    {
      title: 'Olvidar multiplicar el lado derecho ($c$) en reducción',
      wrong: '$x + 2y = 5 \\xrightarrow{\\cdot 3} 3x + 6y = 5$',
      right: '$x + 2y = 5 \\xrightarrow{\\cdot 3} 3x + 6y = 15$',
      explanation: 'Al amplificar una ecuación deben multiplicarse **los tres términos**: el de $x$, el de $y$ y el término constante.'
    },
    {
      title: 'No cambiar todos los signos al restar dos ecuaciones',
      wrong: '$(3x + 2y) - (3x - 5y) = -3y$',
      right: '$(3x + 2y) - (3x - 5y) = +7y$',
      explanation: 'Al restar una fila completa, es más seguro multiplicar la segunda fila por $-1$ y **sumar** verticalmente.'
    },
    {
      title: 'Aplicar razones de coeficientes sin ordenar las ecuaciones',
      wrong: 'Comparar $2x + y = 4$ con $y = -2x + 4$ sin alinear',
      right: 'Alinear ambos como $2x + y = 4$ y $2x + y = 4$ (coincidentes)',
      explanation: 'Ambas ecuaciones deben estar exactamente en la misma estructura $ax + by = c$ antes de dividir coeficientes.'
    },
    {
      title: 'Intercambiar los valores de $x$ e $y$ en la respuesta final',
      wrong: 'Piden «cantidad de adultos ($y$)» y se responde $x$',
      right: 'Anotar junto a cada letra su significado desde la línea 1',
      explanation: 'Etiquetar claramente qué representa cada variable evita marcar el par invertido en preguntas de planteo.'
    }
  ],
  formulas: [
    {
      groupTitle: 'Forma estándar y solución',
      items: [
        { name: 'Sistema lineal $2 \\times 2$', expr: '$a_1x+b_1y=c_1 \\;;\\; a_2x+b_2y=c_2$', note: 'Ordenar siempre $x$, $y$, $= c$' },
        { name: 'Solución simultánea', expr: '$(x_0, y_0) \\in L_1 \\cap L_2$', note: 'Verifica **ambas** ecuaciones a la vez' },
        { name: 'Operación elemental', expr: '$E_1 \\mapsto k \\cdot E_1 \\quad (k \\neq 0)$', note: 'Multiplica **todos** los términos' }
      ]
    },
    {
      groupTitle: 'Métodos algebraicos de resolución',
      items: [
        { name: 'Reducción (eliminación)', expr: 'Igualar coef. opuestos y sumar', note: 'El más rápido para $ax + by = c$' },
        { name: 'Sustitución', expr: 'Despejar $x$ o $y$ y reemplazar en la otra', note: 'Ideal si algún coef. es $1$ o $-1$' },
        { name: 'Igualación', expr: '$f(x) = g(x)$ si $y=f(x)$ e $y=g(x)$', note: 'Ideal para intersección de rectas' },
        { name: 'Cramer (referencia)', expr: '$x = \\frac{c_1b_2-c_2b_1}{a_1b_2-a_2b_1}$', note: 'Solo si $\\Delta = a_1b_2 - a_2b_1 \\neq 0$' }
      ]
    },
    {
      groupTitle: 'Criterio de existencia (3 casos)',
      items: [
        { name: 'Única solución (secantes)', expr: '$\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}$', note: 'Compatible determinado ($\\Delta \\neq 0$)' },
        { name: 'Sin solución (paralelas)', expr: '$\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}$', note: 'Incompatible ($\\text{CS} = \\varnothing$)' },
        { name: 'Infinitas sol. (coincidentes)', expr: '$\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}$', note: 'Una fila es múltiplo exacto de la otra' },
        { name: 'En forma $y = mx + n$', expr: '$m_1 \\neq m_2$: única; $m_1 = m_2, n_1 \\neq n_2$: 0', note: '$m_1 = m_2, n_1 = n_2$: infinitas' }
      ]
    },
    {
      groupTitle: 'Atajos de combinación lineal PAES',
      items: [
        { name: 'Sistema simétrico ($+$)', expr: '$ax+by=c_1,\\; bx+ay=c_2 \\Rightarrow x+y=\\frac{c_1+c_2}{a+b}$', note: 'Suma ambas filas directamente' },
        { name: 'Sistema simétrico ($-$)', expr: '$x - y = \\dfrac{c_1 - c_2}{a - b}$', note: 'Resta $E_1 - E_2$ directamente' },
        { name: 'Suma y diferencia dadas', expr: '$x+y=S,\\; x-y=D \\Rightarrow x=\\frac{S+D}{2},\\; y=\\frac{S-D}{2}$', note: 'Resuelve en 2 segundos' },
        { name: 'Producto notable puente', expr: '$x^2 - y^2 = (x + y)(x - y)$', note: 'No requiere despejar $x$ ni $y$' }
      ]
    },
    {
      groupTitle: 'Modelos clásicos de planteo',
      items: [
        { name: 'Monedas / billetes', expr: '$x + y = N \\;;\\; v_1 x + v_2 y = M$', note: 'Simplifica dividiendo por $100$ o $1.000$' },
        { name: 'Compras mixtas', expr: '$x + y = Q \\;;\\; p_1 x + p_2 y = T$', note: 'Distingue unidades vs. precios' },
        { name: 'Punto de equilibrio', expr: '$C(q) = I(q) \\iff CF + cv \\cdot q = p \\cdot q$', note: '$q_0 = \\dfrac{CF}{p - cv}$' },
        { name: 'Geometría rectangular', expr: '$L + A = P/2 \\;;\\; L - A = d$', note: 'Usa semiperímetro' }
      ]
    },
    {
      groupTitle: 'Porcentajes y mezclas en 2×2',
      items: [
        { name: 'Relación porcentual', expr: '«$x$ es $30\\%$ menor que $y$» $\\iff x = 0,7y$', note: 'Convierte porcentaje a decimal antes' },
        { name: 'Mezcla de soluciones', expr: '$x + y = V \\;;\\; c_1 x + c_2 y = c_f V$', note: 'Conservación del soluto' },
        { name: 'Vel. corriente / viento', expr: '$v_b + v_c = v_{\\text{favor}} \\;;\\; v_b - v_c = v_{\\text{contra}}$', note: 'Mismo patrón de suma/resta' },
        { name: 'Cambio de variable', expr: '$u = \\dfrac{1}{x},\\; v = \\dfrac{1}{y}$', note: 'Linealiza sistemas fraccionarios' },
        { name: 'Edades en $2 \\times 2$', expr: '$x - y = d \\;;\\; (x+m) = k(y+m)$', note: 'Suma $m$ a **ambas** variables' },
        { name: 'Rapidez promedio en río', expr: '$v_b = \\dfrac{v_f + v_c}{2},\\; v_{\\text{río}} = \\dfrac{v_f - v_c}{2}$', note: 'Atajo instantáneo' }
      ]
    },
    {
      groupTitle: 'Verificación rápida y rectas',
      items: [
        { name: 'Sustitución en $E_1$ y $E_2$', expr: 'MI $= c_1$ **y** MI $= c_2$', note: 'Nunca verifiques en una sola' },
        { name: 'Intercepto con eje $Y$', expr: 'Reemplazar $x = 0$', note: 'Punto $(0, y)$' },
        { name: 'Intercepto con eje $X$', expr: 'Reemplazar $y = 0$', note: 'Punto $(x, 0)$' },
        { name: 'Pendiente desde $ax+by=c$', expr: '$m = -\\dfrac{a}{b}$ (con $b \\neq 0$)', note: 'Recta $y = -\\frac{a}{b}x + \\frac{c}{b}$' },
        { name: 'Perpendicularidad (ref.)', expr: '$m_1 \\cdot m_2 = -1$', note: 'Se cortan en $90^\\circ$' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-alg6-1',
      prompt: 'En el sistema $\\begin{cases} x + y = 14 \\\\ x - y = 6 \\end{cases}$, ¿cuál es el valor de $x \\cdot y$?',
      options: [
        { id: 'A', text: '$20$' },
        { id: 'B', text: '$36$' },
        { id: 'C', text: '$40$' },
        { id: 'D', text: '$48$' }
      ],
      correct: 'C',
      explanation: 'Sumando: $2x = 20 \\implies x = 10$; luego $y = 4$. Producto: $10 \\cdot 4 = 40$.'
    },
    {
      id: 'qc-alg6-2',
      prompt: '¿Para qué valor de $a$ el sistema $\\begin{cases} 2x - y = 5 \\\\ 4x + ay = 10 \\end{cases}$ tiene **infinitas soluciones**?',
      options: [
        { id: 'A', text: '$a = -2$' },
        { id: 'B', text: '$a = 2$' },
        { id: 'C', text: '$a = -1$' },
        { id: 'D', text: '$a = 4$' }
      ],
      correct: 'A',
      explanation: 'La segunda ecuación es el doble de la primera ($5 \\to 10$, $2x \\to 4x$), por lo tanto $a = 2(-1) = -2$.'
    },
    {
      id: 'qc-alg6-3',
      prompt: 'Si $\\begin{cases} 4x + 2y = 18 \\\\ 2x + 4y = 12 \\end{cases}$, ¿cuál es el valor de $x + y$?',
      options: [
        { id: 'A', text: '$4$' },
        { id: 'B', text: '$5$' },
        { id: 'C', text: '$6$' },
        { id: 'D', text: '$10$' }
      ],
      correct: 'B',
      explanation: 'Sumando ambas ecuaciones: $6x + 6y = 30 \\implies x + y = 5$.'
    }
  ],
  guideTheory: {
    objective: 'Resolver sistemas de ecuaciones lineales $2 \\times 2$ con métodos algebraicos y gráficos, analizar la cantidad de soluciones y modelar problemas en contexto conforme al Temario Oficial PAES M1.',
    intro: 'Un **sistema lineal $2 \\times 2$** agrupa dos ecuaciones de primer grado con dos incógnitas ($x$ e $y$). Resolverlo significa hallar el par $(x_0, y_0)$ que satisface **ambas** ecuaciones a la vez: geométricamente, el **punto donde se cruzan dos rectas**.',
    sections: [
      {
        num: '0.1',
        title: 'Significado Geométrico y Elección de Método',
        layout: 'side',
        items: [
          {
            type: 'table',
            headers: ['Método', 'Cuándo elegirlo'],
            rows: [
              ['**Reducción**', 'Forma estándar $ax + by = c$ (más rápido en PAES).'],
              ['**Sustitución**', 'Una letra viene despejada o con coef. $\\pm 1$.'],
              ['**Igualación**', 'Ambas ecuaciones tienen $y = \\dots$']
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 212 114" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dos rectas cortándose en (2, 3)">
          <rect x="0" y="0" width="212" height="114" fill="#FFFFFF"/>
          <line x1="36" y1="88" x2="188" y2="88" stroke="#111111" stroke-width="1.2"/>
          <line x1="36" y1="88" x2="36" y2="12" stroke="#111111" stroke-width="1.2"/>
          <line x1="36" y1="22" x2="176" y2="88" stroke="#1E4E79" stroke-width="2"/>
          <line x1="36" y1="74" x2="176" y2="16" stroke="#A61C1C" stroke-width="2"/>
          <circle cx="96" cy="50" r="4" fill="#1B6B4A"/>
          <text x="96" y="39" font-family="IBM Plex Mono, monospace" font-size="8.4" font-weight="700" fill="#1B6B4A" text-anchor="middle">(x₀, y₀)</text>
          <text x="112" y="106" font-family="IBM Plex Sans, sans-serif" font-size="8" font-weight="700" fill="#111111" text-anchor="middle">Solución = intersección L₁ ∩ L₂</text>
        </svg>`,
        sideCaption: 'Un único punto común'
      },
      {
        num: '0.2',
        title: 'Criterio de Existencia de Soluciones (3 Casos)',
        items: [
          {
            type: 'table',
            headers: ['Posición de rectas', 'Criterio algebraico (ordenadas)', 'Soluciones'],
            rows: [
              ['**Secantes**', '$\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}$', '**Única** $(x_0, y_0)$'],
              ['**Paralelas**', '$\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}$', '**Ninguna** ($\\varnothing$)'],
              ['**Coincidentes**', '$\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}$', '**Infinitas**']
            ]
          },
          {
            type: 'svgPair',
            left: {
              markup: `<svg viewBox="0 0 225 78" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rectas paralelas sin solución">
                <rect x="0" y="0" width="225" height="78" fill="#FFFFFF"/>
                <line x1="48" y1="42" x2="178" y2="12" stroke="#1E4E79" stroke-width="2"/>
                <line x1="48" y1="60" x2="178" y2="30" stroke="#A61C1C" stroke-width="2"/>
                <text x="112" y="72" font-family="IBM Plex Sans, sans-serif" font-size="8.2" font-weight="700" fill="#A61C1C" text-anchor="middle">Paralelas · Sin solución (∅)</text>
              </svg>`,
              caption: 'Misma pendiente, distinto corte'
            },
            right: {
              markup: `<svg viewBox="0 0 225 78" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rectas coincidentes infinitas soluciones">
                <rect x="0" y="0" width="225" height="78" fill="#FFFFFF"/>
                <line x1="48" y1="54" x2="178" y2="18" stroke="#1B6B4A" stroke-width="3.6" opacity="0.65"/>
                <line x1="48" y1="54" x2="178" y2="18" stroke="#111111" stroke-width="1.3" stroke-dasharray="4,3"/>
                <text x="112" y="72" font-family="IBM Plex Sans, sans-serif" font-size="8.2" font-weight="700" fill="#1B6B4A" text-anchor="middle">Coincidentes · Infinitas soluciones</text>
              </svg>`,
              caption: 'Una ecuación es múltiplo de la otra'
            }
          }
        ]
      },
      {
        num: '0.3',
        title: 'Atajo PAES de Combinación Lineal',
        items: [
          {
            type: 'boxed',
            formula: '$\\text{Si } \\begin{cases} ax + by = c_1 \\\\ bx + ay = c_2 \\end{cases} \\implies x + y = \\dfrac{c_1 + c_2}{a + b}$',
            note: 'Antes de resolver $x$ e $y$ por separado, mira si sumar o restar las filas entrega directamente lo pedido.'
          }
        ]
      },
      {
        num: '0.4',
        title: 'Claves de Planteo $2 \\times 2$',
        items: [
          {
            type: 'bullets',
            items: [
              '**Billetes/entradas/frutas:** ecuación 1 = *cantidades* ($x + y = N$), ecuación 2 = *dinero* ($p_1x + p_2y = M$).',
              '**Simplifica primero:** en ecuaciones de dinero divide por $100$ o $1.000$ antes de aplicar reducción.'
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**Al multiplicar una ecuación en reducción, multiplica los 3 términos:** olvidar el término libre $c$ arruina todo el sistema.',
      '**Prefiere sumar en vez de restar filas:** si necesitas restar $E_2$, multiplica antes $E_2$ por $-1$ y suma.',
      '**Ordena antes de usar el criterio $\\frac{a_1}{a_2}$:** ambas rectas deben estar escritas como $ax + by = c$ (o ambas como $y = mx + n$).',
      '**Comprueba siempre el par $(x, y)$ en AMBAS ecuaciones** — sobre todo si no te toma más de 5 segundos.'
    ]
  },
  guideExercises: [
    {
      id: 'g-alg6-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En el plano cartesiano se han graficado dos rectas $L_1$ y $L_2$. Si el punto marcado $P$ corresponde a la solución única del sistema formado por ambas rectas, ¿cuál de los siguientes sistemas corresponde al gráfico?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dos rectas L1 y L2 intersectándose en el punto P(2, 3)">
        <rect x="0" y="0" width="465" height="176" fill="#FFFFFF"/>
        <g transform="translate(120, 18)">
          <!-- x in [0, 6] (38px/u = 228px), y in [0, 5] (26px/u = 130px) -->
          <g stroke="#E5E7EB" stroke-width="0.9">
            <line x1="0" y1="26" x2="228" y2="26"/><line x1="0" y1="52" x2="228" y2="52"/>
            <line x1="0" y1="78" x2="228" y2="78"/><line x1="0" y1="104" x2="228" y2="104"/>
            <line x1="38" y1="0" x2="38" y2="130"/><line x1="76" y1="0" x2="76" y2="130"/>
            <line x1="114" y1="0" x2="114" y2="130"/><line x1="152" y1="0" x2="152" y2="130"/>
            <line x1="190" y1="0" x2="190" y2="130"/><line x1="228" y1="0" x2="228" y2="130"/>
          </g>
          <line x1="0" y1="130" x2="240" y2="130" stroke="#111111" stroke-width="1.3"/>
          <line x1="0" y1="130" x2="0" y2="-4" stroke="#111111" stroke-width="1.3"/>
          <!-- L1: x + y = 5 -> (0,5)=(0,0) a (5,0)=(190,130) -->
          <line x1="0" y1="0" x2="190" y2="130" stroke="#1E4E79" stroke-width="2.2"/>
          <!-- L2: y = 2x - 1 -> (1,1)=(38,104) a (3,5)=(114,0) -->
          <line x1="38" y1="104" x2="114" y2="0" stroke="#A61C1C" stroke-width="2.2"/>
          <!-- P(2,3) -> (76, 52) -->
          <line x1="76" y1="52" x2="76" y2="130" stroke="#1B6B4A" stroke-width="1" stroke-dasharray="3,2"/>
          <line x1="0" y1="52" x2="76" y2="52" stroke="#1B6B4A" stroke-width="1" stroke-dasharray="3,2"/>
          <circle cx="76" cy="52" r="4.5" fill="#1B6B4A" stroke="#FFFFFF" stroke-width="1.2"/>
          <text x="86" y="48" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#1B6B4A">P(2, 3)</text>
          <text x="195" y="122" font-family="IBM Plex Sans, sans-serif" font-size="8.4" font-weight="700" fill="#1E4E79">L₁</text>
          <text x="119" y="10" font-family="IBM Plex Sans, sans-serif" font-size="8.4" font-weight="700" fill="#A61C1C">L₂</text>
          <g font-family="IBM Plex Mono, monospace" font-size="8.6" fill="#111111" text-anchor="middle">
            <text x="0" y="143">0</text><text x="38" y="143">1</text><text x="76" y="143" font-weight="700" fill="#1B6B4A">2</text>
            <text x="114" y="143">3</text><text x="152" y="143">4</text><text x="190" y="143">5</text>
            <text x="-8" y="133" text-anchor="end">0</text><text x="-8" y="107" text-anchor="end">1</text>
            <text x="-8" y="55" text-anchor="end" font-weight="700" fill="#1B6B4A">3</text>
            <text x="-8" y="4" text-anchor="end">5</text>
          </g>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$x + y = 5$ ; $y = 2x - 1$' },
        { id: 'B', text: '$x + y = 5$ ; $y = x + 1$' },
        { id: 'C', text: '$x - y = 5$ ; $y = 2x - 1$' },
        { id: 'D', text: '$x + y = 5$ ; $y = 2x + 1$' }
      ],
      correct: 'A',
      hint: 'Verifica qué par de ecuaciones se cumple **no solo en $P(2, 3)$**, sino también en $(1, 1) \\in L_2$ y $(5, 0) \\in L_1$.',
      answer: 'A) $x + y = 5$ ; $y = 2x - 1$',
      steps: [
        '**Paso 1: Identificar dos puntos claros en cada recta.**\n• $L_1$ pasa por $(0, 5)$ y $(5, 0)$ $\\implies x + y = 5$.\n• $L_2$ pasa por $(1, 1)$, $(2, 3)$ y $(3, 5)$.',
        '**Paso 2: Comprobar la ecuación de $L_2$ en $(1, 1)$ y $(3, 5)$.**\n• $y = 2x - 1$: $2(1) - 1 = 1$ ✓, $2(2) - 1 = 3$ ✓, $2(3) - 1 = 5$ ✓.',
        '**Paso 3: Descartar las alternativas engañosas.**\nLa opción B ($y = x + 1$) **también pasa por $(2, 3)$**, pero falla en $(1, 1)$ ($1 + 1 = 2 \\neq 1$). La respuesta correcta es la **Alternativa A**.'
      ],
      demreTip: '**Estrategia DEMRE:** Un distractor clásico en gráficos de sistemas pone otra recta que también pasa por $P(2, 3)$: revisa siempre **un segundo punto** de la recta (como el corte con el eje $Y$).\n\n**Análisis de distractores:**\n• **Opción B ($y = x + 1$):** Pasa por $(2, 3)$, pero no por $(1, 1)$ ni por $(3, 5)$.\n• **Opción C ($x - y = 5$):** Falla en $(2, 3)$ ($2 - 3 = -1 \\neq 5$).\n• **Opción D ($y = 2x + 1$):** Falla en $(2, 3)$ ($2(2) + 1 = 5 \\neq 3$).'
    },
    {
      id: 'g-alg6-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En las dos balanzas en equilibrio de la figura, las esferas idénticas pesan $x\\text{ kg}$ y los cubos idénticos pesan $y\\text{ kg}$. ¿Cuál es la masa exacta de **una esfera más un cubo** ($x + y$)?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dos balanzas equilibradas: 2x+y=14 y x+2y=16">
        <rect x="0" y="0" width="465" height="112" fill="#FFFFFF"/>
        <!-- Balanza 1 -->
        <g transform="translate(16, 16)">
          <rect x="0" y="0" width="204" height="82" rx="6" fill="#F8FAFC" stroke="#1E4E79" stroke-width="1.2"/>
          <text x="102" y="18" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#1E4E79" text-anchor="middle">Balanza 1 (Equilibrio)</text>
          <circle cx="38" cy="48" r="11" fill="#1E4E79"/><text x="38" y="52" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">x</text>
          <circle cx="66" cy="48" r="11" fill="#1E4E79"/><text x="66" y="52" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">x</text>
          <rect x="86" y="37" width="22" height="22" rx="2" fill="#1B6B4A"/><text x="97" y="52" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">y</text>
          <text x="128" y="52" font-family="IBM Plex Sans, sans-serif" font-size="14" font-weight="700" fill="#111111" text-anchor="middle">=</text>
          <rect x="144" y="34" width="42" height="26" rx="4" fill="#FCECEC" stroke="#A61C1C" stroke-width="1.2"/>
          <text x="165" y="51" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#A61C1C" text-anchor="middle">14 kg</text>
        </g>
        <!-- Balanza 2 -->
        <g transform="translate(245, 16)">
          <rect x="0" y="0" width="204" height="82" rx="6" fill="#F8FAFC" stroke="#1B6B4A" stroke-width="1.2"/>
          <text x="102" y="18" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#1B6B4A" text-anchor="middle">Balanza 2 (Equilibrio)</text>
          <circle cx="38" cy="48" r="11" fill="#1E4E79"/><text x="38" y="52" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">x</text>
          <rect x="58" y="37" width="22" height="22" rx="2" fill="#1B6B4A"/><text x="69" y="52" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">y</text>
          <rect x="86" y="37" width="22" height="22" rx="2" fill="#1B6B4A"/><text x="97" y="52" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">y</text>
          <text x="128" y="52" font-family="IBM Plex Sans, sans-serif" font-size="14" font-weight="700" fill="#111111" text-anchor="middle">=</text>
          <rect x="144" y="34" width="42" height="26" rx="4" fill="#FCECEC" stroke="#A61C1C" stroke-width="1.2"/>
          <text x="165" y="51" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#A61C1C" text-anchor="middle">16 kg</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$6\\text{ kg}$' },
        { id: 'B', text: '$8\\text{ kg}$' },
        { id: 'C', text: '$10\\text{ kg}$' },
        { id: 'D', text: '$12\\text{ kg}$' }
      ],
      correct: 'C',
      hint: 'Suma directamente ambas balanzas: $(2x + y) + (x + 2y) = 14 + 16$.',
      answer: 'C) $10\\text{ kg}$',
      steps: [
        '**Paso 1: Escribir el sistema desde ambas balanzas.**\n$$\\begin{cases} 2x + y = 14 \\\\ x + 2y = 16 \\end{cases}$$',
        '**Paso 2: Sumar ambas ecuaciones (atajo directo).**\n$$3x + 3y = 30 \\implies 3(x + y) = 30$$',
        '**Paso 3: Dividir por $3$ para hallar $x + y$.**\n$$x + y = 10\\text{ kg}$$\n(Si quisieras comprobar por separado: $x = 4\\text{ kg}$, $y = 6\\text{ kg}$, suma $= 10\\text{ kg}$. ✓) Alternativa **C**.'
      ],
      demreTip: '**Estrategia DEMRE:** En sistemas simétricos, sumar ambas ecuaciones ahorra el 80% del tiempo cuando preguntan por $x + y$.\n\n**Análisis de distractores:**\n• **Opción A ($6\\text{ kg}$):** Es únicamente la masa del **cubo** ($y = 6$).\n• **Opción B ($8\\text{ kg}$):** Surge de promediar $14$ y $16$ ($15$) y dividir mal, o duplicar $x = 4$.\n• **Opción D ($12\\text{ kg}$):** Duplica $y = 6$ en lugar de sumar $x + y$.'
    },
    {
      id: 'g-alg6-3',
      num: 3,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'En un cine escolar se vendieron en total **$150$ entradas** entre estudiantes (\\$2.000) y adultos (\\$3.500), recaudando exactamente **\\$360.000**. ¿Cuántas entradas de **adulto** se vendieron?',
      options: [
        { id: 'A', text: '$40$' },
        { id: 'B', text: '$50$' },
        { id: 'C', text: '$60$' },
        { id: 'D', text: '$110$' }
      ],
      correct: 'A',
      hint: 'Plantea $e + a = 150$ y $2.000e + 3.500a = 360.000$ (simplifica la segunda dividiendo por $500$).',
      answer: 'A) $40$',
      steps: [
        '**Paso 1: Definir incógnitas y simplificar la ecuación de dinero.**\nSea $e$ = estudiantes, $a$ = adultos:\n$$\\begin{cases} e + a = 150 \\\\ 2.000e + 3.500a = 360.000 \\end{cases}$$\nDividiendo la segunda por $500$: $4e + 7a = 720$.',
        '**Paso 2: Multiplicar la primera por $-4$ y sumar verticalmente.**\n$$(-4e - 4a) + (4e + 7a) = -600 + 720 \\implies 3a = 120 \\implies a = 40$$',
        '**Paso 3: Verificar.**\n$a = 40$ adultos y $e = 110$ estudiantes. Recaudación: $110(2.000) + 40(3.500) = 220.000 + 140.000 = \\$360.000$. ✓ Alternativa **A**.'
      ],
      demreTip: '**Estrategia DEMRE:** Dividir por $500$ deja los coeficientes de $4, 7$ y $720$, resolubles mentalmente. Además puedes comprobar el método del «todo estudiantes»: $150 \\cdot 2.000 = 300.000$; faltan $60.000$; cada adulto aporta $1.500$ extra $\\implies 60.000/1.500 = 40$.\n\n**Análisis de distractores:**\n• **Opción B ($50$):** Dará $100(2.000) + 50(3.500) = \\$375.000 \\neq \\$360.000$.\n• **Opción C ($60$):** Dará $90(2.000) + 60(3.500) = \\$390.000$.\n• **Opción D ($110$):** Corresponde al número de entradas de **estudiante** ($e = 110$), no de adulto.'
    },
    {
      id: 'g-alg6-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para resolver el sistema $\\begin{cases} 2x - 3y = 7 \\\\ 4x + y = 7 \\end{cases}$, una estudiante usa el método de reducción y comete un error:\n• **Paso 1:** multiplica la primera ecuación por $-2$, obteniendo $-4x + 6y = -14$.\n• **Paso 2:** suma la nueva ecuación con la segunda: $(-4x + 6y) + (4x + y) = -14 + 7$.\n• **Paso 3:** reduce y obtiene $7y = -7$, concluyendo $y = -1$.\n• **Paso 4:** reemplaza $y = -1$ en $4x + y = 7$ y obtiene $4x = 6 \\implies x = 1,5$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'D',
      hint: 'Verifica cuidadosamente el reemplazo de $y = -1$ en $4x + (-1) = 7$.',
      answer: 'D) En el Paso 4',
      steps: [
        '**Paso 1: Auditar Pasos 1, 2 y 3.**\n• Paso 1: $-2(2x - 3y = 7) \\implies -4x + 6y = -14$. ✓\n• Paso 2: suma ambas ecuaciones correctamente. ✓\n• Paso 3: $6y + y = 7y$ y $-14 + 7 = -7 \\implies y = -1$. ✓',
        '**Paso 2: Auditar el Paso 4 (aquí está el primer error).**\nAl reemplazar $y = -1$ en $4x + y = 7$:\n$$4x + (-1) = 7 \\implies 4x - 1 = 7 \\implies 4x = 8 \\implies x = 2$$\nLa estudiante **restó** $1$ en lugar de **sumarlo** ($7 - 1 = 6$). El primer error está **en el Paso 4** (Alternativa D).',
        '**Paso 3: Verificar la solución verdadera $(2, -1)$.**\n$2(2) - 3(-1) = 4 + 3 = 7$ ✓; $4(2) + (-1) = 7$ ✓.'
      ],
      demreTip: '**Estrategia DEMRE:** En sistemas, es muy común clavar perfecto el despeje de $y$ y perder el signo en el último renglón al hallar $x$. Comprueba siempre en la **otra** ecuación.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Multiplicó correctamente los tres términos por $-2$.\n• **Opción B (Paso 2):** La suma vertical cancela $-4x + 4x$.\n• **Opción C (Paso 3):** $-14 + 7 = -7$ y $-7 : 7 = -1$ son exactos.'
    },
    {
      id: 'g-alg6-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'Dos amigos planean vender colaciones saludables. El gráfico muestra el **costo total** $C(q) = 40.000 + 1.000q$ y el **ingreso total** $I(q) = 3.000q$ (en pesos) según la cantidad $q$ de colaciones vendidas. ¿Cuántas colaciones deben vender para alcanzar el **punto de equilibrio** y a cuánto dinero equivale?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de punto de equilibrio entre costos C(q) e ingresos I(q)">
        <rect x="0" y="0" width="465" height="166" fill="#FFFFFF"/>
        <g transform="translate(76, 18)">
          <!-- q in [0, 40] (320px -> 8px/u); CLP in [0, 120000] (120px -> 1px/1000) -->
          <g stroke="#E5E7EB" stroke-width="0.9">
            <line x1="0" y1="0" x2="320" y2="0"/><line x1="0" y1="30" x2="320" y2="30"/>
            <line x1="0" y1="60" x2="320" y2="60"/><line x1="0" y1="90" x2="320" y2="90"/>
            <line x1="80" y1="0" x2="80" y2="120"/><line x1="160" y1="0" x2="160" y2="120"/>
            <line x1="240" y1="0" x2="240" y2="120"/><line x1="320" y1="0" x2="320" y2="120"/>
          </g>
          <line x1="0" y1="120" x2="332" y2="120" stroke="#111111" stroke-width="1.3"/>
          <line x1="0" y1="120" x2="0" y2="-4" stroke="#111111" stroke-width="1.3"/>
          <!-- C(q) = 40 + q -> (0, 80) a (40, 40) -->
          <line x1="0" y1="80" x2="320" y2="40" stroke="#A61C1C" stroke-width="2.2"/>
          <!-- I(q) = 3q -> (0, 120) a (40, 0) -->
          <line x1="0" y1="120" x2="320" y2="0" stroke="#1B6B4A" stroke-width="2.2"/>
          <!-- Equilibrio (20, 60000) -> (160, 60) -->
          <line x1="160" y1="60" x2="160" y2="120" stroke="#1E4E79" stroke-width="1" stroke-dasharray="3,2"/>
          <line x1="0" y1="60" x2="160" y2="60" stroke="#1E4E79" stroke-width="1" stroke-dasharray="3,2"/>
          <circle cx="160" cy="60" r="4.5" fill="#1E4E79" stroke="#FFFFFF" stroke-width="1.2"/>
          <g font-family="IBM Plex Sans, sans-serif" font-size="8.4" fill="#111111" text-anchor="end">
            <text x="-7" y="4">120 mil</text><text x="-7" y="34">90 mil</text>
            <text x="-7" y="64" font-weight="700" fill="#1E4E79">60 mil</text><text x="-7" y="94">30 mil</text>
            <text x="-7" y="123">0</text>
          </g>
          <g font-family="IBM Plex Sans, sans-serif" font-size="8.4" fill="#111111" text-anchor="middle">
            <text x="0" y="134">0</text><text x="80" y="134">10</text>
            <text x="160" y="134" font-weight="700" fill="#1E4E79">20</text><text x="240" y="134">30</text><text x="320" y="134">40</text>
          </g>
          <text x="160" y="147" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="600" fill="#111111" text-anchor="middle">Colaciones vendidas (q)</text>
          <text x="324" y="43" font-family="IBM Plex Sans, sans-serif" font-size="8.2" font-weight="700" fill="#A61C1C">C(q)</text>
          <text x="324" y="5" font-family="IBM Plex Sans, sans-serif" font-size="8.2" font-weight="700" fill="#1B6B4A">I(q)</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$10$ colaciones y \\$30.000' },
        { id: 'B', text: '$20$ colaciones y \\$40.000' },
        { id: 'C', text: '$20$ colaciones y \\$60.000' },
        { id: 'D', text: '$30$ colaciones y \\$90.000' }
      ],
      correct: 'C',
      hint: 'Iguala $C(q) = I(q)$: $40.000 + 1.000q = 3.000q$ y verifica con el punto de corte azul del gráfico.',
      answer: 'C) $20$ colaciones y \\$60.000',
      steps: [
        '**Paso 1: Igualar las ecuaciones de costo e ingreso.**\n$$40.000 + 1.000q = 3.000q \\implies 40.000 = 2.000q \\implies q = 20$$',
        '**Paso 2: Evaluar el monto en cualquiera de las dos ecuaciones.**\n$$I(20) = 3.000 \\cdot 20 = \\$60.000$$\n$$C(20) = 40.000 + 1.000 \\cdot 20 = \\$60.000 \\quad \\checkmark$$',
        '**Paso 3: Contrastar con el gráfico.**\nEl punto de intersección está exactamente sobre $(20,\\; 60\\text{ mil})$. Alternativa **C**.'
      ],
      demreTip: '**Estrategia DEMRE:** En gráficos de costos e ingresos, la **ganancia** corresponde a la distancia vertical entre $I(q)$ y $C(q)$ a la derecha del punto de equilibrio.\n\n**Análisis de distractores:**\n• **Opción A ($10$ y \\$30.000):** Corresponde a zona de **pérdida** ($C(10) = \\$50.000 > I(10) = \\$30.000$).\n• **Opción B ($20$ y \\$40.000):** Confunde el monto de equilibrio con el costo fijo inicial (\\$40.000).\n• **Opción D ($30$ y \\$90.000):** Corresponde a zona de **ganancia** ($C(30) = \\$70.000 < I(30) = \\$90.000$).'
    },
    {
      id: 'g-alg6-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'Un triángulo isósceles tiene perímetro de **$36\\text{ cm}$** (dos lados iguales de medida $x$ y base de medida $y$). Si cada lado igual excede a la base en **$3\\text{ cm}$**, ¿cuál es el área del triángulo?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 212 146" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo isósceles de lados x, x y base y">
        <rect x="0" y="0" width="212" height="146" fill="#FFFFFF"/>
        <polygon points="46,116 166,116 106,20" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.8"/>
        <!-- Altura punteada -->
        <line x1="106" y1="20" x2="106" y2="116" stroke="#A61C1C" stroke-width="1.2" stroke-dasharray="3,2"/>
        <polyline points="106,108 114,108 114,116" fill="none" stroke="#A61C1C" stroke-width="1"/>
        <text x="64" y="66" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#1E4E79" text-anchor="end">x</text>
        <text x="148" y="66" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#1E4E79">x</text>
        <text x="106" y="132" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">y (base)</text>
        <text x="112" y="80" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#A61C1C">h</text>
        <text x="106" y="12" font-family="IBM Plex Sans, sans-serif" font-size="8.2" font-weight="600" fill="#111111" text-anchor="middle">P = 36 cm · x − y = 3</text>
      </svg>`,
      options: [
        { id: 'A', text: '$48\\text{ cm}^2$' },
        { id: 'B', text: '$54\\text{ cm}^2$' },
        { id: 'C', text: '$60\\text{ cm}^2$' },
        { id: 'D', text: '$120\\text{ cm}^2$' }
      ],
      correct: 'C',
      hint: 'Resuelve el sistema $2x + y = 36$ y $x - y = 3$ para obtener $x = 13$ e $y = 10$; luego halla la altura $h$ por Pitágoras.',
      answer: 'C) $60\\text{ cm}^2$',
      steps: [
        '**Paso 1: Resolver el sistema $2 \\times 2$ para los lados del triángulo.**\n$$\\begin{cases} 2x + y = 36 \\\\ x - y = 3 \\end{cases}$$\nSumando ambas ecuaciones: $3x = 39 \\implies x = 13\\text{ cm}$.\nLuego: $y = 13 - 3 = 10\\text{ cm}$.',
        '**Paso 2: Calcular la altura $h$ sobre la base usando el teorema de Pitágoras.**\nLa altura divide a la base en dos segmentos iguales de $10/2 = 5\\text{ cm}$:\n$$h^2 + 5^2 = 13^2 \\implies h^2 = 169 - 25 = 144 \\implies h = 12\\text{ cm}$$',
        '**Paso 3: Calcular el área del triángulo.**\n$$\\text{Área} = \\dfrac{\\text{base} \\cdot \\text{altura}}{2} = \\dfrac{10 \\cdot 12}{2} = 60\\text{ cm}^2$$\n(Verificación de perímetro: $13 + 13 + 10 = 36\\text{ cm}$. ✓) Alternativa **C**.'
      ],
      demreTip: '**Estrategia DEMRE:** En triángulos isósceles con lados enteros, reconoce rápidamente los tríos pitagóricos $(5, 12, 13)$ y $(3, 4, 5)$ al trazar la altura.\n\n**Análisis de distractores:**\n• **Opción A ($48\\text{ cm}^2$):** Surge de usar el trío $(6, 8, 10)$ por error en la base o la altura.\n• **Opción B ($54\\text{ cm}^2$):** Error aritmético al multiplicar $10 \\cdot 12 / 2$ o usar $h = 10,8$.\n• **Opción D ($120\\text{ cm}^2$):** Calcula $\\text{base} \\cdot \\text{altura}$ ($10 \\cdot 12 = 120$) olvidando dividir por $2$.'
    },
    {
      id: 'g-alg6-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Argumentar',
      statement: 'Considere el siguiente sistema lineal en las incógnitas $x$ e $y$, donde $m$ es un parámetro real:\n$$\\begin{cases} 4x - 6y = 12 \\\\ 2x + my = 6 \\end{cases}$$\n¿Cuál afirmación es **verdadera**?',
      options: [
        { id: 'A', text: 'Si $m = -3$, el sistema no tiene solución.' },
        { id: 'B', text: 'Si $m = -3$, el sistema tiene infinitas soluciones.' },
        { id: 'C', text: 'Si $m = 3$, el sistema tiene infinitas soluciones.' },
        { id: 'D', text: 'Para todo $m \\in \\mathbb{R}$, el sistema tiene solución única.' }
      ],
      correct: 'B',
      hint: 'Observa que $4x = 2 \\cdot (2x)$ y $12 = 2 \\cdot 6$. ¿Qué valor de $m$ hace que la primera ecuación sea **idéntica** al doble de la segunda?',
      answer: 'B) Si $m = -3$, el sistema tiene infinitas soluciones.',
      steps: [
        '**Paso 1: Comparar las tres razones de coeficientes.**\n$$\\dfrac{a_1}{a_2} = \\dfrac{4}{2} = 2, \\qquad \\dfrac{b_1}{b_2} = \\dfrac{-6}{m}, \\qquad \\dfrac{c_1}{c_2} = \\dfrac{12}{6} = 2$$',
        '**Paso 2: Evaluar qué ocurre cuando $m = -3$.**\n$$\\dfrac{-6}{-3} = 2$$\nLas **tres** razones valen exactamente $2$: la primera ecuación es el doble exacto de la segunda (rectas coincidentes), por lo que tiene **infinitas soluciones**.',
        '**Paso 3: Descartar las demás.**\nSi $m = 3$, $\\frac{-6}{3} = -2 \\neq 2$, luego tendría **solución única**. Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Como $\\frac{a_1}{a_2} = \\frac{c_1}{c_2} = 2$ ya son iguales, este sistema **jamás puede ser paralelo (sin solución)** para ningún valor de $m$.\n\n**Análisis de distractores:**\n• **Opción A (sin solución si $m = -3$):** Confunde rectas coincidentes ($\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$) con paralelas.\n• **Opción C (infinitas si $m = 3$):** Error de signo al igualar $\\frac{-6}{m} = 2$.\n• **Opción D (siempre única):** Ignora el caso crítico $m = -3$.'
    },
    {
      id: 'g-alg6-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'En una librería, dos cuadernos y tres lápices cuestan **\\$6.300**, mientras que tres cuadernos y dos lápices cuestan **\\$7.200**. ¿Cuánto se paga al comprar **un cuaderno y un lápiz**?',
      options: [
        { id: 'A', text: '\\$2.500' },
        { id: 'B', text: '\\$2.700' },
        { id: 'C', text: '\\$2.900' },
        { id: 'D', text: '\\$3.100' }
      ],
      correct: 'B',
      hint: 'Suma directamente ambas compras: obtienes $5$ cuadernos y $5$ lápices.',
      answer: 'B) \\$2.700',
      steps: [
        '**Paso 1: Plantear el sistema con $c$ (cuaderno) y $l$ (lápiz).**\n$$\\begin{cases} 2c + 3l = 6.300 \\\\ 3c + 2l = 7.200 \\end{cases}$$',
        '**Paso 2: Sumar ambas ecuaciones (atajo de simetría).**\n$$5c + 5l = 13.500$$',
        '**Paso 3: Dividir por $5$.**\n$$c + l = \\dfrac{13.500}{5} = \\$2.700$$\n(Verificación individual: $c = \\$1.800$, $l = \\$900$; suma $= \\$2.700$. ✓) Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Al ver coeficientes cruzados $(2, 3)$ y $(3, 2)$, **suma siempre primero**: en 5 segundos obtienes el precio del combo $c + l$.\n\n**Análisis de distractores:**\n• **Opción A (\\$2.500):** Error aritmético al dividir $13.500 : 5$.\n• **Opción C (\\$2.900):** Confunde $c$ y $l$ o suma mal $6.300 + 7.200 = 14.500$.\n• **Opción D (\\$3.100):** Error al despejar individualmente sin verificar en la segunda compra.'
    },
    {
      id: 'g-alg6-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'En el siguiente esquema se representan tres pares de rectas en el plano cartesiano ($I$, $II$ y $III$). ¿Cuál afirmación clasifica correctamente los tres sistemas asociados?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tres pares de rectas: secantes, paralelas y coincidentes">
        <rect x="0" y="0" width="465" height="112" fill="#FFFFFF"/>
        <!-- I: Paralelas -->
        <g transform="translate(16, 12)">
          <rect x="0" y="0" width="134" height="88" rx="5" fill="#F8FAFC" stroke="#111111" stroke-width="1"/>
          <line x1="20" y1="48" x2="114" y2="16" stroke="#1E4E79" stroke-width="2"/>
          <line x1="20" y1="68" x2="114" y2="36" stroke="#A61C1C" stroke-width="2"/>
          <text x="67" y="81" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#111111" text-anchor="middle">Sistema I</text>
        </g>
        <!-- II: Coincidentes -->
        <g transform="translate(165, 12)">
          <rect x="0" y="0" width="134" height="88" rx="5" fill="#F8FAFC" stroke="#111111" stroke-width="1"/>
          <line x1="20" y1="60" x2="114" y2="20" stroke="#1B6B4A" stroke-width="3.6" opacity="0.65"/>
          <line x1="20" y1="60" x2="114" y2="20" stroke="#111111" stroke-width="1.3" stroke-dasharray="4,3"/>
          <text x="67" y="81" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#111111" text-anchor="middle">Sistema II</text>
        </g>
        <!-- III: Secantes -->
        <g transform="translate(314, 12)">
          <rect x="0" y="0" width="134" height="88" rx="5" fill="#F8FAFC" stroke="#111111" stroke-width="1"/>
          <line x1="20" y1="58" x2="114" y2="20" stroke="#1E4E79" stroke-width="2"/>
          <line x1="24" y1="18" x2="110" y2="62" stroke="#A61C1C" stroke-width="2"/>
          <circle cx="66" cy="40" r="3.6" fill="#1B6B4A"/>
          <text x="67" y="81" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#111111" text-anchor="middle">Sistema III</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: 'I: sin solución · II: infinitas · III: única' },
        { id: 'B', text: 'I: infinitas · II: sin solución · III: única' },
        { id: 'C', text: 'I: sin solución · II: única · III: infinitas' },
        { id: 'D', text: 'I: única · II: infinitas · III: sin solución' }
      ],
      correct: 'A',
      hint: 'Cuenta cuántos puntos tienen en común las dos rectas en cada recuadro.',
      answer: 'A) I: sin solución · II: infinitas · III: única',
      steps: [
        '**Paso 1: Contar puntos comunes en cada sistema.**\n• **Sistema I (paralelas):** $0$ puntos en común $\\implies$ **sin solución**.\n• **Sistema II (coincidentes / superpuestas):** todos sus puntos en común $\\implies$ **infinitas soluciones**.\n• **Sistema III (secantes):** $1$ punto de corte $\\implies$ **solución única**.',
        '**Paso 2: Concluir.**\nLa correspondencia exacta es **I: sin solución · II: infinitas · III: única** (Alternativa A).'
      ],
      demreTip: '**Estrategia DEMRE:** Asocia siempre «solución del sistema = puntos que comparten ambas rectas» ($0$, $\\infty$, o $1$).\n\n**Análisis de distractores:**\n• **Opción B:** Intercambia paralelas (I) con coincidentes (II).\n• **Opción C:** Intercambia coincidentes (II) con secantes (III).\n• **Opción D:** Intercambia paralelas (I) con secantes (III).'
    },
    {
      id: 'g-alg6-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'En un curso de $36$ estudiantes, la cantidad de mujeres excede en $6$ al **doble** de la cantidad de hombres. Si $x$ representa la cantidad de mujeres e $y$ la de hombres, ¿cuántas **mujeres** hay en el curso?',
      options: [
        { id: 'A', text: '$10$' },
        { id: 'B', text: '$15$' },
        { id: 'C', text: '$21$' },
        { id: 'D', text: '$26$' }
      ],
      correct: 'D',
      hint: 'Plantea $x + y = 36$ y $x = 2y + 6$, y aplica sustitución directa.',
      answer: 'D) $26$',
      steps: [
        '**Paso 1: Plantear el sistema con $x$ = mujeres e $y$ = hombres.**\n$$\\begin{cases} x + y = 36 \\\\ x = 2y + 6 \\end{cases}$$',
        '**Paso 2: Sustituir $x = 2y + 6$ en la primera ecuación.**\n$$(2y + 6) + y = 36 \\implies 3y = 30 \\implies y = 10\\text{ hombres}$$',
        '**Paso 3: Calcular la cantidad de mujeres ($x$).**\n$$x = 2(10) + 6 = 26\\text{ mujeres}$$\n(Comprobación: $26 + 10 = 36$, y $26 = 2(10) + 6$. ✓) Alternativa **D**.'
      ],
      demreTip: '**Estrategia DEMRE:** Al decir «$x$ excede en $6$ al doble de $y$», traduce siempre **$x - 2y = 6 \\iff x = 2y + 6$**. No sumes $6$ al lado equivocado.\n\n**Análisis de distractores:**\n• **Opción A ($10$):** Corresponde a la cantidad de **hombres** ($y$), no de mujeres.\n• **Opción B ($15$):** Error de planteo: escribe $x = 2y$ olvidando el exceso de $6$ (y además no divide $36$ exacto).\n• **Opción C ($21$):** Resuelve $x - y = 6$ (olvidando «el **doble**» de hombres).'
    },
    {
      id: 'g-alg6-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un bote navega a rapidez constante en agua quieta ($v_b$) por un río cuya corriente tiene rapidez constante ($v_c$), tal como muestra el esquema. Cuando navega **a favor** de la corriente recorre **$60\\text{ km}$ en $3$ horas**, y cuando regresa **en contra** de la corriente recorre los mismos **$60\\text{ km}$ en $5$ horas**. ¿Cuál es la rapidez de la **corriente** ($v_c$)?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bote navegando 60 km a favor en 3 h y en contra en 5 h">
        <rect x="0" y="0" width="465" height="112" fill="#FFFFFF"/>
        <rect x="40" y="42" width="385" height="32" rx="6" fill="#DBEAFE" stroke="#1E4E79" stroke-width="1"/>
        <!-- Flechas río -->
        <line x1="66" y1="58" x2="146" y2="58" stroke="#1B6B4A" stroke-width="2.2"/>
        <polygon points="144,53 144,63 154,58" fill="#1B6B4A"/>
        <text x="108" y="34" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#1B6B4A" text-anchor="middle">A favor: 60 km en 3 h</text>
        <text x="108" y="88" font-family="IBM Plex Mono, monospace" font-size="8.4" fill="#1B6B4A" text-anchor="middle">vb + vc = 20 km/h</text>
        <!-- Centro -->
        <text x="232" y="61" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#1E4E79" text-anchor="middle">Corriente →</text>
        <!-- Regreso -->
        <line x1="398" y1="58" x2="318" y2="58" stroke="#A61C1C" stroke-width="2.2"/>
        <polygon points="320,53 320,63 310,58" fill="#A61C1C"/>
        <text x="356" y="34" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#A61C1C" text-anchor="middle">En contra: 60 km en 5 h</text>
        <text x="356" y="88" font-family="IBM Plex Mono, monospace" font-size="8.4" fill="#A61C1C" text-anchor="middle">vb − vc = 12 km/h</text>
      </svg>`,
      options: [
        { id: 'A', text: '$4\\text{ km/h}$' },
        { id: 'B', text: '$8\\text{ km/h}$' },
        { id: 'C', text: '$12\\text{ km/h}$' },
        { id: 'D', text: '$16\\text{ km/h}$' }
      ],
      correct: 'A',
      hint: 'Primero calcula la rapidez efectiva en cada sentido ($60/3 = 20$ y $60/5 = 12$); luego resuelve $v_b + v_c = 20$ y $v_b - v_c = 12$.',
      answer: 'A) $4\\text{ km/h}$',
      steps: [
        '**Paso 1: Obtener ambas rapideces efectivas ($v = d/t$).**\n• A favor: $v_b + v_c = \\dfrac{60}{3} = 20\\text{ km/h}$.\n• En contra: $v_b - v_c = \\dfrac{60}{5} = 12\\text{ km/h}$.',
        '**Paso 2: Restar ambas ecuaciones para eliminar $v_b$.**\n$$(v_b + v_c) - (v_b - v_c) = 20 - 12 \\implies 2v_c = 8 \\implies v_c = 4\\text{ km/h}$$',
        '**Paso 3: Verificar con la rapidez del bote.**\n$v_b = 16\\text{ km/h}$. A favor: $16 + 4 = 20$ ($60/20 = 3\\text{ h}$ ✓); en contra: $16 - 4 = 12$ ($60/12 = 5\\text{ h}$ ✓). Alternativa **A**.'
      ],
      demreTip: '**Estrategia DEMRE:** En problemas de río o viento, recuerda siempre el par simétrico: **bote = (a favor + en contra)/2** y **corriente = (a favor − en contra)/2**.\n\n**Análisis de distractores:**\n• **Opción B ($8\\text{ km/h}$):** Olvida dividir por $2$ al restar $20 - 12 = 8$.\n• **Opción C ($12\\text{ km/h}$):** Es la rapidez efectiva **en contra** de la corriente.\n• **Opción D ($16\\text{ km/h}$):** Corresponde a la rapidez del **bote** ($v_b$), no de la corriente ($v_c$).'
    },
    {
      id: 'g-alg6-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Dado el sistema de ecuaciones en $x$ e $y$:\n$$\\begin{cases} \\dfrac{2}{x} + \\dfrac{1}{y} = 5 \\\\[6pt] \\dfrac{4}{x} - \\dfrac{1}{y} = 7 \\end{cases}$$\n(con $x \\neq 0$ e $y \\neq 0$), ¿cuál es el valor exacto de **$x + y$**?',
      options: [
        { id: 'A', text: '$1$' },
        { id: 'B', text: '$\\dfrac{3}{2}$' },
        { id: 'C', text: '$3$' },
        { id: 'D', text: '$6$' }
      ],
      correct: 'B',
      hint: 'No saques MCM: usa un **cambio de variable** $u = \\frac{1}{x}$ y $v = \\frac{1}{y}$, suma las ecuaciones y luego invierte $u$ y $v$.',
      answer: 'B) $\\dfrac{3}{2}$',
      steps: [
        '**Paso 1: Aplicar el cambio de variable $u = \\dfrac{1}{x}$ y $v = \\dfrac{1}{y}$.**\n$$\\begin{cases} 2u + v = 5 \\\\ 4u - v = 7 \\end{cases}$$',
        '**Paso 2: Sumar ambas ecuaciones para eliminar $v$.**\n$$6u = 12 \\implies u = 2 \\implies \\dfrac{1}{x} = 2 \\implies x = \\dfrac{1}{2}$$',
        '**Paso 3: Hallar $v$ y luego $y$.**\n$$2(2) + v = 5 \\implies v = 1 \\implies \\dfrac{1}{y} = 1 \\implies y = 1$$',
        '**Paso 4: Sumar $x + y$ y verificar.**\n$$x + y = \\dfrac{1}{2} + 1 = \\dfrac{3}{2}$$\nComprobación: $\\frac{2}{0,5} + \\frac{1}{1} = 4 + 1 = 5$ ✓; $\\frac{4}{0,5} - 1 = 7$ ✓. Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En sistemas donde las incógnitas están en el **denominador**, jamás multipliques por $xy$ (generarías un término cruzado no lineal): sustituye $u = 1/x,\\; v = 1/y$ y resuelve como lineal en 10 segundos.\n\n**Análisis de distractores:**\n• **Opción A ($1$):** Corresponde únicamente a $y = 1$ (o a $u - v = 2 - 1$).\n• **Opción C ($3$):** Suma **$u + v = 2 + 1 = 3$** olvidando invertir las fracciones para recuperar $x$ e $y$.\n• **Opción D ($6$):** Multiplica $6u = 12$ mal o suma los términos sin cambio de variable.'
    }
  ]
};

export default SISTEMAS_CHAPTER;
