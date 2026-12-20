/* =========================================================
   BioEsencia · Esquema de los 6 formularios + renderizador
   Cada campo es "tipo|Etiqueta|opciones;separadas;por;punto y coma"
   Tipos: t texto · a texto largo · d fecha · h fecha y hora · e correo · f teléfono
          s lista · r una opción · c varias opciones · n escala 0–10 · g firma
   Este esquema se puede pasar tal cual a Laravel (JSON) y a un componente Vue.
   ========================================================= */
window.BIO = window.BIO || {};

BIO.servicios = [
  { id: "medica-integrativa", nombre: "Consulta médica integrativa", ruta: "medica" },
  { id: "biodesc-medica", nombre: "Biodescodificación (área médica)", ruta: "medica" },
  { id: "acupuntura", nombre: "Acupuntura", ruta: "terapeutica" },
  { id: "reflexologia", nombre: "Reflexología", ruta: "terapeutica" },
  { id: "flores-bach", nombre: "Flores de Bach", ruta: "terapeutica" },
  { id: "homeopatia", nombre: "Homeopatía", ruta: "terapeutica" },
  { id: "jugoterapia", nombre: "Jugoterapia", ruta: "terapeutica" },
  { id: "fitoterapia", nombre: "Fitoterapia", ruta: "terapeutica" },
  { id: "coaching", nombre: "Coaching transformacional", ruta: "terapeutica" },
  { id: "biodesc-emocional", nombre: "Biodescodificación emocional", ruta: "terapeutica" },
  { id: "biomagnetismo", nombre: "Biomagnetismo", ruta: "terapeutica" },
  { id: "reiki", nombre: "Reiki", ruta: "terapeutica" },
  { id: "radiestesia", nombre: "Radiestesia", ruta: "terapeutica" },
  { id: "sistemica", nombre: "Sistémica familiar", ruta: "terapeutica" },
];

BIO.rutas = {
  medica: { nombre: "Ruta médica", formularios: ["01", "02", "03", "05"] },
  terapeutica: { nombre: "Ruta terapéutica", formularios: ["01", "02", "04", "06"] },
};

const MOD = "r|Modalidad|Online;Presencial";

BIO.formularios = {
  "01": {
    titulo: "Registro Inicial",
    sub: "Datos de admisión y coordinación de atención",
    llena: "Paciente", icono: "📝",
    secciones: [
      { t: "Identificación y contacto", campos: [
        "t|Nombre y apellidos", "d|Fecha de nacimiento", "s|Tipo de documento|DNI;Pasaporte;Carné de extranjería;Otro",
        "t|Número de documento", "t|País de residencia", "t|Ciudad / zona horaria", "f|Teléfono / WhatsApp con prefijo",
        "e|Correo electrónico", "s|Idioma preferido|Español;Inglés;Portugués;Otro", "t|Contacto de emergencia y relación",
        "f|Teléfono del contacto de emergencia"] },
      { t: "Datos de la atención", campos: [
        "r|Tipo de consulta|Primera consulta;Seguimiento;Reconsulta", MOD, "h|Fecha y hora solicitada",
        "t|Lugar físico del paciente (país/ciudad)", "t|Profesional / servicio solicitado", "a|Motivo breve de consulta",
        "t|¿Quién le refiere a BioEsencia?"] },
      { t: "Selección de área o servicio", campos: ["SERVICIOS", "t|Otro servicio"] },
      { t: "Información inicial de seguridad", campos: [
        "a|¿Cuál es su principal preocupación de salud o bienestar?", "a|Diagnósticos médicos conocidos (si los hay)",
        "a|Medicamentos, suplementos o productos naturales actuales", "a|Alergias o reacciones adversas conocidas",
        "r|¿Está embarazada, en lactancia o existe posibilidad de embarazo?|Sí;No;No aplica"] },
      { t: "Preferencias, autorizaciones y confirmación", nota: "La autorización para tratar datos personales y de salud se formaliza con el consentimiento informado y el aviso de privacidad del país correspondiente. Este registro no los sustituye.", campos: [
        "c|Autorizaciones|Deseo recibir información administrativa sobre mi cita;Autorizo que BioEsencia me contacte por el canal indicado",
        "t|Nombre de quien completa el formulario (si no es el paciente)", "t|Relación con el paciente", "d|Fecha"] },
    ],
  },

  "02": {
    titulo: "Anamnesis Integral",
    sub: "Entrevista biopsicosocial y de bienestar",
    llena: "Profesional", icono: "🗣️",
    secciones: [
      { t: "Identificación de la entrevista", campos: [
        "t|Nombre / código de paciente", "h|Fecha, hora y zona horaria", "t|Modalidad y lugar desde donde participa",
        "t|Profesional que entrevista", "t|Servicio / motivo de derivación"] },
      { t: "Motivo de consulta y evolución", campos: [
        "a|Motivo principal expresado por el paciente", "a|¿Cuándo comenzó? ¿Cómo ha evolucionado?",
        "a|Frecuencia, intensidad, duración y factores asociados", "a|¿Qué mejora o empeora el síntoma?",
        "a|Impacto en actividades y calidad de vida", "a|Atenciones, estudios o tratamientos previos y resultados"] },
      { t: "Antecedentes y seguridad clínica", campos: [
        "a|Enfermedades / diagnósticos actuales y previos", "a|Cirugías, hospitalizaciones y accidentes",
        "a|Antecedentes familiares relevantes", "a|Medicamentos: nombre, dosis, frecuencia y prescriptor",
        "a|Suplementos, plantas, infusiones y productos naturales", "a|Alergias: sustancia y tipo de reacción",
        "r|Embarazo / lactancia|Sí;No;No aplica", "a|Dispositivos, implantes, prótesis o marcapasos"] },
      { t: "Hábitos y contexto de vida", campos: [
        "a|Alimentación y relación con la comida", "t|Hidratación", "a|Sueño y descanso", "a|Actividad física y movilidad",
        "a|Consumo de tabaco, alcohol u otras sustancias (voluntario)", "a|Trabajo, entorno y fuentes de estrés",
        "a|Red de apoyo y relaciones significativas"] },
      { t: "Dimensión emocional, familiar y personal", campos: [
        "a|Estado emocional predominante y preocupaciones actuales", "a|Experiencias difíciles, duelos o cambios vitales (opcional)",
        "a|Patrones familiares que el consultante identifica", "a|Creencias, recursos personales o espiritualidad (opcional)",
        "t|Fecha / hora / lugar de nacimiento (solo si el consultante desea aportarlos)", "a|Expectativas, objetivos y prioridades del consultante"] },
      { t: "Seguridad, alertas y límites", alerta: "Ante dolor torácico, dificultad respiratoria intensa, pérdida de conciencia, signos de ACV, hemorragia importante o riesgo de autolesión: interrumpir la atención y orientar a servicios de emergencia locales.", campos: [
        "r|¿Hay una situación urgente o de riesgo identificada?|No;Sí", "a|Acción / derivación realizada",
        "a|Información que el paciente no desea compartir", "c|Consentimiento|Consentimiento y límites explicados"] },
      { t: "Cierre de entrevista", campos: [
        "a|Resumen en palabras del paciente", "a|Preguntas pendientes / documentos por solicitar",
        "g|Firma o constancia de aceptación del paciente", "g|Nombre y firma del profesional"] },
    ],
  },

  "03": {
    titulo: "Historia Clínica",
    sub: "Evaluación, valoración, plan y evolución médica",
    llena: "Médico", icono: "🩺", ruta: "medica",
    secciones: [
      { t: "Identificación y encuadre", campos: [
        "t|Paciente / N.º de historia clínica", "h|Fecha, hora y zona horaria", "t|País de residencia del paciente",
        "t|País desde donde atiende el profesional", MOD, "t|Profesional responsable y registro/licencia",
        "t|Ámbito de atención y habilitación aplicable"] },
      { t: "Antecedentes clínicos", campos: [
        "a|Antecedentes personales, familiares, quirúrgicos y gineco-obstétricos", "a|Alergias y reacciones adversas",
        "a|Medicamentos y suplementos (conciliación)", "a|Vacunación / antecedentes preventivos", "a|Estudios, informes y resultados revisados"] },
      { t: "Evaluación clínica", campos: [
        "a|Historia del problema actual / anamnesis dirigida", "a|Revisión por sistemas pertinente",
        "t|Signos vitales y medidas (si fueron obtenidos)", "a|Examen físico: alcance, hallazgos y limitaciones",
        "a|Limitaciones de la teleconsulta y datos no verificables"] },
      { t: "Valoración profesional", campos: [
        "a|Problemas clínicos identificados", "a|Impresión diagnóstica / diagnóstico diferencial",
        "a|Fundamento clínico y datos que lo sustentan", "a|Incertidumbres / estudios o evaluación presencial requeridos"] },
      { t: "Plan de atención y seguridad", campos: [
        "a|Plan médico / conducta y objetivos", "t|Prescripciones emitidas (referir al récipe)", "a|Interconsultas / derivaciones y motivo",
        "a|Educación al paciente y decisiones compartidas", "a|Alertas explicadas y plan ante empeoramiento", "t|Fecha y modalidad de seguimiento"] },
      { t: "Evolución / nota de seguimiento", campos: [
        "t|Fecha y motivo del contacto", "a|Cambios desde la última evaluación", "a|Adherencia, tolerancia y respuesta reportada",
        "a|Nuevos hallazgos / eventos adversos", "a|Ajustes al plan y justificación", "g|Firma, nombre y registro del profesional"] },
    ],
    pie: "El diagnóstico, la prescripción y la conducta médica corresponden solo a un profesional habilitado en la jurisdicción donde se presta la atención.",
  },

  "04": {
    titulo: "Historia Terapéutica",
    sub: "Coaching y terapias complementarias",
    llena: "Terapeuta", icono: "🌿", ruta: "terapeutica",
    secciones: [
      { t: "Identificación de la sesión", campos: [
        "t|Paciente / código de expediente", "h|Fecha, hora y zona horaria", "t|Modalidad y lugar de atención",
        "t|Profesional / credenciales", "t|Servicio o enfoque solicitado", "c|Consentimiento|Consentimiento específico verificado"] },
      { t: "Objetivos y contexto", campos: [
        "a|Motivo expresado por el consultante", "a|Objetivo acordado para esta sesión", "a|Recursos personales y apoyos identificados",
        "a|Antecedentes de seguridad relevantes para la técnica", "a|Tratamientos médicos actuales / profesionales tratantes"] },
      { t: "Intervención realizada", campos: [
        "SERVICIOS_TERAPIA", "a|Técnica / procedimiento específico y duración", "a|Descripción objetiva de lo realizado",
        "t|Materiales / dispositivos utilizados", "a|Participación y respuesta observada o referida", "a|Incidentes, molestias o eventos adversos"] },
      { t: "Exploración complementaria", campos: [
        "a|Relato, asociaciones o hipótesis exploradas", "a|Patrones familiares o creencias identificados por el consultante",
        "a|Marco simbólico / energético utilizado (identificarlo como tal)", "a|Preguntas de coaching y compromisos acordados"] },
      { t: "Cierre y seguimiento", campos: [
        "a|Síntesis de la sesión en lenguaje descriptivo", "a|Prácticas voluntarias de autocuidado acordadas",
        "a|Aspectos que requieren valoración médica o derivación", "t|Plan y fecha tentativa de seguimiento",
        "g|Firma del consultante / constancia de conformidad", "g|Nombre, firma y credenciales del profesional"] },
    ],
    pie: "Las observaciones energéticas, simbólicas o emocionales no son diagnósticos médicos. No sustituyen tratamientos prescritos.",
  },

  "05": {
    titulo: "Récipe e Indicaciones",
    sub: "Prescripción sujeta a validación por país",
    llena: "Médico habilitado", icono: "💊", ruta: "medica", paciente: true,
    aviso: "Plantilla preliminar multipaís: no es válida como prescripción hasta su adaptación y firma.",
    secciones: [
      { t: "Jurisdicción y prescriptor", campos: [
        "t|País donde se emite / normativa aplicable", "t|País donde se encuentra el paciente", "t|País desde donde ejerce el prescriptor",
        MOD, "t|Nombre completo del profesional", "t|Título profesional y especialidad", "t|N.º de registro / colegiatura / licencia",
        "t|Dirección profesional y contacto", "h|Fecha y hora de emisión"] },
      { t: "Identificación del paciente", campos: [
        "t|Nombre y apellidos", "d|Fecha de nacimiento", "t|Documento de identidad (si procede)", "t|País de residencia",
        "a|Alergias relevantes verificadas"] },
      { t: "Prescripción médica", campos: [
        "a|Diagnóstico o indicación clínica", "t|Medicamento (genérico / marca)", "t|Concentración y forma farmacéutica",
        "t|Dosis por toma", "t|Vía de administración", "t|Frecuencia / horario", "t|Duración del tratamiento",
        "t|Cantidad total / repeticiones", "a|Instrucciones especiales y advertencias", "r|Sustitución|Permitida;No permitida;No aplica"] },
      { t: "Indicaciones asociadas", campos: [
        "a|Indicaciones para el paciente", "a|Precauciones / interacciones revisadas",
        "a|Qué hacer ante reacción adversa o empeoramiento", "t|Seguimiento y fecha de reevaluación"] },
      { t: "Firma y validación", campos: ["g|Firma manuscrita o electrónica válida", "t|Sello profesional (si corresponde)", "d|Fecha de entrega"] },
    ],
  },

  "06": {
    titulo: "Recomendaciones Terapéuticas",
    sub: "Hoja de ruta de 7 días + informe interno",
    llena: "Terapeuta", icono: "🗓️", ruta: "terapeutica", paciente: true,
    secciones: [
      { t: "Mi hoja de ruta de 7 días", parte: "A", campos: [
        "t|Nombre del consultante", "t|Fecha / profesional / modalidad", "a|Motivo y objetivo acordado",
        "a|Resumen de la sesión y terapia central", "a|Propósito de la práctica (sin prometer resultados)"] },
      { t: "Plan diario de autocuidado", parte: "A", campos: [
        "a|Mañana: práctica breve de consciencia, respiración o movimiento", "t|Afirmación / intención personal",
        "a|Noche: reflexión, descanso o autocuidado", "a|Adaptaciones, contraindicaciones y cuándo suspender"] },
      { t: "Alimentación, hidratación y apoyo botánico", parte: "A", campos: [
        "a|Pautas de alimentación consciente / hidratación", "a|Infusión, planta o suplemento (solo si procede)",
        "a|Alergias, embarazo, medicación e interacciones a verificar"] },
      { t: "Hoja de ruta de 7 días", parte: "A", campos: [
        "a|Días 1–2", "a|Días 3–4", "a|Días 5–6", "a|Día 7: reflexión y preparación para seguimiento"] },
      { t: "Checking semanal", parte: "A", campos: [
        "a|Consciencia: ¿qué observé o aprendí?", "n|Energía / vitalidad percibida", "n|Emoción / estado de ánimo",
        "a|Cuerpo / síntomas y cambios observados", "a|¿Qué fue útil? ¿Qué necesito ajustar?"] },
      { t: "Señales de alerta y seguimiento", parte: "A", campos: [
        "a|Señales para buscar atención médica / urgencias", "t|Profesional o servicio al que consultar", "t|Fecha / modalidad de seguimiento"] },
      { t: "Informe interno: análisis de caso", parte: "B", campos: [
        "t|Paciente / código / fecha / profesional", "a|Objetivo de atención y consentimiento", "a|Resumen de anamnesis y antecedentes",
        "a|Hallazgos verificados o datos referidos (distinguir)", "a|Hipótesis de exploración emocional / familiar (no diagnósticas)",
        "a|Factores de seguridad, límites y necesidad de derivación"] },
      { t: "Exploración por dimensiones", parte: "B", campos: [
        "a|Biodescodificación: relato y significados atribuidos", "a|Transgeneracional / sistémica: patrones relatados",
        "a|Dimensión energética / simbólica: método y carácter no clínico", "a|Neurobiología: solo datos evaluados",
        "a|Nutrición / fitoterapia: evidencia, medicación e interacciones"] },
      { t: "Intervención y protocolo", parte: "B", campos: [
        "a|Intervención prioritaria y justificación", "a|Técnicas realizadas / propuestas y duración", "a|Preguntas de coaching / recursos personales",
        "a|Prácticas domiciliarias acordadas", "a|Plantas, suplementos o pautas: quién indica y revisión de seguridad",
        "a|Criterios de suspensión, derivación o consulta médica"] },
      { t: "Síntesis y seguimiento", parte: "B", campos: [
        "a|Respuesta del consultante y cambios reportados", "t|Objetivo para próxima sesión", "t|Frecuencia propuesta y fundamento",
        "a|Coordinación con profesional médico (con autorización)", "g|Nombre, firma y credenciales del responsable"] },
    ],
    pie: "Las lecturas simbólicas (impronta natal, numerología, chakras, radiestesia) no son marcos validados para diagnosticar. Las recomendaciones no sustituyen diagnóstico, medicación, psicoterapia ni atención urgente.",
  },
};

/* ---------- Renderizador ---------- */
BIO.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

BIO.campo = (def, fid, i, ro) => {
  const opts = (list, type, name) => list.map((o) => `<label class="opt"><input type="${type}" name="${name}" ${ro ? "disabled" : ""}><span>${BIO.esc(o)}</span></label>`).join("");
  if (def === "SERVICIOS" || def === "SERVICIOS_TERAPIA") {
    const list = BIO.servicios.filter((s) => def === "SERVICIOS" || ["coaching", "biodesc-emocional", "biomagnetismo", "reiki", "radiestesia", "sistemica"].includes(s.id));
    return `<fieldset class="ff ff--full"><legend>${def === "SERVICIOS" ? "Servicio solicitado" : "Terapia aplicada"}</legend><div class="opts opts--grid">${list.map((s) =>
      `<label class="opt"><input type="checkbox" name="${fid}-srv" value="${s.id}" ${ro ? "disabled" : ""}><span>${BIO.esc(s.nombre)}<em class="ruta ruta--${s.ruta}">${s.ruta === "medica" ? "Médica" : "Terapéutica"}</em></span></label>`).join("")}</div></fieldset>`;
  }
  const [t, label, o] = def.split("|");
  const id = `${fid}-${i}`;
  const dis = ro ? "disabled" : "";
  const L = BIO.esc(label);
  switch (t) {
    case "a": return `<div class="ff ff--full"><label for="${id}">${L}</label><textarea id="${id}" rows="3" ${dis}></textarea></div>`;
    case "d": return `<div class="ff"><label for="${id}">${L}</label><input id="${id}" type="date" ${dis}></div>`;
    case "h": return `<div class="ff"><label for="${id}">${L}</label><input id="${id}" type="datetime-local" ${dis}></div>`;
    case "e": return `<div class="ff"><label for="${id}">${L}</label><input id="${id}" type="email" autocomplete="email" ${dis}></div>`;
    case "f": return `<div class="ff"><label for="${id}">${L}</label><input id="${id}" type="tel" ${dis}></div>`;
    case "s": return `<div class="ff"><label for="${id}">${L}</label><select id="${id}" ${dis}><option value="">Elegir…</option>${o.split(";").map((x) => `<option>${BIO.esc(x)}</option>`).join("")}</select></div>`;
    case "r": return `<fieldset class="ff"><legend>${L}</legend><div class="opts">${opts(o.split(";"), "radio", id)}</div></fieldset>`;
    case "c": return `<fieldset class="ff ff--full"><legend>${L}</legend><div class="opts opts--col">${opts(o.split(";"), "checkbox", id)}</div></fieldset>`;
    case "n": return `<div class="ff"><label for="${id}">${L} <output id="${id}-o">5</output>/10</label><input id="${id}" type="range" min="0" max="10" value="5" oninput="document.getElementById('${id}-o').value=this.value" ${dis}></div>`;
    case "g": return `<div class="ff ff--full"><label>${L}</label><div class="firma">${ro ? "Firmado digitalmente" : "Firmar aquí (firma electrónica en la versión final)"}</div></div>`;
    default: return `<div class="ff"><label for="${id}">${L}</label><input id="${id}" type="text" ${dis}></div>`;
  }
};

/**
 * Pinta un formulario dentro de `el`.
 * opciones: { soloLectura, soloParte: "A" | "B", paciente: "nombre" }
 */
BIO.render = (el, fid, op = {}) => {
  const f = BIO.formularios[fid];
  const secs = f.secciones.filter((s) => !op.soloParte || s.parte === op.soloParte);
  const ro = !!op.soloLectura;
  const total = secs.length;
  el.innerHTML = `
    <div class="fx" data-form="${fid}">
      <header class="fx__head">
        <span class="fx__num">${fid}</span>
        <div><h2>${BIO.esc(f.titulo)}${op.soloParte === "A" ? ": tu hoja de ruta" : ""}</h2><p>${BIO.esc(f.sub)} · Lo llena: <b>${BIO.esc(f.llena)}</b>${op.paciente ? ` · Paciente: <b>${BIO.esc(op.paciente)}</b>` : ""}</p></div>
        <span class="badge badge--draft">Borrador</span>
      </header>
      ${f.aviso ? `<p class="fx__aviso">⚠️ ${BIO.esc(f.aviso)}</p>` : ""}
      <div class="fx__progress" aria-hidden="true"><span style="width:${100 / total}%"></span></div>
      <ol class="fx__steps">${secs.map((s, i) => `<li><button type="button" data-step="${i}" class="${i ? "" : "is-on"}"><span>${i + 1}</span>${BIO.esc(s.t)}${s.parte === "B" ? " 🔒" : ""}</button></li>`).join("")}</ol>
      <form class="fx__body" novalidate>
        ${secs.map((s, i) => `
          <section class="fx__sec ${i ? "" : "is-on"}" data-sec="${i}">
            <h3>${i + 1}. ${BIO.esc(s.t)}</h3>
            ${s.parte === "B" ? `<p class="fx__lock">🔒 Informe interno confidencial: el paciente no ve esta parte.</p>` : ""}
            ${s.nota ? `<p class="fx__nota">${BIO.esc(s.nota)}</p>` : ""}
            ${s.alerta ? `<p class="fx__alerta">🚨 ${BIO.esc(s.alerta)}</p>` : ""}
            <div class="fx__grid">${s.campos.map((c, k) => BIO.campo(c, `${fid}s${i}`, k, ro)).join("")}</div>
          </section>`).join("")}
        ${f.pie ? `<p class="fx__pie">${BIO.esc(f.pie)}</p>` : ""}
        <footer class="fx__nav">
          <button type="button" class="pbtn pbtn--ghost" data-prev>← Anterior</button>
          <span class="fx__count">Paso <b>1</b> de ${total}</span>
          ${ro ? `<button type="button" class="pbtn" data-next>Siguiente →</button>` : `
          <button type="button" class="pbtn pbtn--ghost" data-save>Guardar borrador</button>
          <button type="button" class="pbtn" data-next>Siguiente →</button>`}
        </footer>
      </form>
    </div>`;

  const root = el.querySelector(".fx");
  const secEls = root.querySelectorAll(".fx__sec");
  const stepBtns = root.querySelectorAll("[data-step]");
  const next = root.querySelector("[data-next]");
  const prev = root.querySelector("[data-prev]");
  let cur = 0;
  const go = (i) => {
    cur = Math.max(0, Math.min(total - 1, i));
    secEls.forEach((s, k) => s.classList.toggle("is-on", k === cur));
    stepBtns.forEach((b, k) => { b.classList.toggle("is-on", k === cur); b.classList.toggle("is-done", k < cur); });
    root.querySelector(".fx__progress span").style.width = ((cur + 1) / total) * 100 + "%";
    root.querySelector(".fx__count b").textContent = cur + 1;
    prev.disabled = cur === 0;
    const last = cur === total - 1;
    next.textContent = last ? (ro ? "Volver al inicio" : "Enviar formulario") : "Siguiente →";
    const bar = root.querySelector(".fx__steps"), b = stepBtns[cur];
    bar.scrollTo({ left: b.offsetLeft - bar.clientWidth / 2 + b.clientWidth / 2, behavior: "smooth" });
  };
  stepBtns.forEach((b) => b.addEventListener("click", () => go(+b.dataset.step)));
  prev.addEventListener("click", () => go(cur - 1));
  next.addEventListener("click", () => {
    if (cur < total - 1) return go(cur + 1);
    if (ro) return go(0);
    root.querySelector(".badge").textContent = "Enviado";
    root.querySelector(".badge").className = "badge badge--ok";
    BIO.toast && BIO.toast(`Formulario ${fid} enviado (simulado en la maqueta).`);
  });
  const save = root.querySelector("[data-save]");
  if (save) save.addEventListener("click", () => BIO.toast && BIO.toast("Borrador guardado (simulado en la maqueta)."));
  go(0);
};
