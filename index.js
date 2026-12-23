const WHATSAPP = '917780201919';

// కొత్త product: ఇక్కడ ఒక లైన్ add చేయండి -> [పేరు, category, వివరణ, image file]
const products = [
  ['Yellow & Blue Sticky Traps','Sticky Traps','Sticky sheets for monitoring flying crop pests.','sticky-traps.jpg'],
  ['Fruit Fly Trap','Pheromone Traps','Used with a lure to monitor fruit flies.','fruit-fly-trap.jpg'],
  ['Funnel Trap','Pheromone Traps','Funnel and sleeve trap for moth monitoring.','funnel-trap.jpg'],
  ['Delta Trap','Pheromone Traps','Compact sticky-base trap used with a lure.','delta-trap.jpg'],
  ['Water Trap','Pheromone Traps','Lure-based trap that collects insects in water.','water-trap.jpg'],
  ['Pheromone Lures','Lures','Pest-specific lures. Tell us your target pest.','lures.jpg'],
  ['Mini Solar Insect Trap','Solar & IPM','Solar-powered light trap for night-flying insects.','mini-solar-trap.jpg'],
  ['IPM Stick (4-in-1)','Solar & IPM','Bird perch, lure trap, solar light trap and sticky trap.','ipm-stick.jpg']
];

const $ = s => document.querySelector(s);
const waLink = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

function fillSlots(root = document) {
  root.querySelectorAll('.slot[data-img]').forEach(slot => {
    const img = new Image();
    slot.textContent = 'images/' + slot.dataset.img;
    img.onload = () => { slot.textContent = ''; slot.classList.add('filled'); slot.append(img); };
    img.alt = slot.dataset.alt || 'ParvaSense';
    img.src = 'images/' + slot.dataset.img;
  });
}

function show(category) {
  $('#grid').innerHTML = products
    .filter(p => category === 'All' || p[1] === category)
    .map(([name, , text, file]) => `<article class="card">
      <div class="slot" data-img="${file}" data-alt="${name}"></div>
      <h3>${name}</h3><p>${text}</p>
      <a class="btn wa" target="_blank" rel="noopener" href="${waLink(`Hello ParvaSense, I want to order: ${name}. Quantity: `)}">Order on WhatsApp</a>
    </article>`).join('');
  fillSlots($('#grid'));
}

['All', ...new Set(products.map(p => p[1]))].forEach((category, i) => {
  const button = document.createElement('button');
  button.textContent = category;
  if (!i) button.className = 'on';
  button.onclick = () => {
    document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('on', b === button));
    show(category);
  };
  $('#filters').append(button);
});
fillSlots();
show('All');

document.querySelectorAll('a.wa[data-msg]').forEach(a => {
  a.href = waLink(a.dataset.msg); a.target = '_blank'; a.rel = 'noopener';
});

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
