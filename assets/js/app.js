/* ============================================================
   MATÍAS JOYERÍA — lógica del catálogo, ficha del producto y
   botones de WhatsApp (no hace falta tocar nada aquí si solo
   editas productos.js)
   ============================================================ */

function formatearPrecio(n) {
  return "$ " + Number(n).toLocaleString("es-CO");
}

function linkWhatsApp(texto) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
}

function escapar(t) {
  return String(t || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

let varianteActual = 0;
function tieneVariantes(p) {
  return Array.isArray(p.variantes) && p.variantes.length > 0;
}
function fotosDe(p, vi) {
  if (tieneVariantes(p)) {
    const v = p.variantes[Math.min(vi ?? varianteActual, p.variantes.length - 1)];
    return (v && v.fotos) || [];
  }
  if (Array.isArray(p.fotos) && p.fotos.length) return p.fotos;
  if (p.foto) return [p.foto];
  return [];
}

/* ---------------- Tarjeta del catálogo ---------------- */
function tarjetaProducto(p, i) {
  const fotos = fotosDe(p, 0);
  const foto = fotos.length
    ? `<img src="${escapar(fotos[0])}" alt="${escapar(p.nombre)}" loading="lazy">`
    : `<div class="marca-agua"><img src="assets/img/logo.png" alt=""><small>Foto próximamente</small></div>`;
  const etiqueta = p.etiqueta ? `<span class="tarjeta-etiqueta">${escapar(p.etiqueta)}</span>` : "";
  const colores = tieneVariantes(p)
    ? `<span class="tarjeta-colores"><i class="bi bi-palette"></i> ${p.variantes.length} colores</span>` : "";
  return `
    <article class="tarjeta reveal" data-categoria="${escapar(p.categoria)}" data-idx="${i}" tabindex="0" role="button" aria-label="Ver ${escapar(p.nombre)}">
      <div class="tarjeta-foto">
        ${etiqueta}
        ${foto}
        ${colores}
        <span class="ver-detalle"><i class="bi bi-zoom-in"></i> Ver detalle</span>
      </div>
      <div class="tarjeta-cuerpo">
        <div class="tarjeta-categoria">${escapar(p.categoria)} <span class="tarjeta-cod">· ${escapar(p.codigo)}</span></div>
        <h3 class="tarjeta-nombre">${escapar(p.nombre)}</h3>
        <p class="tarjeta-desc">${escapar(p.descripcion)}</p>
        <div class="tarjeta-pie">
          ${p.precio
            ? `<div class="tarjeta-precio">${formatearPrecio(p.precio)}<small>Oro laminado 18k</small></div>`
            : `<div class="tarjeta-precio tarjeta-precio-consultar">Precio por WhatsApp<small>Oro laminado 18k</small></div>`}
          <a class="btn-wa-mini" href="${linkWhatsApp(CONFIG.mensajeProducto(p))}" target="_blank" rel="noopener">
            <i class="bi bi-whatsapp"></i> Pedir
          </a>
        </div>
      </div>
    </article>`;
}

function pintarCatalogo(categoria) {
  const grid = document.getElementById("grid-productos");
  if (!grid) return;
  const lista = PRODUCTOS.map((p, i) => ({ p, i }))
    .filter(({ p }) => !categoria || categoria === "Todos" || p.categoria === categoria);
  if (!lista.length) {
    grid.innerHTML = `<div class="vacio">Muy pronto nuevas piezas en esta categoría ✨</div>`;
    return;
  }
  grid.innerHTML = lista.map(({ p, i }) => tarjetaProducto(p, i)).join("");
  activarReveal();
}

function pintarFiltros() {
  const cont = document.getElementById("filtros");
  if (!cont) return;
  const cats = ["Todos", ...new Set(PRODUCTOS.map((p) => p.categoria))];
  cont.innerHTML = cats.map((c, i) =>
    `<button class="chip${i === 0 ? " activo" : ""}" data-cat="${escapar(c)}">${escapar(c)}</button>`
  ).join("");
  cont.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    cont.querySelectorAll(".chip").forEach((x) => x.classList.remove("activo"));
    b.classList.add("activo");
    pintarCatalogo(b.dataset.cat);
  });
}

/* ---------------- Ficha del producto (modal) ---------------- */
let productoActual = null;
let fotoActual = 0;

function crearModal() {
  if (document.getElementById("modal-joy")) return;
  const div = document.createElement("div");
  div.id = "modal-joy";
  div.className = "modal-joy";
  div.setAttribute("aria-hidden", "true");
  div.innerHTML = `
    <div class="modal-fondo" data-cerrar></div>
    <div class="modal-caja" role="dialog" aria-modal="true" aria-labelledby="mf-nombre">
      <button class="modal-cerrar" data-cerrar aria-label="Cerrar"><i class="bi bi-x-lg"></i></button>
      <div class="modal-grid">
        <div class="modal-fotos">
          <div class="modal-foto-principal">
            <img id="mf-img" src="" alt="">
            <button class="modal-flecha prev" type="button" aria-label="Foto anterior"><i class="bi bi-chevron-left"></i></button>
            <button class="modal-flecha next" type="button" aria-label="Foto siguiente"><i class="bi bi-chevron-right"></i></button>
          </div>
          <div class="modal-miniaturas" id="mf-thumbs"></div>
        </div>
        <div class="modal-info">
          <div class="modal-ref" id="mf-ref"></div>
          <h2 class="modal-nombre" id="mf-nombre"></h2>
          <div class="modal-precio" id="mf-precio"></div>
          <div class="modal-variantes" id="mf-variantes"></div>
          <p class="modal-desc" id="mf-desc"></p>
          <div class="modal-bloque">
            <h4><i class="bi bi-bookmark-star"></i> Significado</h4>
            <p id="mf-historia"></p>
          </div>
          <div class="modal-bloque">
            <h4><i class="bi bi-stars"></i> Ocasiones ideales</h4>
            <p id="mf-ocasion"></p>
          </div>
          <a id="mf-wa" class="btn-oro modal-wa" target="_blank" rel="noopener">
            <i class="bi bi-whatsapp"></i> Pedir por WhatsApp
          </a>
          <p class="modal-nota"><i class="bi bi-shield-check"></i> Garantía de 2 años · Envíos nacionales · Oro laminado 18k</p>
        </div>
      </div>
    </div>`;
  document.body.appendChild(div);

  div.querySelectorAll("[data-cerrar]").forEach((el) => el.addEventListener("click", cerrarModal));
  div.querySelector(".prev").addEventListener("click", () => moverFoto(-1));
  div.querySelector(".next").addEventListener("click", () => moverFoto(1));
  document.addEventListener("keydown", (e) => {
    if (!div.classList.contains("abierto")) return;
    if (e.key === "Escape") cerrarModal();
    if (e.key === "ArrowLeft") moverFoto(-1);
    if (e.key === "ArrowRight") moverFoto(1);
  });
}

function mostrarFoto(idx) {
  if (!productoActual) return;
  const fotos = fotosDe(productoActual);
  if (!fotos.length) return;
  fotoActual = (idx + fotos.length) % fotos.length;
  const img = document.getElementById("mf-img");
  img.src = fotos[fotoActual];
  img.alt = `${productoActual.nombre} — foto ${fotoActual + 1}`;
  const thumbs = document.querySelectorAll("#mf-thumbs img");
  thumbs.forEach((t, i) => t.classList.toggle("activa", i === fotoActual));
  const hayVarias = fotos.length > 1;
  document.querySelectorAll(".modal-flecha").forEach((b) => (b.style.display = hayVarias ? "flex" : "none"));
}

function moverFoto(dir) {
  if (!productoActual) return;
  const n = fotosDe(productoActual).length;
  if (n > 1) mostrarFoto(fotoActual + dir);
}

function pintarVariantes(p) {
  const cont = document.getElementById("mf-variantes");
  const wa = document.getElementById("mf-wa");
  if (!tieneVariantes(p)) {
    cont.style.display = "none";
    cont.innerHTML = "";
    wa.href = linkWhatsApp(CONFIG.mensajeProducto(p));
    return;
  }
  cont.style.display = "flex";
  cont.innerHTML =
    `<span class="modal-var-label">Color de hilo:</span>` +
    p.variantes.map((v, i) =>
      `<button type="button" class="var-chip${i === varianteActual ? " activo" : ""}" data-var="${i}">${escapar(v.nombre)}</button>`
    ).join("");
  cont.querySelectorAll(".var-chip").forEach((b) =>
    b.addEventListener("click", () => {
      varianteActual = Number(b.dataset.var);
      pintarVariantes(p);
      const fotos = fotosDe(p);
      const thumbs = document.getElementById("mf-thumbs");
      thumbs.innerHTML = fotos.map((f, i) =>
        `<img src="${escapar(f)}" alt="Foto ${i + 1}" data-i="${i}" class="${i === 0 ? "activa" : ""}">`
      ).join("");
      thumbs.style.display = fotos.length > 1 ? "flex" : "none";
      thumbs.querySelectorAll("img").forEach((t) =>
        t.addEventListener("click", () => mostrarFoto(Number(t.dataset.i)))
      );
      mostrarFoto(0);
    })
  );
  const nombreVar = p.variantes[varianteActual] ? p.variantes[varianteActual].nombre : "";
  wa.href = linkWhatsApp(CONFIG.mensajeProducto(p, nombreVar));
}

function abrirModal(idx) {
  const p = PRODUCTOS[idx];
  if (!p) return;
  crearModal();
  productoActual = p;
  fotoActual = 0;
  varianteActual = 0;

  document.getElementById("mf-ref").innerHTML =
    `<span class="modal-cat">${escapar(p.categoria)}</span><span class="modal-cod">Ref. ${escapar(p.codigo)}</span>`;
  document.getElementById("mf-nombre").textContent = p.nombre;
  document.getElementById("mf-precio").innerHTML = p.precio
    ? `${formatearPrecio(p.precio)}<small>Oro laminado 18k de la mejor calidad</small>`
    : `Precio por WhatsApp<small>Oro laminado 18k de la mejor calidad</small>`;
  document.getElementById("mf-desc").textContent = p.descripcion || "";
  document.getElementById("mf-historia").textContent = p.historia || "";
  document.getElementById("mf-ocasion").textContent = p.ocasion || "";
  pintarVariantes(p);

  const fotos = fotosDe(p);
  const thumbs = document.getElementById("mf-thumbs");
  thumbs.innerHTML = fotos.map((f, i) =>
    `<img src="${escapar(f)}" alt="Foto ${i + 1}" data-i="${i}" class="${i === 0 ? "activa" : ""}">`
  ).join("");
  thumbs.style.display = fotos.length > 1 ? "flex" : "none";
  thumbs.querySelectorAll("img").forEach((t) =>
    t.addEventListener("click", () => mostrarFoto(Number(t.dataset.i)))
  );
  mostrarFoto(0);

  const modal = document.getElementById("modal-joy");
  modal.classList.add("abierto");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-abierto");
  modal.querySelector(".modal-cerrar").focus();
}

function cerrarModal() {
  const modal = document.getElementById("modal-joy");
  if (!modal) return;
  modal.classList.remove("abierto");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-abierto");
  productoActual = null;
}

/* ---------------- Enlaces generales y reveal ---------------- */
function pintarEnlaces() {
  document.querySelectorAll("a[data-wa]").forEach((a) => {
    a.setAttribute("href", linkWhatsApp(CONFIG.mensajeGeneral));
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
  });
}

// Quarto/otros scripts reescriben los href="#" al cargar; para que el botón
// nunca falle, además del href se atiende el clic directamente.
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest("a[data-wa]");
  if (!a) return;
  e.preventDefault();
  window.open(linkWhatsApp(CONFIG.mensajeGeneral), "_blank", "noopener");
});

let observador;
function activarReveal() {
  if (!observador) {
    observador = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("visible"); observador.unobserve(en.target); }
      });
    }, { threshold: 0.06 });
  }
  document.querySelectorAll(".reveal:not(.visible)").forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i % 8, 5) * 60}ms`;
    observador.observe(el);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  pintarFiltros();
  pintarCatalogo("Todos");
  pintarEnlaces();
  crearModal();
  activarReveal();
  window.addEventListener("load", () => {
    pintarEnlaces();
    setTimeout(pintarEnlaces, 400);
  });

  // Abrir la ficha al tocar una tarjeta (sin abrir la del botón de WhatsApp)
  document.getElementById("grid-productos").addEventListener("click", (e) => {
    if (e.target.closest(".btn-wa-mini")) return;
    const card = e.target.closest(".tarjeta");
    if (card) abrirModal(Number(card.dataset.idx));
  });
  document.getElementById("grid-productos").addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".tarjeta");
    if (card) { e.preventDefault(); abrirModal(Number(card.dataset.idx)); }
  });

  // Cerrar menú móvil al tocar un enlace
  document.querySelectorAll(".navbar .nav-link").forEach((a) => {
    a.addEventListener("click", () => {
      const c = document.querySelector(".navbar-collapse.show");
      if (c && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(c).hide();
    });
  });
});
