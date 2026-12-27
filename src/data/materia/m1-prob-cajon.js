/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo IV: Probabilidad y Estadística
 * Capítulo 04: Diagrama de cajón
 */

const ANATOMIA_CAJON_SVG = `
<svg viewBox="0 0 760 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Anatomía de un diagrama de cajón y bigotes con los 5 números clave">
  <rect x="0" y="0" width="760" height="176" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">ANATOMÍA DEL DIAGRAMA DE CAJÓN Y BIGOTES (LOS 5 NÚMEROS DE TUKEY)</text>

  <!-- Eje numérico -->
  <line x1="56" y1="128" x2="704" y2="128" stroke="#3D3630" stroke-width="1.5"/>
  <g stroke="#3D3630" stroke-width="1.2">
    <line x1="90" y1="123" x2="90" y2="133"/>
    <line x1="215" y1="123" x2="215" y2="133"/>
    <line x1="340" y1="123" x2="340" y2="133"/>
    <line x1="465" y1="123" x2="465" y2="133"/>
    <line x1="590" y1="123" x2="590" y2="133"/>
    <line x1="670" y1="123" x2="670" y2="133"/>
  </g>
  <g font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="#3D3630" text-anchor="middle">
    <text x="90" y="146">10</text><text x="215" y="146">20</text><text x="340" y="146">30</text>
    <text x="465" y="146">40</text><text x="590" y="146">50</text><text x="670" y="146">56</text>
  </g>

  <!-- Bigotes y cajón -->
  <line x1="90" y1="80" x2="215" y2="80" stroke="#16382C" stroke-width="2.4"/>
  <line x1="90" y1="66" x2="90" y2="94" stroke="#16382C" stroke-width="2.6"/>
  <line x1="515" y1="80" x2="670" y2="80" stroke="#16382C" stroke-width="2.4"/>
  <line x1="670" y1="66" x2="670" y2="94" stroke="#16382C" stroke-width="2.6"/>

  <rect x="215" y="56" width="300" height="48" rx="3" fill="#EDF4F0" stroke="#16382C" stroke-width="2.2"/>
  <line x1="315" y1="56" x2="315" y2="104" stroke="#7D2638" stroke-width="3"/>

  <!-- Etiquetas superiores -->
  <g font-family="IBM Plex Sans, sans-serif" text-anchor="middle" font-weight="700">
    <text x="90" y="50" font-size="10" fill="#16382C">Mín</text>
    <text x="215" y="46" font-size="10" fill="#16382C">Q₁</text>
    <text x="315" y="46" font-size="10.2" fill="#7D2638">Q₂ = Me</text>
    <text x="515" y="46" font-size="10" fill="#16382C">Q₃</text>
    <text x="670" y="50" font-size="10" fill="#16382C">Máx</text>
  </g>

  <!-- Porcentajes -->
  <g font-family="IBM Plex Sans, sans-serif" text-anchor="middle" font-size="9.2" font-weight="700">
    <text x="152" y="73" fill="#3D3630">25%</text>
    <text x="265" y="84" fill="#16382C">25%</text>
    <text x="415" y="84" fill="#16382C">25%</text>
    <text x="592" y="73" fill="#3D3630">25%</text>
  </g>

  <!-- Llave RIC y Rango -->
  <line x1="215" y1="114" x2="515" y2="114" stroke="#A67C37" stroke-width="1.8"/>
  <line x1="215" y1="109" x2="215" y2="119" stroke="#A67C37" stroke-width="1.8"/>
  <line x1="515" y1="109" x2="515" y2="119" stroke="#A67C37" stroke-width="1.8"/>
  <text x="365" y="164" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#8C6528" text-anchor="middle">RIC = Q₃ − Q₁ (50% central)   ·   Rango total R = Máx − Mín (100% de los datos)</text>
</svg>`;

const SESGO_CAJON_SVG = `
<svg viewBox="0 0 760 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparación de tres diagramas de cajón: sesgo negativo, distribución simétrica y sesgo positivo">
  <rect x="0" y="0" width="760" height="156" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">SIMETRÍA Y ASIMETRÍA (SESGO) SEGÚN LA POSICIÓN DE LA MEDIANA Y LOS BIGOTES</text>

  <!-- Panel 1: Sesgo negativo (cola izquierda) -->
  <g transform="translate(26,42)">
    <rect x="0" y="0" width="222" height="96" rx="7" fill="#FAF7F0" stroke="#D8CEBC" stroke-width="1"/>
    <text x="111" y="20" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" font-weight="700" fill="#7D2638">Sesgo negativo (izquierdo)</text>
    <line x1="22" y1="54" x2="112" y2="54" stroke="#16382C" stroke-width="2"/>
    <line x1="22" y1="45" x2="22" y2="63" stroke="#16382C" stroke-width="2"/>
    <rect x="112" y="38" width="70" height="32" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.8"/>
    <line x1="162" y1="38" x2="162" y2="70" stroke="#7D2638" stroke-width="2.6"/>
    <line x1="182" y1="54" x2="202" y2="54" stroke="#16382C" stroke-width="2"/>
    <line x1="202" y1="45" x2="202" y2="63" stroke="#16382C" stroke-width="2"/>
    <text x="111" y="86" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#3D3630">Bigote izquierdo largo · datos bajos dispersos</text>
  </g>

  <!-- Panel 2: Simétrica -->
  <g transform="translate(269,42)">
    <rect x="0" y="0" width="222" height="96" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1"/>
    <text x="111" y="20" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" font-weight="700" fill="#16382C">Distribución simétrica</text>
    <line x1="26" y1="54" x2="70" y2="54" stroke="#16382C" stroke-width="2"/>
    <line x1="26" y1="45" x2="26" y2="63" stroke="#16382C" stroke-width="2"/>
    <rect x="70" y="38" width="82" height="32" fill="#DCE9E2" stroke="#16382C" stroke-width="1.8"/>
    <line x1="111" y1="38" x2="111" y2="70" stroke="#16382C" stroke-width="2.6"/>
    <line x1="152" y1="54" x2="196" y2="54" stroke="#16382C" stroke-width="2"/>
    <line x1="196" y1="45" x2="196" y2="63" stroke="#16382C" stroke-width="2"/>
    <text x="111" y="86" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#3D3630">Q₂ − Q₁ = Q₃ − Q₂ y bigotes iguales</text>
  </g>

  <!-- Panel 3: Sesgo positivo (cola derecha) -->
  <g transform="translate(512,42)">
    <rect x="0" y="0" width="222" height="96" rx="7" fill="#FAF7F0" stroke="#D8CEBC" stroke-width="1"/>
    <text x="111" y="20" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" font-weight="700" fill="#8C6528">Sesgo positivo (derecho)</text>
    <line x1="20" y1="54" x2="40" y2="54" stroke="#16382C" stroke-width="2"/>
    <line x1="20" y1="45" x2="20" y2="63" stroke="#16382C" stroke-width="2"/>
    <rect x="40" y="38" width="70" height="32" fill="#FAF0D8" stroke="#A67C37" stroke-width="1.8"/>
    <line x1="60" y1="38" x2="60" y2="70" stroke="#8C6528" stroke-width="2.6"/>
    <line x1="110" y1="54" x2="200" y2="54" stroke="#16382C" stroke-width="2"/>
    <line x1="200" y1="45" x2="200" y2="63" stroke="#16382C" stroke-width="2"/>
    <text x="111" y="86" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#3D3630">Bigote derecho largo · datos altos dispersos</text>
  </g>
</svg>`;

const CAJON_CHAPTER = {
  id: 'm1-prob-cajon',
  axisId: 'm1-probabilidad',
  chapterNum: '04',
  volumeTitle: 'Tomo IV · Eje de Probabilidad y Estadística',
  unit: 'Medidas de posición',
  title: 'Diagrama de cajón',
  symbol: 'RIC',
  subtitle: 'Resumen de los 5 números (Mín, Q₁, Q₂, Q₃, Máx), interpretación correcta de amplitud vs. concentración, simetría y sesgo, y comparación rigurosa de dos distribuciones paralelas.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '45–60 min',
  demreWeight: 'Alto (2–4 preguntas en M1)',
  symbology: [
    { symbol: '$\\text{Mín}$', reading: 'Valor mínimo', meaning: 'Extremo izquierdo (o inferior) del primer bigote; el dato más pequeño del conjunto.' },
    { symbol: '$Q_1$', reading: 'Primer cuartil ($P_{25}$)', meaning: 'Borde izquierdo (o inferior) del cajón; acumula **al menos** el $25\\%$ de los datos.' },
    { symbol: '$Q_2 = Me$', reading: 'Mediana ($P_{50}$)', meaning: 'Línea gruesa interior del cajón; divide el conjunto ordenado en dos mitades.' },
    { symbol: '$Q_3$', reading: 'Tercer cuartil ($P_{75}$)', meaning: 'Borde derecho (o superior) del cajón; acumula **al menos** el $75\\%$ de los datos.' },
    { symbol: '$\\text{Máx}$', reading: 'Valor máximo', meaning: 'Extremo derecho (o superior) del segundo bigote; el dato más grande del conjunto.' },
    { symbol: '$RIC = Q_3 - Q_1$', reading: 'Rango intercuartílico', meaning: 'Longitud exacta de la caja central; mide la dispersión del **$50\\%$ central**.' },
    { symbol: '$R = \\text{Máx} - \\text{Mín}$', reading: 'Rango total', meaning: 'Distancia total entre los extremos de ambos bigotes ($100\\%$ de los datos).' },
    { symbol: '$Q_3 - Q_2 \\text{ vs. } Q_2 - Q_1$', reading: 'Criterio de sesgo', meaning: 'Permite detectar si la distribución se carga a la derecha, a la izquierda o es simétrica.' }
  ],
  objectives: [
    'Construir un **diagrama de cajón** (horizontal o vertical) a partir del resumen de los **5 números**.',
    'Identificar inmediatamente **$\\text{Mín}, Q_1, Q_2, Q_3, \\text{Máx}, R$ y $RIC$** en cualquier diagrama PAES.',
    'Distinguir **longitud visual del tramo** (dispersión) de **cantidad de datos** (siempre $\\approx 25\\%$).',
    'Evaluar **simetría y sesgo** observando la posición relativa de la mediana y los bigotes.',
    'Comparar dos o más grupos en un **mismo eje numérico** sin inventar el promedio ni el tamaño muestral $n$.'
  ],
  sections: [
    {
      id: 'sec-4-1',
      num: '4.1',
      title: 'Anatomía del diagrama de cajón y los 5 números',
      summary: 'Cinco marcas ordenadas que resumen toda una distribución de datos.',
      blocks: [
        {
          type: 'paragraph',
          text: 'El **diagrama de cajón y bigotes** (o *boxplot*) resume cualquier conjunto de datos cuantitativos mediante exactamente **cinco valores ordenados**: $\\text{Mín} \\le Q_1 \\le Q_2 \\le Q_3 \\le \\text{Máx}$. **Nunca** muestra el promedio ($\\bar{x}$), ni la moda ($Mo$), ni el total de datos ($n$), salvo que el enunciado los entregue aparte.'
        },
        {
          type: 'svg',
          caption: 'Figura 4.1 — Partes oficiales de un diagrama de cajón horizontal.',
          markup: ANATOMIA_CAJON_SVG
        }
      ]
    },
    {
      id: 'sec-4-2',
      num: '4.2',
      title: 'Lectura de los cuatro tramos y construcción paso a paso',
      summary: 'Primero calcula los cuartiles con la regla DEMRE; luego traza sobre una escala uniforme.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 4.1 — Qué representa cada tramo del diagrama',
          headers: ['Tramo', 'Extremos', 'Porcentaje teórico', 'Ancho del tramo'],
          rows: [
            ['Bigote inferior', '$\\text{Mín}$ a $Q_1$', '$\\approx 25\\%$ (al menos)', '$Q_1 - \\text{Mín}$'],
            ['Mitad inferior del cajón', '$Q_1$ a $Q_2$', '$\\approx 25\\%$', '$Q_2 - Q_1$'],
            ['Mitad superior del cajón', '$Q_2$ a $Q_3$', '$\\approx 25\\%$', '$Q_3 - Q_2$'],
            ['Bigote superior', '$Q_3$ a $\\text{Máx}$', '$\\approx 25\\%$', '$\\text{Máx} - Q_3$']
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Orientación vertical vs. horizontal',
          text: 'En la PAES M1 el diagrama aparece tanto **horizontal** (valores crecen hacia la derecha) como **vertical** (valores crecen hacia arriba). En vertical, el extremo **inferior** es el Mínimo y el **superior** es el Máximo.'
        }
      ]
    },
    {
      id: 'sec-4-3',
      num: '4.3',
      title: 'La falacia número 1: ancho visual ≠ cantidad de datos',
      summary: 'Un tramo muy largo indica mayor dispersión, jamás mayor cantidad de elementos.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Si el bigote derecho mide $40$ unidades y el izquierdo mide apenas $4$, **no** significa que haya diez veces más datos a la derecha. Ambos tramos reúnen aproximadamente el **mismo $25\\%$** de la muestra: el tramo corto significa datos **muy concentrados** (juntos), mientras que el tramo largo significa datos **muy dispersos** (esparcidos).'
        },
        {
          type: 'table',
          caption: 'Tabla 4.2 — Tramo corto vs. tramo largo en un mismo diagrama',
          headers: ['Observación visual', 'Qué SÍ significa', 'Qué NO significa'],
          rows: [
            ['Bigote muy corto', 'Alta **concentración** en ese $25\\%$', 'Poca cantidad de datos'],
            ['Caja muy ancha ($RIC$ grande)', 'Mucha **dispersión** en el $50\\%$ central', 'Más del $50\\%$ de la muestra'],
            ['Bigote inexistente ($Q_1 = \\text{Mín}$)', 'Al menos $25\\%$ repite el valor mínimo', 'Que faltan datos o hay error']
          ]
        }
      ]
    },
    {
      id: 'sec-4-4',
      num: '4.4',
      title: 'Simetría y sesgo (asimetría) en un diagrama de cajón',
      summary: 'Reconoce la forma de la distribución comparando las dos mitades del cajón y los bigotes.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 4.2 — Tres formas típicas de asimetría en un diagrama de cajón.',
          markup: SESGO_CAJON_SVG
        },
        {
          type: 'paragraph',
          text: 'Ten presente una relación útil: en un diagrama con **sesgo positivo** (cola larga a la derecha), los valores altos tiran el promedio hacia arriba, por lo que suele cumplirse $\\bar{x} > Me$. Si el sesgo es **negativo**, suele cumplirse $\\bar{x} < Me$. Aun así, **no** se puede leer el valor exacto de $\\bar{x}$ en el dibujo.'
        }
      ]
    },
    {
      id: 'sec-4-5',
      num: '4.5',
      title: 'Comparación de dos diagramas en un mismo eje',
      summary: 'Qué conclusiones son 100% seguras cuando comparas un grupo A con un grupo B.',
      blocks: [
        {
          type: 'bullets',
          items: [
            '**Comparar medianas:** permite saber qué grupo tiene mejor desempeño central ($Me_A$ vs. $Me_B$).',
            '**Comparar $RIC$ o $R$:** permite decidir qué grupo es más **homogéneo** (menor $RIC$ = menor dispersión central).',
            '**No comparar cantidades absolutas:** si no conoces $n_A$ y $n_B$, **jamás** digas «el grupo A tiene más personas sobre $50$ que el B»; solo puedes comparar **porcentajes**.',
            '**Solapamiento de cajas:** si $Q_1(B) > Q_3(A)$, al menos el $75\\%$ del grupo B supera al menos al $75\\%$ del grupo A.'
          ]
        }
      ]
    },
    {
      id: 'sec-4-6',
      num: '4.6',
      title: 'Lo que el diagrama de cajón NO revela (auditoría DEMRE)',
      summary: 'Lista rápida para descartar distractores falsos en preguntas de Argumentar.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 4.3 — Información visible vs. oculta en un diagrama de cajón',
          headers: ['Medida o dato', '¿Se puede obtener del diagrama?', 'Observación'],
          rows: [
            ['$\\text{Mín}, Q_1, Q_2, Q_3, \\text{Máx}$', 'Sí (lectura directa)', 'Los 5 valores definitorios'],
            ['Rango ($R$) y $RIC$', 'Sí (por resta)', '$R = \\text{Máx} - \\text{Mín}$; $RIC = Q_3 - Q_1$'],
            ['Promedio ($\\bar{x}$) y moda ($Mo$)', '**No**', 'Requieres los datos individuales o tabla'],
            ['Tamaño de la muestra ($n$)', '**No**', 'Dos grupos con $n = 12$ y $n = 1000$ pueden verse iguales'],
            ['Existencia de datos intermedios específicos', '**No**', 'Salvo los 5 valores marcados (si $n$ impar, $Me$ sí es un dato)']
          ]
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-prob4-1',
      title: 'Construir los 5 números a partir de 11 datos ordenados',
      problem: 'Determina $\\text{Mín}, Q_1, Q_2, Q_3, \\text{Máx}, R$ y $RIC$ para los datos: $12, 14, 15, 18, 20, 22, 25, 28, 30, 34, 40$.',
      steps: [
        '**Paso 1: Verificar orden y contar $n$.**\nYa están ordenados de menor a mayor y hay $n = 11$ datos. Por lectura directa: $\\text{Mín} = 12$ y $\\text{Máx} = 40$.',
        '**Paso 2: Calcular las posiciones DEMRE ($n = 11$).**\n• $Q_1$: $p = 0{,}25 \\cdot 11 = 2{,}75 \\to$ posición $3 \\implies Q_1 = 15$.\n• $Q_2$: $p = 0{,}50 \\cdot 11 = 5{,}5 \\to$ posición $6 \\implies Q_2 = 22$.\n• $Q_3$: $p = 0{,}75 \\cdot 11 = 8{,}25 \\to$ posición $9 \\implies Q_3 = 30$.',
        '**Paso 3: Calcular $R$ y $RIC$.**\n$$R = 40 - 12 = 28 \\qquad RIC = 30 - 15 = 15$$'
      ],
      result: '$\\{12,\\; 15,\\; 22,\\; 30,\\; 40\\}$, $R = 28$, $RIC = 15$.'
    },
    {
      id: 'we-prob4-2',
      title: 'Caso con $n$ par y bigote nulo',
      problem: 'Halla los 5 números para los $8$ datos: $5, 5, 5, 8, 10, 14, 18, 22$. ¿Cómo se dibuja el bigote izquierdo?',
      steps: [
        '**Paso 1: Posiciones para $n = 8$ (todas enteras).**\n• $Q_1$: $p = 2 \\implies \\frac{x_{(2)} + x_{(3)}}{2} = \\frac{5 + 5}{2} = 5$.\n• $Q_2$: $p = 4 \\implies \\frac{8 + 10}{2} = 9$.\n• $Q_3$: $p = 6 \\implies \\frac{14 + 18}{2} = 16$.',
        '**Paso 2: Interpretar el bigote izquierdo.**\nComo $\\text{Mín} = 5$ y $Q_1 = 5$, el bigote izquierdo tiene **longitud cero** (coincide con el borde izquierdo del cajón).'
      ],
      result: '$\\{5,\\; 5,\\; 9,\\; 16,\\; 22\\}$ (sin bigote izquierdo).'
    },
    {
      id: 'we-prob4-3',
      title: 'Comparar homogeneidad entre dos cursos',
      problem: 'Curso A: $\\{4{,}0;\\; 4{,}8;\\; 5{,}5;\\; 6{,}2;\\; 7{,}0\\}$. Curso B: $\\{3{,}5;\\; 5{,}2;\\; 5{,}5;\\; 5{,}8;\\; 7{,}0\\}$. ¿Cuál curso es más homogéneo en su $50\\%$ central y cuál tiene mayor rango total?',
      steps: [
        '**Paso 1: Calcular $RIC$ (homogeneidad del $50\\%$ central).**\n• $RIC_A = 6{,}2 - 4{,}8 = 1{,}4$.\n• $RIC_B = 5{,}8 - 5{,}2 = 0{,}6$.\nComo $0{,}6 < 1{,}4$, el **Curso B** es mucho más homogéneo en su zona central.',
        '**Paso 2: Calcular rango total $R$.**\n• $R_A = 7{,}0 - 4{,}0 = 3{,}0$.\n• $R_B = 7{,}0 - 3{,}5 = 3{,}5$.\nEl **Curso B** tiene mayor rango total, pese a ser más homogéneo en el centro (el dato $3{,}5$ es extremo).'
      ],
      result: 'Más homogéneo central: Curso B ($RIC = 0{,}6$). Mayor rango total: Curso B ($R = 3{,}5$).'
    },
    {
      id: 'we-prob4-4',
      title: 'Evaluar afirmaciones sobre el promedio en un diagrama',
      problem: 'En un diagrama de cajón con $\\text{Mín} = 10, Q_1 = 20, Q_2 = 22, Q_3 = 24, \\text{Máx} = 80$, ¿es necesariamente cierto que el promedio es $22$?',
      steps: [
        '**Paso 1: Analizar la forma del diagrama.**\nEl $75\\%$ de los datos se concentra entre $10$ y $24$, mientras que el bigote superior se extiende hasta $80$ (cola derecha muy larga).',
        '**Paso 2: Evaluar con la teoría.**\nEl diagrama **no** entrega el promedio. Además, debido al fuerte sesgo positivo (valores muy altos hasta $80$), lo más probable es que $\\bar{x} > 22$.'
      ],
      result: '**Falso**: la mediana es $22$, no necesariamente el promedio.'
    },
    {
      id: 'we-prob4-5',
      title: 'Transformación lineal aplicada a un diagrama de cajón',
      problem: 'A los sueldos representados por $\\{400,\\; 500,\\; 650,\\; 900,\\; 1400\\}$ (en miles de CLP) se les aplica un reajuste de $+10\\%$ más un bono fijo de $50$ mil. ¿Cuáles son los nuevos $Q_2$, $RIC$ y $R$?',
      steps: [
        '**Paso 1: Plantear la transformación $y = 1{,}1x + 50$.**\n• $Q_1\' = 1{,}1(500) + 50 = 600$.\n• $Q_2\' = 1{,}1(650) + 50 = 765$.\n• $Q_3\' = 1{,}1(900) + 50 = 1040$.',
        '**Paso 2: Calcular nuevos $RIC$ y $R$ (el $+50$ se cancela).**\n$$RIC\' = 1{,}1 \\cdot (900 - 500) = 440$$\n$$R\' = 1{,}1 \\cdot (1400 - 400) = 1100$$'
      ],
      result: '$Q_2\' = 765$, $RIC\' = 440$ y $R\' = 1100$ (en miles de CLP).'
    }
  ],
  demreQuestionIds: ['M1-2026-61', 'M1-2027-61', 'M1-2027-62', 'M1-ST-59'],
  traps: [
    {
      title: 'Creer que un tramo más largo contiene más datos',
      wrong: '«El bigote derecho es el triple de largo, así que ahí hay más estudiantes.»',
      right: 'Los cuatro tramos reúnen siempre **$\\approx 25\\%$** de los datos; más largo significa más **disperso**.',
      explanation: 'Longitud en el eje = amplitud numérica, jamás frecuencia.'
    },
    {
      title: 'Confundir la línea interior del cajón con el promedio',
      wrong: '«La raya del medio de la caja vale $18$, entonces el promedio es $18$.»',
      right: 'La raya interior es **siempre la mediana ($Q_2 = Me$)**; el promedio no se grafica en un cajón.',
      explanation: 'En distribuciones asimétricas $\\bar{x}$ y $Me$ pueden estar muy separados.'
    },
    {
      title: 'Confundir el rango total ($R$) con el rango intercuartílico ($RIC$)',
      wrong: 'Usar $Q_3 - Q_1$ cuando piden el rango total, o $\\text{Máx} - \\text{Mín}$ para la caja.',
      right: '$R = \\text{Máx} - \\text{Mín}$ (extremo a extremo); $RIC = Q_3 - Q_1$ (solo la caja).',
      explanation: 'El $RIC$ ignora por completo ambos bigotes y los datos extremos.'
    },
    {
      title: 'Comparar cantidades absolutas sin conocer $n$',
      wrong: '«Como el cajón de A llega hasta $80$ y el de B solo a $70$, A tiene más personas sobre $70$.»',
      right: 'Solo puedes afirmar que A tiene mayor **porcentaje** (o valor mínimo del tramo) si desconoces $n_A$ y $n_B$.',
      explanation: 'Un $25\\%$ de $20$ personas ($5$) es mucho menos que un $10\\%$ de $500$ personas ($50$).'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Los cinco números del diagrama',
      items: [
        { name: 'Resumen de Tukey', expr: '$\\{\\text{Mín},\\; Q_1,\\; Q_2,\\; Q_3,\\; \\text{Máx}\\}$', note: 'Ordenados de menor a mayor.' },
        { name: 'Orden necesario', expr: '$\\text{Mín} \\le Q_1 \\le Q_2 \\le Q_3 \\le \\text{Máx}$', note: 'Se admiten igualdades.' },
        { name: 'Extremo inferior', expr: '$\\text{Mín} = x_{(1)}$', note: 'Fin del bigote izquierdo/inferior.' },
        { name: 'Extremo superior', expr: '$\\text{Máx} = x_{(n)}$', note: 'Fin del bigote derecho/superior.' }
      ]
    },
    {
      groupTitle: '2. Longitudes y medidas de dispersión',
      items: [
        { name: 'Rango total ($R$)', expr: '$R = \\text{Máx} - \\text{Mín}$', note: 'Largo total del dibujo.' },
        { name: 'Rango intercuartílico ($RIC$)', expr: '$RIC = Q_3 - Q_1$', note: 'Ancho/alto del cajón ($50\\%$).' },
        { name: 'Bigote inferior', expr: '$L_1 = Q_1 - \\text{Mín}$', note: 'Nulo si $Q_1 = \\text{Mín}$.' },
        { name: 'Bigote superior', expr: '$L_2 = \\text{Máx} - Q_3$', note: 'Nulo si $Q_3 = \\text{Máx}$.' },
        { name: 'Descomposición del rango', expr: '$R = L_1 + RIC + L_2$', note: 'Suma de las tres longitudes.' }
      ]
    },
    {
      groupTitle: '3. Porcentajes garantizados por tramo',
      items: [
        { name: 'Bajo $Q_1$ ($\\le Q_1$)', expr: '$\\text{al menos } 25\\%$', note: 'Primer bigote.' },
        { name: 'Bajo $Q_2$ ($\\le Me$)', expr: '$\\text{al menos } 50\\%$', note: 'Mitad inferior.' },
        { name: 'Dentro de la caja $[Q_1, Q_3]$', expr: '$\\text{al menos } 50\\%$', note: 'Núcleo central.' },
        { name: 'Sobre $Q_1$ ($\\ge Q_1$)', expr: '$\\text{al menos } 75\\%$', note: 'Caja + bigote superior.' },
        { name: 'Sobre $Q_3$ ($\\ge Q_3$)', expr: '$\\text{al menos } 25\\%$', note: 'Bigote superior.' }
      ]
    },
    {
      groupTitle: '4. Simetría y asimetría (sesgo)',
      items: [
        { name: 'Caja simétrica', expr: '$Q_2 - Q_1 = Q_3 - Q_2$', note: 'Mediana centrada en la caja.' },
        { name: 'Simetría total', expr: '$L_1 = L_2 \\text{ y } Q_2 - Q_1 = Q_3 - Q_2$', note: 'Espejo respecto a $Q_2$.' },
        { name: 'Sesgo positivo (derecho)', expr: '$Q_3 - Q_2 > Q_2 - Q_1$ o $L_2 > L_1$', note: 'Cola larga hacia valores altos.' },
        { name: 'Sesgo negativo (izquierdo)', expr: '$Q_2 - Q_1 > Q_3 - Q_2$ o $L_1 > L_2$', note: 'Cola larga hacia valores bajos.' }
      ]
    },
    {
      groupTitle: '5. Comparación de dos grupos A y B',
      items: [
        { name: 'Más homogéneo (central)', expr: '$RIC_A < RIC_B$', note: 'Menor dispersión del $50\\%$ central.' },
        { name: 'Más homogéneo (total)', expr: '$R_A < R_B$', note: 'Menor distancia entre extremos.' },
        { name: 'Separación de cajas', expr: '$Q_3(A) < Q_1(B)$', note: '$75\\%$ de B supera a $75\\%$ de A.' },
        { name: 'Sin solapamiento', expr: '$\\text{Máx}(A) < \\text{Mín}(B)$', note: 'Todo B supera a todo A.' }
      ]
    },
    {
      groupTitle: '6. Casos degenerados y empates',
      items: [
        { name: 'Sin bigote inferior', expr: '$\\text{Mín} = Q_1$', note: '$\\ge 25\\%$ repite el mínimo.' },
        { name: 'Sin bigote superior', expr: '$Q_3 = \\text{Máx}$', note: '$\\ge 25\\%$ repite el máximo.' },
        { name: 'Caja colapsada ($RIC = 0$)', expr: '$Q_1 = Q_2 = Q_3$', note: '$\\ge 50\\%$ repite un mismo valor.' },
        { name: 'Mediana en el borde', expr: '$Q_2 = Q_1$ o $Q_2 = Q_3$', note: '$\\ge 25\\%$ repite $Q_2$.' }
      ]
    },
    {
      groupTitle: '7. Transformaciones lineales $y = ax + c$',
      items: [
        { name: 'Traslación ($x + c$)', expr: '$\\text{Mín}\', Q_i\', \\text{Máx}\' = +c$', note: '$R$ y $RIC$ **no cambian**.' },
        { name: 'Cambio de escala ($ax$)', expr: '$Q_i\' = aQ_i \\text{ (si } a > 0\\text{)}$', note: '$R\' = |a|R$, $RIC\' = |a|RIC$.' },
        { name: 'Invariancia al extremo', expr: 'Mover $\\text{Máx}$ hacia arriba', note: 'No mueve $Q_1, Q_2, Q_3$ ni $RIC$.' },
        { name: 'Cálculo rápido de $p$', expr: '$p = \\frac{k \\cdot n}{100}$', note: 'Entero: promedia; decimal: techo.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-prob4-1',
      prompt: 'En un diagrama de cajón con $\\text{Mín} = 4, Q_1 = 8, Q_2 = 11, Q_3 = 18, \\text{Máx} = 30$, ¿cuánto valen $RIC$ y $R$?',
      options: [
        { id: 'A', text: '$RIC = 10$ y $R = 26$' },
        { id: 'B', text: '$RIC = 10$ y $R = 18$' },
        { id: 'C', text: '$RIC = 7$ y $R = 26$' },
        { id: 'D', text: '$RIC = 26$ y $R = 10$' }
      ],
      correct: 'A',
      explanation: '$RIC = Q_3 - Q_1 = 18 - 8 = 10$ y $R = \\text{Máx} - \\text{Mín} = 30 - 4 = 26$.'
    },
    {
      id: 'qc-prob4-2',
      prompt: 'Si en un diagrama el bigote izquierdo es mucho más corto que el derecho, entonces:',
      options: [
        { id: 'A', text: 'El primer $25\\%$ está muy concentrado.' },
        { id: 'B', text: 'Hay menos del $25\\%$ en el primer tramo.' },
        { id: 'C', text: 'El promedio es menor que la mediana.' },
        { id: 'D', text: 'El diagrama tiene un error de escala.' }
      ],
      correct: 'A',
      explanation: 'Un bigote corto significa menor dispersión (datos muy agrupados) en ese $25\\%$.'
    },
    {
      id: 'qc-prob4-3',
      prompt: '¿Qué medida **NO** se puede determinar mirando únicamente un diagrama de cajón?',
      options: [
        { id: 'A', text: 'La mediana.' },
        { id: 'B', text: 'El rango intercuartílico.' },
        { id: 'C', text: 'El promedio aritmético.' },
        { id: 'D', text: 'El valor máximo.' }
      ],
      correct: 'C',
      explanation: 'Un diagrama de cajón muestra $\\text{Mín}, Q_1, Q_2, Q_3, \\text{Máx}$, nunca $\\bar{x}$ ni $Mo$ ni $n$.'
    }
  ],
  guideTheory: {
    objective: 'Construir, leer y comparar diagramas de cajón identificando los 5 números, el rango intercuartílico, la simetría/sesgo y las conclusiones que SÍ y NO se pueden afirmar.',
    intro: 'Un diagrama de cajón concentra toda una distribución en **5 números ordenados** que dividen los datos en cuatro tramos de aproximadamente $25\\%$ cada uno.',
    sections: [
      {
        num: '0.1',
        title: 'Los 5 números clave y las medidas visibles',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**Extremos:** $\\text{Mín}$ y $\\text{Máx}$ (puntas de los bigotes).',
              '**Caja central:** desde $Q_1$ hasta $Q_3$ ($50\\%$ central).',
              '**Línea interior:** mediana $Q_2 = Me$ (**nunca** el promedio).',
              '**Dispersión:** $RIC = Q_3 - Q_1$ y $R = \\text{Máx} - \\text{Mín}$.'
            ]
          },
          {
            type: 'boxed',
            formula: '$$R = (Q_1 - \\text{Mín}) + RIC + (\\text{Máx} - Q_3)$$',
            note: 'El ancho visual indica dispersión, jamás cantidad de datos.'
          }
        ],
        sideSvg: `<svg viewBox="0 0 218 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de cajón en blanco y negro">
          <rect width="218" height="112" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <line x1="20" y1="80" x2="198" y2="80" stroke="#111111" stroke-width="1"/>
          <line x1="30" y1="48" x2="72" y2="48" stroke="#111111" stroke-width="1.5"/>
          <line x1="30" y1="38" x2="30" y2="58" stroke="#111111" stroke-width="1.6"/>
          <rect x="72" y="34" width="76" height="28" fill="#E6E6E6" stroke="#111111" stroke-width="1.4"/>
          <line x1="104" y1="34" x2="104" y2="62" stroke="#111111" stroke-width="2.2"/>
          <line x1="148" y1="48" x2="188" y2="48" stroke="#111111" stroke-width="1.5"/>
          <line x1="188" y1="38" x2="188" y2="58" stroke="#111111" stroke-width="1.6"/>
          <g font-family="sans-serif" font-size="8" font-weight="700" text-anchor="middle" fill="#111111">
            <text x="30" y="28">Mín</text><text x="72" y="28">Q1</text>
            <text x="104" y="28">Me</text><text x="148" y="28">Q3</text><text x="188" y="28">Máx</text>
            <text x="110" y="96" font-size="7.6">RIC = Q3 − Q1 (50%)</text>
          </g>
        </svg>`,
        sideCaption: 'Lectura directa de un boxplot horizontal.'
      },
      {
        num: '0.2',
        title: '¿Qué SÍ y qué NO puedes deducir?',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Auditoría rápida para ítems de Argumentar',
            headers: ['Afirmación', 'Válida?', 'Motivo'],
            rows: [
              ['«Al menos $50\\%$ está en $[Q_1, Q_3]$»', 'Sí', 'Definición de cuartiles'],
              ['«Tramo más largo = más datos»', 'No', 'Solo indica mayor dispersión'],
              ['«El promedio es la raya del cajón»', 'No', 'Esa raya es siempre $Me = Q_2$'],
              ['«Grupo A tiene más personas que B»', 'No', 'El diagrama no informa $n$']
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**Si el bigote no aparece** ($Q_1 = \\text{Mín}$ o $Q_3 = \\text{Máx}$), significa que al menos el $25\\%$ repite exactamente ese extremo.',
      '**Al comparar dos grupos**, el que tiene **menor $RIC$** es más homogéneo en su mitad central, aunque tenga un bigote muy largo.',
      '**Una traslación $+c$** desplaza todo el cajón sin cambiar ni $R$ ni $RIC$.'
    ]
  },
  guideExercises: [
    {
      id: 'g-prob4-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En el siguiente diagrama de cajón se resumen los puntajes (de $0$ a $100$) de un curso. ¿Cuáles son la **mediana**, el **rango intercuartílico ($RIC$)** y el **rango total ($R$)**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de cajón de puntajes: Mín=20, Q1=40, Me=55, Q3=75, Máx=90">
        <rect width="430" height="110" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="35" y1="82" x2="395" y2="82" stroke="#111111" stroke-width="1.2"/>
        <!-- escala: 0->35, 100->395 (3.6px por punto) -->
        <!-- Mín=20(107), Q1=40(179), Me=55(233), Q3=75(305), Máx=90(359) -->
        <line x1="107" y1="46" x2="179" y2="46" stroke="#111111" stroke-width="1.8"/>
        <line x1="107" y1="34" x2="107" y2="58" stroke="#111111" stroke-width="2"/>
        <rect x="179" y="28" width="126" height="36" fill="#DCDCDC" stroke="#111111" stroke-width="1.6"/>
        <line x1="233" y1="28" x2="233" y2="64" stroke="#111111" stroke-width="2.6"/>
        <line x1="305" y1="46" x2="359" y2="46" stroke="#111111" stroke-width="1.8"/>
        <line x1="359" y1="34" x2="359" y2="58" stroke="#111111" stroke-width="2"/>
        <g stroke="#111111" stroke-width="1">
          <line x1="71" y1="78" x2="71" y2="86"/><line x1="107" y1="78" x2="107" y2="86"/>
          <line x1="143" y1="78" x2="143" y2="86"/><line x1="179" y1="78" x2="179" y2="86"/>
          <line x1="215" y1="78" x2="215" y2="86"/><line x1="251" y1="78" x2="251" y2="86"/>
          <line x1="287" y1="78" x2="287" y2="86"/><line x1="323" y1="78" x2="323" y2="86"/>
          <line x1="359" y1="78" x2="359" y2="86"/>
        </g>
        <g font-family="sans-serif" font-size="8.4" font-weight="700" text-anchor="middle" fill="#111111">
          <text x="71" y="98">10</text><text x="107" y="98">20</text><text x="143" y="98">30</text>
          <text x="179" y="98">40</text><text x="215" y="98">50</text><text x="251" y="98">60</text>
          <text x="287" y="98">70</text><text x="323" y="98">80</text><text x="359" y="98">90</text>
          <text x="233" y="21">55</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$Me = 55$; $RIC = 35$; $R = 70$' },
        { id: 'B', text: '$Me = 55$; $RIC = 20$; $R = 70$' },
        { id: 'C', text: '$Me = 57{,}5$; $RIC = 35$; $R = 70$' },
        { id: 'D', text: '$Me = 55$; $RIC = 70$; $R = 35$' }
      ],
      correct: 'A',
      hint: 'Lee $Q_1 = 40$, $Me = 55$, $Q_3 = 75$, $\\text{Mín} = 20$ y $\\text{Máx} = 90$.',
      answer: '$Me = 55$; $RIC = 35$; $R = 70$',
      steps: [
        '**Paso 1: Extraer los 5 números del diagrama.**\n$\\text{Mín} = 20$, $Q_1 = 40$, $Q_2 = 55$, $Q_3 = 75$, $\\text{Máx} = 90$.',
        '**Paso 2: Calcular $RIC$ y $R$.**\n$$RIC = Q_3 - Q_1 = 75 - 40 = 35$$\n$$R = \\text{Máx} - \\text{Mín} = 90 - 20 = 70$$'
      ],
      demreTip: '**Estrategia DEMRE:** Identifica primero los 5 números y escríbelos en orden antes de restar.\n\n**Análisis de distractores:**\n• **Opción B ($RIC = 20$):** Calcula $Q_3 - Me$ en lugar de $Q_3 - Q_1$.\n• **Opción C ($57{,}5$):** Promedia $Q_1$ y $Q_3$ pensando que la mediana está al centro.\n• **Opción D:** Intercambia las definiciones de $RIC$ y $R$.'
    },
    {
      id: 'g-prob4-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Se registran las edades (ordenadas) de $11$ integrantes de un taller: $15, 16, 17, 19, 20, 22, 24, 25, 29, 31, 36$. ¿Cuál de los siguientes conjuntos corresponde a los **5 números** de su diagrama de cajón?',
      options: [
        { id: 'A', text: '$\\{15,\\; 17,\\; 22,\\; 29,\\; 36\\}$' },
        { id: 'B', text: '$\\{15,\\; 18,\\; 22,\\; 27,\\; 36\\}$' },
        { id: 'C', text: '$\\{15,\\; 17,\\; 21,\\; 29,\\; 36\\}$' },
        { id: 'D', text: '$\\{15,\\; 19,\\; 22,\\; 25,\\; 36\\}$' }
      ],
      correct: 'A',
      hint: 'Para $n = 11$, $p_1 = 2{,}75 \\to$ pos. $3$; $p_2 = 5{,}5 \\to$ pos. $6$; $p_3 = 8{,}25 \\to$ pos. $9$.',
      answer: '$\\{15,\\; 17,\\; 22,\\; 29,\\; 36\\}$',
      steps: [
        '**Paso 1: Obtener $\\text{Mín}$ y $\\text{Máx}$.**\n$\\text{Mín} = 15$ y $\\text{Máx} = 36$.',
        '**Paso 2: Calcular $Q_1, Q_2, Q_3$ ($n = 11$, regla DEMRE).**\n• $Q_1$: $p = 0{,}25 \\cdot 11 = 2{,}75 \\to$ pos. $3 \\implies 17$.\n• $Q_2$: $p = 0{,}50 \\cdot 11 = 5{,}5 \\to$ pos. $6 \\implies 22$.\n• $Q_3$: $p = 0{,}75 \\cdot 11 = 8{,}25 \\to$ pos. $9 \\implies 29$.'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando $n = 11$, las tres posiciones son decimales y no debes promediar nada: posiciones $3, 6$ y $9$.\n\n**Análisis de distractores:**\n• **Opción B:** Promedia posiciones pares en $Q_1$ y $Q_3$ innecesariamente.\n• **Opción C:** Toma mal la mediana ($21$).\n• **Opción D:** Usa posiciones $4$ y $8$.'
    },
    {
      id: 'g-prob4-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'Los dos diagramas de cajón comparan los tiempos (en minutos) de resolución de una prueba para los cursos **A** y **B**. ¿Cuál afirmación es **necesariamente verdadera**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dos diagramas de cajón paralelos para curso A y curso B">
        <rect width="430" height="132" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="58" y1="104" x2="404" y2="104" stroke="#111111" stroke-width="1.2"/>
        <!-- Escala 10 a 60: 58->10, 404->60 (6.92px por min) -->
        <!-- Curso A: Mín=15(93), Q1=25(162), Me=30(196), Q3=35(231), Máx=45(300) -->
        <line x1="93" y1="36" x2="162" y2="36" stroke="#111111" stroke-width="1.6"/>
        <line x1="93" y1="27" x2="93" y2="45" stroke="#111111" stroke-width="1.8"/>
        <rect x="162" y="23" width="69" height="26" fill="#E6E6E6" stroke="#111111" stroke-width="1.5"/>
        <line x1="196" y1="23" x2="196" y2="49" stroke="#111111" stroke-width="2.4"/>
        <line x1="231" y1="36" x2="300" y2="36" stroke="#111111" stroke-width="1.6"/>
        <line x1="300" y1="27" x2="300" y2="45" stroke="#111111" stroke-width="1.8"/>
        <!-- Curso B: Mín=20(127), Q1=30(196), Me=40(266), Q3=50(335), Máx=55(369) -->
        <line x1="127" y1="76" x2="196" y2="76" stroke="#111111" stroke-width="1.6"/>
        <line x1="127" y1="67" x2="127" y2="85" stroke="#111111" stroke-width="1.8"/>
        <rect x="196" y="63" width="139" height="26" fill="#C8C8C8" stroke="#111111" stroke-width="1.5"/>
        <line x1="266" y1="63" x2="266" y2="89" stroke="#111111" stroke-width="2.4"/>
        <line x1="335" y1="76" x2="369" y2="76" stroke="#111111" stroke-width="1.6"/>
        <line x1="369" y1="67" x2="369" y2="85" stroke="#111111" stroke-width="1.8"/>
        <g font-family="sans-serif" font-size="8.8" font-weight="700" fill="#111111">
          <text x="48" y="40" text-anchor="end">Curso A</text>
          <text x="48" y="80" text-anchor="end">Curso B</text>
        </g>
        <g font-family="sans-serif" font-size="8.2" font-weight="700" text-anchor="middle" fill="#111111">
          <text x="58" y="119">10</text><text x="127" y="119">20</text><text x="196" y="119">30</text>
          <text x="266" y="119">40</text><text x="335" y="119">50</text><text x="404" y="119">60</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: 'El curso A tuvo menos dispersión central ($RIC$) que el curso B.' },
        { id: 'B', text: 'El curso B tiene más estudiantes que el curso A.' },
        { id: 'C', text: 'El promedio del curso A es exactamente $30$ minutos.' },
        { id: 'D', text: 'Ningún estudiante del curso A tardó más que el mínimo de B.' }
      ],
      correct: 'A',
      hint: 'Compara los anchos de las cajas: $RIC_A = 35 - 25 = 10$ vs. $RIC_B = 50 - 30 = 20$.',
      answer: 'El curso A tuvo menor $RIC$ ($10 < 20$).',
      steps: [
        '**Paso 1: Calcular ambos $RIC$.**\n• Curso A: $RIC_A = 35 - 25 = 10$ min.\n• Curso B: $RIC_B = 50 - 30 = 20$ min.',
        '**Paso 2: Descartar B, C y D.**\n• **B:** No se conoce $n_A$ ni $n_B$.\n• **C:** $30$ es la mediana, no necesariamente el promedio.\n• **D:** $\\text{Máx}(A) = 45 > 20 = \\text{Mín}(B)$.'
      ],
      demreTip: '**Estrategia DEMRE:** Comparar el largo visual de las dos cajas responde instantáneamente qué grupo tiene menor dispersión central ($RIC$).\n\n**Análisis de distractores:**\n• **Opción B:** Confunde longitud de caja con número de personas.\n• **Opción C:** Confunde mediana con promedio.\n• **Opción D:** Ignora el solapamiento entre $20$ y $45$.'
    },
    {
      id: 'g-prob4-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Observando un diagrama de cajón donde $\\text{Mín} = 10$, $Q_1 = 20$, $Q_2 = 25$, $Q_3 = 50$ y $\\text{Máx} = 60$ (correspondiente a $n = 40$ datos), una estudiante realiza:\n\n**Paso 1:** Calcula el rango total: $R = 60 - 10 = 50$.\n**Paso 2:** Calcula el rango intercuartílico: $RIC = 50 - 20 = 30$.\n**Paso 3:** Observa que el intervalo $[25, 50]$ mide $25$ unidades y $[20, 25]$ mide solo $5$ unidades.\n**Paso 4:** Concluye que hay cinco veces más datos entre $25$ y $50$ que entre $20$ y $25$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'D',
      hint: 'Las longitudes $25$ y $5$ son correctas, pero ¿cambian el **porcentaje** de datos en cada mitad del cajón?',
      answer: 'Paso 4',
      steps: [
        '**Paso 1–3 (Correctos):** $R = 50$, $RIC = 30$, y las amplitudes $50 - 25 = 25$ y $25 - 20 = 5$ son exactas.',
        '**Paso 4 (PRIMER ERROR):** Confunde **amplitud del intervalo** (dispersión) con **cantidad de datos**. Ambos subintervalos contienen aproximadamente el **$25\\%$** de la muestra ($10$ datos cada uno).'
      ],
      demreTip: '**Estrategia DEMRE:** Esta es la trampa más frecuente del DEMRE en diagramas de cajón: longitud $\\neq$ frecuencia.\n\n**Análisis de distractores:**\n• **Opciones A, B y C:** Los tres cálculos geométricos previos son correctos.'
    },
    {
      id: 'g-prob4-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'En el siguiente diagrama de cajón **vertical** se presentan las notas de un curso (escala $1{,}0$ a $7{,}0$). ¿Cuál es el **$RIC$** y el porcentaje mínimo de estudiantes con nota **$\ge 5{,}5$**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de cajón vertical: Mín=2,0, Q1=4,0, Me=5,0, Q3=5,5, Máx=6,5">
        <rect width="218" height="148" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="62" y1="18" x2="62" y2="128" stroke="#111111" stroke-width="1.2"/>
        <!-- y: 7.0->18, 2.0->128 (22px por punto) -->
        <!-- Máx=6.5(29), Q3=5.5(51), Me=5.0(62), Q1=4.0(84), Mín=2.0(128) -->
        <line x1="128" y1="29" x2="128" y2="51" stroke="#111111" stroke-width="1.6"/>
        <line x1="112" y1="29" x2="144" y2="29" stroke="#111111" stroke-width="1.8"/>
        <rect x="104" y="51" width="48" height="33" fill="#DCDCDC" stroke="#111111" stroke-width="1.5"/>
        <line x1="104" y1="62" x2="152" y2="62" stroke="#111111" stroke-width="2.5"/>
        <line x1="128" y1="84" x2="128" y2="128" stroke="#111111" stroke-width="1.6"/>
        <line x1="112" y1="128" x2="144" y2="128" stroke="#111111" stroke-width="1.8"/>
        <g font-family="sans-serif" font-size="8" font-weight="700" text-anchor="end" fill="#111111">
          <text x="55" y="32">6,5</text><text x="55" y="54">5,5</text>
          <text x="55" y="65">5,0</text><text x="55" y="87">4,0</text>
          <text x="55" y="131">2,0</text>
        </g>
        <g font-family="sans-serif" font-size="7.6" fill="#111111">
          <text x="160" y="32">Máx</text><text x="160" y="54">Q3</text>
          <text x="160" y="65">Me</text><text x="160" y="87">Q1</text>
          <text x="160" y="131">Mín</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$RIC = 1{,}5$; al menos $25\\%$' },
        { id: 'B', text: '$RIC = 1{,}5$; al menos $75\\%$' },
        { id: 'C', text: '$RIC = 4{,}5$; al menos $25\\%$' },
        { id: 'D', text: '$RIC = 1{,}0$; al menos $50\\%$' }
      ],
      correct: 'A',
      hint: '$Q_3 = 5{,}5$ y $Q_1 = 4{,}0$. El tramo sobre $Q_3$ concentra al menos el $25\\%$.',
      answer: '$RIC = 1{,}5$; al menos $25\\%$',
      steps: [
        '**Paso 1: Calcular $RIC$.**\n$$RIC = Q_3 - Q_1 = 5{,}5 - 4{,}0 = 1{,}5$$',
        '**Paso 2: Leer el porcentaje $\\ge Q_3 = 5{,}5$.**\nSobre el tercer cuartil se ubica siempre **al menos el $25\\%$** de los datos.'
      ],
      demreTip: '**Estrategia DEMRE:** En diagramas verticales lee siempre de abajo ($\\text{Mín}$) hacia arriba ($\\text{Máx}$).\n\n**Análisis de distractores:**\n• **Opción B ($75\\%$):** Confunde $\\ge Q_3$ con $\\le Q_3$.\n• **Opción C ($4{,}5$):** Entrega el rango total ($6{,}5 - 2{,}0$).\n• **Opción D:** Calcula $Me - Q_1$ y usa $50\\%$.'
    },
    {
      id: 'g-prob4-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'Un histograma unimodal tiene una larga cola hacia la **derecha** (valores altos poco frecuentes). ¿Cuál de los siguientes diagramas de cajón representa mejor dicha distribución?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cuatro mini diagramas de cajón etiquetados A, B, C y D">
        <rect width="430" height="100" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- A: sesgo positivo -->
        <g transform="translate(18,16)">
          <text x="42" y="10" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700">A</text>
          <line x1="6" y1="42" x2="18" y2="42" stroke="#111111" stroke-width="1.4"/><line x1="6" y1="35" x2="6" y2="49" stroke="#111111" stroke-width="1.4"/>
          <rect x="18" y="30" width="32" height="24" fill="#E6E6E6" stroke="#111111" stroke-width="1.2"/>
          <line x1="26" y1="30" x2="26" y2="54" stroke="#111111" stroke-width="2.2"/>
          <line x1="50" y1="42" x2="80" y2="42" stroke="#111111" stroke-width="1.4"/><line x1="80" y1="35" x2="80" y2="49" stroke="#111111" stroke-width="1.4"/>
        </g>
        <!-- B: sesgo negativo -->
        <g transform="translate(122,16)">
          <text x="42" y="10" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700">B</text>
          <line x1="4" y1="42" x2="36" y2="42" stroke="#111111" stroke-width="1.4"/><line x1="4" y1="35" x2="4" y2="49" stroke="#111111" stroke-width="1.4"/>
          <rect x="36" y="30" width="32" height="24" fill="#E6E6E6" stroke="#111111" stroke-width="1.2"/>
          <line x1="58" y1="30" x2="58" y2="54" stroke="#111111" stroke-width="2.2"/>
          <line x1="68" y1="42" x2="80" y2="42" stroke="#111111" stroke-width="1.4"/><line x1="80" y1="35" x2="80" y2="49" stroke="#111111" stroke-width="1.4"/>
        </g>
        <!-- C: simétrico -->
        <g transform="translate(226,16)">
          <text x="42" y="10" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700">C</text>
          <line x1="6" y1="42" x2="24" y2="42" stroke="#111111" stroke-width="1.4"/><line x1="6" y1="35" x2="6" y2="49" stroke="#111111" stroke-width="1.4"/>
          <rect x="24" y="30" width="36" height="24" fill="#E6E6E6" stroke="#111111" stroke-width="1.2"/>
          <line x1="42" y1="30" x2="42" y2="54" stroke="#111111" stroke-width="2.2"/>
          <line x1="60" y1="42" x2="78" y2="42" stroke="#111111" stroke-width="1.4"/><line x1="78" y1="35" x2="78" y2="49" stroke="#111111" stroke-width="1.4"/>
        </g>
        <!-- D: bimodal/sin bigotes -->
        <g transform="translate(330,16)">
          <text x="42" y="10" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700">D</text>
          <rect x="12" y="30" width="60" height="24" fill="#E6E6E6" stroke="#111111" stroke-width="1.2"/>
          <line x1="42" y1="30" x2="42" y2="54" stroke="#111111" stroke-width="2.2"/>
        </g>
        <text x="215" y="88" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#111111">Compara la posición de la mediana y el largo relativo de los bigotes.</text>
      </svg>`,
      options: [
        { id: 'A', text: 'Diagrama A' },
        { id: 'B', text: 'Diagrama B' },
        { id: 'C', text: 'Diagrama C' },
        { id: 'D', text: 'Diagrama D' }
      ],
      correct: 'A',
      hint: 'Cola larga a la derecha = bigote derecho más largo y mediana cargada hacia el borde izquierdo de la caja.',
      answer: 'Diagrama A',
      steps: [
        '**Paso 1: Traducir «cola larga a la derecha» a un diagrama de cajón.**\nValores altos dispersos alargan el bigote derecho y desplazan la mediana hacia la izquierda del cajón ($Q_2 - Q_1 < Q_3 - Q_2$).',
        '**Paso 2: Identificar la figura.**\nEl **Diagrama A** cumple exactamente ambas características.'
      ],
      demreTip: '**Estrategia DEMRE:** Asocia «cola derecha = bigote derecho largo» (sesgo positivo).\n\n**Análisis de distractores:**\n• **Opción B:** Sesgo negativo (cola izquierda).\n• **Opción C:** Distribución simétrica.\n• **Opción D:** Sin bigotes y simétrica.'
    },
    {
      id: 'g-prob4-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'En un conjunto de $80$ puntajes representados por un diagrama de cajón con $\\text{Mín} = 200$, $Q_1 = 420$, $Q_2 = 550$, $Q_3 = 680$ y $\\text{Máx} = 850$, todos los puntajes son distintos. Si clasifican a una final quienes obtienen **más de $680$ puntos**, ¿cuántos estudiantes clasifican?',
      options: [
        { id: 'A', text: '$20$' },
        { id: 'B', text: '$40$' },
        { id: 'C', text: '$60$' },
        { id: 'D', text: 'No se puede determinar' }
      ],
      correct: 'A',
      hint: 'Como $n = 80$ (múltiplo de $4$) y **todos son distintos**, sobre $Q_3$ hay exactamente el $25\\%$ de $80$.',
      answer: '$20$ estudiantes',
      steps: [
        '**Paso 1: Usar la condición «todos los puntajes son distintos».**\n$Q_3$ deja exactamente $25\\%$ ($80 \\cdot 0{,}25 = 20$ estudiantes) por encima de $680$.'
      ],
      demreTip: '**Estrategia DEMRE:** Fíjate en la palabra mágica **«distintos»**: sin ella la respuesta correcta sería «al menos $20$ (o no se puede determinar exacto)».\n\n**Análisis de distractores:**\n• **Opción B ($40$):** Corresponde al $50\\%$.\n• **Opción C ($60$):** Es el $75\\%$ bajo $Q_3$.\n• **Opción D:** No nota que se indicó «todos distintos» y $n = 80$.'
    },
    {
      id: 'g-prob4-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Un diagrama de cajón tiene $L_1 = 12$ (bigote izquierdo), $RIC = 28$ y $R = 55$. Si el valor mínimo es $\\text{Mín} = 20$, ¿cuál es el valor de **$Q_3$** y del bigote superior **$L_2$**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de descomposición del rango total R = L1 + RIC + L2">
        <rect width="430" height="96" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Tramos proporcionales: 12, 28, 15 (suma 55), ancho total 330 (x:50..380) -->
        <line x1="50" y1="44" x2="122" y2="44" stroke="#111111" stroke-width="1.8"/>
        <line x1="50" y1="33" x2="50" y2="55" stroke="#111111" stroke-width="2"/>
        <rect x="122" y="28" width="168" height="32" fill="#E0E0E0" stroke="#111111" stroke-width="1.6"/>
        <line x1="290" y1="44" x2="380" y2="44" stroke="#111111" stroke-width="1.8" stroke-dasharray="4 3"/>
        <line x1="380" y1="33" x2="380" y2="55" stroke="#111111" stroke-width="2"/>
        <!-- Llave rango total -->
        <line x1="50" y1="74" x2="380" y2="74" stroke="#111111" stroke-width="1.1"/>
        <line x1="50" y1="69" x2="50" y2="79" stroke="#111111" stroke-width="1.1"/>
        <line x1="380" y1="69" x2="380" y2="79" stroke="#111111" stroke-width="1.1"/>
        <g font-family="sans-serif" font-size="8.4" font-weight="700" text-anchor="middle" fill="#111111">
          <text x="50" y="22">Mín = 20</text>
          <text x="122" y="22">Q1 = ?</text>
          <text x="290" y="22">Q3 = ?</text>
          <text x="86" y="38">L1 = 12</text>
          <text x="206" y="47">RIC = 28</text>
          <text x="335" y="38">L2 = ?</text>
          <text x="215" y="88">Rango total R = 55</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$Q_3 = 60$; $L_2 = 15$' },
        { id: 'B', text: '$Q_3 = 60$; $L_2 = 27$' },
        { id: 'C', text: '$Q_3 = 48$; $L_2 = 15$' },
        { id: 'D', text: '$Q_3 = 75$; $L_2 = 15$' }
      ],
      correct: 'A',
      hint: '$Q_1 = 20 + 12 = 32$; $Q_3 = 32 + 28 = 60$; $L_2 = R - (L_1 + RIC) = 55 - 40$.',
      answer: '$Q_3 = 60$; $L_2 = 15$',
      steps: [
        '**Paso 1: Reconstruir $Q_1$ y $Q_3$.**\n• $Q_1 = \\text{Mín} + L_1 = 20 + 12 = 32$.\n• $Q_3 = Q_1 + RIC = 32 + 28 = 60$.',
        '**Paso 2: Despejar $L_2$ con $R = L_1 + RIC + L_2$.**\n$$L_2 = 55 - (12 + 28) = 15$$'
      ],
      demreTip: '**Estrategia DEMRE:** Verifica al final: $\\text{Máx} = 60 + 15 = 75$, y $75 - 20 = 55 = R$. Exacto.\n\n**Análisis de distractores:**\n• **Opción B ($L_2 = 27$):** Olvida restar $L_1 = 12$.\n• **Opción C ($Q_3 = 48$):** Suma $RIC$ a $\\text{Mín}$ en vez de a $Q_1$.\n• **Opción D ($Q_3 = 75$):** Entrega el valor máximo en lugar de $Q_3$.'
    },
    {
      id: 'g-prob4-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'En el siguiente diagrama de cajón no aparece bigote izquierdo ($\\text{Mín} = Q_1 = 10$), $Q_2 = 10$, $Q_3 = 18$ y $\\text{Máx} = 30$. Si el grupo tiene $n = 40$ datos, ¿cuál afirmación es **siempre verdadera**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 92" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de cajón sin bigote izquierdo con Mín=Q1=Me=10, Q3=18, Máx=30">
        <rect width="430" height="92" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="40" y1="68" x2="390" y2="68" stroke="#111111" stroke-width="1.2"/>
        <!-- escala 5 a 35: 11.67px por unidad -->
        <!-- 10->98, 18->192, 30->332 -->
        <rect x="98" y="24" width="94" height="30" fill="#DCDCDC" stroke="#111111" stroke-width="1.5"/>
        <line x1="98" y1="22" x2="98" y2="56" stroke="#111111" stroke-width="3.4"/>
        <line x1="192" y1="39" x2="332" y2="39" stroke="#111111" stroke-width="1.7"/>
        <line x1="332" y1="28" x2="332" y2="50" stroke="#111111" stroke-width="1.9"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" text-anchor="middle" fill="#111111">
          <text x="98" y="81">10</text><text x="192" y="81">18</text><text x="332" y="81">30</text>
          <text x="98" y="16">Mín=Q1=Me</text><text x="192" y="16">Q3</text><text x="332" y="16">Máx</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: 'Al menos $20$ datos son iguales a $10$.' },
        { id: 'B', text: 'Exactamente $10$ datos valen entre $18$ y $30$.' },
        { id: 'C', text: 'El promedio es $10$.' },
        { id: 'D', text: 'No hay ningún dato igual a $15$.' }
      ],
      correct: 'A',
      hint: 'Como $\\text{Mín} = 10$ y $Q_2 = 10$, **todos** los datos de la mitad inferior ($50\\%$ de $40 = 20$) deben valer $10$.',
      answer: 'Al menos $20$ datos son iguales a $10$.',
      steps: [
        '**Paso 1: Usar $\\text{Mín} = Q_2 = 10$ en datos ordenados.**\nPara todo $i \\le 20$, $10 = \\text{Mín} \\le x_{(i)} \\le Q_2 = 10 \\implies x_{(i)} = 10$.',
        '**Paso 2: Concluir.**\nAl menos **$20$ datos** ($50\\%$ de $40$) valen exactamente $10$.'
      ],
      demreTip: '**Estrategia DEMRE:** Un borde grueso sin bigote donde coinciden $\\text{Mín} = Q_1 = Me$ obliga a que la mitad completa de la muestra repita ese valor mínimo.\n\n**Análisis de distractores:**\n• **Opción B:** Puede haber empates en $18$ o $30$.\n• **Opción C:** Los valores entre $18$ y $30$ elevan el promedio sobre $10$.\n• **Opción D:** Entre $10$ y $18$ perfectamente puede haber un $15$.'
    },
    {
      id: 'g-prob4-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Para dos grupos de igual tamaño ($n_A = n_B = 20$), el grupo A tiene diagrama $\\{2, 4, 6, 8, 10\\}$ y el grupo B tiene $\\{5, 6, 7, 8, 9\\}$. ¿Cuál afirmación es **falsa**?',
      options: [
        { id: 'A', text: 'El grupo B es más homogéneo que el grupo A.' },
        { id: 'B', text: 'Ambos grupos tienen el mismo tercer cuartil $Q_3 = 8$.' },
        { id: 'C', text: 'Ambos grupos tienen exactamente la misma distribución de datos.' },
        { id: 'D', text: 'El rango total de A duplica al rango total de B.' }
      ],
      correct: 'C',
      hint: 'Revisa $R_A = 8$ vs. $R_B = 4$ y $RIC_A = 4$ vs. $RIC_B = 2$.',
      answer: 'Ambos grupos tienen exactamente la misma distribución (FALSO).',
      steps: [
        '**Paso 1: Evaluar A, B y D (verdaderas).**\n• $RIC_B = 2 < 4 = RIC_A$ y $R_B = 4 < 8 = R_A$ → B más homogéneo (A verdadera).\n• $Q_3(A) = Q_3(B) = 8$ (B verdadera).\n• $R_A = 8 = 2 \\cdot 4 = 2 R_B$ (D verdadera).',
        '**Paso 2: Identificar la falsa.**\nAunque comparten $Me$ y $Q_3$, sus dispersiones y extremos son completamente distintos (**C es falsa**).'
      ],
      demreTip: '**Estrategia DEMRE:** Incluso cuando dos grupos tienen los **mismos 5 números**, tampoco garantiza que tengan exactamente los mismos datos individuales.\n\n**Análisis de distractores:**\n• **Opciones A, B y D:** Todas se verifican por resta/lectura directa.'
    },
    {
      id: 'g-prob4-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'A cada puntaje de un grupo cuyo diagrama de cajón es $\\{300, 450, 520, 610, 750\\}$ se le suma una bonificación fija de $40$ puntos. ¿Cuál afirmación describe correctamente el **nuevo diagrama de cajón**?',
      options: [
        { id: 'A', text: 'Se traslada $40$ unidades a la derecha y su forma (anchos y bigotes) no cambia.' },
        { id: 'B', text: 'El $RIC$ aumenta en $40$ puntos.' },
        { id: 'C', text: 'Solo la mediana sube $40$ puntos.' },
        { id: 'D', text: 'El rango total aumenta en $40$ puntos.' }
      ],
      correct: 'A',
      hint: 'Sumar $+40$ mueve los 5 números en $+40$; en toda resta ($Q_3 - Q_1$, $\\text{Máx} - \\text{Mín}$) el $+40$ se cancela.',
      answer: 'Se traslada $40$ unidades a la derecha sin cambiar su forma.',
      steps: [
        '**Paso 1: Obtener los nuevos 5 números.**\n$\\{340, 490, 560, 650, 790\\}$.',
        '**Paso 2: Verificar longitudes.**\n• $RIC\' = 650 - 490 = 160 = RIC$.\n• $R\' = 790 - 340 = 450 = R$.\nLa forma geométrica permanece idéntica.'
      ],
      demreTip: '**Estrategia DEMRE:** Sumar/restar una constante traslada rígidamente el diagrama (como mover un dibujo sin estirarlo).\n\n**Análisis de distractores:**\n• **Opciones B y D:** Suman $+40$ a medidas de dispersión.\n• **Opción C:** Ignora que los otros 4 números también suben $+40$.'
    },
    {
      id: 'g-prob4-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un curso de $20$ estudiantes tiene un diagrama de cajón donde $\\text{Mín} = 2$, $Q_1 = 4$, $Q_2 = 5$, $Q_3 = 6$ y $\\text{Máx} = 7$. Si el profesor cambia la nota más baja ($2$) por un **$1$** y la más alta ($7$) por un **$6{,}8$**, ¿qué le ocurre al **$RIC$** y al **rango total $R$**?',
      options: [
        { id: 'A', text: '$RIC$ no cambia; $R$ aumenta de $5$ a $5{,}8$.' },
        { id: 'B', text: '$RIC$ disminuye; $R$ no cambia.' },
        { id: 'C', text: 'Ambos aumentan.' },
        { id: 'D', text: '$RIC$ no cambia; $R$ disminuye a $4{,}8$.' }
      ],
      correct: 'A',
      hint: 'Los extremos cambiados siguen siendo el mínimo ($1 < 4$) y el máximo ($6{,}8 > 6$), así que las posiciones de $Q_1$ y $Q_3$ no se mueven.',
      answer: '$RIC$ no cambia; $R$ sube de $5$ a $5{,}8$.',
      steps: [
        '**Paso 1: Evaluar $Q_1, Q_2, Q_3$ ($n = 20$).**\nUsan las posiciones $(5,6)$, $(10,11)$ y $(15,16)$, que no son tocadas por $x_{(1)}$ ni $x_{(20)}$. Por ello, **$RIC$ sigue siendo $2$**.',
        '**Paso 2: Recalcular el rango total.**\n• Antes: $R = 7 - 2 = 5$.\n• Después: $R\' = 6{,}8 - 1 = 5{,}8$ (aumenta en $0{,}8$).'
      ],
      demreTip: '**Estrategia DEMRE:** Solo los bigotes se mueven cuando modificas $\\text{Mín}$ o $\\text{Máx}$ (mientras no crucen a $Q_1$ o $Q_3$).\n\n**Análisis de distractores:**\n• **Opción B:** Invierte qué medida es robusta.\n• **Opción C:** Cree que $RIC$ cambia al mover extremos.\n• **Opción D:** Error aritmético en $6{,}8 - 1$.'
    }
  ]
};

export default CAJON_CHAPTER;
