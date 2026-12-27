/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo II: Álgebra y Funciones
 * Capítulo 10: Problemas Integrados de Álgebra y Funciones
 */

const MAPA_TOMO2_SVG = `
<svg viewBox="0 0 760 172" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa conceptual de integración del Tomo II Álgebra y Funciones">
  <rect x="0" y="0" width="760" height="172" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">ARQUITECTURA INTEGRADORA · TOMO II ÁLGEBRA Y FUNCIONES</text>

  <g font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <!-- Fila superior: Herramientas -->
    <rect x="26" y="42" width="162" height="48" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
    <text x="107" y="63" font-size="10.2" font-weight="700" fill="#16382C">Cap. 01–02 · Base</text>
    <text x="107" y="79" font-size="9.4" fill="#3D3630">Operatoria y factorización</text>

    <line x1="190" y1="66" x2="208" y2="66" stroke="#A67C37" stroke-width="1.8"/>
    <polygon points="212,66 205,62 205,70" fill="#A67C37"/>

    <rect x="214" y="42" width="162" height="48" rx="7" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.2"/>
    <text x="295" y="63" font-size="10.2" font-weight="700" fill="#8C6528">Cap. 03–05 · 1° grado</text>
    <text x="295" y="79" font-size="9.4" fill="#3D3630">Proporciones, ec. e inec.</text>

    <line x1="378" y1="66" x2="396" y2="66" stroke="#A67C37" stroke-width="1.8"/>
    <polygon points="400,66 393,62 393,70" fill="#A67C37"/>

    <rect x="402" y="42" width="162" height="48" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
    <text x="483" y="63" font-size="10.2" font-weight="700" fill="#16382C">Cap. 06–07 · Lineales</text>
    <text x="483" y="79" font-size="9.4" fill="#3D3630">Sistemas 2×2 y rectas</text>

    <line x1="566" y1="66" x2="584" y2="66" stroke="#A67C37" stroke-width="1.8"/>
    <polygon points="588,66 581,62 581,70" fill="#A67C37"/>

    <rect x="590" y="42" width="144" height="48" rx="7" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.2"/>
    <text x="662" y="63" font-size="10.2" font-weight="700" fill="#7D2638">Cap. 08–09 · 2° grado</text>
    <text x="662" y="79" font-size="9.4" fill="#3D3630">Cuadrática y parábola</text>

    <!-- Barra inferior: Síntesis -->
    <rect x="118" y="110" width="524" height="44" rx="8" fill="#16382C"/>
    <text x="380" y="130" font-size="10.8" font-weight="700" fill="#FCFBF7">CAP. 10 · PROBLEMAS INTEGRADOS PAES M1 (MODELAR · REPRESENTAR · RESOLVER · ARGUMENTAR)</text>
    <text x="380" y="145" font-size="9.4" fill="#E6DEC8">Punto de equilibrio · Tarifas por tramos · Optimización con restricciones · Áreas algebraicas</text>
  </g>
</svg>`;

const ALG_INTEGRADOS_CHAPTER = {
  id: 'm1-alg-integrados',
  axisId: 'm1-algebra',
  chapterNum: '10',
  volumeTitle: 'Tomo II · Eje de Álgebra y Funciones',
  unit: 'Integración del eje',
  title: 'Problemas Integrados',
  symbol: '∑',
  includeAllAxisFormulas: true,
  subtitle: 'Síntesis completa del Tomo II: modelamiento algebraico de ingresos y ganancias, tarifas combinadas, intersección de rectas y parábolas, optimización y análisis de errores.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '55–70 min',
  demreWeight: 'Cierre de eje (3–5 ítems integradores en M1)',
  symbology: [
    { symbol: '$G(x) = I(x) - C(x)$', reading: 'Ganancia = Ingreso menos Costo', meaning: 'Relación económica básica en problemas que combinan funciones lineales y cuadráticas.' },
    { symbol: '$I(x) = C(x)$', reading: 'Punto de equilibrio', meaning: 'Cantidad $x$ donde los ingresos igualan exactamente a los costos ($G(x) = 0$).' },
    { symbol: '$f(x) > g(x)$', reading: 'Comparación funcional', meaning: 'Se traduce en una inecuación o lectura gráfica de qué curva está **por encima**.' },
    { symbol: '$f(x) = g(x)$', reading: 'Intersección de curvas', meaning: 'Equivale a resolver un sistema (lineal-lineal o cuadrático-lineal).' },
    { symbol: '$\\Delta = b^2 - 4ac$', reading: 'Discriminante de la diferencia', meaning: 'Al igualar $f(x) = g(x)$, el signo de $\\Delta$ decide si se cortan en $0, 1$ o $2$ puntos.' },
    { symbol: '$\\text{Dom}(f) \\cap \\mathbb{Z}^+$', reading: 'Dominio discreto realista', meaning: 'Si $x$ cuenta personas, cajas o entradas, solo sirven enteros no negativos.' },
    { symbol: '$\\forall x \\in \\mathbb{R}$', reading: '«para todo $x$ real»', meaning: 'Exige demostrar la propiedad algebraicamente o refutarla con un único contraejemplo.' },
    { symbol: '$\\text{Paso } k$', reading: 'Etapa de desarrollo', meaning: 'Verifica equivalencia entre Paso $k-1$ y Paso $k$ sin asumir que el anterior es válido.' }
  ],
  objectives: [
    'Elegir en segundos qué modelo algebraico requiere un enunciado: **proporción, ecuación, inecuación, sistema, recta o parábola**.',
    'Combinar **operatoria algebraica y factorización** con funciones de costo, ingreso y ganancia.',
    'Resolver problemas de **comparación de planes y puntos de equilibrio** usando sistemas e inecuaciones.',
    'Integrar **geometría básica** (perímetros, áreas y Pitágoras) con ecuaciones y funciones cuadráticas.',
    'Detectar con rigor el **primer error** y validar argumentos algebraicos generales.'
  ],
  sections: [
    {
      id: 'sec-10-1',
      num: '10.1',
      title: 'Mapa de reconocimiento: ¿qué herramienta del Tomo II usar?',
      summary: 'La habilidad número uno en la PAES M1 es elegir el modelo correcto antes de empezar a calcular.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 10.1 — Integración de los 9 capítulos previos del Eje de Álgebra y Funciones.',
          markup: MAPA_TOMO2_SVG
        },
        {
          type: 'table',
          caption: 'Tabla 10.1 — Señales del enunciado para identificar el modelo exacto',
          headers: ['Pista en el enunciado', 'Herramienta principal', 'Capítulo'],
          rows: [
            ['«Expresar en términos de $x$», «equivalente a»', 'Operatoria / factorización', 'Cap. 01–02'],
            ['«A mayor $x$, menor $y$ en la misma proporción»', 'Proporcionalidad inversa ($xy = k$)', 'Cap. 03'],
            ['«A lo menos», «como máximo», «no supera»', 'Inecuación de primer grado', 'Cap. 05'],
            ['«Dos incógnitas y dos condiciones simultáneas»', 'Sistema lineal $2 \\times 2$', 'Cap. 06'],
            ['«Cargo fijo + cobro por unidad», «razón constante»', 'Función afín $f(x) = mx + n$', 'Cap. 07'],
            ['«Área/ingreso máximo», «vuelve al suelo», «vértice»', 'Ecuación o función cuadrática', 'Cap. 08–09']
          ]
        }
      ]
    },
    {
      id: 'sec-10-2',
      num: '10.2',
      title: 'Economía y finanzas: costo, ingreso, ganancia y equilibrio',
      summary: 'Uno de los contextos favoritos del DEMRE para mezclar términos semejantes, rectas y parábolas.',
      blocks: [
        {
          type: 'formula',
          label: 'Identidad fundamental de utilidad o ganancia',
          text: '$$G(x) = I(x) - C(x) = p(x) \\cdot x - (c_v \\cdot x + c_f)$$'
        },
        {
          type: 'strategy',
          label: 'Cuidado extremo con los paréntesis al restar costos',
          text: 'Si $I(x) = 8.000x$ y $C(x) = 3.000x + 150.000$, entonces $G(x) = 8.000x - (3.000x + 150.000) = 5.000x \\mathbf{-} 150.000$. ¡El costo fijo siempre se **resta**!'
        }
      ]
    },
    {
      id: 'sec-10-3',
      num: '10.3',
      title: 'Tarifas combinadas y comparación de escenarios',
      summary: 'Cuando dos funciones afines se comparan con desigualdades o en un gráfico.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Para comparar dos planes $A(x)$ y $B(x)$: primero iguala $A(x) = B(x)$ para hallar el **punto de indiferencia $x_0$**. Luego analiza el signo de las pendientes: el plan con **menor pendiente** conviene para consumos **grandes** ($x > x_0$), mientras que el de **menor cargo fijo** conviene para consumos **pequeños** ($x < x_0$).'
        }
      ]
    },
    {
      id: 'sec-10-4',
      num: '10.4',
      title: 'Álgebra geométrica: mallas, marcos y dimensiones variables',
      summary: 'Cómo traducir figuras con incógnitas en perímetros, áreas y optimización.',
      blocks: [
        {
          type: 'list',
          items: [
            '**Conteo de aristas o segmentos:** en una malla rectangular de $m \\times n$ cuadrados, hay $(m + 1)$ filas horizontales de largo $n$ y $(n + 1)$ columnas verticales de largo $m$.',
            '**Perímetro vs. área:** recuerda que el perímetro es **lineal** (unidades $\\text{cm}$) y el área es **cuadrática** ($\\text{cm}^2$).',
            '**Verificación dimensional:** al reemplazar un caso pequeño (por ejemplo $1 \\times 1$ o $2 \\times 2$), comprueba tu fórmula antes de marcar.'
          ]
        }
      ]
    },
    {
      id: 'sec-10-5',
      num: '10.5',
      title: 'Intersección de sistemas no lineales (recta y parábola)',
      summary: 'Unir el Capítulo 06 (Sistemas), el 07 (Rectas), el 08 (Discriminante) y el 09 (Parábolas).',
      blocks: [
        {
          type: 'paragraph',
          text: 'Al igualar $ax^2 + bx + c = mx + n$, obtenemos una sola ecuación cuadrática $ax^2 + (b - m)x + (c - n) = 0$. Su discriminante $\\Delta$ decide todo: si $\\Delta > 0$ la recta **corta** en $2$ puntos; si $\\Delta = 0$ es **tangente** ($1$ punto); si $\\Delta < 0$ **no toca** la parábola.'
        }
      ]
    },
    {
      id: 'sec-10-6',
      num: '10.6',
      title: 'Checklist maestro antes de cerrar el Tomo II',
      summary: 'Las 4 verificaciones finales que evitan el 90% de los errores tontos en Álgebra.',
      blocks: [
        {
          type: 'list',
          items: [
            '**1. Restricciones y signos:** si multiplicaste/dividiste una inecuación por un negativo, ¿invertiste la desigualdad?',
            '**2. Dominio realista:** si $x$ es un largo, número de objetos o tiempo, ¿descartaste raíces negativas o decimales imposibles?',
            '**3. Pregunta exacta:** ¿te pidieron $x$, $y$, $x + y$, $h$, $k$, el perímetro o el monto total en pesos?',
            '**4. Comprobación rápida:** reemplaza tu respuesta (o un número de prueba como $x = 2$) en el enunciado original.'
          ]
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-alg10-1',
      code: 'E10.1',
      title: 'Ingreso, costo y punto de equilibrio',
      difficulty: 'Básico',
      statement: 'Un emprendimiento tiene costos fijos de \\$120.000, costo variable de \\$4.000 por polera y precio de venta de \\$10.000 cada una. ¿Cuántas poleras debe vender para obtener **al menos** \\$180.000 de ganancia?',
      steps: [
        'Modelamos $I(x) = 10.000x$ y $C(x) = 4.000x + 120.000$.',
        'Ganancia: $G(x) = 10.000x - (4.000x + 120.000) = 6.000x - 120.000$.',
        'Planteamos la inecuación: $6.000x - 120.000 \\ge 180.000 \\implies 6.000x \\ge 300.000 \\implies x \\ge 50$.'
      ],
      answer: 'Al menos $50$ poleras',
      takeaway: 'Usa siempre paréntesis al restar $C(x)$ y traduce «al menos» como $\\ge$.'
    },
    {
      id: 'we-alg10-2',
      code: 'E10.2',
      title: 'Conteo algebraico en mallas rectangulares',
      difficulty: 'Intermedio',
      statement: 'Con palitos de $1\\text{ cm}$ se arma una rejilla de $2$ filas y $n$ columnas de cuadrados unitarios. Expresa el total de palitos necesarios en función de $n$.',
      steps: [
        'Palitos horizontales: hay $2 + 1 = 3$ filas horizontales, cada una con $n$ palitos $\\implies 3n$.',
        'Palitos verticales: hay $n + 1$ columnas verticales, cada una con $2$ palitos $\\implies 2(n + 1) = 2n + 2$.',
        'Total: $3n + 2n + 2 = 5n + 2$.',
        'Verificamos para $n = 1$ (dos cuadrados apilados): $5(1) + 2 = 7$ palitos (exacto).'
      ],
      answer: '$5n + 2$',
      takeaway: 'Comprobar siempre con $n = 1$ y $n = 2$ asegura cero errores en fórmulas de conteo.'
    },
    {
      id: 'we-alg10-3',
      code: 'E10.3',
      title: 'Determinar tangencia entre una recta y una parábola',
      difficulty: 'Intermedio',
      statement: '¿Para qué valor de $k$ la recta $y = 4x + k$ es **tangente** a la parábola $y = x^2 + 2x + 5$?',
      steps: [
        'Igualamos ambas funciones: $x^2 + 2x + 5 = 4x + k \\implies x^2 - 2x + (5 - k) = 0$.',
        'Tangencia equivale a **exactamente una solución real**, es decir, $\\Delta = 0$.',
        '$\\Delta = (-2)^2 - 4(1)(5 - k) = 4 - 20 + 4k = 4k - 16 = 0 \\implies k = 4$.'
      ],
      answer: '$k = 4$',
      takeaway: 'Recta tangente a parábola $\\iff \\Delta = 0$ en la ecuación resultante de igualarlas.'
    },
    {
      id: 'we-alg10-4',
      code: 'E10.4',
      title: 'Sistema lineal que alimenta una función afín',
      difficulty: 'Tipo PAES',
      statement: 'Una función afín $f(x) = mx + n$ cumple $f(2) + f(4) = 26$ y $f(5) - f(1) = 12$. Halla $f(10)$.',
      steps: [
        'De $f(5) - f(1) = (5m + n) - (m + n) = 4m = 12 \\implies m = 3$.',
        'De $f(2) + f(4) = (2m + n) + (4m + n) = 6m + 2n = 26$. Con $m = 3$: $18 + 2n = 26 \\implies 2n = 8 \\implies n = 4$.',
        'Evaluamos $f(10) = 3(10) + 4 = 34$.'
      ],
      answer: '$34$',
      takeaway: 'En cualquier función afín, $f(b) - f(a) = m(b - a)$ elimina $n$ instantáneamente.'
    },
    {
      id: 'we-alg10-5',
      code: 'E10.5',
      title: 'Máxima diferencia vertical entre dos curvas',
      difficulty: 'Tipo PAES',
      statement: 'El ingreso de una pyme es $I(x) = -x^2 + 30x$ y su costo es $C(x) = 6x + 40$ (en miles de pesos). ¿Para qué producción $x$ la ganancia es máxima y a cuánto asciende?',
      steps: [
        'Ganancia: $G(x) = (-x^2 + 30x) - (6x + 40) = -x^2 + 24x - 40$.',
        'Producción óptima: $h = -\\frac{24}{2(-1)} = 12$ unidades.',
        'Ganancia máxima: $G(12) = -(12)^2 + 24(12) - 40 = -144 + 288 - 40 = 104$ miles (\\$104.000).'
      ],
      answer: '$x = 12$; \\$104.000',
      takeaway: 'Asegúrate de maximizar $G(x) = I(x) - C(x)$, nunca solo $I(x)$.'
    }
  ],
  demreQuestionIds: ['M1-2026-44', 'M1-REG26-26', 'M1-2026-39', 'M1-2027-36'],
  traps: [
    {
      title: 'Olvidar distribuir el signo menos en G(x) = I(x) − C(x)',
      wrong: '$G(x) = 5.000x - 2.000x + 80.000 = 3.000x + 80.000$.',
      right: '$G(x) = 5.000x - (2.000x + 80.000) = 3.000x - 80.000$.',
      explanation: 'El costo fijo es un **egreso**; sumarlo a la ganancia es un error clásico en la PAES.'
    },
    {
      title: 'Maximizar el ingreso en lugar de la ganancia',
      wrong: 'Si $I(x) = -x^2 + 40x$ y $C(x) = 10x$, la ganancia es máxima en $x = 20$.',
      right: '$G(x) = -x^2 + 30x$, cuya ganancia es máxima en $x = 15$ (no $20$).',
      explanation: 'El costo marginal reduce la posición del vértice: siempre resta $C(x)$ antes de derivar o usar $-\\frac{b}{2a}$.'
    },
    {
      title: 'Confundir el valor de x con el valor de la función',
      wrong: 'Al comparar planes que se cruzan en $(8, 12.000)$, conviene el Plan B desde \\$12.000.',
      right: 'Conviene el Plan B desde $x > 8$ unidades (no $12.000$).',
      explanation: 'Lee con cuidado si la pregunta pide la variable de entrada ($x$) o la de salida ($y$).'
    },
    {
      title: 'Olvidar invertir la desigualdad al dividir por negativo',
      wrong: '$-3x \\ge 12 \\implies x \\ge -4$.',
      right: '$-3x \\ge 12 \\implies x \\le -4$.',
      explanation: 'Multiplicar o dividir ambos miembros por un número negativo siempre invierte el sentido de la desigualdad.'
    }
  ],
  formulas: [
    {
      groupTitle: 'Integración 1. Economía: Costo, Ingreso y Ganancia',
      items: [
        { name: 'Costo total', expr: '$C(x) = c_v \\cdot x + c_f$', note: '$c_v$: unitario; $c_f$: fijo.' },
        { name: 'Ingreso total', expr: '$I(x) = p \\cdot x$', note: 'Si $p$ varía con $x$, $I(x)$ es cuadrático.' },
        { name: 'Ganancia (utilidad)', expr: '$G(x) = I(x) - C(x)$', note: 'Restar **todo** $C(x)$ con paréntesis.' },
        { name: 'Punto de equilibrio', expr: '$I(x) = C(x) \\iff G(x) = 0$', note: 'Ni gana ni pierde.' },
        { name: 'Ganancia máxima', expr: '$x^* = -\\dfrac{b_G}{2a_G},\\quad G_{\\text{máx}} = G(x^*)$', note: 'Requiere $a_G < 0$.' }
      ]
    },
    {
      groupTitle: 'Integración 2. Intersección de curvas y sistemas',
      items: [
        { name: 'Dos rectas', expr: '$m_1x + n_1 = m_2x + n_2$', note: 'Equivale a un sistema $2 \\times 2$.' },
        { name: 'Recta y parábola', expr: '$ax^2 + (b - m)x + (c - n) = 0$', note: '$\\Delta > 0$ secante, $=0$ tangente, $<0$ exterior.' },
        { name: 'Dos parábolas', expr: '$f(x) - g(x) = 0$', note: 'Si $a_1 = a_2$, queda ecuación lineal.' },
        { name: 'Diferencia vertical', expr: '$d(x) = |f(x) - g(x)|$', note: 'Distancia vertical en un mismo $x$.' }
      ]
    },
    {
      groupTitle: 'Integración 3. Comparación de planes y tarifas',
      items: [
        { name: 'Plan fijo + variable', expr: '$P_i(x) = m_i x + n_i$', note: 'Si $m_B < m_A$, $B$ gana para $x$ grande.' },
        { name: 'Umbral de indiferencia', expr: '$x_0 = \\dfrac{n_B - n_A}{m_A - m_B}$', note: 'Punto donde ambos cuestan igual.' },
        { name: 'Comparación estricta', expr: '$P_B(x) < P_A(x)$', note: 'En el gráfico, $B$ queda **debajo**.' },
        { name: 'Redondeo por tramos', expr: '$\\lceil x \\rceil \\text{ o } \\lfloor x \\rfloor$', note: 'Validar si $x$ debe ser entero.' }
      ]
    },
    {
      groupTitle: 'Integración 4. Álgebra geométrica y conteo',
      items: [
        { name: 'Malla de $m \\times n$ cuadrados', expr: '$\\text{segmentos} = m(n+1) + n(m+1)$', note: 'Revisa siempre con $m=n=1$.' },
        { name: 'Área de marco exterior', expr: '$(L+2x)(A+2x) - LA$', note: 'Solo el borde uniforme.' },
        { name: 'Pitágoras algebraico', expr: '$x^2 + (x+d)^2 = c^2$', note: 'Validar $x > 0$.' },
        { name: 'Escalamiento área/lado', expr: '$L \\to kL \\implies A \\to k^2 A$', note: 'Porcentaje se multiplica, no se suma.' }
      ]
    },
    {
      groupTitle: 'Integración 5. Traducción de lenguaje algebraico',
      items: [
        { name: '«A lo menos» / «no menos de»', expr: '$\\ge$', note: 'Incluye el valor frontera.' },
        { name: '«A lo más» / «no supera»', expr: '$\\le$', note: 'Incluye el valor frontera.' },
        { name: '«Estrictamente más que»', expr: '$>$', note: 'Excluye el valor frontera.' },
        { name: '«Diferencia positiva»', expr: '$|a - b| > 0$', note: 'Mayor menos menor.' }
      ]
    },
    {
      groupTitle: 'Integración 6. Verificación y refutación PAES',
      items: [
        { name: 'Probar valores simples', expr: '$x \\in \\{0, 1, 2, -1\\}$', note: 'Detecta errores de signo y factores.' },
        { name: 'Refutar «siempre»', expr: '$\\exists x_0 \\text{ que falla}$', note: 'Un solo contraejemplo basta.' },
        { name: 'Sustitución en sistema', expr: '$f(x^*) = g(x^*) = y^*$', note: 'Comprueba en **ambas** ecuaciones.' },
        { name: 'Unidades y contexto', expr: '$\\text{Dom real} \\cap \\text{sentido físico}$', note: 'Descarta negativos/imposibles.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-alg10-1',
      prompt: 'Una empresa tiene $I(x) = 7.500x$ y $C(x) = 4.500x + 90.000$. ¿Cuántas unidades debe vender para alcanzar el **punto de equilibrio**?',
      options: [
        { id: 'A', text: '$12$' },
        { id: 'B', text: '$20$' },
        { id: 'C', text: '$30$' },
        { id: 'D', text: '$45$' }
      ],
      correct: 'C',
      explanation: '$7.500x = 4.500x + 90.000 \\implies 3.000x = 90.000 \\implies x = 30$.'
    },
    {
      id: 'qc-alg10-2',
      prompt: 'Si una función afín $f$ cumple $f(1) = 5$ y $f(4) = 17$, ¿cuál es el valor de $f(6)$?',
      options: [
        { id: 'A', text: '$21$' },
        { id: 'B', text: '$23$' },
        { id: 'C', text: '$25$' },
        { id: 'D', text: '$29$' }
      ],
      correct: 'C',
      explanation: '$m = \\frac{17 - 5}{4 - 1} = 4$. Desde $x = 4$ avanzamos $2$: $f(6) = 17 + 2(4) = 25$.'
    },
    {
      id: 'qc-alg10-3',
      prompt: '¿Para qué valor de $x$ alcanza su máximo la función $G(x) = (x + 2)(14 - x)$?',
      options: [
        { id: 'A', text: '$6$' },
        { id: 'B', text: '$7$' },
        { id: 'C', text: '$8$' },
        { id: 'D', text: '$12$' }
      ],
      correct: 'A',
      explanation: 'Raíces $x_1 = -2$ y $x_2 = 14$. Por simetría, $h = \\frac{-2 + 14}{2} = 6$.'
    }
  ],
  guideTheory: {
    objective: 'Integrar todos los contenidos del Eje de Álgebra y Funciones (operatoria, factorización, proporciones, ecuaciones, inecuaciones, sistemas y funciones lineales, afines y cuadráticas) en problemas contextualizados tipo DEMRE.',
    intro: 'Esta guía final del Tomo II entrena la toma de decisiones rápida: identificar el modelo exacto, combinar dos o más herramientas algebraicas y verificar el resultado en el contexto del enunciado.',
    sections: [
      {
        num: '0.1',
        title: 'Flujo integrador para elegir el modelo',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**¿Una incógnita con igualdad?** Ecuación de 1° o 2° grado.',
              '**¿Restricción «al menos / a lo más»?** Inecuación lineal.',
              '**¿Dos incógnitas y dos condiciones?** Sistema lineal $2 \\times 2$.',
              '**¿Tasa constante o valor máximo?** Función afín o cuadrática.'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 218 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Intersección de recta y parábola en el plano">
          <rect width="218" height="118" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <line x1="16" y1="96" x2="202" y2="96" stroke="#111111" stroke-width="1"/>
          <line x1="36" y1="108" x2="36" y2="12" stroke="#111111" stroke-width="1"/>
          <path d="M 36 96 Q 112 -22 188 96" fill="none" stroke="#111111" stroke-width="1.8"/>
          <line x1="28" y1="86" x2="196" y2="26" stroke="#111111" stroke-width="1.4" stroke-dasharray="5 3"/>
          <circle cx="62" cy="74" r="2.8" fill="#111111"/>
          <circle cx="152" cy="42" r="2.8" fill="#111111"/>
          <text x="112" y="22" text-anchor="middle" font-family="sans-serif" font-size="8.5" font-weight="700">I(x) vs C(x)</text>
          <text x="108" y="110" text-anchor="middle" font-family="sans-serif" font-size="8.2">Equilibrio: I(x) = C(x)</text>
        </svg>`,
        sideCaption: 'Zona rentable: parábola sobre la recta.'
      },
      {
        num: '0.2',
        title: 'Identidad económica fundamental',
        items: [
          {
            type: 'boxed',
            formula: '$$G(x) = I(x) - C(x) = p \\cdot x - (c_v \\cdot x + c_f)$$',
            note: 'Punto de equilibrio: $G(x) = 0$. Sin pérdidas: $G(x) \\ge 0$. Maximiza siempre $G(x)$, no solo $I(x)$.'
          }
        ]
      },
      {
        num: '0.3',
        title: 'Posición relativa entre recta y parábola',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Discriminante de la ecuación f(x) − g(x) = 0',
            headers: ['Condición', 'Interpretación gráfica', 'Puntos comunes'],
            rows: [
              ['$\\Delta > 0$', 'Recta secante', '$2$'],
              ['$\\Delta = 0$', 'Recta tangente', '$1$'],
              ['$\\Delta < 0$', 'Recta exterior', '$0$']
            ]
          }
        ]
      },
      {
        num: '0.4',
        title: 'Reglas de oro de verificación PAES',
        items: [
          {
            type: 'bullets',
            items: [
              'En fórmulas de conteo (mallas, secuencias), evalúa **$n = 1$ y $n = 2$** para confirmar.',
              'Al restar un binomio o polinomio, **encierra siempre en paréntesis** el sustraendo.',
              'Al terminar, relee la **última oración**: confirma unidad, escala y si piden $x$ o $y$.'
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**No te quedes atrapado expandiendo expresiones:** factorizar y simplificar primero suele cancelar factores molestos.',
      '**En preguntas de «¿cuál es siempre verdadera?»**, bastan $10$ segundos con $x = 0$, $x = -1$ o $x = \\frac{1}{2}$ para descartar falsas.',
      '**Recuerda:** el **Formulario** de este capítulo integra **todas** las fórmulas de los Capítulos 01 al 10 del Tomo II en un solo lugar (299 fórmulas).'
    ]
  },
  guideExercises: [
    {
      id: 'g-alg10-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Modelar',
      statement: 'Una editorial publica libros con un costo fijo de \\$240.000 y un costo variable de \\$3.000 por ejemplar. Si vende cada ejemplar a \\$7.000, ¿cuántos libros debe vender como mínimo para **no tener pérdidas**?',
      options: [
        { id: 'A', text: '$35$' },
        { id: 'B', text: '$40$' },
        { id: 'C', text: '$60$' },
        { id: 'D', text: '$80$' }
      ],
      correct: 'C',
      hint: '«No tener pérdidas» significa $I(x) \\ge C(x)$, es decir, $7.000x \\ge 3.000x + 240.000$.',
      answer: '$60$ ejemplares',
      steps: [
        '**Paso 1: Plantear ingreso y costo.**\n$I(x) = 7.000x$ y $C(x) = 3.000x + 240.000$.',
        '**Paso 2: Resolver la desigualdad $I(x) \\ge C(x)$.**\n$$7.000x \\ge 3.000x + 240.000 \\implies 4.000x \\ge 240.000$$',
        '**Paso 3: Despejar $x$.**\n$$x \\ge \\frac{240.000}{4.000} = 60\\text{ ejemplares}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Divide el costo fijo por la **ganancia unitaria** (margen $= 7.000 - 3.000 = 4.000$): $\\frac{240.000}{4.000} = 60$.\n\n**Análisis de distractores:**\n• **Opción A ($35$):** Divide $240.000$ por $7.000$ redondeando ($34{,}2 \\to 35$), olvidando el costo variable.\n• **Opción B ($40$):** Divide mal $240.000 / 6.000$.\n• **Opción D ($80$):** Divide el costo fijo solo por el costo variable ($3.000$).'
    },
    {
      id: 'g-alg10-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En la secuencia de figuras formadas por fósforos de igual longitud, la Figura 1 tiene $1$ cuadrado, la Figura 2 tiene $2$ cuadrados pegados y la Figura 3 tiene $3$ cuadrados pegados. ¿Cuántos fósforos se necesitan para construir la **Figura 25**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 460 98" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Secuencia de cuadrados unidos con fósforos">
        <rect width="460" height="98" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <!-- Fig 1 -->
        <g transform="translate(36,22)">
          <rect x="0" y="0" width="38" height="38" fill="none" stroke="#111111" stroke-width="2.2"/>
          <text x="19" y="58" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700">Fig. 1 (4)</text>
        </g>
        <!-- Fig 2 -->
        <g transform="translate(132,22)">
          <rect x="0" y="0" width="38" height="38" fill="none" stroke="#111111" stroke-width="2.2"/>
          <rect x="38" y="0" width="38" height="38" fill="none" stroke="#111111" stroke-width="2.2"/>
          <text x="38" y="58" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700">Fig. 2 (7)</text>
        </g>
        <!-- Fig 3 -->
        <g transform="translate(268,22)">
          <rect x="0" y="0" width="38" height="38" fill="none" stroke="#111111" stroke-width="2.2"/>
          <rect x="38" y="0" width="38" height="38" fill="none" stroke="#111111" stroke-width="2.2"/>
          <rect x="76" y="0" width="38" height="38" fill="none" stroke="#111111" stroke-width="2.2"/>
          <text x="57" y="58" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700">Fig. 3 (10)</text>
        </g>
        <text x="415" y="45" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700">…</text>
      </svg>`,
      options: [
        { id: 'A', text: '$75$' },
        { id: 'B', text: '$76$' },
        { id: 'C', text: '$79$' },
        { id: 'D', text: '$100$' }
      ],
      correct: 'B',
      hint: 'El patrón es una función afín $F(n) = 3n + 1$. Verifica con $n = 1, 2, 3$ y evalúa $n = 25$.',
      answer: '$76$ fósforos',
      steps: [
        '**Paso 1: Reconocer la variación constante.**\nCada cuadrado adicional agrega exactamente $3$ fósforos ($4, 7, 10, \\dots$), así que $m = 3$.',
        '**Paso 2: Encontrar el término general.**\nCon $(1, 4)$ en $F(n) = 3n + b$: $4 = 3(1) + b \\implies b = 1$.\n$$F(n) = 3n + 1$$',
        '**Paso 3: Evaluar en $n = 25$.**\n$$F(25) = 3(25) + 1 = 75 + 1 = 76$$'
      ],
      demreTip: '**Estrategia DEMRE:** Mira el fósforo vertical izquierdo fijo ($+1$) más $n$ «letras C invertidas» de $3$ fósforos cada una ($3n$): total $3n + 1$.\n\n**Análisis de distractores:**\n• **Opción A ($75$):** Multiplica $3 \\cdot 25$ olvidando el fósforo inicial $+1$.\n• **Opción C ($79$):** Escribe $F(n) = 3n + 4$ (reemplaza $n$ en vez de $n - 1$).\n• **Opción D ($100$):** Multiplica $4 \\cdot 25$ sin descontar los lados compartidos.'
    },
    {
      id: 'g-alg10-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'En una librería, $2$ cuadernos y $3$ lápices cuestan \\$6.100, mientras que $4$ cuadernos y $1$ lápiz cuestan \\$8.700. Si un cliente lleva $1$ cuaderno y $1$ lápiz, ¿cuánto pagará en total?',
      options: [
        { id: 'A', text: '\\$2.600' },
        { id: 'B', text: '\\$2.700' },
        { id: 'C', text: '\\$2.800' },
        { id: 'D', text: '\\$2.900' }
      ],
      correct: 'B',
      hint: 'Plantea el sistema $2x + 3y = 6.100$ y $4x + y = 8.700$. Multiplica la primera por $2$ y resta.',
      answer: '\\$2.700',
      steps: [
        '**Paso 1: Plantear el sistema lineal $2 \\times 2$.**\n$$\\begin{cases} 2x + 3y = 6.100 \\\\ 4x + y = 8.700 \\end{cases}$$',
        '**Paso 2: Eliminar $x$ multiplicando $E_1$ por $2$.**\n$4x + 6y = 12.200$ menos $4x + y = 8.700$ da:\n$$5y = 3.500 \\implies y = 700$$',
        '**Paso 3: Hallar $x$ y calcular $x + y$.**\n$4x + 700 = 8.700 \\implies 4x = 8.000 \\implies x = 2.000$.\nTotal: $x + y = 2.000 + 700 = \\$2.700$.'
      ],
      demreTip: '**Estrategia DEMRE:** Verifica siempre en **la otra ecuación**: $2(2.000) + 3(700) = 4.000 + 2.100 = 6.100$. ¡Exacto!\n\n**Análisis de distractores:**\n• **Opción A (\\$2.600):** Error al restar $12.200 - 8.700$ ($3.000$ en vez de $3.500$).\n• **Opción C (\\$2.800):** Suma $2.000 + 800$ errando en el valor del lápiz.\n• **Opción D (\\$2.900):** Divide $6.100 + 8.700 = 14.800$ mal.'
    },
    {
      id: 'g-alg10-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'En el siguiente gráfico se representan el **ingreso** $I(x)$ y el **costo total** $C(x)$ (ambos en miles de pesos) de fabricar $x$ artículos. ¿Para qué cantidad de artículos se obtiene la **ganancia máxima** y de cuánto es?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 465 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de ingreso parabólico y costo lineal">
        <rect width="465" height="170" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="55" y1="138" x2="435" y2="138" stroke="#111111" stroke-width="1.2"/>
        <line x1="55" y1="145" x2="55" y2="14" stroke="#111111" stroke-width="1.2"/>
        <!-- I(x) = -x^2 + 12x -> x in [0,12]: escala 28px/u (0=55, 4=167, 6=223, 12=391); y: 2.5px/u (0=138, 36=48) -->
        <!-- Bezier: (0,0)=(55,138), (12,0)=(391,138), vértice (6,36)=(223,48) => control (223,-42) -->
        <path d="M 55 138 Q 223 -42 391 138" fill="none" stroke="#111111" stroke-width="2.1"/>
        <!-- C(x) = 4x + 8 -> (0,8)=(55,118), (10,48)=(335,18) -->
        <line x1="55" y1="118" x2="342" y2="15" stroke="#111111" stroke-width="1.7" stroke-dasharray="6 3"/>
        <!-- Máximo de G(x) = -x^2+8x-8 en x=4: I(4)=32 (y=58), C(4)=24 (y=78) -->
        <line x1="167" y1="58" x2="167" y2="78" stroke="#111111" stroke-width="1.4"/>
        <line x1="167" y1="78" x2="167" y2="138" stroke="#777777" stroke-width="0.9" stroke-dasharray="3 3"/>
        <circle cx="167" cy="58" r="2.8" fill="#111111"/>
        <circle cx="167" cy="78" r="2.8" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <g font-family="sans-serif" font-size="9.2" fill="#111111">
          <text x="167" y="152" text-anchor="middle" font-weight="700">4</text>
          <text x="223" y="152" text-anchor="middle">6</text>
          <text x="391" y="152" text-anchor="middle">12</text>
          <text x="50" y="121" text-anchor="end">8</text>
          <text x="242" y="42" font-weight="700">I(x) = −x² + 12x</text>
          <text x="346" y="24" font-weight="700">C(x) = 4x + 8</text>
          <text x="172" y="71" font-size="8.6">G máx</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$4$ artículos; \\$8.000' },
        { id: 'B', text: '$6$ artículos; \\$4.000' },
        { id: 'C', text: '$4$ artículos; \\$32.000' },
        { id: 'D', text: '$6$ artículos; \\$36.000' }
      ],
      correct: 'A',
      hint: 'Construye $G(x) = I(x) - C(x) = -x^2 + 8x - 8$ y halla su vértice.',
      answer: '$4$ artículos; \\$8.000',
      steps: [
        '**Paso 1: Formular la función ganancia.**\n$$G(x) = (-x^2 + 12x) - (4x + 8) = -x^2 + 8x - 8$$',
        '**Paso 2: Hallar el número óptimo de artículos.**\n$$h = -\\frac{8}{2(-1)} = 4\\text{ artículos}$$',
        '**Paso 3: Evaluar la ganancia máxima.**\n$$G(4) = -(4)^2 + 8(4) - 8 = -16 + 32 - 8 = 8\\text{ (miles)}$$\nEs decir, **\\$8.000** (ingreso \\$32.000 menos costo \\$24.000).'
      ],
      demreTip: '**Estrategia DEMRE:** Observa que el ingreso máximo ocurre en $x = 6$, pero la **mayor separación vertical** entre $I(x)$ y $C(x)$ ocurre antes, en $x = 4$.\n\n**Análisis de distractores:**\n• **Opción B ($6$ artículos; \\$4.000):** Evalúa la ganancia en el vértice del ingreso ($I(6) - C(6) = 36 - 32 = 4$).\n• **Opción C ($4$ artículos; \\$32.000):** Informa solo el ingreso $I(4)$, sin restar $C(4) = 24$.\n• **Opción D ($6$ artículos; \\$36.000):** Entrega el vértice del ingreso $I(x)$ ignorando los costos.'
    },
    {
      id: 'g-alg10-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Un estudiante busca para qué valores de $x$ el plan $B(x) = 3.000 + 200x$ es **más barato** que el plan $A(x) = 500x - 600$, y comete un primer error:\n\n**Paso 1:** Plantea la inecuación $3.000 + 200x < 500x - 600$.\n**Paso 2:** Agrupa términos: $200x - 500x < -600 - 3.000$.\n**Paso 3:** Reduce: $-300x < -3.600$.\n**Paso 4:** Divide por $-300$: $x < 12$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'D',
      hint: 'Revisa qué ocurre al dividir una desigualdad por el número negativo $-300$.',
      answer: 'Paso 4',
      steps: [
        '**Paso 1 (Correcto):** «B más barato que A» se traduce como $B(x) < A(x)$.',
        '**Paso 2 (Correcto):** Resta $500x$ y $3.000$ en ambos miembros.',
        '**Paso 3 (Correcto):** $-300x < -3.600$.',
        '**Paso 4 (PRIMER ERROR):** Dividió por $-300 < 0$ y **no invirtió** el sentido de la desigualdad. Lo correcto es:\n$$x > 12$$'
      ],
      demreTip: '**Estrategia DEMRE:** Comprueba tu desigualdad final con $x = 20$: $B(20) = 7.000 < A(20) = 9.400$ (sí es más barato). Eso delata de inmediato el signo mal puesto en el Paso 4.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** La dirección $<$ coincide con «más barato».\n• **Opción B (Paso 2):** Los signos al transponer términos son correctos.\n• **Opción C (Paso 3):** Tanto $-300$ como $-3.600$ están bien reducidos.'
    },
    {
      id: 'g-alg10-6',
      num: 6,
      level: 'Tipo PAES',
      habilidad: 'Representar',
      statement: 'Se construye una cerca rectangular usando una malla de cuadrados de lado $3\\text{ cm}$. Si la malla tiene $2$ cuadrados de alto y $n$ cuadrados de ancho, ¿cuál es la longitud total de alambre (en cm) usada en **todos** los segmentos interiores y exteriores?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 460 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Malla rectangular de 2 cuadrados de alto por n de ancho">
        <rect width="460" height="110" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <g transform="translate(82,22)">
          <rect x="0" y="0" width="210" height="60" fill="none" stroke="#111111" stroke-width="1.8"/>
          <line x1="0" y1="30" x2="210" y2="30" stroke="#111111" stroke-width="1.4"/>
          <line x1="35" y1="0" x2="35" y2="60" stroke="#111111" stroke-width="1.4"/>
          <line x1="70" y1="0" x2="70" y2="60" stroke="#111111" stroke-width="1.4"/>
          <line x1="175" y1="0" x2="175" y2="60" stroke="#111111" stroke-width="1.4"/>
          <rect x="71" y="1" width="103" height="58" fill="#FFFFFF"/>
          <text x="122" y="34" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700">⋯</text>
          <text x="-12" y="34" text-anchor="end" font-family="sans-serif" font-size="9.5" font-weight="700">2 × 3 cm</text>
          <text x="105" y="-8" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700">n cuadrados (3n cm)</text>
          <text x="105" y="76" text-anchor="middle" font-family="sans-serif" font-size="9">Cada cuadrado tiene lado 3 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$15n + 6$' },
        { id: 'B', text: '$12n + 6$' },
        { id: 'C', text: '$15n + 3$' },
        { id: 'D', text: '$18n + 6$' }
      ],
      correct: 'A',
      hint: 'Cuenta primero los segmentos de $3\\text{ cm}$: $3n$ horizontales y $2(n + 1)$ verticales. Luego multiplica por $3$.',
      answer: '$15n + 6$',
      steps: [
        '**Paso 1: Contar los segmentos horizontales.**\nHay $3$ líneas horizontales de $n$ segmentos cada una: $3n$ segmentos.',
        '**Paso 2: Contar los segmentos verticales.**\nHay $(n + 1)$ líneas verticales de $2$ segmentos cada una: $2(n + 1) = 2n + 2$ segmentos.',
        '**Paso 3: Multiplicar el total de segmentos por $3\\text{ cm}$.**\n$$L(n) = 3 \\cdot (5n + 2) = 15n + 6\\text{ cm}$$\nPrueba con $n = 1$: un rectángulo de $3 \\times 6$ dividido al medio tiene $2(3) + 2(6) + 3 = 21\\text{ cm}$, y $15(1) + 6 = 21$. Exacto.'
      ],
      demreTip: '**Estrategia DEMRE:** Separa siempre **horizontales** y **verticales**: evita contar dos veces las intersecciones. Prueba $n = 1$ al final.\n\n**Análisis de distractores:**\n• **Opción B ($12n + 6$):** Olvida la línea horizontal central ($2n + 2n + 2 = 4n + 2$, por $3$).\n• **Opción C ($15n + 3$):** Cuenta un solo segmento vertical en el extremo derecho en lugar de $2$.\n• **Opción D ($18n + 6$):** Duplica por error la línea horizontal central.'
    },
    {
      id: 'g-alg10-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'Un estacionamiento cobra \\$600 por los primeros $30$ minutos (o fracción) y \\$25 por cada minuto adicional después de los $30$. Si una persona dispone de a lo más \\$2.100, ¿cuántos minutos en total puede estacionar como máximo?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 136" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tarifa por tramos del estacionamiento">
        <rect width="218" height="136" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="38" y1="108" x2="202" y2="108" stroke="#111111" stroke-width="1.1"/>
        <line x1="38" y1="108" x2="38" y2="16" stroke="#111111" stroke-width="1.1"/>
        <line x1="38" y1="84" x2="92" y2="84" stroke="#111111" stroke-width="2.2"/>
        <line x1="92" y1="84" x2="184" y2="28" stroke="#111111" stroke-width="2.2"/>
        <line x1="92" y1="108" x2="92" y2="84" stroke="#666666" stroke-width="0.9" stroke-dasharray="3 3"/>
        <line x1="38" y1="28" x2="184" y2="28" stroke="#666666" stroke-width="0.9" stroke-dasharray="3 3"/>
        <circle cx="92" cy="84" r="3" fill="#111111"/>
        <circle cx="184" cy="28" r="3" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <g font-family="sans-serif" font-size="8.6" fill="#111111">
          <text x="34" y="87" text-anchor="end">600</text>
          <text x="34" y="31" text-anchor="end">2.100</text>
          <text x="92" y="121" text-anchor="middle" font-weight="700">30</text>
          <text x="184" y="121" text-anchor="middle" font-weight="700">t = ?</text>
          <text x="148" y="64" font-size="8">+25/min</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$60$' },
        { id: 'B', text: '$84$' },
        { id: 'C', text: '$90$' },
        { id: 'D', text: '$114$' }
      ],
      correct: 'C',
      hint: 'Para $t > 30$, el costo es $600 + 25(t - 30) \\le 2.100$.',
      answer: '$90$ minutos',
      steps: [
        '**Paso 1: Restar el tramo inicial.**\nCon los primeros $30$ min paga \\$600. Le quedan $2.100 - 600 = \\$1.500$.',
        '**Paso 2: Calcular los minutos adicionales.**\n$$25(t - 30) \\le 1.500 \\implies t - 30 \\le \\frac{1.500}{25} = 60$$',
        '**Paso 3: Sumar los $30$ minutos iniciales.**\n$$t \\le 60 + 30 = 90\\text{ minutos}$$'
      ],
      demreTip: '**Estrategia DEMRE:** En tarifas por tramos, **nunca** olvides volver a sumar el tramo base ($30$ min): la opción A ($60$) es la trampa más frecuente.\n\n**Análisis de distractores:**\n• **Opción A ($60$):** Informa solo los minutos **adicionales**, sin sumar los $30$ iniciales.\n• **Opción B ($84$):** Divide $2.100$ directamente por $25$ ignorando el cobro inicial de \\$600.\n• **Opción D ($114$):** Suma $84 + 30$ cobrando doble los primeros $30$ minutos.'
    },
    {
      id: 'g-alg10-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Se simplifica la expresión algebraica $\\dfrac{x^2 - 9}{x^2 - 5x + 6}$ (para $x \\neq 2, 3$) y luego se evalúa en el valor de $x$ que cumple $\\begin{cases} x + y = 9 \\\\ x - y = 1 \\end{cases}$. ¿Qué resultado se obtiene?',
      options: [
        { id: 'A', text: '$\\frac{8}{3}$' },
        { id: 'B', text: '$3$' },
        { id: 'C', text: '$2$' },
        { id: 'D', text: '$\\frac{5}{2}$' }
      ],
      correct: 'A',
      hint: 'Factoriza numerador y denominador antes de reemplazar $x = 5$.',
      answer: '$\\frac{8}{3}$',
      steps: [
        '**Paso 1: Resolver el sistema para obtener $x$.**\nSumando ambas ecuaciones: $2x = 10 \\implies x = 5$ (y $y = 4$).',
        '**Paso 2: Factorizar y simplificar la fracción.**\n$$\\frac{x^2 - 9}{x^2 - 5x + 6} = \\frac{(x - 3)(x + 3)}{(x - 3)(x - 2)} = \\frac{x + 3}{x - 2}$$',
        '**Paso 3: Evaluar en $x = 5$.**\n$$\\frac{5 + 3}{5 - 2} = \\frac{8}{3}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Simplifica **siempre** antes de reemplazar valores grandes, aunque en este caso $x = 5$ también sirve para comprobar: $\\frac{25 - 9}{25 - 25 + 6} = \\frac{16}{6} = \\frac{8}{3}$.\n\n**Análisis de distractores:**\n• **Opción B ($3$):** Cancela mal o evalúa en $x = 4$ ($\\frac{7}{2}$) redondeando.\n• **Opción C ($2$):** Evalúa usando $y = 4$ o simplifica restando signos mal.\n• **Opción D ($\\frac{5}{2}$):** Cancela $x$ incorrectamente en $\\frac{x + 3}{x - 2}$.'
    },
    {
      id: 'g-alg10-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'Una piscina rectangular mide $10\\text{ m}$ de largo por $6\\text{ m}$ de ancho y se rodea con una vereda uniforme de ancho $x$. Si el presupuesto alcanza para pavimentar **a lo más** $80\\text{ m}^2$ de vereda, ¿cuál es el **mayor** ancho $x$ posible?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Piscina de 10 por 6 rodeada por vereda de ancho x">
        <rect width="220" height="150" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <rect x="26" y="24" width="168" height="100" fill="#E8E8E8" stroke="#111111" stroke-width="1.3"/>
        <rect x="52" y="48" width="116" height="52" fill="#FFFFFF" stroke="#111111" stroke-width="1.2"/>
        <g font-family="sans-serif" font-size="9.5" fill="#111111" text-anchor="middle">
          <text x="110" y="77" font-weight="700">Piscina 10 m × 6 m</text>
          <text x="110" y="39" font-weight="700">x</text>
          <text x="110" y="116" font-weight="700">x</text>
          <text x="39" y="77" font-weight="700">x</text>
          <text x="181" y="77" font-weight="700">x</text>
          <text x="110" y="140" font-size="8.8">Área vereda ≤ 80 m²</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$1{,}5\\text{ m}$' },
        { id: 'B', text: '$2\\text{ m}$' },
        { id: 'C', text: '$2{,}5\\text{ m}$' },
        { id: 'D', text: '$3\\text{ m}$' }
      ],
      correct: 'B',
      hint: 'El área de solo la vereda es $(10 + 2x)(6 + 2x) - 60 \\le 80$.',
      answer: '$2\\text{ m}$',
      steps: [
        '**Paso 1: Expresar el área de la vereda.**\n$$A_{\\text{vereda}} = (10 + 2x)(6 + 2x) - 10 \\cdot 6 = (60 + 32x + 4x^2) - 60 = 4x^2 + 32x$$',
        '**Paso 2: Plantear la desigualdad y resolver la frontera.**\n$$4x^2 + 32x \\le 80 \\implies x^2 + 8x - 20 \\le 0$$\nFactorizamos la frontera: $(x + 10)(x - 2) = 0 \\implies x = 2$ (descartando $x = -10$).',
        '**Paso 3: Concluir.**\nComo $x > 0$ y la parábola $x^2 + 8x - 20$ abre hacia arriba, es $\\le 0$ para $0 < x \\le 2$. El mayor ancho posible es **$2\\text{ m}$**.'
      ],
      demreTip: '**Estrategia DEMRE:** Verifica reemplazando $x = 2$: área total $= 14 \\cdot 10 = 140\\text{ m}^2$; menos piscina $60\\text{ m}^2$ da exactamente $80\\text{ m}^2$.\n\n**Análisis de distractores:**\n• **Opción A ($1{,}5\\text{ m}$):** Deja área $13 \\cdot 9 - 60 = 57 < 80$ (no es el mayor).\n• **Opción C ($2{,}5\\text{ m}$):** Da $15 \\cdot 11 - 60 = 105 > 80$ (excede el presupuesto).\n• **Opción D ($3\\text{ m}$):** Da $16 \\cdot 12 - 60 = 132 > 80$.'
    },
    {
      id: 'g-alg10-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Considera una función cuadrática $f(x) = x^2 - 4x + c$ y una función afín $g(x) = 2x - 5$. ¿Qué condición sobre $c$ garantiza que las gráficas de $f$ y $g$ **no se intersecten** en el plano cartesiano?',
      options: [
        { id: 'A', text: '$c < 4$' },
        { id: 'B', text: '$c = 4$' },
        { id: 'C', text: '$c > 4$' },
        { id: 'D', text: '$c > 9$' }
      ],
      correct: 'C',
      hint: 'Iguala $f(x) = g(x)$, ordena la cuadrática y exige $\\Delta < 0$.',
      answer: '$c > 4$',
      steps: [
        '**Paso 1: Igualar ambas funciones.**\n$$x^2 - 4x + c = 2x - 5 \\implies x^2 - 6x + (c + 5) = 0$$',
        '**Paso 2: Exigir que no existan soluciones reales ($\\Delta < 0$).**\n$$\\Delta = (-6)^2 - 4(1)(c + 5) < 0$$\n$$36 - 4c - 20 < 0 \\implies 16 - 4c < 0$$',
        '**Paso 3: Despejar $c$.**\n$$16 < 4c \\implies c > 4$$\n(Para $c = 4$, son tangentes en $(3, 1)$; para $c > 4$, la parábola queda siempre por encima de la recta.)'
      ],
      demreTip: '**Estrategia DEMRE:** Otra forma ultra rápida: completa el cuadrado en $x^2 - 6x + c + 5 = (x - 3)^2 + (c - 4)$. Para que sea siempre $> 0$, basta que $c - 4 > 0 \\implies c > 4$.\n\n**Análisis de distractores:**\n• **Opción A ($c < 4$):** Produce $\\Delta > 0$, es decir, $2$ intersecciones.\n• **Opción B ($c = 4$):** Es el caso **tangente** ($1$ intersección).\n• **Opción D ($c > 9$):** Confunde la ecuación resultante con $x^2 - 6x + c = 0$ (donde $36 - 4c < 0 \\implies c > 9$), olvidando sumar $+5$ al lado izquierdo.'
    },
    {
      id: 'g-alg10-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un capital de \\$1.000.000 se reparte en dos fondos: uno rinde un $4\\%$ anual y el otro un $7\\%$ anual (ambos con interés simple). Si al cabo de un año se obtienen exactamente \\$58.000 de ganancia total por intereses, ¿cuánto dinero se invirtió en el fondo del **$7\\%$**?',
      options: [
        { id: 'A', text: '\\$400.000' },
        { id: 'B', text: '\\$500.000' },
        { id: 'C', text: '\\$600.000' },
        { id: 'D', text: '\\$700.000' }
      ],
      correct: 'C',
      hint: 'Plantea el sistema $x + y = 1.000.000$ y $0{,}04x + 0{,}07y = 58.000$.',
      answer: '\\$600.000',
      steps: [
        '**Paso 1: Plantear el sistema.**\nSea $x$ el monto al $4\\%$ e $y$ al $7\\%$:\n$$\\begin{cases} x + y = 1.000.000 \\\\ 0{,}04x + 0{,}07y = 58.000 \\end{cases}$$',
        '**Paso 2: Multiplicar la segunda ecuación por $100$.**\n$$4x + 7y = 5.800.000$$',
        '**Paso 3: Reducir restando $4(x + y) = 4.000.000$.**\n$$3y = 1.800.000 \\implies y = \\$600.000$$\n(Verificación: $4\\%$ de \\$400.000 $= \\$16.000$; $7\\%$ de \\$600.000 $= \\$42.000$; suma $= \\$58.000$.)'
      ],
      demreTip: '**Estrategia DEMRE:** La rentabilidad promedio fue $5{,}8\\%$. Por regla de la palanca, la distancia de $5{,}8$ a $4$ ($1{,}8$) y de $5{,}8$ a $7$ ($1{,}2$) está en razón $3 : 2$, así que el $7\\%$ lleva $\\frac{3}{5}$ del total: \\$600.000.\n\n**Análisis de distractores:**\n• **Opción A (\\$400.000):** Es el monto invertido en el fondo del **$4\\%$** ($x$), no del $7\\%$.\n• **Opción B (\\$500.000):** Daría un interés promedio de $5{,}5\\%$ (\\$55.000).\n• **Opción D (\\$700.000):** Daría \\$61.000 de interés.'
    },
    {
      id: 'g-alg10-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Sea $f(x) = mx + n$ una función afín y $g(x) = x^2 - 4$. Si la gráfica de $f$ corta al eje $X$ en la **raíz positiva** de $g$ y corta al eje $Y$ en el **vértice** de $g$, ¿cuál es el valor de $f(5)$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parábola x cuadrado menos 4 y recta f pasando por (0, -4) y (2, 0)">
        <rect width="215" height="162" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="20" y1="68" x2="200" y2="68" stroke="#111111" stroke-width="1.1"/>
        <line x1="100" y1="150" x2="100" y2="12" stroke="#111111" stroke-width="1.1"/>
        <!-- x: 26px/u (0=100, 2=152, -2=48); y: 15px/u (0=68, -4=128) -->
        <path d="M 38 40 Q 100 216 162 40" fill="none" stroke="#666666" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="88" y1="150" x2="176" y2="24" stroke="#111111" stroke-width="2"/>
        <circle cx="100" cy="128" r="3.4" fill="#111111"/>
        <circle cx="152" cy="68" r="3.4" fill="#111111"/>
        <g font-family="sans-serif" font-size="9" fill="#111111">
          <text x="94" y="138" text-anchor="end" font-weight="700">(0, −4)</text>
          <text x="158" y="80" font-weight="700">(2, 0)</text>
          <text x="46" y="80" text-anchor="end">−2</text>
          <text x="172" y="21" font-style="italic" font-weight="700">f</text>
          <text x="45" y="34" font-style="italic">g</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$4$' },
        { id: 'B', text: '$6$' },
        { id: 'C', text: '$8$' },
        { id: 'D', text: '$10$' }
      ],
      correct: 'B',
      hint: 'El vértice de $g(x) = x^2 - 4$ es $(0, -4)$ y su raíz positiva es $(2, 0)$. Con esos dos puntos arma $f(x)$.',
      answer: '$6$',
      steps: [
        '**Paso 1: Obtener ambos puntos desde $g(x) = x^2 - 4$.**\n• Vértice de $g$: $V(0, -4) \\implies n = -4$.\n• Raíces de $g$: $x^2 - 4 = 0 \\implies x = \\pm 2$. La positiva es $(2, 0)$.',
        '**Paso 2: Determinar la ecuación de la recta $f$.**\n$$m = \\frac{0 - (-4)}{2 - 0} = \\frac{4}{2} = 2 \\implies f(x) = 2x - 4$$',
        '**Paso 3: Evaluar $f(5)$.**\n$$f(5) = 2(5) - 4 = 10 - 4 = 6$$'
      ],
      demreTip: '**Estrategia DEMRE:** En problemas que combinan dos funciones distintas ($f$ y $g$), **traduce cada condición a un par ordenado** $(x, y)$ antes de hacer álgebra.\n\n**Análisis de distractores:**\n• **Opción A ($4$):** Evalúa en $x = 4$ o resta $10 - 6$.\n• **Opción C ($8$):** Error de signo en la pendiente ($m = 2$, no $4$) o en $n$.\n• **Opción D ($10$):** Olvida restar el coeficiente de posición $-4$ ($2 \\cdot 5 = 10$).'
    }
  ]
};

export default ALG_INTEGRADOS_CHAPTER;
