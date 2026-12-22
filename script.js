const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = id => PRODUCTS.find(p => p.id === id);
const priceOf = p => p.price == null ? "Price on request" : `$${p.price}`;

/* Bag, remembered between visits when the browser allows it */
let bag = [];
try { bag = (JSON.parse(localStorage.getItem("santier-bag")) || []).filter(l => byId(l.id)); } catch {}
const saveBag = () => { try { localStorage.setItem("santier-bag", JSON.stringify(bag)); } catch {} };

const photo = (im, cls = "") =>
  `<img class="${cls}" src="${im.src}" alt="${im.alt}" loading="lazy" style="object-position:${im.pos}${im.zoom ? `;transform:scale(${im.zoom});transform-origin:${im.pos}` : ""}">`;

const card = (p, big) => `
  <li class="card${big ? " big" : ""}">
    <a href="#/piece/${p.id}">
      <div class="pic">${photo(p.images[0])}${p.images[1] ? photo({ ...p.images[1], alt: "" }, "alt") : ""}</div>
      <h3>${p.name}</h3>
      <p>${p.colours.length > 1 ? `${p.colours.length} colors` : p.colours[0]}</p>
      <p>${priceOf(p)}</p>
    </a>
  </li>`;

function showGrid(type) {
  const list = type === "all" ? PRODUCTS : PRODUCTS.filter(p => p.type === type);
  $("#grid").innerHTML = list.map(p => card(p, type === "all" && p.feature)).join("");
  $$("[data-filter]").forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === type));
}

const options = (name, legend, list) => `
  <fieldset><legend>${legend}</legend><div class="opts">
    ${list.map((v, i) => `<label><input type="radio" name="${name}" value="${v}"${i ? "" : " checked"}><span>${v}</span></label>`).join("")}
  </div></fieldset>`;

function showPiece(p) {
  const others = PRODUCTS.filter(o => o.id !== p.id);
  const more = [...others.filter(o => o.type === p.type), ...others.filter(o => o.type !== p.type)].slice(0, 4);
  $("#piece").innerHTML = `
    <article class="piece">
      <div class="shots${p.images.length === 1 ? " one" : ""}">${p.images.map(im => `<div class="pic">${photo(im)}</div>`).join("")}</div>
      <form class="info">
        <a class="back" href="#/shop/all">Back to everything</a>
        <h1>${p.name}</h1>
        <p class="price">${priceOf(p)}</p>
        <p class="desc">${p.text}</p>
        <p class="wear">How to wear it: ${p.wear}</p>
        ${options("colour", "Color", p.colours)}
        ${options("size", "Size", p.sizes)}
        <button class="btn">Add to bag</button>
        <p><a class="link" href="https://www.instagram.com/santier_santier" target="_blank" rel="noopener">Ask us about this piece</a></p>
      </form>
    </article>
    <section class="more"><h2>More ways to stand out</h2><ul class="grid">${more.map(o => card(o)).join("")}</ul></section>`;
  $("form", $("#piece")).addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    addToBag(p, f.get("colour"), f.get("size"));
  });
}

function addToBag(p, colour, size) {
  const same = bag.find(l => l.id === p.id && l.colour === colour && l.size === size);
  if (same) same.qty++; else bag.push({ id: p.id, colour, size, qty: 1 });
  saveBag(); drawBag();
  $("#status").textContent = `${p.name} added to bag`;
  $$(".print").forEach(k => k.remove());
  const pic = $("#piece .pic");
  pic.insertAdjacentHTML("beforeend", `<svg class="print" aria-hidden="true"><use href="#kiss"/></svg>`);
  $(".print", pic).addEventListener("animationend", e => e.currentTarget.remove());
  const btn = $("#piece .btn");
  btn.textContent = "Added to bag";
  clearTimeout(addToBag.t);
  addToBag.t = setTimeout(() => { btn.textContent = "Add to bag"; }, 1900);
}

function drawBag() {
  const n = bag.reduce((t, l) => t + l.qty, 0);
  const c = $("[data-count]");
  c.textContent = n; c.classList.toggle("has", n > 0);
  $("#bag-body").innerHTML = !n
    ? `<p class="empty">Nothing in here yet. Find something that gets people asking.</p><a class="btn" href="#/shop/all">Shop the collection</a>`
    : bag.map((l, i) => {
        const p = byId(l.id);
        return `<div class="line"><div class="pic">${photo({ ...p.images[0], alt: "" })}</div><div>
          <h3>${p.name}</h3><p>${l.colour}, ${l.size.toLowerCase() === "one size" ? "one size" : `size ${l.size}`}${l.qty > 1 ? `, quantity ${l.qty}` : ""}</p><p>${priceOf(p)}</p>
          <button type="button" data-remove="${i}" aria-label="Remove ${p.name}">Remove</button></div></div>`;
      }).join("") + `<p class="bag-note" role="status">Online checkout isn't open yet. For now, message us to order.</p>
        <a class="btn" href="https://www.instagram.com/santier_santier" target="_blank" rel="noopener">Message us on Instagram</a>`;
}

/* Routes: #/  #/shop/<type>  #/piece/<id>  #/story */
let firstLoad = true;
function route() {
  $$("dialog[open]").forEach(d => d.close());
  const [, view, arg] = location.hash.split("/");
  const p = view === "piece" && byId(arg);
  $("#home").hidden = !!p;
  $("#piece").hidden = !p;
  document.title = p ? `${p.name} | Santier` : "Santier | A world of style";
  if (p) { showPiece(p); scrollTo(0, 0); }
  else {
    const type = view === "shop" && $(`[data-filter="${arg}"]`) ? arg : "all";
    showGrid(type);
    if (view === "shop") $("#shop").scrollIntoView();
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
  if (f) { history.replaceState(null, "", `#/shop/${f.dataset.filter}`); return showGrid(f.dataset.filter); }
  const r = t.closest("[data-remove]");
  if (r) { bag.splice(+r.dataset.remove, 1); saveBag(); drawBag(); return $("#bag [data-close]").focus(); }
  const a = t.closest('a[href^="#/"]');
  if (a && a.getAttribute("href") === location.hash) { e.preventDefault(); route(); }
  if (t.closest(".skip")) { e.preventDefault(); $("#main").focus(); }
});
addEventListener("hashchange", route);
drawBag();
route();
