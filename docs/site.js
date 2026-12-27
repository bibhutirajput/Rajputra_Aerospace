// Small script for the hosted copy of the website: menu, aircraft views, image viewer.
const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]

// Content fades in as it scrolls into view
const reveal = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('seen'); reveal.unobserve(e.target) }
  }),
  { rootMargin: '-60px' },
)
$$('[data-reveal]').forEach((el) => reveal.observe(el))

// Highlight the menu link of the section in view
const links = $$('header nav[aria-label="Sections"]:not(#mobile-nav) a')
const spy = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return
    links.forEach((a) => {
      const on = a.getAttribute('href') === '#' + e.target.id
      a.classList.toggle('bg-panel-2', on)
      a.classList.toggle('text-ink', on)
      a.classList.toggle('text-muted', !on)
    })
  }),
  { rootMargin: '-45% 0px -50% 0px' },
)
$$('main > section').forEach((s) => spy.observe(s))

// Phone menu
const menu = $('#mobile-nav')
const toggle = $('[aria-controls="mobile-nav"]')
function setMenu(open) {
  menu.hidden = !open
  toggle.setAttribute('aria-expanded', open)
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  $('path', toggle).setAttribute('d', open ? 'M6 6 L18 18 M18 6 L6 18' : 'M4 7 H20 M4 12 H20 M4 17 H20')
}
toggle.addEventListener('click', () => setMenu(menu.hidden))
$$('header a').forEach((a) => a.addEventListener('click', () => setMenu(false)))

// Aircraft views
const views = [
  {
    "id": "top",
    "label": "Top",
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/top.webp",
    "alt": "Top view showing the swept aft pylons and two-blade rotor"
  },
  {
    "id": "right",
    "label": "Right",
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/side-right.webp",
    "alt": "Right side view of the Rajputra Aerospace aircraft"
  },
  {
    "id": "front",
    "label": "Front",
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/front.webp",
    "alt": "Front view showing the bubble canopy, nose wheel and both rear thrusters"
  },
  {
    "id": "left",
    "label": "Left",
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/side-left.webp",
    "alt": "Left side view of the Rajputra Aerospace aircraft on its tricycle landing gear"
  },
  {
    "id": "rear",
    "label": "Rear",
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/rear.webp",
    "alt": "Rear view showing the boat-tail and twin ducted thruster nacelles"
  }
]
const pictures = [
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/side-left.webp",
    "alt": "The Rajputra Aerospace aircraft in copper and carbon fibre, left side profile on a white background",
    "caption": "Rajputra Aerospace · left profile"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/dubai.webp",
    "label": "Urban air mobility",
    "caption": "Urban air mobility · city skyline at dusk",
    "alt": "The Rajputra Aerospace aircraft flying over a dense city skyline at dusk"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/monaco.webp",
    "label": "Coastal",
    "caption": "Coastal · harbour flyover",
    "alt": "The Rajputra Aerospace aircraft over a harbour lined with yachts at sunset"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/maldives.webp",
    "label": "Island hopping",
    "caption": "Island hopping · atolls and reefs",
    "alt": "The Rajputra Aerospace aircraft above turquoise atolls and coral reefs"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/canyon.webp",
    "label": "Rough terrain",
    "caption": "Rough terrain · low-level canyon flight",
    "alt": "The Rajputra Aerospace aircraft flying low through a red sandstone canyon"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/tokyo.webp",
    "label": "Night operations",
    "caption": "Night operations · neon city in rain",
    "alt": "Rear view of the Rajputra Aerospace aircraft with glowing ducted fans flying between neon-lit buildings in the rain"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/hangar.webp",
    "label": "Hangar",
    "caption": "Hangar · front view",
    "alt": "Front view of the Rajputra Aerospace aircraft hovering in a lit hangar with its reflection on the floor"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/fjord.webp",
    "label": "Mountain valleys",
    "caption": "Mountain valleys · fjord between waterfalls",
    "alt": "The Rajputra Aerospace aircraft flying through a misty fjord between cliffs and waterfalls"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/river.webp",
    "label": "Remote access",
    "caption": "Remote access · river at sunset",
    "alt": "The Rajputra Aerospace aircraft flying low over a forest river at sunset"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/monaco-rooftop.webp",
    "label": "Rooftop landing",
    "caption": "Rooftop landing · harbour city helipad",
    "alt": "The Rajputra Aerospace aircraft parked on its wheels on a rooftop helipad above a harbour at sunset"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/top.webp",
    "caption": "Rajputra Aerospace · top view",
    "alt": "Top-down view of the Rajputra Aerospace aircraft showing the 2-blade rotor, cockpit and rear ducted thrusters on swept pylons"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/side-right.webp",
    "caption": "Rajputra Aerospace · right profile",
    "alt": "The Rajputra Aerospace aircraft, right side profile on a white background"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/cfd.webp",
    "name": "CFD airflow",
    "code": "RAJP · AERO",
    "caption": "Aerodynamic CFD airflow simulation",
    "alt": "CFD airflow simulation showing streamlines around the teardrop fuselage and rear ducted thrusters"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/exploded.webp",
    "name": "Exploded assembly",
    "code": "RAJP10103",
    "caption": "Exploded assembly diagram · RAJP10103",
    "alt": "Exploded assembly diagram showing canopy, seats, battery pack and ducted thruster components"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/blueprint.webp",
    "name": "Blueprint",
    "code": "RAJP10123",
    "caption": "Blueprint · multi-view · RAJP10123",
    "alt": "Blueprint with top, front, rear, side and isometric views"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/spec-sheet.webp",
    "name": "Spec sheet",
    "code": "1:10",
    "caption": "Technical specification sheet · scale 1:10",
    "alt": "Technical specification sheet with front, top and side profile views"
  },
  {
    "src": "https://raw.githubusercontent.com/bibhutirajput/Rajputra_Aerospace/hosting/Rajputra_Aerospace_client/public/images/four-view.webp",
    "name": "Four-view",
    "code": "1:10",
    "caption": "Four-view line drawing · scale 1:10",
    "alt": "Four-view line drawing labelling rotor mast, teardrop fuselage, pylons and wheels"
  }
]
const tabs = $$('[role="tab"]')
const stage = $('section[aria-labelledby="angles-h"] img')
const label = stage.parentElement.querySelector('p')
const on = ['border-copper', 'bg-copper', 'text-[#140b03]']
const off = ['border-line', 'text-muted', 'hover:border-copper', 'hover:text-ink']
tabs.forEach((tab, i) => tab.addEventListener('click', () => {
  tabs.forEach((t) => {
    const chosen = t === tab
    t.setAttribute('aria-selected', chosen)
    on.forEach((c) => t.classList.toggle(c, chosen))
    off.forEach((c) => t.classList.toggle(c, !chosen))
  })
  stage.src = views[i].src
  stage.alt = views[i].alt
  label.textContent = views[i].label + ' view'
}))

// Full-size image viewer
const viewer = $('dialog')
const image = $('img', viewer)
const caption = $('p', viewer)
const [previous, next, close] = $$('button', viewer)
let index = 0
function show(i) {
  index = (i + pictures.length) % pictures.length
  image.src = pictures[index].src
  image.alt = pictures[index].alt
  caption.firstElementChild.textContent = `${index + 1} / ${pictures.length}`
  caption.lastChild.textContent = pictures[index].caption
}
$$('button[aria-label^="View full size"]').forEach((b) => b.addEventListener('click', () => {
  const src = $('img', b).getAttribute('src')
  show(pictures.findIndex((p) => p.src === src))
  viewer.showModal()
}))
previous.addEventListener('click', () => show(index - 1))
next.addEventListener('click', () => show(index + 1))
close.addEventListener('click', () => viewer.close())
viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close() })
viewer.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') show(index + 1)
  if (e.key === 'ArrowLeft') show(index - 1)
})
let from = null
image.addEventListener('pointerdown', (e) => { from = e.clientX })
window.addEventListener('pointerup', (e) => {
  if (from !== null && Math.abs(e.clientX - from) > 60) show(index + (e.clientX < from ? 1 : -1))
  from = null
})
