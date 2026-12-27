/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo II: Álgebra y Funciones
 * Capítulo 01: Operatoria Algebraica
 */

const ANATOMIA_TERMINO_SVG = `
<svg viewBox="0 0 760 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Anatomía de un término algebraico: signo, coeficiente numérico, variables y exponentes">
  <rect x="0" y="0" width="760" height="215" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="28" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">ANATOMÍA DE UN TÉRMINO ALGEBRAICO · T = −5x³y²</text>

  <!-- Expresión central grande -->
  <rect x="195" y="58" width="370" height="72" rx="10" fill="#FFFFFF" stroke="#DFD5C3" stroke-width="1.4"/>
  <g font-family="Newsreader, Georgia, serif" font-weight="700" text-anchor="middle">
    <!-- Signo -->
    <rect x="242" y="69" width="52" height="50" rx="7" fill="#F7E9EC" stroke="#7D2638" stroke-width="1.3"/>
    <text x="268" y="106" font-size="38" fill="#7D2638">−</text>
    <!-- Coeficiente -->
    <rect x="302" y="69" width="56" height="50" rx="7" fill="#E8F2EE" stroke="#16382C" stroke-width="1.3"/>
    <text x="330" y="106" font-size="38" fill="#16382C">5</text>
    <!-- Factor literal -->
    <rect x="370" y="69" width="148" height="50" rx="7" fill="#F7F0E2" stroke="#A67C37" stroke-width="1.3"/>
    <text x="415" y="106" font-size="38" fill="#1C1917" font-style="italic">x</text>
    <text x="438" y="88" font-size="22" fill="#A67C37">3</text>
    <text x="470" y="106" font-size="38" fill="#1C1917" font-style="italic">y</text>
    <text x="493" y="88" font-size="22" fill="#A67C37">2</text>
  </g>

  <!-- Llamadas superiores -->
  <line x1="268" y1="69" x2="268" y2="48" stroke="#7D2638" stroke-width="1.4"/>
  <line x1="268" y1="48" x2="155" y2="48" stroke="#7D2638" stroke-width="1.4"/>
  <text x="148" y="52" text-anchor="end" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#7D2638">Signo (−)</text>

  <line x1="438" y1="69" x2="438" y2="48" stroke="#A67C37" stroke-width="1.4"/>
  <line x1="493" y1="69" x2="493" y2="48" stroke="#A67C37" stroke-width="1.4"/>
  <line x1="438" y1="48" x2="590" y2="48" stroke="#A67C37" stroke-width="1.4"/>
  <text x="598" y="52" text-anchor="start" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#8C6528">Exponentes: 3 + 2 = 5 (grado)</text>

  <!-- Llamadas inferiores -->
  <path d="M 244 132 L 244 143 L 356 143 L 356 132" fill="none" stroke="#16382C" stroke-width="1.5"/>
  <line x1="300" y1="143" x2="300" y2="156" stroke="#16382C" stroke-width="1.5"/>
  <rect x="190" y="156" width="210" height="42" rx="8" fill="#E8F2EE" stroke="#16382C" stroke-width="1.1"/>
  <text x="295" y="174" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C">Coeficiente numérico: −5</text>
  <text x="295" y="190" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" fill="#1C1917">Incluye siempre su signo</text>

  <path d="M 372 132 L 372 143 L 516 143 L 516 132" fill="none" stroke="#A67C37" stroke-width="1.5"/>
  <line x1="444" y1="143" x2="444" y2="156" stroke="#A67C37" stroke-width="1.5"/>
  <rect x="415" y="156" width="225" height="42" rx="8" fill="#F7F0E2" stroke="#A67C37" stroke-width="1.1"/>
  <text x="527" y="174" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#8C6528">Factor literal: x³y²</text>
  <text x="527" y="190" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" fill="#1C1917">Define si dos términos son semejantes</text>
</svg>`;

const DISTRIBUTIVA_AREA_SVG = `
<svg viewBox="0 0 760 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Modelo geométrico de la propiedad distributiva para el producto de binomios (a + b)(c + d)">
  <rect x="0" y="0" width="760" height="225" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="26" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">INTERPRETACIÓN GEOMÉTRICA DE LA DISTRIBUTIVIDAD · (a + b)(c + d)</text>

  <!-- Rectángulo subdividido (izquierda) -->
  <g transform="translate(86, 56)">
    <!-- a*c -->
    <rect x="0" y="0" width="170" height="82" fill="#E8F2EE" stroke="#16382C" stroke-width="1.6"/>
    <text x="85" y="47" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="22" font-weight="700" fill="#16382C" font-style="italic">ac</text>
    <!-- b*c -->
    <rect x="170" y="0" width="102" height="82" fill="#F7F0E2" stroke="#A67C37" stroke-width="1.6"/>
    <text x="221" y="47" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="22" font-weight="700" fill="#8C6528" font-style="italic">bc</text>
    <!-- a*d -->
    <rect x="0" y="82" width="170" height="58" fill="#F7E9EC" stroke="#7D2638" stroke-width="1.6"/>
    <text x="85" y="117" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="22" font-weight="700" fill="#7D2638" font-style="italic">ad</text>
    <!-- b*d -->
    <rect x="170" y="82" width="102" height="58" fill="#EFEBE1" stroke="#5A5347" stroke-width="1.6"/>
    <text x="221" y="117" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="22" font-weight="700" fill="#1C1917" font-style="italic">bd</text>

    <!-- Etiquetas de ancho (arriba) -->
    <text x="85" y="-10" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="16" font-weight="700" fill="#16382C" font-style="italic">a</text>
    <text x="221" y="-10" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="16" font-weight="700" fill="#8C6528" font-style="italic">b</text>
    <!-- Etiquetas de alto (izquierda) -->
    <text x="-16" y="46" text-anchor="end" font-family="Newsreader, Georgia, serif" font-size="16" font-weight="700" fill="#16382C" font-style="italic">c</text>
    <text x="-16" y="116" text-anchor="end" font-family="Newsreader, Georgia, serif" font-size="16" font-weight="700" fill="#7D2638" font-style="italic">d</text>
    <!-- Etiqueta base total -->
    <text x="136" y="159" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="600" fill="#1C1917">Base total = a + b</text>
  </g>

  <!-- Signo de equivalencia y tabla de 4 productos -->
  <text x="415" y="132" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="30" font-weight="700" fill="#16382C">=</text>

  <rect x="454" y="64" width="276" height="122" rx="10" fill="#FFFFFF" stroke="#DFD5C3" stroke-width="1.4"/>
  <text x="592" y="88" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.04em">SUMA DE LAS 4 ÁREAS PARCIALES</text>
  <line x1="474" y1="98" x2="710" y2="98" stroke="#DFD5C3" stroke-width="1"/>
  <text x="592" y="128" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="21" font-weight="700" fill="#1C1917">(a + b)(c + d) = ac + ad + bc + bd</text>
  <text x="592" y="154" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.8" fill="#5A5347">Cada término del primer paréntesis multiplica</text>
  <text x="592" y="170" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.8" fill="#5A5347">a todos los términos del segundo (4 productos).</text>
</svg>`;

const PERIMETRO_L_SVG = `
<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figura geométrica en forma de L con dimensiones algebraicas para calcular perímetro y área">
  <rect x="0" y="0" width="760" height="220" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="26" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">MODELACIÓN GEOMÉTRICA · DESCOMPOSICIÓN DE UNA FIGURA EN «L»</text>

  <!-- Figura L -->
  <g transform="translate(95, 52)">
    <polygon points="0,0 130,0 130,68 245,68 245,132 0,132" fill="#E8F2EE" stroke="#16382C" stroke-width="2"/>
    <line x1="130" y1="68" x2="130" y2="132" stroke="#7D2638" stroke-width="1.6" stroke-dasharray="5 4"/>

    <!-- Áreas internas -->
    <text x="65" y="72" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#16382C">A₁</text>
    <text x="188" y="105" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#7D2638">A₂</text>

    <!-- Medidas -->
    <g font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#1C1917" text-anchor="middle">
      <text x="65" y="-9">x + 2</text>
      <text x="-12" y="70" text-anchor="end">2x + 1</text>
      <text x="188" y="59">x + 3</text>
      <text x="255" y="104" text-anchor="start">x</text>
      <text x="122" y="150">2x + 5</text>
      <text x="140" y="38" text-anchor="start" fill="#7D2638">x + 1</text>
    </g>
    <!-- Marcas de ángulo recto -->
    <polyline points="0,121 11,121 11,132" fill="none" stroke="#16382C" stroke-width="1.2"/>
    <polyline points="234,132 234,121 245,121" fill="none" stroke="#16382C" stroke-width="1.2"/>
  </g>

  <!-- Panel derecho de resultados -->
  <rect x="430" y="52" width="298" height="142" rx="10" fill="#FFFFFF" stroke="#DFD5C3" stroke-width="1.4"/>
  <text x="450" y="78" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C">PERÍMETRO TOTAL (contorno)</text>
  <text x="450" y="100" font-family="IBM Plex Mono, monospace" font-size="11" fill="#1C1917">P = (x+2)+(x+1)+(x+3)+x+(2x+5)+(2x+1)</text>
  <text x="450" y="119" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#16382C">P = 8x + 12</text>
  <line x1="450" y1="133" x2="708" y2="133" stroke="#DFD5C3" stroke-width="1"/>
  <text x="450" y="155" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#7D2638">ÁREA POR PARTICIÓN (A₁ + A₂)</text>
  <text x="450" y="177" font-family="IBM Plex Mono, monospace" font-size="11" fill="#1C1917">A = (x+2)(2x+1) + x(x+3) = 3x² + 8x + 2</text>
</svg>`;

const OPERATORIA_CHAPTER = {
  id: 'm1-alg-operatoria',
  axisId: 'm1-algebra',
  chapterNum: '01',
  volumeTitle: 'Tomo II · Eje de Álgebra y Funciones',
  unit: 'Expresiones algebraicas',
  title: 'Operatoria Algebraica',
  symbol: 'x',
  subtitle: 'Lenguaje algebraico, estructura de términos, reducción de semejantes, multiplicación distributiva, valorización y despeje de fórmulas PAES.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '50–65 min',
  demreWeight: 'Base transversal de Álgebra (3–5 ítems directos + presente en todo el eje)',
  symbology: [
    { symbol: '$x, y, n$', reading: 'Variables o incógnitas', meaning: 'Letras que representan números reales desconocidos o que pueden variar dentro de un problema.' },
    { symbol: '$a \\cdot x^n$', reading: 'Término algebraico', meaning: 'Producto de un coeficiente numérico $a$ (con su signo) y un factor literal $x^n$.' },
    { symbol: '$\\text{gr}(T)$', reading: 'Grado del término $T$', meaning: 'Suma de los exponentes de las variables del término. Ej.: $\\text{gr}(-5x^3y^2) = 3 + 2 = 5$.' },
    { symbol: '$P(x)$', reading: 'Polinomio en la variable $x$', meaning: 'Expresión algebraica formada por la suma o resta de términos con exponentes naturales o cero.' },
    { symbol: '$3x$', reading: 'Producto implícito', meaning: 'En álgebra, escribir un número junto a una letra (o dos letras juntas $xy$) significa multiplicación: $3 \\cdot x$.' },
    { symbol: '$(),\\; [],\\; \\{\\}$', reading: 'Signos de agrupación', meaning: 'Paréntesis redondo, corchete y llave; determinan el orden exacto en que se agrupan y distribuyen los términos.' },
    { symbol: '$-(a - b)$', reading: 'Opuesto de una expresión', meaning: 'Equivale a $(-1)\\cdot(a - b) = -a + b$; cambia el signo de **todos** los términos interiores.' },
    { symbol: '$=$', reading: 'Igualdad / fórmula', meaning: 'Indica que dos expresiones tienen el mismo valor numérico o vincula variables de un modelo.' },
    { symbol: '$\\equiv$', reading: 'Identidad algebraica', meaning: 'Igualdad que se cumple para **todo** valor permitido de las variables. Ej.: $2(x+3) \\equiv 2x + 6$.' },
    { symbol: '$\\neq$', reading: 'Distinto de (restricción)', meaning: 'Excluye valores que anulan un denominador. Ej.: en $\\frac{4}{x}$, se exige $x \\neq 0$.' },
    { symbol: '$\\Rightarrow \\; / \\; \\iff$', reading: 'Implica / si y solo si', meaning: 'Conecta pasos algebraicos válidos o equivalencias reversibles al despejar variables.' }
  ],
  objectives: [
    'Traducir con precisión enunciados verbales y contextos cotidianos PAES al lenguaje algebraico, distinguiendo jerarquía y paréntesis.',
    'Identificar coeficiente numérico, factor literal y grado de términos algebraicos para reducir términos semejantes y eliminar paréntesis anidados.',
    'Aplicar la propiedad distributiva y las leyes de potencias para multiplicar monomios y polinomios sin errores de signo ni exponente.',
    'Dividir polinomios por monomios reconociendo restricciones de denominador y evitando cancelaciones indebidas de sumandos.',
    'Valorizar expresiones algebraicas con números negativos y fracciones, y despejar variables en fórmulas científicas o geométricas tipo DEMRE.'
  ],
  sections: [
    {
      id: 'sec-1-1',
      num: '1.1',
      title: 'Lenguaje algebraico y anatomía de un término',
      summary: 'Cómo se construye un término algebraico, clasificación de polinomios y diccionario exacto para traducir enunciados.',
      blocks: [
        {
          type: 'paragraph',
          text: 'El álgebra extiende la aritmética al reemplazar cantidades desconocidas o variables por letras ($x, y, m, n$). Así podemos expresar reglas generales, relaciones geométricas y fórmulas científicas en una sola línea. El punto de partida consiste en reconocer con exactitud las partes de un **término algebraico** y traducir frases cotidianas sin alterar el orden de las operaciones.'
        },
        {
          type: 'definition',
          label: 'Definición 1.1 · Término algebraico y clasificación de expresiones',
          text: 'Un **término algebraico** es una expresión en la que no aparecen sumas ni restas entre sus componentes: solo multiplicaciones, divisiones por constantes y potencias. Posee un **coeficiente numérico** (que incluye el signo) y un **factor literal** (las letras con sus exponentes).\n• **Monomio:** $1$ término (ej. $-7a^2b$).\n• **Binomio:** $2$ términos (ej. $3x - 5$).\n• **Trinomio:** $3$ términos (ej. $x^2 + 4x - 1$).\n• **Polinomio:** suma finita de términos con exponentes enteros no negativos.'
        },
        {
          type: 'svg',
          caption: 'Figura 1.1 — Partes esenciales de un término algebraico. El grado absoluto se obtiene sumando los exponentes de todas sus variables.',
          markup: ANATOMIA_TERMINO_SVG
        },
        {
          type: 'table',
          caption: 'Tabla 1.1 — Diccionario de traducción del lenguaje verbal al lenguaje algebraico PAES',
          headers: ['Expresión en lenguaje natural', 'Expresión algebraica', 'Alerta de lectura DEMRE'],
          rows: [
            ['El doble / triple de un número $x$', '$2x \\;;\\; 3x$', 'Un número delante de letra siempre multiplica'],
            ['Un número disminuido en $5$', '$x - 5$', 'El orden en la resta **sí** importa'],
            ['La diferencia entre $a$ y $b$', '$a - b$', 'Primero el minuendo, luego el sustraendo'],
            ['El cuadrado de la suma de $x$ e $y$', '$(x + y)^2$', 'Lleva paréntesis (distinto de $x^2 + y^2$)'],
            ['La suma de los cuadrados de $x$ e $y$', '$x^2 + y^2$', 'Primero se eleva cada uno, luego se suma'],
            ['La tercera parte del sucesor de $n$', '$\\dfrac{n + 1}{3}$', 'No confundir con $\\frac{n}{3} + 1$'],
            ['La edad de Pedro hace $4$ años (hoy tiene $m$)', '$m - 4$', 'En el futuro (+ años); en el pasado (− años)'],
            ['El $20\\%$ de un monto $M$ aumentado en $1.000$', '$0,2M + 1.000$', 'Escribir $20\\%$ como $0,2$ o $\\frac{1}{5}$']
          ]
        }
      ]
    },
    {
      id: 'sec-1-2',
      num: '1.2',
      title: 'Reducción de términos semejantes y eliminación de paréntesis',
      summary: 'Criterio exacto de semejanza, adición y sustracción de polinomios y manejo seguro de paréntesis anidados.',
      blocks: [
        {
          type: 'paragraph',
          text: 'En una suma algebraica solo pueden agruparse cantidades que representen la **misma «especie» literal**: de la misma manera en que no puedes sumar $3$ manzanas y $2$ peras para obtener $5$ «manzanoperas», tampoco puedes fusionar $3x$ con $2x^2$ ni con $2y$.'
        },
        {
          type: 'definition',
          label: 'Definición 1.2 · Términos semejantes',
          text: 'Dos o más términos son **semejantes** si tienen **exactamente el mismo factor literal** (mismas letras y mismos exponentes respectivos), sin importar sus coeficientes numéricos.\n• $7x^2y$ y $-\\frac{1}{3}x^2y$ **son semejantes** (ambos tienen $x^2y$).\n• $4x^2y$ y $4xy^2$ **no son semejantes** (los exponentes están intercambiados).\nPara **reducirlos**, se suman o restan sus coeficientes numéricos y se conserva idéntico el factor literal: $7x^2y - 3x^2y = 4x^2y$.'
        },
        {
          type: 'property',
          label: 'Regla para eliminar signos de agrupación',
          text: 'Al trabajar con paréntesis anidados $\\{\\, [\\, (\\cdots) \\,] \\,\\}$, conviene resolver **desde el interior hacia el exterior**:\n1. **Signo positivo $+$ delante:** se suprime el paréntesis conservando intactos todos los signos interiores: $+(a - b + c) = a - b + c$.\n2. **Signo negativo $-$ delante:** se suprime el paréntesis **invirtiendo el signo de cada término** interior: $-(a - b + c) = -a + b - c$.\n3. **Factor numérico $k$ delante:** se distribuye $k$ (con su signo) a cada término interior: $-3(2x - 5) = -6x + 15$.'
        },
        {
          type: 'strategy',
          label: 'Estrategia PAES · Ordenar por grado al reducir',
          text: 'Cuando una expresión tiene $6$ o más términos, subraya con distintas marcas (o agrupa en renglón aparte) primero los términos con $x^2$, luego los con $x$ y finalmente los términos constantes. Así evitas omitir términos o sumarlos dos veces.'
        }
      ]
    },
    {
      id: 'sec-1-3',
      num: '1.3',
      title: 'Multiplicación de monomios y polinomios: propiedad distributiva',
      summary: 'Combinación de signos, coeficientes y leyes de potencias, más la visualización rectangular de productos de polinomios.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Multiplicar expresiones algebraicas combina tres operaciones ordenadas: **(1)** regla de los signos, **(2)** producto de coeficientes numéricos y **(3)** multiplicación de potencias de igual base sumando sus exponentes ($x^m \\cdot x^n = x^{m+n}$).'
        },
        {
          type: 'property',
          label: 'Las tres escalas de la multiplicación algebraica',
          text: '• **Monomio $\\times$ monomio:** $(-3x^2y)(4xy^3) = (-3 \\cdot 4)(x^{2+1})(y^{1+3}) = -12x^3y^4$.\n• **Monomio $\\times$ polinomio:** se aplica distributividad a cada término:\n$$a(b + c - d) = ab + ac - ad$$\n• **Polinomio $\\times$ polinomio:** se multiplica **cada término del primero** por **cada término del segundo** y al final se reducen los términos semejantes. Un producto de un polinomio de $m$ términos por otro de $n$ términos genera inicialmente $m \\cdot n$ productos.'
        },
        {
          type: 'svg',
          caption: 'Figura 1.2 — Representación geométrica de $(a + b)(c + d) = ac + ad + bc + bd$ como el área total de un rectángulo subdividido.',
          markup: DISTRIBUTIVA_AREA_SVG
        },
        {
          type: 'strategy',
          label: 'Estrategia PAES · Coeficiente de un término específico',
          text: 'En preguntas donde piden solo el coeficiente de $x$ (o el término independiente) tras multiplicar dos polinomios largos, **no necesitas desarrollar todo**: multiplica únicamente los pares de términos cuyo producto entregue exactamente el grado pedido y súmalos.'
        }
      ]
    },
    {
      id: 'sec-1-4',
      num: '1.4',
      title: 'División por monomio y simplificación válida de fracciones',
      summary: 'Cómo repartir un denominador común sobre una suma, leyes de exponentes en cocientes y el error fatal de cancelar sumandos.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Dividir un polinomio por un monomio no nulo es la operación inversa de la distributividad. Siempre que el denominador sea un **solo término** (monomio), podemos separar la fracción término a término y simplificar cada cociente por separado.'
        },
        {
          type: 'formula',
          label: 'Propiedad distributiva del denominador (con d ≠ 0)',
          text: '$$\\frac{A + B - C}{d} = \\frac{A}{d} + \\frac{B}{d} - \\frac{C}{d} \\qquad \\text{y} \\qquad \\frac{x^m}{x^n} = x^{m-n} \\; (x \\neq 0)$$'
        },
        {
          type: 'table',
          caption: 'Tabla 1.2 — Ejemplos correctos e incorrectos de simplificación algebraica',
          headers: ['Expresión inicial', 'Simplificación válida', 'Condición', 'Error prohibido'],
          rows: [
            ['$\\dfrac{6x^3 - 9x^2}{3x}$', '$2x^2 - 3x$', '$x \\neq 0$', 'Dividir solo $6x^3$ y dejar $-9x^2$'],
            ['$\\dfrac{4x + 8}{4}$', '$x + 2$', 'Todo $x \\in \\mathbb{R}$', 'Cancelar el $4$ y escribir $x + 8$'],
            ['$\\dfrac{x + 5}{x}$', '$1 + \\dfrac{5}{x}$', '$x \\neq 0$', '«Tachar las $x$» y escribir $6$'],
            ['$\\dfrac{-10a^2b}{5ab^2}$', '$-\\dfrac{2a}{b}$', '$a \\neq 0,\\; b \\neq 0$', 'Olvidar que $b$ queda en el denominador']
          ]
        },
        {
          type: 'strategy',
          label: 'Regla de oro · Solo se simplifican FACTORES',
          text: 'Antes de «tachar» cualquier número o letra entre numerador y denominador, pregúntate: **¿está multiplicando a todo el numerador y a todo el denominador?** Si está sumando o restando, **no se puede cancelar**. Comprueba tu sospecha reemplazando $x = 2$: si la expresión cambia de valor, la simplificación es falsa.'
        }
      ]
    },
    {
      id: 'sec-1-5',
      num: '1.5',
      title: 'Valorización de expresiones y sustitución en fórmulas',
      summary: 'Evaluación rigurosa de polinomios y modelos aplicados (física, economía, salud) con valores negativos y racionales.',
      blocks: [
        {
          type: 'paragraph',
          text: '**Valorizar** una expresión algebraica consiste en asignar un valor numérico conocido a cada variable y ejecutar la aritmética respetando **estrictamente** la jerarquía operatoria. En la PAES M1 este contenido aparece con frecuencia en contextos científicos o de tarifas (ej. índice IMC, índice HOMA-IR, fórmulas de física o boletas de servicios).'
        },
        {
          type: 'property',
          label: 'Protocolo de 3 pasos para valorizar sin fallar signos',
          text: '1. **Simplifica primero** la expresión si tiene términos semejantes (ahorra tiempo y reduce errores).\n2. **Sustituye cada letra entre paréntesis** por su valor numérico, especialmente si el valor es **negativo** o una **fracción**.\n3. **Evalúa siguiendo PA→PO→MU/D→A/S:** primero potencias, luego multiplicaciones/divisiones de izquierda a derecha y finalmente sumas y restas.'
        },
        {
          type: 'formula',
          label: 'Ejemplo de sustitución segura · E = −2x² − 3xy + 4 para x = −3 e y = 2',
          text: '$$E = -2(-3)^2 - 3(-3)(2) + 4 = -2(9) + 18 + 4 = -18 + 18 + 4 = 4$$'
        },
        {
          type: 'paragraph',
          text: 'Observa qué ocurre si omites los paréntesis en $-2x^2$: un estudiante descuidado escribe $-2 \\cdot -3^2$ y calcula $+18$ en vez de $-18$. **El paréntesis blinda el signo** del número reemplazado.'
        }
      ]
    },
    {
      id: 'sec-1-6',
      num: '1.6',
      title: 'Despeje de variables y perímetros/áreas algebraicas',
      summary: 'Aislamiento inverso de incógnitas en fórmulas literales y modelamiento geométrico con lados algebraicos.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Muchas preguntas PAES entregan una fórmula con tres o cuatro letras (por ejemplo $I = \\frac{G \\cdot H}{405}$ o $P = 2L + 2A$) y piden despejar una variable distinta de la que viene aislada. **Despejar** una variable significa deshacer las operaciones que la rodean aplicando operaciones inversas en **orden contrario** a la jerarquía habitual.'
        },
        {
          type: 'list',
          items: [
            '**Sumas / restas** se deshacen con **restas / sumas** al otro lado de la igualdad.',
            '**Multiplicaciones / divisiones** (por expresiones distintas de cero) se deshacen con **divisiones / multiplicaciones** sobre **todo** el miembro contrario.',
            '**Ejemplo clásico (fórmula de temperatura):** despejar $C$ en $F = \\frac{9}{5}C + 32 \\implies F - 32 = \\frac{9}{5}C \\implies C = \\frac{5}{9}(F - 32)$.',
            '**En geometría algebraica:** el perímetro de un rectángulo de lados $L$ y $A$ es $P = 2L + 2A$; si conocemos $P$ y $L$, el ancho es $A = \\frac{P - 2L}{2} = \\frac{P}{2} - L$.'
          ]
        },
        {
          type: 'svg',
          caption: 'Figura 1.3 — Cálculo de perímetro total y área por partición en dos rectángulos de una figura en «L» con lados algebraicos.',
          markup: PERIMETRO_L_SVG
        },
        {
          type: 'strategy',
          label: 'Estrategia PAES · Lados faltantes en figuras rectilíneas',
          text: 'En figuras en forma de «L» o «escalera» con ángulos rectos, **los lados horizontales superiores siempre suman igual que la base inferior**, y los verticales de la derecha suman igual que la altura izquierda. Comprueba siempre que la suma de lados dé una expresión coherente antes de operar.'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'ex-1-1',
      code: 'Ejemplo 1.1',
      title: 'Traducción algebraica compuesta con fracciones y edades',
      difficulty: 'Básico',
      statement: 'La edad actual de Camila es $c$ años y la de su padre es $p$ años. Expresa algebraicamente: *(a)* la edad que tendrá Camila en $6$ años más, *(b)* el doble de la edad que tuvo su padre hace $5$ años, y *(c)* la tercera parte de la diferencia entre la edad del padre y el doble de la edad de Camila.',
      steps: [
        '**Paso 1: Traducir «en $6$ años más» (inciso a).**\nAl avanzar en el tiempo se suma $6$ a la edad actual de Camila:\n$$c + 6$$',
        '**Paso 2: Traducir «el doble de la edad del padre hace $5$ años» (inciso b).**\nPrimero expresamos la edad hace $5$ años: $p - 5$. Como se pide el doble de **toda** esa edad, debemos encerrarla en paréntesis:\n$$2(p - 5) = 2p - 10$$',
        '**Paso 3: Traducir «la tercera parte de la diferencia entre $p$ y el doble de $c$» (inciso c).**\nLa diferencia es $p - 2c$; su tercera parte se obtiene dividiendo toda la resta por $3$:\n$$\\dfrac{p - 2c}{3}$$'
      ],
      answer: '(a) $c + 6$; (b) $2(p - 5) = 2p - 10$; (c) $\\dfrac{p - 2c}{3}$.',
      takeaway: 'En frases como «el doble de…» o «la tercera parte de…», todo lo que viene después del «de» va protegido por paréntesis o dentro del numerador.'
    },
    {
      id: 'ex-1-2',
      code: 'Ejemplo 1.2',
      title: 'Eliminación de paréntesis anidados y reducción con fracciones',
      difficulty: 'Intermedio',
      statement: 'Reduce a su mínima expresión:\n$$E = 4x - \\Big[2x - \\big(3x - (x - 5) + 2\\big)\\Big]$$',
      steps: [
        '**Paso 1: Eliminar el paréntesis redondo interior $-(x - 5)$.**\nCambiamos el signo de $x$ y de $-5$:\n$$3x - (x - 5) + 2 = 3x - x + 5 + 2 = 2x + 7$$',
        '**Paso 2: Eliminar el paréntesis exterior $-(2x + 7)$ dentro del corchete.**\n$$2x - (2x + 7) = 2x - 2x - 7 = -7$$\nObserva que $2x$ y $-2x$ se anulan exactamente.',
        '**Paso 3: Eliminar el corchete principal $-[-7]$.**\n$$E = 4x - (-7) = 4x + 7$$',
        '**Paso 4: Verificación rápida con $x = 1$.**\nOriginal: $4 - [2 - (3 - (-4) + 2)] = 4 - [2 - 9] = 4 - (-7) = 11$.\nReducida: $4(1) + 7 = 11$. ✓'
      ],
      answer: '$E = 4x + 7$.',
      takeaway: 'Resolver y reducir el paréntesis más interno antes de abrir el siguiente mantiene las líneas cortas y evita arrastrar errores de signo.'
    },
    {
      id: 'ex-1-3',
      code: 'Ejemplo 1.3',
      title: 'Multiplicación de polinomios con resta entre productos',
      difficulty: 'Intermedio',
      statement: 'Desarrolla y reduce la expresión:\n$$M = (2x - 3)(x + 4) - (x - 2)(3x - 1)$$',
      steps: [
        '**Paso 1: Desarrollar el primer producto $(2x - 3)(x + 4)$.**\n$$2x \\cdot x + 2x \\cdot 4 - 3 \\cdot x - 3 \\cdot 4 = 2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12$$',
        '**Paso 2: Desarrollar el segundo producto $(x - 2)(3x - 1)$ manteniendo paréntesis.**\nComo hay un signo menos delante, **protegemos todo el resultado** entre paréntesis:\n$$(x - 2)(3x - 1) = 3x^2 - x - 6x + 2 = 3x^2 - 7x + 2$$',
        '**Paso 3: Distribuir el signo menos y reducir términos semejantes.**\n$$M = (2x^2 + 5x - 12) - (3x^2 - 7x + 2) = 2x^2 + 5x - 12 - 3x^2 + 7x - 2$$\nAgrupando por grado:\n$$M = (2 - 3)x^2 + (5 + 7)x + (-12 - 2) = -x^2 + 12x - 14$$'
      ],
      answer: '$M = -x^2 + 12x - 14$.',
      takeaway: 'Cuando un producto va precedido por un signo menos, calcúlalo **siempre dentro de un paréntesis** antes de cambiar los signos.'
    },
    {
      id: 'ex-1-4',
      code: 'Ejemplo 1.4',
      title: 'Despeje de variable y evaluación en fórmula científica',
      difficulty: 'Tipo PAES',
      statement: 'La energía cinética de un objeto (en joules) está dada por $K = \\dfrac{mv^2}{2}$, donde $m$ es la masa en $\\text{kg}$ y $v$ es la rapidez en $\\text{m/s}$. *(a)* Despeja la masa $m$ en términos de $K$ y $v$ (con $v > 0$). *(b)* Calcula la masa si $K = 360\\text{ J}$ y $v = 6\\text{ m/s}$.',
      steps: [
        '**Paso 1: Multiplicar ambos lados por $2$ para eliminar el denominador.**\n$$K = \\dfrac{mv^2}{2} \\implies 2K = mv^2$$',
        '**Paso 2: Dividir ambos lados por $v^2$ (válido porque $v > 0$).**\n$$m = \\dfrac{2K}{v^2}$$',
        '**Paso 3: Valorizar con $K = 360$ y $v = 6$.**\n$$m = \\dfrac{2 \\cdot 360}{6^2} = \\dfrac{720}{36} = 20\\text{ kg}$$',
        '**Paso 4: Comprobar sustituyendo de vuelta en la fórmula original.**\n$$K = \\dfrac{20 \\cdot 6^2}{2} = \\dfrac{20 \\cdot 36}{2} = 360\\text{ J} \\quad \\checkmark$$'
      ],
      answer: '(a) $m = \\dfrac{2K}{v^2}$; (b) $m = 20\\text{ kg}$.',
      takeaway: 'Despejar primero y reemplazar al final suele dar fracciones mucho más limpias y evita redondeos prematuros.'
    },
    {
      id: 'ex-1-5',
      code: 'Ejemplo 1.5',
      title: 'Área sombreada y perímetro de una terraza rectangular con macetero',
      difficulty: 'Avanzado',
      statement: 'Una terraza rectangular mide $(4x + 6)\\text{ m}$ de largo y $(3x + 2)\\text{ m}$ de ancho. En su interior se instala una piscina rectangular de $(2x + 2)\\text{ m}$ por $(x + 1)\\text{ m}$. Encuentra la expresión algebraica reducida del **área de piso disponible** alrededor de la piscina y su valor cuando $x = 2$.',
      steps: [
        '**Paso 1: Expresar el área total de la terraza.**\n$$A_{\\text{terraza}} = (4x + 6)(3x + 2) = 12x^2 + 8x + 18x + 12 = 12x^2 + 26x + 12$$',
        '**Paso 2: Expresar el área ocupada por la piscina.**\n$$A_{\\text{piscina}} = (2x + 2)(x + 1) = 2x^2 + 2x + 2x + 2 = 2x^2 + 4x + 2$$',
        '**Paso 3: Restar ambas áreas respetando el paréntesis.**\n$$A_{\\text{disp}} = (12x^2 + 26x + 12) - (2x^2 + 4x + 2) = 10x^2 + 22x + 10$$',
        '**Paso 4: Valorizar para $x = 2$ y comprobar geométricamente.**\nCon la expresión: $10(2)^2 + 22(2) + 10 = 40 + 44 + 10 = 94\\text{ m}^2$.\nComprobación directa: terraza $14 \\times 8 = 112\\text{ m}^2$; piscina $6 \\times 3 = 18\\text{ m}^2$; diferencia $112 - 18 = 94\\text{ m}^2$. ✓'
      ],
      answer: '$A_{\\text{disp}} = (10x^2 + 22x + 10)\\text{ m}^2$; para $x = 2$, $94\\text{ m}^2$.',
      takeaway: 'Valorizar un número sencillo (como $x = 2$) en el dibujo original y en tu polinomio final es la prueba más rápida para detectar cualquier error algebraico.'
    }
  ],
  demreQuestionIds: ['M1-2026-25', 'M1-2026-34', 'M1-REG26-25', 'M1-REG26-27'],
  traps: [
    {
      title: 'Sumar términos que NO son semejantes',
      wrong: '$2x + 3x^2 = 5x^3$',
      right: '$2x + 3x^2$ queda expresado igual',
      explanation: 'Solo se suman términos con exactamente las mismas letras y exponentes. Al sumar jamás se suman los exponentes.'
    },
    {
      title: 'No distribuir el signo menos a todo el paréntesis',
      wrong: '$5x - (2x - 3) = 5x - 2x - 3 = 3x - 3$',
      right: '$5x - (2x - 3) = 5x - 2x + 3 = 3x + 3$',
      explanation: 'El signo menos delante del paréntesis cambia el signo de **todos** los términos interiores, no solo del primero.'
    },
    {
      title: 'Cancelar sumandos en una fracción algebraica',
      wrong: '$\\dfrac{x + 4}{4} = x + 1$ o $\\dfrac{x + 4}{4} = x$',
      right: '$\\dfrac{x + 4}{4} = \\dfrac{x}{4} + 1$',
      explanation: 'Solo se simplifican **factores** que multiplican a todo el numerador y a todo el denominador; nunca términos que suman o restan.'
    },
    {
      title: 'Sustituir valores negativos sin paréntesis',
      wrong: 'Si $x = -3$, $x^2 = -3^2 = -9$',
      right: 'Si $x = -3$, $x^2 = (-3)^2 = +9$',
      explanation: 'La variable $x$ representa el número completo con su signo. Al elevarla al cuadrado, siempre debe ir entre paréntesis.'
    }
  ],
  formulas: [
    {
      groupTitle: 'Estructura de términos y clasificación',
      items: [
        { name: 'Término algebraico', expr: '$a \\cdot x^n y^m$', note: '$a$: coeficiente; $x^n y^m$: factor literal' },
        { name: 'Grado de un monomio', expr: '$\\text{gr}(a x^n y^m) = n + m$', note: 'Suma de exponentes de las variables' },
        { name: 'Grado de un polinomio', expr: '$\\max\\{\\text{gr}(T_i)\\}$', note: 'El mayor grado entre sus términos no nulos' },
        { name: 'Términos semejantes', expr: 'Igual factor literal exacto', note: 'Ej.: $4x^2y$ y $-7x^2y$ (NO $4xy^2$)' },
        { name: 'Término constante', expr: 'Grado $0$ (sin variables)', note: 'Ej.: en $3x^2 - 5x + 8$ es $+8$' }
      ]
    },
    {
      groupTitle: 'Diccionario verbal → algebraico',
      items: [
        { name: 'Doble / triple / mitad', expr: '$2x \\;;\\; 3x \\;;\\; \\dfrac{x}{2}$', note: 'Fracción de $x$: $\\frac{p}{q}x$' },
        { name: 'Exceso / diferencia', expr: '$a - b$', note: '«$a$ excede a $b$ en $k$» $\\iff a - b = k$' },
        { name: 'Aumentado / disminuido', expr: '$x + k \\;;\\; x - k$', note: 'Ej.: $x$ disminuido en $5$ es $x - 5$' },
        { name: 'Sucesor / antecesor', expr: '$n + 1 \\;;\\; n - 1$', note: 'Consecutivos: $n, n+1, n+2$' },
        { name: 'Par / impar algebraico', expr: '$2k \\;;\\; 2k + 1$', note: 'Con $k \\in \\mathbb{Z}$' },
        { name: 'Resto / sobrante fracc.', expr: '$M - \\dfrac{a}{b}M = \\left(1 - \\dfrac{a}{b}\\right)M$', note: 'Ej.: gasta $\\frac{3}{5}M \\Rightarrow$ queda $\\frac{2}{5}M$' }
      ]
    },
    {
      groupTitle: 'Reducción y signos de agrupación',
      items: [
        { name: 'Adición de semejantes', expr: '$ax^n + bx^n = (a + b)x^n$', note: 'Conserva intacto el factor literal' },
        { name: 'Paréntesis con $+$', expr: '$+(a - b) = a - b$', note: 'Se conservan todos los signos' },
        { name: 'Paréntesis con $-$', expr: '$-(a - b) = -a + b$', note: 'Se invierten todos los signos interiores' },
        { name: 'Paréntesis anidados', expr: '$\\{[(\\cdots)]\\}$ de adentro afuera', note: 'Reduce en cada capa antes de seguir' }
      ]
    },
    {
      groupTitle: 'Propiedad distributiva y productos',
      items: [
        { name: 'Producto de potencias', expr: '$x^m \\cdot x^n = x^{m+n}$', note: 'Se conserva la base y suman exponentes' },
        { name: 'Monomio $\\times$ monomio', expr: '$(ax^m)(bx^n) = (ab)x^{m+n}$', note: 'Signo $\\to$ coeficiente $\\to$ letras' },
        { name: 'Monomio $\\times$ polinomio', expr: '$a(b + c - d) = ab + ac - ad$', note: 'Distribuye $a$ con su signo' },
        { name: 'Binomio $\\times$ binomio', expr: '$(a + b)(c + d) = ac + ad + bc + bd$', note: 'Genera $4$ productos parciales' },
        { name: 'Resta de productos', expr: '$A - (B \\cdot C)$', note: 'Desarrolla $B \\cdot C$ dentro de paréntesis' }
      ]
    },
    {
      groupTitle: 'División por monomio y simplificación',
      items: [
        { name: 'Cociente de potencias', expr: '$\\dfrac{x^m}{x^n} = x^{m-n}$', note: 'Válido solo para $x \\neq 0$' },
        { name: 'Reparto de denominador', expr: '$\\dfrac{A + B}{d} = \\dfrac{A}{d} + \\dfrac{B}{d}$', note: 'Con $d \\neq 0$ (monomio)' },
        { name: 'Factor común simple', expr: '$\\dfrac{k(a + b)}{k} = a + b$', note: 'Solo cancela factores ($k \\neq 0$)' },
        { name: 'Inverso multiplicativo', expr: '$\\dfrac{a - b}{b - a} = -1$', note: 'Válido para $a \\neq b$' }
      ]
    },
    {
      groupTitle: 'Valorización y despeje de fórmulas',
      items: [
        { name: 'Sustitución blindada', expr: '$x = -k \\implies x^2 = (-k)^2 = k^2$', note: 'Usa siempre paréntesis al reemplazar' },
        { name: 'Despeje en $y = mx + b$', expr: '$x = \\dfrac{y - b}{m}$', note: 'Con $m \\neq 0$' },
        { name: 'Despeje en $A = \\frac{b \\cdot h}{2}$', expr: '$h = \\dfrac{2A}{b}$', note: 'Con $b \\neq 0$' },
        { name: 'Despeje en $\\frac{a}{b} = \\frac{c}{d}$', expr: '$a = \\dfrac{bc}{d},\\; d = \\dfrac{bc}{a}$', note: 'Producto cruzado $ad = bc$' }
      ]
    },
    {
      groupTitle: 'Perímetros y áreas algebraicas',
      items: [
        { name: 'Rectángulo ($L, A$)', expr: '$P = 2(L + A) \\;;\\; \\text{Área} = L \\cdot A$', note: 'Ancho despejado: $A = \\frac{P}{2} - L$' },
        { name: 'Cuadrado (lado $a$)', expr: '$P = 4a \\;;\\; \\text{Área} = a^2$', note: 'Lado: $a = \\frac{P}{4}$' },
        { name: 'Triángulo (base $b$, alt. $h$)', expr: '$\\text{Área} = \\dfrac{b \\cdot h}{2}$', note: 'Perímetro = suma de sus 3 lados' },
        { name: 'Área marco / pista', expr: '$A_{\\text{ext}} - A_{\\text{int}}$', note: 'Con borde uniforme $e$: $(L+2e)(A+2e)$' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-alg1-1',
      prompt: 'Al reducir $3(2x - 1) - 2(x - 4)$ se obtiene:',
      options: [
        { id: 'A', text: '$4x - 11$' },
        { id: 'B', text: '$4x + 5$' },
        { id: 'C', text: '$4x - 5$' },
        { id: 'D', text: '$8x + 5$' }
      ],
      correct: 'B',
      explanation: '$6x - 3 - 2x + 8 = (6 - 2)x + (-3 + 8) = 4x + 5$.'
    },
    {
      id: 'qc-alg1-2',
      prompt: 'Si $x = -2$ e $y = 3$, ¿cuál es el valor de $x^2 - 2xy + y$?',
      options: [
        { id: 'A', text: '$-5$' },
        { id: 'B', text: '$11$' },
        { id: 'C', text: '$19$' },
        { id: 'D', text: '$13$' }
      ],
      correct: 'C',
      explanation: '$(-2)^2 - 2(-2)(3) + 3 = 4 - (-12) + 3 = 4 + 12 + 3 = 19$.'
    },
    {
      id: 'qc-alg1-3',
      prompt: '¿Cuál expresión representa «la mitad de la diferencia entre el triple de $x$ y $4$»?',
      options: [
        { id: 'A', text: '$\\dfrac{3x}{2} - 4$' },
        { id: 'B', text: '$\\dfrac{3x - 4}{2}$' },
        { id: 'C', text: '$3\\left(\\dfrac{x - 4}{2}\\right)$' },
        { id: 'D', text: '$\\dfrac{3(x - 4)}{2}$' }
      ],
      correct: 'B',
      explanation: 'Primero el triple de $x$ ($3x$), luego su diferencia con $4$ ($3x - 4$), y finalmente la mitad de toda esa expresión: $\\frac{3x - 4}{2}$.'
    }
  ],
  guideTheory: {
    objective: 'Desarrollar, reducir, multiplicar, valorizar y despejar expresiones algebraicas en diversos contextos geométricos, científicos y cotidianos, conforme al Temario Oficial PAES M1 (Admisión 2027).',
    intro: 'Una **expresión algebraica** combina números y variables mediante operaciones aritméticas. Dominar la sintaxis algebraica —signos, paréntesis, distributividad y despeje— es la base sobre la que descansan ecuaciones, funciones y geometría en toda la PAES M1.',
    sections: [
      {
        num: '0.1',
        title: 'Anatomía del Término y Traducción Verbal',
        items: [
          {
            type: 'bullets',
            items: [
              'Todo término tiene **coeficiente numérico** (con su signo) y **factor literal** (variables y exponentes). En $-5x^3y^2$: coeficiente $-5$, factor literal $x^3y^2$, grado $3+2=5$.',
              '**Términos semejantes:** comparten *idénticas* variables con *idénticos* exponentes ($4x^2y$ y $-x^2y$ sí; $4xy^2$ no).'
            ]
          },
          {
            type: 'table',
            headers: ['Frase verbal', 'Álgebra', 'Frase verbal', 'Álgebra'],
            rows: [
              ['Doble de $x$ disminuido en $3$', '$2x - 3$', 'Cuadrado de la suma', '$(a + b)^2$'],
              ['Doble de $(x$ disminuido en $3)$', '$2(x - 3)$', 'Suma de los cuadrados', '$a^2 + b^2$'],
              ['Gasta $\\frac{3}{5}$ de $M$; le queda', '$\\frac{2}{5}M$', 'Tercera parte del sucesor', '$\\frac{n + 1}{3}$']
            ]
          }
        ]
      },
      {
        num: '0.2',
        title: 'Paréntesis, Reducción y Distributividad',
        layout: 'side',
        lead: 'Para operar polinomios elimina siempre los paréntesis **desde adentro hacia afuera** y multiplica cada término conservando su signo.',
        items: [
          {
            type: 'bullets',
            items: [
              '**Signo $+$ delante:** conserva todos los signos interiores.',
              '**Signo $-$ delante:** invierte **todos** los signos interiores: $-(2x - 3) = -2x + 3$.',
              '**Potencias al multiplicar:** $x^m \\cdot x^n = x^{m+n}$.',
              '**Resta de productos:** calcula el segundo producto dentro de un paréntesis antes de restar.'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 242 126" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Modelo rectangular de distributividad (a+b)(c+d)">
          <rect x="0" y="0" width="242" height="126" fill="#FFFFFF"/>
          <g transform="translate(38,24)">
            <rect x="0" y="0" width="110" height="46" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.2"/>
            <rect x="110" y="0" width="66" height="46" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.2"/>
            <rect x="0" y="46" width="110" height="36" fill="#FCECEC" stroke="#A61C1C" stroke-width="1.2"/>
            <rect x="110" y="46" width="66" height="36" fill="#F3F4F6" stroke="#111111" stroke-width="1.2"/>
            <g font-family="Newsreader, Georgia, serif" font-size="13" font-weight="700" font-style="italic" text-anchor="middle" fill="#111111">
              <text x="55" y="28" fill="#1E4E79">ac</text>
              <text x="143" y="28" fill="#1B6B4A">bc</text>
              <text x="55" y="69" fill="#A61C1C">ad</text>
              <text x="143" y="69">bd</text>
              <text x="55" y="-6" font-size="11">a</text>
              <text x="143" y="-6" font-size="11">b</text>
              <text x="-10" y="27" text-anchor="end" font-size="11">c</text>
              <text x="-10" y="68" text-anchor="end" font-size="11">d</text>
            </g>
            <text x="88" y="96" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#111111" text-anchor="middle">(a + b)(c + d) = ac + ad + bc + bd</text>
          </g>
        </svg>`,
        sideCaption: 'Área subdividida: 4 productos parciales'
      },
      {
        num: '0.3',
        title: 'División por Monomio y Simplificación Válida',
        items: [
          {
            type: 'boxed',
            formula: '$\\dfrac{A + B - C}{d} = \\dfrac{A}{d} + \\dfrac{B}{d} - \\dfrac{C}{d} \\qquad (d \\neq 0)$',
            note: 'Divide **cada término** del numerador por el monomio. **Prohibido** cancelar sumandos sueltos.'
          },
          {
            type: 'bullets',
            items: [
              '**Correcto:** $\\dfrac{6x^3 - 9x^2}{3x} = 2x^2 - 3x$ (con $x \\neq 0$).',
              '**Incorrecto:** $\\dfrac{x + 4}{4} \\neq x + 1$ (el $4$ no multiplica a $x$); lo correcto es $\\dfrac{x}{4} + 1$.'
            ]
          }
        ]
      },
      {
        num: '0.4',
        title: 'Valorización Segura y Despeje de Fórmulas',
        layout: 'side',
        items: [
          {
            type: 'steps',
            items: [
              '**1. Simplifica** términos semejantes antes de evaluar.',
              '**2. Protege con paréntesis** todo número negativo o fracción que sustituyas: si $x = -3$, escribe $(-3)^2 = 9$.',
              '**3. Despeja en orden inverso:** deshaz primero sumas/restas y luego multiplicaciones/divisiones sobre *todo* el otro miembro.'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 240 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flujo de despeje inverso para F igual a 9/5 C más 32">
          <rect x="0" y="0" width="240" height="100" fill="#FFFFFF"/>
          <rect x="8" y="14" width="66" height="30" rx="5" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.2"/>
          <text x="41" y="33" font-family="IBM Plex Mono, monospace" font-size="9.2" font-weight="700" fill="#1E4E79" text-anchor="middle">F=9C/5+32</text>
          <line x1="74" y1="29" x2="90" y2="29" stroke="#111111" stroke-width="1.2"/>
          <polygon points="88,26 88,32 94,29" fill="#111111"/>
          <text x="82" y="19" font-family="IBM Plex Sans, sans-serif" font-size="7.4" fill="#A61C1C" text-anchor="middle">−32</text>
          <rect x="94" y="14" width="64" height="30" rx="5" fill="#F3F4F6" stroke="#111111" stroke-width="1.2"/>
          <text x="126" y="33" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#111111" text-anchor="middle">F−32=9C/5</text>
          <line x1="158" y1="29" x2="174" y2="29" stroke="#111111" stroke-width="1.2"/>
          <polygon points="172,26 172,32 178,29" fill="#111111"/>
          <text x="166" y="19" font-family="IBM Plex Sans, sans-serif" font-size="7.4" fill="#1B6B4A" text-anchor="middle">·5/9</text>
          <rect x="178" y="14" width="54" height="30" rx="5" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.2"/>
          <text x="205" y="33" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#1B6B4A" text-anchor="middle">C aislado</text>
          <text x="120" y="69" font-family="IBM Plex Mono, monospace" font-size="10.2" font-weight="700" fill="#111111" text-anchor="middle">C = (5/9)·(F − 32)</text>
          <text x="120" y="88" font-family="IBM Plex Sans, sans-serif" font-size="8" fill="#333333" text-anchor="middle">Operaciones inversas sobre ambos lados</text>
        </svg>`,
        sideCaption: 'Despeje inverso paso a paso'
      }
    ],
    criticalTips: [
      '**No sumes exponentes al sumar semejantes:** $x^2 + x^2 = 2x^2$, **nunca** $x^4$ ni $2x^4$. Los exponentes solo se suman al **multiplicar** potencias de igual base.',
      '**Blinda con paréntesis el segundo producto tras un menos:** en $(x+2)(x+3) - (x-1)(x+4)$, el menos cambia el signo de **todos** los términos del segundo resultado.',
      '**Cuidado con «$a$ menos $b$» vs «$b$ menos que $a$»:** ambas significan $a - b$. En contraste, «$a$ disminuido en $b$» también es $a - b$, pero «a $a$ se le quita $b$» igualmente es $a - b$; ¡lee con calma el sujeto!',
      '**Truco numérico PAES:** en preguntas de equivalencia de polinomios, reemplaza un valor sencillo como $x = 2$ (evita $0$ y $1$) en el enunciado y en las alternativas para descartar distractores al instante.'
    ]
  },
  guideExercises: [
    {
      id: 'g-alg1-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En el plano se muestra un terreno rectangular subdividido en dos zonas de cultivo: tomates y lechugas. ¿Cuál de las siguientes expresiones representa el **área total** del terreno en metros cuadrados?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 460 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Terreno rectangular dividido en zona de tomates y zona de lechugas">
        <rect x="0" y="0" width="460" height="155" fill="#FFFFFF"/>
        <g transform="translate(80, 34)">
          <rect x="0" y="0" width="185" height="84" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.5"/>
          <rect x="185" y="0" width="115" height="84" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.5"/>
          <text x="92" y="47" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#1E4E79" text-anchor="middle">Tomates</text>
          <text x="242" y="47" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#1B6B4A" text-anchor="middle">Lechugas</text>
          <g font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#111111" text-anchor="middle">
            <text x="92" y="-10">(3x + 2) m</text>
            <text x="242" y="-10">(x + 4) m</text>
            <text x="-10" y="46" text-anchor="end">2x m</text>
          </g>
          <line x1="0" y1="98" x2="300" y2="98" stroke="#111111" stroke-width="1"/>
          <line x1="0" y1="93" x2="0" y2="103" stroke="#111111" stroke-width="1"/>
          <line x1="300" y1="93" x2="300" y2="103" stroke="#111111" stroke-width="1"/>
          <text x="150" y="113" font-family="IBM Plex Sans, sans-serif" font-size="9.2" fill="#111111" text-anchor="middle">Largo total del terreno</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$8x + 6$' },
        { id: 'B', text: '$8x^2 + 6$' },
        { id: 'C', text: '$8x^2 + 12x$' },
        { id: 'D', text: '$6x^2 + 14x + 8$' }
      ],
      correct: 'C',
      hint: 'Suma primero los dos tramos del largo total $(3x + 2) + (x + 4)$ y luego multiplica por el ancho $2x$.',
      answer: 'C) $8x^2 + 12x$',
      steps: [
        '**Paso 1: Determinar el largo total del terreno.**\nSumamos los dos tramos horizontales reduciendo términos semejantes:\n$$L = (3x + 2) + (x + 4) = 4x + 6\\text{ m}$$',
        '**Paso 2: Calcular el área total multiplicando ancho por largo.**\n$$A = 2x \\cdot (4x + 6)$$\nAplicando propiedad distributiva:\n$$A = (2x)(4x) + (2x)(6) = 8x^2 + 12x\\text{ m}^2$$',
        '**Paso 3: Verificar sumando cada zona por separado.**\nTomates: $2x(3x + 2) = 6x^2 + 4x$. Lechugas: $2x(x + 4) = 2x^2 + 8x$.\nSuma: $(6x^2 + 4x) + (2x^2 + 8x) = 8x^2 + 12x$. La respuesta correcta es la **Alternativa C**.'
      ],
      demreTip: '**Estrategia DEMRE:** En figuras subdivididas, puedes calcular el área **total** (*base total × altura*) o **sumar las partes**; usar ambos métodos toma segundos y confirma el resultado.\n\n**Análisis de distractores:**\n• **Opción A ($8x + 6$):** Corresponde al error de sumar el ancho $2x$ con las dos zonas del largo ($2x + 4x + 6$ o $2x$ mal contado) sin multiplicar dimensiones.\n• **Opción B ($8x^2 + 6$):** Omite distribuir el factor $2x$ hacia el término constante $+6$.\n• **Opción D ($6x^2 + 14x + 8$):** Surge de multiplicar $(3x + 2)(x + 4)$ (tomates por lechugas) en lugar de sumar sus largos y multiplicar por el ancho $2x$.'
    },
    {
      id: 'g-alg1-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Modelar',
      statement: 'Una biblioteca escolar presta libros con el siguiente esquema de cobro por retraso:\n\n| Concepto | Valor |\n|:---|---:|\n| Multa base por libro atrasado | \\$500 |\n| Recargo por cada día de atraso ($d$) | \\$200 |\n| Bono de descuento único por socio frecuente | −\\$300 |\n\nSi una socia frecuente devuelve **$n$ libros** atrasados en **$d$ días** cada uno, aplicando el bono de descuento **una sola vez en total**, ¿qué expresión modela el pago total $P$ en pesos?',
      options: [
        { id: 'A', text: '$n(500 + 200d - 300)$' },
        { id: 'B', text: '$n(500 + 200d) - 300$' },
        { id: 'C', text: '$500n + 200d - 300$' },
        { id: 'D', text: '$700nd - 300$' }
      ],
      correct: 'B',
      hint: 'Distingue qué montos se repiten por **cada libro** ($n$) y qué monto se aplica **una sola vez** al total.',
      answer: 'B) $n(500 + 200d) - 300$',
      steps: [
        '**Paso 1: Calcular el cobro por un solo libro con $d$ días de atraso.**\nCada libro paga una multa base de \\$500 más \\$200 por cada uno de sus $d$ días:\n$$C_{\\text{1 libro}} = 500 + 200d$$',
        '**Paso 2: Multiplicar por los $n$ libros atrasados.**\n$$C_{\\text{n libros}} = n(500 + 200d) = 500n + 200nd$$',
        '**Paso 3: Aplicar el bono único de descuento.**\nComo el descuento de \\$300 se resta **una sola vez al total** (no por libro):\n$$P = n(500 + 200d) - 300$$\nLa expresión correcta es la **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Subraya palabras como «por cada», «total» o «una sola vez» para decidir qué términos quedan **dentro** y cuáles **fuera** del paréntesis.\n\n**Análisis de distractores:**\n• **Opción A ($n(500 + 200d - 300)$):** Coloca el descuento dentro del paréntesis, restando \\$300 por *cada* libro en lugar de una sola vez.\n• **Opción C ($500n + 200d - 300$):** Multiplica la base por $n$, pero olvida multiplicar los días de atraso por $n$ libros.\n• **Opción D ($700nd - 300$):** Suma incorrectamente $500 + 200d$ como si fueran términos semejantes ($700d$).'
    },
    {
      id: 'g-alg1-3',
      num: 3,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'En el siguiente diagrama de **máquina algebraica**, cada número $x$ que ingresa pasa secuencialmente por tres operaciones. Si el valor de salida es $S = 2x - 5$, ¿cuál expresión corresponde al **resultado intermedio** tras el segundo bloque cuando entra $x = -3$?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 106" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de bloques de una máquina algebraica de tres operaciones">
        <rect x="0" y="0" width="465" height="106" fill="#FFFFFF"/>
        <!-- Entrada -->
        <circle cx="32" cy="52" r="19" fill="#F3F4F6" stroke="#111111" stroke-width="1.3"/>
        <text x="32" y="57" font-family="Newsreader, Georgia, serif" font-size="14" font-weight="700" font-style="italic" fill="#111111" text-anchor="middle">x</text>
        <text x="32" y="88" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#333333" text-anchor="middle">Entrada</text>
        <!-- Flecha 1 -->
        <line x1="51" y1="52" x2="77" y2="52" stroke="#111111" stroke-width="1.3"/>
        <polygon points="75,48 75,56 82,52" fill="#111111"/>
        <!-- Bloque 1 -->
        <rect x="82" y="30" width="82" height="44" rx="6" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.4"/>
        <text x="123" y="49" font-family="IBM Plex Sans, sans-serif" font-size="8.5" font-weight="700" fill="#1E4E79" text-anchor="middle">Bloque 1</text>
        <text x="123" y="64" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#111111" text-anchor="middle">Restar 1</text>
        <!-- Flecha 2 -->
        <line x1="164" y1="52" x2="190" y2="52" stroke="#111111" stroke-width="1.3"/>
        <polygon points="188,48 188,56 195,52" fill="#111111"/>
        <!-- Bloque 2 -->
        <rect x="195" y="30" width="88" height="44" rx="6" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.4"/>
        <text x="239" y="49" font-family="IBM Plex Sans, sans-serif" font-size="8.5" font-weight="700" fill="#1B6B4A" text-anchor="middle">Bloque 2</text>
        <text x="239" y="64" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#111111" text-anchor="middle">Mult. por 2</text>
        <!-- Flecha 3 -->
        <line x1="283" y1="52" x2="309" y2="52" stroke="#111111" stroke-width="1.3"/>
        <polygon points="307,48 307,56 314,52" fill="#111111"/>
        <!-- Bloque 3 -->
        <rect x="314" y="30" width="82" height="44" rx="6" fill="#FCECEC" stroke="#A61C1C" stroke-width="1.4"/>
        <text x="355" y="49" font-family="IBM Plex Sans, sans-serif" font-size="8.5" font-weight="700" fill="#A61C1C" text-anchor="middle">Bloque 3</text>
        <text x="355" y="64" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#111111" text-anchor="middle">Restar 3</text>
        <!-- Flecha 4 -->
        <line x1="396" y1="52" x2="416" y2="52" stroke="#111111" stroke-width="1.3"/>
        <polygon points="414,48 414,56 421,52" fill="#111111"/>
        <!-- Salida -->
        <circle cx="438" cy="52" r="19" fill="#111111"/>
        <text x="438" y="57" font-family="Newsreader, Georgia, serif" font-size="14" font-weight="700" font-style="italic" fill="#FFFFFF" text-anchor="middle">S</text>
        <text x="438" y="88" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#333333" text-anchor="middle">2x − 5</text>
        <!-- Marca pregunta -->
        <text x="296" y="23" font-family="IBM Plex Sans, sans-serif" font-size="8.5" font-weight="700" fill="#A61C1C" text-anchor="middle">¿valor aquí?</text>
        <line x1="296" y1="27" x2="296" y2="48" stroke="#A61C1C" stroke-width="1" stroke-dasharray="2,2"/>
      </svg>`,
      options: [
        { id: 'A', text: '$-11$' },
        { id: 'B', text: '$-8$' },
        { id: 'C', text: '$-7$' },
        { id: 'D', text: '$-4$' }
      ],
      correct: 'B',
      hint: 'Aplica paso a paso Bloque 1 y Bloque 2 sobre $x = -3$, y comprueba que al aplicar el Bloque 3 obtienes $2(-3) - 5 = -11$.',
      answer: 'B) $-8$',
      steps: [
        '**Paso 1: Obtener la expresión algebraica tras cada bloque.**\n• Tras Bloque 1 (restar $1$): $x - 1$.\n• Tras Bloque 2 (multiplicar por $2$): $2(x - 1) = 2x - 2$.\n• Tras Bloque 3 (restar $3$): $(2x - 2) - 3 = 2x - 5$ (coincide con $S$).',
        '**Paso 2: Evaluar el resultado intermedio en $x = -3$.**\n$$2(x - 1) = 2((-3) - 1) = 2(-4) = -8$$',
        '**Paso 3: Verificar con la salida final.**\nAl pasar $-8$ por el Bloque 3 se obtiene $-8 - 3 = -11$, que coincide exactamente con $S(-3) = 2(-3) - 5 = -11$. La respuesta correcta es **$-8$** (Alternativa B).'
      ],
      demreTip: '**Estrategia DEMRE:** En diagramas de flujo algebraicos, puedes avanzar **desde la entrada** o retroceder **desde la salida** ($S + 3$) para comprobar tu resultado en dos segundos.\n\n**Análisis de distractores:**\n• **Opción A ($-11$):** Corresponde al valor **final** $S$ (tras el Bloque 3), no al valor intermedio pedido.\n• **Opción C ($-7$):** Surge de evaluar $2x - 1 = 2(-3) - 1 = -7$, olvidando multiplicar el $-1$ por $2$.\n• **Opción D ($-4$):** Es solo el valor tras el **Bloque 1** ($-3 - 1 = -4$), sin aplicar el Bloque 2.'
    },
    {
      id: 'g-alg1-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para reducir la expresión $A = 3x^2 - 2(x - 4) - (x + 2)(x - 3)$, un estudiante realiza los siguientes pasos, cometiendo un error:\n• **Paso 1:** distribuye $-2$ y desarrolla $(x+2)(x-3)$, escribiendo $A = 3x^2 - 2x + 8 - (x^2 - x - 6)$.\n• **Paso 2:** suprime el paréntesis precedido por menos, obteniendo $A = 3x^2 - 2x + 8 - x^2 + x - 6$.\n• **Paso 3:** agrupa términos semejantes: $A = (3x^2 - x^2) + (-2x + x) + (8 - 6)$.\n• **Paso 4:** reduce y obtiene $A = 2x^2 - x + 2$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'B',
      hint: 'Revisa cada signo al eliminar el paréntesis $-(x^2 - x - 6)$, especialmente el último término.',
      answer: 'B) En el Paso 2',
      steps: [
        '**Paso 1: Auditar el Paso 1.**\n• $-2(x - 4) = -2x + 8$. ✓\n• $(x + 2)(x - 3) = x^2 - 3x + 2x - 6 = x^2 - x - 6$, conservado dentro de paréntesis tras el signo menos. ✓\nEl **Paso 1 es correcto**.',
        '**Paso 2: Auditar el Paso 2 (aquí está el primer error).**\nAl distribuir el signo menos sobre $-(x^2 - x - 6)$, los tres términos deben cambiar de signo:\n$$-(x^2 - x - 6) = -x^2 + x + 6$$\nEl estudiante dejó el término constante como **$-6$** en vez de **$+6$**. El primer error está **en el Paso 2** (Alternativa B).',
        '**Paso 3: Obtener la expresión reducida correcta.**\n$$A = 3x^2 - 2x + 8 - x^2 + x + 6 = 2x^2 - x + 14$$'
      ],
      demreTip: '**Estrategia DEMRE:** En ítems de *Argumentar* «¿en qué paso cometió el primer error?», el fallo favorito del DEMRE en álgebra es **no cambiar el signo del último término** dentro de un paréntesis precedido por $-$.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Suele marcarse al dudar de $-2(-4) = +8$ o de $-3x + 2x = -x$, pero ambos signos son correctos.\n• **Opción C (Paso 3):** A partir de lo escrito en el Paso 2, la agrupación de términos semejantes es coherente.\n• **Opción D (Paso 4):** La reducción de $3 - 1 = 2$, $-2 + 1 = -1$ y $8 - 6 = 2$ está bien ejecutada respecto al Paso 3 erróneo.'
    },
    {
      id: 'g-alg1-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'A una lámina cuadrada de lado $(x + 5)\\text{ cm}$ se le recorta un rectángulo de esquina, obteniéndose la figura en forma de «L» mostrada. Si todas las esquinas son ángulos rectos, ¿cuál es el **perímetro** de la figura resultante?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figura en forma de L obtenida al recortar una esquina de un cuadrado">
        <rect x="0" y="0" width="215" height="190" fill="#FFFFFF"/>
        <g transform="translate(46, 30)">
          <!-- Contorno recortado fantasma -->
          <rect x="78" y="0" width="54" height="50" fill="#FCECEC" fill-opacity="0.45" stroke="#A61C1C" stroke-width="1" stroke-dasharray="3,3"/>
          <!-- Figura L -->
          <polygon points="0,0 78,0 78,50 132,50 132,126 0,126" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.8"/>
          <polyline points="0,116 10,116 10,126" fill="none" stroke="#1E4E79" stroke-width="1"/>
          <g font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#111111" text-anchor="middle">
            <text x="39" y="-8">x + 2</text>
            <text x="105" y="42" fill="#A61C1C">3</text>
            <text x="139" y="92" text-anchor="start">x + 1</text>
            <text x="66" y="142">x + 5</text>
            <text x="-8" y="67" text-anchor="end">x + 5</text>
            <text x="72" y="29" text-anchor="end" fill="#A61C1C">4</text>
          </g>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$4x + 13$' },
        { id: 'B', text: '$4x + 20$' },
        { id: 'C', text: '$4x + 27$' },
        { id: 'D', text: '$x^2 + 10x + 13$' }
      ],
      correct: 'B',
      hint: 'Desplaza mentalmente los dos bordes internos ($3$ y $4$) hacia las líneas punteadas exteriores.',
      answer: 'B) $4x + 20$',
      steps: [
        '**Paso 1: Usar el método de proyección de bordes en figuras en «L».**\nLos dos tramos recortados (horizontal de $3\\text{ cm}$ y vertical de $4\\text{ cm}$) se proyectan exactamente sobre el borde punteado de la esquina superior derecha.',
        '**Paso 2: Sumar los seis lados directamente para verificar.**\n$$P = (x + 5) + (x + 5) + (x + 2) + 4 + 3 + (x + 1)$$\nAgrupando términos semejantes:\n$$P = (x + x + x + x) + (5 + 5 + 2 + 4 + 3 + 1) = 4x + 20\\text{ cm}$$',
        '**Paso 3: Contrastar con el perímetro del cuadrado completo.**\n$$4(x + 5) = 4x + 20\\text{ cm}$$\nCoinciden exactamente: recortar una esquina rectangular **conserva el perímetro**. La respuesta es la **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Al recortar un rectángulo en la **esquina** de un rectángulo o cuadrado, el perímetro **no cambia** porque los dos bordes que se pierden tienen la misma suma que los dos bordes nuevos.\n\n**Análisis de distractores:**\n• **Opción A ($4x + 13$):** Resta erróneamente los lados del recorte ($3 + 4 = 7$) al perímetro total ($4x + 20 - 7 = 4x + 13$), confundiendo perímetro con área.\n• **Opción C ($4x + 27$):** Suma los bordes nuevos ($3 + 4 = 7$) **además** del perímetro completo del cuadrado ($4x + 20 + 7$).\n• **Opción D ($x^2 + 10x + 13$):** Calcula el **área** restante ($(x+5)^2 - 12$) en lugar del perímetro.'
    },
    {
      id: 'g-alg1-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'En un laboratorio de química se utiliza la siguiente fórmula para convertir una lectura $T$ (en grados Fahrenheit) a grados Celsius $C$, y luego a Kelvin $K$:\n$$C = \\dfrac{5}{9}(T - 32), \\qquad K = C + 273$$\n¿Cuál es la expresión que permite calcular $K$ directamente en función de $T$?',
      options: [
        { id: 'A', text: '$K = \\dfrac{5T + 2.297}{9}$' },
        { id: 'B', text: '$K = \\dfrac{5T + 241}{9}$' },
        { id: 'C', text: '$K = \\dfrac{5(T + 241)}{9}$' },
        { id: 'D', text: '$K = \\dfrac{5T - 160 + 273}{9}$' }
      ],
      correct: 'A',
      hint: 'Sustituye $C$ en la segunda fórmula y lleva todo a denominador común $9$ (calcula $9 \\cdot 273$).',
      answer: 'A) $K = \\dfrac{5T + 2.297}{9}$',
      steps: [
        '**Paso 1: Sustituir la expresión de $C$ dentro de la ecuación de $K$.**\n$$K = \\dfrac{5}{9}(T - 32) + 273$$',
        '**Paso 2: Distribuir $\\frac{5}{9}$ y escribir $273$ con denominador $9$.**\n$$K = \\dfrac{5T - 160}{9} + \\dfrac{273 \\cdot 9}{9}$$\nCalculamos $273 \\cdot 9 = 273 \\cdot (10 - 1) = 2.730 - 273 = 2.457$.',
        '**Paso 3: Reunir en una sola fracción y reducir el numerador.**\n$$K = \\dfrac{5T - 160 + 2.457}{9} = \\dfrac{5T + 2.297}{9}$$',
        '**Paso 4: Verificar con $T = 32^\\circ\\text{F}$ ($0^\\circ\\text{C} = 273\\text{ K}$).**\n$$K = \\dfrac{5(32) + 2.297}{9} = \\dfrac{160 + 2.297}{9} = \\dfrac{2.457}{9} = 273\\text{ K} \\quad \\checkmark$$\nLa respuesta correcta es la **Alternativa A**.'
      ],
      demreTip: '**Estrategia DEMRE:** Al sustituir una fórmula dentro de otra, prueba siempre un **valor físico conocido** ($T = 32 \\Rightarrow C = 0 \\Rightarrow K = 273$) en las 4 alternativas para confirmar tu álgebra sin margen de error.\n\n**Análisis de distractores:**\n• **Opción B ($\\frac{5T + 241}{9}$):** Error frecuente de sumar $-32 + 273 = 241$ dentro del numerador sin multiplicar $273$ por $9$ ni $-32$ por $5$.\n• **Opción C ($\\frac{5(T + 241)}{9}$):** Introduce $273$ dentro del paréntesis de $T - 32$, multiplicándolo erróneamente por $\\frac{5}{9}$.\n• **Opción D ($\\frac{5T - 160 + 273}{9}$):** Deja $273$ sobre el denominador $9$ sin haberlo amplificado por $9$.'
    },
    {
      id: 'g-alg1-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Para $x \\neq 0$ e $y \\neq 0$, ¿cuál de las siguientes expresiones es **siempre equivalente** a:\n$$\\dfrac{12x^3y^2 - 18x^2y^3 + 6x^2y^2}{6x^2y^2}$$',
      options: [
        { id: 'A', text: '$2x - 3y$' },
        { id: 'B', text: '$2x - 3y + 1$' },
        { id: 'C', text: '$2xy - 3xy + 1$' },
        { id: 'D', text: '$6x - 12y + 1$' }
      ],
      correct: 'B',
      hint: 'Separa la fracción en tres cocientes y recuerda que cualquier expresión no nula dividida por sí misma vale **$1$**, no $0$.',
      answer: 'B) $2x - 3y + 1$',
      steps: [
        '**Paso 1: Separar el numerador término a término sobre el monomio $6x^2y^2$.**\n$$\\dfrac{12x^3y^2}{6x^2y^2} - \\dfrac{18x^2y^3}{6x^2y^2} + \\dfrac{6x^2y^2}{6x^2y^2}$$',
        '**Paso 2: Simplificar cada fracción aplicando leyes de exponentes.**\n• Primera fracción: $\\dfrac{12}{6} x^{3-2} y^{2-2} = 2x^1 y^0 = 2x$.\n• Segunda fracción: $-\\dfrac{18}{6} x^{2-2} y^{3-2} = -3x^0 y^1 = -3y$.\n• Tercera fracción: $\\dfrac{6x^2y^2}{6x^2y^2} = 1$ (ya que $x \\neq 0$ e $y \\neq 0$).',
        '**Paso 3: Reunir los tres términos simplificados.**\n$$2x - 3y + 1$$\nLa respuesta correcta es la **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Al dividir un polinomio por un monomio, el resultado **siempre** conserva la misma cantidad de términos que el numerador original. Si desaparece el último término, olvidaste el $+1$.\n\n**Análisis de distractores:**\n• **Opción A ($2x - 3y$):** Es la trampa clásica: al «tachar» $6x^2y^2$ arriba y abajo, cree que queda $0$ en vez de $+1$.\n• **Opción C ($2xy - 3xy + 1$):** Resta mal los exponentes dejando $xy$ en lugar de cancelar las potencias iguales.\n• **Opción D ($6x - 12y + 1$):** Resta los coeficientes ($12 - 6 = 6$ y $18 - 6 = 12$) en lugar de dividirlos por $6$.'
    },
    {
      id: 'g-alg1-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Representar',
      statement: 'Observa la siguiente secuencia de diseños construidos con palitos de fósforo de igual longitud. Si la secuencia mantiene el mismo patrón de construcción, ¿cuántos palitos se necesitarán para armar la **Figura $n$**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Secuencia de cuadrados unidos con fósforos: Figura 1, Figura 2 y Figura 3">
        <rect x="0" y="0" width="470" height="112" fill="#FFFFFF"/>
        <!-- Fig 1: 1 cuadrado (4 palitos) -->
        <g transform="translate(36, 28)">
          <line x1="0" y1="0" x2="36" y2="0" stroke="#1E4E79" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="0" y1="36" x2="36" y2="36" stroke="#1E4E79" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="0" y1="0" x2="0" y2="36" stroke="#1E4E79" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="36" y1="0" x2="36" y2="36" stroke="#1E4E79" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="2.6" fill="#A61C1C"/><circle cx="36" cy="0" r="2.6" fill="#A61C1C"/>
          <circle cx="0" cy="36" r="2.6" fill="#A61C1C"/><circle cx="36" cy="36" r="2.6" fill="#A61C1C"/>
          <text x="18" y="58" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">Figura 1</text>
          <text x="18" y="71" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="#333333" text-anchor="middle">(4 palitos)</text>
        </g>
        <!-- Fig 2: 2 cuadrados (7 palitos) -->
        <g transform="translate(142, 28)">
          <line x1="0" y1="0" x2="36" y2="0" stroke="#1E4E79" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="36" y1="0" x2="72" y2="0" stroke="#1B6B4A" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="0" y1="36" x2="36" y2="36" stroke="#1E4E79" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="36" y1="36" x2="72" y2="36" stroke="#1B6B4A" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="0" y1="0" x2="0" y2="36" stroke="#1E4E79" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="36" y1="0" x2="36" y2="36" stroke="#1E4E79" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="72" y1="0" x2="72" y2="36" stroke="#1B6B4A" stroke-width="2.6" stroke-linecap="round"/>
          <g fill="#A61C1C"><circle cx="0" cy="0" r="2.6"/><circle cx="36" cy="0" r="2.6"/><circle cx="72" cy="0" r="2.6"/><circle cx="0" cy="36" r="2.6"/><circle cx="36" cy="36" r="2.6"/><circle cx="72" cy="36" r="2.6"/></g>
          <text x="36" y="58" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">Figura 2</text>
          <text x="36" y="71" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="#333333" text-anchor="middle">(7 palitos)</text>
        </g>
        <!-- Fig 3: 3 cuadrados (10 palitos) -->
        <g transform="translate(284, 28)">
          <line x1="0" y1="0" x2="36" y2="0" stroke="#1E4E79" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="36" y1="0" x2="72" y2="0" stroke="#1B6B4A" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="72" y1="0" x2="108" y2="0" stroke="#1B6B4A" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="0" y1="36" x2="36" y2="36" stroke="#1E4E79" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="36" y1="36" x2="72" y2="36" stroke="#1B6B4A" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="72" y1="36" x2="108" y2="36" stroke="#1B6B4A" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="0" y1="0" x2="0" y2="36" stroke="#1E4E79" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="36" y1="0" x2="36" y2="36" stroke="#1E4E79" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="72" y1="0" x2="72" y2="36" stroke="#1B6B4A" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="108" y1="0" x2="108" y2="36" stroke="#1B6B4A" stroke-width="2.6" stroke-linecap="round"/>
          <g fill="#A61C1C"><circle cx="0" cy="0" r="2.6"/><circle cx="36" cy="0" r="2.6"/><circle cx="72" cy="0" r="2.6"/><circle cx="108" cy="0" r="2.6"/><circle cx="0" cy="36" r="2.6"/><circle cx="36" cy="36" r="2.6"/><circle cx="72" cy="36" r="2.6"/><circle cx="108" cy="36" r="2.6"/></g>
          <text x="54" y="58" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">Figura 3</text>
          <text x="54" y="71" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="#333333" text-anchor="middle">(10 palitos)</text>
        </g>
        <text x="434" y="51" font-family="IBM Plex Sans, sans-serif" font-size="18" font-weight="700" fill="#111111" text-anchor="middle">···</text>
      </svg>`,
      options: [
        { id: 'A', text: '$4n$' },
        { id: 'B', text: '$3n + 1$' },
        { id: 'C', text: '$3n + 4$' },
        { id: 'D', text: '$4n - 1$' }
      ],
      correct: 'B',
      hint: 'Observa que el primer palito vertical cierra el lado izquierdo y por cada cuadrado se agregan exactamente **$3$ palitos** (en forma de «⊐»).',
      answer: 'B) $3n + 1$',
      steps: [
        '**Paso 1: Identificar el término inicial y el incremento constante.**\n• Figura 1: $4$ palitos.\n• Figura 2: $7$ palitos ($+3$).\n• Figura 3: $10$ palitos ($+3$).',
        '**Paso 2: Plantear la expresión general y reducirla.**\nPartimos de los $4$ palitos de la Figura 1 y agregamos $3$ palitos por cada uno de los $(n - 1)$ cuadrados adicionales:\n$$P(n) = 4 + 3(n - 1) = 4 + 3n - 3 = 3n + 1$$',
        '**Paso 3: Verificar con las tres figuras del dibujo.**\n$P(1) = 4$, $P(2) = 7$, $P(3) = 10$. ✓\n(Equivale a $1$ palito vertical izquierdo más $n$ bloques «⊐» de $3$ palitos.) Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En secuencias con crecimiento constante $d$, la fórmula siempre tiene la forma $d \\cdot n + c$. Halla $c$ evaluando en $n = 1$ (o imaginando la «Figura $0$»). \n\n**Análisis de distractores:**\n• **Opción A ($4n$):** Supone erróneamente que cada cuadrado nuevo requiere $4$ palitos sin compartir el lado vertical común ($P(2) = 8 \\neq 7$).\n• **Opción C ($3n + 4$):** Suma los $4$ palitos iniciales pero multiplica $3$ por $n$ en vez de $(n - 1)$, dando $P(1) = 7$.\n• **Opción D ($4n - 1$):** Funciona por coincidencia en $n = 2$ ($7$), pero falla en $n = 1$ ($3 \\neq 4$) y $n = 3$ ($11 \\neq 10$).'
    },
    {
      id: 'g-alg1-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Considere la expresión algebraica $E(x) = \\dfrac{2x + 6}{2} - (x - 1)$, definida para todo número real $x$. ¿Cuál de las siguientes afirmaciones es **siempre verdadera** respecto de $E(x)$?',
      options: [
        { id: 'A', text: 'Depende linealmente de $x$ y crece cuando $x$ aumenta.' },
        { id: 'B', text: 'Es igual a $4$ para todo número real $x$.' },
        { id: 'C', text: 'Es igual a $2$ para todo número real $x$.' },
        { id: 'D', text: 'Se anula exactamente cuando $x = -4$.' }
      ],
      correct: 'B',
      hint: 'Reduce primero la fracción $\\frac{2x + 6}{2}$ dividiendo **ambos** términos del numerador por $2$, y luego distribuye el signo menos.',
      answer: 'B) Es igual a $4$ para todo número real $x$.',
      steps: [
        '**Paso 1: Simplificar correctamente la fracción.**\nDividimos cada término del numerador por el denominador $2$:\n$$\\dfrac{2x + 6}{2} = \\dfrac{2x}{2} + \\dfrac{6}{2} = x + 3$$',
        '**Paso 2: Sustituir y eliminar el paréntesis con signo negativo.**\n$$E(x) = (x + 3) - (x - 1) = x + 3 - x + 1$$',
        '**Paso 3: Reducir términos semejantes.**\n$$E(x) = (x - x) + (3 + 1) = 0 + 4 = 4$$\nLa variable $x$ se cancela completamente: $E(x)$ es una **constante igual a $4$** para todo $x \\in \\mathbb{R}$.',
        '**Paso 4: Confirmar con dos valores de prueba.**\n• $x = 0$: $\\frac{6}{2} - (-1) = 3 + 1 = 4$.\n• $x = 10$: $\\frac{26}{2} - 9 = 13 - 9 = 4$. ✓\nAlternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Las preguntas que esconden una **invariante constante** (donde $x$ se cancela) evalúan rigor en simplificación y signos. Pruébala siempre con $x = 0$ y $x = 10$ si dudas.\n\n**Análisis de distractores:**\n• **Opción A (depende linealmente de $x$):** Ocurre si se simplifica mal $\\frac{2x + 6}{2}$ como $2x + 3$, obteniendo $x + 4$.\n• **Opción C (igual a $2$):** Proviene de no cambiar el signo del $-1$ al quitar el paréntesis: $(x + 3) - x - 1 = 2$.\n• **Opción D (se anula en $x = -4$):** Consecuencia del mismo error de la Opción A ($x + 4 = 0 \\iff x = -4$).'
    },
    {
      id: 'g-alg1-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'A una fotografía rectangular de dimensiones $(a + 4)\\text{ cm}$ por $(a - 2)\\text{ cm}$ (con $a > 2$) se le coloca un marco de madera de ancho uniforme $2\\text{ cm}$ por los cuatro costados, tal como muestra la figura. ¿Cuál es el **área exclusiva del marco** (región sombreada) en función de $a$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fotografía rectangular con marco de ancho uniforme de 2 cm">
        <rect x="0" y="0" width="218" height="176" fill="#FFFFFF"/>
        <g transform="translate(26, 26)">
          <!-- Marco exterior -->
          <rect x="0" y="0" width="166" height="118" fill="#D1D5DB" stroke="#111111" stroke-width="1.5"/>
          <!-- Foto interior -->
          <rect x="24" y="24" width="118" height="70" fill="#FFFFFF" stroke="#1E4E79" stroke-width="1.4"/>
          <text x="83" y="55" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#1E4E79" text-anchor="middle">Fotografía</text>
          <text x="83" y="69" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="#111111" text-anchor="middle">(a+4) × (a−2)</text>
          <!-- Anchos de 2 cm -->
          <g stroke="#A61C1C" stroke-width="1.2">
            <line x1="0" y1="59" x2="24" y2="59"/>
            <line x1="142" y1="59" x2="166" y2="59"/>
            <line x1="83" y1="0" x2="83" y2="24"/>
            <line x1="83" y1="94" x2="83" y2="118"/>
          </g>
          <g font-family="IBM Plex Mono, monospace" font-size="8.2" font-weight="700" fill="#A61C1C" text-anchor="middle">
            <text x="12" y="54">2</text><text x="154" y="54">2</text>
            <text x="93" y="15" text-anchor="start">2</text><text x="93" y="110" text-anchor="start">2</text>
          </g>
          <text x="83" y="136" font-family="IBM Plex Sans, sans-serif" font-size="8.5" fill="#111111" text-anchor="middle">Borde uniforme de 2 cm por lado</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$8a + 24$' },
        { id: 'B', text: '$16a + 32$' },
        { id: 'C', text: '$4a + 8$' },
        { id: 'D', text: '$8a + 20$' }
      ],
      correct: 'A',
      hint: 'El marco agrega **$2\\text{ cm}$ a la izquierda y $2\\text{ cm}$ a la derecha** ($+4\\text{ cm}$ en total a cada dimensión).',
      answer: 'A) $8a + 24$',
      steps: [
        '**Paso 1: Determinar las dimensiones exteriores (foto + marco).**\nAl agregar $2\\text{ cm}$ en **ambos extremos** de cada dimensión, sumamos $2 + 2 = 4\\text{ cm}$ al largo y al ancho:\n• Largo exterior: $(a + 4) + 4 = a + 8$.\n• Ancho exterior: $(a - 2) + 4 = a + 2$.',
        '**Paso 2: Calcular el área total exterior y el área interior.**\n$$A_{\\text{ext}} = (a + 8)(a + 2) = a^2 + 10a + 16$$\n$$A_{\\text{foto}} = (a + 4)(a - 2) = a^2 + 2a - 8$$',
        '**Paso 3: Restar ambas áreas cuidando el signo menos.**\n$$A_{\\text{marco}} = (a^2 + 10a + 16) - (a^2 + 2a - 8) = a^2 + 10a + 16 - a^2 - 2a + 8 = 8a + 24\\text{ cm}^2$$',
        '**Paso 4: Verificar con $a = 6$ (foto $10 \\times 4$, exterior $14 \\times 8$).**\nÁrea marco $= 112 - 40 = 72$. Fórmula: $8(6) + 24 = 72$. ✓ Alternativa **A**.'
      ],
      demreTip: '**Estrategia DEMRE:** En problemas de marcos o caminos que rodean un rectángulo, el error más común es sumar $e$ en lugar de **$2e$** a cada dimensión. Anota siempre $+2e$ arriba y al costado.\n\n**Análisis de distractores:**\n• **Opción B ($16a + 32$):** Resulta de sumar $4$ por cada costado ($+8$ total a cada lado): $(a+12)(a+6) - (a+4)(a-2) = 16a + 80$, o duplicar erróneamente la respuesta.\n• **Opción C ($4a + 8$):** Error clásico de sumar solo $2\\text{ cm}$ (no $4\\text{ cm}$) a cada dimensión: $(a+6)(a) - (a+4)(a-2) = 4a + 8$.\n• **Opción D ($8a + 20$):** Proviene de confundir el signo del término $-8$ o contar una esquina de menos ($4$ esquinas valen $16$).'
    },
    {
      id: 'g-alg1-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Una empresa ofrece dos planes de internet móvil según los gigabytes adicionales $g$ consumidos sobre el plan base:\n\n| Plan | Cargo fijo mensual | Costo por GB adicional |\n|:---|---:|---:|\n| Plan A | \\$12.000 | \\$1.500 |\n| Plan B | \\$16.500 | \\$900 |\n\nEl siguiente esquema compara ambos cobros mensuales. Si el monto total se modela como $C_A(g)$ y $C_B(g)$ en pesos, ¿qué expresión representa el **ahorro de elegir el Plan B por sobre el Plan A** cuando el consumo adicional $g$ supera los $8\\text{ GB}$?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparación de costo mensual entre Plan A y Plan B según GB adicionales">
        <rect x="0" y="0" width="465" height="152" fill="#FFFFFF"/>
        <g transform="translate(68, 18)">
          <g stroke="#E5E7EB" stroke-width="0.9">
            <line x1="0" y1="0" x2="320" y2="0"/><line x1="0" y1="35" x2="320" y2="35"/><line x1="0" y1="70" x2="320" y2="70"/>
            <line x1="160" y1="0" x2="160" y2="105"/><line x1="320" y1="0" x2="320" y2="105"/>
          </g>
          <line x1="0" y1="105" x2="334" y2="105" stroke="#111111" stroke-width="1.3"/>
          <line x1="0" y1="105" x2="0" y2="-4" stroke="#111111" stroke-width="1.3"/>
          <!-- Plan A: (0, 12000) -> (0,63); (12, 30000) -> (320, 0) [y = 105 - (C/30000)*105] -->
          <line x1="0" y1="63" x2="320" y2="0" stroke="#A61C1C" stroke-width="2.1"/>
          <!-- Plan B: (0, 16500) -> (0, 47.25); (12, 27300) -> (320, 9.45) -->
          <line x1="0" y1="47.25" x2="320" y2="9.45" stroke="#1E4E79" stroke-width="2.1"/>
          <!-- Equilibrio g=7.5 -> x = 200, C = 23250 -> y = 23.625 -->
          <line x1="200" y1="23.6" x2="200" y2="105" stroke="#1B6B4A" stroke-width="1.1" stroke-dasharray="3,2"/>
          <circle cx="200" cy="23.6" r="4" fill="#1B6B4A"/>
          <g font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#111111" text-anchor="end">
            <text x="-7" y="4">30.000</text><text x="-7" y="39">20.000</text><text x="-7" y="74">10.000</text><text x="-7" y="108">0</text>
          </g>
          <g font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#111111" text-anchor="middle">
            <text x="0" y="119">0</text><text x="160" y="119">6</text><text x="200" y="119" font-weight="700" fill="#1B6B4A">7,5</text><text x="320" y="119">12</text>
          </g>
          <text x="160" y="131" font-family="IBM Plex Sans, sans-serif" font-size="8.8" font-weight="600" fill="#111111" text-anchor="middle">GB adicionales (g)</text>
          <text x="-48" y="54" font-family="IBM Plex Sans, sans-serif" font-size="8.8" font-weight="600" fill="#111111" transform="rotate(-90 -48 54)" text-anchor="middle">Costo (CLP)</text>
          <text x="325" y="4" font-family="IBM Plex Sans, sans-serif" font-size="8.4" font-weight="700" fill="#A61C1C">Plan A</text>
          <text x="325" y="15" font-family="IBM Plex Sans, sans-serif" font-size="8.4" font-weight="700" fill="#1E4E79">Plan B</text>
          <text x="200" y="14" font-family="IBM Plex Sans, sans-serif" font-size="7.8" font-weight="700" fill="#1B6B4A" text-anchor="middle">Igual cobro</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$4.500 - 600g$' },
        { id: 'B', text: '$600g - 4.500$' },
        { id: 'C', text: '$2.400g - 28.500$' },
        { id: 'D', text: '$600g + 4.500$' }
      ],
      correct: 'B',
      hint: 'Para $g > 8$, el Plan B es más barato que el Plan A; por lo tanto, el ahorro positivo es $C_A(g) - C_B(g)$.',
      answer: 'B) $600g - 4.500$',
      steps: [
        '**Paso 1: Escribir los modelos algebraicos de ambos planes.**\n$$C_A(g) = 12.000 + 1.500g, \\qquad C_B(g) = 16.500 + 900g$$',
        '**Paso 2: Comprobar cuál plan cobra menos cuando $g > 8$.**\nPara $g = 10$: $C_A(10) = \\$27.000$ y $C_B(10) = \\$25.500$. El Plan B es más económico en \\$1.500.',
        '**Paso 3: Plantear el ahorro como $C_A(g) - C_B(g)$.**\n$$\\text{Ahorro} = (12.000 + 1.500g) - (16.500 + 900g)$$\n$$= 12.000 + 1.500g - 16.500 - 900g = 600g - 4.500$$',
        '**Paso 4: Verificar con $g = 10$.**\n$600(10) - 4.500 = 6.000 - 4.500 = 1.500$ pesos. ✓ (Y el punto de equilibrio es $600g = 4.500 \\implies g = 7,5\\text{ GB}$.) Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En preguntas de «ahorro de elegir B sobre A», resta **lo que pagabas antes (A) menos lo que pagas ahora (B)**. Comprueba con un valor del intervalo dado ($g = 10$): el ahorro debe dar **positivo**.\n\n**Análisis de distractores:**\n• **Opción A ($4.500 - 600g$):** Invierte la resta ($C_B - C_A$), entregando un número **negativo** cuando $g > 8$ ($-1.500$ para $g = 10$).\n• **Opción C ($2.400g - 28.500$):** Suma los costos variables ($1.500 + 900 = 2.400$) y los cargos fijos ($12.000 + 16.500 = 28.500$) en lugar de restarlos.\n• **Opción D ($600g + 4.500$):** Resta bien el costo por GB, pero suma la diferencia de cargos fijos ($16.500 - 12.000$) con signo positivo.'
    },
    {
      id: 'g-alg1-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'En el producto de polinomios $(2x^2 + kx - 3)(x - 4)$, el coeficiente del término de **primer grado** (el que acompaña a $x$) es igual a $-27$. ¿Cuál es el valor del número real $k$?',
      options: [
        { id: 'A', text: '$k = -6$' },
        { id: 'B', text: '$k = 6$' },
        { id: 'C', text: '$k = 7,5$' },
        { id: 'D', text: '$k = -7,5$' }
      ],
      correct: 'B',
      hint: 'No desarrolles los $6$ productos: selecciona solo los pares de términos que al multiplicarse entregan grado $1$ ($x^1$).',
      answer: 'B) $k = 6$',
      steps: [
        '**Paso 1: Identificar únicamente los productos que generan el término en $x$.**\nEn $(2x^2 + kx - 3)(x - 4)$ hay dos combinaciones que producen grado $1$:\n• $(kx) \\cdot (-4) = -4kx$\n• $(-3) \\cdot (x) = -3x$',
        '**Paso 2: Sumar ambos términos para obtener el coeficiente de $x$.**\n$$-4kx - 3x = (-4k - 3)x$$\nPor lo tanto, el coeficiente de $x$ es $-4k - 3$.',
        '**Paso 3: Igualar a $-27$ y despejar $k$.**\n$$-4k - 3 = -27 \\implies -4k = -24 \\implies k = \\dfrac{-24}{-4} = 6$$',
        '**Paso 4: Verificar expandiendo con $k = 6$.**\n$(2x^2 + 6x - 3)(x - 4) = 2x^3 - 8x^2 + 6x^2 - 24x - 3x + 12 = 2x^3 - 2x^2 - 27x + 12$. El coeficiente de $x$ es exactamente $-27$. ✓ Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En preguntas de «coeficiente desconocido» dentro de un producto de polinomios, aísla **solo los pares que suman el grado pedido**. Ahorra más de un minuto frente a desarrollar toda la expresión.\n\n**Análisis de distractores:**\n• **Opción A ($k = -6$):** Error de signo al resolver $-4k = -24$ como $k = -6$ (olvidando que negativo dividido por negativo es positivo).\n• **Opción C ($k = 7,5$):** Surge de pasar $-3$ restando en vez de sumando: $-4k = -30 \\implies k = 7,5$.\n• **Opción D ($k = -7,5$):** Combina ambos errores (pasa $-3$ como $-3$ y pierde el signo al dividir por $-4$).'
    }
  ]
};

export default OPERATORIA_CHAPTER;
