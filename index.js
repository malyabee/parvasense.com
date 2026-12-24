const WHATSAPP = '917780201919';

// కొత్త product: ఇక్కడ ఒక లైన్ add చేయండి -> [పేరు, వివరణ, image file]
const products = [
  ['Yellow & Blue Sticky Traps','Sticky sheets for monitoring flying crop pests.','sticky-traps.jpg'],
  ['Fruit Fly Trap','Used with a lure to monitor fruit flies.','fruit-fly-trap.jpg'],
  ['Funnel Trap','Funnel and sleeve trap for moth monitoring.','funnel-trap.jpg'],
  ['Delta Trap','Compact sticky-base trap used with a lure.','delta-trap.jpeg'],
  ['Water Trap','Lure-based trap that collects insects in water.','water-trap.jpeg'],
  ['Pheromone Lures','Pest-specific lures. Tell us your target pest.','lures.png'],
  ['Mini Solar Insect Trap','Solar-powered light trap for night-flying insects.','mini-solar-trap.jpg'],
  ['IPM Stick (4-in-1)','Bird perch, lure trap, solar light trap and sticky trap.','ipm-stick.jpg']
];

const $ = s => document.querySelector(s);

$('#grid').innerHTML = products.map(([name, text, file]) => `<article class="card">
  <div class="slot" data-img="${file}" data-alt="${name}"></div>
  <h3>${name}</h3><p>${text}</p>
</article>`).join('');

// images/ folder లో file ఉంటే చూపిస్తుంది, లేకపోతే file పేరు కనిపిస్తుంది.
// data-hero కి extension అవసరం లేదు: png / jpg / jpeg / webp లో ఉన్నది తీసుకుంటుంది
document.querySelectorAll('.slot[data-img], .slot[data-hero]').forEach(slot => {
  const { img: file, hero, alt } = slot.dataset;
  const names = file ? [file] : ['png', 'jpg', 'jpeg', 'webp'].map(type => `${hero}.${type}`);
  const img = new Image();
  let i = 0;
  const load = () => { img.src = 'images/' + names[i]; };
  slot.textContent = 'images/' + (file || hero);
  img.alt = alt || 'ParvaSense';
  img.onload = () => { slot.textContent = ''; slot.classList.add('filled'); slot.append(img); };
  img.onerror = () => { if (++i < names.length) load(); };
  load();
});

// hero slider: ప్రతి 4 సెకన్లకు తర్వాతి image
const track = $('#track');
let slide = 0;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    slide = (slide + 1) % track.children.length;
    track.style.transform = `translateX(-${slide * 100}%)`;
  }, 4000);
}

$('#order').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello ParvaSense, I want to place an order.')}`;

const nav = $('#nav'), menu = $('#menu');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = () => setMenu(false);

addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#bar').style.width = (scrollY / max * 100) + '%';
}, { passive: true });

const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); observer.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) document.querySelectorAll('#nav a').forEach(a =>
    a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section[id]').forEach(s => spy.observe(s));

$('#form').onsubmit = async e => {
  e.preventDefault();
  const form = e.target, status = $('#status');
  status.textContent = 'Sending…';
  try {
    const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: new FormData(form) });
    const data = await res.json();
    if (!data.success) throw new Error();
    status.textContent = 'Message sent. We will contact you soon.';
    form.reset();
  } catch {
    status.textContent = 'Message not sent. Please WhatsApp us on 7780201919.';
  }
};

// projects carousel
const carousel = $('#carousel');
const move = dir => {
  const step = carousel.firstElementChild.offsetWidth + 20;
  const end = carousel.scrollWidth - carousel.clientWidth - 5;
  if (dir > 0 && carousel.scrollLeft >= end) carousel.scrollTo({ left: 0 });
  else if (dir < 0 && carousel.scrollLeft <= 5) carousel.scrollTo({ left: end });
  else carousel.scrollBy({ left: dir * step });
};
carousel.style.scrollBehavior = 'smooth';
$('#prev').onclick = () => move(-1);
$('#next').onclick = () => move(1);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => { if (!carousel.matches(':hover')) move(1); }, 3500);
}