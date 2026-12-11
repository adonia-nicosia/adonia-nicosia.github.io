(function () {
var form = document.getElementById('order-form');
var thanks = document.getElementById('thanks');
var err = document.getElementById('form-error');
var bouquet = document.getElementById('bouquet');
var sticky = document.getElementById('sticky');
document.querySelectorAll('.pick').forEach(function (b) {
b.addEventListener('click', function () {
var name = b.getAttribute('data-bouquet');
for (var i = 0; i < bouquet.options.length; i++) {
if (bouquet.options[i].text.indexOf(name) === 0) { bouquet.selectedIndex = i; break; }
}
document.dispatchEvent(new CustomEvent('open-order'));
});
});
var d = new Date();
var iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
document.getElementById('date').min = iso;
form.addEventListener('submit', function (e) {
e.preventDefault();
var bad = [];
form.querySelectorAll('[required]').forEach(function (f) {
var ok = f.value.trim() !== '' && (f.type !== 'email' || /^\S+@\S+\.\S+$/.test(f.value));
if (f.id === 'date' && f.value && f.value < iso) ok = false;
f.setAttribute('aria-invalid', ok ? 'false' : 'true');
if (!ok) bad.push(f);
});
var slotEl = document.getElementById('slot'), cityEl = document.getElementById('city');
var nightBad = slotEl.value.indexOf('Nicosia only') > -1 && cityEl.value !== 'Nicosia';
if (nightBad) { slotEl.setAttribute('aria-invalid', 'true'); bad.push(slotEl); }
err.textContent = nightBad ? 'Late and night delivery is available in Nicosia only.' : 'Please fill in the highlighted fields.';
err.hidden = bad.length === 0;
if (bad.length) { bad[0].focus(); return; }
form.hidden = true;
thanks.hidden = false;
thanks.focus();
});
document.getElementById('again').addEventListener('click', function () {
form.reset();
form.hidden = false;
thanks.hidden = true;
form.querySelector('select').focus();
});
var hideEls = [document.getElementById('order'), document.querySelector('.hero'), document.getElementById('bouquets'), document.querySelector('.lang'), document.getElementById('delivery'), document.querySelector('.footer'), document.getElementById('events')];
var visible = new Set();
if ('IntersectionObserver' in window) {
var io = new IntersectionObserver(function (entries) {
entries.forEach(function (en) { en.isIntersecting ? visible.add(en.target) : visible.delete(en.target); });
sticky.classList.toggle('hide', visible.size > 0);
}, { threshold: 0.2 });
hideEls.forEach(function (el) { io.observe(el); });
var rv = new IntersectionObserver(function (entries) {
entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.steps li,.story-inner>*,.delivery>*').forEach(function (el) {
el.classList.add('reveal'); rv.observe(el);
});
}
})();
(function () {
var cards = document.querySelectorAll('.bq');
if (!cards.length) return;
var canHover = window.matchMedia('(hover:hover)').matches;
function open(c) {
cards.forEach(function (x) { x.classList.toggle('is-open', x === c); });
}
cards.forEach(function (c) {
if (canHover) c.addEventListener('mouseenter', function () { open(c); });
c.addEventListener('focusin', function () { open(c); });
c.addEventListener('click', function () {
open(c);
if (window.matchMedia('(max-width:700px)').matches) {
setTimeout(function () {
var r = c.getBoundingClientRect();
if (r.top < 8 || r.bottom > innerHeight - 8) c.scrollIntoView({ block: 'center', behavior: 'smooth' });
}, 700);
}
});
});
})();
(function () {
var sec = document.querySelector('.story-scroll');
var cv = document.getElementById('story-canvas');
if (!sec || !cv || !cv.getContext) return;
var ctx = cv.getContext('2d');
var N = 95, imgs = [], cur = -1, ticking = false;
var items = sec.querySelectorAll('.sp');
var reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
function frameSrc(i) { return 'img/story/f' + String(i + 1).padStart(3, '0') + '.webp'; }
function ready(im) { return im && im.complete && im.naturalWidth > 0; }
function draw(i) {
var k = i;
while (k > 0 && !ready(imgs[k])) k--;
if (!ready(imgs[k]) || k === cur) return;
ctx.drawImage(imgs[k], 0, 0, cv.width, cv.height);
cur = k;
}
var started = false;
function startLoad() {
if (started) return;
started = true;
for (var i = 0; i < N; i++) {
var im = new Image();
im.decoding = 'async';
im.onload = function () { update(); };
im.src = frameSrc(i);
imgs.push(im);
}
}
if ('IntersectionObserver' in window && !reduce) {
new IntersectionObserver(function (es) { if (es[0].isIntersecting) startLoad(); }, { rootMargin: '2200px 0px' }).observe(sec);
} else {
startLoad();
}
function update() {
ticking = false;
var total = sec.offsetHeight - window.innerHeight;
var p = reduce || total <= 0 ? 1 : Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / total));
var pa = Math.min(1, p / 0.7);
draw(Math.round(pa * (N - 1)));
var on = -1;
items.forEach(function (el, k) {
var show = reduce || pa >= 0.04 + k * 0.2;
el.classList.toggle('is-on', show);
if (show) on = k;
});
items.forEach(function (el, k) { el.classList.toggle('is-current', k === on); });
}
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
update();
})();
(function () {
var els = document.querySelectorAll('.lt');
if (!els.length) return;
if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
var io = new IntersectionObserver(function (entries) {
entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.2 });
els.forEach(function (e) { io.observe(e); });
})();
(function () {
var form = document.getElementById('order-form');
var bq = document.getElementById('bouquet'), city = document.getElementById('city');
var sb = document.getElementById('sum-b'), sd = document.getElementById('sum-d'), st = document.getElementById('sum-t');
var tt = document.getElementById('thanks-total');
if (!form || !bq || !city || !sb) return;
function upd() {
var m = /€\s*(\d+)/.exec(bq.value);
var price = m ? parseInt(m[1], 10) : null;
var fee = city.value ? (city.value === 'Nicosia' ? 5 : 10) : null;
sb.textContent = price === null ? 'Choose a bouquet' : bq.value.split(',')[0] + ', €' + price;
sd.textContent = fee === null ? 'Choose a city' : city.value + ', €' + fee;
var total = (price || 0) + (fee || 0);
st.textContent = '€' + total;
if (tt) tt.textContent = price !== null && fee !== null ? 'Total €' + total + ' (bouquet €' + price + ' + delivery €' + fee + ')' : '';
}
bq.addEventListener('change', upd);
city.addEventListener('change', upd);
form.addEventListener('reset', function () { setTimeout(upd, 0); });
document.querySelectorAll('.pick').forEach(function (b) { b.addEventListener('click', function () { setTimeout(upd, 0); }); });
upd();
})();
(function () {
var dlg = document.getElementById('order');
if (!dlg || typeof dlg.showModal !== 'function') return;
var form = document.getElementById('order-form');
var thanks = document.getElementById('thanks');
var root = document.documentElement;
function openOrder() {
if (!dlg.open) dlg.showModal();
root.classList.add('od-open');
var bq = document.getElementById('bouquet');
var first = bq && !bq.value ? bq : document.getElementById('rname');
setTimeout(function () { if (first && thanks.hidden) first.focus({ preventScroll: true }); }, 60);
}
function resetIfDone() {
if (!thanks.hidden) {
form.reset();
form.hidden = false;
thanks.hidden = true;
var e = document.getElementById('form-error'); if (e) e.hidden = true;
}
}
document.addEventListener('open-order', openOrder);
document.addEventListener('click', function (e) {
var a = e.target.closest && e.target.closest('a[href="#order"]');
if (a) { e.preventDefault(); openOrder(); }
});
document.getElementById('od-close').addEventListener('click', function () { dlg.close(); });
var tc = document.getElementById('thanks-close');
if (tc) tc.addEventListener('click', function () { dlg.close(); });
dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('close', function () { root.classList.remove('od-open'); resetIfDone(); });
})();
(function () {
var fab = document.getElementById('fab');
var hero = document.querySelector('.hero');
if (!fab || !hero || !('IntersectionObserver' in window)) return;
var heroSeen = true, hide = new Set();
function upd() { fab.classList.toggle('show', !heroSeen && hide.size === 0); }
new IntersectionObserver(function (es) { heroSeen = es[0].isIntersecting; upd(); }, { threshold: 0.12 }).observe(hero);
var io = new IntersectionObserver(function (es) {
es.forEach(function (e) { e.isIntersecting ? hide.add(e.target) : hide.delete(e.target); });
upd();
}, { threshold: 0.05 });
['.lang', '.events', '.delivery', '.footer', '.bouquets'].forEach(function (s) {
var el = document.querySelector(s); if (el) io.observe(el);
});
})();
(function () {
var dlg = document.getElementById('quote');
if (!dlg || typeof dlg.showModal !== 'function') return;
var form = document.getElementById('quote-form');
var thanks = document.getElementById('quote-thanks');
var err = document.getElementById('quote-error');
var root = document.documentElement;
var d = new Date();
var iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
document.getElementById('q-date').min = iso;
function openQuote() {
if (!dlg.open) dlg.showModal();
root.classList.add('od-open');
setTimeout(function () { if (thanks.hidden) document.getElementById('q-type').focus({ preventScroll: true }); }, 60);
}
document.addEventListener('click', function (e) {
var a = e.target.closest && e.target.closest('a[href="#quote"]');
if (a) { e.preventDefault(); openQuote(); }
});
document.getElementById('quote-close').addEventListener('click', function () { dlg.close(); });
document.getElementById('quote-done').addEventListener('click', function () { dlg.close(); });
dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('close', function () {
root.classList.remove('od-open');
if (!thanks.hidden) { form.reset(); form.hidden = false; thanks.hidden = true; err.hidden = true; }
});
form.addEventListener('submit', function (e) {
e.preventDefault();
var bad = [];
form.querySelectorAll('[required]').forEach(function (f) {
var ok = f.value.trim() !== '' && (f.type !== 'email' || /^\S+@\S+\.\S+$/.test(f.value));
if (f.id === 'q-date' && f.value && f.value < iso) ok = false;
f.setAttribute('aria-invalid', ok ? 'false' : 'true');
if (!ok) bad.push(f);
});
err.hidden = bad.length === 0;
if (bad.length) { bad[0].focus(); return; }
form.hidden = true;
thanks.hidden = false;
thanks.focus();
});
})();
