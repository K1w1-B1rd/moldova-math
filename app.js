const sections = [
  { id: '9', label: '9-й класс', detail: 'Гимназический экзамен', count: 12 },
  { id: '12-real', label: '12-й класс', detail: 'Реальный профиль · BAC', count: 12 },
  { id: '12-human', label: '12-й класс', detail: 'Гуманитарный профиль · BAC', count: 14 },
];
const bank = {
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
  return tokens.map(token => Array.isArray(token) ? fraction(...token) : token);
}

function taskCard(item, number) {
  const card = element('article', 'task');
  const formula = element('p', 'formula');
  if (item.equation) {
    formula.append(...formulaParts(item.equation));
  } else {
    formula.append('Пусть ', element('span', 'expression', 'a = ' + item.a), ' и ',
      element('span', 'expression', 'b = ' + item.b), '.');
  }
  const answer = element('details');
  const answerText = element('p', 'formula answer');
  if (item.equation) {
    answerText.append(...formulaParts(item.answer));
  } else {
    const [a, b, q] = item.answer.map(signed);
    answerText.append('a = ' + a + ', b = ' + b + ', ', fraction('b', 'a'), ' = ' + q);
  }
  answer.append(element('summary', '', 'Показать ответ'), answerText);
  answer.addEventListener('toggle', () => {
    answer.firstElementChild.textContent = answer.open ? 'Скрыть ответ' : 'Показать ответ';
  });
  card.append(element('h3', '', 'Задание ' + String(number).padStart(2, '0')), formula, answer);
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

  const numbered = collection.items.map((item, index) => ({ item, number: index + 1 }));
  const pageSize = 10;
  let page = 0;
  function showPage() {
    const selected = numbered.filter(entry => !filter.value || entry.item.type === filter.value);
    const pages = Math.ceil(selected.length / pageSize);
    const start = page * pageSize;
    tasks.replaceChildren(...selected.slice(start, start + pageSize).map(entry => taskCard(entry.item, entry.number)));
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

function render() {
  const { section, number } = readRoute();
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

window.addEventListener('hashchange', render);
render();
if (location.hash.includes('/')) {
  document.querySelector('#bank').scrollIntoView();
}
