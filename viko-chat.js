(() => {
  const box = document.getElementById('viko-chat');
  if (!box) return;
  const topics = {"repair":["За ориентир ни кажете квартала, квадратурата и какво искате да ремонтирате.","Здравейте, VIKO Groups! Интересувам се от ремонт. Квартал: … Площ: … Какво искам да ремонтирам: …"],"visit":["Изпратете квартал и линк към обявата, ако имате. Кажете кога е следващият оглед.","Здравейте, VIKO Groups! Интересувам се от оглед преди покупка. Квартал: … Линк към обявата: …"],"sell":["Кажете ни къде е имотът и в какво състояние е, за да обсъдим дали си струва да го освежите преди продажба.","Здравейте, VIKO Groups! Планирам продажба на имот. Квартал: … Състояние: …"],"roof":["Кажете ни къде е имотът и какъв е проблемът. Ако има теч, опишете къде се появява. Не се качвайте на покрива за снимки.","Здравейте, VIKO Groups! Имам запитване за ремонт на покрив. Район: … Проблем: …"]};
  const summary = box.querySelector('summary');
  const menu = box.querySelector('.viko-chat-topics');
  const answer = box.querySelector('.viko-chat-answer');
  const close = box.querySelector('.viko-chat-close');
  const whatsapp = box.querySelector('.viko-chat-wa');
  menu.hidden = close.hidden = false;
  menu.addEventListener('click', event => {
    const button = event.target.closest('button[data-topic]');
    if (!button || !Object.hasOwn(topics, button.dataset.topic)) return;
    const [reply, message] = topics[button.dataset.topic];
    for (const item of menu.querySelectorAll('button')) item.setAttribute('aria-pressed', String(item === button));
    answer.hidden = false;
    answer.textContent = reply;
    whatsapp.href = 'https://wa.me/359879464649?text=' + encodeURIComponent(message);
  });
  const dismiss = () => { box.open = false; summary.focus({preventScroll:true}); };
  close.addEventListener('click', dismiss);
  box.addEventListener('keydown', event => {
    if (event.key === 'Escape' && box.open) { event.preventDefault(); dismiss(); }
  });
})();
