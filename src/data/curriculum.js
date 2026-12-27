/**
 * Sigma PAES — Navegación del Estudiante y Temario Oficial DEMRE (Admisión 2027)
 * Cada eje cuenta con la cantidad natural de temas según su extensión curricular real.
 */

export const NAV_SECTIONS = [
  { id: 'inicio', label: 'Inicio', icon: 'home' },
  { id: 'materia', label: 'Materia', icon: 'book' },
  { id: 'ejercicios', label: 'Ejercicios', icon: 'layers' },
  { id: 'ensayos', label: 'Ensayos', icon: 'timer' },
  { id: 'progreso', label: 'Mi Progreso', icon: 'stats' },
  { id: 'docente', label: 'Panel Docente / UTP', icon: 'shield', badge: 'UTP' }
];

export const QUICK_ACCESS = [
  {
    id: 'materia',
    title: 'Materia y Guías',
    description: 'Libros por capítulo con teoría completa, problemas DEMRE, fórmulas y guías PDF.',
    icon: 'book',
    theme: 'theme-emerald',
    actionLabel: 'Abrir materia'
  },
  {
    id: 'ejercicios',
    title: 'Ejercicios',
    description: 'Banco de preguntas online por eje y tema.',
    icon: 'layers',
    theme: 'theme-burgundy',
    actionLabel: 'Practicar'
  },
  {
    id: 'ensayos',
    title: 'Ensayos',
    description: 'Simulacros cronometrados con puntaje PAES.',
    icon: 'timer',
    theme: 'theme-plum',
    actionLabel: 'Rendir ensayo'
  },
  {
    id: 'progreso',
    title: 'Mi Progreso',
    description: 'Avance por eje, precisión global e historial de prácticas y ensayos.',
    icon: 'stats',
    theme: 'theme-amber',
    actionLabel: 'Ver progreso'
  }
];

export const AXIS_RESOURCES = [
  {
    id: 'materia',
    title: 'Materia y Guías',
    icon: 'book',
    theme: 'theme-emerald',
    actionLabel: 'Abrir materia'
  },
  {
    id: 'ejercicios',
    title: 'Ejercicios',
    icon: 'layers',
    theme: 'theme-burgundy',
    actionLabel: 'Practicar'
  },
  {
    id: 'ensayos',
    title: 'Ensayos',
    icon: 'timer',
    theme: 'theme-plum',
    actionLabel: 'Rendir ensayo'
  }
];

export const CURRICULUM = {
  m1: {
    code: 'M1',
    name: 'Matemática M1',
    axes: [
      {
        id: 'm1-numeros',
        num: '01',
        title: 'Números',
        topics: 'Enteros, racionales, porcentajes, potencias y raíces enésimas.',
        icon: 'numbers',
        theme: 'theme-emerald',
        progress: 0,
        subtopics: [
          {
            id: 'm1-num-enteros',
            unit: 'Enteros y racionales',
            title: 'Números enteros',
            description: 'Operaciones, orden y problemas en diversos contextos.'
          },
          {
            id: 'm1-num-racionales',
            unit: 'Enteros y racionales',
            title: 'Números racionales',
            description: 'Operaciones, comparación de fracciones y decimales, y problemas aplicados.'
          },
          {
            id: 'm1-num-porcentaje',
            unit: 'Porcentaje',
            title: 'Porcentajes',
            description: 'Concepto, cálculo y problemas de porcentaje en diversos contextos.'
          },
          {
            id: 'm1-num-potencias',
            unit: 'Potencias y raíces enésimas',
            title: 'Potencias',
            description: 'Propiedades de potencias de base racional y exponente racional.'
          },
          {
            id: 'm1-num-raices',
            unit: 'Potencias y raíces enésimas',
            title: 'Raíces enésimas',
            description: 'Descomposición, propiedades en los reales y problemas aplicados.'
          },
          {
            id: 'm1-num-integrados',
            unit: 'Integración del eje',
            title: 'Problemas Integrados',
            description: 'Problemas que combinan dos o más temas del eje de Números.'
          }
        ]
      },
      {
        id: 'm1-algebra',
        num: '02',
        title: 'Álgebra y Funciones',
        topics: 'Expresiones algebraicas, proporcionalidad, ecuaciones, inecuaciones, sistemas 2×2 y funciones.',
        icon: 'algebra',
        theme: 'theme-burgundy',
        progress: 0,
        subtopics: [
          {
            id: 'm1-alg-operatoria',
            unit: 'Expresiones algebraicas',
            title: 'Operatoria algebraica',
            description: 'Desarrollo, reducción y operatoria con expresiones algebraicas en contexto.'
          },
          {
            id: 'm1-alg-productos-fact',
            unit: 'Expresiones algebraicas',
            title: 'Productos notables y factorización',
            description: 'Cuadrado de binomio, suma por diferencia, factor común y trinomios.'
          },
          {
            id: 'm1-alg-proporcionalidad',
            unit: 'Proporcionalidad',
            title: 'Proporcionalidad directa e inversa',
            description: 'Concepto, representaciones gráficas/tabulares y problemas aplicados.'
          },
          {
            id: 'm1-alg-ecuaciones',
            unit: 'Ecuaciones e inecuaciones de 1° grado',
            title: 'Ecuaciones de primer grado',
            description: 'Resolución de ecuaciones lineales y problemas de planteo.'
          },
          {
            id: 'm1-alg-inecuaciones',
            unit: 'Ecuaciones e inecuaciones de 1° grado',
            title: 'Inecuaciones de primer grado',
            description: 'Resolución de inecuaciones lineales y problemas en diversos contextos.'
          },
          {
            id: 'm1-alg-sistemas',
            unit: 'Sistemas de ecuaciones lineales (2×2)',
            title: 'Sistemas de ecuaciones 2×2',
            description: 'Métodos de resolución y problemas con sistemas lineales.'
          },
          {
            id: 'm1-alg-func-lineal',
            unit: 'Función lineal y afín',
            title: 'Función lineal y función afín',
            description: 'Concepto, tablas, gráficos y problemas en diversos contextos.'
          },
          {
            id: 'm1-alg-ec-cuadratica',
            unit: 'Función cuadrática',
            title: 'Ecuaciones de segundo grado',
            description: 'Resolución y problemas con ecuaciones cuadráticas en contexto.'
          },
          {
            id: 'm1-alg-func-cuadratica',
            unit: 'Función cuadrática',
            title: 'Función cuadrática y su gráfica',
            description: 'Variación de parámetros, vértice, ceros e intersección con los ejes.'
          },
          {
            id: 'm1-alg-integrados',
            unit: 'Integración del eje',
            title: 'Problemas Integrados',
            description: 'Problemas que combinan dos o más temas del eje de Álgebra y Funciones.'
          }
        ]
      },
      {
        id: 'm1-geometria',
        num: '03',
        title: 'Geometría',
        topics: 'Pitágoras, perímetros, áreas, cuerpos geométricos, isometrías y semejanza.',
        icon: 'geometry',
        theme: 'theme-amber',
        progress: 0,
        subtopics: [
          {
            id: 'm1-geo-pitagoras',
            unit: 'Figuras geométricas',
            title: 'Teorema de Pitágoras',
            description: 'Problemas que involucren el Teorema de Pitágoras en diversos contextos.'
          },
          {
            id: 'm1-geo-areas',
            unit: 'Figuras geométricas',
            title: 'Perímetros y áreas de figuras planas',
            description: 'Triángulos, paralelogramos, trapecios y círculos en diversos contextos.'
          },
          {
            id: 'm1-geo-area-cuerpos',
            unit: 'Cuerpos geométricos',
            title: 'Área de cuerpos geométricos',
            description: 'Área de superficies de paralelepípedos, cubos y cilindros.'
          },
          {
            id: 'm1-geo-vol-cuerpos',
            unit: 'Cuerpos geométricos',
            title: 'Volumen de cuerpos geométricos',
            description: 'Volumen de paralelepípedos, cubos y cilindros aplicados a problemas.'
          },
          {
            id: 'm1-geo-isometrias',
            unit: 'Transformaciones isométricas',
            title: 'Vectores y transformaciones isométricas',
            description: 'Puntos, vectores en el plano cartesiano, traslación, rotación y reflexión.'
          },
          {
            id: 'm1-geo-semejanza',
            unit: 'Semejanza y proporcionalidad',
            title: 'Semejanza y modelos a escala',
            description: 'Propiedades de semejanza y proporcionalidad aplicadas a escalas.'
          },
          {
            id: 'm1-geo-integrados',
            unit: 'Integración del eje',
            title: 'Problemas Integrados',
            description: 'Problemas que combinan dos o más temas del eje de Geometría.'
          }
        ]
      },
      {
        id: 'm1-probabilidad',
        num: '04',
        title: 'Probabilidad y Estadística',
        topics: 'Tablas de frecuencia, gráficos, promedio, cuartiles, percentiles, cajón y probabilidades.',
        icon: 'stats',
        theme: 'theme-plum',
        progress: 0,
        subtopics: [
          {
            id: 'm1-prob-tablas',
            unit: 'Representación de datos',
            title: 'Tablas de frecuencia y gráficos',
            description: 'Frecuencia absoluta, relativa e interpretación de gráficos en contexto.'
          },
          {
            id: 'm1-prob-promedio',
            unit: 'Representación de datos',
            title: 'Promedio de un conjunto de datos',
            description: 'Cálculo, propiedades e interpretación de la media aritmética.'
          },
          {
            id: 'm1-prob-cuartiles',
            unit: 'Medidas de posición',
            title: 'Cuartiles y percentiles',
            description: 'Cálculo y comparación de medidas de posición en uno o más grupos.'
          },
          {
            id: 'm1-prob-cajon',
            unit: 'Medidas de posición',
            title: 'Diagrama de cajón',
            description: 'Representación e interpretación de la distribución de datos.'
          },
          {
            id: 'm1-prob-reglas',
            unit: 'Reglas de las probabilidades',
            title: 'Probabilidad: regla aditiva y multiplicativa',
            description: 'Probabilidad de eventos simples y compuestos en diversos contextos.'
          },
          {
            id: 'm1-prob-integrados',
            unit: 'Integración del eje',
            title: 'Problemas Integrados',
            description: 'Problemas que combinan dos o más temas del eje de Probabilidad y Estadística.'
          }
        ]
      }
    ]
  },
  m2: {
    code: 'M2',
    name: 'Matemática M2',
    axes: [
      {
        id: 'm2-numeros',
        num: '01',
        title: 'Números Reales y Logaritmos',
        topics: 'Conjunto real, matemática financiera y logaritmos.',
        icon: 'numbers',
        theme: 'theme-emerald',
        progress: 0,
        subtopics: [
          {
            id: 'm2-num-reales',
            unit: 'Conjunto de los números reales',
            title: 'Números reales e irracionales',
            description: 'Operatoria, orden y problemas en el conjunto de los números reales.'
          },
          {
            id: 'm2-num-financiera',
            unit: 'Matemática financiera',
            title: 'Interés simple y compuesto',
            description: 'Cálculo de tasas, cuotas, créditos e inversiones en contexto real.'
          },
          {
            id: 'm2-num-log-def',
            unit: 'Logaritmos',
            title: 'Concepto y propiedades de logaritmos',
            description: 'Relación entre potencias, raíces y logaritmos y sus propiedades.'
          },
          {
            id: 'm2-num-log-prob',
            unit: 'Logaritmos',
            title: 'Problemas con logaritmos',
            description: 'Aplicaciones en escalas científicas y modelamiento.'
          }
        ]
      },
      {
        id: 'm2-algebra',
        num: '02',
        title: 'Álgebra y Funciones Avanzadas',
        topics: 'Análisis de sistemas, función potencia, exponencial, logarítmica y trigonométrica.',
        icon: 'algebra',
        theme: 'theme-burgundy',
        progress: 0,
        subtopics: [
          {
            id: 'm2-alg-sistemas',
            unit: 'Sistemas de ecuaciones lineales (2×2)',
            title: 'Análisis de soluciones en sistemas 2×2',
            description: 'Solución única, infinitas soluciones o sin solución según parámetros.'
          },
          {
            id: 'm2-alg-potencia',
            unit: 'Función potencia',
            title: 'Función potencia',
            description: 'Comportamiento gráfico según paridad y signo del exponente y coeficiente.'
          },
          {
            id: 'm2-alg-exponencial',
            unit: 'Funciones exponencial y logarítmica',
            title: 'Función exponencial',
            description: 'Crecimiento y decrecimiento exponencial en modelos aplicados.'
          },
          {
            id: 'm2-alg-logaritmica',
            unit: 'Funciones exponencial y logarítmica',
            title: 'Función logarítmica',
            description: 'Dominio, asíntota, gráfica y relación inversa con la exponencial.'
          },
          {
            id: 'm2-alg-trig',
            unit: 'Funciones trigonométricas',
            title: 'Funciones seno y coseno',
            description: 'Amplitud, período y modelamiento de fenómenos periódicos.'
          }
        ]
      },
      {
        id: 'm2-geometria',
        num: '03',
        title: 'Geometría y Trigonometría',
        topics: 'Homotecia, razones trigonométricas y relaciones métricas.',
        icon: 'geometry',
        theme: 'theme-amber',
        progress: 0,
        subtopics: [
          {
            id: 'm2-geo-homotecia',
            unit: 'Homotecia de figuras planas',
            title: 'Homotecia en el plano',
            description: 'Centro, razón de homotecia positiva/negativa y propiedades.'
          },
          {
            id: 'm2-geo-razones',
            unit: 'Razones trigonométricas',
            title: 'Seno, coseno y tangente',
            description: 'Razones trigonométricas en triángulos rectángulos y ángulos notables.'
          },
          {
            id: 'm2-geo-problemas-trig',
            unit: 'Razones trigonométricas',
            title: 'Aplicaciones trigonométricas',
            description: 'Ángulos de elevación, depresión y distancias inaccesibles.'
          }
        ]
      },
      {
        id: 'm2-probabilidad',
        num: '04',
        title: 'Probabilidad y Estadística M2',
        topics: 'Dispersión, probabilidad condicional, permutación, combinatoria y distribución normal.',
        icon: 'stats',
        theme: 'theme-plum',
        progress: 0,
        subtopics: [
          {
            id: 'm2-prob-dispersion',
            unit: 'Medidas de dispersión',
            title: 'Varianza y desviación estándar',
            description: 'Cálculo, comparación de homogeneidad e interpretación.'
          },
          {
            id: 'm2-prob-condicional',
            unit: 'Probabilidad condicional',
            title: 'Probabilidad condicional',
            description: 'Eventos dependientes, tablas de contingencia y diagramas de árbol.'
          },
          {
            id: 'm2-prob-combinatoria',
            unit: 'Permutación y combinatoria',
            title: 'Permutaciones, variaciones y combinaciones',
            description: 'Principio multiplicativo y técnicas de conteo aplicadas.'
          },
          {
            id: 'm2-prob-modelos',
            unit: 'Modelos probabilísticos',
            title: 'Distribución binomial y normal',
            description: 'Modelamiento de experimentos aleatorios y estandarización.'
          }
        ]
      }
    ]
  }
};

export const SECTION_INFO = {
  materia: {
    title: 'Materia y Guías',
    subtitle: 'Libros digitales por eje y capítulo: teoría profunda, ejemplos DEMRE resueltos, formularios y guías descargables en PDF.',
    axisSubtitle: 'Capítulos completos tipo libro con portada, índice, problemas DEMRE, fórmulas y guías PDF.',
    tag: 'Próxima carga'
  },
  ejercicios: {
    title: 'Ejercicios',
    subtitle: 'Entrena con el banco de preguntas separado por eje, tema y modo de tiempo.',
    axisSubtitle: 'Práctica por tema o en conjunto, con cronómetro DEMRE o libre y solucionario PDF.',
    tag: 'Disponible'
  },
  ensayos: {
    title: 'Ensayos PAES',
    subtitle: 'Simulacros oficiales con temporizador y cálculo automático en escala 100 a 1000.',
    axisSubtitle: 'Controles y mini-ensayos cronometrados enfocados en este eje.',
    tag: 'En preparación'
  }
};

export function findAxis(testCode, axisId) {
  const test = CURRICULUM[testCode] || CURRICULUM.m1;
  return test.axes.find((a) => a.id === axisId) || test.axes[0];
}
