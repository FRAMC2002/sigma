/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo I: Números
 * Capítulo 02: Números Racionales (ℚ)
 */

const DIAGRAM_CONJUNTOS_Q_SVG = `
<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Inclusión de conjuntos numéricos naturales, enteros y racionales">
  <rect x="0" y="0" width="760" height="190" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="24" y="26" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">JERARQUÍA NUMÉRICA · ℕ ⊂ ℕ₀ ⊂ ℤ ⊂ ℚ</text>

  <!-- Óvalo Q -->
  <rect x="34" y="42" width="692" height="130" rx="65" fill="#E8F2EE" stroke="#16382C" stroke-width="2.2"/>
  <text x="92" y="76" font-family="Newsreader, Georgia, serif" font-size="22" font-weight="700" fill="#16382C">ℚ</text>
  <text x="92" y="96" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="600" fill="#16382C">Racionales</text>
  <text x="92" y="120" font-family="IBM Plex Mono, monospace" font-size="11" fill="#46554E">3/4 · -2/5</text>
  <text x="92" y="138" font-family="IBM Plex Mono, monospace" font-size="11" fill="#46554E">0,25 · 1,3̅</text>

  <!-- Óvalo Z -->
  <rect x="200" y="56" width="504" height="102" rx="51" fill="#F7EFE0" stroke="#A67C37" stroke-width="2"/>
  <text x="258" y="88" font-family="Newsreader, Georgia, serif" font-size="20" font-weight="700" fill="#8C6528">ℤ</text>
  <text x="258" y="106" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#8C6528">Enteros</text>
  <text x="258" y="128" font-family="IBM Plex Mono, monospace" font-size="11" fill="#7D5817">-7 · -1 · -42</text>

  <!-- Óvalo N0 -->
  <rect x="380" y="70" width="302" height="74" rx="37" fill="#F7E9EC" stroke="#7D2638" stroke-width="1.8"/>
  <text x="424" y="100" font-family="Newsreader, Georgia, serif" font-size="18" font-weight="700" fill="#7D2638">ℕ₀</text>
  <text x="424" y="120" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#7D2638">0</text>

  <!-- Óvalo N -->
  <rect x="478" y="80" width="184" height="54" rx="27" fill="#16382C"/>
  <text x="515" y="112" font-family="Newsreader, Georgia, serif" font-size="18" font-weight="700" fill="#F6E6C2">ℕ</text>
  <text x="546" y="111" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#FFFDF9">1, 2, 3, …</text>
</svg>`;

const FRACCION_RECTA_SVG = `
<svg viewBox="0 0 760 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fracciones y decimales equivalentes entre 0 y 1">
  <rect x="0" y="0" width="760" height="120" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="24" y="25" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">DENSIDAD Y EQUIVALENCIAS CLAVE EN EL INTERVALO [0, 1]</text>
  <line x1="60" y1="62" x2="700" y2="62" stroke="#1C1917" stroke-width="2.4"/>
  <!-- 0, 1/4, 1/3, 1/2, 2/3, 3/4, 1 -->
  <g font-family="IBM Plex Mono, monospace" text-anchor="middle">
    <circle cx="60" cy="62" r="5" fill="#1C1917"/><text x="60" y="47" font-size="11.5" font-weight="700" fill="#1C1917">0</text><text x="60" y="88" font-size="10.5" fill="#787066">0,00</text>
    <circle cx="220" cy="62" r="4.5" fill="#16382C"/><text x="220" y="47" font-size="11.5" font-weight="700" fill="#16382C">1/4</text><text x="220" y="88" font-size="10.5" fill="#16382C">0,25</text>
    <circle cx="273" cy="62" r="4.5" fill="#A67C37"/><text x="273" y="47" font-size="11.5" font-weight="700" fill="#8C6528">1/3</text><text x="273" y="102" font-size="10" fill="#8C6528">0,333…</text>
    <circle cx="380" cy="62" r="5.5" fill="#7D2638"/><text x="380" y="47" font-size="12" font-weight="700" fill="#7D2638">1/2</text><text x="380" y="88" font-size="10.5" fill="#7D2638">0,50</text>
    <circle cx="487" cy="62" r="4.5" fill="#A67C37"/><text x="487" y="47" font-size="11.5" font-weight="700" fill="#8C6528">2/3</text><text x="487" y="102" font-size="10" fill="#8C6528">0,666…</text>
    <circle cx="540" cy="62" r="4.5" fill="#16382C"/><text x="540" y="47" font-size="11.5" font-weight="700" fill="#16382C">3/4</text><text x="540" y="88" font-size="10.5" fill="#16382C">0,75</text>
    <circle cx="700" cy="62" r="5" fill="#1C1917"/><text x="700" y="47" font-size="11.5" font-weight="700" fill="#1C1917">1</text><text x="700" y="88" font-size="10.5" fill="#787066">1,00</text>
  </g>
</svg>`;

const RACIONALES_CHAPTER = {
  id: 'm1-num-racionales',
  axisId: 'm1-numeros',
  chapterNum: '02',
  volumeTitle: 'Tomo I · Eje de Números',
  unit: 'Enteros y racionales',
  title: 'Números Racionales',
  symbol: 'ℚ',
  subtitle: 'Fracciones, densidad, orden, operatoria completa, decimales periódicos y semiperiódicos, y aproximaciones DEMRE.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '50–65 min',
  demreWeight: 'Alta frecuencia (5–8 ítems directos en M1)',
  symbology: [
    { symbol: '$\\mathbb{Q}$', reading: 'Conjunto de los racionales', meaning: 'Todas las fracciones $\\frac{a}{b}$ con $a, b \\in \\mathbb{Z}$ y $b \\neq 0$.' },
    { symbol: '$\\mathbb{Q}^*$', reading: 'Conjunto de los irracionales', meaning: 'Decimales infinitos no periódicos (no se escriben como fracción). Ej.: $\\pi, \\sqrt{2}$.' },
    { symbol: '$\\frac{a}{b}$', reading: '$a$ partido por $b$', meaning: 'Fracción con numerador $a$ y denominador $b \\neq 0$. Equivale a $a : b$.' },
    { symbol: '$k\\frac{a}{b}$', reading: 'Número mixto', meaning: 'Suma abreviada $k + \\frac{a}{b}$ (no multiplicación). Ej.: $2\\frac{1}{3} = \\frac{7}{3}$.' },
    { symbol: '$0{,}\\overline{a}$', reading: 'Decimal periódico', meaning: 'La barra superior indica el dígito o bloque que se repite infinitamente. Ej.: $0{,}\\overline{3} = 0{,}333\\dots$' },
    { symbol: '$0{,}a\\overline{b}$', reading: 'Decimal semiperiódico', meaning: '$a$ es el anteperíodo (no se repite) y $b$ es el período (se repite). Ej.: $0{,}1\\overline{6} = 0{,}1666\\dots$' },
    { symbol: '$\\approx$', reading: 'Aproximadamente igual a', meaning: 'Indica un valor redondeado o truncado, no exacto. Ej.: $\\frac{1}{3} \\approx 0{,}33$.' },
    { symbol: '$\\text{MCM}$', reading: 'Mínimo común múltiplo', meaning: 'Menor múltiplo positivo común; se usa para igualar denominadores.' },
    { symbol: '$\\text{MCD}$', reading: 'Máximo común divisor', meaning: 'Mayor divisor positivo común; se usa para simplificar fracciones.' },
    { symbol: '$\\frac{r+s}{2}$', reading: 'Promedio o punto medio', meaning: 'Racional ubicado exactamente a la mitad entre $r$ y $s$.' }
  ],
  objectives: [
    'Comprender la definición formal de $\\mathbb{Q}$, la equivalencia de fracciones, su simplificación a forma irreductible y el manejo correcto del signo.',
    'Ordenar y comparar racionales por múltiples métodos y aplicar la **densidad de $\\mathbb{Q}$** para encontrar valores intermedios.',
    'Dominar suma, resta, multiplicación, división, fracciones compuestas y problemas de **fracción del resto**.',
    'Transformar con exactitud decimales **finitos, periódicos y semiperiódicos** a fracción irreductible comprendiendo su demostración algebraica.',
    'Distinguir con precisión entre **redondeo, truncamiento, defecto y exceso**, especialmente en números negativos.'
  ],
  sections: [
    {
      id: 'sec-2-1',
      num: '2.1',
      title: 'Definición de ℚ, tipos de fracciones y simplificación',
      summary: 'Estructura de los racionales, fracción irreductible, número mixto y equivalencia del signo negativo.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando repartimos $3$ barras de chocolate entre $4$ personas, el resultado ya no es un número entero. Necesitamos ampliar $\\mathbb{Z}$ al conjunto de los **números racionales** $\\mathbb{Q}$, que incluye a todas las fracciones de enteros con denominador distinto de cero y, en consecuencia, a todos los enteros (porque $n = \\frac{n}{1}$).'
        },
        {
          type: 'definition',
          label: 'Definición 2.1 · El conjunto ℚ',
          text: 'Se define el conjunto de los números racionales como:\n$$\\mathbb{Q} = \\left\\{ \\frac{a}{b} \\;:\\; a, b \\in \\mathbb{Z},\\; b \\neq 0 \\right\\}$$\nAquí $a$ es el **numerador** y $b$ es el **denominador**. La división por cero ($b = 0$) **no está definida** en matemática.'
        },
        {
          type: 'svg',
          caption: 'Figura 2.1 — Relación de inclusión entre conjuntos numéricos: todo natural es entero y todo entero es racional.',
          markup: DIAGRAM_CONJUNTOS_Q_SVG
        },
        {
          type: 'table',
          caption: 'Tabla 2.1 — Clasificación y conversión de fracciones',
          headers: ['Tipo', 'Condición', 'Ejemplo', 'Equivalencia / Observación'],
          rows: [
            ['**Propia**', '$|a| < |b|$', '$\\frac{3}{7}$', 'Su valor está entre $-1$ y $1$'],
            ['**Impropia**', '$|a| \\ge |b|$', '$\\frac{11}{4}$', 'Puede escribirse como número mixto: $2\\frac{3}{4}$'],
            ['**Número mixto**', '$k\\frac{a}{b} = k + \\frac{a}{b}$', '$3\\frac{2}{5}$', 'Conversión: $\\frac{3\\cdot 5 + 2}{5} = \\frac{17}{5}$ *(no es $3\\cdot\\frac{2}{5}$)*'],
            ['**Equivalentes**', '$\\frac{a}{b} = \\frac{c}{d} \\iff ad = bc$', '$\\frac{2}{3} = \\frac{10}{15}$', 'Se obtienen amplificando o simplificando por $k\\neq 0$'],
            ['**Irreductible**', '$\\text{MCD}(|a|, |b|) = 1$', '$\\frac{5}{6}$', 'No se puede simplificar más']
          ]
        },
        {
          type: 'property',
          label: 'Posición del signo negativo en una fracción',
          text: 'Para $a, b \\in \\mathbb{Z}$ con $b \\neq 0$, las tres escrituras representan **exactamente el mismo racional**:\n$$-\\frac{a}{b} = \\frac{-a}{b} = \\frac{a}{-b} \\qquad \\text{y} \\qquad \\frac{-a}{-b} = \\frac{a}{b}$$\nEn un **número mixto negativo** (ej. $-2\\frac{1}{3}$), el signo afecta a todo el número: $-2\\frac{1}{3} = -\\left(2 + \\frac{1}{3}\\right) = -\\frac{7}{3}$.'
        }
      ]
    },
    {
      id: 'sec-2-2',
      num: '2.2',
      title: 'Comparación, orden y densidad de los racionales',
      summary: 'Cuatro estrategias para comparar fracciones en segundos y por qué siempre cabe otro racional entre dos distintos.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Una pregunta clásica de la PAES pide ordenar tres o cuatro números expresados como fracciones y decimales. Elegir la técnica adecuada evita divisiones largas y minimiza errores de cálculo.'
        },
        {
          type: 'svg',
          caption: 'Figura 2.2 — Ubicación de fracciones de uso diario en el intervalo $[0, 1]$. Memorizar estos puntos ahorra mucho tiempo en la PAES.',
          markup: FRACCION_RECTA_SVG
        },
        {
          type: 'list',
          items: [
            '**Método 1 · Producto cruzado (ideal para comparar 2 fracciones):** con **denominadores positivos** ($b, d > 0$): $\\frac{a}{b} < \\frac{c}{d} \\iff a\\cdot d < b\\cdot c$. *(Si algún denominador es negativo, sube el signo menos al numerador primero.)*',
            '**Método 2 · Igualar denominadores (ideal para 3 o más):** amplifica todas las fracciones al $\\text{MCM}$ de sus denominadores; luego compara solo los numeradores.',
            '**Método 3 · Igualar numeradores:** entre fracciones **positivas** de igual numerador, es **mayor** la que tiene **menor denominador** (repartir una torta entre $5$ da trozos mayores que entre $8$: $\\frac{3}{5} > \\frac{3}{8}$).',
            '**Método 4 · Conversión a decimal o punto de referencia:** compara respecto a $\\frac{1}{2}$ o a $1$. Ej.: $\\frac{4}{9} < \\frac{1}{2} < \\frac{5}{8}$.'
          ]
        },
        {
          type: 'property',
          label: 'Propiedad de Densidad de ℚ',
          text: 'A diferencia de $\\mathbb{Z}$ (donde no existe ningún entero entre $3$ y $4$), el conjunto $\\mathbb{Q}$ es **denso**: entre dos números racionales distintos $r < s$ **siempre existen infinitos números racionales**. El más directo de hallar es su **promedio (punto medio)**:\n$$r < \\frac{r + s}{2} < s$$\nPor esta razón, **los números racionales no tienen sucesor ni antecesor**.'
        }
      ]
    },
    {
      id: 'sec-2-3',
      num: '2.3',
      title: 'Operatoria con fracciones y estrategia «fracción del resto»',
      summary: 'Suma, resta, multiplicación, división, fracciones compuestas y resolución de problemas encadenados.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 2.2 — Reglas maestras de operatoria en ℚ (con b, c, d ≠ 0)',
          headers: ['Operación', 'Fórmula general', 'Regla práctica rápida'],
          rows: [
            ['**Suma / Resta igual denom.**', '$\\frac{a}{b} \\pm \\frac{c}{b} = \\frac{a \\pm c}{b}$', 'Conserva el denominador y opera los numeradores'],
            ['**Suma / Resta distinto denom.**', '$\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}$', 'Con 3+ fracciones usa el **MCM** para no inflar números'],
            ['**Multiplicación**', '$\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{a\\cdot c}{b\\cdot d}$', '**Simplifica cruzado antes** de multiplicar'],
            ['**División**', '$\\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c} = \\frac{ad}{bc}$', 'Multiplica por el **inverso multiplicativo (recíproco)**'],
            ['**Fracción compuesta**', '$\\frac{a/b}{c/d} = \\frac{a\\cdot d}{b\\cdot c}$', '«Extremos arriba, medios abajo» (solo si hay 1 fracción arriba y 1 abajo)']
          ]
        },
        {
          type: 'property',
          label: 'Elementos inversos en ℚ',
          text: '• **Inverso aditivo** de $\\frac{a}{b}$: $-\\frac{a}{b}$ (su suma es $0$).\n• **Inverso multiplicativo (recíproco)** de $\\frac{a}{b}$ (con $a \\neq 0$): $\\frac{b}{a}$ (su producto es $1$). El cero **no tiene** inverso multiplicativo.'
        },
        {
          type: 'strategy',
          label: 'Estrategia PAES · «Fracción de una fracción» vs «Fracción del resto»',
          text: '• La palabra **«de»** en fracciones indica **multiplicación**: «los $\\frac{2}{3}$ de $\\frac{3}{5}$» $= \\frac{2}{3}\\cdot\\frac{3}{5} = \\frac{2}{5}$.\n• Si consumes $\\frac{a}{b}$ de una cantidad, **el resto que queda** es $1 - \\frac{a}{b} = \\frac{b-a}{b}$.\n• Ejemplo tipo DEMRE: «Gasta $\\frac{1}{3}$ del dinero y luego $\\frac{2}{5}$ **del resto**». Primero queda $\\frac{2}{3}$. Luego gasta $\\frac{2}{5}$ de $\\frac{2}{3}$, quedando $\\frac{3}{5}\\cdot\\frac{2}{3} = \\frac{2}{5}$ del total original.'
        }
      ]
    },
    {
      id: 'sec-2-4',
      num: '2.4',
      title: 'Decimales y transformación exacta a fracción',
      summary: 'Finitos, periódicos y semiperiódicos: fórmulas exactas, demostración algebraica y el caso 0,999… = 1.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Todo número racional admite una expansión decimal que es **finita** o **infinita periódica** (una secuencia de dígitos se repite indefinidamente). Los decimales infinitos *no* periódicos (como $\\sqrt{2}$ o $\\pi$) **no** son racionales: pertenecen al conjunto de los irracionales $\\mathbb{Q}^*$.'
        },
        {
          type: 'table',
          caption: 'Tabla 2.3 — Las tres familias de decimales racionales y su fórmula de conversión',
          headers: ['Tipo de decimal', 'Ejemplo', 'Regla exacta de numerador y denominador', 'Resultado irreductible'],
          rows: [
            ['**Decimal finito**', '$1{,}25$', 'Numerador: número sin coma. Denominador: $1$ seguido de tantos **$0$** como cifras decimales.', '$\\frac{125}{100} = \\frac{5}{4}$'],
            ['**Infinito periódico**', '$0{,}\\overline{27}$ / $2{,}\\overline{3}$', 'Numerador: (número sin coma) $-$ (parte entera). Denominador: tantos **$9$** como cifras en el período.', '$\\frac{27}{99}=\\frac{3}{11}$ · $\\frac{23-2}{9}=\\frac{7}{3}$'],
            ['**Infinito semiperiódico**', '$1{,}2\\overline{6}$', 'Numerador: (número sin coma) $-$ (todo lo anterior al período). Denominador: tantos **$9$** (período) seguidos de tantos **$0$** (anteperíodo).', '$\\frac{126-12}{90}=\\frac{114}{90}=\\frac{19}{15}$']
          ]
        },
        {
          type: 'property',
          label: '¿Por qué funcionan esas fórmulas? (Demostración elegante para $1{,}2\\overline{6}$)',
          text: 'Sea $x = 1{,}2666\\dots$\n1. Multiplicamos por $100$ para dejar el primer período a la izquierda de la coma: $100x = 126{,}666\\dots$\n2. Multiplicamos por $10$ para alinear la cola periódica: $10x = 12{,}666\\dots$\n3. Restamos ambas ecuaciones (¡las infinitas cifras decimales se cancelan!):\n$$100x - 10x = 126 - 12 \\implies 90x = 114 \\implies x = \\frac{114}{90} = \\frac{19}{15}$$\nEsta técnica también demuestra por qué **$0{,}\\overline{9} = 1$**: si $x = 0{,}\\overline{9}$, entonces $10x - x = 9 \\implies 9x = 9 \\implies x = 1$.'
        },
        {
          type: 'strategy',
          label: '¿Cuándo un decimal irreductible será finito?',
          text: 'Una fracción irreductible $\\frac{a}{b}$ produce un **decimal finito** si y solo si los únicos factores primos de su denominador $b$ son **$2$ y/o $5$**. Ej.: $\\frac{7}{40}$ es finito ($40 = 2^3\\cdot 5$), mientras que $\\frac{1}{6}$ es periódico/semiperiódico ($6 = 2\\cdot 3$ tiene factor $3$).'
        }
      ]
    },
    {
      id: 'sec-2-5',
      num: '2.5',
      title: 'Operatoria con decimales y táctica de elección en PAES',
      summary: 'Alineación de comas, conteo de decimales, división sin comas y criterio para elegir fracción o decimal.',
      blocks: [
        {
          type: 'list',
          items: [
            '**Adición y sustracción decimal:** alinea siempre las **comas decimalmente** y rellena con ceros a la derecha para igualar la cantidad de cifras. Ej.: $3{,}4 - 1{,}275 = 3{,}400 - 1{,}275 = 2{,}125$.',
            '**Multiplicación decimal:** multiplica los números ignorando las comas; al final, el resultado tiene la **suma de cifras decimales** de ambos factores. Ej.: $0{,}12 \\cdot 0{,}5 \\to 12\\cdot 5 = 60$, con $2+1=3$ decimales $\\Rightarrow 0{,}060 = 0{,}06$.',
            '**División decimal:** amplifica dividendo y divisor por la misma potencia de $10$ hasta que el **divisor sea entero**. Ej.: $4{,}2 : 0{,}06 = 420 : 6 = 70$.',
            '**Multiplicar/dividir por $10^k$:** multiplicar corre la coma $k$ lugares a la **derecha**; dividir la corre $k$ lugares a la **izquierda**.'
          ]
        },
        {
          type: 'strategy',
          label: 'Regla de decisión rápida: ¿Fracción o Decimal?',
          text: '• **Transforma SIEMPRE a fracción** cuando aparezcan decimales **periódicos o semiperiódicos** (jamás los operes «cortándolos» en la prueba, porque pierdes exactitud).\n• **Opera en decimal** cuando todos los datos son decimales finitos sencillos (precios, estaturas, litros, sumas y restas directas).\n• En mezclas como $0{,}25 + \\frac{2}{3} - 0{,}\\overline{3}$, convierte todo a fracción: $\\frac{1}{4} + \\frac{2}{3} - \\frac{1}{3} = \\frac{1}{4} + \\frac{1}{3} = \\frac{7}{12}$.'
        }
      ]
    },
    {
      id: 'sec-2-6',
      num: '2.6',
      title: 'Aproximaciones: redondeo, truncamiento, defecto y exceso',
      summary: 'Valor posicional decimal y la diferencia crucial entre truncar y aproximar por defecto en números negativos.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Antes de aproximar un decimal, identifica el orden solicitado: **entero/unidad** ($0$ decimales), **décima** ($1$ decimal), **centésima** ($2$ decimales), **milésima** ($3$ decimales). Luego aplica estrictamente el criterio pedido por el enunciado.'
        },
        {
          type: 'table',
          caption: 'Tabla 2.4 — Comparación oficial de los 4 métodos a la centésima (2 decimales)',
          headers: ['Método', 'Regla exacta', 'En $x = +3{,}476$', 'En $y = -3{,}476$'],
          rows: [
            ['**Redondeo**', 'Mira el dígito siguiente: si es $\\ge 5$, aumenta la magnitud de la cifra en $1$; si es $<5$, la mantiene.', '$3{,}48$', '$-3{,}48$'],
            ['**Truncamiento**', 'Simplemente corta y elimina todas las cifras posteriores (acerca el número al cero).', '$3{,}47$', '$-3{,}47$'],
            ['**Por defecto**', 'El valor aproximado debe ser **menor o igual** que el número real (hacia la **izquierda** en la recta).', '$3{,}47$', '**$-3{,}48$** *(¡Ojo!)*'],
            ['**Por exceso**', 'El valor aproximado debe ser **mayor o igual** que el número real (hacia la **derecha** en la recta).', '$3{,}48$', '**$-3{,}47$** *(¡Ojo!)*']
          ]
        },
        {
          type: 'property',
          label: 'Error de aproximación',
          text: 'El **error absoluto** cometido al aproximar $x$ por $\\tilde{x}$ es $E = |x - \\tilde{x}|$. Entre dos aproximaciones distintas, es más precisa la que produce un menor error absoluto.'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'ex-2-1',
      code: 'Ejemplo 2.1',
      title: 'Operatoria mixta con decimales periódicos y semiperiódicos',
      difficulty: 'Intermedio',
      statement: 'Calcula el valor exacto como fracción irreductible de:\n$$A = \\left( 0{,}\\overline{6} + 1{,}2\\overline{5} \\right) : 0{,}\\overline{3}$$',
      steps: [
        '**Paso 1: Convertir cada decimal a fracción exacta (nunca truncar).**\n• $0{,}\\overline{6} = \\frac{6}{9} = \\frac{2}{3}$.\n• $1{,}2\\overline{5} = \\frac{125 - 12}{90} = \\frac{113}{90}$.\n• $0{,}\\overline{3} = \\frac{3}{9} = \\frac{1}{3}$.',
        '**Paso 2: Sumar dentro del paréntesis usando $\\text{MCM}(3, 90) = 90$.**\nAmplificamos $\\frac{2}{3} = \\frac{60}{90}$.\nLuego: $\\frac{60}{90} + \\frac{113}{90} = \\frac{173}{90}$.',
        '**Paso 3: Dividir multiplicando por el inverso multiplicativo de $\\frac{1}{3}$.**\n$$A = \\frac{173}{90} : \\frac{1}{3} = \\frac{173}{90} \\cdot 3 = \\frac{173}{30}$$',
        '**Paso 4: Verificar si es irreductible.**\nSuma de dígitos de $173$: $1+7+3=11$ (no divisible por $3$, ni por $2$, ni por $5$). Como $30 = 2\\cdot 3\\cdot 5$, la fracción $\\frac{173}{30}$ es irreductible.'
      ],
      answer: '$\\frac{173}{30}$',
      takeaway: 'Cualquier decimal periódico/semiperiódico se transforma primero a fracción. Así conservas la exactitud absoluta y puedes simplificar cruzado.'
    },
    {
      id: 'ex-2-2',
      code: 'Ejemplo 2.2',
      title: 'Fracción compuesta (torre de fracciones) desde abajo hacia arriba',
      difficulty: 'Intermedio',
      statement: 'Determina el valor de la siguiente fracción compuesta:\n$$B = 2 - \\frac{1}{1 + \\frac{1}{2 - \\frac{1}{3}}}$$',
      steps: [
        '**Paso 1: Resolver el denominador más profundo.**\n$2 - \\frac{1}{3} = \\frac{6 - 1}{3} = \\frac{5}{3}$.',
        '**Paso 2: Invertir esa fracción ($\\frac{1}{a/b} = \\frac{b}{a}$).**\n$\\frac{1}{5/3} = \\frac{3}{5}$.',
        '**Paso 3: Sumar en el siguiente nivel.**\n$1 + \\frac{3}{5} = \\frac{8}{5}$.',
        '**Paso 4: Invertir nuevamente y restar desde $2$.**\n$\\frac{1}{8/5} = \\frac{5}{8}$. Finalmente:\n$$B = 2 - \\frac{5}{8} = \\frac{16 - 5}{8} = \\frac{11}{8}$$'
      ],
      answer: '$\\frac{11}{8}$',
      takeaway: 'Las torres de fracciones se desarman siempre **de abajo hacia arriba**, recordando que $1$ dividido por $\\frac{a}{b}$ simplemente invierte la fracción.'
    },
    {
      id: 'ex-2-3',
      code: 'Ejemplo 2.3',
      title: 'Problema de «fracción del resto» con recuperación del total',
      difficulty: 'Tipo PAES',
      statement: 'De un estanque de agua lleno, durante la mañana se extrae $\\frac{2}{5}$ de su capacidad. Por la tarde se extrae $\\frac{1}{3}$ de lo que **quedaba** en el estanque. Si finalmente quedan $400$ litros, ¿cuál es la capacidad total del estanque?',
      steps: [
        '**Paso 1: Calcular qué fracción queda tras la mañana.**\nSe extrajo $\\frac{2}{5}$, por lo que queda $1 - \\frac{2}{5} = \\frac{3}{5}$ de la capacidad total $C$.',
        '**Paso 2: Calcular qué fracción queda tras la tarde.**\nSe extrajo $\\frac{1}{3}$ **del resto**, por lo tanto queda $\\frac{2}{3}$ **de ese resto**:\n$$\\text{Fracción final} = \\frac{2}{3} \\cdot \\frac{3}{5} = \\frac{2}{5}$$',
        '**Paso 3: Igualar la fracción final a los litros restantes.**\n$$\\frac{2}{5} C = 400 \\implies C = 400 \\cdot \\frac{5}{2} = 1.000\\text{ litros}$$',
        '**Paso 4: Verificación completa.**\nMañana salen $\\frac{2}{5}(1.000) = 400\\text{ L}$ (quedan $600\\text{ L}$). Tarde salen $\\frac{1}{3}(600) = 200\\text{ L}$ (quedan $400\\text{ L}$). ✓'
      ],
      answer: '$1.000$ litros',
      takeaway: 'Trabaja multiplicando las fracciones que **quedan** ($1 - \\text{gasto}$): es mucho más corto y evita restar de un denominador equivocado.'
    },
    {
      id: 'ex-2-4',
      code: 'Ejemplo 2.4',
      title: 'Comparación y orden de racionales negativos y decimales',
      difficulty: 'Básico',
      statement: 'Ordena de **menor a mayor** los siguientes números:\n$$p = -\\frac{5}{6}, \\quad q = -0{,}\\overline{8}, \\quad r = -\\frac{7}{8}, \\quad s = -0{,}85$$',
      steps: [
        '**Paso 1: Expresar todos en decimal con 4 cifras para comparar con certeza absoluta.**\n• $p = -\\frac{5}{6} = -0{,}8333\\dots$\n• $q = -0{,}\\overline{8} = -0{,}8888\\dots$\n• $r = -\\frac{7}{8} = -0{,}8750$\n• $s = -0{,}8500$',
        '**Paso 2: Comparar primero los valores absolutos (magnitudes).**\n$0{,}8333 < 0{,}8500 < 0{,}8750 < 0{,}8888$.',
        '**Paso 3: Invertir el orden al ser todos negativos.**\nEl de mayor magnitud es el más pequeño (más a la izquierda en la recta):\n$$-0{,}8888 < -0{,}8750 < -0{,}8500 < -0{,}8333 \\implies q < r < s < p$$'
      ],
      answer: '$q < r < s < p$',
      takeaway: 'Con negativos, siempre ordena primero sus valores positivos y luego invierte las desigualdades.'
    },
    {
      id: 'ex-2-5',
      code: 'Ejemplo 2.5',
      title: 'División de decimales y aproximación por defecto/exceso',
      difficulty: 'Intermedio',
      statement: 'Efectúa la división $M = 1{,}45 : 0{,}06$ y aproxima el resultado a la **décima** por redondeo, truncamiento, defecto y exceso. Haz lo mismo para $-M$.',
      steps: [
        '**Paso 1: Transformar en división de enteros.**\nAmplificamos por $100$: $M = 145 : 6 = 24{,}1666\\dots = 24{,}1\\overline{6}$.',
        '**Paso 2: Aproximar $M = +24{,}1666\\dots$ a la décima.**\n• Redondeo: como la centésima es $6 \\ge 5 \\Rightarrow 24{,}2$.\n• Truncamiento: cortamos tras el $1 \\Rightarrow 24{,}1$.\n• Por defecto ($\\le M$): $24{,}1$.\n• Por exceso ($\\ge M$): $24{,}2$.',
        '**Paso 3: Aproximar $-M = -24{,}1666\\dots$ a la décima.**\n• Redondeo: $-24{,}2$.\n• Truncamiento (corta cifras): $-24{,}1$.\n• Por defecto ($\\le -M$, a la izquierda): **$-24{,}2$**.\n• Por exceso ($\\ge -M$, a la derecha): **$-24{,}1$**.'
      ],
      answer: '$M \\approx 24{,}1\\overline{6}$. En $-M$: defecto $= -24{,}2$ y exceso $= -24{,}1$.',
      takeaway: 'En negativos, el truncamiento **no** coincide con el defecto: truncar acerca al cero, es decir, aproxima por **exceso**.'
    }
  ],
  demreQuestionIds: ['M1-2026-03', 'M1-2026-04', 'M1-2026-07', 'M1-2027-08'],
  traps: [
    {
      title: 'Sumar numeradores y denominadores al sumar fracciones',
      wrong: '$\\frac{1}{2} + \\frac{1}{3} = \\frac{1+1}{2+3} = \\frac{2}{5}$',
      right: '$\\frac{1}{2} + \\frac{1}{3} = \\frac{3+2}{6} = \\frac{5}{6}$',
      explanation: 'Solo puedes sumar porciones que tienen el mismo tamaño (mismo denominador). Siempre amplifica al MCM primero.'
    },
    {
      title: 'Multiplicar por el decimal truncado en vez de convertir',
      wrong: '$0{,}\\overline{3} \\cdot 3 \\approx 0{,}33 \\cdot 3 = 0{,}99$',
      right: '$0{,}\\overline{3} \\cdot 3 = \\frac{1}{3} \\cdot 3 = 1$',
      explanation: 'Truncar un decimal periódico introduce error acumulado. Convierte siempre a fracción antes de operar.'
    },
    {
      title: 'Confundir «del resto» con «del total»',
      wrong: 'Gasta $\\frac{1}{2}$ y luego $\\frac{1}{3}$ del resto $\\Rightarrow 1 - \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$',
      right: 'Queda $\\frac{1}{2}$ y luego $\\frac{2}{3}\\cdot\\frac{1}{2} = \\frac{1}{3}$',
      explanation: 'La segunda fracción se aplica sobre la mitad restante, no sobre el total inicial.'
    },
    {
      title: 'Creer que el truncamiento es igual al defecto en negativos',
      wrong: '$-2{,}78$ por defecto a la décima es $-2{,}7$',
      right: '$-2{,}78$ por defecto a la décima es $-2{,}8$',
      explanation: 'Por defecto significa «menor o igual» (a la izquierda en la recta), y $-2{,}8 < -2{,}78 < -2{,}7$.'
    }
  ],
  formulas: [
    {
      groupTitle: 'Definición, equivalencia y números mixtos',
      items: [
        { name: 'Conjunto $\\mathbb{Q}$', expr: '$\\left\\{\\frac{a}{b} \\;:\\; a, b \\in \\mathbb{Z},\\; b \\neq 0\\right\\}$', note: '$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q}$' },
        { name: 'Amplificación / Simplificación', expr: '$\\frac{a}{b} = \\frac{a \\cdot k}{b \\cdot k}$ ($k \\neq 0$)', note: 'Irreductible si $\\text{MCD}(a,b) = 1$' },
        { name: 'Número mixto positivo', expr: '$c\\frac{a}{b} = c + \\frac{a}{b} = \\frac{cb + a}{b}$', note: 'Ej.: $2\\frac{1}{4} = \\frac{9}{4}$' },
        { name: 'Número mixto negativo', expr: '$-c\\frac{a}{b} = -\\left(c + \\frac{a}{b}\\right) = -\\frac{cb + a}{b}$', note: 'Ej.: $-1\\frac{1}{2} = -\\frac{3}{2}$' }
      ]
    },
    {
      groupTitle: 'Operatoria exacta en $\\mathbb{Q}$',
      items: [
        { name: 'Suma / Resta (general)', expr: '$\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}$', note: 'Ideal: amplificar al $\\text{MCM}(b,d)$' },
        { name: 'Multiplicación', expr: '$\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{ac}{bd}$', note: 'Simplificar cruzado **antes**' },
        { name: 'División', expr: '$\\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}$', note: 'Con $b, c, d \\neq 0$' },
        { name: 'Fracción compleja', expr: '$\\dfrac{a/b}{c/d} = \\dfrac{a \\cdot d}{b \\cdot c}$', note: 'Extremos arriba, medios abajo' },
        { name: 'Inverso multiplicativo', expr: '$\\left(\\frac{a}{b}\\right)^{-1} = \\frac{b}{a}$ ($a,b \\neq 0$)', note: 'Producto con él da $1$' }
      ]
    },
    {
      groupTitle: 'Orden, comparación y densidad',
      items: [
        { name: 'Producto cruzado ($b, d > 0$)', expr: '$\\frac{a}{b} < \\frac{c}{d} \\iff ad < bc$', note: 'Igualdad $\\iff ad = bc$' },
        { name: 'Inversión de desigualdad', expr: '$0 < a < b \\implies \\frac{1}{a} > \\frac{1}{b}$', note: 'Al invertir positivos, gira el signo' },
        { name: 'Punto medio (densidad)', expr: '$r < \\frac{r + s}{2} < s$', note: 'Siempre existe un racional entre dos' },
        { name: 'Condición decimal finito', expr: 'Denom. irreductible $= 2^p \\cdot 5^q$', note: 'Otro primo $\\Rightarrow$ decimal infinito' }
      ]
    },
    {
      groupTitle: 'Conversión decimal $\\leftrightarrow$ fracción',
      items: [
        { name: 'Decimal finito', expr: '$0{,}ab = \\frac{ab}{100}$', note: 'Un $0$ por cada cifra decimal' },
        { name: 'Periódico puro', expr: '$0{,}\\overline{ab} = \\frac{ab}{99}$;\\; $c{,}\\overline{a} = \\frac{ca - c}{9}$', note: 'Un $9$ por cifra del período' },
        { name: 'Semiperiódico', expr: '$0{,}a\\overline{bc} = \\frac{abc - a}{990}$', note: '$9$ por período, $0$ por anteperíodo' },
        { name: 'Identidad notable', expr: '$0{,}\\overline{9} = \\frac{9}{9} = 1$', note: 'Exacto, no aproximación' }
      ]
    },
    {
      groupTitle: 'Fracción de un resto y razones',
      items: [
        { name: 'Fracción de un total', expr: '$\\frac{a}{b}\\text{ de } T = \\frac{a}{b} \\cdot T$', note: '«de» significa multiplicar' },
        { name: 'Fracción que **queda**', expr: '$1 - \\frac{a}{b} = \\frac{b - a}{b}$', note: 'Para descuentos/gastos sucesivos' },
        { name: 'Cambios sucesivos del resto', expr: '$T_{\\text{final}} = T \\cdot \\left(1 - \\frac{a}{b}\\right)\\left(1 - \\frac{c}{d}\\right)$', note: 'Multiplica lo que **va quedando**' },
        { name: 'Rapidez media', expr: '$v_m = \\dfrac{d_{\\text{total}}}{t_{\\text{total}}}$', note: 'Nunca promediar rapideces' }
      ]
    },
    {
      groupTitle: 'Equivalencias rápidas PAES',
      items: [
        { name: 'Medios y cuartos', expr: '$\\frac{1}{2}=0{,}5;\\; \\frac{1}{4}=0{,}25;\\; \\frac{3}{4}=0{,}75$', note: 'Memorizar' },
        { name: 'Quintos', expr: '$\\frac{1}{5}=0{,}2;\\; \\frac{2}{5}=0{,}4;\\; \\frac{3}{5}=0{,}6;\\; \\frac{4}{5}=0{,}8$', note: 'Múltiplos de $0{,}2$' },
        { name: 'Tercios y sextos', expr: '$\\frac{1}{3}=0{,}\\overline{3};\\; \\frac{2}{3}=0{,}\\overline{6};\\; \\frac{1}{6}=0{,}1\\overline{6}$', note: '$\\frac{5}{6}=0{,}8\\overline{3}$' },
        { name: 'Octavos', expr: '$\\frac{1}{8}=0{,}125;\\; \\frac{3}{8}=0{,}375;\\; \\frac{5}{8}=0{,}625;\\; \\frac{7}{8}=0{,}875$', note: 'Saltos de $0{,}125$' },
        { name: 'Novenos', expr: '$\\frac{k}{9} = 0{,}\\overline{k}$ ($1 \\le k \\le 8$)', note: 'Ej.: $\\frac{4}{9} = 0{,}\\overline{4}$' }
      ]
    },
    {
      groupTitle: 'Aproximaciones y error',
      items: [
        { name: 'Positivo ($x > 0$)', expr: '$\\text{Truncamiento} = \\text{Defecto} \\le x$', note: 'Exceso $\\ge x$' },
        { name: 'Negativo ($x < 0$)', expr: '$\\text{Truncamiento} = \\text{Exceso} \\ge x$', note: 'Defecto $\\le x$ (más a la izq.)' },
        { name: 'Redondeo', expr: 'Dígito sig. $\\ge 5 \\Rightarrow$ sube magnitud', note: 'Menor error medio' },
        { name: 'Error absoluto', expr: '$E = |x - \\tilde{x}|$', note: 'Siempre $E \\ge 0$' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-2-1',
      prompt: '¿Qué fracción irreductible equivale al decimal semiperiódico $0{,}1\\overline{6}$?',
      options: [
        { id: 'A', text: '$\\frac{16}{99}$' },
        { id: 'B', text: '$\\frac{1}{6}$' },
        { id: 'C', text: '$\\frac{15}{99}$' },
        { id: 'D', text: '$\\frac{1}{9}$' }
      ],
      correct: 'B',
      explanation: '$\\frac{16 - 1}{90} = \\frac{15}{90} = \\frac{1}{6}$ (un $9$ por el período $6$ y un $0$ por el anteperíodo $1$).'
    },
    {
      id: 'qc-2-2',
      prompt: '¿Cuál es el valor de $\\frac{3}{4} - \\frac{1}{2} \\cdot \\frac{2}{3}$?',
      options: [
        { id: 'A', text: '$\\frac{1}{6}$' },
        { id: 'B', text: '$\\frac{5}{12}$' },
        { id: 'C', text: '$\\frac{1}{2}$' },
        { id: 'D', text: '$\\frac{7}{12}$' }
      ],
      correct: 'B',
      explanation: 'Primero multiplicamos: $\\frac{1}{2}\\cdot\\frac{2}{3} = \\frac{1}{3}$. Luego restamos: $\\frac{3}{4} - \\frac{1}{3} = \\frac{9-4}{12} = \\frac{5}{12}$.'
    },
    {
      id: 'qc-2-3',
      prompt: 'Al aproximar $-4{,}63$ por **defecto** a la décima se obtiene:',
      options: [
        { id: 'A', text: '$-4{,}6$' },
        { id: 'B', text: '$-4{,}7$' },
        { id: 'C', text: '$-4{,}63$' },
        { id: 'D', text: '$-5{,}0$' }
      ],
      correct: 'B',
      explanation: 'Por defecto es el valor menor o igual (a la izquierda en la recta). Como $-4{,}7 < -4{,}63 < -4{,}6$, la respuesta correcta es $-4{,}7$.'
    }
  ],
  guideTheory: {
    objective: 'Operar, convertir, comparar y aproximar números racionales (fracciones y decimales) en diversos contextos cotidianos y matemáticos, identificando procedimientos erróneos conforme al temario oficial PAES M1 (DEMRE).',
    intro: 'Un **número racional** es todo número que puede expresarse como cociente de dos enteros $\\frac{a}{b}$ con $b \\neq 0$. El conjunto $\\mathbb{Q}$ es **denso**: entre dos racionales distintos siempre existen infinitos racionales más.',
    sections: [
      {
        num: '0.1',
        title: 'El Conjunto ℚ y sus Representaciones',
        layout: 'side',
        lead: 'Todo número natural o entero es también racional ($\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q}$). Además, todo racional posee una expansión decimal finita, periódica o semiperiódica.',
        items: [
          {
            type: 'bullets',
            items: [
              '**Fracción equivalente:** $\\frac{a}{b} = \\frac{a \\cdot k}{b \\cdot k}$ ($k \\neq 0$). Simplificar hasta que $\\text{MCD}(a,b) = 1$ entrega la **irreductible**.',
              '**Número mixto:** $c\\frac{a}{b} = c + \\frac{a}{b} = \\frac{c \\cdot b + a}{b}$ (en negativos: $-2\\frac{1}{3} = -2 - \\frac{1}{3}$).',
              '**Decimal finito:** solo ocurre si el denominador irreductible tiene únicamente factores primos $2$ y/o $5$.'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 225 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Inclusión de conjuntos N, Z y Q">
          <rect x="0" y="0" width="225" height="118" fill="#FFFFFF"/>
          <ellipse cx="112" cy="59" rx="100" ry="50" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.3"/>
          <ellipse cx="96" cy="64" rx="68" ry="36" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.2"/>
          <ellipse cx="82" cy="70" rx="38" ry="22" fill="#FFFFFF" stroke="#111111" stroke-width="1.1"/>
          <text x="82" y="74" font-family="Newsreader, Georgia, serif" font-size="11" font-weight="700" fill="#111111" text-anchor="middle">ℕ (1, 2, …)</text>
          <text x="128" y="51" font-family="Newsreader, Georgia, serif" font-size="10.5" font-weight="700" fill="#1B6B4A">ℤ (−3, 0)</text>
          <text x="166" y="34" font-family="Newsreader, Georgia, serif" font-size="11" font-weight="700" fill="#1E4E79">ℚ</text>
          <text x="176" y="68" font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#1E4E79" text-anchor="middle">3/4 · 0,5̅</text>
          <text x="176" y="81" font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#1E4E79" text-anchor="middle">−1,25</text>
        </svg>`,
        sideCaption: 'Relación de inclusión: ℕ ⊂ ℤ ⊂ ℚ'
      },
      {
        num: '0.2',
        title: 'Conversión Exacta de Decimales a Fracción',
        items: [
          {
            type: 'table',
            headers: ['Tipo de decimal', 'Numerador', 'Denominador', 'Ejemplo'],
            rows: [
              ['**Finito**', 'Número sin coma', '$1$ seguido de tantos $0$ como cifras decimales', '$0{,}35 = \\frac{35}{100} = \\frac{7}{20}$'],
              ['**Periódico**', 'Número sin coma $-$ parte entera', 'Tantos $9$ como cifras del **período**', '$1{,}\\overline{3} = \\frac{13 - 1}{9} = \\frac{4}{3}$'],
              ['**Semiperiódico**', 'Número sin coma $-$ parte no periódica', 'Tantos $9$ (período) y tantos $0$ (anteperíodo)', '$0{,}5\\overline{8} = \\frac{58 - 5}{90} = \\frac{53}{90}$']
            ]
          }
        ]
      },
      {
        num: '0.3',
        title: 'Operatoria, Comparación y «Fracción de un Resto»',
        items: [
          {
            type: 'bullets',
            items: [
              '**Suma y resta:** amplifica al $\\text{MCM}$ de los denominadores: $\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}$.',
              '**Multiplicación:** numerador con numerador y denominador con denominador (simplifica **antes** en diagonal).',
              '**División:** multiplica por el inverso multiplicativo: $\\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}$ ($c \\neq 0$).',
              '**Comparación rápida ($b, d > 0$):** $\\frac{a}{b} < \\frac{c}{d} \\iff a \\cdot d < b \\cdot c$ (producto cruzado).'
            ]
          },
          {
            type: 'svgPair',
            left: {
              markup: `<svg viewBox="0 0 232 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fracción de un resto con barras">
                <rect x="0" y="0" width="232" height="96" fill="#FFFFFF"/>
                <rect x="12" y="18" width="69" height="24" fill="#9CA3AF" stroke="#111111" stroke-width="1"/>
                <rect x="81" y="18" width="139" height="24" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
                <text x="46" y="34" font-family="IBM Plex Sans, sans-serif" font-size="8.4" font-weight="700" fill="#111111" text-anchor="middle">Gasto 1/3</text>
                <text x="150" y="34" font-family="IBM Plex Sans, sans-serif" font-size="8.4" fill="#111111" text-anchor="middle">Resto: 2/3 del total</text>
                <rect x="81" y="54" width="69" height="24" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
                <rect x="150" y="54" width="70" height="24" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1"/>
                <text x="115" y="70" font-family="IBM Plex Sans, sans-serif" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">1/2 del resto</text>
                <text x="185" y="70" font-family="IBM Plex Sans, sans-serif" font-size="8" font-weight="700" fill="#1B6B4A" text-anchor="middle">Queda 1/3</text>
                <line x1="81" y1="42" x2="81" y2="54" stroke="#111111" stroke-width="0.9" stroke-dasharray="2,2"/>
                <line x1="220" y1="42" x2="220" y2="54" stroke="#111111" stroke-width="0.9" stroke-dasharray="2,2"/>
              </svg>`,
              caption: 'Multiplica fracciones que quedan: (2/3)·(1/2) = 1/3'
            },
            right: {
              markup: `<svg viewBox="0 0 232 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Densidad de Q punto medio">
                <rect x="0" y="0" width="232" height="96" fill="#FFFFFF"/>
                <line x1="20" y1="50" x2="212" y2="50" stroke="#111111" stroke-width="1.4"/>
                <circle cx="54" cy="50" r="4" fill="#111111"/>
                <circle cx="116" cy="50" r="4.3" fill="#1E4E79"/>
                <circle cx="178" cy="50" r="4" fill="#111111"/>
                <line x1="54" y1="42" x2="116" y2="42" stroke="#1E4E79" stroke-width="1"/>
                <line x1="116" y1="42" x2="178" y2="42" stroke="#1E4E79" stroke-width="1"/>
                <g font-family="Newsreader, Georgia, serif" font-size="11.5" font-style="italic" font-weight="700" text-anchor="middle">
                  <text x="54" y="70" fill="#111111">r</text>
                  <text x="116" y="33" fill="#1E4E79">(r + s) / 2</text>
                  <text x="178" y="70" fill="#111111">s</text>
                </g>
                <text x="116" y="88" font-family="IBM Plex Sans, sans-serif" font-size="8" fill="#333333" text-anchor="middle">Punto medio racional entre r y s</text>
              </svg>`,
              caption: 'Densidad: siempre existe (r + s)/2 ∈ ℚ'
            }
          }
        ]
      },
      {
        num: '0.4',
        title: 'Aproximaciones en la Recta Numérica (Décima)',
        items: [
          {
            type: 'table',
            headers: ['Método', 'Regla general', 'Sobre $+2{,}37$', 'Sobre $-2{,}37$'],
            rows: [
              ['**Redondeo**', 'Si la cifra siguiente es $\\ge 5$, sube en magnitud', '$2{,}4$', '$-2{,}4$'],
              ['**Truncamiento**', 'Corta las cifras sobrantes sin modificar', '$2{,}3$', '$-2{,}3$'],
              ['**Por defecto**', 'El valor **menor o igual** (izquierda en recta)', '$2{,}3$', '$-2{,}4$'],
              ['**Por exceso**', 'El valor **mayor o igual** (derecha en recta)', '$2{,}4$', '$-2{,}3$']
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**Fracción «de lo que queda»:** si gastas $\\frac{2}{5}$ y luego $\\frac{1}{3}$ del **resto**, no sumes fracciones; multiplica lo que queda: $\\frac{3}{5} \\cdot \\frac{2}{3} = \\frac{2}{5}$.',
      '**Trampa de los negativos al aproximar:** en $-2{,}37$, truncar ($-2{,}3$) es aproximar por **exceso** (está a la derecha), no por defecto.',
      '**Igualdad periódica clave:** $0{,}\\overline{9} = \\frac{9}{9} = 1$ (exactamente igual a $1$, no «un poco menor»).',
      '**Rapidez media:** jamás promedies rapideces; calcula siempre $\\dfrac{\\text{distancia total}}{\\text{tiempo total}}$.'
    ]
  },
  guideExercises: [
    {
      id: 'g-2-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En la figura se muestran dos botellas de agua con sus respectivas capacidades en litros. ¿Cuál de las siguientes expresiones representa la **diferencia** de capacidad entre la botella mayor y la menor, en litros?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dos botellas de agua de 2 1/4 L y 1 3/8 L">
        <rect x="0" y="0" width="215" height="155" fill="#FFFFFF"/>
        <!-- Botella 1 (2 1/4 L) -->
        <path d="M52 20 h20 v16 l12 16 v82 a6 6 0 0 1 -6 6 h-32 a6 6 0 0 1 -6 -6 v-82 l12 -16 z" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <rect x="51" y="13" width="22" height="7" rx="1" fill="#1E4E79"/>
        <rect x="41" y="64" width="42" height="74" rx="3" fill="#E8F1F8" stroke="none"/>
        <rect x="44" y="84" width="36" height="24" fill="#FFFFFF" stroke="#1E4E79" stroke-width="0.9"/>
        <text x="62" y="100" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#111111" text-anchor="middle">2 ¼ L</text>
        <text x="62" y="152" font-family="IBM Plex Sans, sans-serif" font-size="8.5" fill="#333333" text-anchor="middle">Botella A</text>
        <!-- Botella 2 (1 3/8 L) -->
        <path d="M142 42 h18 v14 l10 14 v64 a6 6 0 0 1 -6 6 h-26 a6 6 0 0 1 -6 -6 v-64 l10 -14 z" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <rect x="141" y="35" width="20" height="7" rx="1" fill="#1B6B4A"/>
        <rect x="133" y="80" width="36" height="58" rx="3" fill="#E6F4EE" stroke="none"/>
        <rect x="135" y="92" width="32" height="22" fill="#FFFFFF" stroke="#1B6B4A" stroke-width="0.9"/>
        <text x="151" y="107" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="700" fill="#111111" text-anchor="middle">1 ⅜ L</text>
        <text x="151" y="152" font-family="IBM Plex Sans, sans-serif" font-size="8.5" fill="#333333" text-anchor="middle">Botella B</text>
      </svg>`,
      options: [
        { id: 'A', text: '$(2 - 1) - \\left(\\frac{1}{4} + \\frac{3}{8}\\right)$' },
        { id: 'B', text: '$(2 - 1) + \\left(\\frac{1}{4} - \\frac{3}{8}\\right)$' },
        { id: 'C', text: '$(2 - 1) + \\left(\\frac{3}{8} - \\frac{1}{4}\\right)$' },
        { id: 'D', text: '$(2 + 1) - \\left(\\frac{1}{4} + \\frac{3}{8}\\right)$' }
      ],
      correct: 'B',
      hint: 'Escribe cada número mixto como suma de parte entera y fracción propia, y distribuye el signo menos.',
      answer: 'B) $(2 - 1) + \\left(\\frac{1}{4} - \\frac{3}{8}\\right)$',
      steps: [
        '**Paso 1: Descomponer ambos números mixtos en parte entera más fracción.**\n$$2\\frac{1}{4} = 2 + \\frac{1}{4}, \\qquad 1\\frac{3}{8} = 1 + \\frac{3}{8}$$',
        '**Paso 2: Plantear la resta y distribuir el signo menos.**\n$$\\left(2 + \\frac{1}{4}\\right) - \\left(1 + \\frac{3}{8}\\right) = 2 + \\frac{1}{4} - 1 - \\frac{3}{8} = (2 - 1) + \\left(\\frac{1}{4} - \\frac{3}{8}\\right)$$',
        '**Paso 3: Verificar numéricamente el resultado.**\n$$1 + \\left(\\frac{2}{8} - \\frac{3}{8}\\right) = 1 - \\frac{1}{8} = \\frac{7}{8}\\text{ L} = \\frac{18}{8} - \\frac{11}{8}$$\nCoincide exactamente con la **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Al restar números mixtos, recuerda que el signo menos afecta **tanto** al entero como a la fracción del sustraendo.\n\n**Análisis de distractores:**\n• **Opción A:** Agrupa como resta exterior pero suma $\\frac{1}{4} + \\frac{3}{8}$ ($1 - \\frac{5}{8} = \\frac{3}{8} \\neq \\frac{7}{8}$).\n• **Opción C:** Invierte la resta de las fracciones ($\\frac{3}{8} - \\frac{1}{4} = +\\frac{1}{8}$), entregando $\\frac{9}{8}\\text{ L}$ (error típico de restar siempre la fracción menor a la mayor).\n• **Opción D:** Suma los enteros ($2 + 1 = 3$) en lugar de restarlos.'
    },
    {
      id: 'g-2-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'Se utilizan gráficos circulares divididos en $6$ sectores iguales para representar fracciones (por ejemplo, un círculo completo más $1$ sector equivale a $1\\frac{1}{6}$). ¿En cuál de las figuras adjuntas se representa el resultado de la expresión $2 \\cdot \\left(\\frac{1}{6} + \\frac{2}{3} \\cdot \\frac{3}{4}\\right)$?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cuatro pares de gráficos circulares en sextos">
        <rect x="0" y="0" width="470" height="112" fill="#FFFFFF"/>
        <!-- (I): 1 entero + 2/6 -->
        <g transform="translate(56,48)">
          <circle cx="-24" cy="0" r="20" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <g stroke="#FFFFFF" stroke-width="0.9"><line x1="-24" y1="-20" x2="-24" y2="20"/><line x1="-41.3" y1="-10" x2="-6.7" y2="10"/><line x1="-41.3" y1="10" x2="-6.7" y2="-10"/></g>
          <circle cx="24" cy="0" r="20" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <path d="M24 0 L24 -20 A20 20 0 0 1 41.3 10 Z" fill="#1E4E79"/>
          <g stroke="#111111" stroke-width="0.7"><line x1="24" y1="-20" x2="24" y2="20"/><line x1="6.7" y1="-10" x2="41.3" y2="10"/><line x1="6.7" y1="10" x2="41.3" y2="-10"/></g>
          <text x="0" y="40" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">Figura (I)</text>
        </g>
        <!-- (II): 1 entero + 1/6 -->
        <g transform="translate(174,48)">
          <circle cx="-24" cy="0" r="20" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <g stroke="#FFFFFF" stroke-width="0.9"><line x1="-24" y1="-20" x2="-24" y2="20"/><line x1="-41.3" y1="-10" x2="-6.7" y2="10"/><line x1="-41.3" y1="10" x2="-6.7" y2="-10"/></g>
          <circle cx="24" cy="0" r="20" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <path d="M24 0 L24 -20 A20 20 0 0 1 41.3 -10 Z" fill="#1E4E79"/>
          <g stroke="#111111" stroke-width="0.7"><line x1="24" y1="-20" x2="24" y2="20"/><line x1="6.7" y1="-10" x2="41.3" y2="10"/><line x1="6.7" y1="10" x2="41.3" y2="-10"/></g>
          <text x="0" y="40" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">Figura (II)</text>
        </g>
        <!-- (III): 1 entero + 4/6 -->
        <g transform="translate(292,48)">
          <circle cx="-24" cy="0" r="20" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <g stroke="#FFFFFF" stroke-width="0.9"><line x1="-24" y1="-20" x2="-24" y2="20"/><line x1="-41.3" y1="-10" x2="-6.7" y2="10"/><line x1="-41.3" y1="10" x2="-6.7" y2="-10"/></g>
          <circle cx="24" cy="0" r="20" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <path d="M24 0 L24 -20 A20 20 0 1 1 6.7 10 Z" fill="#1E4E79"/>
          <g stroke="#111111" stroke-width="0.7"><line x1="24" y1="-20" x2="24" y2="20"/><line x1="6.7" y1="-10" x2="41.3" y2="10"/><line x1="6.7" y1="10" x2="41.3" y2="-10"/></g>
          <text x="0" y="40" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">Figura (III)</text>
        </g>
        <!-- (IV): 5/6 -->
        <g transform="translate(410,48)">
          <circle cx="0" cy="0" r="20" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
          <path d="M0 0 L0 -20 A20 20 0 1 1 -17.3 -10 Z" fill="#1E4E79"/>
          <g stroke="#111111" stroke-width="0.7"><line x1="0" y1="-20" x2="0" y2="20"/><line x1="-17.3" y1="-10" x2="17.3" y2="10"/><line x1="-17.3" y1="10" x2="17.3" y2="-10"/></g>
          <text x="0" y="40" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">Figura (IV)</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: 'Figura (I)' },
        { id: 'B', text: 'Figura (II)' },
        { id: 'C', text: 'Figura (III)' },
        { id: 'D', text: 'Figura (IV)' }
      ],
      correct: 'A',
      hint: 'Primero resuelve el producto dentro del paréntesis respetando la jerarquía de operaciones.',
      answer: 'A) Figura (I)',
      steps: [
        '**Paso 1: Resolver primero la multiplicación dentro del paréntesis.**\nSimplificamos factores antes de multiplicar:\n$$\\frac{2}{3} \\cdot \\frac{3}{4} = \\frac{6}{12} = \\frac{1}{2} = \\frac{3}{6}$$',
        '**Paso 2: Sumar con $\\frac{1}{6}$ dentro del paréntesis.**\n$$\\frac{1}{6} + \\frac{3}{6} = \\frac{4}{6}$$',
        '**Paso 3: Multiplicar por el factor exterior $2$ y convertir a número mixto.**\n$$2 \\cdot \\frac{4}{6} = \\frac{8}{6} = 1\\frac{2}{6}$$\nEsto equivale a $1$ círculo completo más $2$ sextos pintados, es decir, **Figura (I)** (Alternativa A).'
      ],
      demreTip: '**Estrategia DEMRE:** Mantén denominador $6$ al final para leer directamente cuántos sectores de sexto debes buscar en el gráfico circular.\n\n**Análisis de distractores:**\n• **Opción B (Figura II · $1\\frac{1}{6}$):** Surge al multiplicar solo el primer término por $2$ y olvidar distribuir sobre el segundo ($2\\cdot\\frac{1}{6} + \\frac{1}{2} = \\frac{5}{6}$ o error de conteo de sectores).\n• **Opción C (Figura III · $1\\frac{4}{6}$):** Resulta de confundir el orden o sumar $\\frac{1}{6} + \\frac{2}{3} = \\frac{5}{6}$ antes de multiplicar por $\\frac{3}{4}$.\n• **Opción D (Figura IV · $\\frac{5}{6}$):** Omite el factor exterior $2$ o no convierte la fracción impropia.'
    },
    {
      id: 'g-2-3',
      num: 3,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'La siguiente tabla muestra las cantidades necesarias para preparar **$12$ unidades** de pan amasado:\n\n| Ingrediente | Cantidad ($12$ unidades) |\n|:---|:---:|\n| Harina sin polvos | $\\frac{3}{4}\\text{ kg}$ |\n| Manteca | $0{,}15\\text{ kg}$ |\n| Agua tibia | $\\frac{2}{5}\\text{ L}$ |\n\nSi se desea conservar exactamente la misma proporción para hornear **$20$ unidades**, ¿cuánta harina y cuánta agua tibia se necesitan?',
      options: [
        { id: 'A', text: '$1\\text{ kg}$ de harina y $\\frac{1}{2}\\text{ L}$ de agua' },
        { id: 'B', text: '$\\frac{5}{4}\\text{ kg}$ de harina y $\\frac{3}{5}\\text{ L}$ de agua' },
        { id: 'C', text: '$\\frac{5}{4}\\text{ kg}$ de harina y $\\frac{2}{3}\\text{ L}$ de agua' },
        { id: 'D', text: '$\\frac{3}{2}\\text{ kg}$ de harina y $\\frac{2}{3}\\text{ L}$ de agua' }
      ],
      correct: 'C',
      hint: 'Multiplica cada ingrediente por la razón $\\frac{20}{12} = \\frac{5}{3}$.',
      answer: 'C) $\\frac{5}{4}\\text{ kg}$ de harina y $\\frac{2}{3}\\text{ L}$ de agua',
      steps: [
        '**Paso 1: Calcular la razón de proporcionalidad (factor de escala).**\nPara pasar de $12$ a $20$ unidades de pan amasado multiplicamos por:\n$$k = \\dfrac{20}{12} = \\dfrac{5}{3}$$',
        '**Paso 2: Escalar la harina sin polvos.**\n$$\\text{Harina} = \\frac{3}{4} \\cdot \\frac{5}{3} = \\frac{5}{4}\\text{ kg} \\quad (1{,}25\\text{ kg})$$',
        '**Paso 3: Escalar el agua tibia.**\n$$\\text{Agua} = \\frac{2}{5} \\cdot \\frac{5}{3} = \\frac{2}{3}\\text{ L}$$\nPor lo tanto, se requieren **$\\frac{5}{4}\\text{ kg}$ de harina y $\\frac{2}{3}\\text{ L}$ de agua** (Alternativa C).'
      ],
      demreTip: '**Estrategia DEMRE:** Simplifica la razón de escala ($\\frac{20}{12} = \\frac{5}{3}$) y luego simplifica cruzado con cada ingrediente; así evitas decimales largos.\n\n**Análisis de distractores:**\n• **Opción A ($1\\text{ kg}$ y $\\frac{1}{2}\\text{ L}$):** Aplica un factor aproximado incorrecto (como sumar una porción pequeña en lugar de escalar por $\\frac{5}{3}$).\n• **Opción B ($\\frac{5}{4}\\text{ kg}$ y $\\frac{3}{5}\\text{ L}$):** Calcula bien la harina, pero invierte el resultado del agua ($\\frac{3}{5}$ en vez de $\\frac{2}{3}$).\n• **Opción D ($\\frac{3}{2}\\text{ kg}$ y $\\frac{2}{3}\\text{ L}$):** Duplica la harina ($\\times 2$) en lugar de multiplicarla por $\\frac{5}{3}$.'
    },
    {
      id: 'g-2-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para calcular el valor de $-\\left(\\frac{2}{3} \\cdot -\\frac{6}{4}\\right) + \\left(\\frac{1}{4} + \\frac{1}{6} - \\frac{1}{2}\\right)$, una estudiante ejecuta los siguientes pasos, cometiéndose un error:\n• **Paso 1:** simplifica $-\\frac{6}{4}$, obteniendo $-\\left(\\frac{2}{3} \\cdot -\\frac{3}{2}\\right) + \\left(\\frac{1}{4} + \\frac{1}{6} - \\frac{1}{2}\\right)$.\n• **Paso 2:** resuelve el primer paréntesis, obteniendo $-1 + \\left(\\frac{1}{4} + \\frac{1}{6} - \\frac{1}{2}\\right)$.\n• **Paso 3:** busca común denominador $12$ en el segundo paréntesis, obteniendo $-1 + \\frac{3 + 2 - 6}{12}$.\n• **Paso 4:** suma ambos términos, obteniendo $-1 - \\frac{1}{12} = -\\frac{13}{12}$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'B',
      hint: 'Observa qué signo precede al paréntesis $\\left(\\frac{2}{3} \\cdot -\\frac{3}{2}\\right)$.',
      answer: 'B) En el Paso 2',
      steps: [
        '**Paso 1: Auditar el Paso 1.**\nSimplificar $-\\frac{6}{4}$ por $2$ da $-\\frac{3}{2}$, manteniendo el resto igual. **Paso 1 es correcto.**',
        '**Paso 2: Auditar el Paso 2 (aquí está el primer error).**\nCalculamos el primer término **respetando el signo menos exterior**:\n$$-\\left(\\frac{2}{3} \\cdot -\\frac{3}{2}\\right) = -(-1) = +1$$\nLa estudiante perdió uno de los dos signos negativos y escribió $-1$. Por lo tanto, el primer error ocurrió **en el Paso 2** (Alternativa B).',
        '**Paso 3: Verificar el resultado correcto completo.**\n$$+1 + \\frac{3 + 2 - 6}{12} = 1 - \\frac{1}{12} = \\frac{11}{12}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Cuenta el total de signos menos que multiplican a un solo término: $2$ signos menos ($-\\,(\\cdots -\\cdots)$) siempre producen un signo **más** ($+$).\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** La simplificación $-\\frac{6}{4} = -\\frac{3}{2}$ es totalmente válida.\n• **Opción C (Paso 3):** El $\\text{MCM}(4, 6, 2) = 12$ y los numeradores $3 + 2 - 6$ están bien obtenidos.\n• **Opción D (Paso 4):** Dado el $-1$ erróneo heredado del Paso 2, $-1 - \\frac{1}{12} = -\\frac{13}{12}$ está bien operado.'
    },
    {
      id: 'g-2-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'En la recta numérica adjunta, cada intervalo unitario está dividido en $8$ partes iguales. ¿Cuál de los puntos señalados corresponde al resultado exacto de $\\frac{5}{6} + 0{,}75 - \\frac{1}{3}$?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 86" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Recta numérica de 0 a 2 dividida en octavos">
        <rect x="0" y="0" width="470" height="86" fill="#FFFFFF"/>
        <line x1="32" y1="48" x2="438" y2="48" stroke="#111111" stroke-width="1.5"/>
        <polygon points="436,44 436,52 446,48" fill="#111111"/>
        <g stroke="#111111" stroke-width="1">
          <line x1="48" y1="38" x2="48" y2="58" stroke-width="1.5"/>
          <line x1="71" y1="43" x2="71" y2="53"/><line x1="94" y1="43" x2="94" y2="53"/>
          <line x1="117" y1="43" x2="117" y2="53"/><line x1="140" y1="41" x2="140" y2="55"/>
          <line x1="163" y1="43" x2="163" y2="53"/><line x1="186" y1="43" x2="186" y2="53"/>
          <line x1="209" y1="43" x2="209" y2="53"/>
          <line x1="232" y1="38" x2="232" y2="58" stroke-width="1.5"/>
          <line x1="255" y1="43" x2="255" y2="53"/><line x1="278" y1="43" x2="278" y2="53"/>
          <line x1="301" y1="43" x2="301" y2="53"/><line x1="324" y1="41" x2="324" y2="55"/>
          <line x1="347" y1="43" x2="347" y2="53"/><line x1="370" y1="43" x2="370" y2="53"/>
          <line x1="393" y1="43" x2="393" y2="53"/>
          <line x1="416" y1="38" x2="416" y2="58" stroke-width="1.5"/>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="48" y="75">0</text><text x="232" y="75">1</text><text x="416" y="75">2</text>
        </g>
        <circle cx="186" cy="48" r="4.2" fill="#1E4E79"/>
        <circle cx="255" cy="48" r="4.2" fill="#1E4E79"/>
        <circle cx="278" cy="48" r="4.2" fill="#1E4E79"/>
        <circle cx="347" cy="48" r="4.2" fill="#1E4E79"/>
        <g font-family="Newsreader, Georgia, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1E4E79" text-anchor="middle">
          <text x="186" y="30">P</text><text x="255" y="30">Q</text>
          <text x="278" y="30">R</text><text x="347" y="30">S</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: 'Punto $P$' },
        { id: 'B', text: 'Punto $Q$' },
        { id: 'C', text: 'Punto $R$' },
        { id: 'D', text: 'Punto $S$' }
      ],
      correct: 'C',
      hint: 'Agrupa primero $\\frac{5}{6} - \\frac{1}{3}$ y luego suma $0{,}75 = \\frac{3}{4}$.',
      answer: 'C) Punto $R$',
      steps: [
        '**Paso 1: Convertir el decimal y agrupar fracciones afines.**\n$$0{,}75 = \\frac{3}{4}, \\qquad \\frac{5}{6} - \\frac{1}{3} = \\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}$$',
        '**Paso 2: Sumar ambas partes y expresar en octavos.**\n$$\\frac{1}{2} + \\frac{3}{4} = \\frac{2}{4} + \\frac{3}{4} = \\frac{5}{4} = 1\\frac{1}{4} = 1\\frac{2}{8}$$',
        '**Paso 3: Ubicar en la recta numérica.**\nCada marca vale $\\frac{1}{8}$. Contando $2$ marcas a la derecha de $1$ se llega exactamente al **punto $R$** (Alternativa C).'
      ],
      demreTip: '**Estrategia DEMRE:** Identifica primero cuánto vale una subdivisión de la recta ($1 : 8 = \\frac{1}{8} = 0{,}125$). Así ubicas cualquier fracción impropia o decimal al instante.\n\n**Análisis de distractores:**\n• **Opción A (Punto $P = \\frac{6}{8} = 0{,}75$):** Surge de restar $\\frac{5}{6} - \\frac{1}{3}$ mal u olvidar sumar $\\frac{1}{2}$.\n• **Opción B (Punto $Q = 1\\frac{1}{8} = 1{,}125$):** Error al contar $1$ marca tras el $1$ en lugar de $2$ (confundir $\\frac{1}{4}$ con $\\frac{1}{8}$).\n• **Opción D (Punto $S = 1\\frac{5}{8} = 1{,}625$):** Aparece al sumar $\\frac{5}{6} + 0{,}75$ olvidando restar $\\frac{1}{3}$.'
    },
    {
      id: 'g-2-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'Un estanque cilíndrico contiene agua hasta los $\\frac{5}{6}$ de su capacidad total $C$. Primero se extraen $\\frac{2}{5}$ **del agua que contenía** y luego se agregan $12\\text{ L}$, logrando exactamente los $\\frac{3}{4}$ de su capacidad total. ¿Cuál es la capacidad total $C$ del estanque?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 185 168" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Estanque cilíndrico con niveles fraccionarios">
        <rect x="0" y="0" width="185" height="168" fill="#FFFFFF"/>
        <ellipse cx="64" cy="24" rx="34" ry="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.2"/>
        <rect x="30" y="24" width="68" height="120" fill="#FFFFFF" stroke="none"/>
        <line x1="30" y1="24" x2="30" y2="144" stroke="#111111" stroke-width="1.2"/>
        <line x1="98" y1="24" x2="98" y2="144" stroke="#111111" stroke-width="1.2"/>
        <ellipse cx="64" cy="144" rx="34" ry="8" fill="#E8F1F8" stroke="#111111" stroke-width="1.2"/>
        <!-- Nivel 3/4 final -->
        <rect x="31" y="54" width="66" height="90" fill="#E8F1F8"/>
        <line x1="30" y1="44" x2="104" y2="44" stroke="#A61C1C" stroke-width="1.2" stroke-dasharray="3,2"/>
        <line x1="30" y1="54" x2="104" y2="54" stroke="#1B6B4A" stroke-width="1.4"/>
        <line x1="30" y1="84" x2="104" y2="84" stroke="#1E4E79" stroke-width="1.2" stroke-dasharray="3,2"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="7.8">
          <text x="108" y="46" fill="#A61C1C" font-weight="600">Inicio: 5/6 C</text>
          <text x="108" y="58" fill="#1B6B4A" font-weight="700">Final: 3/4 C</text>
          <text x="108" y="87" fill="#1E4E79" font-weight="600">Tras extraer</text>
        </g>
        <text x="64" y="72" font-family="IBM Plex Sans, sans-serif" font-size="8.2" font-weight="700" fill="#1B6B4A" text-anchor="middle">+12 L</text>
        <text x="64" y="164" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#333333" text-anchor="middle">Capacidad total = C</text>
      </svg>`,
      options: [
        { id: 'A', text: '$36\\text{ L}$' },
        { id: 'B', text: '$48\\text{ L}$' },
        { id: 'C', text: '$60\\text{ L}$' },
        { id: 'D', text: '$72\\text{ L}$' }
      ],
      correct: 'B',
      hint: 'Si se extrae $\\frac{2}{5}$ del agua, queda $\\frac{3}{5}$ de los $\\frac{5}{6}$ de $C$.',
      answer: 'B) $48\\text{ L}$',
      steps: [
        '**Paso 1: Calcular la fracción del estanque que permanece tras la extracción.**\nSe extrae $\\frac{2}{5}$ **del agua contenida** ($\\frac{5}{6}C$), por lo que quedan los $\\frac{3}{5}$ de ella:\n$$\\frac{3}{5} \\cdot \\frac{5}{6}C = \\frac{3}{6}C = \\frac{1}{2}C$$',
        '**Paso 2: Plantear la ecuación al agregar $12\\text{ L}$.**\n$$\\frac{1}{2}C + 12 = \\frac{3}{4}C$$',
        '**Paso 3: Despejar la capacidad total $C$.**\n$$\\left(\\frac{3}{4} - \\frac{1}{2}\\right)C = 12 \\implies \\frac{1}{4}C = 12 \\implies C = 48\\text{ L}$$\n**Comprobación:** $\\frac{5}{6}(48) = 40\\text{ L}$; se extraen $\\frac{2}{5}(40) = 16\\text{ L}$ (quedan $24\\text{ L}$); $+12\\text{ L} = 36\\text{ L} = \\frac{3}{4}(48)$. Correcta: **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En problemas de estanques, lee con lupa si la fracción extraída se aplica «del **agua contenida**» (se multiplica) o «de la **capacidad total**» (se resta).\n\n**Análisis de distractores:**\n• **Opción A ($36\\text{ L}$):** Es la cantidad de litros **al final** ($\\frac{3}{4} \\cdot 48 = 36$), no la capacidad total del estanque.\n• **Opción C ($60\\text{ L}$):** Proviene de restar mal $\\frac{3}{4} - \\frac{1}{2}$ o aplicar mal la extracción.\n• **Opción D ($72\\text{ L}$):** Error típico al plantear $\\frac{5}{6} - \\frac{2}{5}$ directo en lugar de multiplicar $\\frac{3}{5} \\cdot \\frac{5}{6}$.'
    },
    {
      id: 'g-2-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Una ferretería vende el mismo tipo de esmalte sintético en los siguientes cuatro formatos:\n\n| Formato | Capacidad | Precio |\n|:---:|:---:|---:|\n| A | $0{,}5\\text{ L}$ | \\$3.200 |\n| B | $1{,}5\\text{ L}$ | \\$8.400 |\n| C | $2{,}5\\text{ L}$ | \\$13.500 |\n| D | $4\\text{ L}$ | \\$20.400 |\n\nSi una persona necesita comprar **exactamente $7{,}5\\text{ L}$** de pintura, ¿cuál es el **menor costo total** posible?',
      options: [
        { id: 'A', text: '\\$40.300' },
        { id: 'B', text: '\\$40.400' },
        { id: 'C', text: '\\$40.500' },
        { id: 'D', text: '\\$42.000' }
      ],
      correct: 'A',
      hint: 'Compara el precio por litro de cada formato y prueba combinaciones que sumen exactamente $7{,}5\\text{ L}$ usando el formato más económico.',
      answer: 'A) \\$40.300',
      steps: [
        '**Paso 1: Calcular el precio por litro de cada formato.**\n• A ($0{,}5\\text{ L}$): $3.200 : 0{,}5 = \\$6.400/\\text{L}$.\n• B ($1{,}5\\text{ L}$): $8.400 : 1{,}5 = \\$5.600/\\text{L}$.\n• C ($2{,}5\\text{ L}$): $13.500 : 2{,}5 = \\$5.400/\\text{L}$.\n• D ($4\\text{ L}$): $20.400 : 4 = \\$5.100/\\text{L}$ (**el más económico**).',
        '**Paso 2: Comparar sistemáticamente todas las combinaciones exactas de $7{,}5\\text{ L}$.**\n• $1$ D $+\\, 1$ C $+\\, 2$ A ($4 + 2{,}5 + 1 = 7{,}5\\text{ L}$): $20.400 + 13.500 + 6.400 = \\mathbf{\\$40.300}$.\n• $1$ D $+\\, 2$ B $+\\, 1$ A ($4 + 3 + 0{,}5 = 7{,}5\\text{ L}$): $20.400 + 16.800 + 3.200 = \\$40.400$.\n• $3$ C ($3 \\times 2{,}5 = 7{,}5\\text{ L}$): $3 \\cdot 13.500 = \\$40.500$.\n• $5$ B ($5 \\times 1{,}5 = 7{,}5\\text{ L}$): $5 \\cdot 8.400 = \\$42.000$.',
        '**Paso 3: Seleccionar el mínimo costo.**\nEl menor costo exacto es **\\$40.300** (Alternativa A).'
      ],
      demreTip: '**Estrategia DEMRE:** En problemas de optimización de compras, nunca te quedes con la primera combinación «limpia» ($3$ envases C). Incluye el formato más barato por litro (D) y rellena el resto.\n\n**Análisis de distractores:**\n• **Opción B (\\$40.400):** Combinación válida ($1$D$+2$B$+1$A), solo \\$100 más cara que la óptima.\n• **Opción C (\\$40.500):** Es la elección intuitiva de llevar $3$ tarros iguales de $2{,}5\\text{ L}$ sin evaluar el ahorro del formato de $4\\text{ L}$.\n• **Opción D (\\$42.000):** Corresponde a comprar $5$ envases B, mucho más costoso por litro.'
    },
    {
      id: 'g-2-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'En una planta embotelladora operan $m$ líneas de llenado idénticas en paralelo. Cada línea entrega un caudal constante de $L$ litros por minuto para llenar botellas de $\\frac{3}{8}$ de litro cada una. ¿Cuál de las siguientes expresiones representa la cantidad total de botellas que se llenan en $h$ horas?',
      options: [
        { id: 'A', text: '$22{,}5 \\cdot m L h$' },
        { id: 'B', text: '$160 \\cdot m L h$' },
        { id: 'C', text: '$\\dfrac{8}{3} \\cdot m L h$' },
        { id: 'D', text: '$160 \\cdot (m + L) h$' }
      ],
      correct: 'B',
      hint: 'Convierte primero las $h$ horas a minutos ($60h$) y luego divide el volumen total por $\\frac{3}{8}$.',
      answer: 'B) $160 \\cdot m L h$',
      steps: [
        '**Paso 1: Homogeneizar la unidad de tiempo a minutos.**\nComo el caudal $L$ está dado en litros por **minuto**, convertimos $h$ horas:\n$$t = 60h\\text{ minutos}$$',
        '**Paso 2: Calcular el volumen total envasado por las $m$ líneas.**\n$$V_{\\text{total}} = m \\cdot L \\cdot 60h = 60mLh\\text{ litros}$$',
        '**Paso 3: Dividir por la capacidad de cada botella ($\\frac{3}{8}\\text{ L}$).**\n$$\\text{Botellas} = 60mLh : \\frac{3}{8} = 60mLh \\cdot \\frac{8}{3} = 20 \\cdot 8 \\cdot mLh = 160mLh$$\n**Comprobación:** con $m = 1$, $L = 3$ y $h = 1$, se producen $180\\text{ L}$; $180 : 0{,}375 = 480 = 160(1)(3)(1)$. Correcta: **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Verifica siempre que las unidades coincidan (horas $\\to$ minutos) y comprueba la expresión final reemplazando números simples como $m=1, L=3, h=1$.\n\n**Análisis de distractores:**\n• **Opción A ($22{,}5 mLh$):** Multiplica $60$ por $\\frac{3}{8}$ en vez de dividir por $\\frac{3}{8}$.\n• **Opción C ($\\frac{8}{3} mLh$):** Omite la conversión de horas a minutos (factor $60$).\n• **Opción D ($160(m+L)h$):** Suma la cantidad de líneas con el caudal en vez de multiplicarlas.'
    },
    {
      id: 'g-2-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Sean $a$ y $b$ dos números racionales tales que $0 < a < b < 1$. ¿Cuál de las siguientes afirmaciones es **SIEMPRE** verdadera?',
      options: [
        { id: 'A', text: '$\\dfrac{1}{a} < \\dfrac{1}{b}$' },
        { id: 'B', text: '$\\dfrac{a}{b} > 1$' },
        { id: 'C', text: '$a \\cdot b < a$' },
        { id: 'D', text: '$b - a > b$' }
      ],
      correct: 'C',
      hint: 'Recuerda qué ocurre al multiplicar un número positivo por un número estrictamente comprendido entre $0$ y $1$.',
      answer: 'C) $a \\cdot b < a$',
      steps: [
        '**Paso 1: Recordar el efecto de multiplicar o invertir con números en $(0, 1)$.**\nTenemos $0 < a < b < 1$, es decir, ambos son positivos y menores que $1$.',
        '**Paso 2: Analizar cada alternativa algebraicamente (y confirmar con $a = \\frac{1}{4}$, $b = \\frac{1}{2}$).**\n• **Opción A:** $\\frac{1}{a} < \\frac{1}{b}$ es **falsa**, pues $4 > 2$ (al invertir positivos se invierte la desigualdad).\n• **Opción B:** $\\frac{a}{b} > 1$ es **falsa**, pues como $a < b$ el cociente es menor que $1$ ($\\frac{1/4}{1/2} = \\frac{1}{2} < 1$).\n• **Opción C:** $a \\cdot b < a$ es **verdadera**, pues multiplicando la desigualdad $b < 1$ por $a > 0$ se obtiene $ab < a$ ($\\frac{1}{8} < \\frac{1}{4}$).\n• **Opción D:** $b - a > b$ es **falsa**, pues al restar $a > 0$ el valor siempre disminuye ($\\frac{1}{4} < \\frac{1}{2}$).',
        '**Paso 3: Concluir.**\nLa afirmación siempre verdadera es **$a \\cdot b < a$** (Alternativa C).'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando una desigualdad restringe $0 < a < b < 1$, elige fracciones cómodas como $a = \\frac{1}{4}$ y $b = \\frac{1}{2}$ para verificar rápidamente y luego valida con álgebra.\n\n**Análisis de distractores:**\n• **Opción A:** Ignora que el recíproco de un número más pequeño positivo es más grande.\n• **Opción B:** Confunde la razón de una fracción propia ($a < b \\implies a/b < 1$) con una impropia.\n• **Opción D:** Aplica erróneamente la intuición de restar un número negativo ($b - a > b$ solo si $a < 0$).'
    },
    {
      id: 'g-2-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'Un terreno rectangular se distribuye tal como muestra el plano adjunto: $\\frac{1}{3}$ del **total** se destina a hortalizas, $\\frac{3}{8}$ de lo **restante** se destina a frutales y la zona sobrante corresponde al invernadero de $75\\text{ m}^2$. ¿Cuál es el área total del terreno?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 225 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plano rectangular de huerto con fracciones sucesivas">
        <rect x="8" y="10" width="209" height="118" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
        <!-- Hortalizas: 1/3 -->
        <rect x="8" y="10" width="70" height="118" fill="#E6F4EE" stroke="#111111" stroke-width="1"/>
        <!-- Frutales: 3/8 de los 2/3 = 1/4 del total (aprox 52.2px) -->
        <rect x="78" y="10" width="139" height="44" fill="#F3F4F6" stroke="#111111" stroke-width="1"/>
        <!-- Invernadero: resto = 75 m² -->
        <rect x="78" y="54" width="139" height="74" fill="#E8F1F8" stroke="#111111" stroke-width="1"/>
        <g font-family="IBM Plex Sans, sans-serif" text-anchor="middle" fill="#111111">
          <text x="43" y="64" font-size="8.6" font-weight="700">Hortalizas</text>
          <text x="43" y="79" font-size="9.5" fill="#1B6B4A" font-weight="700">1/3 del total</text>
          <text x="148" y="29" font-size="8.6" font-weight="700">Frutales</text>
          <text x="148" y="43" font-size="8.6">3/8 del resto</text>
          <text x="148" y="88" font-size="9" font-weight="700">Invernadero</text>
          <text x="148" y="105" font-size="11" font-weight="700" fill="#1E4E79">75 m²</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$150\\text{ m}^2$' },
        { id: 'B', text: '$160\\text{ m}^2$' },
        { id: 'C', text: '$180\\text{ m}^2$' },
        { id: 'D', text: '$240\\text{ m}^2$' }
      ],
      correct: 'C',
      hint: 'Calcula qué fracción del total queda después de descontar hortalizas y frutales.',
      answer: 'C) $180\\text{ m}^2$',
      steps: [
        '**Paso 1: Calcular la fracción restante después de hortalizas.**\nHortalizas ocupan $\\frac{1}{3}$ del total, por lo que queda:\n$$1 - \\frac{1}{3} = \\frac{2}{3}\\text{ del total}$$',
        '**Paso 2: Expresar frutales e invernadero respecto del área TOTAL $A$.**\nFrutales ocupan $\\frac{3}{8}$ del resto ($\\frac{2}{3}$):\n$$\\text{Frutales} = \\frac{3}{8} \\cdot \\frac{2}{3} = \\frac{1}{4}\\text{ del total}$$\nPor lo tanto, el invernadero corresponde a:\n$$1 - \\frac{1}{3} - \\frac{1}{4} = \\frac{12 - 4 - 3}{12} = \\frac{5}{12}\\text{ del total}$$',
        '**Paso 3: Despejar el área total $A$ igualando a $75\\text{ m}^2$.**\n$$\\frac{5}{12}A = 75 \\implies A = \\frac{75 \\cdot 12}{5} = 15 \\cdot 12 = 180\\text{ m}^2$$\n**Comprobación:** Hortalizas $= 60\\text{ m}^2$, resto $= 120\\text{ m}^2$, frutales $= \\frac{3}{8}(120) = 45\\text{ m}^2$, invernadero $= 120 - 45 = 75\\text{ m}^2$. Correcta: **Alternativa C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Transforma **todas** las zonas a fracciones respecto del *mismo total* antes de igualar con el dato conocido en $\\text{m}^2$.\n\n**Análisis de distractores:**\n• **Opción A ($150\\text{ m}^2$):** Surge al suponer que el invernadero es la mitad del total ($75 \\cdot 2$).\n• **Opción B ($160\\text{ m}^2$):** Proviene de errores al calcular el común denominador de tercios y octavos.\n• **Opción D ($240\\text{ m}^2$):** Se obtiene al sumar directamente $\\frac{1}{3} + \\frac{3}{8} = \\frac{17}{24}$ ignorando «del resto» ($\\frac{7}{24}A = 75 \\approx 257$).'
    },
    {
      id: 'g-2-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Para comparar $0{,}5\\overline{8}$ con $\\frac{7}{12}$, $\\frac{11}{18}$ y $\\frac{5}{9}$, un estudiante realiza el siguiente procedimiento, cometiéndose un error:\n• **Paso 1:** convierte $0{,}5\\overline{8}$ a fracción como $\\dfrac{58 - 5}{99} = \\dfrac{53}{99}$.\n• **Paso 2:** expresa las otras tres fracciones con denominador $36$, obteniendo $\\frac{21}{36}$, $\\frac{22}{36}$ y $\\frac{20}{36}$.\n• **Paso 3:** compara $\\frac{53}{99}$ con $\\frac{21}{36}$ mediante producto cruzado: $53 \\cdot 36 = 1.908 < 21 \\cdot 99 = 2.079$.\n• **Paso 4:** concluye que $0{,}5\\overline{8} < \\frac{7}{12}$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'A',
      hint: 'Revisa el denominador correspondiente a un decimal **semiperiódico** con una cifra periódica y una cifra anteperiódica.',
      answer: 'A) En el Paso 1',
      steps: [
        '**Paso 1: Revisar la conversión del decimal semiperiódico (aquí está el primer error).**\nEl número $0{,}5\\overline{8}$ tiene **$1$ cifra periódica** ($8$) y **$1$ cifra anteperiódica** ($5$). Por regla, el denominador lleva un $9$ seguido de un $0$ (**$90$**, jamás $99$):\n$$0{,}5\\overline{8} = \\dfrac{58 - 5}{90} = \\dfrac{53}{90} \\quad \\left(\\text{no } \\dfrac{53}{99}\\right)$$\nEl primer error está **en el Paso 1** (Alternativa A).',
        '**Paso 2: Comprobar la comparación correcta.**\nAl comparar $\\frac{53}{90}$ con $\\frac{7}{12}$ mediante producto cruzado:\n$$53 \\cdot 12 = 636 > 7 \\cdot 90 = 630 \\implies 0{,}5\\overline{8} > \\frac{7}{12}$$\nEl orden verdadero de menor a mayor es $\\frac{5}{9} < \\frac{7}{12} < 0{,}5\\overline{8} < \\frac{11}{18}$.'
      ],
      demreTip: '**Estrategia DEMRE:** En decimales semiperiódicos, verifica siempre el **denominador**: cuenta cifras *bajo la barra* ($9$s) y cifras *entre la coma y la barra* ($0$s).\n\n**Análisis de distractores:**\n• **Opción B (Paso 2):** Amplificar $\\frac{7}{12}=\\frac{21}{36}$, $\\frac{11}{18}=\\frac{22}{36}$ y $\\frac{5}{9}=\\frac{20}{36}$ es correcto.\n• **Opción C (Paso 3):** $53 \\cdot 36 = 1.908$ y $21 \\cdot 99 = 2.079$ son multiplicaciones correctas (aunque aplicadas a una fracción equivocada).\n• **Opción D (Paso 4):** La desigualdad escrita en el Paso 4 sí coincide con el resultado erróneo del Paso 3.'
    },
    {
      id: 'g-2-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un ciclista completa una ruta de tres etapas cuyas distancias y tiempos se representan en el gráfico adjunto. ¿Cuál fue su **rapidez media** ($\\frac{\\text{distancia total}}{\\text{tiempo total}}$) durante toda la ruta?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de tres etapas de ciclismo con distancia y tiempo">
        <rect x="0" y="0" width="470" height="165" fill="#FFFFFF"/>
        <line x1="60" y1="126" x2="430" y2="126" stroke="#111111" stroke-width="1.3"/>
        <line x1="60" y1="22" x2="60" y2="126" stroke="#111111" stroke-width="1.3"/>
        <g stroke="#E5E7EB" stroke-width="0.9">
          <line x1="60" y1="96" x2="430" y2="96"/><line x1="60" y1="66" x2="430" y2="66"/>
          <line x1="60" y1="36" x2="430" y2="36"/>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#111111" text-anchor="end">
          <text x="53" y="129">0</text><text x="53" y="99">6</text>
          <text x="53" y="69">12</text><text x="53" y="39">18</text>
        </g>
        <text x="18" y="75" font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#111111" transform="rotate(-90 18 75)" text-anchor="middle">Distancia (km)</text>
        <rect x="96" y="51" width="66" height="75" fill="#1E4E79"/>
        <rect x="212" y="36" width="66" height="90" fill="#1B6B4A"/>
        <rect x="328" y="66" width="66" height="60" fill="#6B7280"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="129" y="45">15 km</text><text x="245" y="30">18 km</text><text x="361" y="60">12 km</text>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="8.8" fill="#FFFFFF" font-weight="700" text-anchor="middle">
          <text x="129" y="94">t = ½ h</text><text x="245" y="86">t = ¾ h</text><text x="361" y="102">t = ¾ h</text>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="#111111" text-anchor="middle">
          <text x="129" y="146">Etapa 1</text><text x="245" y="146">Etapa 2</text><text x="361" y="146">Etapa 3</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$20\\text{ km/h}$' },
        { id: 'B', text: '$22{,}5\\text{ km/h}$' },
        { id: 'C', text: '$23{,}3\\text{ km/h}$' },
        { id: 'D', text: '$25\\text{ km/h}$' }
      ],
      correct: 'B',
      hint: 'La rapidez media NO es el promedio simple de las rapideces de cada tramo; suma las distancias y divídelas por el tiempo total.',
      answer: 'B) $22{,}5\\text{ km/h}$',
      steps: [
        '**Paso 1: Calcular la distancia total recorrida.**\n$$d_{\\text{total}} = 15 + 18 + 12 = 45\\text{ km}$$',
        '**Paso 2: Calcular el tiempo total empleado en horas.**\n$$t_{\\text{total}} = \\frac{1}{2} + \\frac{3}{4} + \\frac{3}{4} = \\frac{2 + 3 + 3}{4} = \\frac{8}{4} = 2\\text{ horas}$$',
        '**Paso 3: Aplicar la definición de rapidez media.**\n$$v_m = \\dfrac{d_{\\text{total}}}{t_{\\text{total}}} = \\dfrac{45\\text{ km}}{2\\text{ h}} = 22{,}5\\text{ km/h}$$\nLa rapidez media total es **$22{,}5\\text{ km/h}$** (Alternativa B).'
      ],
      demreTip: '**Estrategia DEMRE:** La rapidez media **jamás** se obtiene promediando las rapideces de cada etapa ($30$, $24$ y $16\\text{ km/h}$), porque no todas duraron el mismo tiempo.\n\n**Análisis de distractores:**\n• **Opción A ($20\\text{ km/h}$):** Resulta de estimar o dividir incorrectamente la distancia por un tiempo mal sumado.\n• **Opción C ($23{,}3\\text{ km/h}$):** Es la trampa clásica del promedio simple de rapideces: $\\frac{30 + 24 + 16}{3} = \\frac{70}{3} \\approx 23{,}3\\text{ km/h}$.\n• **Opción D ($25\\text{ km/h}$):** Equivale a promediar solo las rapideces de la Etapa 1 y la Etapa 2 o dividir mal.'
    }
  ]
};

export default RACIONALES_CHAPTER;
