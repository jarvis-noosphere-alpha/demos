document.getElementById('app').innerHTML = "<header>\n  <div class=\"wrap\">\n    <div class=\"who\">\n      <div class=\"ava\" id=\"ava\">?</div>\n      <div>\n        <b id=\"nick\">@…</b>\n        <span id=\"zakaz\">Заказ №…</span>\n      </div>\n    </div>\n    <span class=\"badge\" id=\"badge\">Демо под ваш заказ</span>\n    <h1 id=\"h1\">Демо-вариант под вашу задачу</h1>\n    <p class=\"lead\" id=\"lead\"></p>\n  </div>\n</header>\n\n<div class=\"wrap\">\n  <h2>Карусель: три слайда под вашу тему</h2>\n  <div class=\"slides\" id=\"slides\"></div>\n\n  <h2>Опрос: как пойдёт диалог</h2>\n  <div class=\"poll\" id=\"poll\"></div>\n\n  <h2>Клип: обложка 9:16</h2>\n  <div class=\"clipwrap\" id=\"clipwrap\"></div>\n\n  <h2>Что войдёт в работу</h2>\n  <ul class=\"clean\" id=\"mesyac\"></ul>\n\n  <a class=\"cta\" id=\"cta\" href=\"https://t.me/ArturStork1974\" target=\"_blank\" rel=\"noopener\">Написать в Telegram</a>\n  <p class=\"note\" id=\"note\"></p>\n\n  <footer>Это демо-материал под ваш заказ. Факты о бизнесе не выдуманы, цифры — пример.</footer>\n</div>";
const DATA = window.__DATA__ || {};

const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

$('nick').textContent = '@' + (DATA.nick || 'заказчик');
$('zakaz').textContent = 'Заказ №' + (DATA.nomer || '') + ' · ' + (DATA.nisha || '');
$('badge').textContent = DATA.badge || 'Демо под ваш заказ';
$('h1').textContent = DATA.h1 || 'Демо-вариант под вашу задачу';
$('lead').textContent = DATA.lead || '';

if (DATA.avatar) { $('ava').innerHTML = '<img src="' + esc(DATA.avatar) + '" alt="">'; }
else { $('ava').textContent = (DATA.nick || '?').slice(0, 1).toUpperCase(); }

$('slides').innerHTML = (DATA.slides || []).map(s =>
  '<figure class="slide"><span class="kicker">' + esc(s.kicker || DATA.nomer) + '</span>' +
  '<h3>' + esc(s.title || '') + '</h3><div class="rule"></div>' +
  (s.sub ? '<p class="sub">' + esc(s.sub) + '</p>' : '') +
  '<ul>' + (s.bullets || []).map(b => '<li>' + esc(b) + '</li>').join('') + '</ul>' +
  '<figcaption class="cap">' + esc(s.cap || '') + ' · пример-макет</figcaption></figure>'
).join('');

const p = DATA.poll || {};
$('poll').innerHTML =
  '<div class="poll-head"><div class="ava">' + esc((DATA.nick || '?').slice(0, 1).toUpperCase()) + '</div>' +
  '<div><b>' + esc(DATA.nick || '') + '</b><span>демо-макет, не публикация</span></div></div>' +
  '<div class="poll-q">' + esc(p.q || '') + '</div>' +
  '<div class="opt win"><span class="fill" style="width:' + (p.pa || 0) + '%"></span><span>' + esc(p.a || '') + '</span><b>' + (p.pa || 0) + '%</b></div>' +
  '<div class="opt"><span class="fill" style="width:' + (p.pb || 0) + '%"></span><span>' + esc(p.b || '') + '</span><b>' + (p.pb || 0) + '%</b></div>' +
  '<div class="poll-meta">' + esc(p.votes || '') + ' · ' + esc(p.days || '') + '</div>' +
  '<button class="poll-btn" type="button">Проголосовать</button>';

const c = DATA.clip || {};
$('clipwrap').innerHTML =
  (c.title ? '<figure class="clipfig"><div class="clipcover"><span class="kicker">Клип · ' + esc(c.dur || '') + '</span>' +
    '<h3>' + esc(c.title) + '</h3><div class="rule"></div>' +
    (c.sub ? '<p class="sub">' + esc(c.sub) + '</p>' : '') +
    '<ul>' + (c.bullets || []).map(b => '<li>' + esc(b) + '</li>').join('') + '</ul></div>' +
    '<figcaption>Обложка клипа · 9:16</figcaption></figure>' : '') +
  '<div><p class="muted" style="margin:0 0 10px">' + esc(c.sub || '') + '</p><ul class="clean">' +
  (c.bullets || ['Кадр 1 — вопрос, который задают чаще всего.',
                'Кадр 2 — три шага на экране, без терминов.',
                'Кадр 3 — «напишите, покажу на вашем примере».']).map(b => '<li>' + esc(b) + '</li>').join('') +
  '</ul></div>';

$('mesyac').innerHTML = (DATA.mesyac || []).map(m => '<li>' + esc(m) + '</li>').join('');
$('cta').href = DATA.tg || 'https://t.me/ArturStork1974';
$('note').textContent = [DATA.cena, DATA.srok, DATA.note].filter(Boolean).join(' · ');
