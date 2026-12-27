/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo I: Números
 * Capítulo 06: Problemas Integrados de Números
 */

const FLUJO_DEMRE_SVG = `
<svg viewBox="0 0 760 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Método en 4 pasos para resolver problemas integrados PAES">
  <rect x="0" y="0" width="760" height="118" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">MÉTODO EN 4 FASES PARA PROBLEMAS INTEGRADOS DEMRE</text>

  <g font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <rect x="28" y="42" width="154" height="58" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.4"/>
    <text x="105" y="64" font-size="11" font-weight="700" fill="#16382C">1. LECTURA ACTIVA</text>
    <text x="105" y="82" font-size="10.2" fill="#3D3630">Datos, unidades y meta</text>

    <line x1="186" y1="71" x2="206" y2="71" stroke="#A67C37" stroke-width="2"/>
    <polygon points="210,71 202,66 202,76" fill="#A67C37"/>

    <rect x="212" y="42" width="154" height="58" rx="7" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.4"/>
    <text x="289" y="64" font-size="11" font-weight="700" fill="#8C6528">2. MODELAMIENTO</text>
    <text x="289" y="82" font-size="10.2" fill="#3D3630">Elegir ℤ, ℚ, %, aⁿ o ⁿ√a</text>

    <line x1="370" y1="71" x2="390" y2="71" stroke="#A67C37" stroke-width="2"/>
    <polygon points="394,71 386,66 386,76" fill="#A67C37"/>

    <rect x="396" y="42" width="154" height="58" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.4"/>
    <text x="473" y="64" font-size="11" font-weight="700" fill="#16382C">3. CÁLCULO LIMPIO</text>
    <text x="473" y="82" font-size="10.2" fill="#3D3630">Simplificar antes de operar</text>

    <line x1="554" y1="71" x2="574" y2="71" stroke="#A67C37" stroke-width="2"/>
    <polygon points="578,71 570,66 570,76" fill="#A67C37"/>

    <rect x="580" y="42" width="154" height="58" rx="7" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.4"/>
    <text x="657" y="64" font-size="11" font-weight="700" fill="#7D2638">4. VERIFICACIÓN</text>
    <text x="657" y="82" font-size="10.2" fill="#3D3630">Signo, escala y pregunta</text>
  </g>
</svg>`;

const INTEGRADOS_CHAPTER = {
  id: 'm1-num-integrados',
  axisId: 'm1-numeros',
  chapterNum: '06',
  volumeTitle: 'Tomo I · Eje de Números',
  unit: 'Integración del eje',
  title: 'Problemas Integrados',
  symbol: '∑',
  subtitle: 'Síntesis del eje de Números: presupuestos, porcentajes repetidos, escalas en potencias de 10, raíces en geometría y detección de errores.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '45–60 min',
  demreWeight: 'Cierre de eje (3–5 ítems integradores en M1)',
  symbology: [
    { symbol: '$\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}$', reading: 'Cadena de conjuntos numéricos', meaning: 'Resume todos los conjuntos estudiados en el Tomo I.' },
    { symbol: '$V_n = V_0 \\cdot f^n$', reading: 'Variación porcentual repetida', meaning: 'Aplica el mismo factor $f = 1\\pm \\frac{p}{100}$ durante $n$ períodos.' },
    { symbol: '$1\\text{ KB},\\text{ MB},\\text{ GB},\\text{ TB}$', reading: 'Unidades de almacenamiento decimal', meaning: 'Cada salto decimal equivale a multiplicar por $10^3 = 1.000$.' },
    { symbol: '$\\text{cm} \\to \\text{m} \\to \\text{km}$', reading: 'Unidades de longitud', meaning: '$1\\text{ m} = 10^2\\text{ cm}$ y $1\\text{ km} = 10^3\\text{ m} = 10^5\\text{ cm}$.' },
    { symbol: '$\\text{m}^2,\\; \\text{cm}^2$', reading: 'Unidades de área', meaning: 'Al cambiar escala lineal por $k$, el área cambia por $k^2$.' },
    { symbol: '$\\text{m}^3,\\; \\text{L}$', reading: 'Unidades de volumen', meaning: '$1\\text{ L} = 1.000\\text{ cm}^3$ y $1\\text{ m}^3 = 1.000\\text{ L}$.' },
    { symbol: '$d = \\sqrt{a^2 + b^2}$', reading: 'Diagonal / Teorema de Pitágoras', meaning: 'Relaciona potencias y raíces en figuras rectángulas.' },
    { symbol: '$\\text{Paso } k$', reading: 'Etapa de un procedimiento', meaning: 'En ítems de detección de error, revisa si cada paso es equivalente al anterior.' }
  ],
  objectives: [
    'Combinar con fluidez **enteros, racionales, porcentajes, potencias y raíces** en un mismo problema contextualizado.',
    'Aplicar la fórmula $V_n = V_0 \\cdot f^n$ para variaciones porcentuales repetidas.',
    'Realizar conversiones de **unidades y escalas** usando notación científica y potencias de $10$.',
    'Resolver problemas geométricos sencillos que involucran áreas, lados y diagonales con raíces.',
    'Detectar con precisión el **primer error** en procedimientos matemáticos desarrollados paso a paso.'
  ],
  sections: [
    {
      id: 'sec-6-1',
      num: '6.1',
      title: 'Estrategia maestra DEMRE en 4 fases',
      summary: 'Cómo abordar un problema largo sin perderse entre datos, unidades y distracciones.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 6.1 — Secuencia recomendada para enfrentar problemas integrados en la PAES.',
          markup: FLUJO_DEMRE_SVG
        },
        {
          type: 'strategy',
          label: 'Checklist antes de marcar tu alternativa',
          text: '1. Relee la **última frase del enunciado**: ¿piden el precio final, el descuento, el original o el resto?\n2. Revisa las **unidades**: ¿todo está en metros, minutos, meses o pesos?\n3. Haz un chequeo de **orden de magnitud**: si un producto cuesta \\$20.000 y tiene $25\\%$ de descuento, es imposible que cueste \\$25.000 o \\$2.000.'
        }
      ]
    },
    {
      id: 'sec-6-2',
      num: '6.2',
      title: 'Integración de enteros, racionales y porcentajes',
      summary: 'Presupuestos, costos por unidad, recetas y compras por cajas.',
      blocks: [
        {
          type: 'paragraph',
          text: 'En la vida real raramente aparece una fracción aislada: se mezcla con compras por paquete (división euclidiana y enteros), rebajas porcentuales y presupuestos totales.'
        },
        {
          type: 'property',
          label: 'Regla para compras por cajas o envases completos',
          text: 'Si necesitas $N$ unidades y cada caja trae $c$ unidades, divide $N : c$. Si el resto $r > 0$, debes comprar **el entero superior** ($q + 1$ cajas), porque no venden fracciones de caja.'
        }
      ]
    },
    {
      id: 'sec-6-3',
      num: '6.3',
      title: 'Porcentajes repetidos y potencias',
      summary: 'El puente directo entre el Capítulo 03 (Porcentajes) y el Capítulo 04 (Potencias).',
      blocks: [
        {
          type: 'formula',
          label: 'Fórmula de variación porcentual repetida (n períodos iguales)',
          text: '$$V_n = V_0 \\cdot \\left(1 \\pm \\frac{p}{100}\\right)^n$$'
        },
        {
          type: 'paragraph',
          text: 'Por ejemplo, si un computador de \\$800.000 se deprecia un $10\\%$ **anual** durante $3$ años, su valor es $800.000 \\cdot (0{,}9)^3 = 800.000 \\cdot 0{,}729 = \\$583.200$. Observa que perdió el $27{,}1\\%$ acumulado, **no** el $30\\%$.'
        }
      ]
    },
    {
      id: 'sec-6-4',
      num: '6.4',
      title: 'Notación científica, escalas y prefijos',
      summary: 'Manejo ágil de cantidades astronómicas y tecnológicas con potencias de 10.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 6.1 — Prefijos del Sistema Internacional más frecuentes en PAES',
          headers: ['Prefijo', 'Símbolo', 'Potencia de $10$', 'Ejemplo'],
          rows: [
            ['Mili', 'm', '$10^{-3}$', '$1\\text{ mm} = 10^{-3}\\text{ m}$'],
            ['Centi', 'c', '$10^{-2}$', '$1\\text{ cm} = 10^{-2}\\text{ m}$'],
            ['Kilo', 'k', '$10^3$', '$1\\text{ km} = 10^3\\text{ m}$'],
            ['Mega', 'M', '$10^6$', '$1\\text{ MB} = 10^6\\text{ bytes}$'],
            ['Giga', 'G', '$10^9$', '$1\\text{ GB} = 10^9\\text{ bytes}$'],
            ['Tera', 'T', '$10^{12}$', '$1\\text{ TB} = 10^{12}\\text{ bytes}$']
          ]
        }
      ]
    },
    {
      id: 'sec-6-5',
      num: '6.5',
      title: 'Potencias, raíces y geometría aplicada',
      summary: 'Calcular lados, perímetros y diagonales sin perder exactitud radical.',
      blocks: [
        {
          type: 'property',
          label: 'Fórmulas geométricas con radicales más frecuentes',
          text: '• **Lado de un cuadrado** de área $A$: $L = \\sqrt{A}$ · **Diagonal**: $d = L\\sqrt{2}$.\n• **Diagonal de un rectángulo** de lados $a$ y $b$: $d = \\sqrt{a^2 + b^2}$.\n• **Factor de escala:** si los lados de un cuadrado se multiplican por $k$, su **perímetro** se multiplica por $k$, pero su **área** se multiplica por **$k^2$**.'
        }
      ]
    },
    {
      id: 'sec-6-6',
      num: '6.6',
      title: 'Detección del primer error en un procedimiento',
      summary: 'Cómo auditar paso a paso el desarrollo de otra persona — un clásico del DEMRE actual.',
      blocks: [
        {
          type: 'list',
          items: [
            '**No resuelvas todo desde cero primero:** compara cada paso $k$ exclusivamente con el paso $k-1$ para detectar si la igualdad se rompió.',
            '**Sospecha de los sospechosos habituales:** cambio de signo tras paréntesis, $-a^2$ vs $(-a)^2$, suma de exponentes al sumar potencias, $\\sqrt{a+b} = \\sqrt{a}+\\sqrt{b}$, o descuento aplicado al valor final en vez del inicial.',
            '**Verifica el último paso aunque encuentres algo raro:** asegúrate de identificar el **primer** error cometido.'
          ]
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'ex-6-1',
      code: 'Ejemplo 6.1',
      title: 'Emprendimiento: cajas completas, merma y porcentaje de ganancia',
      difficulty: 'Intermedio',
      statement: 'Un taller necesita $75$ frascos de vidrio y el proveedor los vende solo en cajas de $12$ unidades a \\$9.000 cada caja. Si luego el taller vende los $75$ frascos con un producto a \\$1.500 cada uno, ¿cuál es su ganancia neta respecto del gasto total en cajas?',
      steps: [
        '**Paso 1: Calcular cuántas cajas completas debe comprar.**\n$75 : 12 = 6$ cajas con resto $3$ frascos. Como no se venden frascos sueltos, necesita comprar **$7$ cajas**.',
        '**Paso 2: Gasto total en cajas.**\n$7 \\cdot 9.000 = \\$63.000$.',
        '**Paso 3: Ingreso por la venta de los $75$ frascos.**\n$75 \\cdot 1.500 = \\$112.500$.',
        '**Paso 4: Ganancia neta.**\n$112.500 - 63.000 = \\$49.500$.'
      ],
      answer: '\\$49.500',
      takeaway: 'Siempre aproxima hacia arriba al comprar envases indivisibles.'
    },
    {
      id: 'ex-6-2',
      code: 'Ejemplo 6.2',
      title: 'Depreciación porcentual repetida',
      difficulty: 'Intermedio',
      statement: 'Un teléfono valorado en \\$500.000 pierde el $20\\%$ de su valor cada año respecto del año anterior. ¿Cuánto valdrá al cabo de $2$ años?',
      steps: [
        '**Paso 1: Identificar el factor multiplicativo anual.**\nPerder $20\\%$ equivale a conservar el $80\\% \\Rightarrow f = 0{,}80$.',
        '**Paso 2: Elevar al número de años ($n=2$).**\n$$V_2 = 500.000 \\cdot (0{,}80)^2 = 500.000 \\cdot 0{,}64 = \\$320.000$$'
      ],
      answer: '\\$320.000 (perdió el $36\\%$ acumulado, no el $40\\%$)',
      takeaway: 'El modelo $V_0 \\cdot f^n$ resuelve cualquier variación porcentual repetida en una línea.'
    },
    {
      id: 'ex-6-3',
      code: 'Ejemplo 6.3',
      title: 'Conversión de almacenamiento con notación científica',
      difficulty: 'Básico',
      statement: 'Un disco duro de $2\\text{ TB}$ ($2 \\cdot 10^{12}$ bytes) se llena con videos de $4 \\cdot 10^8$ bytes cada uno. ¿Cuántos videos caben como máximo?',
      steps: [
        '**Paso 1: Dividir capacidad total por tamaño de cada video.**\n$$\\frac{2 \\cdot 10^{12}}{4 \\cdot 10^8} = \\frac{2}{4} \\cdot 10^{12-8} = 0{,}5 \\cdot 10^4$$',
        '**Paso 2: Expresar como entero o notación científica.**\n$0{,}5 \\cdot 10^4 = 5 \\cdot 10^3 = 5.000$ videos.'
      ],
      answer: '$5.000$ videos',
      takeaway: 'Divide coeficientes y resta exponentes de $10$ por separado.'
    },
    {
      id: 'ex-6-4',
      code: 'Ejemplo 6.4',
      title: 'Razón entre diagonal y lado de un cuadrado',
      difficulty: 'Intermedio',
      statement: 'El área de un terreno cuadrado es $18\\text{ m}^2$. ¿Cuánto mide su diagonal?',
      steps: [
        '**Paso 1: Obtener el lado $L = \\sqrt{18}$.**\n$L = \\sqrt{9 \\cdot 2} = 3\\sqrt{2}\\text{ m}$.',
        '**Paso 2: Calcular la diagonal $d = L\\sqrt{2}$.**\n$$d = 3\\sqrt{2} \\cdot \\sqrt{2} = 3 \\cdot 2 = 6\\text{ m}$$'
      ],
      answer: '$6\\text{ m}$',
      takeaway: 'También puedes usar directo $d = \\sqrt{2A} = \\sqrt{36} = 6\\text{ m}$.'
    },
    {
      id: 'ex-6-5',
      code: 'Ejemplo 6.5',
      title: 'Auditoría de un desarrollo con error oculto',
      difficulty: 'Tipo PAES',
      statement: 'Un estudiante calcula $2^{-1} + \\sqrt{9+16}$ así:\n• Paso 1: $= \\frac{1}{2} + \\sqrt{9+16}$\n• Paso 2: $= \\frac{1}{2} + \\sqrt{9} + \\sqrt{16}$\n• Paso 3: $= \\frac{1}{2} + 3 + 4 = \\frac{15}{2}$\n¿En qué paso cometió el primer error y cuál es el valor correcto?',
      steps: [
        '**Paso 1: Revisar Paso 1.** $2^{-1} = \\frac{1}{2}$ es correcto.',
        '**Paso 2: Revisar Paso 2.** **¡Error!** Separó $\\sqrt{9+16}$ en $\\sqrt{9}+\\sqrt{16}$, pero la raíz no distribuye sobre la suma.',
        '**Paso 3: Calcular el valor correcto.**\n$$\\frac{1}{2} + \\sqrt{25} = \\frac{1}{2} + 5 = \\frac{11}{2}$$'
      ],
      answer: 'Primer error en el **Paso 2**. Valor correcto: $\\frac{11}{2}$.',
      takeaway: 'Compara cada línea únicamente con la anterior.'
    }
  ],
  demreQuestionIds: ['M1-2026-12', 'M1-2026-17', 'M1-2026-24', 'M1-2027-24'],
  traps: [
    {
      title: 'Redondear hacia abajo al comprar cajas completas',
      wrong: '$75/12 = 6{,}25 \\Rightarrow$ comprar $6$ cajas',
      right: 'Se requieren $7$ cajas (sobran $9$ frascos)',
      explanation: 'Con $6$ cajas solo tendrías $72$ unidades y faltarían $3$.'
    },
    {
      title: 'Multiplicar por $n$ en lugar de elevar a $n$ en porcentajes repetidos',
      wrong: 'Bajar $10\\%$ por $3$ años = bajar $30\\%$',
      right: '$(0{,}9)^3 = 0{,}729 \\Rightarrow$ baja $27{,}1\\%$',
      explanation: 'Cada rebaja porcentual se aplica sobre el valor ya reducido del período anterior.'
    },
    {
      title: 'Confundir factor lineal con factor de área',
      wrong: 'Duplicar el lado duplica el área',
      right: 'Duplicar el lado **cuadruplica** el área ($2^2 = 4$)',
      explanation: 'Las áreas crecen con el cuadrado del factor de escala lineal.'
    },
    {
      title: 'Mezclar unidades de tiempo o distancia sin convertir',
      wrong: '$2\\text{ km} + 300\\text{ m} = 302$',
      right: '$2.000\\text{ m} + 300\\text{ m} = 2.300\\text{ m}$',
      explanation: 'Antes de operar, expresa todos los datos en una misma unidad.'
    }
  ],
  includeAllAxisFormulas: true,
  formulas: [
    {
      groupTitle: 'Modelos integradores compuestos',
      items: [
        { name: 'Porcentaje repetido', expr: '$V_n = V_0 \\cdot f^n$', note: '$f = 1 \\pm \\frac{p}{100}$' },
        { name: 'Crecimiento / Decaimiento', expr: '$P(t) = P_0 \\cdot r^t$', note: '$t$: cantidad de períodos completos' },
        { name: 'Cambios mixtos (% y fracción)', expr: '$V_f = V_0 \\cdot f_1 \\cdot f_2 \\cdots f_k$', note: 'Ej.: $+25\\%$ y $-\\frac{1}{5} \\Rightarrow \\frac{5}{4} \\cdot \\frac{4}{5} = 1$' },
        { name: 'Descuento + IVA (conmutativo)', expr: '$P \\cdot f_d \\cdot 1{,}19 = P \\cdot 1{,}19 \\cdot f_d$', note: 'Mismo total en ambos órdenes' },
        { name: 'Raíz de un porcentaje', expr: '$\\sqrt{p\\%} = \\sqrt{\\dfrac{p}{100}} = \\dfrac{\\sqrt{p}}{10}$', note: 'Ej.: $\\sqrt{25\\%} = 0{,}5 = 50\\%$' }
      ]
    },
    {
      groupTitle: 'Escalamiento 1D / 2D / 3D y geometría numérica',
      items: [
        { name: 'Escala lineal (1D)', expr: '$P_f = k \\cdot P_i$', note: 'Perímetro, lados, radios' },
        { name: 'Escala de área (2D)', expr: '$A_f = k^2 \\cdot A_i$', note: 'Si lado $\\times k$, área $\\times k^2$' },
        { name: 'Escala de volumen (3D)', expr: '$V_f = k^3 \\cdot V_i$', note: 'Si arista $\\times k$, volumen $\\times k^3$' },
        { name: 'Volumen de prisma recto', expr: '$V = A_{\\text{base}} \\cdot h$', note: 'Base cuadrada: $V = L^2 \\cdot h$' },
        { name: 'Cuadrados inscritos (puntos medios)', expr: '$A_{n} = A_1 \\cdot \\left(\\frac{1}{2}\\right)^{n-1}$', note: 'Área se reduce a la mitad por paso' }
      ]
    },
    {
      groupTitle: 'Unidades y prefijos frecuentes PAES',
      items: [
        { name: 'Longitud', expr: '$1\\text{ km} = 10^3\\text{ m} = 10^5\\text{ cm}$', note: '$1\\text{ m} = 100\\text{ cm} = 1.000\\text{ mm}$' },
        { name: 'Área', expr: '$1\\text{ m}^2 = 10^4\\text{ cm}^2$', note: '$1\\text{ km}^2 = 10^6\\text{ m}^2$' },
        { name: 'Capacidad y volumen', expr: '$1\\text{ m}^3 = 1.000\\text{ L}$', note: '$1\\text{ L} = 1.000\\text{ mL} = 1.000\\text{ cm}^3$' },
        { name: 'Tiempo', expr: '$1\\text{ h} = 60\\text{ min} = 3.600\\text{ s}$', note: 'Unificar siempre antes de dividir' },
        { name: 'Datos digitales (SI)', expr: '$1\\text{ TB} = 10^3\\text{ GB} = 10^6\\text{ MB}$', note: '$1\\text{ GB} = 10^9\\text{ bytes}$' }
      ]
    },
    {
      groupTitle: 'Protocolo de auditoría Paso 1–4',
      items: [
        { name: 'Signo ante paréntesis', expr: '$a - (b - c) = a - b + c$', note: 'Revisar **cada** signo interior' },
        { name: 'Distributividad prohibida', expr: '$(a+b)^2 \\neq a^2+b^2;\\; \\sqrt{a+b} \\neq \\sqrt{a}+\\sqrt{b}$', note: 'Validar con $a=9,\\, b=16$' },
        { name: 'Empate mult. / div.', expr: '$a : b \\cdot c = (a : b) \\cdot c$', note: 'Estrictamente de izquierda a derecha' },
        { name: 'IVA inverso e interés compuesto', expr: '$P_{\\text{neto}} = \\frac{P_{\\text{bruto}}}{1{,}19};\\; (1+r)^2 \\neq 1+2r$', note: 'Cambia la base en cada período' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-6-1',
      prompt: 'Un artículo de \\$100.000 sube un $10\\%$ cada año durante $2$ años. ¿Cuál es su precio final?',
      options: [
        { id: 'A', text: '\\$110.000' },
        { id: 'B', text: '\\$120.000' },
        { id: 'C', text: '\\$121.000' },
        { id: 'D', text: '\\$122.000' }
      ],
      correct: 'C',
      explanation: '$100.000 \\cdot (1{,}1)^2 = 100.000 \\cdot 1{,}21 = \\$121.000$.'
    },
    {
      id: 'qc-6-2',
      prompt: 'Si el lado de un cuadrado aumenta en un $50\\%$, ¿en qué porcentaje aumenta su área?',
      options: [
        { id: 'A', text: '$50\\%$' },
        { id: 'B', text: '$100\\%$' },
        { id: 'C', text: '$125\\%$' },
        { id: 'D', text: '$225\\%$' }
      ],
      correct: 'C',
      explanation: 'El factor lineal es $1{,}5$; el área se multiplica por $(1{,}5)^2 = 2{,}25$, lo que corresponde a un aumento del $125\\%$.'
    },
    {
      id: 'qc-6-3',
      prompt: '¿Cuántos archivos de $2 \\cdot 10^6$ bytes caben en una memoria de $8 \\cdot 10^9$ bytes?',
      options: [
        { id: 'A', text: '$400$' },
        { id: 'B', text: '$4.000$' },
        { id: 'C', text: '$40.000$' },
        { id: 'D', text: '$4.000.000$' }
      ],
      correct: 'B',
      explanation: '$\\frac{8\\cdot 10^9}{2\\cdot 10^6} = 4 \\cdot 10^3 = 4.000$ archivos.'
    }
  ],
  guideTheory: {
    objective: 'Integrar operaciones en enteros, racionales, porcentajes, potencias y raíces enésimas para modelar, representar, resolver y argumentar problemas complejos de nivel PAES M1, conforme al temario oficial DEMRE.',
    intro: 'Los ítems de mayor dificultad del eje **Números** combinan dos o más herramientas a la vez (por ejemplo, una raíz dentro de un volumen, una potencia que evoluciona por porcentajes o la detección del primer error en un procedimiento).',
    sections: [
      {
        num: '0.1',
        title: 'Mapa de Integración del Eje Números',
        layout: 'side',
        lead: 'Un mismo valor puede escribirse como fracción, decimal, porcentaje o potencia; elegir la representación más cómoda ahorra tiempo crítico en la prueba.',
        items: [
          {
            type: 'table',
            headers: ['Fracción', 'Decimal', 'Porcentaje', 'Factor alza / baja'],
            rows: [
              ['$\\frac{1}{5}$', '$0{,}20$', '$20\\%$', '$1{,}20$ / $0{,}80$'],
              ['$\\frac{1}{4}$', '$0{,}25$', '$25\\%$', '$1{,}25$ / $0{,}75$'],
              ['$\\frac{1}{2}$', '$0{,}50$', '$50\\%$', '$1{,}50$ / $0{,}50$'],
              ['$\\frac{3}{4}$', '$0{,}75$', '$75\\%$', '$1{,}75$ / $0{,}25$'],
              ['$\\frac{1}{10}$', '$0{,}10$', '$10\\%$', '$1{,}10$ / $0{,}90$']
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 218 134" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa de conexión entre ℚ, %, aⁿ y raíces">
          <rect x="0" y="0" width="218" height="134" fill="#FFFFFF"/>
          <g stroke="#111111" stroke-width="1.1">
            <line x1="58" y1="34" x2="160" y2="34"/>
            <line x1="58" y1="34" x2="58" y2="98"/>
            <line x1="160" y1="34" x2="160" y2="98"/>
            <line x1="58" y1="98" x2="160" y2="98"/>
            <line x1="58" y1="34" x2="160" y2="98" stroke-dasharray="3,2" stroke="#6B7280"/>
            <line x1="160" y1="34" x2="58" y2="98" stroke-dasharray="3,2" stroke="#6B7280"/>
          </g>
          <rect x="20" y="18" width="76" height="32" rx="5" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.2"/>
          <rect x="122" y="18" width="76" height="32" rx="5" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.2"/>
          <rect x="20" y="82" width="76" height="32" rx="5" fill="#F3F4F6" stroke="#111111" stroke-width="1.2"/>
          <rect x="122" y="82" width="76" height="32" rx="5" fill="#FAF3F4" stroke="#A61C1C" stroke-width="1.2"/>
          <g font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" text-anchor="middle">
            <text x="58" y="37" fill="#1E4E79">ℤ y ℚ</text>
            <text x="160" y="37" fill="#1B6B4A">Porcentaje %</text>
            <text x="58" y="101" fill="#111111">Potencias aⁿ</text>
            <text x="160" y="101" fill="#A61C1C">Raíces ⁿ√a</text>
          </g>
          <text x="109" y="128" font-family="IBM Plex Sans, sans-serif" font-size="7.8" fill="#333333" text-anchor="middle">Conversión fluida entre representaciones</text>
        </svg>`,
        sideCaption: 'Eje Números integrado (PAES M1)'
      },
      {
        num: '0.2',
        title: 'Las 4 Habilidades Oficiales DEMRE PAES M1',
        items: [
          {
            type: 'table',
            headers: ['Habilidad', 'Qué exige la pregunta', 'Estrategia rápida'],
            rows: [
              ['**Resolver problemas**', 'Hallar un resultado en contextos cotidianos o matemáticos.', 'Identifica qué pide exactamente (¿total, resto o diferencia?) antes de calcular.'],
              ['**Modelar**', 'Elegir o evaluar la expresión matemática de un fenómeno.', 'Comprueba la fórmula evaluando un caso sencillo ($t = 0$, $n = 1$).'],
              ['**Representar**', 'Traducir entre tablas, gráficos, figuras y símbolos.', 'Lee primero ejes, unidades y base del porcentaje antes de operar.'],
              ['**Argumentar**', 'Auditar pasos, detectar errores o validar afirmaciones.', 'Revisa **cada línea** contra la anterior; usa contraejemplos ($0, -1, 2$).']
            ]
          }
        ]
      },
      {
        num: '0.3',
        title: 'Escalamiento, Unidades y Auditoría Paso a Paso',
        items: [
          {
            type: 'steps',
            items: [
              '**a. Método para ítems «Paso 1 a Paso 4»:** reescribe tú mismo cada transición sin mirar la siguiente; el primer paso donde cambie el valor o se viole una regla (signo, paréntesis, base porcentual o jerarquía) es la clave.',
              '**b. Conversión de unidades clave:** $1\\text{ m}^3 = 1.000\\text{ L}$, $1\\text{ L} = 1.000\\text{ mL}$, $1\\text{ h} = 60\\text{ min} = 3.600\\text{ s}$, $1\\text{ kg} = 1.000\\text{ g}$.',
              '**c. Factor lineal vs. área vs. volumen:** si una longitud se multiplica por $k$, el perímetro se multiplica por $k$, el **área por $k^2$** y el **volumen por $k^3$**.'
            ]
          },
          {
            type: 'svg',
            markup: `<svg viewBox="0 0 470 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Escalamiento lineal, cuadrático y cúbico">
              <rect x="0" y="0" width="470" height="96" fill="#FFFFFF"/>
              <!-- Lineal -->
              <line x1="28" y1="48" x2="112" y2="48" stroke="#1E4E79" stroke-width="2.4"/>
              <circle cx="28" cy="48" r="3" fill="#1E4E79"/><circle cx="112" cy="48" r="3" fill="#1E4E79"/>
              <text x="70" y="34" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#1E4E79" text-anchor="middle">Longitud (1D)</text>
              <text x="70" y="72" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#111111" text-anchor="middle">factor k</text>
              <!-- Área -->
              <rect x="200" y="20" width="44" height="44" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.5"/>
              <text x="222" y="13" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#1B6B4A" text-anchor="middle">Área (2D)</text>
              <text x="222" y="80" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#111111" text-anchor="middle">factor k²</text>
              <!-- Volumen -->
              <polygon points="360,30 398,30 398,66 360,66" fill="#E8F1F8" stroke="#111111" stroke-width="1.2"/>
              <polygon points="360,30 374,18 412,18 398,30" fill="#F3F4F6" stroke="#111111" stroke-width="1.2"/>
              <polygon points="398,30 412,18 412,54 398,66" fill="#CBD5E1" stroke="#111111" stroke-width="1.2"/>
              <text x="386" y="12" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#111111" text-anchor="middle">Volumen (3D)</text>
              <text x="386" y="84" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#111111" text-anchor="middle">factor k³</text>
              <text x="155" y="51" font-family="IBM Plex Sans, sans-serif" font-size="13" fill="#6B7280" text-anchor="middle">→</text>
              <text x="305" y="51" font-family="IBM Plex Sans, sans-serif" font-size="13" fill="#6B7280" text-anchor="middle">→</text>
            </svg>`,
            caption: 'Si el lado de una figura crece un 20% (k = 1,2), su área crece un 44% (1,2² = 1,44).'
          }
        ]
      }
    ],
    criticalTips: [
      '**Raíz de un porcentaje:** convierte siempre a decimal primero: $\\sqrt{25\\%} = \\sqrt{0{,}25} = 0{,}5 = 50\\%$, **jamás** $5\\%$.',
      '**Conmutatividad descuento + IVA:** aplicar $20\\%$ de descuento y luego IVA ($19\\%$) entrega el mismo monto final que aplicar IVA y luego el descuento ($0{,}80 \\cdot 1{,}19 = 1{,}19 \\cdot 0{,}80 = 0{,}952$).',
      '**Ojo con las palabras finales:** subraya si te piden el *saldo final*, la *ganancia* (final $-$ inicial), la *diferencia* o el *porcentaje respecto de un subgrupo*.',
      '**Verificación por sentido numérico:** en preguntas integradas de Corte Puntaje Nacional, descarta de inmediato resultados físicamente imposibles o de orden de magnitud erróneo.'
    ]
  },
  guideExercises: [
    {
      id: 'g-6-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Un taller mecánico entrega el siguiente presupuesto de mantención:\n\n| Ítem | Valor lista |\n|:---|---:|\n| Repuestos (frenos y filtros) | \\$120.000 |\n| Mano de obra | \\$80.000 |\n| Alineación y balanceo | \\$40.000 |\n\nSe aplica un **$20\\%$ de descuento únicamente sobre los repuestos** y, sobre el subtotal resultante, un **$10\\%$ de recargo** por servicio express. ¿Cuál es el total final que paga el cliente?',
      options: [
        { id: 'A', text: '\\$216.000' },
        { id: 'B', text: '\\$220.000' },
        { id: 'C', text: '\\$237.600' },
        { id: 'D', text: '\\$240.000' }
      ],
      correct: 'C',
      hint: 'Descuenta el $20\\%$ solo a los repuestos, suma los otros dos ítems y luego multiplica por $1{,}10$.',
      answer: 'C) \\$237.600',
      steps: [
        '**Paso 1: Aplicar el descuento del $20\\%$ únicamente a los repuestos.**\n$$\\text{Repuestos con descuento} = 120.000 \\cdot 0{,}80 = \\$96.000$$',
        '**Paso 2: Sumar los otros dos ítems sin descuento para obtener el subtotal.**\n$$\\text{Subtotal} = 96.000 + 80.000 + 40.000 = \\$216.000$$',
        '**Paso 3: Aplicar el recargo del $10\\%$ por servicio express sobre el subtotal.**\n$$\\text{Total final} = 216.000 \\cdot 1{,}10 = \\$237.600$$\nCorrecta: **Alternativa C**.'
      ],
      demreTip: '**Estrategia DEMRE:** En presupuestos con descuentos selectivos, calcula primero el ítem rebajado antes de aplicar cualquier recargo global.\n\n**Análisis de distractores:**\n• **Opción A (\\$216.000):** Corresponde al subtotal **sin** el recargo express del $10\\%$.\n• **Opción B (\\$220.000):** Ocurre al aplicar $-20\\%$ al total ($240.000 \\cdot 0{,}80 = 192.000$) y sumar recargo mal, o redondear.\n• **Opción D (\\$240.000):** Es simplemente la suma de los precios de lista sin ningún ajuste.'
    },
    {
      id: 'g-6-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'El gráfico circular resume la distribución de un presupuesto mensual de **\\$640.000** combinando porcentajes y fracciones. ¿Qué **fracción irreducible** y qué **monto** corresponden a la categoría **Ahorro**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 420 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico circular de presupuesto mensual">
        <rect x="0" y="0" width="420" height="148" fill="#FFFFFF"/>
        <g transform="translate(148,74)">
          <!-- Arriendo 40%: -90° a 54° -->
          <path d="M0 0 L0 -56 A56 56 0 0 1 32.9 45.3 Z" fill="#1E4E79" stroke="#FFFFFF" stroke-width="1.3"/>
          <!-- Alimentación 25% (1/4): 54° a 144° -->
          <path d="M0 0 L32.9 45.3 A56 56 0 0 1 -45.3 32.9 Z" fill="#1B6B4A" stroke="#FFFFFF" stroke-width="1.3"/>
          <!-- Transporte 15%: 144° a 198° -->
          <path d="M0 0 L-45.3 32.9 A56 56 0 0 1 -53.3 -17.3 Z" fill="#9CA3AF" stroke="#FFFFFF" stroke-width="1.3"/>
          <!-- Ahorro 20%: 198° a 270° -->
          <path d="M0 0 L-53.3 -17.3 A56 56 0 0 1 0 -56 Z" fill="#E5E7EB" stroke="#111111" stroke-width="1"/>
          <circle cx="0" cy="0" r="56" fill="none" stroke="#111111" stroke-width="1.1"/>
          <g font-family="IBM Plex Sans, sans-serif" font-size="8.8" font-weight="700" text-anchor="middle">
            <text x="30" y="-6" fill="#FFFFFF">40%</text>
            <text x="-8" y="34" fill="#FFFFFF">1/4</text>
            <text x="-34" y="4" fill="#111111">15%</text>
            <text x="-20" y="-27" fill="#111111">?</text>
          </g>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#111111">
          <rect x="234" y="40" width="11" height="11" fill="#1E4E79"/><text x="251" y="49">Arriendo (40%)</text>
          <rect x="234" y="60" width="11" height="11" fill="#1B6B4A"/><text x="251" y="69">Alimentación (1/4)</text>
          <rect x="234" y="80" width="11" height="11" fill="#9CA3AF"/><text x="251" y="89">Transporte (15%)</text>
          <rect x="234" y="100" width="11" height="11" fill="#E5E7EB" stroke="#111111" stroke-width="0.7"/><text x="251" y="109">Ahorro (resto)</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$\\dfrac{1}{4}$ y \\$160.000' },
        { id: 'B', text: '$\\dfrac{1}{5}$ y \\$128.000' },
        { id: 'C', text: '$\\dfrac{3}{20}$ y \\$96.000' },
        { id: 'D', text: '$\\dfrac{2}{5}$ y \\$256.000' }
      ],
      correct: 'B',
      hint: 'Convierte $\\frac{1}{4}$ a porcentaje ($25\\%$) antes de calcular el porcentaje restante.',
      answer: 'B) $\\dfrac{1}{5}$ y \\$128.000',
      steps: [
        '**Paso 1: Expresar todas las categorías conocidas como porcentaje.**\nAlimentación equivale a $\\frac{1}{4} = 25\\%$. Las tres categorías conocidas suman:\n$$40\\% + 25\\% + 15\\% = 80\\%$$',
        '**Paso 2: Obtener el porcentaje y fracción irreducible de Ahorro.**\n$$100\\% - 80\\% = 20\\% = \\dfrac{20}{100} = \\dfrac{1}{5}$$',
        '**Paso 3: Calcular el monto en pesos.**\n$$\\text{Ahorro} = \\dfrac{1}{5} \\cdot 640.000 = \\$128.000$$\n**Comprobación:** $256.000 + 160.000 + 96.000 + 128.000 = 640.000$. Correcta: **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Convierte fracciones y porcentajes a una **misma representación** antes de sumar o restar sectores de un gráfico circular.\n\n**Análisis de distractores:**\n• **Opción A ($\\frac{1}{4}$ y \\$160.000):** Corresponde al sector de **Alimentación**, no al de Ahorro.\n• **Opción C ($\\frac{3}{20}$ y \\$96.000):** Corresponde al sector de **Transporte** ($15\\%$).\n• **Opción D ($\\frac{2}{5}$ y \\$256.000):** Corresponde al sector de **Arriendo** ($40\\%$).'
    },
    {
      id: 'g-6-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'Una persona invierte **\\$500.000** en un depósito con un **$10\\%$ de interés anual compuesto** durante $2$ años. Al cumplirse el segundo año, retira exactamente **$\\frac{1}{5}$ del saldo acumulado**. ¿Cuál expresión modela el dinero que queda en la cuenta después del retiro?',
      options: [
        { id: 'A', text: '$\\$500.000 \\cdot 1{,}2 \\cdot \\frac{1}{5}$' },
        { id: 'B', text: '$\\$500.000 \\cdot (1{,}1)^2 \\cdot \\frac{1}{5}$' },
        { id: 'C', text: '$\\$500.000 \\cdot (1{,}1)^2 \\cdot \\frac{4}{5}$' },
        { id: 'D', text: '$\\$500.000 \\cdot (0{,}9)^2$' }
      ],
      correct: 'C',
      hint: 'Si retira $\\frac{1}{5}$ del saldo, **conserva** los $\\frac{4}{5}$ de ese saldo.',
      answer: 'C) $\\$500.000 \\cdot (1{,}1)^2 \\cdot \\frac{4}{5}$',
      steps: [
        '**Paso 1: Calcular el saldo tras $2$ años de interés compuesto al $10\\%$.**\n$$S_2 = \\$500.000 \\cdot (1 + 0{,}10)^2 = \\$500.000 \\cdot (1{,}1)^2$$',
        '**Paso 2: Determinar qué fracción del saldo PERMANECE tras retirar $\\frac{1}{5}$.**\n$$1 - \\frac{1}{5} = \\frac{4}{5}$$',
        '**Paso 3: Multiplicar para obtener el modelo del saldo final.**\n$$S_{\\text{final}} = \\$500.000 \\cdot (1{,}1)^2 \\cdot \\frac{4}{5}$$\n(Numéricamente: $500.000 \\cdot 1{,}21 \\cdot 0{,}8 = \\$484.000$.) Correcta: **Alternativa C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Al modelar un retiro fraccionario, subraya si piden **lo que se retira** ($\\frac{1}{5}$) o **lo que queda** ($\\frac{4}{5}$).\n\n**Análisis de distractores:**\n• **Opción A:** Trata el interés compuesto como simple ($1{,}2$ en vez de $1{,}1^2$) y además usa $\\frac{1}{5}$ en vez de $\\frac{4}{5}$.\n• **Opción B:** Modela el dinero **retirado** ($\\frac{1}{5}$ del saldo), no el que permanece en la cuenta.\n• **Opción D:** Resta el $10\\%$ cada año como si fuera una depreciación.'
    },
    {
      id: 'g-6-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para calcular el valor de $(20\\%\\text{ de }50) + \\sqrt{9 + 16} - 2^{-1} \\cdot 8$, se ejecutan los siguientes pasos, cometiéndose un error:\n• **Paso 1:** evalúa el porcentaje y la potencia negativa, obteniendo $10 + \\sqrt{9 + 16} - \\frac{1}{2} \\cdot 8$.\n• **Paso 2:** separa la raíz de la suma, obteniendo $10 + (\\sqrt{9} + \\sqrt{16}) - \\frac{1}{2} \\cdot 8$.\n• **Paso 3:** calcula raíces y multiplicación, obteniendo $10 + 7 - 4$.\n• **Paso 4:** suma y resta los términos, obteniendo $13$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'B',
      hint: 'La raíz cuadrada NO es distributiva respecto de la adición.',
      answer: 'B) En el Paso 2',
      steps: [
        '**Paso 1: Auditar el Paso 1.**\n$20\\%$ de $50 = 0{,}20 \\cdot 50 = 10$ y $2^{-1} = \\frac{1}{2}$. Queda $10 + \\sqrt{9 + 16} - \\frac{1}{2} \\cdot 8$. **Paso 1 es correcto.**',
        '**Paso 2: Auditar el Paso 2 (aquí está el primer error).**\nLa raíz cuadrada **no es distributiva** respecto de la suma:\n$$\\sqrt{9 + 16} = \\sqrt{25} = 5 \\qquad (\\text{no } \\sqrt{9} + \\sqrt{16} = 3 + 4 = 7)$$\nEl primer error está **en el Paso 2** (Alternativa B).',
        '**Paso 3: Calcular el valor verdadero.**\n$$10 + 5 - 4 = 11$$'
      ],
      demreTip: '**Estrategia DEMRE:** Cada vez que veas una suma o resta bajo una raíz cuadrada ($\\sqrt{a + b}$), **resuélvela por dentro** antes de extraer la raíz.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Tanto $0{,}20 \\cdot 50 = 10$ como $2^{-1} = \\frac{1}{2}$ son exactos.\n• **Opción C (Paso 3):** Evaluar $\\sqrt{9} + \\sqrt{16} = 7$ y $\\frac{1}{2} \\cdot 8 = 4$ es correcto dada la expresión errónea heredada.\n• **Opción D (Paso 4):** Sumar $10 + 7 - 4 = 13$ es aritméticamente correcto.'
    },
    {
      id: 'g-6-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'En la figura, una parcela cuadrada tiene un área total de **$400\\text{ m}^2$**. En su interior hay una zona cuadrada de césped cuya área equivale al **$36\\%$** del área total de la parcela. ¿Cuál es la **diferencia** entre el perímetro de la parcela y el perímetro de la zona de césped?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 185 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parcela cuadrada de 400 m² con césped interior del 36%">
        <rect x="0" y="0" width="185" height="152" fill="#FFFFFF"/>
        <rect x="34" y="16" width="116" height="116" fill="#F3F4F6" stroke="#111111" stroke-width="1.4"/>
        <rect x="57" y="39" width="70" height="70" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.4"/>
        <text x="92" y="72" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#1B6B4A" text-anchor="middle">Césped</text>
        <text x="92" y="86" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">36% del área</text>
        <text x="92" y="146" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#111111" text-anchor="middle">Área total = 400 m²</text>
      </svg>`,
      options: [
        { id: 'A', text: '$24\\text{ m}$' },
        { id: 'B', text: '$28\\text{ m}$' },
        { id: 'C', text: '$32\\text{ m}$' },
        { id: 'D', text: '$48\\text{ m}$' }
      ],
      correct: 'C',
      hint: 'Calcula el lado de cada cuadrado sacando la raíz cuadrada de sus respectivas áreas.',
      answer: 'C) $32\\text{ m}$',
      steps: [
        '**Paso 1: Calcular el lado y perímetro de la parcela exterior.**\n$$L = \\sqrt{400} = 20\\text{ m} \\implies P_{\\text{ext}} = 4 \\cdot 20 = 80\\text{ m}$$',
        '**Paso 2: Calcular el área, lado y perímetro de la zona cuadrada de césped.**\n$$A_{\\text{int}} = 0{,}36 \\cdot 400 = 144\\text{ m}^2 \\implies l = \\sqrt{144} = 12\\text{ m} \\implies P_{\\text{int}} = 4 \\cdot 12 = 48\\text{ m}$$',
        '**Paso 3: Restar ambos perímetros.**\n$$P_{\\text{ext}} - P_{\\text{int}} = 80 - 48 = 32\\text{ m}$$\nCorrecta: **Alternativa C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Atajo de escala: si el área es el $36\\% = 0{,}36$ del total, el lado mide $\\sqrt{0{,}36} = 0{,}6$ ($60\\%$) del lado exterior. Por eso la diferencia de perímetros es $40\\%$ de $80\\text{ m} = 32\\text{ m}$.\n\n**Análisis de distractores:**\n• **Opción A ($24\\text{ m}$):** Error al estimar el lado interior como $14\\text{ m}$ ($80 - 56 = 24$).\n• **Opción B ($28\\text{ m}$):** Resulta de confundir $36\\%$ de lado ($l = 7{,}2$) o restar mal.\n• **Opción D ($48\\text{ m}$):** Es el perímetro de la **zona de césped**, sin restarlo del perímetro exterior.'
    },
    {
      id: 'g-6-6',
      num: 6,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'El gráfico registra la evolución trimestral de los usuarios activos de una plataforma educativa, iniciando en el Trimestre $1$ con **$2^8$ usuarios**. Si las tasas de cambio porcentual y fraccionaria se aplican sucesivamente sobre el trimestre anterior, ¿cuál fue la **variación porcentual neta** entre $T_1$ y $T_4$?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 164" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Evolución de usuarios activos en cuatro trimestres">
        <rect x="0" y="0" width="470" height="164" fill="#FFFFFF"/>
        <g stroke="#E5E7EB" stroke-width="0.9">
          <line x1="60" y1="104" x2="430" y2="104"/><line x1="60" y1="74" x2="430" y2="74"/><line x1="60" y1="44" x2="430" y2="44"/>
        </g>
        <line x1="60" y1="134" x2="435" y2="134" stroke="#111111" stroke-width="1.3"/>
        <line x1="60" y1="24" x2="60" y2="134" stroke="#111111" stroke-width="1.3"/>
        <!-- Escala: 90 px = 400 -> 0.225 px/u -->
        <g font-family="IBM Plex Sans, sans-serif" font-size="8.4" fill="#111111" text-anchor="end">
          <text x="53" y="137">0</text><text x="53" y="107">133</text><text x="53" y="77">267</text><text x="53" y="47">400</text>
        </g>
        <rect x="88" y="76" width="54" height="58" fill="#1E4E79"/>
        <rect x="174" y="62" width="54" height="72" fill="#1B6B4A"/>
        <rect x="260" y="44" width="54" height="90" fill="#1B6B4A"/>
        <rect x="346" y="62" width="54" height="72" fill="#6B7280"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="8.5" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="115" y="70">2⁸</text><text x="201" y="56">+25%</text>
          <text x="287" y="38">+25%</text><text x="373" y="56">−1/5</text>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#111111" text-anchor="middle">
          <text x="115" y="151">T₁</text><text x="201" y="151">T₂</text>
          <text x="287" y="151">T₃</text><text x="373" y="151">T₄</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: 'Aumento del $20\\%$' },
        { id: 'B', text: 'Aumento del $25\\%$' },
        { id: 'C', text: 'Aumento del $30\\%$' },
        { id: 'D', text: 'Aumento del $36{,}25\\%$' }
      ],
      correct: 'B',
      hint: 'Multiplica los factores sucesivos $1{,}25 \\cdot 1{,}25 \\cdot \\frac{4}{5}$, o calcula el valor numérico exacto partiendo de $2^8 = 256$.',
      answer: 'B) Aumento del $25\\%$',
      steps: [
        '**Paso 1: Traducir cada cambio trimestral a factor multiplicativo.**\n• $T_1 \\to T_2$ ($+25\\%$): $f_1 = 1{,}25 = \\frac{5}{4}$.\n• $T_2 \\to T_3$ ($+25\\%$): $f_2 = 1{,}25 = \\frac{5}{4}$.\n• $T_3 \\to T_4$ ($-\\frac{1}{5}$): $f_3 = 1 - \\frac{1}{5} = \\frac{4}{5}$.',
        '**Paso 2: Componer los tres factores sucesivos.**\n$$f_{\\text{total}} = \\frac{5}{4} \\cdot \\frac{5}{4} \\cdot \\frac{4}{5} = \\frac{5}{4} = 1{,}25$$',
        '**Paso 3: Interpretar la variación neta y comprobar con $T_1 = 2^8 = 256$.**\n$256 \\xrightarrow{+25\\%} 320 \\xrightarrow{+25\\%} 400 \\xrightarrow{-1/5} 320$.\n$$(1{,}25 - 1) \\cdot 100\\% = +25\\%$$\nPor lo tanto, hubo un **aumento del $25\\%$** (Alternativa B).'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando trabajes con $+25\\%$ y $-\\frac{1}{5}$, usa **fracciones** ($\\frac{5}{4}$ y $\\frac{4}{5}$): son inversas multiplicativas y se cancelan de inmediato.\n\n**Análisis de distractores:**\n• **Opción A ($+20\\%$):** Confunde $-\\frac{1}{5}$ con $-25\\%$ o estima mentalmente.\n• **Opción C ($+30\\%$):** Suma y resta porcentajes linealmente ($25\\% + 25\\% - 20\\% = 30\\%$) ignorando los cambios de base.\n• **Opción D ($+36{,}25\\%$):** Suma $56{,}25\\%$ (alza $T_1 \\to T_3$) y resta $20\\%$ sin multiplicar.'
    },
    {
      id: 'g-6-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'Dos modelos de paneles solares reciben una radiación diaria de $R\\text{ kWh/m}^2$:\n\n| Modelo | Área | Eficiencia | Pérdida por polvo |\n|:---:|:---:|:---:|:---:|\n| A | $2\\text{ m}^2$ | $20\\%$ | $\\frac{1}{10}$ de lo captado |\n| B | $1{,}5\\text{ m}^2$ | $25\\%$ | $\\frac{1}{5}$ de lo captado |\n\nLa energía útil diaria se calcula multiplicando: $(\\text{Área}) \\cdot R \\cdot (\\text{Eficiencia}) \\cdot (\\text{Fracción conservada})$. ¿Cuál expresión modela la **diferencia** de energía útil diaria $(A - B)$?',
      options: [
        { id: 'A', text: '$0{,}04\\,R$' },
        { id: 'B', text: '$0{,}06\\,R$' },
        { id: 'C', text: '$0{,}10\\,R$' },
        { id: 'D', text: '$0{,}66\\,R$' }
      ],
      correct: 'B',
      hint: 'Multiplica los decimales/fracciones de cada fila por separado y luego resta.',
      answer: 'B) $0{,}06\\,R$',
      steps: [
        '**Paso 1: Calcular la energía útil diaria del Modelo A.**\nComo pierde $\\frac{1}{10}$ por polvo, conserva $\\frac{9}{10} = 0{,}90$:\n$$E_A = 2 \\cdot R \\cdot 0{,}20 \\cdot 0{,}90 = 0{,}40 \\cdot 0{,}90\\,R = 0{,}36\\,R$$',
        '**Paso 2: Calcular la energía útil diaria del Modelo B.**\nComo pierde $\\frac{1}{5}$ por polvo, conserva $\\frac{4}{5} = 0{,}80$:\n$$E_B = 1{,}5 \\cdot R \\cdot 0{,}25 \\cdot 0{,}80 = 0{,}375 \\cdot 0{,}80\\,R = 0{,}30\\,R$$',
        '**Paso 3: Restar ambas expresiones.**\n$$E_A - E_B = 0{,}36\\,R - 0{,}30\\,R = 0{,}06\\,R$$\nCorrecta: **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En la tabla multiplica siempre por la **fracción conservada** ($1 - \\text{pérdida}$), no por la pérdida misma.\n\n**Análisis de distractores:**\n• **Opción A ($0{,}04\\,R$):** Surge de restar las pérdidas o confundir la eficiencia de B ($0{,}32$ vs. $0{,}30$).\n• **Opción C ($0{,}10\\,R$):** Error típico al olvidar multiplicar por el factor de pérdida en el Modelo B.\n• **Opción D ($0{,}66\\,R$):** **Suma** la producción de ambos paneles ($0{,}36\\,R + 0{,}30\\,R$) en lugar de calcular su diferencia.'
    },
    {
      id: 'g-6-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Argumentar',
      statement: 'Durante un repaso general, cuatro estudiantes proponen equivalencias entre porcentajes, potencias y raíces. ¿Cuál de los siguientes argumentos es **correcto**?',
      options: [
        { id: 'A', text: 'La raíz cuadrada del $25\\%$ es el $5\\%$, porque $\\sqrt{25} = 5$.' },
        { id: 'B', text: 'Aumentar un valor positivo en un $100\\%$ y luego reducir el resultado en un $50\\%$ lo devuelve al valor original.' },
        { id: 'C', text: 'Como $(2^3)^2 = 64$, entonces se cumple que $2^3 + 2^3 = 64$.' },
        { id: 'D', text: 'Un descuento del $20\\%$ seguido de otro del $20\\%$ equivale a un descuento único del $40\\%$.' }
      ],
      correct: 'B',
      hint: 'Convierte los porcentajes a su forma decimal ($25\\% = 0{,}25$, $+100\\% = \\cdot 2$, $-50\\% = \\cdot 0{,}5$).',
      answer: 'B) Aumentar un valor positivo en un $100\\%$ y luego reducir el resultado en un $50\\%$ lo devuelve al valor original.',
      steps: [
        '**Paso 1: Evaluar cada una de las cuatro afirmaciones.**\n• **Opción A:** $\\sqrt{25\\%} = \\sqrt{0{,}25} = 0{,}5 = 50\\% \\neq 5\\%$ (**falsa**).\n• **Opción B:** Aumentar $+100\\%$ equivale a multiplicar por $2$, y reducir $-50\\%$ equivale a multiplicar por $0{,}5$. Como $2 \\cdot 0{,}5 = 1$, el valor regresa al original (**verdadera**).\n• **Opción C:** $2^3 + 2^3 = 8 + 8 = 16 \\neq 64$ (**falsa**).\n• **Opción D:** Dos descuentos de $20\\%$ dan $0{,}80 \\cdot 0{,}80 = 0{,}64$, equivalente a un descuento único de **$36\\%$** (**falsa**).',
        '**Paso 2: Concluir.**\nLa única afirmación correcta es la **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Nunca saques la raíz cuadrada de un porcentaje ignorando el $/100$: $\\sqrt{\\frac{25}{100}} = \\frac{5}{10} = 50\\%$, ¡siempre es mayor que el número original cuando está entre $0\\%$ y $100\\%$!\n\n**Análisis de distractores:**\n• **Opción A:** Olvida extraer también la raíz cuadrada del denominador $100$.\n• **Opción C:** Confunde suma de potencias iguales ($2\\cdot 2^3 = 2^4$) con potencia de potencia ($(2^3)^2 = 2^6$).\n• **Opción D:** Suma porcentajes sucesivos en lugar de multiplicar sus factores.'
    },
    {
      id: 'g-6-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un estanque prismático tiene base cuadrada de lado **$3\\sqrt{2}\\text{ m}$** y altura **$2\\text{ m}$** (ver figura). Si se llena hasta los **$\\frac{5}{6}$** de su capacidad total y luego se evapora el **$15\\%$** del agua contenida, ¿cuántos **litros** de agua quedan en el estanque? (Considere $1\\text{ m}^3 = 1.000\\text{ L}$.)',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Estanque prismático de base cuadrada">
        <rect x="0" y="0" width="218" height="148" fill="#FFFFFF"/>
        <polygon points="32,68 134,68 134,116 32,116" fill="#E8F1F8" stroke="#111111" stroke-width="1.3"/>
        <polygon points="32,68 68,40 170,40 134,68" fill="#F3F4F6" stroke="#111111" stroke-width="1.3"/>
        <polygon points="134,68 170,40 170,88 134,116" fill="#CBD5E1" stroke="#111111" stroke-width="1.3"/>
        <!-- Nivel agua 5/6 -->
        <line x1="32" y1="76" x2="134" y2="76" stroke="#1E4E79" stroke-width="1.5" stroke-dasharray="4,2"/>
        <text x="83" y="100" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#1E4E79" text-anchor="middle">Lleno: 5/6</text>
        <text x="83" y="134" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">3√2 m</text>
        <text x="158" y="107" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#111111">3√2 m</text>
        <text x="178" y="68" font-family="IBM Plex Sans, sans-serif" font-size="9.2" font-weight="700" fill="#111111">2 m</text>
      </svg>`,
      options: [
        { id: 'A', text: '$24.600\\text{ L}$' },
        { id: 'B', text: '$25.500\\text{ L}$' },
        { id: 'C', text: '$27.000\\text{ L}$' },
        { id: 'D', text: '$30.600\\text{ L}$' }
      ],
      correct: 'B',
      hint: 'Calcula primero el volumen total en $\\text{m}^3$ elevando al cuadrado $3\\sqrt{2}$ y multiplicando por $2$.',
      answer: 'B) $25.500\\text{ L}$',
      steps: [
        '**Paso 1: Calcular el área de la base cuadrada y el volumen total en $\\text{m}^3$.**\n$$A_{\\text{base}} = (3\\sqrt{2})^2 = 3^2 \\cdot (\\sqrt{2})^2 = 9 \\cdot 2 = 18\\text{ m}^2$$\n$$V_{\\text{total}} = A_{\\text{base}} \\cdot h = 18 \\cdot 2 = 36\\text{ m}^3$$',
        '**Paso 2: Convertir a litros y calcular el agua inicial ($\\frac{5}{6}$).**\n$$V_{\\text{total}} = 36 \\cdot 1.000 = 36.000\\text{ L} \\implies V_{\\text{inicial}} = \\frac{5}{6} \\cdot 36.000 = 30.000\\text{ L}$$',
        '**Paso 3: Descontar el $15\\%$ evaporado (conserva el $85\\%$).**\n$$V_{\\text{final}} = 0{,}85 \\cdot 30.000 = 25.500\\text{ L}$$\nCorrecta: **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Al elevar $(3\\sqrt{2})^2$, eleva **tanto** el $3$ como la raíz $\\sqrt{2}$ ($9 \\cdot 2 = 18$). Luego trabaja en litros multiplicando por $1.000$.\n\n**Análisis de distractores:**\n• **Opción A ($24.600\\text{ L}$):** Error aritmético al restar el $15\\%$ de $30.000$ ($4.500$ vs. $5.400$).\n• **Opción C ($27.000\\text{ L}$):** Calcula erróneamente un $10\\%$ de evaporación en lugar de $15\\%$ ($0{,}90 \\cdot 30.000$).\n• **Opción D ($30.600\\text{ L}$):** Aplica el $85\\%$ sobre la capacidad **total** ($36.000\\text{ L}$), ignorando que estaba lleno solo a $\\frac{5}{6}$.'
    },
    {
      id: 'g-6-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'En el océano, la intensidad lumínica $I$ (medida como porcentaje respecto de la superficie) disminuye a la **mitad cada $10\\text{ m}$ de profundidad**, según se esquematiza en el diagrama. ¿Cuál modelo describe $I(d)$ a una profundidad $d$ (en metros) y a qué profundidad queda exactamente el **$12{,}5\\%$** de la luz superficial?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 440 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Atenuación de luz solar según profundidad marina">
        <rect x="0" y="0" width="440" height="148" fill="#FFFFFF"/>
        <rect x="76" y="22" width="332" height="28" fill="#E8F1F8" stroke="#1E4E79" stroke-width="0.6"/>
        <rect x="76" y="50" width="332" height="28" fill="#BDD5EA" stroke="#1E4E79" stroke-width="0.6"/>
        <rect x="76" y="78" width="332" height="28" fill="#82B1D9" stroke="#1E4E79" stroke-width="0.6"/>
        <rect x="76" y="106" width="332" height="28" fill="#3B6E9C" stroke="#1E4E79" stroke-width="0.6"/>
        <line x1="76" y1="22" x2="408" y2="22" stroke="#111111" stroke-width="1.6"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#111111" text-anchor="end">
          <text x="68" y="26">0 m</text><text x="68" y="54">10 m</text>
          <text x="68" y="82">20 m</text><text x="68" y="110">30 m</text>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" text-anchor="middle">
          <text x="242" y="40" fill="#111111">100% de luz superficial</text>
          <text x="242" y="68" fill="#111111">50% de luz</text>
          <text x="242" y="96" fill="#111111">25% de luz</text>
          <text x="242" y="124" fill="#FFFFFF">?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$I(d) = 100 - 5d\\,;\\; 17{,}5\\text{ m}$' },
        { id: 'B', text: '$I(d) = 100 \\cdot \\left(\\frac{1}{2}\\right)^d\\,;\\; 30\\text{ m}$' },
        { id: 'C', text: '$I(d) = 100 \\cdot \\left(\\frac{1}{2}\\right)^{d/10}\\,;\\; 30\\text{ m}$' },
        { id: 'D', text: '$I(d) = 100 \\cdot \\left(\\frac{1}{2}\\right)^{d/10}\\,;\\; 40\\text{ m}$' }
      ],
      correct: 'C',
      hint: 'Cada $10\\text{ m}$ el exponente aumenta en $1$, por lo que el exponente debe ser $\\frac{d}{10}$.',
      answer: 'C) $I(d) = 100 \\cdot \\left(\\frac{1}{2}\\right)^{d/10}\\,;\\; 30\\text{ m}$',
      steps: [
        '**Paso 1: Identificar la cantidad de saltos de $10\\text{ m}$ hasta profundidad $d$.**\nSi la luz se reduce a la mitad cada $10\\text{ m}$, en $d$ metros ocurren $k = \\dfrac{d}{10}$ reducciones a la mitad.',
        '**Paso 2: Escribir el modelo exponencial.**\n$$I(d) = 100 \\cdot \\left(\\dfrac{1}{2}\\right)^{d/10}$$',
        '**Paso 3: Hallar la profundidad donde queda el $12{,}5\\%$ de la luz.**\nComo $12{,}5\\% = \\dfrac{100}{8} = 100 \\cdot \\left(\\dfrac{1}{2}\\right)^3$, se igualan exponentes:\n$$\\dfrac{d}{10} = 3 \\implies d = 30\\text{ m}$$\nCorrecta: **Alternativa C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Verifica el modelo evaluando un valor del diagrama: para $d = 20\\text{ m}$, $\\frac{20}{10} = 2$ y $100 \\cdot (\\frac{1}{2})^2 = 25\\%$. ¡Calza exacto!\n\n**Análisis de distractores:**\n• **Opción A ($100 - 5d$):** Supone decaimiento **lineal** (llegaría a $0\\%$ a los $20\\text{ m}$, contradiciendo el diagrama).\n• **Opción B ($100 \\cdot (\\frac{1}{2})^d$):** Usa $d$ en vez de $d/10$ (a los $10\\text{ m}$ daría $100/1.024 \\approx 0{,}1\\%$ en vez de $50\\%$).\n• **Opción D ($40\\text{ m}$):** Confunde $12{,}5\\%$ con la cuarta reducción ($6{,}25\\%$ a los $40\\text{ m}$).'
    },
    {
      id: 'g-6-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Una analista compara dos opciones de inversión para **\\$2.000.000** durante $1$ año: **Opción 1** (una única alza anual del $20\\%$) y **Opción 2** (dos alzas semestrales sucesivas del $10\\%$). Realiza los siguientes pasos, cometiéndose un error:\n• **Paso 1:** calcula la Opción 1 como $2.000.000 \\cdot 1{,}20 = \\$2.400.000$.\n• **Paso 2:** calcula el saldo de la Opción 2 tras el primer semestre: $2.000.000 \\cdot 1{,}10 = \\$2.200.000$.\n• **Paso 3:** afirma que dos alzas sucesivas del $10\\%$ equivalen al $20\\%$ anual, asignando $\\$2.400.000$ a la Opción 2.\n• **Paso 4:** concluye que ambas opciones generan exactamente la misma ganancia.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'C',
      hint: 'El segundo $10\\%$ se aplica sobre **\\$2.200.000**, no sobre los \\$2.000.000 iniciales.',
      answer: 'C) En el Paso 3',
      steps: [
        '**Paso 1: Auditar los Pasos 1 y 2.**\n• **Paso 1:** Opción 1: $2.000.000 \\cdot 1{,}20 = \\$2.400.000$. **Correcto.**\n• **Paso 2:** Primer semestre de la Opción 2: $2.000.000 \\cdot 1{,}10 = \\$2.200.000$. **Correcto.**',
        '**Paso 2: Auditar el Paso 3 (aquí está el primer error).**\nEl segundo alza del $10\\%$ se aplica sobre el **saldo del primer semestre** (\\$2.200.000), no sobre el capital inicial:\n$$2.200.000 \\cdot 1{,}10 = \\$2.420.000 \\qquad (\\text{factor } 1{,}10^2 = 1{,}21 \\implies +21\\%)$$\nEl primer error está **en el Paso 3** (Alternativa C).',
        '**Paso 3: Comparar ambas opciones.**\nLa Opción 2 entrega **\\$20.000 más** de ganancia que la Opción 1.'
      ],
      demreTip: '**Estrategia DEMRE:** Esta es una de las trampas más famosas de finanzas personales en la PAES: dos alzas sucesivas del $10\\%$ **no** dan $+20\\%$, sino $+21\\%$ ($1{,}1^2 = 1{,}21$).\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** $2.000.000 \\cdot 1{,}20 = 2.400.000$ es exacto.\n• **Opción B (Paso 2):** $2.000.000 \\cdot 1{,}10 = 2.200.000$ es exacto.\n• **Opción D (Paso 4):** La conclusión errónea de igualdad es solo consecuencia del error cometido en el Paso 3.'
    },
    {
      id: 'g-6-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'En la figura se construye una secuencia de cuadrados uniendo los puntos medios de los lados del cuadrado anterior. Si el primer cuadrado ($C_1$) tiene lado **$8\\text{ cm}$** y en cada paso el área se reduce exactamente en un **$50\\%$**, ¿cuál es el **perímetro exacto** del cuarto cuadrado ($C_4$)?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 185 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Secuencia de cuadrados inscritos">
        <rect x="0" y="0" width="185" height="152" fill="#FFFFFF"/>
        <!-- C1 -->
        <rect x="30" y="14" width="124" height="124" fill="#F3F4F6" stroke="#111111" stroke-width="1.3"/>
        <!-- C2 -->
        <polygon points="92,14 154,76 92,138 30,76" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.2"/>
        <!-- C3 -->
        <rect x="61" y="45" width="62" height="62" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.2"/>
        <!-- C4 -->
        <polygon points="92,45 123,76 92,107 61,76" fill="#FFFFFF" stroke="#A61C1C" stroke-width="1.5"/>
        <text x="92" y="80" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#A61C1C" text-anchor="middle">C₄</text>
        <text x="92" y="149" font-family="IBM Plex Sans, sans-serif" font-size="8.8" font-weight="700" fill="#111111" text-anchor="middle">Lado C₁ = 8 cm</text>
      </svg>`,
      options: [
        { id: 'A', text: '$4\\sqrt{2}\\text{ cm}$' },
        { id: 'B', text: '$8\\sqrt{2}\\text{ cm}$' },
        { id: 'C', text: '$16\\text{ cm}$' },
        { id: 'D', text: '$16\\sqrt{2}\\text{ cm}$' }
      ],
      correct: 'B',
      hint: 'Calcula sucesivamente el área ($64 \\to 32 \\to 16 \\to 8\\text{ cm}^2$), extrae su raíz cuadrada y multiplica por $4$.',
      answer: 'B) $8\\sqrt{2}\\text{ cm}$',
      steps: [
        '**Paso 1: Calcular la secuencia de áreas desde $C_1$ hasta $C_4$.**\nEl área de $C_1$ es $8^2 = 64\\text{ cm}^2$, y se reduce a la mitad en cada paso:\n$$A_1 = 64 \\xrightarrow{:2} A_2 = 32 \\xrightarrow{:2} A_3 = 16 \\xrightarrow{:2} A_4 = 8\\text{ cm}^2$$',
        '**Paso 2: Obtener la longitud del lado de $C_4$.**\n$$L_4 = \\sqrt{A_4} = \\sqrt{8} = \\sqrt{4 \\cdot 2} = 2\\sqrt{2}\\text{ cm}$$',
        '**Paso 3: Calcular el perímetro de $C_4$.**\n$$P_4 = 4 \\cdot L_4 = 4 \\cdot 2\\sqrt{2} = 8\\sqrt{2}\\text{ cm}$$\nCorrecta: **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Unir los puntos medios de un cuadrado siempre divide el área por $2$ y el lado por $\\sqrt{2}$ ($8 \\to 4\\sqrt{2} \\to 4 \\to 2\\sqrt{2}$).\n\n**Análisis de distractores:**\n• **Opción A ($4\\sqrt{2}\\text{ cm}$):** Confunde el perímetro de $C_4$ con el **lado** de $C_2$ (o multiplica $L_4$ por $2$).\n• **Opción C ($16\\text{ cm}$):** Es el perímetro de **$C_3$** ($4 \\cdot 4 = 16\\text{ cm}$), un paso antes.\n• **Opción D ($16\\sqrt{2}\\text{ cm}$):** Es el perímetro de **$C_2$** ($4 \\cdot 4\\sqrt{2}$), dos pasos antes.'
    }
  ]
};

export default INTEGRADOS_CHAPTER;
