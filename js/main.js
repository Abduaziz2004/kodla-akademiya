const $ = (s) => document.querySelector(s);
const sum = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ') + " so'm";

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function renderCourses(level) {
  $('#courses').replaceChildren(...COURSES.filter((c) => level === 'all' || c.level === level).map((c) => {
    const link = el('a', { href: '#ariza', textContent: 'Tanlash' });
    link.addEventListener('click', () => { $('#courseSelect').value = c.id; });
    return el('article', { className: 'course' },
      el('div', {}, el('h3', { textContent: c.title }), el('p', { textContent: c.text })),
      el('div', { textContent: `${c.months} oy, oyiga ${sum(c.price)}` }), link);
  }));
}

$('.filter').addEventListener('click', (e) => {
  const level = e.target.dataset.level;
  if (!level) return;
  document.querySelectorAll('.filter button').forEach((b) => b.setAttribute('aria-pressed', b === e.target));
  renderCourses(level);
});
$('#courseSelect').append(...COURSES.map((c) => new Option(c.title, c.id)));

$('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  const { name, phone } = e.target.elements;
  const digits = phone.value.replace(/\D/g, '');
  const errors = [];
  const check = (input, ok, text) => {
    input.setAttribute('aria-invalid', !ok);
    if (!ok) errors.push([input, text]);
  };
  check(name, name.value.trim().length >= 2, 'Ismingizni yozing.');
  check(phone, /^(998)?\d{9}$/.test(digits), "Telefon raqamini to'liq yozing: +998 90 123 45 67.");
  if (errors.length) {
    $('#message').textContent = errors.map((x) => x[1]).join(' ');
    errors[0][0].focus();
    return;
  }
  // Haqiqiy saytda bu yerda ariza serverga yoki Telegram botga yuboriladi
  $('#message').textContent = "Forma to'g'ri to'ldirildi. Bu namuna sayt, shuning uchun ariza hech qayerga yuborilmadi.";
});
renderCourses('all');
