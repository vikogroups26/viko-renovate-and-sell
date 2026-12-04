(() => {
  const panel = document.querySelector('#plan .choices');
  const link = document.getElementById('bath-whatsapp');
  if (!panel || !link) return;
  const refresh = () => {
    const chosen = Array.from(panel.querySelectorAll('input:checked'), item => item.value);
    const details = chosen.length ? '\nДейности: ' + chosen.join(', ') + '.' : '';
    link.href = 'https://wa.me/359879464649?text=' + encodeURIComponent('Здравейте, VIKO Groups! Планирам ремонт на баня в София.\nКвартал: …\nПлощ: …' + details);
  };
  panel.addEventListener('change', refresh);
  refresh();
})();
