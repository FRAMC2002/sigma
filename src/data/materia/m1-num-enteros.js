/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo I: Números
 * Capítulo 01: Números Enteros (ℤ)
 */

const RECTA_NUMERICA_ENTEROS_SVG = `
<svg viewBox="0 0 760 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Recta numérica de los números enteros con valor absoluto y números opuestos">
  <rect x="0" y="0" width="760" height="170" rx="12" fill="#FBF8F2" stroke="#DFD5C3" stroke-width="1.5"/>
  <!-- Título interno -->
  <text x="24" y="26" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">RECTA NUMÉRICA DE ℤ · ORDEN, OPUESTOS Y DISTANCIA AL CERO</text>

  <!-- Arcos de distancia |-4| = 4 y |+4| = 4 -->
  <path d="M 380 86 Q 260 36 140 86" fill="none" stroke="#7D2638" stroke-width="2" stroke-dasharray="5 4"/>
  <path d="M 380 86 Q 500 36 620 86" fill="none" stroke="#16382C" stroke-width="2" stroke-dasharray="5 4"/>
  <rect x="220" y="42" width="84" height="22" rx="11" fill="#F7E9EC" stroke="#7D2638" stroke-width="1"/>
  <text x="262" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#7D2638">|-4| = 4</text>
  <rect x="456" y="42" width="84" height="22" rx="11" fill="#E8F2EE" stroke="#16382C" stroke-width="1"/>
  <text x="498" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#16382C">|+4| = 4</text>

  <!-- Eje principal -->
  <line x1="40" y1="92" x2="720" y2="92" stroke="#1C1917" stroke-width="2.4"/>
  <polygon points="36,92 48,86 48,98" fill="#1C1917"/>
  <polygon points="724,92 712,86 712,98" fill="#1C1917"/>

  <!-- Marcas de -5 a +5 (espaciado 60px desde x=80 hasta x=680, centro x=380) -->
  <g font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" text-anchor="middle">
    <line x1="80" y1="84" x2="80" y2="100" stroke="#7D2638" stroke-width="2"/><text x="80" y="120" fill="#7D2638">-5</text>
    <line x1="140" y1="82" x2="140" y2="102" stroke="#7D2638" stroke-width="2.5"/><circle cx="140" cy="92" r="5" fill="#7D2638"/><text x="140" y="120" fill="#7D2638">-4</text>
    <line x1="200" y1="84" x2="200" y2="100" stroke="#7D2638" stroke-width="2"/><text x="200" y="120" fill="#7D2638">-3</text>
    <line x1="260" y1="84" x2="260" y2="100" stroke="#7D2638" stroke-width="2"/><text x="260" y="120" fill="#7D2638">-2</text>
    <line x1="320" y1="84" x2="320" y2="100" stroke="#7D2638" stroke-width="2"/><text x="320" y="120" fill="#7D2638">-1</text>
    <line x1="380" y1="78" x2="380" y2="106" stroke="#A67C37" stroke-width="3"/><circle cx="380" cy="92" r="5.5" fill="#A67C37"/><text x="380" y="122" fill="#8C6528" font-size="14">0</text>
    <line x1="440" y1="84" x2="440" y2="100" stroke="#16382C" stroke-width="2"/><text x="440" y="120" fill="#16382C">+1</text>
    <line x1="500" y1="84" x2="500" y2="100" stroke="#16382C" stroke-width="2"/><text x="500" y="120" fill="#16382C">+2</text>
    <line x1="560" y1="84" x2="560" y2="100" stroke="#16382C" stroke-width="2"/><text x="560" y="120" fill="#16382C">+3</text>
    <line x1="620" y1="82" x2="620" y2="102" stroke="#16382C" stroke-width="2.5"/><circle cx="620" cy="92" r="5" fill="#16382C"/><text x="620" y="120" fill="#16382C">+4</text>
    <line x1="680" y1="84" x2="680" y2="100" stroke="#16382C" stroke-width="2"/><text x="680" y="120" fill="#16382C">+5</text>
  </g>

  <!-- Leyendas inferiores -->
  <text x="190" y="148" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="600" fill="#7D2638">← Enteros negativos (ℤ⁻) · Menores</text>
  <text x="380" y="148" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#8C6528">Origen (neutro)</text>
  <text x="570" y="148" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="600" fill="#16382C">Enteros positivos (ℤ⁺ = ℕ) · Mayores →</text>
</svg>`;

const ENTEROS_CHAPTER = {
  id: 'm1-num-enteros',
  axisId: 'm1-numeros',
  chapterNum: '01',
  volumeTitle: 'Tomo I · Eje de Números',
  unit: 'Enteros y racionales',
  title: 'Números Enteros',
  symbol: 'ℤ',
  subtitle: 'Estructura, orden, valor absoluto, operatoria combinada, divisibilidad, MCM, MCD, paridad y modelamiento PAES.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '45–60 min',
  demreWeight: 'Base transversal (4–7 ítems directos + presente en todo M1)',
  symbology: [
    { symbol: '$\\mathbb{N}$', reading: 'Conjunto de los naturales', meaning: 'Números para contar: $\\{1, 2, 3, 4, \\dots\\}$.' },
    { symbol: '$\\mathbb{N}_0$', reading: 'Conjunto de los cardinales', meaning: 'Naturales más el cero: $\\{0, 1, 2, 3, \\dots\\}$.' },
    { symbol: '$\\mathbb{Z}$', reading: 'Conjunto de los enteros', meaning: 'Enteros negativos, cero y positivos: $\\{\\dots, -2, -1, 0, 1, 2, \\dots\\}$.' },
    { symbol: '$\\in \\; / \\; \\notin$', reading: 'Pertenece / no pertenece', meaning: 'Indica si un elemento forma parte de un conjunto. Ej.: $-3 \\in \\mathbb{Z}$.' },
    { symbol: '$\\subset$', reading: 'Subconjunto de', meaning: 'Un conjunto está contenido dentro de otro. Ej.: $\\mathbb{N} \\subset \\mathbb{Z}$.' },
    { symbol: '$< \\; / \\; >$', reading: 'Menor que / mayor que', meaning: 'Compara dos números en la recta numérica. Ej.: $-8 < -3$.' },
    { symbol: '$\\le \\; / \\; \\ge$', reading: 'Menor o igual / mayor o igual', meaning: 'Incluye también el caso de igualdad. Ej.: $|a| \\ge 0$.' },
    { symbol: '$\\neq$', reading: 'Distinto de', meaning: 'Señala que dos valores no son iguales. Ej.: $b \\neq 0$.' },
    { symbol: '$|a|$', reading: 'Valor absoluto de $a$', meaning: 'Distancia desde $a$ hasta el $0$ en la recta. Siempre $\\ge 0$. Ej.: $|-5|=5$.' },
    { symbol: '$\\cdot \\; / \\; :$', reading: 'Multiplicado por / dividido por', meaning: 'Notación oficial DEMRE para producto y división.' },
    { symbol: '$\\Rightarrow \\; / \\; \\iff$', reading: 'Implica / si y solo si', meaning: 'Conecta pasos lógicos o equivalencias exactas.' }
  ],
  objectives: [
    'Comprender la estructura de los conjuntos $\\mathbb{N}$, $\\mathbb{N}_0$ y $\\mathbb{Z}$, ordenando enteros positivos y negativos en la recta numérica.',
    'Aplicar con rigor el valor absoluto $|a|$, la noción de inverso aditivo y la distancia entre dos puntos $d(a,b)=|a-b|$.',
    'Ejecutar operatoria combinada con jerarquía **PAPOMUDAS**, paréntesis anidados y potencias con signo sin cometer errores clásicos.',
    'Dominar criterios de divisibilidad, factorización prima, **MCM** y **MCD** para resolver problemas de coincidencia y reparto óptimo.',
    'Utilizar paridad, sucesores/antecesores y división euclidiana para modelar situaciones contextualizadas tipo DEMRE.'
  ],
  sections: [
    {
      id: 'sec-1-1',
      num: '1.1',
      title: 'Conjuntos numéricos, recta entera y relación de orden',
      summary: 'Cómo nacen los números enteros, su ubicación geométrica y el criterio exacto para comparar dos enteros.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Para contar objetos bastan los **números naturales** $\\mathbb{N}=\\{1,2,3,4,\\dots\\}$. Al incorporar el cero obtenemos los **cardinales** $\\mathbb{N}_0=\\{0,1,2,3,\\dots\\}$. Sin embargo, en la vida real aparecen situaciones donde necesitamos representar deudas, temperaturas bajo cero, profundidades bajo el nivel del mar o variaciones negativas: ahí surgen los **números enteros** $\\mathbb{Z}$, cerrados bajo la adición, sustracción y multiplicación.'
        },
        {
          type: 'definition',
          label: 'Definición 1.1 · El conjunto de los números enteros',
          text: 'El conjunto de los números enteros se define como la unión de los enteros negativos, el cero y los enteros positivos:\n$$\\mathbb{Z} = \\{\\dots, -4, -3, -2, -1, 0, 1, 2, 3, 4, \\dots\\} = \\mathbb{Z}^- \\cup \\{0\\} \\cup \\mathbb{Z}^+$$\nEl **cero ($0$)** es el único entero que **no es positivo ni negativo**. Además, se cumple la inclusión estricta $\\mathbb{N} \\subset \\mathbb{N}_0 \\subset \\mathbb{Z}$.'
        },
        {
          type: 'svg',
          caption: 'Figura 1.1 — Representación de $\\mathbb{Z}$ en la recta numérica. Todo número ubicado a la derecha es estrictamente mayor que cualquiera ubicado a su izquierda.',
          markup: RECTA_NUMERICA_ENTEROS_SVG
        },
        {
          type: 'property',
          label: 'Orden, sucesor y antecesor en ℤ',
          text: 'Para todo entero $a \\in \\mathbb{Z}$:\n• El **sucesor** de $a$ es $a + 1$ (la unidad inmediatamente a la derecha). Ej.: el sucesor de $-7$ es $-6$.\n• El **antecesor** de $a$ es $a - 1$ (la unidad inmediatamente a la izquierda). Ej.: el antecesor de $-7$ es $-8$.\n• **Regla de oro del orden:** $a < b$ si y solo si $b - a > 0$ (es decir, $a$ está a la **izquierda** de $b$ en la recta). Entre dos **negativos**, es **mayor** el que está **más cerca del cero**: $-2 > -9$, aunque $2 < 9$.'
        },
        {
          type: 'table',
          caption: 'Tabla 1.1 — Comparación típica de enteros en contextos cotidianos PAES',
          headers: ['Contexto real', 'Expresión verbal', 'Representación en $\\mathbb{Z}$', 'Observación clave'],
          rows: [
            ['Temperatura', '$8^\\circ\\text{C}$ bajo cero vs $3^\\circ\\text{C}$ bajo cero', '$-8 < -3$', '$-3$ es más cálida (está más a la derecha)'],
            ['Altitud / nivel', '$120\\text{ m}$ bajo el nivel del mar', '$-120$', 'El nivel del mar corresponde a $0\\text{ m}$'],
            ['Saldo bancario', 'Deuda de \\$15.000 vs saldo de \\$2.000', '$-15.000 < 2.000$', 'La diferencia es $2.000 - (-15.000) = 17.000$'],
            ['Línea de tiempo', 'Año $45$ a. C. vs año $120$ d. C.', '$-45$ y $+120$', 'Entre ambos hay $120 - (-45) = 165$ unidades']
          ]
        }
      ]
    },
    {
      id: 'sec-1-2',
      num: '1.2',
      title: 'Valor absoluto, inverso aditivo y distancia en la recta',
      summary: 'Significado geométrico y algebraico de |a|, propiedades esenciales y resolución de distancias.',
      blocks: [
        {
          type: 'paragraph',
          text: 'El **valor absoluto** mide qué tan lejos está un número del origen ($0$) sin importar en qué dirección se encuentre. Como representa una **distancia**, jamás puede ser negativo. Su concepto es fundamental en el eje de Números y reaparece más adelante en ecuaciones, funciones y geometría analítica.'
        },
        {
          type: 'definition',
          label: 'Definición 1.2 · Valor absoluto e inverso aditivo',
          text: 'Para todo $a \\in \\mathbb{Z}$, el **valor absoluto** de $a$ se denota $|a|$ y se define por tramos como:\n$$|a| = \\begin{cases} a, & \\text{si } a \\ge 0 \\\\ -a, & \\text{si } a < 0 \\end{cases}$$\nObserva que si $a$ es negativo (por ejemplo $a = -5$), entonces $-a = -(-5) = +5 > 0$.\nEl **inverso aditivo (u opuesto)** de $a$ es $-a$, el único entero que cumple $a + (-a) = 0$.'
        },
        {
          type: 'property',
          label: 'Propiedades fundamentales del valor absoluto',
          text: 'Para cualesquiera $a, b \\in \\mathbb{Z}$:\n1. **No negatividad:** $|a| \\ge 0$, y $|a| = 0 \\iff a = 0$.\n2. **Simetría:** $|-a| = |a|$ (dos números opuestos tienen igual distancia al cero).\n3. **Multiplicatividad:** $|a \\cdot b| = |a| \\cdot |b|$ y $\\left|\\frac{a}{b}\\right| = \\frac{|a|}{|b|}$ (con $b \\neq 0$).\n4. **Distancia entre dos enteros:** la distancia entre $a$ y $b$ en la recta numérica es $d(a,b) = |b - a| = |a - b|$.\n5. **Desigualdad triangular:** $|a + b| \\le |a| + |b|$ (la igualdad ocurre cuando ambos tienen igual signo o alguno es cero).'
        },
        {
          type: 'formula',
          label: 'Fórmula clave · Variación vs distancia total',
          text: '$$\\text{Variación (con signo)} = V_{\\text{final}} - V_{\\text{inicial}} \\qquad | \\qquad \\text{Distancia (sin signo)} = |V_{\\text{final}} - V_{\\text{inicial}}|$$'
        },
        {
          type: 'strategy',
          label: 'Estrategia PAES · Lectura de |x| = k',
          text: 'Si $k > 0$, la igualdad $|x| = k$ siempre tiene **dos soluciones simétricas**: $x = k$ y $x = -k$. En particular, $|x - 3| = 5$ significa «números que están a distancia $5$ del $3$», es decir, $x = 3 + 5 = 8$ y $x = 3 - 5 = -2$. Si $k < 0$, la ecuación $|x| = k$ **no tiene solución**.'
        }
      ]
    },
    {
      id: 'sec-1-3',
      num: '1.3',
      title: 'Operatoria completa y propiedades estructurales en ℤ',
      summary: 'Adición, sustracción, multiplicación, división exacta, regla de signos y propiedades algebraicas.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Dominar la aritmética entera significa operar con signos **sin titubear**. En la PAES, la mayoría de los errores en ejercicios de enteros no provienen de no entender el problema, sino de un signo perdido al restar un negativo o al expandir un paréntesis.'
        },
        {
          type: 'list',
          items: [
            '**Adición de igual signo:** se suman los valores absolutos y se conserva el signo común. Ej.: $(-8) + (-5) = -13$.',
            '**Adición de distinto signo:** se restan los valores absolutos (mayor menos menor) y se conserva el signo del número con **mayor valor absoluto**. Ej.: $(-14) + 9 = -(14 - 9) = -5$.',
            '**Sustracción:** restar un entero equivale a **sumar su opuesto**: $a - b = a + (-b)$. Por lo tanto, $a - (-b) = a + b$. Ej.: $-6 - (-11) = -6 + 11 = 5$.',
            '**Multiplicación y división exacta:** se operan los valores absolutos; si ambos factores tienen **igual signo**, el resultado es **positivo**; si tienen **distinto signo**, el resultado es **negativo**.'
          ]
        },
        {
          type: 'table',
          caption: 'Tabla 1.2 — Matriz de signos para multiplicación y división (con b ≠ 0)',
          headers: ['Signo de $a$', 'Signo de $b$', 'Resultado de $a \\cdot b$ y $a : b$', 'Ejemplo'],
          rows: [
            ['Positivo $(+)$', 'Positivo $(+)$', '**Positivo $(+)$**', '$(+6) \\cdot (+4) = +24$'],
            ['Negativo $(-)$', 'Negativo $(-)$', '**Positivo $(+)$**', '$(-18) : (-3) = +6$'],
            ['Positivo $(+)$', 'Negativo $(-)$', '**Negativo $(-)$**', '$(+7) \\cdot (-5) = -35$'],
            ['Negativo $(-)$', 'Positivo $(+)$', '**Negativo $(-)$**', '$(-20) : (+4) = -5$']
          ]
        },
        {
          type: 'property',
          label: 'Propiedades de estructura de (ℤ, +, ·)',
          text: '• **Conmutatividad:** $a + b = b + a$ y $a \\cdot b = b \\cdot a$. *(No se cumple en la resta ni en la división).*\n• **Asociatividad:** $(a+b)+c = a+(b+c)$ y $(a\\cdot b)\\cdot c = a\\cdot(b\\cdot c)$.\n• **Elementos neutros:** neutro aditivo es **$0$** ($a+0=a$); neutro multiplicativo es **$1$** ($a\\cdot 1=a$).\n• **Inverso aditivo:** todo $a \\in \\mathbb{Z}$ tiene inverso $-a$ tal que $a+(-a)=0$. *(En $\\mathbb{Z}$ no existe inverso multiplicativo para $|a|>1$.)*\n• **Elemento absorbente:** $a \\cdot 0 = 0$ para todo $a \\in \\mathbb{Z}$.\n• **Distributividad:** $a \\cdot (b + c) = a\\cdot b + a\\cdot c$ y $a \\cdot (b - c) = a\\cdot b - a\\cdot c$.'
        },
        {
          type: 'strategy',
          label: 'Atajo mental · Multiplicar una cadena de signos negativos',
          text: 'En un producto de varios factores distintos de cero, cuenta solo la cantidad de **factores negativos**:\n• Si hay una cantidad **PAR** de signos negativos $\\Rightarrow$ resultado **positivo**.\n• Si hay una cantidad **IMPAR** de signos negativos $\\Rightarrow$ resultado **negativo**.\nEj.: $(-2)\\cdot(-1)\\cdot(-3)\\cdot(-5)$ tiene $4$ negativos (par) $\\Rightarrow +30$.'
        }
      ]
    },
    {
      id: 'sec-1-4',
      num: '1.4',
      title: 'Jerarquía de operaciones (PAPOMUDAS) y signo en potencias',
      summary: 'Orden universal de cálculo, eliminación de paréntesis anidados y la trampa más frecuente con exponentes.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando una expresión combina varias operaciones, existe un único orden matemáticamente válido para evaluarla. En Chile suele recordarse con la sigla **PAPOMUDAS**, pero conviene saber que **multiplicación y división tienen la misma prioridad**, al igual que **adición y sustracción**.'
        },
        {
          type: 'table',
          caption: 'Tabla 1.3 — Jerarquía oficial PAPOMUDAS',
          headers: ['Nivel', 'Operación', 'Dirección / Regla de desempate', 'Ejemplo'],
          rows: [
            ['1°', '**PA** · Paréntesis', 'Desde el más interior al exterior: $() \\to [] \\to \\{\\}$', '$[4 - (2-5)] = [4 - (-3)] = 7$'],
            ['2°', '**PO** · Potencias y raíces', 'Evaluar potencias respetando si el signo está dentro del paréntesis', '$(-3)^2 = 9$, pero $-3^2 = -9$'],
            ['3°', '**MU / D** · Multiplicación y División', 'Misma jerarquía: **siempre de izquierda a derecha**', '$24 : 6 \\cdot 2 = 4 \\cdot 2 = 8$'],
            ['4°', '**A / S** · Adición y Sustracción', 'Misma jerarquía: **siempre de izquierda a derecha**', '$10 - 3 + 2 = 7 + 2 = 9$']
          ]
        },
        {
          type: 'property',
          label: 'Eliminación de paréntesis precedidos por signo',
          text: '• Si delante de un paréntesis hay un signo **$+$**, se elimina conservando los signos interiores: $a + (b - c) = a + b - c$.\n• Si delante de un paréntesis hay un signo **$-$**, se elimina **cambiando el signo de TODOS los términos interiores**: $a - (b - c + d) = a - b + c - d$.\n• Si hay un número pegado al paréntesis (ej. $-3(x - 4)$), se multiplica **con su signo** por cada término interior: $-3x + 12$.'
        },
        {
          type: 'table',
          caption: 'Tabla 1.4 — Diferencia crítica entre (-a)^n y -a^n',
          headers: ['Expresión', 'Base de la potencia', 'Desarrollo', 'Resultado'],
          rows: [
            ['$(-3)^2$', '$-3$', '$(-3)\\cdot(-3)$', '$+9$'],
            ['$-3^2$', '$3$ (el menos está afuera)', '$-(3\\cdot 3)$', '$-9$'],
            ['$(-2)^3$', '$-2$', '$(-2)\\cdot(-2)\\cdot(-2)$', '$-8$'],
            ['$-2^3$', '$2$', '$-(2\\cdot 2\\cdot 2)$', '$-8$'],
            ['$-(-4)^2$', '$-4$, luego se cambia el signo', '$-(+16)$', '$-16$']
          ]
        }
      ]
    },
    {
      id: 'sec-1-5',
      num: '1.5',
      title: 'Divisibilidad, números primos, MCM y MCD',
      summary: 'Criterios rápidos, factorización prima y cómo distinguir problemas de coincidencia (MCM) de reparto máximo (MCD).',
      blocks: [
        {
          type: 'paragraph',
          text: 'Un entero $a$ es **divisible** por $b \\neq 0$ (o $b$ es **divisor/factor** de $a$, y $a$ es **múltiplo** de $b$) si existe un entero $k$ tal que $a = b \\cdot k$, dejando resto cero. Los criterios de divisibilidad ahorran minutos valiosos en la PAES al simplificar fracciones y factorizar.'
        },
        {
          type: 'table',
          caption: 'Tabla 1.5 — Criterios esenciales de divisibilidad',
          headers: ['Divisible por', 'Condición práctica', 'Ejemplo verificado'],
          rows: [
            ['**2**', 'Termina en cifra par ($0, 2, 4, 6, 8$)', '$1.346$ termina en $6$ ✓'],
            ['**3**', 'La suma de sus dígitos es múltiplo de $3$', '$471 \\to 4+7+1 = 12$ (múltiplo de $3$) ✓'],
            ['**4**', 'Las dos últimas cifras forman un múltiplo de $4$ (o son $00$)', '$3.724 \\to 24 = 4\\cdot 6$ ✓'],
            ['**5**', 'Termina en $0$ o en $5$', '$8.295$ termina en $5$ ✓'],
            ['**6**', 'Es divisible por $2$ y por $3$ **simultáneamente**', '$1.218$ es par y $1+2+1+8=12$ ✓'],
            ['**8**', 'Las tres últimas cifras forman un múltiplo de $8$ (o son $000$)', '$5.160 \\to 160 = 8\\cdot 20$ ✓'],
            ['**9**', 'La suma de sus dígitos es múltiplo de $9$', '$6.534 \\to 6+5+3+4 = 18$ ✓'],
            ['**10**', 'Termina en $0$', '$4.520$ termina en $0$ ✓']
          ]
        },
        {
          type: 'definition',
          label: 'Definición 1.3 · Números primos y Teorema Fundamental de la Aritmética',
          text: 'Un entero $p > 1$ es **primo** si tiene exactamente dos divisores positivos: $1$ y $p$. Si tiene más de dos, es **compuesto**.\n• El **$1$** no es primo ni compuesto.\n• El **$2$** es el único primo **par**.\n• **Primos menores que $50$:** $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47$.\n**Teorema Fundamental:** Todo entero mayor que $1$ puede escribirse de forma **única** (salvo el orden) como producto de potencias de números primos: $n = p_1^{e_1} \\cdot p_2^{e_2} \\cdots p_k^{e_k}$.'
        },
        {
          type: 'property',
          label: 'Cálculo sistemático de MCM y MCD (con factorización prima)',
          text: 'Si descomponemos dos o más enteros positivos en factores primos:\n• **Mínimo Común Múltiplo (MCM):** producto de todos los factores primos **comunes y no comunes**, cada uno elevado a su **mayor exponente**.\n• **Máximo Común Divisor (MCD):** producto únicamente de los factores primos **comunes**, cada uno elevado a su **menor exponente**. *(Si no hay factores primos comunes, $\\text{MCD} = 1$ y se llaman **primos relativos**).*\n• **Propiedad exacta para dos números:** para $a, b \\in \\mathbb{N}$, siempre se cumple $\\text{MCM}(a,b) \\cdot \\text{MCD}(a,b) = a \\cdot b$.\n• **Cantidad de divisores positivos de $n = p_1^{e_1} \\cdots p_k^{e_k}$:** $(e_1 + 1)(e_2 + 1)\\cdots(e_k + 1)$.'
        },
        {
          type: 'strategy',
          label: '¿MCM o MCD en un problema de planteo?',
          text: '• Usa **MCM** cuando el resultado debe ser **mayor o igual** que los datos: «¿cada cuánto tiempo vuelven a coincidir?», «¿cuál es el menor lote divisible por $24$ y $36$?», «balizas, alarmas, buses que salen juntos».\n• Usa **MCD** cuando el resultado debe ser **menor o igual** que los datos: «cortar listones en trozos iguales del **mayor largo posible** sin que sobre nada», «repartir objetos en la **mayor cantidad de bolsas idénticas**».'
        }
      ]
    },
    {
      id: 'sec-1-6',
      num: '1.6',
      title: 'Paridad, números consecutivos y división euclidiana',
      summary: 'Herramientas algebraicas para problemas de razonamiento numérico y modelamiento DEMRE.',
      blocks: [
        {
          type: 'paragraph',
          text: 'En la PAES son muy frecuentes las preguntas donde no se busca un cálculo directo, sino **razonar sobre propiedades** de los números: si cierta expresión siempre es par, cómo escribir tres enteros consecutivos o qué resto deja una división al repartir dulces o cajas.'
        },
        {
          type: 'table',
          caption: 'Tabla 1.6 — Álgebra de la paridad (con k ∈ ℤ)',
          headers: ['Operación', 'Par y Par', 'Par e Impar', 'Impar e Impar'],
          rows: [
            ['Adición / Sustracción', '**Par**', '**Impar**', '**Par**'],
            ['Multiplicación', '**Par**', '**Par**', '**Impar**'],
            ['Potencia ($n \\ge 1$)', 'Par$^n$ = **Par**', '—', 'Impar$^n$ = **Impar**']
          ]
        },
        {
          type: 'property',
          label: 'Representación algebraica de secuencias y algoritmo de Euclides',
          text: '• **Tres enteros consecutivos:** $n,\\; n+1,\\; n+2$ (o centrados: $n-1,\\; n,\\; n+1$, cuya suma es $3n$).\n• **Entero par:** $2k$ · **Tres pares consecutivos:** $2k,\\; 2k+2,\\; 2k+4$.\n• **Entero impar:** $2k+1$ (o $2k-1$) · **Impares consecutivos:** $2k+1,\\; 2k+3,\\; 2k+5$.\n• **Algoritmo de la división euclidiana:** para todo dividendo $D \\in \\mathbb{Z}$ y divisor $d > 0$, existen únicos enteros $q$ (**cuociente**) y $r$ (**resto**) tales que:\n$$D = d \\cdot q + r, \\qquad 0 \\le r < d$$'
        },
        {
          type: 'strategy',
          label: 'Modelamiento paso a paso de problemas verbales en ℤ',
          text: '1. Define claramente qué representa el signo positivo, el cero y el signo negativo.\n2. Traduce cada acción: *ganar/subir/abonar* $\\to +$; *perder/bajar/descontar* $\\to -$; *por cada / veces* $\\to \\cdot$; *repartir en partes iguales* $\\to :$.\n3. Si una cantidad no se reparte de forma exacta, verifica si el problema pide **cuánto sobra** (el resto $r$), **cuántos grupos completos se arman** ($q$) o **cuántos envases totales se necesitan** ($q+1$ si $r>0$).'
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'ex-1-1',
      code: 'Ejemplo 1.1',
      title: 'Operatoria combinada con paréntesis anidados y potencias con signo',
      difficulty: 'Intermedio',
      statement: 'Calcula el valor exacto de la siguiente expresión:\n$$E = -4^2 - 2 \\cdot \\left[ -6 + 3 \\cdot (2 - 5) - (-3)^2 \\right] + 18 : (-3) \\cdot 2$$',
      steps: [
        '**Paso 1: Evaluar el paréntesis más interior y las potencias por separado.**\nDentro del paréntesis redondo: $2 - 5 = -3$.\nPotencias: recuerda que $-4^2 = -(4^2) = -16$ (el signo menos está **fuera** de la potencia), mientras que $(-3)^2 = (-3)(-3) = +9$.\nReemplazamos: $E = -16 - 2 \\cdot [-6 + 3\\cdot(-3) - 9] + 18 : (-3) \\cdot 2$.',
        '**Paso 2: Resolver el corchete respetando multiplicaciones antes que sumas.**\nPrimero $3 \\cdot (-3) = -9$. Así, el corchete queda: $[-6 - 9 - 9] = [-24]$.\nAhora tenemos: $E = -16 - 2 \\cdot (-24) + 18 : (-3) \\cdot 2$.',
        '**Paso 3: Multiplicaciones y divisiones de izquierda a derecha.**\n• $-2 \\cdot (-24) = +48$ (dos negativos dan positivo).\n• $18 : (-3) \\cdot 2 = (-6) \\cdot 2 = -12$ (¡primero la división porque está más a la izquierda!).',
        '**Paso 4: Adiciones y sustracciones finales.**\n$$E = -16 + 48 - 12 = 32 - 12 = 20$$'
      ],
      answer: '$20$',
      takeaway: 'Separa siempre $-a^n$ de $(-a)^n$ desde el primer paso y resuelve $a : b \\cdot c$ estrictamente de izquierda a derecha.'
    },
    {
      id: 'ex-1-2',
      code: 'Ejemplo 1.2',
      title: 'Valor absoluto y distancia en un contexto de temperaturas',
      difficulty: 'Básico',
      statement: 'En Punta Arenas, la temperatura mínima a las $06:00$ horas fue de $-7^\\circ\\text{C}$. A las $14:00$ horas el termómetro marcó $+5^\\circ\\text{C}$ y a las $22:00$ horas descendió $9^\\circ\\text{C}$ respecto de las $14:00$ horas.\na) ¿Cuál fue la temperatura a las $22:00$ horas?\nb) ¿Cuál fue la variación térmica entre las $06:00$ y las $14:00$ horas?\nc) ¿Cuál fue la distancia total recorrida por el mercurio en las dos mediciones?',
      steps: [
        '**Paso 1: Temperatura a las 22:00 horas.**\nDescender $9^\\circ\\text{C}$ desde $+5^\\circ\\text{C}$ equivale a restar $9$:\n$$T_{22} = 5 - 9 = -4^\\circ\\text{C}$$',
        '**Paso 2: Variación térmica (con signo) entre 06:00 y 14:00.**\nVariación = final menos inicial:\n$$\\Delta T = 5 - (-7) = 5 + 7 = +12^\\circ\\text{C}$$\nEs positiva porque la temperatura subió $12^\\circ\\text{C}$.',
        '**Paso 3: Distancia total recorrida (suma de valores absolutos de cada tramo).**\nTramo 1 ($06:00$ a $14:00$): $|5 - (-7)| = |12| = 12^\\circ\\text{C}$.\nTramo 2 ($14:00$ a $22:00$): $|-4 - 5| = |-9| = 9^\\circ\\text{C}$.\nTotal recorrido: $12 + 9 = 21^\\circ\\text{C}$.'
      ],
      answer: 'a) $-4^\\circ\\text{C}$ · b) $+12^\\circ\\text{C}$ · c) $21^\\circ\\text{C}$',
      takeaway: 'No confundas «variación neta» ($|-4 - (-7)| = 3^\\circ\\text{C}$) con «recorrido total» (suma de los valores absolutos de cada tramo).'
    },
    {
      id: 'ex-1-3',
      code: 'Ejemplo 1.3',
      title: 'Aplicación de MCM: sincronización de frecuencias',
      difficulty: 'Intermedio',
      statement: 'Desde un terminal salen tres recorridos de buses hacia sectores rurales: el bus A sale cada $24$ minutos, el bus B cada $36$ minutos y el bus C cada $40$ minutos. Si los tres salen simultáneamente a las $08:00$ horas, ¿a qué hora volverán a coincidir por primera vez y cuántas salidas habrá completado cada bus hasta ese momento (incluyendo la de las $08:00$)?',
      steps: [
        '**Paso 1: Identificar la herramienta.**\nBuscamos el menor intervalo de tiempo (mayor o igual a $24, 36$ y $40$) en que los tres coincidan nuevamente: corresponde al **MCM**.',
        '**Paso 2: Factorizar cada número en primos.**\n• $24 = 8 \\cdot 3 = 2^3 \\cdot 3^1$\n• $36 = 4 \\cdot 9 = 2^2 \\cdot 3^2$\n• $40 = 8 \\cdot 5 = 2^3 \\cdot 5^1$',
        '**Paso 3: Calcular el MCM (comunes y no comunes al mayor exponente).**\n$$\\text{MCM}(24, 36, 40) = 2^3 \\cdot 3^2 \\cdot 5^1 = 8 \\cdot 9 \\cdot 5 = 360\\text{ minutos}$$',
        '**Paso 4: Convertir minutos a horas.**\n$360 : 60 = 6$ horas. Si partieron a las $08:00$, volverán a salir juntos a las $08:00 + 6\\text{ h} = 14:00$ horas.',
        '**Paso 5: Contar vueltas/salidas.**\nDurante $360$ minutos ocurren $360/24 = 15$ intervalos (bus A), $360/36 = 10$ (bus B) y $360/40 = 9$ (bus C). Como se incluye la salida inicial de las $08:00$, son: A = $16$, B = $11$ y C = $10$ salidas.'
      ],
      answer: 'Vuelven a coincidir a las $14:00$ h (A: $16$, B: $11$, C: $10$ salidas).',
      takeaway: 'En preguntas de coincidencia con salida inicial incluida, suma $+1$ al cuociente $\\text{MCM}/\\text{período}$ si el enunciado cuenta la primera partida.'
    },
    {
      id: 'ex-1-4',
      code: 'Ejemplo 1.4',
      title: 'Aplicación de MCD: empaquetado máximo sin sobrantes',
      difficulty: 'Intermedio',
      statement: 'Un centro cultural dispone de $120$ cuadernos, $180$ lápices y $210$ gomas para armar kits escolares **idénticos** (todos con la misma cantidad de cada artículo), utilizando todos los materiales sin que sobre ninguno. ¿Cuál es la **mayor cantidad** de kits que se pueden armar y qué contiene cada kit?',
      steps: [
        '**Paso 1: Identificar la herramienta.**\nQueremos dividir tres cantidades en el mayor número posible de grupos iguales sin resto: corresponde al **MCD**.',
        '**Paso 2: Factorizar en primos.**\n• $120 = 2^3 \\cdot 3 \\cdot 5$\n• $180 = 2^2 \\cdot 3^2 \\cdot 5$\n• $210 = 2 \\cdot 3 \\cdot 5 \\cdot 7$',
        '**Paso 3: Calcular el MCD (solo comunes al menor exponente).**\nLos primos comunes son $2, 3$ y $5$:\n$$\\text{MCD}(120, 180, 210) = 2^1 \\cdot 3^1 \\cdot 5^1 = 30\\text{ kits}$$',
        '**Paso 4: Determinar el contenido de cada kit.**\n• Cuadernos: $120 : 30 = 4$\n• Lápices: $180 : 30 = 6$\n• Gomas: $210 : 30 = 7$'
      ],
      answer: 'Se arman $30$ kits, cada uno con $4$ cuadernos, $6$ lápices y $7$ gomas.',
      takeaway: 'Una buena verificación rápida del MCD: los cuocientes resultantes ($4, 6, 7$) **no deben compartir** ningún divisor mayor que $1$.'
    },
    {
      id: 'ex-1-5',
      code: 'Ejemplo 1.5',
      title: 'Paridad y división euclidiana en razonamiento PAES',
      difficulty: 'Tipo PAES',
      statement: 'Si $m$ es un número entero **impar** y $n$ es un número entero **par**, ¿cuál de las siguientes expresiones representa **siempre** un número entero **impar**?\n(I) $m \\cdot n + m$\n(II) $(m + n)^2$\n(III) $3n + 2m$',
      steps: [
        '**Paso 1: Usar propiedades de paridad (y confirmar con valores de prueba).**\nSabemos que $m$ es impar y $n$ es par.',
        '**Paso 2: Evaluar (I) $m \\cdot n + m$.**\n$m \\cdot n = \\text{impar} \\cdot \\text{par} = \\text{par}$.\nLuego $\\text{par} + m = \\text{par} + \\text{impar} = \\mathbf{impar}$. ✓',
        '**Paso 3: Evaluar (II) $(m + n)^2$.**\nPrimero $m + n = \\text{impar} + \\text{par} = \\text{impar}$.\nAl elevar un impar al cuadrado: $\\text{impar} \\cdot \\text{impar} = \\mathbf{impar}$. ✓',
        '**Paso 4: Evaluar (III) $3n + 2m$.**\n$3n = \\text{impar} \\cdot \\text{par} = \\text{par}$.\n$2m = \\text{par} \\cdot \\text{impar} = \\text{par}$.\nLuego $\\text{par} + \\text{par} = \\mathbf{par}$. ✗',
        '**Paso 5: Verificación numérica rápida.**\nCon $m = 3$ y $n = 2$: (I) $6 + 3 = 9$ (impar ✓); (II) $(3+2)^2 = 25$ (impar ✓); (III) $6 + 6 = 12$ (par ✗).'
      ],
      answer: 'Solo (I) y (II) son siempre impares.',
      takeaway: 'En preguntas de paridad («siempre»), demuestra con las reglas generales y usa un par $(m,n)$ sencillo solo para descartar o confirmar.'
    }
  ],
  demreQuestionIds: ['M1-2026-01', 'M1-REG26-01', 'M1-2027-02', 'M1-2027-03'],
  traps: [
    {
      title: 'Confundir $-a^2$ con $(-a)^2$',
      wrong: '$-5^2 = +25$',
      right: '$-5^2 = -(5 \\cdot 5) = -25$',
      explanation: 'El exponente solo afecta al elemento inmediatamente a su izquierda. Sin paréntesis, el signo menos se aplica después de elevar.'
    },
    {
      title: 'Invertir el orden de los números negativos',
      wrong: '$-12 > -4$ porque $12 > 4$',
      right: '$-12 < -4$',
      explanation: 'En la recta numérica, $-12$ está ocho unidades a la izquierda de $-4$. Mientras mayor es el valor absoluto de un negativo, menor es el número.'
    },
    {
      title: 'Multiplicar antes de dividir sin mirar el orden',
      wrong: '$12 : 3 \\cdot 2 = 12 : 6 = 2$',
      right: '$12 : 3 \\cdot 2 = 4 \\cdot 2 = 8$',
      explanation: 'Multiplicación y división tienen exactamente la misma jerarquía: siempre se resuelven estrictamente de izquierda a derecha.'
    },
    {
      title: 'Olvidar cambiar todos los signos tras un menos',
      wrong: '$10 - (3 - 7) = 10 - 3 - 7 = 0$',
      right: '$10 - (3 - 7) = 10 - 3 + 7 = 14$',
      explanation: 'El signo negativo delante de un paréntesis equivale a multiplicar por $-1$ a cada término de adentro.'
    }
  ],
  formulas: [
    {
      groupTitle: 'Conjuntos, orden y posición',
      items: [
        { name: 'Conjunto $\\mathbb{Z}$', expr: '$\\{\\dots, -3, -2, -1, 0, 1, 2, 3, \\dots\\}$', note: '$\\mathbb{Z} = \\mathbb{Z}^- \\cup \\{0\\} \\cup \\mathbb{Z}^+$' },
        { name: 'Orden en la recta', expr: '$a < b \\iff a$ está a la izquierda de $b$', note: 'Ej.: $-8 < -3 < 0 < 2$' },
        { name: 'Sucesor / Antecesor', expr: '$a + 1 \\quad / \\quad a - 1$', note: 'De $-5$: sucesor $-4$, antecesor $-6$' },
        { name: 'Inverso aditivo (opuesto)', expr: '$-a$, tal que $a + (-a) = 0$', note: 'El opuesto de $0$ es $0$' },
        { name: 'Comparación de negativos', expr: '$a < b < 0 \\implies |a| > |b|$', note: 'Mayor valor absoluto $\\Rightarrow$ menor valor' }
      ]
    },
    {
      groupTitle: 'Valor absoluto, distancia y variación',
      items: [
        { name: 'Valor absoluto', expr: '$|a| = a \\; (a \\ge 0);\\; |a| = -a \\; (a < 0)$', note: 'Siempre $|a| \\ge 0$' },
        { name: 'Simetría del valor absoluto', expr: '$|-a| = |a|$', note: 'Ej.: $|-9| = |9| = 9$' },
        { name: 'Doble signo exterior', expr: '$-|-a| = -|a| \\le 0$', note: 'El menos exterior **siempre** queda fuera' },
        { name: 'Distancia en la recta', expr: '$d(a, b) = |b - a| = |a - b|$', note: 'Magnitud positiva entre dos puntos' },
        { name: 'Variación con signo', expr: '$\\Delta = V_f - V_i$', note: 'Positiva si sube; negativa si baja' }
      ]
    },
    {
      groupTitle: 'Reglas de signos y jerarquía',
      items: [
        { name: 'Adición igual signo', expr: 'Suma magnitudes y conserva signo', note: 'Ej.: $-7 + (-5) = -12$' },
        { name: 'Adición distinto signo', expr: 'Resta magnitudes; signo del mayor $|\\cdot|$', note: 'Ej.: $-9 + 4 = -5$' },
        { name: 'Sustracción en $\\mathbb{Z}$', expr: '$a - b = a + (-b)$', note: '$a - (-b) = a + b$' },
        { name: 'Mult. / Div. de signos', expr: '$(+)(+)=(+),\\; (-)(-)=(+),\\; (+)(-)=(-)$', note: '$(-1)^{\\text{par}} = +1;\\; (-1)^{\\text{impar}} = -1$' },
        { name: 'Jerarquía PA→PO→MU/D→A/S', expr: 'Paréntesis $\\to$ Potencias $\\to$ Mult./Div. $\\to$ Suma/Resta', note: 'Empates: **izquierda a derecha**' }
      ]
    },
    {
      groupTitle: 'Propiedades algebraicas de $\\mathbb{Z}$',
      items: [
        { name: 'Conmutatividad', expr: '$a + b = b + a \\;;\\; a \\cdot b = b \\cdot a$', note: 'No vale en resta ni división' },
        { name: 'Asociatividad', expr: '$(a + b) + c = a + (b + c)$', note: 'También en multiplicación' },
        { name: 'Distributividad', expr: '$a(b \\pm c) = ab \\pm ac$', note: 'Arrastra el signo de $a$' },
        { name: 'Neutros aditivo / mult.', expr: '$a + 0 = a \\;;\\; a \\cdot 1 = a$', note: 'Absorbente: $a \\cdot 0 = 0$' }
      ]
    },
    {
      groupTitle: 'Criterios de divisibilidad',
      items: [
        { name: 'Por $2$ y por $5$', expr: 'Última cifra par ($2$) / $0$ o $5$ ($5$)', note: 'Por $10$: termina en $0$' },
        { name: 'Por $3$ y por $9$', expr: 'Suma de cifras múltiplo de $3$ (o $9$)', note: 'Todo múltiplo de $9$ lo es de $3$' },
        { name: 'Por $4$ y por $8$', expr: 'Últimas $2$ cifras div. por $4$ ($3$ para $8$)', note: 'Ej.: $316 \\to 16$ div. por $4$' },
        { name: 'Por $6$ y compuestos', expr: 'Por $6$: div. por $2$ **y** $3$', note: 'Por $12$: div. por $3$ **y** $4$ (coprimos)' }
      ]
    },
    {
      groupTitle: 'Primos, MCM, MCD y división euclidiana',
      items: [
        { name: 'Primos $< 30$', expr: '$2, 3, 5, 7, 11, 13, 17, 19, 23, 29$', note: '$1$ no es primo; $2$ único par primo' },
        { name: 'N° de divisores positivos', expr: '$(e_1+1)(e_2+1)\\cdots(e_k+1)$', note: 'Desde $n = p_1^{e_1}\\cdots p_k^{e_k}$' },
        { name: 'MCM y MCD por primos', expr: 'MCM: mayor exp. / MCD: menor exp. común', note: 'MCM = coincidir; MCD = repartir máximo' },
        { name: 'Relación MCM · MCD', expr: '$\\text{MCM}(a,b) \\cdot \\text{MCD}(a,b) = a \\cdot b$', note: 'Solo válida para **dos** enteros positivos' },
        { name: 'División euclidiana', expr: '$D = d \\cdot q + r, \\quad 0 \\le r < d$', note: '$q$: cuociente; $r$: resto no negativo' }
      ]
    },
    {
      groupTitle: 'Paridad y secuencias de enteros',
      items: [
        { name: 'Par / Impar general', expr: '$2k \\quad / \\quad 2k + 1$', note: 'Con $k \\in \\mathbb{Z}$ (incluye $0$ y negativos)' },
        { name: 'Suma/resta de paridades', expr: 'Igual paridad $=$ Par; distinta $=$ Impar', note: 'Par $\\cdot$ cualquiera $=$ Par' },
        { name: '3 consecutivos centrados', expr: '$n - 1,\\; n,\\; n + 1$', note: 'Su suma siempre es $3n$' },
        { name: '3 pares / múltiplos de $m$', expr: '$m(k-1),\\; mk,\\; m(k+1)$', note: 'Su suma siempre es $3mk$' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-1-1',
      prompt: '¿Cuál es el valor de $-2^2 - (-3)^2 + 12 : (-2) \\cdot 3$?',
      options: [
        { id: 'A', text: '$-31$' },
        { id: 'B', text: '$-7$' },
        { id: 'C', text: '$-15$' },
        { id: 'D', text: '$23$' }
      ],
      correct: 'A',
      explanation: '$-2^2 = -4$, $(-3)^2 = 9$ y $12:(-2)\\cdot 3 = (-6)\\cdot 3 = -18$. Luego $-4 - 9 - 18 = -31$.'
    },
    {
      id: 'qc-1-2',
      prompt: 'Dos campanas suenan cada $18$ min y $24$ min. Si coinciden a las $10:00$, ¿a qué hora volverán a sonar juntas?',
      options: [
        { id: 'A', text: '$10:42$' },
        { id: 'B', text: '$11:00$' },
        { id: 'C', text: '$11:12$' },
        { id: 'D', text: '$12:00$' }
      ],
      correct: 'C',
      explanation: '$\\text{MCM}(18, 24) = \\text{MCM}(2\\cdot 3^2, 2^3\\cdot 3) = 2^3 \\cdot 3^2 = 72$ min $= 1$ h $12$ min. Por ende, a las $11:12$.'
    },
    {
      id: 'qc-1-3',
      prompt: 'La suma de tres enteros consecutivos es $-36$. ¿Cuál es el mayor de ellos?',
      options: [
        { id: 'A', text: '$-13$' },
        { id: 'B', text: '$-12$' },
        { id: 'C', text: '$-11$' },
        { id: 'D', text: '$-10$' }
      ],
      correct: 'C',
      explanation: 'Usando $(n-1)+n+(n+1) = 3n = -36 \\Rightarrow n = -12$. Los números son $-13, -12, -11$; el mayor es $-11$.'
    }
  ],
  guideTheory: {
    objective: 'Resolver problemas que involucren orden, valor absoluto, operatoria combinada, divisibilidad, MCM/MCD y paridad en el conjunto de los números enteros en diversos contextos, conforme al temario oficial PAES M1 (DEMRE).',
    intro: 'El conjunto de los **números enteros** ($\\mathbb{Z} = \\{\\dots, -3, -2, -1, 0, 1, 2, 3, \\dots\\}$) extiende a los naturales incorporando el cero y los inversos aditivos. Permite modelar temperaturas bajo cero, deudas, altitudes, variaciones y puntajes.',
    sections: [
      {
        num: '0.1',
        title: 'Recta Numérica, Orden y Valor Absoluto',
        layout: 'side',
        lead: 'En la recta numérica todo entero se ubica a igual distancia de sus vecinos; un número es **menor** que otro si está más a la izquierda.',
        items: [
          {
            type: 'bullets',
            items: [
              '**Orden en negativos:** entre dos enteros negativos es **mayor** el más cercano al cero (ej. $-3 > -8$).',
              '**Valor absoluto ($|a|$):** distancia entre $a$ y $0$; siempre es no negativo ($|-5| = 5$, $|0| = 0$).',
              '**Distancia entre dos puntos:** $d(a, b) = |b - a| = |a - b|$.',
              '**Inverso aditivo (opuesto):** $-a$ satisface $a + (-a) = 0$.'
            ]
          }
        ],
        sideSvg: `<svg viewBox="0 0 245 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Recta numérica con valor absoluto y distancia">
          <rect x="0" y="0" width="245" height="112" fill="#FFFFFF"/>
          <line x1="16" y1="62" x2="229" y2="62" stroke="#111111" stroke-width="1.5"/>
          <polygon points="18,58 18,66 10,62" fill="#111111"/>
          <polygon points="227,58 227,66 235,62" fill="#111111"/>
          <!-- ticks -5..5 -> x = 122 + 19*n -->
          <g stroke="#111111" stroke-width="1">
            <line x1="27" y1="57" x2="27" y2="67"/><line x1="46" y1="57" x2="46" y2="67"/>
            <line x1="65" y1="57" x2="65" y2="67"/><line x1="84" y1="57" x2="84" y2="67"/>
            <line x1="103" y1="57" x2="103" y2="67"/><line x1="122" y1="53" x2="122" y2="71" stroke-width="1.4"/>
            <line x1="141" y1="57" x2="141" y2="67"/><line x1="160" y1="57" x2="160" y2="67"/>
            <line x1="179" y1="57" x2="179" y2="67"/><line x1="198" y1="57" x2="198" y2="67"/>
            <line x1="217" y1="57" x2="217" y2="67"/>
          </g>
          <g font-family="IBM Plex Sans, sans-serif" font-size="8.5" fill="#111111" text-anchor="middle">
            <text x="46" y="81">−4</text><text x="84" y="81">−2</text><text x="122" y="82" font-weight="700">0</text>
            <text x="160" y="81">2</text><text x="198" y="81">4</text>
          </g>
          <circle cx="46" cy="62" r="3.8" fill="#A61C1C"/>
          <circle cx="198" cy="62" r="3.8" fill="#1E4E79"/>
          <!-- arcos de distancia -->
          <path d="M46 54 Q84 28 122 54" fill="none" stroke="#A61C1C" stroke-width="1.2" stroke-dasharray="3,2"/>
          <path d="M122 54 Q160 28 198 54" fill="none" stroke="#1E4E79" stroke-width="1.2" stroke-dasharray="3,2"/>
          <text x="84" y="34" font-family="IBM Plex Sans, sans-serif" font-size="8.4" font-weight="700" fill="#A61C1C" text-anchor="middle">|−4| = 4</text>
          <text x="160" y="34" font-family="IBM Plex Sans, sans-serif" font-size="8.4" font-weight="700" fill="#1E4E79" text-anchor="middle">|4| = 4</text>
          <text x="122" y="102" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#333333" text-anchor="middle">d(−4, 4) = |4 − (−4)| = 8</text>
        </svg>`,
        sideCaption: 'Opuestos y distancia en la recta numérica'
      },
      {
        num: '0.2',
        title: 'Reglas de Signos y Jerarquía Operatoria',
        items: [
          {
            type: 'table',
            headers: ['Operación', 'Mismo signo', 'Distinto signo', 'Ejemplo rápido'],
            rows: [
              ['Suma ($a + b$)', 'Suma magnitudes y conserva signo', 'Resta magnitudes; signo del mayor $|\\cdot|$', '$-7 + 4 = -3$'],
              ['Resta ($a - b$)', 'Convierte en $a + (-b)$', '$-(-b) = +b$', '$5 - (-3) = 8$'],
              ['Mult. / Div.', 'Resultado **positivo** ($+$)', 'Resultado **negativo** ($-$)', '$(-12):(-3) = +4$']
            ]
          },
          {
            type: 'bullets',
            items: [
              '**Prioridad PA→PO→MU/D→A/S:** (1) Paréntesis desde adentro, (2) Potencias, (3) Multiplicación y división **de izquierda a derecha**, (4) Suma y resta.',
              '**Signo ante paréntesis:** $-(b - c) = -b + c$ (cambia el signo de **todos** los términos interiores).'
            ]
          }
        ]
      },
      {
        num: '0.3',
        title: 'Divisibilidad, Primos, MCM y MCD',
        items: [
          {
            type: 'table',
            headers: ['Divisor', 'Criterio práctico', 'Divisor', 'Criterio práctico'],
            rows: [
              ['$2$', 'Última cifra par ($0, 2, 4, 6, 8$).', '$5$', 'Termina en $0$ o $5$.'],
              ['$3$', 'Suma de cifras múltiplo de $3$.', '$6$', 'Divisible por $2$ **y** por $3$.'],
              ['$4$', 'Dos últimas cifras múltiplo de $4$.', '$9$', 'Suma de cifras múltiplo de $9$.']
            ]
          },
          {
            type: 'boxed',
            formula: '$\\text{MCM}(a,b) \\cdot \\text{MCD}(a,b) = a \\cdot b$',
            note: 'Válido solo para **dos** enteros positivos.'
          },
          {
            type: 'svgPair',
            left: {
              markup: `<svg viewBox="0 0 230 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de Venn MCM y MCD de 12 y 18">
                <rect x="0" y="0" width="230" height="118" fill="#FFFFFF"/>
                <text x="64" y="15" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#1E4E79" text-anchor="middle">12 = 2²·3</text>
                <text x="166" y="15" font-family="IBM Plex Sans, sans-serif" font-size="8.6" font-weight="700" fill="#1B6B4A" text-anchor="middle">18 = 2·3²</text>
                <circle cx="88" cy="58" r="35" fill="#E8F1F8" fill-opacity="0.7" stroke="#1E4E79" stroke-width="1.3"/>
                <circle cx="142" cy="58" r="35" fill="#E6F4EE" fill-opacity="0.7" stroke="#1B6B4A" stroke-width="1.3"/>
                <text x="72" y="62" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#111111" text-anchor="middle">2</text>
                <text x="115" y="62" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#111111" text-anchor="middle">2 · 3</text>
                <text x="158" y="62" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#111111" text-anchor="middle">3</text>
                <text x="115" y="110" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#111111" text-anchor="middle">MCD = 6 (comunes) · MCM = 36 (todos)</text>
              </svg>`,
              caption: 'Factores primos: MCD vs. MCM'
            },
            right: {
              markup: `<svg viewBox="0 0 230 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Coincidencia de múltiplos cada 12 minutos">
                <rect x="0" y="0" width="230" height="118" fill="#FFFFFF"/>
                <line x1="18" y1="40" x2="212" y2="40" stroke="#1E4E79" stroke-width="1.2"/>
                <line x1="18" y1="74" x2="212" y2="74" stroke="#1B6B4A" stroke-width="1.2"/>
                <line x1="204" y1="40" x2="204" y2="74" stroke="#A61C1C" stroke-width="1.4" stroke-dasharray="3,2"/>
                <g fill="#1E4E79"><circle cx="22" cy="40" r="3.4"/><circle cx="83" cy="40" r="3.4"/><circle cx="144" cy="40" r="3.4"/></g>
                <g fill="#1B6B4A"><circle cx="22" cy="74" r="3.4"/><circle cx="113" cy="74" r="3.4"/></g>
                <g fill="#A61C1C"><circle cx="204" cy="40" r="3.8"/><circle cx="204" cy="74" r="3.8"/></g>
                <g font-family="IBM Plex Sans, sans-serif" font-size="8.4" fill="#111111" text-anchor="middle">
                  <text x="22" y="29">0</text><text x="83" y="29">4</text><text x="144" y="29">8</text><text x="204" y="29" font-weight="700" fill="#A61C1C">12</text>
                  <text x="22" y="90">0</text><text x="113" y="90">6</text><text x="204" y="90" font-weight="700" fill="#A61C1C">12</text>
                </g>
                <text x="115" y="110" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#111111" text-anchor="middle">Coinciden cada MCM(4, 6) = 12</text>
              </svg>`,
              caption: 'MCM = coincidencias · MCD = reparto máximo'
            }
          }
        ]
      },
      {
        num: '0.4',
        title: 'Paridad y División Euclidiana',
        items: [
          {
            type: 'table',
            headers: ['Concepto', 'Representación general', 'Propiedad clave'],
            rows: [
              ['Par / Impar', '$2k$  y  $2k + 1$ ($k \\in \\mathbb{Z}$)', 'Par $\\pm$ Impar $=$ Impar; igual paridad da Par'],
              ['$3$ consecutivos', '$n - 1,\\; n,\\; n + 1$', 'Su suma siempre es $3n$ (múltiplo de $3$)'],
              ['División exacta/resto', '$D = d \\cdot q + r$', 'Siempre $0 \\le r < d$ ($r$ nunca negativo)']
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**No confundas $-a^2$ con $(-a)^2$:** $-5^2 = -(5^2) = -25$, mientras que $(-5)^2 = (-5)(-5) = +25$.',
      '**Empate de división y multiplicación:** en $12 : (-3) \\cdot 2$ opera siempre de izquierda a derecha: $(-4) \\cdot 2 = -8$, nunca $12 : (-6)$.',
      '**El número $1$ no es primo:** el único primo par es el $2$. Los primeros primos son $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$.',
      '**Cero y negativos en afirmaciones «siempre verdaderas»:** prueba siempre $k = -1, 0, 1$ para descartar alternativas engañosas sobre positividad o divisibilidad.'
    ]
  },
  guideExercises: [
    {
      id: 'g-1-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En el siguiente gráfico se registra la temperatura (en $^\\circ\\text{C}$) medida cada $3$ horas en Puerto Natales durante un día de invierno. ¿En qué tramo horario se registró la **mayor variación absoluta** de temperatura?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de temperaturas en Puerto Natales">
        <rect x="0" y="0" width="470" height="185" fill="#FFFFFF"/>
        <g stroke="#E5E7EB" stroke-width="0.9">
          <line x1="58" y1="22" x2="435" y2="22"/>
          <line x1="58" y1="40" x2="435" y2="40"/>
          <line x1="58" y1="58" x2="435" y2="58"/>
          <line x1="58" y1="76" x2="435" y2="76"/>
          <line x1="58" y1="112" x2="435" y2="112"/>
          <line x1="58" y1="130" x2="435" y2="130"/>
          <line x1="58" y1="148" x2="435" y2="148"/>
          <line x1="90" y1="18" x2="90" y2="152"/>
          <line x1="154" y1="18" x2="154" y2="152"/>
          <line x1="218" y1="18" x2="218" y2="152"/>
          <line x1="282" y1="18" x2="282" y2="152"/>
          <line x1="346" y1="18" x2="346" y2="152"/>
          <line x1="410" y1="18" x2="410" y2="152"/>
        </g>
        <line x1="58" y1="94" x2="438" y2="94" stroke="#111111" stroke-width="1.3"/>
        <line x1="58" y1="18" x2="58" y2="154" stroke="#111111" stroke-width="1.3"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="#111111" text-anchor="end">
          <text x="51" y="25">+8</text>
          <text x="51" y="43">+6</text>
          <text x="51" y="61">+4</text>
          <text x="51" y="79">+2</text>
          <text x="51" y="97">0</text>
          <text x="51" y="115">−2</text>
          <text x="51" y="133">−4</text>
          <text x="51" y="151">−6</text>
        </g>
        <text x="16" y="88" font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="#111111" transform="rotate(-90 16 88)" text-anchor="middle">Temp. (°C)</text>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="#111111" text-anchor="middle">
          <text x="90" y="169">06:00</text>
          <text x="154" y="169">09:00</text>
          <text x="218" y="169">12:00</text>
          <text x="282" y="169">15:00</text>
          <text x="346" y="169">18:00</text>
          <text x="410" y="169">21:00</text>
        </g>
        <polyline points="90,139 154,112 218,58 282,31 346,85 410,148" fill="none" stroke="#1E4E79" stroke-width="2.2"/>
        <g fill="#1E4E79" stroke="#FFFFFF" stroke-width="1">
          <circle cx="90" cy="139" r="3.8"/>
          <circle cx="154" cy="112" r="3.8"/>
          <circle cx="218" cy="58" r="3.8"/>
          <circle cx="282" cy="31" r="3.8"/>
          <circle cx="346" cy="85" r="3.8"/>
          <circle cx="410" cy="148" r="3.8"/>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="600" fill="#111111" text-anchor="middle">
          <text x="90" y="131">−5°</text>
          <text x="154" y="104">−2°</text>
          <text x="218" y="50">+4°</text>
          <text x="282" y="23">+7°</text>
          <text x="346" y="77">+1°</text>
          <text x="410" y="140">−6°</text>
        </g>
      </svg>`,
      figureCaption: 'Registro térmico cada 3 horas. La línea horizontal en negrita indica 0 °C.',
      options: [
        { id: 'A', text: 'Entre las $06:00$ y las $09:00$' },
        { id: 'B', text: 'Entre las $09:00$ y las $12:00$' },
        { id: 'C', text: 'Entre las $15:00$ y las $18:00$' },
        { id: 'D', text: 'Entre las $18:00$ y las $21:00$' }
      ],
      correct: 'D',
      hint: 'Calcula $|T_{\\text{final}} - T_{\\text{inicial}}|$ en cada tramo de $3$ horas, cuidando el signo al cruzar por $0^\\circ\\text{C}$.',
      answer: 'D) Entre las $18:00$ y las $21:00$',
      steps: [
        '**Paso 1: Leer las temperaturas exactas en cada hora del gráfico.**\nIdentificamos los seis registros ordenados cronológicamente:\n$$06:00 \\to -5^\\circ\\text{C},\\quad 09:00 \\to -2^\\circ\\text{C},\\quad 12:00 \\to +4^\\circ\\text{C},\\quad 15:00 \\to +7^\\circ\\text{C},\\quad 18:00 \\to +1^\\circ\\text{C},\\quad 21:00 \\to -6^\\circ\\text{C}$$',
        '**Paso 2: Calcular la variación absoluta $|T_f - T_i|$ en cada intervalo de $3$ horas.**\n• $06:00$ a $09:00$: $|(-2) - (-5)| = |-2 + 5| = 3^\\circ\\text{C}$.\n• $09:00$ a $12:00$: $|4 - (-2)| = |4 + 2| = 6^\\circ\\text{C}$.\n• $12:00$ a $15:00$: $|7 - 4| = 3^\\circ\\text{C}$.\n• $15:00$ a $18:00$: $|1 - 7| = |-6| = 6^\\circ\\text{C}$.\n• $18:00$ a $21:00$: $|(-6) - 1| = |-7| = 7^\\circ\\text{C}$.',
        '**Paso 3: Comparar y seleccionar la mayor variación.**\nLa mayor variación absoluta es **$7^\\circ\\text{C}$**, ocurrida **entre las $18:00$ y las $21:00$** (Alternativa D).'
      ],
      demreTip: '**Estrategia DEMRE:** En gráficos que cruzan por $0^\\circ\\text{C}$, la variación absoluta equivale a sumar las distancias desde cada extremo hasta cero (ej.: de $+1$ a $0$ hay $1^\\circ$ y de $0$ a $-6$ hay $6^\\circ$, total $7^\\circ$).\n\n**Análisis de distractores:**\n• **Opción A ($06:00$ a $09:00$):** Corresponde al tramo más frío, pero la temperatura solo sube $3^\\circ\\text{C}$.\n• **Opción B ($09:00$ a $12:00$):** Presenta un cambio de $6^\\circ\\text{C}$ (el mayor *aumento*, pero menor en magnitud que la baja final de $7^\\circ\\text{C}$).\n• **Opción C ($15:00$ a $18:00$):** También varía $6^\\circ\\text{C}$, superada por $1^\\circ\\text{C}$ en el tramo siguiente.'
    },
    {
      id: 'g-1-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Cuatro amigos almorzaron en una picada y recibieron el siguiente detalle de consumo:\n\n| Cantidad | Producto | Subtotal |\n|:---:|:---|---:|\n| $2$ | Pastel de choclo | \\$13.000 |\n| $2$ | Cazuela de vacuno | \\$15.600 |\n| $4$ | Bebida | \\$7.200 |\n| $1$ | Chorrillana familiar | \\$12.400 |\n\nAcordaron que cada uno pagará exactamente lo que consumió y que la chorrillana familiar se dividirá en cuatro partes iguales. Si Diego consumió una cazuela de vacuno y una bebida, ¿cuánto debe pagar en total?',
      options: [
        { id: 'A', text: '\\$11.400' },
        { id: 'B', text: '\\$12.700' },
        { id: 'C', text: '\\$13.200' },
        { id: 'D', text: '\\$22.000' }
      ],
      correct: 'B',
      hint: 'Primero obtén el precio unitario de la cazuela y de la bebida; luego suma un cuarto de la chorrillana.',
      answer: 'B) \\$12.700',
      steps: [
        '**Paso 1: Obtener el valor unitario de cada ítem consumido por Diego.**\nA partir de los subtotales de la boleta para el grupo:\n• $1$ cazuela de vacuno: $\\dfrac{15.600}{2} = \\$7.800$.\n• $1$ bebida: $\\dfrac{7.200}{4} = \\$1.800$.',
        '**Paso 2: Calcular la cuota individual de la chorrillana compartida.**\nComo la chorrillana familiar (\\$12.400) se divide en $4$ partes iguales:\n$$\\dfrac{12.400}{4} = \\$3.100$$',
        '**Paso 3: Sumar todos los cargos que corresponden a Diego.**\n$$7.800 + 1.800 + 3.100 = 12.700\\text{ pesos}$$\nPor lo tanto, Diego debe pagar **\\$12.700** (Alternativa B).'
      ],
      demreTip: '**Estrategia DEMRE:** Separa siempre lo **individual** (dividiendo por la cantidad de unidades compradas en la boleta) de lo **compartido** (dividiendo por la cantidad de personas que reparten el plato).\n\n**Análisis de distractores:**\n• **Opción A (\\$11.400):** Surge de confundir el precio del pastel de choclo (\\$6.500) con el de la cazuela (\\$7.800): $6.500 + 1.800 + 3.100 = 11.400$.\n• **Opción C (\\$13.200):** Aparece por un error aritmético al sumar o al redondear el valor de la chorrillana o bebida.\n• **Opción D (\\$22.000):** Resulta de olvidar dividir la chorrillana por $4$ ($7.800 + 1.800 + 12.400 = 22.000$), cargándole todo el plato familiar a Diego.'
    },
    {
      id: 'g-1-3',
      num: 3,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En un concurso de trivia, cada ficha **blanca** vale $+3$ puntos y cada ficha **negra** vale $-2$ puntos. En la figura se muestran las fichas obtenidas por Antonia durante tres rondas. ¿Cuál de las siguientes expresiones representa su **puntaje neto total**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 230 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fichas de trivia en tres rondas">
        <rect x="2" y="2" width="226" height="161" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
        <text x="115" y="19" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111" text-anchor="middle">Registro de fichas por ronda</text>
        <line x1="12" y1="26" x2="218" y2="26" stroke="#111111" stroke-width="0.7"/>
        <text x="16" y="51" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="600" fill="#111111">Ronda 1</text>
        <g stroke="#111111" stroke-width="1.2">
          <circle cx="76" cy="48" r="8" fill="#FFFFFF"/><circle cx="96" cy="48" r="8" fill="#FFFFFF"/>
          <circle cx="116" cy="48" r="8" fill="#FFFFFF"/><circle cx="136" cy="48" r="8" fill="#FFFFFF"/>
          <circle cx="164" cy="48" r="8" fill="#111111"/><circle cx="184" cy="48" r="8" fill="#111111"/>
        </g>
        <text x="16" y="83" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="600" fill="#111111">Ronda 2</text>
        <g stroke="#111111" stroke-width="1.2">
          <circle cx="76" cy="80" r="8" fill="#FFFFFF"/><circle cx="96" cy="80" r="8" fill="#FFFFFF"/>
          <circle cx="124" cy="80" r="8" fill="#111111"/><circle cx="144" cy="80" r="8" fill="#111111"/>
          <circle cx="164" cy="80" r="8" fill="#111111"/>
        </g>
        <text x="16" y="115" font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="600" fill="#111111">Ronda 3</text>
        <g stroke="#111111" stroke-width="1.2">
          <circle cx="76" cy="112" r="8" fill="#FFFFFF"/><circle cx="96" cy="112" r="8" fill="#FFFFFF"/>
          <circle cx="116" cy="112" r="8" fill="#FFFFFF"/><circle cx="136" cy="112" r="8" fill="#FFFFFF"/>
          <circle cx="156" cy="112" r="8" fill="#FFFFFF"/>
          <circle cx="184" cy="112" r="8" fill="#111111"/>
        </g>
        <line x1="12" y1="132" x2="218" y2="132" stroke="#D1D5DB" stroke-width="0.8"/>
        <circle cx="38" cy="147" r="6" fill="#FFFFFF" stroke="#111111" stroke-width="1.1"/>
        <text x="49" y="150" font-family="IBM Plex Sans, sans-serif" font-size="8.5" fill="#111111">Blanca (+3 pts)</text>
        <circle cx="134" cy="147" r="6" fill="#111111"/>
        <text x="145" y="150" font-family="IBM Plex Sans, sans-serif" font-size="8.5" fill="#111111">Negra (−2 pts)</text>
      </svg>`,
      options: [
        { id: 'A', text: '$(11 + 6) \\cdot (3 - 2)$' },
        { id: 'B', text: '$11 \\cdot 3 + 6 \\cdot (-2)$' },
        { id: 'C', text: '$11 \\cdot 3 - 6 \\cdot (-2)$' },
        { id: 'D', text: '$11 \\cdot (-2) + 6 \\cdot 3$' }
      ],
      correct: 'B',
      hint: 'Cuenta el total de fichas blancas y el total de fichas negras en las tres rondas antes de multiplicar por su puntaje.',
      answer: 'B) $11 \\cdot 3 + 6 \\cdot (-2)$',
      steps: [
        '**Paso 1: Contar las fichas blancas y negras por cada ronda.**\n• **Ronda 1:** $4$ blancas y $2$ negras.\n• **Ronda 2:** $2$ blancas y $3$ negras.\n• **Ronda 3:** $5$ blancas y $1$ negra.',
        '**Paso 2: Obtener los totales acumulados por color.**\n$$\\text{Blancas} = 4 + 2 + 5 = 11, \\qquad \\text{Negras} = 2 + 3 + 1 = 6$$',
        '**Paso 3: Traducir al lenguaje matemático el puntaje neto.**\nCada ficha blanca aporta $+3$ puntos y cada ficha negra aporta $-2$ puntos:\n$$11 \\cdot 3 + 6 \\cdot (-2) = 33 - 12 = 21\\text{ puntos}$$\nLa expresión correcta es **$11 \\cdot 3 + 6 \\cdot (-2)$** (Alternativa B).'
      ],
      demreTip: '**Estrategia DEMRE:** En preguntas de *Representar*, no te apresures a calcular el número final: verifica el **signo** que multiplica a cada cantidad antes de comparar con las alternativas.\n\n**Análisis de distractores:**\n• **Opción A ($(11+6)\\cdot(3-2)$):** Suma erróneamente las fichas de ambos colores y las multiplica por la diferencia de puntajes ($17 \\cdot 1 = 17 \\neq 21$).\n• **Opción C ($11 \\cdot 3 - 6 \\cdot (-2)$):** Comete una **doble negación**; al restar un puntaje negativo terminaría *sumando* $12$ puntos ($33 + 12 = 45$).\n• **Opción D ($11 \\cdot (-2) + 6 \\cdot 3$):** Intercambia los valores asignados a cada color de ficha.'
    },
    {
      id: 'g-1-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Para calcular el valor de la expresión $-2^3 - 3(4 - 7) + 24 : (-6) \\cdot 2$, una estudiante realiza los siguientes pasos, cometiéndose un error:\n• **Paso 1:** evalúa la potencia y el paréntesis, obteniendo $-8 - 3(-3) + 24 : (-6) \\cdot 2$.\n• **Paso 2:** multiplica $-3(-3)$, obteniendo $-8 + 9 + 24 : (-6) \\cdot 2$.\n• **Paso 3:** resuelve $(-6) \\cdot 2$, obteniendo $-8 + 9 + 24 : (-12)$.\n• **Paso 4:** calcula la división y suma los términos, obteniendo $-8 + 9 - 2 = -1$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'C',
      hint: 'División y multiplicación tienen igual jerarquía: deben operarse estrictamente de izquierda a derecha.',
      answer: 'C) En el Paso 3',
      steps: [
        '**Paso 1: Verificar el Paso 1 del enunciado.**\nPotencia $-2^3 = -(2^3) = -8$ (no hay paréntesis) y paréntesis interior $4 - 7 = -3$. Queda $-8 - 3(-3) + 24 : (-6) \\cdot 2$. **Paso 1 es correcto.**',
        '**Paso 2: Verificar el Paso 2 del enunciado.**\nMultiplicación $-3 \\cdot (-3) = +9$. Queda $-8 + 9 + 24 : (-6) \\cdot 2$. **Paso 2 es correcto.**',
        '**Paso 3: Verificar el Paso 3 del enunciado (aquí está el primer error).**\nEn $24 : (-6) \\cdot 2$, la división y la multiplicación tienen **exactamente la misma jerarquía**, por lo que deben operarse **de izquierda a derecha**:\n$$24 : (-6) = -4 \\implies (-4) \\cdot 2 = -8$$\nLa estudiante agrupó erróneamente $(-6) \\cdot 2 = -12$ antes de dividir. El primer error está **en el Paso 3** (Alternativa C).',
        '**Paso 4: Comprobar el valor verdadero de la expresión.**\n$$-8 + 9 + (-8) = 1 - 8 = -7$$'
      ],
      demreTip: '**Estrategia DEMRE:** En ítems de *Argumentar* «¿en qué paso cometió el primer error?», rehace cada línea **sin mirar la siguiente** y compara símbolo por símbolo. El clásico empate $:$ seguido de $\\cdot$ aparece con alta frecuencia en la PAES M1.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Suele marcarse por confundir $-2^3$ con $(-2)^3$, aunque ambos coinciden en $-8$ por tener exponente impar.\n• **Opción B (Paso 2):** Atrae a quienes pierden el signo menos delante del $3$ y escriben $-9$ en vez de $+9$.\n• **Opción D (Paso 4):** Dado el Paso 3 erróneo, $-8 + 9 - 2 = -1$ sí está bien calculado; el error nació antes.'
    },
    {
      id: 'g-1-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'Un técnico de ascensores comienza su turno en el piso $+5$ del edificio ilustrado en la figura. Realiza $k$ ciclos idénticos de inspección (en cada ciclo baja $4$ pisos y luego sube $2$ pisos). Al concluir los $k$ ciclos, realiza un último descenso de $3$ pisos. ¿Cuál expresión modela el número de piso en el que finaliza?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 185 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema vertical de pisos de un edificio">
        <rect x="0" y="0" width="185" height="215" fill="#FFFFFF"/>
        <rect x="52" y="14" width="66" height="186" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <line x1="52" y1="126" x2="118" y2="126" stroke="#111111" stroke-width="1.8"/>
        <g stroke="#9CA3AF" stroke-width="0.7" stroke-dasharray="2,2">
          <line x1="52" y1="32" x2="118" y2="32"/><line x1="52" y1="51" x2="118" y2="51"/>
          <line x1="52" y1="70" x2="118" y2="70"/><line x1="52" y1="88" x2="118" y2="88"/>
          <line x1="52" y1="107" x2="118" y2="107"/><line x1="52" y1="145" x2="118" y2="145"/>
          <line x1="52" y1="163" x2="118" y2="163"/><line x1="52" y1="182" x2="118" y2="182"/>
        </g>
        <g font-family="IBM Plex Mono, monospace" font-size="8.5" fill="#111111" text-anchor="end">
          <text x="46" y="26">+6</text><text x="46" y="45" font-weight="700">+5</text>
          <text x="46" y="64">+4</text><text x="46" y="82">+3</text>
          <text x="46" y="101">+2</text><text x="46" y="120">+1</text>
          <text x="46" y="138" font-weight="700">0</text><text x="46" y="157">−1</text>
          <text x="46" y="175">−2</text><text x="46" y="194">−3</text>
        </g>
        <circle cx="85" cy="41" r="4.5" fill="#1E4E79"/>
        <text x="125" y="44" font-family="IBM Plex Sans, sans-serif" font-size="8.2" font-weight="700" fill="#1E4E79">Inicio (+5)</text>
        <text x="125" y="129" font-family="IBM Plex Sans, sans-serif" font-size="8.2" font-weight="600" fill="#111111">Lobby (0)</text>
        <line x1="76" y1="45" x2="76" y2="114" stroke="#A61C1C" stroke-width="1.3"/>
        <polygon points="73,112 79,112 76,118" fill="#A61C1C"/>
        <text x="72" y="84" font-family="IBM Plex Sans, sans-serif" font-size="7.5" fill="#A61C1C" text-anchor="end">−4</text>
        <line x1="94" y1="116" x2="94" y2="82" stroke="#1B6B4A" stroke-width="1.3"/>
        <polygon points="91,84 97,84 94,78" fill="#1B6B4A"/>
        <text x="98" y="101" font-family="IBM Plex Sans, sans-serif" font-size="7.5" fill="#1B6B4A">+2</text>
        <text x="125" y="86" font-family="IBM Plex Sans, sans-serif" font-size="7.8" fill="#333333">1 ciclo</text>
      </svg>`,
      options: [
        { id: 'A', text: '$8 - 2k$' },
        { id: 'B', text: '$2 - 2k$' },
        { id: 'C', text: '$2 + 2k$' },
        { id: 'D', text: '$5 - 6k$' }
      ],
      correct: 'B',
      hint: 'Calcula primero la variación neta de cada ciclo ($-4 + 2$), multiplícala por $k$ y suma los desplazamientos fijos.',
      answer: 'B) $2 - 2k$',
      steps: [
        '**Paso 1: Determinar la variación neta de un ciclo de inspección.**\nEn cada ciclo el técnico baja $4$ pisos ($-4$) y sube $2$ pisos ($+2$):\n$$\\Delta_{\\text{ciclo}} = -4 + 2 = -2\\text{ pisos}$$',
        '**Paso 2: Incorporar los $k$ ciclos y el descenso final.**\nPartiendo en el piso $+5$, tras $k$ ciclos y una última bajada de $3$ pisos:\n$$P(k) = 5 + k(-2) - 3 = (5 - 3) - 2k = 2 - 2k$$',
        '**Paso 3: Verificar con valores concretos.**\n• Para $k = 0$: $5 - 3 = +2$, y $2 - 2(0) = 2$.\n• Para $k = 2$: $5 - 4 + 2 - 4 + 2 - 3 = -2$, y $2 - 2(2) = -2$.\nPor lo tanto, el modelo correcto es **$2 - 2k$** (Alternativa B).'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando modeles con una variable $k$, evalúa siempre $k = 0$ y $k = 1$ en la historia real y en las alternativas para confirmar tu respuesta en segundos.\n\n**Análisis de distractores:**\n• **Opción A ($8 - 2k$):** Suma incorrectamente el descenso final de $3$ pisos ($5 + 3 = 8$) en lugar de restarlo.\n• **Opción C ($2 + 2k$):** Invierte el signo de la variación del ciclo ($-2k$ por $+2k$), suponiendo que cada ciclo sube $2$ pisos.\n• **Opción D ($5 - 6k$):** Suma magnitudes ($4 + 2 = 6$) como si siempre bajara y omite la bajada fija final de $3$ pisos.'
    },
    {
      id: 'g-1-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'En el perfil de la figura, a nivel del mar ($0\\text{ m}$) se registra una temperatura de $12^\\circ\\text{C}$. En la montaña, la temperatura **disminuye** $1^\\circ\\text{C}$ por cada $200\\text{ m}$ de ascenso; mientras que en el pozo geotérmico, **aumenta** $3^\\circ\\text{C}$ por cada $200\\text{ m}$ de profundidad. ¿Cuál es la diferencia de temperatura entre el fondo del pozo y la cumbre del volcán?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Perfil topográfico entre cumbre y pozo geotérmico">
        <rect x="0" y="0" width="470" height="175" fill="#FFFFFF"/>
        <polygon points="35,112 135,34 220,112" fill="#F3F4F6" stroke="#111111" stroke-width="1.3"/>
        <rect x="220" y="112" width="215" height="45" fill="#F9FAFB" stroke="none"/>
        <line x1="20" y1="112" x2="445" y2="112" stroke="#1E4E79" stroke-width="1.5" stroke-dasharray="4,3"/>
        <line x1="330" y1="112" x2="330" y2="152" stroke="#A61C1C" stroke-width="2.6"/>
        <circle cx="135" cy="34" r="3.5" fill="#111111"/>
        <circle cx="177" cy="73" r="3" fill="#111111"/>
        <circle cx="265" cy="112" r="3.5" fill="#1E4E79"/>
        <circle cx="330" cy="152" r="3.8" fill="#A61C1C"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#111111">
          <text x="135" y="23" text-anchor="middle" font-weight="700">Cumbre (+2.800 m)</text>
          <text x="232" y="75" font-size="8.4">Campamento (+1.400 m)</text>
          <text x="265" y="103" text-anchor="middle" fill="#1E4E79" font-weight="600">Nivel del mar (0 m · 12 °C)</text>
          <text x="342" y="155" fill="#A61C1C" font-weight="700">Fondo pozo (−600 m)</text>
          <text x="415" y="105" font-size="8" fill="#1E4E79" text-anchor="middle">0 m</text>
        </g>
        <line x1="315" y1="112" x2="315" y2="152" stroke="#111111" stroke-width="0.8"/>
        <text x="310" y="135" font-family="IBM Plex Sans, sans-serif" font-size="8" fill="#111111" text-anchor="end">600 m</text>
      </svg>`,
      options: [
        { id: 'A', text: '$11^\\circ\\text{C}$' },
        { id: 'B', text: '$19^\\circ\\text{C}$' },
        { id: 'C', text: '$23^\\circ\\text{C}$' },
        { id: 'D', text: '$25^\\circ\\text{C}$' }
      ],
      correct: 'C',
      hint: 'Calcula por separado la temperatura de la cumbre (negativa) y la del fondo del pozo (positiva), luego réstalas.',
      answer: 'C) $23^\\circ\\text{C}$',
      steps: [
        '**Paso 1: Calcular la temperatura en la cumbre del volcán ($+2.800\\text{ m}$).**\nContamos cuántos tramos de $200\\text{ m}$ hay sobre el nivel del mar:\n$$\\dfrac{2.800}{200} = 14\\text{ tramos}$$\nComo la temperatura disminuye $1^\\circ\\text{C}$ por tramo desde los $12^\\circ\\text{C}$ iniciales:\n$$T_{\\text{cumbre}} = 12 - 14 \\cdot 1 = -2^\\circ\\text{C}$$',
        '**Paso 2: Calcular la temperatura en el fondo del pozo geotérmico ($-600\\text{ m}$).**\nContamos los tramos de $200\\text{ m}$ bajo el nivel del mar:\n$$\\dfrac{600}{200} = 3\\text{ tramos}$$\nComo allí la temperatura **aumenta** $3^\\circ\\text{C}$ por tramo:\n$$T_{\\text{pozo}} = 12 + 3 \\cdot 3 = +21^\\circ\\text{C}$$',
        '**Paso 3: Calcular la diferencia térmica entre ambos puntos.**\n$$T_{\\text{pozo}} - T_{\\text{cumbre}} = 21 - (-2) = 21 + 2 = 23^\\circ\\text{C}$$\nLa diferencia de temperatura es **$23^\\circ\\text{C}$** (Alternativa C).'
      ],
      demreTip: '**Estrategia DEMRE:** En problemas con nivel de referencia $0$, calcula por separado el valor sobre cero y bajo cero con su signo explícito antes de restar.\n\n**Análisis de distractores:**\n• **Opción A ($11^\\circ\\text{C}$):** Resulta de restar $3^\\circ\\text{C}$ en lugar de sumarlos en el pozo ($12 - 9 = 3$) o confundir el gradiente geotérmico ($|12 - 1| = 11$).\n• **Opción B ($19^\\circ\\text{C}$):** Error clásico de signos al omitir el doble negativo: calcula $21 - 2 = 19$ en lugar de $21 - (-2) = 23$.\n• **Opción D ($25^\\circ\\text{C}$):** Corresponde a un error al contar tramos ($15$ en vez de $14$ hacia la cumbre, dando $-3$ y no $-2$: $21 - (-4) = 25$).'
    },
    {
      id: 'g-1-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Modelar',
      statement: 'Una empresa de envíos calcula el pago diario $P$ (en pesos) de sus repartidores mediante el modelo:\n$$P = 2.500 \\cdot E - 1.200 \\cdot A + 8.000$$\ndonde $E$ es la cantidad de entregas completadas y $A$ es la cantidad de atrasos registrados.\n\n| Concepto | Monto diario |\n|:---|---:|\n| Base fija por turno | $+\\$8.000$ |\n| Bono por entrega ($E$) | $+\\$2.500$ |\n| Descuento por atraso ($A$) | $-\\$1.200$ |\n\nSi un repartidor registró $3$ atrasos y recibió un pago diario de \\$34.400, ¿cuántas entregas completó?',
      options: [
        { id: 'A', text: '$10$' },
        { id: 'B', text: '$12$' },
        { id: 'C', text: '$14$' },
        { id: 'D', text: '$15$' }
      ],
      correct: 'B',
      hint: 'Reemplaza $A = 3$ y $P = 34.400$ en el modelo y despeja $E$.',
      answer: 'B) $12$ entregas',
      steps: [
        '**Paso 1: Sustituir los datos conocidos en el modelo.**\nSe conoce el pago diario $P = 34.400$ y los atrasos $A = 3$:\n$$34.400 = 2.500 \\cdot E - 1.200 \\cdot 3 + 8.000$$',
        '**Paso 2: Reducir los términos numéricos fijos.**\nCalculamos el descuento por atrasos ($-3.600$) y lo combinamos con la base fija ($+8.000$):\n$$34.400 = 2.500 \\cdot E + 4.400$$',
        '**Paso 3: Despejar la cantidad de entregas $E$.**\n$$2.500 \\cdot E = 34.400 - 4.400 = 30.000 \\implies E = \\dfrac{30.000}{2.500} = 12$$\n**Comprobación:** $2.500(12) - 1.200(3) + 8.000 = 30.000 - 3.600 + 8.000 = 34.400$. Completó **$12$ entregas** (Alternativa B).'
      ],
      demreTip: '**Estrategia DEMRE:** Antes de despejar, agrupa todos los términos constantes con su signo. Siempre reemplaza tu resultado final en la fórmula original para asegurarte de cero errores.\n\n**Análisis de distractores:**\n• **Opción A ($10$):** Ocurre al sumar erróneamente los $3.600$ de descuento en vez de restarlos ($34.400 - 11.600 = 22.800$) y redondear hacia abajo.\n• **Opción C ($14$):** Aparece al olvidar restar la base fija o equivocarse en el signo de $4.400$ al pasarlo al otro lado.\n• **Opción D ($15$):** Resulta de omitir la base fija de $\\$8.000$ al despejar ($34.400 + 3.600 = 38.000;\\; 38.000 : 2.500 \\approx 15{,}2$).'
    },
    {
      id: 'g-1-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Representar',
      statement: 'En la siguiente recta numérica las marcas están igualmente espaciadas y se ubican los números enteros $p$, $q$ y $r$ respecto del cero. ¿Cuál de las siguientes desigualdades es **SIEMPRE** verdadera?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 460 88" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Recta numérica graduada con p, 0, q y r">
        <rect x="0" y="0" width="460" height="88" fill="#FFFFFF"/>
        <line x1="32" y1="46" x2="428" y2="46" stroke="#111111" stroke-width="1.6"/>
        <polygon points="34,42 34,50 24,46" fill="#111111"/>
        <polygon points="426,42 426,50 436,46" fill="#111111"/>
        <g stroke="#111111" stroke-width="1.2">
          <line x1="65" y1="40" x2="65" y2="52"/><line x1="100" y1="40" x2="100" y2="52"/>
          <line x1="135" y1="40" x2="135" y2="52"/><line x1="170" y1="40" x2="170" y2="52"/>
          <line x1="205" y1="36" x2="205" y2="56"/>
          <line x1="240" y1="40" x2="240" y2="52"/><line x1="275" y1="40" x2="275" y2="52"/>
          <line x1="310" y1="40" x2="310" y2="52"/><line x1="345" y1="40" x2="345" y2="52"/>
          <line x1="380" y1="40" x2="380" y2="52"/>
        </g>
        <circle cx="100" cy="46" r="4.2" fill="#A61C1C"/>
        <circle cx="205" cy="46" r="3.6" fill="#111111"/>
        <circle cx="275" cy="46" r="4.2" fill="#1E4E79"/>
        <circle cx="380" cy="46" r="4.2" fill="#1B6B4A"/>
        <g font-family="Newsreader, Georgia, serif" font-size="14" font-style="italic" text-anchor="middle">
          <text x="100" y="30" fill="#A61C1C" font-weight="700">p</text>
          <text x="205" y="74" fill="#111111" font-style="normal" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700">0</text>
          <text x="275" y="30" fill="#1E4E79" font-weight="700">q</text>
          <text x="380" y="30" fill="#1B6B4A" font-weight="700">r</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$p + q > 0$' },
        { id: 'B', text: '$|p| > |q|$' },
        { id: 'C', text: '$p \\cdot r > 0$' },
        { id: 'D', text: '$q - r > 0$' }
      ],
      correct: 'B',
      hint: 'Llama $d > 0$ a la separación entre dos marcas consecutivas: $p = -3d$, $q = 2d$ y $r = 5d$.',
      answer: 'B) $|p| > |q|$',
      steps: [
        '**Paso 1: Parametrizar cada punto usando la distancia entre marcas.**\nSi dos marcas consecutivas están separadas por una distancia constante $d > 0$:\n$$p = -3d, \\qquad q = +2d, \\qquad r = +5d$$',
        '**Paso 2: Evaluar cada una de las cuatro desigualdades.**\n• **Opción A:** $p + q = -3d + 2d = -d < 0$ (**falsa**).\n• **Opción B:** $|p| = |-3d| = 3d$ y $|q| = |2d| = 2d$, por lo que $3d > 2d$ (**verdadera**).\n• **Opción C:** $p \\cdot r = (-3d)(5d) = -15d^2 < 0$ (**falsa**).\n• **Opción D:** $q - r = 2d - 5d = -3d < 0$ (**falsa**).',
        '**Paso 3: Concluir.**\nLa única desigualdad siempre verdadera es **$|p| > |q|$** (Alternativa B).'
      ],
      demreTip: '**Estrategia DEMRE:** En rectas sin escala numérica explícita, asignar $d = 1$ (o dejar $d > 0$) permite evaluar signos y tamaños con precisión absoluta.\n\n**Análisis de distractores:**\n• **Opción A ($p + q > 0$):** Confunde la suma con valor positivo porque $q > 0$, sin notar que $p$ está *más lejos* del cero ($3$ marcas vs. $2$).\n• **Opción C ($p \\cdot r > 0$):** Olvida que el producto de un negativo por un positivo es siempre negativo.\n• **Opción D ($q - r > 0$):** Invierte el orden de la resta ($r - q > 0$, pero $q - r < 0$).'
    },
    {
      id: 'g-1-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Si la suma de $3$ números enteros **múltiplos consecutivos de $4$** es igual a $q$, ¿cuál de las siguientes afirmaciones es **SIEMPRE** verdadera respecto del valor de $q$?',
      options: [
        { id: 'A', text: 'Es un múltiplo de $12$.' },
        { id: 'B', text: 'Es un múltiplo de $24$.' },
        { id: 'C', text: 'Es un número positivo.' },
        { id: 'D', text: 'Es un número distinto de cero.' }
      ],
      correct: 'A',
      hint: 'Representa los tres múltiplos consecutivos de $4$ como $4k$, $4(k+1)$ y $4(k+2)$ con $k \\in \\mathbb{Z}$.',
      answer: 'A) Es un múltiplo de $12$.',
      steps: [
        '**Paso 1: Expresar algebraicamente tres múltiplos consecutivos de $4$.**\nSea $k \\in \\mathbb{Z}$ cualquier número entero. Los tres múltiplos consecutivos de $4$ son $4k$, $4(k + 1)$ y $4(k + 2)$.',
        '**Paso 2: Sumar y factorizar la expresión de $q$.**\n$$q = 4k + 4(k + 1) + 4(k + 2) = 12k + 12 = 12(k + 1)$$',
        '**Paso 3: Evaluar qué afirmación se cumple para TODO $k \\in \\mathbb{Z}$.**\nComo $(k + 1) \\in \\mathbb{Z}$, el número $q = 12(k + 1)$ es **siempre múltiplo de $12$** (Alternativa A).\nComprobamos contraejemplos para las demás:\n• $k = 0 \\implies 0 + 4 + 8 = 12$ (no es múltiplo de $24$).\n• $k = -2 \\implies -8 + (-4) + 0 = -12$ (no es positivo).\n• $k = -1 \\implies -4 + 0 + 4 = 0$ (no es distinto de cero).'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando una pregunta incluye la palabra **SIEMPRE**, recuerda que el conjunto $\\mathbb{Z}$ incluye el **cero y los negativos**. Probar $k = -2, -1, 0$ descarta al instante tres distractores.\n\n**Análisis de distractores:**\n• **Opción B (múltiplo de $24$):** Solo se cumple cuando $(k + 1)$ es par (ej. $4 + 8 + 12 = 24$), pero falla con $0 + 4 + 8 = 12$.\n• **Opción C (positivo):** Falla porque no se restringió a enteros positivos.\n• **Opción D (distinto de cero):** Falla con la tríada centrada en cero: $(-4) + 0 + 4 = 0$.'
    },
    {
      id: 'g-1-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'La escalera de un edificio tiene exactamente $18$ peldaños entre piso y piso, y cada peldaño tiene una altura de $16\\text{ cm}$. Una persona comienza a subir desde el primer piso. Si $n$ es la cantidad de peldaños que ha subido, ¿cuál de las siguientes condiciones **garantiza** que llegó exactamente a un nuevo piso?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 215 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Escalera de edificio de 18 peldaños">
        <rect x="0" y="0" width="215" height="155" fill="#FFFFFF"/>
        <line x1="20" y1="132" x2="195" y2="132" stroke="#111111" stroke-width="1.3"/>
        <line x1="150" y1="28" x2="195" y2="28" stroke="#111111" stroke-width="1.3"/>
        <polyline points="30,132 30,117 48,117 48,102 66,102 66,87 84,87 84,72 102,72" fill="none" stroke="#111111" stroke-width="1.5"/>
        <line x1="106" y1="68" x2="128" y2="48" stroke="#111111" stroke-width="1.2" stroke-dasharray="3,3"/>
        <polyline points="132,43 132,28 150,28" fill="none" stroke="#111111" stroke-width="1.5"/>
        <line x1="168" y1="28" x2="168" y2="132" stroke="#1E4E79" stroke-width="1.2" stroke-dasharray="2,2"/>
        <polygon points="165,33 171,33 168,28" fill="#1E4E79"/>
        <polygon points="165,127 171,127 168,132" fill="#1E4E79"/>
        <text x="174" y="84" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#1E4E79" font-weight="700">1 piso</text>
        <text x="22" y="128" font-family="IBM Plex Sans, sans-serif" font-size="7.5" fill="#111111" text-anchor="end">16</text>
        <text x="68" y="146" font-family="IBM Plex Sans, sans-serif" font-size="8.5" fill="#111111">18 peldaños × 16 cm</text>
        <text x="150" y="19" font-family="IBM Plex Sans, sans-serif" font-size="8.2" fill="#111111" font-weight="600">Nuevo piso</text>
      </svg>`,
      options: [
        { id: 'A', text: 'Que $16 \\cdot n$ es divisible por $18$.' },
        { id: 'B', text: 'Que $16 + n$ es divisible por $18$.' },
        { id: 'C', text: 'Que $16 \\cdot n$ es divisible por $288$.' },
        { id: 'D', text: 'Que $16 + n$ es divisible por $288$.' }
      ],
      correct: 'C',
      hint: 'Calcula primero la altura total en centímetros entre un piso y el siguiente.',
      answer: 'C) Que $16 \\cdot n$ es divisible por $288$.',
      steps: [
        '**Paso 1: Calcular la altura vertical total entre dos pisos consecutivos.**\nHay $18$ peldaños de $16\\text{ cm}$ cada uno:\n$$H_{\\text{piso}} = 18 \\cdot 16 = 288\\text{ cm}$$',
        '**Paso 2: Expresar la altura ascendida tras subir $n$ peldaños.**\n$$H(n) = 16 \\cdot n\\text{ cm}$$',
        '**Paso 3: Establecer la condición exacta de divisibilidad.**\nLa persona llega exactamente a un nuevo piso si y solo si su altura acumulada $H(n)$ es múltiplo entero de $H_{\\text{piso}}$, es decir:\n$$16 \\cdot n \\text{ es divisible por } 288$$\n(Lo que equivale a que $n$ sea múltiplo de $18$.) Por lo tanto, la respuesta correcta es la **Alternativa C**.'
      ],
      demreTip: '**Estrategia DEMRE:** Comprueba condiciones de divisibilidad con un **contraejemplo intermedio** como $n = 9$ (medio piso) para verificar que la opción elegida solo se active en múltiplos completos.\n\n**Análisis de distractores:**\n• **Opción A ($16 \\cdot n$ divisible por $18$):** Es la trampa principal; si $n = 9$, se tiene $16 \\cdot 9 = 144$, que *sí* es divisible por $18$, pero solo equivale a medio piso ($144\\text{ cm} < 288\\text{ cm}$).\n• **Opción B ($16 + n$ divisible por $18$):** Confunde la multiplicación (altura acumulada) con una suma sin sentido dimensional.\n• **Opción D ($16 + n$ divisible por $288$):** Usa el total correcto ($288$), pero suma $16 + n$ en lugar de multiplicar $16 \\cdot n$.'
    },
    {
      id: 'g-1-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Una persona necesita comprar $3\\text{ kg}$ de fideos, $2\\text{ L}$ de aceite y $4\\text{ L}$ de leche pagando el **menor costo posible** según la tabla:\n\n| Producto | Precio unitario | Promoción $2$ unidades |\n|:---|---:|---:|\n| $1\\text{ kg}$ de fideos | \\$1.300 | \\$2.400 |\n| $\\frac{1}{2}\\text{ L}$ de aceite | \\$1.800 | \\$3.400 |\n| $1\\text{ L}$ de leche | \\$1.200 | \\$2.200 |\n\nPara calcular el gasto mínimo, realiza los siguientes pasos, cometiéndose un error:\n• **Paso 1:** determina que requiere $3$ paquetes de fideos, $4$ envases de aceite y $4$ litros de leche.\n• **Paso 2:** calcula el costo mínimo de fideos y aceite como $(2.400 + 1.300) + (2 \\cdot 3.400) = 10.500$.\n• **Paso 3:** calcula el costo mínimo de la leche con promoción como $4 \\cdot 2.200 = 8.800$.\n• **Paso 4:** suma los montos, obteniendo $\\$10.500 + \\$8.800 = \\$19.300$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'En el Paso 1' },
        { id: 'B', text: 'En el Paso 2' },
        { id: 'C', text: 'En el Paso 3' },
        { id: 'D', text: 'En el Paso 4' }
      ],
      correct: 'C',
      hint: 'Cada promoción incluye **$2$ unidades** del producto, no $1$.',
      answer: 'C) En el Paso 3',
      steps: [
        '**Paso 1: Auditar el conteo de envases (Paso 1).**\n• $3\\text{ kg}$ de fideos (en paquetes de $1\\text{ kg}$) $= 3$ unidades.\n• $2\\text{ L}$ de aceite (en envases de $\\frac{1}{2}\\text{ L}$) $= 2 : \\frac{1}{2} = 4$ envases.\n• $4\\text{ L}$ de leche (en envases de $1\\text{ L}$) $= 4$ unidades.\n**Paso 1 es correcto.**',
        '**Paso 2: Auditar el costo mínimo de fideos y aceite (Paso 2).**\n• Fideos ($3$ u): $1$ promo ($2$ u) $+\\, 1$ unitario $= 2.400 + 1.300 = \\$3.700$.\n• Aceite ($4$ u): $2$ promos ($2 \\times 2$ u) $= 2 \\cdot 3.400 = \\$6.800$.\n• Suma: $3.700 + 6.800 = \\$10.500$. **Paso 2 es correcto.**',
        '**Paso 3: Auditar el costo de la leche (aquí está el primer error).**\nPara comprar $4\\text{ L}$ de leche en promociones de **$2$ unidades**, corresponden **$4 : 2 = 2$ promociones**, no $4$:\n$$2 \\cdot 2.200 = \\$4.400 \\quad (\\text{no } 4 \\cdot 2.200 = \\$8.800)$$\nEl primer error se cometió **en el Paso 3** (Alternativa C).',
        '**Paso 4: Verificar el gasto mínimo verdadero.**\n$$10.500 + 4.400 = \\$14.900$$'
      ],
      demreTip: '**Estrategia DEMRE:** Cuando una tabla ofrece «promoción por $2$ unidades», anota al lado el número de **pares** (*cantidad* $\\div 2$) para no multiplicar el precio del par por el número de unidades sueltas.\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Es frecuente dudar de los $4$ envases de aceite, pero $4 \\times \\frac{1}{2}\\text{ L} = 2\\text{ L}$ es exacto.\n• **Opción B (Paso 2):** Tanto el desglose de fideos ($2.400 + 1.300 = 3.700$) como el de aceite ($2 \\cdot 3.400 = 6.800$) están correctos.\n• **Opción D (Paso 4):** Con el monto erróneo del Paso 3, la suma $10.500 + 8.800 = 19.300$ es aritméticamente correcta; el fallo vino del Paso 3.'
    },
    {
      id: 'g-1-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'El siguiente gráfico muestra los resultados mensuales (en millones de pesos) de una pyme durante el primer semestre. Valores positivos representan ganancias y valores negativos representan pérdidas. ¿Qué resultado debe obtener en **julio** para que el promedio mensual de los $7$ meses (enero a julio) sea exactamente de $+1$ millón de pesos?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 470 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de barras de resultados mensuales">
        <rect x="0" y="0" width="470" height="185" fill="#FFFFFF"/>
        <g stroke="#E5E7EB" stroke-width="0.9">
          <line x1="56" y1="24" x2="438" y2="24"/><line x1="56" y1="54" x2="438" y2="54"/>
          <line x1="56" y1="114" x2="438" y2="114"/><line x1="56" y1="144" x2="438" y2="144"/>
          <line x1="56" y1="159" x2="438" y2="159"/>
        </g>
        <line x1="56" y1="84" x2="442" y2="84" stroke="#111111" stroke-width="1.3"/>
        <line x1="56" y1="18" x2="56" y2="164" stroke="#111111" stroke-width="1.3"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#111111" text-anchor="end">
          <text x="49" y="27">+4</text><text x="49" y="57">+2</text>
          <text x="49" y="87">0</text><text x="49" y="117">−2</text>
          <text x="49" y="147">−4</text><text x="49" y="162">−5</text>
        </g>
        <text x="16" y="92" font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#111111" transform="rotate(-90 16 92)" text-anchor="middle">Millones CLP</text>
        <rect x="78" y="24" width="36" height="60" fill="#1B6B4A"/>
        <rect x="140" y="84" width="36" height="45" fill="#A61C1C"/>
        <rect x="202" y="54" width="36" height="30" fill="#1B6B4A"/>
        <rect x="264" y="84" width="36" height="75" fill="#A61C1C"/>
        <rect x="326" y="69" width="36" height="15" fill="#1B6B4A"/>
        <rect x="388" y="84" width="36" height="30" fill="#A61C1C"/>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9" font-weight="700" text-anchor="middle">
          <text x="96" y="19" fill="#1B6B4A">+4</text>
          <text x="158" y="141" fill="#A61C1C">−3</text>
          <text x="220" y="49" fill="#1B6B4A">+2</text>
          <text x="282" y="170" fill="#A61C1C">−5</text>
          <text x="344" y="64" fill="#1B6B4A">+1</text>
          <text x="406" y="126" fill="#A61C1C">−2</text>
        </g>
        <g font-family="IBM Plex Sans, sans-serif" font-size="9.2" fill="#111111" text-anchor="middle">
          <text x="96" y="181">Ene</text><text x="158" y="181">Feb</text>
          <text x="220" y="181">Mar</text><text x="282" y="181">Abr</text>
          <text x="344" y="181">May</text><text x="406" y="181">Jun</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: 'Una ganancia de $\\$4.000.000$' },
        { id: 'B', text: 'Una ganancia de $\\$7.000.000$' },
        { id: 'C', text: 'Una ganancia de $\\$10.000.000$' },
        { id: 'D', text: 'Una ganancia de $\\$13.000.000$' }
      ],
      correct: 'C',
      hint: 'Para que el promedio de $7$ meses sea $+1$ millón, la suma acumulada de enero a julio debe ser $+7$ millones.',
      answer: 'C) Una ganancia de $\\$10.000.000$',
      steps: [
        '**Paso 1: Leer y sumar los resultados mensuales del primer semestre (enero a junio).**\n$$S_6 = (+4) + (-3) + (+2) + (-5) + (+1) + (-2)$$\nAgrupando positivos y negativos:\n$$S_6 = (4 + 2 + 1) - (3 + 5 + 2) = 7 - 10 = -3\\text{ millones}$$',
        '**Paso 2: Determinar la suma acumulada exigida para los $7$ meses.**\nSi el promedio mensual de enero a julio debe ser $+1$ millón:\n$$\\dfrac{S_6 + x}{7} = +1 \\implies S_6 + x = 7 \\cdot 1 = +7\\text{ millones}$$',
        '**Paso 3: Despejar el resultado requerido en julio ($x$).**\n$$-3 + x = 7 \\implies x = 7 + 3 = +10\\text{ millones}$$\nPor lo tanto, requiere **una ganancia de $\\$10.000.000$** (Alternativa C).'
      ],
      demreTip: '**Estrategia DEMRE:** En problemas de promedio con un dato faltante, transforma de inmediato el promedio en **suma objetivo** (*promedio* $\\times$ *cantidad de datos*).\n\n**Análisis de distractores:**\n• **Opción A (\\$4.000.000):** Surge de restar $7 - 3 = 4$, olvidando que la suma acumulada es **negativa** ($-3$), no $+3$.\n• **Opción B (\\$7.000.000):** Corresponde solo a la suma total objetivo, sin compensar el déficit acumulado de $-3$ millones.\n• **Opción D (\\$13.000.000):** Resulta de contar erróneamente la pérdida de $-3$ millones como $-6$ millones ($7 + 6 = 13$).'
    }
  ]
};

export default ENTEROS_CHAPTER;
