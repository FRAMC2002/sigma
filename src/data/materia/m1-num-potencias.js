/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo I: Números
 * Capítulo 04: Potencias (aⁿ)
 */

const DUPLICACION_POTENCIAS_SVG = `
<svg viewBox="0 0 760 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Crecimiento exponencial de las potencias de base 2 desde exponente 0 hasta 5">
  <rect x="0" y="0" width="760" height="150" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="25" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">DUPLICACIÓN EXPONENCIAL · POTENCIAS DE BASE 2 (2⁰ HASTA 2⁵)</text>

  <!-- Barras proporcionales (altura máx 66px en 2^5=32) -->
  <g font-family="IBM Plex Mono, monospace" text-anchor="middle">
    <rect x="64" y="102" width="66" height="4" rx="2" fill="#A67C37"/>
    <text x="97" y="95" font-size="11" font-weight="700" fill="#8C6528">1</text>
    <text x="97" y="128" font-size="12" font-weight="700" fill="#16382C">2⁰</text>

    <rect x="176" y="100" width="66" height="6" rx="2" fill="#16382C" opacity="0.55"/>
    <text x="209" y="93" font-size="11" font-weight="700" fill="#16382C">2</text>
    <text x="209" y="128" font-size="12" font-weight="700" fill="#16382C">2¹</text>

    <rect x="288" y="95" width="66" height="11" rx="2" fill="#16382C" opacity="0.68"/>
    <text x="321" y="88" font-size="11" font-weight="700" fill="#16382C">4</text>
    <text x="321" y="128" font-size="12" font-weight="700" fill="#16382C">2²</text>

    <rect x="400" y="87" width="66" height="19" rx="2" fill="#16382C" opacity="0.8"/>
    <text x="433" y="80" font-size="11" font-weight="700" fill="#16382C">8</text>
    <text x="433" y="128" font-size="12" font-weight="700" fill="#16382C">2³</text>

    <rect x="512" y="72" width="66" height="34" rx="2" fill="#16382C" opacity="0.9"/>
    <text x="545" y="65" font-size="11" font-weight="700" fill="#16382C">16</text>
    <text x="545" y="128" font-size="12" font-weight="700" fill="#16382C">2⁴</text>

    <rect x="624" y="42" width="66" height="64" rx="2" fill="#16382C"/>
    <text x="657" y="36" font-size="11" font-weight="700" fill="#16382C">32</text>
    <text x="657" y="128" font-size="12" font-weight="700" fill="#16382C">2⁵</text>
  </g>
  <line x1="40" y1="106" x2="720" y2="106" stroke="#1C1917" stroke-width="1.4"/>
</svg>`;

const POTENCIAS_CHAPTER = {
  id: 'm1-num-potencias',
  axisId: 'm1-numeros',
  chapterNum: '04',
  volumeTitle: 'Tomo I · Eje de Números',
  unit: 'Potencias y raíces enésimas',
  title: 'Potencias',
  symbol: 'aⁿ',
  subtitle: 'Base racional y exponente entero, leyes de potencias, suma y resta por factorización, cambio de base y notación científica.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '50–65 min',
  demreWeight: 'Alta frecuencia (4–7 ítems directos en M1)',
  symbology: [
    { symbol: '$a^n$', reading: '$a$ elevado a $n$', meaning: 'Potencia de base $a$ y exponente $n$: multiplica $a$ por sí mismo $n$ veces.' },
    { symbol: '$a^0 = 1$', reading: '$a$ elevado a cero es $1$', meaning: 'Válido para toda base $a \\neq 0$. La expresión $0^0$ no está definida en M1.' },
    { symbol: '$a^{-n}$', reading: '$a$ elevado a menos $n$', meaning: 'Invierte la base: equivale a $\\frac{1}{a^n}$ (con $a \\neq 0$).' },
    { symbol: '$\\left(\\frac{a}{b}\\right)^{-n}$', reading: 'Fracción con exponente negativo', meaning: 'Invierte numerador y denominador: equivale a $\\left(\\frac{b}{a}\\right)^n$.' },
    { symbol: '$-a^n$', reading: 'Opuesto de $a$ elevado a $n$', meaning: 'El signo menos está fuera de la potencia: $-a^n = -(a^n)$.' },
    { symbol: '$(-a)^n$', reading: 'Menos $a$, todo elevado a $n$', meaning: 'El signo menos sí forma parte de la base (positivo si $n$ es par).' },
    { symbol: '$(a^m)^n$', reading: 'Potencia de una potencia', meaning: 'Se conserva la base y se multiplican los exponentes: $a^{m\\cdot n}$.' },
    { symbol: '$m \\cdot 10^k$', reading: 'Notación científica', meaning: 'Escritura abreviada donde $1 \\le |m| < 10$ y $k \\in \\mathbb{Z}$.' },
    { symbol: '$P(t) = P_0 \\cdot r^t$', reading: 'Modelo exponencial', meaning: 'Cantidad inicial $P_0$ que se multiplica por $r$ en cada período $t$.' }
  ],
  objectives: [
    'Comprender el significado de una potencia de base racional y exponente entero, determinando su signo sin ambigüedad.',
    'Aplicar correctamente exponente cero, exponente negativo e inversión de bases fraccionarias.',
    'Dominar todas las propiedades de multiplicación, división y potencia de una potencia.',
    'Resolver **sumas y restas de potencias** mediante factorización por la potencia de menor exponente.',
    'Simplificar expresiones mediante **cambio a base prima** y operar con **notación científica** en modelos aplicados.'
  ],
  sections: [
    {
      id: 'sec-4-1',
      num: '4.1',
      title: 'Definición, elementos y regla de signos',
      summary: 'Qué es una potencia, cuándo el resultado es positivo o negativo y cómo crece al duplicar.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Una **potencia** es una forma abreviada de escribir una multiplicación repetida de factores iguales. Permite expresar desde tamaños microscópicos hasta poblaciones de bacterias en cuestión de segundos.'
        },
        {
          type: 'definition',
          label: 'Definición 4.1 · Potencia de exponente natural',
          text: 'Para toda base racional $a \\in \\mathbb{Q}$ y todo exponente entero positivo $n \\in \\mathbb{N}$:\n$$a^n = \\underbrace{a \\cdot a \\cdot a \\cdots a}_{n \\text{ factores}}$$\nEn particular, $a^1 = a$ para todo $a \\in \\mathbb{Q}$, y $1^n = 1$ para todo $n \\in \\mathbb{Z}$.'
        },
        {
          type: 'svg',
          caption: 'Figura 4.1 — Crecimiento de $2^n$: cada vez que el exponente aumenta en $1$, el valor se duplica.',
          markup: DUPLICACION_POTENCIAS_SVG
        },
        {
          type: 'table',
          caption: 'Tabla 4.1 — Signo de la potencia $(a)^n$ según el signo de la base y la paridad de $n$',
          headers: ['Base', 'Exponente $n$', 'Signo del resultado', 'Ejemplo'],
          rows: [
            ['Positiva ($+$)', 'Par o impar', '**Positivo ($+$)**', '$3^4 = 81$ · $2^5 = 32$'],
            ['Negativa ($-$)', '**Par** ($0, 2, 4, \\dots$)', '**Positivo ($+$)**', '$(-2)^4 = +16$'],
            ['Negativa ($-$)', '**Impar** ($1, 3, 5, \\dots$)', '**Negativo ($-$)**', '$(-2)^5 = -32$'],
            ['Cero ($0$)', 'Positivo ($n > 0$)', '**$0$**', '$0^3 = 0$']
          ]
        }
      ]
    },
    {
      id: 'sec-4-2',
      num: '4.2',
      title: 'Exponente cero y exponente entero negativo',
      summary: 'Por qué todo número distinto de cero elevado a 0 vale 1 y cómo se invierten bases con exponentes negativos.',
      blocks: [
        {
          type: 'property',
          label: 'Extensión a todo exponente entero (a ≠ 0)',
          text: 'Para mantener consistencia con la división de potencias de igual base ($a^m : a^n = a^{m-n}$), definimos:\n$$a^0 = 1 \\qquad \\text{y} \\qquad a^{-n} = \\frac{1}{a^n} = \\left(\\frac{1}{a}\\right)^n$$\nEn particular, si la base es una fracción $\\frac{a}{b}$ con $a, b \\neq 0$:\n$$\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$$\n*Nota:* Un exponente negativo **NO vuelve negativo** al número; únicamente **invierte la base** (toma su recíproco).'
        },
        {
          type: 'table',
          caption: 'Tabla 4.2 — Ejemplos esenciales de exponente cero y negativo',
          headers: ['Expresión', 'Transformación', 'Resultado exacto'],
          rows: [
            ['$(-7)^0$', 'Base distinta de cero elevada a $0$', '$1$'],
            ['$-7^0$', 'El menos queda afuera: $-(7^0)$', '$-1$'],
            ['$2^{-3}$', '$\\frac{1}{2^3}$', '$\\frac{1}{8}$'],
            ['$\\left(\\frac{2}{3}\\right)^{-2}$', '$\\left(\\frac{3}{2}\\right)^2$', '$\\frac{9}{4}$'],
            ['$(-5)^{-2}$', '$\\frac{1}{(-5)^2}$', '$\\frac{1}{25}$']
          ]
        }
      ]
    },
    {
      id: 'sec-4-3',
      num: '4.3',
      title: 'Leyes de multiplicación, división y potencia de potencia',
      summary: 'Las reglas algebraicas exactas para combinar potencias de igual base o igual exponente.',
      blocks: [
        {
          type: 'table',
          caption: 'Tabla 4.3 — Propiedades fundamentales de las potencias (con bases no nulas cuando corresponda)',
          headers: ['Propiedad', 'Fórmula', 'Ejemplo'],
          rows: [
            ['Producto de igual base', '$a^m \\cdot a^n = a^{m+n}$', '$2^3 \\cdot 2^{-5} = 2^{-2} = \\frac{1}{4}$'],
            ['Cuociente de igual base', '$\\frac{a^m}{a^n} = a^{m-n}$', '$\\frac{5^4}{5^{-2}} = 5^{4-(-2)} = 5^6$'],
            ['Producto de igual exponente', '$a^n \\cdot b^n = (a\\cdot b)^n$', '$2^4 \\cdot 5^4 = 10^4 = 10.000$'],
            ['Cuociente de igual exponente', '$\\frac{a^n}{b^n} = \\left(\\frac{a}{b}\\right)^n$', '$\\frac{12^3}{4^3} = 3^3 = 27$'],
            ['Potencia de una potencia', '$(a^m)^n = a^{m\\cdot n}$', '$(3^2)^4 = 3^8$']
          ]
        },
        {
          type: 'strategy',
          label: 'Distinción clave · $(a^m)^n$ vs $a^{m^n}$',
          text: '• En **$(2^3)^2$**, el paréntesis obliga a multiplicar exponentes: $2^{3\\cdot 2} = 2^6 = 64$.\n• En **$2^{3^2}$**, **NO** hay paréntesis, por lo que se evalúa la torre desde arriba: $3^2 = 9 \\Rightarrow 2^9 = 512$.'
        }
      ]
    },
    {
      id: 'sec-4-4',
      num: '4.4',
      title: 'Suma y resta de potencias (factorización clave)',
      summary: 'No existe una propiedad para sumar exponentes en a^m + a^n: la herramienta ganadora es factorizar.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Una de las preguntas favoritas del DEMRE combina potencias con **suma o resta**. La regla de oro es absoluta: **jamás** sumes exponentes ni bases cuando hay un signo $+$ o $-$ separando dos potencias.'
        },
        {
          type: 'property',
          label: 'Dos técnicas exactas para sumar o restar potencias',
          text: '1. **Términos idénticos (contar cuántas veces aparece):**\n$$3^n + 3^n + 3^n = 3 \\cdot 3^n = 3^{n+1}$$\nEn general, $k$ veces $a^n$ equivale a $k \\cdot a^n$.\n2. **Igual base, distinto exponente (factorizar por la de menor exponente):**\n$$2^{10} + 2^8 = 2^8 \\cdot (2^2 + 1) = 2^8 \\cdot (4 + 1) = 5 \\cdot 2^8$$'
        }
      ]
    },
    {
      id: 'sec-4-5',
      num: '4.5',
      title: 'Cambio de base a factores primos',
      summary: 'Transformar bases compuestas (4, 8, 9, 16, 27, 25, 125) para simplificar en un instante.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando una expresión mezcla bases distintas pero emparentadas (como $4, 8$ y $2$, o $9, 27$ y $3$), el primer paso siempre es **reescribir todas las bases en función de números primos**.'
        },
        {
          type: 'table',
          caption: 'Tabla 4.4 — Equivalencias de potencias básicas que conviene reconocer de memoria',
          headers: ['Base prima', 'Potencias frecuentes'],
          rows: [
            ['**Base $2$**', '$4=2^2,\\; 8=2^3,\\; 16=2^4,\\; 32=2^5,\\; 64=2^6,\\; 128=2^7,\\; 256=2^8$'],
            ['**Base $3$**', '$9=3^2,\\; 27=3^3,\\; 81=3^4,\\; 243=3^5$'],
            ['**Base $5$**', '$25=5^2,\\; 125=5^3,\\; 625=5^4$'],
            ['**Base $10$**', '$100=10^2,\\; 1.000=10^3,\\; 0{,}01=10^{-2},\\; 0{,}001=10^{-3}$']
          ]
        },
        {
          type: 'formula',
          label: 'Truco para crear potencias de 10',
          text: '$$2^n \\cdot 5^n = 10^n \\qquad \\implies \\qquad 4^3 \\cdot 25^3 = (2^2)^3 \\cdot (5^2)^3 = 2^6 \\cdot 5^6 = 10^6$$'
        }
      ]
    },
    {
      id: 'sec-4-6',
      num: '4.6',
      title: 'Notación científica y modelos exponenciales',
      summary: 'Cómo escribir números muy grandes o muy pequeños y modelar duplicaciones o reducciones repetidas.',
      blocks: [
        {
          type: 'definition',
          label: 'Definición 4.2 · Notación científica',
          text: 'Un número está escrito en **notación científica** si tiene la forma:\n$$m \\cdot 10^k, \\qquad \\text{donde } 1 \\le |m| < 10 \\text{ y } k \\in \\mathbb{Z}$$\n• Si la coma se corre **$k$ lugares a la izquierda**, el exponente aumenta en $+k$ (números grandes). Ej.: $450.000 = 4{,}5 \\cdot 10^5$.\n• Si la coma se corre **$k$ lugares a la derecha**, el exponente disminuye en $-k$ (números pequeños). Ej.: $0{,}0032 = 3{,}2 \\cdot 10^{-3}$.'
        },
        {
          type: 'property',
          label: 'Modelo de crecimiento y decrecimiento exponencial',
          text: 'Si una cantidad inicial $P_0$ se multiplica por un factor constante $r$ cada período de tiempo, al cabo de $t$ períodos su valor es:\n$$P(t) = P_0 \\cdot r^t$$\n• Duplicar cada hora: $r = 2$.\n• Triplicar cada día: $r = 3$.\n• Reducir a la mitad cada $h$ horas: $r = \\frac{1}{2}$ y exponente $\\frac{t}{h}$.'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'ex-4-1',
      code: 'Ejemplo 4.1',
      title: 'Simplificación con exponentes negativos y cambio de base',
      difficulty: 'Intermedio',
      statement: 'Calcula el valor exacto de:\n$$E = \\frac{8^{-2} \\cdot 4^5}{2^3 \\cdot 16^{-1}}$$',
      steps: [
        '**Paso 1: Convertir todas las bases a base prima $2$.**\n$8 = 2^3$, $4 = 2^2$ y $16 = 2^4$.',
        '**Paso 2: Aplicar potencia de una potencia $(a^m)^n = a^{m\\cdot n}$.**\n$$E = \\frac{(2^3)^{-2} \\cdot (2^2)^5}{2^3 \\cdot (2^4)^{-1}} = \\frac{2^{-6} \\cdot 2^{10}}{2^3 \\cdot 2^{-4}}$$',
        '**Paso 3: Multiplicar en numerador y denominador (sumando exponentes).**\nNumerador: $2^{-6 + 10} = 2^4$.\nDenominador: $2^{3 + (-4)} = 2^{-1}$.',
        '**Paso 4: Dividir potencias de igual base (restando exponentes con cuidado).**\n$$E = \\frac{2^4}{2^{-1}} = 2^{4 - (-1)} = 2^5 = 32$$'
      ],
      answer: '$32$',
      takeaway: 'Cambia primero todas las bases a un mismo primo y vigila siempre el doble signo al restar un exponente negativo.'
    },
    {
      id: 'ex-4-2',
      code: 'Ejemplo 4.2',
      title: 'Suma de potencias de igual base',
      difficulty: 'Intermedio',
      statement: 'Reduce la siguiente expresión a una sola potencia o producto simple:\n$$S = \\frac{2^{12} + 2^{12} + 2^{12} + 2^{12}}{2^{10} - 2^9}$$',
      steps: [
        '**Paso 1: Simplificar el numerador contando términos iguales.**\nHay cuatro veces $2^{12}$: $4 \\cdot 2^{12} = 2^2 \\cdot 2^{12} = 2^{14}$.',
        '**Paso 2: Factorizar el denominador por la potencia de menor exponente ($2^9$).**\n$2^{10} - 2^9 = 2^9 \\cdot (2^1 - 1) = 2^9 \\cdot 1 = 2^9$.',
        '**Paso 3: Dividir ambas potencias.**\n$$S = \\frac{2^{14}}{2^9} = 2^{14-9} = 2^5 = 32$$'
      ],
      answer: '$32$ (o $2^5$)',
      takeaway: 'Nunca restes exponentes en $2^{10}-2^9$. Factoriza siempre por la potencia más pequeña.'
    },
    {
      id: 'ex-4-3',
      code: 'Ejemplo 4.3',
      title: 'Notación científica con multiplicación y división',
      difficulty: 'Intermedio',
      statement: 'Expresa en notación científica el resultado de:\n$$K = \\frac{(6 \\cdot 10^5) \\cdot (4 \\cdot 10^{-2})}{8 \\cdot 10^{-3}}$$',
      steps: [
        '**Paso 1: Agrupar los coeficientes por un lado y las potencias de $10$ por otro.**\n$$K = \\frac{6 \\cdot 4}{8} \\cdot \\frac{10^5 \\cdot 10^{-2}}{10^{-3}}$$',
        '**Paso 2: Calcular cada parte.**\nCoeficiente: $\\frac{24}{8} = 3$.\nPotencia de $10$: $10^{5 - 2 - (-3)} = 10^{3 + 3} = 10^6$.',
        '**Paso 3: Comprobar que cumple $1 \\le |m| < 10$.**\nComo $1 \\le 3 < 10$, ya está en notación científica: $3 \\cdot 10^6$.'
      ],
      answer: '$3 \\cdot 10^6$',
      takeaway: 'Si el coeficiente final resultara $\\ge 10$ o $< 1$, ajústalo corriendo la coma y compensando en el exponente de $10$.'
    },
    {
      id: 'ex-4-4',
      code: 'Ejemplo 4.4',
      title: 'Crecimiento exponencial en cultivo de bacterias',
      difficulty: 'Básico',
      statement: 'Una población inicial de $50$ bacterias se **triplica** cada $20$ minutos. ¿Cuántas bacterias habrá al cabo de $2$ horas?',
      steps: [
        '**Paso 1: Contar cuántos períodos de $20$ minutos hay en $2$ horas.**\n$2$ horas $= 120$ minutos. Cantidad de períodos: $t = \\frac{120}{20} = 6$.',
        '**Paso 2: Aplicar el modelo $P(t) = P_0 \\cdot r^t$.**\n$P_0 = 50$ y $r = 3$ (se triplica):\n$$P(6) = 50 \\cdot 3^6$$',
        '**Paso 3: Evaluar si se pide el número exacto.**\n$3^6 = 729 \\Rightarrow 50 \\cdot 729 = 36.450$ bacterias.'
      ],
      answer: '$50 \\cdot 3^6 = 36.450$ bacterias',
      takeaway: 'Divide siempre el tiempo total por el intervalo de cada duplicación o triplicación para encontrar el exponente correcto.'
    },
    {
      id: 'ex-4-5',
      code: 'Ejemplo 4.5',
      title: 'Fracciones con exponentes negativos y signo',
      difficulty: 'Tipo PAES',
      statement: 'Calcula el valor exacto de:\n$$M = \\left(-\\frac{2}{3}\\right)^{-2} + \\left(\\frac{1}{2}\\right)^{-3} - 5^0$$',
      steps: [
        '**Paso 1: Invertir cada base con exponente negativo.**\n• $\\left(-\\frac{2}{3}\\right)^{-2} = \\left(-\\frac{3}{2}\\right)^2 = +\\frac{9}{4}$ (exponente par).\n• $\\left(\\frac{1}{2}\\right)^{-3} = 2^3 = 8$.\n• $5^0 = 1$.',
        '**Paso 2: Reunir y operar en fracciones.**\n$$M = \\frac{9}{4} + 8 - 1 = \\frac{9}{4} + 7 = \\frac{9 + 28}{4} = \\frac{37}{4}$$'
      ],
      answer: '$\\frac{37}{4}$',
      takeaway: 'El exponente negativo invierte la fracción pero **conserva su signo**; recién después la paridad del exponente decide el signo final.'
    }
  ],
  demreQuestionIds: ['M1-2026-18', 'M1-2026-20', 'M1-2026-23', 'M1-REG26-13'],
  traps: [
    {
      title: 'Creer que un exponente negativo da resultado negativo',
      wrong: '$2^{-3} = -8$',
      right: '$2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}$',
      explanation: 'El signo del exponente invierte la base; no cambia el signo de la potencia.'
    },
    {
      title: 'Sumar exponentes al sumar potencias',
      wrong: '$2^3 + 2^3 = 2^6$',
      right: '$2^3 + 2^3 = 2 \\cdot 2^3 = 2^4$',
      explanation: 'Los exponentes se suman al **multiplicar** potencias de igual base, nunca al sumarlas.'
    },
    {
      title: 'Confundir $a^n \\cdot b^n$ con $(a+b)^n$',
      wrong: '$(2 + 3)^2 = 2^2 + 3^2 = 13$',
      right: '$(2 + 3)^2 = 5^2 = 25$',
      explanation: 'La potencia distribuye sobre productos y divisiones, **nunca** sobre sumas ni restas.'
    },
    {
      title: 'Olvidar que $-a^0 = -1$ (sin paréntesis)',
      wrong: '$-3^0 = 1$',
      right: '$-3^0 = -(3^0) = -1$',
      explanation: 'Al no haber paréntesis, solo el $3$ está elevado a $0$; el signo menos queda adelante.'
    }
  ],
  formulas: [
    {
      groupTitle: 'Definición y exponentes especiales',
      items: [
        { name: 'Potencia ($n \\in \\mathbb{N}$)', expr: '$a^n = \\underbrace{a \\cdot a \\cdots a}_{n\\text{ veces}}$', note: '$a$: base; $n$: exponente' },
        { name: 'Exponente $1$ y $0$', expr: '$a^1 = a \\;;\\; a^0 = 1$ ($a \\neq 0$)', note: '$0^0$ es indeterminado' },
        { name: 'Exponente negativo', expr: '$a^{-n} = \\dfrac{1}{a^n}$ ($a \\neq 0$)', note: 'Invierte la base, no el signo' },
        { name: 'Fracción con exp. negativo', expr: '$\\left(\\dfrac{a}{b}\\right)^{-n} = \\left(\\dfrac{b}{a}\\right)^n$', note: 'Con $a, b \\neq 0$' },
        { name: 'Potencia de $0$ y $1$', expr: '$0^n = 0$ ($n>0$);\\; $1^n = 1$', note: 'Para todo $n \\in \\mathbb{Z}$ en $1^n$' }
      ]
    },
    {
      groupTitle: 'Reglas de signos y paréntesis',
      items: [
        { name: 'Base negativa, exp. par', expr: '$(-a)^{2n} = +a^{2n}$', note: 'Ej.: $(-3)^4 = +81$' },
        { name: 'Base negativa, exp. impar', expr: '$(-a)^{2n+1} = -a^{2n+1}$', note: 'Válida para todo $a \\in \\mathbb{R}$' },
        { name: 'Sin paréntesis', expr: '$-a^n = -(a^n)$', note: 'Ej.: $-5^2 = -25;\\; -3^0 = -1$' },
        { name: 'Potencias de $-1$', expr: '$(-1)^{\\text{par}} = +1,\\; (-1)^{\\text{impar}} = -1$', note: 'Alternancia de signo' },
        { name: 'Prioridad con coeficiente', expr: '$c \\cdot b^n \\neq (c \\cdot b)^n$', note: 'Primero la potencia, luego $c$' }
      ]
    },
    {
      groupTitle: 'Leyes operatorias fundamentales',
      items: [
        { name: 'Igual base · producto', expr: '$a^m \\cdot a^n = a^{m+n}$', note: 'Conserva base, suma exp.' },
        { name: 'Igual base · cociente', expr: '$a^m : a^n = a^{m-n}$ ($a \\neq 0$)', note: 'Conserva base, resta exp.' },
        { name: 'Igual exponente · producto', expr: '$a^n \\cdot b^n = (a \\cdot b)^n$', note: 'Clave: $2^n \\cdot 5^n = 10^n$' },
        { name: 'Igual exponente · cociente', expr: '$\\dfrac{a^n}{b^n} = \\left(\\dfrac{a}{b}\\right)^n$ ($b \\neq 0$)', note: 'Agrupa la fracción' },
        { name: 'Potencia de una potencia', expr: '$(a^m)^n = a^{m \\cdot n}$', note: 'Multiplica exponentes' }
      ]
    },
    {
      groupTitle: 'Sumas, factorización y bases frecuentes',
      items: [
        { name: '$k$ sumandos iguales', expr: '$\\underbrace{a^n + \\cdots + a^n}_{k\\text{ veces}} = k \\cdot a^n$', note: 'Ej.: $2^3 + 2^3 = 2^4$' },
        { name: 'Factorización de potencias', expr: '$a^{n+k} \\pm a^n = a^n(a^k \\pm 1)$', note: 'Saca el **menor** exponente' },
        { name: 'Potencias de $2$', expr: '$2^4=16,\\; 2^5=32,\\; 2^6=64,\\; 2^8=256$', note: '$2^{10} = 1.024$' },
        { name: 'Potencias de $3$', expr: '$3^2=9,\\; 3^3=27,\\; 3^4=81,\\; 3^5=243$', note: 'Base para descomponer' },
        { name: 'Potencias de $5$ y $6$', expr: '$5^2=25,\\; 5^3=125,\\; 5^4=625$', note: '$6 = 2 \\cdot 3;\\; 12 = 2^2 \\cdot 3$' }
      ]
    },
    {
      groupTitle: 'Notación científica y prefijos SI',
      items: [
        { name: 'Forma estándar', expr: '$m \\cdot 10^k$, con $1 \\le |m| < 10$', note: '$k \\in \\mathbb{Z}$' },
        { name: 'Correr coma (izquierda)', expr: '$k$ lugares $\\Rightarrow 10^{+k}$', note: 'Números grandes ($\\ge 10$)' },
        { name: 'Correr coma (derecha)', expr: '$k$ lugares $\\Rightarrow 10^{-k}$', note: 'Números pequeños ($< 1$)' },
        { name: 'Mult. / Div. científica', expr: '$(m_1\\cdot 10^{k_1})(m_2\\cdot 10^{k_2}) = (m_1m_2)\\cdot 10^{k_1+k_2}$', note: 'Reajustar si $|m_1m_2| \\ge 10$' },
        { name: 'Prefijos usuales', expr: 'k $= 10^3$, M $= 10^6$, G $= 10^9$', note: 'm $= 10^{-3}$, $\\mu = 10^{-6}$, n $= 10^{-9}$' }
      ]
    },
    {
      groupTitle: 'Modelos exponenciales y comparación',
      items: [
        { name: 'Modelo general', expr: '$P(t) = P_0 \\cdot r^t$', note: '$r>1$: crece; $0<r<1$: decae' },
        { name: 'Duplicación / Semivida', expr: '$P(t) = P_0 \\cdot 2^{t/T} \\;/\\; P_0 \\cdot \\left(\\frac{1}{2}\\right)^{t/T}$', note: '$T$: duración de un período' },
        { name: 'Comparar grandes potencias', expr: 'Igualar exponente al $\\text{MCD}$', note: 'Ej.: $2^{48} = (2^4)^{12} = 16^{12}$' },
        { name: 'Suma por fases diarias', expr: '$r_{\\text{día}} = r_1 \\cdot r_2$', note: 'Ej.: $\\frac{1}{2} \\cdot \\frac{2}{3} = \\frac{1}{3}$' },
        { name: 'Trampa aditiva', expr: '$(a + b)^n \\neq a^n + b^n$', note: 'No distribuye en sumas/restas' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-4-1',
      prompt: '¿Cuál es el valor de $\\dfrac{3^{-1} \\cdot 3^5}{3^2}$?',
      options: [
        { id: 'A', text: '$3$' },
        { id: 'B', text: '$9$' },
        { id: 'C', text: '$27$' },
        { id: 'D', text: '$81$' }
      ],
      correct: 'B',
      explanation: '$3^{-1+5-2} = 3^2 = 9$.'
    },
    {
      id: 'qc-4-2',
      prompt: '¿Cuál de las siguientes expresiones equivale a $5^7 + 5^7 + 5^7 + 5^7 + 5^7$?',
      options: [
        { id: 'A', text: '$5^{35}$' },
        { id: 'B', text: '$25^7$' },
        { id: 'C', text: '$5^8$' },
        { id: 'D', text: '$5^{12}$' }
      ],
      correct: 'C',
      explanation: 'Aparece $5$ veces: $5 \\cdot 5^7 = 5^1 \\cdot 5^7 = 5^8$.'
    },
    {
      id: 'qc-4-3',
      prompt: 'El número $0{,}00042$ escrito en notación científica es:',
      options: [
        { id: 'A', text: '$4{,}2 \\cdot 10^{-4}$' },
        { id: 'B', text: '$4{,}2 \\cdot 10^{-5}$' },
        { id: 'C', text: '$42 \\cdot 10^{-5}$' },
        { id: 'D', text: '$4{,}2 \\cdot 10^4$' }
      ],
      correct: 'A',
      explanation: 'La coma se corre $4$ lugares a la derecha hasta obtener $4{,}2$ ($1 \\le 4{,}2 < 10$), por lo que el exponente es $-4$.'
    }
  ],
  guideTheory: {
    objective: 'Aplicar propiedades de potencias de base racional y exponente entero, notación científica y modelos de crecimiento o decaimiento exponencial en diversos contextos, conforme al temario oficial PAES M1 (DEMRE).',
    intro: 'Una **potencia** $a^n$ ($a$ base, $n$ exponente) representa la multiplicación iterada de $a$ por sí mismo $n$ veces. En la PAES M1 se evalúa su uso en secuencias geométricas, escalas científicas y procesos que cambian por un **factor constante**.',
    sections: [
      {
        num: '0.1',
        title: 'Definición, Regla de Signos y Exponentes Especiales',
        layout: 'side',
        lead: 'El signo del resultado de una potencia con base negativa depende de la **paridad del exponente** y de la presencia de **paréntesis**.',
        items: [
          {
            type: 'bullets',
            items: [
              '**Exponente cero ($a \\neq 0$):** $a^0 = 1$ (indefinido para $0^0$).',
              '**Exponente negativo ($a \\neq 0$):** $a^{-n} = \\dfrac{1}{a^n}$ y $\\left(\\dfrac{a}{b}\\right)^{-n} = \\left(\\dfrac{b}{a}\\right)^n$.',
              '**Signo con paréntesis:** $(-a)^{\\text{par}} = +a^{\\text{par}}$ y $(-a)^{\\text{impar}} = -a^{\\text{impar}}$.',
              '**Sin paréntesis:** $-a^n = -(a^n)$ (el menos queda fuera de la potencia).'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 220 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Árbol binario de potencias de base 2">
          <rect x="0" y="0" width="220" height="124" fill="#FFFFFF"/>
          <g stroke="#9CA3AF" stroke-width="1">
            <line x1="110" y1="22" x2="62" y2="54"/><line x1="110" y1="22" x2="158" y2="54"/>
            <line x1="62" y1="54" x2="36" y2="90"/><line x1="62" y1="54" x2="88" y2="90"/>
            <line x1="158" y1="54" x2="132" y2="90"/><line x1="158" y1="54" x2="184" y2="90"/>
          </g>
          <circle cx="110" cy="22" r="7" fill="#111111"/>
          <g fill="#1E4E79"><circle cx="62" cy="54" r="6"/><circle cx="158" cy="54" r="6"/></g>
          <g fill="#1B6B4A">
            <circle cx="36" cy="90" r="5.5"/><circle cx="88" cy="90" r="5.5"/>
            <circle cx="132" cy="90" r="5.5"/><circle cx="184" cy="90" r="5.5"/>
          </g>
          <g font-family="IBM Plex Mono, monospace" font-size="8.2" font-weight="700" fill="#111111">
            <text x="122" y="25">2⁰ = 1</text>
            <text x="171" y="57">2¹ = 2</text>
            <text x="110" y="114" text-anchor="middle" font-family="IBM Plex Sans, sans-serif">Nivel n → 2ⁿ nodos (crecimiento ×2)</text>
          </g>
        </svg>`,
        sideCaption: 'Duplicación sucesiva: potencias de 2'
      },
      {
        num: '0.2',
        title: 'Propiedades Fundamentales de las Potencias',
        items: [
          {
            type: 'table',
            headers: ['Condición', 'Propiedad', 'Ejemplo rápido'],
            rows: [
              ['**Igual base · producto**', '$a^m \\cdot a^n = a^{m+n}$', '$2^3 \\cdot 2^{-5} = 2^{-2} = \\frac{1}{4}$'],
              ['**Igual base · cociente**', '$a^m : a^n = a^{m-n}$ ($a \\neq 0$)', '$3^5 : 3^2 = 3^3 = 27$'],
              ['**Igual exponente · mult./div.**', '$a^n \\cdot b^n = (ab)^n \\;;\\; \\frac{a^n}{b^n} = \\left(\\frac{a}{b}\\right)^n$', '$2^3 \\cdot 5^3 = 10^3 = 1.000$'],
              ['**Potencia de una potencia**', '$(a^m)^n = a^{m \\cdot n}$', '$(2^3)^2 = 2^6 = 64$']
            ]
          },
          {
            type: 'boxed',
            formula: '$a^n + a^n + \\cdots + a^n = k \\cdot a^n$  ($k$ sumandos)',
            note: 'Para sumar o restar potencias, **factoriza** por la de menor exponente.'
          }
        ]
      },
      {
        num: '0.3',
        title: 'Notación Científica y Modelos Exponenciales',
        items: [
          {
            type: 'bullets',
            items: [
              '**Notación científica:** $m \\cdot 10^k$ con $1 \\le |m| < 10$ y $k \\in \\mathbb{Z}$. Si la coma se mueve a la **izquierda**, $k > 0$; si se mueve a la **derecha**, $k < 0$.',
              '**Modelo exponencial:** $P(t) = P_0 \\cdot r^t$, donde $P_0$ es la cantidad inicial, $r$ el factor por período y $t$ el número de períodos transcurridos.'
            ]
          },
          {
            type: 'svgPair',
            left: {
              markup: `<svg viewBox="0 0 230 108" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Curva de crecimiento exponencial r mayor que 1">
                <rect x="0" y="0" width="230" height="108" fill="#FFFFFF"/>
                <line x1="28" y1="86" x2="210" y2="86" stroke="#111111" stroke-width="1.2"/>
                <line x1="28" y1="14" x2="28" y2="86" stroke="#111111" stroke-width="1.2"/>
                <path d="M 28 78 Q 112 72 192 18" fill="none" stroke="#1B6B4A" stroke-width="2"/>
                <circle cx="28" cy="78" r="3.2" fill="#1B6B4A"/>
                <text x="36" y="75" font-family="IBM Plex Sans, sans-serif" font-size="8.2" font-weight="700" fill="#1B6B4A">P₀</text>
                <text x="122" y="101" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#111111" text-anchor="middle">t (períodos)</text>
                <text x="136" y="34" font-family="IBM Plex Sans, sans-serif" font-size="8.8" font-weight="700" fill="#1B6B4A">r &gt; 1 (crece)</text>
              </svg>`,
              caption: 'Crecimiento exponencial (ej. bacterias)'
            },
            right: {
              markup: `<svg viewBox="0 0 230 108" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Curva de decaimiento exponencial 0 menor que r menor que 1">
                <rect x="0" y="0" width="230" height="108" fill="#FFFFFF"/>
                <line x1="28" y1="86" x2="210" y2="86" stroke="#111111" stroke-width="1.2"/>
                <line x1="28" y1="14" x2="28" y2="86" stroke="#111111" stroke-width="1.2"/>
                <path d="M 28 20 Q 78 72 196 81" fill="none" stroke="#A61C1C" stroke-width="2"/>
                <circle cx="28" cy="20" r="3.2" fill="#A61C1C"/>
                <text x="36" y="23" font-family="IBM Plex Sans, sans-serif" font-size="8.2" font-weight="700" fill="#A61C1C">P₀</text>
                <text x="122" y="101" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#111111" text-anchor="middle">t (períodos)</text>
                <text x="128" y="42" font-family="IBM Plex Sans, sans-serif" font-size="8.8" font-weight="700" fill="#A61C1C">0 &lt; r &lt; 1 (decae)</text>
              </svg>`,
              caption: 'Decaimiento exponencial (ej. semivida)'
            }
          }
        ]
      }
    ],
    criticalTips: [
      '**No sumes exponentes en sumas de potencias:** $2^3 + 2^3 = 2 \\cdot 2^3 = 2^4$, **jamás** $2^6$.',
      '**Exponente negativo no hace negativa la potencia:** $3^{-2} = \\frac{1}{9} > 0$ (invierte la base, no el signo).',
      '**Potencia antes que coeficiente:** en $100 \\cdot (1{,}2)^2$ eleva primero $(1{,}2)^2 = 1{,}44$ y luego multiplica por $100$; nunca calcules $(120)^2$.',
      '**Comparar potencias gigantes:** si las bases y exponentes difieren, busca el $\\text{MCD}$ de los exponentes para escribirlas con el mismo exponente exterior.'
    ]
  },
  guideExercises: [
    {
      id: 'g-4-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'Observa la siguiente secuencia de figuras formadas por círculos. Si el patrón de duplicación por fila se mantiene indefinidamente, ¿cuántos círculos forman la **Figura $n$**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Secuencia de figuras con 2, 4 y 8 círculos">
        <rect x="0" y="0" width="470" height="112" fill="#FFFFFF"/>
        <!-- Fig 1: 2 -->
        <g transform="translate(65,50)">
          <circle cx="-12" cy="0" r="7" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <circle cx="12" cy="0" r="7" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <text x="0" y="42" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">Figura 1 (2)</text>
        </g>
        <!-- Fig 2: 4 -->
        <g transform="translate(215,50)">
          <circle cx="-12" cy="-12" r="7" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <circle cx="12" cy="-12" r="7" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <circle cx="-12" cy="12" r="7" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <circle cx="12" cy="12" r="7" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <text x="0" y="42" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">Figura 2 (4)</text>
        </g>
        <!-- Fig 3: 8 -->
        <g transform="translate(382,50)">
          <circle cx="-36" cy="-12" r="7" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <circle cx="-12" cy="-12" r="7" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <circle cx="12" cy="-12" r="7" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <circle cx="36" cy="-12" r="7" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <circle cx="-36" cy="12" r="7" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <circle cx="-12" cy="12" r="7" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <circle cx="12" cy="12" r="7" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <circle cx="36" cy="12" r="7" fill="#1E4E79" stroke="#111111" stroke-width="1"/>
          <text x="0" y="42" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">Figura 3 (8)</text>
        </g>
        <text x="140" y="54" font-family="IBM Plex Sans, sans-serif" font-size="14" fill="#6B7280" text-anchor="middle">→</text>
        <text x="296" y="54" font-family="IBM Plex Sans, sans-serif" font-size="14" fill="#6B7280" text-anchor="middle">→</text>
      </svg>`,
      options: [
        { id: 'A', text: '$2n$' },
        { id: 'B', text: '$n^2$' },
        { id: 'C', text: '$2^n$' },
        { id: 'D', text: '$n + 2$' }
      ],
      correct: 'C',
      hint: 'Verifica qué fórmula entrega simultáneamente $2$ para $n=1$, $4$ para $n=2$ y $8$ para $n=3$.',
      answer: 'C) $2^n$',
      steps: [
        '**Paso 1: Contar los círculos en cada figura dada.**\n• **Figura $1$:** $2$ círculos.\n• **Figura $2$:** $4$ círculos.\n• **Figura $3$:** $8$ círculos.',
        '**Paso 2: Reconocer la ley de formación multiplicativa.**\nCada figura se obtiene **multiplicando por $2$** la cantidad de la anterior:\n$$2 = 2^1, \\qquad 4 = 2^2, \\qquad 8 = 2^3$$',
        '**Paso 3: Generalizar para la Figura $n$.**\nLa cantidad de círculos de la Figura $n$ es **$2^n$** (Alternativa C).'
      ],
      demreTip: '**Estrategia DEMRE:** En secuencias visuales, comprueba tu fórmula en **los tres** términos ($n=1, 2, 3$); muchas fórmulas erróneas coinciden en el primero y fallan recién en el tercero.\n\n**Análisis de distractores:**\n• **Opción A ($2n$):** Funciona en $n=1$ ($2$) y $n=2$ ($4$), pero falla en $n=3$ ($6 \\neq 8$).\n• **Opción B ($n^2$):** Falla ya en $n=1$ ($1 \\neq 2$) y en $n=3$ ($9 \\neq 8$).\n• **Opción D ($n + 2$):** Entrega $3, 4, 5$, que crece linealmente de $1$ en $1$.'
    },
    {
      id: 'g-4-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Modelar',
      statement: 'Una hoja de papel de espesor **$0{,}1\\text{ mm}$** se dobla sucesivamente por la mitad, duplicando cada vez el número de capas (como se ilustra en la figura). ¿Cuál expresión representa el **espesor total** en milímetros después de realizar **$n$ dobleces**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 220 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Doblado sucesivo de una hoja de papel">
        <rect x="0" y="0" width="220" height="132" fill="#FFFFFF"/>
        <!-- 0 dobleces: 1 capa -->
        <rect x="16" y="88" width="42" height="5" fill="#1E4E79" stroke="#111111" stroke-width="0.9"/>
        <text x="37" y="108" font-family="IBM Plex Sans, sans-serif" font-size="8" fill="#111111" text-anchor="middle">0 dobleces</text>
        <text x="37" y="120" font-family="IBM Plex Sans, sans-serif" font-size="7.6" fill="#4B5563" text-anchor="middle">(1 capa)</text>
        <!-- 1 doblez: 2 capas -->
        <rect x="68" y="82" width="42" height="5" fill="#1E4E79" stroke="#111111" stroke-width="0.9"/>
        <rect x="68" y="88" width="42" height="5" fill="#1E4E79" stroke="#111111" stroke-width="0.9"/>
        <text x="89" y="108" font-family="IBM Plex Sans, sans-serif" font-size="8" fill="#111111" text-anchor="middle">1 doblez</text>
        <text x="89" y="120" font-family="IBM Plex Sans, sans-serif" font-size="7.6" fill="#4B5563" text-anchor="middle">(2 capas)</text>
        <!-- 2 dobleces: 4 capas -->
        <rect x="120" y="70" width="42" height="5" fill="#1E4E79" stroke="#111111" stroke-width="0.8"/>
        <rect x="120" y="76" width="42" height="5" fill="#1E4E79" stroke="#111111" stroke-width="0.8"/>
        <rect x="120" y="82" width="42" height="5" fill="#1E4E79" stroke="#111111" stroke-width="0.8"/>
        <rect x="120" y="88" width="42" height="5" fill="#1E4E79" stroke="#111111" stroke-width="0.8"/>
        <text x="141" y="108" font-family="IBM Plex Sans, sans-serif" font-size="8" fill="#111111" text-anchor="middle">2 dobleces</text>
        <text x="141" y="120" font-family="IBM Plex Sans, sans-serif" font-size="7.6" fill="#4B5563" text-anchor="middle">(4 capas)</text>
        <!-- 3 dobleces: 8 capas -->
        <rect x="172" y="46" width="38" height="4.5" fill="#1B6B4A" stroke="#111111" stroke-width="0.6"/>
        <rect x="172" y="52" width="38" height="4.5" fill="#1B6B4A" stroke="#111111" stroke-width="0.6"/>
        <rect x="172" y="58" width="38" height="4.5" fill="#1B6B4A" stroke="#111111" stroke-width="0.6"/>
        <rect x="172" y="64" width="38" height="4.5" fill="#1B6B4A" stroke="#111111" stroke-width="0.6"/>
        <rect x="172" y="70" width="38" height="4.5" fill="#1B6B4A" stroke="#111111" stroke-width="0.6"/>
        <rect x="172" y="76" width="38" height="4.5" fill="#1B6B4A" stroke="#111111" stroke-width="0.6"/>
        <rect x="172" y="82" width="38" height="4.5" fill="#1B6B4A" stroke="#111111" stroke-width="0.6"/>
        <rect x="172" y="88" width="38" height="4.5" fill="#1B6B4A" stroke="#111111" stroke-width="0.6"/>
        <text x="191" y="108" font-family="IBM Plex Sans, sans-serif" font-size="8" fill="#111111" text-anchor="middle">3 dobleces</text>
        <text x="191" y="120" font-family="IBM Plex Sans, sans-serif" font-size="7.6" fill="#4B5563" text-anchor="middle">(8 capas)</text>
        <text x="110" y="20" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#111111" text-anchor="middle">Espesor inicial = 0,1 mm</text>
      </svg>`,
      options: [
        { id: 'A', text: '$0{,}1 + 2^n$' },
        { id: 'B', text: '$0{,}1 \\cdot 2^n$' },
        { id: 'C', text: '$(0{,}1 \\cdot 2)^n$' },
        { id: 'D', text: '$0{,}1 \\cdot 2n$' }
      ],
      correct: 'B',
      hint: 'Para $n = 0$ el espesor debe ser $0{,}1\\text{ mm}$; para $n = 3$ debe ser $0{,}1 \\cdot 8 = 0{,}8\\text{ mm}$.',
      answer: 'B) $0{,}1 \\cdot 2^n$',
      steps: [
        '**Paso 1: Contar la cantidad de capas según el número de dobleces $n$.**\n• $n = 0$: $1 = 2^0$ capa.\n• $n = 1$: $2 = 2^1$ capas.\n• $n = 2$: $4 = 2^2$ capas.\n• $n = 3$: $8 = 2^3$ capas.',
        '**Paso 2: Multiplicar por el espesor inicial de cada capa ($0{,}1\\text{ mm}$).**\n$$E(n) = 0{,}1 \\cdot 2^n\\text{ mm}$$',
        '**Paso 3: Comprobar con $n = 0$ y $n = 3$.**\n$E(0) = 0{,}1 \\cdot 1 = 0{,}1\\text{ mm}$ y $E(3) = 0{,}1 \\cdot 8 = 0{,}8\\text{ mm}$. Correcta: **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Evalúa siempre $n = 0$ (condición inicial): la fórmula correcta debe devolver exactamente el espesor de la hoja sin doblar ($0{,}1\\text{ mm}$).\n\n**Análisis de distractores:**\n• **Opción A ($0{,}1 + 2^n$):** Para $n = 0$ da $1{,}1\\text{ mm}$ (suma el espesor al número de capas).\n• **Opción C ($(0{,}1 \\cdot 2)^n$):** Para $n = 2$ da $0{,}04\\text{ mm}$ (¡el papel se haría más delgado al doblarlo!).\n• **Opción D ($0{,}1 \\cdot 2n$):** Para $n = 0$ da $0\\text{ mm}$ y asume crecimiento lineal.'
    },
    {
      id: 'g-4-3',
      num: 3,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En la tabla se registran los diámetros aproximados de tres objetos microscópicos expresados en notación científica:\n\n| Objeto | Diámetro aproximado |\n|:---|:---:|\n| Virus de la gripe | $1{,}2 \\cdot 10^{-7}\\text{ m}$ |\n| Glóbulo rojo | $7{,}5 \\cdot 10^{-6}\\text{ m}$ |\n| Cabello humano | $6{,}0 \\cdot 10^{-5}\\text{ m}$ |\n\n¿Cuántas veces mayor es el diámetro de un **cabello humano** que el de un **virus de la gripe**?',
      options: [
        { id: 'A', text: '$5 \\cdot 10^1$' },
        { id: 'B', text: '$5 \\cdot 10^{-2}$' },
        { id: 'C', text: '$5 \\cdot 10^2$' },
        { id: 'D', text: '$5 \\cdot 10^{12}$' }
      ],
      correct: 'C',
      hint: 'Divide $6{,}0 \\cdot 10^{-5}$ por $1{,}2 \\cdot 10^{-7}$ restando cuidadosamente los exponentes negativos.',
      answer: 'C) $5 \\cdot 10^2$ ($500$ veces)',
      steps: [
        '**Paso 1: Plantear el cociente «diámetro mayor dividido por diámetro menor».**\n$$\\dfrac{6{,}0 \\cdot 10^{-5}}{1{,}2 \\cdot 10^{-7}}$$',
        '**Paso 2: Separar los coeficientes numéricos de las potencias de base $10$.**\n$$\\dfrac{6{,}0}{1{,}2} = 5, \\qquad \\dfrac{10^{-5}}{10^{-7}} = 10^{-5 - (-7)} = 10^{-5 + 7} = 10^2$$',
        '**Paso 3: Combinar ambos resultados.**\n$$5 \\cdot 10^2 = 500\\text{ veces}$$\nCorrecta: **Alternativa C**.'
      ],
      demreTip: '**Estrategia DEMRE:** En «¿cuántas veces mayor?», divide el grande por el pequeño y cuida el **doble negativo** al restar exponentes negativos ($-5 - (-7) = +2$).\n\n**Análisis de distractores:**\n• **Opción A ($5 \\cdot 10^1$):** Error aritmético al restar los exponentes ($7 - 5 = 2$, no $1$).\n• **Opción B ($5 \\cdot 10^{-2}$):** Divide en orden invertido o escribe $-7 + 5 = -2$ (un cabello no puede ser menor que un virus).\n• **Opción D ($5 \\cdot 10^{12}$):** Suma las magnitudes de los exponentes ($5 + 7 = 12$) en lugar de restarlas.'
    },
    {
      id: 'g-4-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para simplificar la expresión $\\dfrac{(8 \\cdot 27)^2}{6^4}$ usando potencias de bases primas, un estudiante ejecuta los siguientes pasos, cometiéndose un error:\n• **Paso 1:** descompone las bases en factores primos, obteniendo $\\dfrac{(2^3 \\cdot 3^3)^2}{(2 \\cdot 3)^4}$.\n• **Paso 2:** aplica potencia de un producto y potencia de una potencia, obteniendo $\\dfrac{2^5 \\cdot 3^5}{2^4 \\cdot 3^4}$.\n• **Paso 3:** divide potencias de igual base restando exponentes, obteniendo $2^{5-4} \\cdot 3^{5-4} = 2^1 \\cdot 3^1$.\n• **Paso 4:** calcula el producto final, obteniendo $6$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'B',
      hint: 'En potencia de una potencia $(a^m)^n$, los exponentes se **multiplican**, no se suman.',
      answer: 'B) En el Paso 2',
      steps: [
        '**Paso 1: Auditar el Paso 1.**\nDescomposición prima: $8 = 2^3$, $27 = 3^3$ y $6 = 2 \\cdot 3$. Sustituir en $\\frac{(2^3 \\cdot 3^3)^2}{(2 \\cdot 3)^4}$ es **correcto**.',
        '**Paso 2: Auditar el Paso 2 (aquí está el primer error).**\nAl aplicar la propiedad de **potencia de una potencia** $(a^m)^n = a^{m \\cdot n}$, los exponentes se **multiplican**, jamás se suman:\n$$(2^3)^2 \\cdot (3^3)^2 = 2^{3 \\cdot 2} \\cdot 3^{3 \\cdot 2} = 2^6 \\cdot 3^6 \\quad (\\text{no } 2^5 \\cdot 3^5)$$\nEl primer error ocurrió **en el Paso 2** (Alternativa B).',
        '**Paso 3: Verificar el resultado verdadero.**\n$$\\dfrac{2^6 \\cdot 3^6}{2^4 \\cdot 3^4} = 2^{6-4} \\cdot 3^{6-4} = 2^2 \\cdot 3^2 = 4 \\cdot 9 = 36$$'
      ],
      demreTip: '**Estrategia DEMRE:** Distingue las dos reglas hermanas: al **multiplicar** bases iguales *sumas* exponentes ($2^3 \\cdot 2^2 = 2^5$); al **elevar** una potencia a otra *multiplicas* exponentes ($(2^3)^2 = 2^6$).\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Las factorizaciones $8 = 2^3$, $27 = 3^3$ y $6 = 2 \\cdot 3$ son exactas.\n• **Opción C (Paso 3):** Restar exponentes al dividir potencias de igual base ($5 - 4 = 1$) es correcto.\n• **Opción D (Paso 4):** Evaluar $2^1 \\cdot 3^1 = 6$ es coherente con el error heredado del Paso 2.'
    },
    {
      id: 'g-4-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'Un cultivo bacteriano en laboratorio crece según el patrón mostrado en el gráfico para las primeras $3$ horas. Si la tasa de multiplicación se mantiene constante, ¿cuántas bacterias habrá exactamente al cumplirse **$5$ horas**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Crecimiento exponencial de bacterias en horas">
        <rect x="0" y="0" width="470" height="165" fill="#FFFFFF"/>
        <g stroke="#E5E7EB" stroke-width="0.9">
          <line x1="68" y1="106" x2="425" y2="106"/><line x1="68" y1="74" x2="425" y2="74"/><line x1="68" y1="42" x2="425" y2="42"/>
        </g>
        <line x1="68" y1="138" x2="430" y2="138" stroke="#111111" stroke-width="1.3"/>
        <line x1="68" y1="22" x2="68" y2="138" stroke="#111111" stroke-width="1.3"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#111111" text-anchor="end">
          <text x="61" y="141">0</text><text x="61" y="109">500</text>
          <text x="61" y="77">1.000</text><text x="61" y="45">1.500</text>
        </g>
        <text x="16" y="80" font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#111111" transform="rotate(-90 16 80)" text-anchor="middle">Bacterias</text>
        <!-- Escala: 96 px = 1500 -> 0.064 px/bact -->
        <!-- t=0: 50 -> y=134.8; t=1: 150 -> y=128.4; t=2: 450 -> y=109.2; t=3: 1350 -> y=51.6 -->
        <polyline points="112,135 204,128 296,109 388,52" fill="none" stroke="#1E4E79" stroke-width="1.8" stroke-dasharray="4,3"/>
        <g fill="#1E4E79" stroke="#FFFFFF" stroke-width="1.1">
          <circle cx="112" cy="135" r="4.2"/><circle cx="204" cy="128" r="4.2"/>
          <circle cx="296" cy="109" r="4.2"/><circle cx="388" cy="52" r="4.2"/>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="112" y="126">50</text><text x="204" y="119">150</text>
          <text x="296" y="100">450</text><text x="388" y="43">1.350</text>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#111111" text-anchor="middle">
          <text x="112" y="154">t = 0 h</text><text x="204" y="154">t = 1 h</text>
          <text x="296" y="154">t = 2 h</text><text x="388" y="154">t = 3 h</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$2.700$' },
        { id: 'B', text: '$4.050$' },
        { id: 'C', text: '$8.100$' },
        { id: 'D', text: '$12.150$' }
      ],
      correct: 'D',
      hint: 'Observa por qué número constante se multiplica la población cada hora.',
      answer: 'D) $12.150$ bacterias',
      steps: [
        '**Paso 1: Leer los datos del gráfico e identificar el factor por hora.**\n• $t = 0$: $50$\n• $t = 1$: $150$ ($150 / 50 = 3$)\n• $t = 2$: $450$ ($450 / 150 = 3$)\n• $t = 3$: $1.350$ ($1.350 / 450 = 3$)\nLa población se **triplica** cada hora.',
        '**Paso 2: Escribir el modelo exponencial.**\n$$P(t) = 50 \\cdot 3^t$$',
        '**Paso 3: Evaluar en $t = 5$ horas.**\n$$P(5) = 50 \\cdot 3^5 = 50 \\cdot 243 = 12.150\\text{ bacterias}$$\nCorrecta: **Alternativa D**.'
      ],
      demreTip: '**Estrategia DEMRE:** Conviene continuar la secuencia multiplicando paso a paso desde el último punto del gráfico: $t=3 \\to 1.350$, $t=4 \\to 4.050$, $t=5 \\to 12.150$.\n\n**Análisis de distractores:**\n• **Opción A ($2.700$):** Duplica $1.350$ una sola vez ($1.350 \\cdot 2$).\n• **Opción B ($4.050$):** Corresponde a **$t = 4$ horas**, no a $t = 5$ horas.\n• **Opción C ($8.100$):** Duplica $4.050$ en lugar de triplicarlo.'
    },
    {
      id: 'g-4-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'Un centro de datos cuenta con $4$ gabinetes (*racks*). En cada gabinete hay $8$ servidores y cada servidor dispone de $2^{10}\\text{ GB}$ de memoria. ¿Cuál es la capacidad total de memoria del centro de datos expresada como potencia de base $2$?',
      options: [
        { id: 'A', text: '$2^{12}\\text{ GB}$' },
        { id: 'B', text: '$2^{14}\\text{ GB}$' },
        { id: 'C', text: '$2^{15}\\text{ GB}$' },
        { id: 'D', text: '$2^{60}\\text{ GB}$' }
      ],
      correct: 'C',
      hint: 'Expresa $4$ y $8$ como potencias de base $2$ y suma los exponentes.',
      answer: 'C) $2^{15}\\text{ GB}$',
      steps: [
        '**Paso 1: Expresar la capacidad total como producto de los tres niveles.**\n$$C_{\\text{total}} = 4 \\cdot 8 \\cdot 2^{10}\\text{ GB}$$',
        '**Paso 2: Convertir cada factor entero a potencia de base $2$.**\n$$4 = 2^2, \\qquad 8 = 2^3$$',
        '**Paso 3: Aplicar la multiplicación de potencias de igual base.**\n$$C_{\\text{total}} = 2^2 \\cdot 2^3 \\cdot 2^{10} = 2^{2 + 3 + 10} = 2^{15}\\text{ GB}$$\nCorrecta: **Alternativa C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando la respuesta se pide en «potencia de base $2$», convierte de inmediato todos los factores ($4, 8, 16, 32$) a $2^k$ y suma los exponentes.\n\n**Análisis de distractores:**\n• **Opción A ($2^{12}$):** Solo incorpora un factor de $4$ ($2^2 \\cdot 2^{10}$), omitiendo los $8$ servidores por gabinete.\n• **Opción B ($2^{14}$):** Confunde $8 = 2^2$ o $4 \\cdot 8 = 16 = 2^4$.\n• **Opción D ($2^{60}$):** **Multiplica** los exponentes ($2 \\cdot 3 \\cdot 10 = 60$) en vez de sumarlos.'
    },
    {
      id: 'g-4-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'Cada día a la misma hora se aplica un tratamiento a un cultivo celular que actúa durante $24$ horas, tal como muestra el esquema. En las primeras $8$ horas queda la **mitad** de las células iniciales y en las siguientes $16$ horas quedan las **dos terceras partes** de las que quedaban. Si inicialmente había $Q$ células, ¿cuál expresión representa la cantidad de células que habrá al cabo de $t$ días?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 92" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de tratamiento celular en dos fases durante 24 horas">
        <rect x="0" y="0" width="470" height="92" fill="#FFFFFF"/>
        <line x1="36" y1="48" x2="434" y2="48" stroke="#111111" stroke-width="1.6"/>
        <rect x="36" y="34" width="132" height="28" fill="#E8F1F8" stroke="#1E4E79" stroke-width="1.1"/>
        <rect x="168" y="34" width="266" height="28" fill="#E6F4EE" stroke="#1B6B4A" stroke-width="1.1"/>
        <circle cx="36" cy="48" r="4.5" fill="#111111"/>
        <circle cx="168" cy="48" r="4.5" fill="#1E4E79"/>
        <circle cx="434" cy="48" r="4.5" fill="#1B6B4A"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" text-anchor="middle">
          <text x="102" y="51" fill="#1E4E79">Fase 1: primeras 8 h</text>
          <text x="301" y="51" fill="#1B6B4A">Fase 2: siguientes 16 h</text>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="8.4" fill="#111111" text-anchor="middle">
          <text x="36" y="24" font-weight="700">0 h</text>
          <text x="168" y="24" font-weight="700">8 h</text>
          <text x="434" y="24" font-weight="700">24 h (1 día)</text>
          <text x="36" y="78" font-weight="700">Q</text>
          <text x="168" y="78" fill="#1E4E79" font-weight="700">queda ½ · Q</text>
          <text x="406" y="78" fill="#1B6B4A" font-weight="700">queda ⅔ de lo restante</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$\\left(\\dfrac{1}{3}\\right)^t \\cdot Q$' },
        { id: 'B', text: '$\\left(\\dfrac{1}{6}\\right)^t \\cdot Q$' },
        { id: 'C', text: '$\\left(\\dfrac{2}{3}\\right)^t \\cdot Q$' },
        { id: 'D', text: '$\\left(\\dfrac{7}{6}\\right)^t \\cdot Q$' }
      ],
      correct: 'A',
      hint: 'Calcula primero la fracción total que sobrevive en un solo día ($\\frac{1}{2} \\cdot \\frac{2}{3}$).',
      answer: 'A) $\\left(\\dfrac{1}{3}\\right)^t \\cdot Q$',
      steps: [
        '**Paso 1: Calcular la fracción de células que sobrevive en la Fase 1 ($8$ h).**\n$$Q_1 = \\frac{1}{2} \\cdot Q$$',
        '**Paso 2: Aplicar la Fase 2 ($16$ h) sobre lo que quedaba.**\nEn las siguientes $16$ horas permanecen las dos terceras partes de $Q_1$:\n$$Q_{\\text{1 día}} = \\frac{2}{3} \\cdot Q_1 = \\frac{2}{3} \\cdot \\frac{1}{2} \\cdot Q = \\frac{1}{3} \\cdot Q$$',
        '**Paso 3: Iterar el factor diario durante $t$ días.**\nCada $24$ horas la cantidad se multiplica por $\\frac{1}{3}$, por lo que tras $t$ días:\n$$Q(t) = \\left(\\dfrac{1}{3}\\right)^t \\cdot Q$$\nCorrecta: **Alternativa A**.'
      ],
      demreTip: '**Estrategia DEMRE:** En tratamientos por fases, determina primero el **factor multiplicativo de un ciclo completo** ($24$ h) y recién ahí elévalo a $t$.\n\n**Análisis de distractores:**\n• **Opción B ($(\\frac{1}{6})^t \\cdot Q$):** Multiplica $\\frac{1}{2} \\cdot \\frac{1}{3} = \\frac{1}{6}$ (confunde «quedan $\\frac{2}{3}$» con «se eliminan $\\frac{2}{3}$»).\n• **Opción C ($(\\frac{2}{3})^t \\cdot Q$):** Ignora la reducción a la mitad de la primera fase.\n• **Opción D ($(\\frac{7}{6})^t \\cdot Q$):** Suma $\\frac{1}{2} + \\frac{2}{3} = \\frac{7}{6}$, que haría *crecer* las células en vez de disminuirlas.'
    },
    {
      id: 'g-4-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Argumentar',
      statement: 'Una población crece según el modelo $F = P(1 + r)^t$. Para calcular $F$ cuando $P = 100$, $r = 0{,}2$ y $t = 2$, se realizan los siguientes pasos, cometiéndose un error:\n• **Paso 1:** sustituye los valores: $F = 100(1 + 0{,}2)^2$.\n• **Paso 2:** suma dentro del paréntesis: $F = 100(1{,}2)^2$.\n• **Paso 3:** multiplica antes de elevar: $F = (120)^2$.\n• **Paso 4:** calcula el cuadrado: $F = 14.400$.\n\n¿En qué paso se cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'C',
      hint: 'El exponente $2$ afecta únicamente al paréntesis $(1{,}2)$, nunca al coeficiente $100$.',
      answer: 'C) En el Paso 3',
      steps: [
        '**Paso 1: Auditar los Pasos 1 y 2.**\nSustituir $P = 100$, $r = 0{,}2$, $t = 2$ da $100(1 + 0{,}2)^2 = 100(1{,}2)^2$. **Pasos 1 y 2 son correctos.**',
        '**Paso 2: Auditar el Paso 3 (aquí está el primer error).**\nLa jerarquía de operaciones exige calcular la **potencia antes que la multiplicación**:\n$$100 \\cdot (1{,}2)^2 = 100 \\cdot 1{,}44 = 144 \\quad (\\text{no } (100 \\cdot 1{,}2)^2 = 120^2)$$\nEl primer error se cometió **en el Paso 3** (Alternativa C).',
        '**Paso 3: Verificar el sentido numérico.**\nUna población de $100$ creciendo un $20\\%$ por hora durante $2$ horas no puede saltar a $14.400$; el valor real es $144$.'
      ],
      demreTip: '**Estrategia DEMRE:** Un exponente solo afecta a la base inmediatamente a su izquierda (el paréntesis). Jamás «metas» un coeficiente multiplicativo dentro de una potencia sin elevarlo.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** La sustitución de $P$, $r$ y $t$ es exacta.\n• **Opción B (Paso 2):** Resolver $1 + 0{,}2 = 1{,}2$ dentro del paréntesis es correcto.\n• **Opción D (Paso 4):** Dado el Paso 3 erróneo, $120^2 = 14.400$ sí está bien calculado; el error nació en el Paso 3.'
    },
    {
      id: 'g-4-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'En la figura se representan dos cubos: uno grande de arista **$3^2\\text{ cm}$** y otro pequeño de arista **$3^{-1}\\text{ cm}$**. ¿Cuántos cubos pequeños caben **exactamente** dentro del volumen del cubo grande?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 220 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dos cubos de aristas 3^2 cm y 3^-1 cm">
        <rect x="0" y="0" width="220" height="148" fill="#FFFFFF"/>
        <!-- Cubo grande -->
        <polygon points="24,52 94,52 94,122 24,122" fill="#E8F1F8" stroke="#111111" stroke-width="1.3"/>
        <polygon points="24,52 48,32 118,32 94,52" fill="#F3F4F6" stroke="#111111" stroke-width="1.3"/>
        <polygon points="94,52 118,32 118,102 94,122" fill="#CBD5E1" stroke="#111111" stroke-width="1.3"/>
        <text x="59" y="138" font-family="IBM Plex Sans, sans-serif" font-size="9.2" font-weight="700" fill="#111111" text-anchor="middle">arista = 3² cm</text>
        <!-- Cubo pequeño -->
        <polygon points="154,96 180,96 180,122 154,122" fill="#E6F4EE" stroke="#111111" stroke-width="1.2"/>
        <polygon points="154,96 164,87 190,87 180,96" fill="#F3F4F6" stroke="#111111" stroke-width="1.2"/>
        <polygon points="180,96 190,87 190,113 180,122" fill="#A7D7C5" stroke="#111111" stroke-width="1.2"/>
        <text x="172" y="138" font-family="IBM Plex Sans, sans-serif" font-size="9.2" font-weight="700" fill="#1B6B4A" text-anchor="middle">arista = 3⁻¹ cm</text>
      </svg>`,
      options: [
        { id: 'A', text: '$3^3$' },
        { id: 'B', text: '$3^6$' },
        { id: 'C', text: '$3^7$' },
        { id: 'D', text: '$3^9$' }
      ],
      correct: 'D',
      hint: 'Calcula el volumen de cada cubo ($V = \\text{arista}^3$) y divide el volumen mayor por el menor.',
      answer: 'D) $3^9$',
      steps: [
        '**Paso 1: Calcular el volumen de cada cubo con $V = (\\text{arista})^3$.**\n• Cubo grande: $V_G = (3^2)^3 = 3^{2 \\cdot 3} = 3^6\\text{ cm}^3$.\n• Cubo pequeño: $V_P = (3^{-1})^3 = 3^{-1 \\cdot 3} = 3^{-3}\\text{ cm}^3$.',
        '**Paso 2: Dividir el volumen mayor por el volumen menor.**\n$$N = \\dfrac{3^6}{3^{-3}} = 3^{6 - (-3)} = 3^{6 + 3} = 3^9$$',
        '**Paso 3: Verificar por arista.**\nA lo largo de cada arista caben $3^2 : 3^{-1} = 3^3 = 27$ cubitos; en 3D caben $(3^3)^3 = 3^9$ ($19.683$ cubos). Correcta: **Alternativa D**.'
      ],
      demreTip: '**Estrategia DEMRE:** En división de potencias con exponente negativo en el denominador, recuerda que subirlo cambia el signo ($\\frac{1}{3^{-3}} = 3^3$).\n\n**Análisis de distractores:**\n• **Opción A ($3^3$):** Calcula solo cuántos cubitos caben en **una arista** ($3^2 / 3^{-1} = 3^3$), olvidando elevar al cubo para el volumen.\n• **Opción B ($3^6$):** Corresponde únicamente al volumen del cubo grande ($3^6\\text{ cm}^3$) sin dividir por $V_P$.\n• **Opción C ($3^7$):** Suma incorrectamente $6 + 1$ en lugar de restar $-3$.'
    },
    {
      id: 'g-4-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Sea $a$ un número real distinto de cero y sea $n$ un entero positivo. ¿Cuál de las siguientes igualdades o desigualdades es **SIEMPRE** verdadera?',
      options: [
        { id: 'A', text: '$(-a)^{2n} = -a^{2n}$' },
        { id: 'B', text: '$(-a)^{2n+1} = -a^{2n+1}$' },
        { id: 'C', text: '$a^{-n} < 0$' },
        { id: 'D', text: '$(a + 1)^2 = a^2 + 1$' }
      ],
      correct: 'B',
      hint: 'Recuerda que $2n$ es siempre par y $2n + 1$ es siempre impar; prueba además con un valor positivo y otro negativo de $a$.',
      answer: 'B) $(-a)^{2n+1} = -a^{2n+1}$',
      steps: [
        '**Paso 1: Recordar la paridad de $2n$ (siempre par) y $2n + 1$ (siempre impar).**\nEscribimos $(-a)^k = (-1)^k \\cdot a^k$ para analizar el signo con total generalidad.',
        '**Paso 2: Evaluar cada opción para cualquier $a \\neq 0$ y $n \\in \\mathbb{Z}^+$.**\n• **Opción A:** $(-a)^{2n} = (+1)a^{2n} = a^{2n} \\neq -a^{2n}$ (**falsa**; ej. $a=2, n=1 \\implies 4 \\neq -4$).\n• **Opción B:** $(-a)^{2n+1} = (-1)a^{2n+1} = -a^{2n+1}$ (**verdadera siempre**; incluso si $a < 0$: con $a=-2, n=1$, $(2)^3 = 8$ y $-((-2)^3) = 8$).\n• **Opción C:** $a^{-n} < 0$ es **falsa** (ej. $2^{-1} = \\frac{1}{2} > 0$).\n• **Opción D:** $(a+1)^2 = a^2 + 2a + 1 \\neq a^2 + 1$ (**falsa**; ej. $a=1 \\implies 4 \\neq 2$).',
        '**Paso 3: Concluir.**\nLa única identidad siempre verdadera es la **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** En identidades con base $a$ real, prueba siempre un valor positivo ($a = 2$) **y** uno negativo ($a = -2$) junto con $n = 1$.\n\n**Análisis de distractores:**\n• **Opción A:** Confunde $(-a)^{\\text{par}}$ con $-a^{\\text{par}}$ (tienen signos opuestos).\n• **Opción C:** Cree que un exponente negativo produce un número negativo.\n• **Opción D:** Comete el error clásico de distribuir el cuadrado en una suma (omite el término central $2a$).'
    },
    {
      id: 'g-4-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: '¿Cuál es el valor numérico de la expresión $\\dfrac{3^{n+2} - 3^n}{2^3 \\cdot 3^{n-1}}$, para cualquier número entero $n$?',
      options: [
        { id: 'A', text: '$\\frac{1}{3}$' },
        { id: 'B', text: '$3$' },
        { id: 'C', text: '$6$' },
        { id: 'D', text: '$9$' }
      ],
      correct: 'B',
      hint: 'Factoriza el numerador por la potencia común $3^n$.',
      answer: 'B) $3$',
      steps: [
        '**Paso 1: Factorizar el numerador por la potencia de menor exponente ($3^n$).**\n$$3^{n+2} - 3^n = 3^n \\cdot 3^2 - 3^n \\cdot 1 = 3^n(9 - 1) = 8 \\cdot 3^n = 2^3 \\cdot 3^n$$',
        '**Paso 2: Sustituir en la fracción y cancelar el factor $2^3$.**\n$$\\dfrac{2^3 \\cdot 3^n}{2^3 \\cdot 3^{n-1}} = \\dfrac{3^n}{3^{n-1}} = 3^{n - (n - 1)} = 3^1 = 3$$',
        '**Paso 3: Verificar reemplazando un valor sencillo ($n = 1$).**\n$$\\dfrac{3^3 - 3^1}{2^3 \\cdot 3^0} = \\dfrac{27 - 3}{8 \\cdot 1} = \\dfrac{24}{8} = 3$$\nCorrecta: **Alternativa B**.'
      ],
      demreTip: '**Estrategia DEMRE:** Como la expresión vale lo mismo «para cualquier entero $n$», puedes elegir $n = 1$ (o $n = 0$) para comprobar tu resultado algebraico en 5 segundos.\n\n**Análisis de distractores:**\n• **Opción A ($\\frac{1}{3}$):** Resta los exponentes al revés ($(n-1) - n = -1$).\n• **Opción C ($6$):** Comete error al factorizar $3^2 - 1$ (como $2 \\cdot 3$ o confunde $8$ con $16$).\n• **Opción D ($9$):** Olvida simplificar o escribe $3^{n-(n-2)} = 3^2$.'
    },
    {
      id: 'g-4-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'Una sustancia radiactiva reduce su masa a la mitad en cada período de semidesintegración $T$, tal como se ilustra en el gráfico. Si en exactamente **$24$ días** la masa pasó de **$640\\text{ mg}$** a **$40\\text{ mg}$**, ¿cuál será la masa restante al cumplirse el **día $36$**?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de decaimiento por semividas">
        <rect x="0" y="0" width="470" height="162" fill="#FFFFFF"/>
        <g stroke="#E5E7EB" stroke-width="0.9">
          <line x1="60" y1="102" x2="430" y2="102"/><line x1="60" y1="68" x2="430" y2="68"/><line x1="60" y1="34" x2="430" y2="34"/>
        </g>
        <line x1="60" y1="136" x2="435" y2="136" stroke="#111111" stroke-width="1.3"/>
        <line x1="60" y1="22" x2="60" y2="136" stroke="#111111" stroke-width="1.3"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#111111" text-anchor="end">
          <text x="53" y="139">0</text><text x="53" y="105">213</text><text x="53" y="71">427</text><text x="53" y="37">640</text>
        </g>
        <text x="16" y="79" font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#111111" transform="rotate(-90 16 79)" text-anchor="middle">Masa (mg)</text>
        <!-- Escala: 102 px = 640 mg -->
        <rect x="86" y="34" width="40" height="102" fill="#1E4E79"/>
        <rect x="158" y="85" width="40" height="51" fill="#1E4E79" opacity="0.82"/>
        <rect x="230" y="110" width="40" height="26" fill="#1E4E79" opacity="0.65"/>
        <rect x="302" y="123" width="40" height="13" fill="#1E4E79" opacity="0.5"/>
        <rect x="374" y="129.6" width="40" height="6.4" fill="#A61C1C"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="8.5" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="106" y="28">640</text><text x="178" y="79">320</text>
          <text x="250" y="104">160</text><text x="322" y="117">80</text><text x="394" y="124" fill="#A61C1C">40</text>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="8.6" fill="#111111" text-anchor="middle">
          <text x="106" y="152">0</text><text x="178" y="152">1T</text>
          <text x="250" y="152">2T</text><text x="322" y="152">3T</text><text x="394" y="152">4T (24 d)</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$10\\text{ mg}$' },
        { id: 'B', text: '$15\\text{ mg}$' },
        { id: 'C', text: '$20\\text{ mg}$' },
        { id: 'D', text: '$5\\text{ mg}$' }
      ],
      correct: 'A',
      hint: 'Desde el gráfico deduce cuánto dura un período $T$ ($4T = 24$ días) y luego calcula cuántos períodos caben en $36$ días.',
      answer: 'A) $10\\text{ mg}$',
      steps: [
        '**Paso 1: Deducir la duración de un período $T$ desde el gráfico.**\nEn el gráfico, pasar de $640\\text{ mg}$ a $40\\text{ mg}$ toma **$4$ períodos** ($4T$). Como eso ocurre en exactamente $24$ días:\n$$4T = 24 \\implies T = \\dfrac{24}{4} = 6\\text{ días por período}$$',
        '**Paso 2: Determinar cuántos períodos caben en $36$ días.**\n$$k = \\dfrac{36}{6} = 6\\text{ períodos}$$',
        '**Paso 3: Calcular la masa restante en el día $36$.**\n$$M(36) = 640 \\cdot \\left(\\frac{1}{2}\\right)^6 = \\dfrac{640}{64} = 10\\text{ mg}$$\n(También desde el día $24$: faltan $12$ días $= 2$ mitades más: $40 \\to 20 \\to 10\\text{ mg}$.) Correcta: **Alternativa A**.'
      ],
      demreTip: '**Estrategia DEMRE:** No necesitas memorizar fórmulas complejas si identificas cuántas semividas faltan desde el último dato del gráfico ($24\\text{ d} \\to 36\\text{ d}$ son solo $2$ mitades más).\n\n**Análisis de distractores:**\n• **Opción B ($15\\text{ mg}$):** Corresponde a restar linealmente en lugar de dividir por $2$ en cada período.\n• **Opción C ($20\\text{ mg}$):** Corresponde al **día $30$** ($1$ período después del día $24$), no al día $36$.\n• **Opción D ($5\\text{ mg}$):** Corresponde al **día $42$** ($7$ períodos totales).'
    }
  ]
};

export default POTENCIAS_CHAPTER;
