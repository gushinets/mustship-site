export function recipientAt(point, targets, padding = 0) {
  return targets.find(box => box.right > box.left && box.bottom > box.top &&
    point.x >= box.left - padding && point.x <= box.right + padding && point.y >= box.top - padding && point.y <= box.bottom + padding)?.id ?? null;
}
export function acceptDelivery(round, recipient) {
  if (round.phase !== 'ready' || !['human', 'robot'].includes(recipient)) return false;
  round.phase = 'result';
  round.recipient = recipient;
  return true;
}
export function followPoint(current, target, elapsed, smoothing = 900) {
  const amount = smoothing === 0 ? 1 : 1 - Math.exp(-elapsed / smoothing);
  return { x: current.x + (target.x - current.x) * amount, y: current.y + (target.y - current.y) * amount };
}

if (typeof document !== 'undefined') {
  const board = document.querySelector('#game');
  const ticket = document.querySelector('#ticket');
  const title = document.querySelector('#result-title');
  const detail = document.querySelector('#result-detail');
  const ownerCaption = document.querySelector('#owner-caption');
  const robotCaption = document.querySelector('#robot-caption');
  const robotNote = document.querySelector('#robot-note');
  const ownerArtTitle = document.querySelector('#owner-art-title');
  const robotArtTitle = document.querySelector('#robot-art-title');
  const hint = document.querySelector('#carry-hint');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const round = { phase: 'ready', recipient: null, number: 1 };
  const timers = new Set();
  let point = null, goal = null;
  let carrying = false, previewing = false;
  let animationFrame = 0, previousFrame = null;

  function later(callback, delay) {
    const timer = setTimeout(() => { timers.delete(timer); callback(); }, delay);
    timers.add(timer);
  }
  function clearTimers() { timers.forEach(clearTimeout); timers.clear(); }
  function setState(state, phase) { board.dataset.state = state; board.dataset.phase = phase; }
  function rect(element) {
    const { left, right, top, bottom } = element.getBoundingClientRect();
    return { left, right, top, bottom };
  }
  function targets() {
    return ['human','robot'].map(id => ({ id, ...rect(document.querySelector('#' + id + '-target')) }));
  }
  function center() {
    const bounds = board.getBoundingClientRect();
    return { x: bounds.width / 2, y: bounds.height * (bounds.width <= 575 ? .49 : .55) };
  }
  function localPoint(x, y) {
    const bounds = board.getBoundingClientRect();
    const halfWidth = ticket.offsetWidth / 2 + 7, halfHeight = ticket.offsetHeight / 2 + 7;
    return { x: Math.max(halfWidth, Math.min(bounds.width - halfWidth, x - bounds.left)),
      y: Math.max(halfHeight, Math.min(bounds.height - halfHeight, y - bounds.top)) };
  }
  function inMiddle(event) {
    const bounds = board.getBoundingClientRect();
    return event.clientX >= bounds.left + bounds.width / 3 &&
      event.clientX <= bounds.left + bounds.width * 2 / 3 &&
      event.clientY >= bounds.top && event.clientY <= bounds.bottom;
  }
  function stopMotion() {
    cancelAnimationFrame(animationFrame);
    animationFrame = 0; previousFrame = null;
  }
  function renderPoint() {
    ticket.style.left = point.x + 'px'; ticket.style.top = point.y + 'px';
  }
  function animate(timestamp) {
    animationFrame = 0;
    if (round.phase !== 'ready' || !point || !goal) return;
    const elapsed = previousFrame === null ? 1000 / 60 : Math.min(50, timestamp - previousFrame);
    previousFrame = timestamp;
    point = followPoint(point, goal, elapsed, reducedMotion.matches ? 0 : 900);
    renderPoint();
    if (Math.hypot(goal.x - point.x, goal.y - point.y) < .5) {
      previousFrame = null;
      if (!carrying && !previewing) park();
      return;
    }
    animationFrame = requestAnimationFrame(animate);
  }
  function move(x, y) {
    if (!point) {
      const bounds = board.getBoundingClientRect(), current = ticket.getBoundingClientRect();
      point = { x: current.left + current.width / 2 - bounds.left,
        y: current.top + current.height / 2 - bounds.top };
    }
    goal = localPoint(x, y);
    board.classList.remove('is-returning','is-arriving');
    if (carrying) {
      stopMotion();
      point = goal;
      const bounds = board.getBoundingClientRect();
      board.dataset.near = recipientAt({ x: bounds.left + goal.x, y: bounds.top + goal.y },
        targets(), Math.min(ticket.offsetWidth, ticket.offsetHeight) * .25) ?? '';
    }
    renderPoint();
    if (!carrying && !animationFrame) animationFrame = requestAnimationFrame(animate);
  }
  function preview(event) {
    previewing = true;
    board.classList.add('is-previewing');
    hint.textContent = 'Клик — взять заявку';
    move(event.clientX, event.clientY);
  }
  function grab(x, y) {
    carrying = true; previewing = false;
    board.classList.remove('is-previewing');
    board.classList.add('is-carrying');
    hint.textContent = 'Ещё клик — отпустить';
    title.textContent = 'Заявка у вас. Выберите получателя и нажмите ещё раз.';
    move(x, y);
  }
  function park(gently = false) {
    stopMotion();
    carrying = false; previewing = false;
    board.classList.remove('is-carrying','is-previewing');
    delete board.dataset.near;
    hint.textContent = 'Клик — взять заявку';
    if (gently && point && !reducedMotion.matches) {
      goal = center();
      board.classList.add('is-returning');
      animationFrame = requestAnimationFrame(animate);
    } else {
      point = null; goal = null;
      board.classList.remove('is-returning');
      ticket.style.left = ''; ticket.style.top = '';
    }
  }
  function ready(isNext = false) {
    round.phase = 'ready'; round.recipient = null;
    setState('ready','ready');
    ticket.classList.remove('is-delivered');
    ticket.style.setProperty('--drop-x','0px'); ticket.style.setProperty('--drop-y','0px');
    park();
    ownerCaption.textContent = 'Вот бы оно само…';
    robotCaption.textContent = '«Мне! Я для этого и нужен»';
    robotNote.textContent = 'Только дайте поработать.';
    ownerArtTitle.textContent = 'Владелец бизнеса уже собирался домой и ждёт новую заявку';
    robotArtTitle.textContent = 'Милый робот-сервис тянет ручки к заявке';
    document.querySelector('#round-label').textContent = isNext ? 'Заявка №' + round.number + '. Кому теперь?' : 'Прилетела как раз под вечер';
    title.textContent = isNext ? 'Прилетела следующая заявка.' : 'Выберите, кому поручить заявку.';
    detail.textContent = 'В середине поля кликните, чтобы взять листик. Следующий клик отдаёт его получателю.';
    if (isNext && !reducedMotion.matches) {
      board.classList.add('is-arriving');
      later(() => board.classList.remove('is-arriving'),2200);
    }
  }
  function deliver(recipient, destination) {
    if (!acceptDelivery(round,recipient)) return;
    stopMotion(); carrying = false; previewing = false;
    board.classList.remove('is-carrying','is-previewing','is-arriving','is-returning');
    ticket.style.setProperty('--drop-x',(destination.x - point.x) + 'px');
    ticket.style.setProperty('--drop-y',(destination.y - point.y) + 'px');
    ticket.classList.add('is-delivered');
    // Release and the picture dissolve begin in this same event, without a waiting stage.
    setState(recipient + '-result','result');
    if (recipient === 'human') {
      title.textContent = 'Владелец разбирает заявку вручную до ночи.';
      detail.textContent = 'Робот остался без дела.';
      ownerCaption.textContent = 'И снова весь вечер за работой…';
      robotCaption.textContent = '«Я бы взял эту работу»';
      robotNote.textContent = 'Скучаю без работы.';
      ownerArtTitle.textContent = 'Уставший владелец остался в офисе до ночи';
      robotArtTitle.textContent = 'Робот грустит, опустив руки: заявку обрабатывает человек';
    } else {
      title.textContent = 'Заявка у сервиса. У владельца свободный вечер.';
      detail.textContent = 'Робот превращает заявку в монетки.';
      ownerCaption.textContent = 'Время — деньги. А вечер — ваш.';
      robotCaption.textContent = '«Люблю свою работу!»';
      robotNote.textContent = 'Время — деньги. Вжух!';
      ownerArtTitle.textContent = 'Владелец отдыхает с чашкой: ноутбук закрыт, у него свободный вечер';
      robotArtTitle.textContent = 'Счастливый робот превращает заявку в золотые монетки';
    }
    later(() => { round.number++; ready(true); },reducedMotion.matches ? 4400 : 5200);
  }
  function drop(x, y) {
    const recipient = recipientAt({ x, y },targets(),Math.min(ticket.offsetWidth,ticket.offsetHeight) * .25);
    if (!recipient) {
      park(true);
      title.textContent = 'Заявка вернулась в середину. Выберите компьютер или робота.';
      return;
    }
    deliver(recipient,localPoint(x,y));
  }
  function hover(event) {
    if (round.phase !== 'ready' || event.pointerType !== 'mouse') return;
    if (carrying) move(event.clientX,event.clientY);
    else if (inMiddle(event)) preview(event);
    else if (previewing) park(true);
  }
  board.addEventListener('pointerenter',hover);
  board.addEventListener('pointermove',hover);
  board.addEventListener('pointerleave',event => {
    if (event.pointerType === 'mouse' && round.phase === 'ready') park(true);
  });
  board.addEventListener('click',event => {
    if (round.phase !== 'ready' || event.button > 0) return;
    event.preventDefault();
    board.focus({ preventScroll:true });
    if (carrying) drop(event.clientX,event.clientY);
    else if (inMiddle(event)) grab(event.clientX,event.clientY);
  });
  board.addEventListener('keydown',event => {
    if (event.key === 'Escape') {
      event.preventDefault(); if (round.phase === 'ready') park(true); return;
    }
    if (round.phase !== 'ready') return;
    const bounds = board.getBoundingClientRect();
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (carrying) drop(bounds.left + goal.x,bounds.top + goal.y);
      else { const start = point ?? center(); grab(bounds.left + start.x,bounds.top + start.y); }
      return;
    }
    const direction = { ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1] }[event.key];
    if (!direction) return;
    event.preventDefault();
    if (!carrying) { const start = point ?? center(); grab(bounds.left + start.x,bounds.top + start.y); }
    const step = event.shiftKey ? 10 : Math.max(15,bounds.width * .035);
    move(bounds.left + goal.x + direction[0] * step,bounds.top + goal.y + direction[1] * step);
  });
  window.addEventListener('resize',() => { if (round.phase === 'ready') park(); });
  document.querySelector('#restart')?.addEventListener('click',() => {
    clearTimers(); round.number = 1; board.classList.remove('is-arriving'); ready();
  });
  document.addEventListener('visibilitychange',() => {
    if (document.hidden) { clearTimers(); ready(); }
  });
  ready();
}
