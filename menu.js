/* MENU DIGITAL — menu.js · categories, search, waiter calls */
"use strict";

const MENU = [
  { cat: "cafe",    name: "Espresso doble",     desc: "Blend de la casa, raspado de cacao",          price: 140, emoji: "☕" },
  { cat: "cafe",    name: "Flat white",         desc: "Arte latte, siempre",                          price: 190, emoji: "🥛" },
  { cat: "cafe",    name: "Cold brew 18 h",     desc: "Con hielo de café, nota a cereza",             price: 210, emoji: "🧊" },
  { cat: "cafe",    name: "V60 Etiopía Guji",   desc: "Durazno y bergamota, lote 07",                 price: 220, emoji: "🌺", badge: "Edición limitada" },
  { cat: "dulce",   name: "Alfajor ORIGEN",     desc: "Dulce de leche, chocolate 64%",                price: 80,  emoji: "🍫" },
  { cat: "dulce",   name: "Torta de almendras", desc: "Glaseado de café, por porción",                price: 190, emoji: "🍰" },
  { cat: "dulce",   name: "Medialuna artesanal", desc: "48 h de fermentación, manteca", price: 90,  emoji: "🥐" },
  { cat: "salado",  name: "Tostón campo",       desc: "Pan de masa madre, queso Colonia y rúcula",    price: 280, emoji: "🥪" },
  { cat: "salado",  name: "Tarta de jamón",     desc: "Masa brisée casera, por porción",              price: 240, emoji: "🥧" },
  { cat: "salado",  name: "Bowl del día",       desc: "Preguntá al mozo — cambia cada día",           price: 320, emoji: "🥗", badge: "Del día" },
];

const CATS = [
  { id: "all",    label: "Todo" },
  { id: "cafe",   label: "Cafés" },
  { id: "dulce",  label: "Dulce" },
  { id: "salado", label: "Salado" },
];

const $ = (s) => document.querySelector(s);
const fmt = (n) => "$U " + n;
let activeCat = "all";
let query = "";

/* toast helper */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

/* categories */
function renderCats() {
  $("#cats").innerHTML = CATS.map(c =>
    `<button class="cat ${c.id === activeCat ? "active" : ""}" data-cat="${c.id}">${c.label}</button>`).join("");
  document.querySelectorAll(".cat").forEach(b => {
    b.onclick = () => { activeCat = b.dataset.cat; renderCats(); renderList(); };
  });
}

/* dishes */
function renderList() {
  const list = MENU.filter(d =>
    (activeCat === "all" || d.cat === activeCat) &&
    (d.name + " " + d.desc).toLowerCase().includes(query)
  );
  $("#list").innerHTML = list.length ? list.map((d, i) => `
    <article class="dish" style="animation-delay:${i * 50}ms">
      <div class="emoji">${d.emoji}</div>
      <div>
        ${d.badge ? `<span class="badge">${d.badge}</span>` : ""}
        <h3>${d.name}</h3>
        <p class="desc">${d.desc}</p>
        <p class="price">${fmt(d.price)}</p>
      </div>
    </article>`).join("")
    : `<p class="empty">No encontramos "${query}" en la carta.<br>El mozo te puede ayudar 🧑‍🍳</p>`;
}

/* search */
$("#q").addEventListener("input", (e) => {
  query = e.target.value.trim().toLowerCase();
  renderList();
});

/* waiter + bill — WhatsApp deep links in production */
$("#callWaiter").addEventListener("click", () => toast("El mozo ya viene a tu mesa 🧑‍🍳"));
$("#askBill").addEventListener("click", () => toast("Cuenta en camino — pagá con tarjeta o en ABITAB"));

renderCats();
renderList();
