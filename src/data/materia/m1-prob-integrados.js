/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo IV: Probabilidad y Estadística
 * Capítulo 06: Problemas Integrados
 */

const MAPA_TOMO4_SVG = `
<svg viewBox="0 0 760 166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa integrador de los 6 capítulos del Tomo IV Probabilidad y Estadística">
  <rect x="0" y="0" width="760" height="166" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">ARQUITECTURA INTEGRADORA · TOMO IV PROBABILIDAD Y ESTADÍSTICA</text>

  <g font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <rect x="24" y="40" width="166" height="48" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
    <text x="107" y="61" font-size="10.2" font-weight="700" fill="#16382C">Cap. 01 · Datos</text>
    <text x="107" y="77" font-size="9.2" fill="#3D3630">Tablas f, F, h y gráficos</text>

    <line x1="192" y1="64" x2="210" y2="64" stroke="#A67C37" stroke-width="1.8"/>
    <polygon points="214,64 207,60 207,68" fill="#A67C37"/>

    <rect x="216" y="40" width="166" height="48" rx="7" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.2"/>
    <text x="299" y="61" font-size="10.2" font-weight="700" fill="#8C6528">Cap. 02 · Centro</text>
    <text x="299" y="77" font-size="9.2" fill="#3D3630">Promedio y linealidad</text>

    <line x1="384" y1="64" x2="402" y2="64" stroke="#A67C37" stroke-width="1.8"/>
    <polygon points="406,64 399,60 399,68" fill="#A67C37"/>

    <rect x="408" y="40" width="166" height="48" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
    <text x="491" y="61" font-size="10.2" font-weight="700" fill="#16382C">Cap. 03–04 · Posición</text>
    <text x="491" y="77" font-size="9.2" fill="#3D3630">Q, P, RIC y cajón</text>

    <line x1="576" y1="64" x2="594" y2="64" stroke="#A67C37" stroke-width="1.8"/>
    <polygon points="598,64 591,60 591,68" fill="#A67C37"/>

    <rect x="600" y="40" width="136" height="48" rx="7" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.2"/>
    <text x="668" y="61" font-size="10.2" font-weight="700" fill="#7D2638">Cap. 05 · Azar</text>
    <text x="668" y="77" font-size="9.2" fill="#3D3630">Aditiva y multiplicativa</text>

    <rect x="92" y="106" width="576" height="42" rx="8" fill="#16382C"/>
    <text x="380" y="125" font-size="10.6" font-weight="700" fill="#FCFBF7">CAP. 06 · PROBLEMAS INTEGRADOS PAES M1 (DATOS ↔ POSICIÓN ↔ PROBABILIDAD)</text>
    <text x="380" y="139" font-size="9.2" fill="#E6DEC8">Tablas → hᵢ = P(A) · Acumulada → Qᵢ → Cajón · Urnas algebraicas · Auditoría Paso 1–4</text>
  </g>
</svg>`;

const PROB_INTEGRADOS_CHAPTER = {
  id: 'm1-prob-integrados',
  axisId: 'm1-probabilidad',
  chapterNum: '06',
  volumeTitle: 'Tomo IV · Eje de Probabilidad y Estadística',
  unit: 'Integración del eje',
  title: 'Problemas Integrados',
  symbol: '∑',
  includeAllAxisFormulas: true,
  subtitle: 'Cierre editorial del Tomo IV y de todo Matemática M1: puentes entre tablas, gráficos, promedio, cuartiles, diagrama de cajón y reglas aditiva/multiplicativa.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '55–70 min',
  demreWeight: 'Cierre de eje (2–4 ítems integradores en M1)',
  symbology: [
    { symbol: '$h_i = \\frac{f_i}{n} = P(A)$', reading: 'Puente frecuencia → probabilidad', meaning: 'Al elegir al azar un individuo de una tabla o gráfico, su probabilidad es exactamente su frecuencia relativa $h_i$.' },
    { symbol: '$\\bar{x} = \\sum x_i \\cdot P(X = x_i)$', reading: 'Promedio ponderado por probabilidad', meaning: 'Conecta tablas de probabilidad (como dados cargados) con la media aritmética.' },
    { symbol: '$F_i \\to Q_1, Q_2, Q_3 \\to \\text{Cajón}$', reading: 'Cadena descriptiva completa', meaning: 'De la frecuencia acumulada se extraen los cuartiles y con ellos se construye el diagrama.' },
    { symbol: '$P(X \\le Q_k) \\ge \\frac{k}{4}$', reading: 'Probabilidad desde un cuartil', meaning: 'Al elegir un dato al azar del grupo, la probabilidad de que sea $\\le Q_k$ es al menos $25k\\%$.' },
    { symbol: '$\\bar{x}\' = k\\bar{x} + c,\\; RIC\' = |k|RIC$', reading: 'Efecto afín global', meaning: 'Conecta tendencia central (Cap. 02) y dispersión central (Cap. 03–04).' },
    { symbol: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$', reading: 'Cruce en tabla de contingencia', meaning: 'Permite calcular uniones sin contar doble la celda de intersección.' },
    { symbol: '$\\sum f_i = n \\iff \\sum P_i = 1$', reading: 'Cierre de verificación', meaning: 'Todo problema integrador exige cerrar el total antes de responder.' },
    { symbol: '$\\text{Paso } k$', reading: 'Auditoría de procedimiento', meaning: 'En preguntas de Argumentar, valida cada paso de manera independiente.' }
  ],
  objectives: [
    'Conectar **tablas y gráficos** directamente con **probabilidades simples y compuestas** ($h_i = P$).',
    'Transitar de una **tabla acumulada** a **cuartiles, $RIC$, diagrama de cajón** y probabilidad de caer en un tramo.',
    'Combinar **promedio ponderado**, **transformaciones lineales** y **comparación de grupos**.',
    'Modelar **ecuaciones algebraicas** dentro de tablas de frecuencia, probabilidades o urnas con parámetro $x$.',
    'Detectar con rigor el **primer error** en resoluciones estadísticas o probabilísticas de varios pasos.'
  ],
  sections: [
    {
      id: 'sec-6-1',
      num: '6.1',
      title: 'Mapa integrador del Tomo IV',
      summary: 'Cómo los 5 capítulos anteriores se entrelazan en las preguntas finales de la PAES M1.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 6.1 — Arquitectura completa de Probabilidad y Estadística PAES M1.',
          markup: MAPA_TOMO4_SVG
        },
        {
          type: 'table',
          caption: 'Tabla 6.1 — Señales del enunciado para combinar herramientas',
          headers: ['Pista en el enunciado', 'Herramientas combinadas', 'Capítulos'],
          rows: [
            ['«De la tabla, se escoge uno al azar…»', 'Frecuencia $f_i$ / $F_i$ + Laplace', 'Cap. 01 + 05'],
            ['«Se escoge un dato sobre $Q_3$…»', 'Cuartiles / cajón + probabilidad', 'Cap. 03–04 + 05'],
            ['«Se duplica cada dato y se suma $c$»', 'Linealidad de $\\bar{x}$, $Me$ y $RIC$', 'Cap. 02 + 03–04'],
            ['«Caja con $x$ bolitas rojas y $P = \\dots$»', 'Ecuación algebraica + regla mult.', 'Cap. 05 + Álgebra']
          ]
        }
      ]
    },
    {
      id: 'sec-6-2',
      num: '6.2',
      title: 'Puente 1: Tablas y gráficos + probabilidad compuesta',
      summary: 'Las tablas de doble entrada permiten responder preguntas aditivas y condicionales en segundos.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Al elegir **una persona al azar** desde una tabla de contingencia o gráfico de barras, la probabilidad es $f_{\\text{favorable}} / N_{\\text{total}}$. Si se eligen **dos personas sin reposición**, el segundo denominador pasa a $N - 1$ y debes verificar si el enunciado fija el orden o pide **ambos órdenes**.'
        }
      ]
    },
    {
      id: 'sec-6-3',
      num: '6.3',
      title: 'Puente 2: Frecuencia acumulada → cuartiles → cajón → probabilidad',
      summary: 'Una sola tabla resume toda la cadena descriptiva e inferencial.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Desde la columna $F_i$ obtienes simultáneamente el total $n$, el **promedio** (usando $f_i = F_i - F_{i-1}$), los **cuartiles** ($Q_1, Q_2, Q_3$) para trazar el **diagrama de cajón** y la probabilidad de elegir al azar un valor en cualquier tramo.'
        }
      ]
    },
    {
      id: 'sec-6-4',
      num: '6.4',
      title: 'Puente 3: Promedio vs. mediana y efecto de transformaciones',
      summary: 'Qué cambia y qué permanece intacto al modificar o reescalar una muestra.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 6.2 — Resumen comparativo bajo cambios en los datos',
          headers: ['Cambio en los datos', 'Promedio $\\bar{x}$', 'Mediana $Me$', '$RIC$', 'Rango $R$'],
          rows: [
            ['Sumar constante $+c$', '$+c$', '$+c$', 'No cambia', 'No cambia'],
            ['Multiplicar por $k > 0$', '$\\times k$', '$\\times k$', '$\\times k$', '$\\times k$'],
            ['Aumentar mucho el $\\text{Máx}$', 'Aumenta', 'No cambia', 'No cambia', 'Aumenta']
          ]
        }
      ]
    },
    {
      id: 'sec-6-5',
      num: '6.5',
      title: 'Puente 4: Modelación con incógnita x en tablas y urnas',
      summary: 'Convierte las condiciones estadísticas en una ecuación limpia antes de operar.',
      blocks: [
        {
          type: 'bullets',
          items: [
            '**En tablas de frecuencia:** plantea $\\sum f_i = n$ o $\\frac{\\sum x_i f_i}{n} = \\bar{x}$.',
            '**En tablas de probabilidad:** plantea $\\sum p_i = 1$.',
            '**En urnas con $x$ bolitas:** escribe la fracción favorable/total y despeja con producto cruzado o raíz cuadrada.'
          ]
        }
      ]
    },
    {
      id: 'sec-6-6',
      num: '6.6',
      title: 'Protocolo final de auditoría PAES (cierre de M1)',
      summary: 'Cinco verificaciones de 3 segundos para asegurar puntaje máximo en Probabilidad y Estadística.',
      blocks: [
        {
          type: 'bullets',
          items: [
            '1. **¿Datos ordenados?** Obligatorio antes de calcular $Me, Q_k$ o $P_k$.',
            '2. **¿Frecuencia simple o acumulada?** Verifica el encabezado ($f_i$ vs. $F_i$).',
            '3. **¿Pide % o cantidad?** Confirma si dos grupos tienen distinto tamaño $n$.',
            '4. **¿Con o sin reposición?** Verifica si el denominador baja en la segunda extracción.',
            '5. **¿Valor razonable?** $x_{\\text{mín}} \\le \\bar{x} \\le x_{\\text{máx}}$ y $0 \\le P(A) \\le 1$.'
          ]
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-prob6-1',
      title: 'De tabla de frecuencias a promedio, cuartiles y probabilidad',
      problem: 'Dada la tabla de notas $\\{3: 4,\\; 4: 6,\\; 5: 6,\\; 6: 4\\}$ ($n = 20$), halla $\\bar{x}$, $Me$, $RIC$ y $P(\\text{nota} \\ge 5)$.',
      steps: [
        '**Paso 1: Promedio.**\n$$\\bar{x} = \\frac{3(4) + 4(6) + 5(6) + 6(4)}{20} = \\frac{12 + 24 + 30 + 24}{20} = \\frac{90}{20} = 4{,}5$$',
        '**Paso 2: Acumuladas $F = [4, 10, 16, 20]$ y cuartiles ($n = 20$).**\n• $Q_1$ ($p=5$): ambos en $4 \\implies Q_1 = 4$.\n• $Q_2$ ($p=10$, frontera): $\\frac{4 + 5}{2} = 4{,}5$.\n• $Q_3$ ($p=15$): ambos en $5 \\implies Q_3 = 5$.\n$$RIC = 5 - 4 = 1$$',
        '**Paso 3: Probabilidad de nota $\\ge 5$.**\n$$P(\\text{nota} \\ge 5) = \\frac{6 + 4}{20} = \\frac{10}{20} = 0{,}5$$'
      ],
      result: '$\\bar{x} = 4{,}5$, $Me = 4{,}5$, $RIC = 1$, $P(\\ge 5) = 0{,}5$.'
    },
    {
      id: 'we-prob6-2',
      title: 'Selección de 2 estudiantes sin reposición desde un gráfico/tabla',
      problem: 'De $6$ alumnos que obtuvieron nota $7$ y $4$ que obtuvieron nota $6$, se eligen $2$ al azar sin reposición para un premio. ¿Cuál es $P(\\text{ambos tengan nota } 7)$?',
      steps: [
        '**Paso 1: Contar total $N = 10$.**\n• 1.º con nota $7$: $\\frac{6}{10}$.\n• 2.º con nota $7$: $\\frac{5}{9}$.',
        '**Paso 2: Multiplicar.**\n$$P = \\frac{6}{10} \\cdot \\frac{5}{9} = \\frac{30}{90} = \\frac{1}{3}$$'
      ],
      result: '$\\dfrac{1}{3}$.'
    },
    {
      id: 'we-prob6-3',
      title: 'Comparar probabilidad entre dos cajas con parámetro $x$',
      problem: 'Caja A: $x$ blancas y $2$ negras. Caja B: $x + 1$ blancas y $3$ negras ($x > 0$). ¿En cuál es mayor la probabilidad de sacar blanca?',
      steps: [
        '**Paso 1: Escribir ambas probabilidades.**\n$$P_A = \\frac{x}{x + 2}, \\qquad P_B = \\frac{x + 1}{x + 4}$$',
        '**Paso 2: Comparar por producto cruzado (denominadores positivos).**\n$$x(x + 4) = x^2 + 4x \\quad \\text{vs.} \\quad (x + 1)(x + 2) = x^2 + 3x + 2$$\nRestando $x^2 + 3x$: comparamos **$x$ vs. $2$**. Si $x > 2$, $P_A > P_B$; si $x = 2$, iguales; si $x = 1$, $P_B > P_A$.'
      ],
      result: 'Depende de $x$: para $x = 2$ son iguales ($1/2$); para $x > 2$ gana Caja A.'
    },
    {
      id: 'we-prob6-4',
      title: 'De diagrama de cajón a probabilidad con datos distintos',
      problem: 'En un grupo de $60$ puntajes todos distintos, $Q_1 = 420$ y $Q_3 = 640$. Si se escogen $2$ personas al azar **sin reposición**, ¿cuál es la probabilidad de que ambas estén dentro de la caja $[420, 640]$?',
      steps: [
        '**Paso 1: Contar cuántas personas están en la caja.**\nSin empates y con $n = 60$, exactamente el $50\\%$ ($30$ personas) están en $[Q_1, Q_3]$.',
        '**Paso 2: Multiplicar sin reposición.**\n$$P = \\frac{30}{60} \\cdot \\frac{29}{59} = \\frac{29}{118}$$'
      ],
      result: '$\\dfrac{29}{118}$.'
    },
    {
      id: 'we-prob6-5',
      title: 'Promedio y probabilidad en tabla con valor $0$',
      problem: 'Las caras de una ruleta equiprobable de $5$ sectores marcan $0, 2, 4, 6, 8$. ¿Cuál es el promedio de puntaje en un giro y la probabilidad de obtener **al menos $4$** en un giro?',
      steps: [
        '**Paso 1: Promedio.**\n$$\\bar{x} = \\frac{0 + 2 + 4 + 6 + 8}{5} = \\frac{20}{5} = 4$$',
        '**Paso 2: Probabilidad de $\\ge 4$.**\nCasos favorables: $\\{4, 6, 8\\}$ ($3$ de $5$).\n$$P = \\frac{3}{5} = 0{,}6$$'
      ],
      result: '$\\bar{x} = 4$ y $P(\\ge 4) = 0{,}6$.'
    }
  ],
  demreQuestionIds: ['M1-ST-62', 'M1-USS26-61', 'M1-2026-57', 'M1-USS26-56'],
  traps: [
    {
      title: 'Usar la probabilidad de «una persona» cuando preguntan «dos sin reposición»',
      wrong: 'Piden sacar $2$ personas del grupo $A$ y responder $h_A \\cdot h_A$.',
      right: 'Sin reposición baja tanto el numerador como el denominador: $\\frac{f_A}{N} \\cdot \\frac{f_A - 1}{N - 1}$.',
      explanation: 'La elección de personas distintas siempre es sin reposición.'
    },
    {
      title: 'Creer que el promedio de una tabla de frecuencias es el promedio de los valores',
      wrong: 'Promediar $0, 1, 2$ como $1$ cuando sus frecuencias son $5, 1, 14$.',
      right: 'Ponderar siempre por frecuencia: $\\frac{\\sum x_i f_i}{n}$.',
      explanation: 'Solo coincide si todas las frecuencias son iguales.'
    },
    {
      title: 'Sumar frecuencias acumuladas para obtener $P(A)$',
      wrong: 'Leer $F_3 / n$ para hallar la probabilidad exacta del valor $x_3$.',
      right: '$F_3 / n$ es $P(X \\le x_3)$; para exacto debes restar: $(F_3 - F_2) / n$.',
      explanation: 'Misma regla de Cap. 01 aplicada a probabilidades.'
    },
    {
      title: 'Aplicar $+c$ al $RIC$ en problemas combinados de transformación',
      wrong: '«Si a todos los puntajes les sumo $20$, el $RIC$ y el promedio suben $20$.»',
      right: 'Solo suben $20$ las medidas de **posición/centro** ($\\bar{x}, Me, Q_i$); **$RIC$ y $R$ no cambian**.',
      explanation: 'Es una de las preguntas favoritas del DEMRE para cerrar el eje.'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Puentes Estadística ↔ Probabilidad',
      items: [
        { name: 'Probabilidad desde tabla', expr: '$P(X = x_i) = h_i = \\dfrac{f_i}{n}$', note: 'Al elegir 1 dato al azar.' },
        { name: 'Acumulada a probabilidad', expr: '$P(X \\le x_k) = \\dfrac{F_k}{n} = H_k$', note: 'A lo más $x_k$.' },
        { name: 'Probabilidad del complemento', expr: '$P(X > x_k) = 1 - \\dfrac{F_k}{n}$', note: 'Estrictamente mayor.' },
        { name: 'Media desde probabilidades', expr: '$\\bar{x} = \\sum x_i \\cdot P(X = x_i)$', note: 'Útil en dados cargados.' }
      ]
    },
    {
      groupTitle: '2. Puentes Cuartiles / Cajón ↔ Probabilidad',
      items: [
        { name: 'Caer bajo $Q_1$', expr: '$P(X \\le Q_1) \\ge 0{,}25$', note: 'Igual si sin empates y $4 \\mid n$.' },
        { name: 'Caer dentro del cajón', expr: '$P(Q_1 \\le X \\le Q_3) \\ge 0{,}50$', note: 'Bloque central.' },
        { name: '2 distintos dentro del cajón', expr: '$\\dfrac{m}{n} \\cdot \\dfrac{m - 1}{n - 1}$', note: '$m$: datos en $[Q_1, Q_3]$.' },
        { name: 'Cierre de longitudes', expr: '$R = L_1 + RIC + L_2$', note: 'Verifica tu lectura del gráfico.' }
      ]
    },
    {
      groupTitle: '3. Resumen global de transformaciones ($y = ax + c$)',
      items: [
        { name: 'Centro y posición', expr: '$\\bar{x}\', Q_k\' = a\\bar{x} + c,\\; aQ_k + c$', note: 'Siguen traslación y escala.' },
        { name: 'Dispersión ($R, RIC$)', expr: '$R\' = |a|R,\\; RIC\' = |a|RIC$', note: 'Inmunes a $+c$.' },
        { name: 'Combinación de grupos', expr: '$\\bar{x}_T = \\dfrac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$', note: 'Igualmente para porcentajes.' },
        { name: 'Probabilidad bajo $y = ax + c$', expr: '$P(Y \\le ak + c) = P(X \\le k)$', note: 'Si $a > 0$, invariante.' }
      ]
    },
    {
      groupTitle: '4. Ecuaciones frecuentes en integración M1',
      items: [
        { name: 'Cierre de tabla de frec.', expr: '$\\sum f_i = n$', note: 'Despeja $x$ antes de promediar.' },
        { name: 'Cierre de tabla de prob.', expr: '$\\sum p_i = 1$', note: 'Especialmente dados cargados.' },
        { name: '2 extracciones con rep.', expr: '$[P(A)]^2 = q \\implies P(A) = \\sqrt{q}$', note: 'Atajo sin cuadrática.' },
        { name: 'Producto cruzado de razones', expr: '$\\dfrac{a}{b} > \\dfrac{c}{d} \\iff ad > bc$', note: 'Con $b, d > 0$.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-prob6-1',
      prompt: 'En un curso de $40$ estudiantes, $10$ tienen nota $< 4$. Si se elige uno al azar, ¿cuál es $P(\\text{nota} \\ge 4)$?',
      options: [
        { id: 'A', text: '$0{,}25$' },
        { id: 'B', text: '$0{,}50$' },
        { id: 'C', text: '$0{,}75$' },
        { id: 'D', text: '$0{,}80$' }
      ],
      correct: 'C',
      explanation: 'Complemento: $1 - \\frac{10}{40} = 1 - 0{,}25 = 0{,}75$.'
    },
    {
      id: 'qc-prob6-2',
      prompt: 'Si a todos los datos se les multiplica por $3$ y se les resta $10$, ¿qué le pasa al promedio y al $RIC$?',
      options: [
        { id: 'A', text: '$\\bar{x}\' = 3\\bar{x} - 10$ y $RIC\' = 3RIC$' },
        { id: 'B', text: '$\\bar{x}\' = 3\\bar{x} - 10$ y $RIC\' = 3RIC - 10$' },
        { id: 'C', text: '$\\bar{x}\' = 3\\bar{x}$ y $RIC\' = 3RIC$' },
        { id: 'D', text: '$\\bar{x}\' = \\bar{x} - 10$ y $RIC\' = RIC$' }
      ],
      correct: 'A',
      explanation: 'La traslación $-10$ afecta al promedio, pero se cancela en $RIC = Q_3 - Q_1$.'
    },
    {
      id: 'qc-prob6-3',
      prompt: 'En un conjunto de $20$ datos distintos, ¿cuál es $P(\\text{elegir un dato} \\le Q_1)$?',
      options: [
        { id: 'A', text: '$0{,}20$' },
        { id: 'B', text: '$0{,}25$' },
        { id: 'C', text: '$0{,}50$' },
        { id: 'D', text: '$0{,}75$' }
      ],
      correct: 'B',
      explanation: 'Con $20$ datos distintos ($4 \\mid 20$), exactamente $5$ de $20$ ($25\\%$) son $\\le Q_1$.'
    }
  ],
  guideTheory: {
    objective: 'Integrar todos los conceptos del Tomo IV (tablas, gráficos, promedio, cuartiles, diagrama de cajón y reglas de probabilidad) en problemas multi-etapa estilo PAES M1.',
    intro: 'Esta guía final reúne los puentes más evaluados por el DEMRE entre **Estadística Descriptiva** y **Probabilidades**.',
    sections: [
      {
        num: '0.1',
        title: 'Puentes clave de integración del eje',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**Tabla → Probabilidad:** $P(A) = h_i = \\frac{f_i}{n}$.',
              '**Acumulada → Cuartiles:** ubica $p = \\frac{kn}{100}$ en $F_i$.',
              '**Cajón → Dispersión:** $RIC = Q_3 - Q_1$, $R = \\text{Máx} - \\text{Mín}$.',
              '**Transformación $ax + c$:** $RIC$ solo cambia por $|a|$.'
            ]
          },
          {
            type: 'boxed',
            formula: '$$P(A \\text{ y } B) = P(A) \\cdot P(B \\mid A)$$',
            note: 'En tablas y urnas, revisa siempre si hay reposición.'
          }
        ],
        sideSvg: `<svg viewBox="0 0 218 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa conceptual de integración: Tablas, Posición y Probabilidad">
          <rect width="218" height="118" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <rect x="16" y="14" width="84" height="28" rx="4" fill="#EFEFEF" stroke="#111111" stroke-width="1"/>
          <rect x="118" y="14" width="84" height="28" rx="4" fill="#EFEFEF" stroke="#111111" stroke-width="1"/>
          <rect x="52" y="72" width="114" height="30" rx="4" fill="#D9D9D9" stroke="#111111" stroke-width="1.3"/>
          <line x1="58" y1="42" x2="90" y2="72" stroke="#111111" stroke-width="1.2"/>
          <line x1="160" y1="42" x2="128" y2="72" stroke="#111111" stroke-width="1.2"/>
          <g font-family="sans-serif" font-size="8.2" font-weight="700" text-anchor="middle" fill="#111111">
            <text x="58" y="31">Tablas y x̄</text>
            <text x="160" y="31">Q, P y Cajón</text>
            <text x="109" y="90">Probabilidad P(A)</text>
          </g>
        </svg>`,
        sideCaption: 'Integración completa de los 6 capítulos.'
      },
      {
        num: '0.2',
        title: 'Tabla maestra de cierres rápidos',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Controles de sanidad antes de marcar alternativa',
            headers: ['Tema', 'Regla de cierre', 'Error típico'],
            rows: [
              ['Tabla acumulada', 'Última $F_i = n$', 'Sumar toda la columna $F_i$'],
              ['Promedio', '$x_{\\text{mín}} \\le \\bar{x} \\le x_{\\text{máx}}$', 'Omitir el cero o los pesos'],
              ['Cuartiles / Cajón', 'Al menos $25\\%$ por tramo', 'Tramo largo = más datos'],
              ['Probabilidad', '$0 \\le P(A) \\le 1$', 'No restar $P(A \\cap B)$ o $1$ al total']
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**En problemas con 2 etapas**, resuelve primero el cierre estadístico ($n$, $f_i$ o $Q_k$) y recién después calcula la probabilidad.',
      '**En urnas con parámetro $x$**, usa producto cruzado o raíz cuadrada para despejar sin expandir polinomios.',
      '**Al comparar grupos**, exige siempre conocer $n_A$ y $n_B$ antes de comparar cantidades absolutas.'
    ]
  },
  guideExercises: [
    {
      id: 'g-prob6-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'La tabla muestra la frecuencia **acumulada** $F_i$ del número de talleres inscritos por $40$ estudiantes. Si se escoge un estudiante al azar, ¿cuál es la probabilidad de que se haya inscrito en **exactamente $2$ talleres**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 82" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabla de talleres con frecuencia acumulada F">
        <rect width="430" height="82" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="0" y1="41" x2="430" y2="41" stroke="#111111" stroke-width="0.9"/>
        <line x1="120" y1="0" x2="120" y2="82" stroke="#111111" stroke-width="0.9"/>
        <g stroke="#111111" stroke-width="0.6">
          <line x1="197" y1="0" x2="197" y2="82"/><line x1="274" y1="0" x2="274" y2="82"/>
          <line x1="352" y1="0" x2="352" y2="82"/>
        </g>
        <g font-family="sans-serif" font-size="10" text-anchor="middle" fill="#111111">
          <text x="60" y="25" font-weight="700">Talleres</text>
          <text x="158" y="25">0</text><text x="235" y="25">1</text><text x="313" y="25">2</text><text x="391" y="25">3</text>
          <text x="60" y="65" font-weight="700">F (acum.)</text>
          <text x="158" y="65">6</text><text x="235" y="65">18</text><text x="313" y="65">32</text><text x="391" y="65">40</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$0{,}35$' },
        { id: 'B', text: '$0{,}80$' },
        { id: 'C', text: '$0{,}45$' },
        { id: 'D', text: '$0{,}20$' }
      ],
      correct: 'A',
      hint: '$f_2 = F_2 - F_1 = 32 - 18 = 14$. Divide por $n = 40$.',
      answer: '$0{,}35$',
      steps: [
        '**Paso 1: Obtener $f_2$.**\n$$f_2 = 32 - 18 = 14$$',
        '**Paso 2: Calcular la probabilidad.**\n$$P(X = 2) = \\frac{14}{40} = 0{,}35$$'
      ],
      demreTip: '**Estrategia DEMRE:** En tablas acumuladas, exacto = resta ($F_i - F_{i-1}$).\n\n**Análisis de distractores:**\n• **Opción B ($0{,}80$):** Lee $F_2 / 40$ («a lo más $2$»).\n• **Opción C ($0{,}45$):** Lee $F_1 / 40$.\n• **Opción D ($0{,}20$):** Es $P(X = 3) = 8/40$.'
    },
    {
      id: 'g-prob6-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'En el gráfico de barras se muestra la cantidad de estudiantes según su color favorito. Si se eligen **$2$ estudiantes al azar sin reposición**, ¿cuál es la probabilidad de que ambos prefieran **Verde**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 136" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de barras de colores: Rojo 5, Azul 9, Verde 6">
        <rect width="218" height="136" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="34" y1="106" x2="196" y2="106" stroke="#111111" stroke-width="1.2"/>
        <line x1="34" y1="106" x2="34" y2="18" stroke="#111111" stroke-width="1.2"/>
        <!-- 1 est = 8px -->
        <rect x="52" y="66" width="32" height="40" fill="#E6E6E6" stroke="#111111" stroke-width="1.1"/>
        <rect x="100" y="34" width="32" height="72" fill="#C4C4C4" stroke="#111111" stroke-width="1.1"/>
        <rect x="148" y="58" width="32" height="48" fill="#9E9E9E" stroke="#111111" stroke-width="1.1"/>
        <g font-family="sans-serif" font-size="8.4" font-weight="700" text-anchor="middle" fill="#111111">
          <text x="68" y="61">5</text><text x="116" y="29">9</text><text x="164" y="53">6</text>
          <text x="68" y="120">Rojo</text><text x="116" y="120">Azul</text><text x="164" y="120">Verde</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$\\dfrac{3}{38}$' },
        { id: 'B', text: '$\\dfrac{9}{100}$' },
        { id: 'C', text: '$\\dfrac{3}{10}$' },
        { id: 'D', text: '$\\dfrac{1}{19}$' }
      ],
      correct: 'A',
      hint: 'Total $N = 5 + 9 + 6 = 20$. Sin reposición: $\\frac{6}{20} \\cdot \\frac{5}{19}$.',
      answer: '$\\dfrac{3}{38}$',
      steps: [
        '**Paso 1: Calcular el total.**\n$N = 5 + 9 + 6 = 20$.',
        '**Paso 2: Multiplicar sin reposición.**\n$$P = \\frac{6}{20} \\cdot \\frac{5}{19} = \\frac{30}{380} = \\frac{3}{38}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Simplifica antes de multiplicar: $\\frac{6}{20} \\cdot \\frac{5}{19} = \\frac{3}{10} \\cdot \\frac{5}{19} = \\frac{3}{38}$.\n\n**Análisis de distractores:**\n• **Opción B ($9/100$):** Calcula con reposición ($(6/20)^2$).\n• **Opción C ($3/10$):** Solo extrae $1$ estudiante.\n• **Opción D ($1/19$):** Error al simplificar.'
    },
    {
      id: 'g-prob6-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'De un curso de $40$ estudiantes, se muestra su diagrama de cajón de puntajes (todos distintos). ¿Cuál es el **porcentaje** de estudiantes que obtuvo entre $40$ y $70$ puntos (ambos incluidos), y qué ocurre si se escoge uno al azar y se pide $P(x \\ge 70)$?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de cajón: Mín=20, Q1=40, Me=55, Q3=70, Máx=95">
        <rect width="430" height="96" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="36" y1="68" x2="396" y2="68" stroke="#111111" stroke-width="1.2"/>
        <!-- 10->36, 100->396 (4px/pto): 20=76, 40=156, 55=216, 70=276, 95=376 -->
        <line x1="76" y1="38" x2="156" y2="38" stroke="#111111" stroke-width="1.6"/>
        <line x1="76" y1="28" x2="76" y2="48" stroke="#111111" stroke-width="1.8"/>
        <rect x="156" y="24" width="120" height="28" fill="#DCDCDC" stroke="#111111" stroke-width="1.5"/>
        <line x1="216" y1="24" x2="216" y2="52" stroke="#111111" stroke-width="2.4"/>
        <line x1="276" y1="38" x2="376" y2="38" stroke="#111111" stroke-width="1.6"/>
        <line x1="376" y1="28" x2="376" y2="48" stroke="#111111" stroke-width="1.8"/>
        <g font-family="sans-serif" font-size="8.4" font-weight="700" text-anchor="middle" fill="#111111">
          <text x="76" y="82">20</text><text x="156" y="82">40</text>
          <text x="216" y="82">55</text><text x="276" y="82">70</text><text x="376" y="82">95</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$50\\%$; $P = 0{,}25$' },
        { id: 'B', text: '$50\\%$; $P = 0{,}75$' },
        { id: 'C', text: '$25\\%$; $P = 0{,}25$' },
        { id: 'D', text: '$75\\%$; $P = 0{,}25$' }
      ],
      correct: 'A',
      hint: '$[40, 70] = [Q_1, Q_3]$ ($50\\%$ central); sobre $Q_3$ queda $25\\%$.',
      answer: '$50\\%$; $P = 0{,}25$',
      steps: [
        '**Paso 1: Identificar la caja.**\n$40 = Q_1$ y $70 = Q_3$. Como los $40$ puntajes son distintos, exactamente el **$50\\%$** ($20$ estudiantes) está en $[40, 70]$.',
        '**Paso 2: Calcular $P(x \\ge 70)$.**\nSobre $Q_3$ queda exactamente el $25\\%$, es decir **$P = 0{,}25$**.'
      ],
      demreTip: '**Estrategia DEMRE:** Con $n$ múltiplo de $4$ y datos distintos, las cuatro regiones valen exactamente $0{,}25$.\n\n**Análisis de distractores:**\n• **Opción B:** Invierte $\\ge Q_3$ con $\\le Q_3$.\n• **Opción C:** Cuenta solo medio cajón.\n• **Opción D:** Incluye el bigote inferior.'
    },
    {
      id: 'g-prob6-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'En un experimento se lanza una moneda cargada que da **cara** con probabilidad $p$ y **sello** con $1 - p$. Si se sabe que en la tabla adjunta el valor esperado (promedio) de la variable $X$ es $1{,}4$, ¿cuál es el valor de **$p$**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 78" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabla de valores X y probabilidades p y 1-p">
        <rect width="430" height="78" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="0" y1="39" x2="430" y2="39" stroke="#111111" stroke-width="0.9"/>
        <line x1="150" y1="0" x2="150" y2="78" stroke="#111111" stroke-width="0.9"/>
        <line x1="290" y1="0" x2="290" y2="78" stroke="#111111" stroke-width="0.6"/>
        <g font-family="sans-serif" font-size="10" text-anchor="middle" fill="#111111">
          <text x="75" y="24" font-weight="700">Valor X</text><text x="220" y="24">0</text><text x="360" y="24">2</text>
          <text x="75" y="63" font-weight="700">Probabilidad</text><text x="220" y="63">1 − p</text><text x="360" y="63">p</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$0{,}3$' },
        { id: 'B', text: '$0{,}6$' },
        { id: 'C', text: '$0{,}7$' },
        { id: 'D', text: '$0{,}8$' }
      ],
      correct: 'C',
      hint: 'Plantea $0 \\cdot (1 - p) + 2 \\cdot p = 1{,}4$.',
      answer: '$0{,}7$',
      steps: [
        '**Paso 1: Aplicar el promedio ponderado por probabilidad.**\n$$0(1 - p) + 2p = 1{,}4$$',
        '**Paso 2: Despejar $p$.**\n$$2p = 1{,}4 \\implies p = 0{,}7$$'
      ],
      demreTip: '**Estrategia DEMRE:** Al multiplicar el valor $0$ por su probabilidad se anula ese término y queda una ecuación inmediata.\n\n**Análisis de distractores:**\n• **Opción A ($0{,}3$):** Entrega $1 - p$.\n• **Opción B ($0{,}6$):** Error al dividir $1{,}4 / 2$.\n• **Opción D ($0{,}8$):** Suma mal.'
    },
    {
      id: 'g-prob6-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Un taller tiene $20$ operarios (sueldo promedio \\$500.000) y $5$ supervisores (sueldo promedio \\$1.000.000). Para hallar la probabilidad de elegir al azar a alguien que gane sobre \\$600.000 y el sueldo promedio total, una estudiante realiza:\n\n**Paso 1:** Suma total de operarios: $20 \\cdot 500.000 = 10.000.000$.\n**Paso 2:** Suma total de supervisores: $5 \\cdot 1.000.000 = 5.000.000$.\n**Paso 3:** Promedio de los $25$ trabajadores: $\\frac{15.000.000}{25} = \\$600.000$.\n**Paso 4:** Concluye que la probabilidad de ganar sobre \\$600.000 es exactamente $\\frac{5}{25} = 0{,}2$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'D',
      hint: 'Un promedio de \\$500.000 **no** impide que algunos operarios ganen más de \\$600.000 (y viceversa).',
      answer: 'Paso 4',
      steps: [
        '**Paso 1–3 (Correctos):** Las sumas y el promedio ponderado (\\$600.000) son exactos.',
        '**Paso 4 (PRIMER ERROR):** Confunde el **promedio** con la **mediana** o con que todos ganen lo mismo. Podrían existir operarios con sueldos de \\$650.000 compensados por otros con \\$350.000.'
      ],
      demreTip: '**Estrategia DEMRE:** Un promedio nunca permite contar con exactitud cuántos datos superan cierto umbral.\n\n**Análisis de distractores:**\n• **Opciones A, B y C:** El cálculo del promedio ponderado es completamente correcto.'
    },
    {
      id: 'g-prob6-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'En el siguiente gráfico circular de una muestra de $200$ jóvenes se representan sus preferencias deportivas. Si se elige un joven al azar, ¿cuál es la probabilidad de que prefiera **Tenis** o **Natación**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico circular: Fútbol 40%, Básquet 25%, Tenis 20%, Natación 15%">
        <rect width="218" height="140" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Fútbol 40%=144°, Básquet 25%=90°, Tenis 20%=72°, Natación 15%=54° -->
        <circle cx="76" cy="70" r="46" fill="#EEEEEE" stroke="#111111" stroke-width="1.2"/>
        <path d="M 76 70 L 76 24 A 46 46 0 0 1 103 107.2 Z" fill="#C4C4C4" stroke="#111111" stroke-width="1"/>
        <path d="M 76 70 L 103 107.2 A 46 46 0 0 1 30.8 78.6 Z" fill="#DCDCDC" stroke="#111111" stroke-width="1"/>
        <path d="M 76 70 L 30.8 78.6 A 46 46 0 0 1 48.9 32.8 Z" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
        <g font-family="sans-serif" font-size="8.2" font-weight="700" fill="#111111">
          <text x="132" y="45">■ Fútbol 40%</text>
          <text x="132" y="65">■ Básquet 25%</text>
          <text x="132" y="85">□ Tenis 20%</text>
          <text x="132" y="105">□ Natación ?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$0{,}15$' },
        { id: 'B', text: '$0{,}20$' },
        { id: 'C', text: '$0{,}35$' },
        { id: 'D', text: '$0{,}65$' }
      ],
      correct: 'C',
      hint: 'Natación $= 100\\% - (40 + 25 + 20)\\% = 15\\%$. Unión $= 20\\% + 15\\% = 35\\%$.',
      answer: '$0{,}35$',
      steps: [
        '**Paso 1: Hallar el porcentaje de Natación.**\n$100\\% - 85\\% = 15\\%$.',
        '**Paso 2: Sumar categorías excluyentes.**\n$$P(\\text{Tenis o Natación}) = 0{,}20 + 0{,}15 = 0{,}35$$'
      ],
      demreTip: '**Estrategia DEMRE:** Atajo aún más rápido: $1 - (0{,}40 + 0{,}25) = 0{,}35$.\n\n**Análisis de distractores:**\n• **Opción A ($0{,}15$):** Solo Natación.\n• **Opción B ($0{,}20$):** Solo Tenis.\n• **Opción D ($0{,}65$):** Complemento (Fútbol o Básquet).'
    },
    {
      id: 'g-prob6-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'A todos los datos de un grupo con promedio $\\bar{x} = 18$, mediana $Me = 16$ y $RIC = 8$ se les multiplica por $2$ y luego se les suma $4$. Si luego se elige al azar un dato del nuevo grupo, sabiendo que $P(X \\le 16) = 0{,}5$, ¿cuál es el nuevo promedio, el nuevo $RIC$ y $P(Y \\le 36)$?',
      options: [
        { id: 'A', text: '$\\bar{y} = 40$; $RIC\' = 16$; $P = 0{,}5$' },
        { id: 'B', text: '$\\bar{y} = 40$; $RIC\' = 20$; $P = 0{,}5$' },
        { id: 'C', text: '$\\bar{y} = 36$; $RIC\' = 16$; $P = 0{,}5$' },
        { id: 'D', text: '$\\bar{y} = 40$; $RIC\' = 16$; $P = 0{,}75$' }
      ],
      correct: 'A',
      hint: '$y = 2x + 4$: nota que $2(16) + 4 = 36$ exactamente, por lo que $P(Y \\le 36) = P(X \\le 16) = 0{,}5$.',
      answer: '$\\bar{y} = 40$; $RIC\' = 16$; $P = 0{,}5$',
      steps: [
        '**Paso 1: Transformar promedio y $RIC$.**\n• $\\bar{y} = 2(18) + 4 = 40$.\n• $RIC\' = 2 \\cdot 8 = 16$ (el $+4$ se cancela).',
        '**Paso 2: Evaluar la probabilidad.**\nComo $2x + 4 \\le 36 \\iff 2x \\le 32 \\iff x \\le 16$, entonces $P(Y \\le 36) = P(X \\le 16) = 0{,}5$.'
      ],
      demreTip: '**Estrategia DEMRE:** Una transformación lineal creciente ($a > 0$) jamás altera el orden ni las probabilidades acumuladas.\n\n**Análisis de distractores:**\n• **Opción B:** Suma $+4$ al $RIC$.\n• **Opción C:** Olvida sumar $+4$ al promedio.\n• **Opción D:** Altera erróneamente la probabilidad.'
    },
    {
      id: 'g-prob6-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'En una tabla con $3$ valores ($1, 2, 3$) cuyas frecuencias son $f_1 = x$, $f_2 = 6$ y $f_3 = 2x + 2$, el promedio exacto es $2{,}3$. ¿Cuál es la probabilidad de obtener un **$3$** al elegir un dato al azar?',
      options: [
        { id: 'A', text: '$0{,}4$' },
        { id: 'B', text: '$0{,}5$' },
        { id: 'C', text: '$0{,}6$' },
        { id: 'D', text: '$0{,}2$' }
      ],
      correct: 'B',
      hint: 'Plantea $\\frac{x + 12 + 3(2x + 2)}{3x + 8} = 2{,}3 \\implies 7x + 18 = 6{,}9x + 18{,}4 \\implies x = 4$.',
      answer: '$0{,}5$',
      steps: [
        '**Paso 1: Resolver la ecuación del promedio para hallar $x$.**\n$$\\frac{1(x) + 2(6) + 3(2x + 2)}{x + 6 + 2x + 2} = 2{,}3$$\n$$7x + 18 = 2{,}3(3x + 8) = 6{,}9x + 18{,}4 \\implies 0{,}1x = 0{,}4 \\implies x = 4$$',
        '**Paso 2: Calcular las frecuencias y la probabilidad de obtener $3$.**\n$f_1 = 4$, $f_2 = 6$, $f_3 = 2(4) + 2 = 10$, total $n = 20$.\n$$P(X = 3) = \\frac{10}{20} = 0{,}5$$'
      ],
      demreTip: '**Estrategia DEMRE:** Verifica siempre que $x$ sea entero positivo antes de calcular la probabilidad final.\n\n**Análisis de distractores:**\n• **Opción A ($0{,}4$):** Confunde $f_2/n$ con $f_3/n$.\n• **Opción C ($0{,}6$):** Error en $f_3$.\n• **Opción D ($0{,}2$):** Es $P(X = 1)$.'
    },
    {
      id: 'g-prob6-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'La tabla muestra el tiempo de espera en dos sucursales (A y B). Al juntar las $50$ atenciones en un solo grupo, se elige **una persona al azar**. ¿Cuál es la probabilidad de que haya esperado **menos de $20$ minutos**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabla de espera agrupada en dos sucursales A y B">
        <rect width="430" height="96" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="0" y1="32" x2="430" y2="32" stroke="#111111" stroke-width="1"/>
        <line x1="0" y1="64" x2="430" y2="64" stroke="#111111" stroke-width="0.6"/>
        <line x1="115" y1="0" x2="115" y2="96" stroke="#111111" stroke-width="1"/>
        <line x1="220" y1="0" x2="220" y2="96" stroke="#111111" stroke-width="0.6"/>
        <line x1="325" y1="0" x2="325" y2="96" stroke="#111111" stroke-width="0.6"/>
        <g font-family="sans-serif" font-size="9.5" text-anchor="middle" fill="#111111">
          <text x="57" y="20" font-weight="700">Sucursal</text>
          <text x="167" y="20" font-weight="700">[0, 20[ min</text>
          <text x="272" y="20" font-weight="700">[20, 40] min</text>
          <text x="377" y="20" font-weight="700">Total</text>
          <text x="57" y="52" font-weight="700">A</text><text x="167" y="52">12</text><text x="272" y="52">8</text><text x="377" y="52">20</text>
          <text x="57" y="84" font-weight="700">B</text><text x="167" y="84">18</text><text x="272" y="84">12</text><text x="377" y="84">30</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$0{,}50$' },
        { id: 'B', text: '$0{,}60$' },
        { id: 'C', text: '$0{,}40$' },
        { id: 'D', text: '$0{,}72$' }
      ],
      correct: 'B',
      hint: 'Suma favorables: $12 + 18 = 30$. Divide por $20 + 30 = 50$.',
      answer: '$0{,}60$',
      steps: [
        '**Paso 1: Calcular total de casos favorables ($< 20$ min).**\n$$12 + 18 = 30$$',
        '**Paso 2: Dividir por el total combinado ($50$).**\n$$P = \\frac{30}{50} = 0{,}60$$'
      ],
      demreTip: '**Estrategia DEMRE:** Nota que en ambas sucursales la proporción es $60\\%$ ($12/20 = 18/30 = 0{,}60$), por lo que el total combinado mantiene exactamente $0{,}60$.\n\n**Análisis de distractores:**\n• **Opción A ($0{,}50$):** Cree que hay igual cantidad en ambos intervalos.\n• **Opción C ($0{,}40$):** Es el complemento ($\\ge 20$ min).\n• **Opción D ($0{,}72$):** Error al sumar $12 + 18$.'
    },
    {
      id: 'g-prob6-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Un curso de $40$ estudiantes tiene $Q_1 = 4{,}5$, $Me = 5{,}2$ y $Q_3 = 6{,}0$. Se afirma: «Si elijo un estudiante al azar de este curso, la probabilidad de que tenga nota $\\ge 6{,}0$ es **a lo más $0{,}25$**». ¿Es correcta la afirmación?',
      options: [
        { id: 'A', text: 'Sí, porque sobre $Q_3$ nunca hay más del $25\\%$.' },
        { id: 'B', text: 'No, porque si muchos estudiantes sacan exactamente $6{,}0$, $P(x \\ge 6{,}0)$ puede superar $0{,}25$.' },
        { id: 'C', text: 'Sí, porque $Q_3 = P_{75}$ deja siempre $10$ estudiantes arriba.' },
        { id: 'D', text: 'No, porque $P(x \\ge 6{,}0)$ es siempre $0{,}75$.' }
      ],
      correct: 'B',
      hint: 'Recuerda la regla oficial: al menos el $25\\%$ es $\\ge Q_3$ (no «a lo más»), por posibles empates en $6{,}0$.',
      answer: 'No, por posibles empates en $6{,}0$.',
      steps: [
        '**Paso 1: Recordar el sentido de la desigualdad con empates.**\nPor definición DEMRE, **al menos** el $25\\%$ es $\\ge Q_3$, jamás «a lo más».',
        '**Paso 2: Contraejemplo.**\nSi $30$ estudiantes sacan $6{,}0$ y $10$ sacan $4{,}0$, entonces $Q_3 = 6{,}0$ y $P(x \\ge 6{,}0) = \\frac{30}{40} = 0{,}75 > 0{,}25$.'
      ],
      demreTip: '**Estrategia DEMRE:** Cambiar «al menos» por «a lo más» es la trampa clásica del DEMRE en cuartiles + probabilidad.\n\n**Análisis de distractores:**\n• **Opciones A y C:** Ignoran la posibilidad de datos repetidos.\n• **Opción D:** Exagera afirmando que siempre es $0{,}75$.'
    },
    {
      id: 'g-prob6-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'Una caja contiene $n$ bolitas blancas y $3$ bolitas negras. Se extraen $2$ bolitas **sin reposición**. Si la probabilidad de que **ambas sean negras** es $\\dfrac{1}{15}$, ¿cuántas bolitas blancas ($n$) hay en la caja?',
      options: [
        { id: 'A', text: '$6$' },
        { id: 'B', text: '$7$' },
        { id: 'C', text: '$9$' },
        { id: 'D', text: '$10$' }
      ],
      correct: 'B',
      hint: 'Plantea $\\frac{3}{n + 3} \\cdot \\frac{2}{n + 2} = \\frac{1}{15} \\implies (n + 3)(n + 2) = 90 = 10 \\cdot 9$.',
      answer: '$n = 7$',
      steps: [
        '**Paso 1: Plantear la probabilidad sin reposición.**\n$$\\frac{3}{n + 3} \\cdot \\frac{2}{n + 2} = \\frac{1}{15} \\implies \\frac{6}{(n + 3)(n + 2)} = \\frac{1}{15}$$',
        '**Paso 2: Resolver buscando dos enteros consecutivos cuyo producto sea $90$.**\n$$(n + 3)(n + 2) = 90 = 10 \\cdot 9 \\implies n + 2 = 9 \\implies n = 7$$'
      ],
      demreTip: '**Estrategia DEMRE:** Dos enteros consecutivos que multiplican $90$ son $10$ y $9$: ¡$10$ veces más rápido que la fórmula cuadrática!\n\n**Análisis de distractores:**\n• **Opción A ($6$):** $(9)(8) = 72$.\n• **Opción C ($9$):** Confunde $n + 2$ con $n$.\n• **Opción D ($10$):** Entrega el total de bolitas ($n + 3 = 10$).'
    },
    {
      id: 'g-prob6-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'En una encuesta de $100$ personas, el $60\\%$ practica fútbol, el $50\\%$ practica básquet y el $20\\%$ **no** practica ninguno de estos dos deportes. Si se elige al azar una persona que **practica fútbol**, ¿cuál es la probabilidad de que **también practique básquet**?',
      options: [
        { id: 'A', text: '$\\dfrac{1}{3}$' },
        { id: 'B', text: '$\\dfrac{1}{2}$' },
        { id: 'C', text: '$\\dfrac{3}{10}$' },
        { id: 'D', text: '$\\dfrac{3}{5}$' }
      ],
      correct: 'B',
      hint: 'Primero halla la unión ($80$ personas), luego la intersección ($60 + 50 - 80 = 30$) y divide por los **$60$** que juegan fútbol.',
      answer: '$\\dfrac{1}{2}$',
      steps: [
        '**Paso 1: Obtener la unión y la intersección.**\n• $n(F \\cup B) = 100 - 20 = 80$.\n• $n(F \\cap B) = 60 + 50 - 80 = 30$.',
        '**Paso 2: Cambiar el universo a quienes practican fútbol ($60$).**\n$$P(B \\mid F) = \\frac{30}{60} = \\frac{1}{2}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando el enunciado reduce el grupo («se elige una persona que practica fútbol»), el divisor deja de ser $100$ y pasa a ser **$60$**.\n\n**Análisis de distractores:**\n• **Opción A ($1/3$):** Error al restar $80$.\n• **Opción C ($3/10$):** Divide por $100$ ($30/100$) ignorando el nuevo universo.\n• **Opción D ($3/5$):** Entrega $P(F)$.'
    }
  ]
};

export default PROB_INTEGRADOS_CHAPTER;
