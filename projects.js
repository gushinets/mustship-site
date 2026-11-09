(() => {
'use strict';
const projects = {
  cv: {
    name: 'CV Screener', type: 'Прототип', title: 'Находите нужный опыт в резюме',
    summary: 'Ищет и сравнивает сведения в резюме и документах, отвечает со ссылками на источники.',
    preview: ['assets/projects/hero/cv-window.webp', 360, 748],
    proofSummary: 'Помогаем находить нужные сведения в документах, сравнивать данные и проверять ответы по источникам.',
    situation: 'Откликов много. Чтобы найти конкретный опыт, приходится открывать документы и перечитывать их по одному.',
    input: 'Резюме и другие документы; вопрос о нужных сведениях.',
    output: 'Ответы и сравнение сведений со ссылками на источники. Уточняющий диалог и отчёт по документам.',
    check: 'Смотрите ответ вместе с исходным фрагментом резюме. Решение о найме остаётся за вашим специалистом.',
    application: 'Расскажите, в каких документах вы ищете ответы. Обсудим поиск по вашим материалам и выберем первый сценарий для запуска.',
    disclosure: 'Пример на вымышленных резюме и сохранённых ответах.',
    screens: [['cv-search.png','Поиск','Вопрос по коллекции резюме и ответ со ссылками на источники.'],['cv-source.png','Источник','Сохранённый фрагмент резюме для проверки основания ответа.'],['cv-library.png','База документов','Библиотека документов в реальном интерфейсе прототипа.']],
  },
  scope: {
    name: 'ScopeCreepGuard', type: 'Собственная разработка', title: 'Держите доработки под контролем',
    summary: 'Сравнивает новую просьбу с согласованным объёмом. Помогает подготовить ответ клиенту и документ о допработах.',
    preview: ['assets/projects/hero/scope-window.webp', 360, 753],
    proofSummary: 'Сопоставляем запросы и документы с заданными условиями. Помогаем замечать расхождения и готовить ответ.',
    situation: '«Давайте ещё небольшую правку». Объём растёт, а договорённости о сроках и оплате остаются прежними.',
    input: 'Согласованный объём проекта и новая просьба клиента.',
    output: 'Разбор границ проекта, редактируемый ответ клиенту и документ о дополнительных работах.',
    check: 'Используйте разбор при согласовании допработ. Уточните оценку и отправьте клиенту подготовленный ответ.',
    application: 'Расскажите, как вы согласовываете изменения. Подберём сценарий, который поможет держать объём работ и договорённости под контролем.',
    disclosure: 'Вымышленный проект; оценки демонстрационные.',
    screens: [['scope-current-analysis.png','Разбор','Новый интерфейс: запрос клиента, основания и пример разбора границ проекта.'],['scope-current-request.png','Условия','Исходные условия и согласованный объём проекта.'],['scope-current-reply.png','Ответ','Редактируемый ответ клиенту о дополнительных работах.'],['scope-current-change-order.png','Допработы','Пример оформления документа о дополнительных работах.']],
  },
  model: {
    name: 'Хозблок 3D', type: 'Внутренний проект', title: 'Проверьте размещение до закупки',
    summary: 'Показывает объект снаружи и внутри, помогает проверить размещение и обсудить замечания.',
    preview: ['assets/projects/hero/model-window.webp', 359, 756],
    proofSummary: 'Создаём интерактивные модели: можно осмотреть объект, проверить размещение и обсудить изменения до начала работ.',
    situation: 'На плане всё помещается. Но удобно ли будет пользоваться пространством и заедет ли автомобиль под навес?',
    input: 'Размеры объекта, план и согласованные исходные данные.',
    output: 'Интерактивная 3D-модель: виды снаружи и изнутри, проверка размещения, движение автомобиля и метки замечаний.',
    check: 'Откройте модель, осмотрите объект с разных сторон и отметьте, что нужно изменить до начала работ.',
    application: 'Расскажите, что нужно спланировать. Обсудим модель для одного объекта или инструмент для повторяющихся задач вашей компании.',
    disclosure: 'Эскиз внутреннего проекта. Замечания передаются файлом.',
    screens: [['model-outside.png','Снаружи','Реальный экран модели: общий вид и проверка заезда автомобиля.'],['model-inside.png','Внутри','Внутреннее пространство в интерактивной модели.']],
    demo: 'https://gushinets.github.io/hozblock-3d/?roof=mono', demoLabel: 'Открыть 3D-модель ↗',
  },
  translator: {
    name: 'Live Translator', type: 'Мобильное приложение', title: 'Переводите разговор с одного телефона',
    summary: 'Распознаёт речь, переводит и озвучивает реплики. У каждого собеседника — своя сторона экрана.',
    preview: ['assets/projects/hero/translator-window.webp', 360, 638],
    proofSummary: 'Распознаём речь, переводим и озвучиваем текст. Помогаем общаться на разных языках и работать с голосом.',
    situation: 'Нужно обсудить дело, а общего языка не хватает. Переключения между приложениями прерывают разговор.',
    input: 'Речь двух собеседников и выбранные языки.',
    output: 'Реплики, перевод и озвучка в одном мобильном web-интерфейсе. У каждого собеседника своя сторона экрана.',
    check: 'Говорите по очереди с одного телефона. Каждый видит свою сторону экрана и слышит перевод.',
    application: 'Расскажите, где вашей команде нужен перевод или работа с голосом. Обсудим сценарий, языки и связь с вашими сервисами.',
    disclosure: 'Интерфейс перевода и озвучки.',
    screens: [['translator-playing.png','Перевод','Реальный интерфейс во время озвучивания перевода.'],['translator-speaking.png','Речь','Распознавание реплики первого собеседника.']],
    portrait: true, demo: 'https://livetranslator.anytoolai.store/', demoLabel: 'Открыть приложение ↗',
  },
  bot: {
    name: 'PromptEngineerBot', type: 'Telegram-бот', title: 'Превращайте идею в задание для ИИ',
    summary: 'Уточняет контекст, цель и формат. Готовое задание можно использовать в выбранной ИИ-модели.',
    preview: ['assets/projects/hero/bot-window.webp', 360, 726],
    proofSummary: 'Создаём помощников, которые задают уточняющие вопросы, собирают контекст и помогают решить задачу в диалоге.',
    situation: 'Вы знаете, что хотите получить, но ответ ИИ снова получается слишком общим. Важные условия приходится добавлять по очереди.',
    input: 'Описание задачи обычными словами в Telegram.',
    output: 'Уточнение контекста, цели и формата. Затем — структурированный промпт для дальнейшей работы.',
    check: 'Уточните детали в диалоге и используйте готовое задание в выбранной ИИ-модели.',
    application: 'Расскажите, какие задания ваша команда составляет регулярно. Обсудим помощника с вопросами и шаблонами под вашу работу.',
    disclosure: 'Пример диалога, ответы подготовлены.',
    screens: [], demo: 'https://t.me/prmpt_improver_bot', demoLabel: 'Открыть бота ↗',
  },
  prompt: {
    name: 'PromptOptimizer', type: 'Браузерное расширение', title: 'Сохраняйте удачные промпты',
    summary: 'Помогает доработать запрос и сохранить его в библиотеке для следующих задач.',
    preview: ['assets/projects/hero/prompt-window.webp', 360, 755],
    proofSummary: 'Помогаем составлять тексты и задания для ИИ, сохранять удачные формулировки и повторно использовать шаблоны.',
    situation: 'Подходящая формулировка осталась в старой переписке. Для следующей похожей задачи запрос приходится собирать заново.',
    input: 'Короткий запрос, цель и контекст задачи.',
    output: 'Структурированный промпт и библиотека сохранённых вариантов в расширении браузера.',
    check: 'Редактируйте запрос под задачу и сохраняйте удачные варианты для следующего раза.',
    application: 'Расскажите, с какими промптами работает ваша команда. Обсудим общую библиотеку и шаблоны для повторяющихся задач.',
    disclosure: 'Пример с подготовленными ответами и тестовыми счётчиками.',
    screens: [['prompt-explanation.png','Результат','Улучшенный промпт и объяснение изменений в интерфейсе расширения.'],['prompt-task.png','Задача','Исходный запрос и выбор цели перед подготовкой промпта.'],['prompt-library.png','Библиотека','Сохранённые промпты для повторного использования.']],
  }
};
const root = document.querySelector('#projects');
const $ = (id) => root.querySelector('#' + id);
const tabs = [...root.querySelectorAll('[role="tab"]')];
let current = 'cv';
let activeScreen = 0;
function showScreen(index) {
  activeScreen = index;
  const project = projects[current];
  const [file, , caption] = project.screens[index];
  $('project-image').src = 'assets/projects/' + file;
  $('project-image').alt = project.name + ': ' + caption;
  root.querySelectorAll('.screen-step').forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
}
function selectProject(key) {
  current = key;
  const project = projects[key];
  for (const field of ['name','type','disclosure','title','summary','situation','input','output','check']) {
    $('project-' + field).textContent = project[field];
  }
  tabs.forEach((tab) => {
    const selected = tab.dataset.project === key;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  $('project-panel').setAttribute('aria-labelledby', 'tab-' + key);
  $('selection-status').textContent = 'Выбран проект ' + project.name;
  $('screen-steps').replaceChildren();
  $('screen-open').hidden = !project.screens.length;
  $('screen-toolbar').hidden = !project.screens.length;
  $('bot-scheme').hidden = !!project.screens.length;
  $('screen-open').classList.toggle('is-portrait', !!project.portrait);
  project.screens.forEach((screen, i) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'screen-step'; button.textContent = screen[1];
    button.addEventListener('click', () => showScreen(i));
    $('screen-steps').append(button);
  });
  if (project.screens.length) showScreen(0);
  $('project-demo').hidden = !project.demo;
  if (project.demo) { $('project-demo').href = project.demo; $('project-demo').textContent = project.demoLabel; }
  else $('project-demo').removeAttribute('href');
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectProject(tab.dataset.project));
  tab.addEventListener('keydown', (event) => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    selectProject(tabs[next].dataset.project); tabs[next].focus();
    tabs[next].scrollIntoView({block:'nearest',inline:'nearest'});
  });
});
function openScreen() {
  $('expanded-image').src = $('project-image').src;
  $('expanded-image').alt = $('project-image').alt;
  $('image-dialog-title').textContent = projects[current].name + ' — ' + projects[current].screens[activeScreen][1];
  $('expanded-disclosure').textContent = projects[current].disclosure;
  $('image-dialog').showModal();
}
$('screen-open').addEventListener('click', openScreen);
$('screen-zoom').addEventListener('click', openScreen);
root.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => $(button.dataset.close).close()));
root.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
}));
selectProject(current);

const proof = document.querySelector('.proof-card');
const proofTab = tabs.find(tab => tab.dataset.project === 'cv');
const proofKey = proofTab.dataset.project;
const proofProject = projects[proofKey];
const proofImage = proof.querySelector('.proof-thumb');
[proofImage.src, proofImage.width, proofImage.height] = proofProject.preview;
proofImage.alt = 'Упрощённая карандашная иллюстрация сценария ' + proofProject.name + '. ' + proofProject.disclosure;
proof.querySelector('#proof-title').textContent = proofTab.querySelector('.tab-title').textContent;
proof.querySelector('.proof-copy p').textContent = proofProject.proofSummary;
const proofLink = proof.querySelector('.proof-action-primary');
if (proofProject.demo) {
  proofLink.href = proofProject.demo;
} else {
  proofLink.href = '#projects';
  proofLink.removeAttribute('target');
  proofLink.removeAttribute('rel');
  proofLink.querySelector('span').textContent = 'Посмотреть пример';
  proofLink.addEventListener('click', () => {
    selectProject(proofKey);
    requestAnimationFrame(() => proofTab.focus({ preventScroll: true }));
  });
}
})();
