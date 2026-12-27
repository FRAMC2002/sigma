/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo II: Álgebra y Funciones
 * Capítulo 05: Inecuaciones de Primer Grado
 */

const INTERVALOS_SVG = `
<svg viewBox="0 0 760 228" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tipos de intervalos reales representados en la recta numérica">
  <rect x="0" y="0" width="760" height="228" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="25" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">GUÍA VISUAL DE INTERVALOS · CÍRCULO RELLENO (INCLUYE) VS. CÍRCULO ABIERTO (EXCLUYE)</text>

  <!-- Fila 1: Cerrado [a, b] -->
  <g transform="translate(36, 56)">
    <text x="0" y="4" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#16382C">[a, b]</text>
    <text x="88" y="4" font-family="IBM Plex Sans, sans-serif" font-size="10.2" fill="#5A5347">a ≤ x ≤ b</text>
    <line x1="176" y1="0" x2="346" y2="0" stroke="#BBAE97" stroke-width="1.8"/>
    <line x1="220" y1="0" x2="302" y2="0" stroke="#16382C" stroke-width="4.2"/>
    <circle cx="220" cy="0" r="5.5" fill="#16382C"/>
    <circle cx="302" cy="0" r="5.5" fill="#16382C"/>
    <text x="220" y="18" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="11" font-style="italic" fill="#1C1917">a</text>
    <text x="302" y="18" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="11" font-style="italic" fill="#1C1917">b</text>
  </g>

  <!-- Fila 1 der: Abierto (a, b) o ]a, b[ -->
  <g transform="translate(402, 56)">
    <text x="0" y="4" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#7D2638">]a, b[</text>
    <text x="88" y="4" font-family="IBM Plex Sans, sans-serif" font-size="10.2" fill="#5A5347">a &lt; x &lt; b</text>
    <line x1="162" y1="0" x2="332" y2="0" stroke="#BBAE97" stroke-width="1.8"/>
    <line x1="206" y1="0" x2="288" y2="0" stroke="#7D2638" stroke-width="4.2"/>
    <circle cx="206" cy="0" r="5.5" fill="#FBF8F2" stroke="#7D2638" stroke-width="2.2"/>
    <circle cx="288" cy="0" r="5.5" fill="#FBF8F2" stroke="#7D2638" stroke-width="2.2"/>
    <text x="206" y="18" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="11" font-style="italic" fill="#1C1917">a</text>
    <text x="288" y="18" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="11" font-style="italic" fill="#1C1917">b</text>
  </g>

  <!-- Fila 2: Semiabierto [a, b[ -->
  <g transform="translate(36, 114)">
    <text x="0" y="4" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#16382C">[a, b[</text>
    <text x="88" y="4" font-family="IBM Plex Sans, sans-serif" font-size="10.2" fill="#5A5347">a ≤ x &lt; b</text>
    <line x1="176" y1="0" x2="346" y2="0" stroke="#BBAE97" stroke-width="1.8"/>
    <line x1="220" y1="0" x2="302" y2="0" stroke="#16382C" stroke-width="4.2"/>
    <circle cx="220" cy="0" r="5.5" fill="#16382C"/>
    <circle cx="302" cy="0" r="5.5" fill="#FBF8F2" stroke="#16382C" stroke-width="2.2"/>
    <text x="220" y="18" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="11" font-style="italic" fill="#1C1917">a</text>
    <text x="302" y="18" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="11" font-style="italic" fill="#1C1917">b</text>
  </g>

  <!-- Fila 2 der: Semiabierto ]a, b] -->
  <g transform="translate(402, 114)">
    <text x="0" y="4" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#7D2638">]a, b]</text>
    <text x="88" y="4" font-family="IBM Plex Sans, sans-serif" font-size="10.2" fill="#5A5347">a &lt; x ≤ b</text>
    <line x1="162" y1="0" x2="332" y2="0" stroke="#BBAE97" stroke-width="1.8"/>
    <line x1="206" y1="0" x2="288" y2="0" stroke="#7D2638" stroke-width="4.2"/>
    <circle cx="206" cy="0" r="5.5" fill="#FBF8F2" stroke="#7D2638" stroke-width="2.2"/>
    <circle cx="288" cy="0" r="5.5" fill="#7D2638"/>
    <text x="206" y="18" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="11" font-style="italic" fill="#1C1917">a</text>
    <text x="288" y="18" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="11" font-style="italic" fill="#1C1917">b</text>
  </g>

  <!-- Fila 3: Rayo [a, +∞[ -->
  <g transform="translate(36, 172)">
    <text x="0" y="4" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#8C6528">[a, +∞[</text>
    <text x="88" y="4" font-family="IBM Plex Sans, sans-serif" font-size="10.2" fill="#5A5347">x ≥ a</text>
    <line x1="176" y1="0" x2="346" y2="0" stroke="#BBAE97" stroke-width="1.8"/>
    <line x1="232" y1="0" x2="340" y2="0" stroke="#A67C37" stroke-width="4.2"/>
    <polygon points="338,-6 338,6 350,0" fill="#A67C37"/>
    <circle cx="232" cy="0" r="5.5" fill="#A67C37"/>
    <text x="232" y="18" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="11" font-style="italic" fill="#1C1917">a</text>
  </g>

  <!-- Fila 3 der: Rayo ]−∞, b[ -->
  <g transform="translate(402, 172)">
    <text x="0" y="4" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#8C6528">]−∞, b[</text>
    <text x="88" y="4" font-family="IBM Plex Sans, sans-serif" font-size="10.2" fill="#5A5347">x &lt; b</text>
    <line x1="162" y1="0" x2="332" y2="0" stroke="#BBAE97" stroke-width="1.8"/>
    <line x1="168" y1="0" x2="270" y2="0" stroke="#A67C37" stroke-width="4.2"/>
    <polygon points="170,-6 170,6 158,0" fill="#A67C37"/>
    <circle cx="270" cy="0" r="5.5" fill="#FBF8F2" stroke="#A67C37" stroke-width="2.2"/>
    <text x="270" y="18" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="11" font-style="italic" fill="#1C1917">b</text>
  </g>

  <text x="380" y="213" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="600" fill="#5A5347">Notación oficial DEMRE: los corchetes invertidos ]a, b[ equivalen a paréntesis (a, b). El infinito (±∞) siempre va abierto.</text>
</svg>`;

const INVERSION_NEGATIVO_SVG = `
<svg viewBox="0 0 760 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Demostración visual de por qué multiplicar por -1 invierte una desigualdad">
  <rect x="0" y="0" width="760" height="176" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="25" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#7D2638" letter-spacing="0.06em">¿POR QUÉ SE INVIERTE EL SIGNO AL MULTIPLICAR O DIVIDIR POR UN NEGATIVO?</text>

  <!-- Recta numérica espejo -->
  <line x1="90" y1="92" x2="670" y2="92" stroke="#1C1917" stroke-width="2"/>
  <polygon points="92,86 92,98 80,92" fill="#1C1917"/>
  <polygon points="668,86 668,98 680,92" fill="#1C1917"/>
  <line x1="380" y1="74" x2="380" y2="110" stroke="#A67C37" stroke-width="2.4"/>
  <text x="380" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#8C6528">0 (espejo)</text>

  <!-- Antes: 2 < 5 -->
  <circle cx="480" cy="92" r="5.5" fill="#16382C"/>
  <circle cx="620" cy="92" r="5.5" fill="#16382C"/>
  <text x="480" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#16382C">+2</text>
  <text x="620" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#16382C">+5</text>

  <!-- Después: -5 < -2 -->
  <circle cx="280" cy="92" r="5.5" fill="#7D2638"/>
  <circle cx="140" cy="92" r="5.5" fill="#7D2638"/>
  <text x="280" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#7D2638">−2</text>
  <text x="140" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#7D2638">−5</text>

  <!-- Arcos espejo -->
  <path d="M 480 84 Q 380 42 280 84" fill="none" stroke="#16382C" stroke-width="1.4" stroke-dasharray="4 3"/>
  <path d="M 620 84 Q 380 20 140 84" fill="none" stroke="#7D2638" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="380" y="45" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="700" fill="#7D2638">× (−1) refleja el orden respecto del 0</text>

  <text x="210" y="154" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#7D2638">−2 &gt; −5</text>
  <text x="550" y="154" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#16382C">2 &lt; 5</text>
</svg>`;

const INTERSECCION_DOBLE_SVG = `
<svg viewBox="0 0 760 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Intersección de dos desigualdades en la recta numérica: -1 menor o igual que x menor que 4">
  <rect x="0" y="0" width="760" height="158" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="25" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">INTERSECCIÓN EN INECUACIONES DOBLES · x ≥ −1  ∧  x &lt; 4</text>

  <line x1="90" y1="96" x2="670" y2="96" stroke="#1C1917" stroke-width="2"/>
  <polygon points="668,90 668,102 680,96" fill="#1C1917"/>
  <!-- Marcas: -2..5 -> x = 160 + 70*(n+2) -->
  <g font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#1C1917" text-anchor="middle">
    <line x1="230" y1="90" x2="230" y2="102" stroke="#1C1917"/><text x="230" y="118">−1</text>
    <line x1="300" y1="90" x2="300" y2="102" stroke="#1C1917"/><text x="300" y="118">0</text>
    <line x1="370" y1="90" x2="370" y2="102" stroke="#1C1917"/><text x="370" y="118">1</text>
    <line x1="440" y1="90" x2="440" y2="102" stroke="#1C1917"/><text x="440" y="118">2</text>
    <line x1="510" y1="90" x2="510" y2="102" stroke="#1C1917"/><text x="510" y="118">3</text>
    <line x1="580" y1="90" x2="580" y2="102" stroke="#1C1917"/><text x="580" y="118">4</text>
  </g>
  <!-- Rayo superior x >= -1 -->
  <line x1="230" y1="56" x2="655" y2="56" stroke="#16382C" stroke-width="2.6"/>
  <circle cx="230" cy="56" r="4.5" fill="#16382C"/>
  <text x="242" y="48" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#16382C">x ≥ −1</text>
  <!-- Rayo medio x < 4 -->
  <line x1="105" y1="74" x2="580" y2="74" stroke="#7D2638" stroke-width="2.6"/>
  <circle cx="580" cy="74" r="4.5" fill="#FBF8F2" stroke="#7D2638" stroke-width="2"/>
  <text x="568" y="66" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#7D2638">x &lt; 4</text>
  <!-- Intersección sombreada -->
  <rect x="230" y="88" width="350" height="16" fill="#A67C37" fill-opacity="0.28"/>
  <line x1="230" y1="96" x2="580" y2="96" stroke="#8C6528" stroke-width="4"/>
  <circle cx="230" cy="96" r="5.2" fill="#8C6528"/>
  <circle cx="580" cy="96" r="5.2" fill="#FBF8F2" stroke="#8C6528" stroke-width="2.2"/>
  <text x="405" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#8C6528">Solución: [−1, 4[   (enteros: −1, 0, 1, 2, 3)</text>
</svg>`;

const INECUACIONES_CHAPTER = {
  id: 'm1-alg-inecuaciones',
  axisId: 'm1-algebra',
  chapterNum: '05',
  volumeTitle: 'Tomo II · Eje de Álgebra y Funciones',
  unit: 'Ecuaciones e inecuaciones de 1° grado',
  title: 'Inecuaciones de Primer Grado',
  symbol: '≤',
  subtitle: 'Desigualdades, inversión del signo al multiplicar por negativos, notación de intervalos y recta numérica, inecuaciones dobles y modelamiento PAES.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '45–60 min',
  demreWeight: 'Alta frecuencia PAES M1 (3–4 ítems directos cada admisión)',
  symbology: [
    { symbol: '$< \\; / \\; >$', reading: 'Desigualdad estricta', meaning: '«Estrictamente menor» o «estrictamente mayor»; **excluye** el valor límite (círculo abierto).' },
    { symbol: '$\\le \\; / \\; \\ge$', reading: 'Desigualdad amplia', meaning: '«Menor o igual» / «mayor o igual»; **incluye** el valor límite (círculo relleno).' },
    { symbol: '$[a, b]$', reading: 'Intervalo cerrado', meaning: 'Todos los reales $x$ tales que $a \\le x \\le b$ (incluye ambos extremos).' },
    { symbol: '$]a, b[ \\; / \\; (a, b)$', reading: 'Intervalo abierto', meaning: 'Todos los reales $x$ tales que $a < x < b$ (no incluye $a$ ni $b$). El DEMRE suele usar $]a, b[$.' },
    { symbol: '$[a, +\\infty[$', reading: 'Semirrecta / rayo', meaning: 'Todos los reales mayores o iguales que $a$. El símbolo $\\pm\\infty$ **siempre** lleva corchete abierto.' },
    { symbol: '$\\cap$', reading: 'Intersección', meaning: 'Elementos que cumplen **ambas** desigualdades simultáneamente (conector «y»). Ej.: $x \\ge -1 \\cap x < 4$.' },
    { symbol: '$\\cup$', reading: 'Unión', meaning: 'Elementos que cumplen al menos una de las condiciones (conector «o»).' },
    { symbol: '$\\mathbb{R},\\; \\mathbb{Z},\\; \\mathbb{N}$', reading: 'Conjunto de referencia', meaning: 'Define si la solución es un intervalo continuo ($\\mathbb{R}$) o valores discretos/enteros ($\\mathbb{Z}, \\mathbb{N}$).' },
    { symbol: '$\\lfloor x \\rfloor \\; / \\; \\lceil x \\rceil$', reading: 'Piso / techo entero', meaning: 'Máximo entero $\\le x$ (compras máximas) y mínimo entero $\\ge x$ (cantidad mínima necesaria).' },
    { symbol: '$\\varnothing$', reading: 'Intervalo vacío', meaning: 'Ocurre en contradicciones como $0x > 5$ o en intersecciones sin traslape.' },
    { symbol: '$\\iff$', reading: 'Equivalente a', meaning: 'Al multiplicar por $-1$, se invierte el sentido: $-2x < 6 \\iff x > -3$.' }
  ],
  objectives: [
    'Traducir con exactitud expresiones cotidianas DEMRE (*como mínimo, a lo más, supera, no excede*) al símbolo de desigualdad correcto.',
    'Representar soluciones de inecuaciones lineales en notación de intervalo, conjunto por comprensión y recta numérica (abierto vs. cerrado).',
    'Aplicar rigurosamente la inversión del sentido de la desigualdad al multiplicar o dividir por un número negativo.',
    'Resolver inecuaciones fraccionarias e inecuaciones dobles ($a < mx + b \\le c$) identificando el conjunto intersección.',
    'Interpretar correctamente soluciones en $\\mathbb{N}$ o $\\mathbb{Z}$ en problemas de presupuesto máximo, dosis mínimas, puntajes y rapidez permitida.'
  ],
  sections: [
    {
      id: 'sec-5-1',
      num: '5.1',
      title: 'Desigualdades y diccionario verbal oficial DEMRE',
      summary: 'Cómo traducir sin confusión frases como «al menos», «a lo más», «no supera» o «estrictamente entre».',
      blocks: [
        {
          type: 'paragraph',
          text: 'Mientras una ecuación pregunta por un número exacto que mantiene una balanza en equilibrio, una **inecuación** describe un **rango de valores** que mantienen la balanza inclinada o dentro de un límite seguro (un presupuesto máximo, una velocidad máxima permitida o una dosis mínima efectiva).'
        },
        {
          type: 'table',
          caption: 'Tabla 5.1 — Diccionario infalible de desigualdades en la PAES M1',
          headers: ['Expresión en el enunciado', 'Símbolo', 'Incluye el borde', 'Ejemplo'],
          rows: [
            ['«Como mínimo», «al menos», «a lo menos», «no menos de»', '$\\ge$', 'Sí (●)', 'Al menos $25\\text{ mg} \\implies d \\ge 25$'],
            ['«Como máximo», «a lo más», «no supera», «hasta»', '$\\le$', 'Sí (●)', 'A lo más \\$10.000 $\\implies C \\le 10.000$'],
            ['«Supera», «excede», «es mayor que», «más de»', '$>$', 'No (○)', 'Más de $50\\text{ km/h} \\implies v > 50$'],
            ['«Menos de», «es inferior a», «no alcanza»', '$<$', 'No (○)', 'Menos de $18$ años $\\implies e < 18$'],
            ['«Entre $a$ y $b$, ambos incluidos»', '$a \\le x \\le b$', 'Sí en ambos', '$2 \\le T \\le 8$']
          ]
        }
      ]
    },
    {
      id: 'sec-5-2',
      num: '5.2',
      title: 'Intervalos reales y representación en la recta numérica',
      summary: 'Correspondencia exacta entre desigualdad, corchetes invertidos DEMRE, paréntesis y gráfico con círculos abiertos/rellenos.',
      blocks: [
        {
          type: 'paragraph',
          text: 'En $\\mathbb{R}$, el conjunto solución de una inecuación de primer grado casi siempre tiene **infinitas soluciones** que forman un segmento o rayo continuo llamado **intervalo**. En la PAES M1 es vital dominar simultáneamente la forma algebraica ($x \\ge 3$), la forma gráfica y la notación de corchetes ($[3, +\\infty[$).'
        },
        {
          type: 'svg',
          caption: 'Figura 5.1 — Los seis tipos de intervalos reales más utilizados en la PAES M1.',
          markup: INTERVALOS_SVG
        }
      ]
    },
    {
      id: 'sec-5-3',
      num: '5.3',
      title: 'Propiedades de desigualdades y la regla del signo negativo',
      summary: 'Qué operaciones conservan el sentido y por qué multiplicar o dividir por un negativo lo invierte obligatoriamente.',
      blocks: [
        {
          type: 'property',
          label: 'Las 3 reglas de oro de las desigualdades',
          text: '1. **Sumar o restar cualquier real $c$** (positivo o negativo) **MANTIENE** el sentido: $a < b \\iff a \\pm c < b \\pm c$.\n2. **Multiplicar o dividir por $c > 0$** **MANTIENE** el sentido: $a < b \\iff ca < cb$.\n3. **Multiplicar o dividir por $c < 0$** **INVIERTE** el sentido: $a < b \\iff ca > cb$. *(Ej.: $-2x \\le 8 \\iff x \\ge -4$.)*'
        },
        {
          type: 'svg',
          caption: 'Figura 5.2 — Al multiplicar por $-1$, los números se reflejan como en un espejo respecto del $0$: el que estaba a la derecha pasa a la izquierda.',
          markup: INVERSION_NEGATIVO_SVG
        },
        {
          type: 'strategy',
          label: 'Estrategia PAES · Esquiva los negativos pasando la x al otro lado',
          text: 'En $5 - 3x > 11$, si pasas $-3x$ a la derecha como $+3x$: $5 - 11 > 3x \\implies -6 > 3x \\implies -2 > x \\iff x < -2$. Como dividiste por $+3$ (positivo), nunca corriste el riesgo de olvidar invertir el signo.'
        }
      ]
    },
    {
      id: 'sec-5-4',
      num: '5.4',
      title: 'Inecuaciones fraccionarias e inecuaciones dobles',
      summary: 'Eliminación de denominadores positivos con MCM y resolución simultánea de desigualdades encadenadas a < mx + b ≤ c.',
      blocks: [
        {
          type: 'paragraph',
          text: 'En las inecuaciones fraccionarias numéricas, el **MCM de los denominadores siempre es positivo**, por lo que multiplicar toda la inecuación por ese MCM **conserva el sentido** de la desigualdad. Al igual que en ecuaciones, protege los numeradores tras un signo menos con paréntesis.'
        },
        {
          type: 'svg',
          caption: 'Figura 5.3 — Una inecuación doble $-1 \\le x < 4$ representa la **intersección** de dos condiciones simultáneas.',
          markup: INTERSECCION_DOBLE_SVG
        },
        {
          type: 'formula',
          label: 'Resolución simultánea de inecuaciones dobles',
          text: '$$-5 < 2x - 1 \\le 7 \\xrightarrow{+1} -4 < 2x \\le 8 \\xrightarrow{:2} -2 < x \\le 4 \\implies x \\in \\;]-2, 4]$$'
        }
      ]
    },
    {
      id: 'sec-5-5',
      num: '5.5',
      title: 'Soluciones en ℤ y ℕ: redondeo hacia abajo vs. hacia arriba',
      summary: 'La trampa clásica de problemas reales: cuando el resultado decimal debe convertirse en una cantidad entera.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 5.2 — Cómo elegir el entero correcto cuando el enunciado exige unidades completas',
          headers: ['Resultado algebraico', 'Pregunta del problema', 'Entero correcto', 'Por qué'],
          rows: [
            ['$n \\le 6,8$', '«¿**Máximo** número de paquetes?»', '**$6$** (piso)', 'Con $7$ paquetes excede el presupuesto'],
            ['$n \\ge 6,2$', '«¿**Mínimo** número de viajes?»', '**$7$** (techo)', 'Con $6$ viajes aún faltaría carga'],
            ['$n < 7$', '«¿**Mayor entero** que cumple?»', '**$6$**', '$7$ queda excluido por $<$'],
            ['$n > 4$', '«¿**Menor entero** que cumple?»', '**$5$**', '$4$ queda excluido por $>$']
          ]
        }
      ]
    },
    {
      id: 'sec-5-6',
      num: '5.6',
      title: 'Modelamiento PAES de presupuestos, notas y dosis',
      summary: 'Cómo traducir restricciones del mundo real sin olvidar la condición física de no negatividad (x ≥ 0).',
      blocks: [
        {
          type: 'paragraph',
          text: 'En contextos reales (masas, distancias, tiempo, precios o cantidades compradas), además de la desigualdad principal existe implícitamente la **restricción física** $x \\ge 0$ (o $x > 0$ si aparece un mínimo). Al escribir la respuesta como intervalo, recuerda que muchos ítems PAES **recortan** la solución en $0$: por ejemplo, si $v \\le 50\\text{ km/h}$, en la vida real $v \\in [0, 50]$ (o $]0, 50]$ si está en movimiento).'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'ex-5-1',
      code: 'Ejemplo 5.1',
      title: 'Inecuación con coeficiente negativo y notación de intervalo',
      difficulty: 'Básico',
      statement: 'Resuelve la inecuación $4 - 3(x - 2) \\ge 2x + 20$ y expresa su conjunto solución como intervalo.',
      steps: [
        '**Paso 1: Eliminar el paréntesis cuidando el signo de $-3$.**\n$$4 - 3x + 6 \\ge 2x + 20 \\implies 10 - 3x \\ge 2x + 20$$',
        '**Paso 2: Reunir las incógnitas y constantes.**\n$$-3x - 2x \\ge 20 - 10 \\implies -5x \\ge 10$$',
        '**Paso 3: Dividir por $-5$ (¡INVERTIR el signo!).**\n$$x \\le \\dfrac{10}{-5} \\implies x \\le -2$$',
        '**Paso 4: Escribir como intervalo y comprobar.**\n$$\\text{CS} = \\;]-\\infty, -2]$$\nPrueba en $x = -3$: $4 - 3(-5) = 19 \\ge 2(-3) + 20 = 14$. ✓'
      ],
      answer: '$x \\le -2$, es decir, $]-\\infty, -2]$.',
      takeaway: 'Si el valor de prueba no satisface la inecuación original, revisa de inmediato si olvidaste invertir el sentido al dividir por un negativo.'
    },
    {
      id: 'ex-5-2',
      code: 'Ejemplo 5.2',
      title: 'Inecuación fraccionaria con signo menos delante',
      difficulty: 'Intermedio',
      statement: 'Determina el conjunto solución de:\n$$\\dfrac{x - 3}{2} - \\dfrac{2x + 1}{3} < 1$$',
      steps: [
        '**Paso 1: Multiplicar toda la inecuación por $\\text{MCM}(2, 3) = 6 > 0$.**\nComo $6$ es positivo, **se mantiene** el signo $<$:\n$$3(x - 3) - 2(2x + 1) < 6$$',
        '**Paso 2: Distribuir protegiendo los signos.**\n$$3x - 9 - 4x - 2 < 6 \\implies -x - 11 < 6$$',
        '**Paso 3: Despejar $x$ multiplicando por $-1$ e invirtiendo el signo.**\n$$-x < 17 \\implies x > -17$$',
        '**Paso 4: Expresar en intervalo y probar $x = 0$.**\n$\\text{CS} = \\;]-17, +\\infty[$. Con $x = 0$: $-\\frac{3}{2} - \\frac{1}{3} = -\\frac{11}{6} < 1$. ✓'
      ],
      answer: '$x > -17$, es decir, $]-17, +\\infty[$.',
      takeaway: 'Cuando el término $x$ queda negativo ($-x < 17$), también puedes leerlo pasando $-x$ a la derecha: $-17 < x$.'
    },
    {
      id: 'ex-5-3',
      code: 'Ejemplo 5.3',
      title: 'Inecuación doble y conteo de soluciones enteras',
      difficulty: 'Intermedio',
      statement: '¿Cuántos **números enteros** satisfacen simultáneamente la inecuación doble $-4 < 3x + 2 \\le 11$?',
      steps: [
        '**Paso 1: Restar $2$ en los tres miembros.**\n$$-4 - 2 < 3x \\le 11 - 2 \\implies -6 < 3x \\le 9$$',
        '**Paso 2: Dividir por $3 > 0$ en los tres miembros.**\n$$-2 < x \\le 3$$',
        '**Paso 3: Listar cuidadosamente los enteros según abierto/cerrado.**\nEl $-2$ queda **excluido** ($<$), mientras el $3$ queda **incluido** ($\\le$):\n$$x \\in \\{-1,\\; 0,\\; 1,\\; 2,\\; 3\\}$$',
        '**Paso 4: Contar.**\nHay exactamente **$5$** números enteros.'
      ],
      answer: '$5$ números enteros ($-1, 0, 1, 2$ y $3$).',
      takeaway: 'Revisa siempre si los extremos están incluidos ($\\le, \\ge$) o excluidos ($<, >$) antes de contar enteros.'
    },
    {
      id: 'ex-5-4',
      code: 'Ejemplo 5.4',
      title: 'Presupuesto máximo con compra fija y artículos adicionales',
      difficulty: 'Tipo PAES',
      statement: 'Camila tiene \\$15.000 para comprar un cuaderno de \\$3.200 y la mayor cantidad posible de lápices idénticos que cuestan \\$1.400 cada uno. ¿Cuál es la **cantidad máxima** de lápices que puede comprar?',
      steps: [
        '**Paso 1: Plantear la restricción de presupuesto.**\nSea $n \\in \\mathbb{N}_0$ la cantidad de lápices:\n$$3.200 + 1.400n \\le 15.000$$',
        '**Paso 2: Despejar $n$.**\n$$1.400n \\le 11.800 \\implies n \\le \\dfrac{11.800}{1.400} = \\dfrac{118}{14} = \\dfrac{59}{7} \\approx 8,43$$',
        '**Paso 3: Elegir el entero correcto (piso).**\nComo $n$ es entero y no puede exceder \\$15.000, tomamos el **mayor entero $\\le 8,43$**: $n = 8$ lápices.\n(Comprobación: $3.200 + 8(1.400) = \\$14.400 \\le 15.000$; con $9$ lápices sería \\$15.800 > 15.000. ✓)'
      ],
      answer: 'Como máximo $8$ lápices.',
      takeaway: 'En problemas de presupuesto máximo **siempre se trunca hacia abajo** (nunca redondees al entero superior aunque diera $8,9$).'
    },
    {
      id: 'ex-5-5',
      code: 'Ejemplo 5.5',
      title: 'Dosis mínima efectiva según masa corporal (estilo DEMRE)',
      difficulty: 'Avanzado',
      statement: 'Un medicamento se administra a razón de **al menos $15\\text{ mg}$ por kg** de masa corporal y **como máximo $1.200\\text{ mg}$ por toma**. Si cada cápsula contiene $250\\text{ mg}$, ¿cuál es el **mínimo número de cápsulas enteras** que debe recibir un paciente de $60\\text{ kg}$ para que la dosis sea efectiva y segura?',
      steps: [
        '**Paso 1: Calcular el rango efectivo y seguro en miligramos.**\n• Dosis mínima efectiva: $15 \\cdot 60 = 900\\text{ mg}$.\n• Dosis máxima segura: $1.200\\text{ mg}$.\nPor lo tanto: $900 \\le D \\le 1.200$.',
        '**Paso 2: Expresar la dosis en función del número entero de cápsulas $c$.**\n$$900 \\le 250c \\le 1.200$$',
        '**Paso 3: Dividir los tres miembros por $250$.**\n$$\\dfrac{900}{250} \\le c \\le \\dfrac{1.200}{250} \\implies 3,6 \\le c \\le 4,8$$',
        '**Paso 4: Seleccionar el entero válido.**\nEl único número entero dentro de $[3,6;\\; 4,8]$ es **$c = 4$ cápsulas** ($4 \\cdot 250 = 1.000\\text{ mg}$, efectivo y seguro. ✓).'
      ],
      answer: '$4$ cápsulas ($1.000\\text{ mg}$).',
      takeaway: 'Un mínimo efectivo siempre exige redondear hacia **arriba** (techo), mientras que un límite máximo seguro exige hacia **abajo** (piso).'
    }
  ],
  demreQuestionIds: ['M1-2026-32', 'M1-2026-33', 'M1-2027-31', 'M1-2027-32'],
  traps: [
    {
      title: 'Olvidar invertir el signo al dividir por un negativo',
      wrong: '$-3x < 12 \\implies x < -4$',
      right: '$-3x < 12 \\implies x > -4$',
      explanation: 'Todo producto o cociente por un número negativo refleja la recta numérica y obliga a invertir $<$ por $>$, y $\\le$ por $\\ge$.'
    },
    {
      title: 'Confundir «al menos» con menor o igual ($\\le$)',
      wrong: '«Al menos $10$» $\\implies x \\le 10$',
      right: '«Al menos $10$» $\\implies x \\ge 10$',
      explanation: '«Al menos» significa «como mínimo $10$»: puede ser $10, 11, 12, \\dots$, nunca menos que $10$.'
    },
    {
      title: 'Redondear mal en presupuestos o compras máximas',
      wrong: '$n \\le 8,9 \\implies$ «puede comprar $9$ unidades»',
      right: '$n \\le 8,9 \\implies$ «puede comprar como máximo $8$ unidades»',
      explanation: 'El noveno artículo excede el presupuesto disponible; en límites superiores siempre se trunca hacia abajo.'
    },
    {
      title: 'Poner corchete cerrado en el infinito ($\\pm\\infty$)',
      wrong: '$[3, +\\infty]$',
      right: '$[3, +\\infty[$',
      explanation: 'El infinito no es un número real alcanzable, por lo tanto **siempre** se escribe con corchete abierto.'
    }
  ],
  formulas: [
    {
      groupTitle: 'Diccionario de desigualdades PAES',
      items: [
        { name: '«Como mínimo» / «al menos»', expr: '$x \\ge a$', note: 'Incluye $a$ (●)' },
        { name: '«Como máximo» / «a lo más»', expr: '$x \\le b$', note: 'Incluye $b$ (●)' },
        { name: '«Supera» / «más de»', expr: '$x > a$', note: 'Excluye $a$ (○)' },
        { name: '«Menos de» / «inferior a»', expr: '$x < b$', note: 'Excluye $b$ (○)' },
        { name: '«No es negativo»', expr: '$x \\ge 0$', note: 'Incluye el cero' }
      ]
    },
    {
      groupTitle: 'Intervalos reales (notación DEMRE)',
      items: [
        { name: 'Cerrado', expr: '$[a, b] = \\{x \\in \\mathbb{R} : a \\le x \\le b\\}$', note: 'Ambos puntos rellenos (● ●)' },
        { name: 'Abierto', expr: '$]a, b[ = (a, b) = \\{x : a < x < b\\}$', note: 'Ambos puntos abiertos (○ ○)' },
        { name: 'Semiabiertos', expr: '$[a, b[ \\;;\\; ]a, b]$', note: 'Un extremo incluido y otro no' },
        { name: 'Rayos infinitos', expr: '$[a, +\\infty[ \\;;\\; ]-\\infty, b[$', note: '$\\pm\\infty$ **siempre** abierto' },
        { name: 'Recta real completa', expr: '$]-\\infty, +\\infty[ = \\mathbb{R}$', note: 'Para identidades como $0x < 5$' }
      ]
    },
    {
      groupTitle: 'Propiedades de monotonía',
      items: [
        { name: 'Suma / resta', expr: '$a < b \\iff a \\pm c < b \\pm c$', note: 'Nunca cambia el sentido' },
        { name: 'Mult. / div. por $c > 0$', expr: '$a < b \\iff ca < cb$', note: 'Conserva el sentido' },
        { name: 'Mult. / div. por $c < 0$', expr: '$a < b \\iff ca > cb$', note: '**INVIERTE** el sentido' },
        { name: 'Inversión de lectura', expr: '$a < x \\iff x > a$', note: 'Releer desde la izquierda con $x$' },
        { name: 'Recíprocos (mismo signo)', expr: '$0 < a < b \\implies \\dfrac{1}{a} > \\dfrac{1}{b}$', note: 'Invierte el orden' }
      ]
    },
    {
      groupTitle: 'Inecuaciones fraccionarias y lineales',
      items: [
        { name: 'Forma canónica', expr: '$ax + b < 0 \\iff ax < -b$', note: 'Si $a > 0$: $x < -b/a$' },
        { name: 'Caso $a < 0$', expr: '$ax < -b \\iff x > -b/a$', note: 'Sentido invertido' },
        { name: 'MCM positivo', expr: '$\\text{MCM} > 0 \\implies$ mantiene signo', note: 'Protege numeradores tras $-$' },
        { name: 'Casos degenerados', expr: '$0x < 5 \\Rightarrow \\mathbb{R};\\; 0x < -5 \\Rightarrow \\varnothing$', note: 'Evalúa si la frase es V o F' }
      ]
    },
    {
      groupTitle: 'Inecuaciones dobles e intersección',
      items: [
        { name: 'Transformación simultánea', expr: '$a < mx + b \\le c$', note: 'Resta $b$, divide por $m$ en los 3 lados' },
        { name: 'Si $m < 0$ en doble', expr: '$\\dfrac{a-b}{m} > x \\ge \\dfrac{c-b}{m}$', note: 'Invierte **ambos** símbolos' },
        { name: 'Intersección de rayos', expr: '$[a, +\\infty[ \\cap ]-\\infty, b] = [a, b]$', note: 'Si $a > b$, la intersección es $\\varnothing$' },
        { name: 'Unión de rayos', expr: '$]-\\infty, a] \\cup [b, +\\infty[$', note: 'Si $a < b$ (dos tramos separados)' }
      ]
    },
    {
      groupTitle: 'Soluciones discretas (ℤ y ℕ)',
      items: [
        { name: 'Cantidad máxima entera', expr: '$n \\le x \\implies n_{\\max} = \\lfloor x \\rfloor$', note: 'Truncar siempre hacia abajo' },
        { name: 'Cantidad mínima entera', expr: '$n \\ge x \\implies n_{\\min} = \\lceil x \\rceil$', note: 'Subir siempre al siguiente entero' },
        { name: 'N° enteros en $[a, b]$', expr: '$b - a + 1$', note: 'Con $a, b \\in \\mathbb{Z}$ y $a \\le b$' },
        { name: 'N° enteros en $]a, b[$', expr: '$b - a - 1$', note: 'Con $a, b \\in \\mathbb{Z}$ y $a < b$' }
      ]
    },
    {
      groupTitle: 'Modelos aplicados PAES',
      items: [
        { name: 'Presupuesto máximo', expr: '$C_{\\text{fijo}} + p \\cdot n \\le P_{\\max}$', note: 'Exige $n \\in \\mathbb{N}_0$' },
        { name: 'Comparación de tarifas', expr: '$C_B(x) < C_A(x)$', note: 'Desde qué consumo conviene B' },
        { name: 'Nota mínima exigida', expr: '$\\dfrac{S_k + x}{k + 1} \\ge \\bar{x}_{\\min}$', note: 'Despeja $x \\ge (k+1)\\bar{x}_{\\min} - S_k$' },
        { name: 'Restricción geométrica', expr: 'Lado $L(x) > 0$', note: 'Desigualdad triangular: $a + b > c$' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-alg5-1',
      prompt: 'El conjunto solución de $3 - 2x \\ge 11$ es:',
      options: [
        { id: 'A', text: '$[-4, +\\infty[$' },
        { id: 'B', text: '$]-\\infty, -4]$' },
        { id: 'C', text: '$]-\\infty, 4]$' },
        { id: 'D', text: '$]-\\infty, -4[$' }
      ],
      correct: 'B',
      explanation: '$-2x \\ge 8 \\implies x \\le -4$ (invirtiendo el signo al dividir por $-2$), es decir, $]-\\infty, -4]$.'
    },
    {
      id: 'qc-alg5-2',
      prompt: '¿Cuál es el **menor número entero** que satisface la inecuación $2x - 1 > 6$?',
      options: [
        { id: 'A', text: '$3$' },
        { id: 'B', text: '$3,5$' },
        { id: 'C', text: '$4$' },
        { id: 'D', text: '$5$' }
      ],
      correct: 'C',
      explanation: '$2x > 7 \\implies x > 3,5$. El menor entero estrictamente mayor que $3,5$ es $4$.'
    },
    {
      id: 'qc-alg5-3',
      prompt: 'Una persona tiene \\$8.500 para comprar café de \\$2.500 y empanadas de \\$1.300 cada una. ¿Cuántas empanadas puede comprar como máximo?',
      options: [
        { id: 'A', text: '$3$' },
        { id: 'B', text: '$4$' },
        { id: 'C', text: '$5$' },
        { id: 'D', text: '$6$' }
      ],
      correct: 'B',
      explanation: '$2.500 + 1.300n \\le 8.500 \\implies 1.300n \\le 6.000 \\implies n \\le 4,61$. Máximo entero: $4$ empanadas.'
    }
  ],
  guideTheory: {
    objective: 'Resolver inecuaciones lineales y dobles, representar sus soluciones mediante intervalos y la recta numérica, y modelar restricciones reales (presupuestos, dosis, notas y límites) según el Temario Oficial PAES M1.',
    intro: 'Una **inecuación** es una desigualdad entre expresiones algebraicas que se cumple para un **conjunto o intervalo** de valores reales. Su resolución es casi idéntica a la de una ecuación, con **una única regla crítica**: multiplicar o dividir por un número negativo **invierte el sentido**.',
    sections: [
      {
        num: '0.1',
        title: 'Diccionario Verbal Oficial DEMRE',
        items: [
          {
            type: 'table',
            headers: ['Expresión en el problema', 'Símbolo', 'Borde'],
            rows: [
              ['«Como mínimo», «al menos», «a lo menos»', '$\\ge$', 'Incluido (●)'],
              ['«Como máximo», «a lo más», «no supera»', '$\\le$', 'Incluido (●)'],
              ['«Supera», «excede», «más de»', '$>$', 'Excluido (○)'],
              ['«Menos de», «inferior a», «no alcanza»', '$<$', 'Excluido (○)']
            ]
          }
        ]
      },
      {
        num: '0.2',
        title: 'Intervalos y Recta Numérica',
        items: [
          {
            type: 'svgPair',
            left: {
              markup: `<svg viewBox="0 0 225 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Intervalo semiabierto [a, b[">
                <rect x="0" y="0" width="225" height="96" fill="#FFFFFF"/>
                <line x1="18" y1="46" x2="207" y2="46" stroke="#CBD5E1" stroke-width="1.6"/>
                <line x1="62" y1="46" x2="162" y2="46" stroke="#1E4E79" stroke-width="3.6"/>
                <circle cx="62" cy="46" r="5" fill="#1E4E79"/>
                <circle cx="162" cy="46" r="5" fill="#FFFFFF" stroke="#1E4E79" stroke-width="2"/>
                <text x="62" y="66" font-family="Newsreader, Georgia, serif" font-size="11" font-style="italic" text-anchor="middle" fill="#111111">a</text>
                <text x="162" y="66" font-family="Newsreader, Georgia, serif" font-size="11" font-style="italic" text-anchor="middle" fill="#111111">b</text>
                <text x="112" y="85" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" text-anchor="middle" fill="#1E4E79">[a, b[  ⇔  a ≤ x &lt; b</text>
              </svg>`,
              caption: 'Cerrado (●) vs. abierto (○)'
            },
            right: {
              markup: `<svg viewBox="0 0 225 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rayo infinito ]-∞, b]">
                <rect x="0" y="0" width="225" height="96" fill="#FFFFFF"/>
                <line x1="18" y1="46" x2="207" y2="46" stroke="#CBD5E1" stroke-width="1.6"/>
                <line x1="24" y1="46" x2="152" y2="46" stroke="#A61C1C" stroke-width="3.6"/>
                <polygon points="26,40 26,52 14,46" fill="#A61C1C"/>
                <circle cx="152" cy="46" r="5" fill="#A61C1C"/>
                <text x="152" y="66" font-family="Newsreader, Georgia, serif" font-size="11" font-style="italic" text-anchor="middle" fill="#111111">b</text>
                <text x="112" y="85" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" text-anchor="middle" fill="#A61C1C">]−∞, b]  ⇔  x ≤ b</text>
              </svg>`,
              caption: 'El infinito ±∞ siempre es abierto'
            }
          }
        ]
      },
      {
        num: '0.3',
        title: 'Regla de Oro del Signo Negativo',
        items: [
          {
            type: 'boxed',
            formula: '$a < b \\;\\xrightarrow{\\cdot\\, c\\;(c < 0)}\\; c\\cdot a > c\\cdot b \\qquad | \\qquad -3x \\le 12 \\iff x \\ge -4$',
            note: 'Sumar o restar cualquier número (incluso negativo) **no** cambia el sentido; solo multiplicar o dividir por un negativo lo invierte.'
          }
        ]
      },
      {
        num: '0.4',
        title: 'Inecuaciones Dobles y Soluciones Enteras',
        items: [
          {
            type: 'bullets',
            items: [
              '**Inecuación doble ($a < mx + b \\le c$):** aplica la misma operación a los **tres** miembros simultáneamente.',
              '**Presupuesto máximo ($n \\le 6,9$):** trunca siempre hacia abajo (**$6$** unidades).',
              '**Cantidad mínima ($n \\ge 6,1$):** sube siempre hacia arriba (**$7$** unidades).'
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**Atajo anti-error de signo:** en $5 - 2x < 11$, pasa $-2x$ a la derecha ($-6 < 2x \\implies x > -3$). Así divides por $+2$ y jamás olvidas invertir el signo.',
      '**En contextos reales verifica el piso $x \\ge 0$:** si un problema pregunta qué valores puede tomar una masa o velocidad, descarta los negativos.',
      '**Chequeo instantáneo con $x = 0$:** tras resolver una inecuación, prueba $x = 0$ en el enunciado original y verifica si coincide con tu intervalo.',
      '**Distingue «supera a» ($>$) de «al menos» ($\\ge$):** ese solo borde cambia si la solución extrema queda incluida o excluida.'
    ]
  },
  guideExercises: [
    {
      id: 'g-alg5-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'La figura muestra el conjunto solución de una inecuación de primer grado representado en la recta numérica. ¿Cuál de las siguientes inecuaciones tiene exactamente ese conjunto solución?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 92" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Recta numérica con intervalo abierto en -2 hacia +∞">
        <rect x="0" y="0" width="465" height="92" fill="#FFFFFF"/>
        <line x1="40" y1="48" x2="425" y2="48" stroke="#9CA3AF" stroke-width="1.6"/>
        <polygon points="42,43 42,53 32,48" fill="#9CA3AF"/>
        <polygon points="423,43 423,53 433,48" fill="#9CA3AF"/>
        <!-- Ticks -4..4 -->
        <g font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#111111" text-anchor="middle">
          <line x1="72" y1="42" x2="72" y2="54" stroke="#111111"/><text x="72" y="70">−4</text>
          <line x1="112" y1="42" x2="112" y2="54" stroke="#111111"/><text x="112" y="70">−3</text>
          <line x1="152" y1="42" x2="152" y2="54" stroke="#111111"/><text x="152" y="70" font-weight="700" fill="#1E4E79">−2</text>
          <line x1="192" y1="42" x2="192" y2="54" stroke="#111111"/><text x="192" y="70">−1</text>
          <line x1="232" y1="42" x2="232" y2="54" stroke="#111111"/><text x="232" y="70">0</text>
          <line x1="272" y1="42" x2="272" y2="54" stroke="#111111"/><text x="272" y="70">1</text>
          <line x1="312" y1="42" x2="312" y2="54" stroke="#111111"/><text x="312" y="70">2</text>
          <line x1="352" y1="42" x2="352" y2="54" stroke="#111111"/><text x="352" y="70">3</text>
          <line x1="392" y1="42" x2="392" y2="54" stroke="#111111"/><text x="392" y="70">4</text>
        </g>
        <!-- Solución x > -2 -->
        <line x1="152" y1="48" x2="423" y2="48" stroke="#1E4E79" stroke-width="4.2"/>
        <polygon points="421,42 421,54 433,48" fill="#1E4E79"/>
        <circle cx="152" cy="48" r="5.5" fill="#FFFFFF" stroke="#1E4E79" stroke-width="2.4"/>
        <text x="288" y="30" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#1E4E79" text-anchor="middle">Conjunto solución (círculo abierto en −2)</text>
      </svg>`,
      options: [
        { id: 'A', text: '$1 - 3x \\le 7$' },
        { id: 'B', text: '$1 - 3x < 7$' },
        { id: 'C', text: '$1 - 3x > 7$' },
        { id: 'D', text: '$3x - 1 < -7$' }
      ],
      correct: 'B',
      hint: 'El gráfico representa $x > -2$. Resuelve cada alternativa recordando invertir el signo al dividir por $-3$.',
      answer: 'B) $1 - 3x < 7$',
      steps: [
        '**Paso 1: Leer la desigualdad representada en la recta.**\nEl círculo en $-2$ está **abierto** (excluye $-2$) y la flecha apunta hacia la derecha ($+\\infty$):\n$$x > -2$$',
        '**Paso 2: Resolver la Alternativa B.**\n$$1 - 3x < 7 \\implies -3x < 6$$\nDividiendo por $-3$ e **invirtiendo** el signo:\n$$x > -2 \\quad \\checkmark$$',
        '**Paso 3: Descartar las demás.**\n• A da $x \\ge -2$ (cerrado). • C da $x < -2$ (izquierda). • D da $x < -2$. Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando la alternativa tenga $-3x$, prueba primero $x = 0$ (que está pintado en la recta): en B da $1 < 7$ (V), en C da $1 > 7$ (F), en D da $-1 < -7$ (F); luego prueba el borde $x = -2$ para descartar A.\n\n**Análisis de distractores:**\n• **Opción A ($1 - 3x \\le 7$):** Incluye el punto $-2$ (requeriría círculo relleno).\n• **Opción C ($1 - 3x > 7$):** Apunta hacia la **izquierda** ($x < -2$).\n• **Opción D ($3x - 1 < -7$):** Equivale a $3x < -6 \\implies x < -2$ (lado opuesto).'
    },
    {
      id: 'g-alg5-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'La señalética de una zona urbana indica la rapidez máxima permitida para automóviles (en $\\text{km/h}$) y la rapidez mínima en la autopista contigua. Si la rapidez $v$ de un vehículo en movimiento **supera** el mínimo de $40\\text{ km/h}$ y **no excede** el máximo de $90\\text{ km/h}$, ¿cuál intervalo representa los valores válidos de $v$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 220 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Señalética vial de rapidez mínima 40 y máxima 90 km/h">
        <rect x="0" y="0" width="220" height="116" fill="#FFFFFF"/>
        <!-- Señal mínima -->
        <circle cx="58" cy="54" r="34" fill="#E8F1F8" stroke="#1E4E79" stroke-width="4.5"/>
        <text x="58" y="61" font-family="IBM Plex Sans, sans-serif" font-size="22" font-weight="700" fill="#1E4E79" text-anchor="middle">40</text>
        <text x="58" y="104" font-family="IBM Plex Sans, sans-serif" font-size="8" font-weight="700" fill="#1E4E79" text-anchor="middle">Mínima (excl.)</text>
        <!-- Señal máxima -->
        <circle cx="162" cy="54" r="34" fill="#FFFFFF" stroke="#A61C1C" stroke-width="4.5"/>
        <text x="162" y="61" font-family="IBM Plex Sans, sans-serif" font-size="22" font-weight="700" fill="#111111" text-anchor="middle">90</text>
        <text x="162" y="104" font-family="IBM Plex Sans, sans-serif" font-size="8" font-weight="700" fill="#A61C1C" text-anchor="middle">Máxima (incl.)</text>
      </svg>`,
      options: [
        { id: 'A', text: '$[40, 90]$' },
        { id: 'B', text: '$]40, 90[$' },
        { id: 'C', text: '$]40, 90]$' },
        { id: 'D', text: '$[40, 90[$' }
      ],
      correct: 'C',
      hint: '«Supera $40$» significa $v > 40$ (abierto); «no excede $90$» significa $v \\le 90$ (cerrado).',
      answer: 'C) $]40, 90]$',
      steps: [
        '**Paso 1: Traducir cada condición verbal.**\n• «Supera $40$»: $v > 40$ (excluye $40$, corchete abierto $]40$).\n• «No excede $90$»: $v \\le 90$ (incluye $90$, corchete cerrado $90]$).',
        '**Paso 2: Combinar ambas condiciones.**\n$$40 < v \\le 90 \\iff v \\in \\;]40, 90]$$',
        '**Paso 3: Concluir.**\nEl intervalo exacto es **$]40, 90]$** (Alternativa C).'
      ],
      demreTip: '**Estrategia DEMRE:** Identifica primero los dos bordes por separado ($>$ abierto, $\\le$ cerrado) antes de mirar las cuatro opciones de corchetes.\n\n**Análisis de distractores:**\n• **Opción A ($[40, 90]$):** Incluye erróneamente el $40$.\n• **Opción B ($]40, 90[$):** Excluye erróneamente el $90$.\n• **Opción D ($[40, 90[$):** Invierte ambos corchetes (incluye $40$ y excluye $90$).'
    },
    {
      id: 'g-alg5-3',
      num: 3,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: '¿Cuál es el **mayor número entero** que satisface la inecuación $3(x + 2) - 5x > 1$?',
      options: [
        { id: 'A', text: '$1$' },
        { id: 'B', text: '$2$' },
        { id: 'C', text: '$3$' },
        { id: 'D', text: '$4$' }
      ],
      correct: 'B',
      hint: 'Reduce a $-2x > -5$, divide por $-2$ invirtiendo el sentido y busca el mayor entero estrictamente menor que $2,5$.',
      answer: 'B) $2$',
      steps: [
        '**Paso 1: Distribuir y reducir términos semejantes.**\n$$3x + 6 - 5x > 1 \\implies -2x + 6 > 1 \\implies -2x > -5$$',
        '**Paso 2: Dividir por $-2$ invirtiendo el sentido.**\n$$x < \\dfrac{-5}{-2} = 2,5$$',
        '**Paso 3: Identificar el mayor número entero que cumple $x < 2,5$.**\nEl mayor entero estrictamente menor que $2,5$ es **$2$**.\nComprobación: con $x = 2$, $3(4) - 10 = 2 > 1$ ✓; con $x = 3$, $3(5) - 15 = 0 \\not> 1$. ✗ Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Comprobar $x = 2$ y $x = 3$ en el enunciado original toma 4 segundos y garantiza la clave al 100%.\n\n**Análisis de distractores:**\n• **Opción A ($1$):** Es solución, pero no es el **mayor** entero ($2$ también cumple).\n• **Opción C ($3$):** Redondea $2,5$ hacia arriba; da $0 > 1$ (falso).\n• **Opción D ($4$):** Da $-2 > 1$ (falso).'
    },
    {
      id: 'g-alg5-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para resolver la inecuación $2(x - 3) - 5x \\ge 9$, un estudiante realiza los siguientes pasos, cometiendo un error:\n• **Paso 1:** distribuye el $2$, obteniendo $2x - 6 - 5x \\ge 9$.\n• **Paso 2:** reduce términos semejantes, obteniendo $-3x - 6 \\ge 9$.\n• **Paso 3:** suma $6$ en ambos lados, obteniendo $-3x \\ge 15$.\n• **Paso 4:** divide por $-3$, concluyendo $x \\ge -5$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'D',
      hint: 'Revisa qué ocurre con el símbolo $\\ge$ al dividir ambos lados por $-3$.',
      answer: 'D) En el Paso 4',
      steps: [
        '**Paso 1: Verificar Pasos 1, 2 y 3.**\n• Paso 1: $2(x - 3) = 2x - 6$. ✓\n• Paso 2: $2x - 5x = -3x$, queda $-3x - 6 \\ge 9$. ✓\n• Paso 3: sumar $+6$ mantiene el sentido, queda $-3x \\ge 15$. ✓',
        '**Paso 2: Auditar el Paso 4 (aquí está el primer error).**\nAl dividir ambos lados por **$-3$** (un número negativo), el sentido de la desigualdad **debe invertirse** de $\\ge$ a $\\le$:\n$$x \\le \\dfrac{15}{-3} \\implies x \\le -5$$\nEl estudiante mantuvo $\\ge$ erróneamente. El primer error ocurre **en el Paso 4** (Alternativa D).',
        '**Paso 3: Verificar con $x = -6$.**\n$2(-9) - 5(-6) = -18 + 30 = 12 \\ge 9$. ✓ (En cambio $x = 0$ da $-6 \\not\\ge 9$.)'
      ],
      demreTip: '**Estrategia DEMRE:** En ítems de *Argumentar* con inecuaciones, vigila el **último paso** (división por coeficiente negativo); es la trampa más frecuente del DEMRE.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** La distributividad $2x - 6$ es correcta.\n• **Opción B (Paso 2):** La reducción $-3x - 6$ es correcta.\n• **Opción C (Paso 3):** Sumar $+6$ a ambos lados no cambia el sentido y entrega $-3x \\ge 15$.'
    },
    {
      id: 'g-alg5-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'La balanza de la figura se encuentra **inclinada hacia la izquierda** (el platillo izquierdo pesa estrictamente más que el derecho). Si cada bloque $x$ tiene la misma masa positiva, ¿cuál intervalo describe todos los posibles valores de $x$?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 138" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Balanza desequilibrada: platillo izquierdo 2x + 9 más pesado que derecho 5x + 3">
        <rect x="0" y="0" width="465" height="138" fill="#FFFFFF"/>
        <polygon points="212,122 252,122 232,82" fill="#1E4E79"/>
        <!-- Barra inclinada hacia la izquierda (y_izq > y_der) -->
        <line x1="82" y1="92" x2="382" y2="70" stroke="#111111" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="232" cy="81" r="5" fill="#A61C1C"/>
        <!-- Platillo izq (más bajo) -->
        <line x1="108" y1="90" x2="108" y2="72" stroke="#111111" stroke-width="1.3"/>
        <rect x="52" y="68" width="112" height="6" rx="3" fill="#111111"/>
        <rect x="64" y="42" width="44" height="26" rx="3" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.3"/>
        <text x="86" y="59" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1E4E79" text-anchor="middle">2x</text>
        <circle cx="136" cy="54" r="14" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.3"/>
        <text x="136" y="58" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#1B6B4A" text-anchor="middle">9</text>
        <!-- Platillo der (más alto) -->
        <line x1="356" y1="72" x2="356" y2="54" stroke="#111111" stroke-width="1.3"/>
        <rect x="300" y="50" width="112" height="6" rx="3" fill="#111111"/>
        <rect x="312" y="24" width="44" height="26" rx="3" fill="#FCECEC" stroke="#A61C1C" stroke-width="1.3"/>
        <text x="334" y="41" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#A61C1C" text-anchor="middle">5x</text>
        <circle cx="384" cy="36" r="14" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.3"/>
        <text x="384" y="40" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#1B6B4A" text-anchor="middle">3</text>
        <text x="232" y="135" font-family="IBM Plex Sans, sans-serif" font-size="8.4" fill="#333333" text-anchor="middle">Más peso a la izquierda: 2x + 9 &gt; 5x + 3 (con masa x &gt; 0)</text>
      </svg>`,
      options: [
        { id: 'A', text: '$]-\\infty, 2[$' },
        { id: 'B', text: '$]0, 2[$' },
        { id: 'C', text: '$]0, 2]$' },
        { id: 'D', text: '$]2, +\\infty[$' }
      ],
      correct: 'B',
      hint: 'Resuelve $2x + 9 > 5x + 3$ **y** recuerda la restricción física de que la masa de un bloque debe ser positiva ($x > 0$).',
      answer: 'B) $]0, 2[$',
      steps: [
        '**Paso 1: Resolver la inecuación de la balanza.**\n$$2x + 9 > 5x + 3 \\implies 9 - 3 > 5x - 2x \\implies 6 > 3x \\implies x < 2$$',
        '**Paso 2: Incorporar la restricción física del contexto.**\nCada bloque $x$ tiene **masa positiva**, por lo tanto $x > 0$.',
        '**Paso 3: Intersectar ambas condiciones.**\n$$x > 0 \\;\\cap\\; x < 2 \\implies x \\in \\;]0, 2[$$\nAlternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En contextos físicos (masa, longitud, tiempo), el intervalo **se corta en $0$**. La opción $]-\\infty, 2[$ es el distractor número uno para quienes resuelven sin releer «masa positiva».\n\n**Análisis de distractores:**\n• **Opción A ($]-\\infty, 2[$):** Olvida la restricción física $x > 0$ (admitiría masas negativas).\n• **Opción C ($]0, 2]$):** Incluye el borde $x = 2$, donde la balanza estaría en **equilibrio**, no inclinada.\n• **Opción D ($]2, +\\infty[$):** Invierte el sentido de la desigualdad (corresponde a inclinación derecha).'
    },
    {
      id: 'g-alg5-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'Un termómetro en un laboratorio almacena una vacuna cuyo protocolo exige mantenerse **sobre los $2^\\circ\\text{C}$** y **sin superar los $8^\\circ\\text{C}$**. Si la temperatura interior $T$ (en $^\\circ\\text{C}$) se convierte a una lectura en grados Fahrenheit $F = \\frac{9}{5}T + 32$, ¿qué intervalo de valores para **$F$** garantiza una conservación válida?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 185 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Termómetro indicando rango seguro de conservación entre 2 °C y 8 °C">
        <rect x="0" y="0" width="185" height="162" fill="#FFFFFF"/>
        <rect x="52" y="18" width="22" height="106" rx="11" fill="#F3F4F6" stroke="#111111" stroke-width="1.5"/>
        <circle cx="63" cy="128" r="16" fill="#A61C1C" stroke="#111111" stroke-width="1.5"/>
        <!-- Rango seguro 2 a 8 °C -->
        <rect x="56" y="54" width="14" height="44" fill="#1B6B4A"/>
        <rect x="56" y="98" width="14" height="24" fill="#A61C1C"/>
        <line x1="74" y1="54" x2="92" y2="54" stroke="#1B6B4A" stroke-width="1.3"/>
        <line x1="74" y1="98" x2="92" y2="98" stroke="#1E4E79" stroke-width="1.3"/>
        <text x="96" y="57" font-family="IBM Plex Mono, monospace" font-size="8.8" font-weight="700" fill="#1B6B4A">8 °C (incl.)</text>
        <text x="96" y="101" font-family="IBM Plex Mono, monospace" font-size="8.8" font-weight="700" fill="#1E4E79">2 °C (excl.)</text>
        <text x="96" y="79" font-family="IBM Plex Sans, sans-serif" font-size="7.8" fill="#1B6B4A">Rango válido</text>
        <text x="92" y="155" font-family="IBM Plex Sans, sans-serif" font-size="8" fill="#333333" text-anchor="middle">Conversión: F = 1,8·T + 32</text>
      </svg>`,
      options: [
        { id: 'A', text: '$[35,6;\\; 46,4]$' },
        { id: 'B', text: '$]35,6;\\; 46,4]$' },
        { id: 'C', text: '$]35,6;\\; 46,4[$' },
        { id: 'D', text: '$]33,8;\\; 46,4]$' }
      ],
      correct: 'B',
      hint: 'Aplica $F = 1,8T + 32$ a ambos extremos de la desigualdad $2 < T \\le 8$.',
      answer: 'B) $]35,6;\\; 46,4]$',
      steps: [
        '**Paso 1: Plantear la inecuación doble para $T$.**\n$$2 < T \\le 8$$',
        '**Paso 2: Multiplicar los tres miembros por $\\frac{9}{5} = 1,8 > 0$ (mantiene el sentido).**\n$$3,6 < 1,8T \\le 14,4$$',
        '**Paso 3: Sumar $32$ en los tres miembros.**\n$$35,6 < F \\le 46,4 \\implies F \\in \\;]35,6;\\; 46,4]$$\nAlternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Como $F = 1,8T + 32$ es estrictamente creciente ($1,8 > 0$), conserva exactamente los corchetes abierto/cerrado del intervalo original.\n\n**Análisis de distractores:**\n• **Opción A ($[35,6;\\; 46,4]$):** Incluye el extremo inferior $2^\\circ\\text{C}$ («sobre los $2^\\circ\\text{C}$» es estricto).\n• **Opción C ($]35,6;\\; 46,4[$):** Excluye el extremo superior $8^\\circ\\text{C}$ («sin superar» sí lo incluye).\n• **Opción D ($]33,8;\\; 46,4]$):** Usa erróneamente $T = 1^\\circ\\text{C}$ en el extremo inferior.'
    },
    {
      id: 'g-alg5-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'En una prueba de $30$ preguntas, cada respuesta correcta suma **$4$ puntos**, cada incorrecta resta **$1$ punto** y las omitidas no suman ni restan. Si Sofía **no dejó preguntas omitidas** y necesita **al menos $85$ puntos** para clasificar, ¿cuál es el **mínimo número de respuestas correctas** que debe lograr?',
      options: [
        { id: 'A', text: '$22$' },
        { id: 'B', text: '$23$' },
        { id: 'C', text: '$24$' },
        { id: 'D', text: '$25$' }
      ],
      correct: 'B',
      hint: 'Si responde $c$ correctas y no omite ninguna, entonces las incorrectas son **$(30 - c)$**. Plantea $4c - (30 - c) \\ge 85$.',
      answer: 'B) $23$',
      steps: [
        '**Paso 1: Expresar el puntaje en función de las correctas $c$.**\nComo no hay omitidas, las incorrectas son $30 - c$:\n$$P = 4c - 1(30 - c) = 5c - 30$$',
        '**Paso 2: Plantear la condición «al menos $85$ puntos».**\n$$5c - 30 \\ge 85 \\implies 5c \\ge 115 \\implies c \\ge 23$$',
        '**Paso 3: Verificar exactamente en el borde $c = 23$.**\n$23$ correctas y $7$ incorrectas: $23(4) - 7 = 92 - 7 = 85$ puntos exactos. ✓ Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando no hay omitidas, cada pregunta que cambias de incorrecta a correcta mejora tu puntaje en **$4 - (-1) = 5$ puntos** (el coeficiente de $c$ en $5c - 30$).\n\n**Análisis de distractores:**\n• **Opción A ($22$):** Da $22(4) - 8 = 80 < 85$ (comete el error de calcular $4c \\ge 85 \\implies c \\ge 21,25 \\to 22$, olvidando los descuentos).\n• **Opción C ($24$):** Da $90$ puntos; cumple, pero no es el **mínimo**.\n• **Opción D ($25$):** Da $95$ puntos (sobreestima los descuentos).'
    },
    {
      id: 'g-alg5-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Determina el conjunto de todos los números reales $x$ que satisfacen simultáneamente:\n$$\\dfrac{x + 1}{2} \\le 3 \\qquad \\text{y} \\qquad 2 - x < 5$$',
      options: [
        { id: 'A', text: '$]-3, 5]$' },
        { id: 'B', text: '$[-3, 5]$' },
        { id: 'C', text: '$]3, 5]$' },
        { id: 'D', text: '$]-\\infty, 5]$' }
      ],
      correct: 'A',
      hint: 'Resuelve cada inecuación por separado e intersecta ambos rayos en la recta numérica.',
      answer: 'A) $]-3, 5]$',
      steps: [
        '**Paso 1: Resolver la primera inecuación.**\n$$\\dfrac{x + 1}{2} \\le 3 \\implies x + 1 \\le 6 \\implies x \\le 5$$',
        '**Paso 2: Resolver la segunda inecuación (cuidando el signo negativo).**\n$$2 - x < 5 \\implies -x < 3 \\implies x > -3$$',
        '**Paso 3: Intersectar ambas condiciones.**\n$$x > -3 \\;\\cap\\; x \\le 5 \\implies x \\in \\;]-3, 5]$$\nAlternativa **A**.'
      ],
      demreTip: '**Estrategia DEMRE:** Dibuja una mini recta con los dos rayos encima antes de elegir la alternativa: ves de un vistazo cuál extremo es abierto y cuál cerrado.\n\n**Análisis de distractores:**\n• **Opción B ($[-3, 5]$):** Incluye $-3$ erróneamente (la segunda inecuación es estricta $<$).\n• **Opción C ($]3, 5]$):** Pierde el signo negativo al pasar $-x < 3$ como $x > 3$.\n• **Opción D ($]-\\infty, 5]$):** Solo resuelve la primera inecuación e ignora la segunda.'
    },
    {
      id: 'g-alg5-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'En el siguiente diagrama de la recta numérica se ilustran las soluciones $S_1$ (tramo superior) y $S_2$ (tramo inferior). ¿Cuántos **números enteros** pertenecen a $S_1 \\cap S_2$?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Intersección de S1 = [-3, 4[ y S2 = ]-1, 6]">
        <rect x="0" y="0" width="465" height="118" fill="#FFFFFF"/>
        <line x1="36" y1="84" x2="430" y2="84" stroke="#111111" stroke-width="1.5"/>
        <!-- Ticks -4..7: 11 intervals -> 32px/u starting x=56 for -4 -->
        <g font-family="IBM Plex Mono, monospace" font-size="8.6" fill="#111111" text-anchor="middle">
          <line x1="56" y1="80" x2="56" y2="88" stroke="#111111"/><text x="56" y="102">−4</text>
          <line x1="88" y1="80" x2="88" y2="88" stroke="#111111"/><text x="88" y="102">−3</text>
          <line x1="120" y1="80" x2="120" y2="88" stroke="#111111"/><text x="120" y="102">−2</text>
          <line x1="152" y1="80" x2="152" y2="88" stroke="#111111"/><text x="152" y="102" font-weight="700" fill="#A61C1C">−1</text>
          <line x1="184" y1="80" x2="184" y2="88" stroke="#111111"/><text x="184" y="102">0</text>
          <line x1="216" y1="80" x2="216" y2="88" stroke="#111111"/><text x="216" y="102">1</text>
          <line x1="248" y1="80" x2="248" y2="88" stroke="#111111"/><text x="248" y="102">2</text>
          <line x1="280" y1="80" x2="280" y2="88" stroke="#111111"/><text x="280" y="102">3</text>
          <line x1="312" y1="80" x2="312" y2="88" stroke="#111111"/><text x="312" y="102" font-weight="700" fill="#1E4E79">4</text>
          <line x1="344" y1="80" x2="344" y2="88" stroke="#111111"/><text x="344" y="102">5</text>
          <line x1="376" y1="80" x2="376" y2="88" stroke="#111111"/><text x="376" y="102">6</text>
          <line x1="408" y1="80" x2="408" y2="88" stroke="#111111"/><text x="408" y="102">7</text>
        </g>
        <!-- S1 = [-3, 4[ -->
        <line x1="88" y1="32" x2="312" y2="32" stroke="#1E4E79" stroke-width="3.2"/>
        <circle cx="88" cy="32" r="4.5" fill="#1E4E79"/>
        <circle cx="312" cy="32" r="4.5" fill="#FFFFFF" stroke="#1E4E79" stroke-width="2"/>
        <text x="196" y="23" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#1E4E79" text-anchor="middle">S₁ = [−3, 4[</text>
        <!-- S2 = ]-1, 6] -->
        <line x1="152" y1="56" x2="376" y2="56" stroke="#A61C1C" stroke-width="3.2"/>
        <circle cx="152" cy="56" r="4.5" fill="#FFFFFF" stroke="#A61C1C" stroke-width="2"/>
        <circle cx="376" cy="56" r="4.5" fill="#A61C1C"/>
        <text x="268" y="48" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#A61C1C" text-anchor="middle">S₂ = ]−1, 6]</text>
        <!-- Zona traslape -->
        <rect x="152" y="76" width="160" height="14" fill="#1B6B4A" fill-opacity="0.22"/>
      </svg>`,
      options: [
        { id: 'A', text: '$3$' },
        { id: 'B', text: '$4$' },
        { id: 'C', text: '$5$' },
        { id: 'D', text: '$6$' }
      ],
      correct: 'B',
      hint: 'Determina $S_1 \\cap S_2 = \\;]-1, 4[$ y enumera uno por uno los enteros estrictamente comprendidos entre $-1$ y $4$.',
      answer: 'B) $4$',
      steps: [
        '**Paso 1: Obtener el intervalo intersección $S_1 \\cap S_2$.**\nEl mayor de los extremos inferiores es $-1$ (abierto en $S_2$). El menor de los extremos superiores es $4$ (abierto en $S_1$):\n$$S_1 \\cap S_2 = \\;]-1, 4[$$',
        '**Paso 2: Listar los enteros contenidos en $]-1, 4[$.**\n$$\\{0,\\; 1,\\; 2,\\; 3\\}$$',
        '**Paso 3: Contar y verificar.**\nExactamente **$4$ números enteros** (recuerda que el $0$ **sí** es entero). Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Para $]a, b[$ con enteros $a < b$, la cantidad de enteros interiores es siempre **$b - a - 1$**: $4 - (-1) - 1 = 4$.\n\n**Análisis de distractores:**\n• **Opción A ($3$):** Olvida contar el cero ($\\{1, 2, 3\\}$).\n• **Opción C ($5$):** Incluye erróneamente uno de los extremos abiertos ($-1$ o $4$).\n• **Opción D ($6$):** Incluye **ambos** extremos abiertos ($-1$ y $4$).'
    },
    {
      id: 'g-alg5-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Se sabe que $x$ e $y$ son números reales tales que **$x < y$**. ¿Cuál de las siguientes afirmaciones es **siempre verdadera** sin importar los signos de $x$ e $y$?',
      options: [
        { id: 'A', text: '$x^2 < y^2$' },
        { id: 'B', text: '$-2x < -2y$' },
        { id: 'C', text: '$3x - 7 < 3y - 7$' },
        { id: 'D', text: '$\\dfrac{1}{x} > \\dfrac{1}{y}$' }
      ],
      correct: 'C',
      hint: 'Busca la única transformación que aplica una multiplicación por número **positivo** y una suma/resta.',
      answer: 'C) $3x - 7 < 3y - 7$',
      steps: [
        '**Paso 1: Probar contraejemplos rápidos en A, B y D.**\n• **A ($x^2 < y^2$):** con $x = -3, y = 2$, $(-3)^2 = 9 \\not< 4$. Falsa.\n• **B ($-2x < -2y$):** multiplicar por $-2$ invierte la desigualdad ($-2x > -2y$). Falsa.\n• **D ($\\frac{1}{x} > \\frac{1}{y}$):** con $x = -2, y = 3$, $-\\frac{1}{2} \\not> \\frac{1}{3}$ (además falla si alguno es $0$). Falsa.',
        '**Paso 2: Justificar C.**\nPartiendo de $x < y$, multiplicamos por $3 > 0$ (mantiene el sentido: $3x < 3y$) y restamos $7$ (mantiene el sentido: $3x - 7 < 3y - 7$). **Siempre verdadera** (Alternativa C).'
      ],
      demreTip: '**Estrategia DEMRE:** Ante cualquier pregunta de desigualdades «siempre verdaderas» sin restricción de signo, el par de prueba **$x = -3,\\; y = 2$** derriba casi todos los distractores al instante.\n\n**Análisis de distractores:**\n• **Opción A:** Solo vale si $0 \\le x < y$.\n• **Opción B:** Invierte erróneamente el signo requerido al multiplicar por $-2$.\n• **Opción D:** Solo vale cuando $x$ e $y$ tienen el **mismo signo** y ninguno es cero.'
    },
    {
      id: 'g-alg5-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'Una pyme vende poleras personalizadas a \\$9.000 cada una. Tiene costos fijos mensuales de \\$180.000 y un costo variable de \\$4.000 por polera. ¿Cuántas poleras debe vender **como mínimo** al mes para obtener una **ganancia estrictamente mayor a \\$120.000**?',
      options: [
        { id: 'A', text: '$59$ poleras' },
        { id: 'B', text: '$60$ poleras' },
        { id: 'C', text: '$61$ poleras' },
        { id: 'D', text: '$62$ poleras' }
      ],
      correct: 'C',
      hint: 'Plantea $\\text{Ganancia} = \\text{Ingreso} - \\text{Costo total} > 120.000$: $9.000n - (180.000 + 4.000n) > 120.000$.',
      answer: 'C) $61$ poleras',
      steps: [
        '**Paso 1: Construir la expresión de ganancia mensual.**\n$$G(n) = 9.000n - (180.000 + 4.000n) = 5.000n - 180.000$$',
        '**Paso 2: Plantear «ganancia estrictamente mayor a \\$120.000».**\n$$5.000n - 180.000 > 120.000 \\implies 5.000n > 300.000 \\implies n > 60$$',
        '**Paso 3: Determinar el mínimo entero estrictamente mayor que $60$.**\nCon $n = 60$ la ganancia es exactamente \\$120.000 (**no** supera \\$120.000). Por lo tanto, necesita **$61$ poleras** (ganancia \\$125.000). Alternativa **C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Subraya la palabra «**estrictamente mayor**»: obliga a usar $>$ en lugar de $\\ge$, desplazando la respuesta de $60$ a $61$.\n\n**Análisis de distractores:**\n• **Opción A ($59$):** Entrega ganancia de \\$115.000.\n• **Opción B ($60$):** Es el distractor estrella; da **exactamente** \\$120.000 (falla la desigualdad estricta $>$).\n• **Opción D ($62$):** Cumple, pero no es el mínimo requerido.'
    },
    {
      id: 'g-alg5-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Para un triángulo cualquiera, la suma de las longitudes de dos lados debe ser **estrictamente mayor** que el tercer lado (desigualdad triangular). Si los lados de un triángulo miden $5\\text{ cm}$, $9\\text{ cm}$ y $(x + 3)\\text{ cm}$ (como en la figura), ¿cuál intervalo contiene exactamente todos los posibles valores reales de $x$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 212 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo con lados de 5 cm, 9 cm y x+3 cm">
        <rect x="0" y="0" width="212" height="132" fill="#FFFFFF"/>
        <polygon points="24,104 188,104 114,22" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.8"/>
        <g font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#111111">
          <text x="58" y="57" text-anchor="end" fill="#1E4E79">5 cm</text>
          <text x="158" y="57" fill="#1B6B4A">9 cm</text>
          <text x="106" y="121" text-anchor="middle" fill="#A61C1C">(x + 3) cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$]4, 14[$' },
        { id: 'B', text: '$]1, 11[$' },
        { id: 'C', text: '$[1, 11]$' },
        { id: 'D', text: '$]1, 14[$' }
      ],
      correct: 'B',
      hint: 'El tercer lado $L = x + 3$ debe cumplir $|9 - 5| < x + 3 < 9 + 5$, es decir, $4 < x + 3 < 14$.',
      answer: 'B) $]1, 11[$',
      steps: [
        '**Paso 1: Aplicar la desigualdad triangular al lado $L = x + 3$.**\nUn lado siempre está estrictamente entre la diferencia y la suma de los otros dos:\n$$9 - 5 < x + 3 < 9 + 5 \\implies 4 < x + 3 < 14$$',
        '**Paso 2: Restar $3$ en los tres miembros.**\n$$1 < x < 11 \\implies x \\in \\;]1, 11[$$',
        '**Paso 3: Verificar extremos.**\nCon $x = 1$: lados $5, 9, 4$ ($5+4=9$, degenera en segmento). Con $x = 11$: lados $5, 9, 14$ ($5+9=14$, degenera en segmento). Ambos excluidos. ✓ Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En problemas de existencia de triángulos, la regla $|a - b| < c < a + b$ resume en una sola línea las tres desigualdades triangulares.\n\n**Análisis de distractores:**\n• **Opción A ($]4, 14[$):** Es el rango del **lado completo** $(x + 3)$, olvidando restar $3$ para despejar $x$.\n• **Opción C ($[1, 11]$):** Incluye los bordes donde los tres puntos quedan colineales (no forman triángulo).\n• **Opción D ($]1, 14[$):** Resta $3$ solo en el límite inferior y olvida restarlo en el superior.'
    }
  ]
};

export default INECUACIONES_CHAPTER;
