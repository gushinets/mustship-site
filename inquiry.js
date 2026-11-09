'use strict';
const form = document.querySelector('#inquiry-form');
const topic = document.querySelector('#topic');
const status = document.querySelector('#form-note');
const submitButton = form.querySelector('button[type="submit"]');
let sending = false;
function chooseTopic(text) {
  if (![...topic.options].some(option => option.value === text)) topic.add(new Option(text, text));
  topic.value = text;
}
document.querySelectorAll('[data-choice]').forEach(link => link.addEventListener('click', () => chooseTopic(link.dataset.choice)));
document.querySelector('#discuss').addEventListener('click', () => chooseTopic(document.querySelector('#project-title').textContent));
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (sending || !form.reportValidity()) return;
  const values = new FormData(form);
  const task = String(values.get('task') || '').trim();
  const reply = String(values.get('reply') || '').trim();
  if (!task || !reply) return;
  const endpoint = form.dataset.submitUrl;
  if (!endpoint || values.get('_honey')) {
    status.dataset.state = 'error';
    status.textContent = 'Не удалось отправить заявку. Попробуйте ещё раз позже.';
    return;
  }
  sending = true;
  submitButton.disabled = true;
  submitButton.textContent = 'Отправляем…';
  form.setAttribute('aria-busy', 'true');
  status.dataset.state = 'sending';
  status.textContent = 'Отправляем вашу заявку…';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);
  try {
    const payload = {
      'Тема': String(values.get('topic') || 'Пока не определились').slice(0, 120),
      'Задача': task.slice(0, 2500),
      'Для ответа': reply.slice(0, 200),
      _honey: ''
    };
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const result = await response.json();
    if (!response.ok || (result.success !== true && result.success !== 'true')) throw new Error('Not accepted');
    form.reset();
    status.dataset.state = 'success';
    status.textContent = 'Заявка принята. Василиса ответит по указанному контакту.';
  } catch {
    status.dataset.state = 'error';
    status.textContent = 'Не получилось отправить заявку. Текст остался в форме — попробуйте ещё раз.';
  } finally {
    clearTimeout(timeout);
    sending = false;
    submitButton.disabled = false;
    submitButton.textContent = 'Отправить заявку';
    form.setAttribute('aria-busy', 'false');
  }
});
