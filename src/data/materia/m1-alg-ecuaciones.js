/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo II: Álgebra y Funciones
 * Capítulo 04: Ecuaciones de Primer Grado
 */

const BALANZA_ECUACION_SVG = `
<svg viewBox="0 0 760 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Principio de la balanza para resolver la ecuación 3x + 4 = x + 12">
  <rect x="0" y="0" width="760" height="225" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="26" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">PRINCIPIO DE LA BALANZA · 3x + 4 = x + 12</text>

  <!-- Balanza izquierda (equilibrio inicial) -->
  <g transform="translate(190, 56)">
    <!-- Base -->
    <polygon points="-24,132 24,132 0,94" fill="#16382C"/>
    <!-- Barra horizontal -->
    <line x1="-124" y1="94" x2="124" y2="94" stroke="#1C1917" stroke-width="4" stroke-linecap="round"/>
    <circle cx="0" cy="94" r="6" fill="#A67C37"/>
    <!-- Cadenas y platillos -->
    <line x1="-110" y1="94" x2="-110" y2="72" stroke="#5A5347" stroke-width="1.6"/>
    <line x1="110" y1="94" x2="110" y2="72" stroke="#5A5347" stroke-width="1.6"/>
    <rect x="-152" y="68" width="84" height="7" rx="3" fill="#5A5347"/>
    <rect x="68" y="68" width="84" height="7" rx="3" fill="#5A5347"/>
    <!-- Pesas izq: 3 cajas x + 4 -->
    <rect x="-148" y="42" width="20" height="26" rx="3" fill="#E8F2EE" stroke="#16382C" stroke-width="1.4"/>
    <text x="-138" y="60" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="13" font-weight="700" font-style="italic" fill="#16382C">x</text>
    <rect x="-126" y="42" width="20" height="26" rx="3" fill="#E8F2EE" stroke="#16382C" stroke-width="1.4"/>
    <text x="-116" y="60" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="13" font-weight="700" font-style="italic" fill="#16382C">x</text>
    <rect x="-104" y="42" width="20" height="26" rx="3" fill="#E8F2EE" stroke="#16382C" stroke-width="1.4"/>
    <text x="-94" y="60" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="13" font-weight="700" font-style="italic" fill="#16382C">x</text>
    <rect x="-82" y="48" width="14" height="20" rx="2" fill="#F7F0E2" stroke="#A67C37" stroke-width="1.3"/>
    <text x="-75" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#8C6528">4</text>
    <!-- Pesas der: 1 caja x + 12 -->
    <rect x="78" y="42" width="22" height="26" rx="3" fill="#E8F2EE" stroke="#16382C" stroke-width="1.4"/>
    <text x="89" y="60" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="13" font-weight="700" font-style="italic" fill="#16382C">x</text>
    <rect x="108" y="44" width="34" height="24" rx="2" fill="#F7E9EC" stroke="#7D2638" stroke-width="1.3"/>
    <text x="125" y="60" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#7D2638">12</text>
    <text x="0" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1C1917">3x + 4 = x + 12</text>
  </g>

  <!-- Flecha y pasos -->
  <line x1="364" y1="120" x2="412" y2="120" stroke="#16382C" stroke-width="2"/>
  <polygon points="410,114 410,126 423,120" fill="#16382C"/>
  <text x="392" y="109" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#7D2638">−x y −4</text>

  <!-- Panel derecho -->
  <rect x="438" y="54" width="292" height="146" rx="10" fill="#FFFFFF" stroke="#DFD5C3" stroke-width="1.4"/>
  <text x="584" y="79" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.8" font-weight="700" fill="#16382C">OPERACIONES SIMULTÁNEAS EQUIVALENTES</text>
  <line x1="458" y1="89" x2="710" y2="89" stroke="#DFD5C3" stroke-width="1"/>
  <g font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#1C1917" text-anchor="middle">
    <text x="584" y="113">3x − x = 12 − 4</text>
    <text x="584" y="136">2x = 8</text>
    <text x="584" y="160" font-weight="700" fill="#16382C" font-size="13">x = 8 / 2 = 4</text>
  </g>
  <text x="584" y="185" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" fill="#5A5347">Comprobación: 3(4) + 4 = 16 = 4 + 12 ✓</text>
</svg>`;

const TRES_CASOS_SOLUCION_SVG = `
<svg viewBox="0 0 760 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tres casos posibles al resolver la ecuación lineal ax = b">
  <rect x="0" y="0" width="760" height="176" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="25" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">CLASIFICACIÓN COMPLETA DE LA ECUACIÓN LINEAL · ax = b</text>

  <!-- Caso 1 -->
  <rect x="28" y="42" width="222" height="114" rx="9" fill="#FFFFFF" stroke="#16382C" stroke-width="1.5"/>
  <text x="139" y="65" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C">SOLUCIÓN ÚNICA</text>
  <line x1="46" y1="74" x2="232" y2="74" stroke="#DFD5C3" stroke-width="1"/>
  <text x="139" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1C1917">a ≠ 0  ⇒  x = b / a</text>
  <text x="139" y="124" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" fill="#5A5347">Ej.: 5x = 20  ⇒  x = 4</text>
  <text x="139" y="142" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="600" fill="#16382C">CS = {4}</text>

  <!-- Caso 2 -->
  <rect x="269" y="42" width="222" height="114" rx="9" fill="#FFFFFF" stroke="#A67C37" stroke-width="1.5"/>
  <text x="380" y="65" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#8C6528">INFINITAS SOLUCIONES</text>
  <line x1="287" y1="74" x2="473" y2="74" stroke="#DFD5C3" stroke-width="1"/>
  <text x="380" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1C1917">a = 0 y b = 0  (0x = 0)</text>
  <text x="380" y="124" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" fill="#5A5347">Ej.: 2(x+3) = 2x + 6</text>
  <text x="380" y="142" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="600" fill="#8C6528">Identidad · CS = ℝ</text>

  <!-- Caso 3 -->
  <rect x="510" y="42" width="222" height="114" rx="9" fill="#FFFFFF" stroke="#7D2638" stroke-width="1.5"/>
  <text x="621" y="65" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#7D2638">SIN SOLUCIÓN</text>
  <line x1="528" y1="74" x2="714" y2="74" stroke="#DFD5C3" stroke-width="1"/>
  <text x="621" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1C1917">a = 0 y b ≠ 0  (0x = b)</text>
  <text x="621" y="124" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" fill="#5A5347">Ej.: x + 5 = x − 2</text>
  <text x="621" y="142" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="600" fill="#7D2638">Contradicción · CS = ∅</text>
</svg>`;

const LINEA_TIEMPO_EDADES_SVG = `
<svg viewBox="0 0 760 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Línea de tiempo para problemas de edades en pasado, presente y futuro">
  <rect x="0" y="0" width="760" height="176" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="25" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">MODELAMIENTO DE EDADES · LA DIFERENCIA ENTRE DOS PERSONAS NUNCA CAMBIA</text>

  <!-- Eje temporal -->
  <line x1="80" y1="92" x2="680" y2="92" stroke="#1C1917" stroke-width="2.2"/>
  <polygon points="678,86 678,98 692,92" fill="#1C1917"/>

  <!-- Pasado -->
  <circle cx="190" cy="92" r="7" fill="#7D2638"/>
  <text x="190" y="54" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#7D2638">HACE k AÑOS</text>
  <rect x="122" y="109" width="136" height="44" rx="7" fill="#F7E9EC" stroke="#7D2638" stroke-width="1.2"/>
  <text x="190" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#7D2638">Ana: a − k</text>
  <text x="190" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#7D2638">Luis: l − k</text>

  <!-- Presente -->
  <circle cx="380" cy="92" r="8" fill="#16382C"/>
  <text x="380" y="54" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#16382C">PRESENTE (HOY)</text>
  <rect x="312" y="109" width="136" height="44" rx="7" fill="#E8F2EE" stroke="#16382C" stroke-width="1.3"/>
  <text x="380" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#16382C">Ana: a</text>
  <text x="380" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#16382C">Luis: l</text>

  <!-- Futuro -->
  <circle cx="570" cy="92" r="7" fill="#A67C37"/>
  <text x="570" y="54" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#8C6528">EN m AÑOS MÁS</text>
  <rect x="502" y="109" width="136" height="44" rx="7" fill="#F7F0E2" stroke="#A67C37" stroke-width="1.2"/>
  <text x="570" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#8C6528">Ana: a + m</text>
  <text x="570" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#8C6528">Luis: l + m</text>

  <!-- Flechas de salto -->
  <text x="285" y="83" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#7D2638">← −k años</text>
  <text x="475" y="83" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#8C6528">+m años →</text>
</svg>`;

const ECUACIONES_CHAPTER = {
  id: 'm1-alg-ecuaciones',
  axisId: 'm1-algebra',
  chapterNum: '04',
  volumeTitle: 'Tomo II · Eje de Álgebra y Funciones',
  unit: 'Ecuaciones e inecuaciones de 1° grado',
  title: 'Ecuaciones de Primer Grado',
  symbol: 'x=',
  subtitle: 'Igualdades, principio de balanza, ecuaciones con paréntesis y fracciones, ecuaciones literales, análisis de soluciones (única, infinitas, vacía) y planteo PAES.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '50–65 min',
  demreWeight: 'Muy alta frecuencia PAES M1 (3–5 ítems directos cada admisión)',
  symbology: [
    { symbol: '$ax + b = 0$', reading: 'Forma general lineal', meaning: 'Ecuación de primer grado en $x$, con $a, b \\in \\mathbb{R}$ y $a \\neq 0$ para grado exacto $1$.' },
    { symbol: '$x$', reading: 'Incógnita', meaning: 'Valor desconocido que hace verdadera la igualdad.' },
    { symbol: '$\\text{CS}$', reading: 'Conjunto solución', meaning: 'Conjunto de todos los valores de $x$ que satisfacen la ecuación. Ej.: $\\text{CS} = \\{4\\}$.' },
    { symbol: '$\\varnothing$', reading: 'Conjunto vacío', meaning: 'Indica que **ningún** número real satisface la ecuación (sin solución).' },
    { symbol: '$\\mathbb{R}$', reading: 'Todos los números reales', meaning: 'Cuando la ecuación se reduce a $0 = 0$ (identidad), **todo** real es solución.' },
    { symbol: '$\\iff$', reading: 'Equivalente a', meaning: 'Une dos ecuaciones que comparten exactamente el mismo conjunto solución.' },
    { symbol: '$\\text{MCM}$', reading: 'Mínimo común múltiplo', meaning: 'Entero positivo más pequeño que elimina todos los denominadores en una sola línea.' },
    { symbol: '$k, m, p$', reading: 'Parámetros literales', meaning: 'Letras que representan constantes conocidas en ecuaciones literales (ej. $kx = 6$).' },
    { symbol: '$a \\neq 0$', reading: 'Restricción de división', meaning: 'Condición indispensable antes de dividir ambos miembros por una expresión con letras.' },
    { symbol: '$-\\frac{A - B}{c}$', reading: 'Signo ante fracción', meaning: 'La raya de fracción actúa como **paréntesis**: el menos afecta a $A$ **y** a $-B$.' },
    { symbol: '$\\therefore$', reading: 'Por lo tanto', meaning: 'Introduce la conclusión o el valor final comprobado de la incógnita.' }
  ],
  objectives: [
    'Distinguir entre una identidad, una ecuación con solución única y una ecuación sin solución, aplicando el principio de equivalencia de la balanza.',
    'Resolver ecuaciones lineales con paréntesis anidados, coeficientes fraccionarios y decimales sin perder signos delante de rayas fraccionarias.',
    'Analizar la existencia y cantidad de soluciones de $ax = b$ en función de parámetros literales ($a \\neq 0$, $0x = 0$, $0x = b \\neq 0$).',
    'Plantear y resolver problemas verbales PAES de compras con sobrante/faltante, edades, porcentajes, geometría y reparto.',
    'Verificar siempre que el valor hallado responda exactamente a la pregunta del enunciado y sea coherente con el contexto.'
  ],
  sections: [
    {
      id: 'sec-4-1',
      num: '4.1',
      title: 'Ecuación vs. identidad y principio de la balanza',
      summary: 'Qué significa resolver una ecuación y cómo cada operación aplicada a ambos miembros preserva el equilibrio.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Una **ecuación** es una igualdad que contiene al menos una incógnita y solo se cumple para ciertos valores de ella. **Resolverla** significa encontrar el conjunto de todos los valores reales que convierten la igualdad en una proposición verdadera. La metáfora más limpia es una **balanza en equilibrio**: cualquier acción que hagas en el platillo izquierdo debes repetirla exactamente igual en el platillo derecho.'
        },
        {
          type: 'definition',
          label: 'Definición 4.1 · Operaciones que preservan el equilibrio',
          text: 'Para cualesquiera expresiones $A, B$ y número real $c$:\n• **Suma/resta:** $A = B \\iff A \\pm c = B \\pm c$.\n• **Multiplicación/división ($c \\neq 0$):** $A = B \\iff A \\cdot c = B \\cdot c \\iff \\dfrac{A}{c} = \\dfrac{B}{c}$.\n**Cuidado:** dividir ambos miembros por una expresión que contenga $x$ (ej. dividir por $x$) puede hacer desaparecer soluciones válidas o dividir por cero.'
        },
        {
          type: 'svg',
          caption: 'Figura 4.1 — Al retirar una pesa $x$ y $4$ unidades de cada platillo, la balanza permanece equilibrada y revela $2x = 8 \\implies x = 4$.',
          markup: BALANZA_ECUACION_SVG
        }
      ]
    },
    {
      id: 'sec-4-2',
      num: '4.2',
      title: 'Resolución sistemática con paréntesis y signos',
      summary: 'La receta ordenada de 5 pasos que evita improvisaciones y reduce a cero los errores de signo.',
      blocks: [
        {
          type: 'list',
          items: [
            '**Paso 1 (Eliminar paréntesis):** aplica distributividad desde los paréntesis más internos hacia afuera, vigilando signos negativos delante.',
            '**Paso 2 (Reducir en cada lado):** agrupa términos semejantes por separado en el miembro izquierdo y en el derecho antes de transponer.',
            '**Paso 3 (Reunir incógnitas y constantes):** lleva todos los términos con $x$ a un lado y todos los números al otro.',
            '**Paso 4 (Despejar $x$):** divide ambos lados por el coeficiente de $x$ (verificando que sea distinto de cero).',
            '**Paso 5 (Verificar y responder la pregunta):** reemplaza en la ecuación original y relee qué pide exactamente el problema (¿$x$, $2x$, la edad del padre o el perímetro?).'
          ]
        },
        {
          type: 'strategy',
          label: 'Estrategia PAES · Deja x donde su coeficiente quede positivo',
          text: 'En $3x + 12 = 7x - 8$, en vez de pasar $7x$ a la izquierda (generando $-4x$), pasa $3x$ a la derecha: $12 + 8 = 7x - 3x \\implies 20 = 4x \\implies x = 5$. Evitar coeficientes negativos elimina la mayoría de los errores finales de signo.'
        }
      ]
    },
    {
      id: 'sec-4-3',
      num: '4.3',
      title: 'Ecuaciones con fracciones y decimales',
      summary: 'Cómo borrar todos los denominadores en un paso multiplicando por el MCM y proteger numeradores tras un signo menos.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Sumar fracciones algebraicas una por una es lento y propenso a errores. El método profesional consiste en multiplicar **toda la ecuación** (incluidos los términos enteros que «no tienen fracción») por el **MCM de todos los denominadores**.'
        },
        {
          type: 'formula',
          label: 'Regla de oro · La raya fraccionaria actúa como paréntesis',
          text: '$$\\frac{2x - 1}{3} - \\frac{x - 4}{2} = 1 \\quad \\Big/ \\cdot 6 \\implies 2(2x - 1) - 3(x - 4) = 6$$'
        },
        {
          type: 'property',
          label: 'Cómo limpiar coeficientes decimales',
          text: 'Si una ecuación tiene decimales como $0,2x - 1,5 = 0,05x + 0,3$, multiplica **todos los términos** por la menor potencia de $10$ que los convierta en enteros (aquí $\\cdot 100$):\n$$20x - 150 = 5x + 30 \\implies 15x = 180 \\implies x = 12$$\n**Ojo:** recuerda multiplicar también los números enteros del enunciado.'
        }
      ]
    },
    {
      id: 'sec-4-4',
      num: '4.4',
      title: 'Análisis de soluciones de ax = b y ecuaciones literales',
      summary: 'Los tres destinos posibles de una ecuación lineal y cómo despejar la incógnita cuando intervienen parámetros.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Tras reducir cualquier ecuación de primer grado llegamos siempre a la forma canónica **$a \\cdot x = b$**. Dependiendo de los valores de $a$ y $b$, existen exactamente tres escenarios que el DEMRE pregunta con alta frecuencia en ítems de *Argumentar*.'
        },
        {
          type: 'svg',
          caption: 'Figura 4.2 — Los tres únicos resultados posibles al reducir una ecuación lineal a la forma $ax = b$.',
          markup: TRES_CASOS_SOLUCION_SVG
        },
        {
          type: 'property',
          label: 'Ecuaciones literales (con parámetro distinto de la incógnita)',
          text: 'Para despejar $x$ en una ecuación con letras como $ax - 3 = bx + 7$:\n1. Agrupa los términos con $x$: $ax - bx = 7 + 3$.\n2. Factoriza $x$: $x(a - b) = 10$.\n3. Divide exigiendo el denominador no nulo: $x = \\dfrac{10}{a - b}$, **siempre que $a \\neq b$**.'
        }
      ]
    },
    {
      id: 'sec-4-5',
      num: '4.5',
      title: 'Estrategia de planteo PAES: sobrantes, faltantes y edades',
      summary: 'Traducción estructurada de problemas clásicos del DEMRE a una ecuación limpia de una sola incógnita.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 4.3 — Esquema pasado–presente–futuro para problemas de edades. Al avanzar o retroceder $k$ años, todas las edades cambian en la misma cantidad.',
          markup: LINEA_TIEMPO_EDADES_SVG
        },
        {
          type: 'table',
          caption: 'Tabla 4.1 — Modelos de planteo más frecuentes en la PAES M1',
          headers: ['Tipo de problema', 'Cómo definir la incógnita', 'Ecuación típica'],
          rows: [
            ['Compra con sobrante / faltante', '$x$ = precio unitario (igualar dinero total)', '$7x + 1.500 = 10x - 900$'],
            ['Edades pasado/futuro', '$x$ = edad **actual** del menor', '$x + 5 = 2(x - 4)$'],
            ['Reparto entre 3 personas', 'Expresar las 3 partes en función de **una** letra', '$x + (x+2.000) + 2x = T$'],
            ['Fracciones sucesivas de un total', '$C$ = capacidad o total inicial', '$\\frac{1}{5}C + 12 = \\frac{1}{2}C$'],
            ['Consecutivos / pares', '$n-1,\\; n,\\; n+1$ (o $2k, 2k+2$)', '$(n-1)+n+(n+1) = 3n = S$']
          ]
        }
      ]
    },
    {
      id: 'sec-4-6',
      num: '4.6',
      title: 'Ecuaciones lineales en geometría y contextos cotidianos',
      summary: 'Unión directa del álgebra con perímetros, ángulos interiores y presupuestos semanales.',
      blocks: [
        {
          type: 'paragraph',
          text: 'En la PAES M1 muchas ecuaciones aparecen «disfrazadas» de geometría: ángulos que forman un par lineal ($\\alpha + \\beta = 180^\\circ$), ángulos interiores de un triángulo ($\\alpha + \\beta + \\gamma = 180^\\circ$), un ángulo recto ($\\alpha + \\beta = 90^\\circ$) o el perímetro de un polígono.'
        },
        {
          type: 'strategy',
          label: 'Estrategia PAES · ¡Nunca marques x sin releer la pregunta!',
          text: 'Si un problema dice *«el largo excede al ancho en $6\\text{ cm}$ y su perímetro es $44\\text{ cm}$»*, al hallar $x = 8$ encontraste el **ancho**. Si la pregunta pide el **largo** ($14$) o el **área** ($112$), el distractor A siempre pondrá el valor de $x = 8$ esperando un clic apresurado.'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'ex-4-1',
      code: 'Ejemplo 4.1',
      title: 'Ecuación con paréntesis anidados y signos negativos',
      difficulty: 'Básico',
      statement: 'Resuelve la ecuación:\n$$5x - 2(3x - 4) = 4 - (x - 10)$$',
      steps: [
        '**Paso 1: Eliminar paréntesis en ambos lados.**\n• Izquierda: $5x - 6x + 8 = -x + 8$.\n• Derecha: $4 - x + 10 = -x + 14$.',
        '**Paso 2: Analizar la ecuación reducida.**\n$$-x + 8 = -x + 14 \\implies 0x = 6$$',
        '**Paso 3: Interpretar el resultado.**\nLa proposición $0 = 6$ es **falsa para todo número real $x$**. Por lo tanto, la ecuación **no tiene solución** ($\\text{CS} = \\varnothing$).'
      ],
      answer: 'Sin solución ($\\text{CS} = \\varnothing$).',
      takeaway: 'Cuando la incógnita se cancela por completo, **no te asustes**: $0 = 0$ significa infinitas soluciones; $0 = \\text{distinto de } 0$ significa sin solución.'
    },
    {
      id: 'ex-4-2',
      code: 'Ejemplo 4.2',
      title: 'Ecuación fraccionaria con signo menos antes de la raya',
      difficulty: 'Intermedio',
      statement: 'Determina el valor de $x$ en:\n$$\\dfrac{2x - 1}{3} - \\dfrac{x - 4}{2} = 1$$',
      steps: [
        '**Paso 1: Multiplicar toda la ecuación por $\\text{MCM}(3, 2) = 6$.**\n$$6 \\cdot \\dfrac{2x - 1}{3} - 6 \\cdot \\dfrac{x - 4}{2} = 6 \\cdot 1$$\n$$2(2x - 1) - 3(x - 4) = 6$$',
        '**Paso 2: Distribuir protegiendo los signos.**\n$$4x - 2 - 3x + 12 = 6$$',
        '**Paso 3: Reducir y despejar $x$.**\n$$x + 10 = 6 \\implies x = -4$$',
        '**Paso 4: Verificar en la ecuación original.**\n$\\dfrac{2(-4) - 1}{3} - \\dfrac{-4 - 4}{2} = \\dfrac{-9}{3} - \\dfrac{-8}{2} = -3 - (-4) = -3 + 4 = 1$. ✓'
      ],
      answer: '$x = -4$.',
      takeaway: 'Encerrar siempre el numerador entre paréntesis al multiplicar por el MCM evita olvidar el cambio de signo sobre $-4$.'
    },
    {
      id: 'ex-4-3',
      code: 'Ejemplo 4.3',
      title: 'Condición de parámetro para ecuación sin solución',
      difficulty: 'Intermedio',
      statement: '¿Para qué valor real de $k$ la ecuación $(k - 3)x + 2x = 8 + kx$ **no tiene solución**?',
      steps: [
        '**Paso 1: Reunir todos los términos con $x$ al lado izquierdo.**\n$$(k - 3)x + 2x - kx = 8$$',
        '**Paso 2: Reducir y factorizar $x$.**\n$$(k - 3 + 2 - k)x = 8 \\implies -x = 8$$',
        '**Paso 3: Revisar la variante con parámetro no cancelado.**\nSi en cambio tuviéramos $(2k - 6)x = 12$:\nPara no tener solución se requiere $a = 0$ y $b \\neq 0$. Como $b = 12 \\neq 0$, basta exigir:\n$$2k - 6 = 0 \\implies k = 3$$'
      ],
      answer: 'En $(2k - 6)x = 12$, no tiene solución cuando **$k = 3$** (mientras que en $(k - 3)x + 2x = 8 + kx$, el parámetro se cancela y siempre tiene solución única $x = -8$).',
      takeaway: 'Para estudiar un parámetro $k$, **reduce siempre a la forma $ax = b$** antes de imponer $a = 0$.'
    },
    {
      id: 'ex-4-4',
      code: 'Ejemplo 4.4',
      title: 'Problema de compra con sobrante y faltante (estilo DEMRE)',
      difficulty: 'Tipo PAES',
      statement: 'Con el dinero que lleva, Daniela puede comprar exactamente $7$ lápices del mismo tipo y le sobran \\$1.500. Si en cambio quisiera comprar $10$ de esos mismos lápices, le faltarían \\$900. ¿Cuánto cuesta **cada lápiz** y cuánto dinero lleva Daniela?',
      steps: [
        '**Paso 1: Definir la incógnita y expresar el dinero total de dos formas.**\nSea $p$ el precio de cada lápiz (en pesos):\n• Con $7$ lápices sobran \\$1.500 $\\implies \\text{Dinero} = 7p + 1.500$.\n• Con $10$ lápices faltan \\$900 $\\implies \\text{Dinero} = 10p - 900$.',
        '**Paso 2: Igualar ambas expresiones del mismo dinero.**\n$$7p + 1.500 = 10p - 900$$',
        '**Paso 3: Resolver la ecuación manteniendo el coeficiente de $p$ positivo.**\n$$1.500 + 900 = 10p - 7p \\implies 2.400 = 3p \\implies p = \\$800$$',
        '**Paso 4: Calcular el dinero total y comprobar.**\nDinero $= 7(800) + 1.500 = 5.600 + 1.500 = \\$7.100$.\nComprobación: $10(800) - 900 = 8.000 - 900 = \\$7.100$. ✓'
      ],
      answer: 'Cada lápiz cuesta \\$800 y Daniela lleva \\$7.100.',
      takeaway: 'Atajo instantáneo: **$3$ lápices adicionales = sobrante + faltante = $1.500 + 900 = 2.400$** $\\implies$ **$1$ lápiz = \\$800**.'
    },
    {
      id: 'ex-4-5',
      code: 'Ejemplo 4.5',
      title: 'Problema de edades con pasado y futuro',
      difficulty: 'Avanzado',
      statement: 'Actualmente, la edad de Sofía es el **triple** de la edad de su hermano Tomás. Dentro de $6$ años, la edad de Sofía será exactamente el **doble** de la edad de Tomás. ¿Qué edad tiene cada uno hoy?',
      steps: [
        '**Paso 1: Definir las edades actuales (hoy).**\n• Tomás hoy: $x$ años.\n• Sofía hoy: $3x$ años.',
        '**Paso 2: Avanzar ambas edades $6$ años hacia el futuro.**\n• Tomás en $6$ años: $x + 6$.\n• Sofía en $6$ años: $3x + 6$.',
        '**Paso 3: Plantear la condición del futuro con paréntesis.**\n$$3x + 6 = 2(x + 6) \\implies 3x + 6 = 2x + 12 \\implies x = 6$$',
        '**Paso 4: Responder con las edades actuales y verificar.**\n• Tomás hoy: **$6$ años**; Sofía hoy: $3(6) =$ **$18$ años**.\n• En $6$ años tendrán $12$ y $24$ años ($24 = 2 \\cdot 12$). ✓'
      ],
      answer: 'Tomás tiene $6$ años y Sofía tiene $18$ años.',
      takeaway: 'En problemas de edades, **ambas** personas envejecen $+6$ años; olvidar sumar $6$ dentro del paréntesis es la trampa número uno.'
    }
  ],
  demreQuestionIds: ['M1-2026-31', 'M1-REG26-32', 'M1-2027-29', 'M1-ST-30'],
  traps: [
    {
      title: 'No distribuir el signo menos ante una raya de fracción',
      wrong: '$-\\dfrac{x - 4}{2} = \\dfrac{-x - 4}{2}$',
      right: '$-\\dfrac{x - 4}{2} = \\dfrac{-x + 4}{2}$',
      explanation: 'La raya fraccionaria agrupa todo el numerador como un paréntesis: el signo menos invierte tanto a $x$ como a $-4$.'
    },
    {
      title: 'Olvidar multiplicar los términos enteros por el MCM',
      wrong: '$\\frac{x}{3} + 2 = \\frac{5}{3} \\implies x + 2 = 5$',
      right: '$\\frac{x}{3} + 2 = \\frac{5}{3} \\implies x + 6 = 5 \\implies x = -1$',
      explanation: 'Para mantener el equilibrio de la balanza, **todos** los términos de ambos lados se deben multiplicar por el MCM ($3$).'
    },
    {
      title: 'Restar solo a una persona en problemas de edades',
      wrong: '«En $5$ años será el doble»: $3x + 5 = 2x$',
      right: '$3x + 5 = 2(x + 5)$',
      explanation: 'El tiempo avanza exactamente igual para ambas personas; si a Sofía se le suman $5$ años, a Tomás también.'
    },
    {
      title: 'Marcar el valor de x sin leer qué pregunta el enunciado',
      wrong: 'Piden «el mayor» o «el dinero total», y se marca $x$',
      right: 'Reevaluar $x$ en la expresión pedida antes de responder',
      explanation: 'En la PAES, el valor intermedio $x$ casi siempre figura entre los distractores.'
    }
  ],
  formulas: [
    {
      groupTitle: 'Estructura y equivalencia de ecuaciones',
      items: [
        { name: 'Forma canónica lineal', expr: '$ax + b = 0 \\iff ax = -b$', note: 'Grado $1$ si y solo si $a \\neq 0$' },
        { name: 'Propiedad aditiva', expr: '$A = B \\iff A \\pm c = B \\pm c$', note: 'Conserva el conjunto solución' },
        { name: 'Propiedad multiplicativa', expr: '$A = B \\iff cA = cB \\quad (c \\neq 0)$', note: 'Nunca multipliques ni dividas por $0$' },
        { name: 'Comprobación exacta', expr: '$\\text{MI}(x_0) = \\text{MD}(x_0)$', note: 'Evalúa siempre en la ecuación inicial' }
      ]
    },
    {
      groupTitle: 'Eliminación de fracciones y decimales',
      items: [
        { name: 'Ecuación fraccionaria', expr: 'Multiplicar **toda** la igualdad por $\\text{MCM}$', note: 'Incluye términos enteros sin fracción' },
        { name: 'Signo ante fracción', expr: '$-\\dfrac{A - B}{c} = \\dfrac{-A + B}{c}$', note: 'La raya actúa como paréntesis' },
        { name: 'Proporción lineal', expr: '$\\dfrac{ax + b}{c} = \\dfrac{dx + e}{f} \\iff f(ax+b)=c(dx+e)$', note: 'Productos cruzados ($c, f \\neq 0$)' },
        { name: 'Ecuación con decimales', expr: 'Multiplicar por $10^n$', note: 'Según la mayor cantidad de decimales' }
      ]
    },
    {
      groupTitle: 'Clasificación de soluciones de $ax = b$',
      items: [
        { name: 'Solución única', expr: '$a \\neq 0 \\implies x = \\dfrac{b}{a}$', note: 'Compatible determinada ($\\text{CS} = \\{b/a\\}$)' },
        { name: 'Infinitas soluciones', expr: '$a = 0 \\text{ y } b = 0 \\; (0x = 0)$', note: 'Identidad ($\\text{CS} = \\mathbb{R}$)' },
        { name: 'Sin solución', expr: '$a = 0 \\text{ y } b \\neq 0 \\; (0x = b)$', note: 'Incompatible ($\\text{CS} = \\varnothing$)' },
        { name: 'En $a_1 x + b_1 = a_2 x + b_2$', expr: 'Sin sol.: $a_1 = a_2$ y $b_1 \\neq b_2$', note: 'Infinitas: $a_1 = a_2$ y $b_1 = b_2$' }
      ]
    },
    {
      groupTitle: 'Ecuaciones literales y despeje',
      items: [
        { name: 'Despeje general', expr: '$ax + b = cx + d \\implies x = \\dfrac{d - b}{a - c}$', note: 'Restricción: $a \\neq c$' },
        { name: 'Factorización previa', expr: '$px + qx = r \\implies x = \\dfrac{r}{p + q}$', note: 'Restricción: $p + q \\neq 0$' },
        { name: 'Término en denominador', expr: '$\\dfrac{a}{x} = b \\implies x = \\dfrac{a}{b}$', note: 'Exige $x \\neq 0$ y $b \\neq 0$' },
        { name: 'Cambio recíproco', expr: '$\\dfrac{1}{x} + \\dfrac{1}{y} = \\dfrac{1}{t} \\implies t = \\dfrac{xy}{x+y}$', note: 'Fórmula de trabajo conjunto' }
      ]
    },
    {
      groupTitle: 'Diccionario de planteo verbal PAES',
      items: [
        { name: '«Excede en $k$»', expr: '$A - B = k \\iff A = B + k$', note: '$A$ es mayor que $B$ en $k$' },
        { name: 'Compra sobra / falta', expr: '$n_1 p + S = n_2 p - F$', note: 'Atajo: $p = \\dfrac{S + F}{n_2 - n_1}$' },
        { name: 'Consecutivos ($3$)', expr: '$n - 1,\\; n,\\; n + 1$', note: 'Suma $= 3n$' },
        { name: 'Pares / impares consec.', expr: '$x,\\; x + 2,\\; x + 4$', note: 'Siempre saltan de $2$ en $2$' },
        { name: 'Fracción del resto', expr: 'Gasta $\\frac{a}{b}$ $\\Rightarrow$ queda $\\left(1 - \\frac{a}{b}\\right)T$', note: 'Aplica sobre el saldo actual' }
      ]
    },
    {
      groupTitle: 'Modelos de edades y mezcla',
      items: [
        { name: 'Traslación temporal', expr: 'Hace $k$: $(a-k)$; En $m$: $(a+m)$', note: 'Aplica a **todas** las personas' },
        { name: 'Diferencia invariante', expr: '$(a + m) - (b + m) = a - b$', note: 'La diferencia de edades nunca cambia' },
        { name: 'Suma de edades futuras', expr: 'En $m$ años: $S_{\\text{fut}} = S_{\\text{hoy}} + 2m$', note: 'Para $n$ personas: $+n \\cdot m$' },
        { name: 'Promedio lineal', expr: '$\\bar{x} = \\dfrac{x_1 + \\dots + x_n}{n}$', note: 'Suma exigida $= n \\cdot \\bar{x}$' }
      ]
    },
    {
      groupTitle: 'Geometría y movimiento lineal',
      items: [
        { name: 'Ángulos suplementarios', expr: '$\\alpha + \\beta = 180^\\circ$', note: 'Complementarios: $\\alpha + \\beta = 90^\\circ$' },
        { name: 'Triángulo interior', expr: '$\\alpha + \\beta + \\gamma = 180^\\circ$', note: 'Cuadrilátero: $360^\\circ$' },
        { name: 'Perímetro rectangular', expr: '$2L + 2A = P \\iff L + A = \\dfrac{P}{2}$', note: 'Usa $P/2$ para ecuaciones cortas' },
        { name: 'Encuentro (opuestos)', expr: '$(v_1 + v_2) \\cdot t = d$', note: 'Alcance (mismo sentido): $(v_1 - v_2)t = d_0$' },
        { name: 'Ahorro / cuota fija', expr: '$T = C_0 + c \\cdot n$', note: 'Despeje: $n = \\dfrac{T - C_0}{c}$' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-alg4-1',
      prompt: '¿Cuál es la solución de $\\dfrac{x - 1}{2} - \\dfrac{x - 3}{4} = 2$?',
      options: [
        { id: 'A', text: '$x = 3$' },
        { id: 'B', text: '$x = 5$' },
        { id: 'C', text: '$x = 7$' },
        { id: 'D', text: '$x = 13$' }
      ],
      correct: 'C',
      explanation: 'Multiplicando por $4$: $2(x-1) - (x-3) = 8 \\implies 2x - 2 - x + 3 = 8 \\implies x + 1 = 8 \\implies x = 7$.'
    },
    {
      id: 'qc-alg4-2',
      prompt: '¿Para qué valor de $m$ la ecuación $(m - 4)x = 10$ **no tiene solución**?',
      options: [
        { id: 'A', text: '$m = 0$' },
        { id: 'B', text: '$m = 4$' },
        { id: 'C', text: '$m = -4$' },
        { id: 'D', text: '$m = 10$' }
      ],
      correct: 'B',
      explanation: 'Si $m = 4$ queda $0x = 10$, que es una contradicción imposible ($\\text{CS} = \\varnothing$).'
    },
    {
      id: 'qc-alg4-3',
      prompt: 'Un padre tiene $38$ años y su hijo $10$. ¿Dentro de cuántos años la edad del padre será el **doble** de la del hijo?',
      options: [
        { id: 'A', text: '$14$ años' },
        { id: 'B', text: '$16$ años' },
        { id: 'C', text: '$18$ años' },
        { id: 'D', text: '$20$ años' }
      ],
      correct: 'C',
      explanation: '$38 + t = 2(10 + t) \\implies 38 + t = 20 + 2t \\implies t = 18$ años (tendrán $56$ y $28$ años).'
    }
  ],
  guideTheory: {
    objective: 'Resolver ecuaciones lineales con coeficientes enteros, fraccionarios y literales, analizar su conjunto solución y modelar problemas cotidianos y geométricos conforme al Temario Oficial PAES M1.',
    intro: 'Una **ecuación de primer grado** es una igualdad reducible a $ax = b$. Resolverla consiste en aislar la incógnita aplicando operaciones inversas **simultáneamente** en ambos lados para mantener el equilibrio.',
    sections: [
      {
        num: '0.1',
        title: 'Principio de la Balanza y Ruta de 5 Pasos',
        layout: 'side',
        items: [
          {
            type: 'steps',
            items: [
              '**1.** Elimina paréntesis desde adentro hacia afuera.',
              '**2.** Si hay fracciones o decimales, multiplica **todo** por el MCM o por $10^n$.',
              '**3.** Reduce semejantes en cada lado.',
              '**4.** Reúne las $x$ donde su coeficiente quede positivo y despeja.',
              '**5.** Verifica en la ecuación inicial y relee qué pide la pregunta.'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 226 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Balanza equilibrada 3x + 4 = x + 12">
          <rect x="0" y="0" width="226" height="112" fill="#FFFFFF"/>
          <polygon points="98,94 128,94 113,66" fill="#1E4E79"/>
          <line x1="22" y1="66" x2="204" y2="66" stroke="#111111" stroke-width="2.6"/>
          <circle cx="113" cy="66" r="4" fill="#A61C1C"/>
          <line x1="40" y1="66" x2="40" y2="52" stroke="#111111" stroke-width="1.2"/>
          <line x1="186" y1="66" x2="186" y2="52" stroke="#111111" stroke-width="1.2"/>
          <rect x="14" y="48" width="52" height="5" rx="2" fill="#111111"/>
          <rect x="160" y="48" width="52" height="5" rx="2" fill="#111111"/>
          <rect x="16" y="28" width="30" height="20" rx="2" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.2"/>
          <text x="31" y="42" font-family="IBM Plex Mono, monospace" font-size="8.4" font-weight="700" fill="#1E4E79" text-anchor="middle">3x</text>
          <rect x="49" y="32" width="15" height="16" rx="2" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.1"/>
          <text x="56.5" y="43" font-family="IBM Plex Mono, monospace" font-size="8" font-weight="700" fill="#1B6B4A" text-anchor="middle">4</text>
          <rect x="163" y="28" width="20" height="20" rx="2" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.2"/>
          <text x="173" y="42" font-family="IBM Plex Mono, monospace" font-size="8.4" font-weight="700" fill="#1E4E79" text-anchor="middle">x</text>
          <rect x="186" y="30" width="24" height="18" rx="2" fill="#FCECEC" stroke="#A61C1C" stroke-width="1.1"/>
          <text x="198" y="42" font-family="IBM Plex Mono, monospace" font-size="8.2" font-weight="700" fill="#A61C1C" text-anchor="middle">12</text>
          <text x="113" y="107" font-family="IBM Plex Mono, monospace" font-size="8.2" font-weight="700" fill="#111111" text-anchor="middle">3x + 4 = x + 12  ⇒  x = 4</text>
        </svg>`,
        sideCaption: 'Equilibrio en ambos platillos'
      },
      {
        num: '0.2',
        title: 'Fracciones y Signo Ante Raya Fraccionaria',
        items: [
          {
            type: 'boxed',
            formula: '$\\dfrac{2x - 1}{3} - \\dfrac{x - 4}{2} = 1 \\;\\Big/\\cdot 6 \\implies 2(2x - 1) - 3(x - 4) = 6$',
            note: 'El signo menos afecta a **todo** el numerador $(x - 4)$, nunca solo a $x$.'
          }
        ]
      },
      {
        num: '0.3',
        title: 'Clasificación de Soluciones de ax = b',
        items: [
          {
            type: 'table',
            headers: ['Condición', 'Forma reducida', 'Cantidad de soluciones', 'Ejemplo'],
            rows: [
              ['$a \\neq 0$', '$x = b/a$', '**Única solución**', '$4x = 12 \\implies x = 3$'],
              ['$a = 0$ y $b = 0$', '$0x = 0$', '**Infinitas** ($\\mathbb{R}$)', '$2(x+1) = 2x + 2$'],
              ['$a = 0$ y $b \\neq 0$', '$0x = b$', '**Ninguna** ($\\varnothing$)', '$x + 3 = x - 1$']
            ]
          },
          {
            type: 'svg',
            markup: `<svg viewBox="0 0 465 56" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flujo de decisión para ax = b">
              <rect x="0" y="0" width="465" height="56" fill="#FFFFFF"/>
              <rect x="6" y="10" width="90" height="36" rx="5" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.2"/>
              <text x="51" y="32" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#1E4E79" text-anchor="middle">ax = b</text>
              <line x1="96" y1="28" x2="118" y2="28" stroke="#111111" stroke-width="1.2"/>
              <polygon points="116,25 116,31 122,28" fill="#111111"/>
              <rect x="122" y="10" width="106" height="36" rx="5" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.2"/>
              <text x="175" y="25" font-family="IBM Plex Sans, sans-serif" font-size="7.8" font-weight="700" fill="#1B6B4A" text-anchor="middle">a ≠ 0</text>
              <text x="175" y="38" font-family="IBM Plex Mono, monospace" font-size="8.2" fill="#111111" text-anchor="middle">1 sol: x = b/a</text>
              <rect x="238" y="10" width="108" height="36" rx="5" fill="#FEF3C7" stroke="#92400E" stroke-width="1.2"/>
              <text x="292" y="25" font-family="IBM Plex Sans, sans-serif" font-size="7.8" font-weight="700" fill="#92400E" text-anchor="middle">a = 0 y b = 0</text>
              <text x="292" y="38" font-family="IBM Plex Mono, monospace" font-size="8.2" fill="#111111" text-anchor="middle">∞ sol (ℝ)</text>
              <rect x="356" y="10" width="103" height="36" rx="5" fill="#FCECEC" stroke="#A61C1C" stroke-width="1.2"/>
              <text x="407" y="25" font-family="IBM Plex Sans, sans-serif" font-size="7.8" font-weight="700" fill="#A61C1C" text-anchor="middle">a = 0 y b ≠ 0</text>
              <text x="407" y="38" font-family="IBM Plex Mono, monospace" font-size="8.2" fill="#111111" text-anchor="middle">0 sol (∅)</text>
            </svg>`
          }
        ]
      },
      {
        num: '0.4',
        title: 'Atajos de Planteo PAES',
        items: [
          {
            type: 'table',
            headers: ['Contexto', 'Relación clave'],
            rows: [
              ['Compra con sobrante $S$ y faltante $F$', '$n_1 p + S = n_2 p - F \\implies p = \\dfrac{S + F}{n_2 - n_1}$'],
              ['Edades en $m$ años más', 'Ambas personas suman $+m$ (la diferencia no cambia)'],
              ['Rectángulo con perímetro $P$', 'Usa $L + A = P/2$ en lugar de $2L + 2A = P$']
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**Al multiplicar por el MCM, no olvides los enteros:** en $\\frac{x}{2} + 3 = \\frac{5}{2}$, multiplicar por $2$ da $x + 6 = 5$, **no** $x + 3 = 5$.',
      '**Prohibido dividir por una expresión con $x$:** si tienes $3x = 5x$, **no** dividas por $x$; resta $3x$ y obtendrás $0 = 2x \\implies x = 0$.',
      '**En ecuaciones con parámetros ($kx = 6$),** evalúa siempre cuándo el coeficiente $k$ se anula ($k = 0 \\Rightarrow$ sin solución).',
      '**Verifica con la pregunta final:** si te piden el *precio de 3 lápices*, *la edad del mayor* o *el dinero que llevaba*, jamás te detengas en $x$.'
    ]
  },
  guideExercises: [
    {
      id: 'g-alg4-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'La balanza de la figura se encuentra en perfecto equilibrio. Cada bloque etiquetado con $x$ tiene la misma masa en kilogramos y las pesas circulares indican su masa exacta. ¿Cuál es el valor de **$2x + 3$**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 138" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Balanza equilibrada con 4x + 5 a la izquierda y 2x + 17 a la derecha">
        <rect x="0" y="0" width="465" height="138" fill="#FFFFFF"/>
        <polygon points="212,118 252,118 232,84" fill="#1E4E79"/>
        <line x1="78" y1="84" x2="386" y2="84" stroke="#111111" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="232" cy="84" r="5" fill="#A61C1C"/>
        <line x1="108" y1="84" x2="108" y2="66" stroke="#111111" stroke-width="1.4"/>
        <line x1="356" y1="84" x2="356" y2="66" stroke="#111111" stroke-width="1.4"/>
        <rect x="42" y="61" width="132" height="6" rx="3" fill="#111111"/>
        <rect x="290" y="61" width="132" height="6" rx="3" fill="#111111"/>
        <!-- Izq: 4 bloques x + pesa 5 -->
        <g fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.3">
          <rect x="48" y="34" width="21" height="27" rx="3"/><rect x="72" y="34" width="21" height="27" rx="3"/>
          <rect x="96" y="34" width="21" height="27" rx="3"/><rect x="120" y="34" width="21" height="27" rx="3"/>
        </g>
        <g font-family="Newsreader, Georgia, serif" font-size="13" font-weight="700" font-style="italic" fill="#1E4E79" text-anchor="middle">
          <text x="58.5" y="52">x</text><text x="82.5" y="52">x</text><text x="106.5" y="52">x</text><text x="130.5" y="52">x</text>
        </g>
        <circle cx="158" cy="46" r="14" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.3"/>
        <text x="158" y="50" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#1B6B4A" text-anchor="middle">5</text>
        <!-- Der: 2 bloques x + pesa 17 -->
        <g fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.3">
          <rect x="298" y="34" width="21" height="27" rx="3"/><rect x="322" y="34" width="21" height="27" rx="3"/>
        </g>
        <g font-family="Newsreader, Georgia, serif" font-size="13" font-weight="700" font-style="italic" fill="#1E4E79" text-anchor="middle">
          <text x="308.5" y="52">x</text><text x="332.5" y="52">x</text>
        </g>
        <circle cx="378" cy="43" r="17" fill="#FCECEC" stroke="#A61C1C" stroke-width="1.3"/>
        <text x="378" y="47" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#A61C1C" text-anchor="middle">17</text>
        <text x="232" y="133" font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#333333" text-anchor="middle">Masas en kilogramos (balanza en equilibrio horizontal)</text>
      </svg>`,
      options: [
        { id: 'A', text: '$6$' },
        { id: 'B', text: '$11$' },
        { id: 'C', text: '$15$' },
        { id: 'D', text: '$25$' }
      ],
      correct: 'C',
      hint: 'Plantea $4x + 5 = 2x + 17$, despeja $x$ y luego evalúa **$2x + 3$** (no te detengas en $x$).',
      answer: 'C) $15$',
      steps: [
        '**Paso 1: Traducir el equilibrio de la balanza a una ecuación.**\n• Platillo izquierdo: $4$ bloques $x$ y una pesa de $5$ $\\implies 4x + 5$.\n• Platillo derecho: $2$ bloques $x$ y una pesa de $17$ $\\implies 2x + 17$.\n$$4x + 5 = 2x + 17$$',
        '**Paso 2: Despejar la masa $x$ de cada bloque.**\n$$4x - 2x = 17 - 5 \\implies 2x = 12 \\implies x = 6\\text{ kg}$$',
        '**Paso 3: Evaluar la expresión pedida $2x + 3$.**\n$$2(6) + 3 = 12 + 3 = 15$$\nLa respuesta correcta es **$15$** (Alternativa C).'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando la pregunta pide $2x + 3$ en vez de $x$, ¡ni siquiera necesitas dividir $2x = 12$! Reemplaza directamente $2x = 12 \\implies 12 + 3 = 15$.\n\n**Análisis de distractores:**\n• **Opción A ($6$):** Es el valor de $x$ sin evaluar la expresión pedida $2x + 3$.\n• **Opción B ($11$):** Surge de restar $17 - 5 = 12$ y dividir mal, o resolver $2x = 8$ ($x = 4 \\Rightarrow 2(4) + 3 = 11$).\n• **Opción D ($25$):** Resulta de sumar $17 + 5 = 22 \\implies 2x = 22 \\implies 2x + 3 = 25$ (error de signo al transponer $+5$).'
    },
    {
      id: 'g-alg4-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'En el triángulo mostrado, las medidas de sus ángulos interiores están expresadas en grados sexagesimales. ¿Cuál es la medida exacta del **ángulo mayor** del triángulo?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo con ángulos interiores x, 2x+10 y 3x-10">
        <rect x="0" y="0" width="218" height="156" fill="#FFFFFF"/>
        <polygon points="24,126 196,126 132,26" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.8"/>
        <g font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#111111">
          <text x="48" y="118">x</text>
          <text x="150" y="118" text-anchor="middle" fill="#A61C1C">3x−10°</text>
          <text x="128" y="48" text-anchor="middle" fill="#1B6B4A">2x+10°</text>
        </g>
        <text x="110" y="146" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#333333" text-anchor="middle">Suma de ángulos interiores = 180°</text>
      </svg>`,
      options: [
        { id: 'A', text: '$30^\\circ$' },
        { id: 'B', text: '$60^\\circ$' },
        { id: 'C', text: '$70^\\circ$' },
        { id: 'D', text: '$80^\\circ$' }
      ],
      correct: 'D',
      hint: 'Suma los tres ángulos e iguala a $180^\\circ$; luego reemplaza $x$ en **los tres** para comparar.',
      answer: 'D) $80^\\circ$',
      steps: [
        '**Paso 1: Plantear la suma de ángulos interiores igual a $180^\\circ$.**\n$$x + (2x + 10) + (3x - 10) = 180$$',
        '**Paso 2: Reducir y despejar $x$.**\nLos términos $+10$ y $-10$ se anulan:\n$$6x = 180 \\implies x = 30^\\circ$$',
        '**Paso 3: Calcular los tres ángulos e identificar el mayor.**\n• Ángulo 1: $30^\\circ$.\n• Ángulo 2: $2(30) + 10 = 70^\\circ$.\n• Ángulo 3: $3(30) - 10 = 80^\\circ$.\nSuma: $30 + 70 + 80 = 180^\\circ$. ✓ El mayor mide **$80^\\circ$** (Alternativa D).'
      ],
      demreTip: '**Estrategia DEMRE:** En triángulos con incógnita $x$, evalúa **siempre los tres ángulos** al final y verifica que sumen exactamente $180^\\circ$.\n\n**Análisis de distractores:**\n• **Opción A ($30^\\circ$):** Corresponde al valor de $x$ (ángulo menor), no al mayor.\n• **Opción B ($60^\\circ$):** Evalúa $2x$ olvidando sumar $+10^\\circ$ o $3x$ sin comparar bien.\n• **Opción C ($70^\\circ$):** Corresponde al ángulo **intermedio** ($2x + 10$), superado por $3x - 10 = 80^\\circ$.'
    },
    {
      id: 'g-alg4-3',
      num: 3,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Un estanque cilíndrico contiene agua hasta la **quinta parte** de su capacidad máxima. Al agregar $24$ litros de agua, el nivel alcanza exactamente la **mitad** de su capacidad, como ilustra la figura. ¿Cuál es la capacidad máxima del estanque?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 212 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Estanque pasando de 1/5 a 1/2 de capacidad al sumar 24 litros">
        <rect x="0" y="0" width="212" height="152" fill="#FFFFFF"/>
        <rect x="52" y="16" width="84" height="114" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="1.6"/>
        <!-- 1/5 lleno -->
        <rect x="53" y="107" width="82" height="22" fill="#93C5FD"/>
        <!-- +24L hasta 1/2 -->
        <rect x="53" y="73" width="82" height="34" fill="#DBEAFE"/>
        <line x1="52" y1="73" x2="136" y2="73" stroke="#1E4E79" stroke-width="1.5" stroke-dasharray="4,2"/>
        <line x1="52" y1="107" x2="136" y2="107" stroke="#111111" stroke-width="1.2"/>
        <g font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#111111">
          <text x="142" y="21">C (total)</text>
          <text x="142" y="76" fill="#1E4E79">C / 2</text>
          <text x="142" y="110">C / 5</text>
          <text x="94" y="94" text-anchor="middle" fill="#1E4E79">+24 L</text>
          <text x="45" y="122" text-anchor="end" font-size="7.8">Inicial</text>
        </g>
        <text x="106" y="144" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#333333" text-anchor="middle">Diferencia de nivel: 1/2 − 1/5</text>
      </svg>`,
      options: [
        { id: 'A', text: '$48$ litros' },
        { id: 'B', text: '$60$ litros' },
        { id: 'C', text: '$80$ litros' },
        { id: 'D', text: '$120$ litros' }
      ],
      correct: 'C',
      hint: 'Plantea $\\frac{C}{5} + 24 = \\frac{C}{2}$ y multiplica toda la ecuación por $\\text{MCM}(5, 2) = 10$.',
      answer: 'C) $80$ litros',
      steps: [
        '**Paso 1: Plantear la ecuación con la capacidad total $C$.**\n$$\\dfrac{C}{5} + 24 = \\dfrac{C}{2}$$',
        '**Paso 2: Multiplicar toda la ecuación por $\\text{MCM}(5, 2) = 10$.**\n$$2C + 240 = 5C$$',
        '**Paso 3: Despejar $C$.**\n$$240 = 5C - 2C \\implies 3C = 240 \\implies C = 80\\text{ litros}$$',
        '**Paso 4: Verificar.**\n$\\frac{1}{5}(80) = 16\\text{ L}$. Sumando $24\\text{ L}$: $16 + 24 = 40\\text{ L}$, que es exactamente la mitad de $80\\text{ L}$. ✓ Alternativa **C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Restar fracciones directamente: $\\frac{1}{2} - \\frac{1}{5} = \\frac{3}{10}$ del estanque equivale a $24\\text{ L}$, luego $C = 24 \\cdot \\frac{10}{3} = 80\\text{ L}$.\n\n**Análisis de distractores:**\n• **Opción A ($48$):** Duplica $24$ creyendo que $24$ litros representan la mitad completa del estanque.\n• **Opción B ($60$):** Error al restar fracciones (confunde $\\frac{1}{2} - \\frac{1}{5}$ con $\\frac{2}{5}$).\n• **Opción D ($120$):** Multiplica $24 \\cdot 5 = 120$, asumiendo que $24$ litros equivalen a un quinto.'
    },
    {
      id: 'g-alg4-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para resolver la ecuación $\\dfrac{x + 2}{3} - \\dfrac{x - 5}{2} = 1$, un estudiante realiza los siguientes pasos, cometiendo un error:\n• **Paso 1:** multiplica toda la ecuación por $6$, obteniendo $2(x + 2) - 3(x - 5) = 6$.\n• **Paso 2:** distribuye los factores, escribiendo $2x + 4 - 3x - 15 = 6$.\n• **Paso 3:** reduce términos semejantes, obteniendo $-x - 11 = 6$.\n• **Paso 4:** despeja $x$, llegando a $x = -17$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'B',
      hint: 'Revisa con lupa el signo de $-3 \\cdot (-5)$ al distribuir en el Paso 2.',
      answer: 'B) En el Paso 2',
      steps: [
        '**Paso 1: Auditar el Paso 1.**\n$\\text{MCM}(3, 2) = 6$. Multiplicando todos los términos por $6$: $2(x+2) - 3(x-5) = 6$. **El Paso 1 es correcto.**',
        '**Paso 2: Auditar el Paso 2 (aquí está el primer error).**\nAl distribuir $-3$ sobre $(x - 5)$:\n$$-3 \\cdot x = -3x, \\qquad -3 \\cdot (-5) = +15$$\nEl estudiante escribió **$-15$** en vez de **$+15$**. El primer error está **en el Paso 2** (Alternativa B).',
        '**Paso 3: Obtener la solución verdadera.**\n$$2x + 4 - 3x + 15 = 6 \\implies -x + 19 = 6 \\implies x = 13$$\nComprobación: $\\frac{15}{3} - \\frac{8}{2} = 5 - 4 = 1$. ✓'
      ],
      demreTip: '**Estrategia DEMRE:** En ítems de *Argumentar* con ecuaciones fraccionarias, la mayoría de los errores plantados por el DEMRE está en el **signo del segundo término tras un menos**.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** La multiplicación por $6$ incluyó correctamente ambos numeradores y el entero $1$ de la derecha.\n• **Opción C (Paso 3):** Respecto al Paso 2 erróneo, $2x - 3x = -x$ y $4 - 15 = -11$ sí coinciden.\n• **Opción D (Paso 4):** Respecto al Paso 3 erróneo, $-x = 17 \\implies x = -17$ está bien despejado.'
    },
    {
      id: 'g-alg4-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'En un paseo escolar, el costo total del arriendo de un bus se reparte en partes iguales entre todos los estudiantes asistentes. Si asisten **$32$ estudiantes**, cada uno paga \\$6.000 más que si asistieran **$40$ estudiantes**. ¿Cuál es el **costo total** del arriendo del bus?',
      options: [
        { id: 'A', text: '\\$720.000' },
        { id: 'B', text: '\\$840.000' },
        { id: 'C', text: '\\$960.000' },
        { id: 'D', text: '\\$1.200.000' }
      ],
      correct: 'C',
      hint: 'Sea $T$ el costo total: plantea $\\dfrac{T}{32} - \\dfrac{T}{40} = 6.000$ y multiplica por $\\text{MCM}(32, 40) = 160$.',
      answer: 'C) \\$960.000',
      steps: [
        '**Paso 1: Expresar la cuota por estudiante en ambos escenarios.**\nSea $T$ el costo total del bus (en pesos):\n• Con $32$ alumnos: $\\dfrac{T}{32}$.\n• Con $40$ alumnos: $\\dfrac{T}{40}$.',
        '**Paso 2: Plantear la diferencia de \\$6.000.**\n$$\\dfrac{T}{32} - \\dfrac{T}{40} = 6.000$$',
        '**Paso 3: Multiplicar toda la ecuación por $\\text{MCM}(32, 40) = 160$.**\n$$5T - 4T = 6.000 \\cdot 160 \\implies T = \\$960.000$$',
        '**Paso 4: Verificar.**\n$960.000 : 32 = \\$30.000$; $960.000 : 40 = \\$24.000$. Diferencia $= \\$6.000$ exactos. ✓ Alternativa **C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Descompón $32 = 8 \\cdot 4$ y $40 = 8 \\cdot 5$, así hallas $\\text{MCM} = 8 \\cdot 4 \\cdot 5 = 160$ mentalmente y en un paso.\n\n**Análisis de distractores:**\n• **Opción A (\\$720.000):** Da cuotas de \\$22.500 y \\$18.000 (diferencia \\$4.500, no \\$6.000).\n• **Opción B (\\$840.000):** Surge de usar erróneamente $140$ en vez de $160$ al multiplicar $6.000$.\n• **Opción D (\\$1.200.000):** Multiplica $6.000 \\cdot 200$ en vez de $160$ (diferencia de cuotas sería \\$7.500).'
    },
    {
      id: 'g-alg4-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'En el siguiente segmento de recta se han marcado tres ciudades consecutivas ($A$, $B$ y $C$) separadas por las distancias algebraicas indicadas en kilómetros. Si la distancia total entre $A$ y $C$ es **$3$ veces** la distancia entre $A$ y $B$, ¿cuál es la distancia real entre **$B$ y $C$**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 102" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Segmento AC dividido en AB = x + 4 y BC = 3x - 2">
        <rect x="0" y="0" width="465" height="102" fill="#FFFFFF"/>
        <line x1="56" y1="52" x2="408" y2="52" stroke="#111111" stroke-width="2.2"/>
        <circle cx="56" cy="52" r="5.5" fill="#1E4E79"/>
        <circle cx="176" cy="52" r="5.5" fill="#1B6B4A"/>
        <circle cx="408" cy="52" r="5.5" fill="#A61C1C"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" text-anchor="middle">
          <text x="56" y="76" fill="#1E4E79">A</text>
          <text x="176" y="76" fill="#1B6B4A">B</text>
          <text x="408" y="76" fill="#A61C1C">C</text>
        </g>
        <g font-family="IBM Plex Mono, monospace" font-size="10.2" font-weight="700" text-anchor="middle">
          <text x="116" y="40" fill="#1E4E79">(x + 4) km</text>
          <text x="292" y="40" fill="#A61C1C">(3x − 2) km</text>
        </g>
        <line x1="56" y1="88" x2="408" y2="88" stroke="#6B7280" stroke-width="1" stroke-dasharray="3,2"/>
        <text x="232" y="99" font-family="IBM Plex Sans, sans-serif" font-size="8.4" fill="#333333" text-anchor="middle">Condición: AC = 3 · AB</text>
      </svg>`,
      options: [
        { id: 'A', text: '$10\\text{ km}$' },
        { id: 'B', text: '$14\\text{ km}$' },
        { id: 'C', text: '$28\\text{ km}$' },
        { id: 'D', text: '$42\\text{ km}$' }
      ],
      correct: 'C',
      hint: 'Como $AC = AB + BC = 3 \\cdot AB$, eso equivale directamente a **$BC = 2 \\cdot AB$**.',
      answer: 'C) $28\\text{ km}$',
      steps: [
        '**Paso 1: Simplificar la condición geométrica.**\n$$AB + BC = 3 \\cdot AB \\implies BC = 2 \\cdot AB$$',
        '**Paso 2: Sustituir las expresiones y resolver la ecuación.**\n$$3x - 2 = 2(x + 4) \\implies 3x - 2 = 2x + 8 \\implies x = 10$$',
        '**Paso 3: Calcular la distancia entre $B$ y $C$.**\n$$BC = 3(10) - 2 = 30 - 2 = 28\\text{ km}$$\n(Comprobación: $AB = 14\\text{ km}$, $AC = 14 + 28 = 42 = 3 \\cdot 14$. ✓) Alternativa **C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Simplificar $AB + BC = 3AB$ a $BC = 2AB$ ahorra álgebra innecesaria. Comprueba siempre $AB + BC = AC$.\n\n**Análisis de distractores:**\n• **Opción A ($10\\text{ km}$):** Entrega el valor de $x$, no la distancia $BC$.\n• **Opción B ($14\\text{ km}$):** Corresponde al tramo **$AB$** ($10 + 4 = 14$), no a $BC$.\n• **Opción D ($42\\text{ km}$):** Corresponde a la distancia total **$AC$** ($14 + 28 = 42$).'
    },
    {
      id: 'g-alg4-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Un comerciante compra una caja de cuadernos y al vender cada uno a \\$1.800 le **sobran** \\$10.000 respecto de su meta de ingreso; si los vendiera a \\$1.200 cada uno, le **faltarían** \\$8.000 para alcanzar esa misma meta. ¿Cuántos cuadernos trae la caja?',
      options: [
        { id: 'A', text: '$20$ cuadernos' },
        { id: 'B', text: '$25$ cuadernos' },
        { id: 'C', text: '$30$ cuadernos' },
        { id: 'D', text: '$36$ cuadernos' }
      ],
      correct: 'C',
      hint: 'Iguala la meta de ingreso en ambos casos: $1.800n - 10.000 = 1.200n + 8.000$.',
      answer: 'C) $30$ cuadernos',
      steps: [
        '**Paso 1: Expresar la meta de ingreso en función del número de cuadernos $n$.**\n• Si sobran \\$10.000 respecto a la meta: $\\text{Meta} = 1.800n - 10.000$.\n• Si faltan \\$8.000 para la meta: $\\text{Meta} = 1.200n + 8.000$.',
        '**Paso 2: Igualar y despejar $n$.**\n$$1.800n - 10.000 = 1.200n + 8.000$$\n$$600n = 18.000 \\implies n = \\dfrac{18.000}{600} = 30\\text{ cuadernos}$$',
        '**Paso 3: Verificar la meta en ambos precios.**\n$1.800(30) - 10.000 = 54.000 - 10.000 = \\$44.000$.\n$1.200(30) + 8.000 = 36.000 + 8.000 = \\$44.000$. ✓ Alternativa **C**.'
      ],
      demreTip: '**Estrategia DEMRE:** En problemas de sobrante y faltante, ambos montos siempre **se suman** para formar el cambio total ($10.000 + 8.000 = 18.000$), y se dividen por la diferencia de precios ($1.800 - 1.200 = 600$).\n\n**Análisis de distractores:**\n• **Opción A ($20$):** Restó erróneamente $10.000 - 8.000 = 2.000$ o usó un precio distinto.\n• **Opción B ($25$):** Divide mal $18.000 : 600$ o confunde $600$ con $720$.\n• **Opción D ($36$):** Resulta de dividir $18.000 : 500 = 36$ por error en la resta de precios.'
    },
    {
      id: 'g-alg4-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Representar',
      statement: 'En el siguiente esquema de **línea de tiempo**, se comparan las edades de Camila y su madre en dos momentos distintos. Si hoy la suma de sus edades es **$44$ años** y en $8$ años más la madre tendrá el **doble** de la edad de Camila, ¿cuál es la edad **actual** de Camila?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Línea de tiempo de edades entre hoy y en 8 años más">
        <rect x="0" y="0" width="465" height="118" fill="#FFFFFF"/>
        <line x1="56" y1="54" x2="408" y2="54" stroke="#111111" stroke-width="2"/>
        <polygon points="406,49 406,59 418,54" fill="#111111"/>
        <circle cx="130" cy="54" r="5.5" fill="#1E4E79"/>
        <circle cx="332" cy="54" r="5.5" fill="#1B6B4A"/>
        <text x="130" y="34" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#1E4E79" text-anchor="middle">HOY</text>
        <text x="332" y="34" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#1B6B4A" text-anchor="middle">EN 8 AÑOS MÁS</text>
        <text x="231" y="45" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#A61C1C" text-anchor="middle">+8 años →</text>
        <rect x="66" y="68" width="128" height="36" rx="5" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.2"/>
        <text x="130" y="84" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#1E4E79" text-anchor="middle">Camila: c</text>
        <text x="130" y="97" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="#111111" text-anchor="middle">Madre: 44 − c</text>
        <rect x="262" y="68" width="140" height="36" rx="5" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.2"/>
        <text x="332" y="84" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#1B6B4A" text-anchor="middle">Camila: c + 8</text>
        <text x="332" y="97" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="#111111" text-anchor="middle">Madre: 52 − c = 2(c+8)</text>
      </svg>`,
      options: [
        { id: 'A', text: '$10$ años' },
        { id: 'B', text: '$12$ años' },
        { id: 'C', text: '$16$ años' },
        { id: 'D', text: '$20$ años' }
      ],
      correct: 'B',
      hint: 'Resuelve directamente la ecuación del recuadro derecho: $52 - c = 2(c + 8)$.',
      answer: 'B) $12$ años',
      steps: [
        '**Paso 1: Escribir la ecuación del futuro.**\n• Camila en $8$ años: $c + 8$.\n• Madre en $8$ años: $(44 - c) + 8 = 52 - c$.\n$$52 - c = 2(c + 8)$$',
        '**Paso 2: Distribuir y despejar $c$.**\n$$52 - c = 2c + 16 \\implies 52 - 16 = 3c \\implies 36 = 3c \\implies c = 12\\text{ años}$$',
        '**Paso 3: Verificar en ambos momentos.**\n• Hoy: Camila $12$ y Madre $32$ (suma $= 44$). ✓\n• En $8$ años: Camila $20$ y Madre $40$ ($40 = 2 \\cdot 20$). ✓ Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En problemas donde la suma actual es $S$ y en $m$ años la razón es $2 : 1$, la suma futura es $S + 2m$ ($44 + 16 = 60$), que se divide por $3$ ($20$ y $40$); luego restas $8$ años.\n\n**Análisis de distractores:**\n• **Opción A ($10$ años):** Error aritmético al restar $52 - 16$ como $30$ en lugar de $36$.\n• **Opción C ($16$ años):** Suma $8$ únicamente a la edad futura sin descontar el paso del tiempo.\n• **Opción D ($20$ años):** Entrega la edad de Camila **en $8$ años más** ($c + 8 = 20$), no su edad actual ($12$).'
    },
    {
      id: 'g-alg4-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Considere la ecuación lineal en la variable $x$, donde $k \\in \\mathbb{R}$ es un parámetro:\n$$(k^2 - 9)x = k - 3$$\n¿Para qué valor (o valores) de $k$ la ecuación tiene **infinitas soluciones**?',
      options: [
        { id: 'A', text: 'Solo para $k = 3$' },
        { id: 'B', text: 'Solo para $k = -3$' },
        { id: 'C', text: 'Para $k = 3$ y $k = -3$' },
        { id: 'D', text: 'Para ningún valor real de $k$' }
      ],
      correct: 'A',
      hint: 'Para que $ax = b$ tenga infinitas soluciones deben cumplirse **simultáneamente** $a = 0$ **y** $b = 0$.',
      answer: 'A) Solo para $k = 3$',
      steps: [
        '**Paso 1: Recordar el criterio de infinitas soluciones.**\nEn $ax = b$, se requiere $a = 0$ **y** $b = 0$ (forma $0x = 0$).',
        '**Paso 2: Analizar los dos valores que anulan $a = k^2 - 9 = 0$.**\n$k^2 = 9 \\implies k = 3$ o $k = -3$.',
        '**Paso 3: Evaluar ambos valores en $b = k - 3$.**\n• Si **$k = 3$**: $(9 - 9)x = 3 - 3 \\implies 0x = 0$ (**infinitas soluciones**, $\\text{CS} = \\mathbb{R}$). ✓\n• Si **$k = -3$**: $(9 - 9)x = -3 - 3 \\implies 0x = -6$ (**sin solución**, $\\text{CS} = \\varnothing$). ✗',
        '**Paso 4: Concluir.**\nLa ecuación tiene infinitas soluciones **solo para $k = 3$** (Alternativa A).'
      ],
      demreTip: '**Estrategia DEMRE:** En ecuaciones con parámetro cuadrático, **sustituye siempre cada raíz** en ambos lados de la ecuación; una da $0x = 0$ (infinitas) y la otra puede dar $0x = -6$ (ninguna).\n\n**Análisis de distractores:**\n• **Opción B ($k = -3$):** Es el valor para el cual la ecuación **no tiene solución** ($0x = -6$), no infinitas.\n• **Opción C ($k = 3$ y $k = -3$):** Mira únicamente $k^2 - 9 = 0$ sin comprobar el lado derecho $k - 3$.\n• **Opción D (ninguno):** Falla al pasar por alto la raíz $k = 3$, que sí anula ambos miembros.'
    },
    {
      id: 'g-alg4-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un parque rectangular tiene un perímetro total de **$64\\text{ m}$**. Si su largo se reduce en $3\\text{ m}$ y su ancho se aumenta en $3\\text{ m}$, la figura se transforma exactamente en un **cuadrado**. ¿Cuál es el **área original** del parque?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rectángulo de perímetro 64 m transformándose en cuadrado">
        <rect x="0" y="0" width="218" height="148" fill="#FFFFFF"/>
        <rect x="26" y="34" width="166" height="72" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.6"/>
        <rect x="52" y="18" width="114" height="104" fill="none" stroke="#1B6B4A" stroke-width="1.4" stroke-dasharray="4,3"/>
        <text x="109" y="72" font-family="IBM Plex Sans, sans-serif" font-size="8.8" font-weight="700" fill="#1E4E79" text-anchor="middle">Rectángulo (P = 64 m)</text>
        <text x="109" y="85" font-family="IBM Plex Sans, sans-serif" font-size="8" font-weight="600" fill="#1B6B4A" text-anchor="middle">Cuadrado al ajustar ±3 m</text>
        <text x="176" y="54" font-family="IBM Plex Mono, monospace" font-size="8.2" font-weight="700" fill="#A61C1C">−3 m</text>
        <text x="109" y="136" font-family="IBM Plex Mono, monospace" font-size="8.4" fill="#111111" text-anchor="middle">L − 3 = A + 3</text>
      </svg>`,
      options: [
        { id: 'A', text: '$247\\text{ m}^2$' },
        { id: 'B', text: '$256\\text{ m}^2$' },
        { id: 'C', text: '$265\\text{ m}^2$' },
        { id: 'D', text: '$1.015\\text{ m}^2$' }
      ],
      correct: 'A',
      hint: 'De $L - 3 = A + 3$ obtienes $L = A + 6$. Sustitúyelo en el semiperímetro $L + A = 32$.',
      answer: 'A) $247\\text{ m}^2$',
      steps: [
        '**Paso 1: Usar el semiperímetro y la condición de cuadrado.**\n$$L + A = \\dfrac{64}{2} = 32, \\qquad L - 3 = A + 3 \\implies L = A + 6$$',
        '**Paso 2: Resolver la ecuación de primer grado.**\n$$(A + 6) + A = 32 \\implies 2A = 26 \\implies A = 13\\text{ m}$$\nPor lo tanto, $L = 13 + 6 = 19\\text{ m}$.',
        '**Paso 3: Calcular el área original del parque.**\n$$\\text{Área} = 19 \\cdot 13 = (16 + 3)(16 - 3) = 256 - 9 = 247\\text{ m}^2$$\nAlternativa **A**.'
      ],
      demreTip: '**Estrategia DEMRE:** Al ajustar $+3$ y $-3$, el perímetro no cambia: el cuadrado tiene lado $16$, así que el rectángulo original mide $16+3 = 19$ por $16-3 = 13$, y su área es $16^2 - 3^2 = 247$ al instante.\n\n**Análisis de distractores:**\n• **Opción B ($256\\text{ m}^2$):** Es el área del **cuadrado** ($16^2$), no del rectángulo original.\n• **Opción C ($265\\text{ m}^2$):** Suma $256 + 9$ en vez de restar $256 - 9$.\n• **Opción D ($1.015\\text{ m}^2$):** Olvida dividir el perímetro por $2$ al plantear $L + A = 64$.'
    },
    {
      id: 'g-alg4-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'Un estudiante ha rendido $4$ evaluaciones con igual ponderación y obtiene un promedio exacto de **$5,4$**. ¿Qué nota debe obtener en la **quinta evaluación** (de igual ponderación) para que su promedio final suba exactamente a **$5,8$**?',
      options: [
        { id: 'A', text: '$6,2$' },
        { id: 'B', text: '$6,6$' },
        { id: 'C', text: '$7,0$' },
        { id: 'D', text: '$7,4$' }
      ],
      correct: 'D',
      hint: 'Plantea la suma acumulada exigida: $4 \\cdot 5,4 + x = 5 \\cdot 5,8$.',
      answer: 'D) $7,4$',
      steps: [
        '**Paso 1: Calcular la suma de las primeras $4$ notas.**\n$$S_4 = 4 \\cdot 5,4 = 21,6$$',
        '**Paso 2: Plantear la suma objetivo para las $5$ evaluaciones.**\n$$\\dfrac{21,6 + x}{5} = 5,8 \\implies 21,6 + x = 5 \\cdot 5,8 = 29,0$$',
        '**Paso 3: Despejar la quinta nota $x$.**\n$$x = 29,0 - 21,6 = 7,4$$\n(En escala chilena $1,0$–$7,0$, esto demuestra que matemáticamente requeriría $7,4$, es decir, **no le alcanza ni con un $7,0$**.) Alternativa **D**.'
      ],
      demreTip: '**Estrategia DEMRE:** Atajo de desviaciones: para subir $0,4$ puntos en las $4$ notas anteriores más alcanzar $5,8$ en la nueva, necesita $5,8 + 4(0,4) = 5,8 + 1,6 = 7,4$.\n\n**Análisis de distractores:**\n• **Opción A ($6,2$):** Suma solo $0,4$ una vez al nuevo promedio ($5,8 + 0,4 = 6,2$).\n• **Opción B ($6,6$):** Aplica incorrectamente $5,8 + 2(0,4)$.\n• **Opción C ($7,0$):** Es el tope de la escala chilena, pero con un $7,0$ el promedio solo llega a $(21,6 + 7,0)/5 = 5,72 < 5,8$.'
    },
    {
      id: 'g-alg4-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Determina el valor de $x$ en la ecuación con decimales periódicos y finitos:\n$$0,5(x - 2) + 0,25x = \\dfrac{x + 1}{2}$$',
      options: [
        { id: 'A', text: '$x = 2$' },
        { id: 'B', text: '$x = 4$' },
        { id: 'C', text: '$x = 6$' },
        { id: 'D', text: '$x = 8$' }
      ],
      correct: 'C',
      hint: 'Convierte $0,5 = \\frac{1}{2}$ y $0,25 = \\frac{1}{4}$, y luego multiplica **toda** la ecuación por $4$.',
      answer: 'C) $x = 6$',
      steps: [
        '**Paso 1: Transformar los decimales a fracciones irreducibles.**\n$$\\dfrac{1}{2}(x - 2) + \\dfrac{1}{4}x = \\dfrac{x + 1}{2}$$',
        '**Paso 2: Multiplicar toda la ecuación por $\\text{MCM}(2, 4) = 4$.**\n$$2(x - 2) + x = 2(x + 1)$$',
        '**Paso 3: Distribuir, reducir y despejar $x$.**\n$$2x - 4 + x = 2x + 2 \\implies 3x - 4 = 2x + 2 \\implies x = 6$$',
        '**Paso 4: Verificar en la ecuación original.**\nIzquierda: $0,5(4) + 0,25(6) = 2 + 1,5 = 3,5$.\nDerecha: $\\dfrac{6 + 1}{2} = \\dfrac{7}{2} = 3,5$. ✓ Alternativa **C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Pasar decimales simples ($0,5 = \\frac{1}{2}$, $0,25 = \\frac{1}{4}$) a fracciones antes de multiplicar por el MCM evita errores de coma decimal.\n\n**Análisis de distractores:**\n• **Opción A ($x = 2$):** Ocurre al olvidar distribuir el $2$ sobre $-2$ o $+1$.\n• **Opción B ($x = 4$):** Surge de restar $4 - 2 = 2$ en lugar de sumar $2 + 4 = 6$ al transponer $-4$.\n• **Opción D ($x = 8$):** Proviene de no multiplicar el término $0,25x$ por $4$ correctamente.'
    }
  ]
};

export default ECUACIONES_CHAPTER;
