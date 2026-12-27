/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo II: Álgebra y Funciones
 * Capítulo 03: Proporcionalidad Directa e Inversa
 */

const PROPORCIONALIDAD_DIRECTA_SVG = `
<svg viewBox="0 0 760 228" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de proporcionalidad directa: recta que pasa por el origen con pendiente k = y/x">
  <rect x="0" y="0" width="760" height="228" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="26" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">PROPORCIONALIDAD DIRECTA · y = kx (RECTA QUE PASA POR EL ORIGEN)</text>

  <!-- Plano cartesiano -->
  <g transform="translate(86, 48)">
    <!-- Grilla -->
    <g stroke="#E5DEC9" stroke-width="1">
      <line x1="0" y1="0" x2="260" y2="0"/><line x1="0" y1="35" x2="260" y2="35"/>
      <line x1="0" y1="70" x2="260" y2="70"/><line x1="0" y1="105" x2="260" y2="105"/>
      <line x1="65" y1="0" x2="65" y2="140"/><line x1="130" y1="0" x2="130" y2="140"/>
      <line x1="195" y1="0" x2="195" y2="140"/><line x1="260" y1="0" x2="260" y2="140"/>
    </g>
    <!-- Ejes -->
    <line x1="0" y1="140" x2="274" y2="140" stroke="#1C1917" stroke-width="1.8"/>
    <polygon points="272,135 272,145 282,140" fill="#1C1917"/>
    <line x1="0" y1="140" x2="0" y2="-8" stroke="#1C1917" stroke-width="1.8"/>
    <polygon points="-5,-6 5,-6 0,-16" fill="#1C1917"/>
    <!-- Recta y = 2x (cada unidad x = 65px, y = 2 -> 35px) -->
    <line x1="0" y1="140" x2="260" y2="0" stroke="#16382C" stroke-width="2.6"/>
    <!-- Triángulos de razón constante -->
    <polyline points="65,105 130,105 130,70" fill="none" stroke="#A67C37" stroke-width="1.4" stroke-dasharray="4 3"/>
    <text x="98" y="120" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#8C6528">+1</text>
    <text x="136" y="92" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#8C6528">+k</text>
    <!-- Puntos -->
    <g fill="#16382C" stroke="#FBF8F2" stroke-width="1.5">
      <circle cx="0" cy="140" r="4.5"/><circle cx="65" cy="105" r="4.5"/>
      <circle cx="130" cy="70" r="4.5"/><circle cx="195" cy="35" r="4.5"/>
      <circle cx="260" cy="0" r="4.5"/>
    </g>
    <g font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#1C1917" text-anchor="middle">
      <text x="0" y="156">0</text><text x="65" y="156">1</text><text x="130" y="156">2</text><text x="195" y="156">3</text><text x="260" y="156">4</text>
      <text x="-12" y="143" text-anchor="end">0</text><text x="-12" y="108" text-anchor="end">2</text><text x="-12" y="73" text-anchor="end">4</text><text x="-12" y="38" text-anchor="end">6</text><text x="-12" y="4" text-anchor="end">8</text>
    </g>
    <text x="285" y="144" font-family="Newsreader, Georgia, serif" font-size="14" font-weight="700" font-style="italic" fill="#1C1917">x</text>
    <text x="-14" y="-12" font-family="Newsreader, Georgia, serif" font-size="14" font-weight="700" font-style="italic" fill="#1C1917">y</text>
    <text x="200" y="21" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#16382C">(3, 6)</text>
  </g>

  <!-- Panel derecho -->
  <rect x="415" y="50" width="318" height="152" rx="10" fill="#FFFFFF" stroke="#DFD5C3" stroke-width="1.4"/>
  <text x="574" y="76" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C">CUOCIENTE CONSTANTE: y / x = k = 2</text>
  <line x1="435" y1="86" x2="713" y2="86" stroke="#DFD5C3" stroke-width="1"/>
  <g font-family="IBM Plex Mono, monospace" font-size="11" fill="#1C1917" text-anchor="middle">
    <text x="470" y="110" font-weight="700">x</text><text x="520" y="110">1</text><text x="570" y="110">2</text><text x="620" y="110">3</text><text x="670" y="110">4</text>
    <line x1="445" y1="118" x2="700" y2="118" stroke="#DFD5C3" stroke-width="1"/>
    <text x="470" y="137" font-weight="700">y</text><text x="520" y="137">2</text><text x="570" y="137">4</text><text x="620" y="137">6</text><text x="670" y="137">8</text>
    <line x1="445" y1="145" x2="700" y2="145" stroke="#DFD5C3" stroke-width="1"/>
    <text x="470" y="164" font-weight="700" fill="#16382C">y/x</text>
    <text x="520" y="164" font-weight="700" fill="#16382C">2</text><text x="570" y="164" font-weight="700" fill="#16382C">2</text>
    <text x="620" y="164" font-weight="700" fill="#16382C">2</text><text x="670" y="164" font-weight="700" fill="#16382C">2</text>
  </g>
  <text x="574" y="188" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.2" fill="#5A5347">¡Obligatorio pasar por el punto (0, 0)!</text>
</svg>`;

const PROPORCIONALIDAD_INVERSA_SVG = `
<svg viewBox="0 0 760 228" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de proporcionalidad inversa: hipérbola equilátera xy = k con rectángulos de área constante">
  <rect x="0" y="0" width="760" height="228" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="26" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#7D2638" letter-spacing="0.06em">PROPORCIONALIDAD INVERSA · x · y = k (HIPÉRBOLA EQUILÁTERA)</text>

  <!-- Plano cartesiano -->
  <g transform="translate(86, 48)">
    <!-- Escala: x in [0,8] -> 32px/u (256px); y in [0,12] -> 11.5px/u (138px) -->
    <!-- Rectángulos de área constante k = 12 -->
    <rect x="0" y="0" width="32" height="138" fill="#F7E9EC" fill-opacity="0.55" stroke="#7D2638" stroke-width="1" stroke-dasharray="3 2"/>
    <rect x="0" y="92" width="96" height="46" fill="#E8F2EE" fill-opacity="0.55" stroke="#16382C" stroke-width="1" stroke-dasharray="3 2"/>
    <!-- Grilla -->
    <g stroke="#E5DEC9" stroke-width="0.9">
      <line x1="64" y1="0" x2="64" y2="138"/><line x1="128" y1="0" x2="128" y2="138"/>
      <line x1="192" y1="0" x2="192" y2="138"/><line x1="256" y1="0" x2="256" y2="138"/>
      <line x1="0" y1="46" x2="256" y2="46"/><line x1="0" y1="92" x2="256" y2="92"/>
    </g>
    <!-- Ejes -->
    <line x1="0" y1="138" x2="274" y2="138" stroke="#1C1917" stroke-width="1.8"/>
    <polygon points="272,133 272,143 282,138" fill="#1C1917"/>
    <line x1="0" y1="138" x2="0" y2="-8" stroke="#1C1917" stroke-width="1.8"/>
    <polygon points="-5,-6 5,-6 0,-16" fill="#1C1917"/>
    <!-- Hipérbola xy = 12: (1,12)->(32,0), (2,6)->(64,69), (3,4)->(96,92), (4,3)->(128,103.5), (6,2)->(192,115), (8,1.5)->(256,120.75) -->
    <path d="M 32 0 C 42 40, 52 58, 64 69 C 78 82, 86 87, 96 92 C 110 98, 120 101, 128 103.5 C 155 110, 175 113, 192 115 C 218 118, 240 120, 258 121" fill="none" stroke="#7D2638" stroke-width="2.6"/>
    <!-- Puntos -->
    <g fill="#7D2638" stroke="#FBF8F2" stroke-width="1.5">
      <circle cx="32" cy="0" r="4.3"/><circle cx="64" cy="69" r="4.3"/>
      <circle cx="96" cy="92" r="4.3"/><circle cx="128" cy="103.5" r="4.3"/>
      <circle cx="192" cy="115" r="4.3"/>
    </g>
    <g font-family="IBM Plex Mono, monospace" font-size="9.2" fill="#1C1917" text-anchor="middle">
      <text x="0" y="154">0</text><text x="64" y="154">2</text><text x="128" y="154">4</text><text x="192" y="154">6</text><text x="256" y="154">8</text>
      <text x="-12" y="141" text-anchor="end">0</text><text x="-12" y="95" text-anchor="end">4</text><text x="-12" y="49" text-anchor="end">8</text><text x="-12" y="5" text-anchor="end">12</text>
    </g>
    <text x="48" y="121" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#16382C" text-anchor="middle">Área = 12</text>
    <text x="285" y="142" font-family="Newsreader, Georgia, serif" font-size="14" font-weight="700" font-style="italic" fill="#1C1917">x</text>
    <text x="-14" y="-12" font-family="Newsreader, Georgia, serif" font-size="14" font-weight="700" font-style="italic" fill="#1C1917">y</text>
  </g>

  <!-- Panel derecho -->
  <rect x="415" y="50" width="318" height="152" rx="10" fill="#FFFFFF" stroke="#DFD5C3" stroke-width="1.4"/>
  <text x="574" y="76" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#7D2638">PRODUCTO CONSTANTE: x · y = k = 12</text>
  <line x1="435" y1="86" x2="713" y2="86" stroke="#DFD5C3" stroke-width="1"/>
  <g font-family="IBM Plex Mono, monospace" font-size="11" fill="#1C1917" text-anchor="middle">
    <text x="470" y="110" font-weight="700">x</text><text x="520" y="110">1</text><text x="570" y="110">2</text><text x="620" y="110">3</text><text x="670" y="110">6</text>
    <line x1="445" y1="118" x2="700" y2="118" stroke="#DFD5C3" stroke-width="1"/>
    <text x="470" y="137" font-weight="700">y</text><text x="520" y="137">12</text><text x="570" y="137">6</text><text x="620" y="137">4</text><text x="670" y="137">2</text>
    <line x1="445" y1="145" x2="700" y2="145" stroke="#DFD5C3" stroke-width="1"/>
    <text x="470" y="164" font-weight="700" fill="#7D2638">x·y</text>
    <text x="520" y="164" font-weight="700" fill="#7D2638">12</text><text x="570" y="164" font-weight="700" fill="#7D2638">12</text>
    <text x="620" y="164" font-weight="700" fill="#7D2638">12</text><text x="670" y="164" font-weight="700" fill="#7D2638">12</text>
  </g>
  <text x="574" y="188" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.2" fill="#5A5347">¡Curva asíntota: jamás toca los ejes x ni y!</text>
</svg>`;

const DIAGNOSTICO_GRAFICOS_SVG = `
<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparación visual de cuatro gráficos: directa, afín no proporcional, inversa y recta decreciente no inversa">
  <rect x="0" y="0" width="760" height="190" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <text x="26" y="25" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">DIAGNÓSTICO VISUAL PAES · NO TE DEJES ENGAÑAR POR LA FORMA DEL GRÁFICO</text>

  <!-- 1. Directa -->
  <g transform="translate(30, 44)">
    <rect x="0" y="0" width="160" height="126" rx="8" fill="#FFFFFF" stroke="#16382C" stroke-width="1.4"/>
    <line x1="24" y1="90" x2="140" y2="90" stroke="#1C1917" stroke-width="1.2"/>
    <line x1="24" y1="90" x2="24" y2="18" stroke="#1C1917" stroke-width="1.2"/>
    <line x1="24" y1="90" x2="128" y2="24" stroke="#16382C" stroke-width="2.4"/>
    <circle cx="24" cy="90" r="3.6" fill="#16382C"/>
    <text x="80" y="108" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="700" fill="#16382C">✓ Directa (y = kx)</text>
    <text x="80" y="120" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#5A5347">Recta que pasa por (0, 0)</text>
  </g>

  <!-- 2. Afín (NO directa) -->
  <g transform="translate(210, 44)">
    <rect x="0" y="0" width="160" height="126" rx="8" fill="#FFFFFF" stroke="#A67C37" stroke-width="1.4"/>
    <line x1="24" y1="90" x2="140" y2="90" stroke="#1C1917" stroke-width="1.2"/>
    <line x1="24" y1="90" x2="24" y2="18" stroke="#1C1917" stroke-width="1.2"/>
    <line x1="24" y1="64" x2="128" y2="20" stroke="#A67C37" stroke-width="2.4"/>
    <circle cx="24" cy="64" r="3.6" fill="#A67C37"/>
    <text x="80" y="108" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="700" fill="#8C6528">✗ NO es directa</text>
    <text x="80" y="120" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#5A5347">No pasa por el origen (0, 0)</text>
  </g>

  <!-- 3. Inversa -->
  <g transform="translate(390, 44)">
    <rect x="0" y="0" width="160" height="126" rx="8" fill="#FFFFFF" stroke="#7D2638" stroke-width="1.4"/>
    <line x1="24" y1="90" x2="140" y2="90" stroke="#1C1917" stroke-width="1.2"/>
    <line x1="24" y1="90" x2="24" y2="18" stroke="#1C1917" stroke-width="1.2"/>
    <path d="M 38 22 C 44 58, 66 76, 134 83" fill="none" stroke="#7D2638" stroke-width="2.4"/>
    <text x="80" y="108" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="700" fill="#7D2638">✓ Inversa (x·y = k)</text>
    <text x="80" y="120" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#5A5347">Hipérbola (no toca los ejes)</text>
  </g>

  <!-- 4. Recta decreciente (NO inversa) -->
  <g transform="translate(570, 44)">
    <rect x="0" y="0" width="160" height="126" rx="8" fill="#FFFFFF" stroke="#5A5347" stroke-width="1.4"/>
    <line x1="24" y1="90" x2="140" y2="90" stroke="#1C1917" stroke-width="1.2"/>
    <line x1="24" y1="90" x2="24" y2="18" stroke="#1C1917" stroke-width="1.2"/>
    <line x1="24" y1="26" x2="128" y2="90" stroke="#5A5347" stroke-width="2.4"/>
    <circle cx="128" cy="90" r="3.6" fill="#5A5347"/>
    <text x="80" y="108" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="700" fill="#1C1917">✗ NO es inversa</text>
    <text x="80" y="120" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#5A5347">Es recta y corta los ejes</text>
  </g>
</svg>`;

const PROPORCIONALIDAD_CHAPTER = {
  id: 'm1-alg-proporcionalidad',
  axisId: 'm1-algebra',
  chapterNum: '03',
  volumeTitle: 'Tomo II · Eje de Álgebra y Funciones',
  unit: 'Proporcionalidad',
  title: 'Proporcionalidad Directa e Inversa',
  symbol: '∝',
  subtitle: 'Razones, proporciones, constante de proporcionalidad, gráficos (recta por el origen e hipérbola), escalas, reparto y proporcionalidad compuesta PAES.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '50–65 min',
  demreWeight: 'Muy alta frecuencia PAES M1 (4–6 ítems directos cada admisión)',
  symbology: [
    { symbol: '$a : b \\; / \\; \\frac{a}{b}$', reading: 'Razón entre $a$ y $b$', meaning: 'Comparación por cuociente entre dos cantidades ($b \\neq 0$). $a$ es antecedente y $b$ consecuente.' },
    { symbol: '$a : b = c : d$', reading: 'Proporción', meaning: 'Igualdad entre dos razones. Cumple la propiedad fundamental $a \\cdot d = b \\cdot c$.' },
    { symbol: '$a : b : c$', reading: 'Razón múltiple', meaning: 'Relación simultánea de tres cantidades: se modelan como $ak,\\; bk,\\; ck$ con $k > 0$.' },
    { symbol: '$k$', reading: 'Constante de proporcionalidad', meaning: 'Valor invariante ($k \\neq 0$) que vincula dos magnitudes: $y/x = k$ (directa) o $x \\cdot y = k$ (inversa).' },
    { symbol: '$\\propto$', reading: 'Directamente proporcional a', meaning: 'Se lee «$y$ es proporcional a $x$», equivalente a $y = k \\cdot x$.' },
    { symbol: '$y = k \\cdot x$', reading: 'Modelo directo', meaning: 'Si $x$ se multiplica por $n$, entonces $y$ también se multiplica por $n$. Su gráfico es recta por $(0,0)$.' },
    { symbol: '$x \\cdot y = k$', reading: 'Modelo inverso', meaning: 'Equivale a $y = \\frac{k}{x}$. Si $x$ se multiplica por $n$, $y$ se **divide** por $n$. Su gráfico es una hipérbola.' },
    { symbol: '$1 : E$', reading: 'Escala de plano o mapa', meaning: '$1$ unidad medida en el dibujo representa $E$ unidades iguales en la realidad.' },
    { symbol: '$1 : E^2$', reading: 'Factor de escala en áreas', meaning: 'Si las longitudes escalan por $E$, las **superficies** (áreas) escalan por $E^2$.' },
    { symbol: '$\\Delta y / \\Delta x$', reading: 'Tasa constante', meaning: 'En proporcionalidad directa coincide con la pendiente y con $k = y/x$.' },
    { symbol: '$\\neq 0$', reading: 'Restricción no nula', meaning: 'Ni el denominador ni la constante $k$ pueden valer cero en relaciones proporcionales.' }
  ],
  objectives: [
    'Aplicar la propiedad fundamental de las proporciones y la constante auxiliar $k$ en razones múltiples y repartos proporcionales.',
    'Distinguir con rigor entre proporcionalidad directa ($y/x = k$), inversa ($x \\cdot y = k$) y relaciones NO proporcionales a partir de tablas, ecuaciones y gráficos.',
    'Interpretar y construir gráficos cartesianos: recta por el origen para directa e hipérbola equilátera para inversa.',
    'Resolver problemas de escalas en mapas y planos convirtiendo correctamente unidades de longitud ($\\text{cm} \\to \\text{m} \\to \\text{km}$) y área ($E^2$).',
    'Resolver problemas de proporcionalidad compuesta (obreros, días, producción, caudales) y analizar la validez de procedimientos tipo DEMRE.'
  ],
  sections: [
    {
      id: 'sec-3-1',
      num: '3.1',
      title: 'Razones, proporciones y constante auxiliar k',
      summary: 'Estructura de una razón, propiedad fundamental de productos cruzados y resolución inmediata de razones triples.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Una **razón** compara dos magnitudes mediante un cuociente ($a : b = \\frac{a}{b}$, con $b \\neq 0$). Por ejemplo, si en un curso hay $12$ mujeres y $18$ hombres, la razón de mujeres a hombres es $12 : 18 = 2 : 3$ (por cada $2$ mujeres hay $3$ hombres). Una **proporción** es la igualdad de dos razones.'
        },
        {
          type: 'definition',
          label: 'Teorema 3.1 · Propiedad fundamental de las proporciones',
          text: 'En toda proporción $\\dfrac{a}{b} = \\dfrac{c}{d}$ (con $b \\neq 0,\\; d \\neq 0$), el producto de los **extremos** es igual al producto de los **medios**:\n$$\\frac{a}{b} = \\frac{c}{d} \\iff a \\cdot d = b \\cdot c$$\n**Propiedad de composición (suma de razones):** si $\\frac{a}{b} = \\frac{c}{d} = k$, entonces $\\frac{a + c}{b + d} = k$.'
        },
        {
          type: 'strategy',
          label: 'Estrategia PAES · La llave maestra «k» en razones múltiples',
          text: 'Cuando un enunciado afirma «los lados $a, b, c$ están en la razón $3 : 4 : 5$», escribe de inmediato **$a = 3k,\\; b = 4k,\\; c = 5k$**. Si te dan el perímetro ($72\\text{ cm}$), planteas $3k + 4k + 5k = 72 \\implies 12k = 72 \\implies k = 6$, y los lados son $18, 24$ y $30\\text{ cm}$.'
        }
      ]
    },
    {
      id: 'sec-3-2',
      num: '3.2',
      title: 'Proporcionalidad directa: tabla, ecuación y gráfica',
      summary: 'Cuándo dos magnitudes son directamente proporcionales, significado de la constante k y forma obligatoria de su gráfico.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Dos variables $x$ e $y$ son **directamente proporcionales** cuando aumentan o disminuyen **en el mismo factor**: si $x$ se duplica, $y$ se duplica; si $x$ se reduce a la tercera parte, $y$ también se reduce a la tercera parte. Equivalentemente, su **cuociente es siempre constante**.'
        },
        {
          type: 'definition',
          label: 'Definición 3.2 · Proporcionalidad directa',
          text: '$y$ es directamente proporcional a $x$ si existe una constante real $k \\neq 0$ tal que:\n$$\\frac{y}{x} = k \\quad (x \\neq 0) \\qquad \\iff \\qquad y = k \\cdot x$$\n**Propiedad gráfica:** su representación en el plano cartesiano es una **línea recta que pasa estrictamente por el origen $(0, 0)$**.'
        },
        {
          type: 'svg',
          caption: 'Figura 3.1 — Ejemplo de proporcionalidad directa con $k = 2$. Todos los pares $(x, y)$ comparten el mismo cuociente $y/x = 2$ y se alinean hacia el origen $(0, 0)$.',
          markup: PROPORCIONALIDAD_DIRECTA_SVG
        },
        {
          type: 'property',
          label: 'Aplicaciones típicas de proporcionalidad directa en PAES',
          text: '• **Compra sin cargo fijo:** costo total vs. kilogramos de fruta ($k$ = precio por kg).\n• **Velocidad constante:** distancia recorrida vs. tiempo ($k$ = rapidez).\n• **Recetas e ingredientes:** gramos de harina vs. porciones.\n• **Porcentajes:** impuesto o interés simple vs. monto base.'
        }
      ]
    },
    {
      id: 'sec-3-3',
      num: '3.3',
      title: 'Proporcionalidad inversa: tabla, ecuación y gráfica',
      summary: 'Producto constante x·y = k, lectura de la hipérbola equilátera y significado de los rectángulos de igual área.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Dos variables $x$ e $y$ son **inversamente proporcionales** cuando al multiplicar una por un número positivo $n$, la otra se **divide** por ese mismo número $n$. Por ejemplo, si duplicas el número de pintores (trabajando al mismo ritmo), el tiempo para pintar una casa se reduce a la mitad.'
        },
        {
          type: 'definition',
          label: 'Definición 3.3 · Proporcionalidad inversa',
          text: '$y$ es inversamente proporcional a $x$ si existe una constante $k \\neq 0$ tal que:\n$$x \\cdot y = k \\qquad \\iff \\qquad y = \\frac{k}{x} \\quad (x \\neq 0)$$\n**Propiedad gráfica:** para $x > 0$ y $k > 0$, su gráfico es la rama de una **hipérbola equilátera** decreciente y curva que **se aproxima a ambos ejes sin tocarlos nunca** (asíntotas).'
        },
        {
          type: 'svg',
          caption: 'Figura 3.2 — Hipérbola $x \\cdot y = 12$. Cada punto sobre la curva forma con los ejes un rectángulo de exactamente la misma área ($12$).',
          markup: PROPORCIONALIDAD_INVERSA_SVG
        },
        {
          type: 'property',
          label: 'Aplicaciones típicas de proporcionalidad inversa en PAES',
          text: '• **Trabajo con igual eficiencia:** número de obreros vs. días para terminar una obra ($k$ = días-hombre totales).\n• **Movimiento de distancia fija:** rapidez vs. tiempo de viaje ($k$ = distancia total).\n• **Engranajes y poleas acoplados:** número de dientes vs. número de vueltas ($D_1 \\cdot V_1 = D_2 \\cdot V_2$).\n• **Llaves de llenado y raciones:** caudal vs. tiempo de llenado, o personas vs. días de alimento.'
        }
      ]
    },
    {
      id: 'sec-3-4',
      num: '3.4',
      title: 'Diagnóstico crítico: directa vs. inversa vs. NO proporcional',
      summary: 'La trampa favorita del DEMRE: distinguir relaciones afines (con cargo fijo) o decrecientes lineales que NO son proporcionales.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuidado: **«si una sube, la otra sube» NO garantiza proporcionalidad directa**, y **«si una sube, la otra baja» NO garantiza proporcionalidad inversa**. El único test infalible es verificar si el **cuociente** $y/x$ o el **producto** $x \\cdot y$ se mantiene idéntico en **todas** las filas de la tabla.'
        },
        {
          type: 'svg',
          caption: 'Figura 3.3 — Comparación directa de los cuatro perfiles gráficos más preguntados en la PAES M1.',
          markup: DIAGNOSTICO_GRAFICOS_SVG
        },
        {
          type: 'table',
          caption: 'Tabla 3.1 — Test rápido para clasificar cualquier relación tabular o algebraica',
          headers: ['Criterio', 'Proporcionalidad Directa', 'Proporcionalidad Inversa', 'NO Proporcional (ej.)'],
          rows: [
            ['Ecuación', '$y = k \\cdot x$', '$x \\cdot y = k \\iff y = \\frac{k}{x}$', '$y = 2x + 5$ o $y = x^2$'],
            ['Test en tabla', '$y_1/x_1 = y_2/x_2 = k$', '$x_1 y_1 = x_2 y_2 = k$', 'Ni $y/x$ ni $xy$ son constantes'],
            ['Si $x$ se duplica', '$y$ se **duplica** ($2y$)', '$y$ se **divide en $2$** ($y/2$)', 'No respeta factor simple'],
            ['Paso por $(0, 0)$', '**Sí, obligatorio**', '**No existe** en $x = 0$', 'Ej.: taxi $y = 500 + 300x$'],
            ['Ejemplo real', 'Litros de bencina y precio', 'Velocidad y tiempo (dist. fija)', 'Edad y estatura; lado y área']
          ]
        }
      ]
    },
    {
      id: 'sec-3-5',
      num: '3.5',
      title: 'Reparto proporcional y escalas en mapas y planos',
      summary: 'División de un total de forma directa o inversamente proporcional y conversión segura de centímetros a metros y kilómetros.',
      blocks: [
        {
          type: 'paragraph',
          text: 'El **reparto proporcional** divide una cantidad total $T$ entre varias partes respetando un criterio de proporcionalidad (por ejemplo, según lo que aportó cada persona al comprar un premio).'
        },
        {
          type: 'list',
          items: [
            '**Reparto directamente proporcional a $a, b, c$:** cada parte recibe $ak, bk, ck$, donde $k = \\dfrac{T}{a + b + c}$.',
            '**Reparto inversamente proporcional a $a, b, c$:** equivale a repartir **directamente** según los recíprocos $\\dfrac{1}{a}, \\dfrac{1}{b}, \\dfrac{1}{c}$ (amplifica por el MCM para trabajar con enteros).',
            '**Escala lineal ($1 : E$):** $\\text{Escala} = \\dfrac{\\text{Medida en el plano}}{\\text{Medida real}}$ (ambas en la **misma unidad**).',
            '**Conversiones clave:** $1\\text{ m} = 100\\text{ cm}$; $1\\text{ km} = 1.000\\text{ m} = 100.000\\text{ cm}$ ($10^5\\text{ cm}$).',
            '**Escala de áreas:** si un plano está a escala $1 : E$, entonces $\\dfrac{A_{\\text{plano}}}{A_{\\text{real}}} = \\left(\\dfrac{1}{E}\\right)^2 = \\dfrac{1}{E^2}$.'
          ]
        }
      ]
    },
    {
      id: 'sec-3-6',
      num: '3.6',
      title: 'Proporcionalidad compuesta y tasas de trabajo',
      summary: 'Cómo analizar problemas con tres o más variables (obreros, días, horas, producción) sin memorizar recetas frágiles.',
      blocks: [
        {
          type: 'paragraph',
          text: 'En problemas con **tres o más variables** (por ejemplo: trabajadores, cajas producidas y días de trabajo), el secreto profesional es **evaluar cada variable respecto de la incógnita manteniendo fijas todas las demás**, o aún mejor, encontrar la **tasa unitaria por persona y día**.'
        },
        {
          type: 'formula',
          label: 'Fórmula invariante · Tasa de trabajo constante',
          text: '$$\\frac{\\text{Producción}}{\\text{Trabajadores} \\cdot \\text{Días} \\cdot \\text{Horas/día}} = \\text{tasa constante (por persona-hora)}$$'
        },
        {
          type: 'strategy',
          label: 'Estrategia PAES · Resuelve en dos pasos con la tasa unitaria',
          text: 'En vez de armar una regla de tres compuesta confusa, pregunta: *«¿cuánto produce **1 trabajador en 1 día**?»*. Luego multiplica por el nuevo número de trabajadores y los nuevos días. Esta idea es inmune a errores de inversión y resuelve en segundos ítems como el oficial DEMRE de cosecha de uvas.'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'ex-3-1',
      code: 'Ejemplo 3.1',
      title: 'Reparto proporcional directo por aportes',
      difficulty: 'Básico',
      statement: 'Tres socios aportan \\$200.000, \\$300.000 y \\$500.000 para iniciar un emprendimiento. Al final del mes obtienen una utilidad de \\$2.400.000 que deciden repartir en forma **directamente proporcional** a sus aportes. ¿Cuánto recibe el socio que aportó más?',
      steps: [
        '**Paso 1: Simplificar la razón de los aportes.**\nDividiendo los tres montos por $100.000$:\n$$200.000 : 300.000 : 500.000 = 2 : 3 : 5$$',
        '**Paso 2: Plantear con la constante $k$ y hallar su valor.**\n$$2k + 3k + 5k = 2.400.000 \\implies 10k = 2.400.000 \\implies k = 240.000$$',
        '**Paso 3: Calcular la parte del mayor socio ($5k$).**\n$$5 \\cdot 240.000 = \\$1.200.000$$\n(Verificación: los otros reciben \\$480.000 y \\$720.000; suma $= 2.400.000$. ✓)'
      ],
      answer: '\\$1.200.000.',
      takeaway: 'Simplificar la razón antes de plantear la suma hace que los números queden pequeños y fáciles de calcular mentalmente.'
    },
    {
      id: 'ex-3-2',
      code: 'Ejemplo 3.2',
      title: 'Construir el modelo de proporcionalidad directa desde una tabla',
      difficulty: 'Básico',
      statement: 'La tabla muestra la masa de azúcar $y$ (en gramos) necesaria para preparar $x$ porciones de un postre en proporcionalidad directa.\n\n| Porciones ($x$) | $4$ | $6$ | $10$ | $b$ |\n|:---:|:---:|:---:|:---:|:---:|\n| Azúcar ($y$, g) | $140$ | $a$ | $350$ | $525$ |\n\nDetermina la constante $k$ y los valores de $a$ y $b$.',
      steps: [
        '**Paso 1: Obtener la constante $k = y/x$ usando una columna completa.**\n$$k = \\dfrac{140}{4} = 35\\text{ g/porción}$$\nVerificamos con la tercera columna: $\\dfrac{350}{10} = 35$. ✓',
        '**Paso 2: Calcular $a$ usando $y = 35x$.**\nPara $x = 6$: $a = 35 \\cdot 6 = 210\\text{ g}$.',
        '**Paso 3: Calcular $b$ despejando $x = y/35$.**\nPara $y = 525$: $b = \\dfrac{525}{35} = 15\\text{ porciones}$.'
      ],
      answer: '$k = 35\\text{ g/porción}$, $a = 210\\text{ g}$ y $b = 15$ porciones.',
      takeaway: 'Confirmar $k$ en al menos dos columnas completas asegura que efectivamente la tabla corresponde a proporcionalidad directa.'
    },
    {
      id: 'ex-3-3',
      code: 'Ejemplo 3.3',
      title: 'Proporcionalidad inversa: engranajes acoplados',
      difficulty: 'Intermedio',
      statement: 'Dos ruedas dentadas acopladas giran juntas sin resbalar. La rueda A tiene $24$ dientes y da $30$ vueltas por minuto. Si la rueda B tiene $40$ dientes, ¿cuántas vueltas por minuto da la rueda B?',
      steps: [
        '**Paso 1: Reconocer el tipo de proporcionalidad.**\nMientras **más dientes** tiene una rueda, **menos vueltas** necesita para avanzar el mismo número de dientes engranados: es **proporcionalidad inversa**.',
        '**Paso 2: Igualar el producto constante $D_A \\cdot V_A = D_B \\cdot V_B$.**\n$$24 \\cdot 30 = 40 \\cdot V_B \\implies 720 = 40 \\cdot V_B$$',
        '**Paso 3: Despejar $V_B$.**\n$$V_B = \\dfrac{720}{40} = 18\\text{ vueltas/min}$$\n(Sentido físico: la rueda B es más grande, por lo tanto gira más lento: $18 < 30$. ✓)'
      ],
      answer: '$18$ vueltas por minuto.',
      takeaway: 'En ruedas/engranajes acoplados, el producto **dientes × vueltas** es siempre constante porque ambas pasan por el mismo número de dientes en el mismo tiempo.'
    },
    {
      id: 'ex-3-4',
      code: 'Ejemplo 3.4',
      title: 'Escala en mapa cartográfico con conversión a kilómetros',
      difficulty: 'Tipo PAES',
      statement: 'En un mapa confeccionado a escala $1 : 250.000$, la distancia recta entre dos ciudades mide $6,4\\text{ cm}$. ¿Cuál es la distancia real en kilómetros entre ambas ciudades?',
      steps: [
        '**Paso 1: Interpretar la escala $1 : 250.000$.**\n$1\\text{ cm}$ en el mapa equivale a $250.000\\text{ cm}$ en la realidad.',
        '**Paso 2: Convertir la equivalencia a kilómetros (ahorra ceros).**\nComo $1\\text{ km} = 100.000\\text{ cm}$:\n$$250.000\\text{ cm} = \\dfrac{250.000}{100.000} = 2,5\\text{ km}$$\nPor lo tanto, **$1\\text{ cm}$ del mapa representa $2,5\\text{ km}$ reales**.',
        '**Paso 3: Multiplicar por la distancia medida en el mapa.**\n$$d_{\\text{real}} = 6,4 \\cdot 2,5 = 16\\text{ km}$$'
      ],
      answer: '$16\\text{ km}$.',
      takeaway: 'Convertir primero el denominador de la escala a kilómetros (corriendo la coma $5$ lugares a la izquierda) simplifica enormemente el cálculo.'
    },
    {
      id: 'ex-3-5',
      code: 'Ejemplo 3.5',
      title: 'Proporcionalidad compuesta por tasa unitaria',
      difficulty: 'Avanzado',
      statement: 'En una fábrica, $6$ máquinas idénticas imprimen $1.800$ folletos en $5$ horas trabajando al mismo ritmo. ¿Cuántas horas tardarán $9$ de esas máquinas en imprimir $2.700$ folletos?',
      steps: [
        '**Paso 1: Calcular la tasa unitaria ($1$ máquina en $1$ hora).**\n$$\\text{Tasa} = \\dfrac{1.800}{6 \\cdot 5} = \\dfrac{1.800}{30} = 60\\text{ folletos/(máquina}\\cdot\\text{hora)}$$',
        '**Paso 2: Calcular la producción conjunta de las $9$ máquinas por hora.**\n$$9 \\cdot 60 = 540\\text{ folletos/hora}$$',
        '**Paso 3: Determinar el tiempo necesario para $2.700$ folletos.**\n$$t = \\dfrac{2.700}{540} = 5\\text{ horas}$$\n(Comprobación elegante: las máquinas se multiplicaron por $1,5$ y la producción también por $1,5$, por lo tanto el tiempo se mantiene en $5\\text{ h}$. ✓)'
      ],
      answer: '$5$ horas.',
      takeaway: 'Llevar todo a **producción por 1 agente en 1 unidad de tiempo** elimina el riesgo de confundir razones directas con inversas.'
    }
  ],
  demreQuestionIds: ['M1-2026-28', 'M1-REG26-30', 'M1-2027-26', 'M1-2027-28'],
  traps: [
    {
      title: 'Usar regla de tres directa en un problema inverso',
      wrong: '$4$ obreros $\\to 12$ días; $8$ obreros $\\to 24$ días',
      right: '$4 \\cdot 12 = 8 \\cdot x \\implies x = 6$ días',
      explanation: 'Al aumentar obreros trabajando al mismo ritmo, los días **disminuyen**; se mantiene constante el **producto** $x \\cdot y$, no el cuociente.'
    },
    {
      title: 'Creer que toda recta creciente es proporcionalidad directa',
      wrong: 'En $y = 500 + 300x$, como es recta creciente, es directa',
      right: 'Solo es directa si pasa por $(0, 0)$ (cargo fijo $= 0$)',
      explanation: 'Un cobro con cargo fijo (bajada de bandera de taxi) es una función afín: el cuociente $y/x$ varía en cada punto.'
    },
    {
      title: 'Confundir recta decreciente con proporcionalidad inversa',
      wrong: 'Una línea recta que baja de $(0, 10)$ a $(10, 0)$ es inversa',
      right: 'La gráfica inversa es una **hipérbola** curva que jamás toca los ejes',
      explanation: 'En una recta decreciente $x + y = 10$ (suma constante), no $x \\cdot y = k$ (producto constante).'
    },
    {
      title: 'No elevar al cuadrado la escala al convertir áreas',
      wrong: 'A escala $1 : 100$, $1\\text{ cm}^2$ en el plano son $100\\text{ cm}^2$ reales',
      right: '$1\\text{ cm}^2$ equivale a $100^2 = 10.000\\text{ cm}^2 = 1\\text{ m}^2$',
      explanation: 'El área multiplica **dos** longitudes (largo y ancho), por lo que ambas se amplifican por el factor de escala $E$.'
    }
  ],
  formulas: [
    {
      groupTitle: 'Razones y proporciones fundamentales',
      items: [
        { name: 'Razón entre $a$ y $b$', expr: '$a : b = \\dfrac{a}{b} \\quad (b \\neq 0)$', note: '$a$: antecedente; $b$: consecuente' },
        { name: 'Propiedad fundamental', expr: '$\\dfrac{a}{b} = \\dfrac{c}{d} \\iff a \\cdot d = b \\cdot c$', note: 'Extremos = medios' },
        { name: 'Composición de razones', expr: '$\\dfrac{a}{b} = \\dfrac{c}{d} = k \\implies \\dfrac{a+c}{b+d} = k$', note: 'Útil para hallar totales' },
        { name: 'Razón triple', expr: '$a:b:c = p:q:r \\implies a=pk,\\; b=qk,\\; c=rk$', note: 'Con $k > 0$' },
        { name: 'Cuarta proporcional', expr: '$x = \\dfrac{b \\cdot c}{a}$', note: 'Desde $\\frac{a}{b} = \\frac{c}{x}$' }
      ]
    },
    {
      groupTitle: 'Proporcionalidad directa',
      items: [
        { name: 'Ecuación canónica', expr: '$y = k \\cdot x \\qquad (k \\neq 0)$', note: '$k$ = constante de proporcionalidad' },
        { name: 'Test tabular (cuociente)', expr: '$\\dfrac{y_1}{x_1} = \\dfrac{y_2}{x_2} = k$', note: 'Invariante en todas las columnas' },
        { name: 'Factor de escala', expr: '$x \\mapsto m \\cdot x \\implies y \\mapsto m \\cdot y$', note: 'Duplicar $x$ duplica $y$' },
        { name: 'Regla de tres directa', expr: '$x_2 = \\dfrac{x_1 \\cdot y_2}{y_1}$', note: 'Productos cruzados iguales' },
        { name: 'Gráfico característico', expr: 'Recta que pasa por $(0, 0)$', note: 'Pendiente igual a $k$' }
      ]
    },
    {
      groupTitle: 'Proporcionalidad inversa',
      items: [
        { name: 'Ecuación canónica', expr: '$x \\cdot y = k \\iff y = \\dfrac{k}{x}$', note: 'Con $k \\neq 0,\\; x \\neq 0$' },
        { name: 'Test tabular (producto)', expr: '$x_1 \\cdot y_1 = x_2 \\cdot y_2 = k$', note: 'Invariante en todas las columnas' },
        { name: 'Factor de escala', expr: '$x \\mapsto m \\cdot x \\implies y \\mapsto \\dfrac{y}{m}$', note: 'Duplicar $x$ reduce $y$ a la mitad' },
        { name: 'Regla de tres inversa', expr: '$y_2 = \\dfrac{x_1 \\cdot y_1}{x_2}$', note: 'Productos en fila iguales' },
        { name: 'Gráfico característico', expr: 'Hipérbola equilátera', note: 'Asíntotas: ejes $x$ e $y$' }
      ]
    },
    {
      groupTitle: 'Diagnóstico de NO proporcionalidad',
      items: [
        { name: 'Función afín ($n \\neq 0$)', expr: '$y = mx + n$', note: 'NO directa (no pasa por el origen)' },
        { name: 'Suma constante', expr: '$x + y = c$', note: 'Recta decreciente; NO inversa' },
        { name: 'Relación cuadrática', expr: '$y = k \\cdot x^2$', note: 'Directa con $x^2$, no con $x$' },
        { name: 'Área de rectángulo fijo', expr: '$L \\cdot A = \\text{Área}$', note: 'Sí es inversa entre $L$ y $A$' }
      ]
    },
    {
      groupTitle: 'Reparto proporcional',
      items: [
        { name: 'Reparto directo', expr: '$k = \\dfrac{T}{a + b + c}$', note: 'Partes: $ak,\\; bk,\\; ck$' },
        { name: 'Reparto inverso', expr: 'Directo a $\\dfrac{1}{a},\\; \\dfrac{1}{b},\\; \\dfrac{1}{c}$', note: 'Amplifica por $\\text{MCM}(a,b,c)$' },
        { name: 'Verificación de reparto', expr: '$P_1 + P_2 + P_3 = T$', note: 'La suma debe restituir el total' }
      ]
    },
    {
      groupTitle: 'Escalas y conversiones métricas',
      items: [
        { name: 'Escala de longitudes', expr: '$1 : E = \\dfrac{d_{\\text{plano}}}{d_{\\text{real}}}$', note: 'Misma unidad arriba y abajo' },
        { name: 'Distancia real desde mapa', expr: '$d_{\\text{real}} = d_{\\text{mapa}} \\cdot E$', note: 'Si $E = 10^5$, $1\\text{ cm} = 1\\text{ km}$' },
        { name: 'Escala de superficies', expr: '$\\dfrac{A_{\\text{plano}}}{A_{\\text{real}}} = \\left(\\dfrac{1}{E}\\right)^2 = \\dfrac{1}{E^2}$', note: '¡Eleva $E$ al cuadrado!' },
        { name: 'Equivalencias rápidas', expr: '$1\\text{ m} = 10^2\\text{ cm};\\; 1\\text{ km} = 10^5\\text{ cm}$', note: '$1\\text{ m}^2 = 10^4\\text{ cm}^2$' }
      ]
    },
    {
      groupTitle: 'Proporcionalidad compuesta y física',
      items: [
        { name: 'Tasa de trabajo unitaria', expr: '$r = \\dfrac{\\text{Producción}}{\\text{Trab.} \\cdot \\text{Tiempo}}$', note: 'Invariante si igual eficiencia' },
        { name: 'Ecuación compuesta', expr: '$\\dfrac{P_1}{T_1 \\cdot t_1} = \\dfrac{P_2}{T_2 \\cdot t_2}$', note: 'Con $P$ = obra, $T$ = obreros, $t$ = días' },
        { name: 'Engranajes / poleas', expr: '$D_1 \\cdot V_1 = D_2 \\cdot V_2$', note: 'Dientes $\\times$ vueltas constante' },
        { name: 'Dos llaves llenando juntas', expr: '$\\dfrac{1}{t_{\\text{total}}} = \\dfrac{1}{t_1} + \\dfrac{1}{t_2}$', note: 'Suma de caudales fraccionarios' },
        { name: 'Velocidad constante', expr: '$d = v \\cdot t$', note: '$v$ fijo $\\Rightarrow$ directa; $d$ fijo $\\Rightarrow$ inversa' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-alg3-1',
      prompt: 'En una tabla de proporcionalidad inversa, cuando $x = 6$ se tiene $y = 10$. ¿Cuál es el valor de $y$ cuando $x = 15$?',
      options: [
        { id: 'A', text: '$2,5$' },
        { id: 'B', text: '$4$' },
        { id: 'C', text: '$9$' },
        { id: 'D', text: '$25$' }
      ],
      correct: 'B',
      explanation: 'Producto constante: $k = 6 \\cdot 10 = 60$. Luego $15 \\cdot y = 60 \\implies y = 4$.'
    },
    {
      id: 'qc-alg3-2',
      prompt: '¿Cuál de las siguientes relaciones representa una **proporcionalidad directa**?',
      options: [
        { id: 'A', text: '$y = 3x + 2$' },
        { id: 'B', text: '$y = 4x$' },
        { id: 'C', text: '$y = \\dfrac{12}{x}$' },
        { id: 'D', text: '$y = x^2$' }
      ],
      correct: 'B',
      explanation: 'Solo $y = 4x$ tiene la forma $y = kx$ (cuociente constante $y/x = 4$ y pasa por el origen).'
    },
    {
      id: 'qc-alg3-3',
      prompt: 'Los ángulos interiores de un triángulo están en la razón $2 : 3 : 4$. ¿Cuánto mide el ángulo **mayor**?',
      options: [
        { id: 'A', text: '$40^\\circ$' },
        { id: 'B', text: '$60^\\circ$' },
        { id: 'C', text: '$80^\\circ$' },
        { id: 'D', text: '$90^\\circ$' }
      ],
      correct: 'C',
      explanation: '$2k + 3k + 4k = 180^\\circ \\implies 9k = 180^\\circ \\implies k = 20^\\circ$. El mayor mide $4 \\cdot 20^\\circ = 80^\\circ$.'
    }
  ],
  guideTheory: {
    objective: 'Identificar, modelar y representar situaciones de proporcionalidad directa, inversa y compuesta mediante tablas, gráficos y ecuaciones, resolviendo problemas de escalas y reparto conforme al Temario Oficial PAES M1.',
    intro: 'Una **proporción** expresa la igualdad de dos razones ($\\frac{a}{b} = \\frac{c}{d} \\iff ad = bc$). En la PAES M1 el desafío central no es solo despejar una regla de tres, sino **decidir con rigor** si la relación es directa, inversa o ninguna de las dos.',
    sections: [
      {
        num: '0.1',
        title: 'Razones, Constante k y Reparto Proporcional',
        items: [
          {
            type: 'bullets',
            items: [
              '**Razón múltiple:** si $a : b : c = 2 : 3 : 5$, asigna $a = 2k,\\; b = 3k,\\; c = 5k$ y suma para despejar $k$.',
              '**Reparto directo de un total $T$:** $k = \\dfrac{T}{a + b + c}$ (partes: $ak,\\; bk,\\; ck$).',
              '**Reparto inverso:** reparte de forma directa según los recíprocos $\\frac{1}{a}, \\frac{1}{b}, \\frac{1}{c}$ (amplifica por su MCM).'
            ]
          }
        ]
      },
      {
        num: '0.2',
        title: 'Proporcionalidad Directa vs. Inversa',
        items: [
          {
            type: 'table',
            headers: ['Propiedad', 'Directa ($y \\propto x$)', 'Inversa'],
            rows: [
              ['Constante $k \\neq 0$', '$\\dfrac{y}{x} = k \\iff y = kx$', '$x \\cdot y = k \\iff y = \\dfrac{k}{x}$'],
              ['Si $x$ se duplica', '$y$ se **duplica**', '$y$ se **divide por $2$**'],
              ['Gráfico cartesiano', 'Recta por el **origen $(0, 0)$**', '**Hipérbola** (no toca los ejes)'],
              ['¡Cuidado! NO es...', '$y = mx + n$ con $n \\neq 0$', 'Recta decreciente $y = -mx + n$']
            ]
          },
          {
            type: 'svgPair',
            left: {
              markup: `<svg viewBox="0 0 225 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de proporcionalidad directa">
                <rect x="0" y="0" width="225" height="118" fill="#FFFFFF"/>
                <line x1="36" y1="90" x2="195" y2="90" stroke="#111111" stroke-width="1.3"/>
                <line x1="36" y1="90" x2="36" y2="14" stroke="#111111" stroke-width="1.3"/>
                <line x1="36" y1="90" x2="178" y2="20" stroke="#1B6B4A" stroke-width="2.2"/>
                <circle cx="36" cy="90" r="3.4" fill="#1B6B4A"/>
                <circle cx="107" cy="55" r="3.2" fill="#1B6B4A"/>
                <line x1="107" y1="55" x2="107" y2="90" stroke="#1B6B4A" stroke-width="0.9" stroke-dasharray="3,2"/>
                <line x1="36" y1="55" x2="107" y2="55" stroke="#1B6B4A" stroke-width="0.9" stroke-dasharray="3,2"/>
                <text x="115" y="108" font-family="IBM Plex Sans, sans-serif" font-size="8.4" font-weight="700" fill="#1B6B4A" text-anchor="middle">Directa: recta por (0,0) · y/x = k</text>
              </svg>`,
              caption: 'Proporcionalidad directa'
            },
            right: {
              markup: `<svg viewBox="0 0 225 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de proporcionalidad inversa">
                <rect x="0" y="0" width="225" height="118" fill="#FFFFFF"/>
                <rect x="36" y="48" width="60" height="42" fill="#FCECEC" fill-opacity="0.6" stroke="#A61C1C" stroke-width="0.9" stroke-dasharray="2,2"/>
                <line x1="36" y1="90" x2="195" y2="90" stroke="#111111" stroke-width="1.3"/>
                <line x1="36" y1="90" x2="36" y2="14" stroke="#111111" stroke-width="1.3"/>
                <path d="M 52 18 C 60 52, 76 68, 96 74 C 122 81, 152 84, 188 86" fill="none" stroke="#A61C1C" stroke-width="2.2"/>
                <circle cx="96" cy="74" r="3.2" fill="#A61C1C"/>
                <text x="66" y="73" font-family="IBM Plex Mono, monospace" font-size="7.8" font-weight="700" fill="#A61C1C" text-anchor="middle">xy=k</text>
                <text x="115" y="108" font-family="IBM Plex Sans, sans-serif" font-size="8.4" font-weight="700" fill="#A61C1C" text-anchor="middle">Inversa: hipérbola · x·y = k</text>
              </svg>`,
              caption: 'Proporcionalidad inversa'
            }
          }
        ]
      },
      {
        num: '0.3',
        title: 'Escalas Cartográficas y Áreas a Escala',
        items: [
          {
            type: 'boxed',
            formula: '$\\dfrac{d_{\\text{plano}}}{d_{\\text{real}}} = \\dfrac{1}{E} \\qquad | \\qquad \\dfrac{A_{\\text{plano}}}{A_{\\text{real}}} = \\dfrac{1}{E^2}$',
            note: 'Equivalencia clave: **$1\\text{ km} = 100.000\\text{ cm}$** ($10^5\\text{ cm}$). En $1:250.000$, $1\\text{ cm} = 2,5\\text{ km}$.'
          }
        ]
      },
      {
        num: '0.4',
        title: 'Proporcionalidad Compuesta y Tasa Unitaria',
        items: [
          {
            type: 'steps',
            items: [
              '**Método infalible (tasa unitaria):** divide la producción por $(\\text{trabajadores} \\times \\text{días})$ para obtener lo que hace **$1$ persona en $1$ día**.',
              '**Luego escala:** $\\text{Producción}_{\\text{nueva}} = \\text{tasa unitaria} \\times T_2 \\times t_2$. Equivale a $\\dfrac{P_1}{T_1 \\cdot t_1} = \\dfrac{P_2}{T_2 \\cdot t_2}$.'
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**Verifica el cargo fijo antes de aplicar regla de tres:** si hay matrícula, bajada de bandera o costo base ($n \\neq 0$), **no** es proporcionalidad directa.',
      '**En engranajes y poleas:** el producto **dientes × vueltas** es siempre constante ($D_1 V_1 = D_2 V_2$); la rueda más chica da más vueltas.',
      '**Escalas de superficie:** si un plano está a escala $1:200$, $1\\text{ cm}$ vale $2\\text{ m}$, pero **$1\\text{ cm}^2$ vale $2^2 = 4\\text{ m}^2$** (no $2\\text{ m}^2$).',
      '**Dos llaves o pintores juntos:** jamás promedies los tiempos ni los sumes; suma las **fracciones de trabajo por hora**: $\\frac{1}{t_1} + \\frac{1}{t_2} = \\frac{1}{t_{\\text{total}}}$.'
    ]
  },
  guideExercises: [
    {
      id: 'g-alg3-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'Una estación de servicio registra el costo total $y$ (en pesos) según los litros de bencina $x$ cargados, tal como muestra el gráfico. ¿Cuál es el costo de cargar **$14$ litros** de bencina?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de proporcionalidad directa de costo vs litros de bencina">
        <rect x="0" y="0" width="465" height="170" fill="#FFFFFF"/>
        <g transform="translate(76, 20)">
          <g stroke="#E5E7EB" stroke-width="0.9">
            <line x1="0" y1="0" x2="320" y2="0"/><line x1="0" y1="30" x2="320" y2="30"/>
            <line x1="0" y1="60" x2="320" y2="60"/><line x1="0" y1="90" x2="320" y2="90"/>
            <line x1="64" y1="0" x2="64" y2="120"/><line x1="128" y1="0" x2="128" y2="120"/>
            <line x1="192" y1="0" x2="192" y2="120"/><line x1="256" y1="0" x2="256" y2="120"/>
            <line x1="320" y1="0" x2="320" y2="120"/>
          </g>
          <line x1="0" y1="120" x2="334" y2="120" stroke="#111111" stroke-width="1.3"/>
          <line x1="0" y1="120" x2="0" y2="-4" stroke="#111111" stroke-width="1.3"/>
          <!-- Recta (0,0) a (10, 12.500) -> en x=4 -> 5000 (y=90), x=8 -> 10000 (y=60), x=10 -> 12500 -->
          <!-- Usamos escala: x: 0..10 (32px/L), y: 0..16000 (30px/4000) -> k = 1.250$/L -> (8, 10000)? Hagamos k = 1.200: (0,0) a (10, 12000) y cada 30px = 3000 -->
          <!-- Con 30px = 3.000 -> (5, 6.000) => x=128 (4*32), y=72? Mejor simple: x ticks 0,2,4,6,8,10 (64px cada 2L), y ticks 0,2500,5000,7500,10000 (30px cada 2500) -> punto (4,5000) -> (128,60), (8,10000) -> (256,0) -->
          <line x1="0" y1="120" x2="288" y2="-15" stroke="#1E4E79" stroke-width="2.3" clip-path="none" opacity="0"/>
          <line x1="0" y1="120" x2="256" y2="0" stroke="#1E4E79" stroke-width="2.3"/>
          <line x1="128" y1="60" x2="128" y2="120" stroke="#A61C1C" stroke-width="1" stroke-dasharray="3,2"/>
          <line x1="0" y1="60" x2="128" y2="60" stroke="#A61C1C" stroke-width="1" stroke-dasharray="3,2"/>
          <circle cx="0" cy="120" r="3.6" fill="#1E4E79"/>
          <circle cx="128" cy="60" r="4.3" fill="#A61C1C"/>
          <circle cx="256" cy="0" r="3.8" fill="#1E4E79"/>
          <g font-family="IBM Plex Sans, sans-serif" font-size="8.8" fill="#111111" text-anchor="end">
            <text x="-7" y="4">10.000</text><text x="-7" y="34">7.500</text>
            <text x="-7" y="64" font-weight="700" fill="#A61C1C">5.000</text><text x="-7" y="94">2.500</text>
            <text x="-7" y="123">0</text>
          </g>
          <g font-family="IBM Plex Sans, sans-serif" font-size="8.8" fill="#111111" text-anchor="middle">
            <text x="0" y="135">0</text><text x="64" y="135">2</text>
            <text x="128" y="135" font-weight="700" fill="#A61C1C">4</text><text x="192" y="135">6</text>
            <text x="256" y="135">8</text><text x="320" y="135">10</text>
          </g>
          <text x="160" y="148" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="600" fill="#111111" text-anchor="middle">Litros de bencina (x)</text>
          <text x="-52" y="60" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="600" fill="#111111" transform="rotate(-90 -52 60)" text-anchor="middle">Costo (CLP)</text>
          <text x="121" y="49" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#A61C1C" text-anchor="end">(4, 5.000)</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '\\$15.000' },
        { id: 'B', text: '\\$16.800' },
        { id: 'C', text: '\\$17.500' },
        { id: 'D', text: '\\$18.000' }
      ],
      correct: 'C',
      hint: 'Halla el precio por litro $k = 5.000 / 4$ usando el punto destacado y multiplica por $14$.',
      answer: 'C) \\$17.500',
      steps: [
        '**Paso 1: Confirmar proporcionalidad directa y obtener la constante $k$.**\nLa gráfica es una recta que pasa por $(0, 0)$ y por $(4,\\; 5.000)$ (y también $(8,\\; 10.000)$):\n$$k = \\dfrac{5.000}{4} = \\$1.250\\text{ por litro}$$',
        '**Paso 2: Escribir el modelo y evaluar en $x = 14$.**\n$$y = 1.250 \\cdot 14 = 1.250 \\cdot (10 + 4) = 12.500 + 5.000 = \\$17.500$$',
        '**Paso 3: Verificar con proporción.**\nComo $14 = 8 + 4 + 2$, sumamos $10.000 + 5.000 + 2.500 = \\$17.500$. ✓ Alternativa **C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Descomponer $14$ en valores conocidos del gráfico ($8 + 4 + 2$) te permite leer la respuesta sin siquiera multiplicar por decimales.\n\n**Análisis de distractores:**\n• **Opción A (\\$15.000):** Corresponde a $12$ litros ($3 \\times 5.000$), no a $14$.\n• **Opción B (\\$16.800):** Usa erróneamente un precio unitario de \\$1.200/L ($1.200 \\cdot 14$).\n• **Opción D (\\$18.000):** Redondea mal la pendiente a \\$1.285/L o suma \\$500 extra de cargo fijo inexistente.'
    },
    {
      id: 'g-alg3-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'En el siguiente plano de una reserva natural confeccionado a escala **$1 : 50.000$**, la distancia medida con regla entre el Mirador A y el Refugio B es de $7,2\\text{ cm}$. Si un excursionista camina en línea recta a rapidez constante de $4\\text{ km/h}$, ¿cuántos **minutos** tardará en completar el trayecto?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa a escala 1:50.000 con segmento de 7,2 cm entre Mirador A y Refugio B">
        <rect x="2" y="2" width="216" height="146" rx="5" fill="#F8FAFC" stroke="#111111" stroke-width="1.2"/>
        <text x="110" y="20" font-family="IBM Plex Sans, sans-serif" font-size="8.8" font-weight="700" fill="#111111" text-anchor="middle">Escala 1 : 50.000</text>
        <line x1="16" y1="27" x2="204" y2="27" stroke="#D1D5DB" stroke-width="0.8"/>
        <!-- Curvas suaves decorativas -->
        <path d="M 18 110 Q 75 72, 145 96 T 204 65" fill="none" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3,2"/>
        <!-- Segmento A - B -->
        <line x1="38" y1="92" x2="180" y2="54" stroke="#1E4E79" stroke-width="2.2"/>
        <circle cx="38" cy="92" r="5" fill="#1B6B4A" stroke="#FFFFFF" stroke-width="1.2"/>
        <circle cx="180" cy="54" r="5" fill="#A61C1C" stroke="#FFFFFF" stroke-width="1.2"/>
        <text x="38" y="111" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#1B6B4A" text-anchor="middle">Mirador A</text>
        <text x="180" y="42" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#A61C1C" text-anchor="middle">Refugio B</text>
        <rect x="85" y="61" width="52" height="18" rx="4" fill="#FFFFFF" stroke="#1E4E79" stroke-width="1"/>
        <text x="111" y="73" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#1E4E79" text-anchor="middle">7,2 cm</text>
        <text x="110" y="135" font-family="IBM Plex Sans, sans-serif" font-size="8" fill="#333333" text-anchor="middle">1 cm plano = 50.000 cm reales</text>
      </svg>`,
      options: [
        { id: 'A', text: '$45\\text{ min}$' },
        { id: 'B', text: '$54\\text{ min}$' },
        { id: 'C', text: '$60\\text{ min}$' },
        { id: 'D', text: '$72\\text{ min}$' }
      ],
      correct: 'B',
      hint: 'Primero pasa $50.000\\text{ cm}$ a kilómetros ($0,5\\text{ km}$), calcula la distancia real y luego convierte horas a minutos.',
      answer: 'B) $54\\text{ min}$',
      steps: [
        '**Paso 1: Convertir la escala a kilómetros.**\nComo $1\\text{ km} = 100.000\\text{ cm}$:\n$$50.000\\text{ cm} = \\dfrac{50.000}{100.000} = 0,5\\text{ km}$$\nPor lo tanto, **$1\\text{ cm}$ en el mapa equivale a $0,5\\text{ km}$ reales**.',
        '**Paso 2: Calcular la distancia real entre A y B.**\n$$d = 7,2 \\cdot 0,5 = 3,6\\text{ km}$$',
        '**Paso 3: Calcular el tiempo de caminata en minutos.**\nCon rapidez de $4\\text{ km/h}$:\n$$t = \\dfrac{3,6}{4} = 0,9\\text{ horas} = 0,9 \\cdot 60\\text{ min} = 54\\text{ min}$$\nAlternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando la pregunta pide **minutos** y la rapidez está en **km/h**, multiplica las horas por $60$ al final (no por $100$).\n\n**Análisis de distractores:**\n• **Opción A ($45\\text{ min}$):** Corresponde a $0,75\\text{ h}$ ($3\\text{ km}$ en lugar de $3,6\\text{ km}$).\n• **Opción C ($60\\text{ min}$):** Resulta de aproximar $3,6\\text{ km}$ a $4\\text{ km}$.\n• **Opción D ($72\\text{ min}$):** Olvida dividir por $4$ y simplemente multiplica $7,2$ por $10$, o confunde $0,9\\text{ h}$ con más de una hora.'
    },
    {
      id: 'g-alg3-3',
      num: 3,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Un centro cultural dispone de un presupuesto de \\$720.000 para comprar libros de historia, ciencias y literatura repartidos en la razón **$2 : 3 : 7$**, respectivamente. ¿Cuánto dinero **más** se destina a literatura que a historia?',
      options: [
        { id: 'A', text: '\\$180.000' },
        { id: 'B', text: '\\$240.000' },
        { id: 'C', text: '\\$300.000' },
        { id: 'D', text: '\\$420.000' }
      ],
      correct: 'C',
      hint: 'Halla $k = 720.000 / (2 + 3 + 7)$ y luego calcula directamente la **diferencia** $(7 - 2)k = 5k$.',
      answer: 'C) \\$300.000',
      steps: [
        '**Paso 1: Plantear el reparto con la constante auxiliar $k$.**\n$$2k + 3k + 7k = 720.000 \\implies 12k = 720.000$$',
        '**Paso 2: Despejar el valor de una parte ($k$).**\n$$k = \\dfrac{720.000}{12} = \\$60.000$$',
        '**Paso 3: Calcular cuánto más recibe literatura ($7k$) que historia ($2k$).**\n$$7k - 2k = 5k = 5 \\cdot 60.000 = \\$300.000$$\n(Verificación: historia \\$120.000, ciencias \\$180.000, literatura \\$420.000; diferencia $420.000 - 120.000 = \\$300.000$. ✓) Alternativa **C**.'
      ],
      demreTip: '**Estrategia DEMRE:** En preguntas de «cuánto más recibe A que B», calcula **$(7 - 2)k$** directamente tras encontrar $k$. Ahorra tiempo y evita errores al leer el total pedido.\n\n**Análisis de distractores:**\n• **Opción A (\\$180.000):** Corresponde al monto de **ciencias** ($3k$), no a la diferencia pedida.\n• **Opción B (\\$240.000):** Calcula la diferencia entre literatura y **ciencias** ($7k - 3k = 4k$).\n• **Opción D (\\$420.000):** Entrega el monto total destinado a **literatura** ($7k$) sin restar el de historia ($2k$).'
    },
    {
      id: 'g-alg3-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'El gráfico muestra una relación de **proporcionalidad inversa** entre la rapidez $v$ (en $\\text{km/h}$) de un ciclista y el tiempo $t$ (en horas) que tarda en recorrer una ruta fija. ¿Cuál es el valor de **$a + b$**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hipérbola de proporcionalidad inversa entre rapidez y tiempo">
        <rect x="0" y="0" width="465" height="176" fill="#FFFFFF"/>
        <g transform="translate(76, 20)">
          <!-- Escala: v in [0, 36] (320px -> ~8.89px/u); t in [0, 8] (124px -> 15.5px/u); k = v·t = 60 -->
          <!-- Puntos: (10,6)->(89,31), (12,5)->(107,46.5), (15,4)->(133,62), (20,3)->(178,77.5), (30,2)->(267,93) -->
          <g stroke="#E5E7EB" stroke-width="0.9">
            <line x1="0" y1="31" x2="310" y2="31"/><line x1="0" y1="62" x2="310" y2="62"/><line x1="0" y1="93" x2="310" y2="93"/>
            <line x1="89" y1="0" x2="89" y2="124"/><line x1="178" y1="0" x2="178" y2="124"/><line x1="267" y1="0" x2="267" y2="124"/>
          </g>
          <line x1="0" y1="124" x2="322" y2="124" stroke="#111111" stroke-width="1.3"/>
          <line x1="0" y1="124" x2="0" y2="-4" stroke="#111111" stroke-width="1.3"/>
          <path d="M 74 4 C 84 26, 94 38, 107 46.5 C 122 57, 138 66, 178 77.5 C 215 86, 248 91, 298 97" fill="none" stroke="#A61C1C" stroke-width="2.3"/>
          <!-- Líneas guía -->
          <g stroke="#1E4E79" stroke-width="0.9" stroke-dasharray="3,2">
            <line x1="0" y1="31" x2="89" y2="31"/><line x1="89" y1="31" x2="89" y2="124"/>
            <line x1="0" y1="77.5" x2="178" y2="77.5"/><line x1="178" y1="77.5" x2="178" y2="124"/>
            <line x1="0" y1="93" x2="267" y2="93"/><line x1="267" y1="93" x2="267" y2="124"/>
          </g>
          <circle cx="89" cy="31" r="4" fill="#A61C1C"/>
          <circle cx="178" cy="77.5" r="4" fill="#1E4E79"/>
          <circle cx="267" cy="93" r="4" fill="#1B6B4A"/>
          <g font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" text-anchor="end">
            <text x="-7" y="34" fill="#A61C1C">6</text>
            <text x="-7" y="81" fill="#1E4E79">a</text>
            <text x="-7" y="96" fill="#1B6B4A">2</text>
            <text x="-7" y="127" fill="#111111">0</text>
          </g>
          <g font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" text-anchor="middle">
            <text x="89" y="137" fill="#A61C1C">10</text>
            <text x="178" y="137" fill="#1E4E79">20</text>
            <text x="267" y="137" fill="#1B6B4A">b</text>
          </g>
          <text x="160" y="152" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="600" fill="#111111" text-anchor="middle">Rapidez v (km/h)</text>
          <text x="-38" y="62" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="600" fill="#111111" transform="rotate(-90 -38 62)" text-anchor="middle">Tiempo t (h)</text>
          <text x="108" y="25" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#A61C1C">(10, 6)</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$27$' },
        { id: 'B', text: '$33$' },
        { id: 'C', text: '$35$' },
        { id: 'D', text: '$60$' }
      ],
      correct: 'B',
      hint: 'Primero calcula la distancia fija $k = 10 \\cdot 6 = 60\\text{ km}$; luego usa $v \\cdot t = 60$ para hallar $a$ y $b$.',
      answer: 'B) $33$',
      steps: [
        '**Paso 1: Obtener la constante $k$ de proporcionalidad inversa.**\nDesde el punto conocido $(10,\\; 6)$:\n$$k = v \\cdot t = 10 \\cdot 6 = 60\\text{ km}$$',
        '**Paso 2: Calcular $a$ y $b$ manteniendo $v \\cdot t = 60$.**\n• En $(20,\\; a)$: $20 \\cdot a = 60 \\implies a = 3\\text{ h}$.\n• En $(b,\\; 2)$: $b \\cdot 2 = 60 \\implies b = 30\\text{ km/h}$.',
        '**Paso 3: Sumar $a + b$.**\n$$a + b = 3 + 30 = 33$$\nLa respuesta correcta es la **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En gráficos de hipérbola, **el primer dato que debes anotar en grande es $k = x \\cdot y$** con el punto completo que entrega la figura.\n\n**Análisis de distractores:**\n• **Opción A ($27$):** Resta $b - a = 30 - 3 = 27$ en lugar de sumar $a + b$.\n• **Opción C ($35$):** Calcula $a$ como $5$ (interpolando linealmente entre $6$ y $2$) y suma $5 + 30 = 35$.\n• **Opción D ($60$):** Corresponde al valor de la constante $k = 60$ (distancia total), no a $a + b$.'
    },
    {
      id: 'g-alg3-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'En una obra, $5$ pintores trabajando al mismo ritmo tardan $12$ días en pintar un edificio. Para saber cuántos días tardarán $15$ pintores, un estudiante escribe los siguientes pasos, cometiendo un error:\n• **Paso 1:** identifica que al aumentar los pintores, los días disminuyen (proporcionalidad inversa).\n• **Paso 2:** plantea la proporción $\\dfrac{5}{12} = \\dfrac{15}{x}$.\n• **Paso 3:** multiplica cruzado obteniendo $5x = 180$.\n• **Paso 4:** despeja $x = \\dfrac{180}{5} = 36$ días.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'B',
      hint: 'En proporcionalidad **inversa**, ¿se igualan cuocientes $\\frac{x_1}{y_1} = \\frac{x_2}{y_2}$ o **productos** $x_1 y_1 = x_2 y_2$?',
      answer: 'B) En el Paso 2',
      steps: [
        '**Paso 1: Auditar el Paso 1.**\nMás pintores trabajando al mismo ritmo implican menos días (producto constante de días-hombre). **El Paso 1 es correcto.**',
        '**Paso 2: Auditar el Paso 2 (aquí está el primer error).**\nA pesar de reconocer proporcionalidad inversa, el estudiante planteó una **proporción directa** ($5/12 = 15/x$). Lo correcto era igualar productos:\n$$5 \\cdot 12 = 15 \\cdot x \\implies x = \\dfrac{60}{15} = 4\\text{ días}$$\nEl primer error se cometió **en el Paso 2** (Alternativa B).',
        '**Paso 3: Verificar Pasos 3 y 4.**\nRespecto de la ecuación errónea del Paso 2, multiplicar cruzado ($5x = 180$) y dividir ($x = 36$) es algebraicamente correcto; el absurdo de que $15$ pintores tarden *más* días ($36 > 12$) delata el fallo del Paso 2.'
      ],
      demreTip: '**Estrategia DEMRE:** Haz siempre el «chequeo de sentido físico» al final: si más pintores dan **más días**, planteaste una proporción directa en un problema inverso.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** La identificación conceptual del problema como proporcionalidad inversa sí es correcta.\n• **Opción C (Paso 3):** El producto cruzado sobre $\\frac{5}{12} = \\frac{15}{x}$ sí da $5x = 180$.\n• **Opción D (Paso 4):** La división $180 : 5 = 36$ está bien hecha; el error nació al plantear la ecuación en el Paso 2.'
    },
    {
      id: 'g-alg3-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'En el sistema de dos engranajes acoplados de la figura, el engranaje **A** tiene $18$ dientes y el engranaje **B** tiene $30$ dientes. Si el engranaje **B** completa exactamente **$24$ vueltas**, ¿cuántas vueltas completa el engranaje **A**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 220 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dos engranajes acoplados A de 18 dientes y B de 30 dientes">
        <rect x="0" y="0" width="220" height="132" fill="#FFFFFF"/>
        <!-- Engranaje A (pequeño) -->
        <circle cx="62" cy="64" r="30" fill="#E8F1F8" stroke="#1E4E79" stroke-width="2" stroke-dasharray="6,3"/>
        <circle cx="62" cy="64" r="24" fill="#FFFFFF" stroke="#1E4E79" stroke-width="1.3"/>
        <circle cx="62" cy="64" r="4" fill="#1E4E79"/>
        <text x="62" y="55" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#1E4E79" text-anchor="middle">A</text>
        <text x="62" y="112" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#1E4E79" text-anchor="middle">18 dientes</text>
        <!-- Engranaje B (grande) -->
        <circle cx="136" cy="64" r="44" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="2" stroke-dasharray="6,3"/>
        <circle cx="136" cy="64" r="37" fill="#FFFFFF" stroke="#1B6B4A" stroke-width="1.3"/>
        <circle cx="136" cy="64" r="5" fill="#1B6B4A"/>
        <text x="136" y="55" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#1B6B4A" text-anchor="middle">B</text>
        <text x="136" y="75" font-family="IBM Plex Mono, monospace" font-size="8.4" fill="#1B6B4A" text-anchor="middle">24 vueltas</text>
        <text x="136" y="122" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="700" fill="#1B6B4A" text-anchor="middle">30 dientes</text>
      </svg>`,
      options: [
        { id: 'A', text: '$14,4$ vueltas' },
        { id: 'B', text: '$36$ vueltas' },
        { id: 'C', text: '$40$ vueltas' },
        { id: 'D', text: '$42$ vueltas' }
      ],
      correct: 'C',
      hint: 'Como los dientes engranan sin resbalar, se cumple $D_A \\cdot V_A = D_B \\cdot V_B$.',
      answer: 'C) $40$ vueltas',
      steps: [
        '**Paso 1: Identificar la invariante (número total de dientes engranados).**\n$$D_A \\cdot V_A = D_B \\cdot V_B$$',
        '**Paso 2: Reemplazar los valores conocidos y despejar $V_A$.**\n$$18 \\cdot V_A = 30 \\cdot 24 = 720 \\implies V_A = \\dfrac{720}{18} = 40\\text{ vueltas}$$',
        '**Paso 3: Verificar sentido físico.**\nEl engranaje A es más pequeño ($18 < 30$), por lo tanto da **más vueltas** ($40 > 24$). Alternativa **C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Antes de multiplicar $30 \\cdot 24$, simplifica en fracción: $V_A = \\frac{30 \\cdot 24}{18} = \\frac{5 \\cdot 24}{3} = 5 \\cdot 8 = 40$.\n\n**Análisis de distractores:**\n• **Opción A ($14,4$):** Error clásico de aplicar proporcionalidad **directa** ($18 \\cdot 24 / 30 = 14,4$), obteniendo menos vueltas para el engranaje chico.\n• **Opción B ($36$):** Suma la diferencia de dientes ($30 - 18 = 12$) a las vueltas ($24 + 12 = 36$), confundiendo variación aditiva con multiplicativa.\n• **Opción D ($42$):** Error aritmético al dividir $720 : 18$.'
    },
    {
      id: 'g-alg3-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Argumentar',
      statement: 'Una compañía de reparto publica en su sitio web la siguiente tabla con el costo total del envío según la masa del paquete:\n\n| Masa $x$ (kg) | $1$ | $2$ | $3$ | $5$ |\n|:---:|:---:|:---:|:---:|:---:|\n| Costo $y$ (CLP) | \\$3.500 | \\$4.500 | \\$5.500 | \\$7.500 |\n\n¿Cuál de las siguientes afirmaciones es **correcta** respecto de la relación entre $x$ e $y$?',
      options: [
        { id: 'A', text: 'Son directamente proporcionales porque $y$ aumenta \\$1.000 por cada kg adicional.' },
        { id: 'B', text: 'Son directamente proporcionales con constante $k = 3.500$.' },
        { id: 'C', text: 'No son directamente proporcionales porque el cuociente $y/x$ no es constante.' },
        { id: 'D', text: 'Son inversamente proporcionales porque $y/x$ disminuye al aumentar $x$.' }
      ],
      correct: 'C',
      hint: 'Calcula el cuociente $y/x$ en cada una de las cuatro columnas y revisa si el modelo $y = 1.000x + 2.500$ pasa por $(0, 0)$.',
      answer: 'C) No son directamente proporcionales porque el cuociente $y/x$ no es constante.',
      steps: [
        '**Paso 1: Evaluar el cuociente $y/x$ en las columnas de la tabla.**\n• $x = 1$: $3.500/1 = 3.500$.\n• $x = 2$: $4.500/2 = 2.250$.\n• $x = 3$: $5.500/3 \\approx 1.833$.\n• $x = 5$: $7.500/5 = 1.500$.',
        '**Paso 2: Identificar la regla exacta.**\nEl costo sigue una **función afín** con cargo fijo de \\$2.500:\n$$y = 1.000x + 2.500$$\nComo tiene un cargo fijo ($2.500 \\neq 0$), **no pasa por $(0, 0)$**, y tampoco es inversa porque el producto $x \\cdot y$ crece ($3.500, 9.000, 16.500, 37.500$).',
        '**Paso 3: Seleccionar la justificación correcta.**\n**No son directamente proporcionales porque el cuociente $y/x$ no es constante** (Alternativa C).'
      ],
      demreTip: '**Estrategia DEMRE:** Esta es la pregunta conceptual #1 de proporcionalidad en la PAES M1. Que el aumento sea constante ($+1.000$ por kg) define una **relación lineal/afín**, NO necesariamente proporcionalidad directa.\n\n**Análisis de distractores:**\n• **Opción A:** Confunde «crecimiento lineal constante» con proporcionalidad directa (ignora el cargo fijo de \\$2.500).\n• **Opción B:** Toma solo el primer cuociente $3.500/1$ sin comprobar las demás columnas.\n• **Opción D:** Que $y/x$ baje no significa que $x \\cdot y$ sea constante; de hecho $y$ *crece* al subir $x$.'
    },
    {
      id: 'g-alg3-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'Un estanque vacío se llena completamente en **$6$ horas** si se abre únicamente la llave A, y en **$3$ horas** si se abre únicamente la llave B (ambas con caudal constante). Si se abren **ambas llaves al mismo tiempo**, ¿en cuánto tiempo se llenará el estanque?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 212 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Estanque siendo llenado simultáneamente por las llaves A y B">
        <rect x="0" y="0" width="212" height="140" fill="#FFFFFF"/>
        <!-- Llave A -->
        <rect x="20" y="18" width="44" height="11" rx="2" fill="#1E4E79"/>
        <line x1="64" y1="24" x2="64" y2="52" stroke="#1E4E79" stroke-width="2" stroke-dasharray="3,2"/>
        <text x="42" y="13" font-family="IBM Plex Sans, sans-serif" font-size="8.2" font-weight="700" fill="#1E4E79" text-anchor="middle">Llave A (6 h)</text>
        <!-- Llave B -->
        <rect x="148" y="18" width="44" height="11" rx="2" fill="#1B6B4A"/>
        <line x1="148" y1="24" x2="148" y2="52" stroke="#1B6B4A" stroke-width="2" stroke-dasharray="3,2"/>
        <text x="170" y="13" font-family="IBM Plex Sans, sans-serif" font-size="8.2" font-weight="700" fill="#1B6B4A" text-anchor="middle">Llave B (3 h)</text>
        <!-- Estanque -->
        <rect x="44" y="46" width="124" height="74" fill="#FFFFFF" stroke="#111111" stroke-width="1.6"/>
        <rect x="45" y="84" width="122" height="35" fill="#DBEAFE"/>
        <line x1="45" y1="84" x2="167" y2="84" stroke="#1E4E79" stroke-width="1.2"/>
        <text x="106" y="105" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#1E4E79" text-anchor="middle">A + B juntas = ¿t?</text>
      </svg>`,
      options: [
        { id: 'A', text: '$2$ horas' },
        { id: 'B', text: '$3$ horas' },
        { id: 'C', text: '$4,5$ horas' },
        { id: 'D', text: '$9$ horas' }
      ],
      correct: 'A',
      hint: 'Suma la **fracción de estanque** que llena cada llave en $1$ hora: $\\frac{1}{6} + \\frac{1}{3}$.',
      answer: 'A) $2$ horas',
      steps: [
        '**Paso 1: Expresar el aporte por hora (caudal fraccionario) de cada llave.**\n• Llave A: llena $\\dfrac{1}{6}$ del estanque en $1$ hora.\n• Llave B: llena $\\dfrac{1}{3} = \\dfrac{2}{6}$ del estanque en $1$ hora.',
        '**Paso 2: Sumar ambos aportes por hora.**\n$$\\dfrac{1}{6} + \\dfrac{2}{6} = \\dfrac{3}{6} = \\dfrac{1}{2}\\text{ estanque por hora}$$',
        '**Paso 3: Invertir para obtener el tiempo total de llenado.**\nSi llenan medio estanque cada hora, tardan exactamente **$2$ horas** en llenarlo completo (Alternativa A).'
      ],
      demreTip: '**Estrategia DEMRE:** En problemas de trabajo conjunto, el resultado **siempre** debe ser **menor** que el tiempo del agente más rápido ($t < 3\\text{ h}$). ¡Eso descarta B, C y D sin siquiera hacer cuentas!\n\n**Análisis de distractores:**\n• **Opción B ($3$ horas):** Imposible si ambas están abiertas, pues $3$ h es lo que tarda la llave B *sola*.\n• **Opción C ($4,5$ horas):** Error clásico de sacar el **promedio** $(6 + 3)/2 = 4,5$.\n• **Opción D ($9$ horas):** Suma absurda de ambos tiempos ($6 + 3 = 9$).'
    },
    {
      id: 'g-alg3-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un terreno rectangular aparece dibujado en un plano arquitectónico a escala **$1 : 200$** con dimensiones de $4\\text{ cm}$ por $6\\text{ cm}$, tal como indica la figura. ¿Cuál es el **área real** del terreno en **metros cuadrados**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 212 146" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plano arquitectónico rectangular de 6 cm por 4 cm a escala 1:200">
        <rect x="0" y="0" width="212" height="146" fill="#FFFFFF"/>
        <text x="106" y="18" font-family="IBM Plex Sans, sans-serif" font-size="8.8" font-weight="700" fill="#111111" text-anchor="middle">Plano · Escala 1 : 200</text>
        <g transform="translate(46, 36)">
          <rect x="0" y="0" width="120" height="80" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.6"/>
          <text x="60" y="44" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#1B6B4A" text-anchor="middle">Terreno</text>
          <text x="60" y="-6" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#111111" text-anchor="middle">6 cm</text>
          <text x="-8" y="44" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#111111" text-anchor="end">4 cm</text>
        </g>
        <text x="106" y="135" font-family="IBM Plex Sans, sans-serif" font-size="8" fill="#333333" text-anchor="middle">1 cm plano = 200 cm = 2 m reales</text>
      </svg>`,
      options: [
        { id: 'A', text: '$48\\text{ m}^2$' },
        { id: 'B', text: '$96\\text{ m}^2$' },
        { id: 'C', text: '$480\\text{ m}^2$' },
        { id: 'D', text: '$960\\text{ m}^2$' }
      ],
      correct: 'B',
      hint: 'Convierte **primero** cada lado a metros reales ($1\\text{ cm} = 2\\text{ m}$) antes de multiplicar para hallar el área.',
      answer: 'B) $96\\text{ m}^2$',
      steps: [
        '**Paso 1: Transformar cada dimensión del plano a metros reales.**\nA escala $1 : 200$, $1\\text{ cm} = 200\\text{ cm} = 2\\text{ m}$.\n• Largo real: $6 \\cdot 2 = 12\\text{ m}$.\n• Ancho real: $4 \\cdot 2 = 8\\text{ m}$.',
        '**Paso 2: Multiplicar las dimensiones reales.**\n$$A_{\\text{real}} = 12 \\cdot 8 = 96\\text{ m}^2$$',
        '**Paso 3: Verificar usando la escala cuadrática $E^2$.**\nÁrea en el plano: $6 \\cdot 4 = 24\\text{ cm}^2$.\nMultiplicada por $200^2 = 40.000$: $24 \\cdot 40.000 = 960.000\\text{ cm}^2 = 96\\text{ m}^2$ (ya que $1\\text{ m}^2 = 10.000\\text{ cm}^2$). ✓ Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En problemas de área a escala, **convierte siempre las longitudes primero** y multiplica al final. Eso esquiva automáticamente la trampa de olvidar elevar el factor $E$ al cuadrado.\n\n**Análisis de distractores:**\n• **Opción A ($48\\text{ m}^2$):** Es la trampa principal de Corte PN: calcula el área del plano ($24\\text{ cm}^2$) y la multiplica por **$2$** ($48$) en lugar de por **$2^2 = 4$**.\n• **Opción C ($480\\text{ m}^2$):** Multiplica $24$ por $20$ en vez de $4$.\n• **Opción D ($960\\text{ m}^2$):** Error de coma decimal al convertir $\\text{cm}^2$ a $\\text{m}^2$ (divide por $1.000$ en vez de $10.000$).'
    },
    {
      id: 'g-alg3-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'En una planta envasadora, $4$ operarios trabajando al mismo ritmo logran empaquetar **$1.200$ cajas en $10$ días**. Si se contratan $2$ operarios adicionales (con igual eficiencia) y la meta sube a **$2.700$ cajas**, ¿cuántos días se tardarán en completar el pedido?',
      options: [
        { id: 'A', text: '$12$ días' },
        { id: 'B', text: '$15$ días' },
        { id: 'C', text: '$18$ días' },
        { id: 'D', text: '$22,5$ días' }
      ],
      correct: 'B',
      hint: 'Calcula primero cuántas cajas empaqueta **$1$ operario en $1$ día** (tasa unitaria).',
      answer: 'B) $15$ días',
      steps: [
        '**Paso 1: Obtener la tasa unitaria por operario y por día.**\n$$r = \\dfrac{1.200}{4 \\cdot 10} = \\dfrac{1.200}{40} = 30\\text{ cajas/(operario}\\cdot\\text{día)}$$',
        '**Paso 2: Determinar la producción diaria de los $6$ operarios.**\nAl contratar $2$ adicionales, ahora son $4 + 2 = 6$ operarios:\n$$6 \\cdot 30 = 180\\text{ cajas/día}$$',
        '**Paso 3: Calcular los días necesarios para empaquetar $2.700$ cajas.**\n$$t = \\dfrac{2.700}{180} = \\dfrac{270}{18} = 15\\text{ días}$$\n(Comprobación: $6 \\cdot 15 \\cdot 30 = 2.700$ cajas exactas. ✓) Alternativa **B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Lee con lupa «se contratan $2$ operarios **adicionales**» (total $= 6$, no $2$). El método de la tasa unitaria hace que cualquier problema compuesto sea trivial.\n\n**Análisis de distractores:**\n• **Opción A ($12$ días):** Error de aproximación o dividir mal $2.700 : 180$.\n• **Opción C ($18$ días):** Resulta de aplicar una sola proporción sin ajustar el aumento a $6$ operarios ($2.700 / 150 = 18$).\n• **Opción D ($22,5$ días):** Olvida sumar los $2$ operarios nuevos y mantiene $4$ operarios ($2.700 / 120 = 22,5$).'
    },
    {
      id: 'g-alg3-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Tres hermanos reparten un terreno de **$260\\text{ m}^2$** en forma **inversamente proporcional** a las cantidades $2$, $3$ y $4$ (sus respectivos años de demora en pagar una deuda común). ¿Cuántos metros cuadrados recibe el hermano asociado al número **$2$**?',
      options: [
        { id: 'A', text: '$60\\text{ m}^2$' },
        { id: 'B', text: '$80\\text{ m}^2$' },
        { id: 'C', text: '$115\\text{ m}^2$' },
        { id: 'D', text: '$120\\text{ m}^2$' }
      ],
      correct: 'D',
      hint: 'Un reparto inversamente proporcional a $2, 3$ y $4$ equivale a un reparto **directo** a $\\frac{1}{2}, \\frac{1}{3}$ y $\\frac{1}{4}$. Multiplica las tres fracciones por $\\text{MCM}(2, 3, 4) = 12$.',
      answer: 'D) $120\\text{ m}^2$',
      steps: [
        '**Paso 1: Convertir el reparto inverso en un reparto directo con enteros.**\nMultiplicamos $\\dfrac{1}{2} : \\dfrac{1}{3} : \\dfrac{1}{4}$ por $\\text{MCM}(2, 3, 4) = 12$:\n$$\\dfrac{12}{2} : \\dfrac{12}{3} : \\dfrac{12}{4} = 6 : 4 : 3$$',
        '**Paso 2: Hallar el valor de la constante $k$.**\n$$6k + 4k + 3k = 260 \\implies 13k = 260 \\implies k = 20\\text{ m}^2$$',
        '**Paso 3: Calcular la porción correspondiente al número $2$ (la mayor, $6k$).**\n$$6 \\cdot 20 = 120\\text{ m}^2$$\n(Las tres partes son $120, 80$ y $60\\text{ m}^2$; observa que $2\\cdot 120 = 3\\cdot 80 = 4\\cdot 60 = 240$ y suman $260\\text{ m}^2$. ✓) Alternativa **D**.'
      ],
      demreTip: '**Estrategia DEMRE:** En un reparto inverso, **el número más pequeño recibe la porción más grande** y los productos $n_i \\cdot P_i$ deben resultar iguales en las tres partes.\n\n**Análisis de distractores:**\n• **Opción A ($60\\text{ m}^2$):** Es la porción del número **$4$** (la menor), o el resultado de hacer reparto directo por error ($2 \\cdot 260/9$).\n• **Opción B ($80\\text{ m}^2$):** Corresponde al hermano asociado al número **$3$** ($4k = 80$).\n• **Opción C ($115\\text{ m}^2$):** Proviene de confundir las razones inversas con $4:3:2$ en vez de $6:4:3$.'
    },
    {
      id: 'g-alg3-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'Para preparar una mezcla de cemento y arena, un maestro debe respetar la razón **$2 : 5$** entre cemento y arena. En la tabla se registran los sacos disponibles en bodega:\n\n| Material | Sacos disponibles | Masa por saco |\n|:---|:---:|:---:|\n| Cemento | $6$ sacos | $25\\text{ kg}$ |\n| Arena | $20$ sacos | $25\\text{ kg}$ |\n\nSi el maestro quiere producir la **mayor cantidad posible de mezcla** manteniendo exactamente la razón $2 : 5$ en masa, ¿cuántos **kilogramos de arena sobrarán** sin usar?',
      options: [
        { id: 'A', text: '$0\\text{ kg}$' },
        { id: 'B', text: '$75\\text{ kg}$' },
        { id: 'C', text: '$125\\text{ kg}$' },
        { id: 'D', text: '$150\\text{ kg}$' }
      ],
      correct: 'C',
      hint: 'Como todos los sacos tienen la misma masa ($25\\text{ kg}$), determina primero cuántos sacos de arena se necesitan para consumir los $6$ sacos de cemento.',
      answer: 'C) $125\\text{ kg}$',
      steps: [
        '**Paso 1: Identificar el reactivo limitante (en sacos, pues ambos pesan $25\\text{ kg}$).**\nSi ocupamos los $6$ sacos de cemento, la proporción $\\dfrac{\\text{cemento}}{\\text{arena}} = \\dfrac{2}{5}$ exige:\n$$\\dfrac{6}{a} = \\dfrac{2}{5} \\implies 2a = 30 \\implies a = 15\\text{ sacos de arena}$$',
        '**Paso 2: Calcular cuántos sacos de arena sobran.**\nComo hay $20$ sacos disponibles y solo se ocupan $15$:\n$$20 - 15 = 5\\text{ sacos sobrantes}$$',
        '**Paso 3: Convertir el sobrante a kilogramos.**\n$$5 \\cdot 25\\text{ kg} = 125\\text{ kg de arena}$$\n(Comprobación en masa: $150\\text{ kg}$ cemento y $375\\text{ kg}$ arena $\\Rightarrow 150/375 = 2/5$, sobran $500 - 375 = 125\\text{ kg}$. ✓) Alternativa **C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando ambos ingredientes vienen en envases del **mismo peso**, trabaja todo en **sacos** y convierte a kilogramos recién al final. Ahorra multiplicar por $25$ varias veces.\n\n**Análisis de distractores:**\n• **Opción A ($0\\text{ kg}$):** Supone erróneamente que $6 : 20$ cumple la razón $2 : 5$ (en realidad $6 : 20 = 3 : 10$).\n• **Opción B ($75\\text{ kg}$):** Surge de calcular cuántos sacos de arena se usan mal ($17$ sacos, sobrando $3 \\cdot 25 = 75$).\n• **Opción D ($150\\text{ kg}$):** Corresponde a la masa total del **cemento** ($6 \\cdot 25 = 150\\text{ kg}$), no al sobrante de arena.'
    }
  ]
};

export default PROPORCIONALIDAD_CHAPTER;
