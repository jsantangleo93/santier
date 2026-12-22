const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = id => PRODUCTS.find(p => p.id === id);
const priceOf = p => p.price == null ? "Price on request" : `$${p.price}`;

/* Bag, remembered between visits when the browser allows it.
   Saved lines are only kept if they still match the catalogue. */
const validLine = l => {
  const p = byId(l?.id);
  return p && p.colours.includes(l.colour) && p.sizes.includes(l.size) && Number.isInteger(l.qty) && l.qty > 0;
};
const loadBag = () => {
  try { return (JSON.parse(localStorage.getItem("santier-bag")) || []).filter(validLine); } catch { return []; }
};
let bag = loadBag();
const saveBag = () => { try { localStorage.setItem("santier-bag", JSON.stringify(bag)); } catch {} };

/* Every photo in images/ has a 540px-wide copy in images/small/.
   "wide" photos are cropped to a tall box, so they need every pixel: always use the full file. */
const photo = (im, { cls = "", sizes = "(max-width: 960px) 50vw, 25vw", eager = false } = {}) => {
  const zoom = im.zoom ? `transform:scale(${im.zoom});transform-origin:${im.pos}` : "";
  const small = im.src.replace("images/", "images/small/");
  const set = im.wide ? "" : `srcset="${small} 540w, ${im.src} ${im.w || 1080}w" sizes="${sizes}"`;
  return `<img class="${cls}" ${set} src="${im.src}"
    alt="${im.alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} style="object-position:${im.pos};${zoom}">`;
};

/* Touch screens never see the second photo on hover, so don't load it there */
const canHover = matchMedia("(hover: hover)").matches;

const card = (p, big) => {
  const sizes = big ? "(max-width: 960px) 100vw, 50vw" : undefined;
  const second = canHover && p.images[1];
  return `
  <li class="card${big ? " big" : ""}">
    <a href="#/piece/${p.id}">
      <div class="pic">${photo(p.images[0], { sizes })}${second ? photo({ ...second, alt: "" }, { cls: "alt", sizes }) : ""}</div>
      <h3>${p.name}</h3>
      <p>${p.colours.length > 1 ? `${p.colours.length} colors` : p.colours[0]}</p>
      <p>${priceOf(p)}</p>
    </a>
  </li>`;
};

function showGrid(type) {
  const grid = $("#grid");
  if (grid.dataset.type === type) return;
  grid.dataset.type = type;
  const list = type === "all" ? PRODUCTS : PRODUCTS.filter(p => p.type === type);
  grid.innerHTML = list.map(p => card(p, type === "all" && p.feature)).join("");
  $$("[data-filter]").forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === type));
}

const options = (name, legend, list) => `
  <fieldset><legend>${legend}</legend><div class="opts">
    ${list.map((v, i) => `<label><input type="radio" name="${name}" value="${v}"${i ? "" : " checked"}><span>${v}</span></label>`).join("")}
  </div></fieldset>`;

function showPiece(p) {
  const others = PRODUCTS.filter(o => o.id !== p.id);
  const more = [...others.filter(o => o.type === p.type), ...others.filter(o => o.type !== p.type)].slice(0, 4);
  const sizes = p.images.length > 1 ? "(max-width: 720px) 90vw, 30vw" : "(max-width: 720px) 100vw, 60vw";
  $("#piece").innerHTML = `
    <article class="piece">
      <div class="shots">${p.images.map((im, i) => `<div class="pic">${photo(im, { sizes, eager: i === 0 })}</div>`).join("")}</div>
      <form class="info">
        <a class="back" href="#/shop/all">Back to everything</a>
        <h1>${p.name}</h1>
        <p class="price">${priceOf(p)}</p>
        <p class="desc">${p.text}</p>
        <p class="wear">How to wear it: ${p.wear}</p>
        ${options("colour", "Color", p.colours)}
        ${options("size", "Size", p.sizes)}
        <button class="btn">Add to bag</button>
        <p><a class="link" href="${INSTAGRAM}" target="_blank" rel="noopener">Ask us about this piece</a></p>
      </form>
    </article>
    <section class="more"><h2>More ways to stand out</h2><ul class="grid">${more.map(o => card(o)).join("")}</ul></section>`;
  $("#piece form").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    addToBag(p, f.get("colour"), f.get("size"));
  });
}

function addToBag(p, colour, size) {
  const same = bag.find(l => l.id === p.id && l.colour === colour && l.size === size);
  if (same) same.qty++;
  else bag.push({ id: p.id, colour, size, qty: 1 });
  saveBag();
  drawBag();
  $("#status").textContent = `${p.name} added to bag`;

  const btn = $("#piece .btn");
  const pic = $("#piece .pic");
  btn.textContent = "Added to bag";
  $$(".print").forEach(k => k.remove());
  /* Stamp the photo, or the button when the photo has scrolled away (as on phones) */
  const box = pic.getBoundingClientRect();
  const target = box.top + box.height * .56 > 100 ? pic : btn;
  target.insertAdjacentHTML("beforeend", `<svg class="print" aria-hidden="true"><use href="#kiss"/></svg>`);
  $(".print", target).addEventListener("animationend", e => {
    e.currentTarget.remove();
    btn.textContent = "Add to bag";
  });
}

const bagLine = (l, i) => {
  const p = byId(l.id);
  const qty = l.qty > 1 ? `, quantity ${l.qty}` : "";
  return `
  <div class="line">
    <div class="pic">${photo({ ...p.images[0], alt: "" }, { sizes: "88px" })}</div>
    <div>
      <h3>${p.name}</h3>
      <p>${l.colour}, ${l.size}${qty}</p>
      <p>${priceOf(p)}</p>
      <button type="button" data-remove="${i}" aria-label="Remove ${p.name}">Remove</button>
    </div>
  </div>`;
};

function drawBag() {
  const n = bag.reduce((t, l) => t + l.qty, 0);
  const c = $("[data-count]");
  c.textContent = n;
  c.classList.toggle("has", n > 0);
  if (!n) {
    $("#bag-body").innerHTML = `
      <p class="empty">Nothing in here yet. Find something that gets people asking.</p>
      <a class="btn" href="#/shop/all">Shop the collection</a>`;
    return;
  }
  $("#bag-body").innerHTML = `
    ${bag.map(bagLine).join("")}
    <p class="bag-note">Online checkout isn't open yet. For now, message us to order.</p>
    <a class="btn" href="${INSTAGRAM}" target="_blank" rel="noopener">Message us on Instagram</a>`;
}

/* Fill the header, menu and filters from TYPES */
function drawTypes() {
  const types = Object.entries(TYPES);
  $$("[data-type-links]").forEach(el => {
    el.outerHTML = types.map(([key, label]) => `<a href="#/shop/${key}">${label}</a>`).join("");
  });
  $("#filters").innerHTML = [["all", "Everything"], ...types]
    .map(([key, label]) => `<button type="button" data-filter="${key}">${label}</button>`).join("");
}

/* Routes: #/  #/shop/<type>  #/piece/<id>  #/story */
let firstLoad = true;
let viaLink = false;            // false when the visitor used Back or Forward
let homeHash = location.hash;
let left = null;                // where they were on the home view before opening a piece
history.scrollRestoration = "manual";

function route() {
  const goingBack = !viaLink && !firstLoad;
  viaLink = false;
  if (!$("#home").hidden) left = { hash: homeHash, y: scrollY };
  $$("dialog[open]").forEach(d => d.close());
  const [, view, arg] = location.hash.split("/");
  const p = view === "piece" && byId(arg);
  $("#home").hidden = !!p;
  $("#piece").hidden = !p;
  document.title = p ? `${p.name} | Santier` : "Santier | A world of style";
  if (p) { showPiece(p); scrollTo(0, 0); }
  else {
    showGrid(view === "shop" && Object.hasOwn(TYPES, arg) ? arg : "all");
    homeHash = location.hash;
    if (goingBack && left?.hash === homeHash) scrollTo(0, left.y);
    else if (view === "shop") $("#shop").scrollIntoView();
    else if (view === "story") $("#story").scrollIntoView();
    else scrollTo(0, 0);
  }
  if (!firstLoad) $("#main").focus({ preventScroll: true });
  firstLoad = false;
}

document.addEventListener("click", e => {
  const t = e.target;
  const opener = t.closest("[data-open]");
  if (opener) return $("#" + opener.dataset.open).showModal();
  if (t.closest("[data-close]") || t.matches("dialog")) return t.closest("dialog").close();
  const f = t.closest("[data-filter]");
  if (f) {
    homeHash = `#/shop/${f.dataset.filter}`;
    history.replaceState(null, "", homeHash);
    return showGrid(f.dataset.filter);
  }
  const r = t.closest("[data-remove]");
  if (r) { bag.splice(+r.dataset.remove, 1); saveBag(); drawBag(); return $("#bag [data-close]").focus(); }
  const a = t.closest('a[href^="#/"]');
  if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
    viaLink = true;
    if (a.getAttribute("href") === location.hash) { e.preventDefault(); route(); }
  }
  if (t.closest(".skip")) { e.preventDefault(); $("#main").focus(); }
});
addEventListener("hashchange", route);
/* Another tab changed the bag */
addEventListener("storage", e => { if (e.key === "santier-bag") { bag = loadBag(); drawBag(); } });
drawTypes();
drawBag();
route();
