/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo IV: Probabilidad y Estadística
 * Capítulo 01: Tablas de Frecuencia y Gráficos
 */

const VARIABLES_ESTADISTICAS_SVG = `
<svg viewBox="0 0 760 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Clasificación de variables estadísticas: cualitativas y cuantitativas">
  <rect x="0" y="0" width="760" height="156" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">CLASIFICACIÓN DE VARIABLES ESTADÍSTICAS Y GRÁFICOS RECOMENDADOS</text>

  <g transform="translate(26,40)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <!-- Cualitativa -->
    <rect x="0" y="0" width="340" height="100" rx="7" fill="#FFFFFF" stroke="#A67C37" stroke-width="1.2"/>
    <text x="170" y="20" font-size="10.8" font-weight="700" fill="#8C6528">CUALITATIVAS (Categorías o atributos)</text>
    <rect x="14" y="32" width="148" height="54" rx="5" fill="#FAF7F0" stroke="#D8CEBC"/>
    <text x="88" y="51" font-size="9.6" font-weight="700" fill="#16382C">Nominal (sin orden)</text>
    <text x="88" y="67" font-size="8.6" fill="#5D554B">Color, comuna, deporte</text>
    <text x="88" y="79" font-size="8.2" fill="#8C6528">Barras / Circular</text>
    <rect x="178" y="32" width="148" height="54" rx="5" fill="#FAF7F0" stroke="#D8CEBC"/>
    <text x="252" y="51" font-size="9.6" font-weight="700" fill="#16382C">Ordinal (con jerarquía)</text>
    <text x="252" y="67" font-size="8.6" fill="#5D554B">Bajo, medio, alto; notas</text>
    <text x="252" y="79" font-size="8.2" fill="#8C6528">Barras ordenadas</text>

    <!-- Cuantitativa -->
    <g transform="translate(368,0)">
      <rect x="0" y="0" width="340" height="100" rx="7" fill="#FFFFFF" stroke="#16382C" stroke-width="1.2"/>
      <text x="170" y="20" font-size="10.8" font-weight="700" fill="#16382C">CUANTITATIVAS (Valores numéricos)</text>
      <rect x="14" y="32" width="148" height="54" rx="5" fill="#EDF4F0" stroke="#D8CEBC"/>
      <text x="88" y="51" font-size="9.6" font-weight="700" fill="#16382C">Discreta (conteo)</text>
      <text x="88" y="67" font-size="8.6" fill="#5D554B">N° hijos, mascotas, goles</text>
      <text x="88" y="79" font-size="8.2" fill="#16382C">Barras separadas</text>
      <rect x="178" y="32" width="148" height="54" rx="5" fill="#EDF4F0" stroke="#D8CEBC"/>
      <text x="252" y="51" font-size="9.6" font-weight="700" fill="#16382C">Continua (medición)</text>
      <text x="252" y="67" font-size="8.6" fill="#5D554B">Estatura, masa, tiempo</text>
      <text x="252" y="79" font-size="8.2" fill="#16382C">Histograma / Polígono</text>
    </g>
  </g>
</svg>`;

const GRAFICOS_ESTADISTICOS_SVG = `
<svg viewBox="0 0 760 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparación entre gráfico de barras, gráfico circular e histograma">
  <rect x="0" y="0" width="760" height="156" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">TRES REPRESENTACIONES GRÁFICAS ESENCIALES EN LA PAES M1</text>

  <g transform="translate(26,40)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <!-- Barras -->
    <rect x="0" y="0" width="222" height="100" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
    <text x="111" y="18" font-size="9.8" font-weight="700" fill="#16382C">Barras separadas</text>
    <line x1="34" y1="78" x2="188" y2="78" stroke="#3D3630" stroke-width="1.1"/>
    <rect x="46" y="48" width="26" height="30" fill="#16382C"/>
    <rect x="92" y="28" width="26" height="50" fill="#A67C37"/>
    <rect x="138" y="56" width="26" height="22" fill="#7D2638"/>
    <text x="111" y="92" font-size="8.4" fill="#5D554B">Categorías o valores aislados</text>

    <!-- Circular -->
    <g transform="translate(243,0)">
      <rect x="0" y="0" width="222" height="100" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <text x="111" y="18" font-size="9.8" font-weight="700" fill="#8C6528">Gráfico circular (360°)</text>
      <circle cx="80" cy="54" r="26" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
      <path d="M 80 54 L 80 28 A 26 26 0 0 1 106 54 Z" fill="#A67C37" stroke="#FFFFFF" stroke-width="1"/>
      <path d="M 80 54 L 106 54 A 26 26 0 0 1 67 76.5 Z" fill="#7D2638" stroke="#FFFFFF" stroke-width="1"/>
      <text x="160" y="48" font-size="9" font-weight="700" fill="#16382C">α = h% · 3,6°</text>
      <text x="160" y="63" font-size="8.4" fill="#5D554B">25% = 90°</text>
      <text x="111" y="92" font-size="8.4" fill="#5D554B">Partes de un total (100%)</text>
    </g>

    <!-- Histograma -->
    <g transform="translate(486,0)">
      <rect x="0" y="0" width="222" height="100" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
      <text x="111" y="18" font-size="9.8" font-weight="700" fill="#7D2638">Histograma (intervalos)</text>
      <line x1="34" y1="78" x2="188" y2="78" stroke="#3D3630" stroke-width="1.1"/>
      <rect x="48" y="54" width="32" height="24" fill="#DCE9E2" stroke="#16382C" stroke-width="1"/>
      <rect x="80" y="28" width="32" height="50" fill="#16382C" stroke="#16382C" stroke-width="1"/>
      <rect x="112" y="38" width="32" height="40" fill="#DCE9E2" stroke="#16382C" stroke-width="1"/>
      <rect x="144" y="62" width="32" height="16" fill="#DCE9E2" stroke="#16382C" stroke-width="1"/>
      <text x="111" y="92" font-size="8.4" fill="#5D554B">Barras unidas [a, b[ (continuos)</text>
    </g>
  </g>
</svg>`;

const TABLAS_CHAPTER = {
  id: 'm1-prob-tablas',
  axisId: 'm1-probabilidad',
  chapterNum: '01',
  volumeTitle: 'Tomo IV · Eje de Probabilidad y Estadística',
  unit: 'Representación de datos',
  title: 'Tablas de Frecuencia y Gráficos',
  symbol: '∑f',
  subtitle: 'Variables estadísticas, frecuencias absolutas, acumuladas y relativas, datos agrupados en intervalos, gráficos de barras, líneas, circulares e histogramas y lectura crítica DEMRE.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '50–65 min',
  demreWeight: 'Muy alto (4–6 preguntas en M1)',
  symbology: [
    { symbol: '$n$', reading: 'Total de datos (tamaño muestral)', meaning: 'Suma de todas las frecuencias absolutas: $n = \\sum f_i$.' },
    { symbol: '$f_i$', reading: 'Frecuencia absoluta', meaning: 'Cantidad exacta de veces que aparece el dato (o intervalo) $i$.' },
    { symbol: '$F_i$', reading: 'Frecuencia absoluta acumulada', meaning: 'Suma de las frecuencias desde la primera fila hasta la fila $i$: $F_i = F_{i-1} + f_i$.' },
    { symbol: '$h_i = \\frac{f_i}{n}$', reading: 'Frecuencia relativa', meaning: 'Proporción del total que representa la categoría $i$ (entre $0$ y $1$). La suma vale **$1$**.' },
    { symbol: '$h_i\\% = h_i \\cdot 100\\%$', reading: 'Frecuencia relativa porcentual', meaning: 'Porcentaje del total correspondiente a la fila $i$. La suma vale **$100\\%$**.' },
    { symbol: '$[a, b[$', reading: 'Intervalo semiabierto', meaning: 'Incluye el límite inferior $a$, pero **excluye** el límite superior $b$ (evita contar dos veces el borde).' },
    { symbol: '$x_{mc} = \\frac{a + b}{2}$', reading: 'Marca de clase', meaning: 'Punto medio de un intervalo $[a, b[$; representa al intervalo en gráficos y promedios.' },
    { symbol: '$Mo$', reading: 'Moda', meaning: 'Dato (o intervalo) con la **mayor frecuencia absoluta** $f_i$.' }
  ],
  objectives: [
    'Distinguir variables **cualitativas** (nominal/ordinal) y **cuantitativas** (discreta/continua), y elegir el gráfico adecuado.',
    'Construir y completar **tablas de frecuencia** con $f_i$, $F_i$, $h_i$, $H_i$ y $h_i\\%$, incluso con incógnitas.',
    'Interpretar intervalos semiabiertos **$[a, b[$**, amplitud y **marca de clase** en datos agrupados.',
    'Leer y convertir información entre **gráficos de barras, líneas, circulares ($\\alpha = h_i\\% \\cdot 3{,}6^\\circ$) e histogramas**.',
    'Detectar **afirmaciones falsas o engañosas** (ejes truncados y comparación de porcentajes sobre totales distintos).'
  ],
  sections: [
    {
      id: 'sec-1-1',
      num: '1.1',
      title: 'Población, muestra y tipos de variables',
      summary: 'La naturaleza del dato decide qué tabla y qué gráfico tienen sentido.',
      blocks: [
        {
          type: 'paragraph',
          text: 'La **población** es el conjunto completo que se estudia y la **muestra** es un subconjunto representativo extraído de ella. Toda característica observable se llama **variable estadística**.'
        },
        {
          type: 'svg',
          caption: 'Figura 1.1 — Taxonomía de variables estadísticas y gráficos recomendados.',
          markup: VARIABLES_ESTADISTICAS_SVG
        }
      ]
    },
    {
      id: 'sec-1-2',
      num: '1.2',
      title: 'Tablas de frecuencia: absolutas, acumuladas y relativas',
      summary: 'Las cuatro columnas básicas y cómo reconstruir cualquier celda perdida.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 1.1 — Significado y comprobación rápida de cada columna',
          headers: ['Columna', 'Fórmula', 'Cierre / Control'],
          rows: [
            ['$f_i$ (absoluta)', 'Conteo de la categoría $i$', '$\\sum f_i = n$'],
            ['$F_i$ (acumulada)', '$F_i = F_{i-1} + f_i \\iff f_i = F_i - F_{i-1}$', 'Última fila $= n$'],
            ['$h_i$ (relativa)', '$h_i = \\frac{f_i}{n}$', '$\\sum h_i = 1$'],
            ['$h_i\\%$ (porcentual)', '$h_i\\% = \\frac{f_i}{n} \\cdot 100\\%$', '$\\sum h_i\\% = 100\\%$']
          ]
        },
        {
          type: 'strategy',
          label: 'Cómo recuperar fᵢ desde una tabla acumulada Fᵢ',
          text: 'La primera fila cumple $f_1 = F_1$. Para cualquier fila siguiente, **resta la fila anterior**: $f_i = F_i - F_{i-1}$. ¡Nunca sumes los valores de $F_i$ para hallar $n$; el total es simplemente el **último valor** de $F_i$!'
        }
      ]
    },
    {
      id: 'sec-1-3',
      num: '1.3',
      title: 'Datos agrupados en intervalos [a, b[',
      summary: 'Indispensable para variables continuas o rangos amplios.',
      blocks: [
        {
          type: 'list',
          items: [
            '**Límite inferior ($a$) y superior ($b$):** en $[20, 30[$ entra el $20$, pero el $30$ entra en el siguiente intervalo $[30, 40[$. El **último** intervalo suele cerrarse $[a, b]$.',
            '**Amplitud ($A$):** $A = b - a$ (ancho del intervalo).',
            '**Marca de clase ($x_{mc}$):** $x_{mc} = \\frac{a + b}{2}$ (punto medio).',
            '**Intervalo modal:** es aquel que posee la **mayor frecuencia absoluta $f_i$** (si las amplitudes son iguales).'
          ]
        }
      ]
    },
    {
      id: 'sec-1-4',
      num: '1.4',
      title: 'Gráficos de barras, líneas, circulares e histogramas',
      summary: 'Cómo traducir frecuencias a alturas, sectores angulares y pendientes.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 1.2 — Lectura comparada de barras, sectores circulares e histogramas.',
          markup: GRAFICOS_ESTADISTICOS_SVG
        },
        {
          type: 'formula',
          label: 'Ángulo central en un gráfico circular',
          text: '$$\\alpha = h_i \\cdot 360^\\circ = \\frac{f_i}{n} \\cdot 360^\\circ = h_i\\% \\cdot 3{,}6^\\circ$$'
        }
      ]
    },
    {
      id: 'sec-1-5',
      num: '1.5',
      title: 'Lectura de gráficos de barras agrupadas y líneas',
      summary: 'Distinguir variación absoluta (unidades) de variación porcentual (%).',
      blocks: [
        {
          type: 'paragraph',
          text: 'En un gráfico de **líneas** (series temporales), una subida de $10$ a $15$ representa un aumento absoluto de **$+5$ unidades**, pero un aumento porcentual de $\\frac{5}{10} = +50\\%$. En un gráfico de **barras apiladas**, lee cada segmento como la **diferencia** entre su borde superior y su borde inferior.'
        }
      ]
    },
    {
      id: 'sec-1-6',
      num: '1.6',
      title: 'Pensamiento crítico DEMRE: trampas en gráficos',
      summary: 'Las dos manipulaciones más evaluadas en ítems de Argumentar.',
      blocks: [
        {
          type: 'list',
          items: [
            '**Porcentajes sobre totales distintos:** un $40\\%$ de un curso de $20$ alumnos ($8$) es **menor** que un $25\\%$ de un curso de $40$ alumnos ($10$). ¡Jamás compares porcentajes sin conocer el $n$ de cada grupo!',
            '**Eje vertical truncado (no parte en $0$):** hace que diferencias pequeñas se vean gigantes visualmente. Lee siempre la **escala numérica** del eje $Y$.'
          ]
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-prob1-1',
      code: 'E1.1',
      title: 'Reconstruir una tabla de frecuencias desde Fᵢ y hᵢ%',
      difficulty: 'Básico',
      statement: 'Una encuesta registró el número de mascotas de $n = 40$ familias. Si el intervalo $0$ mascotas tiene $f_1 = 10$, $1$ mascota tiene $h_2\\% = 35\\%$, $2$ mascotas tiene $F_3 = 34$, y el resto tiene $3$ mascotas, determina todas las frecuencias absolutas.',
      steps: [
        '$f_1 = 10$, por lo tanto $F_1 = 10$.',
        '$f_2 = 35\\%$ de $40 = 0{,}35 \\cdot 40 = 14 \\implies F_2 = 10 + 14 = 24$.',
        '$f_3 = F_3 - F_2 = 34 - 24 = 10$.',
        '$f_4 = n - F_3 = 40 - 34 = 6$. Verificación: $10 + 14 + 10 + 6 = 40$.'
      ],
      answer: '$f_1 = 10,\\; f_2 = 14,\\; f_3 = 10,\\; f_4 = 6$',
      takeaway: 'Usa siempre $f_i = F_i - F_{i-1}$ y comprueba que la suma final coincida con $n$.'
    },
    {
      id: 'we-prob1-2',
      code: 'E1.2',
      title: 'Ángulo de sector circular y cantidad real',
      difficulty: 'Básico',
      statement: 'En un gráfico circular sobre $180$ estudiantes, el sector «Básquetbol» tiene un ángulo central de $72^\\circ$. ¿Qué porcentaje y cuántos estudiantes prefieren básquetbol?',
      steps: [
        'Proporción del círculo: $h = \\frac{72^\\circ}{360^\\circ} = \\frac{1}{5} = 0{,}20 = 20\\%$.',
        'Cantidad de estudiantes: $f = 0{,}20 \\cdot 180 = 36$ estudiantes.'
      ],
      answer: '$20\\%$ ($36$ estudiantes)',
      takeaway: 'Simplificar $\\frac{\\alpha}{360^\\circ}$ ahorra decimales ($72^\\circ = \\frac{1}{5}$, $90^\\circ = \\frac{1}{4}$, $120^\\circ = \\frac{1}{3}$).'
    },
    {
      id: 'we-prob1-3',
      code: 'E1.3',
      title: 'Marca de clase y amplitud en datos agrupados',
      difficulty: 'Intermedio',
      statement: 'Un histograma agrupa tiempos (en minutos) en los intervalos $[0, 15[$, $[15, 30[$, $[30, 45[$ y $[45, 60]$ con frecuencias $6, 14, 12, 8$. ¿Cuál es el intervalo modal, su marca de clase y el porcentaje de personas que tardó menos de $30$ minutos?',
      steps: [
        'Total de datos: $n = 6 + 14 + 12 + 8 = 40$.',
        'Intervalo modal (mayor $f_i = 14$): $[15, 30[$.',
        'Marca de clase: $x_{mc} = \\frac{15 + 30}{2} = 22{,}5\\text{ min}$.',
        'Menos de $30$ min (primeros dos intervalos, pues $30$ no entra en $[15, 30[$): $\\frac{6 + 14}{40} = \\frac{20}{40} = 50\\%$.'
      ],
      answer: '$[15, 30[$, $x_{mc} = 22{,}5\\text{ min}$, $50\\%$',
      takeaway: 'La frase «menos de $30$» coincide exactamente con el borde abierto $30[$.'
    },
    {
      id: 'we-prob1-4',
      code: 'E1.4',
      title: 'Comparar porcentajes entre dos cursos de distinto tamaño',
      difficulty: 'Tipo PAES',
      statement: 'En el Curso A ($25$ estudiantes) el $60\\%$ aprobó una prueba difícil; en el Curso B ($40$ estudiantes) aprobó el $45\\%$. ¿En qué curso aprobaron más estudiantes y cuántos en total?',
      steps: [
        'Curso A: $0{,}60 \\cdot 25 = 15$ aprobados.',
        'Curso B: $0{,}45 \\cdot 40 = 18$ aprobados.',
        'Aprobaron más en el **Curso B** ($18 > 15$), con un total de $33$ estudiantes ($\\frac{33}{65} \\approx 50{,}8\\%$).'
      ],
      answer: 'Curso B ($18$); total $= 33$ aprobados',
      takeaway: 'Un porcentaje mayor sobre un grupo más pequeño no garantiza mayor cantidad absoluta.'
    },
    {
      id: 'we-prob1-5',
      code: 'E1.5',
      title: 'Determinar n a partir de una frecuencia y su porcentaje',
      difficulty: 'Tipo PAES',
      statement: 'En una encuesta, $27$ personas eligieron la opción «Excelente», lo que equivale exactamente al $18\\%$ del total. ¿Cuántas personas fueron encuestadas?',
      steps: [
        'Planteamos $h_i = \\frac{f_i}{n} \\implies 0{,}18 = \\frac{27}{n}$.',
        'Despejamos: $n = \\frac{27}{0{,}18} = \\frac{2.700}{18} = 150$ personas.'
      ],
      answer: '$150$ personas',
      takeaway: 'Usa la regla triangular: $n = \\frac{f_i}{h_i}$.'
    }
  ],
  demreQuestionIds: ['M1-2026-53', 'M1-2026-54', 'M1-2026-55', 'M1-2027-53'],
  traps: [
    {
      title: 'Sumar la columna Fᵢ para obtener el total de datos',
      wrong: 'Si $F = [5, 12, 20]$, entonces $n = 5 + 12 + 20 = 37$.',
      right: 'El total es **el último valor** de la acumulada: $n = 20$.',
      explanation: 'Cada $F_i$ ya contiene la suma de las filas anteriores; volver a sumarlas duplica y triplica los datos.'
    },
    {
      title: 'Comparar porcentajes de dos muestras sin mirar sus tamaños',
      wrong: '«El $50\\%$ de A es mayor que el $40\\%$ de B, así que A tiene más casos.»',
      right: 'Siempre calcula la cantidad absoluta $f = h \\cdot n$ antes de comparar.',
      explanation: 'Si $n_A = 10$ y $n_B = 100$, entonces $5 < 40$.'
    },
    {
      title: 'No poder afirmar el valor exacto dentro de un intervalo',
      wrong: 'Si hay $8$ datos en $[10, 20[$, seguro uno de ellos es $15$.',
      right: 'Solo sabemos que los $8$ datos están en $[10, 20[$; **no** podemos saber sus valores exactos.',
      explanation: 'Un histograma o tabla agrupada pierde la identidad individual de cada dato.'
    },
    {
      title: 'Dejarse engañar por un eje vertical truncado',
      wrong: '«La barra de 2026 mide el doble de alto, así que las ventas se duplicaron.»',
      right: 'Revisa si el eje $Y$ parte en **$0$**. Si parte en $90$, una barra de $100$ frente a $110$ parece el doble siendo solo $+10\\%$.',
      explanation: 'En ítems de *Argumentar*, revisar el origen del eje $Y$ es obligatorio.'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Frecuencias absolutas y acumuladas',
      items: [
        { name: 'Total de datos', expr: '$n = \\sum f_i = F_k$', note: 'Último valor de $F_i$.' },
        { name: 'Frecuencia acumulada', expr: '$F_i = f_1 + f_2 + \\dots + f_i$', note: '$F_1 = f_1$.' },
        { name: 'Recuperar $f_i$ desde $F_i$', expr: '$f_i = F_i - F_{i-1}$', note: 'Para $i \\ge 2$.' },
        { name: 'Frecuencia de un rango', expr: '$f(a \\text{ a } b) = F_b - F_{a-1}$', note: 'Cuenta todos entre $a$ y $b$.' }
      ]
    },
    {
      groupTitle: '2. Frecuencias relativas y porcentuales',
      items: [
        { name: 'Frecuencia relativa', expr: '$h_i = \\dfrac{f_i}{n}$', note: '$0 \\le h_i \\le 1$; $\\sum h_i = 1$.' },
        { name: 'Frecuencia porcentual', expr: '$h_i\\% = \\dfrac{f_i}{n} \\cdot 100\\%$', note: '$\\sum h_i\\% = 100\\%$.' },
        { name: 'Frecuencia desde $h_i$ y $n$', expr: '$f_i = h_i \\cdot n$', note: 'Con $h_i$ en decimal.' },
        { name: 'Total $n$ desde $f_i$ y $h_i$', expr: '$n = \\dfrac{f_i}{h_i}$', note: 'Si conoces una fila completa.' },
        { name: 'Relativa acumulada', expr: '$H_i = \\dfrac{F_i}{n}$', note: 'Última fila $= 1$ ($100\\%$).' }
      ]
    },
    {
      groupTitle: '3. Datos agrupados en intervalos [a, b[',
      items: [
        { name: 'Amplitud del intervalo', expr: '$A = b - a$', note: 'Ancho de la barra en histograma.' },
        { name: 'Marca de clase', expr: '$x_{mc} = \\dfrac{a + b}{2}$', note: 'Centro del intervalo.' },
        { name: 'Intervalo modal', expr: '$\\max(f_i)$', note: 'Mayor frecuencia (igual amplitud).' },
        { name: 'Rango aproximado', expr: '$R = x_{\\text{máx}} - x_{\\text{mín}}$', note: 'Dispersión total.' }
      ]
    },
    {
      groupTitle: '4. Gráfico circular (sectores)',
      items: [
        { name: 'Ángulo desde $f_i$', expr: '$\\alpha = \\dfrac{f_i}{n} \\cdot 360^\\circ$', note: 'Total del círculo $= 360^\\circ$.' },
        { name: 'Ángulo desde porcentaje', expr: '$\\alpha = h_i\\% \\cdot 3{,}6^\\circ$', note: '$1\\% = 3{,}6^\\circ$.' },
        { name: 'Porcentaje desde ángulo', expr: '$h_i\\% = \\dfrac{\\alpha}{3{,}6^\\circ}$', note: '$90^\\circ = 25\\%$; $180^\\circ = 50\\%$.' },
        { name: 'Frecuencia desde ángulo', expr: '$f_i = \\dfrac{\\alpha}{360^\\circ} \\cdot n$', note: 'Simplifica fracción primero.' }
      ]
    },
    {
      groupTitle: '5. Variaciones y comparaciones en gráficos',
      items: [
        { name: 'Variación absoluta', expr: '$\\Delta = V_f - V_i$', note: 'Con signo ($+$ sube, $-$ baja).' },
        { name: 'Variación porcentual', expr: '$\\Delta\\% = \\dfrac{V_f - V_i}{V_i} \\cdot 100\\%$', note: 'Siempre sobre el valor **inicial**.' },
        { name: 'Barras apiladas (tramo)', expr: '$f_{\\text{tramo}} = y_{\\text{sup}} - y_{\\text{inf}}$', note: 'No leer solo el tope.' },
        { name: 'Porcentaje combinado de 2 grupos', expr: '$p_T = \\dfrac{n_1 p_1 + n_2 p_2}{n_1 + n_2}$', note: 'Nunca promediar simple si $n_1 \\neq n_2$.' }
      ]
    },
    {
      groupTitle: '6. Moda y lectura de distribuciones',
      items: [
        { name: 'Moda ($Mo$)', expr: '$\\text{dato con mayor } f_i$', note: 'Puede ser amodal, unimodal o bimodal.' },
        { name: 'Conteo «al menos $k$»', expr: '$\\sum_{x_i \\ge k} f_i = n - F_{k-1}$', note: 'Incluye el valor $k$.' },
        { name: 'Conteo «a lo más $k$»', expr: '$F_k$', note: 'Incluye el valor $k$.' },
        { name: 'Conteo «estrictamente menor que $k$»', expr: '$F_{k-1}$', note: 'Excluye $k$.' }
      ]
    },
    {
      groupTitle: '7. Reglas de oro de interpretación DEMRE',
      items: [
        { name: 'Verificación de escala', expr: '$\\text{eje } Y \\text{ inicia en } 0$', note: 'Evita sesgos visuales.' },
        { name: 'Inclusión de bordes', expr: '$[a, b[ \\implies a \\in I,\\; b \\notin I$', note: 'Exacto en conteos acumulados.' },
        { name: 'Datos individuales en histogramas', expr: '$\\text{no identificables}$', note: 'No afirmar mínimo/máximo exacto.' },
        { name: 'Suma de sectores', expr: '$\\sum \\alpha_i = 360^\\circ$', note: 'Útil para hallar ángulo faltante.' },
        { name: 'Criterio gráfico vs. variable', expr: '$\\text{discreta} \\to \\text{barras};\\; \\text{continua} \\to \\text{hist.}$', note: 'Uniones según continuidad.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-prob1-1',
      prompt: 'En un gráfico circular sobre $200$ personas, el sector «Cine» mide $54^\\circ$. ¿Cuántas personas eligieron cine?',
      options: [
        { id: 'A', text: '$20$' },
        { id: 'B', text: '$27$' },
        { id: 'C', text: '$30$' },
        { id: 'D', text: '$54$' }
      ],
      correct: 'C',
      explanation: '$\\frac{54}{360} = \\frac{3}{20} = 15\\%$. El $15\\%$ de $200$ es $30$.'
    },
    {
      id: 'qc-prob1-2',
      prompt: 'Si una tabla acumulada muestra $F_1 = 8$, $F_2 = 19$ y $F_3 = 31$, ¿cuál es la frecuencia absoluta **$f_2$**?',
      options: [
        { id: 'A', text: '$11$' },
        { id: 'B', text: '$12$' },
        { id: 'C', text: '$19$' },
        { id: 'D', text: '$31$' }
      ],
      correct: 'A',
      explanation: '$f_2 = F_2 - F_1 = 19 - 8 = 11$.'
    },
    {
      id: 'qc-prob1-3',
      prompt: 'En el intervalo de datos agrupados $[12, 20[$, ¿cuál es la **marca de clase** y qué valor **NO** pertenece al intervalo?',
      options: [
        { id: 'A', text: '$16$; no pertenece $12$' },
        { id: 'B', text: '$16$; no pertenece $20$' },
        { id: 'C', text: '$8$; no pertenece $20$' },
        { id: 'D', text: '$15$; no pertenece $19$' }
      ],
      correct: 'B',
      explanation: '$x_{mc} = \\frac{12 + 20}{2} = 16$, y el corchete abierto $20[$ excluye al $20$.'
    }
  ],
  guideTheory: {
    objective: 'Construir, completar e interpretar tablas de frecuencia (absoluta, acumulada y relativa), intervalos agrupados y gráficos estadísticos de barras, líneas, sectores e histogramas.',
    intro: 'Esta síntesis reúne las relaciones fundamentales entre **$f_i$, $F_i$, $h_i$ y ángulos circulares** para resolver con rapidez los 12 ejercicios de la guía.',
    sections: [
      {
        num: '0.1',
        title: 'Relaciones esenciales de una tabla de frecuencia',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Fórmulas y cierres de verificación',
            headers: ['Frecuencia', 'Fórmula', 'Suma / Último valor'],
            rows: [
              ['Absoluta ($f_i$)', 'Conteo directo', '$\\sum f_i = n$'],
              ['Acumulada ($F_i$)', '$F_i = F_{i-1} + f_i \\implies f_i = F_i - F_{i-1}$', 'Última fila $= n$'],
              ['Relativa ($h_i$)', '$h_i = \\frac{f_i}{n}$', '$\\sum h_i = 1$'],
              ['Porcentual ($h_i\\%$)', '$h_i\\% = \\frac{f_i}{n} \\cdot 100\\%$', '$\\sum h_i\\% = 100\\%$']
            ]
          }
        ]
      },
      {
        num: '0.2',
        title: 'Gráfico circular e intervalos agrupados',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**Sector circular:** $\\alpha = \\frac{f_i}{n} \\cdot 360^\\circ = h_i\\% \\cdot 3{,}6^\\circ$.',
              '**Intervalo $[a, b[$:** incluye $a$, excluye $b$. Amplitud $= b - a$.',
              '**Marca de clase:** $x_{mc} = \\frac{a + b}{2}$.'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 218 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico circular con ángulo central alfa de 90 grados">
          <rect width="218" height="118" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <circle cx="72" cy="59" r="38" fill="#F4F4F4" stroke="#111111" stroke-width="1.3"/>
          <path d="M 72 59 L 72 21 A 38 38 0 0 1 110 59 Z" fill="#C8C8C8" stroke="#111111" stroke-width="1.2"/>
          <text x="86" y="47" text-anchor="middle" font-family="sans-serif" font-size="8.6" font-weight="700">25%</text>
          <text x="162" y="50" text-anchor="middle" font-family="sans-serif" font-size="9.2" font-weight="700">90° = 25%</text>
          <text x="162" y="66" text-anchor="middle" font-family="sans-serif" font-size="8.4">1% = 3,6°</text>
          <text x="162" y="80" text-anchor="middle" font-family="sans-serif" font-size="8.2">Total = 360°</text>
        </svg>`,
        sideCaption: 'Equivalencia entre porcentaje y ángulo.'
      }
    ],
    criticalTips: [
      '**Nunca sumes la columna acumulada $F_i$** para hallar $n$: el total es siempre el **último número** de $F_i$.',
      '**Nunca compares porcentajes de dos grupos** sin verificar primero sus tamaños muestrales $n_1$ y $n_2$.',
      '**Revisa el origen del eje $Y$** en gráficos de barras o líneas antes de afirmar que un valor «se duplicó».'
    ]
  },
  guideExercises: [
    {
      id: 'g-prob1-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'La tabla muestra la distribución de notas de un curso (en la columna $F_i$ aparece la frecuencia absoluta **acumulada**). ¿Cuántos estudiantes obtuvieron nota **$5$** y qué porcentaje del curso obtuvo **a lo más nota $4$**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 92" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabla de notas con frecuencia acumulada Fi">
        <rect width="430" height="92" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="0" y1="46" x2="430" y2="46" stroke="#111111" stroke-width="0.9"/>
        <line x1="130" y1="0" x2="130" y2="92" stroke="#111111" stroke-width="0.9"/>
        <line x1="190" y1="0" x2="190" y2="92" stroke="#111111" stroke-width="0.6"/>
        <line x1="250" y1="0" x2="250" y2="92" stroke="#111111" stroke-width="0.6"/>
        <line x1="310" y1="0" x2="310" y2="92" stroke="#111111" stroke-width="0.6"/>
        <line x1="370" y1="0" x2="370" y2="92" stroke="#111111" stroke-width="0.6"/>
        <g font-family="sans-serif" font-size="11" text-anchor="middle" fill="#111111">
          <text x="65" y="28" font-weight="700">Nota</text>
          <text x="160" y="28">3</text><text x="220" y="28">4</text><text x="280" y="28">5</text><text x="340" y="28">6</text><text x="400" y="28">7</text>
          <text x="65" y="73" font-weight="700">F (acum.)</text>
          <text x="160" y="73">4</text><text x="220" y="73">12</text><text x="280" y="73">27</text><text x="340" y="73">36</text><text x="400" y="73">40</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$15$ estudiantes; $30\\%$' },
        { id: 'B', text: '$27$ estudiantes; $30\\%$' },
        { id: 'C', text: '$15$ estudiantes; $20\\%$' },
        { id: 'D', text: '$12$ estudiantes; $67{,}5\\%$' }
      ],
      correct: 'A',
      hint: '$f_5 = F_5 - F_4 = 27 - 12$. Total $n = 40$. «A lo más $4$» es $F_4 = 12$.',
      answer: '$15$ estudiantes; $30\\%$',
      steps: [
        '**Paso 1: Obtener $f_5$ desde la columna acumulada.**\n$$f_5 = F_5 - F_4 = 27 - 12 = 15\\text{ estudiantes}$$',
        '**Paso 2: Leer el total $n$ y calcular el porcentaje con nota $\\le 4$.**\nTotal: $n = F_7 = 40$. Con nota $\\le 4$: $F_4 = 12$.\n$$\\frac{12}{40} \\cdot 100\\% = 30\\%$$'
      ],
      demreTip: '**Estrategia DEMRE:** En tablas acumuladas, recuerda siempre: **individual = resta** ($F_i - F_{i-1}$), **«a lo más» = lectura directa** ($F_k$).\n\n**Análisis de distractores:**\n• **Opción B ($27$):** Lee $F_5$ en lugar de restar $F_4$.\n• **Opción C ($20\\%$):** Calcula solo nota $4$ ($f_4 = 8$, $8/40 = 20\\%$), excluyendo nota $3$.\n• **Opción D:** Confunde $F_4$ con $f_5$ y lee $F_5 / n = 67{,}5\\%$.'
    },
    {
      id: 'g-prob1-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En el gráfico circular se muestran las preferencias de transporte de $240$ trabajadores. ¿Cuántos trabajadores se trasladan en **bicicleta** y qué ángulo central corresponde al sector **Auto**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico circular de transporte: Bus 45%, Metro 30%, Auto 15%, Bici 10%">
        <rect width="218" height="148" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Bus 45%=162°, Metro 30%=108°, Auto 15%=54°, Bici 10%=36° -->
        <circle cx="80" cy="74" r="50" fill="#EEEEEE" stroke="#111111" stroke-width="1.3"/>
        <path d="M 80 74 L 80 24 A 50 50 0 0 1 95.5 121.5 Z" fill="#D2D2D2" stroke="#111111" stroke-width="1.1"/>
        <path d="M 80 74 L 95.5 121.5 A 50 50 0 0 1 30 74 Z" fill="#B5B5B5" stroke="#111111" stroke-width="1.1"/>
        <path d="M 80 74 L 30 74 A 50 50 0 0 1 50.6 33.5 Z" fill="#FFFFFF" stroke="#111111" stroke-width="1.1"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
          <text x="142" y="48">■ Bus: 45%</text>
          <text x="142" y="68">■ Metro: 30%</text>
          <text x="142" y="88">□ Auto: 15%</text>
          <text x="142" y="108">□ Bici: ?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$24$ trabajadores; $54^\\circ$' },
        { id: 'B', text: '$24$ trabajadores; $36^\\circ$' },
        { id: 'C', text: '$36$ trabajadores; $54^\\circ$' },
        { id: 'D', text: '$10$ trabajadores; $15^\\circ$' }
      ],
      correct: 'A',
      hint: 'Bici $= 100\\% - (45 + 30 + 15)\\% = 10\\%$. Ángulo Auto $= 15 \\cdot 3{,}6^\\circ = 54^\\circ$.',
      answer: '$24$ trabajadores; $54^\\circ$',
      steps: [
        '**Paso 1: Hallar el porcentaje y cantidad de bicicleta.**\n$$h_{\\text{bici}}\\% = 100\\% - (45\\% + 30\\% + 15\\%) = 10\\%$$\n$$f_{\\text{bici}} = 0{,}10 \\cdot 240 = 24\\text{ trabajadores}$$',
        '**Paso 2: Calcular el ángulo central del sector Auto ($15\\%$).**\n$$\\alpha_{\\text{auto}} = 15 \\cdot 3{,}6^\\circ = 54^\\circ$$'
      ],
      demreTip: '**Estrategia DEMRE:** Como $10\\% = 36^\\circ$ y $5\\% = 18^\\circ$, entonces $15\\% = 36^\\circ + 18^\\circ = 54^\\circ$ (mental y exacto).\n\n**Análisis de distractores:**\n• **Opción B ($36^\\circ$):** Calcula el ángulo de **Bici** ($10\\%$), no de Auto.\n• **Opción C ($36$):** Calcula el número de usuarios de **Auto** ($15\\%$ de $240$).\n• **Opción D:** Confunde los porcentajes ($10\\%$ y $15\\%$) con cantidades y grados.'
    },
    {
      id: 'g-prob1-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'El siguiente histograma muestra el tiempo (en minutos) de viaje de un grupo de trabajadores. ¿Cuántos trabajadores fueron encuestados y cuál es la **marca de clase** del intervalo modal?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Histograma de tiempos de viaje en intervalos de 10 minutos">
        <rect width="430" height="148" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="56" y1="114" x2="392" y2="114" stroke="#111111" stroke-width="1.2"/>
        <line x1="56" y1="114" x2="56" y2="18" stroke="#111111" stroke-width="1.2"/>
        <!-- escala y: 4px por persona -> 5=20, 10=40, 15=60, 20=80 -->
        <rect x="82" y="90" width="66" height="24" fill="#E6E6E6" stroke="#111111" stroke-width="1.2"/>
        <rect x="148" y="42" width="66" height="72" fill="#C4C4C4" stroke="#111111" stroke-width="1.2"/>
        <rect x="214" y="66" width="66" height="48" fill="#E6E6E6" stroke="#111111" stroke-width="1.2"/>
        <rect x="280" y="74" width="66" height="40" fill="#E6E6E6" stroke="#111111" stroke-width="1.2"/>
        <g font-family="sans-serif" font-size="9" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="115" y="84">6</text><text x="181" y="36">18</text>
          <text x="247" y="60">12</text><text x="313" y="68">10</text>
          <text x="82" y="128">10</text><text x="148" y="128">20</text><text x="214" y="128">30</text>
          <text x="280" y="128">40</text><text x="346" y="128">50</text>
          <text x="214" y="142" font-size="8.6">Tiempo (min)</text>
        </g>
        <text x="24" y="68" transform="rotate(-90 24 68)" font-family="sans-serif" font-size="8.6" font-weight="700" text-anchor="middle">Frecuencia</text>
      </svg>`,
      options: [
        { id: 'A', text: '$46$; $x_{mc} = 25\\text{ min}$' },
        { id: 'B', text: '$46$; $x_{mc} = 20\\text{ min}$' },
        { id: 'C', text: '$40$; $x_{mc} = 25\\text{ min}$' },
        { id: 'D', text: '$46$; $x_{mc} = 30\\text{ min}$' }
      ],
      correct: 'A',
      hint: 'Suma $6 + 18 + 12 + 10$. El intervalo modal es $[20, 30[$, cuyo punto medio es $\\frac{20 + 30}{2}$.',
      answer: '$46$; $x_{mc} = 25\\text{ min}$',
      steps: [
        '**Paso 1: Calcular el total de encuestados.**\n$$n = 6 + 18 + 12 + 10 = 46\\text{ trabajadores}$$',
        '**Paso 2: Identificar el intervalo modal y su marca de clase.**\nMayor barra: $[20, 30[$ ($f = 18$).\n$$x_{mc} = \\frac{20 + 30}{2} = 25\\text{ min}$$'
      ],
      demreTip: '**Estrategia DEMRE:** En histogramas siempre revisa si la frecuencia está etiquetada encima de la barra antes de leer el eje vertical.\n\n**Análisis de distractores:**\n• **Opción B ($20$):** Toma el límite inferior del intervalo modal.\n• **Opción C ($40$):** Omite la primera barra ($6$).\n• **Opción D ($30$):** Toma el límite superior del intervalo modal.'
    },
    {
      id: 'g-prob1-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'En una tabla de frecuencias, el dato $x = 2$ tiene frecuencia absoluta $f_2 = 18$ y frecuencia relativa porcentual $h_2\\% = 30\\%$. Si el dato $x = 3$ tiene frecuencia relativa $h_3 = 0{,}25$, ¿cuál es el **total de datos** $n$ y la frecuencia absoluta **$f_3$**?',
      options: [
        { id: 'A', text: '$n = 54$; $f_3 = 13$' },
        { id: 'B', text: '$n = 60$; $f_3 = 15$' },
        { id: 'C', text: '$n = 60$; $f_3 = 18$' },
        { id: 'D', text: '$n = 72$; $f_3 = 18$' }
      ],
      correct: 'B',
      hint: 'Primero $n = \\frac{18}{0{,}30} = 60$; luego $f_3 = 0{,}25 \\cdot 60$.',
      answer: '$n = 60$; $f_3 = 15$',
      steps: [
        '**Paso 1: Obtener el total de datos $n$.**\n$$0{,}30 = \\frac{18}{n} \\implies n = \\frac{18}{0{,}30} = 60$$',
        '**Paso 2: Calcular $f_3$.**\n$$f_3 = 0{,}25 \\cdot 60 = \\frac{60}{4} = 15$$'
      ],
      demreTip: '**Estrategia DEMRE:** Con $30\\% = 18$, divide por $3$ para hallar $10\\% = 6$, y multiplica por $10$: $100\\% = 60$.\n\n**Análisis de distractores:**\n• **Opción A ($54$):** Multiplica $18 \\cdot 3$ en vez de dividir por $0{,}3$.\n• **Opción C ($18$):** Repite $f_2$ para $f_3$.\n• **Opción D ($72$):** Divide $18$ por $0{,}25$ en vez de $0{,}30$.'
    },
    {
      id: 'g-prob1-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'A partir de una tabla con $3$ filas ($f_1 = 8$, $f_2 = 12$, $f_3 = 5$), un estudiante calcula la frecuencia relativa porcentual de la fila $2$:\n\n**Paso 1:** Calcula la columna acumulada: $F_1 = 8$, $F_2 = 20$, $F_3 = 25$.\n**Paso 2:** Suma la columna acumulada para obtener el total: $n = 8 + 20 + 25 = 53$.\n**Paso 3:** Divide $f_2 / n = \\frac{12}{53} \\approx 0{,}226$.\n**Paso 4:** Concluye que $h_2\\% \\approx 22{,}6\\%$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'B',
      hint: 'Observa cómo calculó el total $n$ en el Paso 2.',
      answer: 'Paso 2',
      steps: [
        '**Paso 1 (Correcto):** $F_1 = 8$, $F_2 = 8 + 12 = 20$, $F_3 = 20 + 5 = 25$.',
        '**Paso 2 (PRIMER ERROR):** Sumó la columna acumulada $F_i$ en vez de leer el último valor. El total real es **$n = 25$** (no $53$).',
        '**Paso 3–4 (Arrastre):** Con $n = 25$, el porcentaje correcto es $\\frac{12}{25} \\cdot 100\\% = 48\\%$.'
      ],
      demreTip: '**Estrategia DEMRE:** En una tabla de frecuencias, **jamás** sumes $F_i$: si sumas $f_i$ obtienes $n$, y el último número de $F_i$ ya es $n$.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Las tres sumas acumuladas son correctas.\n• **Opción C (Paso 3):** La fórmula $f_2 / n$ es correcta con el $n$ recibido.\n• **Opción D (Paso 4):** La conversión a porcentaje es coherente con el Paso 3.'
    },
    {
      id: 'g-prob1-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'El gráfico de líneas muestra las ventas trimestrales (en millones de pesos) de una tienda. ¿En qué trimestre se registró el **mayor aumento porcentual** respecto al trimestre inmediatamente anterior?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 142" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de líneas de ventas en 4 trimestres: 10, 18, 24, 30">
        <rect width="430" height="142" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="56" y1="112" x2="394" y2="112" stroke="#111111" stroke-width="1.2"/>
        <line x1="56" y1="112" x2="56" y2="18" stroke="#111111" stroke-width="1.2"/>
        <!-- y: 0=112, 10=86, 18=65, 24=50, 30=34 -->
        <polyline points="96,86 186,65 276,50 366,34" fill="none" stroke="#111111" stroke-width="2.1"/>
        <circle cx="96" cy="86" r="3.4" fill="#111111"/>
        <circle cx="186" cy="65" r="3.4" fill="#111111"/>
        <circle cx="276" cy="50" r="3.4" fill="#111111"/>
        <circle cx="366" cy="34" r="3.4" fill="#111111"/>
        <g font-family="sans-serif" font-size="9" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="96" y="77">10</text><text x="186" y="56">18</text>
          <text x="276" y="41">24</text><text x="366" y="25">30</text>
          <text x="96" y="128">T1</text><text x="186" y="128">T2</text>
          <text x="276" y="128">T3</text><text x="366" y="128">T4</text>
        </g>
        <text x="22" y="65" transform="rotate(-90 22 65)" font-family="sans-serif" font-size="8.6" font-weight="700" text-anchor="middle">Millones $</text>
      </svg>`,
      options: [
        { id: 'A', text: 'T2 (de $10$ a $18$)' },
        { id: 'B', text: 'T3 (de $18$ a $24$)' },
        { id: 'C', text: 'T4 (de $24$ a $30$)' },
        { id: 'D', text: 'T3 y T4 empatan' }
      ],
      correct: 'A',
      hint: 'Calcula $\\frac{\\Delta}{V_{\\text{anterior}}}$ en cada salto.',
      answer: 'T2 ($+80\\%$)',
      steps: [
        '**Paso 1: Calcular la variación porcentual de cada trimestre.**\n• T2: $\\frac{18 - 10}{10} = \\frac{8}{10} = +80\\%$.\n• T3: $\\frac{24 - 18}{18} = \\frac{6}{18} = +33{,}3\\%$.\n• T4: $\\frac{30 - 24}{24} = \\frac{6}{24} = +25\\%$.',
        '**Paso 2: Concluir.**\nEl mayor aumento porcentual ocurrió en **T2** ($+80\\%$).'
      ],
      demreTip: '**Estrategia DEMRE:** Aunque T3 y T4 suben la **misma cantidad** ($+6$ millones), sus **porcentajes son distintos** porque la base inicial creció.\n\n**Análisis de distractores:**\n• **Opción B (T3):** Menor que T2 ($33{,}3\\% < 80\\%$).\n• **Opción C (T4):** Tiene el menor aumento porcentual ($25\\%$).\n• **Opción D (empate):** Confunde variación absoluta ($+6$) con variación porcentual.'
    },
    {
      id: 'g-prob1-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'En un estudio sobre edades de ingreso laboral se entrevistó a $80$ personas: $20\\%$ tiene entre $[18, 22[$, un cuarto tiene entre $[22, 26[$, $32$ personas están en $[26, 30[$ y el resto tiene $30$ o más años. ¿Cuál es la frecuencia relativa porcentual del grupo de **$30$ o más años**?',
      options: [
        { id: 'A', text: '$10\\%$' },
        { id: 'B', text: '$15\\%$' },
        { id: 'C', text: '$20\\%$' },
        { id: 'D', text: '$25\\%$' }
      ],
      correct: 'B',
      hint: 'Un cuarto $= 25\\%$; $32/80 = 40\\%$. Resta la suma a $100\\%$.',
      answer: '$15\\%$',
      steps: [
        '**Paso 1: Convertir todos los grupos a porcentaje sobre $n = 80$.**\n• $[18, 22[$: $20\\%$.\n• $[22, 26[$: $\\frac{1}{4} = 25\\%$.\n• $[26, 30[$: $\\frac{32}{80} = \\frac{4}{10} = 40\\%$.',
        '**Paso 2: Obtener el complemento.**\n$$100\\% - (20\\% + 25\\% + 40\\%) = 100\\% - 85\\% = 15\\%$$'
      ],
      demreTip: '**Estrategia DEMRE:** Convertir todo a **porcentaje** evita calcular $f_1$ y $f_2$ innecesariamente (solo necesitas $32/80 = 40\\%$).\n\n**Análisis de distractores:**\n• **Opción A ($10\\%$):** Error al calcular $\\frac{32}{80}$ ($45\\%$ en vez de $40\\%$).\n• **Opción C ($20\\%$):** Toma un cuarto como $20\\%$.\n• **Opción D ($25\\%$):** Error al sumar $20 + 25 + 40$.'
    },
    {
      id: 'g-prob1-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'De un colegio se sabe que en el Nivel I ($200$ estudiantes) el $30\\%$ practica atletismo, mientras que en el Nivel II ($300$ estudiantes) lo practica el $50\\%$. ¿Qué porcentaje del **total** de estudiantes de ambos niveles practica atletismo?',
      options: [
        { id: 'A', text: '$40\\%$' },
        { id: 'B', text: '$42\\%$' },
        { id: 'C', text: '$44\\%$' },
        { id: 'D', text: '$80\\%$' }
      ],
      correct: 'B',
      hint: 'Calcula cuántos practican en cada nivel ($60$ y $150$) y divide la suma ($210$) por el total ($500$).',
      answer: '$42\\%$',
      steps: [
        '**Paso 1: Calcular frecuencias absolutas.**\n• Nivel I: $0{,}30 \\cdot 200 = 60$.\n• Nivel II: $0{,}50 \\cdot 300 = 150$.',
        '**Paso 2: Dividir el total favorable por el total general ($500$).**\n$$\\frac{60 + 150}{200 + 300} = \\frac{210}{500} = \\frac{42}{100} = 42\\%$$'
      ],
      demreTip: '**Estrategia DEMRE:** **Nunca** promedies porcentajes ($\\frac{30 + 50}{2} = 40\\%$) cuando los grupos tienen distinto tamaño: el grupo más grande (Nivel II) «tira» el porcentaje hacia $50\\%$.\n\n**Análisis de distractores:**\n• **Opción A ($40\\%$):** Promedio simple inválido de $30\\%$ y $50\\%$.\n• **Opción C ($44\\%$):** Error de cálculo al ponderar.\n• **Opción D ($80\\%$):** Suma $30\\% + 50\\%$.'
    },
    {
      id: 'g-prob1-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Un diario publica un gráfico de barras de la aprobación de dos proyectos (A: $52\\%$, B: $56\\%$), pero el eje vertical **comienza en $50\\%$**. ¿Cuál de las siguientes afirmaciones es **correcta**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 136" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico con eje vertical truncado iniciando en 50%">
        <rect width="218" height="136" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="44" y1="108" x2="196" y2="108" stroke="#111111" stroke-width="1.2"/>
        <line x1="44" y1="108" x2="44" y2="16" stroke="#111111" stroke-width="1.2"/>
        <!-- Eje de 50 a 58: 10px por % -->
        <rect x="72" y="88" width="38" height="20" fill="#CCCCCC" stroke="#111111" stroke-width="1.1"/>
        <rect x="134" y="48" width="38" height="60" fill="#777777" stroke="#111111" stroke-width="1.1"/>
        <g font-family="sans-serif" font-size="8.4" font-weight="700" fill="#111111">
          <text x="38" y="111" text-anchor="end">50%</text>
          <text x="38" y="88" text-anchor="end">52%</text>
          <text x="38" y="48" text-anchor="end">56%</text>
          <text x="91" y="122" text-anchor="middle">A</text>
          <text x="153" y="122" text-anchor="middle">B</text>
          <text x="120" y="24" text-anchor="middle" font-size="7.8">Eje truncado en 50%</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: 'La aprobación de B es el triple que la de A.' },
        { id: 'B', text: 'La diferencia real es de solo $4$ puntos porcentuales, aunque la barra B se vea $3$ veces más alta.' },
        { id: 'C', text: 'El gráfico es matemáticamente falso porque sus barras no corresponden a $52\\%$ y $56\\%$.' },
        { id: 'D', text: 'La aprobación de B supera en un $40\\%$ a la de A.' }
      ],
      correct: 'B',
      hint: 'En un eje truncado en $50\\%$, la altura visible muestra $(x - 50)$, no $x$.',
      answer: 'La diferencia real es $4$ puntos porcentuales, aunque la barra B parezca el triple.',
      steps: [
        '**Paso 1: Comparar altura visual vs. valor real.**\n• Altura visual A: $52 - 50 = 2$.\n• Altura visual B: $56 - 50 = 6$ (parece el triple: $6/2 = 3$).\n• Valores reales: $52\\%$ y $56\\%$ (diferencia real: solo $4$ puntos porcentuales, $\\frac{4}{52} \\approx +7{,}7\\%$).'
      ],
      demreTip: '**Estrategia DEMRE:** En gráficos truncados, los **números leídos** siguen siendo verdaderos, pero las **proporciones visuales** (el doble, el triple) son engañosas.\n\n**Análisis de distractores:**\n• **Opción A:** Cae en la ilusión óptica del eje truncado.\n• **Opción C:** Los valores leídos ($52$ y $56$) son correctos, solo distorsiona visualmente.\n• **Opción D:** $\\frac{4}{52} \\approx 7{,}7\\%$, nunca $40\\%$.'
    },
    {
      id: 'g-prob1-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'En una tabla de frecuencias absolutas para la variable «número de hermanos» con valores $0, 1, 2$ y $3$, las frecuencias son $f_0 = x$, $f_1 = 2x + 3$, $f_2 = x + 5$ y $f_3 = 4$. Si el total de estudiantes encuestados es $n = 40$, ¿cuál es la **moda** y la frecuencia relativa porcentual de «tener **$2$ o más hermanos**»?',
      options: [
        { id: 'A', text: '$Mo = 1$; $40\\%$' },
        { id: 'B', text: '$Mo = 1$; $35\\%$' },
        { id: 'C', text: '$Mo = 2$; $40\\%$' },
        { id: 'D', text: '$Mo = 1$; $25\\%$' }
      ],
      correct: 'A',
      hint: 'Suma $x + (2x + 3) + (x + 5) + 4 = 40 \\implies 4x + 12 = 40 \\implies x = 7$.',
      answer: '$Mo = 1$; $40\\%$',
      steps: [
        '**Paso 1: Resolver la ecuación para $x$.**\n$$x + (2x + 3) + (x + 5) + 4 = 40 \\implies 4x + 12 = 40 \\implies x = 7$$',
        '**Paso 2: Calcular cada frecuencia absoluta.**\n• $f_0 = 7$.\n• $f_1 = 2(7) + 3 = 17$ (**moda $= 1$ hermano**).\n• $f_2 = 7 + 5 = 12$.\n• $f_3 = 4$.',
        '**Paso 3: Calcular porcentaje de «$2$ o más hermanos».**\n$$\\frac{12 + 4}{40} = \\frac{16}{40} = 40\\%$$'
      ],
      demreTip: '**Estrategia DEMRE:** Verifica que $7 + 17 + 12 + 4 = 40$ antes de leer la moda (la moda es el **valor de la variable** $1$, no su frecuencia $17$).\n\n**Análisis de distractores:**\n• **Opción B ($35\\%$):** Error al sumar $f_2 + f_3$.\n• **Opción C ($Mo = 2$):** Confunde moda con otro valor.\n• **Opción D ($25\\%$):** Cuenta solo $f_2$ o $f_0 + f_3$ mal.'
    },
    {
      id: 'g-prob1-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'La tabla resume las estaturas (en cm) de $50$ jóvenes. Respecto de estos datos agrupados, ¿cuál de las siguientes afirmaciones es **siempre verdadera**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 92" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabla de estaturas agrupadas en 4 intervalos">
        <rect width="430" height="92" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="0" y1="46" x2="430" y2="46" stroke="#111111" stroke-width="0.9"/>
        <line x1="110" y1="0" x2="110" y2="92" stroke="#111111" stroke-width="0.9"/>
        <line x1="190" y1="0" x2="190" y2="92" stroke="#111111" stroke-width="0.6"/>
        <line x1="270" y1="0" x2="270" y2="92" stroke="#111111" stroke-width="0.6"/>
        <line x1="350" y1="0" x2="350" y2="92" stroke="#111111" stroke-width="0.6"/>
        <g font-family="sans-serif" font-size="9.5" text-anchor="middle" fill="#111111">
          <text x="55" y="27" font-weight="700">Intervalo</text>
          <text x="150" y="27">[150, 160[</text><text x="230" y="27">[160, 170[</text>
          <text x="310" y="27">[170, 180[</text><text x="390" y="27">[180, 190]</text>
          <text x="55" y="72" font-weight="700">Frecuencia f</text>
          <text x="150" y="72">8</text><text x="230" y="72">17</text>
          <text x="310" y="72">15</text><text x="390" y="72">10</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: 'La persona más alta mide exactamente $190\\text{ cm}$.' },
        { id: 'B', text: 'Exactamente la mitad de los jóvenes mide menos de $170\\text{ cm}$.' },
        { id: 'C', text: 'Hay al menos un joven que mide $165\\text{ cm}$.' },
        { id: 'D', text: 'El rango de las estaturas es exactamente $40\\text{ cm}$.' }
      ],
      correct: 'B',
      hint: 'Suma las dos primeras frecuencias: $8 + 17 = 25$, que es exactamente la mitad de $50$!',
      answer: 'Exactamente la mitad mide menos de $170\\text{ cm}$.',
      steps: [
        '**Paso 1: Evaluar la opción B.**\nLos intervalos $[150, 160[$ y $[160, 170[$ reúnen **exactamente** a todos los jóvenes con estatura $< 170\\text{ cm}$:\n$$8 + 17 = 25 = \\frac{50}{2} = 50\\%$$',
        '**Paso 2: Descartar A, C y D.**\nEn datos agrupados **no** se conocen los valores individuales: nadie garantiza que exista un $190$, un $165$ ni un rango exacto de $40$.'
      ],
      demreTip: '**Estrategia DEMRE:** En tablas agrupadas, las únicas afirmaciones 100% seguras son las que cuentan **intervalos completos**.\n\n**Análisis de distractores:**\n• **Opción A:** Los $10$ del último intervalo podrían medir todos $181\\text{ cm}$.\n• **Opción C:** Los $17$ de $[160, 170[$ podrían medir todos $161\\text{ cm}$.\n• **Opción D:** El rango real podría ser menor (ej. $181 - 159 = 22\\text{ cm}$).'
    },
    {
      id: 'g-prob1-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'En un diagrama circular que representa el presupuesto de una pyme, el ángulo del sector «Sueldos» mide $198^\\circ$ y el sector «Insumos» equivale a \\$420.000, correspondiendo a un $28\\%$ del presupuesto. ¿Cuánto dinero se destina a **Sueldos**?',
      options: [
        { id: 'A', text: '\\$660.000' },
        { id: 'B', text: '\\$750.000' },
        { id: 'C', text: '\\$825.000' },
        { id: 'D', text: '\\$900.000' }
      ],
      correct: 'C',
      hint: 'Convierte $198^\\circ$ a porcentaje ($198 / 3{,}6 = 55\\%$) y halla el presupuesto total desde \\$420.000 $= 28\\%$.',
      answer: '\\$825.000',
      steps: [
        '**Paso 1: Convertir el ángulo de Sueldos a porcentaje.**\n$$\\frac{198^\\circ}{360^\\circ} \\cdot 100\\% = \\frac{11}{20} \\cdot 100\\% = 55\\%$$',
        '**Paso 2: Hallar el presupuesto total.**\n$$0{,}28 \\cdot T = 420.000 \\implies T = \\frac{420.000}{0{,}28} = \\$1.500.000$$',
        '**Paso 3: Calcular el $55\\%$ de \\$1.500.000.**\n$$0{,}55 \\cdot 1.500.000 = \\$825.000$$'
      ],
      demreTip: '**Estrategia DEMRE:** Simplificar $\\frac{198}{360}$ por $18$ entrega $\\frac{11}{20} = 55\\%$ sin usar decimales.\n\n**Análisis de distractores:**\n• **Opción A (\\$660.000):** Usa $T = \\$1.200.000$.\n• **Opción B (\\$750.000):** Calcula solo el $50\\%$ ($180^\\circ$).\n• **Opción D (\\$900.000):** Calcula el $60\\%$ ($216^\\circ$).'
    }
  ]
};

export default TABLAS_CHAPTER;
