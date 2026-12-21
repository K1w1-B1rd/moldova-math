const sections = [
  { id: '9', label: '9-й класс', detail: 'Гимназический экзамен', count: 12 },
  { id: '12-real', label: '12-й класс', detail: 'Реальный профиль · BAC', count: 12 },
  { id: '12-human', label: '12-й класс', detail: 'Гуманитарный профиль · BAC', count: 14 },
];
const bank = {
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
    const identity = item.id ?? JSON.stringify(item.statement ?? item.equation ?? [item.a, item.b]);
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
  if (item.statement) {
    card.setAttribute('data-custom-statement', '');
    formula.append(...formulaParts(item.statement));
  } else if (item.equation) {
    formula.append(...formulaParts(item.equation));
  } else {
    formula.append('Пусть ', element('span', 'expression', 'a = ' + item.a), ' и ',
      element('span', 'expression', 'b = ' + item.b), '.');
  }
  const answer = element('details');
  const answerText = element('p', 'formula answer');
  if (item.statement || item.equation) {
    answerText.append(...formulaParts(item.answer));
  } else {
    const [a, b, q] = item.answer.map(signed);
    answerText.append('a = ' + a + ', b = ' + b + ', ', fraction('b', 'a'), ' = ' + q);
  }
  answer.append(element('summary', '', 'Показать ответ'), answerText);
  answer.addEventListener('toggle', () => {
    answer.firstElementChild.textContent = answer.open ? 'Скрыть ответ' : 'Показать ответ';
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
  heading.append(title, toggle);
  card.append(heading);
  if (inSelection) {
    const origin = element('a', 'task-origin', exerciseSource(entry));
    origin.href = '#' + entry.route;
    card.append(origin);
  }
  if (item.prompt) card.append(element('p', 'task-prompt', item.prompt));
  card.append(formula, answer);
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
  const filterLabel = element('label', 'control-label', 'Тип задания');
  const filter = element('select');
  for (const [value, name] of [['', 'Все типы'], ...Object.entries(collection.types)]) {
    const option = element('option', '', name);
    option.value = value;
    filter.append(option);
  }
  filterLabel.append(filter);
  const total = element('span');
  total.setAttribute('aria-live', 'polite');
  controls.append(filterLabel, total);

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
    const selected = collection.entries.filter(entry => !filter.value || entry.item.type === filter.value);
    const pages = Math.ceil(selected.length / pageSize);
    const start = page * pageSize;
    tasks.replaceChildren(...selected.slice(start, start + pageSize).map(entry => taskCard(entry)));
    total.textContent = 'Заданий: ' + selected.length;
    indicator.textContent = (page + 1) + ' из ' + pages;
    prev.disabled = page === 0;
    next.disabled = page + 1 >= pages;
    pager.hidden = pages <= 1;
  }
  filter.addEventListener('change', () => { page = 0; showPage(); });
  prev.addEventListener('click', () => { page -= 1; showPage(); tasks.scrollIntoView({ block: 'start' }); });
  next.addEventListener('click', () => { page += 1; showPage(); tasks.scrollIntoView({ block: 'start' }); });
  bankNode.append(heading, controls, tasks, pager);
  showPage();
}

function exerciseSource(entry) {
  const n = entry.route.split('/')[1];
  return entry.section.label + (entry.section.id === '9' ? '' : ' · ' + entry.section.detail)
    + ' · № ' + n + ' · задание ' + entry.number;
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
  sectionsNode.hidden = isSelection;
  libraryNode.hidden = isSelection;
  if (isSelection) {
    selectionLink.setAttribute('aria-current', 'page');
    renderSelection();
    return;
  }
  selectionLink.removeAttribute('aria-current');
  const { section, number } = readRoute();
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
if (location.hash.includes('/') || location.hash === '#selection') {
  document.querySelector('#bank').scrollIntoView();
}
