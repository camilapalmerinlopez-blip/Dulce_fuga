(() => {
  'use strict';

  const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const business = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
  const minutes = time => {
    const [hour, minute] = time.split(':').map(Number);
    return hour * 60 + minute;
  };
  const hours = weekdays.map(day => {
    const rule = business.openingHoursSpecification.find(item => [item.dayOfWeek].flat().includes(day));
    return { open: minutes(rule.opens), close: minutes(rule.closes) };
  });

  function displayTime(value) {
    const hour = Math.floor(value / 60);
    const minute = String(value % 60).padStart(2, '0');
    return `${hour % 12 || 12}:${minute} ${hour < 12 ? 'am' : 'pm'}`;
  }

  const clock = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Mexico_City',
    weekday: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23'
  });

  function refreshHours() {
    const parts = Object.fromEntries(clock.formatToParts(new Date()).map(part => [part.type, part.value]));
    const day = weekdays.indexOf(parts.weekday);
    const now = Number(parts.hour) * 60 + Number(parts.minute);
    const today = hours[day];
    const yesterday = hours[(day + 6) % 7];
    // El turno nocturno termina en la madrugada del día siguiente.
    const overnight = yesterday.close < yesterday.open && now < yesterday.close;
    const active = overnight || (now >= today.open && (today.close < today.open || now < today.close));
    const next = now < today.open ? today : hours[(day + 1) % 7];
    const closes = overnight ? yesterday.close : today.close;
    const status = document.getElementById('status');
    const message = active
      ? 'Abierto ahora · hasta la' + (closes === 60 ? ' ' : 's ') + displayTime(closes)
      : 'Cerrado · abrimos ' + (next === today ? 'hoy' : 'mañana') + ' a las ' + displayTime(next.open);
    status.classList.toggle('open', active);
    const label = status.querySelector('span');
    if (label.textContent !== message) label.textContent = message;
    document.getElementById('late-service').hidden = !(overnight || today.close < today.open);
    document.querySelectorAll('#hours tr[data-d]').forEach(row => {
      row.classList.toggle('today', Number(row.dataset.d) === day);
    });
    document.getElementById('y').textContent = parts.year;
  }

  refreshHours();
  setInterval(refreshHours, 60000);
  document.addEventListener('visibilitychange', refreshHours);

  if (!('IntersectionObserver' in window)) return;
  const tabs = [...document.querySelectorAll('.tab')];
  const observer = new IntersectionObserver(entries => {
    const visible = entries.find(entry => entry.isIntersecting);
    if (!visible) return;
    for (const tab of tabs) {
      const active = tab.hash === '#' + visible.target.id;
      tab.classList.toggle('on', active);
      if (active) {
        tab.setAttribute('aria-current', 'location');
        tab.parentElement.scrollLeft = tab.offsetLeft - 16;
      } else {
        tab.removeAttribute('aria-current');
      }
    }
  }, {rootMargin: '-140px 0px -60% 0px'});
  document.querySelectorAll('.cat, #extras').forEach(section => observer.observe(section));
})();
