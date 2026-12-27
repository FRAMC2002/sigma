/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo I: Números
 * Capítulo 05: Raíces Enésimas (ⁿ√a)
 */

const POTENCIA_RAIZ_SVG = `
<svg viewBox="0 0 760 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Relación inversa entre elevar a la n y calcular la raíz enésima">
  <rect x="0" y="0" width="760" height="128" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">RELACIÓN INVERSA · POTENCIA ↔ RAÍZ ENÉSIMA</text>

  <rect x="86" y="48" width="170" height="54" rx="8" fill="#EDF4F0" stroke="#16382C" stroke-width="1.6"/>
  <text x="171" y="72" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#16382C">Raíz / Base</text>
  <text x="171" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#16382C">b = 3</text>

  <!-- Flecha superior: elevar al cubo -->
  <path d="M 264 62 Q 380 34 496 62" fill="none" stroke="#16382C" stroke-width="1.8"/>
  <polygon points="500,63 490,56 492,66" fill="#16382C"/>
  <text x="380" y="44" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#16382C">Elevar al cubo: b³ = 3³</text>

  <!-- Flecha inferior: raíz cúbica -->
  <path d="M 496 88 Q 380 116 264 88" fill="none" stroke="#A67C37" stroke-width="1.8"/>
  <polygon points="260,87 270,94 268,84" fill="#A67C37"/>
  <text x="380" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#8C6528">Raíz cúbica: ∛27 = 3</text>

  <rect x="504" y="48" width="170" height="54" rx="8" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.6"/>
  <text x="589" y="72" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#8C6528">Subradical / Resultado</text>
  <text x="589" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#8C6528">a = 27</text>
</svg>`;

const RAICES_CHAPTER = {
  id: 'm1-num-raices',
  axisId: 'm1-numeros',
  chapterNum: '05',
  volumeTitle: 'Tomo I · Eje de Números',
  unit: 'Potencias y raíces enésimas',
  title: 'Raíces Enésimas',
  symbol: 'ⁿ√a',
  subtitle: 'Concepto, relación con potencias de exponente fraccionario, descomposición, radicales semejantes, orden y racionalización.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '50–65 min',
  demreWeight: 'Frecuencia media-alta (3–6 ítems en M1)',
  symbology: [
    { symbol: '$\\sqrt{a}$', reading: 'Raíz cuadrada de $a$', meaning: 'Índice $2$ implícito: número $\\ge 0$ cuyo cuadrado es $a$ (si $a \\ge 0$).' },
    { symbol: '$\\sqrt[n]{a}$', reading: 'Raíz enésima de $a$', meaning: '$n$ es el **índice** ($n \\in \\mathbb{N}, n \\ge 2$) y $a$ es la **cantidad subradical**.' },
    { symbol: '$\\mathbb{R}$', reading: 'Conjunto de los números reales', meaning: 'Reúne a los racionales ($\\mathbb{Q}$) y a los irracionales ($\\mathbb{Q}^*$).' },
    { symbol: '$a^{m/n}$', reading: 'Potencia de exponente fraccionario', meaning: 'Equivale a $\\sqrt[n]{a^m}$: el numerador es potencia y el denominador es índice.' },
    { symbol: '$\\sqrt{a^2} = |a|$', reading: 'Raíz de un cuadrado perfecto', meaning: 'Siempre resulta positiva o cero. Ej.: $\\sqrt{(-5)^2} = |-5| = 5$.' },
    { symbol: '$\\sqrt[3]{-a}$', reading: 'Raíz cúbica de un negativo', meaning: 'Las raíces de índice impar sí existen en $\\mathbb{R}$ para bases negativas. Ej.: $\\sqrt[3]{-8}=-2$.' },
    { symbol: '$a\\sqrt[n]{b}$', reading: '$a$ raíz enésima de $b$', meaning: 'Forma descompuesta: $a$ es el coeficiente exterior y $b$ el resto radical.' },
    { symbol: '$\\sqrt{a} \\pm \\sqrt{b}$', reading: 'Binomio conjugado', meaning: 'Al multiplicar $(\\sqrt{a}+\\sqrt{b})(\\sqrt{a}-\\sqrt{b}) = a - b$ se eliminan ambas raíces.' }
  ],
  objectives: [
    'Comprender la raíz enésima como operación inversa de la potencia y determinar su existencia en $\\mathbb{R}$.',
    'Convertir fluidamente entre radicales y potencias de **exponente racional** ($\\sqrt[n]{a^m} = a^{m/n}$).',
    'Aplicar las propiedades de multiplicación, división y raíz de una raíz.',
    'Descomponer, componer y sumar **radicales semejantes** con exactitud.',
    'Ordenar raíces sin calculadora y **racionalizar** denominadores simples y binomiales.'
  ],
  sections: [
    {
      id: 'sec-5-1',
      num: '5.1',
      title: 'Definición de raíz enésima y existencia en ℝ',
      summary: 'La raíz como búsqueda de la base original, cuadrados/cubos perfectos y restricciones de índice par.',
      blocks: [
        {
          type: 'definition',
          label: 'Definición 5.1 · Raíz enésima',
          text: 'Sea $n \\in \\mathbb{N}$ con $n \\ge 2$ y $a \\in \\mathbb{R}$. Se define:\n$$\\sqrt[n]{a} = b \\iff b^n = a$$\ncon la condición obligatoria de que si **$n$ es par**, entonces **$a \\ge 0$ y $b \\ge 0$** (la raíz cuadrada principal nunca es negativa).'
        },
        {
          type: 'svg',
          caption: 'Figura 5.1 — La potencia y la raíz enésima deshacen mutuamente su efecto.',
          markup: POTENCIA_RAIZ_SVG
        },
        {
          type: 'table',
          caption: 'Tabla 5.1 — Existencia en ℝ según la paridad del índice',
          headers: ['Índice $n$', 'Subradical $a$', '¿Existe en $\\mathbb{R}$?', 'Ejemplo'],
          rows: [
            ['**Par** ($2, 4, 6, \\dots$)', '$a \\ge 0$', '**Sí** (resultado $\\ge 0$)', '$\\sqrt{16} = 4$ (no $\\pm 4$)'],
            ['**Par** ($2, 4, 6, \\dots$)', '$a < 0$', '**NO** existe en $\\mathbb{R}$', '$\\sqrt{-9} \\notin \\mathbb{R}$'],
            ['**Impar** ($3, 5, 7, \\dots$)', 'Cualquier $a \\in \\mathbb{R}$', '**Sí** (mismo signo que $a$)', '$\\sqrt[3]{-27} = -3$']
          ]
        },
        {
          type: 'property',
          label: 'Cuadrados y cubos perfectos para reconocer al instante',
          text: '• **Cuadrados perfectos ($n^2$):** $1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256$.\n• **Cubos perfectos ($n^3$):** $1, 8, 27, 64, 125, 216, 343, 512, 729, 1.000$.'
        }
      ]
    },
    {
      id: 'sec-5-2',
      num: '5.2',
      title: 'Relación con potencias de exponente fraccionario',
      summary: 'Cómo transformar toda raíz en potencia y la regla crítica √(a²) = |a|.',
      blocks: [
        {
          type: 'formula',
          label: 'Puente fundamental entre raíces y potencias',
          text: '$$\\sqrt[n]{a^m} = a^{\\frac{m}{n}} \\qquad \\text{y} \\qquad \\sqrt[n]{a} = a^{\\frac{1}{n}}$$'
        },
        {
          type: 'property',
          label: 'La identidad del valor absoluto en índices pares',
          text: 'Cuando el índice es **par**, la raíz cancela al exponente dejando un **valor absoluto** para asegurar un resultado no negativo:\n$$\\sqrt{a^2} = |a|$$\nEj.: $\\sqrt{(-7)^2} = \\sqrt{49} = 7 = |-7|$, **no** $-7$. En cambio, para índice impar sí se cancela directo: $\\sqrt[3]{(-7)^3} = -7$.'
        }
      ]
    },
    {
      id: 'sec-5-3',
      num: '5.3',
      title: 'Propiedades de multiplicación, división y raíz de raíz',
      summary: 'Operar radicales de igual índice, anidar raíces y amplificar o simplificar índices.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 5.2 — Propiedades de las raíces enésimas (cuando las raíces existan en ℝ)',
          headers: ['Propiedad', 'Fórmula', 'Ejemplo'],
          rows: [
            ['Producto de igual índice', '$\\sqrt[n]{a} \\cdot \\sqrt[n]{b} = \\sqrt[n]{a \\cdot b}$', '$\\sqrt{2} \\cdot \\sqrt{8} = \\sqrt{16} = 4$'],
            ['Cuociente de igual índice', '$\\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}} = \\sqrt[n]{\\frac{a}{b}}$', '$\\frac{\\sqrt{75}}{\\sqrt{3}} = \\sqrt{25} = 5$'],
            ['Raíz de una raíz', '$\\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[m\\cdot n]{a}$', '$\\sqrt{\\sqrt[3]{64}} = \\sqrt[6]{64} = 2$'],
            ['Amplificación / simplificación', '$\\sqrt[n]{a^m} = \\sqrt[n\\cdot k]{a^{m\\cdot k}}$', '$\\sqrt[6]{8} = \\sqrt[6]{2^3} = \\sqrt{2}$']
          ]
        },
        {
          type: 'strategy',
          label: 'Multiplicar raíces de distinto índice',
          text: 'Usa el exponente fraccionario o amplifica ambos índices al **MCM**. Ej.: $\\sqrt{2} \\cdot \\sqrt[3]{2} = 2^{1/2} \\cdot 2^{1/3} = 2^{5/6} = \\sqrt[6]{32}$.'
        }
      ]
    },
    {
      id: 'sec-5-4',
      num: '5.4',
      title: 'Descomposición, composición y radicales semejantes',
      summary: 'Simplificar raíces extrayendo factores perfectos para poder sumarlas o restarlas.',
      blocks: [
        {
          type: 'list',
          items: [
            '**Descomponer (sacar factores):** busca el **mayor cuadrado perfecto** (o cubo perfecto si $n=3$) que divida al subradical. Ej.: $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$.',
            '**Componer (ingresar factores):** un factor positivo $a$ entra bajo raíz de índice $n$ elevado a $n$: $a\\sqrt[n]{b} = \\sqrt[n]{a^n \\cdot b}$. Ej.: $3\\sqrt{5} = \\sqrt{9 \\cdot 5} = \\sqrt{45}$.',
            '**Sumar y restar (solo radicales semejantes):** dos raíces son semejantes si tienen **exactamente el mismo índice y subradical**. Ej.: $5\\sqrt{2} + 3\\sqrt{2} - \\sqrt{2} = 7\\sqrt{2}$.'
          ]
        }
      ]
    },
    {
      id: 'sec-5-5',
      num: '5.5',
      title: 'Comparación, orden y estimación sin calculadora',
      summary: 'Dos técnicas infalibles para ordenar expresiones con raíces y enteros en la recta real.',
      blocks: [
        {
          type: 'property',
          label: 'Métodos de ordenamiento rápido',
          text: '1. **Ingresar todo bajo una misma raíz:** como $x \\mapsto \\sqrt{x}$ es creciente para $x \\ge 0$, basta comparar los subradicales. Ej.: $2\\sqrt{6} = \\sqrt{24}$ y $5 = \\sqrt{25} \\Rightarrow 2\\sqrt{6} < 5$.\n2. **Encuadre entre cuadrados perfectos:** para estimar $\\sqrt{40}$, ubicamos $36 < 40 < 49 \\Rightarrow 6 < \\sqrt{40} < 7$ (más cercano a $6$, aprox. $6{,}3$).'
        }
      ]
    },
    {
      id: 'sec-5-6',
      num: '5.6',
      title: 'Racionalización de denominadores y aplicaciones',
      summary: 'Cómo eliminar raíces del denominador en los tres casos estándar y uso en geometría PAES.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 5.3 — Los tres casos de racionalización',
          headers: ['Caso', 'Amplificar por', 'Resultado'],
          rows: [
            ['$\\frac{k}{\\sqrt{a}}$', '$\\frac{\\sqrt{a}}{\\sqrt{a}}$', '$\\frac{k\\sqrt{a}}{a}$'],
            ['$\\frac{k}{\\sqrt[n]{a^m}}$ ($m<n$)', '$\\frac{\\sqrt[n]{a^{n-m}}}{\\sqrt[n]{a^{n-m}}}$', '$\\frac{k\\sqrt[n]{a^{n-m}}}{a}$'],
            ['$\\frac{k}{\\sqrt{a} \\pm \\sqrt{b}}$', 'Conjugado $\\frac{\\sqrt{a} \\mp \\sqrt{b}}{\\sqrt{a} \\mp \\sqrt{b}}$', '$\\frac{k(\\sqrt{a} \\mp \\sqrt{b})}{a - b}$']
          ]
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'ex-5-1',
      code: 'Ejemplo 5.1',
      title: 'Suma y resta de raíces tras descomposición',
      difficulty: 'Intermedio',
      statement: 'Reduce a una sola raíz:\n$$A = \\sqrt{50} + \\sqrt{18} - \\sqrt{8}$$',
      steps: [
        '**Paso 1: Buscar el mayor cuadrado perfecto dentro de cada raíz.**\n• $\\sqrt{50} = \\sqrt{25 \\cdot 2} = 5\\sqrt{2}$.\n• $\\sqrt{18} = \\sqrt{9 \\cdot 2} = 3\\sqrt{2}$.\n• $\\sqrt{8} = \\sqrt{4 \\cdot 2} = 2\\sqrt{2}$.',
        '**Paso 2: Operar coeficientes de los radicales semejantes.**\n$$A = (5 + 3 - 2)\\sqrt{2} = 6\\sqrt{2}$$'
      ],
      answer: '$6\\sqrt{2}$',
      takeaway: 'Casi siempre las raíces se reducen al mismo primo interior ($\\sqrt{2}, \\sqrt{3}$ o $\\sqrt{5}$).'
    },
    {
      id: 'ex-5-2',
      code: 'Ejemplo 5.2',
      title: 'Uso de la identidad $\\sqrt{a^2} = |a|$',
      difficulty: 'Intermedio',
      statement: 'Calcula el valor exacto de:\n$$B = \\sqrt{(-6)^2} + \\sqrt[3]{-27} - \\sqrt{(2 - 5)^2}$$',
      steps: [
        '**Paso 1: Evaluar cada raíz con su regla exacta.**\n• $\\sqrt{(-6)^2} = |-6| = 6$.\n• $\\sqrt[3]{-27} = -3$ (índice impar conserva el signo).\n• $\\sqrt{(2 - 5)^2} = |2 - 5| = |-3| = 3$.',
        '**Paso 2: Operar los enteros obtenidos.**\n$$B = 6 + (-3) - 3 = 0$$'
      ],
      answer: '$0$',
      takeaway: 'Antes de «tachar» una raíz cuadrada con un cuadrado, coloca **barras de valor absoluto**.'
    },
    {
      id: 'ex-5-3',
      code: 'Ejemplo 5.3',
      title: 'Comparación de números con raíces sin calculadora',
      difficulty: 'Básico',
      statement: 'Ordena de menor a mayor: $p = 3\\sqrt{5}$, $q = 4\\sqrt{3}$ y $r = 7$.',
      steps: [
        '**Paso 1: Ingresar todo bajo una sola raíz cuadrada.**\n• $p = 3\\sqrt{5} = \\sqrt{9 \\cdot 5} = \\sqrt{45}$.\n• $q = 4\\sqrt{3} = \\sqrt{16 \\cdot 3} = \\sqrt{48}$.\n• $r = 7 = \\sqrt{49}$.',
        '**Paso 2: Comparar subradicales.**\n$45 < 48 < 49 \\implies p < q < r$.'
      ],
      answer: '$p < q < r$',
      takeaway: 'Meter el coeficiente dentro de la raíz (elevándolo al cuadrado) elimina cualquier estimación dudosa.'
    },
    {
      id: 'ex-5-4',
      code: 'Ejemplo 5.4',
      title: 'Racionalización de denominador con suma de raíces',
      difficulty: 'Tipo PAES',
      statement: 'Racionaliza y simplifica la fracción:\n$$C = \\frac{6}{\\sqrt{5} - \\sqrt{2}}$$',
      steps: [
        '**Paso 1: Multiplicar numerador y denominador por el conjugado $(\\sqrt{5} + \\sqrt{2})$.**\n$$C = \\frac{6(\\sqrt{5} + \\sqrt{2})}{(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2})}$$',
        '**Paso 2: Aplicar suma por diferencia $(a-b)(a+b) = a^2 - b^2$ en el denominador.**\n$(\\sqrt{5})^2 - (\\sqrt{2})^2 = 5 - 2 = 3$.',
        '**Paso 3: Simplificar.**\n$$C = \\frac{6(\\sqrt{5} + \\sqrt{2})}{3} = 2(\\sqrt{5} + \\sqrt{2})$$'
      ],
      answer: '$2(\\sqrt{5} + \\sqrt{2})$',
      takeaway: 'El conjugado convierte la resta de raíces en una diferencia de cuadrados que elimina todos los radicales del denominador.'
    },
    {
      id: 'ex-5-5',
      code: 'Ejemplo 5.5',
      title: 'Multiplicación de raíces con exponente fraccionario',
      difficulty: 'Intermedio',
      statement: 'Simplifica la expresión $\\dfrac{\\sqrt{12} \\cdot \\sqrt{27}}{\\sqrt{3}}$.',
      steps: [
        '**Paso 1: Reunir bajo una sola raíz cuadrada.**\n$$\\sqrt{\\frac{12 \\cdot 27}{3}}$$',
        '**Paso 2: Simplificar antes de multiplicar.**\n$27 : 3 = 9$, luego $12 \\cdot 9 = 108$ (o mejor: $\\sqrt{12} \\cdot \\sqrt{9} = 2\\sqrt{3} \\cdot 3 = 6\\sqrt{3}$).',
        '**Paso 3: Comprobar.**\n$\\sqrt{108} = \\sqrt{36 \\cdot 3} = 6\\sqrt{3}$.'
      ],
      answer: '$6\\sqrt{3}$',
      takeaway: 'Agrupar bajo una misma raíz y simplificar factores antes de multiplicar ahorra mucho cálculo.'
    }
  ],
  demreQuestionIds: ['M1-2026-19', 'M1-2026-22', 'M1-2027-07', 'M1-USS26-20'],
  traps: [
    {
      title: 'Separar la raíz en una suma o resta',
      wrong: '$\\sqrt{9 + 16} = \\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$',
      right: '$\\sqrt{9 + 16} = \\sqrt{25} = 5$',
      explanation: 'La raíz distribuye sobre multiplicación y división, **nunca** sobre adición o sustracción.'
    },
    {
      title: 'Olvidar el valor absoluto en $\\sqrt{x^2}$',
      wrong: '$\\sqrt{(-4)^2} = -4$',
      right: '$\\sqrt{(-4)^2} = |-4| = 4$',
      explanation: 'La raíz cuadrada principal de cualquier número positivo es siempre positiva.'
    },
    {
      title: 'Sumar subradicales distintos',
      wrong: '$\\sqrt{2} + \\sqrt{3} = \\sqrt{5}$',
      right: '$\\sqrt{2} + \\sqrt{3}$ no se puede reducir',
      explanation: 'Solo se suman radicales semejantes (igual índice e igual cantidad subradical).'
    },
    {
      title: 'Ingresar un coeficiente sin elevarlo al índice',
      wrong: '$2\\sqrt{3} = \\sqrt{2 \\cdot 3} = \\sqrt{6}$',
      right: '$2\\sqrt{3} = \\sqrt{2^2 \\cdot 3} = \\sqrt{12}$',
      explanation: 'Al entrar dentro de una raíz de índice $n$, el factor se eleva a la potencia $n$.'
    }
  ],
  formulas: [
    {
      groupTitle: 'Definición, existencia en $\\mathbb{R}$ y exponente racional',
      items: [
        { name: 'Raíz enésima', expr: '$\\sqrt[n]{a} = b \\iff b^n = a$', note: '$n \\in \\mathbb{N},\\; n \\ge 2$' },
        { name: 'Existencia índice par', expr: 'Existe en $\\mathbb{R} \\iff a \\ge 0$', note: 'Resultado principal siempre $\\ge 0$' },
        { name: 'Existencia índice impar', expr: 'Existe para todo $a \\in \\mathbb{R}$', note: 'Conserva el signo de $a$' },
        { name: 'Exponente racional', expr: '$\\sqrt[n]{a^m} = a^{m/n}$ ($a > 0$)', note: 'El índice $n$ va al denominador' },
        { name: 'Exponente racional negativo', expr: '$a^{-m/n} = \\dfrac{1}{\\sqrt[n]{a^m}}$', note: 'Invierte y transforma en raíz' }
      ]
    },
    {
      groupTitle: 'Identidades y propiedades operatorias',
      items: [
        { name: 'Identidad índice par', expr: '$\\sqrt{a^2} = |a| \\;;\\; \\sqrt[2k]{a^{2k}} = |a|$', note: 'Ej.: $\\sqrt{(-5)^2} = 5$' },
        { name: 'Identidad índice impar', expr: '$\\sqrt[3]{a^3} = a \\;;\\; \\sqrt[2k+1]{a^{2k+1}} = a$', note: 'Ej.: $\\sqrt[3]{(-2)^3} = -2$' },
        { name: 'Multiplicación igual índice', expr: '$\\sqrt[n]{a} \\cdot \\sqrt[n]{b} = \\sqrt[n]{a \\cdot b}$', note: 'Válida si ambas existen en $\\mathbb{R}$' },
        { name: 'División igual índice', expr: '$\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}} = \\sqrt[n]{\\dfrac{a}{b}}$ ($b \\neq 0$)', note: 'Agrupa bajo un mismo radical' },
        { name: 'Raíz de una raíz', expr: '$\\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[m \\cdot n]{a}$', note: 'Multiplica los índices' }
      ]
    },
    {
      groupTitle: 'Descomposición, ingreso y radicales semejantes',
      items: [
        { name: 'Extracción de factor', expr: '$\\sqrt[n]{a^n \\cdot b} = a\\sqrt[n]{b}$ ($a \\ge 0$ si $n$ par)', note: 'Ej.: $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$' },
        { name: 'Ingreso de factor', expr: '$a\\sqrt[n]{b} = \\sqrt[n]{a^n \\cdot b}$ ($a \\ge 0$ si $n$ par)', note: 'Ej.: $2\\sqrt{7} = \\sqrt{4 \\cdot 7} = \\sqrt{28}$' },
        { name: 'Suma / resta semejantes', expr: '$p\\sqrt[n]{a} \\pm q\\sqrt[n]{a} = (p \\pm q)\\sqrt[n]{a}$', note: 'El subradical **no** se suma' },
        { name: 'Amplificación de índice', expr: '$\\sqrt[n]{a^m} = \\sqrt[n \\cdot k]{a^{m \\cdot k}}$ ($a \\ge 0$)', note: 'Para comparar índices distintos' },
        { name: 'Trampa aditiva', expr: '$\\sqrt{a \\pm b} \\neq \\sqrt{a} \\pm \\sqrt{b}$', note: 'Ej.: $\\sqrt{9 + 16} = 5 \\neq 7$' }
      ]
    },
    {
      groupTitle: 'Racionalización completa',
      items: [
        { name: 'Caso 1 · raíz cuadrada', expr: '$\\dfrac{c}{\\sqrt{a}} = \\dfrac{c\\sqrt{a}}{a}$ ($a > 0$)', note: 'Amplifica por $\\sqrt{a}$' },
        { name: 'Caso 2 · raíz enésima', expr: '$\\dfrac{c}{\\sqrt[n]{a^m}} = \\dfrac{c\\sqrt[n]{a^{n-m}}}{a}$ ($m < n$)', note: 'Completa el exponente hasta $n$' },
        { name: 'Caso 3 · binomio con raíces', expr: '$\\dfrac{c}{\\sqrt{a} \\mp \\sqrt{b}} = \\dfrac{c(\\sqrt{a} \\pm \\sqrt{b})}{a - b}$', note: 'Amplifica por el **conjugado**' },
        { name: 'Caso 3b · raíz + entero', expr: '$\\dfrac{c}{\\sqrt{a} \\mp k} = \\dfrac{c(\\sqrt{a} \\pm k)}{a - k^2}$', note: 'Ej.: $\\frac{1}{\\sqrt{3}-1} = \\frac{\\sqrt{3}+1}{2}$' },
        { name: 'Suma por diferencia', expr: '$(\\sqrt{a}+\\sqrt{b})(\\sqrt{a}-\\sqrt{b}) = a - b$', note: 'Base algebraica del Caso 3' }
      ]
    },
    {
      groupTitle: 'Acotación y fórmulas geométricas con raíces',
      items: [
        { name: 'Acotación cuadrada', expr: '$k^2 < a < (k+1)^2 \\implies k < \\sqrt{a} < k+1$', note: 'Ej.: $25 < 28 < 36 \\implies 5 < \\sqrt{28} < 6$' },
        { name: 'Lado y perímetro de cuadrado', expr: '$L = \\sqrt{A}, \\qquad P = 4\\sqrt{A}$', note: 'Desde área $A$' },
        { name: 'Diagonal de cuadrado', expr: '$d = L\\sqrt{2} = \\sqrt{2A}$', note: 'Caso particular de Pitágoras' },
        { name: 'Diagonal de prisma recto', expr: '$d = \\sqrt{a^2 + b^2 + c^2}$', note: 'Dimensiones $a, b, c$' },
        { name: 'Arista de cubo', expr: '$a = \\sqrt[3]{V}$', note: 'Desde volumen $V$' }
      ]
    },
    {
      groupTitle: 'Tablas rápidas de referencia PAES',
      items: [
        { name: 'Cuadrados $1^2$ a $10^2$', expr: '$1, 4, 9, 16, 25, 36, 49, 64, 81, 100$', note: 'Base de descomposición' },
        { name: 'Cuadrados $11^2$ a $16^2$', expr: '$121, 144, 169, 196, 225, 256$', note: '$17^2=289,\\; 20^2=400$' },
        { name: 'Cubos $1^3$ a $6^3$ y $12^3$', expr: '$1, 8, 27, 64, 125, 216$ · $12^3 = 1.728$', note: 'Raíz cúbica exacta' },
        { name: 'Raíces irracionales usuales', expr: '$\\sqrt{2}\\approx 1{,}41;\\; \\sqrt{3}\\approx 1{,}73;\\; \\sqrt{5}\\approx 2{,}24$', note: '$\\sqrt{6}\\approx 2{,}45;\\; \\sqrt{7}\\approx 2{,}65$' },
        { name: 'Tasa compuesta ($3$ años)', expr: '$r = \\sqrt[3]{\\dfrac{M}{C}} - 1$', note: 'Despeje desde $M = C(1+r)^3$' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-5-1',
      prompt: '¿Cuál es el valor de $\\sqrt{48} - \\sqrt{12}$?',
      options: [
        { id: 'A', text: '$\\sqrt{36} = 6$' },
        { id: 'B', text: '$2\\sqrt{3}$' },
        { id: 'C', text: '$3\\sqrt{2}$' },
        { id: 'D', text: '$6\\sqrt{3}$' }
      ],
      correct: 'B',
      explanation: '$\\sqrt{48} = 4\\sqrt{3}$ y $\\sqrt{12} = 2\\sqrt{3}$. Luego $4\\sqrt{3} - 2\\sqrt{3} = 2\\sqrt{3}$.'
    },
    {
      id: 'qc-5-2',
      prompt: '¿Cuál es el valor de $\\sqrt{(-5)^2} + \\sqrt[3]{-8}$?',
      options: [
        { id: 'A', text: '$-7$' },
        { id: 'B', text: '$-3$' },
        { id: 'C', text: '$3$' },
        { id: 'D', text: '$7$' }
      ],
      correct: 'C',
      explanation: '$\\sqrt{(-5)^2} = |-5| = 5$ y $\\sqrt[3]{-8} = -2$. Suma: $5 + (-2) = 3$.'
    },
    {
      id: 'qc-5-3',
      prompt: 'Al racionalizar $\\dfrac{10}{\\sqrt{5}}$ se obtiene:',
      options: [
        { id: 'A', text: '$2\\sqrt{5}$' },
        { id: 'B', text: '$5\\sqrt{2}$' },
        { id: 'C', text: '$\\frac{\\sqrt{5}}{2}$' },
        { id: 'D', text: '$10\\sqrt{5}$' }
      ],
      correct: 'A',
      explanation: '$\\frac{10\\sqrt{5}}{5} = 2\\sqrt{5}$.'
    }
  ],
  guideTheory: {
    objective: 'Aplicar la definición, descomposición, propiedades operatorias, acotación y racionalización de raíces enésimas y potencias de exponente racional en contextos geométricos y algebraicos, conforme al temario oficial PAES M1 (DEMRE).',
    intro: 'La **raíz enésima** $\\sqrt[n]{a}$ ($n \\in \\mathbb{N},\\, n \\ge 2$) es el número real $b$ tal que $b^n = a$. Su vínculo directo con las potencias de exponente racional permite unificar y simplificar radicales con rigor.',
    sections: [
      {
        num: '0.1',
        title: 'Existencia en ℝ y Exponente Racional',
        layout: 'side',
        lead: 'Antes de operar un radical, verifica si existe en los números reales según la paridad de su **índice** $n$.',
        items: [
          {
            type: 'table',
            headers: ['Índice $n$', 'Radicando $a$', 'Resultado en $\\mathbb{R}$'],
            rows: [
              ['**Par** ($2, 4, \\dots$)', '$a \\ge 0$', 'Único valor $\\ge 0$ (principal)'],
              ['**Par** ($2, 4, \\dots$)', '$a < 0$', '**No existe** en $\\mathbb{R}$'],
              ['**Impar** ($3, 5, \\dots$)', '$a \\in \\mathbb{R}$', 'Existe siempre; preserva el signo']
            ]
          },
          {
            type: 'boxed',
            formula: '$\\sqrt[n]{a^m} = a^{\\frac{m}{n}}$',
            note: 'El índice $n$ pasa al **denominador** del exponente.'
          }
        ],
        sideSvg: `<svg viewBox="0 0 185 138" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cuadrado de área A, lado raíz de A y diagonal raíz de 2A">
          <rect x="0" y="0" width="185" height="138" fill="#FFFFFF"/>
          <rect x="44" y="18" width="96" height="96" fill="#E8F1F8" stroke="#111111" stroke-width="1.3"/>
          <line x1="44" y1="114" x2="140" y2="18" stroke="#A61C1C" stroke-width="1.8" stroke-dasharray="4,2"/>
          <polyline points="131,114 131,105 140,105" fill="none" stroke="#111111" stroke-width="1"/>
          <text x="92" y="129" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">L = √A</text>
          <text x="148" y="68" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111">√A</text>
          <text x="80" y="56" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#A61C1C" transform="rotate(-45 80 56)">d = √(2A)</text>
          <text x="111" y="92" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#1E4E79" text-anchor="middle">Área = A</text>
        </svg>`,
        sideCaption: 'Interpretación geométrica de √A'
      },
      {
        num: '0.2',
        title: 'Propiedades Operatorias y Descomposición',
        items: [
          {
            type: 'table',
            headers: ['Operación', 'Propiedad (válida cuando las raíces existen en $\\mathbb{R}$)', 'Ejemplo'],
            rows: [
              ['**Producto igual índice**', '$\\sqrt[n]{a} \\cdot \\sqrt[n]{b} = \\sqrt[n]{a \\cdot b}$', '$\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$'],
              ['**Cociente igual índice**', '$\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}} = \\sqrt[n]{\\dfrac{a}{b}}$ ($b \\neq 0$)', '$\\dfrac{\\sqrt{50}}{\\sqrt{2}} = \\sqrt{25} = 5$'],
              ['**Raíz de una raíz**', '$\\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[m \\cdot n]{a}$', '$\\sqrt[3]{\\sqrt{64}} = \\sqrt[6]{64} = 2$'],
              ['**Ingreso / extracción**', '$a\\sqrt[n]{b} = \\sqrt[n]{a^n \\cdot b}$ ($a \\ge 0$ si $n$ par)', '$\\sqrt{75} = \\sqrt{25 \\cdot 3} = 5\\sqrt{3}$'],
              ['**Radicales semejantes**', '$p\\sqrt[n]{a} \\pm q\\sqrt[n]{a} = (p \\pm q)\\sqrt[n]{a}$', '$5\\sqrt{2} + 3\\sqrt{2} = 8\\sqrt{2}$']
            ]
          }
        ]
      },
      {
        num: '0.3',
        title: 'Acotación en la Recta y Racionalización',
        items: [
          {
            type: 'table',
            headers: ['Caso de racionalización', 'Amplificar por', 'Resultado'],
            rows: [
              ['Monomio: $\\dfrac{c}{\\sqrt{a}}$', '$\\dfrac{\\sqrt{a}}{\\sqrt{a}}$', '$\\dfrac{c\\sqrt{a}}{a}$'],
              ['Binomio: $\\dfrac{c}{\\sqrt{a} \\mp \\sqrt{b}}$', '$\\dfrac{\\sqrt{a} \\pm \\sqrt{b}}{\\sqrt{a} \\pm \\sqrt{b}}$ (conjugado)', '$\\dfrac{c(\\sqrt{a} \\pm \\sqrt{b})}{a - b}$']
            ]
          },
          {
            type: 'svgPair',
            left: {
              markup: `<svg viewBox="0 0 232 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Acotación de raíz de 28 entre 5 y 6">
                <rect x="0" y="0" width="232" height="90" fill="#FFFFFF"/>
                <line x1="20" y1="48" x2="212" y2="48" stroke="#111111" stroke-width="1.4"/>
                <line x1="48" y1="40" x2="48" y2="56" stroke="#111111" stroke-width="1.3"/>
                <line x1="184" y1="40" x2="184" y2="56" stroke="#111111" stroke-width="1.3"/>
                <circle cx="88" cy="48" r="4.2" fill="#1E4E79"/>
                <g font-family="IBM Plex Sans, sans-serif" font-size="8.6" text-anchor="middle">
                  <text x="48" y="70" fill="#111111" font-weight="700">5 = √25</text>
                  <text x="184" y="70" fill="#111111" font-weight="700">6 = √36</text>
                  <text x="88" y="32" fill="#1E4E79" font-weight="700">√28 ≈ 5,29</text>
                </g>
              </svg>`,
              caption: 'Acotar entre cuadrados perfectos'
            },
            right: {
              markup: `<svg viewBox="0 0 232 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagonal de prisma rectangular">
                <rect x="0" y="0" width="232" height="90" fill="#FFFFFF"/>
                <polygon points="44,32 146,32 146,72 44,72" fill="none" stroke="#111111" stroke-width="1.1"/>
                <polygon points="44,32 72,14 174,14 146,32" fill="#F3F4F6" fill-opacity="0.5" stroke="#111111" stroke-width="1.1"/>
                <polygon points="146,32 174,14 174,54 146,72" fill="#E8F1F8" fill-opacity="0.6" stroke="#111111" stroke-width="1.1"/>
                <line x1="44" y1="72" x2="174" y2="14" stroke="#A61C1C" stroke-width="1.8" stroke-dasharray="3,2"/>
                <text x="112" y="85" font-family="IBM Plex Sans, sans-serif" font-size="8.4" font-weight="700" fill="#A61C1C" text-anchor="middle">d = √(a² + b² + c²)</text>
              </svg>`,
              caption: 'Diagonal espacial en prismas rectos'
            }
          }
        ]
      }
    ],
    criticalTips: [
      '**Regla de oro $\\sqrt{x^2} = |x|$:** para $x = -5$, $\\sqrt{(-5)^2} = 5$, **no** $-5$. En cambio, $\\sqrt[3]{x^3} = x$ sí vale para todo $x \\in \\mathbb{R}$.',
      '**Prohibido distribuir en sumas o restas:** $\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}$ (ej. $\\sqrt{9 + 16} = 5 \\neq 3 + 4 = 7$).',
      '**Al sumar radicales semejantes:** suma solo los coeficientes; nunca sumes los subradicales ($5\\sqrt{2} + 3\\sqrt{2} = 8\\sqrt{2}$, jamás $8\\sqrt{4}$).',
      '**Comparar raíces de distinto índice:** pásalas a un índice común (el $\\text{MCM}$ de sus índices) o a exponente racional antes de ordenar.'
    ]
  },
  guideExercises: [
    {
      id: 'g-5-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'Un terreno de forma cuadrada tiene un área exacta de **$72\\text{ m}^2$**, tal como se muestra en la figura. Si se desea cercar completamente su contorno con una vuelta de malla, ¿cuál es la longitud exacta de malla necesaria?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 185 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Terreno cuadrado de área 72 metros cuadrados">
        <rect x="0" y="0" width="185" height="148" fill="#FFFFFF"/>
        <rect x="42" y="20" width="102" height="102" fill="#E6F4EE" stroke="#111111" stroke-width="1.5"/>
        <rect x="42" y="112" width="10" height="10" fill="none" stroke="#111111" stroke-width="1"/>
        <text x="93" y="68" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#1B6B4A" text-anchor="middle">Área</text>
        <text x="93" y="84" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#111111" text-anchor="middle">72 m²</text>
        <text x="93" y="138" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-style="italic" fill="#111111" text-anchor="middle">L = ?</text>
      </svg>`,
      options: [
        { id: 'A', text: '$6\\sqrt{2}\\text{ m}$' },
        { id: 'B', text: '$12\\sqrt{2}\\text{ m}$' },
        { id: 'C', text: '$24\\sqrt{2}\\text{ m}$' },
        { id: 'D', text: '$36\\sqrt{2}\\text{ m}$' }
      ],
      correct: 'C',
      hint: 'El lado mide $L = \\sqrt{72}$. Descompón $72 = 36 \\cdot 2$ y multiplica el lado por $4$.',
      answer: 'C) $24\\sqrt{2}\\text{ m}$',
      steps: [
        '**Paso 1: Obtener la medida del lado del cuadrado desde su área.**\n$$L = \\sqrt{72}$$',
        '**Paso 2: Descomponer la raíz cuadrada extrayendo el mayor cuadrado perfecto ($36$).**\n$$L = \\sqrt{36 \\cdot 2} = \\sqrt{36} \\cdot \\sqrt{2} = 6\\sqrt{2}\\text{ m}$$',
        '**Paso 3: Calcular el perímetro del terreno ($4$ lados iguales).**\n$$P = 4L = 4 \\cdot 6\\sqrt{2} = 24\\sqrt{2}\\text{ m}$$\nCorrecta: **Alternativa C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Lee siempre si la pregunta pide el **lado** ($6\\sqrt{2}$) o el **perímetro** ($4L = 24\\sqrt{2}$). Busca el mayor cuadrado perfecto que divida a $72$ ($36$, no solo $4$).\n\n**Análisis de distractores:**\n• **Opción A ($6\\sqrt{2}$):** Es solo la medida de **un lado**, sin multiplicar por $4$.\n• **Opción B ($12\\sqrt{2}$):** Corresponde únicamente a *dos* lados del terreno (semiperímetro).\n• **Opción D ($36\\sqrt{2}$):** Confunde $\\sqrt{36} = 6$ con $36$, o multiplica el lado por $6$.'
    },
    {
      id: 'g-5-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En la recta numérica adjunta se marcan los puntos $P$, $Q$, $R$ y $S$. ¿Cuál de ellos representa la ubicación aproximada del número **$2\\sqrt{7}$**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 84" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Recta numérica de 0 a 8 con puntos P, Q, R y S">
        <rect x="0" y="0" width="470" height="84" fill="#FFFFFF"/>
        <line x1="30" y1="48" x2="440" y2="48" stroke="#111111" stroke-width="1.5"/>
        <polygon points="438,44 438,52 448,48" fill="#111111"/>
        <!-- 0..8 -> x = 44 + 48*n -->
        <g stroke="#111111" stroke-width="1.2">
          <line x1="44" y1="40" x2="44" y2="56"/><line x1="92" y1="40" x2="92" y2="56"/>
          <line x1="140" y1="40" x2="140" y2="56"/><line x1="188" y1="40" x2="188" y2="56"/>
          <line x1="236" y1="40" x2="236" y2="56"/><line x1="284" y1="40" x2="284" y2="56"/>
          <line x1="332" y1="40" x2="332" y2="56"/><line x1="380" y1="40" x2="380" y2="56"/>
          <line x1="428" y1="40" x2="428" y2="56"/>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="10.2" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="44" y="72">0</text><text x="92" y="72">1</text><text x="140" y="72">2</text>
          <text x="188" y="72">3</text><text x="236" y="72">4</text><text x="284" y="72">5</text>
          <text x="332" y="72">6</text><text x="380" y="72">7</text><text x="428" y="72">8</text>
        </g>
        <!-- P=3.6 (216.8), Q=4.7 (269.6), R=5.3 (298.4), S=6.4 (351.2) -->
        <circle cx="217" cy="48" r="4.2" fill="#1E4E79"/>
        <circle cx="270" cy="48" r="4.2" fill="#1E4E79"/>
        <circle cx="298" cy="48" r="4.2" fill="#1E4E79"/>
        <circle cx="351" cy="48" r="4.2" fill="#1E4E79"/>
        <g font-family="Newsreader, Georgia, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1E4E79" text-anchor="middle">
          <text x="217" y="30">P</text><text x="270" y="30">Q</text>
          <text x="298" y="30">R</text><text x="351" y="30">S</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: 'Punto $P$' },
        { id: 'B', text: 'Punto $Q$' },
        { id: 'C', text: 'Punto $R$' },
        { id: 'D', text: 'Punto $S$' }
      ],
      correct: 'C',
      hint: 'Introduce el factor $2$ dentro de la raíz cuadrada ($2\\sqrt{7} = \\sqrt{4 \\cdot 7}$) y acota entre cuadrados perfectos.',
      answer: 'C) Punto $R$',
      steps: [
        '**Paso 1: Ingresar el factor exterior $2$ dentro de la raíz cuadrada.**\nAl entrar a una raíz cuadrada, el $2$ se eleva al cuadrado ($2^2 = 4$):\n$$2\\sqrt{7} = \\sqrt{2^2 \\cdot 7} = \\sqrt{4 \\cdot 7} = \\sqrt{28}$$',
        '**Paso 2: Acotar $\\sqrt{28}$ entre cuadrados perfectos consecutivos.**\n$$25 < 28 < 36 \\implies \\sqrt{25} < \\sqrt{28} < \\sqrt{36} \\implies 5 < \\sqrt{28} < 6$$',
        '**Paso 3: Ubicar con precisión en la recta numérica.**\nComo $28$ está más cerca de $25$ (distancia $3$) que de $36$ (distancia $8$), $\\sqrt{28} \\approx 5{,}29$, coincidiendo exactamente con el **punto $R$** (Alternativa C).'
      ],
      demreTip: '**Estrategia DEMRE:** Para ubicar $a\\sqrt{b}$ en la recta, siempre conviene **ingresar $a$** ($\sqrt{a^2 b}$) antes de acotar, en lugar de multiplicar aproximaciones.\n\n**Análisis de distractores:**\n• **Opción A (Punto $P \\approx 3{,}6$):** Surge de ingresar $2$ sin elevarlo al cuadrado ($\\sqrt{2 \\cdot 7} = \\sqrt{14} \\approx 3{,}74$).\n• **Opción B (Punto $Q \\approx 4{,}7$):** Subestima $\\sqrt{28}$ dejándolo antes del $5$.\n• **Opción D (Punto $S \\approx 6{,}4$):** Sobrestima $\\sqrt{7} > 3$ ($2 \\cdot 3{,}2$).'
    },
    {
      id: 'g-5-3',
      num: 3,
      level: 'Básico',
      habilidad: 'Modelar',
      statement: 'La rapidez aproximada $v$ (en $\\text{m/s}$) con que se propaga una ola de tsunami en aguas profundas se modela por:\n$$v = \\sqrt{g \\cdot h}$$\ndonde $g = 10\\text{ m/s}^2$ y $h$ es la profundidad del océano en metros. Si la ola pasa de una zona de **$40\\text{ m}$** a otra de **$360\\text{ m}$** de profundidad, ¿cómo varía su rapidez?',
      options: [
        { id: 'A', text: 'Se duplica (factor $2$)' },
        { id: 'B', text: 'Se triplica (factor $3$)' },
        { id: 'C', text: 'Se multiplica por $9$' },
        { id: 'D', text: 'Aumenta en $320\\text{ m/s}$' }
      ],
      correct: 'B',
      hint: 'Evalúa $v$ para $h = 40$ y para $h = 360$, y compara el cociente.',
      answer: 'B) Se triplica (factor $3$)',
      steps: [
        '**Paso 1: Calcular la rapidez inicial a $h_1 = 40\\text{ m}$.**\n$$v_1 = \\sqrt{10 \\cdot 40} = \\sqrt{400} = 20\\text{ m/s}$$',
        '**Paso 2: Calcular la rapidez final a $h_2 = 360\\text{ m}$.**\n$$v_2 = \\sqrt{10 \\cdot 360} = \\sqrt{3.600} = 60\\text{ m/s}$$',
        '**Paso 3: Comparar el factor de cambio $\\frac{v_2}{v_1}$.**\n$$\\dfrac{v_2}{v_1} = \\dfrac{60}{20} = 3$$\nLa rapidez **se triplica** (Alternativa B).'
      ],
      demreTip: '**Estrategia DEMRE:** Atajo algebraico: si $h$ se multiplica por $9$ ($360 / 40 = 9$), entonces $\\sqrt{g \\cdot 9h} = \\sqrt{9}\\sqrt{gh} = 3v_1$.\n\n**Análisis de distractores:**\n• **Opción A (factor $2$):** Confunde $\\sqrt{9} = 3$ con $2$ o divide mal $60/20$.\n• **Opción C (factor $9$):** Ignora la raíz cuadrada y toma directamente la razón de profundidades ($360 / 40 = 9$).\n• **Opción D (aumenta en $320\\text{ m/s}$):** Resta directamente las profundidades ($360 - 40 = 320$) ignorando la fórmula.'
    },
    {
      id: 'g-5-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para reducir la expresión $\\sqrt{50} + \\sqrt{18} + \\sqrt{8}$, un estudiante sigue estos pasos, cometiéndose un error:\n• **Paso 1:** descompone cada subradical: $\\sqrt{25 \\cdot 2} + \\sqrt{9 \\cdot 2} + \\sqrt{4 \\cdot 2}$.\n• **Paso 2:** extrae los factores cuadrados: $5\\sqrt{2} + 3\\sqrt{2} + 2\\sqrt{2}$.\n• **Paso 3:** suma los coeficientes y los subradicales: $(5 + 3 + 2)\\sqrt{2 + 2 + 2}$.\n• **Paso 4:** escribe el resultado final como $10\\sqrt{6}$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'C',
      hint: 'Al sumar radicales semejantes, el factor radical común ($\\sqrt{2}$) se **conserva** intacto.',
      answer: 'C) En el Paso 3',
      steps: [
        '**Paso 1: Auditar los Pasos 1 y 2.**\nDescomponer $50=25\\cdot 2$, $18=9\\cdot 2$ y $8=4\\cdot 2$, y extraer $5\\sqrt{2} + 3\\sqrt{2} + 2\\sqrt{2}$ es **totalmente correcto**.',
        '**Paso 2: Auditar el Paso 3 (aquí está el primer error).**\nAl sumar radicales semejantes, $\\sqrt{2}$ actúa exactamente como una letra $x$ ($5x + 3x + 2x = 10x$); los subradicales **no se suman**:\n$$5\\sqrt{2} + 3\\sqrt{2} + 2\\sqrt{2} = (5 + 3 + 2)\\sqrt{2} = 10\\sqrt{2} \\quad (\\text{no } 10\\sqrt{6})$$\nEl primer error está **en el Paso 3** (Alternativa C).',
        '**Paso 3: Comprobar numéricamente.**\n$10\\sqrt{2} \\approx 14{,}14$, mientras que $10\\sqrt{6} \\approx 24{,}49$.'
      ],
      demreTip: '**Estrategia DEMRE:** Trata cada radical semejante como un término algebraico ($\\sqrt{2} \\leftrightarrow x$); así jamás te sentirás tentado a sumar los números dentro de las raíces.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Las factorizaciones $25\\cdot 2$, $9\\cdot 2$ y $4\\cdot 2$ son exactas.\n• **Opción B (Paso 2):** $\\sqrt{25}=5$, $\\sqrt{9}=3$ y $\\sqrt{4}=2$ están bien extraídos.\n• **Opción D (Paso 4):** Sumar $5+3+2=10$ y $2+2+2=6$ es coherente con el error heredado del Paso 3.'
    },
    {
      id: 'g-5-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'Una caja con forma de prisma recto rectangular tiene dimensiones **$6\\text{ cm}$** de largo, **$4\\text{ cm}$** de ancho y **$2\\text{ cm}$** de alto (ver figura). ¿Cuál es la longitud exacta de su **diagonal interior** $d = \\sqrt{a^2 + b^2 + c^2}$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 220 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prisma rectangular con diagonal interior d">
        <rect x="0" y="0" width="220" height="148" fill="#FFFFFF"/>
        <!-- Aristas ocultas -->
        <g stroke="#9CA3AF" stroke-width="1" stroke-dasharray="3,2">
          <line x1="68" y1="86" x2="68" y2="30"/><line x1="68" y1="86" x2="30" y2="112"/><line x1="68" y1="86" x2="188" y2="86"/>
        </g>
        <!-- Caras visibles -->
        <polygon points="30,56 150,56 150,112 30,112" fill="none" stroke="#111111" stroke-width="1.3"/>
        <polygon points="30,56 68,30 188,30 150,56" fill="#F3F4F6" fill-opacity="0.45" stroke="#111111" stroke-width="1.3"/>
        <polygon points="150,56 188,30 188,86 150,112" fill="#E8F1F8" fill-opacity="0.55" stroke="#111111" stroke-width="1.3"/>
        <!-- Diagonal interior d -->
        <line x1="30" y1="112" x2="188" y2="30" stroke="#A61C1C" stroke-width="2" stroke-dasharray="4,2"/>
        <circle cx="30" cy="112" r="2.8" fill="#A61C1C"/><circle cx="188" cy="30" r="2.8" fill="#A61C1C"/>
        <text x="108" y="67" font-family="Newsreader, Georgia, serif" font-size="13" font-style="italic" font-weight="700" fill="#A61C1C">d</text>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#111111">
          <text x="90" y="128" text-anchor="middle">6 cm</text>
          <text x="176" y="106">4 cm</text>
          <text x="195" y="62">2 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$2\\sqrt{3}\\text{ cm}$' },
        { id: 'B', text: '$2\\sqrt{13}\\text{ cm}$' },
        { id: 'C', text: '$2\\sqrt{14}\\text{ cm}$' },
        { id: 'D', text: '$4\\sqrt{7}\\text{ cm}$' }
      ],
      correct: 'C',
      hint: 'Sustituye $a = 6$, $b = 4$ y $c = 2$ en $d = \\sqrt{a^2 + b^2 + c^2}$, y luego descompón la raíz.',
      answer: 'C) $2\\sqrt{14}\\text{ cm}$',
      steps: [
        '**Paso 1: Sustituir $a = 6$, $b = 4$ y $c = 2$ en la fórmula de la diagonal espacial.**\n$$d = \\sqrt{6^2 + 4^2 + 2^2} = \\sqrt{36 + 16 + 4} = \\sqrt{56}$$',
        '**Paso 2: Descomponer $\\sqrt{56}$ extrayendo el mayor cuadrado perfecto ($4$).**\n$$d = \\sqrt{4 \\cdot 14} = \\sqrt{4} \\cdot \\sqrt{14} = 2\\sqrt{14}\\text{ cm}$$',
        '**Paso 3: Confirmar que $\\sqrt{14}$ es irreducible.**\nComo $14 = 2 \\cdot 7$ no tiene factores repetidos, el resultado final es **$2\\sqrt{14}\\text{ cm}$** (Alternativa C).'
      ],
      demreTip: '**Estrategia DEMRE:** En cualquier paralelepípedo recto, aplicar Pitágoras dos veces siempre resume en una sola fórmula: $d = \\sqrt{a^2 + b^2 + c^2}$.\n\n**Análisis de distractores:**\n• **Opción A ($2\\sqrt{3}$):** Olvida elevar al cuadrado las dimensiones ($\\sqrt{6 + 4 + 2} = \\sqrt{12} = 2\\sqrt{3}$).\n• **Opción B ($2\\sqrt{13}$):** Corresponde a $\\sqrt{52}$ (solo suma $6^2 + 4^2 = 52$, omitiendo la altura $2^2 = 4$).\n• **Opción D ($4\\sqrt{7}$):** Al descomponer $\\sqrt{56}$, extrae el $4$ sin sacarle la raíz ($4\\sqrt{7} = \\sqrt{112}$, el doble del valor real).'
    },
    {
      id: 'g-5-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'Un recipiente cúbico tiene un volumen interior exacto de **$54\\text{ cm}^3$**, según se ilustra en la figura. ¿Cuál es la expresión simplificada que representa la longitud de su **arista** $a$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 185 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cubo de volumen 54 centímetros cúbicos">
        <rect x="0" y="0" width="185" height="152" fill="#FFFFFF"/>
        <polygon points="36,52 114,52 114,130 36,130" fill="#E8F1F8" stroke="#111111" stroke-width="1.3"/>
        <polygon points="36,52 64,28 142,28 114,52" fill="#F3F4F6" stroke="#111111" stroke-width="1.3"/>
        <polygon points="114,52 142,28 142,106 114,130" fill="#CBD5E1" stroke="#111111" stroke-width="1.3"/>
        <text x="75" y="96" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#111111" text-anchor="middle">V = 54 cm³</text>
        <text x="75" y="146" font-family="Newsreader, Georgia, serif" font-size="11.5" font-style="italic" font-weight="700" fill="#1E4E79" text-anchor="middle">arista a = ?</text>
      </svg>`,
      options: [
        { id: 'A', text: '$2\\sqrt[3]{3}\\text{ cm}$' },
        { id: 'B', text: '$3\\sqrt[3]{2}\\text{ cm}$' },
        { id: 'C', text: '$3\\sqrt[3]{6}\\text{ cm}$' },
        { id: 'D', text: '$6\\sqrt[3]{3}\\text{ cm}$' }
      ],
      correct: 'B',
      hint: 'Descompón $54$ buscando un cubo perfecto ($27 = 3^3$).',
      answer: 'B) $3\\sqrt[3]{2}\\text{ cm}$',
      steps: [
        '**Paso 1: Plantear la relación entre volumen y arista del cubo.**\n$$V = a^3 = 54 \\implies a = \\sqrt[3]{54}$$',
        '**Paso 2: Factorizar $54$ buscando un cubo perfecto ($3^3 = 27$).**\n$$54 = 27 \\cdot 2 = 3^3 \\cdot 2$$',
        '**Paso 3: Extraer el factor cúbico.**\n$$a = \\sqrt[3]{3^3 \\cdot 2} = 3\\sqrt[3]{2}\\text{ cm}$$\n**Comprobación:** $(3\\sqrt[3]{2})^3 = 3^3 \\cdot (\\sqrt[3]{2})^3 = 27 \\cdot 2 = 54$. Correcta: **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En raíces cúbicas, busca los divisores **cubos perfectos** ($8, 27, 64, 125$), no los cuadrados perfectos ($4, 9, 16$).\n\n**Análisis de distractores:**\n• **Opción A ($2\\sqrt[3]{3}$):** Intercambia el factor exterior con el interior ($2^3 \\cdot 3 = 24 \\neq 54$).\n• **Opción C ($3\\sqrt[3]{6}$):** Saca bien el $3$, pero confunde el cociente $54 / 27 = 2$ con $54 / 9 = 6$ (mezcla raíz cuadrada con cúbica).\n• **Opción D ($6\\sqrt[3]{3}$):** Equivale a $\\sqrt[3]{216 \\cdot 3} = \\sqrt[3]{648} \\neq \\sqrt[3]{54}$.'
    },
    {
      id: 'g-5-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'En un modelo acústico, la ganancia neta de un amplificador se expresa mediante exponentes racionales como $G = 8^{\\frac{2}{3}} \\cdot 27^{-\\frac{1}{3}}$. ¿Cuál es el valor numérico exacto de $G$?',
      options: [
        { id: 'A', text: '$\\dfrac{1}{3}$' },
        { id: 'B', text: '$\\dfrac{4}{3}$' },
        { id: 'C', text: '$12$' },
        { id: 'D', text: '$\\dfrac{16}{9}$' }
      ],
      correct: 'B',
      hint: 'Transforma cada potencia racional en raíz cúbica usando $a^{m/n} = (\\sqrt[n]{a})^m$.',
      answer: 'B) $\\dfrac{4}{3}$',
      steps: [
        '**Paso 1: Convertir cada potencia de exponente racional en raíz cúbica.**\n• $8^{2/3} = (\\sqrt[3]{8})^2 = 2^2 = 4$.\n• $27^{-1/3} = \\dfrac{1}{27^{1/3}} = \\dfrac{1}{\\sqrt[3]{27}} = \\dfrac{1}{3}$.',
        '**Paso 2: Multiplicar ambos factores.**\n$$G = 4 \\cdot \\dfrac{1}{3} = \\dfrac{4}{3}$$',
        '**Paso 3: Verificar con potencias primas.**\n$(2^3)^{2/3} \\cdot (3^3)^{-1/3} = 2^2 \\cdot 3^{-1} = \\frac{4}{3}$. Correcta: **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Al evaluar $a^{m/n}$, extrae **primero** la raíz ($\\sqrt[n]{a}$) y eleva **después** a $m$; los números quedan mucho más pequeños y manejables.\n\n**Análisis de distractores:**\n• **Opción A ($\\frac{1}{3}$):** Evalúa solo $27^{-1/3}$ olvidando multiplicar por $8^{2/3} = 4$.\n• **Opción C ($12$):** Ignora el signo **negativo** del exponente de $27^{-1/3}$ y multiplica $4 \\cdot 3 = 12$.\n• **Opción D ($\\frac{16}{9}$):** Eleva al cuadrado el resultado correcto ($(\\frac{4}{3})^2$) sin motivo.'
    },
    {
      id: 'g-5-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Una plancha metálica rectangular de lados $\\sqrt{48}\\text{ m}$ y $\\sqrt{27}\\text{ m}$ tiene recortada una ventana cuadrada interior de lado $\\sqrt{12}\\text{ m}$, tal como muestra la figura. ¿Cuál es el área exacta de la región **sombreada**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 420 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plancha rectangular con recorte cuadrado">
        <rect x="0" y="0" width="420" height="156" fill="#FFFFFF"/>
        <rect x="108" y="18" width="204" height="114" fill="#CBD5E1" stroke="#111111" stroke-width="1.4"/>
        <rect x="176" y="42" width="68" height="68" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <text x="210" y="149" font-family="IBM Plex Sans, sans-serif" font-size="10.2" font-weight="700" fill="#111111" text-anchor="middle">√48 m</text>
        <text x="320" y="79" font-family="IBM Plex Sans, sans-serif" font-size="10.2" font-weight="700" fill="#111111">√27 m</text>
        <text x="210" y="80" font-family="IBM Plex Sans, sans-serif" font-size="9.2" font-weight="700" fill="#1E4E79" text-anchor="middle">√12 m</text>
      </svg>`,
      options: [
        { id: 'A', text: '$18\\text{ m}^2$' },
        { id: 'B', text: '$20\\text{ m}^2$' },
        { id: 'C', text: '$24\\text{ m}^2$' },
        { id: 'D', text: '$36\\text{ m}^2$' }
      ],
      correct: 'C',
      hint: 'Descompón $\\sqrt{48} = 4\\sqrt{3}$ y $\\sqrt{27} = 3\\sqrt{3}$ antes de multiplicar.',
      answer: 'C) $24\\text{ m}^2$',
      steps: [
        '**Paso 1: Descomponer los lados de la plancha rectangular.**\n$$\\sqrt{48} = \\sqrt{16 \\cdot 3} = 4\\sqrt{3}\\text{ m}, \\qquad \\sqrt{27} = \\sqrt{9 \\cdot 3} = 3\\sqrt{3}\\text{ m}$$',
        '**Paso 2: Calcular el área total del rectángulo exterior.**\n$$A_{\\text{rect}} = (4\\sqrt{3})(3\\sqrt{3}) = 12 \\cdot (\\sqrt{3})^2 = 12 \\cdot 3 = 36\\text{ m}^2$$',
        '**Paso 3: Restar el área de la ventana cuadrada recortada.**\n$$A_{\\text{vent}} = (\\sqrt{12})^2 = 12\\text{ m}^2 \\implies A_{\\text{sombreada}} = 36 - 12 = 24\\text{ m}^2$$\nCorrecta: **Alternativa C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando multipliques $\\sqrt{48} \\cdot \\sqrt{27}$, descomponer primero te ahorra multiplicar $48 \\cdot 27 = 1.296$ y luego buscar $\\sqrt{1.296}$.\n\n**Análisis de distractores:**\n• **Opción A ($18\\text{ m}^2$):** Error aritmético al calcular el área rectangular o restar mal $36 - 12$.\n• **Opción B ($20\\text{ m}^2$):** Proviene de errores de descomposición de $\\sqrt{48}$ o $\\sqrt{27}$.\n• **Opción D ($36\\text{ m}^2$):** Es el área **total** del rectángulo sin descontar la ventana recortada de $12\\text{ m}^2$.'
    },
    {
      id: 'g-5-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Respecto de las propiedades de las raíces en el conjunto de los números reales $\\mathbb{R}$, ¿cuál de los siguientes argumentos es **SIEMPRE** válido?',
      options: [
        { id: 'A', text: 'Para todo real $x$ se cumple $\\sqrt{x^2} = x$, porque la raíz cuadrada anula el exponente $2$.' },
        { id: 'B', text: 'Para todo real $x$ se cumple $\\sqrt[3]{x^3} = x$, porque la raíz cúbica está definida en todo $\\mathbb{R}$ y preserva el signo.' },
        { id: 'C', text: 'La expresión $(\\sqrt{x})^2$ es igual a $x$ para todo real $x$, incluido $x = -4$.' },
        { id: 'D', text: 'Para todo par de reales positivos $a$ y $b$, se cumple $\\sqrt{a + b} = \\sqrt{a} + \\sqrt{b}$.' }
      ],
      correct: 'B',
      hint: 'Evalúa las opciones con $x = -5$ o $a = 9,\\, b = 16$ para encontrar contraejemplos.',
      answer: 'B) Para todo real $x$ se cumple $\\sqrt[3]{x^3} = x$, porque la raíz cúbica está definida en todo $\\mathbb{R}$ y preserva el signo.',
      steps: [
        '**Paso 1: Recordar la diferencia clave entre índice par e impar en $\\mathbb{R}$.**\n• Índice par ($2$): exige radicando $\\ge 0$ y entrega solo valores $\\ge 0$, por eso $\\sqrt{x^2} = |x|$.\n• Índice impar ($3$): acepta cualquier real $x$ y devuelve el mismo signo, por eso $\\sqrt[3]{x^3} = x$.',
        '**Paso 2: Comprobar con contraejemplos las opciones falsas.**\n• **Opción A:** con $x = -5$, $\\sqrt{(-5)^2} = \\sqrt{25} = 5 \\neq -5$ (**falsa**).\n• **Opción C:** con $x = -4$, $\\sqrt{-4}$ **no existe** en $\\mathbb{R}$ (**falsa**).\n• **Opción D:** con $a = 9,\\, b = 16$, $\\sqrt{9 + 16} = \\sqrt{25} = 5 \\neq 3 + 4 = 7$ (**falsa**).',
        '**Paso 3: Concluir.**\nEl único argumento siempre válido en $\\mathbb{R}$ es la **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Ante propiedades con raíces reales, prueba siempre $x = -5$ (para cazar la trampa del valor absoluto $|x|$ y la no existencia en $\\mathbb{R}$) y el trío pitagórico $(9, 16, 25)$.\n\n**Análisis de distractores:**\n• **Opción A:** Olvida el valor absoluto ($\\sqrt{x^2} = |x|$, no $x$).\n• **Opción C:** Aplica $(\\sqrt{x})^2 = x$ fuera de su dominio válido ($x \\ge 0$).\n• **Opción D:** Distribuye erróneamente la raíz sobre una suma.'
    },
    {
      id: 'g-5-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'La figura muestra una secuencia de tres triángulos rectángulos encadenados (espiral de raíces). ¿Cuál es el valor exacto del segmento **$x$** y entre qué par de enteros consecutivos se ubica?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cadena de tres triángulos rectángulos">
        <rect x="0" y="0" width="218" height="158" fill="#FFFFFF"/>
        <!-- T1: catetos 1,1 -> hip sqrt(2) -->
        <polygon points="36,122 86,122 86,72" fill="#E8F1F8" stroke="#111111" stroke-width="1.2"/>
        <!-- T2: catetos sqrt(2), 1 -> hip sqrt(3) -->
        <polygon points="36,122 86,72 52,38" fill="#E6F4EE" stroke="#111111" stroke-width="1.2"/>
        <!-- T3: catetos sqrt(3), 2 -> hip sqrt(7) -->
        <polygon points="36,122 52,38 148,56" fill="#F3F4F6" stroke="#111111" stroke-width="1.2"/>
        <!-- Destacar x -->
        <line x1="36" y1="122" x2="148" y2="56" stroke="#A61C1C" stroke-width="2.1"/>
        <!-- Ángulos rectos -->
        <polyline points="79,122 79,115 86,115" fill="none" stroke="#111111" stroke-width="0.9"/>
        <polyline points="81,77 76,72 81,67" fill="none" stroke="#111111" stroke-width="0.9"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#111111">
          <text x="61" y="136" text-anchor="middle">1</text>
          <text x="94" y="100">1</text>
          <text x="74" y="51">1</text>
          <text x="104" y="39">2</text>
          <text x="102" y="96" fill="#A61C1C" font-size="11" font-style="italic">x</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$\\sqrt{5}$, entre $2$ y $3$' },
        { id: 'B', text: '$\\sqrt{6}$, entre $2$ y $3$' },
        { id: 'C', text: '$\\sqrt{7}$, entre $2$ y $3$' },
        { id: 'D', text: '$\\sqrt{7}$, entre $3$ y $4$' }
      ],
      correct: 'C',
      hint: 'Aplica el teorema de Pitágoras tres veces sucesivas desde el triángulo inferior.',
      answer: 'C) $\\sqrt{7}$, entre $2$ y $3$',
      steps: [
        '**Paso 1: Calcular la hipotenusa del primer triángulo ($T_1$, catetos $1$ y $1$).**\n$$h_1 = \\sqrt{1^2 + 1^2} = \\sqrt{1 + 1} = \\sqrt{2}$$',
        '**Paso 2: Calcular la hipotenusa del segundo triángulo ($T_2$, catetos $\\sqrt{2}$ y $1$).**\n$$h_2 = \\sqrt{(\\sqrt{2})^2 + 1^2} = \\sqrt{2 + 1} = \\sqrt{3}$$',
        '**Paso 3: Calcular $x$ en el tercer triángulo ($T_3$, catetos $\\sqrt{3}$ y $2$) y acotar.**\n$$x = \\sqrt{(\\sqrt{3})^2 + 2^2} = \\sqrt{3 + 4} = \\sqrt{7}$$\nComo $4 < 7 < 9$, se cumple $\\sqrt{4} < \\sqrt{7} < \\sqrt{9} \\implies 2 < \\sqrt{7} < 3$. Correcta: **Alternativa C**.'
      ],
      demreTip: '**Estrategia DEMRE:** En cadenas de triángulos rectángulos, cada hipotenusa elevada al cuadrado es simplemente la **suma de los cuadrados de todos los catetos exteriores** ($1^2 + 1^2 + 1^2 + 2^2 = 7 \\implies x = \\sqrt{7}$).\n\n**Análisis de distractores:**\n• **Opción A ($\\sqrt{5}$):** Calcula $\\sqrt{3 + 2}$ olvidando elevar el cateto $2$ al cuadrado ($2^2 = 4$).\n• **Opción B ($\\sqrt{6}$):** Error al contar los catetos exteriores ($1 + 1 + 1 + 1 + 2$).\n• **Opción D ($\\sqrt{7}$, entre $3$ y $4$):** Halla bien $\\sqrt{7}$, pero acota mal ($3^2 = 9 > 7$).'
    },
    {
      id: 'g-5-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Para racionalizar la expresión $\\dfrac{6}{\\sqrt{5} - \\sqrt{2}}$, se ejecutan los siguientes pasos, cometiéndose un error:\n• **Paso 1:** amplifica por el conjugado: $\\dfrac{6(\\sqrt{5} + \\sqrt{2})}{(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2})}$.\n• **Paso 2:** aplica suma por su diferencia: $\\dfrac{6(\\sqrt{5} + \\sqrt{2})}{5 - 2}$.\n• **Paso 3:** calcula el denominador: $\\dfrac{6(\\sqrt{5} + \\sqrt{2})}{3}$.\n• **Paso 4:** simplifica $6/3 = 2$ y escribe $2\\sqrt{5} + \\sqrt{2}$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'D',
      hint: 'El factor $2$ obtenido al simplificar $\\frac{6}{3}$ multiplica a **todo** el paréntesis $(\\sqrt{5} + \\sqrt{2})$.',
      answer: 'D) En el Paso 4',
      steps: [
        '**Paso 1: Auditar los Pasos 1, 2 y 3.**\n• **Paso 1:** Amplificar por el conjugado $(\\sqrt{5} + \\sqrt{2})$ es **correcto**.\n• **Paso 2:** Suma por su diferencia $(\\sqrt{5})^2 - (\\sqrt{2})^2 = 5 - 2$ es **correcto**.\n• **Paso 3:** Restar $5 - 2 = 3$ en el denominador es **correcto**.',
        '**Paso 2: Auditar el Paso 4 (aquí está el primer error).**\nAl simplificar $\\frac{6}{3} = 2$, el factor $2$ multiplica a **todo el paréntesis** $(\\sqrt{5} + \\sqrt{2})$:\n$$2(\\sqrt{5} + \\sqrt{2}) = 2\\sqrt{5} + 2\\sqrt{2} \\quad (\\text{no } 2\\sqrt{5} + \\sqrt{2})$$\nEl primer error se cometió **en el Paso 4** (Alternativa D).'
      ],
      demreTip: '**Estrategia DEMRE:** Al cancelar un factor del denominador con el número fuera del paréntesis, **mantén los paréntesis puestos** hasta distribuir sobre **todos** los términos interiores.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** El conjugado de $\\sqrt{5} - \\sqrt{2}$ sí es $\\sqrt{5} + \\sqrt{2}$.\n• **Opción B (Paso 2):** El producto $(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2})$ sí equivale a $5 - 2$.\n• **Opción C (Paso 3):** Reducir $5 - 2$ a $3$ es completamente correcto.'
    },
    {
      id: 'g-5-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'En un fondo de inversión con capitalización anual compuesta, la tasa anual $r$ necesaria para que un capital inicial $C$ alcance un monto $M$ al cabo de $3$ años se determina mediante:\n$$r = \\sqrt[3]{\\frac{M}{C}} - 1$$\nSi un depósito de **\\$1.000.000** se transforma en **\\$1.728.000** en $3$ años, ¿cuál fue la tasa de interés anual constante (en porcentaje)?',
      options: [
        { id: 'A', text: '$12\\%$' },
        { id: 'B', text: '$20\\%$' },
        { id: 'C', text: '$24\\%$' },
        { id: 'D', text: '$72{,}8\\%$' }
      ],
      correct: 'B',
      hint: 'Recuerda que $12^3 = 1.728$, por lo que $1{,}2^3 = 1{,}728$.',
      answer: 'B) $20\\%$',
      steps: [
        '**Paso 1: Sustituir $M = 1.728.000$ y $C = 1.000.000$ en el modelo.**\n$$\\dfrac{M}{C} = \\dfrac{1.728.000}{1.000.000} = \\dfrac{1.728}{1.000} = 1{,}728$$',
        '**Paso 2: Extraer la raíz cúbica de la fracción.**\nComo $12^3 = 1.728$ y $10^3 = 1.000$:\n$$\\sqrt[3]{\\dfrac{1.728}{1.000}} = \\dfrac{12}{10} = 1{,}2$$',
        '**Paso 3: Restar $1$ y expresar como porcentaje anual.**\n$$r = 1{,}2 - 1 = 0{,}2 = 20\\%\\text{ anual}$$\n**Comprobación:** $1.000.000 \\cdot (1{,}2)^3 = 1.000.000 \\cdot 1{,}728 = \\$1.728.000$. Correcta: **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando veas un decimal como $1{,}728$ bajo una raíz cúbica, reescríbelo como fracción ($\\frac{1.728}{1.000}$) y extrae la raíz cúbica arriba y abajo por separado.\n\n**Análisis de distractores:**\n• **Opción A ($12\\%$):** Confunde $\\sqrt[3]{1{,}728} = 1{,}2$ con $1{,}12$ (por leer «$12$» de $12^3$).\n• **Opción C ($24\\%$):** Divide linealmente la ganancia ($72{,}8\\% / 3 \\approx 24{,}3\\%$), confundiendo interés compuesto con simple.\n• **Opción D ($72{,}8\\%$):** Es el crecimiento **total acumulado** en los $3$ años, sin aplicar la raíz cúbica.'
    }
  ]
};

export default RAICES_CHAPTER;
