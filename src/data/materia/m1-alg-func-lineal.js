/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo II: Álgebra y Funciones
 * Capítulo 07: Función Lineal y Función Afín
 */

const LINEAL_VS_AFIN_SVG = `
<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparación gráfica entre función lineal f(x)=mx y función afín g(x)=mx+n">
  <rect x="0" y="0" width="760" height="220" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">FUNCIÓN LINEAL VS. FUNCIÓN AFÍN EN EL PLANO CARTESIANO</text>

  <!-- Panel izquierdo: Lineal -->
  <g transform="translate(30,40)">
    <rect x="0" y="0" width="330" height="160" rx="8" fill="#FFFFFF" stroke="#D8CEBC"/>
    <text x="165" y="19" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C">Función lineal: f(x) = m·x  (n = 0)</text>
    <!-- Cuadrícula -->
    <g stroke="#EFECE4" stroke-width="0.9">
      <line x1="65" y1="30" x2="65" y2="140"/><line x1="115" y1="30" x2="115" y2="140"/><line x1="215" y1="30" x2="215" y2="140"/><line x1="265" y1="30" x2="265" y2="140"/>
      <line x1="40" y1="45" x2="290" y2="45"/><line x1="40" y1="70" x2="290" y2="70"/><line x1="40" y1="120" x2="290" y2="120"/>
    </g>
    <!-- Ejes -->
    <line x1="35" y1="95" x2="295" y2="95" stroke="#3D3630" stroke-width="1.3"/>
    <line x1="165" y1="145" x2="165" y2="28" stroke="#3D3630" stroke-width="1.3"/>
    <text x="299" y="99" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#3D3630">x</text>
    <text x="171" y="34" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#3D3630">y</text>
    <!-- Recta f(x)=0.5x -->
    <line x1="65" y1="135" x2="265" y2="55" stroke="#16382C" stroke-width="2.4"/>
    <circle cx="165" cy="95" r="4.5" fill="#A67C37" stroke="#FFFFFF" stroke-width="1.2"/>
    <circle cx="215" cy="75" r="3.5" fill="#16382C"/>
    <text x="171" y="110" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="700" fill="#8C6528">(0, 0) origen</text>
    <text x="223" y="72" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="600" fill="#16382C">m &gt; 0 (crece)</text>
    <text x="165" y="153" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" fill="#5D554B">Siempre pasa por el origen (proporcionalidad directa)</text>
  </g>

  <!-- Panel derecho: Afín -->
  <g transform="translate(400,40)">
    <rect x="0" y="0" width="330" height="160" rx="8" fill="#FFFFFF" stroke="#D8CEBC"/>
    <text x="165" y="19" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#7D2638">Función afín: g(x) = m·x + n  (n ≠ 0)</text>
    <g stroke="#EFECE4" stroke-width="0.9">
      <line x1="65" y1="30" x2="65" y2="140"/><line x1="115" y1="30" x2="115" y2="140"/><line x1="215" y1="30" x2="215" y2="140"/><line x1="265" y1="30" x2="265" y2="140"/>
      <line x1="40" y1="45" x2="290" y2="45"/><line x1="40" y1="70" x2="290" y2="70"/><line x1="40" y1="120" x2="290" y2="120"/>
    </g>
    <line x1="35" y1="95" x2="295" y2="95" stroke="#3D3630" stroke-width="1.3"/>
    <line x1="165" y1="145" x2="165" y2="28" stroke="#3D3630" stroke-width="1.3"/>
    <text x="299" y="99" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#3D3630">x</text>
    <text x="171" y="34" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#3D3630">y</text>
    <!-- Recta g(x)=0.5x + 1 -->
    <line x1="65" y1="110" x2="265" y2="30" stroke="#7D2638" stroke-width="2.4"/>
    <line x1="65" y1="135" x2="265" y2="55" stroke="#16382C" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.6"/>
    <circle cx="165" cy="70" r="4.5" fill="#A67C37" stroke="#FFFFFF" stroke-width="1.2"/>
    <text x="173" y="66" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="700" fill="#8C6528">(0, n)</text>
    <!-- Flecha de traslación vertical -->
    <line x1="230" y1="69" x2="230" y2="46" stroke="#A67C37" stroke-width="1.5"/>
    <polygon points="230,43 226,50 234,50" fill="#A67C37"/>
    <text x="236" y="60" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="600" fill="#8C6528">+n</text>
    <text x="165" y="153" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" fill="#5D554B">Recta paralela desplazada verticalmente en n unidades</text>
  </g>
</svg>`;

const PENDIENTE_SVG = `
<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo de pendiente y los cuatro casos según el signo de m">
  <rect x="0" y="0" width="760" height="190" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">SIGNIFICADO GEOMÉTRICO DE LA PENDIENTE m = Δy / Δx</text>

  <!-- Triángulo de pendiente -->
  <g transform="translate(26,42)">
    <rect x="0" y="0" width="230" height="130" rx="7" fill="#FFFFFF" stroke="#D8CEBC"/>
    <line x1="25" y1="108" x2="205" y2="28" stroke="#16382C" stroke-width="2.2"/>
    <line x1="55" y1="95" x2="175" y2="95" stroke="#A67C37" stroke-width="1.8" stroke-dasharray="4 2"/>
    <line x1="175" y1="95" x2="175" y2="41" stroke="#7D2638" stroke-width="1.8" stroke-dasharray="4 2"/>
    <rect x="166" y="86" width="9" height="9" fill="none" stroke="#3D3630" stroke-width="1"/>
    <circle cx="55" cy="95" r="3.8" fill="#16382C"/>
    <circle cx="175" cy="41" r="3.8" fill="#16382C"/>
    <text x="115" y="112" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.2" font-weight="700" fill="#8C6528">Δx (avance)</text>
    <text x="181" y="71" font-family="IBM Plex Sans, sans-serif" font-size="10.2" font-weight="700" fill="#7D2638">Δy</text>
    <text x="48" y="87" text-anchor="end" font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="#3D3630">P₁</text>
    <text x="171" y="34" text-anchor="end" font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="#3D3630">P₂</text>
  </g>

  <!-- 4 casos -->
  <g transform="translate(274,42)" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <rect x="0" y="0" width="110" height="130" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.1"/>
    <line x1="20" y1="88" x2="90" y2="34" stroke="#16382C" stroke-width="2.4"/>
    <text x="55" y="106" font-size="10.5" font-weight="700" fill="#16382C">m &gt; 0</text>
    <text x="55" y="121" font-size="9.5" fill="#3D3630">Creciente</text>

    <g transform="translate(120,0)">
      <rect x="0" y="0" width="110" height="130" rx="7" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.1"/>
      <line x1="20" y1="34" x2="90" y2="88" stroke="#7D2638" stroke-width="2.4"/>
      <text x="55" y="106" font-size="10.5" font-weight="700" fill="#7D2638">m &lt; 0</text>
      <text x="55" y="121" font-size="9.5" fill="#3D3630">Decreciente</text>
    </g>

    <g transform="translate(240,0)">
      <rect x="0" y="0" width="110" height="130" rx="7" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.1"/>
      <line x1="18" y1="61" x2="92" y2="61" stroke="#A67C37" stroke-width="2.4"/>
      <text x="55" y="106" font-size="10.5" font-weight="700" fill="#8C6528">m = 0</text>
      <text x="55" y="121" font-size="9.5" fill="#3D3630">Constante</text>
    </g>

    <g transform="translate(360,0)">
      <rect x="0" y="0" width="110" height="130" rx="7" fill="#F4F1EB" stroke="#8C8375" stroke-width="1.1"/>
      <line x1="55" y1="22" x2="55" y2="88" stroke="#5D554B" stroke-width="2.4" stroke-dasharray="4 3"/>
      <text x="55" y="106" font-size="10.2" font-weight="700" fill="#3D3630">Indefinida</text>
      <text x="55" y="121" font-size="9.3" fill="#5D554B">No es función</text>
    </g>
  </g>
</svg>`;

const FUNC_LINEAL_CHAPTER = {
  id: 'm1-alg-func-lineal',
  axisId: 'm1-algebra',
  chapterNum: '07',
  volumeTitle: 'Tomo II · Eje de Álgebra y Funciones',
  unit: 'Funciones y modelamiento',
  title: 'Función Lineal y Función Afín',
  symbol: 'f(x)',
  subtitle: 'Concepto de función, dominio y recorrido, pendiente e interceptos, ecuación de la recta, paralelismo, perpendicularidad y modelamiento de tarifas y vaciados.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '55–75 min',
  demreWeight: 'Muy alto (4–6 preguntas en M1)',
  symbology: [
    { symbol: '$f : A \\to B$', reading: 'Función de $A$ en $B$', meaning: 'Regla que asigna a **cada** elemento $x \\in A$ (dominio) **un único** elemento $y \\in B$ (codominio).' },
    { symbol: '$f(x)$', reading: '«efe de equis» (imagen de $x$)', meaning: 'Valor de salida ($y$) que entrega la función cuando entra $x$. **No** significa $f$ multiplicado por $x$.' },
    { symbol: '$\\text{Dom}(f)$', reading: 'Dominio de $f$', meaning: 'Conjunto de todos los valores de entrada $x$ para los cuales la función está definida.' },
    { symbol: '$\\text{Rec}(f)$', reading: 'Recorrido o rango de $f$', meaning: 'Conjunto de todos los valores de salida $y = f(x)$ que efectivamente toma la función.' },
    { symbol: '$m$', reading: 'Pendiente (razón de cambio)', meaning: 'Cuánto varía $y$ por cada unidad que aumenta $x$: $m = \\frac{y_2 - y_1}{x_2 - x_1}$.' },
    { symbol: '$n$', reading: 'Coeficiente de posición', meaning: 'Valor de $y$ cuando $x = 0$. Gráficamente, es la ordenada del punto $(0, n)$ donde la recta corta al eje $Y$.' },
    { symbol: '$\\Delta y / \\Delta x$', reading: '«delta $y$ sobre delta $x$»', meaning: 'Cociente entre la variación vertical ($y_2 - y_1$) y la variación horizontal ($x_2 - x_1$).' },
    { symbol: '$L_1 \\parallel L_2$', reading: 'Rectas paralelas', meaning: 'Tienen la misma inclinación ($m_1 = m_2$). No se cortan si $n_1 \\neq n_2$.' },
    { symbol: '$L_1 \\perp L_2$', reading: 'Rectas perpendiculares', meaning: 'Se cortan en $90^\\circ$; en rectas no verticales se cumple $m_1 \\cdot m_2 = -1$.' }
  ],
  objectives: [
    'Distinguir cuándo una relación o gráfica corresponde a una **función** (prueba de la recta vertical).',
    'Calcular e interpretar **imágenes** $f(x)$ y **preimágenes** (resolver $f(x) = k$).',
    'Diferenciar **función lineal** ($f(x) = mx$) de **función afín** ($f(x) = mx + n$) en tablas, fórmulas y gráficas.',
    'Determinar la **pendiente**, los **interceptos** con los ejes y la ecuación de una recta a partir de dos puntos o de una gráfica.',
    'Modelar situaciones cotidianas de **costo fijo + costo variable**, depreciación, llenado y vaciado de estanques.'
  ],
  sections: [
    {
      id: 'sec-7-1',
      num: '7.1',
      title: '¿Qué es una función? Imagen, preimagen, dominio y recorrido',
      summary: 'La idea de máquina matemática que asigna a cada entrada una única salida.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Una **función** $f$ es una regla de correspondencia que a cada elemento $x$ de un conjunto de partida (llamado **dominio**) le asigna **exactamente un** elemento $y = f(x)$ de un conjunto de llegada. Dos entradas distintas sí pueden compartir la misma salida, pero **una misma entrada jamás puede tener dos salidas distintas**.'
        },
        {
          type: 'definition',
          label: 'Imagen vs. preimagen',
          text: '• **Calcular la imagen de $a$:** reemplazas $x = a$ en la fórmula y evalúas $f(a)$.\n• **Calcular la preimagen de $b$:** planteas la ecuación $f(x) = b$ y despejas $x$.'
        },
        {
          type: 'strategy',
          label: 'Prueba visual de la recta vertical',
          text: 'Una curva en el plano cartesiano representa una función $y = f(x)$ si y solo si **cualquier recta vertical** la corta en **a lo más un punto**. Si alguna vertical corta en $2$ o más puntos, no es función.'
        }
      ]
    },
    {
      id: 'sec-7-2',
      num: '7.2',
      title: 'Función lineal vs. función afín',
      summary: 'La presencia o ausencia del término independiente $n$ define si la recta cruza el origen.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 7.1 — La función afín g(x) = mx + n es una traslación vertical de la función lineal f(x) = mx.',
          markup: LINEAL_VS_AFIN_SVG
        },
        {
          type: 'table',
          caption: 'Tabla 7.1 — Comparación estructural entre función lineal, afín y constante',
          headers: ['Tipo', 'Forma algebraica', 'Corte con eje $Y$', '¿Es proporcionalidad directa?'],
          rows: [
            ['**Lineal**', '$f(x) = mx$ ($m \\neq 0$)', '$(0, 0)$ (origen)', '**Sí**, $\\frac{f(x)}{x} = m$ es constante'],
            ['**Afín**', '$f(x) = mx + n$ ($m \\neq 0,\\; n \\neq 0$)', '$(0, n)$', '**No**, porque hay un valor inicial $n$'],
            ['**Constante**', '$f(x) = n$ ($m = 0$)', '$(0, n)$', '**No**, recta horizontal']
          ]
        }
      ]
    },
    {
      id: 'sec-7-3',
      num: '7.3',
      title: 'Pendiente y tasa de cambio constante',
      summary: 'Cómo medir la inclinación de una recta y leer su significado físico o económico.',
      blocks: [
        {
          type: 'formula',
          label: 'Fórmula de la pendiente entre dos puntos P₁(x₁, y₁) y P₂(x₂, y₂)',
          text: '$$m = \\frac{y_2 - y_1}{x_2 - x_1}, \\qquad x_1 \\neq x_2$$'
        },
        {
          type: 'svg',
          caption: 'Figura 7.2 — Triángulo de pendiente y clasificación según el signo de m.',
          markup: PENDIENTE_SVG
        },
        {
          type: 'paragraph',
          text: 'En un problema contextualizado, la pendiente siempre lleva **unidades de $y$ por cada unidad de $x$** (por ejemplo: pesos por kilómetro, litros por minuto o metros por segundo). El signo indica si la variable dependiente **aumenta** ($m > 0$) o **disminuye** ($m < 0$) al avanzar $x$.'
        }
      ]
    },
    {
      id: 'sec-7-4',
      num: '7.4',
      title: 'Interceptos con los ejes y construcción de la ecuación',
      summary: 'Pasar de dos puntos, de una tabla o de una gráfica a la fórmula exacta $f(x) = mx + n$.',
      blocks: [
        {
          type: 'list',
          items: [
            '**Corte con el eje $Y$ (ordenada al origen):** evalúa $x = 0 \\implies y = n$, punto $(0, n)$.',
            '**Corte con el eje $X$ (cero o raíz de la función):** resuelve $f(x) = 0 \\implies mx + n = 0 \\implies x = -\\frac{n}{m}$, punto $\\left(-\\frac{n}{m}, 0\\right)$.',
            '**Ecuación punto-pendiente:** conociendo $m$ y un punto $(x_1, y_1)$, escribe $y - y_1 = m(x - x_1)$ y despeja $y$.',
            '**De dos puntos a la recta:** primero calcula $m = \\frac{y_2 - y_1}{x_2 - x_1}$, luego sustituye un punto en $y = mx + n$ para hallar $n$.'
          ]
        }
      ]
    },
    {
      id: 'sec-7-5',
      num: '7.5',
      title: 'Posiciones relativas: paralelismo y perpendicularidad',
      summary: 'Cómo reconocer rectas paralelas, coincidentes o perpendiculares sin graficar.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 7.2 — Condiciones algebraicas entre dos rectas L₁: y = m₁x + n₁ y L₂: y = m₂x + n₂',
          headers: ['Relación', 'Condición en $m$ y $n$', 'Puntos en común'],
          rows: [
            ['**Paralelas distintas**', '$m_1 = m_2$ y $n_1 \\neq n_2$', 'Ninguno ($0$)'],
            ['**Coincidentes**', '$m_1 = m_2$ y $n_1 = n_2$', 'Infinitos (misma recta)'],
            ['**Secantes**', '$m_1 \\neq m_2$', 'Exactamente $1$'],
            ['**Perpendiculares**', '$m_1 \\cdot m_2 = -1$', '$1$ (forman $90^\\circ$)']
          ]
        },
        {
          type: 'strategy',
          label: 'Atajo para la pendiente perpendicular',
          text: 'Para hallar la pendiente perpendicular a $m_1$, **invierte la fracción y cambia el signo**. Por ejemplo, si $m_1 = -\\frac{2}{3}$, entonces $m_2 = +\\frac{3}{2}$.'
        }
      ]
    },
    {
      id: 'sec-7-6',
      num: '7.6',
      title: 'Modelamiento PAES: tarifas, vaciados y traslaciones',
      summary: 'Identificar el dominio realista y las restricciones contextuales en problemas DEMRE.',
      blocks: [
        {
          type: 'paragraph',
          text: 'En la PAES M1, una función afín $C(x) = mx + n$ suele representar un **costo total** con cargo fijo $n$ y valor por unidad $m$, o el **volumen de agua** $V(t) = V_0 - r\\cdot t$ de un estanque que se vacía a razón constante $r$. En estos contextos, el dominio no es todo $\\mathbb{R}$, sino los valores con sentido físico (por ejemplo, $0 \\le t \\le \\frac{V_0}{r}$).'
        },
        {
          type: 'property',
          label: 'Lectura de tablas con paso constante',
          text: 'Una tabla representa una función lineal o afín cuando **a iguales incrementos $\\Delta x$ corresponden iguales incrementos $\\Delta y$**. Si además $(0, 0)$ está en la tabla, es lineal; si $(0, n)$ tiene $n \\neq 0$, es afín.'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-alg7-1',
      code: 'E7.1',
      title: 'Imagen y preimagen en una función afín',
      difficulty: 'Básico',
      statement: 'Sea $f(x) = 3x - 7$ con dominio $\\mathbb{R}$. Determina el valor de $f(5)$ más la preimagen de $11$.',
      steps: [
        'Evaluamos la imagen $f(5) = 3(5) - 7 = 15 - 7 = 8$.',
        'Para la preimagen de $11$, resolvemos $f(x) = 11 \\implies 3x - 7 = 11 \\implies 3x = 18 \\implies x = 6$.',
        'Sumamos ambos valores: $8 + 6 = 14$.'
      ],
      answer: '$14$',
      takeaway: 'Imagen = reemplazar $x$. Preimagen = igualar $f(x)$ y despejar $x$.'
    },
    {
      id: 'we-alg7-2',
      code: 'E7.2',
      title: 'Ecuación de la recta a partir de dos puntos',
      difficulty: 'Intermedio',
      statement: 'Determina la función afín cuya gráfica pasa por los puntos $A(-2, 11)$ y $B(4, -7)$.',
      steps: [
        'Calculamos la pendiente: $m = \\frac{-7 - 11}{4 - (-2)} = \\frac{-18}{6} = -3$.',
        'Reemplazamos $m = -3$ y $B(4, -7)$ en $f(x) = mx + n$: $-7 = -3(4) + n \\implies -7 = -12 + n \\implies n = 5$.',
        'Verificamos con $A(-2, 11)$: $f(-2) = -3(-2) + 5 = 6 + 5 = 11$ (correcto).'
      ],
      answer: '$f(x) = -3x + 5$',
      takeaway: 'Respeta siempre el orden de resta en $m$: si arriba usas $y_B - y_A$, abajo debes usar $x_B - x_A$.'
    },
    {
      id: 'we-alg7-3',
      code: 'E7.3',
      title: 'Recta perpendicular por un punto dado',
      difficulty: 'Intermedio',
      statement: 'Halla la ecuación de la recta $L_2$ que pasa por $(6, 1)$ y es perpendicular a $L_1: y = -\\frac{3}{2}x + 4$.',
      steps: [
        'La pendiente de $L_1$ es $m_1 = -\\frac{3}{2}$. Por perpendicularidad: $m_1 \\cdot m_2 = -1 \\implies m_2 = \\frac{2}{3}$.',
        'Usamos punto-pendiente con $(6, 1)$: $y - 1 = \\frac{2}{3}(x - 6)$.',
        'Distribuimos y despejamos: $y - 1 = \\frac{2}{3}x - 4 \\implies y = \\frac{2}{3}x - 3$.'
      ],
      answer: '$y = \\frac{2}{3}x - 3$',
      takeaway: 'La pendiente perpendicular se obtiene invirtiendo la fracción y cambiando su signo.'
    },
    {
      id: 'we-alg7-4',
      code: 'E7.4',
      title: 'Vaciado de un estanque y dominio realista',
      difficulty: 'Tipo PAES',
      statement: 'Un estanque tiene $900\\text{ L}$ de agua y pierde $15\\text{ L}$ cada minuto por una llave abierta. ¿En cuántos minutos queda exactamente con $360\\text{ L}$ y cuál es el dominio del modelo?',
      steps: [
        'El volumen en función del tiempo $t$ (en minutos) es $V(t) = 900 - 15t$.',
        'Planteamos $900 - 15t = 360 \\implies 15t = 540 \\implies t = 36\\text{ min}$.',
        'El estanque queda vacío cuando $V(t) = 0 \\implies 900 - 15t = 0 \\implies t = 60\\text{ min}$.',
        'Como ni el tiempo ni el volumen pueden ser negativos, $\\text{Dom}(V) = [0, 60]$.'
      ],
      answer: '$36\\text{ min}$; dominio $[0, 60]$',
      takeaway: 'En modelos lineales de vaciado, la raíz de la función marca el final del dominio.'
    },
    {
      id: 'we-alg7-5',
      code: 'E7.5',
      title: 'Determinar cuándo una función afín supera a una lineal',
      difficulty: 'Tipo PAES',
      statement: 'Dos servicios de transporte cobran: Plan A $A(k) = 600k$ y Plan B $B(k) = 2.400 + 400k$, donde $k$ son los kilómetros recorridos. ¿Desde cuántos kilómetros conviene estrictamente el Plan B?',
      steps: [
        'Buscamos cuando $B(k) < A(k)$: $2.400 + 400k < 600k$.',
        'Restamos $400k$: $2.400 < 200k$.',
        'Dividimos por $200$: $12 < k$, es decir, $k > 12\\text{ km}$.',
        'En $k = 12\\text{ km}$ ambos cuestan lo mismo (\\$7.200).'
      ],
      answer: 'Desde más de $12\\text{ km}$ ($k > 12$)',
      takeaway: 'Compara dos funciones afines igualando primero (punto de equilibrio) y revisando qué ocurre después.'
    }
  ],
  demreQuestionIds: ['M1-2026-37', 'M1-REG26-40', 'M1-2027-37', 'M1-2027-38'],
  traps: [
    {
      title: 'Confundir f(a) con la preimagen de a',
      wrong: 'Si $f(x) = 2x + 5$, la preimagen de $9$ es $f(9) = 23$.',
      right: 'La preimagen de $9$ se halla resolviendo $2x + 5 = 9 \\implies x = 2$.',
      explanation: 'Evaluar $f(9)$ entrega la **imagen** de $9$. La preimagen siempre se obtiene despejando $x$.'
    },
    {
      title: 'Invertir el orden de las coordenadas en la pendiente',
      wrong: '$m = \\frac{y_2 - y_1}{x_1 - x_2}$ (resta al revés en el denominador).',
      right: '$m = \\frac{y_2 - y_1}{x_2 - x_1}$ (mismo orden arriba y abajo).',
      explanation: 'Invertir solo una de las dos restas cambia el signo completo de la pendiente.'
    },
    {
      title: 'Llamar «lineal» a toda recta en el plano',
      wrong: '$g(x) = 3x + 2$ es función lineal y satisface $\\frac{g(2)}{2} = \\frac{g(4)}{4}$.',
      right: '$g(x) = 3x + 2$ es función **afín** ($n \\neq 0$); no pasa por $(0, 0)$ ni es proporcional directa.',
      explanation: 'En el temario DEMRE M1 se distingue con precisión: lineal ($n = 0$) vs. afín ($n \\neq 0$).'
    },
    {
      title: 'Creer que el corte con eje X es (-n, 0)',
      wrong: 'En $y = 2x - 6$, el corte con el eje $X$ es $(6, 0)$.',
      right: 'Se resuelve $2x - 6 = 0 \\implies x = 3$, punto $(3, 0)$.',
      explanation: 'Solo en el eje $Y$ se lee directamente $(0, n)$; para el eje $X$ siempre debes igualar $y = 0$.'
    }
  ],
  formulas: [
    {
      groupTitle: '1. Definición y elementos de una función',
      items: [
        { name: 'Notación funcional', expr: '$y = f(x)$', note: '$x$: variable independiente; $y$: dependiente.' },
        { name: 'Imagen de $a$', expr: '$f(a)$', note: 'Sustituir $x = a$ en la regla.' },
        { name: 'Preimagen de $b$', expr: '$f(x) = b$', note: 'Resolver la ecuación para $x$.' },
        { name: 'Dominio y recorrido', expr: '$\\text{Dom}(f),\\; \\text{Rec}(f)$', note: 'Entradas permitidas / salidas obtenidas.' },
        { name: 'Prueba de la recta vertical', expr: '$\\le 1 \\text{ corte}$', note: 'Criterio gráfico para ser función.' }
      ]
    },
    {
      groupTitle: '2. Función lineal y función afín',
      items: [
        { name: 'Función lineal', expr: '$f(x) = mx,\\; m \\neq 0$', note: 'Pasa por $(0, 0)$; prop. directa.' },
        { name: 'Función afín', expr: '$f(x) = mx + n,\\; m, n \\neq 0$', note: 'Corta eje $Y$ en $(0, n)$.' },
        { name: 'Función constante', expr: '$f(x) = n,\\; m = 0$', note: 'Recta horizontal paralela a eje $X$.' },
        { name: 'Función identidad', expr: '$f(x) = x$', note: '$m = 1,\\; n = 0$; bisectriz del I y III cuad.' }
      ]
    },
    {
      groupTitle: '3. Pendiente de una recta',
      items: [
        { name: 'Pendiente por dos puntos', expr: '$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$', note: 'Con $x_1 \\neq x_2$.' },
        { name: 'Pendiente desde forma general', expr: '$Ax + By + C = 0 \\implies m = -\\dfrac{A}{B}$', note: 'Con $B \\neq 0$.' },
        { name: 'Recta creciente / decreciente', expr: '$m > 0 \\uparrow,\\; m < 0 \\downarrow$', note: 'Lectura de izquierda a derecha.' },
        { name: 'Recta horizontal / vertical', expr: '$m = 0 \\;\\text{ vs. }\\; m \\text{ indefinida}$', note: 'La vertical $x = k$ no es función.' }
      ]
    },
    {
      groupTitle: '4. Ecuación de la recta',
      items: [
        { name: 'Principal (pendiente-intercepto)', expr: '$y = mx + n$', note: 'Forma más cómoda para graficar.' },
        { name: 'Punto-pendiente', expr: '$y - y_1 = m(x - x_1)$', note: 'Con $m$ y punto $P_1(x_1, y_1)$.' },
        { name: 'General', expr: '$Ax + By + C = 0$', note: 'Con $A, B$ no ambos nulos.' },
        { name: 'Segmentaria (canónica)', expr: '$\\dfrac{x}{a} + \\dfrac{y}{b} = 1$', note: 'Corta ejes en $(a, 0)$ y $(0, b)$.' }
      ]
    },
    {
      groupTitle: '5. Interceptos con los ejes coordenados',
      items: [
        { name: 'Corte con eje $Y$', expr: '$(0, n)$', note: 'Se obtiene evaluando $x = 0$.' },
        { name: 'Corte con eje $X$ (cero)', expr: '$\\left(-\\dfrac{n}{m},\\; 0\\right)$', note: 'Se obtiene resolviendo $f(x) = 0$.' },
        { name: 'Desde forma general (eje $Y$)', expr: '$n = -\\dfrac{C}{B}$', note: 'Con $B \\neq 0$.' },
        { name: 'Desde forma general (eje $X$)', expr: '$x_0 = -\\dfrac{C}{A}$', note: 'Con $A \\neq 0$.' }
      ]
    },
    {
      groupTitle: '6. Posiciones relativas entre rectas',
      items: [
        { name: 'Paralelas distintas', expr: '$m_1 = m_2 \\;\\land\\; n_1 \\neq n_2$', note: 'No se intersectan.' },
        { name: 'Coincidentes', expr: '$m_1 = m_2 \\;\\land\\; n_1 = n_2$', note: 'Misma recta (infinitos puntos).' },
        { name: 'Secantes', expr: '$m_1 \\neq m_2$', note: 'Se cortan en un único punto.' },
        { name: 'Perpendiculares', expr: '$m_1 \\cdot m_2 = -1$', note: 'Recíprocas y opuestas.' },
        { name: 'Punto de intersección', expr: '$m_1x + n_1 = m_2x + n_2$', note: 'Igualación directa de ambas funciones.' }
      ]
    },
    {
      groupTitle: '7. Modelamiento contextual PAES M1',
      items: [
        { name: 'Tarifa con cargo fijo', expr: '$C(x) = c_{\\text{var}} \\cdot x + c_{\\text{fijo}}$', note: '$m$: costo por unidad; $n$: cobro base.' },
        { name: 'Llenado / vaciado constante', expr: '$V(t) = V_0 \\pm r \\cdot t$', note: '$+$ si llena; $-$ si vacía.' },
        { name: 'Tiempo de vaciado total', expr: '$t_{\\text{fin}} = \\dfrac{V_0}{r}$', note: 'Se resuelve $V(t) = 0$.' },
        { name: 'Verificación lineal en tabla', expr: '$\\dfrac{\\Delta y}{\\Delta x} = \\text{cte}$', note: 'Si además $(0, 0)$ cumple, es lineal.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-alg7-1',
      prompt: 'Si $f(x) = -2x + 9$, ¿cuál es la preimagen de $1$?',
      options: [
        { id: 'A', text: '$4$' },
        { id: 'B', text: '$5$' },
        { id: 'C', text: '$7$' },
        { id: 'D', text: '$11$' }
      ],
      correct: 'A',
      explanation: 'Resolvemos $-2x + 9 = 1 \\implies -2x = -8 \\implies x = 4$.'
    },
    {
      id: 'qc-alg7-2',
      prompt: '¿Cuál es la pendiente de la recta que pasa por $(1, -3)$ y $(5, 5)$?',
      options: [
        { id: 'A', text: '$\\frac{1}{2}$' },
        { id: 'B', text: '$1$' },
        { id: 'C', text: '$2$' },
        { id: 'D', text: '$-2$' }
      ],
      correct: 'C',
      explanation: '$m = \\frac{5 - (-3)}{5 - 1} = \\frac{8}{4} = 2$.'
    },
    {
      id: 'qc-alg7-3',
      prompt: '¿Cuál recta es **paralela** a $y = 4x - 3$ y pasa por $(0, 7)$?',
      options: [
        { id: 'A', text: '$y = -\\frac{1}{4}x + 7$' },
        { id: 'B', text: '$y = 4x + 7$' },
        { id: 'C', text: '$y = 7x - 3$' },
        { id: 'D', text: '$y = -4x + 7$' }
      ],
      correct: 'B',
      explanation: 'Paralela $\\implies m = 4$. Como pasa por $(0, 7)$, $n = 7$.'
    }
  ],
  guideTheory: {
    objective: 'Dominar la lectura gráfica, la ecuación de la recta, el cálculo de imágenes y preimágenes, y el modelamiento de situaciones reales mediante funciones lineales y afines.',
    intro: 'Esta síntesis reúne las definiciones, representaciones y criterios operativos esenciales para resolver los 12 ejercicios de la guía. Vincula siempre las **tres representaciones** de una recta: fórmula, tabla y gráfica.',
    sections: [
      {
        num: '0.1',
        title: 'Función lineal vs. función afín',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**Función lineal:** $f(x) = mx$ ($m \\neq 0,\\; n = 0$). Pasa siempre por el origen $(0, 0)$ y modela proporcionalidad directa ($\\frac{y}{x} = m$).',
              '**Función afín:** $f(x) = mx + n$ ($m \\neq 0,\\; n \\neq 0$). Corta al eje $Y$ en $(0, n)$ y corresponde a una traslación vertical de $f(x) = mx$.',
              '**Imagen vs. preimagen:** para la imagen de $a$, reemplaza $x = a$ y calcula $f(a)$. Para la preimagen de $b$, resuelve $f(x) = b$ y despeja $x$.'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 235 142" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Recta afín y lineal en el plano">
          <rect width="235" height="142" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <line x1="20" y1="96" x2="215" y2="96" stroke="#111111" stroke-width="1"/>
          <line x1="90" y1="128" x2="90" y2="14" stroke="#111111" stroke-width="1"/>
          <text x="219" y="99" font-family="serif" font-size="10" font-style="italic">x</text>
          <text x="95" y="20" font-family="serif" font-size="10" font-style="italic">y</text>
          <line x1="36" y1="123" x2="188" y2="47" stroke="#111111" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="36" y1="95" x2="188" y2="19" stroke="#111111" stroke-width="1.8"/>
          <circle cx="90" cy="96" r="3" fill="#FFFFFF" stroke="#111111" stroke-width="1.2"/>
          <circle cx="90" cy="68" r="3" fill="#111111"/>
          <text x="83" y="62" text-anchor="end" font-family="sans-serif" font-size="8.8" font-weight="700">(0, n)</text>
          <text x="96" y="109" font-family="sans-serif" font-size="8.5">(0, 0)</text>
          <text x="108" y="34" font-family="serif" font-size="8.8" font-style="italic">y = mx + n</text>
          <text x="155" y="76" font-family="serif" font-size="8.8" font-style="italic">y = mx</text>
        </svg>`,
        sideCaption: 'Misma pendiente m = rectas paralelas.'
      },
      {
        num: '0.2',
        title: 'Pendiente, ecuación de la recta e interceptos',
        items: [
          {
            type: 'bullets',
            items: [
              '**Ecuación punto-pendiente:** con $m$ y un punto $(x_1, y_1)$, escribe $y - y_1 = m(x - x_1)$ y despeja $y$.',
              '**Corte con el eje $Y$:** evalúa $x = 0 \\implies (0, n)$ (valor inicial en problemas contextualizados).',
              '**Corte con el eje $X$ (cero):** resuelve $mx + n = 0 \\implies \\left(-\\frac{n}{m},\\; 0\\right)$.'
            ]
          },
          {
            type: 'boxed',
            formula: '$$m = \\frac{y_2 - y_1}{x_2 - x_1} \\qquad (x_1 \\neq x_2)$$',
            note: 'En contexto, $m$ es la **tasa de cambio** (unidades de $y$ por cada unidad de $x$) y $n$ es el **cargo fijo o valor inicial**.'
          }
        ]
      },
      {
        num: '0.3',
        title: 'Posiciones relativas entre rectas',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Condiciones algebraicas para L₁: y = m₁x + n₁ y L₂: y = m₂x + n₂',
            headers: ['Relación', 'Condición en m y n', 'Puntos en común'],
            rows: [
              ['Paralelas distintas', '$m_1 = m_2$ y $n_1 \\neq n_2$', 'Ninguno ($0$)'],
              ['Coincidentes', '$m_1 = m_2$ y $n_1 = n_2$', 'Infinitos'],
              ['Secantes', '$m_1 \\neq m_2$', '$1$ punto'],
              ['Perpendiculares', '$m_1 \\cdot m_2 = -1$', '$1$ punto ($90^\\circ$)']
            ]
          }
        ]
      },
      {
        num: '0.4',
        title: 'Lectura de tablas y gráficos de movimiento',
        items: [
          {
            type: 'bullets',
            items: [
              '**Criterio en tabla:** una relación es lineal o afín cuando a iguales incrementos $\\Delta x$ corresponden iguales incrementos $\\Delta y$.',
              '**Segmento horizontal ($m = 0$):** en un gráfico distancia-tiempo significa **reposo** (sin avance).',
              '**Mayor rapidez:** corresponde al tramo con mayor valor absoluto $|m|$ (no importa si sube o baja).'
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**Verifica el origen antes de afirmar proporcionalidad directa:** si el enunciado menciona un cargo fijo, cuota inicial o nivel base $n \\neq 0$, el modelo es afín.',
      '**En gráficos con ejes de distinta escala**, jamás estimes la pendiente «a ojo»: lee dos coordenadas exactas de la cuadrícula y aplica $m = \\frac{y_2 - y_1}{x_2 - x_1}$.',
      '**Al buscar cuándo una recta cruza el eje $X$**, recuerda que $y = 0$, no $x = 0$.',
      '**Al comparar dos planes o tarifas**, el plan más conveniente es la recta que queda **más abajo** (menor costo).'
    ]
  },
  guideExercises: [
    {
      id: 'g-alg7-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En el siguiente plano cartesiano se representa la gráfica de una función afín $f$. ¿Cuál es la expresión algebraica que define a $f(x)$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Recta que pasa por (0, 2) y (4, 0)">
        <rect width="215" height="170" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <g stroke="#E5E5E5" stroke-width="0.7">
          <line x1="25" y1="20" x2="25" y2="150"/><line x1="55" y1="20" x2="55" y2="150"/><line x1="115" y1="20" x2="115" y2="150"/><line x1="145" y1="20" x2="145" y2="150"/><line x1="175" y1="20" x2="175" y2="150"/>
          <line x1="20" y1="28" x2="195" y2="28"/><line x1="20" y1="58" x2="195" y2="58"/><line x1="20" y1="88" x2="195" y2="88"/><line x1="20" y1="148" x2="195" y2="148"/>
        </g>
        <line x1="15" y1="118" x2="200" y2="118" stroke="#111111" stroke-width="1.2"/>
        <line x1="85" y1="155" x2="85" y2="15" stroke="#111111" stroke-width="1.2"/>
        <text x="202" y="121" font-family="serif" font-size="11" font-style="italic">x</text>
        <text x="90" y="21" font-family="serif" font-size="11" font-style="italic">y</text>
        <!-- (0,2) = (85, 58) y (4,0) = (205? no, 1u=22px -> x: 85 + 22*4 = 173, y: 118 - 22*2 = 74) -->
        <line x1="30" y1="45" x2="195" y2="127" stroke="#111111" stroke-width="2"/>
        <circle cx="85" cy="72" r="3.6" fill="#111111"/>
        <circle cx="173" cy="118" r="3.6" fill="#111111"/>
        <text x="77" y="84" text-anchor="end" font-family="sans-serif" font-size="9.5" font-weight="700">2</text>
        <text x="173" y="132" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700">4</text>
        <text x="78" y="130" text-anchor="end" font-family="sans-serif" font-size="9">0</text>
      </svg>`,
      options: [
        { id: 'A', text: '$f(x) = -\\frac{1}{2}x + 2$' },
        { id: 'B', text: '$f(x) = -2x + 2$' },
        { id: 'C', text: '$f(x) = \\frac{1}{2}x + 2$' },
        { id: 'D', text: '$f(x) = -\\frac{1}{2}x + 4$' }
      ],
      correct: 'A',
      hint: 'Lee los dos interceptos $(0, 2)$ y $(4, 0)$, luego calcula $m = \\frac{y_2 - y_1}{x_2 - x_1}$.',
      answer: '$f(x) = -\\frac{1}{2}x + 2$',
      steps: [
        '**Paso 1: Extraer los puntos de corte con los ejes.**\nLa recta corta al eje $Y$ en $(0, 2)$ y al eje $X$ en $(4, 0)$. Por lo tanto, el coeficiente de posición es $n = 2$.',
        '**Paso 2: Calcular la pendiente.**\n$$m = \\frac{0 - 2}{4 - 0} = \\frac{-2}{4} = -\\frac{1}{2}$$',
        '**Paso 3: Escribir y comprobar la función.**\n$$f(x) = -\\frac{1}{2}x + 2$$\nComprobando en $x = 4$: $f(4) = -\\frac{1}{2}(4) + 2 = -2 + 2 = 0$. Correcto.'
      ],
      demreTip: '**Estrategia DEMRE:** En gráficas de rectas decrecientes descarta de inmediato todas las opciones con pendiente positiva. Si además conoces $(0, n)$, verifica la raíz.\n\n**Análisis de distractores:**\n• **Opción B ($-2x + 2$):** Invierte la fórmula de pendiente calculando $\\frac{\\Delta x}{\\Delta y} = \\frac{4}{-2} = -2$.\n• **Opción C ($\\frac{1}{2}x + 2$):** Ignora que la recta baja de izquierda a derecha ($m < 0$).\n• **Opción D ($-\\frac{1}{2}x + 4$):** Confunde el intercepto en el eje $X$ ($4$) con el coeficiente de posición $n$ ($2$).'
    },
    {
      id: 'g-alg7-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Considera la función $h$ definida en $\\mathbb{R}$ por $h(x) = 4x - 9$. ¿Cuál es el valor de $h(-2) + a$, sabiendo que $a$ es la preimagen de $15$?',
      options: [
        { id: 'A', text: '$-11$' },
        { id: 'B', text: '$-1$' },
        { id: 'C', text: '$5$' },
        { id: 'D', text: '$11$' }
      ],
      correct: 'A',
      hint: 'Calcula $h(-2)$ evaluando $x = -2$, y halla $a$ resolviendo $4a - 9 = 15$.',
      answer: '$-11$',
      steps: [
        '**Paso 1: Calcular la imagen $h(-2)$.**\n$$h(-2) = 4(-2) - 9 = -8 - 9 = -17$$',
        '**Paso 2: Calcular la preimagen $a$ de $15$.**\n$$4a - 9 = 15 \\implies 4a = 24 \\implies a = 6$$',
        '**Paso 3: Sumar ambos valores.**\n$$h(-2) + a = -17 + 6 = -11$$'
      ],
      demreTip: '**Estrategia DEMRE:** Separa siempre en dos renglones «imagen» y «preimagen» para no mezclar el signo al evaluar un número negativo.\n\n**Análisis de distractores:**\n• **Opción B ($-1$):** Resulta de evaluar $h(2) = 8 - 9 = -1$ (olvidando el signo negativo de $-2$) y omitir sumar la preimagen $a = 6$.\n• **Opción C ($5$):** Resulta de calcular $h(-2) = -8 + 9 = -1$ y sumarle $a = 6$, fallando en el signo del $-9$.\n• **Opción D ($11$):** Pierde el signo negativo al calcular $h(-2) + a$, tomando $|{-17} + 6| = 11$.'
    },
    {
      id: 'g-alg7-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'En un gimnasio cobran una matrícula fija de \\$18.000 más \\$22.000 por cada mes de suscripción. Si $C(m)$ representa el monto total pagado al completar $m$ meses, ¿cuál de los siguientes modelos expresa $C(m)$ y cuánto paga una persona por un año completo?',
      options: [
        { id: 'A', text: '$C(m) = 18.000m + 22.000$; \\$238.000' },
        { id: 'B', text: '$C(m) = 22.000m + 18.000$; \\$282.000' },
        { id: 'C', text: '$C(m) = 22.000m$; \\$264.000' },
        { id: 'D', text: '$C(m) = 40.000m$; \\$480.000' }
      ],
      correct: 'B',
      hint: 'El cobro mensual multiplica a $m$ (pendiente) y la matrícula fija se suma una sola vez ($n$).',
      answer: '$C(m) = 22.000m + 18.000$; \\$282.000',
      steps: [
        '**Paso 1: Identificar pendiente y coeficiente de posición.**\n• Valor variable por mes: $22.000$ (multiplica a $m$).\n• Matrícula única (cargo fijo): $18.000$ (término constante).',
        '**Paso 2: Plantear la función afín.**\n$$C(m) = 22.000m + 18.000$$',
        '**Paso 3: Evaluar para $1$ año ($m = 12$ meses).**\n$$C(12) = 22.000 \\cdot 12 + 18.000 = 264.000 + 18.000 = 282.000$$'
      ],
      demreTip: '**Estrategia DEMRE:** Identifica qué monto lleva la palabra «por cada»: ese número **siempre** acompaña a la variable independiente.\n\n**Análisis de distractores:**\n• **Opción A:** Intercambia cargo fijo y valor mensual ($18.000 \\cdot 12 + 22.000 = 238.000$).\n• **Opción C:** Omite sumar la matrícula fija inicial de \\$18.000.\n• **Opción D:** Suma matrícula y mensualidad como si la matrícula se cobrara todos los meses.'
    },
    {
      id: 'g-alg7-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'La tabla muestra el nivel de agua $H(t)$ (en cm) de un estanque que se vacía a ritmo constante. ¿A qué minuto el estanque quedará completamente vacío?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 460 88" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabla de vaciado constante del estanque">
        <rect width="460" height="88" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="120" y1="0" x2="120" y2="88" stroke="#111111" stroke-width="0.9"/>
        <line x1="205" y1="0" x2="205" y2="88" stroke="#111111" stroke-width="0.6"/>
        <line x1="290" y1="0" x2="290" y2="88" stroke="#111111" stroke-width="0.6"/>
        <line x1="375" y1="0" x2="375" y2="88" stroke="#111111" stroke-width="0.6"/>
        <line x1="0" y1="44" x2="460" y2="44" stroke="#111111" stroke-width="0.9"/>
        <g font-family="sans-serif" font-size="11.5" text-anchor="middle" fill="#111111">
          <text x="60" y="27" font-weight="700">Tiempo t (min)</text>
          <text x="162" y="27">2</text><text x="247" y="27">5</text><text x="332" y="27">8</text><text x="417" y="27">11</text>
          <text x="60" y="70" font-weight="700">Nivel H (cm)</text>
          <text x="162" y="70">128</text><text x="247" y="70">110</text><text x="332" y="70">92</text><text x="417" y="70">74</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$20\\text{ min}$' },
        { id: 'B', text: '$23{,}3\\text{ min}$' },
        { id: 'C', text: '$24\\text{ min}$' },
        { id: 'D', text: '$26\\text{ min}$' }
      ],
      correct: 'B',
      hint: 'Calcula la razón de descenso por minuto $\\frac{110 - 128}{5 - 2}$, arma $H(t)$ y resuelve $H(t) = 0$.',
      answer: '$23{,}3\\text{ min}$ ($\\frac{70}{3}\\text{ min}$)',
      steps: [
        '**Paso 1: Calcular la pendiente (tasa de vaciado).**\nCada $3$ minutos el nivel baja $18\\text{ cm}$ ($110 - 128 = -18$).\n$$m = \\frac{-18}{3} = -6\\text{ cm/min}$$',
        '**Paso 2: Encontrar el nivel inicial $H(0)$.**\nUsando $(2, 128)$ en $H(t) = -6t + n$:\n$$128 = -6(2) + n \\implies n = 140\\text{ cm}$$',
        '**Paso 3: Resolver $H(t) = 0$.**\n$$140 - 6t = 0 \\implies t = \\frac{140}{6} = \\frac{70}{3} \\approx 23{,}3\\text{ min}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando la tabla empieza en $t = 2$ (y no en $t = 0$), **siempre retrocede** hasta $t = 0$ antes de dividir el nivel por la tasa de cambio.\n\n**Análisis de distractores:**\n• **Opción A ($20\\text{ min}$):** Divide $120$ por $6$ o aproxima erróneamente sin hallar $n = 140$.\n• **Opción C ($24\\text{ min}$):** Redondea $\\frac{70}{3} = 23{,}\\overline{3}$ hacia arriba sin notar que el valor decimal $23{,}3$ está exacto en la opción B.\n• **Opción D ($26\\text{ min}$):** Suma $2$ minutos erróneamente tras calcular $140 / 6$ o se confunde con $\\frac{156}{6}$.'
    },
    {
      id: 'g-alg7-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para hallar la ecuación de la recta que pasa por los puntos $P(2, -1)$ y $Q(6, 7)$, un estudiante realiza el siguiente procedimiento y comete un primer error.\n\n**Paso 1:** Calcula la pendiente: $m = \\frac{7 - (-1)}{6 - 2} = \\frac{8}{4} = 2$.\n**Paso 2:** Plantea la forma punto-pendiente con $P(2, -1)$: $y - (-1) = 2(x - 2)$.\n**Paso 3:** Desarrolla: $y + 1 = 2x - 2$.\n**Paso 4:** Despeja: $y = 2x - 3$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'C',
      hint: 'Revisa cuidadosamente la propiedad distributiva $2(x - 2)$.',
      answer: 'Paso 3',
      steps: [
        '**Paso 1 (Correcto):** $m = \\frac{7 - (-1)}{6 - 2} = \\frac{8}{4} = 2$.',
        '**Paso 2 (Correcto):** La forma punto-pendiente con $(x_1, y_1) = (2, -1)$ es $y - (-1) = 2(x - 2)$.',
        '**Paso 3 (PRIMER ERROR):** Al distribuir $2(x - 2)$, multiplicó solo $x$ y olvidó multiplicar el $-2$:\n• Escribió: $y + 1 = 2x - 2$\n• Debía escribir: $y + 1 = 2x - 4$',
        '**Paso 4 (Arrastre):** Con el Paso 3 erróneo, restar $1$ sí da $2x - 3$; la recta correcta es $y = 2x - 5$.'
      ],
      demreTip: '**Estrategia DEMRE:** En ítems de detección de error en rectas, verifica al final si $P(2, -1)$ cumple la ecuación obtenida: $2(2) - 3 = 1 \\neq -1$, lo que confirma al instante que se perdió un $2$ en la distributiva.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** La resta de signos $7 - (-1) = 8$ está correctamente ejecutada.\n• **Opción B (Paso 2):** Tanto $y - (-1)$ como $(x - 2)$ están bien sustituidos.\n• **Opción D (Paso 4):** Dado el Paso 3, $2x - 2 - 1 = 2x - 3$ es correcto; el fallo nació antes.'
    },
    {
      id: 'g-alg7-6',
      num: 6,
      level: 'Tipo PAES',
      habilidad: 'Representar',
      statement: 'El gráfico muestra el viaje de un ciclista desde su casa ($0\\text{ km}$). ¿Durante cuántos minutos estuvo **detenido** y en qué tramo avanzó con **mayor rapidez**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico distancia vs tiempo de un ciclista">
        <rect width="465" height="170" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <g stroke="#E5E5E5" stroke-width="0.7">
          <line x1="115" y1="20" x2="115" y2="135"/><line x1="175" y1="20" x2="175" y2="135"/><line x1="235" y1="20" x2="235" y2="135"/><line x1="295" y1="20" x2="295" y2="135"/><line x1="355" y1="20" x2="355" y2="135"/><line x1="415" y1="20" x2="415" y2="135"/>
          <line x1="55" y1="105" x2="430" y2="105"/><line x1="55" y1="75" x2="430" y2="75"/><line x1="55" y1="45" x2="430" y2="45"/>
        </g>
        <line x1="55" y1="135" x2="435" y2="135" stroke="#111111" stroke-width="1.2"/>
        <line x1="55" y1="135" x2="55" y2="16" stroke="#111111" stroke-width="1.2"/>
        <!-- Tramos: (0,0)-(30,6)-(50,6)-(70,12)-(90,12)-(110,0) -> escala x: 10min=30px? usar 0->55, 20->115, 40->175, 60->235, 80->295, 100->355, 120->415 (3px/min) -->
        <!-- y: 0->135, 4->105, 8->75, 12->45 (7.5px/km) -->
        <polyline points="55,135 145,90 205,90 265,30 355,30 415,135" fill="none" stroke="#111111" stroke-width="2.2"/>
        <circle cx="55" cy="135" r="3" fill="#111111"/><circle cx="145" cy="90" r="3" fill="#111111"/>
        <circle cx="205" cy="90" r="3" fill="#111111"/><circle cx="265" cy="30" r="3" fill="#111111"/>
        <circle cx="355" cy="30" r="3" fill="#111111"/><circle cx="415" cy="135" r="3" fill="#111111"/>
        <g font-family="sans-serif" font-size="9.5" text-anchor="middle" fill="#111111">
          <text x="55" y="150">0</text><text x="115" y="150">20</text><text x="175" y="150">40</text>
          <text x="235" y="150">60</text><text x="295" y="150">80</text><text x="355" y="150">100</text><text x="415" y="150">120</text>
          <text x="235" y="164" font-weight="700">Tiempo (min)</text>
        </g>
        <g font-family="sans-serif" font-size="9.5" text-anchor="end" fill="#111111">
          <text x="49" y="138">0</text><text x="49" y="108">4</text><text x="49" y="78">8</text><text x="49" y="48">12</text><text x="49" y="33">14</text>
        </g>
        <text x="18" y="80" transform="rotate(-90 18 80)" font-family="sans-serif" font-size="9.5" font-weight="700" text-anchor="middle">Distancia (km)</text>
        <g font-family="sans-serif" font-size="9" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="95" y="104">I</text><text x="175" y="83">II</text><text x="225" y="54">III</text><text x="310" y="24">IV</text><text x="396" y="78">V</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$30\\text{ min}$; tramo III' },
        { id: 'B', text: '$50\\text{ min}$; tramo V' },
        { id: 'C', text: '$50\\text{ min}$; tramo III' },
        { id: 'D', text: '$20\\text{ min}$; tramo I' }
      ],
      correct: 'B',
      hint: 'Suma la duración de los tramos horizontales (II y IV). Luego compara la rapidez $|\\Delta d / \\Delta t|$ en los tramos I, III y V.',
      answer: '$50\\text{ min}$; tramo V',
      steps: [
        '**Paso 1: Calcular el tiempo total en reposo (segmentos horizontales).**\n• Tramo II: de $t = 30$ a $t = 50\\text{ min} \\implies 20\\text{ min}$.\n• Tramo IV: de $t = 70$ a $t = 100\\text{ min} \\implies 30\\text{ min}$.\nTotal detenido: $20 + 30 = 50\\text{ min}$.',
        '**Paso 2: Calcular la rapidez $|m|$ en cada tramo con movimiento.**\n• Tramo I: $\\frac{6\\text{ km}}{30\\text{ min}} = 0{,}20\\text{ km/min}$.\n• Tramo III: $\\frac{14 - 6}{70 - 50} = \\frac{8\\text{ km}}{20\\text{ min}} = 0{,}40\\text{ km/min}$.\n• Tramo V: $\\frac{|0 - 14|}{120 - 100} = \\frac{14\\text{ km}}{20\\text{ min}} = 0{,}70\\text{ km/min}$.',
        '**Paso 3: Concluir.**\nEl tramo de mayor rapidez es el **tramo V** ($0{,}70\\text{ km/min} = 42\\text{ km/h}$), aunque sea decreciente (regreso a casa).'
      ],
      demreTip: '**Estrategia DEMRE:** En gráficos distancia-tiempo, la **rapidez** es el valor absoluto $|m|$ de la pendiente. El regreso (pendiente negativa) suele ser una trampa clásica.\n\n**Análisis de distractores:**\n• **Opción A ($30\\text{ min}$; III):** Cuenta solo la segunda pausa e ignora la pendiente de regreso.\n• **Opción C ($50\\text{ min}$; III):** Suma bien las pausas, pero descarta el tramo V por tener pendiente negativa.\n• **Opción D ($20\\text{ min}$; I):** Cuenta solo la primera detención.'
    },
    {
      id: 'g-alg7-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: '¿Cuál es el área del triángulo formado por la recta $L: 3x + 4y = 24$ y los dos ejes coordenados positivos?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo formado por la recta 3x + 4y = 24 y los ejes positivos">
        <rect width="215" height="162" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <polygon points="44,128 172,128 44,32" fill="#ECECEC" stroke="none"/>
        <line x1="20" y1="128" x2="200" y2="128" stroke="#111111" stroke-width="1.2"/>
        <line x1="44" y1="146" x2="44" y2="14" stroke="#111111" stroke-width="1.2"/>
        <line x1="28" y1="20" x2="188" y2="140" stroke="#111111" stroke-width="1.9"/>
        <rect x="44" y="118" width="10" height="10" fill="none" stroke="#111111" stroke-width="0.9"/>
        <circle cx="44" cy="32" r="3" fill="#111111"/>
        <circle cx="172" cy="128" r="3" fill="#111111"/>
        <g font-family="sans-serif" font-size="9" fill="#111111">
          <text x="38" y="35" text-anchor="end" font-weight="700">(0, ?)</text>
          <text x="172" y="142" text-anchor="middle" font-weight="700">(?, 0)</text>
          <text x="128" y="74" font-size="8.8" font-weight="700">3x + 4y = 24</text>
          <text x="84" y="106" font-size="9">Área = ?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$12\\text{ u}^2$' },
        { id: 'B', text: '$24\\text{ u}^2$' },
        { id: 'C', text: '$48\\text{ u}^2$' },
        { id: 'D', text: '$36\\text{ u}^2$' }
      ],
      correct: 'B',
      hint: 'Encuentra los cortes con los ejes ($y = 0$ y $x = 0$), que serán la base y la altura del triángulo rectángulo.',
      answer: '$24\\text{ u}^2$',
      steps: [
        '**Paso 1: Hallar el corte con el eje $X$ ($y = 0$).**\n$$3x = 24 \\implies x = 8 \\implies (8, 0)$$',
        '**Paso 2: Hallar el corte con el eje $Y$ ($x = 0$).**\n$$4y = 24 \\implies y = 6 \\implies (0, 6)$$',
        '**Paso 3: Calcular el área del triángulo rectángulo.**\n$$A = \\frac{\\text{base} \\cdot \\text{altura}}{2} = \\frac{8 \\cdot 6}{2} = 24\\text{ u}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando una recta viene en forma $Ax + By = C$, los interceptos salen mentalmente dividiendo $C$ por $A$ y $C$ por $B$.\n\n**Análisis de distractores:**\n• **Opción A ($12$):** Divide dos veces por $2$ ($24/2 = 12$).\n• **Opción C ($48$):** Calcula $\\text{base} \\cdot \\text{altura} = 8 \\cdot 6 = 48$ olvidando dividir por $2$.\n• **Opción D ($36$):** Usa mal uno de los interceptos.'
    },
    {
      id: 'g-alg7-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'La temperatura $T$ (en $^\\circ\\text{C}$) de un horno desciende linealmente desde que se apaga. A los $4$ minutos marca $180\\,{}^\\circ\\text{C}$ y a los $10$ minutos marca $132\\,{}^\\circ\\text{C}$. ¿Cuál es la temperatura inicial del horno al momento de apagarlo ($t = 0$)?',
      options: [
        { id: 'A', text: '$204\\,{}^\\circ\\text{C}$' },
        { id: 'B', text: '$212\\,{}^\\circ\\text{C}$' },
        { id: 'C', text: '$220\\,{}^\\circ\\text{C}$' },
        { id: 'D', text: '$228\\,{}^\\circ\\text{C}$' }
      ],
      correct: 'B',
      hint: 'Primero encuentra cuánto baja por minuto entre $t = 4$ y $t = 10$; luego retrocede $4$ minutos.',
      answer: '$212\\,{}^\\circ\\text{C}$',
      steps: [
        '**Paso 1: Calcular la tasa de enfriamiento (pendiente).**\n$$m = \\frac{132 - 180}{10 - 4} = \\frac{-48}{6} = -8\\,{}^\\circ\\text{C/min}$$',
        '**Paso 2: Retroceder $4$ minutos desde $t = 4$ hasta $t = 0$.**\n$$180 = -8(4) + T_0 \\implies 180 = -32 + T_0 \\implies T_0 = 212\\,{}^\\circ\\text{C}$$',
        '**Paso 3: Verificación en $t = 10$.**\n$$T(10) = 212 - 8(10) = 212 - 80 = 132\\,{}^\\circ\\text{C}$$ (Correcto).'
      ],
      demreTip: '**Estrategia DEMRE:** No necesitas escribir toda la ecuación si solo piden $T_0$: si baja $8\\,{}^\\circ\\text{C}$ por minuto, $4$ minutos antes estaba $4 \\cdot 8 = 32\\,{}^\\circ\\text{C}$ más caliente.\n\n**Análisis de distractores:**\n• **Opción A ($204$):** Retrocede solo $3$ minutos ($180 + 24 = 204$).\n• **Opción C ($220$):** Retrocede $5$ minutos ($180 + 40 = 220$).\n• **Opción D ($228$):** Retrocede $6$ minutos (el intervalo entre $4$ y $10$) en lugar de $4$.'
    },
    {
      id: 'g-alg7-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'Dos rectas $L_1$ y $L_2$ se intersectan en el punto $(2, 4)$ de forma **perpendicular**. Si $L_1$ corta al eje $X$ en $(6, 0)$, ¿en qué punto corta $L_2$ al eje $Y$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dos rectas perpendiculares en (2, 4)">
        <rect width="215" height="170" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="20" y1="130" x2="200" y2="130" stroke="#111111" stroke-width="1.2"/>
        <line x1="65" y1="158" x2="65" y2="14" stroke="#111111" stroke-width="1.2"/>
        <text x="202" y="133" font-family="serif" font-size="11" font-style="italic">x</text>
        <text x="70" y="20" font-family="serif" font-size="11" font-style="italic">y</text>
        <!-- Escala: 1u=18px, origen=(65,130). (2,4)=(101,58), (6,0)=(173,130), (0,2)=(65,94) -->
        <line x1="68" y1="25" x2="188" y2="145" stroke="#111111" stroke-width="1.7"/>
        <line x1="25" y1="134" x2="145" y2="14" stroke="#111111" stroke-width="1.7" stroke-dasharray="5 3"/>
        <rect x="94" y="65" width="9" height="9" fill="none" stroke="#111111" stroke-width="1" transform="rotate(-45 101 58)"/>
        <circle cx="101" cy="58" r="3.4" fill="#111111"/>
        <circle cx="173" cy="130" r="3.4" fill="#111111"/>
        <circle cx="65" cy="94" r="3.4" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
        <text x="106" y="54" font-family="sans-serif" font-size="9" font-weight="700">(2, 4)</text>
        <text x="173" y="145" text-anchor="middle" font-family="sans-serif" font-size="9">(6, 0)</text>
        <text x="58" y="92" text-anchor="end" font-family="sans-serif" font-size="9" font-weight="700">?</text>
        <text x="150" y="102" font-family="serif" font-size="9.5" font-style="italic">L₁</text>
        <text x="130" y="34" font-family="serif" font-size="9.5" font-style="italic">L₂</text>
      </svg>`,
      options: [
        { id: 'A', text: '$(0, 0)$' },
        { id: 'B', text: '$(0, 2)$' },
        { id: 'C', text: '$(0, 6)$' },
        { id: 'D', text: '$(0, -2)$' }
      ],
      correct: 'B',
      hint: 'Halla $m_1$ usando $(2, 4)$ y $(6, 0)$, luego aplica $m_1 \\cdot m_2 = -1$ y usa $(2, 4)$ en $L_2$.',
      answer: '$(0, 2)$',
      steps: [
        '**Paso 1: Calcular la pendiente de $L_1$.**\n$$m_1 = \\frac{0 - 4}{6 - 2} = \\frac{-4}{4} = -1$$',
        '**Paso 2: Obtener la pendiente perpendicular $m_2$.**\n$$m_1 \\cdot m_2 = -1 \\implies (-1) \\cdot m_2 = -1 \\implies m_2 = 1$$',
        '**Paso 3: Hallar la ecuación de $L_2$ y su corte con eje $Y$.**\nComo $L_2$ pasa por $(2, 4)$:\n$$y - 4 = 1(x - 2) \\implies y = x + 2$$\nAl evaluar $x = 0$, $L_2$ corta al eje $Y$ en **$(0, 2)$**.'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando dos rectas se cruzan a $90^\\circ$ y una tiene pendiente $-1$, la otra tiene pendiente $+1$: cada paso a la izquierda baja lo mismo que avanza.\n\n**Análisis de distractores:**\n• **Opción A $(0, 0)$:** Asume por error que la perpendicular es la función identidad $y = x$.\n• **Opción C $(0, 6)$:** Corresponde al intercepto en eje $Y$ de $L_1$ ($y = -x + 6$), no de $L_2$.\n• **Opción D $(0, -2)$:** Resulta de despejar mal $4 - 2$ con el signo cambiado ($-2$).'
    },
    {
      id: 'g-alg7-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Sea $f(x) = mx + n$ una función afín con $m \\neq 0$ y $n \\neq 0$. ¿Cuál de las siguientes afirmaciones es **siempre verdadera**?',
      options: [
        { id: 'A', text: '$f(x_1 + x_2) = f(x_1) + f(x_2)$ para todo $x_1, x_2 \\in \\mathbb{R}$.' },
        { id: 'B', text: '$f(x + 2) - f(x) = 2m$ para todo $x \\in \\mathbb{R}$.' },
        { id: 'C', text: 'La gráfica de $f$ pasa por el cuadrante I y el cuadrante III.' },
        { id: 'D', text: 'Si $m < 0$, entonces $f(x) < 0$ para todo $x > 0$.' }
      ],
      correct: 'B',
      hint: 'Desarrolla algebraicamente $f(x + 2) - f(x)$ y busca contraejemplos para las otras tres opciones.',
      answer: '$f(x + 2) - f(x) = 2m$ para todo $x \\in \\mathbb{R}$.',
      steps: [
        '**Paso 1: Evaluar la opción A (contraejemplo).**\n$f(x_1 + x_2) = m(x_1 + x_2) + n$, mientras que $f(x_1) + f(x_2) = m(x_1 + x_2) + 2n$. Como $n \\neq 0$, **nunca** son iguales.',
        '**Paso 2: Demostrar la opción B.**\n$$f(x + 2) - f(x) = [m(x + 2) + n] - (mx + n) = mx + 2m + n - mx - n = 2m$$\nSe cumple para todo $x \\in \\mathbb{R}$ y cualquier $m, n$.',
        '**Paso 3: Descartar C y D con contraejemplos.**\n• Opción C: $f(x) = -x + 2$ pasa por I, II y IV (no por III).\n• Opción D: para $f(x) = -x + 5$ y $x = 1 > 0$, se tiene $f(1) = 4 > 0$.'
      ],
      demreTip: '**Estrategia DEMRE:** En ítems de *Argumentar* con cuantificador «siempre verdadera», la forma más rápida de descartar es probar un ejemplo sencillo como $f(x) = -x + 2$.\n\n**Análisis de distractores:**\n• **Opción A:** Propiedad exclusiva de la función **lineal** ($n = 0$); falla en cualquier afín.\n• **Opción C:** Solo es siempre cierta si $n = 0$ y $m > 0$.\n• **Opción D:** Olvida que si $n > 0$, la recta sigue siendo positiva hasta su raíz $x = -\\frac{n}{m}$.'
    },
    {
      id: 'g-alg7-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'En el gráfico se comparan las tarifas mensuales de dos planes de telefonía según los gigabytes ($x$) consumidos. ¿Para qué cantidad de gigabytes el Plan B es **más conveniente** que el Plan A?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 460 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparación gráfica entre Plan A y Plan B">
        <rect width="460" height="165" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="60" y1="132" x2="430" y2="132" stroke="#111111" stroke-width="1.2"/>
        <line x1="60" y1="132" x2="60" y2="16" stroke="#111111" stroke-width="1.2"/>
        <!-- Plan A: 5000 + 800x -> (0,5000)=(60,104), (10,13000)=(260,59), (15,17000)=(360,36.5) -->
        <!-- Plan B: 9000 + 400x -> (0,9000)=(60,81.5), (10,13000)=(260,59), (15,15000)=(360,48) -->
        <line x1="60" y1="104" x2="400" y2="27.5" stroke="#111111" stroke-width="2"/>
        <line x1="60" y1="81.5" x2="400" y2="43" stroke="#111111" stroke-width="2" stroke-dasharray="6 3"/>
        <line x1="260" y1="132" x2="260" y2="59" stroke="#666666" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="60" y1="59" x2="260" y2="59" stroke="#666666" stroke-width="1" stroke-dasharray="3 3"/>
        <circle cx="260" cy="59" r="4" fill="#111111"/>
        <g font-family="sans-serif" font-size="9.5" fill="#111111">
          <text x="53" y="107" text-anchor="end">5.000</text>
          <text x="53" y="85" text-anchor="end">9.000</text>
          <text x="53" y="62" text-anchor="end">13.000</text>
          <text x="260" y="147" text-anchor="middle" font-weight="700">10</text>
          <text x="245" y="160" text-anchor="middle" font-weight="700">Consumo (GB)</text>
          <text x="404" y="29" font-weight="700">Plan A</text>
          <text x="404" y="47" font-weight="700">Plan B</text>
          <text x="155" y="114" font-size="8.5" fill="#333333">A más barato</text>
          <text x="325" y="65" font-size="8.5" fill="#333333">B más barato</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: 'Para menos de $10\\text{ GB}$' },
        { id: 'B', text: 'Para exactamente $10\\text{ GB}$' },
        { id: 'C', text: 'Para más de $10\\text{ GB}$' },
        { id: 'D', text: 'Para más de $13\\text{ GB}$' }
      ],
      correct: 'C',
      hint: 'El plan más conveniente es la recta que queda **más abajo** (menor costo).',
      answer: 'Para más de $10\\text{ GB}$ ($x > 10$)',
      steps: [
        '**Paso 1: Identificar el punto de equilibrio.**\nAmbas rectas se cortan en $(10, 13.000)$: con $10\\text{ GB}$ ambos planes cuestan \\$13.000.',
        '**Paso 2: Comparar visualmente a la izquierda y derecha de $x = 10$.**\n• Para $x < 10$: la línea continua (Plan A) está por **debajo** (menor costo).\n• Para $x > 10$: la línea punteada (Plan B) queda por **debajo** (menor costo).',
        '**Paso 3: Verificar con un valor ($x = 15$).**\n• $A(x) = 5.000 + 800x \\implies A(15) = 17.000$.\n• $B(x) = 9.000 + 400x \\implies B(15) = 15.000 < 17.000$.'
      ],
      demreTip: '**Estrategia DEMRE:** En gráficos de costos, «más conveniente» significa **la curva inferior** (pagar menos). No confundas con gráficos de ingresos o ganancias, donde conviene la curva superior.\n\n**Análisis de distractores:**\n• **Opción A ($x < 10$):** Invierte el criterio, eligiendo donde el Plan B es más caro.\n• **Opción B ($x = 10$):** Es el punto de igualdad, donde ninguno es estrictamente mejor.\n• **Opción D ($x > 13$):** Confunde la coordenada vertical ($13.000$) con el consumo en GB ($10$).'
    },
    {
      id: 'g-alg7-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Sea $f$ una función afín tal que $f(1) = 4$ y $f(f(1)) = 13$. ¿Cuál es el valor de $f(5)$?',
      options: [
        { id: 'A', text: '$14$' },
        { id: 'B', text: '$16$' },
        { id: 'C', text: '$17$' },
        { id: 'D', text: '$19$' }
      ],
      correct: 'B',
      hint: 'Reemplaza $f(1) = 4$ dentro de $f(f(1)) = 13$ para obtener el segundo punto $(4, 13)$.',
      answer: '$16$',
      steps: [
        '**Paso 1: Traducir el dato compuesto.**\nComo $f(1) = 4$, al sustituir en $f(f(1)) = 13$ obtenemos:\n$$f(4) = 13$$',
        '**Paso 2: Determinar la pendiente de $f$.**\nCon $(1, 4)$ y $(4, 13)$:\n$$m = \\frac{13 - 4}{4 - 1} = \\frac{9}{3} = 3$$',
        '**Paso 3: Hallar $n$ y evaluar $f(5)$.**\n$$4 = 3(1) + n \\implies n = 1 \\implies f(x) = 3x + 1$$\n$$f(5) = 3(5) + 1 = 16$$'
      ],
      demreTip: '**Estrategia DEMRE:** No te asustes con $f(f(1))$: trabaja **de adentro hacia afuera**. En cuanto reemplazas $f(1)$ por $4$, se convierte en un problema estándar de dos puntos.\n\n**Análisis de distractores:**\n• **Opción A ($14$):** Suma $1$ a $13$ pensando que $f(5) = f(4) + 1$ en lugar de sumar $m = 3$.\n• **Opción C ($17$):** Calcula $f(5) = 3(5) + 2 = 17$ errando en el intercepto $n$.\n• **Opción D ($19$):** Evalúa $f(6) = 3(6) + 1 = 19$ o suma erróneamente $2m = 6$ a $13$.'
    }
  ]
};

export default FUNC_LINEAL_CHAPTER;
