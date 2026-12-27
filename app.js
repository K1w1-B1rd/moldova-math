const heroCards = {
  '9': [
    ['Действия с целыми числами', 'a = −3 + 7', 'b = (−2)³', 'grid', 262],
    ['Планиметрия', 'MN ∥ AC', 'P = 2(a + b)', 'shape', 181],
    ['Уравнения', 'x² − 5x + 6 = 0', 'S = {…}', 'axes', 229],
    ['Практические задачи', 'p = 20%', '500 · 1,20', 'stripe', 26],
    ['Графики и функции', 'y = x² − 4', 'M(x; y)', 'axes', 205],
    ['Неравенства', 'x² − 5x ≤ 6', 'x ∈ ℤ', 'line', 294],
    ['Корни и степени', '√48 = 4√3', '2⁻³ · 2⁵ = 4', 'radial', 274],
    ['Площади и диагонали', 'd² = a² + b²', 'S = πr²', 'shape', 169],
    ['Текстовые задачи', 's = v · t', 'v₂ − v₁ = 15', 'stripe', 16],
    ['Объёмы и высоты', 'V = a · b · h', 'h = ?', 'shape', 214],
    ['Алгебраические дроби', '(x² − 9) : (x − 3)', 'x ≠ 3', 'grid', 318],
    ['Функции с параметром', 'f(x) = mx² + 4x', 'm ≠ 0', 'axes', 241],
  ],
  '12-real': [
    ['Степени и логарифмы', 'log₄ 16 = 2', '8² · 8⁻¹ = 8', 'radial', 227],
    ['Уравнения и неравенства', 'log₂(x + 2) = 3', 'x + 2 > 0', 'line', 270],
    ['Многочлены', 'P(x) = x³ − 8', 'P(2) = 0', 'axes', 207],
    ['Комплексные числа', 'z = 3 + 4i', '|z| = 5', 'orbit', 300],
    ['Неравенства и матрицы', '2ˣ ≥ 8', 'det A ≠ 0', 'grid', 248],
    ['Планиметрия', '∠AOB = 60°', 'AB — хорда', 'orbit', 165],
    ['Стереометрия', 'V = Sосн · h', 'h = ?', 'shape', 191],
    ['Треугольники и окружности', 'S = ½ab sin C', '∠A = 2∠B', 'shape', 24],
    ['Функции и прогрессии', 'f(x) = 3 − 2|x|', 'bₙ₊₁ = q · bₙ', 'line', 285],
    ['Производная и касательная', 'f′(x₀) = k', 'y = kx + b', 'axes', 214],
    ['Вероятность и комбинаторика', 'P(A) = m : n', '0 ≤ P(A) ≤ 1', 'dots', 152],
    ['Бином Ньютона', '(a + b)²', 'a² + 2ab + b²', 'grid', 320],
  ],
  '12-human': [
    ['Числовые выражения', '√81 = 9', '3⁻² = 1 : 9', 'radial', 305],
    ['Матрицы и комплексные числа', 'det A ≠ 0', 'i² = −1', 'grid', 236],
    ['Модели и выражения', 'V(t) = 450 − 25t', 'log₃ 27 = 3', 'axes', 216],
    ['Логарифмы и системы', 'log₅ 25 = 2', 'z₁ + z₂ = 4', 'orbit', 279],
    ['Квадратные уравнения', 'x₁ + x₂ = −p', 'x₁ · x₂ = q', 'grid', 256],
    ['Углы и длины', '∠ABC = 30°', 'L = 2πr', 'orbit', 178],
    ['Куб и параллелепипед', 'S = 6a²', 'd = a√3', 'shape', 198],
    ['Ромб и параллелограмм', 'S = a · h', 'P = 2(a + b)', 'shape', 161],
    ['Конус и пирамида', 'V = ⅓Sосн · h', 'r = 6', 'shape', 233],
    ['Показательная функция', 'f(x) = 2ˣ', 'a > 1', 'axes', 313],
    ['Функции и неравенства', 'f(x) = 4x + 5', 'f(x) ≥ g(x)', 'line', 219],
    ['Прогрессии', 'aₙ = a₁ + (n − 1)d', 'bₙ₊₁ = q · bₙ', 'stripe', 38],
    ['Вероятность', 'P(A) = 0,2', 'P(Ā) = 0,8', 'dots', 151],
    ['Проценты и среднее', '250 · 1,20', 'x̄ = (a + b + c) : 3', 'stripe', 345],
  ],
};

function renderHero(section, number, isSelection) {
  const hero = document.querySelector('#bank-hero');
  const paper = document.querySelector('#hero-card');
  const [topic, first, second, motif, hue] = isSelection
    ? ['Тренировочный лист', 'Выбранные задания', 'Один PDF', 'stripe', 262]
    : heroCards[section.id][number - 1];
  hero.style.setProperty('--hero-hue', String(hue));
  paper.dataset.motif = motif;
  document.querySelector('#hero-card-label').textContent = isSelection
    ? 'Подборка'
    : 'Задание № ' + number;
  document.querySelector('#hero-card-topic').textContent = topic;
  document.querySelector('#hero-card-first').textContent = first;
  document.querySelector('#hero-card-second').textContent = second;
}

const sections = [
  { id: '9', label: '9-й класс', detail: 'Гимназический экзамен', count: 12 },
  { id: '12-real', label: '12-й класс', detail: 'Реальный профиль · BAC', count: 12 },
  { id: '12-human', label: '12-й класс', detail: 'Гуманитарный профиль · BAC', count: 14 },
];
const bank = {
  '12-real/8': {
    title: 'Треугольники и окружности',
    topicFilter: true,
    description: '120 задач с чертежами, по 20 в каждой теме.',
    items: grade12RealNumber8,
    pdf: 'Moldova_12_Real_N8_120_zadaniy.pdf',
    types: {
      trig: 'Углы, теоремы синусов и косинусов',
      bisector: 'Биссектрисы и площади',
      median: 'Медианы и центр тяжести',
      cyclic: 'Вписанные четырёхугольники',
      similar: 'Подобие и фигуры внутри треугольника',
      extra: 'Дополнительные задания',
    },
  },
  '12-real/7': {
    title: 'Стереометрия',
    topicFilter: true,
    description: '120 задач с чертежами, по 20 в каждой теме.',
    items: grade12RealNumber7,
    pdf: 'Moldova_12_Real_N7_120_zadaniy.pdf',
    types: {
      prisms: 'Призмы и параллелепипеды',
      pyramids: 'Пирамиды',
      round: 'Цилиндр, конус и шар',
      sections: 'Сечения и усечённые тела',
      metric: 'Расстояния и углы',
      extra: 'Дополнительные задания',
    },
  },
  '12-real/6': {
    title: 'Планиметрия',
    topicFilter: true,
    description: '120 задач с чертежами, по 20 в каждой теме.',
    items: grade12RealNumber6,
    pdf: 'Moldova_12_Real_N6_120_zadaniy.pdf',
    types: {
      distance: 'Расстояния до прямой и проекции',
      circle: 'Хорды и углы в окружности',
      triangles: 'Треугольники',
      quads: 'Трапеции и четырёхугольники',
      tangents: 'Касательные и секущие',
      extra: 'Дополнительные задания',
    },
  },
  '12-real/12': {
    title: 'Бином Ньютона',
    topicFilter: true,
    description: '120 заданий, по 20 на тему. В блоке «Параметры и сравнение разложений» собраны многошаговые задачи.',
    items: grade12RealNumber12,
    pdf: 'Moldova_12_Real_N12_120_zadaniy.pdf',
    types: {
      expansion: 'Разложение и нумерация членов',
      coefficient: 'Члены и коэффициенты при степенях',
      constant: 'Член, не содержащий переменной',
      exponent: 'Нахождение показателя степени',
      rational: 'Количество рациональных членов',
      parameters: 'Параметры и сравнение разложений',
    },
  },
  '12-real/11': {
    title: 'Вероятность и комбинаторика',
    topicFilter: true,
    description: '100 заданий в формате BAC и 20 дополнительных задач по образцу профильного ЕГЭ.',
    items: grade12RealNumber11,
    pdf: 'Moldova_12_Real_N11_120_zadaniy.pdf',
    types: {
      selection: 'Выбор объектов и геометрические конфигурации',
      order: 'Порядок, группы и составление чисел',
      trials: 'Монеты, кости и первый успех',
      bernoulli: 'Число успехов в серии испытаний',
      conditional: 'Условная и полная вероятность',
      ege: 'Дополнительные задания',
    },
  },
  '12-real/10': {
    title: 'Математический анализ',
    topicFilter: true,
    description: '40 вариантов по три связанных подпункта. Выбери тип функции или комплект в формате BAC.',
    items: grade12RealNumber10,
    pdf: 'Moldova_12_Real_N10_40_variantov.pdf',
    types: {
      expBac: 'Формат BAC · касательная, предел, деление площади',
      logBac: 'Формат BAC · экстремум, асимптота, первообразная',
      exp: 'Показательные функции',
      rational: 'Дробно-рациональные функции',
      convexity: 'Дроби и выпуклость',
      polynomial: 'Многочлены',
      radical: 'Функции с корнями',
      trig: 'Тригонометрические функции',
    },
  },
  '12-real/9': {
    title: 'Функции и прогрессии',
    topicFilter: true,
    description: 'В каждой теме по 20 заданий. В разделе «В формате BAC» собраны задачи разных типов.',
    items: grade12RealNumber9,
    pdf: 'Moldova_12_Real_N9_120_zadaniy.pdf',
    types: {
      range: 'Множество значений функции',
      monotonicity: 'Монотонность функций и сравнение',
      sequences: 'Монотонность последовательностей',
      arithmetic: 'Арифметическая прогрессия',
      geometric: 'Геометрическая прогрессия',
      bac: 'В формате BAC',
    },
  },
  '12-real/5': {
    title: 'Неравенства и матрицы',
    topicFilter: true,
    description: 'В каждой теме по 20 заданий. В смешанных неравенствах встречаются дроби, модули и условия на область определения.',
    items: grade12RealNumber5,
    pdf: 'Moldova_12_Real_N5_120_zadaniy.pdf',
    types: {
      determinants: 'Определители и параметры',
      inverse: 'Обратимость матриц',
      exponential: 'Показательные неравенства',
      logarithmic: 'Логарифмические неравенства',
      radical: 'Иррациональные неравенства',
      mixed: 'Смешанные неравенства',
    },
  },
  '12-real/4': {
    title: 'Комплексные числа',
    topicFilter: true,
    description: 'В каждой теме по 20 заданий. Многошаговые задачи собраны в разделе «В формате BAC».',
    items: grade12RealNumber4,
    pdf: 'Moldova_12_Real_N4_120_zadaniy.pdf',
    types: {
      arithmetic: 'Действия в алгебраической форме',
      conjugate: 'Модуль и сопряжённое число',
      trigonometric: 'Тригонометрическая форма',
      powers: 'Степени и формула Муавра',
      equations: 'Уравнения в комплексных числах',
      bac: 'В формате BAC',
    },
  },
  '12-real/3': {
    title: 'Многочлены',
    topicFilter: true,
    description: 'В каждой теме по 20 заданий. Многошаговые задачи собраны в разделе «В формате BAC».',
    items: grade12RealNumber3,
    pdf: 'Moldova_12_Real_N3_120_zadaniy.pdf',
    types: {
      remainder: 'Остаток и теорема Безу',
      linear: 'Деление на линейный двучлен',
      quadratic: 'Деление на квадратный многочлен',
      parameters: 'Нахождение коэффициентов',
      factors: 'Корни и разложение на множители',
      bac: 'В формате BAC',
    },
  },
  '12-real/2': {
    title: 'Уравнения и неравенства',
    topicFilter: true,
    description: 'В каждой теме по 10 уравнений и 10 неравенств.',
    items: grade12RealNumber2,
    pdf: 'Moldova_12_Real_N2_140_zadaniy.pdf',
    types: {
      linear: 'Линейные',
      quadratic: 'Квадратные',
      rational: 'Дробно-рациональные',
      radical: 'Иррациональные',
      exp: 'Показательные',
      log: 'Логарифмические',
      trig: 'Тригонометрические',
    },
    kinds: {
      equation: 'Уравнения',
      inequality: 'Неравенства',
    },
  },
  '12-real/1': {
    title: 'Вычисления и преобразования',
    topicFilter: true,
    description: 'Выбери тему в выпадающем списке. В каждой теме по 20 заданий.',
    items: grade12RealNumber1,
    pdf: 'Moldova_12_Real_N1_140_zadaniy.pdf',
    types: {
      fractions: 'Дроби',
      powers: 'Степени',
      roots: 'Корни',
      logs: 'Логарифмы',
      algebra: 'Алгебраические преобразования',
      trig: 'Тригонометрия',
      mixed: 'Смешанные задания',
    },
  },
  '9/12': {
    title: 'Функции с параметром',
    description: 'Находи значения параметра, исследуй параболу и сравнивай линейные модели.',
    items: grade9Number12,
    pdf: 'Moldova_9_N12_100_zadaniy.pdf',
    types: {
      extreme: 'Максимум и минимум на всей числовой прямой',
      segment: 'Наибольшее и наименьшее значение на отрезке',
      conditions: 'Условия на график и нули функции',
      tariffs: 'Сравнение тарифов',
      models: 'Прикладные линейные модели',
    },
  },
  '9/10': {
    title: 'Стереометрия',
    description: 'Находи высоты, диагонали, площади поверхностей и объёмы пространственных фигур.',
    items: grade9Number10,
    pdf: 'Moldova_9_N10_100_zadaniy.pdf',
    types: {
      box: 'Куб и прямоугольный параллелепипед',
      prism: 'Призмы',
      pyramid: 'Пирамиды',
      round: 'Цилиндр, конус и шар',
      applied: 'Бассейны, резервуары и крыши',
    },
  },
  '9/8': {
    title: 'Планиметрия в несколько шагов',
    description: 'Найди площади и длины, применяя несколько свойств фигур. В задачах на доказательство запиши обоснование.',
    items: grade9Number8,
    pdf: 'Moldova_9_N8_100_zadaniy.pdf',
    types: {
      compound: 'Составные фигуры',
      triangles: 'Треугольники',
      circles: 'Окружности и касательные',
      quadrilaterals: 'Ромбы, трапеции и другие четырёхугольники',
      reasoning: 'Подобие и доказательства',
    },
  },
  '9/5': {
    title: 'Функции и графики',
    description: 'Читай графики, находи значения функций и сопоставляй формулы с рисунками.',
    items: grade9Number5,
    pdf: 'Moldova_9_N5_100_zadaniy.pdf',
    types: {
      linear: 'Прямые и прикладные графики',
      quadratic: 'Квадратичная функция',
      match: 'Соответствие формул и графиков',
      special: 'Другие виды функций',
      properties: 'Значения и свойства функций',
    },
  },
  '9/4': {
    title: 'Практические задачи',
    description: 'Находи исходное число по процентам, рассчитывай части целого и количество упаковок.',
    items: grade9Number4,
    pdf: 'Moldova_9_N4_100_zadaniy.pdf',
    types: {
      original: 'Исходное число по процентам',
      percent: 'Проценты и изменение величины',
      part: 'Доля и целое',
      equal: 'Расфасовка двух равных частей',
      packs: 'Упаковка и остаток',
    },
  },
  '9/2': {
    title: 'Планиметрия',
    description: 'Тренируй свойства треугольников, четырёхугольников и окружностей по коротким задачам с чертежами.',
    items: grade9Number2,
    pdf: 'Moldova_9_N2_100_zadaniy.pdf',
    types: {
      similar: 'Подобие и средняя линия',
      triangle: 'Свойства треугольников',
      circle: 'Свойства окружности',
      parallel: 'Параллелограмм',
      quadrilateral: 'Другие четырёхугольники',
    },
  },
  '9/6': {
    title: 'Неравенства',
    description: 'Раскрой скобки, найди множество решений или выбери ответ по числовой прямой.',
    items: grade9Number6,
    pdf: 'Moldova_9_N6_100_zadaniy.pdf',
    types: {
      linear: 'Неравенства со скобками',
      integer: 'Целые числа и полные квадраты',
      quadratic: 'Квадратные неравенства',
      systems: 'Системы неравенств',
      numberline: 'Неравенства по числовой прямой',
    },
  },
  '9/11': {
    title: 'Алгебраические дроби',
    description: 'Находи ОДЗ, упрощай дроби, решай уравнения и определяй множество значений функций.',
    items: grade9Number11,
    pdf: 'Moldova_9_N11_100_zadaniy.pdf',
    types: {
      reduce: 'ОДЗ и сокращение дробей',
      operations: 'Действия с дробями',
      linear: 'Линейные уравнения и особые случаи',
      quadratic: 'Квадратные уравнения',
      range: 'Область определения и множество значений',
    },
  },
  '9/9': {
    title: 'Текстовые задачи',
    description: 'Составь уравнение или систему и запиши ответ с единицами измерения.',
    items: grade9Number9,
    pdf: 'Moldova_9_N9_100_zadaniy.pdf',
    types: {
      scores: 'Баллы, числа и покупки',
      road: 'Движение по прямой',
      water: 'Движение по воде',
      work: 'Совместная работа',
      mix: 'Смеси и сплавы',
    },
  },
  '9/7': {
    title: 'Корни и степени',
    description: 'Сравни числа или вычисли значение выражения. Покажи вычисления.',
    items: grade9Number7,
    pdf: 'Moldova_9_N7_100_zadaniy.pdf',
    types: { compare: 'Сравнение', calculate: 'Вычисление' },
  },
  '9/3': {
    title: 'Уравнения',
    description: 'Реши уравнение на множестве действительных чисел. Запиши все корни.',
    items: grade9Number3,
    pdf: 'Moldova_9_N3_100_uravneniy.pdf',
    types: {
      linear: 'Линейные',
      quadratic: 'Квадратные',
      rational: 'Дробно-рациональные',
    },
  },
  '9/1': {
    title: 'Действия с целыми числами',
    items: grade9Number1,
    pdf: 'data/Moldova_9_N1_100_zadaniy.pdf',
    types: {
      product: 'Умножение',
      square: 'Квадраты',
      cube: 'Кубы',
      fourth: 'Четвёртые степени',
    },
  },
};
const sectionsNode = document.querySelector('#sections');
const libraryNode = document.querySelector('#library');
const bankNode = document.querySelector('#task-bank');
const selectionLink = document.querySelector('#selection-link');
const selectionCount = document.querySelector('#selection-count');
const storageKey = 'prosto-matematika-moldova.selection.v1';
const exerciseIndex = new Map();
for (const [route, collection] of Object.entries(bank)) {
  const section = sections.find(entry => entry.id === route.split('/')[0]);
  collection.entries = collection.items.map((item, index) => {
    const identity = item.id ?? JSON.stringify(item.problem ?? item.statement ?? item.equation ?? [item.a, item.b]);
    const entry = { id: route + ':' + identity, item, number: index + 1, route, section };
    exerciseIndex.set(entry.id, entry);
    return entry;
  });
}
let savedIds = [];
try {
  const value = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(value)) savedIds = value.filter(id => exerciseIndex.has(id));
} catch {
  // Session selections still work when browser storage is unavailable.
}
const basket = new Set(savedIds);
let returnRoute = '#9/1';

function setSelected(entry, selected) {
  if (selected) basket.add(entry.id);
  else basket.delete(entry.id);
  selectionCount.textContent = String(basket.size);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...basket]));
  } catch {
    // Defer to the current session when persistence is blocked.
  }
}


function element(tag, classes = '', text = '') {
  const node = document.createElement(tag);
  node.className = classes;
  node.textContent = text;
  return node;
}

function readRoute() {
  const [id, number] = location.hash.slice(1).split('/');
  const section = sections.find(item => item.id === id) || sections[0];
  const n = Number(number);
  return { section, number: Number.isInteger(n) && n >= 1 && n <= section.count ? n : 1 };
}

function fraction(top, bottom) {
  const node = element('span', 'fraction');
  node.setAttribute('aria-label', top + ' разделить на ' + bottom);
  node.append(element('span', '', top), element('span', '', bottom));
  return node;
}

function signed(value) {
  return String(value).replace('-', '−');
}

function formulaParts(tokens) {
  return tokens.map(token => {
    if (typeof token === 'string') return token;
    if (Array.isArray(token)) return fraction(...token);
    const radical = element('span', 'radical');
    const sign = element('span', 'radical-sign', '√');
    sign.setAttribute('aria-hidden', 'true');
    const body = element('span', 'radicand');
    body.setAttribute('aria-label', 'Подкоренное выражение');
    body.append(...formulaParts(token.root));
    radical.append(sign, body);
    return radical;
  });
}

function taskCard(entry, inSelection = false, position = entry.number) {
  const { item } = entry;
  const card = element('article', 'task');
  const formula = element('p', 'formula');
  if (item.math) {
    formula.className += ' math-expression';
    formula.append(visibleMath(item.math));
  } else if (item.problem) {
    formula.className = 'task-problem';
    formula.textContent = item.problem;
  } else if (item.system) {
    const system = element('span', 'inequality-system');
    const brace = element('span', 'system-brace', '{');
    brace.setAttribute('aria-hidden', 'true');
    const lines = element('span', 'system-lines');
    lines.append(...item.system.map(line => element('span', '', line)));
    system.append(brace, lines);
    formula.append(system);
  } else if (item.axis) {
    formula.append(numberLineImage(item.axis));
  } else if (item.statement) {
    card.setAttribute('data-custom-statement', '');
    formula.append(...formulaParts(item.statement));
  } else if (item.equation) {
    formula.append(...formulaParts(item.equation));
  } else {
    formula.append('Пусть ', element('span', 'expression', 'a = ' + item.a), ' и ',
      element('span', 'expression', 'b = ' + item.b), '.');
  }
  const answer = element('details');
  const answerText = item.parts ? element('div') : element('p', 'formula answer');
  if (item.parts) {
    item.parts.forEach((part, index) => {
      const line = element('p', 'formula answer math-answer');
      line.append(partLabel(index) + ' ', visibleMath(part.answer));
      answerText.append(line);
    });
  } else if (item.mathAnswer) {
    answerText.className += ' math-answer';
    answerText.append(visibleMath(item.mathAnswer));
  } else if (item.problem || item.statement || item.equation || item.system || item.axis) {
    answerText.append(...formulaParts(item.answer));
  } else {
    const [a, b, q] = item.answer.map(signed);
    answerText.append('a = ' + a + ', b = ' + b + ', ', fraction('b', 'a'), ' = ' + q);
  }
  const answerLabel = item.parts ? 'ответы' : 'ответ';
  answer.append(element('summary', '', 'Показать ' + answerLabel), answerText);
  answer.addEventListener('toggle', () => {
    answer.firstElementChild.textContent = (answer.open ? 'Скрыть ' : 'Показать ') + answerLabel;
  });
  const heading = element('div', 'task-heading');
  const title = element('h3', '', 'Задание ' + String(position).padStart(2, '0'));
  const toggle = element('button', 'button selection-toggle');
  toggle.type = 'button';
  function paintToggle() {
    const selected = basket.has(entry.id);
    toggle.textContent = inSelection ? 'Убрать' : selected ? 'В подборке' : 'В подборку';
    if (!inSelection) toggle.setAttribute('aria-pressed', String(selected));
    toggle.setAttribute('aria-label', toggle.textContent + ' — задание ' + position);
  }
  paintToggle();
  toggle.addEventListener('click', () => {
    setSelected(entry, !basket.has(entry.id));
    if (inSelection) render();
    else paintToggle();
  });
  if (item.source) title.append(element('span', 'task-origin', item.source));
  heading.append(title, toggle);
  card.append(heading);
  if (inSelection) {
    const origin = element('a', 'task-origin', exerciseSource(entry));
    origin.href = '#' + entry.route;
    card.append(origin);
  }
  if (item.prompt) card.append(element('p', 'task-prompt', item.prompt));
  if (item.figure) {
    const layout = element('div', 'geometry-layout');
    layout.append(formula, geometryImage(item.figure, item.ratio));
    card.append(layout);
  } else {
    card.append(formula);
  }
  if (item.parts) {
    const parts = element('ol', 'math-task-parts');
    item.parts.forEach((part, index) => {
      const li = element('li');
      const label = element('strong', '', partLabel(index) + ' ');
      li.append(label, part.prompt);
      if (part.math) {
        const expression = element('p', 'formula math-expression');
        expression.append(visibleMath(part.math));
        li.append(expression);
      }
      parts.append(li);
    });
    card.append(parts);
  }
  if (item.graphs) {
    const multiple = item.graphs.length > 1;
    if (item.graphChoices) {
      const choices = element('div', 'function-choices');
      item.graphChoices.forEach((tokens, i) => {
        const choice = element('span', 'formula');
        choice.append((item.reverseMatch ? i + 1 : 'АБВ'[i]) + ') ', ...formulaParts(tokens));
        choices.append(choice);
      });
      card.append(choices);
    }
    const graphs = element('div', multiple ? 'function-plots multiple' : 'function-plots');
    item.graphs.forEach((spec, i) => {
      const figure = element('figure');
      const label = item.reverseMatch ? 'АБВ'[i] : i + 1;
      if (multiple) figure.append(element('figcaption', '', label + ')'));
      figure.append(functionGraphImage(spec, label, multiple));
      graphs.append(figure);
    });
    card.append(graphs);
  }
  if (item.note) card.append(element('p', 'task-prompt', item.note));
  if (item.options) {
    const options = element('fieldset', 'inequality-options');
    options.append(element('legend', 'visually-hidden', 'Варианты ответа'));
    for (const [index, option] of item.options.entries()) {
      const row = element('label', 'inequality-option');
      const radio = element('input');
      radio.type = 'radio';
      radio.name = entry.id;
      const content = typeof option === 'string' ? element('span', 'option-text', option) : numberLineImage(option);
      row.append(radio, element('span', '', String(index + 1) + ')'), content);
      options.append(row);
    }
    card.append(options);
  }
  if (item.parts || item.mathAnswer || item.answer.length) card.append(answer);
  return card;
}

function renderExercises(collection, number) {
  const heading = element('div', 'bank-header');
  const title = element('div');
  const description = element('p');
  if (collection.description) description.textContent = collection.description;
  else description.append('Найди значения a, b и ', fraction('b', 'a'), '.');
  title.append(element('h2', '', '№ ' + number + '. ' + collection.title), description);
  const pdf = element('a', 'button', 'Скачать задания в PDF');
  pdf.href = collection.pdf;
  pdf.download = '';
  heading.append(title, pdf);

  const controls = element('div', 'controls');
  const filterLabel = element('label', 'control-label', collection.topicFilter ? 'Тема' : 'Тип задания');
  const filter = element('select');
  for (const [value, name] of [['', collection.topicFilter ? 'Все темы' : 'Все типы'], ...Object.entries(collection.types)]) {
    const option = element('option', '', name);
    option.value = value;
    filter.append(option);
  }
  filterLabel.append(filter);
  const kindFilter = collection.kinds ? element('select') : null;
  controls.append(filterLabel);
  if (kindFilter) {
    const kindLabel = element('label', 'control-label', 'Тип задания');
    for (const [value, name] of [['', 'Все типы'], ...Object.entries(collection.kinds)]) {
      const option = element('option', '', name);
      option.value = value;
      kindFilter.append(option);
    }
    kindLabel.append(kindFilter);
    controls.append(kindLabel);
  }
  const total = element('span');
  total.setAttribute('aria-live', 'polite');
  controls.append(total);

  const tasks = element('div', 'task-grid');
  const pager = element('nav', 'pager');
  pager.setAttribute('aria-label', 'Страницы тренировочных заданий');
  const prev = element('button', 'button', 'Назад');
  const next = element('button', 'button', 'Далее');
  const indicator = element('span');
  indicator.setAttribute('aria-live', 'polite');
  pager.append(prev, indicator, next);

  const pageSize = 10;
  let page = 0;
  function showPage() {
    const selected = collection.entries.filter(({ item }) =>
      (!filter.value || item.type === filter.value) &&
      (!kindFilter?.value || item.kind === kindFilter.value)
    );
    const pages = Math.ceil(selected.length / pageSize);
    const start = page * pageSize;
    tasks.replaceChildren(...selected.slice(start, start + pageSize).map(entry => taskCard(entry)));
    total.textContent = 'Заданий: ' + selected.length;
    indicator.textContent = (page + 1) + ' из ' + pages;
    prev.disabled = page === 0;
    next.disabled = page + 1 >= pages;
    pager.hidden = pages <= 1;
  }
  function applyFilters() { page = 0; showPage(); }
  filter.addEventListener('change', applyFilters);
  kindFilter?.addEventListener('change', applyFilters);
  prev.addEventListener('click', () => { page -= 1; showPage(); tasks.scrollIntoView({ block: 'start' }); });
  next.addEventListener('click', () => { page += 1; showPage(); tasks.scrollIntoView({ block: 'start' }); });
  bankNode.append(heading, controls, tasks, pager);
  showPage();
}

function exerciseSource(entry) {
  const n = entry.route.split('/')[1];
  return entry.section.label + (entry.section.id === '9' ? '' : ' · ' + entry.section.detail)
    + ' · № ' + n + ' · задание ' + entry.number + (entry.item.source ? ' · ' + entry.item.source : '');
}

function renderSelection() {
  const entries = [...basket].map(id => exerciseIndex.get(id));
  const header = element('div', 'bank-header');
  const title = element('div');
  title.append(element('h2', '', 'Подборка заданий'), element('p', '', 'Заданий: ' + entries.length));
  const actions = element('div', 'selection-actions');
  const back = element('a', 'button', 'Вернуться к заданиям');
  back.href = returnRoute;
  const download = element('button', 'button selection-download', 'Скачать подборку в PDF');
  download.type = 'button';
  download.disabled = entries.length === 0;
  actions.append(back, download);
  header.append(title, actions);
  const message = element('p', 'selection-message');
  message.setAttribute('role', 'status');
  download.addEventListener('click', async () => {
    download.disabled = true;
    message.textContent = 'Готовлю PDF…';
    try {
      await downloadSelectionPdf(entries.map(entry => ({ item: entry.item, source: exerciseSource(entry) })));
      message.textContent = 'PDF готов.';
    } catch (error) {
      console.error(error);
      message.textContent = 'Не удалось создать PDF. Попробуй обновить страницу и повторить.';
    } finally {
      download.disabled = false;
    }
  });
  bankNode.replaceChildren(header, message);
  if (entries.length) {
    const tasks = element('div', 'task-grid');
    tasks.append(...entries.map((entry, index) => taskCard(entry, true, index + 1)));
    bankNode.append(tasks);
  } else {
    bankNode.append(element('div', 'empty', 'Нажми «В подборку» у нужных заданий, чтобы собрать свой лист.'));
  }
}

function render() {
  selectionCount.textContent = String(basket.size);
  const isSelection = location.hash === '#selection';
  const { section, number } = readRoute();
  renderHero(section, number, isSelection);
  sectionsNode.hidden = isSelection;
  libraryNode.hidden = isSelection;
  if (isSelection) {
    selectionLink.setAttribute('aria-current', 'page');
    renderSelection();
    return;
  }
  selectionLink.removeAttribute('aria-current');
  returnRoute = '#' + section.id + '/' + number;
  sectionsNode.replaceChildren(...sections.map(entry => {
    const link = element('a', 'section-link');
    link.href = '#' + entry.id + '/1';
    if (entry.id === section.id) link.setAttribute('aria-current', 'page');
    link.append(element('strong', '', entry.label), element('span', '', entry.detail));
    return link;
  }));

  const numbers = element('nav', 'numbers');
  numbers.setAttribute('aria-label', 'Номер задания');
  for (let n = 1; n <= section.count; n++) {
    const link = element('a', 'number', String(n));
    const key = section.id + '/' + n;
    link.href = '#' + key;
    link.setAttribute('aria-label', 'Задание № ' + n + (bank[key] ? ', тренировочные задания доступны' : ''));
    if (bank[key]) link.dataset.ready = '';
    if (number === n) link.setAttribute('aria-current', 'page');
    numbers.append(link);
  }
  libraryNode.replaceChildren(element('h2', '', 'Номера заданий'), numbers);
  bankNode.replaceChildren();
  const collection = bank[section.id + '/' + number];
  if (collection) {
    renderExercises(collection, number);
  } else {
    const empty = element('div', 'empty');
    empty.append(element('h2', '', 'Задание № ' + number), element('p', '', 'Тренировочные задания для этого номера ещё не добавлены.'));
    bankNode.append(empty);
  }
}

window.addEventListener('hashchange', () => {
  render();
  if (location.hash === '#selection') document.querySelector('#bank').scrollIntoView();
});
render();
if (location.hash === '#selection') {
  document.querySelector('#bank').scrollIntoView();
}
