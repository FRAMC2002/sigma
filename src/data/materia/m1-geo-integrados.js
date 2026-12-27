/**
 * Sigma PAES — Libro Digital Matemática M1 · Tomo III: Geometría
 * Capítulo 07: Problemas Integrados de Geometría
 */

const MAPA_TOMO3_SVG = `
<svg viewBox="0 0 760 166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa integrador de los 7 capítulos del Tomo III Geometría">
  <rect x="0" y="0" width="760" height="166" rx="10" fill="#FCFBF7" stroke="#D8CEBC" stroke-width="1.2"/>
  <text x="24" y="24" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#16382C" letter-spacing="0.06em">ARQUITECTURA INTEGRADORA · TOMO III GEOMETRÍA</text>

  <g font-family="IBM Plex Sans, sans-serif" text-anchor="middle">
    <rect x="24" y="40" width="166" height="48" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
    <text x="107" y="61" font-size="10.2" font-weight="700" fill="#16382C">Cap. 01–02 · 2D</text>
    <text x="107" y="77" font-size="9.2" fill="#3D3630">Pitágoras, P y áreas</text>

    <line x1="192" y1="64" x2="210" y2="64" stroke="#A67C37" stroke-width="1.8"/>
    <polygon points="214,64 207,60 207,68" fill="#A67C37"/>

    <rect x="216" y="40" width="166" height="48" rx="7" fill="#FAF7F0" stroke="#A67C37" stroke-width="1.2"/>
    <text x="299" y="61" font-size="10.2" font-weight="700" fill="#8C6528">Cap. 03–04 · 3D</text>
    <text x="299" y="77" font-size="9.2" fill="#3D3630">Área y volumen cuerpos</text>

    <line x1="384" y1="64" x2="402" y2="64" stroke="#A67C37" stroke-width="1.8"/>
    <polygon points="406,64 399,60 399,68" fill="#A67C37"/>

    <rect x="408" y="40" width="166" height="48" rx="7" fill="#EDF4F0" stroke="#16382C" stroke-width="1.2"/>
    <text x="491" y="61" font-size="10.2" font-weight="700" fill="#16382C">Cap. 05 · Plano</text>
    <text x="491" y="77" font-size="9.2" fill="#3D3630">Vectores e isometrías</text>

    <line x1="576" y1="64" x2="594" y2="64" stroke="#A67C37" stroke-width="1.8"/>
    <polygon points="598,64 591,60 591,68" fill="#A67C37"/>

    <rect x="600" y="40" width="136" height="48" rx="7" fill="#F9EFF1" stroke="#7D2638" stroke-width="1.2"/>
    <text x="668" y="61" font-size="10.2" font-weight="700" fill="#7D2638">Cap. 06 · Escala</text>
    <text x="668" y="77" font-size="9.2" fill="#3D3630">Semejanza y Tales</text>

    <rect x="108" y="106" width="544" height="42" rx="8" fill="#16382C"/>
    <text x="380" y="125" font-size="10.6" font-weight="700" fill="#FCFBF7">CAP. 07 · PROBLEMAS INTEGRADOS PAES M1 (ESCALA k → k² → k³ · 2D ↔ 3D · PLANO)</text>
    <text x="380" y="139" font-size="9.2" fill="#E6DEC8">Pitágoras + volumen · Isometrías + áreas · Tales + círculo · Porcentajes geométricos</text>
  </g>
</svg>`;

const GEO_INTEGRADOS_CHAPTER = {
  id: 'm1-geo-integrados',
  axisId: 'm1-geometria',
  chapterNum: '07',
  volumeTitle: 'Tomo III · Eje de Geometría',
  unit: 'Integración del eje',
  title: 'Problemas Integrados',
  symbol: '∑',
  includeAllAxisFormulas: true,
  subtitle: 'Síntesis completa del Tomo III: puentes 2D ↔ 3D, escalamiento lineal/superficial/cúbico (k, k², k³), isometrías con distancias y áreas, semejanza compuesta y detección de errores.',
  edition: 'Edición Sigma PAES · Admisión 2027',
  readingTime: '55–70 min',
  demreWeight: 'Cierre de eje (2–4 ítems integradores en M1)',
  symbology: [
    { symbol: '$k \\to k^2 \\to k^3$', reading: 'Cadena de escalamiento', meaning: 'Al escalar una figura o cuerpo por $k$: longitudes $\\times k$, áreas $\\times k^2$ y volúmenes $\\times k^3$.' },
    { symbol: '$A \\xrightarrow{\\sqrt{\\;}} k \\xrightarrow{(\\;)^3} V$', reading: 'Puente entre área y volumen', meaning: 'Para pasar de una razón de áreas a una de volúmenes, extrae $\\sqrt{\\;}$ primero y luego eleva al cubo.' },
    { symbol: '$V = a^3 \\iff A = 6a^2$', reading: 'Relación cubo 3D ↔ 2D', meaning: 'A partir de cualquiera de las dos medidas se obtiene la arista $a$ para hallar la otra.' },
    { symbol: '$d = \\sqrt{\\Delta x^2 + \\Delta y^2}$', reading: 'Módulo / Pitágoras en el plano', meaning: 'Conecta vectores, isometrías y triángulos rectángulos en coordenadas.' },
    { symbol: '$P\' = T \\circ R \\circ S(P)$', reading: 'Composición de isometrías', meaning: 'Se conserva el área y el perímetro de la figura original en toda la secuencia.' },
    { symbol: '$1\\text{ m}^2 = 10^4\\text{ cm}^2,\\; 1\\text{ m}^3 = 10^6\\text{ cm}^3$', reading: 'Tabla rápida de potencias', meaning: 'Evita errores de coma al mezclar pintura (área) y llenado (volumen).' },
    { symbol: '$\\sim$ vs. $\\cong$', reading: 'Semejanza vs. congruencia', meaning: 'Isometrías producen **congruencia** ($k = 1$); homotecias/escalas producen **semejanza** ($k \\neq 1$).'},
    { symbol: '$\\text{Paso } k$', reading: 'Etapa de un procedimiento', meaning: 'En ítems de Argumentar, valida cada paso de manera independiente.' }
  ],
  objectives: [
    'Transitar con seguridad entre **longitud ($k$), área ($k^2$) y volumen ($k^3$)** en un mismo problema.',
    'Combinar **Pitágoras** con áreas de prismas, cilindros, trapecios y rombos.',
    'Resolver problemas de **sólidos inscritos y huecos** integrando círculo, cuadrado, área y volumen.',
    'Aplicar **isometrías** junto con distancia entre puntos, perímetro y área en el plano cartesiano.',
    'Identificar qué herramienta geométrica conviene y detectar el **primer error** en procedimientos completos.'
  ],
  sections: [
    {
      id: 'sec-7-1',
      num: '7.1',
      title: 'Mapa integrador del Tomo III',
      summary: 'Cómo reconocer en segundos qué combinación de herramientas exige un problema.',
      blocks: [
        {
          type: 'svg',
          caption: 'Figura 7.1 — Conexión entre todos los capítulos de Geometría PAES M1.',
          markup: MAPA_TOMO3_SVG
        },
        {
          type: 'table',
          caption: 'Tabla 7.1 — Señales del enunciado para elegir tu estrategia',
          headers: ['Pista en el enunciado', 'Herramientas combinadas', 'Capítulos'],
          rows: [
            ['«Pintar una caja cuyo volumen es $V$»', 'Raíz cúbica + área total', 'Cap. 03 + 04'],
            ['«Diagonal de base o lado oblicuo para hallar área»', 'Pitágoras + áreas planas', 'Cap. 01 + 02'],
            ['«Si la maqueta se amplía al triple, ¿cuánta pintura/agua?»', 'Escalamiento $k^2$ y $k^3$', 'Cap. 02 + 04 + 06'],
            ['«Área de un triángulo tras rotarlo y trasladarlo»', 'Invariancia isométrica + área', 'Cap. 02 + 05']
          ]
        }
      ]
    },
    {
      id: 'sec-7-2',
      num: '7.2',
      title: 'Puente 2D ↔ 3D: pasar entre arista, área y volumen',
      summary: 'Un problema típico del DEMRE te da el volumen para pedirte el costo de pintar las caras.',
      blocks: [
        {
          type: 'formula',
          label: 'Cadena de conversión en un cubo',
          text: '$$V \\;\\xrightarrow{\\;a = \\sqrt[3]{V}\\;}\\; a \\;\\xrightarrow{\\;A = 6a^2\\;}\\; A_{\\text{total}} \\qquad \\text{y} \\qquad D = a\\sqrt{3}$$'
        }
      ]
    },
    {
      id: 'sec-7-3',
      num: '7.3',
      title: 'La triple ley del escalamiento: k, k² y k³',
      summary: 'Distingue siempre cuántas dimensiones multiplica el fenómeno.',
      blocks: [
        {
          type: 'list',
          items: [
            '**$1$ dimensión ($\\times k$):** cercar, enmarcar, perímetro, altura, radio, diagonal, distancia en mapa.',
            '**$2$ dimensiones ($\\times k^2$):** pintar, forrar, empapelar, embaldosar, área superficial, sección transversal.',
            '**$3$ dimensiones ($\\times k^3$):** llenar de agua, masa de un mismo material, capacidad en litros, concreto macizo.'
          ]
        }
      ]
    },
    {
      id: 'sec-7-4',
      num: '7.4',
      title: 'Isometrías integradas con distancia y áreas en el plano',
      summary: 'Las isometrías no alteran perímetros ni áreas, pero sí coordenadas.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando te piden la **distancia** entre un punto original $P$ y su imagen $P\'$, usa Pitágoras: $d(P, P\') = |\\vec{v}|$ en traslaciones, o $\\sqrt{2}\\cdot r$ en rotaciones de $90^\\circ$ (con $r = d(P, C)$). Y si te piden el **área** de la figura transformada, calcula directamente sobre la figura original.'
        }
      ]
    },
    {
      id: 'sec-7-5',
      num: '7.5',
      title: 'Tales, Pitágoras y porcentajes en figuras compuestas',
      summary: 'Cómo combinar razones proporcionales con geometría métrica.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Muchos problemas de Corte Puntaje Nacional piden combinar **dos relaciones**: por ejemplo, usar Pitágoras para encontrar la altura de un triángulo o trapecio y luego aplicar Tales para escalarlo, o expresar un cambio porcentual de largo y ancho como producto de factores decimales ($1{,}2 \\cdot 0{,}8 = 0{,}96$).'
        }
      ]
    },
    {
      id: 'sec-7-6',
      num: '7.6',
      title: 'Checklist maestro antes de cerrar el Tomo III',
      summary: 'Las 4 verificaciones que salvan puntos seguros en Geometría PAES M1.',
      blocks: [
        {
          type: 'list',
          items: [
            '**1. Radio vs. diámetro:** ¿dividiste $d$ por $2$ antes de elevar al cuadrado en $\\pi r^2$ o $\\pi r^2 h$?',
            '**2. Unidades consistentes:** ¿convertiste $\\text{cm} \\leftrightarrow \\text{m} \\leftrightarrow \\text{km}$ y $\\text{cm}^3 \\leftrightarrow \\text{L} \\leftrightarrow \\text{m}^3$?',
            '**3. Tapas y caras ocultas:** ¿la caja o estanque tiene $2$, $1$ o $0$ tapas?',
            '**4. Pregunta exacta:** ¿piden perímetro, área lateral, área total, volumen o la variación porcentual?'
          ]
        }
      ]
    }
  ],
  workedExamples: [
    {
      id: 'we-geo7-1',
      code: 'E7.1',
      title: 'De volumen a costo de pintura en un cubo',
      difficulty: 'Básico',
      statement: 'Un depósito cúbico **cerrado** tiene una capacidad de $1.000$ litros ($1\\text{ m}^3$). Si pintar cada $\\text{m}^2$ cuesta \\$2.500, ¿cuánto cuesta pintar toda su superficie exterior?',
      steps: [
        'Desde el volumen $a^3 = 1\\text{ m}^3$, obtenemos $a = 1\\text{ m}$.',
        'Área total ($6$ caras): $6 \\cdot 1^2 = 6\\text{ m}^2$.',
        'Costo total: $6 \\cdot \\$2.500 = \\$15.000$.'
      ],
      answer: '\\$15.000',
      takeaway: 'En cubos siempre puedes pasar de volumen a área via $a = \\sqrt[3]{V}$.'
    },
    {
      id: 'we-geo7-2',
      code: 'E7.2',
      title: 'Distancia recorrida por un punto al rotar 90°',
      difficulty: 'Intermedio',
      statement: 'El punto $P(4, 3)$ se rota $+90^\\circ$ en torno al origen llegando a $P\'$. ¿Cuál es la distancia en línea recta entre $P$ y $P\'$?',
      steps: [
        'Rotación $+90^\\circ$: $P\' = (-3, 4)$.',
        'Distancia $d(P, P\') = \\sqrt{(-3 - 4)^2 + (4 - 3)^2} = \\sqrt{49 + 1} = \\sqrt{50} = 5\\sqrt{2}$.',
        '(Verificación: radio $r = \\sqrt{4^2 + 3^2} = 5$; al rotar $90^\\circ$ la cuerda mide $r\\sqrt{2} = 5\\sqrt{2}$.)'
      ],
      answer: '$5\\sqrt{2}$',
      takeaway: 'Un giro de $90^\\circ$ forma siempre un triángulo rectángulo isósceles de cateto $r$ e hipotenusa $r\\sqrt{2}$.'
    },
    {
      id: 'we-geo7-3',
      code: 'E7.3',
      title: 'Pitágoras + área en un prisma de base romboidal',
      difficulty: 'Intermedio',
      statement: 'Un prisma recto tiene altura $10\\text{ cm}$ y su base es un rombo de diagonales $6\\text{ cm}$ y $8\\text{ cm}$. Calcula su **volumen** y su **área lateral**.',
      steps: [
        'Área de la base (rombo): $A_{\\text{base}} = \\frac{6 \\cdot 8}{2} = 24\\text{ cm}^2$. Volumen: $V = 24 \\cdot 10 = 240\\text{ cm}^3$.',
        'Lado del rombo por Pitágoras con las mitades ($3$ y $4$): $L = 5\\text{ cm}$.',
        'Perímetro basal: $4 \\cdot 5 = 20\\text{ cm}$. Área lateral: $20 \\cdot 10 = 200\\text{ cm}^2$.'
      ],
      answer: '$V = 240\\text{ cm}^3$; $A_{\\text{lat}} = 200\\text{ cm}^2$',
      takeaway: 'Integra tres capítulos en uno: Pitágoras (lado), Área plana (rombo) y Cuerpos 3D.'
    },
    {
      id: 'we-geo7-4',
      code: 'E7.4',
      title: 'Cilindro escalado en radio y altura',
      difficulty: 'Tipo PAES',
      statement: 'Si un cilindro reduce su radio en un $20\\%$ y aumenta su altura en un $25\\%$, ¿en qué porcentaje varía su **volumen**?',
      steps: [
        'Factor de radio: $f_r = 0{,}8 \\implies f_r^2 = 0{,}64$.',
        'Factor de altura: $f_h = 1{,}25$.',
        'Factor total del volumen: $0{,}64 \\cdot 1{,}25 = 0{,}80 = 80\\%$. Disminuye un $20\\%$.'
      ],
      answer: 'Disminuye un $20\\%$',
      takeaway: 'En el volumen cilíndrico, el factor del radio **se eleva al cuadrado** antes de multiplicar por la altura.'
    },
    {
      id: 'we-geo7-5',
      code: 'E7.5',
      title: 'Escala de un mapa + área de un parque',
      difficulty: 'Tipo PAES',
      statement: 'En un plano a escala $1 : 500$, un parque rectangular de $4\\text{ cm} \\times 6\\text{ cm}$ tiene una piscina circular de diámetro $1\\text{ cm}$ en el plano. ¿Cuántos $\\text{m}^2$ de **área verde** (sin piscina) tiene realmente el parque? (Usa $\\pi \\approx 3$.)',
      steps: [
        'Escala $1 : 500 \\implies 1\\text{ cm} = 5\\text{ m}$.',
        'Parque real: $20\\text{ m} \\times 30\\text{ m} = 600\\text{ m}^2$.',
        'Piscina real: diámetro $= 5\\text{ m} \\implies r = 2{,}5\\text{ m} \\implies A = 3 \\cdot (2{,}5)^2 = 18{,}75\\text{ m}^2$.',
        'Área verde: $600 - 18{,}75 = 581{,}25\\text{ m}^2$.'
      ],
      answer: '$581{,}25\\text{ m}^2$',
      takeaway: 'Convierte **todas** las longitudes a metros reales al principio y evita conversiones cuadradas complicadas.'
    }
  ],
  demreQuestionIds: ['M1-ST-49', 'M1-2026-52', 'M1-USS26-45', 'M1-USS26-47'],
  traps: [
    {
      title: 'Olvidar convertir el área a la escala al cuadrado',
      wrong: 'En un plano $1 : 100$, un patio de $10\\text{ cm}^2$ tiene $1.000\\text{ cm}^2$ reales.',
      right: 'Tiene $10 \\cdot 100^2 = 100.000\\text{ cm}^2 = 10\\text{ m}^2$.',
      explanation: 'Siempre eleva $k$ al cuadrado para superficies y al cubo para volúmenes.'
    },
    {
      title: 'Confundir el efecto de duplicar un lado en área vs. volumen',
      wrong: 'Un cubo al doble de arista cuesta $2$ veces más pintar y guarda $4$ veces más agua.',
      right: 'Cuesta **$4$ veces** más pintar ($2^2$) y guarda **$8$ veces** más agua ($2^3$).',
      explanation: 'Superficie = 2D ($k^2$); capacidad = 3D ($k^3$).'
    },
    {
      title: 'Usar la diagonal del cubo como si fuera la diagonal de una cara',
      wrong: 'Cubo de arista $a$: diagonal interior $D = a\\sqrt{2}$.',
      right: 'Diagonal de una cara $d_c = a\\sqrt{2}$; diagonal interior del cubo $D = a\\sqrt{3}$.',
      explanation: 'La diagonal espacial cruza $3$ dimensiones: $\\sqrt{a^2 + a^2 + a^2} = a\\sqrt{3}$.'
    },
    {
      title: 'Creer que dos transformaciones isométricas no cambian coordenadas',
      wrong: 'Si el área no cambia, el vértice $A$ sigue en el mismo lugar.',
      right: 'Las isometrías conservan **medidas**, pero **cambian la posición** (y la reflexión invierte orientación).',
      explanation: 'Diferencia entre invariantes métricos (área, perímetro, ángulos) y posición en el plano.'
    }
  ],
  formulas: [
    {
      groupTitle: 'Integración 1. Cadena de escalamiento k → k² → k³',
      items: [
        { name: 'Longitudes / perímetros', expr: '$L\' = k \\cdot L$', note: 'Escala lineal ($1$D).' },
        { name: 'Áreas / superficies', expr: '$A\' = k^2 \\cdot A$', note: 'Escala cuadrática ($2$D).' },
        { name: 'Volúmenes / capacidades', expr: '$V\' = k^3 \\cdot V$', note: 'Escala cúbica ($3$D).' },
        { name: 'De área a volumen', expr: '$\\dfrac{V_2}{V_1} = \\left(\\sqrt{\\dfrac{A_2}{A_1}}\\right)^3$', note: 'Primero raíz, luego cubo.' }
      ]
    },
    {
      groupTitle: 'Integración 2. Puente cubo y paralelepípedo (2D ↔ 3D)',
      items: [
        { name: 'Cubo: arista desde $V$', expr: '$a = \\sqrt[3]{V} \\implies A = 6a^2$', note: 'Luego $D = a\\sqrt{3}$.' },
        { name: 'Cubo: arista desde $A$', expr: '$a = \\sqrt{\\dfrac{A}{6}} \\implies V = a^3$', note: '6 caras cuadradas.' },
        { name: 'Caja: diagonal espacial', expr: '$D = \\sqrt{a^2 + b^2 + c^2}$', note: 'Pitágoras 3D.' },
        { name: 'Espacio libre cubo − cilindro', expr: '$a^2 h\\left(1 - \\dfrac{\\pi}{4}\\right)$', note: 'Aproximadamente $21{,}5\\%$.' }
      ]
    },
    {
      groupTitle: 'Integración 3. Isometrías y geometría métrica',
      items: [
        { name: 'Distancia en traslación', expr: '$d(P, P\') = |\\vec{v}| = \\sqrt{v_x^2 + v_y^2}$', note: 'Módulo del vector.' },
        { name: 'Cuerda en rotación de $90^\\circ$', expr: '$d(P, P\') = r\\sqrt{2}$', note: '$r = d(P, C)$.' },
        { name: 'Cuerda en rotación de $180^\\circ$', expr: '$d(P, P\') = 2r$', note: 'Diámetro del giro.' },
        { name: 'Invariantes isométricos', expr: '$P\' = P,\\quad A\' = A,\\quad \\alpha\' = \\alpha$', note: 'Solo cambia posición/orientación.' }
      ]
    },
    {
      groupTitle: 'Integración 4. Conversiones críticas de unidades',
      items: [
        { name: 'Longitud', expr: '$1\\text{ m} = 10^2\\text{ cm},\\quad 1\\text{ km} = 10^5\\text{ cm}$', note: 'Útil en escalas.' },
        { name: 'Área', expr: '$1\\text{ m}^2 = 10^4\\text{ cm}^2,\\quad 1\\text{ ha} = 10^4\\text{ m}^2$', note: 'Factor al cuadrado.' },
        { name: 'Volumen ↔ Litros', expr: '$1\\text{ L} = 10^3\\text{ cm}^3,\\quad 1\\text{ m}^3 = 10^3\\text{ L}$', note: 'Factor al cubo.' },
        { name: 'Metro cúbico a cm³', expr: '$1\\text{ m}^3 = 10^6\\text{ cm}^3$', note: 'Un millón de cm³.' }
      ]
    },
    {
      groupTitle: 'Integración 5. Variaciones porcentuales geométricas',
      items: [
        { name: 'Círculo: radio $+p\\%$', expr: '$A\' = \\left(1 + \\dfrac{p}{100}\\right)^2 A$', note: 'Aumenta $2p + p^2/100$ %.' },
        { name: 'Rectángulo: lados $\\times f_1, f_2$', expr: '$A\' = f_1 \\cdot f_2 \\cdot A$', note: 'Subir y bajar $p\\%$ siempre baja.' },
        { name: 'Caja: lados $\\times f_1, f_2, f_3$', expr: '$V\' = f_1 \\cdot f_2 \\cdot f_3 \\cdot V$', note: 'Multiplicar, nunca sumar.' },
        { name: 'Cilindro: $r \\times f_r,\\; h \\times f_h$', expr: '$V\' = f_r^2 \\cdot f_h \\cdot V$', note: 'Radio influye al cuadrado.' }
      ]
    },
    {
      groupTitle: 'Integración 6. Verificación rápida PAES M1',
      items: [
        { name: 'Radio vs. diámetro', expr: '$r = \\dfrac{d}{2}$', note: 'Revisar antes de elevar.' },
        { name: 'Tales con bases paralelas', expr: '$\\dfrac{AD}{AB} = \\dfrac{DE}{BC}$', note: 'Lado completo, no $DB$.' },
        { name: 'Tapas del cuerpo', expr: '$2 \\text{ cerrado},\\; 1 \\text{ abierto},\\; 0 \\text{ tubo}$', note: 'Leer bien el contexto.' },
        { name: 'Redondeo en compras', expr: '$\\lceil n \\rceil$', note: 'Tarros/cajas siempre hacia arriba.' }
      ]
    }
  ],
  quickCheck: [
    {
      id: 'qc-geo7-1',
      prompt: 'Una caja cúbica cerrada tiene volumen $27\\text{ m}^3$. ¿Cuál es su área total?',
      options: [
        { id: 'A', text: '$27\\text{ m}^2$' },
        { id: 'B', text: '$36\\text{ m}^2$' },
        { id: 'C', text: '$54\\text{ m}^2$' },
        { id: 'D', text: '$81\\text{ m}^2$' }
      ],
      correct: 'C',
      explanation: '$a = \\sqrt[3]{27} = 3\\text{ m} \\implies A = 6 \\cdot 3^2 = 54\\text{ m}^2$.'
    },
    {
      id: 'qc-geo7-2',
      prompt: 'Si todas las dimensiones de una maqueta se multiplican por $3$, su área superficial se multiplica por:',
      options: [
        { id: 'A', text: '$3$' },
        { id: 'B', text: '$6$' },
        { id: 'C', text: '$9$' },
        { id: 'D', text: '$27$' }
      ],
      correct: 'C',
      explanation: 'Superficie escala como $k^2 = 3^2 = 9$ (el volumen por $3^3 = 27$).'
    },
    {
      id: 'qc-geo7-3',
      prompt: 'Un punto $P(3, 0)$ se rota $+90^\\circ$ en torno al origen hasta $P\'(0, 3)$. ¿Cuál es la distancia $d(P, P\')$?',
      options: [
        { id: 'A', text: '$3$' },
        { id: 'B', text: '$3\\sqrt{2}$' },
        { id: 'C', text: '$6$' },
        { id: 'D', text: '$3\\sqrt{3}$' }
      ],
      correct: 'B',
      explanation: '$d = \\sqrt{3^2 + 3^2} = 3\\sqrt{2}$.'
    }
  ],
  guideTheory: {
    objective: 'Integrar todos los contenidos del Eje de Geometría (Pitágoras, perímetros y áreas, área y volumen de cuerpos, isometrías y semejanza/Tales) en problemas compuestos tipo PAES M1.',
    intro: 'Esta guía final del Tomo III reúne los puentes clave entre **2D, 3D, plano cartesiano y escalas**. Revisa siempre en qué dimensión ($1$D, $2$D o $3$D) está la pregunta.',
    sections: [
      {
        num: '0.1',
        title: 'Triple ley de escalamiento y puente 2D ↔ 3D',
        layout: 'side',
        items: [
          {
            type: 'bullets',
            items: [
              '**$1$D ($\\times k$):** lados, perímetros, radios, diagonales.',
              '**$2$D ($\\times k^2$):** áreas planas, pintura, forros, mapas.',
              '**$3$D ($\\times k^3$):** volumen, litros, concreto, capacidad.'
            ]
          },
          {
            type: 'boxed',
            formula: '$$L \\propto k, \\quad A \\propto k^2, \\quad V \\propto k^3$$',
            note: 'De área a volumen: saca $\\sqrt{\\;}$ primero y luego eleva al cubo.'
          }
        ],
        sideSvg: `<svg viewBox="0 0 218 118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dos cubos en razón 1:2 mostrando escalamiento de arista, área y volumen">
          <rect width="218" height="118" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
          <!-- Cubo 1 -->
          <rect x="28" y="64" width="24" height="24" fill="#EFEFEF" stroke="#111111" stroke-width="1.2"/>
          <polygon points="28,64 38,56 62,56 52,64" fill="#FFFFFF" stroke="#111111" stroke-width="1.1"/>
          <polygon points="52,64 62,56 62,80 52,88" fill="#D5D5D5" stroke="#111111" stroke-width="1.1"/>
          <text x="45" y="104" text-anchor="middle" font-family="sans-serif" font-size="8.2" font-weight="700">a = 1 (V=1)</text>
          <!-- Flecha -->
          <line x1="74" y1="68" x2="104" y2="68" stroke="#111111" stroke-width="1.4"/>
          <polygon points="109,68 102,64 102,72" fill="#111111"/>
          <text x="90" y="61" text-anchor="middle" font-family="sans-serif" font-size="8">k = 2</text>
          <!-- Cubo 2 -->
          <rect x="118" y="40" width="48" height="48" fill="#EFEFEF" stroke="#111111" stroke-width="1.2"/>
          <polygon points="118,40 138,24 186,24 166,40" fill="#FFFFFF" stroke="#111111" stroke-width="1.1"/>
          <polygon points="166,40 186,24 186,72 166,88" fill="#D5D5D5" stroke="#111111" stroke-width="1.1"/>
          <text x="152" y="104" text-anchor="middle" font-family="sans-serif" font-size="8.2" font-weight="700">a = 2 (A×4, V×8)</text>
        </svg>`,
        sideCaption: 'Duplicar la arista cuadruplica el área y octuplica el volumen.'
      },
      {
        num: '0.2',
        title: 'Equivalencias rápidas de unidades',
        items: [
          {
            type: 'table',
            caption: 'Tabla 0.1 — Conversión según dimensión',
            headers: ['Dimensión', 'Equivalencia clave'],
            rows: [
              ['Longitud ($1$D)', '$1\\text{ m} = 10^2\\text{ cm},\\quad 1\\text{ km} = 10^5\\text{ cm}$'],
              ['Superficie ($2$D)', '$1\\text{ m}^2 = 10^4\\text{ cm}^2,\\quad 1\\text{ ha} = 10^4\\text{ m}^2$'],
              ['Volumen ($3$D)', '$1\\text{ L} = 10^3\\text{ cm}^3,\\quad 1\\text{ m}^3 = 10^3\\text{ L} = 10^6\\text{ cm}^3$']
            ]
          }
        ]
      }
    ],
    criticalTips: [
      '**No calcules áreas después de rotar o reflejar:** las isometrías conservan área y perímetro, así que trabaja en la figura original.',
      '**En cilindros inscritos en cubos de arista $a$**, el cilindro ocupa siempre $\\frac{\\pi}{4} \\approx 78{,}5\\%$ y queda libre $1 - \\frac{\\pi}{4} \\approx 21{,}5\\%$.',
      '**Recuerda:** el **Formulario** de este capítulo compila **todas** las fórmulas del Tomo III (Capítulos 01 al 07) en un solo lugar.'
    ]
  },
  guideExercises: [
    {
      id: 'g-geo7-1',
      num: 1,
      level: 'Básico',
      habilidad: 'Resolver problemas',
      statement: 'Una caja cúbica **cerrada** tiene un volumen de $343\\text{ cm}^3$. ¿Cuál es su **área superficial total**?',
      options: [
        { id: 'A', text: '$49\\text{ cm}^2$' },
        { id: 'B', text: '$196\\text{ cm}^2$' },
        { id: 'C', text: '$245\\text{ cm}^2$' },
        { id: 'D', text: '$294\\text{ cm}^2$' }
      ],
      correct: 'D',
      hint: 'Halla la arista $a = \\sqrt[3]{343} = 7\\text{ cm}$ y calcula $6a^2$.',
      answer: '$294\\text{ cm}^2$',
      steps: [
        '**Paso 1: Obtener la arista desde el volumen.**\n$$a = \\sqrt[3]{343} = 7\\text{ cm}$$ (porque $7^3 = 49 \\cdot 7 = 343$).',
        '**Paso 2: Calcular el área total ($6$ caras).**\n$$A_{\\text{total}} = 6 \\cdot 7^2 = 6 \\cdot 49 = 294\\text{ cm}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** $6 \\cdot 49 = 6(50 - 1) = 300 - 6 = 294$.\n\n**Análisis de distractores:**\n• **Opción A ($49$):** Área de **una sola** cara.\n• **Opción B ($196$):** Área lateral ($4$ caras).\n• **Opción C ($245$):** Caja sin tapa ($5$ caras).'
    },
    {
      id: 'g-geo7-2',
      num: 2,
      level: 'Básico',
      habilidad: 'Representar',
      statement: 'En el plano cartesiano, el punto $P(1, 2)$ se traslada según $\\vec{v} = (3, 4)$ hasta $P\'$, y luego $P\'$ se traslada según $\\vec{w} = (3, -4)$ hasta $P\'\'$. ¿Cuál es la distancia $d(P, P\'\')$?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 136" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dos traslaciones consecutivas desde P hasta P''">
        <rect width="218" height="136" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="20" y1="108" x2="200" y2="108" stroke="#111111" stroke-width="1"/>
        <line x1="36" y1="124" x2="36" y2="12" stroke="#111111" stroke-width="1"/>
        <line x1="56" y1="78" x2="112" y2="26" stroke="#111111" stroke-width="1.6"/>
        <line x1="112" y1="26" x2="168" y2="78" stroke="#111111" stroke-width="1.6"/>
        <line x1="56" y1="78" x2="168" y2="78" stroke="#666666" stroke-width="1.2" stroke-dasharray="4 3"/>
        <circle cx="56" cy="78" r="3" fill="#111111"/>
        <circle cx="112" cy="26" r="3" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <circle cx="168" cy="78" r="3" fill="#111111"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="56" y="94">P</text><text x="112" y="19">P'</text><text x="168" y="94">P''</text>
          <text x="112" y="72" font-weight="400">d = ?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$5$' },
        { id: 'B', text: '$6$' },
        { id: 'C', text: '$8$' },
        { id: 'D', text: '$10$' }
      ],
      correct: 'B',
      hint: 'Suma ambos vectores: $\\vec{v} + \\vec{w} = (6, 0)$.',
      answer: '$6$',
      steps: [
        '**Paso 1: Obtener el vector total.**\n$$\\vec{v} + \\vec{w} = (3 + 3,\\; 4 + (-4)) = (6, 0)$$',
        '**Paso 2: Calcular su módulo.**\n$$d(P, P\'\') = |(6, 0)| = \\sqrt{6^2 + 0^2} = 6$$'
      ],
      demreTip: '**Estrategia DEMRE:** No confundas la **distancia total recorrida** ($|\\vec{v}| + |\\vec{w}| = 5 + 5 = 10$) con la **distancia en línea recta** ($|\\vec{v} + \\vec{w}| = 6$).\n\n**Análisis de distractores:**\n• **Opción A ($5$):** Módulo de un solo vector.\n• **Opción C ($8$):** Suma los desplazamientos verticales ($4 + 4$).\n• **Opción D ($10$):** Suma los largos de ambos tramos en vez del vector resultante.'
    },
    {
      id: 'g-geo7-3',
      num: 3,
      level: 'Intermedio',
      habilidad: 'Resolver problemas',
      statement: 'Un prisma recto tiene altura $12\\text{ cm}$ y su base es un **rombo** cuyas diagonales miden $10\\text{ cm}$ y $24\\text{ cm}$. ¿Cuál es su **área lateral**?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 210 142" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Base en forma de rombo de diagonales 10 y 24 cm">
        <rect width="210" height="142" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <polygon points="105,22 178,66 105,110 32,66" fill="#F2F2F2" stroke="#111111" stroke-width="1.5"/>
        <line x1="32" y1="66" x2="178" y2="66" stroke="#666666" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="105" y1="22" x2="105" y2="110" stroke="#666666" stroke-width="1" stroke-dasharray="3 3"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111" text-anchor="middle">
          <text x="105" y="130">Base rombo: D = 24, d = 10</text>
          <text x="148" y="40">L = ?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$480\\text{ cm}^2$' },
        { id: 'B', text: '$624\\text{ cm}^2$' },
        { id: 'C', text: '$816\\text{ cm}^2$' },
        { id: 'D', text: '$1.440\\text{ cm}^2$' }
      ],
      correct: 'B',
      hint: 'Usa las mitades de las diagonales ($5$ y $12$) para hallar el lado del rombo ($13\\text{ cm}$); luego $A_{\\text{lat}} = 4 \\cdot 13 \\cdot 12$.',
      answer: '$624\\text{ cm}^2$',
      steps: [
        '**Paso 1: Hallar el lado $L$ del rombo por Pitágoras.**\nCatetos: $5\\text{ cm}$ y $12\\text{ cm}$.\n$$L = \\sqrt{5^2 + 12^2} = 13\\text{ cm}$$',
        '**Paso 2: Calcular el perímetro basal.**\n$$P_{\\text{base}} = 4 \\cdot 13 = 52\\text{ cm}$$',
        '**Paso 3: Calcular el área lateral.**\n$$A_{\\text{lat}} = P_{\\text{base}} \\cdot h = 52 \\cdot 12 = 624\\text{ cm}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** $52 \\cdot 12 = 52(10 + 2) = 520 + 104 = 624$.\n\n**Análisis de distractores:**\n• **Opción A ($480$):** Usa lado $10$ en lugar de $13$.\n• **Opción C ($816$):** Suma el área de la base ($120$) al área lateral ($624 + 240 = 864$ o error).\n• **Opción D ($1.440$):** Corresponde al **volumen** ($V = 120 \\cdot 12 = 1.440\\text{ cm}^3$).'
    },
    {
      id: 'g-geo7-4',
      num: 4,
      level: 'Intermedio',
      habilidad: 'Representar',
      statement: 'En el rectángulo $ABCD$ de la figura, $AB = 12\\text{ cm}$ y $BC = 5\\text{ cm}$. El rectángulo contiene un **círculo de diámetro $5\\text{ cm}$** tangente a $AD$, $AB$ y $DC$. ¿Cuál es el **área sombreada** fuera del círculo y cuánto mide la **diagonal** $AC$?',
      figureLayout: 'wide',
      figureSvg: `<svg viewBox="0 0 430 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rectángulo de 12 por 5 cm con círculo de diámetro 5 cm y diagonal">
        <rect width="430" height="124" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <rect x="85" y="20" width="240" height="80" fill="#D5D5D5" stroke="#111111" stroke-width="1.5"/>
        <circle cx="125" cy="60" r="40" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <line x1="85" y1="100" x2="325" y2="20" stroke="#111111" stroke-width="1.2" stroke-dasharray="4 3"/>
        <g font-family="sans-serif" font-size="9.5" font-weight="700" fill="#111111">
          <text x="205" y="116" text-anchor="middle">12 cm</text>
          <text x="76" y="63" text-anchor="end">5 cm</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$(60 - 6{,}25\\pi)\\text{ cm}^2$; $d = 13\\text{ cm}$' },
        { id: 'B', text: '$(60 - 25\\pi)\\text{ cm}^2$; $d = 13\\text{ cm}$' },
        { id: 'C', text: '$(60 - 6{,}25\\pi)\\text{ cm}^2$; $d = 17\\text{ cm}$' },
        { id: 'D', text: '$(34 - 6{,}25\\pi)\\text{ cm}^2$; $d = 13\\text{ cm}$' }
      ],
      correct: 'A',
      hint: 'Radio $= 2{,}5\\text{ cm} \\implies r^2 = 6{,}25$. Diagonal por trío $5-12-13$.',
      answer: '$(60 - 6{,}25\\pi)\\text{ cm}^2$; $d = 13\\text{ cm}$',
      steps: [
        '**Paso 1: Calcular el área del rectángulo y del círculo.**\n• $A_{\\text{rect}} = 12 \\cdot 5 = 60\\text{ cm}^2$.\n• Como el diámetro es $5$, el radio es $r = 2{,}5\\text{ cm} \\implies A_{\\text{círc}} = \\pi (2{,}5)^2 = 6{,}25\\pi\\text{ cm}^2$.\n• Región sombreada: $(60 - 6{,}25\\pi)\\text{ cm}^2$.',
        '**Paso 2: Calcular la diagonal $AC$ por Pitágoras.**\n$$d = \\sqrt{5^2 + 12^2} = 13\\text{ cm}$$'
      ],
      demreTip: '**Estrategia DEMRE:** En $60 - 25\\pi$ el resultado sería **negativo** ($25\\pi \\approx 78{,}5 > 60$), lo que descarta de inmediato la opción B.\n\n**Análisis de distractores:**\n• **Opción B:** Usa el diámetro ($5$) en vez del radio ($2{,}5$).\n• **Opción C:** Suma $5 + 12 = 17$ en vez de aplicar Pitágoras.\n• **Opción D:** Usa el perímetro del rectángulo ($34$) en lugar del área ($60$).'
    },
    {
      id: 'g-geo7-5',
      num: 5,
      level: 'Intermedio',
      habilidad: 'Argumentar',
      statement: 'Un estudiante busca el volumen de una maqueta a escala $1 : 10$ cuya capacidad **real** es $2\\text{ m}^3$:\n\n**Paso 1:** Convierte $2\\text{ m}^3 = 2.000\\text{ L}$.\n**Paso 2:** Observa que la escala lineal es $1 : 10$, así que el factor de reducción es $k = \\frac{1}{10}$.\n**Paso 3:** Divide el volumen real por $10^2$: $\\frac{2.000}{100} = 20\\text{ L}$.\n**Paso 4:** Concluye que la maqueta tiene capacidad de $20\\text{ L}$.\n\n¿En qué paso cometió el **primer error**?',
      options: [
        { id: 'A', text: 'Paso 1' },
        { id: 'B', text: 'Paso 2' },
        { id: 'C', text: 'Paso 3' },
        { id: 'D', text: 'Paso 4' }
      ],
      correct: 'C',
      hint: 'Para escalar un **volumen**, ¿se divide por $10^2$ o por $10^3$?',
      answer: 'Paso 3',
      steps: [
        '**Paso 1 (Correcto):** $2\\text{ m}^3 = 2.000\\text{ L}$.',
        '**Paso 2 (Correcto):** El factor lineal es $k = \\frac{1}{10}$.',
        '**Paso 3 (PRIMER ERROR):** Dividió por $10^2 = 100$ (factor de **área**) en lugar de **$10^3 = 1.000$** (factor de **volumen**). Lo correcto es $\\frac{2.000}{1.000} = 2\\text{ L}$.',
        '**Paso 4 (Arrastre):** Solo reporta el valor erróneo del Paso 3.'
      ],
      demreTip: '**Estrategia DEMRE:** Cada vez que aparezca «capacidad / volumen / litros» con escala $1 : N$, encierra un **cubo** ($N^3$).\n\n**Análisis de distractores:**\n• **Opción A (Paso 1):** Conversión exacta.\n• **Opción B (Paso 2):** Factor lineal correcto.\n• **Opción D (Paso 4):** Solo transcribe el resultado anterior.'
    },
    {
      id: 'g-geo7-6',
      num: 6,
      level: 'Intermedio',
      habilidad: 'Modelar',
      statement: 'Un estanque cilíndrico tiene radio $r$ y altura $h$. Si se quiere duplicar su **volumen** manteniendo el **mismo radio $r$**, ¿qué se debe hacer con la altura? Y si en cambio se mantiene la **misma altura $h$**, ¿por cuánto debe multiplicarse el radio?',
      options: [
        { id: 'A', text: 'Duplicar $h$; multiplicar $r$ por $\\sqrt{2}$' },
        { id: 'B', text: 'Duplicar $h$; duplicar $r$' },
        { id: 'C', text: 'Cuadruplicar $h$; multiplicar $r$ por $\\sqrt{2}$' },
        { id: 'D', text: 'Multiplicar $h$ por $\\sqrt{2}$; duplicar $r$' }
      ],
      correct: 'A',
      hint: 'En $V = \\pi r^2 h$, $h$ tiene exponente $1$ y $r$ tiene exponente $2$.',
      answer: 'Duplicar $h$; multiplicar $r$ por $\\sqrt{2}$',
      steps: [
        '**Paso 1: Con $r$ constante.**\n$V\' = 2V \\implies \\pi r^2 h\' = 2\\pi r^2 h \\implies h\' = 2h$ (duplicar la altura).',
        '**Paso 2: Con $h$ constante.**\n$\\pi (r\')^2 h = 2\\pi r^2 h \\implies (r\')^2 = 2r^2 \\implies r\' = \\sqrt{2}\\,r$.'
      ],
      demreTip: '**Estrategia DEMRE:** Mira siempre los exponentes de la fórmula: para multiplicar por $2$ una variable de exponente $1$ usas $2$; de exponente $2$ usas $\\sqrt{2}$.\n\n**Análisis de distractores:**\n• **Opción B:** Duplicar $r$ **cuadruplica** el volumen.\n• **Opción C:** Cuadruplicar $h$ cuadruplica el volumen.\n• **Opción D:** Intercambia los efectos de $r$ y $h$.'
    },
    {
      id: 'g-geo7-7',
      num: 7,
      level: 'Tipo PAES',
      habilidad: 'Representar',
      statement: 'A una figura triangular de vértices $A(0, 0)$, $B(6, 0)$ y $C(0, 8)$ se le aplica una **rotación de $180^\\circ$** en el origen, seguida de una **traslación por $(5, -3)$**. ¿Cuál es el **perímetro** y el **área** del triángulo final?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 210 142" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo rectángulo de catetos 6 y 8 en el plano cartesiano">
        <rect width="210" height="142" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <line x1="20" y1="112" x2="195" y2="112" stroke="#111111" stroke-width="1"/>
        <line x1="48" y1="128" x2="48" y2="12" stroke="#111111" stroke-width="1"/>
        <polygon points="48,112 126,112 48,22" fill="#E6E6E6" stroke="#111111" stroke-width="1.5"/>
        <rect x="48" y="102" width="10" height="10" fill="none" stroke="#111111" stroke-width="0.9"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
          <text x="41" y="124" text-anchor="end">A(0,0)</text>
          <text x="128" y="124" text-anchor="middle">B(6,0)</text>
          <text x="42" y="25" text-anchor="end">C(0,8)</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$P = 24$; $A = 24$' },
        { id: 'B', text: '$P = 24$; $A = 48$' },
        { id: 'C', text: '$P = 14$; $A = 24$' },
        { id: 'D', text: '$P = 20$; $A = 24$' }
      ],
      correct: 'A',
      hint: 'Las isometrías no cambian ni $P$ ni $A$. Trío $6-8-10$ en el triángulo original.',
      answer: '$P = 24$; $A = 24$',
      steps: [
        '**Paso 1: Aplicar invariancia isométrica.**\nTanto la rotación como la traslación conservan perímetro y área.',
        '**Paso 2: Calcular hipotenusa, perímetro y área en $\\triangle ABC$.**\n• Catetos: $6$ y $8 \\implies$ hipotenusa $= \\sqrt{6^2 + 8^2} = 10$.\n• Perímetro: $6 + 8 + 10 = 24$.\n• Área: $\\frac{6 \\cdot 8}{2} = 24$.'
      ],
      demreTip: '**Estrategia DEMRE:** $(6, 8, 10)$ es uno de los dos únicos triángulos pitagóricos enteros cuya **área y perímetro tienen el mismo número** ($24$).\n\n**Análisis de distractores:**\n• **Opción B ($A = 48$):** Olvida dividir por $2$.\n• **Opción C ($P = 14$):** Suma solo los catetos ($6 + 8$).\n• **Opción D ($P = 20$):** Error al sumar la hipotenusa.'
    },
    {
      id: 'g-geo7-8',
      num: 8,
      level: 'Tipo PAES',
      habilidad: 'Resolver problemas',
      statement: 'Un prisma recto de base cuadrada de lado $a$ y altura $h$ se construye dentro de un plano a escala $1 : 10$. Si la **maqueta** tiene un área superficial total de $90\\text{ cm}^2$, ¿cuál es el área superficial **real** del prisma en $\\text{m}^2$?',
      options: [
        { id: 'A', text: '$0{,}09\\text{ m}^2$' },
        { id: 'B', text: '$0{,}9\\text{ m}^2$' },
        { id: 'C', text: '$9\\text{ m}^2$' },
        { id: 'D', text: '$90\\text{ m}^2$' }
      ],
      correct: 'B',
      hint: 'Multiplica $90\\text{ cm}^2$ por $k^2 = 10^2 = 100$ para obtener $9.000\\text{ cm}^2$, luego divide por $10.000$ para pasar a $\\text{m}^2$.',
      answer: '$0{,}9\\text{ m}^2$',
      steps: [
        '**Paso 1: Escalar el área por $k^2 = 10^2 = 100$.**\n$$A_{\\text{real}} = 90 \\cdot 100 = 9.000\\text{ cm}^2$$',
        '**Paso 2: Convertir de $\\text{cm}^2$ a $\\text{m}^2$ ($\\div 10.000$).**\n$$A_{\\text{real}} = \\frac{9.000}{10.000} = 0{,}9\\text{ m}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** En $1 : 10$, cada $1\\text{ cm}$ real son $0{,}1\\text{ m}$, así que $1\\text{ cm}^2 = 0{,}01\\text{ m}^2$: $90 \\cdot 0{,}01 = 0{,}9\\text{ m}^2$.\n\n**Análisis de distractores:**\n• **Opción A ($0{,}09$):** Escala por $k = 10$ en vez de $k^2 = 100$.\n• **Opción C ($9$):** Divide por $1.000$ en vez de $10.000$.\n• **Opción D ($90$):** Confunde la unidad $\\text{cm}^2$ con $\\text{m}^2$.'
    },
    {
      id: 'g-geo7-9',
      num: 9,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Representar',
      statement: 'En el trapecio rectángulo de la figura, la base menor mide $6\\text{ cm}$, la base mayor mide $14\\text{ cm}$ y el lado oblicuo mide $10\\text{ cm}$. Si este trapecio es la base de un prisma recto de altura $15\\text{ cm}$, ¿cuál es el **volumen** del prisma?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 136" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trapecio rectángulo base de prisma con bases 6 y 14 cm y lado oblicuo 10 cm">
        <rect width="218" height="136" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <polygon points="44,30 100,30 174,102 44,102" fill="#F2F2F2" stroke="#111111" stroke-width="1.5"/>
        <line x1="100" y1="30" x2="100" y2="102" stroke="#666666" stroke-width="1" stroke-dasharray="3 3"/>
        <rect x="44" y="92" width="10" height="10" fill="none" stroke="#111111" stroke-width="0.9"/>
        <g font-family="sans-serif" font-size="9" font-weight="700" fill="#111111">
          <text x="72" y="23" text-anchor="middle">6 cm</text>
          <text x="109" y="119" text-anchor="middle">14 cm</text>
          <text x="148" y="61">10 cm</text>
          <text x="36" y="70" text-anchor="end">h = ?</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$600\\text{ cm}^3$' },
        { id: 'B', text: '$750\\text{ cm}^3$' },
        { id: 'C', text: '$900\\text{ cm}^3$' },
        { id: 'D', text: '$1.200\\text{ cm}^3$' }
      ],
      correct: 'C',
      hint: 'Primero halla $h = \\sqrt{10^2 - 8^2} = 6\\text{ cm}$ (Pitágoras), luego el área del trapecio ($60$) y multiplica por $15$.',
      answer: '$900\\text{ cm}^3$',
      steps: [
        '**Paso 1: Calcular la altura $h$ del trapecio por Pitágoras.**\nDiferencia de bases: $14 - 6 = 8\\text{ cm}$.\n$$h = \\sqrt{10^2 - 8^2} = \\sqrt{36} = 6\\text{ cm}$$',
        '**Paso 2: Calcular el área del trapecio.**\n$$A_{\\text{base}} = \\frac{14 + 6}{2} \\cdot 6 = 10 \\cdot 6 = 60\\text{ cm}^2$$',
        '**Paso 3: Multiplicar por la altura del prisma ($15\\text{ cm}$).**\n$$V = 60 \\cdot 15 = 900\\text{ cm}^3$$'
      ],
      demreTip: '**Estrategia DEMRE:** Este ejercicio encadena **tres** capítulos: Pitágoras ($6-8-10$) $\\to$ Área del trapecio $\\to$ Volumen de prisma.\n\n**Análisis de distractores:**\n• **Opción A ($600$):** Usa altura del prisma $10$ en vez de $15$.\n• **Opción B ($750$):** Calcula mal el área basal ($50$).\n• **Opción D ($1.200$):** Usa $h = 8$ en lugar de $h = 6$.'
    },
    {
      id: 'g-geo7-10',
      num: 10,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Argumentar',
      statement: 'Se construye un cilindro $C$ inscrito exactamente en un cubo de arista $a$. ¿Cuál de las siguientes afirmaciones es **siempre verdadera** para cualquier valor positivo de $a$?',
      options: [
        { id: 'A', text: 'La razón entre el volumen del cilindro y el del cubo depende de $a$.' },
        { id: 'B', text: 'El área lateral del cilindro es igual al área lateral del cubo ($4a^2$).' },
        { id: 'C', text: 'El volumen del cilindro equivale exactamente al $\\frac{\\pi}{4} \\cdot 100\\%$ del volumen del cubo.' },
        { id: 'D', text: 'El espacio libre entre ambos cuerpos es menor que el $10\\%$ del cubo.' }
      ],
      correct: 'C',
      hint: 'Sustituye $r = \\frac{a}{2}$ y $h = a$ en $V_{\\text{cil}} = \\pi r^2 h$ y divide por $V_{\\text{cubo}} = a^3$.',
      answer: 'El volumen del cilindro equivale a $\\frac{\\pi}{4} \\cdot 100\\%$ del volumen del cubo.',
      steps: [
        '**Paso 1: Calcular la razón de volúmenes.**\n$$V_{\\text{cil}} = \\pi \\left(\\frac{a}{2}\\right)^2 a = \\frac{\\pi}{4} a^3 \\implies \\frac{V_{\\text{cil}}}{V_{\\text{cubo}}} = \\frac{\\pi}{4} \\approx 0{,}7854 = 78{,}54\\%$$',
        '**Paso 2: Descartar A, B y D.**\n• A: falsa, $a^3$ se cancela.\n• B: falsa, $A_{\\text{lat cil}} = 2\\pi (\\frac{a}{2}) a = \\pi a^2 < 4a^2$.\n• D: falsa, el espacio libre es $1 - 0{,}785 = 21{,}5\\% > 10\\%$.'
      ],
      demreTip: '**Estrategia DEMRE:** Esta razón constante **$\\frac{\\pi}{4} \\approx 78{,}5\\%$** sirve igual para un círculo inscrito en un cuadrado (2D) que para un cilindro inscrito en un cubo (3D).\n\n**Análisis de distractores:**\n• **Opción A:** Olvida que $a^3$ se simplifica.\n• **Opción B:** Confunde $\\pi a^2$ con $4a^2$.\n• **Opción D:** Subestima el espacio vacío de las $4$ esquinas ($21{,}5\\%$).'
    },
    {
      id: 'g-geo7-11',
      num: 11,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Modelar',
      statement: 'Un diseñador corta la esquina superior de un triángulo rectángulo de base $12\\text{ cm}$ y altura $9\\text{ cm}$ mediante un segmento paralelo a la base ubicado a $3\\text{ cm}$ del vértice superior. ¿Cuál es el área del **trapecio inferior** que queda?',
      figureLayout: 'side',
      figureSvg: `<svg viewBox="0 0 218 136" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo rectángulo de base 12 y altura 9 cortado a 3 cm de la punta">
        <rect width="218" height="136" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.9"/>
        <polygon points="40,112 180,112 40,22" fill="#D5D5D5" stroke="#111111" stroke-width="1.4"/>
        <!-- Corte a 1/3 de altura desde arriba: y = 22 + 30 = 52, x = 40 + 140/3 = 86.7 -->
        <polygon points="40,22 40,52 86.7,52" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
        <g font-family="sans-serif" font-size="8.6" font-weight="700" fill="#111111">
          <text x="110" y="126" text-anchor="middle">12 cm</text>
          <text x="33" y="40" text-anchor="end">3</text>
          <text x="33" y="85" text-anchor="end">6</text>
        </g>
      </svg>`,
      options: [
        { id: 'A', text: '$36\\text{ cm}^2$' },
        { id: 'B', text: '$42\\text{ cm}^2$' },
        { id: 'C', text: '$48\\text{ cm}^2$' },
        { id: 'D', text: '$50\\text{ cm}^2$' }
      ],
      correct: 'C',
      hint: 'El triángulo superior es semejante al total en razón $k = \\frac{3}{9} = \\frac{1}{3}$, así que su área es $\\left(\\frac{1}{3}\\right)^2 = \\frac{1}{9}$ del total ($54$).',
      answer: '$48\\text{ cm}^2$',
      steps: [
        '**Paso 1: Área del triángulo total.**\n$$A_{\\text{total}} = \\frac{12 \\cdot 9}{2} = 54\\text{ cm}^2$$',
        '**Paso 2: Área del triángulo pequeño superior ($k = \\frac{3}{9} = \\frac{1}{3}$).**\n$$A_{\\text{sup}} = k^2 \\cdot A_{\\text{total}} = \\frac{1}{9} \\cdot 54 = 6\\text{ cm}^2$$',
        '**Paso 3: Restar para obtener el trapecio.**\n$$A_{\\text{trap}} = 54 - 6 = 48\\text{ cm}^2$$'
      ],
      demreTip: '**Estrategia DEMRE:** Usar $k^2 = \\frac{1}{9}$ te ahorra calcular la base intermedia ($4\\text{ cm}$) y la fórmula del trapecio.\n\n**Análisis de distractores:**\n• **Opción A ($36$):** Resta $\\frac{1}{3}$ del área en vez de $\\frac{1}{9}$ (confunde $k$ con $k^2$).\n• **Opción B ($42$):** Error de cálculo.\n• **Opción D ($50$):** Resta mal el área del triángulo superior.'
    },
    {
      id: 'g-geo7-12',
      num: 12,
      level: 'Corte Puntaje Nacional',
      habilidad: 'Resolver problemas',
      statement: 'Un punto $A(2, 1)$ se refleja en el **eje $Y$** obteniéndose $B$, y luego $A$ se refleja en el **eje $X$** obteniéndose $C$. ¿Cuál es el **área** y la **hipotenusa** $BC$ del triángulo $ABC$?',
      options: [
        { id: 'A', text: '$A = 4$; $BC = 2\\sqrt{5}$' },
        { id: 'B', text: '$A = 8$; $BC = 2\\sqrt{5}$' },
        { id: 'C', text: '$A = 4$; $BC = 4$' },
        { id: 'D', text: '$A = 2$; $BC = 2\\sqrt{5}$' }
      ],
      correct: 'A',
      hint: '$B = (-2, 1)$ y $C = (2, -1)$. El triángulo es rectángulo en $A$ con catetos $AB = 4$ y $AC = 2$.',
      answer: '$A = 4$; $BC = 2\\sqrt{5}$',
      steps: [
        '**Paso 1: Obtener las coordenadas de $B$ y $C$.**\n• $B = S_y(2, 1) = (-2, 1)$.\n• $C = S_x(2, 1) = (2, -1)$.',
        '**Paso 2: Calcular los catetos (recto en $A$).**\n• $AB = |2 - (-2)| = 4$ (horizontal).\n• $AC = |1 - (-1)| = 2$ (vertical).',
        '**Paso 3: Calcular área e hipotenusa $BC$.**\n$$A = \\frac{4 \\cdot 2}{2} = 4, \\qquad BC = \\sqrt{4^2 + 2^2} = \\sqrt{20} = 2\\sqrt{5}$$'
      ],
      demreTip: '**Estrategia DEMRE:** Los segmentos $AB$ y $AC$ son paralelos a los ejes $X$ e $Y$ respectivamente, así que forman **siempre $90^\\circ$** en $A$.\n\n**Análisis de distractores:**\n• **Opción B ($A = 8$):** Olvida dividir por $2$ en el área.\n• **Opción C ($BC = 4$):** Toma el cateto mayor como hipotenusa.\n• **Opción D ($A = 2$):** Usa las coordenadas $(2, 1)$ en lugar del doble $(4, 2)$.'
    }
  ]
};

export default GEO_INTEGRADOS_CHAPTER;
