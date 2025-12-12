// Images: images/img1.jpg ... images/img21.jpg
// Art items are highlighted (isArt: true)
// Items are sorted chronologically *inside each era*.

const eras = [
  {
    id: "industrialization",
    title: "Industrialization & Great Exhibition",
    subtitle: "Early modern industry, architecture, and speed",
    items: [
      { year: 1840, title: "Palace of Westminster", creator: "Charles Barry & A.W.N. Pugin", img: "images/img2.jpg", isArt: false },
      { year: 1844, title: "Turner – Rain, Steam, and Speed", creator: "J. M. W. Turner", img: "images/img3.jpg", isArt: true },
      { year: 1851, title: "Crystal Palace", creator: "Joseph Paxton", img: "images/img1.jpg", isArt: false },
    ],
  },

  {
    id: "arts-crafts-art-nouveau",
    title: "Arts & Crafts + Art Nouveau",
    subtitle: "Craft revival and modern ornament",
    items: [
      { year: 1874, title: "Morris Acanthus Wallpaper", creator: "William Morris", img: "images/img4.jpg", isArt: false },
      { year: 1900, title: "Guimard Metro Entrances", creator: "Hector Guimard", img: "images/img5.jpg", isArt: false },
      { year: 1907, title: "Klimt – The Kiss", creator: "Gustav Klimt", img: "images/img6.jpg", isArt: true },
    ],
  },

  {
    id: "art-deco",
    title: "Art Deco",
    subtitle: "Luxury modernity + graphic speed",
    items: [
      { year: 1925, title: "Ruhlmann Grand Salon", creator: "Jacques-Émile Ruhlmann", img: "images/img7.jpg", isArt: false },
      { year: 1927, title: "Cassandre Nord Express", creator: "A. M. Cassandre", img: "images/img8.jpg", isArt: false },
      { year: 1932, title: "Lempicka – Portrait of Madame M.", creator: "Tamara de Lempicka", img: "images/img9.jpg", isArt: true },
    ],
  },

  {
    id: "modernism-bauhaus",
    title: "Modernism & Bauhaus",
    subtitle: "Function, abstraction, and industrial production",
    items: [
      { year: 1923, title: "Kandinsky – Composition VIII", creator: "Wassily Kandinsky", img: "images/img12.jpg", isArt: true },
      { year: 1924, title: "Bauhaus Teapot", creator: "Marianne Brandt", img: "images/img11.jpg", isArt: false },
      { year: 1925, title: "Wassily Chair", creator: "Marcel Breuer", img: "images/img10.jpg", isArt: false },
    ],
  },

  {
    id: "streamlining",
    title: "Streamlining",
    subtitle: "Speed, aerodynamics, consumer modernity",
    items: [
      { year: 1930, title: "Sheeler – American Landscape", creator: "Charles Sheeler", img: "images/img15.jpg", isArt: true },
      { year: 1934, title: "Coldspot Refrigerator", creator: "Raymond Loewy", img: "images/img13.jpg", isArt: false },
      { year: 1946, title: "Greyhound Scenicruiser", creator: "Greyhound (TBD designer)", img: "images/img14.jpg", isArt: false },
    ],
  },

  {
    id: "postwar-pop",
    title: "Postwar & Pop",
    subtitle: "Mass culture + new materials",
    items: [
      { year: 1946, title: "Eames LCM", creator: "Charles & Ray Eames", img: "images/img16.jpg", isArt: false },
      { year: 1962, title: "Warhol – Marilyn Diptych", creator: "Andy Warhol", img: "images/img18.jpg", isArt: true },
      { year: 1967, title: "Panton Chair", creator: "Verner Panton", img: "images/img17.jpg", isArt: false },
    ],
  },

  {
    id: "postmodernism",
    title: "Postmodernism",
    subtitle: "Quotation, irony, and expressive form",
    items: [
      { year: 1978, title: "Proust Chair", creator: "Alessandro Mendini", img: "images/img19.jpg", isArt: false },
      { year: 1981, title: "Memphis Carlton", creator: "Ettore Sottsass", img: "images/img20.jpg", isArt: false },
      { year: 1982, title: "Basquiat – Untitled", creator: "Jean-Michel Basquiat", img: "images/img21.jpg", isArt: true },
    ],
  },
];

// ---------- Build UI ----------
const eraNav = document.getElementById("eraNav");
const timeline = document.getElementById("timeline");

// Nav chips
eraNav.innerHTML = eras
  .map(e => `<a href="#${e.id}" data-era="${e.id}">${e.title}</a>`)
  .join("");

function itemCard(item){
  const badge = item.isArt ? "Art work" : "Design object";
  const artClass = item.isArt ? "art" : "";

  return `
    <article class="card ${artClass}">
      <div class="year"><span>${item.year}</span></div>

      <div class="thumb">
        <img src="${item.img}" alt="${item.title}" loading="lazy">
      </div>

      <div class="meta">
        <div class="titleRow">
          <h3 class="itemTitle">${item.title}</h3>
          <span class="badge">${badge}</span>
        </div>

        <div class="dl">
          <div class="dt">Artist / Designer</div>
          <p class="dd">${item.creator}</p>
        </div>
      </div>
    </article>
  `;
}

eras.forEach((era) => {
  const sorted = [...era.items].sort((a,b) => a.year - b.year);

  const section = document.createElement("section");
  section.className = "era";
  section.id = era.id;

  section.innerHTML = `
    <div class="eraHeader">
      <h2 class="eraTitle">${era.title}</h2>
      <p class="eraSub">${era.subtitle}</p>
    </div>
    <div class="items">
      ${sorted.map(itemCard).join("")}
    </div>
  `;

  timeline.appendChild(section);
});

// ---------- Click-to-scroll with sticky header offset ----------
eraNav.addEventListener("click", (e) => {
  const link = e.target.closest("a");
  if (!link) return;

  const id = link.getAttribute("href")?.replace("#", "");
  const target = document.getElementById(id);
  if (!target) return;

  e.preventDefault();

  const header = document.querySelector(".topbar");
  const offset = header ? header.getBoundingClientRect().height + 12 : 0;

  const y = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: y, behavior: "smooth" });
});

// ---------- Active chip while scrolling ----------
const chips = Array.from(eraNav.querySelectorAll("a"));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    chips.forEach(c => c.classList.toggle("active", c.dataset.era === id));
  });
}, { rootMargin: "-40% 0px -55% 0px", threshold: 0.01 });

eras.forEach((era) => {
  const el = document.getElementById(era.id);
  if (el) observer.observe(el);
});
