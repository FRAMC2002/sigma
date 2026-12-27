/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo II: Álgebra y Funciones
 * Capítulo 02: Productos Notables y Factorización
 */

const CUADRADO_BINOMIO_SVG = `
<svg viewBox="0 0 760 228" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Demostración geométrica del cuadrado de un binomio (a + b)² = a² + 2ab + b²">
  <rect x="0" y="0" width="760" height="228" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="26" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">DEMOSTRACIÓN GEOMÉTRICA · CUADRADO DE BINOMIO (a + b)²</text>

  <!-- Cuadrado de lado a+b -->
  <g transform="translate(88, 52)">
    <!-- a^2 -->
    <rect x="0" y="0" width="102" height="102" fill="#E8F2EE" stroke="#16382C" stroke-width="1.6"/>
    <text x="51" y="57" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="24" font-weight="700" fill="#16382C" font-style="italic">a²</text>
    <!-- ab (der) -->
    <rect x="102" y="0" width="48" height="102" fill="#F7F0E2" stroke="#A67C37" stroke-width="1.6"/>
    <text x="126" y="56" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="19" font-weight="700" fill="#8C6528" font-style="italic">ab</text>
    <!-- ab (abajo) -->
    <rect x="0" y="102" width="102" height="48" fill="#F7F0E2" stroke="#A67C37" stroke-width="1.6"/>
    <text x="51" y="131" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="19" font-weight="700" fill="#8C6528" font-style="italic">ab</text>
    <!-- b^2 -->
    <rect x="102" y="102" width="48" height="48" fill="#F7E9EC" stroke="#7D2638" stroke-width="1.6"/>
    <text x="126" y="131" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="19" font-weight="700" fill="#7D2638" font-style="italic">b²</text>

    <!-- Etiquetas -->
    <text x="51" y="-9" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="15" font-weight="700" fill="#16382C" font-style="italic">a</text>
    <text x="126" y="-9" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="15" font-weight="700" fill="#7D2638" font-style="italic">b</text>
    <text x="-13" y="55" text-anchor="end" font-family="Newsreader, Georgia, serif" font-size="15" font-weight="700" fill="#16382C" font-style="italic">a</text>
    <text x="-13" y="131" text-anchor="end" font-family="Newsreader, Georgia, serif" font-size="15" font-weight="700" fill="#7D2638" font-style="italic">b</text>
    <text x="75" y="168" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#1C1917">Lado total = a + b</text>
  </g>

  <text x="292" y="134" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="30" font-weight="700" fill="#16382C">=</text>

  <!-- Panel derecho -->
  <rect x="336" y="52" width="394" height="150" rx="10" fill="#FFFFFF" stroke="#DFD5C3" stroke-width="1.4"/>
  <text x="533" y="79" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.04em">POR QUÉ NUNCA ES SOLO a² + b²</text>
  <line x1="358" y1="89" x2="708" y2="89" stroke="#DFD5C3" stroke-width="1"/>
  <text x="533" y="122" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="24" font-weight="700" fill="#1C1917">(a + b)² = a² + 2ab + b²</text>
  <text x="533" y="150" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="20" font-weight="600" fill="#7D2638">(a − b)² = a² − 2ab + b²</text>
  <text x="533" y="180" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.8" fill="#5A5347">Los dos rectángulos dorados aportan el doble término (+2ab).</text>
</svg>`;

const SUMA_DIFERENCIA_SVG = `
<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Demostración geométrica de la diferencia de cuadrados a² − b² = (a + b)(a − b)">
  <rect x="0" y="0" width="760" height="220" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="26" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">DEMOSTRACIÓN GEOMÉTRICA · DIFERENCIA DE CUADRADOS a² − b² = (a + b)(a − b)</text>

  <!-- Paso 1: a² con esquina b² recortada -->
  <g transform="translate(68, 52)">
    <rect x="0" y="0" width="136" height="136" fill="#E8F2EE" stroke="#16382C" stroke-width="1.6"/>
    <!-- Rectángulo inferior que se traslada -->
    <rect x="0" y="92" width="92" height="44" fill="#F7F0E2" stroke="#A67C37" stroke-width="1.4"/>
    <!-- Esquina recortada b² -->
    <rect x="92" y="92" width="44" height="44" fill="#F7E9EC" stroke="#7D2638" stroke-width="1.4" stroke-dasharray="4 3"/>
    <text x="114" y="119" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="16" font-weight="700" fill="#7D2638" font-style="italic">b²</text>
    <text x="46" y="54" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#16382C">Parte I</text>
    <text x="46" y="119" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#8C6528">Parte II</text>
    <!-- Medidas -->
    <text x="-10" y="50" text-anchor="end" font-family="Newsreader, Georgia, serif" font-size="13" font-weight="700" fill="#16382C" font-style="italic">a−b</text>
    <text x="-10" y="118" text-anchor="end" font-family="Newsreader, Georgia, serif" font-size="13" font-weight="700" fill="#7D2638" font-style="italic">b</text>
    <text x="46" y="-8" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="13" font-weight="700" fill="#16382C" font-style="italic">a−b</text>
    <text x="114" y="-8" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="13" font-weight="700" fill="#7D2638" font-style="italic">b</text>
    <text x="68" y="155" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#1C1917">Área restante = a² − b²</text>
  </g>

  <!-- Flecha -->
  <line x1="234" y1="114" x2="296" y2="114" stroke="#16382C" stroke-width="2"/>
  <polygon points="294,108 294,120 307,114" fill="#16382C"/>
  <text x="268" y="103" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="600" fill="#16382C">Rotar y unir</text>

  <!-- Paso 2: Rectángulo (a + b) × (a − b) -->
  <g transform="translate(340, 74)">
    <rect x="0" y="0" width="136" height="92" fill="#E8F2EE" stroke="#16382C" stroke-width="1.6"/>
    <rect x="136" y="0" width="44" height="92" fill="#F7F0E2" stroke="#A67C37" stroke-width="1.6"/>
    <text x="68" y="51" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C">Parte I</text>
    <text x="158" y="51" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="700" fill="#8C6528">II</text>
    <text x="68" y="-9" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="14" font-weight="700" fill="#16382C" font-style="italic">a</text>
    <text x="158" y="-9" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="14" font-weight="700" fill="#7D2638" font-style="italic">b</text>
    <text x="-10" y="50" text-anchor="end" font-family="Newsreader, Georgia, serif" font-size="13" font-weight="700" fill="#16382C" font-style="italic">a−b</text>
    <text x="90" y="114" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C">Base = a + b · Altura = a − b</text>
  </g>

  <!-- Nota derecha -->
  <rect x="556" y="68" width="176" height="106" rx="10" fill="#FFFFFF" stroke="#DFD5C3" stroke-width="1.4"/>
  <text x="644" y="94" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="700" fill="#7D2638">EJEMPLO MENTAL PAES</text>
  <line x1="572" y1="103" x2="716" y2="103" stroke="#DFD5C3" stroke-width="1"/>
  <text x="644" y="127" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1C1917">99 · 101 = (100−1)(100+1)</text>
  <text x="644" y="149" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#16382C">= 10.000 − 1 = 9.999</text>
</svg>`;

const ARBOL_FACTORIZACION_SVG = `
<svg viewBox="0 0 760 218" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Árbol de decisión para factorizar cualquier polinomio en PAES M1">
  <rect x="0" y="0" width="760" height="218" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="26" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">ESTRATEGIA DE DECISIÓN · ¿CÓMO FACTORIZAR EN 10 SEGUNDOS?</text>

  <!-- Nodo raíz -->
  <rect x="235" y="42" width="290" height="36" rx="8" fill="#16382C"/>
  <text x="380" y="65" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#FCFBF7">1.º SIEMPRE: ¿Existe factor común (MCD)?</text>

  <!-- Conectores -->
  <line x1="380" y1="78" x2="380" y2="96" stroke="#16382C" stroke-width="1.6"/>
  <line x1="130" y1="96" x2="630" y2="96" stroke="#16382C" stroke-width="1.6"/>
  <line x1="130" y1="96" x2="130" y2="112" stroke="#16382C" stroke-width="1.6"/>
  <line x1="380" y1="96" x2="380" y2="112" stroke="#16382C" stroke-width="1.6"/>
  <line x1="630" y1="96" x2="630" y2="112" stroke="#16382C" stroke-width="1.6"/>

  <!-- Rama 2 términos -->
  <rect x="30" y="112" width="200" height="86" rx="9" fill="#FFFFFF" stroke="#7D2638" stroke-width="1.5"/>
  <text x="130" y="132" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#7D2638">2 TÉRMINOS (Binomio)</text>
  <line x1="48" y1="140" x2="212" y2="140" stroke="#DFD5C3" stroke-width="1"/>
  <text x="130" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.2" fill="#1C1917">a² − b² = (a+b)(a−b)</text>
  <text x="130" y="177" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.6" fill="#5A5347">a³ ± b³ = (a±b)(a²∓ab+b²)</text>
  <text x="130" y="191" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#7D2638">¡a² + b² NO se factoriza en ℝ!</text>

  <!-- Rama 3 términos -->
  <rect x="255" y="112" width="250" height="86" rx="9" fill="#FFFFFF" stroke="#16382C" stroke-width="1.5"/>
  <text x="380" y="132" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C">3 TÉRMINOS (Trinomio)</text>
  <line x1="273" y1="140" x2="487" y2="140" stroke="#DFD5C3" stroke-width="1"/>
  <text x="380" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.2" fill="#1C1917">TCP: a² ± 2ab + b² = (a±b)²</text>
  <text x="380" y="177" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.2" fill="#1C1917">x² + bx + c = (x+p)(x+q)</text>
  <text x="380" y="192" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.2" fill="#5A5347">con p + q = b y p · q = c</text>

  <!-- Rama 4+ términos -->
  <rect x="530" y="112" width="200" height="86" rx="9" fill="#FFFFFF" stroke="#A67C37" stroke-width="1.5"/>
  <text x="630" y="132" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#8C6528">4 TÉRMINOS</text>
  <line x1="548" y1="140" x2="712" y2="140" stroke="#DFD5C3" stroke-width="1"/>
  <text x="630" y="161" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.2" font-weight="600" fill="#1C1917">Agrupar de 2 en 2</text>
  <text x="630" y="177" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.6" fill="#5A5347">ax + ay + bx + by</text>
  <text x="630" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.6" fill="#8C6528">= (a + b)(x + y)</text>
</svg>`;

const PRODUCTOS_FACT_CHAPTER = {
  id: 'm1-alg-productos-fact',
  axisId: 'm1-algebra',
  chapterNum: '02',
  volumeTitle: 'Tomo II · Eje de Álgebra y Funciones',
  unit: 'Expresiones algebraicas',
  title: 'Productos Notables y Factorización',
  symbol: 'a²',
  subtitle: 'Cuadrado y cubo de binomio, suma por diferencia, binomios con término común, factorización completa, simplificación racional e identidades PAES.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '55–70 min',
  demreWeight: 'Alta frecuencia PAES M1 (3–5 ítems directos + clave en cuadráticas y geometría)',
  symbology: [
    { symbol: '$(a \\pm b)^2$', reading: 'Cuadrado de un binomio', meaning: 'Desarrolla a $a^2 \\pm 2ab + b^2$. El signo $\\pm$ indica que $+2ab$ va con suma y $-2ab$ con resta.' },
    { symbol: '$(a+b)(a-b)$', reading: 'Suma por su diferencia', meaning: 'Producto de binomios conjugados; siempre colapsa a una diferencia de cuadrados: $a^2 - b^2$.' },
    { symbol: '$a^2 - b^2$', reading: 'Diferencia de cuadrados', meaning: 'Resta de dos términos cuadrados perfectos; se factoriza como $(a+b)(a-b)$.' },
    { symbol: '$(x+a)(x+b)$', reading: 'Binomios con término común', meaning: 'Desarrolla a $x^2 + (a+b)x + ab$ (término común al cuadrado, suma y producto).' },
    { symbol: '$(a \\pm b)^3$', reading: 'Cubo de un binomio', meaning: 'Desarrolla a $a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$.' },
    { symbol: '$a^3 \\pm b^3$', reading: 'Suma / diferencia de cubos', meaning: 'Factorizable como $(a \\pm b)(a^2 \\mp ab + b^2)$ (signo contrario en el término central).' },
    { symbol: '$\\text{TCP}$', reading: 'Trinomio cuadrado perfecto', meaning: 'Trinomio de la forma $a^2 \\pm 2ab + b^2$ que proviene exactamente de $(a \\pm b)^2$.' },
    { symbol: '$\\text{MCD}$', reading: 'Máximo factor común', meaning: 'Mayor coeficiente divisor y potencias comunes con **menor exponente** presentes en todos los términos.' },
    { symbol: '$\\sqrt{a^2} = |a|$', reading: 'Raíz de un cuadrado', meaning: 'En geometría, si un lado mide $2a - 3b$, debe exigirse $2a > 3b$ para asegurar longitud positiva.' },
    { symbol: '$\\equiv$', reading: 'Identidad notable', meaning: 'Equivalencia válida para cualquier valor de las variables involucradas.' },
    { symbol: '$\\neq$', reading: 'Restricción del dominio', meaning: 'Al simplificar fracciones algebraicas, se descartan los valores que anulan el factor cancelado.' }
  ],
  objectives: [
    'Desarrollar e identificar de forma automática el cuadrado de binomio, suma por su diferencia, binomios con término común y cubo de binomio.',
    'Comprender geométricamente $(a+b)^2$ y $a^2 - b^2$ mediante particiones de áreas y recortes de rectángulos y cuadrados.',
    'Factorizar expresiones algebraicas aplicando la ruta jerárquica: factor común, agrupación, diferencia de cuadrados, TCP y trinomios $x^2+bx+c$ / $ax^2+bx+c$.',
    'Simplificar fracciones algebraicas mediante factorización previa, identificando correctamente las restricciones de denominador.',
    'Resolver problemas PAES con identidades derivadas como $x^2 + y^2 = (x+y)^2 - 2xy$ y $(a+b)^2 - (a-b)^2 = 4ab$.'
  ],
  sections: [
    {
      id: 'sec-2-1',
      num: '2.1',
      title: 'Cuadrado de binomio y su significado geométrico',
      summary: 'Por qué (a ± b)² tiene tres términos, variantes con coeficientes o fracciones y la demostración clásica por áreas.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Un **producto notable** es una multiplicación algebraica que aparece tan seguido en matemática que conviene reconocer su resultado al instante, sin repetir cada vez la distributividad larga. El más importante de todos en la PAES M1 es el **cuadrado de un binomio**.'
        },
        {
          type: 'definition',
          label: 'Identidad 2.1 · Cuadrado de un binomio',
          text: 'Para cualesquiera expresiones algebraicas $a$ y $b$:\n$$(a + b)^2 = a^2 + 2ab + b^2 \\qquad \\text{y} \\qquad (a - b)^2 = a^2 - 2ab + b^2$$\nLectura verbal: *«el primero al cuadrado, más (o menos) el doble del primero por el segundo, más el segundo al cuadrado»*. Observa que el último término ($+b^2$) es **siempre positivo**.'
        },
        {
          type: 'svg',
          caption: 'Figura 2.1 — Partición de un cuadrado de lado $(a + b)$ en cuatro regiones. El término $2ab$ corresponde exactamente a los dos rectángulos laterales.',
          markup: CUADRADO_BINOMIO_SVG
        },
        {
          type: 'property',
          label: 'Variantes frecuentes con signos y coeficientes',
          text: '• **Coeficientes en ambos términos:** $(3x - 2y)^2 = (3x)^2 - 2(3x)(2y) + (2y)^2 = 9x^2 - 12xy + 4y^2$.\n• **Ambos términos negativos:** $(-a - b)^2 = [-(a+b)]^2 = (a + b)^2 = a^2 + 2ab + b^2$.\n• **Signos opuestos:** $(-a + b)^2 = (b - a)^2 = a^2 - 2ab + b^2$. ¡No importa el orden dentro de un cuadrado: $(x - 5)^2 = (5 - x)^2$!\n• **Con fracciones:** $\\left(x + \\frac{1}{x}\\right)^2 = x^2 + 2 + \\frac{1}{x^2}$ (el doble producto cancela $x$ con $\\frac{1}{x}$).'
        }
      ]
    },
    {
      id: 'sec-2-2',
      num: '2.2',
      title: 'Suma por su diferencia y cálculo mental PAES',
      summary: 'Cómo se anulan los términos cruzados en (a + b)(a − b), demostración por recorte geométrico y aplicaciones numéricas.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando multiplicas dos binomios idénticos salvo por el signo central —llamados **binomios conjugados**—, los términos cruzados $+ab$ y $-ab$ se cancelan exactamente, dejando únicamente la **diferencia de sus cuadrados**.'
        },
        {
          type: 'definition',
          label: 'Identidad 2.2 · Suma por su diferencia',
          text: '$$(a + b)(a - b) = a^2 - b^2$$\n**Importante:** el orden de la resta lo fija el binomio que lleva el signo menos. Por ejemplo:\n$$(3y + 2x)(2x - 3y) = (2x + 3y)(2x - 3y) = 4x^2 - 9y^2$$',
          
        },
        {
          type: 'svg',
          caption: 'Figura 2.2 — Al recortar un cuadrado de área $b^2$ de otro de área $a^2$, la región restante puede reordenarse en un rectángulo de lados $(a + b)$ y $(a - b)$.',
          markup: SUMA_DIFERENCIA_SVG
        },
        {
          type: 'strategy',
          label: 'Estrategia PAES · Productos y potencias mentales',
          text: 'Esta identidad convierte cálculos largos en restas triviales:\n• $48 \\cdot 52 = (50 - 2)(50 + 2) = 2.500 - 4 = 2.496$.\n• $2026^2 - 2025^2 = (2026 + 2025)(2026 - 2025) = 4051 \\cdot 1 = 4051$.\n• $10,2 \\cdot 9,8 = (10 + 0,2)(10 - 0,2) = 100 - 0,04 = 99,96$.'
        }
      ]
    },
    {
      id: 'sec-2-3',
      num: '2.3',
      title: 'Binomios con término común, cubo de binomio y cubos',
      summary: 'La regla rápida de suma y producto para (x + a)(x + b) y las identidades de tercer grado más útiles.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Además del cuadrado de binomio y la suma por diferencia, en la PAES M1 aparecen constantemente productos de la forma $(x + 5)(x - 2)$, que no son ni cuadrados ni conjugados, pero comparten un **término común** $x$.'
        },
        {
          type: 'property',
          label: 'Binomios con término común',
          text: '$$(x + a)(x + b) = x^2 + (a + b)x + a \\cdot b$$\nEl coeficiente de $x$ es la **suma algebraica** $(a + b)$ y el término independiente es el **producto** $(a \\cdot b)$.\n• Ej. 1: $(x + 7)(x - 3) = x^2 + (7 - 3)x + (7)(-3) = x^2 + 4x - 21$.\n• Ej. 2: $(2x - 1)(2x + 5) = (2x)^2 + (-1 + 5)(2x) + (-1)(5) = 4x^2 + 8x - 5$.'
        },
        {
          type: 'formula',
          label: 'Cubo de binomio y suma/diferencia de cubos',
          text: '$$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3 \\qquad | \\qquad (a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$$\n$$a^3 + b^3 = (a + b)(a^2 - ab + b^2) \\qquad | \\qquad a^3 - b^3 = (a - b)(a^2 + ab + b^2)$$'
        },
        {
          type: 'table',
          caption: 'Tabla 2.1 — Comparación rápida de los 4 productos notables principales',
          headers: ['Producto notable', 'Desarrollo exacto', 'N° de términos', 'Señal distintiva'],
          rows: [
            ['$(a \\pm b)^2$', '$a^2 \\pm 2ab + b^2$', '$3$', 'Doble producto al centro'],
            ['$(a + b)(a - b)$', '$a^2 - b^2$', '$2$', 'Se cancelan los cruzados'],
            ['$(x + a)(x + b)$', '$x^2 + (a+b)x + ab$', '$3$', 'Suma al medio, producto al final'],
            ['$(a \\pm b)^3$', '$a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$', '$4$', 'Coeficientes $1, 3, 3, 1$']
          ]
        }
      ]
    },
    {
      id: 'sec-2-4',
      num: '2.4',
      title: 'Factorización por factor común y agrupación',
      summary: 'Factorizar es el camino inverso a desarrollar: siempre parte buscando el máximo factor común (MCD).',
      blocks: [
        {
          type: 'paragraph',
          text: '**Factorizar** una expresión algebraica consiste en reescribir una suma o resta como una **multiplicación de factores más simples**. Es exactamente el proceso inverso de la propiedad distributiva: en vez de abrir paréntesis, los cerramos.'
        },
        {
          type: 'definition',
          label: 'Regla 2.1 · Factor común monomio y polinomio',
          text: 'Se extrae el **MCD numérico** de todos los coeficientes y cada **variable común** elevada al **menor exponente** con que aparezca:\n$$ab + ac = a(b + c)$$\n• **Monomio:** $12x^3y^2 - 18x^2y^4 = 6x^2y^2(2x - 3y^2)$.\n• **Polinomio común:** $3x(x - 2) - 5(x - 2) = (x - 2)(3x - 5)$.\n• **Truco del signo:** $(a - b) = -(b - a)$, útil cuando los paréntesis aparecen con signos invertidos.'
        },
        {
          type: 'property',
          label: 'Factorización por agrupación (4 términos)',
          text: 'Cuando no hay un factor común en *todos* los términos, pero sí en parejas:\n$$ax + ay + bx + by = a(x + y) + b(x + y) = (x + y)(a + b)$$\n**Alerta de signo:** al agrupar dos términos con un menos delante, cambia los signos dentro del paréntesis:\n$$x^3 - 2x^2 - 3x + 6 = x^2(x - 2) - 3(x - 2) = (x - 2)(x^2 - 3)$$'
        }
      ]
    },
    {
      id: 'sec-2-5',
      num: '2.5',
      title: 'Factorización de binomios y trinomios',
      summary: 'Árbol de decisión completo para diferencia de cuadrados, trinomio cuadrado perfecto, x²+bx+c y ax²+bx+c.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Una vez extraído todo factor común posible, **cuenta cuántos términos quedaron** dentro del paréntesis: ese número te dice de inmediato qué fórmula intentar.'
        },
        {
          type: 'svg',
          caption: 'Figura 2.3 — Ruta sistemática para factorizar completamente cualquier polinomio de M1 sin olvidar factores intermedios.',
          markup: ARBOL_FACTORIZACION_SVG
        },
        {
          type: 'list',
          items: [
            '**Diferencia de cuadrados ($a^2 - b^2$):** saca la raíz de ambos términos y forma suma por diferencia: $9x^2 - 25 = (3x + 5)(3x - 5)$.',
            '**Trinomio cuadrado perfecto (TCP):** verifica que los extremos sean cuadrados ($a^2$ y $b^2$) y que el término central sea **exactamente** $\\pm 2ab$. Ej.: $4a^2 - 12ab + 9b^2 = (2a - 3b)^2$ porque $2(2a)(3b) = 12ab$.',
            '**Trinomio $x^2 + bx + c$:** busca dos enteros $p$ y $q$ tales que **$p + q = b$** y **$p \\cdot q = c$**. Ej.: $x^2 - 5x - 14 = (x - 7)(x + 2)$ pues $-7 + 2 = -5$ y $(-7)(2) = -14$.',
            '**Trinomio $ax^2 + bx + c$ ($a \\neq 1$):** multiplica $a \\cdot c$, busca dos números que sumen $b$ y multipliquen $ac$, **descompón el término central** y agrupa. Ej.: $2x^2 + 7x + 3$: $ac = 6$ ($6 + 1 = 7$) $\\Rightarrow 2x^2 + 6x + x + 3 = 2x(x+3) + 1(x+3) = (x+3)(2x+1)$.'
          ]
        }
      ]
    },
    {
      id: 'sec-2-6',
      num: '2.6',
      title: 'Simplificación racional e identidades puente PAES',
      summary: 'Reducción de fracciones algebraicas con restricciones y trucos clásicos para relacionar (x+y), xy y x²+y².',
      blocks: [
        {
          type: 'paragraph',
          text: 'Las fracciones algebraicas se simplifican en dos pasos innegociables: **(1) factorizar completamente** numerador y denominador, y **(2) cancelar solo factores idénticos**, anotando qué valores no puede tomar la variable.'
        },
        {
          type: 'formula',
          label: 'Identidades puente de alto rendimiento PAES',
          text: '$$x^2 + y^2 = (x + y)^2 - 2xy \\qquad | \\qquad x^2 + y^2 = (x - y)^2 + 2xy$$\n$$(x + y)^2 - (x - y)^2 = 4xy \\qquad | \\qquad (x + y)^2 + (x - y)^2 = 2(x^2 + y^2)$$'
        },
        {
          type: 'strategy',
          label: 'Estrategia PAES · ¿Cómo usar x² + y² y xy sin despejar x ni y?',
          text: 'Si un problema entrega las áreas de dos cuadrados ($x^2 + y^2 = 400$) y el área del rectángulo ($xy = 100$), **no intentes despejar $x$ ni $y$**: usa directamente $(x + y)^2 = (x^2 + y^2) + 2xy = 400 + 200 = 600$ (o $(x - y)^2 = 400 - 200 = 200$). Resolverás el ítem en tres líneas.'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'ex-2-1',
      code: 'Ejemplo 2.1',
      title: 'Dos caminos para $(2x - 3)^2 - (2x - 3)(2x + 3)$',
      difficulty: 'Intermedio',
      statement: 'Reduce la expresión $E = (2x - 3)^2 - (2x - 3)(2x + 3)$ utilizando dos estrategias distintas: *(a)* expandiendo productos notables, y *(b)* extrayendo factor común.',
      steps: [
        '**Paso 1: Camino A — Expandir cada producto notable.**\n• $(2x - 3)^2 = 4x^2 - 12x + 9$.\n• $(2x - 3)(2x + 3) = 4x^2 - 9$.\nRestando con paréntesis protector:\n$$E = (4x^2 - 12x + 9) - (4x^2 - 9) = 4x^2 - 12x + 9 - 4x^2 + 9 = -12x + 18$$',
        '**Paso 2: Camino B — Extraer el factor común $(2x - 3)$.**\n$$E = (2x - 3)\\big[(2x - 3) - (2x + 3)\\big]$$\nSimplificamos el corchete: $2x - 3 - 2x - 3 = -6$.\nPor lo tanto:\n$$E = (2x - 3)(-6) = -12x + 18$$',
        '**Paso 3: Comparar y comprobar.**\nAmbos métodos entregan exactamente **$-12x + 18 = 6(3 - 2x)$**. El Camino B evita desarrollar $4x^2$ y reduce casi a cero el riesgo de error de signo.'
      ],
      answer: '$E = -12x + 18 = 6(3 - 2x)$.',
      takeaway: 'Antes de expandir una resta de productos, mira si comparten un binomio común: factorizar suele ser el doble de rápido.'
    },
    {
      id: 'ex-2-2',
      code: 'Ejemplo 2.2',
      title: 'Determinar el lado y perímetro de un cuadrado desde su área',
      difficulty: 'Básico',
      statement: 'El área de una plaza cuadrada se expresa como $(9x^2 - 24x + 16)\\text{ m}^2$, donde $3x > 4$. Calcula la expresión algebraica del **lado** y del **perímetro** de la plaza.',
      steps: [
        '**Paso 1: Comprobar si el área es un trinomio cuadrado perfecto (TCP).**\n• Raíz del primer término: $\\sqrt{9x^2} = 3x$.\n• Raíz del tercer término: $\\sqrt{16} = 4$.\n• Verificar el doble producto: $2 \\cdot (3x) \\cdot 4 = 24x$ (coincide con el término central $-24x$). ✓',
        '**Paso 2: Factorizar el área como cuadrado de binomio.**\n$$A = (3x - 4)^2\\text{ m}^2$$',
        '**Paso 3: Obtener el lado positivo y el perímetro.**\nComo el enunciado garantiza $3x > 4$, entonces $3x - 4 > 0$:\n$$L = 3x - 4\\text{ m} \\implies P = 4(3x - 4) = 12x - 16\\text{ m}$$'
      ],
      answer: 'Lado $= (3x - 4)\\text{ m}$; perímetro $= (12x - 16)\\text{ m}$.',
      takeaway: 'Siempre verifica el doble producto central $2ab$ antes de asumir que un trinomio es un cuadrado perfecto.'
    },
    {
      id: 'ex-2-3',
      code: 'Ejemplo 2.3',
      title: 'Factorización completa en cadena',
      difficulty: 'Intermedio',
      statement: 'Factoriza completamente en $\\mathbb{R}$ la expresión:\n$$P(x) = 3x^3 - 12x$$',
      steps: [
        '**Paso 1: Extraer el máximo factor común (MCD).**\nTanto $3x^3$ como $-12x$ son divisibles por $3x$:\n$$P(x) = 3x(x^2 - 4)$$',
        '**Paso 2: Inspeccionar el paréntesis resultante.**\nDentro quedó $x^2 - 4$, que es una **diferencia de cuadrados** ($x^2 - 2^2$). No hemos terminado hasta factorizarla:\n$$x^2 - 4 = (x + 2)(x - 2)$$',
        '**Paso 3: Escribir la factorización completa y comprobar.**\n$$P(x) = 3x(x + 2)(x - 2)$$\nComprobación rápida en $x = 3$: $3(27) - 36 = 45$ y $3(3)(5)(1) = 45$. ✓'
      ],
      answer: '$3x(x + 2)(x - 2)$.',
      takeaway: 'En preguntas de «factorización completa», revisa siempre si el factor que quedó dentro del paréntesis aún es factorizable.'
    },
    {
      id: 'ex-2-4',
      code: 'Ejemplo 2.4',
      title: 'Simplificación de fracción algebraica con trinomio',
      difficulty: 'Tipo PAES',
      statement: 'Si $x \\neq 3$ y $x \\neq -4$, simplifica a su mínima expresión:\n$$F(x) = \\dfrac{x^2 - 9}{x^2 + x - 12}$$',
      steps: [
        '**Paso 1: Factorizar el numerador (diferencia de cuadrados).**\n$$x^2 - 9 = (x + 3)(x - 3)$$',
        '**Paso 2: Factorizar el denominador (trinomio $x^2 + bx + c$).**\nBuscamos dos enteros que sumen $+1$ y multipliquen $-12$: son $+4$ y $-3$.\n$$x^2 + x - 12 = (x + 4)(x - 3)$$',
        '**Paso 3: Cancelar el factor común $(x - 3)$ (permitido pues $x \\neq 3$).**\n$$F(x) = \\dfrac{(x + 3)\\cancel{(x - 3)}}{(x + 4)\\cancel{(x - 3)}} = \\dfrac{x + 3}{x + 4}$$'
      ],
      answer: '$\\dfrac{x + 3}{x + 4}$ (para $x \\neq 3$ y $x \\neq -4$).',
      takeaway: 'Los valores excluidos en el enunciado ($x \\neq 3,\\; x \\neq -4$) son pistas exactas sobre las raíces del denominador.'
    },
    {
      id: 'ex-2-5',
      code: 'Ejemplo 2.5',
      title: 'Uso de identidades puente con $x + y$ y $xy$',
      difficulty: 'Avanzado',
      statement: 'Si $x$ e $y$ son números reales positivos tales que $x + y = 10$ y $xy = 21$, calcula el valor de *(a)* $x^2 + y^2$, *(b)* $(x - y)^2$ y *(c)* $\\dfrac{x}{y} + \\dfrac{y}{x}$.',
      steps: [
        '**Paso 1: Hallar $x^2 + y^2$ elevando $(x + y)$ al cuadrado.**\n$$(x + y)^2 = x^2 + 2xy + y^2 \\implies 10^2 = (x^2 + y^2) + 2(21)$$\n$$100 = x^2 + y^2 + 42 \\implies x^2 + y^2 = 58$$',
        '**Paso 2: Hallar $(x - y)^2$ con la identidad puente.**\n$$(x - y)^2 = x^2 - 2xy + y^2 = 58 - 2(21) = 58 - 42 = 16$$\n(Equivalente a $(x + y)^2 - 4xy = 100 - 84 = 16$.)',
        '**Paso 3: Sumar las fracciones $\\frac{x}{y} + \\frac{y}{x}$ usando MCM $= xy$.**\n$$\\dfrac{x}{y} + \\dfrac{y}{x} = \\dfrac{x^2 + y^2}{xy} = \\dfrac{58}{21}$$'
      ],
      answer: '(a) $58$; (b) $16$; (c) $\\dfrac{58}{21}$.',
      takeaway: 'La pareja de datos $(x + y)$ y $xy$ determina directamente $x^2 + y^2$, $(x - y)^2$ y $\\frac{x}{y} + \\frac{y}{x}$ sin necesidad de encontrar $x$ e $y$.'
    }
  ],
  demreQuestionIds: ['M1-2026-27', 'M1-ST-24', 'M1-USS26-23', 'M1-USS26-24'],
  traps: [
    {
      title: 'Olvidar el doble producto central («sueño del novato»)',
      wrong: '$(a + b)^2 = a^2 + b^2$',
      right: '$(a + b)^2 = a^2 + 2ab + b^2$',
      explanation: 'Al elevar un binomio al cuadrado siempre aparecen $3$ términos. Compruébalo con $a=3, b=2$: $(3+2)^2 = 25 \\neq 9 + 4 = 13$.'
    },
    {
      title: 'Factorizar la suma de cuadrados $a^2 + b^2$',
      wrong: '$x^2 + 9 = (x + 3)(x + 3)$',
      right: '$x^2 + 9$ es irreducible en $\\mathbb{R}$',
      explanation: 'Solo la **diferencia** de cuadrados ($x^2 - 9$) se factoriza como suma por diferencia. En cambio, $(x+3)^2 = x^2 + 6x + 9$.'
    },
    {
      title: 'Restar un cuadrado de binomio sin paréntesis',
      wrong: '$10 - (x - 3)^2 = 10 - x^2 - 6x + 9$',
      right: '$10 - (x - 3)^2 = 10 - (x^2 - 6x + 9) = -x^2 + 6x + 1$',
      explanation: 'El signo menos exterior afecta a **los tres términos** resultantes del cuadrado de binomio.'
    },
    {
      title: 'Detenerse en una factorización incompleta',
      wrong: '$2x^2 - 8 = 2(x^2 - 4)$',
      right: '$2x^2 - 8 = 2(x + 2)(x - 2)$',
      explanation: 'Extraer el factor común es solo el primer paso; revisa siempre si el paréntesis resultante todavía puede factorizarse.'
    }
  ],
  formulas: [
    {
      groupTitle: 'Productos notables cuadráticos',
      items: [
        { name: 'Cuadrado de una suma', expr: '$(a + b)^2 = a^2 + 2ab + b^2$', note: 'Último término siempre positivo' },
        { name: 'Cuadrado de una resta', expr: '$(a - b)^2 = a^2 - 2ab + b^2$', note: 'También $(a - b)^2 = (b - a)^2$' },
        { name: 'Suma por su diferencia', expr: '$(a + b)(a - b) = a^2 - b^2$', note: 'El menos fija el orden de la resta' },
        { name: 'Binomio con término común', expr: '$(x + a)(x + b) = x^2 + (a+b)x + ab$', note: 'Suma al centro; producto al final' },
        { name: 'Cuadrado de un trinomio', expr: '$(a+b+c)^2 = a^2+b^2+c^2+2(ab+ac+bc)$', note: 'Útil en desafíos avanzados' }
      ]
    },
    {
      groupTitle: 'Productos notables de tercer grado',
      items: [
        { name: 'Cubo de una suma', expr: '$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$', note: 'Coeficientes $1, 3, 3, 1$' },
        { name: 'Cubo de una resta', expr: '$(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$', note: 'Signos alternados $+, -, +, -$' },
        { name: 'Suma de cubos', expr: '$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$', note: 'Ojo: $-ab$, no $-2ab$' },
        { name: 'Diferencia de cubos', expr: '$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$', note: 'Ojo: $+ab$, no $+2ab$' }
      ]
    },
    {
      groupTitle: 'Identidades derivadas (atajos PAES)',
      items: [
        { name: 'Suma de cuadrados', expr: '$a^2 + b^2 = (a + b)^2 - 2ab$', note: 'También $(a - b)^2 + 2ab$' },
        { name: 'Identidad de Legendre ($-$)', expr: '$(a + b)^2 - (a - b)^2 = 4ab$', note: 'Ahorra expandir ambos cuadrados' },
        { name: 'Identidad de Legendre ($+$)', expr: '$(a + b)^2 + (a - b)^2 = 2(a^2 + b^2)$', note: 'Elimina los términos cruzados' },
        { name: 'Recíproco cuadrático', expr: '$\\left(x \\pm \\frac{1}{x}\\right)^2 = x^2 + \\frac{1}{x^2} \\pm 2$', note: 'El doble producto vale $\\pm 2$' },
        { name: 'Suma de fracciones inv.', expr: '$\\dfrac{x}{y} + \\dfrac{y}{x} = \\dfrac{x^2 + y^2}{xy}$', note: 'Con $x \\neq 0,\\; y \\neq 0$' }
      ]
    },
    {
      groupTitle: 'Factor común y agrupación',
      items: [
        { name: 'Factor común monomio', expr: '$ka + kb - kc = k(a + b - c)$', note: 'MCD de coeficientes + menor exp.' },
        { name: 'Factor común polinomio', expr: '$p(x+y) + q(x+y) = (x+y)(p+q)$', note: 'Extrae el paréntesis completo' },
        { name: 'Inversión de resta', expr: '$b - a = -(a - b)$', note: 'Útil para igualar factores opuestos' },
        { name: 'Agrupación (4 términos)', expr: '$ax + ay + bx + by = (a+b)(x+y)$', note: 'Cuida el signo al agrupar con $-$' }
      ]
    },
    {
      groupTitle: 'Factorización de binomios y trinomios',
      items: [
        { name: 'Diferencia de cuadrados', expr: '$a^2 - b^2 = (a + b)(a - b)$', note: 'Suma de cuadrados NO factoriza en $\\mathbb{R}$' },
        { name: 'Trinomio cuadrado perf.', expr: '$a^2 \\pm 2ab + b^2 = (a \\pm b)^2$', note: 'Comprobar central $= 2ab$' },
        { name: 'Trinomio $x^2 + bx + c$', expr: '$(x + p)(x + q)$', note: '$p + q = b$ y $p \\cdot q = c$' },
        { name: 'Trinomio $ax^2 + bx + c$', expr: 'Separar $bx = px + qx$ y agrupar', note: 'Con $p + q = b$ y $p \\cdot q = ac$' },
        { name: 'Completar cuadrado', expr: '$x^2 + bx = \\left(x + \\frac{b}{2}\\right)^2 - \\frac{b^2}{4}$', note: 'Puente directo a función cuadrática' }
      ]
    },
    {
      groupTitle: 'Simplificación de fracciones algebraicas',
      items: [
        { name: 'Cancelación de factores', expr: '$\\dfrac{P(x) \\cdot R(x)}{Q(x) \\cdot R(x)} = \\dfrac{P(x)}{Q(x)}$', note: 'Solo si $R(x) \\neq 0$ y $Q(x) \\neq 0$' },
        { name: 'Cuociente con dif. cuad.', expr: '$\\dfrac{a^2 - b^2}{a - b} = a + b$', note: 'Para $a \\neq b$' },
        { name: 'Cuociente opuesto', expr: '$\\dfrac{a - b}{b - a} = -1$', note: 'Para $a \\neq b$' },
        { name: 'Cuociente de dif. inv.', expr: '$\\dfrac{a^2 - b^2}{b - a} = -(a + b)$', note: 'Para $a \\neq b$' }
      ]
    },
    {
      groupTitle: 'Interpretación geométrica (áreas)',
      items: [
        { name: 'Cuadrado de área TCP', expr: '$A = a^2 \\pm 2ab + b^2 \\implies L = |a \\pm b|$', note: 'Exige longitud positiva' },
        { name: 'Rectángulo por factoriz.', expr: '$A = x^2 + bx + c \\implies (x+p) \\times (x+q)$', note: 'Perímetro $= 2(2x + p + q)$' },
        { name: 'Marco / corona cuadrada', expr: '$A = L^2 - l^2 = (L + l)(L - l)$', note: 'Diferencia de dos cuadrados' },
        { name: 'Cálculo numérico rápido', expr: '$n^2 - (n-1)^2 = 2n - 1$', note: 'Diferencia de cuadrados consecutivos' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-alg2-1',
      prompt: '¿Cuál es el desarrollo exacto de $(3x - 2)^2$?',
      options: [
        { id: 'A', text: '$9x^2 - 4$' },
        { id: 'B', text: '$9x^2 - 6x + 4$' },
        { id: 'C', text: '$9x^2 - 12x + 4$' },
        { id: 'D', text: '$9x^2 - 12x - 4$' }
      ],
      correct: 'C',
      explanation: '$(3x)^2 - 2(3x)(2) + 2^2 = 9x^2 - 12x + 4$.'
    },
    {
      id: 'qc-alg2-2',
      prompt: 'La factorización completa de $x^2 - 7x + 12$ es:',
      options: [
        { id: 'A', text: '$(x - 3)(x - 4)$' },
        { id: 'B', text: '$(x + 3)(x - 4)$' },
        { id: 'C', text: '$(x - 6)(x - 2)$' },
        { id: 'D', text: '$(x + 3)(x + 4)$' }
      ],
      correct: 'A',
      explanation: 'Buscamos dos números que sumen $-7$ y multipliquen $+12$: son $-3$ y $-4$.'
    },
    {
      id: 'qc-alg2-3',
      prompt: 'Si $a + b = 8$ y $a - b = 5$, ¿cuál es el valor de $a^2 - b^2$?',
      options: [
        { id: 'A', text: '$13$' },
        { id: 'B', text: '$39$' },
        { id: 'C', text: '$40$' },
        { id: 'D', text: '$89$' }
      ],
      correct: 'C',
      explanation: 'Por suma por diferencia: $a^2 - b^2 = (a + b)(a - b) = 8 \\cdot 5 = 40$.'
    }
  ],
  guideTheory: {
    objective: 'Reconocer, desarrollar y factorizar expresiones algebraicas mediante productos notables, factor común y trinomios, simplificando fracciones algebraicas e identidades en problemas tipo PAES M1.',
    intro: 'Los **productos notables** permiten expandir multiplicaciones frecuentes de manera inmediata, mientras que la **factorización** recorre exactamente el camino inverso: reescribir sumas y restas como un producto de factores irreducibles.',
    sections: [
      {
        num: '0.1',
        title: 'Productos Notables Fundamentales y sus Áreas',
        items: [
          {
            type: 'svgPair',
            left: {
              markup: `<svg viewBox="0 0 225 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cuadrado de binomio (a+b)²">
                <rect x="0" y="0" width="225" height="128" fill="#FFFFFF"/>
                <g transform="translate(68, 18)">
                  <rect x="0" y="0" width="58" height="58" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.2"/>
                  <rect x="58" y="0" width="30" height="58" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.2"/>
                  <rect x="0" y="58" width="58" height="30" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.2"/>
                  <rect x="58" y="58" width="30" height="30" fill="#FCECEC" stroke="#A61C1C" stroke-width="1.2"/>
                  <g font-family="Newsreader, Georgia, serif" font-size="11.5" font-weight="700" font-style="italic" text-anchor="middle">
                    <text x="29" y="33" fill="#1E4E79">a²</text>
                    <text x="73" y="33" fill="#1B6B4A">ab</text>
                    <text x="29" y="77" fill="#1B6B4A">ab</text>
                    <text x="73" y="77" fill="#A61C1C">b²</text>
                    <text x="29" y="-5" font-size="9.5" fill="#111111">a</text>
                    <text x="73" y="-5" font-size="9.5" fill="#111111">b</text>
                    <text x="-7" y="33" text-anchor="end" font-size="9.5" fill="#111111">a</text>
                    <text x="-7" y="76" text-anchor="end" font-size="9.5" fill="#111111">b</text>
                  </g>
                </g>
                <text x="112" y="121" font-family="IBM Plex Sans, sans-serif" font-size="8.4" font-weight="700" fill="#111111" text-anchor="middle">(a ± b)² = a² ± 2ab + b²</text>
              </svg>`,
              caption: 'Cuadrado de binomio (3 términos)'
            },
            right: {
              markup: `<svg viewBox="0 0 225 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diferencia de cuadrados a² - b²">
                <rect x="0" y="0" width="225" height="128" fill="#FFFFFF"/>
                <g transform="translate(22, 22)">
                  <rect x="0" y="0" width="70" height="70" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.2"/>
                  <rect x="44" y="44" width="26" height="26" fill="#FCECEC" stroke="#A61C1C" stroke-width="1.1" stroke-dasharray="3,2"/>
                  <text x="57" y="61" font-family="Newsreader, Georgia, serif" font-size="10" font-weight="700" font-style="italic" fill="#A61C1C" text-anchor="middle">b²</text>
                  <text x="23" y="29" font-family="IBM Plex Sans, sans-serif" font-size="8.2" font-weight="700" fill="#1E4E79" text-anchor="middle">a²−b²</text>
                  <line x1="78" y1="35" x2="96" y2="35" stroke="#111111" stroke-width="1.2"/>
                  <polygon points="94,32 94,38 99,35" fill="#111111"/>
                  <rect x="106" y="13" width="80" height="44" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.2"/>
                  <text x="146" y="39" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#1B6B4A" text-anchor="middle">(a+b)(a−b)</text>
                  <text x="146" y="7" font-family="IBM Plex Sans, sans-serif" font-size="7.8" fill="#111111" text-anchor="middle">a + b</text>
                  <text x="190" y="38" font-family="IBM Plex Sans, sans-serif" font-size="7.6" fill="#111111">a−b</text>
                </g>
                <text x="112" y="121" font-family="IBM Plex Sans, sans-serif" font-size="8.4" font-weight="700" fill="#111111" text-anchor="middle">(a + b)(a − b) = a² − b²</text>
              </svg>`,
              caption: 'Suma por diferencia (2 términos)'
            }
          }
        ]
      },
      {
        num: '0.2',
        title: 'Término Común y Cubo de Binomio',
        items: [
          {
            type: 'bullets',
            items: [
              '**Binomios con término común:** $(x + a)(x + b) = x^2 + (a + b)x + ab$ (suma algebraica en $x$ y producto al final).',
              '**Cubo de binomio:** $(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$.',
              '**Suma/diferencia de cubos:** $a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$.'
            ]
          }
        ]
      },
      {
        num: '0.3',
        title: 'Tabla de Decisión para Factorizar (Paso 1: siempre MCD)',
        items: [
          {
            type: 'table',
            headers: ['N° términos', 'Método a probar', 'Fórmula / criterio'],
            rows: [
              ['Cualquiera', '**1.º Factor común (MCD)**', 'Extrae mayor divisor numérico y variables con **menor exponente**.'],
              ['$2$ términos', 'Diferencia de cuadrados', '$a^2 - b^2 = (a + b)(a - b)$. *(¡$a^2 + b^2$ NO factoriza en $\\mathbb{R}$!)*'],
              ['$3$ términos', 'TCP / $x^2 + bx + c$ / $ax^2 + bx + c$', 'TCP: $(a \\pm b)^2$. Trinomio: $(x+p)(x+q)$ con $p+q=b,\\; pq=c$.'],
              ['$4$ términos', 'Agrupación de $2$ en $2$', 'Factoriza parejas para revelar un paréntesis común.']
            ]
          }
        ]
      },
      {
        num: '0.4',
        title: 'Identidades Puente PAES y Simplificación',
        items: [
          {
            type: 'boxed',
            formula: '$a^2 + b^2 = (a + b)^2 - 2ab \\qquad | \\qquad (a + b)^2 - (a - b)^2 = 4ab$',
            note: 'Permiten calcular $a + b$, $a - b$ o $a^2 + b^2$ **sin** despejar cada variable por separado.'
          },
          {
            type: 'bullets',
            items: [
              '**Simplificar fracciones algebraicas:** factoriza **completamente** numerador y denominador antes de cancelar factores comunes (anotando siempre la restricción de denominador $\\neq 0$).',
              '**Truco de opuestos:** $\\dfrac{a - b}{b - a} = -1$ (para $a \\neq b$).'
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**Jamás omitas el término central:** $(2x - 5)^2 = 4x^2 - 20x + 25$, **nunca** $4x^2 - 25$ ni $4x^2 + 25$.',
      '**Diferencia vs. suma de cuadrados:** $x^2 - 16 = (x+4)(x-4)$, pero $x^2 + 16$ **no tiene factorización** en los números reales.',
      '**En geometría exige positividad:** si el área de un cuadrado es $4a^2 - 12ab + 9b^2 = (2a - 3b)^2$ y $2a > 3b$, su lado es $2a - 3b$; si $3b > 2a$, sería $3b - 2a$.',
      '**Revisa si puedes sacar factor común antes de expandir:** en $(2x-3)^2 - (2x-3)(2x+3)$, factorizar $(2x-3)$ ahorra la mitad del tiempo y evita errores de signo.'
    ]
  },
  guideExercises: [
    {
      id: 'g-alg2-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'Un patio cuadrado de lado $x\\text{ m}$ se amplía agregando franjas de $3\\text{ m}$ por el costado derecho y por el borde inferior, tal como muestra la figura. ¿Cuál expresión representa el **aumento exacto de área** respecto del patio original?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 212 184" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Patio cuadrado de lado x ampliado en 3 m hacia la derecha y hacia abajo">
        <rect x="0" y="0" width="212" height="184" fill="#FFFFFF"/>
        <g transform="translate(36, 28)">
          <!-- Original -->
          <rect x="0" y="0" width="96" height="96" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.5"/>
          <text x="48" y="52" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#1E4E79" text-anchor="middle">Original</text>
          <!-- Ampliaciones -->
          <rect x="96" y="0" width="38" height="96" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.3"/>
          <rect x="0" y="96" width="96" height="38" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.3"/>
          <rect x="96" y="96" width="38" height="38" fill="#FCECEC" stroke="#A61C1C" stroke-width="1.3"/>
          <text x="115" y="51" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#1B6B4A" text-anchor="middle">3x</text>
          <text x="48" y="119" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#1B6B4A" text-anchor="middle">3x</text>
          <text x="115" y="119" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#A61C1C" text-anchor="middle">9</text>
          <!-- Etiquetas -->
          <g font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">
            <text x="48" y="-8">x m</text>
            <text x="115" y="-8" fill="#A61C1C">3 m</text>
            <text x="-8" y="52" text-anchor="end">x m</text>
            <text x="-8" y="118" text-anchor="end" fill="#A61C1C">3 m</text>
          </g>
        </g>
        <text x="106" y="177" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#333333" text-anchor="middle">Nuevo patio: (x + 3) × (x + 3)</text>
      </svg>`,
      options: [
        { id: 'A', text: '$9\\text{ m}^2$' },
        { id: 'B', text: '$(6x + 9)\\text{ m}^2$' },
        { id: 'C', text: '$(3x + 9)\\text{ m}^2$' },
        { id: 'D', text: '$(x^2 + 6x + 9)\\text{ m}^2$' }
      ],
      correct: 'B',
      hint: 'El aumento corresponde al área **total nueva** menos el área **original**: $(x + 3)^2 - x^2$.',
      answer: 'B) $(6x + 9)\\text{ m}^2$',
      steps: [
        '**Paso 1: Calcular el área del patio ampliado.**\nEl nuevo lado es $(x + 3)\\text{ m}$, por lo tanto:\n$$A_{\\text{nuevo}} = (x + 3)^2 = x^2 + 6x + 9\\text{ m}^2$$',
        '**Paso 2: Restar el área del patio original ($x^2$).**\n$$\\Delta A = (x^2 + 6x + 9) - x^2 = 6x + 9\\text{ m}^2$$',
        '**Paso 3: Verificar sumando las tres zonas agregadas del dibujo.**\nDos franjas rectangulares de $3x$ más la esquina cuadrada de $9$:\n$$3x + 3x + 9 = 6x + 9\\text{ m}^2$$\nLa respuesta correcta es la **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Distingue siempre entre «el área **total**» ($(x+3)^2$) y «el **aumento** de área» ($(x+3)^2 - x^2$). En el dibujo, el aumento es literalmente la forma de «L» agregada.\n\n**Análisis de distractores:**\n• **Opción A ($9\\text{ m}^2$):** Error clásico del «sueño del novato»: supone $(x+3)^2 = x^2 + 9$, omitiendo las dos franjas $3x$.\n• **Opción C ($3x + 9$):** Cuenta una sola franja rectangular $3x$ más la esquina $9$.\n• **Opción D ($x^2 + 6x + 9$):** Entrega el área **total** del patio nuevo sin restar el patio original $x^2$.'
    },
    {
      id: 'g-alg2-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: '¿Cuál de las siguientes expresiones es equivalente al **desarrollo reducido** de:\n$$2(x - 4)^2 - 3(x + 2)(x - 2)$$',
      options: [
        { id: 'A', text: '$-x^2 - 16x + 44$' },
        { id: 'B', text: '$-x^2 - 16x + 20$' },
        { id: 'C', text: '$-x^2 + 44$' },
        { id: 'D', text: '$5x^2 - 16x + 20$' }
      ],
      correct: 'A',
      hint: 'Desarrolla cada producto notable **dentro de su paréntesis** antes de multiplicar por $2$ y por $-3$.',
      answer: 'A) $-x^2 - 16x + 44$',
      steps: [
        '**Paso 1: Desarrollar ambos productos notables.**\n• $(x - 4)^2 = x^2 - 8x + 16$\n• $(x + 2)(x - 2) = x^2 - 4$',
        '**Paso 2: Multiplicar por los coeficientes exteriores $2$ y $-3$.**\n• $2(x^2 - 8x + 16) = 2x^2 - 16x + 32$\n• $-3(x^2 - 4) = -3x^2 + 12$',
        '**Paso 3: Reducir términos semejantes.**\n$$(2x^2 - 3x^2) - 16x + (32 + 12) = -x^2 - 16x + 44$$',
        '**Paso 4: Verificar con $x = 2$.**\nOriginal: $2(-2)^2 - 3(4)(0) = 8$.\nReducida: $-(4) - 32 + 44 = 8$. ✓ Alternativa **A**.'
      ],
      demreTip: '**Estrategia DEMRE:** Evaluar en $x = 2$ (que anula $(x - 2)$) verifica de inmediato la respuesta correcta en 5 segundos.\n\n**Análisis de distractores:**\n• **Opción B ($-x^2 - 16x + 20$):** No distribuye el signo menos sobre $-4$: escribe $-3x^2 - 12$ y suma $32 - 12 = 20$.\n• **Opción C ($-x^2 + 44$):** Desarrolla $(x - 4)^2$ incorrectamente como $x^2 + 16$, perdiendo $-16x$.\n• **Opción D ($5x^2 - 16x + 20$):** Suma $2x^2 + 3x^2$ en vez de restar y además falla el signo del $-12$.'
    },
    {
      id: 'g-alg2-3',
      num: 3,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'La figura y la tabla muestran una lámina cuadrada (con $5x > 2$) y una lámina rectangular (con $x > 3$):\n\n| Figura | Expresión de su área ($\\text{cm}^2$) | Condición |\n|:---|:---:|:---:|\n| Lámina cuadrada | $25x^2 - 20x + 4$ | $5x > 2$ |\n| Lámina rectangular | $x^2 - 9$ | $x > 3$ |\n\n¿Cuál es la **suma** de la medida del lado del cuadrado con el **lado mayor** del rectángulo?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 460 122" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lámina cuadrada de área 25x²-20x+4 y lámina rectangular de área x²-9">
        <rect x="0" y="0" width="460" height="122" fill="#FFFFFF"/>
        <g transform="translate(52, 22)">
          <rect x="0" y="0" width="82" height="82" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.6"/>
          <text x="41" y="38" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#1E4E79" text-anchor="middle">Cuadrado</text>
          <text x="41" y="53" font-family="IBM Plex Mono, monospace" font-size="8.2" fill="#111111" text-anchor="middle">25x²−20x+4</text>
          <text x="41" y="-7" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="600" fill="#1E4E79" text-anchor="middle">lado = ?</text>
        </g>
        <text x="200" y="69" font-family="Newsreader, Georgia, serif" font-size="22" font-weight="700" fill="#111111" text-anchor="middle">+</text>
        <g transform="translate(260, 29)">
          <rect x="0" y="0" width="142" height="68" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.6"/>
          <text x="71" y="31" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#1B6B4A" text-anchor="middle">Rectángulo</text>
          <text x="71" y="46" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="#111111" text-anchor="middle">Área = x² − 9</text>
          <text x="71" y="-8" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="600" fill="#1B6B4A" text-anchor="middle">lado mayor = ?</text>
          <text x="148" y="37" font-family="IBM Plex Sans, sans-serif" font-size="7.8" fill="#333333">menor</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$(6x - 5)\\text{ cm}$' },
        { id: 'B', text: '$(6x + 1)\\text{ cm}$' },
        { id: 'C', text: '$(6x - 1)\\text{ cm}$' },
        { id: 'D', text: '$(4x - 5)\\text{ cm}$' }
      ],
      correct: 'B',
      hint: 'Factoriza ambas áreas: la primera es un cuadrado perfecto $(5x - 2)^2$ y la segunda una diferencia de cuadrados $(x + 3)(x - 3)$.',
      answer: 'B) $(6x + 1)\\text{ cm}$',
      steps: [
        '**Paso 1: Obtener el lado de la lámina cuadrada.**\nVerificamos TCP: $\\sqrt{25x^2} = 5x$, $\\sqrt{4} = 2$, $2(5x)(2) = 20x$. ✓\n$$25x^2 - 20x + 4 = (5x - 2)^2$$\nComo $5x > 2$, el lado es **$5x - 2$**.',
        '**Paso 2: Obtener las dimensiones de la lámina rectangular.**\n$$x^2 - 9 = (x + 3)(x - 3)$$\nCon $x > 3$, ambos factores son positivos y claramente el **lado mayor** es **$x + 3$** (pues $x + 3 > x - 3$).',
        '**Paso 3: Sumar ambos lados pedidos.**\n$$(5x - 2) + (x + 3) = 6x + 1\\text{ cm}$$\nLa respuesta correcta es la **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En diferencias de cuadrados aplicadas a rectángulos, el factor con suma $(x + 3)$ siempre supera al factor con resta $(x - 3)$.\n\n**Análisis de distractores:**\n• **Opción A ($6x - 5$):** Suma el lado del cuadrado con el lado **menor** $(x - 3)$ del rectángulo.\n• **Opción C ($6x - 1$):** Error de signos al reducir $-2 + 3$ como $-1$ en vez de $+1$.\n• **Opción D ($4x - 5$):** Resta ambos lados $(5x - 2) - (x + 3)$ en lugar de sumarlos.'
    },
    {
      id: 'g-alg2-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'A una placa cuadrada de lado $a\\text{ cm}$ se le recorta un cuadrado de lado $b\\text{ cm}$ en una esquina ($a > b$), tal como muestra la figura. Luego, la placa restante se compara con un rectángulo de ancho $(a - b)\\text{ cm}$ y **la misma área**. ¿Cuál expresión representa el **perímetro** de dicho rectángulo?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 212 178" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placa cuadrada de lado a con esquina recortada de lado b">
        <rect x="0" y="0" width="212" height="178" fill="#FFFFFF"/>
        <g transform="translate(44, 24)">
          <rect x="0" y="0" width="124" height="124" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.6"/>
          <rect x="80" y="80" width="44" height="44" fill="#FFFFFF" stroke="#A61C1C" stroke-width="1.4" stroke-dasharray="4,2"/>
          <line x1="80" y1="80" x2="124" y2="124" stroke="#A61C1C" stroke-width="0.9" stroke-dasharray="2,2"/>
          <line x1="124" y1="80" x2="80" y2="124" stroke="#A61C1C" stroke-width="0.9" stroke-dasharray="2,2"/>
          <text x="40" y="64" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#1E4E79" text-anchor="middle">Área = a²−b²</text>
          <g font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">
            <text x="62" y="-7">a</text>
            <text x="-9" y="66" text-anchor="end">a</text>
            <text x="102" y="138" fill="#A61C1C">b</text>
            <text x="131" y="106" text-anchor="start" fill="#A61C1C">b</text>
          </g>
        </g>
        <text x="106" y="172" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#333333" text-anchor="middle">Rectángulo equivalente de ancho (a − b)</text>
      </svg>`,
      options: [
        { id: 'A', text: '$2a\\text{ cm}$' },
        { id: 'B', text: '$4a\\text{ cm}$' },
        { id: 'C', text: '$4(a + b)\\text{ cm}$' },
        { id: 'D', text: '$2(a + b)\\text{ cm}$' }
      ],
      correct: 'B',
      hint: 'Factoriza $a^2 - b^2$ para hallar el largo del rectángulo; luego suma sus cuatro lados: $2(\\text{largo} + \\text{ancho})$.',
      answer: 'B) $4a\\text{ cm}$',
      steps: [
        '**Paso 1: Determinar el largo del rectángulo equivalente.**\n$$A_{\\text{restante}} = a^2 - b^2 = (a + b)(a - b)$$\nComo el ancho del rectángulo es $(a - b)$, su largo es exactamente **$(a + b)\\text{ cm}$**.',
        '**Paso 2: Calcular el perímetro del rectángulo.**\n$$P = 2\\big[(a + b) + (a - b)\\big]$$',
        '**Paso 3: Reducir los términos dentro del corchete.**\nLos términos $+b$ y $-b$ se anulan:\n$$P = 2(2a) = 4a\\text{ cm}$$\n(Sorprendente pero exacto: coincide con el perímetro original de la placa cuadrada.) Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Al sumar $(a + b)$ y $(a - b)$, el término $b$ siempre desaparece y queda $2a$. Prueba con $a = 5, b = 2$: área $21 = 7 \\times 3$, perímetro $2(7+3) = 20 = 4(5)$. ✓\n\n**Análisis de distractores:**\n• **Opción A ($2a$):** Calcula solo el **semiperímetro** $(a + b) + (a - b) = 2a$, olvidando multiplicar por $2$.\n• **Opción C ($4(a + b)$):** Asume un cuadrado de lado $a + b$ en lugar del rectángulo de lados $a+b$ y $a-b$.\n• **Opción D ($2(a + b)$):** Confunde el largo del rectángulo con el semiperímetro o no elimina $b$.'
    },
    {
      id: 'g-alg2-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para factorizar completamente el polinomio $P(x) = 2x^2 - 12x + 18$, una estudiante realiza los siguientes pasos, cometiendo un error:\n• **Paso 1:** extrae el factor común $2$, escribiendo $P(x) = 2(x^2 - 6x + 9)$.\n• **Paso 2:** busca dos números que sumen $-6$ y multipliquen $+9$, obteniendo $-3$ y $-3$.\n• **Paso 3:** escribe $P(x) = 2(x - 3)(x + 3)$.\n• **Paso 4:** afirma que para $x = 3$, el polinomio $P(3)$ vale $0$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'C',
      hint: 'Observa si los dos factores escritos en el Paso 3 usan ambos $-3$, o si confundió un TCP con una diferencia de cuadrados.',
      answer: 'C) En el Paso 3',
      steps: [
        '**Paso 1: Auditar el Paso 1.**\n$2(x^2 - 6x + 9) = 2x^2 - 12x + 18$. **Correcto.**',
        '**Paso 2: Auditar el Paso 2.**\n$(-3) + (-3) = -6$ y $(-3)(-3) = +9$. **Correcto.**',
        '**Paso 3: Auditar el Paso 3 (aquí está el primer error).**\nCon los dos valores $-3$ y $-3$, la factorización debe ser:\n$$P(x) = 2(x - 3)(x - 3) = 2(x - 3)^2$$\nLa estudiante escribió erróneamente $(x - 3)(x + 3)$ (que corresponde a $x^2 - 9$, no a $x^2 - 6x + 9$). El primer error ocurre **en el Paso 3** (Alternativa C).',
        '**Paso 4: Analizar el Paso 4.**\nEn el polinomio original, $P(3) = 2(9) - 36 + 18 = 0$, lo que coincide con $2(3 - 3)^2 = 0$. El enunciado del Paso 4 es verdadero.'
      ],
      demreTip: '**Estrategia DEMRE:** Confundir el cuadrado de binomio $(x - 3)^2$ con la suma por diferencia $(x - 3)(x + 3)$ es uno de los distractores más frecuentes en factorización PAES M1.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** La extracción de $2$ está perfectamente ejecutada sobre los tres coeficientes ($2, -12, 18$).\n• **Opción B (Paso 2):** La pareja $(-3, -3)$ sí cumple simultáneamente suma $-6$ y producto $+9$.\n• **Opción D (Paso 4):** Es una afirmación verdadera ($P(3) = 0$), pues $x - 3$ efectivamente es factor.'
    },
    {
      id: 'g-alg2-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'Un jardín rectangular se diseña según las medidas indicadas en la figura, formando un rectángulo total de lados $(x + 7)\\text{ m}$ y $(x - 2)\\text{ m}$ ($x > 2$). ¿Cuál expresión algebraica **desarrollada** modela el área de la región central (zona de césped)?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 460 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Jardín rectangular (x+7) por (x-2) dividido en tres zonas con término común">
        <rect x="0" y="0" width="460" height="150" fill="#FFFFFF"/>
        <g transform="translate(86, 30)">
          <!-- Rectángulo exterior -->
          <rect x="0" y="0" width="286" height="88" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.6"/>
          <!-- Zonas laterales de ancho fijo 2m y 3m -->
          <rect x="0" y="0" width="52" height="88" fill="#F3F4F6" stroke="#111111" stroke-width="1.2"/>
          <rect x="234" y="0" width="52" height="88" fill="#F3F4F6" stroke="#111111" stroke-width="1.2"/>
          <text x="26" y="48" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="600" fill="#111111" text-anchor="middle">Gravilla</text>
          <text x="143" y="48" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#1B6B4A" text-anchor="middle">Césped</text>
          <text x="260" y="48" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="600" fill="#111111" text-anchor="middle">Gravilla</text>
          <!-- Etiquetas -->
          <g font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">
            <text x="26" y="-8">2 m</text>
            <text x="260" y="-8">2 m</text>
            <text x="143" y="-8" fill="#1B6B4A">¿largo césped?</text>
            <text x="-10" y="48" text-anchor="end">(x−2) m</text>
            <text x="143" y="108">Largo total = (x + 7) m</text>
          </g>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$x^2 + 5x - 14$' },
        { id: 'B', text: '$x^2 + x - 6$' },
        { id: 'C', text: '$x^2 + 3x - 10$' },
        { id: 'D', text: '$x^2 + x + 6$' }
      ],
      correct: 'B',
      hint: 'Resta las dos franjas de gravilla ($2 + 2 = 4\\text{ m}$) al largo total $(x + 7)$ y luego aplica binomios con término común.',
      answer: 'B) $x^2 + x - 6$',
      steps: [
        '**Paso 1: Obtener el largo de la zona de césped.**\nRestamos ambas franjas de gravilla ($2\\text{ m}$ a cada lado) al largo total:\n$$L_{\\text{césped}} = (x + 7) - 2 - 2 = x + 3\\text{ m}$$',
        '**Paso 2: Multiplicar largo por ancho usando término común.**\n$$A_{\\text{césped}} = (x + 3)(x - 2) = x^2 + (3 - 2)x + (3)(-2) = x^2 + x - 6\\text{ m}^2$$',
        '**Paso 3: Verificar por resta de áreas.**\nÁrea total: $(x+7)(x-2) = x^2 + 5x - 14$. Gravilla: $2 \\cdot 2(x - 2) = 4x - 8$.\nDiferencia: $(x^2 + 5x - 14) - (4x - 8) = x^2 + x - 6$. ✓ Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En figuras subdivididas, descontar las franjas laterales **antes** de multiplicar convierte el cálculo en un solo producto de binomios con término común.\n\n**Análisis de distractores:**\n• **Opción A ($x^2 + 5x - 14$):** Es el área **total** del jardín, sin restar ninguna franja de gravilla.\n• **Opción C ($x^2 + 3x - 10$):** Descuenta solo **una** franja de $2\\text{ m}$: $(x + 5)(x - 2) = x^2 + 3x - 10$.\n• **Opción D ($x^2 + x + 6$):** Falla el signo del producto $(+3)(-2) = -6$, escribiendo $+6$.'
    },
    {
      id: 'g-alg2-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Utilizando exclusivamente propiedades de productos notables y factorización, ¿cuál es el valor numérico exacto de la expresión:\n$$\\dfrac{2027^2 - 2023^2}{2027 + 2023}$$',
      options: [
        { id: 'A', text: '$2$' },
        { id: 'B', text: '$4$' },
        { id: 'C', text: '$16$' },
        { id: 'D', text: '$4.050$' }
      ],
      correct: 'B',
      hint: 'Reconoce una diferencia de cuadrados $a^2 - b^2 = (a + b)(a - b)$ en el numerador y cancela el factor común con el denominador.',
      answer: 'B) $4$',
      steps: [
        '**Paso 1: Factorizar el numerador como suma por diferencia.**\nCon $a = 2027$ y $b = 2023$:\n$$2027^2 - 2023^2 = (2027 + 2023)(2027 - 2023)$$',
        '**Paso 2: Simplificar el factor $(2027 + 2023)$ con el denominador.**\n$$\\dfrac{\\cancel{(2027 + 2023)}(2027 - 2023)}{\\cancel{2027 + 2023}} = 2027 - 2023 = 4$$',
        '**Paso 3: Concluir.**\nSin hacer una sola multiplicación de cuatro cifras, el resultado exacto es **$4$** (Alternativa B).'
      ],
      demreTip: '**Estrategia DEMRE:** Cada vez que veas cuadrados de años gigantes ($2026^2, 2027^2$) en la PAES, **jamás los multipliques**: hay una factorización esperando simplificarse en un segundo.\n\n**Análisis de distractores:**\n• **Opción A ($2$):** Divide erróneamente la diferencia $4$ por $2$.\n• **Opción C ($16$):** Eleva al cuadrado la diferencia ($4^2 = 16$), aplicando $(a-b)^2$ en lugar de $(a+b)(a-b)$.\n• **Opción D ($4.050$):** Corresponde al factor $2027 + 2023$ (el denominador), que es el que se cancela.'
    },
    {
      id: 'g-alg2-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Para $x \\neq 2$ y $x \\neq -5$, ¿cuál de las siguientes expresiones es equivalente a la fracción algebraica:\n$$\\dfrac{2x^2 - 8}{x^2 + 3x - 10}$$',
      options: [
        { id: 'A', text: '$\\dfrac{2(x + 2)}{x + 5}$' },
        { id: 'B', text: '$\\dfrac{2(x - 2)}{x + 5}$' },
        { id: 'C', text: '$\\dfrac{x + 2}{x + 5}$' },
        { id: 'D', text: '$\\dfrac{2(x + 2)}{x - 5}$' }
      ],
      correct: 'A',
      hint: 'Extrae factor común $2$ arriba antes de aplicar diferencia de cuadrados; abajo busca dos números que sumen $+3$ y multipliquen $-10$.',
      answer: 'A) $\\dfrac{2(x + 2)}{x + 5}$',
      steps: [
        '**Paso 1: Factorizar completamente el numerador.**\nPrimero factor común $2$ y luego diferencia de cuadrados:\n$$2x^2 - 8 = 2(x^2 - 4) = 2(x + 2)(x - 2)$$',
        '**Paso 2: Factorizar completamente el denominador.**\nDos números que sumen $+3$ y multipliquen $-10$: son $+5$ y $-2$.\n$$x^2 + 3x - 10 = (x + 5)(x - 2)$$',
        '**Paso 3: Simplificar el factor común $(x - 2)$ (con $x \\neq 2$).**\n$$\\dfrac{2(x + 2)\\cancel{(x - 2)}}{(x + 5)\\cancel{(x - 2)}} = \\dfrac{2(x + 2)}{x + 5}$$\nAlternativa **A**.'
      ],
      demreTip: '**Estrategia DEMRE:** Para validar rápido tu simplificación, reemplaza $x = 1$: original $\\frac{-6}{-6} = 1$; Opción A: $\\frac{2(3)}{6} = 1$. ✓\n\n**Análisis de distractores:**\n• **Opción B ($\\frac{2(x - 2)}{x + 5}$):** Cancela el factor equivocado ($x+2$ por $x-2$).\n• **Opción C ($\\frac{x + 2}{x + 5}$):** Olvida conservar el coeficiente $2$ extraído como factor común.\n• **Opción D ($\\frac{2(x + 2)}{x - 5}$):** Invierte los signos al factorizar $x^2 + 3x - 10$ como $(x-5)(x+2)$.'
    },
    {
      id: 'g-alg2-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'En la figura se muestran dos cuadrados de lados $x$ e $y$ ($x > y$) y un rectángulo de lados $x$ e $y$. Si la **suma de las áreas** de los dos cuadrados es $52\\text{ cm}^2$ y el área del rectángulo es $24\\text{ cm}^2$, ¿cuál es el valor exacto de $(x - y)^2 + (x + y)$?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 460 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dos cuadrados de lados x e y, y un rectángulo de dimensiones x por y">
        <rect x="0" y="0" width="460" height="132" fill="#FFFFFF"/>
        <!-- Cuadrado x -->
        <g transform="translate(46, 26)">
          <rect x="0" y="0" width="76" height="76" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.6"/>
          <text x="38" y="42" font-family="Newsreader, Georgia, serif" font-size="14" font-weight="700" font-style="italic" fill="#1E4E79" text-anchor="middle">x²</text>
          <text x="38" y="92" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">x</text>
          <text x="-8" y="42" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#111111" text-anchor="end">x</text>
        </g>
        <text x="150" y="70" font-family="Newsreader, Georgia, serif" font-size="18" font-weight="700" fill="#111111" text-anchor="middle">+</text>
        <!-- Cuadrado y -->
        <g transform="translate(178, 48)">
          <rect x="0" y="0" width="54" height="54" fill="#FCECEC" stroke="#A61C1C" stroke-width="1.6"/>
          <text x="27" y="31" font-family="Newsreader, Georgia, serif" font-size="14" font-weight="700" font-style="italic" fill="#A61C1C" text-anchor="middle">y²</text>
          <text x="27" y="70" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">y</text>
          <text x="-8" y="31" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#111111" text-anchor="end">y</text>
        </g>
        <text x="268" y="70" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#111111" text-anchor="middle">= 52 cm²</text>
        <line x1="308" y1="22" x2="308" y2="112" stroke="#D1D5DB" stroke-width="1"/>
        <!-- Rectángulo x·y -->
        <g transform="translate(332, 38)">
          <rect x="0" y="0" width="76" height="54" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.6"/>
          <text x="38" y="31" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#1B6B4A" text-anchor="middle">xy = 24</text>
          <text x="38" y="70" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">x</text>
          <text x="85" y="31" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#111111">y</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$14$' },
        { id: 'B', text: '$16$' },
        { id: 'C', text: '$38$' },
        { id: 'D', text: '$104$' }
      ],
      correct: 'A',
      hint: 'Usa $x^2 + y^2 = 52$ y $2xy = 48$ para hallar directamente $(x - y)^2$ y $(x + y)^2$ (recuerda que $x + y > 0$).',
      answer: 'A) $14$',
      steps: [
        '**Paso 1: Traducir los datos geométricos a ecuaciones algebraicas.**\n$$x^2 + y^2 = 52, \\qquad xy = 24 \\implies 2xy = 48$$',
        '**Paso 2: Calcular $(x - y)^2$ con la identidad de cuadrado de resta.**\n$$(x - y)^2 = (x^2 + y^2) - 2xy = 52 - 48 = 4$$',
        '**Paso 3: Calcular $(x + y)$ (positivo por ser suma de lados).**\n$$(x + y)^2 = (x^2 + y^2) + 2xy = 52 + 48 = 100 \\implies x + y = \\sqrt{100} = 10$$',
        '**Paso 4: Sumar ambos valores pedidos.**\n$$(x - y)^2 + (x + y) = 4 + 10 = 14$$\n(Comprobación con los lados reales: $x = 6, y = 4 \\Rightarrow 6^2+4^2 = 52, 6\\cdot 4 = 24$, $(2)^2 + 10 = 14$. ✓) Alternativa **A**.'
      ],
      demreTip: '**Estrategia DEMRE:** No pierdas tiempo buscando $x$ e $y$ por tanteo cuando las identidades te entregan $(x - y)^2$ y $(x + y)^2$ en una sola resta y una sola suma.\n\n**Análisis de distractores:**\n• **Opción B ($16$):** Error al sumar $x - y = 2$ más $(x+y)$ o confundir $(x-y)^2$ con $(x-y)$ y sumarle algo errado ($4 + 12$).\n• **Opción C ($38$):** Olvida duplicar $xy$: calcula $(52 - 24) + 10 = 28 + 10 = 38$.\n• **Opción D ($104$):** Suma $(x - y)^2 + (x + y)^2 = 4 + 100 = 104$, olvidando sacar la raíz cuadrada de $(x + y)^2$.'
    },
    {
      id: 'g-alg2-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Sea $n$ un número entero cualquiera. Considere la expresión $Q(n) = (2n + 3)^2 - (2n - 1)^2$. ¿Cuál de las siguientes afirmaciones es **siempre verdadera** para todo $n \\in \\mathbb{Z}$?',
      options: [
        { id: 'A', text: '$Q(n)$ es siempre múltiplo de $8$, pero nunca de $16$.' },
        { id: 'B', text: '$Q(n)$ es siempre múltiplo de $16$.' },
        { id: 'C', text: '$Q(n)$ es siempre un número impar.' },
        { id: 'D', text: '$Q(n)$ es negativo únicamente cuando $n \\le -2$.' }
      ],
      correct: 'A',
      hint: 'Factoriza $Q(n)$ como una **diferencia de cuadrados** $A^2 - B^2 = (A + B)(A - B)$ para descubrir qué factor constante aparece.',
      answer: 'A) $Q(n)$ es siempre múltiplo de $8$, pero nunca de $16$.',
      steps: [
        '**Paso 1: Factorizar $Q(n)$ usando diferencia de cuadrados.**\nSea $A = 2n + 3$ y $B = 2n - 1$:\n• $A + B = (2n + 3) + (2n - 1) = 4n + 2 = 2(2n + 1)$.\n• $A - B = (2n + 3) - (2n - 1) = 4$.',
        '**Paso 2: Multiplicar ambos factores.**\n$$Q(n) = 4 \\cdot 2(2n + 1) = 8(2n + 1)$$',
        '**Paso 3: Analizar la divisibilidad del factor $(2n + 1)$.**\nPara todo entero $n$, la expresión $(2n + 1)$ es **siempre un número impar**, por lo tanto jamás aporta un factor $2$ adicional:\n• $Q(n) = 8 \\cdot (\\text{impar})$ es **siempre múltiplo de $8$**.\n• $Q(n)$ **nunca** es múltiplo de $16$ (ej.: $Q(0) = 8$, $Q(1) = 24$, $Q(2) = 40$).',
        '**Paso 4: Descartar las demás afirmaciones con contraejemplos.**\n• Es siempre par (descarta C).\n• Para $n = -1$, $Q(-1) = 8(-1) = -8 < 0$ (descarta D, ya que también es negativo en $n = -1$).\nPor lo tanto, la única afirmación siempre verdadera es la **Alternativa A**.'
      ],
      demreTip: '**Estrategia DEMRE:** Factorizar $A^2 - B^2$ descubre de inmediato divisores ocultos sin expandir cuadrados. En afirmaciones sobre $\\mathbb{Z}$, prueba siempre $n = -1, 0$ y $1$.\n\n**Análisis de distractores:**\n• **Opción B (múltiplo de $16$):** Falla para todo entero $n$; por ejemplo, $Q(0) = 9 - 1 = 8$, que no es divisible por $16$.\n• **Opción C (siempre impar):** $Q(n) = 8(2n+1)$ es producto de $8$ por un impar, por lo tanto siempre es **par**.\n• **Opción D (negativo solo si $n \\le -2$):** Falla con el contraejemplo $n = -1$, donde $Q(-1) = 1^2 - (-3)^2 = 1 - 9 = -8 < 0$.'
    },
    {
      id: 'g-alg2-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'La figura muestra un marco cuadrado formado por un cuadrado exterior de lado $(3x + 2)\\text{ cm}$ y un recorte interior cuadrado de lado $(x + 2)\\text{ cm}$. ¿Cuál es la expresión **completamente factorizada** del área del marco?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 212 182" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Marco cuadrado concéntrico de lados 3x+2 y x+2">
        <rect x="0" y="0" width="212" height="182" fill="#FFFFFF"/>
        <g transform="translate(36, 26)">
          <rect x="0" y="0" width="136" height="136" fill="#D1D5DB" stroke="#111111" stroke-width="1.6"/>
          <rect x="38" y="38" width="60" height="60" fill="#FFFFFF" stroke="#1E4E79" stroke-width="1.5"/>
          <text x="68" y="66" font-family="IBM Plex Sans, sans-serif" font-size="8.4" font-weight="700" fill="#1E4E79" text-anchor="middle">Recorte</text>
          <text x="68" y="79" font-family="IBM Plex Mono, monospace" font-size="8.2" fill="#111111" text-anchor="middle">(x + 2)</text>
          <text x="68" y="-8" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">(3x + 2) cm</text>
          <text x="-8" y="71" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#111111" text-anchor="end">3x+2</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$4x^2$' },
        { id: 'B', text: '$8x(x + 1)$' },
        { id: 'C', text: '$4x(2x + 2)$' },
        { id: 'D', text: '$(2x)(4x + 2)$' }
      ],
      correct: 'B',
      hint: 'Plantea $(3x+2)^2 - (x+2)^2$ como una diferencia de cuadrados y **extrae todo factor común numérico** de ambos paréntesis.',
      answer: 'B) $8x(x + 1)$',
      steps: [
        '**Paso 1: Escribir el área del marco como diferencia de cuadrados.**\n$$A_{\\text{marco}} = (3x + 2)^2 - (x + 2)^2$$',
        '**Paso 2: Aplicar $A^2 - B^2 = (A + B)(A - B)$.**\n• $A + B = (3x + 2) + (x + 2) = 4x + 4 = 4(x + 1)$.\n• $A - B = (3x + 2) - (x + 2) = 2x$.',
        '**Paso 3: Multiplicar y escribir en factorización completa.**\n$$A_{\\text{marco}} = 4(x + 1) \\cdot 2x = 8x(x + 1)\\text{ cm}^2$$',
        '**Paso 4: Verificar expandiendo y evaluando en $x = 1$.**\nMarco con $x = 1$: $5^2 - 3^2 = 25 - 9 = 16$.\nFórmula: $8(1)(2) = 16$. ✓ Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En preguntas de «factorización **completa**», observa la diferencia entre $4x(2x + 2)$ y $8x(x + 1)$: ambas son algebraicamente iguales, pero **solo $8x(x + 1)$ está completamente factorizada**.\n\n**Análisis de distractores:**\n• **Opción A ($4x^2$):** Resta los lados primero y luego eleva al cuadrado: $[(3x+2)-(x+2)]^2 = (2x)^2 = 4x^2$, un error conceptual grave.\n• **Opción C ($4x(2x + 2)$):** Es equivalente numéricamente, pero queda **incompleta** porque $(2x + 2)$ aún admite factor común $2$.\n• **Opción D ($(2x)(4x + 2)$):** Olvida sumar $+2$ con $+2$ en el factor $(A + B)$, escribiendo $4x + 2$ en vez de $4x + 4$.'
    },
    {
      id: 'g-alg2-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'Un número real $x \\neq 0$ satisface la condición $x - \\dfrac{1}{x} = 4$. ¿Cuál es el valor numérico exacto de $x^2 + \\dfrac{1}{x^2}$?',
      options: [
        { id: 'A', text: '$14$' },
        { id: 'B', text: '$16$' },
        { id: 'C', text: '$18$' },
        { id: 'D', text: '$20$' }
      ],
      correct: 'C',
      hint: 'Eleva **ambos lados** de la igualdad $x - \\frac{1}{x} = 4$ al cuadrado; observa qué ocurre con el doble producto $-2 \\cdot x \\cdot \\frac{1}{x}$.',
      answer: 'C) $18$',
      steps: [
        '**Paso 1: Elevar ambos miembros de la ecuación al cuadrado.**\n$$\\left(x - \\dfrac{1}{x}\\right)^2 = 4^2$$',
        '**Paso 2: Desarrollar el cuadrado de binomio en el lado izquierdo.**\n$$x^2 - 2 \\cdot x \\cdot \\dfrac{1}{x} + \\dfrac{1}{x^2} = 16$$\nComo $x \\neq 0$, el producto $x \\cdot \\dfrac{1}{x}$ se simplifica exactamente a $1$:\n$$x^2 - 2 + \\dfrac{1}{x^2} = 16$$',
        '**Paso 3: Despejar la expresión pedida sumando $2$ a ambos lados.**\n$$x^2 + \\dfrac{1}{x^2} = 16 + 2 = 18$$\nLa respuesta correcta es **$18$** (Alternativa C).'
      ],
      demreTip: '**Estrategia DEMRE:** La identidad $\\left(x \\pm \\frac{1}{x}\\right)^2 = x^2 + \\frac{1}{x^2} \\pm 2$ es un clásico de Puntaje Nacional: memoriza que con signo **menos** debes **sumar $2$**, y con signo **más** debes **restar $2$**.\n\n**Análisis de distractores:**\n• **Opción A ($14$):** Resta $2$ en lugar de sumarlo ($16 - 2 = 14$), confundiendo el signo del doble producto.\n• **Opción B ($16$):** Aplica el «sueño del novato» $\\left(x - \\frac{1}{x}\\right)^2 = x^2 + \\frac{1}{x^2}$, olvidando el término $-2$.\n• **Opción D ($20$):** Duplica incorrectamente el término central ($16 + 4 = 20$).'
    }
  ]
};

export default PRODUCTOS_FACT_CHAPTER;
