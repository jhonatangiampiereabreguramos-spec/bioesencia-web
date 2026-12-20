/* BioEsencia · Comportamiento común del portal + datos de ejemplo */
window.BIO = window.BIO || {};

/* ---------- Datos de ejemplo (en Laravel vendrán de la base de datos) ---------- */
BIO.profesionales = [
  { id: 1, nombre: "Dra. Lucía Paredes", rol: "Médico", esp: "Medicina integrativa", ini: "LP", servicios: ["medica-integrativa", "biodesc-medica"], pais: "Perú", activo: true },
  { id: 2, nombre: "Dr. Andrés Salazar", rol: "Médico", esp: "Medicina integrativa y homeopatía", ini: "AS", servicios: ["medica-integrativa", "homeopatia", "fitoterapia"], pais: "Colombia", activo: true },
  { id: 3, nombre: "Mariana Quispe", rol: "Terapeuta", esp: "Terapia bioenergética", ini: "MQ", servicios: ["reiki", "biomagnetismo", "radiestesia"], pais: "Perú", activo: true },
  { id: 4, nombre: "Carlos Mendoza", rol: "Terapeuta", esp: "Coaching y sistémica familiar", ini: "CM", servicios: ["coaching", "sistemica", "biodesc-emocional"], pais: "México", activo: true },
  { id: 5, nombre: "Sofía Ramírez", rol: "Terapeuta", esp: "Acupuntura y reflexología", ini: "SR", servicios: ["acupuntura", "reflexologia", "flores-bach", "jugoterapia"], pais: "Perú", activo: false },
];

BIO.reservas = [
  { id: "R-1024", paciente: "María Rojas", ini: "MR", servicio: "medica-integrativa", pro: 1, fecha: "2026-12-22", hora: "09:00", modalidad: "Online", estado: "Confirmada", forms: { "01": "ok", "02": "ok", "03": "draft", "05": "none" } },
  { id: "R-1025", paciente: "Jorge Castillo", ini: "JC", servicio: "reiki", pro: 3, fecha: "2026-12-22", hora: "10:30", modalidad: "Online", estado: "Confirmada", forms: { "01": "ok", "02": "draft", "04": "none", "06": "none" } },
  { id: "R-1026", paciente: "Ana López", ini: "AL", servicio: "coaching", pro: 4, fecha: "2026-12-22", hora: "12:00", modalidad: "Presencial", estado: "Pendiente", forms: { "01": "ok", "02": "none", "04": "none", "06": "none" } },
  { id: "R-1027", paciente: "Pedro Huamán", ini: "PH", servicio: "acupuntura", pro: 5, fecha: "2026-12-23", hora: "16:00", modalidad: "Presencial", estado: "Pendiente", forms: { "01": "draft", "02": "none", "04": "none", "06": "none" } },
  { id: "R-1028", paciente: "Lucía Torres", ini: "LT", servicio: "biodesc-medica", pro: 1, fecha: "2026-12-23", hora: "11:00", modalidad: "Online", estado: "Confirmada", forms: { "01": "ok", "02": "none", "03": "none", "05": "none" } },
  { id: "R-1029", paciente: "Raúl Vega", ini: "RV", servicio: "homeopatia", pro: 2, fecha: "2026-12-19", hora: "15:00", modalidad: "Online", estado: "Atendida", forms: { "01": "ok", "02": "ok", "04": "ok", "06": "ok" } },
  { id: "R-1030", paciente: "Carmen Díaz", ini: "CD", servicio: "flores-bach", pro: 5, fecha: "2026-12-18", hora: "17:30", modalidad: "Online", estado: "Cancelada", forms: { "01": "ok", "02": "none", "04": "none", "06": "none" } },
];

BIO.srv = (id) => BIO.servicios.find((s) => s.id === id) || { nombre: id, ruta: "terapeutica" };
BIO.pro = (id) => BIO.profesionales.find((p) => p.id === id) || { nombre: "Sin asignar", ini: "?" };
BIO.dia = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
BIO.fmtDia = (iso) => BIO.dia(iso).toLocaleDateString("es-PE", { weekday: "short", day: "numeric", month: "short" });
BIO.estadoBadge = (e) => `<span class="badge ${{ Confirmada: "badge--ok", Atendida: "badge--ok", Pendiente: "badge--wait", Cancelada: "badge--off" }[e] || "badge--draft"}">${e}</span>`;
BIO.rutaTag = (r) => `<em class="ruta ruta--${r}">${r === "medica" ? "Ruta médica" : "Ruta terapéutica"}</em>`;
BIO.fila = (r, end) => {
  const d = BIO.dia(r.fecha);
  return `<div class="row">
    <div class="row__date"><small>${d.toLocaleDateString("es-PE", { month: "short" })}</small><b>${d.getDate()}</b></div>
    <div class="row__main"><b>${BIO.esc(r.paciente)} · ${BIO.esc(BIO.srv(r.servicio).nombre)}</b><small>${r.hora} · ${r.modalidad} · ${BIO.esc(BIO.pro(r.pro).nombre)}</small></div>
    <div class="row__end">${end || BIO.estadoBadge(r.estado)}</div>
  </div>`;
};

/* ---------- Aviso flotante ---------- */
BIO.toast = (msg) => {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("is-on");
  clearTimeout(BIO._tt);
  BIO._tt = setTimeout(() => t.classList.remove("is-on"), 2800);
};

/* ---------- Modal ---------- */
BIO.modal = (id, open) => {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.toggle("is-on", open);
  if (open) { BIO._lastFocus = document.activeElement; setTimeout(() => m.querySelector("input,select,button")?.focus(), 50); }
  else BIO._lastFocus?.focus();
};

/* ---------- Navegación por vistas (#hash) y menú lateral ---------- */
BIO.app = (titulos, onView) => {
  const side = document.querySelector(".side");
  const scrim = document.querySelector(".scrim");
  const links = document.querySelectorAll(".side nav a");
  const views = document.querySelectorAll(".view");
  const first = views[0].id;
  const setMenu = (open) => { side.classList.toggle("is-open", open); scrim.classList.toggle("is-on", open); };
  document.querySelector(".menu-btn")?.addEventListener("click", () => setMenu(true));
  scrim?.addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    setMenu(false);
    document.querySelectorAll(".modal.is-on").forEach((m) => BIO.modal(m.id, false));
  });
  document.querySelectorAll(".modal").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) BIO.modal(m.id, false); }));

  const show = () => {
    const id = location.hash.slice(1);
    const name = document.getElementById(id)?.classList.contains("view") ? id : first;
    views.forEach((v) => v.classList.toggle("is-on", v.id === name));
    links.forEach((a) => a.classList.toggle("is-on", a.getAttribute("href") === "#" + name));
    const [h, p] = titulos[name] || ["", ""];
    document.getElementById("pageTitle").textContent = h;
    document.getElementById("pageSub").textContent = p;
    setMenu(false);
    window.scrollTo({ top: 0 });
    onView && onView(name);
  };
  addEventListener("hashchange", show);
  show();
};
