(() => {
  'use strict';
  const root = document.querySelector('#automation-demo');
  if (!root) return;
  const button = root.querySelector('#run-automation');
  const stages = [...root.querySelectorAll('.automation-stage')];
  const status = root.querySelector('#automation-status');
  const invitation = root.querySelector('#automation-discuss');
  const storyLine = root.querySelector('#story-sentence');
  const messages = ['Тестовая заявка №104 получена.', 'Заявка №104 появилась в таблице.', 'Уведомление о заявке №104 получено.'];
  let running = false;
  const pause = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));

  function activate(index) {
    const stage = stages[index];
    stage.classList.add('is-active');
    stage.setAttribute('aria-current', 'step');
    stage.querySelector('.demo-payload').hidden = false;
    status.textContent = messages[index];
    root.dataset.step = String(index + 1);
  }
  function finish(index) {
    stages[index].classList.remove('is-active');
    stages[index].classList.add('is-done');
    stages[index].removeAttribute('aria-current');
  }

  button.addEventListener('click', async () => {
    if (running) return;
    running = true;
    button.disabled = true;
    button.textContent = 'Сервис принимает заявку…';
    root.classList.remove('is-complete');
    for (const stage of stages) {
      stage.classList.remove('is-active', 'is-done');
      stage.removeAttribute('aria-current');
      stage.querySelector('.demo-payload').hidden = true;
    }
    invitation.textContent = 'У меня тоже есть такая рутина';
    if (storyLine) storyLine.textContent = 'Заявкой занимается сервис. Вы можете собираться дальше.';
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 850;
    for (let index = 0; index < stages.length; index++) {
      activate(index);
      await pause(delay);
      finish(index);
    }
    root.classList.add('is-complete');
    root.dataset.step = 'complete';
    status.textContent = 'Готово: заявка в таблице, команда уведомлена.';
    invitation.textContent = 'Хочу освободить время от такой рутины';
    if (storyLine) storyLine.textContent = 'Заявка у команды. Ваш вечер продолжается.';
    button.textContent = 'Посмотреть ещё раз';
    button.disabled = false;
    running = false;
  });
})();
