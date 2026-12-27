/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo I: Números
 * Capítulo 03: Porcentajes
 */

const EQUIVALENCIA_PCT_SVG = `
<svg viewBox="0 0 760 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Barra visual de equivalencias entre porcentaje, fracción y decimal">
  <rect x="0" y="0" width="760" height="155" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="24" y="26" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">PUENTE VISUAL · PORCENTAJE = FRACCIÓN = DECIMAL (SOBRE EL 100%)</text>

  <!-- Barra de 100% dividida en 4 cuartos (x=40..720, ancho=680, cada 25%=170) -->
  <rect x="40" y="48" width="170" height="44" rx="6" fill="#16382C"/>
  <rect x="212" y="48" width="168" height="44" rx="6" fill="#1F5140"/>
  <rect x="382" y="48" width="168" height="44" rx="6" fill="#A67C37"/>
  <rect x="552" y="48" width="168" height="44" rx="6" fill="#EAE2D3" stroke="#CFC4AF" stroke-width="1"/>

  <g font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" text-anchor="middle">
    <text x="125" y="75" fill="#FFFDF9">25%</text>
    <text x="296" y="75" fill="#FFFDF9">25%</text>
    <text x="466" y="75" fill="#FFFDF9">25%</text>
    <text x="636" y="75" fill="#787066">25%</text>
  </g>

  <!-- Llave de 75% -->
  <path d="M 40 100 L 40 109 L 550 109 L 550 100" fill="none" stroke="#16382C" stroke-width="1.8"/>
  <rect x="195" y="114" width="200" height="24" rx="12" fill="#E8F2EE" stroke="#16382C" stroke-width="1.2"/>
  <text x="295" y="130" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#16382C">75% = 3/4 = 0,75</text>

  <!-- Etiqueta restante 25% -->
  <rect x="562" y="114" width="148" height="24" rx="12" fill="#F7E9EC" stroke="#7D2638" stroke-width="1"/>
  <text x="636" y="130" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#7D2638">25% = 1/4 = 0,25</text>
</svg>`;

const SUCESIVOS_SVG = `
<svg viewBox="0 0 760 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Demostración visual de por qué +20% seguido de -20% equivale a -4%">
  <rect x="0" y="0" width="760" height="132" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="24" y="25" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#7D2638" letter-spacing="0.06em">PARADOJA CLÁSICA PAES · SUBIR 20% Y BAJAR 20% NO REGRESA AL 100%</text>

  <!-- Paso 1 -->
  <rect x="40" y="48" width="170" height="58" rx="10" fill="#E8F2EE" stroke="#16382C" stroke-width="1.8"/>
  <text x="125" y="70" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#16382C">Valor inicial</text>
  <text x="125" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#16382C">100</text>

  <!-- Flecha +20% -->
  <line x1="216" y1="77" x2="288" y2="77" stroke="#16382C" stroke-width="2"/>
  <polygon points="292,77 282,72 282,82" fill="#16382C"/>
  <text x="252" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#16382C">× 1,20</text>
  <text x="252" y="96" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#16382C">(+20%)</text>

  <!-- Paso 2 -->
  <rect x="296" y="48" width="170" height="58" rx="10" fill="#F7EFE0" stroke="#A67C37" stroke-width="1.8"/>
  <text x="381" y="70" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#8C6528">Nuevo valor base</text>
  <text x="381" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#8C6528">120</text>

  <!-- Flecha -20% -->
  <line x1="472" y1="77" x2="544" y2="77" stroke="#7D2638" stroke-width="2"/>
  <polygon points="548,77 538,72 538,82" fill="#7D2638"/>
  <text x="508" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#7D2638">× 0,80</text>
  <text x="508" y="96" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#7D2638">(-20% de 120 = -24)</text>

  <!-- Paso 3 -->
  <rect x="552" y="48" width="170" height="58" rx="10" fill="#F7E9EC" stroke="#7D2638" stroke-width="1.8"/>
  <text x="637" y="70" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#7D2638">Valor final (-4%)</text>
  <text x="637" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#7D2638">96</text>
</svg>`;

const PORCENTAJE_CHAPTER = {
  id: 'm1-num-porcentaje',
  axisId: 'm1-numeros',
  chapterNum: '03',
  volumeTitle: 'Tomo I · Eje de Números',
  unit: 'Porcentaje',
  title: 'Porcentajes',
  symbol: '%',
  subtitle: 'Equivalencias rápidas, factores multiplicativos, variación porcentual, aumentos/descuentos sucesivos, IVA e interés simple.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '45–60 min',
  demreWeight: 'El tema más preguntado de Números (5–9 ítems en M1)',
  symbology: [
    { symbol: '$p\\%$', reading: '$p$ por ciento', meaning: 'Razón de $p$ partes por cada $100$: equivale a $\\frac{p}{100} = 0{,}01\\cdot p$.' },
    { symbol: '$V_i \\; / \\; V_f$', reading: 'Valor inicial / valor final', meaning: 'Cantidad de referencia (antes del cambio) y cantidad resultante (después del cambio).' },
    { symbol: '$\\Delta\\%$', reading: 'Delta porcentaje (variación porcentual)', meaning: 'Cambio relativo respecto al valor inicial: $\\frac{V_f - V_i}{V_i} \\cdot 100\\%$.' },
    { symbol: '$f = 1 \\pm \\frac{p}{100}$', reading: 'Factor multiplicativo', meaning: 'Número por el cual multiplicas para aplicar un aumento ($+$) o descuento ($-$) en un paso.' },
    { symbol: '$P_{\\text{neto}} \\; / \\; P_{\\text{bruto}}$', reading: 'Precio neto / precio bruto', meaning: 'Valor sin impuesto ($100\\%$) y valor con IVA incluido ($119\\%$ en Chile).' },
    { symbol: '$\\text{IVA}\\,(19\\%)$', reading: 'Impuesto al Valor Agregado', meaning: 'Recargo legal chileno del $19\\%$ aplicado siempre sobre el precio neto.' },
    { symbol: '$\\alpha^\\circ$', reading: 'Ángulo central en grados', meaning: 'Porción de un gráfico circular: $360^\\circ$ equivale al $100\\%$ ($1\\% = 3{,}6^\\circ$).' },
    { symbol: '$C,\\, r,\\, t$', reading: 'Capital, tasa y tiempo', meaning: 'Variables de interés simple ($r$ en decimal y en la misma unidad temporal que $t$).' },
    { symbol: '$I,\\, M$', reading: 'Interés ganado y monto final', meaning: 'En interés simple, $I = C\\cdot r\\cdot t$ y $M = C + I$.' }
  ],
  objectives: [
    'Convertir instantáneamente entre **porcentaje, fracción irreductible y decimal** usando la tabla de equivalencias PAES.',
    'Resolver los **3 problemas fundamentales** de porcentaje y aplicar cálculo mental por descomposición ($10\\%, 5\\%, 1\\%$).',
    'Dominar los **factores multiplicativos** para calcular aumentos, descuentos y recuperar valores originales en un solo paso.',
    'Aplicar la fórmula de **variación porcentual** y calcular el efecto neto de **variaciones sucesivas** sin sumar porcentajes erróneamente.',
    'Modelar situaciones reales frecuentes del DEMRE: **IVA del 19%**, promociones, gráficos circulares, porcentajes del resto e interés simple.'
  ],
  sections: [
    {
      id: 'sec-3-1',
      num: '3.1',
      title: 'Concepto de porcentaje y tabla maestra de equivalencias',
      summary: 'El porcentaje como razón sobre 100 y los 12 atajos numéricos que te ahorran más de 10 minutos en la prueba.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Un **porcentaje** es simplemente una fracción especial cuyo denominador es $100$. Decir «el $25\\%$» significa literalmente «$25$ partes de cada $100$». Por ser el tema **con mayor presencia en el eje de Números M1**, dominar sus equivalencias es la inversión más rentable de todo tu estudio.'
        },
        {
          type: 'definition',
          label: 'Definición 3.1 · Equivalencia triple',
          text: 'Para todo número real $p$:\n$$p\\% = \\frac{p}{100} = 0{,}01 \\cdot p$$\nAsí, calcular el $p\\%$ de una cantidad $N$ equivale a multiplicar: $p\\% \\text{ de } N = \\frac{p}{100} \\cdot N$.'
        },
        {
          type: 'svg',
          caption: 'Figura 3.1 — Representación proporcional del 100% dividido en cuartos: todo porcentaje tiene su gemelo en fracción y decimal.',
          markup: EQUIVALENCIA_PCT_SVG
        },
        {
          type: 'table',
          caption: 'Tabla 3.1 — Las 12 equivalencias rápidas esenciales para la PAES M1',
          headers: ['Porcentaje', 'Fracción irreductible', 'Decimal', 'Atajo mental'],
          rows: [
            ['$5\\%$', '$\\frac{1}{20}$', '$0{,}05$', 'Mitad del $10\\%$'],
            ['$10\\%$', '$\\frac{1}{10}$', '$0{,}1$', 'Correr coma 1 lugar a la izquierda'],
            ['$12{,}5\\%$', '$\\frac{1}{8}$', '$0{,}125$', 'Dividir por $8$ (mitad 3 veces)'],
            ['$20\\%$', '$\\frac{1}{5}$', '$0{,}2$', 'Dividir por $5$'],
            ['$25\\%$', '$\\frac{1}{4}$', '$0{,}25$', 'Dividir por $4$ (mitad de la mitad)'],
            ['$33{,}\\overline{3}\\%$', '$\\frac{1}{3}$', '$0{,}\\overline{3}$', 'Dividir por $3$'],
            ['$40\\%$', '$\\frac{2}{5}$', '$0{,}4$', 'Doble del $20\\%$'],
            ['$50\\%$', '$\\frac{1}{2}$', '$0{,}5$', 'La mitad exacta'],
            ['$60\\%$', '$\\frac{3}{5}$', '$0{,}6$', 'Triple del $20\\%$'],
            ['$75\\%$', '$\\frac{3}{4}$', '$0{,}75$', 'Tres cuartos del total'],
            ['$80\\%$', '$\\frac{4}{5}$', '$0{,}8$', 'Quitar $20\\%$ al total'],
            ['$100\\%$', '$1$', '$1{,}0$', 'El total completo']
          ]
        }
      ]
    },
    {
      id: 'sec-3-2',
      num: '3.2',
      title: 'Los 3 problemas fundamentales y cálculo mental rápido',
      summary: 'Hallar la parte, el porcentaje o el total (100%), y la sorprendente propiedad conmutativa.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Toda pregunta elemental de porcentaje involucra tres piezas: el **total** ($N$, que representa el $100\\%$), el **porcentaje** ($p\\%$) y la **parte** ($P$). Dependiendo de cuál sea la incógnita, tenemos tres casos directos:'
        },
        {
          type: 'table',
          caption: 'Tabla 3.2 — Los 3 casos base de porcentaje',
          headers: ['Incógnita', 'Pregunta típica', 'Fórmula directa', 'Ejemplo resuelto'],
          rows: [
            ['**La parte ($P$)**', '¿Cuánto es el $p\\%$ de $N$?', '$P = \\frac{p}{100} \\cdot N$', '$15\\%$ de $240 = 0{,}15\\cdot 240 = 36$'],
            ['**El porcentaje ($p$)**', '¿Qué $\\%$ es $P$ de $N$?', '$p\\% = \\frac{P}{N} \\cdot 100\\%$', '$18$ de $72 = \\frac{18}{72}\\cdot 100\\% = 25\\%$'],
            ['**El total ($N$)**', 'Si $P$ es el $p\\%$, ¿cuál es el $100\\%$?', '$N = \\frac{P \\cdot 100}{p}$', '$60$ es el $20\\% \\Rightarrow N = \\frac{60}{0{,}2} = 300$']
          ]
        },
        {
          type: 'property',
          label: 'Descomposición mental y propiedad conmutativa',
          text: '• **Descomposición ($10\\%, 5\\%, 1\\%$):** para calcular el $35\\%$ de $420$, suma $3 \\cdot (10\\%) + 5\\% = 3(42) + 21 = 126 + 21 = 147$.\n• **Porcentaje conmutativo (truco ninja PAES):** para cualesquiera $a, b$:\n$$a\\% \\text{ de } b = \\frac{a \\cdot b}{100} = b\\% \\text{ de } a$$\nPor ejemplo: ¿cuánto es el $16\\%$ de $50$? ¡Dale vuelta! Es igual al **$50\\%$ de $16$**, o sea **$8$**.'
        },
        {
          type: 'strategy',
          label: 'Atajo con «porcentaje de un porcentaje»',
          text: 'Para calcular el $a\\%$ del $b\\%$ de $N$, multiplica las tres expresiones en forma de fracción o decimal:\n$$\\frac{a}{100} \\cdot \\frac{b}{100} \\cdot N$$\nEj.: el $20\\%$ del $30\\%$ de $500 = 0{,}2 \\cdot 0{,}3 \\cdot 500 = 0{,}06 \\cdot 500 = 30$ (equivale al $6\\%$ de $500$).'
        }
      ]
    },
    {
      id: 'sec-3-3',
      num: '3.3',
      title: 'Factores multiplicativos y traducción verbal exacta',
      summary: 'La técnica más rápida de la PAES para aplicar aumentos y descuentos en una sola multiplicación.',
      blocks: [
        {
          type: 'paragraph',
          text: 'En lugar de calcular el descuento y luego restar en dos pasos, utiliza un **factor multiplicativo**. Esto acelera tus cálculos, reduce errores y te prepara automáticamente para aumentos sucesivos, IVA e interés compuesto.'
        },
        {
          type: 'formula',
          label: 'Fórmulas maestras de aumento y descuento',
          text: '$$\\text{Aumento en } p\\%: \\quad V_f = V_i \\cdot \\left(1 + \\frac{p}{100}\\right) \\qquad | \\qquad \\text{Descuento en } p\\%: \\quad V_f = V_i \\cdot \\left(1 - \\frac{p}{100}\\right)$$'
        },
        {
          type: 'table',
          caption: 'Tabla 3.3 — Lectura verbal exacta (¡no confundir «en» con «al/a un»!)',
          headers: ['Frase del enunciado PAES', 'Significado real', 'Factor multiplicativo'],
          rows: [
            ['«Aumenta **en** un $25\\%$»', 'Al $100\\%$ se le suma $25\\%$ $\\to$ queda en $125\\%$', '$\\times 1{,}25$'],
            ['«Aumenta **al** $125\\%$»', 'El valor final **es** el $125\\%$ del inicial', '$\\times 1{,}25$'],
            ['«Se duplica / sube en $100\\%$»', 'Al $100\\%$ se le suma $100\\%$ $\\to 200\\%$', '$\\times 2$'],
            ['«Se rebaja / descuenta **en** un $30\\%$»', 'Al $100\\%$ se le resta $30\\%$ $\\to$ se paga el $70\\%$', '$\\times 0{,}70$'],
            ['«Se paga solo el $30\\%$»', 'Equivale a un descuento del $70\\%$', '$\\times 0{,}30$'],
            ['«Aumenta **en** un $0{,}5\\%$»', 'Al $100\\%$ se le suma $0{,}5\\%$ $\\to 100{,}5\\%$', '$\\times 1{,}005$']
          ]
        }
      ]
    },
    {
      id: 'sec-3-4',
      num: '3.4',
      title: 'Variación porcentual y recuperación del valor original',
      summary: 'Cómo medir cuánto subió o bajó un precio y cómo «deshacer» un porcentaje dividiendo por el factor.',
      blocks: [
        {
          type: 'definition',
          label: 'Definición 3.2 · Variación porcentual (Δ%)',
          text: 'Cuando una cantidad cambia desde un **valor inicial** $V_i > 0$ hasta un **valor final** $V_f$, la variación porcentual es:\n$$\\Delta\\% = \\frac{V_f - V_i}{V_i} \\cdot 100\\% = \\left(\\frac{V_f}{V_i} - 1\\right) \\cdot 100\\%$$\n**Regla de oro:** el denominador **SIEMPRE es el valor inicial** (el punto de referencia o «respecto de…»). Si $\\Delta\\% > 0$, hubo un aumento; si $\\Delta\\% < 0$, hubo una disminución.'
        },
        {
          type: 'property',
          label: 'Invertir un aumento o descuento (recuperar el valor original)',
          text: 'Si tras un cambio conoces el **valor final** $V_f$ y quieres volver al **original** $V_i$, **despeja dividiendo por el factor** (jamás restes o sumes el mismo porcentaje al valor final):\n• Si hubo un **aumento del $p\\%$**: $V_i = \\dfrac{V_f}{1 + \\frac{p}{100}}$.\n• Si hubo un **descuento del $p\\%$**: $V_i = \\dfrac{V_f}{1 - \\frac{p}{100}}$.\nEj.: Una polera con **$20\\%$ de descuento** cuesta \\$16.000. Entonces $\\$16.000$ es el $80\\%$: $P_{\\text{original}} = \\frac{16.000}{0{,}8} = \\$20.000$. *(No es $16.000 \\cdot 1{,}2 = 19.200$.)*'
        }
      ]
    },
    {
      id: 'sec-3-5',
      num: '3.5',
      title: 'Aumentos y descuentos sucesivos',
      summary: 'Composición de factores multiplicativos, porcentaje equivalente único y demostración visual.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Un error sumamente común es sumar o restar porcentajes consecutivos (creer que dos descuentos de $20\\%$ equivalen a uno de $40\\%$, o que subir $20\\%$ y bajar $20\\%$ deja el precio igual). En matemática, cada porcentaje sucesivo se calcula **sobre el nuevo valor acumulado**.'
        },
        {
          type: 'svg',
          caption: 'Figura 3.2 — Ejemplo sobre base 100: al bajar un 20% sobre 120 se pierde 24 (no 20), terminando en 96 (-4%).',
          markup: SUCESIVOS_SVG
        },
        {
          type: 'formula',
          label: 'Fórmula general de variaciones sucesivas',
          text: '$$V_f = V_i \\cdot f_1 \\cdot f_2 \\cdots f_k \\qquad \\text{y} \\qquad \\Delta\\%_{\\text{total}} = (f_1 \\cdot f_2 \\cdots f_k - 1) \\cdot 100\\%$$'
        },
        {
          type: 'property',
          label: 'Propiedad conmutativa de los descuentos/aumentos sucesivos',
          text: 'Como la multiplicación es conmutativa ($f_1 \\cdot f_2 = f_2 \\cdot f_1$), **el orden no altera el resultado final**. Aplicar un descuento del $30\\%$ y luego un recargo del $10\\%$ produce exactamente el mismo precio final que aplicar primero el recargo del $10\\%$ y luego el descuento del $30\\%$ ($0{,}7 \\cdot 1{,}1 = 1{,}1 \\cdot 0{,}7 = 0{,}77$, es decir, un $-23\\%$ neto).'
        }
      ]
    },
    {
      id: 'sec-3-6',
      num: '3.6',
      title: 'Aplicaciones PAES: IVA (19%), gráficos e interés simple',
      summary: 'Contextos reales que aparecen año tras año en la prueba oficial DEMRE M1.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 3.4 — Modelos aplicados de alta frecuencia en PAES M1',
          headers: ['Contexto real', 'Fórmula / Relación exacta', 'Advertencia clave'],
          rows: [
            ['**IVA en Chile (19%)**', '$P_{\\text{bruto}} = 1{,}19 \\cdot P_{\\text{neto}}$ · $P_{\\text{neto}} = \\frac{P_{\\text{bruto}}}{1{,}19}$', 'El $19\\%$ se calcula sobre el **neto**, no sobre el bruto'],
            ['**Gráfico circular**', '$\\text{Ángulo} = \\frac{p}{100} \\cdot 360^\\circ = 3{,}6^\\circ \\cdot p$', 'El círculo completo ($360^\\circ$) equivale al $100\\%$'],
            ['**Interés simple**', '$M = C \\cdot (1 + r \\cdot t)$, con $r$ en decimal', 'Tasa $r$ y tiempo $t$ deben estar en la **misma unidad**'],
            ['**Porcentaje del resto**', 'Multiplica las fracciones porcentuales que quedan', '«$40\\%$ no vota; del resto, $60\\%$ aprueba» $\\Rightarrow 0{,}6 \\cdot 0{,}6 = 36\\%$']
          ]
        },
        {
          type: 'strategy',
          label: 'Truco maestro para preguntas sin valor inicial',
          text: 'Si un enunciado porcentual **no entrega ninguna cifra monetaria o cantidad absoluta** (ej. «si el lado de un cuadrado aumenta en $20\\%$, ¿en qué porcentaje aumenta su área?»), ¡asigna tú mismo un valor cómodo como **$10$ o $100$**! El resultado porcentual es completamente independiente de la base elegida.\nEj.: Lado $10 \\to$ área $100$. Nuevo lado $12 \\to$ nueva área $144$. Aumento: $\\mathbf{+44\\%}$.'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'ex-3-1',
      code: 'Ejemplo 3.1',
      title: 'Dos descuentos sucesivos equivalentes',
      difficulty: 'Básico',
      statement: 'Una tienda ofrece un $30\\%$ de descuento en vestuario y, adicionalmente, un $20\\%$ de descuento por pagar con la tarjeta de la tienda. Si una chaqueta cuesta inicialmente \\$50.000:\na) ¿Cuál es el precio final que paga el cliente?\nb) ¿A qué único porcentaje de descuento equivalen ambos descuentos sucesivos?',
      steps: [
        '**Paso 1: Identificar ambos factores multiplicativos.**\n• Descuento del $30\\% \\Rightarrow f_1 = 1 - 0{,}30 = 0{,}70$.\n• Descuento adicional del $20\\% \\Rightarrow f_2 = 1 - 0{,}20 = 0{,}80$.',
        '**Paso 2: Componer los factores (multiplicar).**\n$$f_{\\text{eq}} = 0{,}70 \\cdot 0{,}80 = 0{,}56$$\nEsto significa que el cliente termina pagando el **$56\\%$** del precio original.',
        '**Paso 3: Calcular el precio final.**\n$$P_f = 50.000 \\cdot 0{,}56 = \\$28.000$$',
        '**Paso 4: Hallar el descuento único equivalente.**\n$100\\% - 56\\% = 44\\%$. *(¡Observa que NO es $30\\% + 20\\% = 50\\%$!)*'
      ],
      answer: 'a) \\$28.000 · b) Equivale a un descuento único del $44\\%$.',
      takeaway: 'Multiplica siempre los factores que **quedan por pagar** ($0{,}70 \\cdot 0{,}80 = 0{,}56$), luego réstalo de $1$ para hallar el descuento equivalente.'
    },
    {
      id: 'ex-3-2',
      code: 'Ejemplo 3.2',
      title: 'Recuperar el precio neto desde un precio con IVA incluido',
      difficulty: 'Intermedio',
      statement: 'Una factura muestra un total a pagar de \\$238.000 con IVA ($19\\%$) ya incluido. ¿Cuál era el precio neto del producto y cuánto dinero corresponde exactamente al impuesto?',
      steps: [
        '**Paso 1: Traducir el precio bruto en función del neto.**\nEl precio con IVA incluido equivale al $100\\% + 19\\% = 119\\%$ del valor neto:\n$$1{,}19 \\cdot P_{\\text{neto}} = 238.000$$',
        '**Paso 2: Despejar el precio neto dividiendo por $1{,}19$.**\n$$P_{\\text{neto}} = \\frac{238.000}{1{,}19} = \\frac{23.800.000}{119} = \\$200.000$$',
        '**Paso 3: Calcular el monto exacto de IVA.**\n$$\\text{IVA} = 238.000 - 200.000 = \\$38.000$$\nVerificación: $19\\%$ de $200.000 = 0{,}19 \\cdot 200.000 = \\$38.000$. ✓'
      ],
      answer: 'Precio neto: \\$200.000 · IVA: \\$38.000.',
      takeaway: 'Jamás calcules el $19\\%$ de \\$238.000 para restarlo: eso daría \\$45.220, que es un error clásico. Para quitar el IVA siempre se **divide por $1{,}19$**.'
    },
    {
      id: 'ex-3-3',
      code: 'Ejemplo 3.3',
      title: 'Variación porcentual en una magnitud geométrica (base 100)',
      difficulty: 'Intermedio',
      statement: 'Si el largo de un rectángulo aumenta en un $25\\%$ y su ancho disminuye en un $20\\%$, ¿en qué porcentaje varía su área?',
      steps: [
        '**Paso 1: Asignar valores iniciales cómodos.**\nSupongamos largo $L_i = 10$ y ancho $A_i = 10$.\nÁrea inicial: $S_i = 10 \\cdot 10 = 100$.',
        '**Paso 2: Aplicar los factores multiplicativos.**\n• Nuevo largo ($+25\\%$): $L_f = 10 \\cdot 1{,}25 = 12{,}5$.\n• Nuevo ancho ($-20\\%$): $A_f = 10 \\cdot 0{,}80 = 8$.',
        '**Paso 3: Calcular el área final.**\n$$S_f = 12{,}5 \\cdot 8 = 100$$',
        '**Paso 4: Comparar con el área inicial (o multiplicar factores directamente).**\nComprobación algebraica: $f_L \\cdot f_A = 1{,}25 \\cdot 0{,}80 = \\frac{5}{4} \\cdot \\frac{4}{5} = 1 \\implies \\Delta\\% = 0\\%$.'
      ],
      answer: 'El área **no varía** ($0\\%$ de variación).',
      takeaway: 'Aumentar $25\\%$ ($\\times \\frac{5}{4}$) y disminuir $20\\%$ ($\\times \\frac{4}{5}$) son operaciones inversas exactas.'
    },
    {
      id: 'ex-3-4',
      code: 'Ejemplo 3.4',
      title: 'Porcentaje sobre el resto y lectura de encuestas',
      difficulty: 'Tipo PAES',
      statement: 'En una municipalidad encuestaron a $2.000$ vecinos. El $35\\%$ respondió no tener opinión. De los vecinos que **sí opinaron**, el $60\\%$ se declaró favorable al proyecto y el resto en contra. ¿Cuántos vecinos votaron en contra y qué porcentaje del **total de encuestados** representan?',
      steps: [
        '**Paso 1: Hallar el porcentaje que sí opinó.**\n$100\\% - 35\\% = 65\\%$ del total.',
        '**Paso 2: Hallar el porcentaje que votó en contra dentro de los que opinaron.**\n$100\\% - 60\\% = 40\\%$ **de los que opinaron**.',
        '**Paso 3: Componer ambos porcentajes sobre el total.**\n$$0{,}40 \\cdot 0{,}65 = 0{,}26 = 26\\% \\text{ del total}$$',
        '**Paso 4: Calcular la cantidad exacta de vecinos.**\n$$26\\% \\text{ de } 2.000 = 0{,}26 \\cdot 2.000 = 520\\text{ vecinos}$$'
      ],
      answer: '$520$ vecinos, equivalentes al $26\\%$ del total.',
      takeaway: 'En encuestas encadenadas, distingue siempre si te preguntan el porcentaje **respecto de quienes respondieron** ($40\\%$) o **respecto del total** ($26\\%$).'
    },
    {
      id: 'ex-3-5',
      code: 'Ejemplo 3.5',
      title: 'Interés simple con conversión de unidades de tiempo',
      difficulty: 'Intermedio',
      statement: 'Se deposita un capital inicial de \\$400.000 en una cuenta con interés simple de $1{,}5\\%$ **mensual** durante $1$ año y medio. ¿Cuál será el interés ganado y el monto final acumulado?',
      steps: [
        '**Paso 1: Igualar unidades de tiempo (tasa mensual $\\to$ tiempo en meses).**\n$1$ año y medio $= 18$ meses.',
        '**Paso 2: Aplicar la fórmula de interés ganado $I = C \\cdot r \\cdot t$.**\nAquí $r = 1{,}5\\% = 0{,}015$:\n$$I = 400.000 \\cdot 0{,}015 \\cdot 18 = 6.000 \\cdot 18 = \\$108.000$$',
        '**Paso 3: Calcular el monto final.**\n$$M = C + I = 400.000 + 108.000 = \\$508.000$$',
        '**Paso 4: Verificación con la fórmula compacta.**\n$M = 400.000(1 + 0{,}015 \\cdot 18) = 400.000 \\cdot 1{,}27 = \\$508.000$. ✓'
      ],
      answer: 'Interés ganado: \\$108.000 · Monto final: \\$508.000.',
      takeaway: 'En interés simple, **siempre** convierte el tiempo a la misma unidad en que esté expresada la tasa de interés (o viceversa).'
    }
  ],
  demreQuestionIds: ['M1-2026-11', 'M1-2026-14', 'M1-2026-15', 'M1-2027-15'],
  traps: [
    {
      title: 'Sumar descuentos o variaciones sucesivas',
      wrong: 'Dos descuentos de $20\\%$ = descuento de $40\\%$',
      right: '$0{,}8 \\cdot 0{,}8 = 0{,}64 \\Rightarrow$ descuento de $36\\%$',
      explanation: 'Cada nuevo porcentaje se calcula sobre el valor ya modificado, nunca sobre el original.'
    },
    {
      title: 'Descontar el mismo porcentaje para «volver atrás»',
      wrong: 'Sube $25\\%$ y para volver al inicio debe bajar $25\\%$',
      right: '$1 / 1{,}25 = 0{,}80 \\Rightarrow$ debe bajar $20\\%$',
      explanation: 'Para revertir un aumento o descuento hay que dividir por su factor multiplicativo.'
    },
    {
      title: 'Calcular el 19% sobre el precio con IVA incluido',
      wrong: 'Si bruto = \\$119.000, IVA = $0{,}19 \\cdot 119.000$',
      right: 'Neto = $119.000 / 1{,}19 = \\$100.000$; IVA = \\$19.000',
      explanation: 'El IVA se aplica sobre el precio neto ($100\\%$), conformando un bruto igual al $119\\%$.'
    },
    {
      title: 'Dividir por el valor final en la variación porcentual',
      wrong: 'De $80$ a $100$ subió $\\frac{20}{100} = 20\\%$',
      right: 'De $80$ a $100$ subió $\\frac{100-80}{80} = 25\\%$',
      explanation: 'La variación porcentual siempre toma como denominador el **valor inicial** ($80$).'
    }
  ],
  formulas: [
    {
      groupTitle: 'Definición y cálculos fundamentales',
      items: [
        { name: 'Definición de porcentaje', expr: '$p\\% = \\dfrac{p}{100}$', note: 'Razón de base $100$' },
        { name: 'Porcentaje de $N$', expr: '$P = \\dfrac{p}{100} \\cdot N$', note: 'Puente directo' },
        { name: 'Qué $\\%$ es $P$ de $N$', expr: '$p\\% = \\dfrac{P}{N} \\cdot 100\\%$', note: 'Base = $N$ (el todo)' },
        { name: 'Hallar el $100\\%$', expr: '$N = \\dfrac{P \\cdot 100}{p}$', note: 'Conocida la parte $P$' },
        { name: 'Conmutatividad', expr: '$a\\%\\text{ de }b = b\\%\\text{ de }a$', note: 'Ej.: $18\\%$ de $50 = 9$' }
      ]
    },
    {
      groupTitle: 'Equivalencias rápidas PAES',
      items: [
        { name: '$1\\%$, $5\\%$ y $10\\%$', expr: '$\\frac{1}{100},\\; \\frac{1}{20},\\; \\frac{1}{10}$', note: '$0{,}01;\\; 0{,}05;\\; 0{,}10$' },
        { name: '$12{,}5\\%$ y $20\\%$', expr: '$\\frac{1}{8}$ y $\\frac{1}{5}$', note: '$0{,}125$ y $0{,}20$' },
        { name: '$25\\%$, $50\\%$ y $75\\%$', expr: '$\\frac{1}{4},\\; \\frac{1}{2},\\; \\frac{3}{4}$', note: '$0{,}25;\\; 0{,}50;\\; 0{,}75$' },
        { name: '$33{,}\\overline{3}\\%$ y $66{,}\\overline{6}\\%$', expr: '$\\frac{1}{3}$ y $\\frac{2}{3}$', note: 'Tercio y dos tercios' },
        { name: '$100\\%$, $150\\%$ y $200\\%$', expr: '$1,\\; \\frac{3}{2},\\; 2$', note: 'Igual, $+50\\%$ y el doble' }
      ]
    },
    {
      groupTitle: 'Factores multiplicativos y variación',
      items: [
        { name: 'Aumento del $p\\%$', expr: '$V_f = V_i \\cdot \\left(1 + \\dfrac{p}{100}\\right)$', note: 'Factor $f > 1$' },
        { name: 'Descuento del $p\\%$', expr: '$V_f = V_i \\cdot \\left(1 - \\dfrac{p}{100}\\right)$', note: 'Factor $f < 1$' },
        { name: 'Recuperar valor inicial', expr: '$V_i = \\dfrac{V_f}{f}$', note: 'Dividir por el factor' },
        { name: 'Variación porcentual', expr: '$\\Delta\\% = \\dfrac{V_f - V_i}{V_i} \\cdot 100\\%$', note: 'Denominador **siempre** $V_i$' },
        { name: 'Porcentaje para revertir $+p\\%$', expr: '$d\\% = \\dfrac{p}{100 + p} \\cdot 100\\%$', note: 'Ej.: $+25\\% \\to -20\\%$' }
      ]
    },
    {
      groupTitle: 'Variaciones sucesivas y áreas',
      items: [
        { name: 'Factor compuesto', expr: '$f_{\\text{total}} = f_1 \\cdot f_2 \\cdots f_k$', note: 'Orden conmutativo' },
        { name: 'Cambio neto', expr: '$\\Delta\\% = (f_{\\text{total}} - 1) \\cdot 100\\%$', note: '$+$ sube, $-$ baja' },
        { name: '$+p\\%$ luego $-p\\%$', expr: '$\\Delta\\% = -\\dfrac{p^2}{100}\\%$', note: 'Siempre disminuye' },
        { name: '$a\\%$ del $b\\%$ de $N$', expr: '$\\dfrac{a \\cdot b}{10.000} \\cdot N$', note: 'Porcentaje de subgrupo' },
        { name: 'Escalamiento de área', expr: '$f_A = f_a \\cdot f_b$ (círculo: $f_r^2$)', note: 'Ej.: $+20\\%$ radio $\\to +44\\%$ área' }
      ]
    },
    {
      groupTitle: 'Comercio chileno e IVA ($19\\%$)',
      items: [
        { name: 'Precio bruto (con IVA)', expr: '$P_{\\text{bruto}} = 1{,}19 \\cdot P_{\\text{neto}}$', note: 'Corresponde al $119\\%$' },
        { name: 'Precio neto (sin IVA)', expr: '$P_{\\text{neto}} = \\dfrac{P_{\\text{bruto}}}{1{,}19}$', note: '**Nunca** restar $19\\%$ al bruto' },
        { name: 'Monto del IVA', expr: '$\\text{IVA} = 0{,}19 \\cdot P_{\\text{neto}} = P_{\\text{bruto}} - P_{\\text{neto}}$', note: 'No es $0{,}19 \\cdot P_{\\text{bruto}}$' },
        { name: 'Descuento + IVA (orden)', expr: '$P \\cdot f_d \\cdot 1{,}19 = P \\cdot 1{,}19 \\cdot f_d$', note: 'El orden no altera el total' },
        { name: 'Diferencia entre sucursales', expr: '$P \\cdot |f_1 - f_2|$', note: 'Factor común $P$' }
      ]
    },
    {
      groupTitle: 'Interés y gráficos circulares',
      items: [
        { name: 'Interés simple ($I$)', expr: '$I = C_i \\cdot \\dfrac{i \\cdot n}{100}$', note: '$i\\%$ y $n$ en igual unidad' },
        { name: 'Monto final simple', expr: '$C_f = C_i\\left(1 + \\dfrac{i \\cdot n}{100}\\right)$', note: 'Capital + interés' },
        { name: 'Interés compuesto', expr: '$C_f = C_i\\left(1 + \\dfrac{i}{100}\\right)^n$', note: 'Interés sobre interés' },
        { name: 'Ángulo sector circular', expr: '$\\alpha = \\dfrac{p}{100} \\cdot 360^\\circ$', note: '$1\\% = 3{,}6^\\circ;\\; 10\\% = 36^\\circ$' },
        { name: 'Porcentaje desde ángulo', expr: '$p\\% = \\dfrac{\\alpha}{360^\\circ} \\cdot 100\\%$', note: 'Ej.: $54^\\circ \\to 15\\%$' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-3-1',
      prompt: '¿Cuánto es el $12\\%$ de $50$?',
      options: [
        { id: 'A', text: '$4$' },
        { id: 'B', text: '$6$' },
        { id: 'C', text: '$8$' },
        { id: 'D', text: '$12$' }
      ],
      correct: 'B',
      explanation: 'Por conmutatividad, el $12\\%$ de $50$ equivale al $50\\%$ de $12$, es decir, $6$.'
    },
    {
      id: 'qc-3-2',
      prompt: 'Si el precio de un producto sube un $10\\%$ y luego baja un $10\\%$, el precio final respecto del original:',
      options: [
        { id: 'A', text: 'Queda igual' },
        { id: 'B', text: 'Disminuye un $1\\%$' },
        { id: 'C', text: 'Aumenta un $1\\%$' },
        { id: 'D', text: 'Disminuye un $2\\%$' }
      ],
      correct: 'B',
      explanation: '$1{,}10 \\cdot 0{,}90 = 0{,}99 \\Rightarrow$ disminuye un $1\\%$ (también por $-p^2/100 = -100/100 = -1\\%$).'
    },
    {
      id: 'qc-3-3',
      prompt: 'Un artículo pasó de costar \\$8.000 a \\$10.000. ¿Cuál fue su porcentaje de aumento?',
      options: [
        { id: 'A', text: '$20\\%$' },
        { id: 'B', text: '$25\\%$' },
        { id: 'C', text: '$80\\%$' },
        { id: 'D', text: '$125\\%$' }
      ],
      correct: 'B',
      explanation: '$\\Delta\\% = \\frac{10.000 - 8.000}{8.000} \\cdot 100\\% = \\frac{2.000}{8.000}\\cdot 100\\% = 25\\%$.'
    }
  ],
  guideTheory: {
    objective: 'Interpretar, calcular y modelar variaciones porcentuales simples, sucesivas e inversas (IVA e interés simple) en tablas, gráficos circulares y problemas comerciales, conforme al temario oficial PAES M1 (DEMRE).',
    intro: 'Un **porcentaje** ($p\\%$) es una razón con denominador $100$: $p\\% = \\frac{p}{100}$. Permite comparar partes respecto de un todo y modelar descuentos, recargos, tasas e impuestos mediante factores multiplicativos.',
    sections: [
      {
        num: '0.1',
        title: 'Concepto, Gráficos Circulares y Equivalencias',
        layout: 'side',
        lead: 'El $p\\%$ de una cantidad $T$ corresponde a $\\frac{p}{100} \\cdot T$. En un gráfico circular completo ($360^\\circ$), el ángulo central de un sector es $\\alpha = \\frac{p}{100} \\cdot 360^\\circ$.',
        items: [
          {
            type: 'table',
            headers: ['Porcentaje', 'Fracción', 'Decimal', 'Atajo'],
            rows: [
              ['$10\\%$', '$\\frac{1}{10}$', '$0{,}10$', 'Divide por $10$'],
              ['$12{,}5\\%$', '$\\frac{1}{8}$', '$0{,}125$', 'Divide por $8$'],
              ['$20\\%$', '$\\frac{1}{5}$', '$0{,}20$', 'Divide por $5$'],
              ['$25\\%$', '$\\frac{1}{4}$', '$0{,}25$', 'Divide por $4$'],
              ['$33{,}\\overline{3}\\%$', '$\\frac{1}{3}$', '$0{,}\\overline{3}$', 'Divide por $3$'],
              ['$50\\%$ / $75\\%$', '$\\frac{1}{2}$ / $\\frac{3}{4}$', '$0{,}5$ / $0{,}75$', 'Mitad / tres cuartos']
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 215 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Equivalencia porcentaje, fracción y ángulo">
          <rect x="0" y="0" width="215" height="152" fill="#FFFFFF"/>
          <g transform="translate(107,68)">
            <circle cx="0" cy="0" r="52" fill="#F3F4F6" stroke="#111111" stroke-width="1.2"/>
            <!-- 25% = 90 deg -->
            <path d="M0 0 L0 -52 A52 52 0 0 1 52 0 Z" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
            <text x="23" y="-17" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">25%</text>
            <text x="23" y="-6" font-family="IBM Plex Sans, sans-serif" font-size="8" fill="#FFFFFF" text-anchor="middle">(90°)</text>
            <!-- 50% -->
            <path d="M0 0 L52 0 A52 52 0 0 1 -52 0 Z" fill="#E6F4EE" stroke="#111111" stroke-width="1"/>
            <text x="0" y="29" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#1B6B4A" text-anchor="middle">50% = 1/2 (180°)</text>
            <text x="-23" y="-14" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#111111" text-anchor="middle">25%</text>
          </g>
          <text x="107" y="141" font-family="IBM Plex Sans, sans-serif" font-size="8.4" fill="#111111" text-anchor="middle">Todo = 100% = 1 = 360°</text>
        </svg>`,
        sideCaption: 'Relación entre %, fracción y ángulo central'
      },
      {
        num: '0.2',
        title: 'Factores Multiplicativos y Variaciones Sucesivas',
        lead: 'Para aplicar un aumento o descuento porcentual en un solo paso, multiplica directamente por su **factor**.',
        items: [
          {
            type: 'boxed',
            formula: '$V_f = V_i \\cdot \\left(1 \\pm \\dfrac{p}{100}\\right)$',
            note: 'Usa $+$ para aumentos y $-$ para descuentos.'
          },
          {
            type: 'table',
            headers: ['Situación', 'Factor multiplicativo', 'Ejemplo sobre $V_i = 100$'],
            rows: [
              ['Aumento del $p\\%$', '$1 + \\frac{p}{100}$', '$+19\\%$ (IVA) $\\Rightarrow \\cdot\\, 1{,}19 \\Rightarrow 119$'],
              ['Descuento del $p\\%$', '$1 - \\frac{p}{100}$', '$-25\\% \\Rightarrow \\cdot\\, 0{,}75 \\Rightarrow 75$'],
              ['Cambios sucesivos $p_1\\%$ y $p_2\\%$', '$f_1 \\cdot f_2$ (**se multiplican**)', '$+20\\%$ y luego $-20\\% \\Rightarrow 1{,}2 \\cdot 0{,}8 = 0{,}96$']
            ]
          },
          {
            type: 'svg',
            markup: `<svg viewBox="0 0 470 84" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Variaciones sucesivas no se suman">
              <rect x="0" y="0" width="470" height="84" fill="#FFFFFF"/>
              <rect x="18" y="20" width="102" height="40" rx="4" fill="#F3F4F6" stroke="#111111" stroke-width="1.2"/>
              <text x="69" y="38" font-family="IBM Plex Sans, sans-serif" font-size="8.4" fill="#111111" text-anchor="middle">Inicial</text>
              <text x="69" y="52" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#111111" text-anchor="middle">100</text>
              <line x1="122" y1="40" x2="174" y2="40" stroke="#1B6B4A" stroke-width="1.6"/>
              <polygon points="172,36 172,44 180,40" fill="#1B6B4A"/>
              <text x="150" y="30" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#1B6B4A" text-anchor="middle">+20% (×1,2)</text>
              <rect x="182" y="20" width="102" height="40" rx="4" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.2"/>
              <text x="233" y="38" font-family="IBM Plex Sans, sans-serif" font-size="8.4" fill="#111111" text-anchor="middle">Intermedio</text>
              <text x="233" y="52" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1B6B4A" text-anchor="middle">120</text>
              <line x1="286" y1="40" x2="338" y2="40" stroke="#A61C1C" stroke-width="1.6"/>
              <polygon points="336,36 336,44 344,40" fill="#A61C1C"/>
              <text x="314" y="30" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#A61C1C" text-anchor="middle">−20% (×0,8)</text>
              <rect x="346" y="20" width="106" height="40" rx="4" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.2"/>
              <text x="399" y="38" font-family="IBM Plex Sans, sans-serif" font-size="8.4" fill="#111111" text-anchor="middle">Final</text>
              <text x="399" y="52" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1E4E79" text-anchor="middle">96 (−4%)</text>
            </svg>`,
            caption: 'Subir 20% y luego bajar 20% no vuelve a 100: produce una baja neta del 4%.'
          }
        ]
      },
      {
        num: '0.3',
        title: 'Porcentaje Inverso, Variación Relativa e Interés Simple',
        items: [
          {
            type: 'table',
            headers: ['Aplicación PAES M1', 'Fórmula exacta', 'Lectura de variables'],
            rows: [
              ['**Variación porcentual**', '$\\Delta\\% = \\dfrac{V_f - V_i}{V_i} \\cdot 100\\%$', 'Siempre se divide por el valor **inicial** $V_i$.'],
              ['**Precio neto (sin IVA $19\\%$)**', '$P_{\\text{neto}} = \\dfrac{P_{\\text{bruto}}}{1{,}19}$', '$P_{\\text{bruto}}$ representa el $119\\%$ del neto.'],
              ['**Interés simple**', '$C_f = C_i\\left(1 + \\dfrac{i \\cdot n}{100}\\right)$', '$i\\%$: tasa por período; $n$: n° de períodos.']
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**Nunca restes el $19\\%$ al precio con IVA incluido:** $P_{\\text{neto}} = P_{\\text{bruto}} / 1{,}19$, porque el $19\\%$ se calculó originalmente sobre el valor neto.',
      '**Porcentajes sucesivos se multiplican, nunca se suman:** dos descuentos de $20\\%$ equivalen a $0{,}8 \\cdot 0{,}8 = 0{,}64$ ($-36\\%$, no $-40\\%$).',
      '**Diferencia absoluta vs. relativa:** en gráficos de barras, pasar de $160$ a $200$ ($+25\\%$) es mayor variación *porcentual* que pasar de $400$ a $460$ ($+15\\%$).',
      '**Conmutatividad de porcentaje:** el $a\\%$ de $b$ es idéntico al $b\\%$ de $a$ (ej. $18\\%$ de $50 = 50\\%$ de $18 = 9$).'
    ]
  },
  guideExercises: [
    {
      id: 'g-3-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'Se encuestó a **$320$ estudiantes** de un colegio sobre su taller electivo favorito (cada estudiante eligió solo uno). Los resultados se representan en el gráfico circular adjunto. ¿Cuántos estudiantes eligieron **Música o Ajedrez**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico circular de talleres electivos">
        <rect x="0" y="0" width="215" height="162" fill="#FFFFFF"/>
        <g transform="translate(80,82)">
          <!-- Robótica 35%: -90° a 36° -->
          <path d="M0 0 L0 -56 A56 56 0 0 1 45.3 32.9 Z" fill="#1E4E79" stroke="#FFFFFF" stroke-width="1.3"/>
          <!-- Teatro 25%: 36° a 126° -->
          <path d="M0 0 L45.3 32.9 A56 56 0 0 1 -32.9 45.3 Z" fill="#1B6B4A" stroke="#FFFFFF" stroke-width="1.3"/>
          <!-- Música 15%: 126° a 180° -->
          <path d="M0 0 L-32.9 45.3 A56 56 0 0 1 -56 0 Z" fill="#9CA3AF" stroke="#FFFFFF" stroke-width="1.3"/>
          <!-- Ajedrez x%: 180° a 270° -->
          <path d="M0 0 L-56 0 A56 56 0 0 1 0 -56 Z" fill="#E5E7EB" stroke="#111111" stroke-width="1"/>
          <circle cx="0" cy="0" r="56" fill="none" stroke="#111111" stroke-width="1.1"/>
          <g font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" text-anchor="middle">
            <text x="29" y="-12" fill="#FFFFFF">35%</text>
            <text x="5" y="34" fill="#FFFFFF">25%</text>
            <text x="-31" y="18" fill="#111111">15%</text>
            <text x="-23" y="-21" fill="#111111">x%</text>
          </g>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#111111">
          <rect x="148" y="48" width="9" height="9" fill="#1E4E79"/><text x="161" y="56">Robótica</text>
          <rect x="148" y="66" width="9" height="9" fill="#1B6B4A"/><text x="161" y="74">Teatro</text>
          <rect x="148" y="84" width="9" height="9" fill="#9CA3AF"/><text x="161" y="92">Música</text>
          <rect x="148" y="102" width="9" height="9" fill="#E5E7EB" stroke="#111111" stroke-width="0.7"/><text x="161" y="110">Ajedrez</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$80$' },
        { id: 'B', text: '$96$' },
        { id: 'C', text: '$128$' },
        { id: 'D', text: '$160$' }
      ],
      correct: 'C',
      hint: 'Determina primero $x\\%$ sabiendo que la suma total de los sectores es $100\\%$.',
      answer: 'C) $128$ estudiantes',
      steps: [
        '**Paso 1: Hallar el porcentaje desconocido $x\\%$ (Ajedrez).**\nLa suma de los cuatro sectores debe completar el $100\\%$:\n$$x\\% = 100\\% - (35\\% + 25\\% + 15\\%) = 100\\% - 75\\% = 25\\%$$',
        '**Paso 2: Sumar los porcentajes de Música y Ajedrez.**\n$$15\\% + 25\\% = 40\\%$$',
        '**Paso 3: Calcular el $40\\%$ de los $320$ estudiantes encuestados.**\n$$0{,}40 \\cdot 320 = 128\\text{ estudiantes}$$\nCorrecta: **Alternativa C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando piden la unión de dos sectores («Música **o** Ajedrez»), suma primero los porcentajes y realiza **una sola multiplicación** al final.\n\n**Análisis de distractores:**\n• **Opción A ($80$):** Solo calcula Ajedrez ($25\\%$ de $320$), olvidando sumar Música.\n• **Opción B ($96$):** Equivale al $30\\%$ de $320$ (error al calcular $x\\% = 15\\%$ o al multiplicar).\n• **Opción D ($160$):** Equivale al $50\\%$ de $320$ (confundir con Robótica + Música o Teatro + Ajedrez).'
    },
    {
      id: 'g-3-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'La figura muestra una cuadrícula de $5 \\times 4$ formada por cuadrados congruentes, de los cuales $7$ están sombreados. ¿Cuántos cuadrados **adicionales** deben sombrearse para que el área sombreada corresponda exactamente al **$75\\%$** del total?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 185 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cuadrícula 5 por 4 con 7 cuadrados sombreados">
        <rect x="0" y="0" width="185" height="130" fill="#FFFFFF"/>
        <g transform="translate(18,12)">
          <!-- Fila 1 -->
          <rect x="0" y="0" width="30" height="26" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <rect x="30" y="0" width="30" height="26" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <rect x="60" y="0" width="30" height="26" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <rect x="90" y="0" width="30" height="26" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <rect x="120" y="0" width="30" height="26" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <!-- Fila 2 -->
          <rect x="0" y="26" width="30" height="26" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <rect x="30" y="26" width="30" height="26" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <rect x="60" y="26" width="30" height="26" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <rect x="90" y="26" width="30" height="26" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <rect x="120" y="26" width="30" height="26" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <!-- Fila 3 -->
          <rect x="0" y="52" width="30" height="26" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <rect x="30" y="52" width="30" height="26" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <rect x="60" y="52" width="30" height="26" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <rect x="90" y="52" width="30" height="26" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <rect x="120" y="52" width="30" height="26" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <!-- Fila 4 -->
          <rect x="0" y="78" width="30" height="26" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <rect x="30" y="78" width="30" height="26" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <rect x="60" y="78" width="30" height="26" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <rect x="90" y="78" width="30" height="26" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <rect x="120" y="78" width="30" height="26" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$6$' },
        { id: 'B', text: '$8$' },
        { id: 'C', text: '$9$' },
        { id: 'D', text: '$15$' }
      ],
      correct: 'B',
      hint: 'Calcula cuántos cuadrados corresponden al $75\\% = \\frac{3}{4}$ de $20$ y resta los ya sombreados.',
      answer: 'B) $8$ cuadrados adicionales',
      steps: [
        '**Paso 1: Contar el total de cuadrados de la cuadrícula.**\n$$\\text{Total} = 5 \\cdot 4 = 20\\text{ cuadrados}$$',
        '**Paso 2: Determinar cuántos cuadrados representan el $75\\%$ ($\\frac{3}{4}$).**\n$$0{,}75 \\cdot 20 = \\frac{3}{4} \\cdot 20 = 15\\text{ cuadrados}$$',
        '**Paso 3: Restar los $7$ cuadrados que ya están sombreados.**\n$$15 - 7 = 8\\text{ cuadrados adicionales}$$\nCorrecta: **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En preguntas visuales con porcentajes, subraya si piden el **total** pintado ($15$) o los cuadrados **adicionales** por pintar ($8$).\n\n**Análisis de distractores:**\n• **Opción A ($6$):** Surge de contar mal $9$ sombreados en vez de $7$ ($15 - 9 = 6$).\n• **Opción C ($9$):** Confunde la meta con $80\\%$ ($16 - 7 = 9$).\n• **Opción D ($15$):** Es el **total** que debe quedar sombreado ($75\\%$ de $20$), sin descontar los $7$ ya pintados.'
    },
    {
      id: 'g-3-3',
      num: 3,
      level: 'Básico',
      habilidad: 'Argumentar',
      statement: '¿Cuál de las siguientes afirmaciones permite **justificar** que $18$ es el $15\\%$ de $120$?',
      options: [
        { id: 'A', text: 'Que $120 - 18 = 102$ y $102$ es múltiplo de $3$.' },
        { id: 'B', text: 'Que $\\frac{18}{120} = \\frac{3}{20}$, fracción que equivale a $\\frac{15}{100}$.' },
        { id: 'C', text: 'Que $18$ y $120$ son múltiplos de $6$, y $15$ es múltiplo de $3$.' },
        { id: 'D', text: 'Que $18 + 15 = 33$ y $120 = 8 \\cdot 15$.' }
      ],
      correct: 'B',
      hint: 'Un porcentaje $p\\%$ equivale a la razón $\\frac{p}{100}$.',
      answer: 'B) Que $\\frac{18}{120} = \\frac{3}{20}$, fracción que equivale a $\\frac{15}{100}$.',
      steps: [
        '**Paso 1: Recordar la definición formal de porcentaje.**\nDecir que «$18$ es el $15\\%$ de $120$» significa exactamente que la razón entre la parte y el todo equivale a $\\frac{15}{100}$:\n$$\\dfrac{18}{120} = \\dfrac{15}{100}$$',
        '**Paso 2: Simplificar y verificar la equivalencia.**\nSimplificando $\\frac{18}{120}$ por $6$ obtenemos $\\frac{3}{20}$, y amplificando $\\frac{3}{20}$ por $5$ obtenemos $\\frac{15}{100} = 15\\%$.',
        '**Paso 3: Descartar afirmaciones insuficientes.**\nSolo la **Alternativa B** prueba la igualdad proporcional entre ambos valores.'
      ],
      demreTip: '**Estrategia DEMRE:** Una justificación válida de «$A$ es el $p\\%$ de $B$» siempre debe establecer la **proporción** $\\frac{A}{B} = \\frac{p}{100}$, nunca simples múltiplos o restas aisladas.\n\n**Análisis de distractores:**\n• **Opción A:** Que $120 - 18 = 102$ sea múltiplo de $3$ no demuestra ninguna razón porcentual.\n• **Opción C:** Ser múltiplos de $6$ o de $3$ es una coincidencia numérica que se cumple para muchos otros porcentajes (ej. $12$ y $120$).\n• **Opción D:** Sumar $18 + 15 = 33$ mezcla una cantidad absoluta con una tasa porcentual.'
    },
    {
      id: 'g-3-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'Un computador portátil tiene un precio de lista de **\\$400.000**. La tabla muestra la política comercial aplicada por dos sucursales:\n\n| Sucursal | Ajuste sobre precio de lista |\n|:---|:---|\n| Norte | Descuento del $18\\%$ |\n| Sur | Recargo del $12\\%$ |\n\n¿Cuál de las siguientes expresiones representa la **diferencia positiva** entre los precios finales de ambas sucursales?',
      options: [
        { id: 'A', text: '$\\$400.000 \\cdot 0{,}06$' },
        { id: 'B', text: '$\\$400.000 \\cdot 0{,}18$' },
        { id: 'C', text: '$\\$400.000 \\cdot 0{,}24$' },
        { id: 'D', text: '$\\$400.000 \\cdot 0{,}30$' }
      ],
      correct: 'D',
      hint: 'Resta los factores multiplicativos $(1 + 0{,}12)$ y $(1 - 0{,}18)$.',
      answer: 'D) $\\$400.000 \\cdot 0{,}30$',
      steps: [
        '**Paso 1: Escribir el precio final en cada sucursal mediante factores.**\n• **Sucursal Norte ($-18\\%$):** $P_{\\text{Norte}} = \\$400.000 \\cdot (1 - 0{,}18) = \\$400.000 \\cdot 0{,}82$.\n• **Sucursal Sur ($+12\\%$):** $P_{\\text{Sur}} = \\$400.000 \\cdot (1 + 0{,}12) = \\$400.000 \\cdot 1{,}12$.',
        '**Paso 2: Restar ambos precios factorizando por $\\$400.000$.**\n$$P_{\\text{Sur}} - P_{\\text{Norte}} = \\$400.000 \\cdot (1{,}12 - 0{,}82) = \\$400.000 \\cdot 0{,}30$$',
        '**Paso 3: Comprobar numéricamente.**\n$448.000 - 328.000 = \\$120.000 = 400.000 \\cdot 0{,}30$. Correcta: **Alternativa D**.'
      ],
      demreTip: '**Estrategia DEMRE:** Como ambos ajustes se aplican sobre el **mismo precio base**, las distancias respecto del $100\\%$ se suman ($18\\% + 12\\% = 30\\% = 0{,}30$).\n\n**Análisis de distractores:**\n• **Opción A ($0{,}06$):** Resta los porcentajes ($18\\% - 12\\% = 6\\%$) olvidando que uno es **descuento** y el otro **recargo** (están en lados opuestos del $100\\%$).\n• **Opción B ($0{,}18$):** Representa únicamente el monto descontado en la Sucursal Norte.\n• **Opción C ($0{,}24$):** Surge de duplicar el recargo del $12\\%$ sin considerar el descuento del $18\\%$.'
    },
    {
      id: 'g-3-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'La tabla muestra la cantidad de postulantes a un instituto técnico según carrera:\n\n| Carrera | Área | Postulantes |\n|:---|:---|---:|\n| Programación | Informática | $180$ |\n| Ciberseguridad | Informática | $120$ |\n| Redes | Informática | $200$ |\n| Diseño Digital | Diseño | $300$ |\n| Gastronomía | Turismo | $250$ |\n| **Total general** | | **$1.050$** |\n\n¿Cuál de las siguientes expresiones representa el porcentaje de postulantes de **Programación** respecto del total de postulantes del **área Informática**?',
      options: [
        { id: 'A', text: '$\\dfrac{180 \\cdot 100}{500}\\%$' },
        { id: 'B', text: '$\\dfrac{180 \\cdot 100}{320}\\%$' },
        { id: 'C', text: '$\\dfrac{180 \\cdot 100}{1.050}\\%$' },
        { id: 'D', text: '$\\dfrac{180}{500 \\cdot 100}\\%$' }
      ],
      correct: 'A',
      hint: 'El denominador (base del porcentaje) es únicamente el subtotal del área Informática.',
      answer: 'A) $\\dfrac{180 \\cdot 100}{500}\\%$',
      steps: [
        '**Paso 1: Identificar el universo (denominador) pedido en la pregunta.**\nPiden el porcentaje respecto del **área Informática**, no del instituto completo. Sumamos solo las carreras de esa área:\n$$180 + 120 + 200 = 500\\text{ postulantes}$$',
        '**Paso 2: Plantear la expresión porcentual.**\n$$\\dfrac{\\text{parte}}{\\text{todo}} \\cdot 100\\% = \\dfrac{180 \\cdot 100}{500}\\%$$',
        '**Paso 3: Verificar su valor numérico.**\n$\\frac{180 \\cdot 100}{500} = 36\\%$. La expresión correcta es la **Alternativa A**.'
      ],
      demreTip: '**Estrategia DEMRE:** En tablas con subgrupos y fila de **Total general**, encierra en un círculo la frase «**respecto de...**» para nunca poner el total general en el denominador por error.\n\n**Análisis de distractores:**\n• **Opción B ($320$ en denominador):** Solo suma las *otras* carreras de Informática ($120 + 200 = 320$), excluyendo a Programación del total del área.\n• **Opción C ($1.050$ en denominador):** Trampa principal: calcula el porcentaje sobre el **total general** del instituto.\n• **Opción D ($180 / (500 \\cdot 100)$):** Coloca el factor $100$ en el denominador en vez del numerador.'
    },
    {
      id: 'g-3-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'Para calcular el monto final $C_f$ de una inversión bajo interés simple mensual del $i\\%$ durante $n$ meses se utiliza el modelo:\n$$C_f = C_i\\left(1 + \\frac{i \\cdot n}{100}\\right)$$\ndonde $C_i$ es el capital inicial. Si se invierten **\\$250.000** durante **$8$ meses** y se retiran **\\$290.000**, ¿cuál fue la tasa de interés simple mensual $i$?',
      options: [
        { id: 'A', text: '$1{,}5\\%$' },
        { id: 'B', text: '$2\\%$' },
        { id: 'C', text: '$2{,}5\\%$' },
        { id: 'D', text: '$16\\%$' }
      ],
      correct: 'B',
      hint: 'Sustituye $C_i = 250.000$, $C_f = 290.000$ y $n = 8$, y despeja $i$.',
      answer: 'B) $2\\%$',
      steps: [
        '**Paso 1: Sustituir los datos conocidos en la fórmula de interés simple.**\n$$290.000 = 250.000\\left(1 + \\dfrac{8 \\cdot i}{100}\\right)$$',
        '**Paso 2: Dividir ambos lados por el capital inicial ($250.000$).**\n$$\\dfrac{290.000}{250.000} = 1{,}16 \\implies 1{,}16 = 1 + \\dfrac{8i}{100}$$',
        '**Paso 3: Despejar la tasa mensual $i$.**\n$$\\dfrac{8i}{100} = 0{,}16 \\implies 8i = 16 \\implies i = 2$$\n**Comprobación:** $8$ meses al $2\\%$ simple generan $16\\%$ de interés ($0{,}16 \\cdot 250.000 = \\$40.000$), totalizando $\\$290.000$. Correcta: **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Divide la ganancia total por el capital ($40.000 / 250.000 = 16\\%$) y luego repártela entre los $n = 8$ meses ($16\\% : 8 = 2\\%$ mensual).\n\n**Análisis de distractores:**\n• **Opción A ($1{,}5\\%$):** Daría solo $12\\%$ en $8$ meses ($\\$30.000$ de interés, final $\\$280.000$).\n• **Opción C ($2{,}5\\%$):** Daría $20\\%$ en $8$ meses ($\\$50.000$ de interés, final $\\$300.000$).\n• **Opción D ($16\\%$):** Es el interés **total acumulado** en los $8$ meses, sin dividir por $n = 8$ para hallar la tasa *mensual*.'
    },
    {
      id: 'g-3-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'El gráfico de barras agrupadas compara el consumo eléctrico mensual promedio (en kWh) de una vivienda entre $2025$ y $2026$ por estación. ¿En qué estación se registró la **mayor variación porcentual** respecto del consumo de $2025$?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Consumo eléctrico 2025 versus 2026 por estación">
        <rect x="0" y="0" width="470" height="175" fill="#FFFFFF"/>
        <g stroke="#E5E7EB" stroke-width="0.9">
          <line x1="56" y1="114" x2="438" y2="114"/><line x1="56" y1="88" x2="438" y2="88"/>
          <line x1="56" y1="62" x2="438" y2="62"/><line x1="56" y1="36" x2="438" y2="36"/>
        </g>
        <line x1="56" y1="140" x2="442" y2="140" stroke="#111111" stroke-width="1.3"/>
        <line x1="56" y1="22" x2="56" y2="140" stroke="#111111" stroke-width="1.3"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="8.8" fill="#111111" text-anchor="end">
          <text x="50" y="143">0</text><text x="50" y="117">125</text>
          <text x="50" y="91">250</text><text x="50" y="65">375</text><text x="50" y="39">500</text>
        </g>
        <text x="16" y="81" font-family="IBM Plex Sans, sans-serif" font-size="8.8" fill="#111111" transform="rotate(-90 16 81)" text-anchor="middle">kWh / mes</text>
        <!-- Escala: 104 px = 500 kWh -> 0.208 px/kWh -->
        <!-- Verano: 200 (41.6), 240 (49.9) -->
        <rect x="82" y="98" width="24" height="42" fill="#9CA3AF"/>
        <rect x="108" y="90" width="24" height="50" fill="#1E4E79"/>
        <!-- Otoño: 160 (33.3), 200 (41.6) -->
        <rect x="176" y="107" width="24" height="33" fill="#9CA3AF"/>
        <rect x="202" y="98" width="24" height="42" fill="#1E4E79"/>
        <!-- Invierno: 400 (83.2), 460 (95.7) -->
        <rect x="270" y="57" width="24" height="83" fill="#9CA3AF"/>
        <rect x="296" y="44" width="24" height="96" fill="#1E4E79"/>
        <!-- Primavera: 250 (52.0), 275 (57.2) -->
        <rect x="364" y="88" width="24" height="52" fill="#9CA3AF"/>
        <rect x="390" y="83" width="24" height="57" fill="#1E4E79"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="7.7" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="94" y="94">200</text><text x="120" y="86">240</text>
          <text x="188" y="103">160</text><text x="214" y="94">200</text>
          <text x="282" y="53">400</text><text x="308" y="40">460</text>
          <text x="376" y="84">250</text><text x="402" y="79">275</text>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#111111" text-anchor="middle">
          <text x="107" y="156">Verano</text><text x="201" y="156">Otoño</text>
          <text x="295" y="156">Invierno</text><text x="389" y="156">Primavera</text>
        </g>
        <rect x="330" y="12" width="9" height="9" fill="#9CA3AF"/><text x="343" y="20" font-family="IBM Plex Sans, sans-serif" font-size="8.2">2025</text>
        <rect x="382" y="12" width="9" height="9" fill="#1E4E79"/><text x="395" y="20" font-family="IBM Plex Sans, sans-serif" font-size="8.2">2026</text>
      </svg>`,
      options: [
        { id: 'A', text: 'Verano' },
        { id: 'B', text: 'Otoño' },
        { id: 'C', text: 'Invierno' },
        { id: 'D', text: 'Primavera' }
      ],
      correct: 'B',
      hint: 'No confundas el mayor aumento absoluto ($+60\\text{ kWh}$) con el mayor aumento **porcentual** ($\\frac{\\text{aumento}}{\\text{valor 2025}} \\cdot 100\\%$).',
      answer: 'B) Otoño',
      steps: [
        '**Paso 1: Recordar la fórmula de variación porcentual respecto de $2025$.**\n$$\\Delta\\% = \\dfrac{V_{2026} - V_{2025}}{V_{2025}} \\cdot 100\\%$$',
        '**Paso 2: Calcular $\\Delta\\%$ para cada estación.**\n• **Verano:** $\\dfrac{240 - 200}{200} = \\dfrac{40}{200} = 0{,}20 = 20\\%$.\n• **Otoño:** $\\dfrac{200 - 160}{160} = \\dfrac{40}{160} = 0{,}25 = \\mathbf{25\\%}$.\n• **Invierno:** $\\dfrac{460 - 400}{400} = \\dfrac{60}{400} = 0{,}15 = 15\\%$.\n• **Primavera:** $\\dfrac{275 - 250}{250} = \\dfrac{25}{250} = 0{,}10 = 10\\%$.',
        '**Paso 3: Comparar resultados.**\nLa mayor variación porcentual se registró en **Otoño** ($+25\\%$, **Alternativa B**).'
      ],
      demreTip: '**Estrategia DEMRE:** En gráficos comparativos, la barra que más sube en *unidades* rara vez coincide con la que más sube en *porcentaje*: divide siempre por el valor del año **base** ($2025$).\n\n**Análisis de distractores:**\n• **Opción A (Verano · $+20\\%$):** Sube los mismos $+40\\text{ kWh}$ que Otoño, pero partiendo de una base mayor ($200$ vs. $160$), por lo que su porcentaje es menor.\n• **Opción C (Invierno · $+15\\%$):** Trampa principal: tiene la mayor diferencia *absoluta* ($+60\\text{ kWh}$), pero sobre una base muy grande ($400$).\n• **Opción D (Primavera · $+10\\%$):** Es la estación con menor variación absoluta y porcentual.'
    },
    {
      id: 'g-3-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Argumentar',
      statement: 'Un producto cuesta **\\$238.000** con IVA ($19\\%$) incluido. Para obtener el valor neto (sin IVA), un estudiante realiza los siguientes pasos, cometiéndose un error:\n• **Paso 1:** plantea que el precio con IVA equivale al $119\\%$ del valor neto: $1{,}19 \\cdot P_{\\text{neto}} = 238.000$.\n• **Paso 2:** despeja el valor neto como $P_{\\text{neto}} = \\dfrac{238.000}{1{,}19}$.\n• **Paso 3:** afirma que dividir por $1{,}19$ equivale a restar el $19\\%$ de $238.000$: $238.000 \\cdot 0{,}81$.\n• **Paso 4:** calcula $238.000 \\cdot 0{,}81 = \\$192.780$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'C',
      hint: 'Verifica si $1{,}19 \\cdot 0{,}81$ es igual a $1$.',
      answer: 'C) En el Paso 3',
      steps: [
        '**Paso 1: Auditar los Pasos 1 y 2.**\nComo el IVA ($19\\%$) se suma al valor neto ($100\\%$), el precio final es $119\\%$ del neto: $1{,}19 \\cdot P_{\\text{neto}} = 238.000 \\implies P_{\\text{neto}} = \\frac{238.000}{1{,}19}$. **Pasos 1 y 2 son correctos.**',
        '**Paso 2: Auditar el Paso 3 (aquí está el primer error).**\nDividir por $1{,}19$ **no** equivale a multiplicar por $0{,}81$, porque:\n$$1{,}19 \\cdot 0{,}81 = 0{,}9639 \\neq 1$$\nEl primer error se cometió **en el Paso 3** (Alternativa C).',
        '**Paso 3: Verificar el verdadero precio neto.**\n$$P_{\\text{neto}} = \\dfrac{238.000}{1{,}19} = \\$200.000 \\qquad (200.000 \\cdot 1{,}19 = 238.000)$$'
      ],
      demreTip: '**Estrategia DEMRE:** Grábate esta regla de oro del comercio chileno: para *agregar* IVA multiplica por $1{,}19$; para *quitar* IVA **divide por $1{,}19$**, jamás multipliques por $0{,}81$.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Plantear $1{,}19 \\cdot P_{\\text{neto}} = 238.000$ es la ecuación exacta.\n• **Opción B (Paso 2):** Despejar dividiendo por $1{,}19$ es un paso algebraico totalmente válido.\n• **Opción D (Paso 4):** La multiplicación $238.000 \\cdot 0{,}81 = 192.780$ sí está bien hecha; el error conceptual nació en el Paso 3.'
    },
    {
      id: 'g-3-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'En el gráfico adjunto se muestra la electricidad total generada por distintas tecnologías en un país durante **$2026$** ($88.000\\text{ GWh}$ en total). Si respecto de **$2025$** la generación total aumentó un **$6{,}5\\%$**, ¿cuál de las siguientes expresiones corresponde a la electricidad total generada durante **$2025$**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Generación eléctrica 2026 por tecnología">
        <rect x="0" y="0" width="470" height="158" fill="#FFFFFF"/>
        <text x="235" y="18" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">Generación eléctrica 2026 (Total: 88.000 GWh · +6,5% respecto de 2025)</text>
        <line x1="60" y1="126" x2="430" y2="126" stroke="#111111" stroke-width="1.3"/>
        <line x1="60" y1="30" x2="60" y2="126" stroke="#111111" stroke-width="1.3"/>
        <g stroke="#E5E7EB" stroke-width="0.9">
          <line x1="60" y1="96" x2="430" y2="96"/><line x1="60" y1="66" x2="430" y2="66"/><line x1="60" y1="36" x2="430" y2="36"/>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="8.5" fill="#111111" text-anchor="end">
          <text x="53" y="129">0</text><text x="53" y="99">10k</text><text x="53" y="69">20k</text><text x="53" y="39">30k</text>
        </g>
        <rect x="92" y="60" width="52" height="66" fill="#1E4E79"/>
        <rect x="176" y="78" width="52" height="48" fill="#1B6B4A"/>
        <rect x="260" y="48" width="52" height="78" fill="#4B5563"/>
        <rect x="344" y="54" width="52" height="72" fill="#9CA3AF"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="8.2" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="118" y="55">22.000</text><text x="202" y="73">16.000</text>
          <text x="286" y="43">26.000</text><text x="370" y="49">24.000</text>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#111111" text-anchor="middle">
          <text x="118" y="143">Solar</text><text x="202" y="143">Eólica</text>
          <text x="286" y="143">Hídrica</text><text x="370" y="143">Térmica</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$\\dfrac{88.000}{106{,}5}\\text{ GWh}$' },
        { id: 'B', text: '$\\dfrac{88.000 \\cdot 100}{106{,}5}\\text{ GWh}$' },
        { id: 'C', text: '$\\dfrac{88.000 \\cdot 106{,}5}{100}\\text{ GWh}$' },
        { id: 'D', text: '$\\dfrac{88.000 \\cdot 93{,}5}{100}\\text{ GWh}$' }
      ],
      correct: 'B',
      hint: 'Si $G_{2025}$ corresponde al $100\\%$, entonces $88.000\\text{ GWh}$ corresponde al $106{,}5\\%$.',
      answer: 'B) $\\dfrac{88.000 \\cdot 100}{106{,}5}\\text{ GWh}$',
      steps: [
        '**Paso 1: Identificar qué porcentaje representa el total de $2026$.**\nSea $G_{2025}$ el $100\\%$ (valor base). Al aumentar un $6{,}5\\%$, la generación de $2026$ ($88.000\\text{ GWh}$) representa el **$106{,}5\\%$**.',
        '**Paso 2: Plantear la proporción directa.**\n$$\\dfrac{G_{2025}}{100} = \\dfrac{88.000}{106{,}5}$$',
        '**Paso 3: Despejar $G_{2025}$.**\n$$G_{2025} = \\dfrac{88.000 \\cdot 100}{106{,}5}\\text{ GWh}$$\nCoincide exactamente con la **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Comprueba que tu expresión entregue un número **menor** que $88.000$ (ya que en $2025$ se generó menos) y que al multiplicarla por $1{,}065$ devuelva exactamente $88.000$.\n\n**Análisis de distractores:**\n• **Opción A ($88.000 / 106{,}5$):** Omite el factor $100$ del numerador, entregando un valor $100$ veces menor.\n• **Opción C ($88.000 \\cdot 106{,}5 / 100$):** *Aumenta* $88.000$ en un $6{,}5\\%$ adicional en vez de retroceder a $2025$.\n• **Opción D ($88.000 \\cdot 93{,}5 / 100$):** Comete el error clásico de *restar* $6{,}5\\%$ al valor de $2026$ (no equivale a dividir por $1{,}065$).'
    },
    {
      id: 'g-3-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'En una empresa de $800$ empleados, el $45\\%$ trabaja en el área técnica. De los empleados del área técnica, el $40\\%$ cuenta con certificación de seguridad. ¿Cuál de los siguientes argumentos es **válido**?',
      options: [
        { id: 'A', text: '$144$ empleados técnicos tienen certificación, porque son el $40\\%$ de los $360$ técnicos.' },
        { id: 'B', text: 'El $85\\%$ del total de empleados no es técnico ni certificado, porque $45\\% + 40\\% = 85\\%$.' },
        { id: 'C', text: '$320$ empleados tienen certificación técnica, porque corresponden al $40\\%$ de los $800$ empleados.' },
        { id: 'D', text: 'Más de la cuarta parte de la empresa corresponde a técnicos con certificación de seguridad.' }
      ],
      correct: 'A',
      hint: 'Calcula primero la cantidad exacta de técnicos ($45\\%$ de $800$) y luego el $40\\%$ de ese subgrupo.',
      answer: 'A) $144$ empleados técnicos tienen certificación, porque son el $40\\%$ de los $360$ técnicos.',
      steps: [
        '**Paso 1: Calcular la cantidad de empleados del área técnica.**\n$$\\text{Técnicos} = 0{,}45 \\cdot 800 = 360\\text{ empleados}$$',
        '**Paso 2: Calcular cuántos técnicos cuentan con certificación de seguridad.**\nEl $40\\%$ se aplica sobre los $360$ técnicos:\n$$\\text{Certificados} = 0{,}40 \\cdot 360 = 144\\text{ empleados}$$\nEsto equivale a $\\dfrac{144}{800} = 0{,}18 = 18\\%$ del total de la empresa.',
        '**Paso 3: Evaluar las cuatro afirmaciones.**\nSolo la **Alternativa A** respeta correctamente las bases porcentuales y el cálculo exacto.'
      ],
      demreTip: '**Estrategia DEMRE:** En «porcentaje de un porcentaje», dibuja un árbol rápido: $800 \\xrightarrow{45\\%} 360 \\xrightarrow{40\\%} 144$. Así jamás mezclas bases.\n\n**Análisis de distractores:**\n• **Opción B:** Suma porcentajes de bases distintas ($45\\% + 40\\% = 85\\%$). En realidad el $82\\%$ ($100\\% - 18\\%$) no es técnico certificado.\n• **Opción C:** Calcula el $40\\%$ sobre el **total** de la empresa ($800$) en lugar de sobre los $360$ técnicos.\n• **Opción D:** Afirma que supera el $25\\%$ (cuarta parte), pero $144 / 800 = 18\\% < 25\\%$.'
    },
    {
      id: 'g-3-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un afiche rectangular de ancho $a$ y alto $b$ se rediseña aumentando su ancho en un **$25\\%$** y disminuyendo su alto en un **$12\\%$**, tal como se esquematiza en la figura. ¿Cómo varía el **área** del afiche rediseñado respecto del original?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 225 142" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Afiche rectangular redimensionado">
        <rect x="0" y="0" width="225" height="142" fill="#FFFFFF"/>
        <!-- Original -->
        <rect x="24" y="24" width="128" height="92" fill="#F3F4F6" stroke="#111111" stroke-width="1.3"/>
        <!-- Nuevo: +25% ancho (160), -12% alto (81) -->
        <rect x="24" y="35" width="160" height="81" fill="none" stroke="#1E4E79" stroke-width="1.8" stroke-dasharray="5,3"/>
        <text x="88" y="80" font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#111111" text-anchor="middle">Original (a × b)</text>
        <text x="88" y="132" font-family="IBM Plex Sans, sans-serif" font-size="8.4" fill="#1E4E79" font-weight="700" text-anchor="middle">Ancho: +25%</text>
        <text x="192" y="78" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#1E4E79" font-weight="700">Alto</text>
        <text x="192" y="89" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#1E4E79" font-weight="700">−12%</text>
      </svg>`,
      options: [
        { id: 'A', text: 'Aumenta en un $13\\%$' },
        { id: 'B', text: 'Disminuye en un $10\\%$' },
        { id: 'C', text: 'Aumenta en un $10\\%$' },
        { id: 'D', text: 'No varía ($0\\%$)' }
      ],
      correct: 'C',
      hint: 'Multiplica los factores lineales $1{,}25$ y $0{,}88$.',
      answer: 'C) Aumenta en un $10\\%$',
      steps: [
        '**Paso 1: Expresar las nuevas dimensiones con factores multiplicativos.**\n• Nuevo ancho ($+25\\%$): $a\' = 1{,}25\\,a$.\n• Nuevo alto ($-12\\%$): $b\' = 0{,}88\\,b$.',
        '**Paso 2: Calcular el factor de cambio del área.**\n$$A\' = a\' \\cdot b\' = (1{,}25\\,a)(0{,}88\\,b) = 1{,}10\\,ab = 1{,}10\\,A$$',
        '**Paso 3: Interpretar la variación porcentual neta.**\n$$(1{,}10 - 1) \\cdot 100\\% = +10\\%$$\nPor lo tanto, el área **aumenta en un $10\\%$** (Alternativa C).'
      ],
      demreTip: '**Estrategia DEMRE:** Si prefieres fracciones exactas: $1{,}25 = \\frac{5}{4}$ y $\\frac{5}{4} \\cdot 0{,}88 = 5 \\cdot 0{,}22 = 1{,}10$ (cálculo mental sin error decimal).\n\n**Análisis de distractores:**\n• **Opción A ($+13\\%$):** Resta linealmente los porcentajes ($25\\% - 12\\% = 13\\%$) en lugar de multiplicar los factores.\n• **Opción B ($-10\\%$):** Error de signo al interpretar el resultado.\n• **Opción D ($0\\%$):** Se confunde con el caso clásico $+25\\%$ y $-20\\%$ (donde $1{,}25 \\cdot 0{,}80 = 1$); aquí bajó solo $12\\%$.'
    },
    {
      id: 'g-3-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'Las entradas de un concierto suben su precio original $P$ en un **$25\\%$** por alta demanda. Posteriormente, se aplica un descuento promocional del **$d\\%$** sobre el nuevo precio, logrando que el valor final sea exactamente un **$5\\%$ inferior** al precio original $P$ (ver diagrama). ¿Cuál es el valor de $d$?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de variaciones porcentuales sucesivas">
        <rect x="0" y="0" width="470" height="96" fill="#FFFFFF"/>
        <rect x="16" y="26" width="110" height="44" rx="5" fill="#F3F4F6" stroke="#111111" stroke-width="1.2"/>
        <text x="71" y="45" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#111111" text-anchor="middle">Precio original</text>
        <text x="71" y="60" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">100% · P</text>
        <line x1="128" y1="48" x2="174" y2="48" stroke="#1B6B4A" stroke-width="1.6"/>
        <polygon points="172,44 172,52 180,48" fill="#1B6B4A"/>
        <text x="153" y="38" font-family="IBM Plex Sans, sans-serif" font-size="8.8" font-weight="700" fill="#1B6B4A" text-anchor="middle">+25%</text>
        <text x="153" y="65" font-family="IBM Plex Mono, monospace" font-size="8" fill="#1B6B4A" text-anchor="middle">× 1,25</text>
        <rect x="182" y="26" width="108" height="44" rx="5" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.2"/>
        <text x="236" y="45" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#111111" text-anchor="middle">Precio con alza</text>
        <text x="236" y="60" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#1B6B4A" text-anchor="middle">1,25 · P</text>
        <line x1="292" y1="48" x2="338" y2="48" stroke="#A61C1C" stroke-width="1.6"/>
        <polygon points="336,44 336,52 344,48" fill="#A61C1C"/>
        <text x="317" y="38" font-family="IBM Plex Sans, sans-serif" font-size="8.8" font-weight="700" fill="#A61C1C" text-anchor="middle">−d%</text>
        <text x="317" y="65" font-family="IBM Plex Mono, monospace" font-size="7.6" fill="#A61C1C" text-anchor="middle">× (1−d/100)</text>
        <rect x="346" y="26" width="108" height="44" rx="5" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.3"/>
        <text x="400" y="45" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#111111" text-anchor="middle">Precio final</text>
        <text x="400" y="60" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#1E4E79" text-anchor="middle">0,95 · P (−5%)</text>
      </svg>`,
      options: [
        { id: 'A', text: '$20$' },
        { id: 'B', text: '$24$' },
        { id: 'C', text: '$25$' },
        { id: 'D', text: '$30$' }
      ],
      correct: 'B',
      hint: 'Plantea la ecuación de factores multiplicativos $1{,}25 \\cdot \\left(1 - \\frac{d}{100}\\right) = 0{,}95$.',
      answer: 'B) $24$',
      steps: [
        '**Paso 1: Traducir el alza y el resultado final a factores multiplicativos.**\n• Tras el alza de $+25\\%$: factor $1{,}25$.\n• Descuento posterior de $-d\\%$: factor $\\left(1 - \\dfrac{d}{100}\\right)$.\n• Resultado final ($5\\%$ menor que $P$): factor $0{,}95$.',
        '**Paso 2: Plantear y resolver la ecuación de factores.**\n$$1{,}25 \\cdot \\left(1 - \\dfrac{d}{100}\\right) = 0{,}95 \\implies 1 - \\dfrac{d}{100} = \\dfrac{0{,}95}{1{,}25} = \\dfrac{19}{25} = 0{,}76$$',
        '**Paso 3: Despejar $d$ y comprobar.**\n$$\\dfrac{d}{100} = 1 - 0{,}76 = 0{,}24 \\implies d = 24$$\n**Comprobación con $P = 100$:** $100 \\xrightarrow{+25\\%} 125 \\xrightarrow{-24\\%} 125 \\cdot 0{,}76 = 95$. Correcta: **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Asigna $P = 100$ cuando no te den el precio numérico: el alza lleva a $125$ y la meta es $95$; bajas $30$ sobre $125$, y $\\frac{30}{125} = \\frac{6}{25} = 24\\%$.\n\n**Análisis de distractores:**\n• **Opción A ($20$):** Solo devuelve el precio al $100\\%$ original ($125 \\cdot 0{,}80 = 100$), sin bajar el $5\\%$ adicional.\n• **Opción C ($25$):** Deja el precio en $125 \\cdot 0{,}75 = 93{,}75$ ($-6{,}25\\%$ bajo el original).\n• **Opción D ($30$):** Resulta de sumar linealmente $25\\% + 5\\% = 30\\%$ ignorando el cambio de base.'
    }
  ]
};

export default PORCENTAJE_CHAPTER;
