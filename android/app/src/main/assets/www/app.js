// PdFOL para Android · visor de PDF: buscar, marcar y firmar · by Meneses999
// Usa pdf.js (dibujo, texto, busqueda y marcas), pdf-lib (para estampar la firma al guardar)
// y MuPDF (para cambiar el texto del PDF; se carga solo al usarlo).

const VERSION = "1.9.6";
const REPO = "realmenes-gif/PdFOL";
const CAMBIOS = [
  ["1.9.6", [
    "iPhone: «Abrir con» desde Archivos abría la app pero no el documento. Arreglado (la copia se hace en segundo plano y en forma directa).",
  ]],
  ["1.9.5", [
    "Zoom: con mucho acercamiento la parte nítida se dibujaba de otra zona de la hoja (se veía «movido» y borroso). Arreglado.",
    "Zoom con dos dedos: mientras dura el pellizco la hoja ya no se desliza, así el zoom queda donde están los dedos.",
    "iPhone: «Abrir con» vuelve a aparecer en Archivos.",
  ]],
  ["1.9.4", [
    "iPhone: los PDF del explorador de la app y de «Abrir con» llegan como copia (igual que con Compartir), que es lo que iOS siempre deja abrir. Guardar pregunta dónde (podés elegir el mismo archivo para reemplazarlo).",
  ]],
  ["1.9.3", [
    "iPhone: arreglado, no abría los PDF elegidos en el explorador de la app ni con «Abrir con» (solo con Compartir). Ahora se leen en segundo plano y, si iOS no deja, se intenta con una copia; si igual no se puede, se muestra el motivo.",
  ]],
  ["1.9.2", [
    "iPhone: arreglado, no abría los PDF elegidos en Archivos o compartidos desde otra app (el permiso de iOS se perdía al leerlos).",
    "iPhone: el ícono vuelve a ser el husky a color, más grande.",
  ]],
  ["1.9.1", [
    "iPhone: las hojas las dibuja el motor de PDF de iOS (mucho más rápido) y el deslizar es el del sistema, con su inercia.",
    "iPhone: ícono nuevo, solo la silueta del husky (con versión para modo oscuro y teñido).",
  ]],
  ["1.9", [
    "Temas (los mismos de PdFOL de Windows): Fluent, Profesional, Grafito y Negro, además de Azul gris y Verde gris. Cada tema cambia los colores y el estilo de los íconos.",
    "Tienda de temas (Apariencia › Tienda de temas): temas nuevos sin actualizar la app. Internet solo para verlos y bajarlos.",
  ]],
  ["1.8.1", [
    "Arreglado: «Ir a la página» no iba a la página escrita con algunos teclados de Android. Ahora también sirve la tecla Ir del teclado.",
  ]],
  ["1.8", [
    "Lápiz nuevo: cada trazo es un dibujo aparte; tocalo para elegirlo, arrastralo para moverlo y borralo con la papelera que aparece al lado.",
    "Formas perfectas: al terminar de dibujar, dejá el dedo quieto medio segundo y el trazo se vuelve línea, flecha, círculo, óvalo, rectángulo, triángulo o rombo.",
    "Deshacer y Rehacer del lápiz trazo por trazo.",
    "Arreglado: la papelera de Marcador y Texto salía vacía o fuera de lugar.",
  ]],
  ["1.7", [
    "Buscar como en Windows: sin importar tildes, mayúsculas, espacios ni signos (coma, punto, guion); en todas las páginas, y se marca solo el resultado donde estás.",
    "Seguir donde quedaste: al volver a abrir un documento, pregunta si querés ir a la última página que estabas viendo.",
    "Marcar páginas con colores (menú ⋮ → «Marcar la página…», o mantené apretada una miniatura): cinta de color en la hoja y punto en la miniatura. «Páginas marcadas…»: ir a la siguiente, sacarlas a un PDF nuevo, compartirlas o quitar las marcas, por color.",
    "Firmas y sellos: flecha arriba para girarlos, botón Girar, Transparencia (75, 50, 25 %) y «Detrás del texto».",
    "Cambiar texto: respeta la alineación (centrado, derecha, justificado), toma el párrafo entero aunque esté partido y los textos escritos varias veces encima (como BORRADOR) ya no salen repetidos.",
    "Agregar una hoja en blanco (menú ⋮), del mismo tamaño que la siguiente.",
    "Guardar en verde arriba cuando hay cambios sin guardar.",
    "Miniaturas guardadas: no se vuelven a dibujar al cambiar de pestaña ni al volver a abrir el documento.",
  ]],
  ["1.5.6", [
    "Girar la vista: botón redondo abajo a la izquierda (en tablet, junto al zoom) y en el menú ⋮ (derecha o izquierda). Solo cambia cómo se ve; el PDF queda igual.",
  ]],
  ["1.5.5", [
    "Desplazamiento rápido más ágil: mientras arrastrás, el globo dice a qué página vas y la hoja salta cuando parás o soltás. Ya no se dibujan todas las hojas que pasan, así la página donde parás aparece enseguida.",
    "Al deslizar rápido, solo se piden las imágenes de las hojas que quedan a la vista.",
  ]],
  ["1.5.4", [
    "Desplazamiento rápido: al deslizar aparece un pulgar a la derecha; arrastralo para recorrer todo el documento (un globo grande dice la página).",
    "Indicador de página más grande y siempre a la vista; tocalo para ir a una página.",
  ]],
  ["1.5.3", [
    "Tablet: al alejar y deslizar, la hoja ya no se corre de costado. Todas las hojas se ven del mismo ancho (los planos grandes se achican al ancho de las demás), como en PdFOL de Windows.",
    "Al deslizar derecho (arriba/abajo o de costado), la hoja sigue en esa dirección sin desviarse.",
  ]],
  ["1.5.2", [
    "Zoom nuevo: mientras pellizcás la hoja solo se agranda (sin redibujar) y al soltar queda justo en el punto que enfocaste.",
    "Zoom máximo limitado a lo que el celular puede dibujar: ya no se pone en blanco al acercar mucho.",
    "Deslizar más suave: velocidad máxima más baja y una frenada corta y pareja. Tocar la hoja la frena.",
  ]],
  ["1.5.1", [
    "Zoom con dos dedos: ahora se queda en el punto que estás enfocando (antes se corría hacia abajo).",
    "Planos: el control de «hoja en blanco» ya no confunde las líneas finas con una hoja vacía (no vuelve al dibujo lento).",
    "Reconocer texto (escaneos): solo la página que ves y las 5 de antes y de después; las demás cuando llegues.",
  ]],
  ["1.5", [
    "Cambiar texto del PDF: Marcar → «Cambiar» y tocá un texto. Se reemplaza de verdad (el viejo se borra), por párrafo entero o solo la línea.",
    "Mantiene la letra, el tamaño y el color parecidos al original; los dibujos e imágenes de atrás no se tocan.",
    "Al actualizar la app se limpia lo guardado de la versión anterior (adiós hojas en blanco tras actualizar).",
  ]],
  ["1.4.1", [
    "Si una hoja sale en blanco con el dibujo rápido, PdFOL lo detecta y la dibuja de la forma anterior.",
    "Menú ⋮ → «Dibujo rápido de planos» para prenderlo o apagarlo.",
    "Diagnóstico en «Acerca de».",
  ]],
  ["1.4", [
    "Planos mucho más rápidos: las hojas las dibuja el motor de PDF del teléfono, como imagen plana.",
    "Texto: escribí sobre la hoja (Marcar → Texto), con color y tamaño.",
    "Firmar pone directo tu última firma o sello; «Cambiar…» para elegir otra.",
    "Arreglado: deslizar rápido ya no hace zoom sin querer.",
    "Pdf-lib (para firmar) se carga solo al guardar: la app abre más rápido.",
  ]],
  ["1.3", [
    "Elegir texto nuevo y suave: mantené apretado para elegir la palabra y estirá con los tiradores.",
    "Botón «Todo» para elegir el texto de toda la página.",
  ]],
  ["1.2", [
    "Copiar texto: elegí el texto (mantené apretado) y tocá «Copiar».",
    "Páginas escaneadas o fotos: PdFOL reconoce las letras y también se pueden elegir y copiar.",
  ]],
  ["1.1", [
    "Firmar ahora tiene Firmas y Sellos: hasta 5 de cada uno guardados.",
    "Firmas y sellos desde una foto o imagen: el fondo claro se quita solo y queda transparente.",
    "Lápiz con 5 plumas (bolígrafo, pluma, plumón, rotulador y fosforito), 10 colores y opacidad.",
    "Las mismas plumas, colores y opacidad para dibujar la firma.",
  ]],
  ["1.0", [
    "Primera versión para Android: visor de PDF con la misma interfaz de PdFOL.",
    "Buscar en el documento, con todas las coincidencias resaltadas.",
    "Marcar: resaltar texto, marcador libre y lápiz, con colores y grosor.",
    "Firmar: dibujá tu firma una vez, guardala y ponela donde quieras.",
    "Pestañas, miniaturas, zoom con dos dedos y doble toque.",
    "Temas Azul gris y Verde gris, claro, oscuro o automático, y modo noche para las hojas.",
  ]],
];

const AN = window.PdfolAndroid || null; // puente con Android (no existe al probar en un navegador)
const IOS = !!window.PDFOL_IOS; // v1.9: la misma app dentro de PdFOL para iPhone (el puente imita al de Android)
const PLAT = IOS ? "iPhone" : "Android";
if (IOS) document.documentElement.classList.add("ios"); // v1.9.1: en iPhone el deslizar lo hace el sistema
const $ = (id) => document.getElementById(id);
const raiz = document.documentElement;
const esAncho = () => window.matchMedia("(min-width: 760px)").matches;
let pdfjsLib = null, V = null;

// ---------------------------------------------------------------- iconos (mismos colores que en el escritorio)
const ICO = {
  carpeta: '<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z"/>',
  minis: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  lupa: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
  marcador: '<path d="m14 5 5 5-8 8H6v-5z"/><path d="M4 21h16"/>',
  firma: '<path d="M3 17c3 0 4-9 6-9s1 8 3 8 2-4 4-4 2 3 5 3"/><path d="M3 21h18"/>',
  guardar: '<path d="M5 4h11l3 3v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
  compartir: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>',
  apariencia: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor"/>',
  mas: '<circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/>',
  pagina: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',
  ancho: '<path d="M4 12h16M7 9l-3 3 3 3M17 9l3 3-3 3"/>',
  entera: '<rect x="6" y="3" width="12" height="18" rx="1.5"/>',
  girarD: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/>',
  girarI: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/>',
  copia: '<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  luna: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  estrella: '<path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z"/>',
  flecha: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  cerrar: '<path d="M6 6l12 12M18 6 6 18"/>',
  doc: '<path d="M6 2.5h8l5 5V21a.5.5 0 0 1-.5.5h-12A.5.5 0 0 1 6 21z" stroke="#D32F2F"/><path d="M14 2.5v5h5" stroke="#D32F2F"/>',
};
const svg = (p, extra = "") => `<svg viewBox="0 0 24 24" ${extra}>${p}</svg>`;

const ACCIONES = [
  { k: "abrir", t: "Abrir", c: "#2563EB", i: ICO.carpeta },
  { k: "minis", t: "Miniaturas", c: "#06B6D4", i: ICO.minis, doc: true, ancho: true },
  { k: "buscar", t: "Buscar", c: "#3B82F6", i: ICO.lupa, doc: true },
  { k: "marcar", t: "Marcar", c: "#F59E0B", i: ICO.marcador, doc: true },
  { k: "firmar", t: "Firmar", c: "#8B5CF6", i: ICO.firma, doc: true },
  { k: "guardar", t: "Guardar", c: "#10B981", i: ICO.guardar, doc: true, ancho: true },
  { k: "compartir", t: "Compartir", c: "#0D9488", i: ICO.compartir, doc: true, ancho: true },
  { k: "apariencia", t: "Apariencia", c: "#64748B", i: ICO.apariencia, ancho: true },
  { k: "mas", t: "Más", i: ICO.mas },
];

const COLORES_RES = [["Amarillo", "#FFE15C"], ["Verde", "#7EE2A0"], ["Celeste", "#8FD3FF"], ["Rosa", "#FFA6D2"], ["Naranja", "#FFB566"]];
const COLORES_TINTA = [["Negro", "#1E2730"], ["Gris", "#6B7280"], ["Azul", "#1F4FB8"], ["Celeste", "#0EA5E9"], ["Rojo", "#D32F2F"],
  ["Naranja", "#F97316"], ["Amarillo", "#FACC15"], ["Verde", "#1B7F4B"], ["Morado", "#7C3AED"], ["Blanco", "#FFFFFF"]];
// plumas: grosor (puntos) y opacidad (%) de partida; despues se ajustan con los deslizadores
const PLUMAS = [
  { k: "boli", t: "Bolígrafo", grosor: 1.5, op: 100 },
  { k: "pluma", t: "Pluma", grosor: 2.5, op: 100 },
  { k: "plumon", t: "Plumón", grosor: 5, op: 100 },
  { k: "rotulador", t: "Rotulador", grosor: 9, op: 85 },
  { k: "fosforito", t: "Fosforito", grosor: 16, op: 40 },
];

// ---------------------------------------------------------------- preferencias
const PREF_DEF = { tema: "azul", modo: "auto", noche: false, minis: true, firmas: [], recientes: [], ultimaRevision: 0, colorRes: 0, grosor: 12, nuevaVersion: null, sellos: [], colorTexto: 0, tamTexto: 16, catUlt: "firmas", firmaUlt: null, selloUlt: null,
  plumaLapiz: { pluma: "pluma", color: 0, grosor: 2.5, op: 100 }, plumaFirma: { pluma: "pluma", color: 0, grosor: 2, op: 100 } };
let prefs = { ...PREF_DEF };
try { prefs = { ...PREF_DEF, ...JSON.parse(localStorage.getItem("pdfol") || "{}") }; } catch (e) { /* sin almacenamiento */ }
prefs.firmas = (prefs.firmas || []).slice(0, 5);
prefs.sellos = (prefs.sellos || []).slice(0, 5);
function guardarPrefs() { try { localStorage.setItem("pdfol", JSON.stringify(prefs)); } catch (e) { /* nada */ } }

// ---------------------------------------------------------------- estado
const pest = [];        // pestanas: una por documento
let act = -1;           // pestana activa
let modo = "ver";       // ver | marcar | firma
let marcarTipo = "texto";
let uidPest = 0;
const tabAct = () => pest[act] || null;

// ---------------------------------------------------------------- tema
const mqOscuro = window.matchMedia("(prefers-color-scheme: dark)");
function esOscuro() {
  try { if (temaActual().datos?.solo_oscuro) return true; } catch (e) { /* todavia cargando */ }
  if (prefs.modo === "oscuro") return true;
  if (prefs.modo === "claro") return false;
  try { if (AN && AN.modoOscuro) return AN.modoOscuro(); } catch (e) { /* nada */ }
  return mqOscuro.matches;
}
function aplicarTema() {
  raiz.dataset.tema = prefs.tema === "verde" ? "verde" : "azul";
  if (esOscuro()) raiz.dataset.oscuro = ""; else delete raiz.dataset.oscuro;
  document.body.classList.toggle("noche", !!prefs.noche);
  try { aplicarColoresTema(); } catch (e) { /* nada */ } // v1.9: temas de la tienda
  const cs = getComputedStyle(raiz);
  try { AN && AN.colorBarras(cs.getPropertyValue("--lat-ini").trim(), cs.getPropertyValue("--fondo").trim(), esOscuro()); } catch (e) { /* nada */ }
}
mqOscuro.addEventListener("change", aplicarTema);
window.pdfolTemaSistema = aplicarTema; // Android avisa cuando cambia el modo oscuro del telefono

// ---------------------------------------------------------------- avisos y dialogos
let toastT = 0;
function aviso(txt, ms = 2600) {
  const t = $("toast");
  t.textContent = txt; t.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => { t.hidden = true; }, ms);
}
function cerrarCapas() {
  $("menu").hidden = true; $("dialogo").hidden = true; $("velo").hidden = true;
  dialogoAbierto = null;
}
let dialogoAbierto = null;
$("velo").addEventListener("click", () => { if (dialogoAbierto?.alVelo) dialogoAbierto.alVelo(); else cerrarCapas(); });

// dialogo con botones; devuelve una promesa con la clave del boton elegido (o null)
function dialogo({ titulo, texto = "", html = "", botones = [["ok", "Aceptar", true]], alAbrir }) {
  return new Promise((resolve) => {
    const d = $("dialogo");
    d.innerHTML = `<h3></h3>${texto ? "<p></p>" : ""}<div class="cuerpo">${html}</div><div class="botones"></div>`;
    d.querySelector("h3").textContent = titulo;
    if (texto) d.querySelector("p").textContent = texto;
    const fin = (v) => { cerrarCapas(); resolve(v); };
    for (const [clave, txt, prim] of botones) {
      const b = document.createElement("button");
      b.className = prim ? "primario" : "suave";
      b.textContent = txt;
      b.onclick = () => fin(clave);
      d.querySelector(".botones").append(b);
    }
    $("menu").hidden = true;
    $("velo").hidden = false; d.hidden = false;
    dialogoAbierto = { alVelo: () => fin(null), fin };
    alAbrir?.(d, fin);
  });
}

// menu con items: [{t, i, f, der, marcado}] o "-" o {tit}
function menu(items, ancla) {
  const m = $("menu");
  m.innerHTML = "";
  for (const it of items) {
    if (it === "-") { m.insertAdjacentHTML("beforeend", '<div class="sep"></div>'); continue; }
    if (it.tit) { const t = document.createElement("div"); t.className = "tit"; t.textContent = it.tit; m.append(t); continue; }
    const b = document.createElement("button");
    b.className = "item" + (it.marcado ? " marcado" : "");
    b.innerHTML = svg(it.i || "") + "<span></span>" + (it.der ? '<span class="der"></span>' : "");
    b.children[1].textContent = it.t;
    if (it.der) b.querySelector(".der").textContent = it.der;
    b.onclick = () => { cerrarCapas(); it.f(); };
    m.append(b);
  }
  $("velo").hidden = false; m.hidden = false;
  dialogoAbierto = { alVelo: cerrarCapas };
  const r = ancla ? ancla.getBoundingClientRect() : null;
  const w = m.offsetWidth, h = m.offsetHeight;
  let x = r ? r.right - w : (innerWidth - w) / 2;
  let y = r ? r.bottom + 4 : (innerHeight - h) / 2;
  x = Math.max(8, Math.min(x, innerWidth - w - 8));
  y = Math.max(8, Math.min(y, innerHeight - h - 8));
  m.style.left = x + "px"; m.style.top = y + "px";
}

// ---------------------------------------------------------------- barra de arriba
function dibujarAcciones() {
  const nav = $("acciones");
  nav.innerHTML = "";
  const ancho = esAncho();
  const hayDoc = !!tabAct();
  const conCambios = !!tabAct()?.modificado;
  for (const a0 of ACCIONES) {
    let a = a0;
    // v1.7: Guardar en verde cuando hay cambios sin guardar y gris cuando no (en el celular aparece solo si hay cambios)
    if (a.k === "guardar") {
      if (!ancho && !conCambios) continue;
      a = { ...a, c: conCambios ? "#16A34A" : "#94A3B8", t: conCambios ? "Guardar" : "Guardado" };
    } else if (a.ancho && !ancho) continue;
    if (!ancho && a.doc && !hayDoc) continue;           // en el celular, sin documento: solo Abrir y Más
    if (!ancho && a.k === "abrir" && hayDoc) continue;   // con documento, Abrir va en «Más»
    const b = document.createElement("button");
    b.className = "accion" + (a.k === "mas" ? " mas" : "");
    b.dataset.k = a.k;
    b.setAttribute("aria-label", a.t);
    b.innerHTML = `${iconoAccion(a)}<span class="et">${a.t}</span>`; // v1.9: segun el estilo del tema
    if (a.doc && !hayDoc) b.classList.add("apagado");
    const sel = (a.k === "buscar" && !$("busqueda").hidden) || (a.k === "marcar" && modo === "marcar")
      || (a.k === "firmar" && modo === "firma") || (a.k === "minis" && !$("miniaturas").hidden);
    if (sel) b.classList.add("sel");
    b.onclick = () => accion(a.k, b);
    nav.append(b);
  }
}

function accion(k, boton) {
  switch (k) {
    case "abrir": return elegirArchivo();
    case "minis": return alternarMinis();
    case "buscar": return alternarBusqueda();
    case "marcar": return modo === "marcar" ? salirDeModo() : entrarMarcar();
    case "firmar": return modo === "firma" ? salirDeModo() : firmarRapido();
    case "guardar": return guardar();
    case "compartir": return compartir();
    case "apariencia": return dialogoApariencia();
    case "mas": return menuMas(boton);
  }
}

function menuMas(boton) {
  const t = tabAct();
  const it = [];
  it.push({ t: "Abrir PDF", i: ICO.carpeta, f: elegirArchivo });
  if (t) {
    if (!esAncho()) it.push({ t: "Miniaturas", i: ICO.minis, f: alternarMinis });
    it.push({ t: "Ir a la página…", i: ICO.pagina, f: irAPagina, der: `${t.viewer.currentPageNumber} de ${t.pdf.numPages}` });
    const nAct = t.viewer.currentPageNumber, mAct = marcasDe(t)[nAct]; // v1.7
    it.push({ t: `Marcar la página ${nAct}…`, i: mAct !== undefined ? `<circle cx="12" cy="12" r="6" fill="${COLORES_MARCA[mAct][1]}" stroke="none"/>` : ICO.marcador,
      f: () => dialogoMarcar(t, nAct) });
    it.push({ t: "Agregar hoja en blanco…", i: '<path d="M7 3h7l5 5v13H7z"/><path d="M12 11v6M9 14h6"/>', f: () => dialogoBlanca(t) });
    if (Object.keys(marcasDe(t)).length) it.push({ t: "Páginas marcadas…", i: ICO.estrella, der: String(Object.keys(marcasDe(t)).length), f: () => menuMarcadas(t, boton) });
    it.push({ t: "Ajustar al ancho", i: ICO.ancho, f: () => aplicarAjuste(t, "ancho") });
    it.push({ t: "Página entera", i: ICO.entera, f: () => aplicarAjuste(t, "pagina") });
    it.push({ t: "Girar a la derecha", i: ICO.girarD, f: () => girarVista(t, 90), der: t.viewer.pagesRotation ? t.viewer.pagesRotation + "°" : "" });
    it.push({ t: "Girar a la izquierda", i: ICO.girarI, f: () => girarVista(t, -90) });
    it.push("-");
    it.push({ t: "Guardar", i: ICO.guardar, f: guardar, der: t.modificado ? "con cambios" : "" });
    it.push({ t: "Guardar una copia", i: ICO.copia, f: () => guardar("copia") });
    it.push({ t: "Compartir", i: ICO.compartir, f: compartir });
    it.push({ t: "Cerrar el documento", i: ICO.cerrar, f: () => cerrarPestana(act) });
    it.push("-");
  }
  if (NATIVO_DISPONIBLE) it.push({ t: "Dibujo rápido de planos", i: ICO.pagina, marcado: prefs.motorRapido !== false,
    der: prefs.motorRapido !== false ? "Sí" : "No", f: () => {
      prefs.motorRapido = prefs.motorRapido === false;
      guardarPrefs();
      NATIVO = NATIVO_DISPONIBLE && prefs.motorRapido;
      if (!NATIVO) { for (const x of pest) fallarNativo(x); aviso("Dibujo rápido apagado: las hojas las dibuja pdf.js (como antes)."); }
      else aviso("Dibujo rápido prendido: se usa en los documentos que abras desde ahora.");
    } });
  it.push({ t: "Modo noche (hojas oscuras)", i: ICO.luna, marcado: prefs.noche, der: prefs.noche ? "Sí" : "No",
    f: () => { prefs.noche = !prefs.noche; guardarPrefs(); aplicarTema(); } });
  if (!esAncho()) it.push({ t: "Apariencia", i: ICO.apariencia, f: dialogoApariencia });
  it.push("-");
  it.push(...itemsHusky());
  menu(it, boton);
}

function itemsHusky() {
  return [
    { t: "Buscar actualizaciones", i: ICO.flecha, f: () => buscarActualizacion(true), der: prefs.nuevaVersion ? "¡nueva!" : "" },
    { t: "Novedades", i: ICO.estrella, f: () => verNovedades() },
    { t: "Acerca de PdFOL", i: ICO.info, f: acercaDe },
  ];
}
$("logo").onclick = () => menu([{ tit: `PdFOL v${VERSION} · by Meneses999` }, ...itemsHusky()], $("logo"));

// ---------------------------------------------------------------- pestanas
function dibujarPestanas() {
  const c = $("pestanas");
  c.innerHTML = "";
  pest.forEach((t, i) => {
    const d = document.createElement("div");
    d.className = "pest" + (i === act ? " act" : "");
    d.innerHTML = `${t.modificado ? '<span class="mod">●</span>' : ""}<span class="nom"></span><button class="x" aria-label="Cerrar">${svg(ICO.cerrar)}</button>`;
    d.querySelector(".nom").textContent = t.nombre;
    d.onclick = (e) => { if (!e.target.closest(".x")) activar(i); };
    d.querySelector(".x").onclick = () => cerrarPestana(i);
    c.append(d);
    if (i === act) requestAnimationFrame(() => d.scrollIntoView({ inline: "nearest", block: "nearest" }));
  });
  document.body.classList.toggle("con-docs", pest.length > 0);
  dibujarAcciones();
}

function activar(i) {
  if (i === act && pest[i]) return;
  limpiarSel();
  if (modo !== "ver") salirDeModo();
  pest.forEach((t, j) => { t.cont.hidden = j !== i; });
  act = i;
  const t = tabAct();
  dibujarPestanas();
  if ($("busqueda").hidden === false && t) buscar("");
  if (t) {
    actualizarIndicador();
    if (!$("miniaturas").hidden) armarMinis();
    $("zoom-fab").hidden = !esAncho();
    $("b-girar").hidden = esAncho();
    actualizarZoomTxt();
  } else {
    $("zoom-fab").hidden = true; $("b-girar").hidden = true; $("indicador").hidden = true; $("miniaturas").hidden = true; $("velo-minis").hidden = true;
    $("busqueda").hidden = true;
  }
}

async function cerrarPestana(i, { preguntar = true } = {}) {
  const t = pest[i];
  if (!t) return;
  recordarUltimaPagina(t); // v1.7
  if (preguntar && t.modificado) {
    activar(i);
    const r = await dialogo({
      titulo: "¿Guardar los cambios?",
      texto: `«${t.nombre}» tiene marcas o firmas sin guardar.`,
      botones: [["no", "No guardar"], ["cancelar", "Cancelar"], ["si", "Guardar", true]],
    });
    if (r === null || r === "cancelar") return false;
    if (r === "si" && !(await guardar())) return false;
  }
  if (modo !== "ver" && i === act) salirDeModo();
  try { t.viewer.setDocument(null); } catch (e) { /* nada */ }
  soltarEditor(t);
  t.pdf?.destroy();
  t.cont.remove();
  pest.splice(i, 1);
  act = -1;
  activar(Math.min(i, pest.length - 1));
  dibujarRecientes();
  return true;
}

// ---------------------------------------------------------------- abrir documentos
// v1.6: un solo motor de pdf.js (worker) para todos los documentos, encendido apenas se carga la app.
// Antes cada documento arrancaba su propio motor (leer 1,3 MB de codigo cada vez que se abria un PDF)
let motorPdf = null;
let cargandoLibs = null;
function cargarLibs() {
  if (V) return Promise.resolve();
  return (cargandoLibs ||= cargarLibs0().finally(() => { cargandoLibs = null; }));
}
async function cargarLibs0() {
  if (V) return;
  pdfjsLib = await import("./lib/pdf.min.mjs");
  globalThis.pdfjsLib = pdfjsLib;
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL("lib/pdf.worker.min.mjs", location.href).href;
  try { motorPdf = new pdfjsLib.PDFWorker({ name: "pdfol" }); } catch (e) { motorPdf = null; }
  V = await import("./lib/pdf_viewer.min.mjs");
}

// v1.6: la hoja aparece enseguida (la dibuja el telefono) mientras pdf.js termina de leer el documento
function ponerPortada(f) {
  if (!(NATIVO && f.idNativo)) return null;
  const area = $("area"), docs = $("docs");
  const W = Math.max(200, (docs.clientWidth || innerWidth) - 16);
  const dpr = window.devicePixelRatio || 1;
  const n = Math.max(0, (f.pagina || 1) - 1);
  const div = document.createElement("div");
  div.className = "portada";
  const img = new Image();
  img.alt = ""; img.decoding = "async";
  img.style.width = W + "px";
  img.src = new URL(`/render/${encodeURIComponent(f.idNativo)}/${n}?w=${Math.round(Math.min(4096, W * dpr))}&v=portada`, location.href).href;
  img.onerror = () => div.remove();
  div.append(img);
  div.style.left = docs.offsetLeft + "px"; div.style.width = docs.clientWidth + "px";
  area.append(div);
  setTimeout(() => div.remove(), 15000); // por las dudas
  return div;
}
function quitarPortada(t) {
  if (!t?.portada) return;
  const p = t.portada; t.portada = null;
  p.classList.add("fuera");
  setTimeout(() => p.remove(), 180);
}

function elegirArchivo() {
  cerrarCapas();
  if (AN) AN.elegirArchivo(); else $("archivo").click();
}
$("archivo").addEventListener("change", async (e) => {
  for (const f of e.target.files) await abrirDoc({ nombre: f.name, datos: new Uint8Array(await f.arrayBuffer()) });
  e.target.value = "";
});
$("btn-abrir-grande").onclick = elegirArchivo;

// Android: documentos que llegaron (Abrir con, compartir, elegidos)
window.pdfolNativo = {
  async nuevos() {
    let lista = [];
    try { lista = JSON.parse(AN.pendientes() || "[]"); } catch (e) { /* nada */ }
    for (const d of lista) await abrirDoc({ nombre: d.nombre, idNativo: d.id, uri: d.uri, persistente: d.persistente, escribible: d.escribible });
  },
  escrito(token, ok, msg, extra) { escrituras.get(token)?.({ ok, msg, extra: extra ? JSON.parse(extra) : null }); escrituras.delete(token); },
};

const MAX_PIX = Math.min(16777216, Math.round(4096 * 4096 * Math.min(1, (window.devicePixelRatio || 1) / 2.5)) || 16777216);

// ---------------------------------------------------------------- dibujo nativo (motor de PDF de Android)
// Los planos con miles de lineas son lentos para pdf.js. Si el telefono tiene su motor de PDF, la hoja se
// dibuja ahi (en C++) y se muestra como imagen plana; pdf.js queda solo para el texto (buscar, copiar, marcar).
let renderOrig = null;
const NATIVO_DISPONIBLE = (() => { try { return !!(AN && AN.renderNativo && AN.renderNativo()); } catch (e) { return false; } })();
let NATIVO = NATIVO_DISPONIBLE && prefs.motorRapido !== false;
const diag = { ok: 0, err: 0, blancas: 0, apagado: 0, notas: [] };
function notaDiag(t) { diag.notas.push(new Date().toLocaleTimeString() + " " + t); if (diag.notas.length > 12) diag.notas.shift(); }
const MAX_NATIVO = 8e6; // pixeles de la imagen base de cada hoja (lo que pasa de eso va en un detalle aparte)
function tareaVacia() { return { promise: Promise.resolve(), cancel() {}, onContinue: null, separateAnnots: false }; }
function parchearRender(pag) {
  if (renderOrig) return;
  const proto = Object.getPrototypeOf(pag);
  renderOrig = proto.render;
  proto.render = function (params) {
    if (this._pdfolNativo && !params?._pdfolPropio) return tareaVacia();
    return renderOrig.call(this, params);
  };
}
function renderPropio(pag, params) {
  params._pdfolPropio = true;
  return (renderOrig || pag.render).call(pag, params);
}
function prepararNativo(t) {
  t.nativo = !!(NATIVO && t.idNativo);
  t.verNativo = Date.now();
  const gp = t.pdf.getPage.bind(t.pdf);
  t.pdf.getPage = async (n) => {
    const p = await gp(n);
    parchearRender(p);
    p._pdfolNativo = t.nativo;
    return p;
  };
}
function urlNativa(t, n, w, recorte) {
  let u = `/render/${encodeURIComponent(t.idNativo)}/${n - 1}?w=${w}&v=${t.verNativo}`;
  if (recorte) u += `&x=${recorte[0]}&y=${recorte[1]}&cw=${recorte[2]}&ch=${recorte[3]}`;
  return new URL(u, location.href).href;
}
// v1.5.5: la imagen se pide solo si la hoja sigue a la vista (al pasar rapido, las hojas que se fueron no
// llenan la cola de dibujo y la hoja donde paraste aparece enseguida)
function hojaALaVista(t, pv) {
  const cr = t.cont.getBoundingClientRect(), r = pv.div.getBoundingClientRect();
  return r.bottom > cr.top - cr.height * 0.5 && r.top < cr.bottom + cr.height * 0.5;
}
function ponerImagenNativa(t, pv, ya = false) {
  if (!t.nativo || !pv?.viewport) return;
  if (!ya) {
    (t.pendNat ||= new Map()).set(pv.id, pv);
    clearTimeout(t.tPendNat);
    t.tPendNat = setTimeout(() => revisarPendNat(t), 60);
    return;
  }
  const wrap = pv.div.querySelector(".canvasWrapper");
  if (!wrap) return;
  const dpr = window.devicePixelRatio || 1;
  const W = Math.round(pv.viewport.width * dpr), H = Math.round(pv.viewport.height * dpr);
  const k = Math.min(1, Math.sqrt(MAX_NATIVO / Math.max(1, W * H)), 4096 / Math.max(W, H));
  const url = urlNativa(t, pv.id, Math.max(1, Math.round(W * k)));
  const viejo = wrap.querySelector("img.nativa");
  if (!viejo || viejo.dataset.u !== url) {
    const img = new Image();
    img.className = "nativa";
    img.alt = "";
    img.decoding = "async";
    img.dataset.u = url;
    img.onload = () => {
      diag.ok++;
      const v = wrap.querySelector("img.nativa");
      if (v && v !== img) v.replaceWith(img); else if (!img.isConnected) wrap.prepend(img);
      if (t.portada) requestAnimationFrame(() => quitarPortada(t));
      if (!t.revisadaBlanca) { t.revisadaBlanca = true; setTimeout(() => revisarBlanca(t, pv, img), 1500); }
    };
    img.onerror = () => { diag.err++; notaDiag(`error al dibujar pág. ${pv.id}`); fallarNativo(t); };
    img.src = url;
    if (!viejo) wrap.prepend(img); // la primera vez va directo (asi no queda la hoja en blanco)
  }
  t.detalleK ||= {};
  t.detalleK[pv.id] = k < 1 ? [W, H] : null;
  if (k < 1) programarDetalle(t); else wrap.querySelector("img.detalle")?.remove();
}
function revisarPendNat(t) {
  for (const [id, pv] of [...(t.pendNat || new Map())]) {
    if (hojaALaVista(t, pv)) { t.pendNat.delete(id); ponerImagenNativa(t, pv, true); }
    else if (!pv.div.isConnected || pv.renderingState === 0) t.pendNat.delete(id);
  }
}
// zoom alto: la parte que se ve, a resolucion completa
function programarDetalle(t) {
  clearTimeout(t.tDetalle);
  t.tDetalle = setTimeout(() => ponerDetalles(t), 140);
}
function ponerDetalles(t) {
  if (!t.nativo) return;
  const cr = t.cont.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  for (const pv of t.viewer._pages || []) {
    const wrap = pv.div.querySelector(".canvasWrapper");
    const dims = t.detalleK?.[pv.id];
    if (!wrap) continue;
    const pr = pv.div.getBoundingClientRect();
    const x0 = Math.max(cr.left, pr.left), x1 = Math.min(cr.right, pr.right);
    const y0 = Math.max(cr.top, pr.top), y1 = Math.min(cr.bottom, pr.bottom);
    let det = wrap.querySelector("img.detalle");
    if (!dims || x1 <= x0 || y1 <= y0) { det?.remove(); continue; }
    const [W, H] = dims, sx = W / pr.width, sy = H / pr.height;
    const rc = [Math.floor((x0 - pr.left) * sx), Math.floor((y0 - pr.top) * sy), Math.ceil((x1 - x0) * sx), Math.ceil((y1 - y0) * sy)];
    const url = urlNativa(t, pv.id, W, rc);
    if (det && det.dataset.u === url) continue;
    const img = new Image();
    img.className = "detalle";
    img.alt = "";
    img.dataset.u = url;
    Object.assign(img.style, { left: (rc[0] / W * 100) + "%", top: (rc[1] / H * 100) + "%", width: (rc[2] / W * 100) + "%", height: (rc[3] / H * 100) + "%" });
    img.onload = () => { const v = wrap.querySelector("img.detalle"); if (v && v !== img) v.remove(); if (!img.isConnected) wrap.append(img); };
    img.src = url;
  }
}
// control: si la hoja que dibujo el telefono salio toda blanca pero la pagina tiene texto, algo fallo:
// se vuelve a pdf.js para ese documento
function revisarBlanca(t, pv, img) {
  try {
    if (!t.nativo || !img.naturalWidth) return;
    const texto = (pv.textLayer?.div?.textContent || "").replace(/\s/g, "");
    if (texto.length < 20) return;
    const cv = document.createElement("canvas");
    // 128 px y cualquier gris: en los planos las lineas finas quedan muy claras al achicar (no es una hoja en blanco)
    cv.width = 128; cv.height = 128;
    const cx = cv.getContext("2d", { willReadFrequently: true });
    cx.drawImage(img, 0, 0, 128, 128);
    const px = cx.getImageData(0, 0, 128, 128).data;
    let oscuros = 0;
    for (let i = 0; i < px.length; i += 4) if (px[i] + px[i + 1] + px[i + 2] < 750) oscuros++;
    if (oscuros < 3) {
      diag.blancas++;
      notaDiag(`hoja en blanco del motor (pág. ${pv.id}): se usa pdf.js`);
      fallarNativo(t);
    }
  } catch (e) { notaDiag("control: " + e.message); }
}
// si el motor del telefono no puede (por ejemplo, un PDF con contraseña), vuelve pdf.js
async function fallarNativo(t) {
  if (!t.nativo) return;
  t.nativo = false;
  diag.apagado++;
  console.warn("PdFOL: dibujo nativo no disponible para este documento; se usa pdf.js");
  for (let n = 1; n <= t.pdf.numPages; n++) {
    try { (await t.pdf.getPage(n))._pdfolNativo = false; } catch (e) { /* nada */ }
  }
  t.cont.querySelectorAll("img.nativa, img.detalle").forEach((x) => x.remove());
  try { t.viewer.refresh(); } catch (e) { t.viewer.currentScaleValue = t.viewer.currentScaleValue; }
}

async function abrirDoc(f, { reemplazar = null } = {}) {
  // si ya esta abierto, se va a su pestana
  if (!reemplazar) {
    const ya = pest.findIndex((t) => (f.uri && t.uri === f.uri) || (f.idNativo && t.idNativo === f.idNativo));
    if (ya >= 0) { activar(ya); return pest[ya]; }
  }
  const portada = ponerPortada(f);
  await cargarLibs();
  const cont = document.createElement("div");
  cont.className = "visor";
  cont.innerHTML = '<div class="pdfViewer"></div><div class="capa-firmas"></div>';
  $("docs").append(cont);
  const eventBus = new V.EventBus();
  const linkService = new V.PDFLinkService({ eventBus });
  const findController = new V.PDFFindController({ eventBus, linkService });
  const viewer = new V.PDFViewer({
    container: cont, viewer: cont.firstElementChild, eventBus, linkService, findController,
    textLayerMode: 1, removePageBorders: true, maxCanvasPixels: MAX_PIX, enableDetailCanvas: !(NATIVO && f.idNativo),
    annotationEditorMode: pdfjsLib.AnnotationEditorType.NONE,
    annotationEditorHighlightColors: COLORES_RES.map(([n, c]) => `${n.toLowerCase()}=${c}`).join(","),
    enableHighlightFloatingButton: false, supportsPinchToZoom: true, imageResourcesPath: "lib/images/",
  });
  linkService.setViewer(viewer);
  const t = {
    id: ++uidPest, nombre: f.nombre || "documento.pdf", idNativo: f.idNativo || null, uri: f.uri || null,
    escribible: f.escribible !== false, cont, eventBus, linkService, findController, viewer, pdf: null,
    firmas: [], dibujos: [], histDib: [], rehDib: [], cambios: [], modificado: false, editado: false, uiManager: null, pagIni: f.pagina || 1, escala: f.escala || null,
    portada,
  };
  const src = {
    cMapUrl: "lib/cmaps/", cMapPacked: true, standardFontDataUrl: "lib/standard_fonts/", wasmUrl: "lib/wasm/",
    iccUrl: "lib/iccs/", useWorkerFetch: false, isEvalSupported: false, disableRange: true, enableXfa: false,
  };
  if (motorPdf && !motorPdf.destroyed) src.worker = motorPdf;
  if (f.datos) src.data = f.datos;
  else src.url = new URL("/doc/" + encodeURIComponent(f.idNativo), location.href).href;
  const tarea = pdfjsLib.getDocument(src);
  tarea.onPassword = async (dar, razon) => {
    let clave = null;
    await dialogo({
      titulo: "PDF protegido",
      texto: razon === 2 ? "La contraseña no es correcta. Probá de nuevo." : `«${t.nombre}» pide una contraseña para abrirse.`,
      html: '<input type="text" id="clave" autocomplete="off" autocapitalize="off" placeholder="Contraseña">',
      botones: [["no", "Cancelar"], ["ok", "Abrir", true]],
      alAbrir: (d, fin) => {
        const i = d.querySelector("#clave"); i.focus();
        i.oninput = () => { clave = i.value; };
        i.onkeydown = (e) => { if (e.key === "Enter") fin("ok"); };
      },
    }).then((r) => { if (r === "ok") dar(clave || ""); else tarea.destroy(); });
  };
  try {
    t.pdf = await tarea.promise;
  } catch (e) {
    cont.remove(); portada?.remove();
    if (!/destroy/i.test(String(e))) {
      let motivo = "";
      try { motivo = IOS && AN?.ultimoError ? AN.ultimoError() || "" : ""; } catch (er) { /* nada */ }
      aviso(`No se pudo abrir «${t.nombre}».` + (motivo ? " " + motivo : ""), motivo ? 8000 : 2600);
    }
    return null;
  }
  prepararNativo(t);
  conectarEventos(t);
  viewer.setDocument(t.pdf);
  linkService.setDocument(t.pdf);
  t.pdf.annotationStorage.onSetModified = () => { t.editado = true; marcarModificado(t, true); };
  if (reemplazar) {
    const i = pest.indexOf(reemplazar);
    try { reemplazar.viewer.setDocument(null); } catch (e) { /* nada */ }
    soltarEditor(reemplazar); reemplazar.pdf?.destroy(); reemplazar.cont.remove();
    pest[i] = t; act = -1; activar(i);
  } else {
    pest.push(t);
    activar(pest.length - 1);
    if (esAncho() && prefs.minis && $("miniaturas").hidden) { alternarMinis(); prefs.minis = true; }
  }
  if (f.persistente && f.uri) anotarReciente(t.nombre, f.uri);
  armarGestos(t);
  armarLapiz(t); // v1.8
  armarSeleccion(t);
  armarCambios(t);
  try { if (AN?.autoprueba?.() && !window._autoEd) { window._autoEd = 1; setTimeout(() => autopruebaEditor(t), 3000); } } catch (e) { /* nada */ }
  return t;
}

function conectarEventos(t) {
  const { eventBus, viewer } = t;
  eventBus.on("pagesinit", () => {
    if (t.escala && !isNaN(+t.escala)) viewer.currentScaleValue = t.escala;
    else aplicarAjuste(t, t.escala === "page-fit" ? "pagina" : "ancho", esAncho());
    if (t.pagIni > 1) viewer.currentPageNumber = Math.min(t.pagIni, t.pdf.numPages);
    else setTimeout(() => preguntarUltimaPagina(t), 700); // v1.7
    actualizarIndicador(); actualizarZoomTxt();
    setTimeout(() => ocrAlMoverse(t), 900);
  });
  eventBus.on("pagechanging", () => {
    clearTimeout(t.tUltPag); t.tUltPag = setTimeout(() => recordarUltimaPagina(t), 900); // v1.7
    if (t === tabAct()) { actualizarIndicador(true); marcarMiniAct(); clearTimeout(t.tOcrMov); t.tOcrMov = setTimeout(() => ocrAlMoverse(t), 400); }
  });
  eventBus.on("scalechanging", () => {
    igualarAnchos(t);
    if (t === tabAct()) actualizarZoomTxt(); ubicarFirmas(t); if (sel?.t === t) requestAnimationFrame(dibujarSel);
  });
  // todas las hojas ya tienen su tamaño real: se recalcula el ancho comun (y el ajuste)
  eventBus.on("pagesloaded", () => { t.anchoRef = null; if (t.ajuste) aplicarAjuste(t, t.ajuste, t.ajusteTope); else igualarAnchos(t); });
  eventBus.on("rotationchanging", () => { t.anchoRef = null; igualarAnchos(t); });
  eventBus.on("updateviewarea", () => ubicarFirmas(t));
  eventBus.on("pagerendered", (e) => { ubicarFirmas(t); ponerImagenNativa(t, e.source); if (!t.nativo) quitarPortada(t); dibujarMarcas(t); });
  eventBus.on("textlayerrendered", (e) => revisarTextoPagina(t, e.pageNumber));
  eventBus.on("updatefindmatchescount", (e) => cuentaBusqueda(t, e.matchesCount));
  eventBus.on("updatefindcontrolstate", (e) => cuentaBusqueda(t, e.matchesCount, e.state));
  eventBus.on("annotationeditoruimanager", (e) => { t.uiManager = e.uiManager; });
  eventBus.on("showannotationeditorui", (e) => { viewer.annotationEditorMode = { mode: e.mode }; });
  eventBus.on("switchannotationeditormode", (e) => { viewer.annotationEditorMode = { mode: e.mode }; });
  eventBus.on("annotationeditorstateschanged", (e) => {
    const d = e.details || {};
    if ("hasSomethingToUndo" in d) $("m-deshacer").disabled = !d.hasSomethingToUndo;
    if ("hasSomethingToRedo" in d) $("m-rehacer").disabled = !d.hasSomethingToRedo;
    if ("hasSelectedEditor" in d) $("m-borrar").disabled = !d.hasSelectedEditor;
  });
  let tScroll = 0, cuadro = 0;
  // v1.6: lo que cambia al desplazarse se hace UNA vez por cuadro (antes en cada evento, leyendo y
  // escribiendo el diseño de la pagina: eso frenaba el deslizar)
  const alCuadro = () => {
    cuadro = 0;
    if (t !== tabAct()) return;
    actualizarIndicador(true);
    ubicarRapido(t, true);
  };
  t.cont.addEventListener("scroll", () => {
    if (t.nativo && t.detalleK && Object.values(t.detalleK).some(Boolean)) programarDetalle(t);
    if (t.pendNat?.size) { clearTimeout(t.tPendNat); t.tPendNat = setTimeout(() => revisarPendNat(t), 120); }
    if (t !== tabAct()) return;
    if (!cuadro) cuadro = requestAnimationFrame(alCuadro);
    clearTimeout(tScroll);
    tScroll = setTimeout(() => { $("indicador").classList.add("oculto"); if (!rapido.arrastra) $("rapido").classList.remove("ver"); }, 1600);
  }, { passive: true });
}

// ---------------------------------------------------------------- v1.7: marcar paginas con colores (como en Windows)
const COLORES_MARCA = [["Rojo", "#EF4444"], ["Naranja", "#F97316"], ["Amarillo", "#EAB308"], ["Verde", "#22C55E"],
  ["Azul", "#3B82F6"], ["Morado", "#A855F7"]];
const PLURAL_MARCA = ["rojas", "naranjas", "amarillas", "verdes", "azules", "moradas"];
const SINGULAR_MARCA = ["roja", "naranja", "amarilla", "verde", "azul", "morada"];
function marcasDe(t) {
  if (!t.marcas) t.marcas = { ...((prefs.marcas || {})[claveDoc(t)] || {}) };
  return t.marcas;
}
function guardarMarcas(t) {
  const todas = prefs.marcas || {};
  const k = claveDoc(t);
  delete todas[k];
  if (Object.keys(t.marcas || {}).length) todas[k] = t.marcas;
  const ks = Object.keys(todas);
  if (ks.length > 100) for (const x of ks.slice(0, ks.length - 100)) delete todas[x];
  prefs.marcas = todas; guardarPrefs();
}
function ponerMarca(t, pags, color) {
  const m = marcasDe(t);
  for (const n of pags) { if (color === null) delete m[n]; else m[n] = color; }
  guardarMarcas(t);
  dibujarMarcas(t);
}
function dibujarMarcas(t) {
  const m = marcasDe(t);
  for (const pg of t.cont.querySelectorAll(".pdfViewer .page")) {
    const n = +pg.dataset.pageNumber;
    let cinta = pg.querySelector(".cinta-marca");
    if (m[n] === undefined) { cinta?.remove(); continue; }
    if (!cinta) {
      cinta = document.createElement("button");
      cinta.className = "cinta-marca";
      cinta.onclick = (e) => { e.stopPropagation(); dialogoMarcar(t, n); };
      pg.append(cinta);
    }
    cinta.style.background = COLORES_MARCA[m[n]][1];
  }
  if (t === tabAct()) for (const mi of $("minis").children) {
    const n = +mi.dataset.n;
    let pto = mi.querySelector(".punto-marca");
    if (m[n] === undefined) { pto?.remove(); continue; }
    if (!pto) { pto = document.createElement("i"); pto.className = "punto-marca"; mi.querySelector(".hoja")?.append(pto); }
    pto.style.background = COLORES_MARCA[m[n]][1];
  }
}
async function dialogoMarcar(t, n) {
  const m = marcasDe(t);
  const fichas = COLORES_MARCA.map(([nom, col], i) =>
    `<button class="ficha-marca${m[n] === i ? " sel" : ""}" data-c="${i}" style="--c:${col}"><i></i>${nom}</button>`).join("");
  const r = await dialogo({
    titulo: `Marcar la página ${n}`,
    html: `<div class="fichas-marca">${fichas}</div>`,
    botones: m[n] !== undefined ? [["quitar", "Quitar la marca"], ["no", "Cerrar"]] : [["no", "Cerrar"]],
    alAbrir: (d, fin) => { for (const b of d.querySelectorAll(".ficha-marca")) b.onclick = () => fin("c" + b.dataset.c); },
  });
  if (r === "quitar") { ponerMarca(t, [n], null); aviso(`Página ${n} sin marca.`); }
  else if (r && r[0] === "c") { ponerMarca(t, [n], +r.slice(1)); aviso(`Página ${n} marcada (${SINGULAR_MARCA[+r.slice(1)]}).`); }
}
function paginasDeColor(t, c) {
  return Object.entries(marcasDe(t)).filter(([, v]) => v === c).map(([k]) => +k).sort((a, b) => a - b);
}
async function pdfDePaginas(t, pags) {
  const L = await cargarPdfLib();
  const base = t.modificado ? await bytesFinales(t) : await t.pdf.getData();
  const src = await L.PDFDocument.load(base, { ignoreEncryption: true });
  const nuevo = await L.PDFDocument.create();
  for (const p of await nuevo.copyPages(src, pags.map((n) => n - 1))) nuevo.addPage(p);
  return await nuevo.save();
}
async function sacarMarcadas(t, c, como) {
  const pags = c === "todas" ? Object.keys(marcasDe(t)).map(Number).sort((a, b) => a - b) : paginasDeColor(t, c);
  if (!pags.length) return;
  aviso("Preparando…", 20000);
  let datos;
  try { datos = await pdfDePaginas(t, pags); } catch (e) { console.error(e); aviso("No se pudieron sacar las páginas."); return; }
  const suf = c === "todas" ? "marcadas" : PLURAL_MARCA[c];
  const nombre = t.nombre.replace(/(\.pdf)?$/i, ` (${suf}).pdf`);
  if (!AN) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([datos], { type: "application/pdf" })); a.download = nombre; a.click();
    aviso(`${pags.length} página(s) en «${nombre}».`); return;
  }
  const r = await escribirNativo(datos, como === "compartir" ? "compartir" : "copia", t, nombre);
  if (!r.ok) aviso(r.msg === "cancelado" ? "No se guardó." : (r.msg || "No se pudo."));
  else if (como !== "compartir") aviso(`Guardado: «${r.extra?.nombre || nombre}» (${pags.length} página(s)).`);
}
function siguienteMarcada(t, c) {
  const pags = c === "todas" ? Object.keys(marcasDe(t)).map(Number).sort((a, b) => a - b) : paginasDeColor(t, c);
  if (!pags.length) return;
  const act_ = t.viewer.currentPageNumber;
  t.viewer.currentPageNumber = pags.find((n) => n > act_) || pags[0];
}
function menuMarcadas(t, ancla) {
  const it = [{ tit: "Páginas marcadas" }];
  const cols = [...new Set(Object.values(marcasDe(t)))].sort();
  for (const c of cols) {
    const n = paginasDeColor(t, c).length, pl = PLURAL_MARCA[c];
    const punto = `<circle cx="12" cy="12" r="6" fill="${COLORES_MARCA[c][1]}" stroke="none"/>`;
    it.push({ t: `Ir a la siguiente ${SINGULAR_MARCA[c]}`, i: punto, der: String(n), f: () => siguienteMarcada(t, c) });
    it.push({ t: `Sacar las ${pl} a un PDF nuevo`, i: ICO.copia, f: () => sacarMarcadas(t, c, "guardar") });
    it.push({ t: `Compartir las ${pl}`, i: ICO.compartir, f: () => sacarMarcadas(t, c, "compartir") });
    it.push({ t: `Quitar las marcas ${pl}`, i: ICO.cerrar, f: () => { ponerMarca(t, paginasDeColor(t, c), null); aviso("Marcas quitadas."); } });
    it.push("-");
  }
  if (cols.length > 1) {
    it.push({ t: "Sacar todas las marcadas a un PDF nuevo", i: ICO.copia, f: () => sacarMarcadas(t, "todas", "guardar") });
    it.push({ t: "Quitar todas las marcas", i: ICO.cerrar, f: () => { ponerMarca(t, Object.keys(marcasDe(t)).map(Number), null); aviso("Marcas quitadas."); } });
  }
  menu(it, ancla);
}

// ---------------------------------------------------------------- v1.7: hoja en blanco (del tamaño de la siguiente)
async function insertarBlanca(t, pos) { // pos: 0 = antes de la primera ... numPages = al final
  const n = t.pdf.numPages;
  aviso("Agregando la hoja…", 20000);
  try {
    const L = await cargarPdfLib();
    const base = t.modificado ? await bytesFinales(t) : await t.pdf.getData();
    const doc = await L.PDFDocument.load(base, { ignoreEncryption: true, updateMetadata: false });
    const ref = doc.getPage(Math.min(pos, n - 1)); // la que queda despues (si es al final, la anterior)
    const { width, height } = ref.getSize();
    const giro = ref.getRotation().angle % 180 !== 0;
    const nueva = doc.insertPage(pos, [giro ? height : width, giro ? width : height]);
    const datos = await doc.save({ useObjectStreams: true });
    const esc = t.ajuste === "pagina" ? "page-fit" : t.ajuste ? "page-width" : t.viewer.currentScaleValue;
    const nuevo = await abrirDoc({ nombre: t.nombre, idNativo: null, uri: t.uri, escribible: t.escribible, datos, pagina: pos + 1, escala: esc },
      { reemplazar: t });
    if (nuevo) {
      nuevo.idNativo = t.idNativo; // se guarda en el mismo archivo
      nuevo.marcas = Object.fromEntries(Object.entries(marcasDe(t)).map(([k, v]) => [+k > pos ? +k + 1 : +k, v]));
      marcarModificado(nuevo, true);
      const cm = 2.54 / 72;
      aviso(`Hoja en blanco agregada como página ${pos + 1} (${(width * cm).toFixed(1)} × ${(height * cm).toFixed(1)} cm). Guardá para dejarla en el PDF.`, 4000);
    }
  } catch (e) { console.error(e); aviso("No se pudo agregar la hoja."); }
}
async function dialogoBlanca(t) {
  const n = t.viewer.currentPageNumber;
  const r = await dialogo({
    titulo: "Agregar una hoja en blanco",
    texto: "Sale del mismo tamaño y orientación que la hoja que queda después (si es la última, como la anterior).",
    botones: [["antes", `Antes de la ${n}`], ["despues", `Después de la ${n}`, true]],
  });
  if (r === "antes") insertarBlanca(t, n - 1);
  else if (r === "despues") insertarBlanca(t, n);
}

// v1.7: al volver a abrir un documento, pregunta si se abre en la pagina donde quedaste (como en Windows)
function claveDoc(t) {
  return (t.pdf?.fingerprints?.[0] || "") + "|" + (t.pdf?.numPages || 0);
}
function recordarUltimaPagina(t) {
  if (!t.pdf || t.cerrada) return;
  const u = prefs.ultPag || {};
  const k = claveDoc(t);
  delete u[k];
  u[k] = t.viewer.currentPageNumber;
  const ks = Object.keys(u);
  if (ks.length > 200) for (const x of ks.slice(0, ks.length - 200)) delete u[x];
  prefs.ultPag = u; guardarPrefs();
}
async function preguntarUltimaPagina(t) {
  const n = (prefs.ultPag || {})[claveDoc(t)];
  if (!n || n <= 1 || n > t.pdf.numPages || t.viewer.currentPageNumber !== 1 || !pest.includes(t)) return;
  const r = await dialogo({
    titulo: "Seguir donde quedaste",
    texto: `La última vez quedaste en la página ${n} de ${t.pdf.numPages}. ¿Querés abrir el documento ahí?`,
    botones: [["no", "No, desde el principio"], ["si", `Ir a la página ${n}`, true]],
  });
  if (r === "si" && pest.includes(t)) t.viewer.currentPageNumber = n;
}

function marcarModificado(t, si) {
  if (t.modificado === si) return;
  t.modificado = si;
  dibujarPestanas(); // (redibuja tambien la barra: Guardar verde)
}

// ---------------------------------------------------------------- indicador de pagina y zoom
function actualizarIndicador(mostrar) {
  const t = tabAct();
  const ind = $("indicador");
  if (!t || !t.pdf) { ind.hidden = true; return; }
  if (ind.hidden) ind.hidden = false;
  const txt = `${t.viewer.currentPageNumber} / ${t.pdf.numPages}`, it = $("ind-txt");
  if (it.textContent !== txt) it.textContent = txt; // v1.6: solo si cambio (no rehacer el diseño)
  if (mostrar && ind.classList.contains("oculto")) ind.classList.remove("oculto");
  const sinRap = t.pdf.numPages < 3;
  if ($("rapido").hidden !== sinRap) $("rapido").hidden = sinRap;
}

// ---------------------------------------------------------------- v1.5.4: desplazamiento rapido
// Aparece a la derecha al deslizar; arrastrando el pulgar se recorre todo el documento y un globo dice la pagina.
const rapido = { arrastra: false };
function ubicarRapido(t, mostrar) {
  const c = t.cont, caja = $("rapido");
  if (caja.hidden || rapido.arrastra) return;
  const alto = caja.clientHeight, max = c.scrollHeight - c.clientHeight;
  if (max <= 0) { caja.classList.remove("ver"); return; }
  $("rapido-pulgar").style.top = Math.round(26 + (alto - 52) * (c.scrollTop / max)) + "px";
  if (mostrar && !caja.classList.contains("ver")) caja.classList.add("ver");
}
(() => {
  const pulgar = $("rapido-pulgar"), caja = $("rapido"), globo = $("rapido-globo");
  let dy = 0, raf = 0, ultY = 0;
  // v1.5.5: mientras arrastras, el globo dice a que pagina vas y la hoja salta cuando paras un instante o
  // soltas (asi no se dibujan todas las hojas que pasan)
  let destino = 0, tPausa = 0;
  const paginaEn = (t, y) => {
    const pvs = t.viewer._pages || [];
    let n = 1;
    for (const pv of pvs) { if (pv.div.offsetTop <= y) n = pv.id; else break; }
    return n;
  };
  const saltar = () => { const t = tabAct(); if (t) t.cont.scrollTop = destino; };
  const mover = (y) => {
    const t = tabAct(); if (!t) return;
    const r = caja.getBoundingClientRect();
    const f = Math.max(0, Math.min(1, (y - dy - r.top - 26) / (r.height - 52)));
    const c = t.cont;
    destino = f * (c.scrollHeight - c.clientHeight);
    const top = 26 + (r.height - 52) * f;
    pulgar.style.top = globo.style.top = top + "px";
    globo.textContent = `${paginaEn(t, destino + c.clientHeight / 3)} / ${t.pdf.numPages}`;
    clearTimeout(tPausa);
    tPausa = setTimeout(saltar, 220);
  };
  pulgar.addEventListener("pointerdown", (e) => {
    e.preventDefault(); e.stopPropagation();
    pulgar.setPointerCapture(e.pointerId);
    const pr = pulgar.getBoundingClientRect();
    dy = e.clientY - (pr.top + pr.height / 2);
    rapido.arrastra = true;
    caja.classList.add("arrastra", "ver");
    globo.hidden = false;
    ultY = e.clientY; mover(ultY);
    try { navigator.vibrate?.(8); } catch (er) { /* nada */ }
  });
  pulgar.addEventListener("pointermove", (e) => {
    if (!rapido.arrastra) return;
    ultY = e.clientY;
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; mover(ultY); });
  });
  const soltar = () => {
    if (!rapido.arrastra) return;
    clearTimeout(tPausa);
    saltar();
    rapido.arrastra = false;
    caja.classList.remove("arrastra");
    globo.hidden = true;
    setTimeout(() => { if (!rapido.arrastra) caja.classList.remove("ver"); }, 1400);
  };
  pulgar.addEventListener("pointerup", soltar);
  pulgar.addEventListener("pointercancel", soltar);
  pulgar.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: true });
})();
$("indicador").onclick = () => irAPagina();
function actualizarZoomTxt() {
  const t = tabAct();
  if (t) $("z-val").textContent = Math.round(t.viewer.currentScale * 100) + " %";
}
// v1.5.6: girar la vista (como en Windows): solo cambia como se ve; el PDF queda igual
function girarVista(t, d) {
  if (!t) return;
  if (modo !== "ver") salirDeModo();
  const v = t.viewer, pag = v.currentPageNumber;
  v.pagesRotation = (v.pagesRotation + d + 360) % 360;
  t.anchoRef = null;
  if (t.ajuste) aplicarAjuste(t, t.ajuste, t.ajusteTope); else igualarAnchos(t);
  v.currentPageNumber = pag;
  aviso(v.pagesRotation ? `Vista girada ${v.pagesRotation}° (el PDF no cambia).` : "Vista derecha.");
}
// para marcar o firmar la vista vuelve derecha (las marcas se ubican sobre la hoja tal como es)
function vistaDerecha(t) {
  if (t?.viewer.pagesRotation) {
    t.viewer.pagesRotation = 0;
    t.anchoRef = null;
    if (t.ajuste) aplicarAjuste(t, t.ajuste, t.ajusteTope); else igualarAnchos(t);
    aviso("La vista volvió derecha para marcar o firmar.");
  }
}
function zoomBoton(f) {
  const t = tabAct(); if (!t) return;
  const r = t.cont.getBoundingClientRect();
  zoomEn(t, t.viewer.currentScale * f, r.left + r.width / 2, r.top + r.height / 2);
}
$("z-mas").onclick = () => zoomBoton(1.25);
$("z-girar").onclick = () => girarVista(tabAct(), 90);
$("b-girar").onclick = () => girarVista(tabAct(), 90);
$("z-menos").onclick = () => zoomBoton(1 / 1.25);
$("z-val").onclick = (e) => {
  const t = tabAct(); if (!t) return;
  menu([
    { t: "Ajustar al ancho", i: ICO.ancho, f: () => aplicarAjuste(t, "ancho") },
    { t: "Página entera", i: ICO.entera, f: () => aplicarAjuste(t, "pagina") },
    { t: "Girar a la derecha", i: ICO.girarD, f: () => girarVista(t, 90) },
    { t: "Girar a la izquierda", i: ICO.girarI, f: () => girarVista(t, -90) },
    ...[50, 75, 100, 150, 200, 300].map((z) => ({ t: z + " %", f: () => { t.ajuste = null; t.viewer.currentScaleValue = String(z / 100); } })),
  ], e.currentTarget);
};

async function irAPagina() {
  const t = tabAct(); if (!t) return;
  // v1.8.1: el numero se lee de la casilla al tocar «Ir» (en algunos teclados de Android el evento de escritura
  // no llegaba en las casillas de tipo numero) y la tecla de accion del teclado (Ir / Enter) tambien sirve.
  let inp = null, v = "";
  const leer = () => { if (inp) v = inp.value; };
  const r = await dialogo({
    titulo: "Ir a la página",
    texto: `El documento tiene ${t.pdf.numPages} páginas.`,
    html: `<form id="f-nro" action="#" autocomplete="off"><input type="text" id="nro" inputmode="numeric" pattern="[0-9]*" enterkeyhint="go" maxlength="6" placeholder="${t.viewer.currentPageNumber}"></form>`,
    botones: [["no", "Cancelar"], ["ok", "Ir", true]],
    alAbrir: (d, fin) => {
      inp = d.querySelector("#nro"); setTimeout(() => inp.focus(), 50);
      inp.addEventListener("input", leer);
      inp.addEventListener("change", leer);
      const enter = (e) => { if (e.key === "Enter" || e.keyCode === 13) { e.preventDefault(); leer(); fin("ok"); } };
      inp.addEventListener("keydown", enter);
      d.querySelector("#f-nro").addEventListener("submit", (e) => { e.preventDefault(); leer(); fin("ok"); });
      // el boton «Ir»: leer antes de que se cierre el dialogo (y el teclado)
      for (const b of d.querySelectorAll(".botones button")) b.addEventListener("pointerdown", leer, true);
    },
  });
  leer();
  inp?.blur();
  const n = parseInt(String(v).replace(/\D+/g, ""), 10);
  if (r !== "ok") return;
  if (!(n >= 1 && n <= t.pdf.numPages)) {
    if (String(v).trim()) aviso(`Escribí un número entre 1 y ${t.pdf.numPages}.`, 2500);
    return;
  }
  t.viewer.currentPageNumber = n;
  setTimeout(() => { if (t.viewer.currentPageNumber !== n) t.viewer.currentPageNumber = n; }, 450); // por si el teclado al cerrarse movio la vista
}

// ---------------------------------------------------------------- gestos: pellizcar, doble toque y dos dedos
// v1.5.3: todas las hojas con el mismo ancho (como PdFOL de Windows). En un expediente con planos, el plano
// se achica al ancho de las demas hojas: no queda espacio de costado y la hoja ya no se corre al deslizar.
function anchoRef(t) {
  if (t.anchoRef) return t.anchoRef;
  const ws = (t.viewer._pages || []).map((pv) => pv.viewport.width / pv.scale).filter((w) => w > 0).sort((a, b) => a - b);
  t.anchoRef = ws[Math.floor(ws.length / 2)] || 0;  // el ancho mas comun (la mediana)
  return t.anchoRef;
}
function igualarAnchos(t) {
  const v = t.viewer, pvs = v._pages;
  if (!pvs?.length || prefs.anchoIgual === false) return;
  const ref = anchoRef(t);
  if (!ref) return;
  let cambio = false;
  for (const pv of pvs) {
    const w0 = pv.viewport.width / pv.scale;
    const obj = v.currentScale * Math.min(1, ref / w0);
    if (Math.abs(pv.scale - obj) > 1e-4) { pv.update({ scale: obj }); cambio = true; }
    // el tamaño de la hoja en pantalla sale de esta variable: cada hoja lleva la suya
    if (obj < v.currentScale - 1e-4) pv.div.style.setProperty("--scale-factor", obj * (96 / 72));
    else pv.div.style.removeProperty("--scale-factor");
  }
  if (cambio) v.update();
}
// «Ajustar al ancho» y «Página entera» con las hojas igualadas
function aplicarAjuste(t, modo, tope = false) {
  const v = t.viewer;
  v.currentScaleValue = modo === "ancho" ? "page-width" : "page-fit";
  const pv = v._pages?.[v.currentPageNumber - 1];
  const ref = anchoRef(t);
  let nuevo = v.currentScale;
  if (pv && ref && prefs.anchoIgual !== false) {
    const wc = pv.viewport.width / pv.scale;
    nuevo = modo === "ancho" ? nuevo * wc / ref : nuevo / Math.min(1, ref / wc);
  }
  if (tope) nuevo = Math.min(nuevo, 1.25);  // pantallas anchas: no tan grande
  if (Math.abs(nuevo - v.currentScale) > 1e-3) v.currentScale = nuevo;
  t.ajuste = modo; t.ajusteTope = tope;
}

const LADO_MAX = 12000;
function escalaMax(t) {
  let mayor = 0;
  for (const pv of t.viewer._pages || []) {
    const vp = pv.viewport;
    if (vp) mayor = Math.max(mayor, Math.max(vp.width, vp.height) / vp.scale);
    if (mayor && pv.id > 3) break;
  }
  return Math.max(1, Math.min(10, LADO_MAX / ((mayor || 842) * (96 / 72))));
}
const ESCALA_MIN = 0.25;
// zoom a una escala dejando quieto el punto de la pantalla (x, y): se mide en que lugar de la hoja esta
// y despues de cambiar la escala se mueve la vista para que ese mismo lugar vuelva a quedar bajo el dedo
function anclaEn(t, x, y) {
  const p = paginaEnPunto(t, x, y);
  if (p) return { n: p.n, fx: p.fx, fy: p.fy };
  const pv = t.viewer.getPageView(t.viewer.currentPageNumber - 1);
  if (!pv) return null;
  const r = pv.div.getBoundingClientRect();
  return { n: pv.id, fx: (x - r.left) / r.width, fy: (y - r.top) / r.height };
}
function zoomEn(t, escala, x, y, ancla = anclaEn(t, x, y)) {
  const v = t.viewer;
  escala = Math.min(escalaMax(t), Math.max(ESCALA_MIN, escala));
  if (Math.abs(escala - v.currentScale) < 0.001) return;
  t.ajuste = null;
  v.currentScale = escala;
  const pv = ancla && v.getPageView(ancla.n - 1);
  if (!pv) return;
  const r = pv.div.getBoundingClientRect();
  t.cont.scrollLeft += r.left + ancla.fx * r.width - x;
  t.cont.scrollTop += r.top + ancla.fy * r.height - y;
}

function armarGestos(t) {
  const c = t.cont;
  const hoja = c.firstElementChild; // .pdfViewer
  let pinza = null, toque = null, previo = null, ultTipo = "touch";
  let arrastre = null, inercia = 0;
  const dist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  const centro = (a, b) => [(a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2];
  // el desplazamiento lo hace PdFOL (no el del sistema, que es muy brusco): suave y con una inercia corta
  const VEL_MAX = 2.6;   // px por ms
  const FRENO = 330;     // ms (cuanto dura el deslizamiento)
  function pararInercia() { if (inercia) { cancelAnimationFrame(inercia); inercia = 0; return true; } return false; }
  function lanzar(vx, vy) {
    let t0 = performance.now();
    const paso = (ahora) => {
      const dt = Math.min(48, ahora - t0); t0 = ahora;
      const f = Math.exp(-dt / FRENO);
      c.scrollLeft -= vx * dt; c.scrollTop -= vy * dt;
      vx *= f; vy *= f;
      inercia = Math.hypot(vx, vy) > 0.02 ? requestAnimationFrame(paso) : 0;
    };
    inercia = requestAnimationFrame(paso);
  }
  const propio = (e) => c.classList.contains("dibujando") ||
    e.target.closest?.(".sel-tirador, .firma-en-pag, .selectedEditor, .barra-sel, textarea, [contenteditable=true]");
  c.addEventListener("pointerdown", (e) => { ultTipo = e.pointerType; }, { passive: true });
  c.addEventListener("touchstart", (e) => {
    const frenada = pararInercia(); // un toque mientras la hoja se desliza solo la frena: no cuenta como toque
    if (e.touches.length === 2) {
      const [a, b] = e.touches;
      arrastre = null; toque = previo = null;
      // v1.9.5: mientras dura el pellizco la hoja no se desliza (ni sigue con inercia): asi el zoom no se mezcla
      // con un movimiento y queda donde estan los dedos
      if (!pinza) { c.style.overflow = "hidden"; }
      const c0 = centro(a, b), hr = hoja.getBoundingClientRect();
      pinza = { d0: dist(a, b), esc0: t.viewer.currentScale, c0, cen: c0, s: 1, activa: false,
        ancla: anclaEn(t, c0[0], c0[1]), org: [c0[0] - hr.left, c0[1] - hr.top] };
      if (e.cancelable) e.preventDefault();
    } else if (e.touches.length === 1) {
      const p = e.touches[0];
      toque = { t: Date.now(), x: p.clientX, y: p.clientY, movio: frenada };
      // v1.9.1: en iPhone el deslizar (con su inercia) lo hace iOS, que es mas fluido que hacerlo desde aca
      arrastre = propio(e) || IOS ? null : { x: p.clientX, y: p.clientY, activo: false, muestras: [[performance.now(), p.clientX, p.clientY]] };
    } else {
      toque = previo = null; arrastre = null;
    }
  }, { passive: false });
  c.addEventListener("touchmove", (e) => {
    if (e.touches.length === 1 && toque) {
      const p = e.touches[0];
      if (Math.hypot(p.clientX - toque.x, p.clientY - toque.y) > 10) toque.movio = true;
    }
    if (e.touches.length === 1 && arrastre && !pinza) {
      const p = e.touches[0];
      if (!arrastre.activo && Math.hypot(p.clientX - arrastre.x, p.clientY - arrastre.y) < 6) return;
      if (!arrastre.activo) {  // v1.5.3: si arranca derecho (vertical u horizontal), sigue en ese eje
        const ax = Math.abs(p.clientX - arrastre.x), ay = Math.abs(p.clientY - arrastre.y);
        arrastre.eje = ay > ax * 1.8 ? "y" : ax > ay * 1.8 ? "x" : null;
      }
      arrastre.activo = true;
      e.preventDefault();
      if (arrastre.eje !== "y") c.scrollLeft -= p.clientX - arrastre.x;
      if (arrastre.eje !== "x") c.scrollTop -= p.clientY - arrastre.y;
      arrastre.x = p.clientX; arrastre.y = p.clientY;
      const m = arrastre.muestras; m.push([performance.now(), p.clientX, p.clientY]);
      if (m.length > 6) m.shift();
      return;
    }
    if (!pinza || e.touches.length !== 2) return;
    e.preventDefault();
    // mientras dura el pellizco la hoja solo se agranda en pantalla (sin redibujar): no salta ni se pone en blanco
    const [a, b] = e.touches;
    pinza.cen = centro(a, b);
    let s = dist(a, b) / pinza.d0;
    if (!pinza.activa && Math.abs(s - 1) < 0.05) s = 1; else pinza.activa = true;
    s = Math.min(escalaMax(t) / pinza.esc0, Math.max(ESCALA_MIN / pinza.esc0, s));
    pinza.s = s;
    hoja.style.transformOrigin = `${pinza.org[0]}px ${pinza.org[1]}px`;
    hoja.style.transform = `translate(${pinza.cen[0] - pinza.c0[0]}px, ${pinza.cen[1] - pinza.c0[1]}px) scale(${s})`;
    sel?.t === t && capaSel(t).replaceChildren();
  }, { passive: false });
  function terminarPinza() {
    const pz = pinza; pinza = null;
    hoja.style.transform = ""; hoja.style.transformOrigin = "";
    c.style.overflow = "";
    if (!pz) return;
    if (pz.s !== 1) zoomEn(t, pz.esc0 * pz.s, pz.cen[0], pz.cen[1], pz.ancla);
    else { c.scrollLeft -= pz.cen[0] - pz.c0[0]; c.scrollTop -= pz.cen[1] - pz.c0[1]; }
    if (sel?.t === t) requestAnimationFrame(dibujarSel);
  }
  c.addEventListener("touchend", (e) => {
    if (pinza && e.touches.length < 2) { terminarPinza(); arrastre = null; toque = null; return; }
    if (arrastre && !e.touches.length) {
      if (arrastre.activo) {
        const m = arrastre.muestras, ahora = performance.now();
        const ult = m[m.length - 1], pri = m.find((x) => ahora - x[0] < 90) || ult;
        const dt = ult[0] - pri[0];
        if (dt > 0 && ahora - ult[0] < 60) {
          let vx = (ult[1] - pri[1]) / dt, vy = (ult[2] - pri[2]) / dt;
          if (arrastre.eje === "y") vx = 0;
          if (arrastre.eje === "x") vy = 0;
          const v = Math.hypot(vx, vy);
          if (v > VEL_MAX) { vx *= VEL_MAX / v; vy *= VEL_MAX / v; }
          if (v > 0.15) lanzar(vx, vy);
        }
      }
      arrastre = null;
    }
    if (!toque || e.touches.length) { if (e.touches.length) toque = null; return; }
    const ahora = Date.now();
    const esToque = !toque.movio && ahora - toque.t < 260;
    if (esToque && modo === "ver" && previo && ahora - previo.t < 320 && Math.hypot(toque.x - previo.x, toque.y - previo.y) < 30) {
      e.preventDefault();
      dobleToque(t, toque.x, toque.y);
      previo = null;
    } else {
      previo = esToque ? { t: ahora, x: toque.x, y: toque.y } : null;
    }
    toque = null;
  }, { passive: false });
  c.addEventListener("touchcancel", () => { terminarPinza(); toque = previo = null; arrastre = null; });
  // con mouse (tablet con teclado o navegador): Ctrl + rueda y doble clic
  c.addEventListener("wheel", (e) => {
    pararInercia();
    if (!e.ctrlKey) return;
    e.preventDefault();
    zoomEn(t, t.viewer.currentScale * (e.deltaY < 0 ? 1.1 : 1 / 1.1), e.clientX, e.clientY);
  }, { passive: false });
  c.addEventListener("dblclick", (e) => {
    if (ultTipo === "mouse" && modo === "ver" && !e.target.closest(".textLayer span")) dobleToque(t, e.clientX, e.clientY);
  });
}
function dobleToque(t, x, y) {
  const v = t.viewer;
  const pv = v.getPageView(v.currentPageNumber - 1);
  const anchoPag = anchoRef(t) || (pv ? pv.viewport.width / pv.scale : 600);
  const ajuste = (t.cont.clientWidth - 16) / anchoPag;
  if (v.currentScale < ajuste * 1.6) zoomEn(t, ajuste * 2.2, x, y);
  else aplicarAjuste(t, "ancho");
}

// ---------------------------------------------------------------- miniaturas
// v1.7: miniaturas guardadas (en la memoria de la app): no se vuelven a dibujar al cambiar de pestaña ni al volver
// a abrir el documento; solo si el archivo cambio (la clave lleva la huella y el tamaño del archivo)
let promDbMinis = null;
function dbMinis() {
  promDbMinis ||= new Promise((res) => {
    try {
      const r = indexedDB.open("pdfol_minis", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("minis");
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(null);
    } catch (e) { res(null); }
  });
  return promDbMinis;
}
async function miniGuardada(k) {
  const db = await dbMinis();
  if (!db) return null;
  return new Promise((res) => {
    try { const q = db.transaction("minis").objectStore("minis").get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }
    catch (e) { res(null); }
  });
}
async function guardarMini(k, blob) {
  const db = await dbMinis();
  if (!db || !blob) return;
  try {
    const tx = db.transaction("minis", "readwrite"), st = tx.objectStore("minis");
    st.put(blob, k);
    if (Math.random() < 0.02) { // de vez en cuando: que no pase de ~3000 miniaturas
      const c = st.count();
      c.onsuccess = () => { if (c.result > 3000) st.clear(); };
    }
  } catch (e) { /* nada */ }
}
async function claveMinis(t) {
  if (!t.claveMinis) {
    let largo = 0;
    try { largo = (await t.pdf.getDownloadInfo()).length; } catch (e) { /* nada */ }
    t.claveMinis = `${t.pdf.fingerprints?.join("-")}|${t.pdf.numPages}|${largo}`;
  }
  return t.claveMinis;
}
let obsMinis = null;
function alternarMinis() {
  const m = $("miniaturas");
  if (m.hidden) {
    m.hidden = false;
    if (!esAncho()) $("velo-minis").hidden = false;
    armarMinis();
  } else {
    m.hidden = true; $("velo-minis").hidden = true;
  }
  if (esAncho()) { prefs.minis = !m.hidden; guardarPrefs(); }
  dibujarAcciones();
}
$("velo-minis").onclick = alternarMinis;
function armarMinis() {
  const t = tabAct();
  const c = $("minis");
  if (!t || !t.pdf) { c.innerHTML = ""; return; }
  if (c.dataset.tab === String(t.id)) { marcarMiniAct(true); return; }
  c.dataset.tab = String(t.id);
  c.innerHTML = "";
  obsMinis?.disconnect();
  obsMinis = new IntersectionObserver((ents) => {
    for (const en of ents) if (en.isIntersecting) { dibujarMini(t, en.target); obsMinis.unobserve(en.target); }
  }, { root: $("miniaturas"), rootMargin: "300px" });
  const pv = t.viewer.getPageView(0);
  const prop = pv ? pv.viewport.height / pv.viewport.width : 1.414;
  for (let i = 1; i <= t.pdf.numPages; i++) {
    const d = document.createElement("button");
    d.className = "mini";
    d.dataset.n = i;
    const w = 96, h = Math.round(w * prop);
    d.innerHTML = `<div class="hoja" style="width:${w}px;height:${h}px"></div><span>${i}</span>`;
    d.onclick = () => {
      if (d.largo) { d.largo = false; return; }
      t.viewer.currentPageNumber = i;
      if (!esAncho()) alternarMinis();
    };
    let tLargo = 0; // v1.7: mantener apretada una miniatura: marcar la pagina
    d.addEventListener("pointerdown", () => { tLargo = setTimeout(() => { d.largo = true; dialogoMarcar(t, i); }, 550); });
    for (const ev of ["pointerup", "pointerleave", "pointercancel"]) d.addEventListener(ev, () => clearTimeout(tLargo));
    d.oncontextmenu = (e) => e.preventDefault();
    c.append(d);
    obsMinis.observe(d);
  }
  marcarMiniAct(true);
  dibujarMarcas(t);
}
async function dibujarMini(t, el) {
  try {
    const n = +el.dataset.n;
    t.minisMem ||= new Map();
    let url = t.minisMem.get(n);
    const k = (await claveMinis(t)) + "|" + n;
    if (!url) { const bl = await miniGuardada(k); if (bl) { url = URL.createObjectURL(bl); t.minisMem.set(n, url); } }
    if (url) { // v1.7: ya estaba hecha
      const img = new Image();
      img.alt = ""; img.style.cssText = "width:100%;height:100%;display:block";
      img.onload = () => { const hoja = el.querySelector(".hoja"); hoja.style.height = Math.round(96 * img.naturalHeight / img.naturalWidth) + "px"; };
      img.src = url;
      el.querySelector(".hoja").append(img);
      return;
    }
    const pag = await t.pdf.getPage(+el.dataset.n);
    const vp1 = pag.getViewport({ scale: 1 });
    const esc = (110 * Math.min(2, window.devicePixelRatio || 1)) / vp1.width;
    const vp = pag.getViewport({ scale: esc });
    const hoja = el.querySelector(".hoja");
    hoja.style.height = Math.round(96 * vp.height / vp.width) + "px";
    if (t.nativo) {
      const img = new Image();
      img.alt = "";
      img.style.cssText = "width:100%;height:100%;display:block";
      img.src = urlNativa(t, +el.dataset.n, Math.round(vp.width));
      hoja.append(img);
      return;
    }
    const cv = document.createElement("canvas");
    cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
    await renderPropio(pag, { canvas: cv, canvasContext: cv.getContext("2d"), viewport: vp }).promise;
    hoja.append(cv);
    cv.toBlob((bl) => { if (bl) { t.minisMem.set(n, URL.createObjectURL(bl)); guardarMini(k, bl); } }, "image/webp", 0.8);
  } catch (e) { /* pagina dañada: queda en blanco */ }
}
function marcarMiniAct(desplazar) {
  const t = tabAct();
  if (!t || $("miniaturas").hidden) return;
  const n = t.viewer.currentPageNumber;
  for (const m of $("minis").children) m.classList.toggle("act", +m.dataset.n === n);
  const a = $("minis").querySelector(".mini.act");
  if (a && desplazar !== false) a.scrollIntoView({ block: "nearest" });
}

// ---------------------------------------------------------------- busqueda
function alternarBusqueda() {
  const b = $("busqueda");
  if (b.hidden) {
    b.hidden = false;
    $("q").focus(); $("q").select();
    if ($("q").value) buscar("");
  } else cerrarBusqueda();
  dibujarAcciones();
}
function cerrarBusqueda() {
  $("busqueda").hidden = true;
  $("q").blur();
  for (const t of pest) t.eventBus.dispatch("findbarclose", { source: window });
  $("q-cuenta").textContent = "";
  dibujarAcciones();
}
// v1.7: buscar como en PdFOL de Windows: sin importar tildes, mayusculas, espacios ni signos (coma, punto, guion).
// PdFOL lee el texto de todas las hojas, encuentra las coincidencias «normalizadas» y le pasa a pdf.js las frases
// tal como estan escritas en el PDF (pdf.js busca cualquiera de ellas). Se marca solo el resultado actual.
const SIGNOS = /[\s.,;:'"`´“”‘’«»\-–—_()[\]{}\/\\|!¡?¿*#]/u;
function normalizarConMapa(txt) {
  let n = "";
  const mapa = [];
  for (let i = 0; i < txt.length; i++) {
    const ch = txt[i];
    if (SIGNOS.test(ch)) continue;
    const b = ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    for (const c of b) { n += c; mapa.push(i); }
  }
  return [n, mapa];
}
async function textosDe(t) {
  if (t.textosBusq) return t.textosBusq;
  if (!t.promTextos) {
    t.promTextos = (async () => {
      const res = [];
      for (let i = 1; i <= t.pdf.numPages; i++) {
        try {
          const tc = await (await t.pdf.getPage(i)).getTextContent();
          const txt = tc.items.map((it) => (it.str || "") + (it.hasEOL ? " " : "")).join("");
          const [n, mapa] = normalizarConMapa(txt);
          res.push({ txt, n, mapa });
        } catch (e) { res.push({ txt: "", n: "", mapa: [] }); }
      }
      t.textosBusq = res;
      return res;
    })();
  }
  return t.promTextos;
}
async function frasesDe(t, q) {
  const [nq] = normalizarConMapa(q);
  if (!nq) return [];
  const frases = new Set();
  for (const p of await textosDe(t)) {
    let k = p.n.indexOf(nq);
    while (k >= 0 && frases.size < 60) {
      const a = p.mapa[k], b = p.mapa[k + nq.length - 1];
      const f = p.txt.slice(a, b + 1).replace(/\s+/g, " ").trim();
      if (f) frases.add(f);
      k = p.n.indexOf(nq, k + 1);
    }
  }
  return [...frases];
}
async function buscar(tipo, previo = false) {
  const t = tabAct();
  if (!t) return;
  const q = $("q").value;
  if (!q.trim()) { t.eventBus.dispatch("findbarclose", { source: window }); $("q-cuenta").textContent = ""; return; }
  let consulta = q;
  if (tipo !== "again") {
    const pedido = (t.pedidoBusq = (t.pedidoBusq || 0) + 1);
    if (!t.textosBusq) $("q-cuenta").textContent = "…";
    const frases = await frasesDe(t, q);
    if (pedido !== t.pedidoBusq) return; // ya se escribio otra cosa
    if (!frases.length) {
      t.eventBus.dispatch("findbarclose", { source: window });
      $("q-cuenta").textContent = "Sin resultados";
      t.frasesBusq = null;
      return;
    }
    t.frasesBusq = frases;
  }
  if (t.frasesBusq?.length) consulta = t.frasesBusq.length === 1 ? t.frasesBusq[0] : t.frasesBusq;
  t.eventBus.dispatch("find", {
    source: window, type: tipo, query: consulta, caseSensitive: false, entireWord: false,
    highlightAll: false, findPrevious: previo, matchDiacritics: false,
  });
}
let tBusq = 0;
$("q").addEventListener("input", () => { clearTimeout(tBusq); tBusq = setTimeout(() => buscar(""), 280); });
$("q").addEventListener("keydown", (e) => {
  if (e.key === "Enter") { e.preventDefault(); buscar("again", e.shiftKey); $("q").blur(); }
  if (e.key === "Escape") cerrarBusqueda();
});
$("q-sig").onclick = () => buscar("again", false);
$("q-ant").onclick = () => buscar("again", true);
$("q-cerrar").onclick = cerrarBusqueda;
function cuentaBusqueda(t, mc, estado) {
  if (t !== tabAct()) return;
  if (!t.frasesBusq) return; // v1.7: sin resultados (no lo pisa un aviso atrasado del visor)
  if (estado === 1) { $("q-cuenta").textContent = "Sin resultados"; return; }
  if (mc && mc.total) $("q-cuenta").textContent = `${mc.current || 0} de ${mc.total}`;
  else if (estado === 3) $("q-cuenta").textContent = "…";
}

// ---------------------------------------------------------------- marcar (resaltar texto, marcador libre, lapiz)
function entrarMarcar() {
  if (!tabAct()) return;
  vistaDerecha(tabAct());
  if (modo === "firma") salirDeModo();
  modo = "marcar";
  $("herr-marcar").hidden = false;
  ponerTipoMarca(marcarTipo);
  dibujarAcciones();
}
function salirDeModo() {
  const t = tabAct();
  if (modo === "marcar" && t) {
    try { t.viewer.annotationEditorMode = { mode: pdfjsLib.AnnotationEditorType.NONE }; } catch (e) { /* nada */ }
    t.cont.classList.remove("dibujando", "libre", "cambiando");
  }
  if (modo === "firma" && t) editarFirma(t, null);
  modo = "ver";
  $("herr-marcar").hidden = true; $("herr-firma").hidden = true;
  $("btn-res-sel")?.remove();
  dibujarAcciones();
}
function ponerTipoMarca(tipo) {
  const t = tabAct();
  if (!t) return;
  marcarTipo = tipo;
  for (const b of $("seg-marcar").children) b.classList.toggle("sel", b.dataset.m === tipo);
  const T = pdfjsLib.AnnotationEditorType, P = pdfjsLib.AnnotationEditorParamsType;
  const modoPdf = tipo === "lapiz" ? T.NONE : tipo === "libre" ? T.HIGHLIGHT : tipo === "escribir" ? T.FREETEXT : T.NONE;
  t.cont.classList.toggle("cambiando", tipo === "cambiar");
  try { t.viewer.annotationEditorMode = { mode: modoPdf }; } catch (e) { /* nada */ }
  t.cont.classList.toggle("dibujando", tipo === "lapiz" || tipo === "libre");
  t.cont.classList.toggle("libre", tipo === "libre");
  $("ayuda-marcar").textContent = tipo === "texto"
    ? "Mantené apretado sobre el texto, ajustá la selección y tocá «Resaltar»."
    : tipo === "libre" ? "Pasá el dedo sobre la hoja para marcar. Con dos dedos movés la hoja."
    : tipo === "escribir" ? "Tocá la hoja donde querés escribir. Tocá el texto para moverlo o cambiarlo."
    : tipo === "cambiar" ? "Tocá un texto del PDF para cambiarlo (el párrafo entero o solo la línea)."
      : "Dibujá con el dedo. Con dos dedos movés y hacés zoom.";
  dibujarColores();
  if (tipo !== "lapiz") elegirDibujo(t, null);
  if (tipo === "cambiar") { estadoBotonesCambio(t); cargarEditor().catch(() => {}); } else aplicarParams();
  if (tipo === "lapiz") estadoBotonesDibujo(t);
}
for (const b of $("seg-marcar").children) b.onclick = () => ponerTipoMarca(b.dataset.m);
function dibujarColores() {
  const lapiz = marcarTipo === "lapiz";
  $("lapiz-opc").hidden = !lapiz;
  $("fila-res").hidden = lapiz || marcarTipo === "cambiar";
  if (lapiz) {
    if (!$("lapiz-opc").firstChild) {
      $("lapiz-opc").innerHTML = htmlPlumas("pl");
      armarPlumas($("lapiz-opc"), "pl", prefs.plumaLapiz, () => { guardarPrefs(); aplicarParams(); });
    }
    return;
  }
  const c = $("colores");
  c.innerHTML = "";
  const escribir = marcarTipo === "escribir";
  (escribir ? COLORES_TINTA.slice(0, 9) : COLORES_RES).forEach(([n, col], i) => {
    const b = document.createElement("button");
    b.className = "color" + (i === (escribir ? prefs.colorTexto : prefs.colorRes) ? " sel" : "");
    b.style.background = col;
    b.setAttribute("aria-label", n);
    b.onclick = () => { if (escribir) prefs.colorTexto = i; else prefs.colorRes = i; guardarPrefs(); dibujarColores(); aplicarParams(); };
    c.append(b);
  });
  const g = $("grosor");
  g.parentElement.hidden = marcarTipo === "texto";
  g.parentElement.querySelector("span").textContent = escribir ? "Tamaño" : "Grosor";
  if (escribir) { g.min = 8; g.max = 48; g.value = prefs.tamTexto; } else { g.min = 4; g.max = 24; g.value = prefs.grosor; }
}
$("grosor").oninput = () => {
  if (marcarTipo === "escribir") prefs.tamTexto = +$("grosor").value; else prefs.grosor = +$("grosor").value;
  guardarPrefs(); aplicarParams();
};
function aplicarParams() {
  const t = tabAct();
  if (!t) return;
  const P = pdfjsLib.AnnotationEditorParamsType;
  const disp = (type, value) => t.eventBus.dispatch("switchannotationeditorparams", { source: window, type, value });
  // se aplica cuando el editor ya existe (despues de cambiar de modo)
  setTimeout(() => {
    if (marcarTipo === "lapiz") {
      const pl = prefs.plumaLapiz;
      disp(P.INK_COLOR, COLORES_TINTA[pl.color]?.[1] || "#1E2730");
      disp(P.INK_THICKNESS, pl.grosor);
      disp(P.INK_OPACITY, pl.op / 100);
    } else if (marcarTipo === "escribir") {
      disp(P.FREETEXT_COLOR, COLORES_TINTA[prefs.colorTexto]?.[1] || "#1E2730");
      disp(P.FREETEXT_SIZE, prefs.tamTexto);
    } else {
      disp(P.HIGHLIGHT_COLOR, COLORES_RES[prefs.colorRes]?.[1] || "#FFE15C");
      disp(P.HIGHLIGHT_THICKNESS, prefs.grosor);
    }
  }, 60);
}
const accionEditor = (name) => tabAct()?.eventBus.dispatch("editingaction", { source: window, name });
$("m-deshacer").onclick = () => { if (marcarTipo === "cambiar") deshacerCambio(); else if (marcarTipo === "lapiz") deshacerDibujo(); else accionEditor("undo"); };
$("m-rehacer").onclick = () => { if (marcarTipo === "cambiar") rehacerCambio(); else if (marcarTipo === "lapiz") rehacerDibujo(); else accionEditor("redo"); };
$("m-borrar").onclick = () => { if (marcarTipo === "cambiar") quitarCambioSel(); else if (marcarTipo === "lapiz") borrarDibujo(); else accionEditor("delete"); };
$("m-listo").onclick = salirDeModo;

// ---------------------------------------------------------------- v1.8: lapiz propio
// Cada trazo es un dibujo aparte {id, pag, pts:[x,y,...] en puntos de la hoja (escala 1), color, grosor, op}.
// Se ven en una capa SVG por hoja y al guardar se estampan como las firmas. Al terminar un trazo, si se deja el
// dedo quieto medio segundo, se vuelve la forma perfecta (linea, flecha, circulo, ovalo, rectangulo, triangulo, rombo).
const QUIETO_MS = 500;
function svgNS(tag, attrs) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
}
function hojaDe(t, n) {
  const pv = t.viewer.getPageView(n - 1);
  if (!pv?.div) return null;
  const vp = pv.viewport, W = vp.width / vp.scale, H = vp.height / vp.scale;
  return { pv, d: pv.div, W, H };
}
function hojaEnPunto(t, x, y) {
  const cur = t.viewer.currentPageNumber, n = t.pdf?.numPages || 0;
  for (let i = Math.max(1, cur - 3); i <= Math.min(n, cur + 3); i++) {
    const h = hojaDe(t, i);
    if (!h) continue;
    const r = h.d.getBoundingClientRect();
    if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return { n: i, r, ...h };
  }
  return null;
}
function capaDibujo(t, n) {
  t.capasDib = t.capasDib || {};
  let c = t.capasDib[n];
  const h = hojaDe(t, n);
  if (!c || !c.isConnected) {
    c = svgNS("svg", { class: "lapiz-pag", preserveAspectRatio: "none" });
    t.cont.querySelector(".capa-firmas").append(c);
    t.capasDib[n] = c;
  }
  if (h) c.setAttribute("viewBox", `0 0 ${h.W} ${h.H}`); // (cambia si se gira la hoja)
  return c;
}
function caminoDibujo(dib) {
  return svgNS("path", { d: caminoSuave(dib.pts), fill: "none", stroke: dib.color, "stroke-opacity": dib.op,
    "stroke-width": dib.grosor, "stroke-linecap": "round", "stroke-linejoin": "round" });
}
function cajaDibujo(dib) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i < dib.pts.length; i += 2) {
    x0 = Math.min(x0, dib.pts[i]); x1 = Math.max(x1, dib.pts[i]);
    y0 = Math.min(y0, dib.pts[i + 1]); y1 = Math.max(y1, dib.pts[i + 1]);
  }
  const m = dib.grosor / 2;
  return [x0 - m, y0 - m, x1 + m, y1 + m];
}
function dibujarDibujos(t, solo) {
  const pags = solo ? [solo] : [...new Set([...t.dibujos.map((d) => d.pag), ...Object.keys(t.capasDib || {}).map(Number)])];
  for (const n of pags) {
    const h = hojaDe(t, n);
    if (!h) continue;
    const c = capaDibujo(t, n);
    c.replaceChildren();
    for (const dib of t.dibujos) if (dib.pag === n) c.append(caminoDibujo(dib));
    const sd = t.dibSel;
    if (sd && sd.pag === n) {
      const [x0, y0, x1, y1] = cajaDibujo(sd), k = h.W / (h.d.offsetWidth || h.W), m = 6 * k;
      c.append(svgNS("rect", { x: x0 - m, y: y0 - m, width: x1 - x0 + 2 * m, height: y1 - y0 + 2 * m, fill: "rgba(76,111,159,.07)",
        stroke: "#4C6F9F", "stroke-width": 1.5 * k, "stroke-dasharray": `${5 * k} ${4 * k}`, rx: 4 * k }));
    }
  }
  ubicarDibujos(t);
}
function ubicarDibujos(t) {
  if (!t.capasDib) return;
  for (const n in t.capasDib) {
    const c = t.capasDib[n], h = hojaDe(t, +n);
    if (!h) continue;
    c.setAttribute("viewBox", `0 0 ${h.W} ${h.H}`);
    Object.assign(c.style, { left: h.d.offsetLeft + "px", top: h.d.offsetTop + "px", width: h.d.offsetWidth + "px", height: h.d.offsetHeight + "px" });
  }
  // el boton de borrar va pegado arriba a la derecha del dibujo elegido
  let b = t.cont.querySelector(".dib-borrar");
  const sd = t.dibSel, h = sd && hojaDe(t, sd.pag);
  if (!sd || !h) { b?.remove(); return; }
  if (!b) {
    b = document.createElement("button");
    b.className = "dib-borrar";
    b.setAttribute("aria-label", "Borrar dibujo");
    b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>';
    b.addEventListener("pointerdown", (e) => e.stopPropagation());
    b.onclick = (e) => { e.stopPropagation(); borrarDibujo(); };
    t.cont.querySelector(".capa-firmas").append(b);
  }
  const [, y0, x1] = cajaDibujo(sd), s = h.d.offsetWidth / h.W;
  const left = Math.min(h.d.offsetLeft + x1 * s + 6, h.d.offsetLeft + h.d.offsetWidth - 40);
  Object.assign(b.style, { left: left + "px", top: Math.max(h.d.offsetTop + 2, h.d.offsetTop + y0 * s - 44) + "px" });
}
function estadoBotonesDibujo(t) {
  if (!t || marcarTipo !== "lapiz") return;
  $("m-deshacer").disabled = !t.histDib.length;
  $("m-rehacer").disabled = !t.rehDib.length;
  $("m-borrar").disabled = !t.dibSel;
}
function copiaDibujos(l) { return l.map((d) => ({ ...d, pts: d.pts.slice() })); }
function recordarDibujos(t) {
  t.histDib.push(copiaDibujos(t.dibujos));
  if (t.histDib.length > 80) t.histDib.shift();
  t.rehDib = [];
}
function dibujosCambiaron(t) {
  if (t.dibujos.length) marcarModificado(t, true);
  else if (!t.firmas.length && !t.dibujos.length && !t.cambios.length && !t.editado) marcarModificado(t, false);
  dibujarDibujos(t);
  estadoBotonesDibujo(t);
}
function elegirDibujo(t, dib) {
  if (!t || t.dibSel === dib) return;
  t.dibSel = dib;
  dibujarDibujos(t);
  estadoBotonesDibujo(t);
}
function deshacerDibujo() {
  const t = tabAct();
  if (!t?.histDib.length) return;
  t.rehDib.push(copiaDibujos(t.dibujos));
  t.dibujos = t.histDib.pop();
  t.dibSel = null;
  dibujosCambiaron(t);
}
function rehacerDibujo() {
  const t = tabAct();
  if (!t?.rehDib.length) return;
  t.histDib.push(copiaDibujos(t.dibujos));
  t.dibujos = t.rehDib.pop();
  t.dibSel = null;
  dibujosCambiaron(t);
}
function borrarDibujo() {
  const t = tabAct();
  if (!t?.dibSel) return;
  recordarDibujos(t);
  const id = t.dibSel.id;
  t.dibujos = t.dibujos.filter((d) => d.id !== id);
  t.dibSel = null;
  dibujosCambiaron(t);
}
// distancia de un punto al dibujo (para tocarlo y elegirlo)
function distADibujo(dib, x, y) {
  const p = dib.pts;
  let m = Infinity;
  if (p.length < 4) return Math.hypot(p[0] - x, p[1] - y);
  for (let i = 0; i < p.length - 2; i += 2) {
    const ax = p[i], ay = p[i + 1], bx = p[i + 2], by = p[i + 3], dx = bx - ax, dy = by - ay;
    const l2 = dx * dx + dy * dy, u = l2 ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l2)) : 0;
    m = Math.min(m, Math.hypot(ax + u * dx - x, ay + u * dy - y));
  }
  return m;
}
// ---- reconocer formas
function rdp(P, eps) {
  if (P.length < 3) return P.slice();
  const a = P[0], b = P[P.length - 1];
  let im = 0, dm = 0;
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  for (let i = 1; i < P.length - 1; i++) {
    const d = L ? Math.abs((b[0] - a[0]) * (a[1] - P[i][1]) - (a[0] - P[i][0]) * (b[1] - a[1])) / L : Math.hypot(P[i][0] - a[0], P[i][1] - a[1]);
    if (d > dm) { dm = d; im = i; }
  }
  if (dm <= eps) return [a, b];
  return [...rdp(P.slice(0, im + 1), eps).slice(0, -1), ...rdp(P.slice(im), eps)];
}
function poligono(esq) { // cerrado, con la esquina repetida (asi el trazo suave no la redondea)
  const lista = [...esq, esq[0]], out = [];
  lista.forEach((q, i) => {
    out.push(+q[0].toFixed(2), +q[1].toFixed(2));
    if (i > 0 && i < lista.length - 1) out.push(+q[0].toFixed(2), +q[1].toFixed(2));
  });
  return out;
}
function elipse(cx, cy, rx, ry) {
  const out = [];
  for (let i = 0; i <= 72; i++) { const a = -Math.PI / 2 + i / 72 * 2 * Math.PI; out.push(+(cx + rx * Math.cos(a)).toFixed(2), +(cy + ry * Math.sin(a)).toFixed(2)); }
  return out;
}
function reconocerForma(pts) {
  const P = [];
  for (let i = 0; i < pts.length; i += 2) P.push([pts[i], pts[i + 1]]);
  if (P.length < 3) return null;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, largo = 0;
  P.forEach((q, i) => {
    x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]);
    if (i) largo += Math.hypot(q[0] - P[i - 1][0], q[1] - P[i - 1][1]);
  });
  const bw = x1 - x0, bh = y1 - y0, diag = Math.hypot(bw, bh);
  if (diag < 6) return null;
  const A = P[0], Z = P[P.length - 1], ext = Math.hypot(Z[0] - A[0], Z[1] - A[1]);
  if (ext / largo > 0.9) { // linea; casi horizontal o vertical: derecha
    let zx = Z[0], zy = Z[1];
    const ang = Math.abs(Math.atan2(zy - A[1], zx - A[0]) * 180 / Math.PI);
    if (ang < 6 || ang > 174) zy = A[1];
    else if (Math.abs(ang - 90) < 6) zx = A[0];
    return { forma: "línea", pts: [A[0], A[1], zx, zy] };
  }
  if (ext > 0.3 * diag) { // abierto: flecha (una linea y la punta dibujada al final)
    const s = rdp(P, 0.06 * diag);
    if (s.length >= 4 && s.length <= 5) {
      const pun = s[1];
      const tallo = Math.hypot(pun[0] - A[0], pun[1] - A[1]);
      if (tallo > 0.5 * largo) {
        const ang = Math.atan2(pun[1] - A[1], pun[0] - A[0]), lp = Math.max(6, tallo * 0.2);
        const ala = (d) => [pun[0] - lp * Math.cos(ang + d), pun[1] - lp * Math.sin(ang + d)];
        const a1 = ala(0.5), a2 = ala(-0.5);
        return { forma: "flecha", pts: [A[0], A[1], pun[0], pun[1], pun[0], pun[1], a1[0], a1[1], a1[0], a1[1],
          pun[0], pun[1], pun[0], pun[1], a2[0], a2[1]].map((v) => +v.toFixed(2)) };
      }
    }
    return null;
  }
  // cerrado: segun las esquinas y cuanto llena su caja
  let area = 0;
  for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; area += a[0] * b[1] - b[0] * a[1]; }
  const ar = Math.abs(area) / 2 / Math.max(1, bw * bh);
  let s = rdp(P, 0.09 * diag);
  if (s.length > 2 && Math.hypot(s[0][0] - s[s.length - 1][0], s[0][1] - s[s.length - 1][1]) < 0.3 * diag) s = s.slice(0, -1);
  const k = s.length;
  const rect = { forma: "rectángulo", pts: poligono([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) };
  if (k === 3 && ar < 0.7) return { forma: "triángulo", pts: poligono(s) };
  if (k === 4 && ar > 0.8) return rect;
  if (k >= 4 && ar < 0.66) {
    // rombo: sus 4 puntas caen cerca de la mitad de cada lado de la caja
    const arr = P.reduce((m, q) => (q[1] < m[1] ? q : m)), aba = P.reduce((m, q) => (q[1] > m[1] ? q : m));
    const izq = P.reduce((m, q) => (q[0] < m[0] ? q : m)), der = P.reduce((m, q) => (q[0] > m[0] ? q : m));
    const med = (v, a0, l) => l > 0 && (v - a0) / l > 0.25 && (v - a0) / l < 0.75;
    if (med(arr[0], x0, bw) && med(aba[0], x0, bw) && med(izq[1], y0, bh) && med(der[1], y0, bh)) return { forma: "rombo", pts: poligono([arr, der, aba, izq]) };
    let s3 = rdp(P, 0.16 * diag);
    if (s3.length > 2 && Math.hypot(s3[0][0] - s3[s3.length - 1][0], s3[0][1] - s3[s3.length - 1][1]) < 0.3 * diag) s3 = s3.slice(0, -1);
    if (s3.length === 3) return { forma: "triángulo", pts: poligono(s3) };
  }
  if (ar > 0.88) return rect;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, asp = bw / Math.max(1, bh);
  if (asp > 0.8 && asp < 1.25) { const r = (bw + bh) / 4; return { forma: "círculo", pts: elipse(cx, cy, r, r) }; }
  return { forma: "óvalo", pts: elipse(cx, cy, bw / 2, bh / 2) };
}
// ---- dibujar con el dedo
function armarLapiz(t) {
  const c = t.cont;
  let tr = null, mover = null;
  const dedos = new Set();
  const activo = () => modo === "marcar" && marcarTipo === "lapiz" && t === tabAct();
  const enHoja = (h, e) => [(e.clientX - h.r.left) / h.r.width * h.W, (e.clientY - h.r.top) / h.r.height * h.H];
  const cancelar = () => {
    if (tr) { clearTimeout(tr.quieto); tr.el?.remove(); }
    tr = null;
    if (mover?.movio) { deshacerDibujo(); t.rehDib.pop(); }
    mover = null;
  };
  c.addEventListener("pointerdown", (e) => {
    if (!activo()) return;
    if (e.target.closest?.(".dib-borrar")) return;
    dedos.add(e.pointerId);
    if (dedos.size > 1) { cancelar(); return; } // dos dedos: mover y hacer zoom
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const h = hojaEnPunto(t, e.clientX, e.clientY);
    if (!h) return;
    const [x, y] = enHoja(h, e);
    const sd = t.dibSel;
    if (sd && sd.pag === h.n) { // sobre el dibujo elegido: se arrastra
      const [a, b, cc, d] = cajaDibujo(sd), m = 14 * h.W / h.r.width;
      if (x > a - m && x < cc + m && y > b - m && y < d + m) {
        mover = { dib: sd, x, y, h, movio: false };
        return;
      }
    }
    const pl = prefs.plumaLapiz;
    tr = { h, pts: [+x.toFixed(2), +y.toFixed(2)], sx: e.clientX, sy: e.clientY, t0: Date.now(), lejos: false, forma: null,
      color: COLORES_TINTA[pl.color]?.[1] || "#1E2730", grosor: pl.grosor, op: pl.op / 100, qx: e.clientX, qy: e.clientY };
    tr.el = caminoDibujo(tr);
    capaDibujo(t, h.n).append(tr.el);
    ubicarDibujos(t);
    tr.quieto = setTimeout(formaPerfecta, QUIETO_MS);
  }, true);
  function formaPerfecta() {
    if (!tr || !tr.lejos || tr.forma) return;
    const f = reconocerForma(tr.pts);
    if (!f) return;
    tr.forma = f.forma; tr.pts = f.pts;
    tr.el.setAttribute("d", caminoSuave(tr.pts));
    try { navigator.vibrate?.(20); } catch (er) { /* nada */ }
    aviso(`Forma: ${f.forma}`, 1200);
  }
  c.addEventListener("pointermove", (e) => {
    if (!activo() || dedos.size > 1) return;
    if (mover) {
      const [x, y] = enHoja(mover.h, e), dx = x - mover.x, dy = y - mover.y;
      if (!mover.movio && Math.hypot(dx, dy) * mover.h.r.width / mover.h.W < 4) return;
      if (!mover.movio) { recordarDibujos(t); mover.movio = true; }
      mover.dib.pts = mover.dib.pts.map((v, i) => +(v + (i % 2 ? dy : dx)).toFixed(2));
      mover.x = x; mover.y = y;
      dibujarDibujos(t, mover.dib.pag);
      return;
    }
    if (!tr || tr.forma) return;
    if (Math.hypot(e.clientX - tr.sx, e.clientY - tr.sy) > 6) tr.lejos = true;
    const [x, y] = enHoja(tr.h, e), n = tr.pts.length;
    if (Math.hypot(x - tr.pts[n - 2], y - tr.pts[n - 1]) * tr.h.r.width / tr.h.W < 1.2) return;
    tr.pts.push(+x.toFixed(2), +y.toFixed(2));
    tr.el.setAttribute("d", caminoSuave(tr.pts));
    if (Math.hypot(e.clientX - tr.qx, e.clientY - tr.qy) > 5) { // se movio: vuelve a esperar que quede quieto
      tr.qx = e.clientX; tr.qy = e.clientY;
      clearTimeout(tr.quieto);
      tr.quieto = setTimeout(formaPerfecta, QUIETO_MS);
    }
  }, true);
  const soltar = (e) => {
    dedos.delete(e.pointerId);
    if (!activo()) return;
    if (mover) {
      const mv = mover;
      mover = null;
      if (mv.movio) dibujosCambiaron(t);
      return;
    }
    if (!tr) return;
    clearTimeout(tr.quieto);
    const x = tr;
    tr = null;
    x.el.remove();
    if (!x.lejos) {
      if (Date.now() - x.t0 < 400) { // un toque: elige el dibujo que esta ahi (o ninguno)
        const tol = 16 * x.h.W / x.h.r.width;
        let mejor = null, dm = Infinity;
        for (const d of t.dibujos) if (d.pag === x.h.n) {
          const dd = distADibujo(d, x.pts[0], x.pts[1]) - d.grosor / 2;
          if (dd < dm) { dm = dd; mejor = d; }
        }
        elegirDibujo(t, dm < tol ? mejor : null);
      }
      return;
    }
    recordarDibujos(t);
    t.dibujos.push({ id: Date.now() + Math.random(), pag: x.h.n, pts: x.pts, color: x.color, grosor: x.grosor, op: x.op, forma: x.forma });
    t.dibSel = null;
    dibujosCambiaron(t);
  };
  c.addEventListener("pointerup", soltar, true);
  c.addEventListener("pointercancel", (e) => { dedos.delete(e.pointerId); if (activo()) cancelar(); }, true);
}
// para estampar: cada dibujo como una firma de trazo en su caja
function dibujosComoFirmas(t) {
  return t.dibujos.map((d) => {
    const h = hojaDe(t, d.pag);
    const W = h?.W || 612, H = h?.H || 792;
    let [x0, y0, x1, y1] = cajaDibujo(d);
    x1 = Math.max(x1, x0 + 1); y1 = Math.max(y1, y0 + 1);
    return { pag: d.pag, x: x0 / W, y: y0 / H, w: (x1 - x0) / W,
      f: { tipo: "trazo", w: x1 - x0, h: y1 - y0, color: d.color, grosor: d.grosor, op: d.op,
        trazos: [d.pts.map((v, i) => +(v - (i % 2 ? y0 : x0)).toFixed(2))] } };
  });
}


// ---------------------------------------------------------------- elegir texto (propio, suave en pantallas tactiles)
// Mantener apretado elige la palabra; despues se estira con los dos tiradores. Funciona igual con el texto del PDF
// y con el reconocido de una imagen (OCR). La seleccion del navegador no se usa: en el celular salta de lado a lado.
let sel = null; // {t, n, s, e, idx}
const indices = new WeakMap(); // capa de texto -> indice de letras

function indiceDePagina(t, n) {
  const pv = t.viewer.getPageView(n - 1);
  const capa = pv?.textLayer?.div;
  if (!capa) return null;
  const spans = [...capa.querySelectorAll("span")].filter((s) => s.firstChild?.nodeType === 3 && s.getAttribute("role") !== "img");
  const prev = indices.get(capa);
  if (prev && prev.cuantos === spans.length) return prev;
  const pr = pv.div.getBoundingClientRect();
  if (!pr.width) return null;
  const letras = [];
  const rg = document.createRange();
  for (const sp of spans) {
    const nodo = sp.firstChild, txt = nodo.textContent;
    for (let i = 0; i < txt.length; i++) {
      rg.setStart(nodo, i); rg.setEnd(nodo, i + 1);
      const r = rg.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      letras.push({ nodo, i, c: txt[i], x0: (r.left - pr.left) / pr.width, x1: (r.right - pr.left) / pr.width,
        y0: (r.top - pr.top) / pr.height, y1: (r.bottom - pr.top) / pr.height, sp });
    }
  }
  // renglones: letras seguidas a la misma altura
  const lineas = [];
  let cur = null;
  letras.forEach((l, k) => {
    const cy = (l.y0 + l.y1) / 2, h = l.y1 - l.y0;
    if (!cur || Math.abs(cy - cur.cy) > 0.55 * Math.max(h, cur.h) || (l.x0 < cur.x1 - 0.02 && l.sp !== letras[k - 1].sp)) {
      cur = { cy, h, y0: l.y0, y1: l.y1, x1: l.x1, desde: k, hasta: k };
      lineas.push(cur);
    } else {
      cur.hasta = k; cur.y0 = Math.min(cur.y0, l.y0); cur.y1 = Math.max(cur.y1, l.y1); cur.x1 = Math.max(cur.x1, l.x1);
    }
    l.linea = lineas.length - 1;
  });
  const idx = { cuantos: spans.length, letras, lineas };
  indices.set(capa, idx);
  return idx;
}

// pagina y punto (en fracciones de la pagina) debajo de un punto de la pantalla
function paginaEnPunto(t, x, y) {
  for (const pv of t.viewer._pages || []) {
    const r = pv.div.getBoundingClientRect();
    if (y >= r.top && y <= r.bottom && x >= r.left - 20 && x <= r.right + 20) return { n: pv.id, fx: (x - r.left) / r.width, fy: (y - r.top) / r.height, r };
  }
  return null;
}
// renglon mas cercano en vertical y, dentro de el, el borde entre letras mas cercano (0..letras.length)
function bordeCercano(idx, fx, fy) {
  let mejor = null, dmin = Infinity;
  idx.lineas.forEach((ln) => {
    const d = fy < ln.y0 ? ln.y0 - fy : fy > ln.y1 ? fy - ln.y1 : 0;
    if (d < dmin) { dmin = d; mejor = ln; }
  });
  if (!mejor) return null;
  let k = mejor.desde, dx = Infinity;
  for (let j = mejor.desde; j <= mejor.hasta; j++) {
    const l = idx.letras[j];
    const a = Math.abs(fx - l.x0);
    if (a < dx) { dx = a; k = j; }
    if (j === mejor.hasta && Math.abs(fx - l.x1) < dx) { dx = Math.abs(fx - l.x1); k = j + 1; }
  }
  return k;
}
function palabraEn(idx, fx, fy) {
  let k = -1, dmin = Infinity;
  idx.letras.forEach((l, j) => {
    const dx = fx < l.x0 ? l.x0 - fx : fx > l.x1 ? fx - l.x1 : 0, dy = fy < l.y0 ? l.y0 - fy : fy > l.y1 ? fy - l.y1 : 0;
    const d = dx * dx + dy * dy * 4;
    if (d < dmin) { dmin = d; k = j; }
  });
  if (k < 0 || dmin > 0.0016) return null;
  const L = idx.letras, esLetra = (j) => L[j] && L[j].linea === L[k].linea && /[\p{L}\p{N}@._\-/:%$#°ºª]/u.test(L[j].c);
  if (!esLetra(k)) return [k, k + 1];
  let s = k, e = k + 1;
  while (esLetra(s - 1)) s--;
  while (esLetra(e)) e++;
  return [s, e];
}

function textoDeSel() {
  if (!sel) return "";
  const L = sel.idx.letras;
  let out = "", linea = null;
  for (let j = sel.s; j < sel.e; j++) {
    const l = L[j];
    if (linea !== null && l.linea !== linea) out = out.replace(/ +$/, "") + "\n";
    else if (linea !== null && l.sp !== L[j - 1].sp && !/\s$/.test(out) && l.x0 - L[j - 1].x1 > 0.004) out += " ";
    out += l.c;
    linea = l.linea;
  }
  return out.replace(/[ \t]+\n/g, "\n").trim();
}

function capaSel(t) {
  let c = t.cont.querySelector(".capa-sel");
  if (!c) { c = document.createElement("div"); c.className = "capa-sel"; t.cont.append(c); }
  return c;
}
function dibujarSel(arrastrado = null) {
  for (const t of pest) if (!sel || sel.t !== t) t.cont.querySelector(".capa-sel")?.replaceChildren();
  if (!sel) { $("btn-res-sel")?.remove(); return; }
  const { t, n, s, e, idx } = sel;
  const pv = t.viewer.getPageView(n - 1);
  const d = pv.div, W = d.offsetWidth, H = d.offsetHeight, ox = d.offsetLeft, oy = d.offsetTop;
  const capa = capaSel(t);
  for (const ch of [...capa.children]) if (ch !== arrastrado) ch.remove();
  const porLinea = new Map();
  for (let j = s; j < e; j++) {
    const l = idx.letras[j];
    const r = porLinea.get(l.linea) || { x0: 1, x1: 0 };
    r.x0 = Math.min(r.x0, l.x0); r.x1 = Math.max(r.x1, l.x1);
    porLinea.set(l.linea, r);
  }
  for (const [ln, r] of porLinea) {
    const L = idx.lineas[ln];
    const div = document.createElement("div");
    div.className = "sel-rect";
    Object.assign(div.style, { left: ox + r.x0 * W + "px", top: oy + L.y0 * H + "px", width: (r.x1 - r.x0) * W + "px", height: (L.y1 - L.y0) * H + "px" });
    capa.append(div);
  }
  const a = idx.letras[s], b = idx.letras[e - 1];
  const la = idx.lineas[a.linea], lb = idx.lineas[b.linea];
  for (const [cual, x, y] of [["ini", a.x0, la.y1], ["fin", b.x1, lb.y1]]) {
    if (arrastrado && arrastrado.dataset.cual === cual) {
      Object.assign(arrastrado.style, { left: ox + x * W + "px", top: oy + y * H + "px" });
      arrastrado.className = "sel-tirador arrastrando " + cual;
      continue;
    }
    const h = document.createElement("div");
    h.className = "sel-tirador " + cual;
    h.dataset.cual = cual;
    Object.assign(h.style, { left: ox + x * W + "px", top: oy + y * H + "px" });
    capa.append(h);
    tirador(h);
  }
  mostrarBarraSel();
}
function tirador(h) {
  let ini = null;
  h.addEventListener("pointerdown", (ev) => {
    ev.preventDefault(); ev.stopPropagation();
    h.setPointerCapture(ev.pointerId);
    const r = h.getBoundingClientRect();
    ini = { dx: ev.clientX - (r.left + r.width / 2), dy: ev.clientY - r.top };
    h.classList.add("arrastrando");
  });
  h.addEventListener("pointermove", (ev) => {
    if (!ini || !sel) return;
    const { t, n, idx } = sel;
    const pv = t.viewer.getPageView(n - 1), pr = pv.div.getBoundingClientRect();
    const cr = t.cont.getBoundingClientRect();
    if (ev.clientY < cr.top + 48) t.cont.scrollTop -= 10; // cerca del borde: la hoja se mueve sola
    else if (ev.clientY > cr.bottom - 48) t.cont.scrollTop += 10;
    // el punto que se busca es la base del renglon, arriba del dedo
    const ln = idx.lineas[idx.letras[h.dataset.cual === "ini" ? sel.s : sel.e - 1].linea];
    const px = (ev.clientX - ini.dx - pr.left) / pr.width;
    const py = (ev.clientY - ini.dy - pr.top) / pr.height - (ln.y1 - ln.y0) / 2;
    const k = bordeCercano(idx, px, py);
    if (k === null) return;
    if (h.dataset.cual === "ini") {
      if (k < sel.e) sel.s = k; else { sel.s = sel.e - 1; sel.e = k; h.dataset.cual = "fin"; }
    } else if (k > sel.s) sel.e = k; else { sel.e = sel.s + 1; sel.s = k; h.dataset.cual = "ini"; }
    if (sel.e <= sel.s) sel.e = sel.s + 1;
    dibujarSel(h); // el tirador que se arrastra sigue siendo el mismo (no pierde el dedo)
  });
  const fin = () => { ini = null; h.classList.remove("arrastrando"); if (sel) dibujarSel(); };
  h.addEventListener("pointerup", fin);
  h.addEventListener("pointercancel", fin);
}
function limpiarSel() {
  if (!sel) return;
  sel = null;
  dibujarSel();
}

// mantener apretado sobre el texto: elige la palabra
function armarSeleccion(t) {
  const c = t.cont;
  let toque = null;
  c.addEventListener("contextmenu", (e) => e.preventDefault());
  c.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".sel-tirador, .firma-en-pag, .annotationEditorLayer .selectedEditor")) return;
    if (!e.isPrimary || (modo === "marcar" && marcarTipo !== "texto") || modo === "firma") return;
    const x = e.clientX, y = e.clientY;
    clearTimeout(toque?.timer);
    toque = { x, y, movio: false, timer: setTimeout(() => elegirPalabra(t, x, y), e.pointerType === "mouse" ? 600 : 450) };
  });
  c.addEventListener("pointermove", (e) => {
    if (toque && Math.hypot(e.clientX - toque.x, e.clientY - toque.y) > 10) { toque.movio = true; clearTimeout(toque.timer); }
  });
  const soltar = (e) => {
    if (!toque) return;
    clearTimeout(toque.timer);
    // un toque corto fuera de la seleccion la quita
    if (!toque.movio && !toque.largo && e.type === "pointerup" && sel && !e.target.closest(".sel-tirador, .barra-sel")) limpiarSel();
    toque = null;
  };
  c.addEventListener("pointerup", soltar);
  c.addEventListener("pointercancel", (e) => { if (toque) { clearTimeout(toque.timer); toque = null; } });
  c.addEventListener("scroll", () => { if (toque) { clearTimeout(toque.timer); toque.movio = true; } }, { passive: true });
  function elegirPalabra(t_, x, y) {
    if (toque) toque.largo = true;
    const p = paginaEnPunto(t_, x, y);
    if (!p) return;
    const idx = indiceDePagina(t_, p.n);
    if (!idx || !idx.letras.length) {
      if (t_.ocr?.[p.n] === "cola" || ocrTrabajando) aviso("Todavía se está reconociendo el texto de esta página…");
      return;
    }
    const w = palabraEn(idx, p.fx, p.fy);
    if (!w) { limpiarSel(); return; }
    try { navigator.vibrate?.(12); } catch (e) { /* nada */ }
    sel = { t: t_, n: p.n, s: w[0], e: w[1], idx };
    dibujarSel();
  }
}

// botones «Copiar» y «Resaltar» mientras hay texto elegido
function mostrarBarraSel() {
  let b = $("btn-res-sel");
  if (!b) {
    b = document.createElement("div");
    b.id = "btn-res-sel";
    b.className = "barra-sel";
    b.innerHTML = `<button class="suave" id="sel-todo">Todo</button><button class="suave" id="sel-copiar">${svg(ICO.copia)}Copiar</button><button class="primario" id="sel-resaltar">${svg(ICO.marcador)}Resaltar</button>`;
    b.querySelector("#sel-copiar").onclick = copiarSeleccion;
    b.querySelector("#sel-resaltar").onclick = resaltarSeleccion;
    b.querySelector("#sel-todo").onclick = () => { if (sel) { sel.s = 0; sel.e = sel.idx.letras.length; dibujarSel(); } };
    document.body.append(b);
  }
  const abajo = $("herr-marcar").hidden ? 70 : $("herr-marcar").offsetHeight + 16;
  b.style.bottom = abajo + "px";
}
async function copiarSeleccion() {
  const txt = textoDeSel();
  if (!txt) return;
  let ok = false;
  try { if (AN && AN.copiar) { AN.copiar(txt); ok = true; } } catch (e) { /* nada */ }
  if (!ok) { try { await navigator.clipboard.writeText(txt); ok = true; } catch (e) { ok = false; } }
  limpiarSel();
  aviso(ok ? "Texto copiado." : "No se pudo copiar.");
}

// ---------------------------------------------------------------- reconocer texto en paginas escaneadas (OCR)
// Si una pagina no trae texto (foto o escaneo), Android reconoce los caracteres y se agrega una capa de texto
// invisible: asi se puede elegir y copiar igual que en un PDF con texto.
const ocrCola = [];
let ocrTrabajando = false, ocrAvisado = false;
const ocrPend = new Map();
window.pdfolNativo.ocrListo = (token, json) => { ocrPend.get(token)?.(json); ocrPend.delete(token); };
const ocrDisponible = () => !!(AN && AN.ocr) || !!window._ocrPrueba;

function revisarTextoPagina(t, n) {
  if (!ocrDisponible()) return;
  t.ocr ||= {};
  const pv = t.viewer.getPageView(n - 1);
  const capa = pv?.textLayer?.div;
  if (!capa) return;
  if (Array.isArray(t.ocr[n])) { ponerCapaOcr(t, n); return; }
  if (t.ocr[n]) return; // en cola, trabajando o sin resultado
  const propio = [...capa.querySelectorAll("span:not(.ocr)")].map((x) => x.textContent).join("").replace(/\s/g, "");
  if (propio.length >= 15) { t.ocr[n] = "texto"; return; }
  if (!cercaOcr(t, n)) return; // lejos de lo que se ve: se reconoce cuando te acerques
  t.ocr[n] = "cola";
  ocrCola.push([t, n]);
  siguienteOcr();
}

// solo se reconoce la pagina que se ve y las 5 de antes y de despues (las demas, cuando llegues a ellas)
const VENTANA_OCR = 5;
const cercaOcr = (t, n) => t === tabAct() && Math.abs(n - t.viewer.currentPageNumber) <= VENTANA_OCR;
function ocrAlMoverse(t) {
  if (!ocrDisponible() || t !== tabAct()) return;
  const c = t.viewer.currentPageNumber;
  t.ocr ||= {};
  for (let n = Math.max(1, c - VENTANA_OCR); n <= Math.min(t.pdf.numPages, c + VENTANA_OCR); n++) {
    if (t.ocr[n]) continue;
    if (t.viewer.getPageView(n - 1)?.textLayer?.div) { revisarTextoPagina(t, n); continue; }
    // hoja todavia no dibujada: se mira si tiene texto propio; si no, se reconoce de antemano
    t.ocr[n] = "revisando";
    t.pdf.getPage(n).then((p) => p.getTextContent()).then((tc) => {
      if (t.ocr[n] !== "revisando") return;
      const largo = tc.items.map((x) => x.str || "").join("").replace(/\s/g, "").length;
      if (largo >= 15) { t.ocr[n] = "texto"; return; }
      if (!cercaOcr(t, n)) { t.ocr[n] = null; return; }
      t.ocr[n] = "cola"; ocrCola.push([t, n]); siguienteOcr();
    }).catch(() => { t.ocr[n] = null; });
  }
  siguienteOcr();
}
async function siguienteOcr() {
  if (ocrTrabajando) return;
  // lo que quedo lejos sale de la cola; despues va la mas cercana a la pagina que se ve
  for (let k = ocrCola.length - 1; k >= 0; k--) {
    const [t, n] = ocrCola[k];
    if (!pest.includes(t) || !cercaOcr(t, n)) { if (t.ocr?.[n] === "cola") t.ocr[n] = null; ocrCola.splice(k, 1); }
  }
  if (!ocrCola.length) return;
  let i = 0;
  ocrCola.forEach(([t, n], k) => { if (Math.abs(n - t.viewer.currentPageNumber) < Math.abs(ocrCola[i][1] - t.viewer.currentPageNumber)) i = k; });
  const [t, n] = ocrCola.splice(i, 1)[0];
  if (!pest.includes(t)) { siguienteOcr(); return; }
  ocrTrabajando = true;
  const chip = $("chip-ocr");
  chip.textContent = `Reconociendo texto · pág. ${n}`;
  chip.hidden = t !== tabAct();
  try {
    const r = await reconocerPagina(t, n);
    if (r?.error === "descargando") {
      t.ocr[n] = null; // se reintenta despues
      aviso("Preparando el reconocimiento de texto (la primera vez necesita internet)…", 4000);
      setTimeout(() => revisarTextoPagina(t, n), 8000);
    } else {
      t.ocr[n] = r?.lineas || [];
      console.info(`PdFOL OCR pag ${n}: ${t.ocr[n].length} lineas` + (r?.error ? ` (error ${r.error})` : ""));
      ponerCapaOcr(t, n);
      if (t.ocr[n].length && !ocrAvisado) { ocrAvisado = true; aviso("Texto reconocido: mantené apretado para elegirlo y copiarlo."); }
    }
  } catch (e) {
    t.ocr[n] = "error";
  }
  chip.hidden = true;
  ocrTrabajando = false;
  if (ocrCola.length) setTimeout(siguienteOcr, 50);
}

async function reconocerPagina(t, n) {
  if (t.nativo && AN?.ocrNativo) {
    const datos = await new Promise((resolve) => {
      const token = "o" + Date.now() + Math.random().toString(36).slice(2, 7);
      ocrPend.set(token, (json) => { try { resolve(JSON.parse(json)); } catch (e) { resolve(null); } });
      AN.ocrNativo(token, t.idNativo, n - 1);
    });
    if (datos && !datos.error) return ordenarOcr(datos);
    if (datos?.error === "descargando") return datos;
  }
  const pag = await t.pdf.getPage(n);
  const vp1 = pag.getViewport({ scale: 1 });
  const esc = Math.min(4, 2400 / Math.max(vp1.width, vp1.height));
  const vp = pag.getViewport({ scale: esc });
  const cv = document.createElement("canvas");
  cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height);
  await renderPropio(pag, { canvas: cv, canvasContext: ctx, viewport: vp, annotationMode: pdfjsLib.AnnotationMode.DISABLE }).promise;
  const jpg = cv.toDataURL("image/jpeg", 0.9);
  cv.width = cv.height = 0;
  const datos = await new Promise((resolve) => {
    if (window._ocrPrueba) { window._ocrPrueba(jpg).then(resolve); return; }
    const token = "o" + Date.now() + Math.random().toString(36).slice(2, 7);
    ocrPend.set(token, (json) => { try { resolve(JSON.parse(json)); } catch (e) { resolve(null); } });
    AN.ocr(token, jpg.slice(jpg.indexOf(",") + 1));
  });
  if (!datos || datos.error) return datos;
  return ordenarOcr(datos);
}
function ordenarOcr(datos) {
  // a fracciones de la pagina (asi acompaña al zoom)
  const lineas = (datos.lineas || []).filter((l) => l.t && l.t.trim()).map((l) => ({
    t: l.t, x: l.x / datos.w, y: l.y / datos.h, w: l.w / datos.w, h: l.h / datos.h, a: l.a || 0,
  }));
  // orden de lectura: por renglones (de arriba hacia abajo) y, en cada renglon, de izquierda a derecha
  lineas.sort((p, q) => (p.y + p.h / 2) - (q.y + q.h / 2));
  const renglones = [];
  for (const l of lineas) {
    const cy = l.y + l.h / 2, r = renglones[renglones.length - 1];
    if (r && Math.abs(cy - r.cy) < 0.5 * Math.min(l.h, r.h)) { r.items.push(l); } else renglones.push({ cy, h: l.h, items: [l] });
  }
  return { lineas: renglones.flatMap((r) => r.items.sort((p, q) => p.x - q.x)) };
}

let ctxMedir = null;
function ponerCapaOcr(t, n) {
  const lineas = t.ocr?.[n];
  const pv = t.viewer.getPageView(n - 1);
  const capa = pv?.textLayer?.div;
  if (!Array.isArray(lineas) || !capa || capa.querySelector(".ocr")) return;
  const vp1 = pv.pdfPage.getViewport({ scale: 1 });
  ctxMedir ||= document.createElement("canvas").getContext("2d");
  ctxMedir.font = "100px sans-serif";
  const frag = document.createDocumentFragment();
  for (const l of lineas) {
    const s = document.createElement("span");
    s.className = "ocr";
    s.textContent = l.t;
    const alto = l.h * vp1.height;                    // en unidades de pagina
    const anchoTexto = ctxMedir.measureText(l.t).width / 100 * alto;
    s.style.cssText = `left:${(l.x * 100).toFixed(3)}%;top:${(l.y * 100).toFixed(3)}%;font-family:sans-serif;`
      + `--font-height:${alto.toFixed(2)}px;--scale-x:${anchoTexto > 0 ? ((l.w * vp1.width) / anchoTexto).toFixed(4) : 1};--rotate:${l.a.toFixed(1)}deg`;
    frag.append(s);
    const br = document.createElement("br");
    br.className = "ocr";
    frag.append(br);
  }
  capa.append(frag);
}

function resaltarSeleccion() {
  const t = sel?.t;
  if (!t?.uiManager || !sel) return;
  // el resaltado de pdf.js toma la seleccion del documento: se arma con las letras elegidas
  const L = sel.idx.letras, a = L[sel.s], b = L[sel.e - 1];
  document.body.classList.add("eligiendo");
  const r = document.createRange();
  r.setStart(a.nodo, a.i); r.setEnd(b.nodo, b.i + 1);
  const ds = document.getSelection();
  ds.removeAllRanges(); ds.addRange(r);
  limpiarSel();
  const P = pdfjsLib.AnnotationEditorParamsType;
  t.eventBus.dispatch("switchannotationeditorparams", { source: window, type: P.HIGHLIGHT_COLOR, value: COLORES_RES[prefs.colorRes]?.[1] });
  t.uiManager.highlightSelection("main_toolbar");
  setTimeout(() => {
    document.body.classList.remove("eligiendo");
    document.getSelection().removeAllRanges();
    if (modo === "marcar" && marcarTipo !== "texto") return;
    try { t.viewer.annotationEditorMode = { mode: pdfjsLib.AnnotationEditorType.NONE }; } catch (e) { /* nada */ }
  }, 250);
}

// ---------------------------------------------------------------- firmas y sellos
// cada una: {id, tipo: "trazo"|"imagen", w, h, trazos?, color, grosor, op}. Las imagenes van aparte (pdfol_img_<id>).
const MAX_GUARDADAS = 5;
const cacheImg = new Map();
function imgDe(f) {
  if (f.src) return f.src;
  if (!cacheImg.has(f.id)) { try { cacheImg.set(f.id, localStorage.getItem("pdfol_img_" + f.id) || ""); } catch (e) { cacheImg.set(f.id, ""); } }
  return cacheImg.get(f.id);
}
function listaDe(cat) { return cat === "sellos" ? prefs.sellos : prefs.firmas; }
function muestra(f) {
  if (f.tipo === "imagen") return `<img src="${imgDe(f)}" alt="" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block;pointer-events:none">`;
  return svgFirma(f);
}
function svgFirma(f, color) {
  const paths = f.trazos.map((p) => `<path d="${caminoSuave(p)}"/>`).join("");
  return `<svg viewBox="0 0 ${f.w} ${f.h}" preserveAspectRatio="xMidYMid meet"><g fill="none" stroke="${color || f.color}" stroke-opacity="${f.op ?? 1}" stroke-width="${f.grosor}" stroke-linecap="round" stroke-linejoin="round">${paths}</g></svg>`;
}
function caminoSuave(p) {
  if (p.length < 4) return `M${p[0]} ${p[1]}l0.01 0`;
  let d = `M${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  for (let i = 2; i < p.length - 2; i += 2) {
    const mx = (p[i] + p[i + 2]) / 2, my = (p[i + 1] + p[i + 3]) / 2;
    d += `Q${p[i].toFixed(1)} ${p[i + 1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  d += `L${p[p.length - 2].toFixed(1)} ${p[p.length - 1].toFixed(1)}`;
  return d;
}
function guardarEnLista(cat, f) {
  const l = listaDe(cat);
  if (l.length >= MAX_GUARDADAS) {
    aviso(`Ya tenés ${MAX_GUARDADAS} ${cat} guardados/as: borrá una para guardar otra. Esta se usa igual.`, 4000);
    return false;
  }
  if (f.tipo === "imagen") {
    try { localStorage.setItem("pdfol_img_" + f.id, f.src); } catch (e) { aviso("No hay espacio para guardar la imagen. Se usa igual."); return false; }
    cacheImg.set(f.id, f.src);
  }
  const g = { ...f };
  delete g.src;
  l.unshift(g);
  guardarPrefs();
  return true;
}
function borrarDeLista(cat, i) {
  const l = listaDe(cat);
  const [f] = l.splice(i, 1);
  if (f?.tipo === "imagen") { try { localStorage.removeItem("pdfol_img_" + f.id); } catch (e) { /* nada */ } cacheImg.delete(f.id); }
  guardarPrefs();
}

let catFirma = "firmas";
async function elegirFirma(cat = catFirma) {
  const t = tabAct();
  if (!t) return;
  catFirma = cat;
  const l = listaDe(cat);
  const html = `<div class="seg" id="seg-cat" style="margin-bottom:12px"><button data-c="firmas" class="${cat === "firmas" ? "sel" : ""}">Firmas</button><button data-c="sellos" class="${cat === "sellos" ? "sel" : ""}">Sellos</button></div>
    <p class="cuenta-g">${l.length ? `Tocá ${cat === "sellos" ? "un sello" : "una firma"} para ponerla. Guardadas: ${l.length} de ${MAX_GUARDADAS}.` : `Todavía no tenés ${cat} guardados/as.`}</p>
    <div class="firmas-guardadas">${l.map((f, i) => `<button class="firma-g${f.id === (cat === "sellos" ? prefs.selloUlt : prefs.firmaUlt) ? " ult" : ""}" data-i="${i}">${muestra(f)}<span class="x" data-borrar="${i}">${svg(ICO.cerrar)}</span></button>`).join("")}</div>
    <div class="fila-herr"><button class="suave" id="g-dibujar">${svg(ICO.firma)}Dibujar</button><button class="suave" id="g-imagen">${svg('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-8 8"/>')}Desde imagen</button></div>`;
  const r = await dialogo({
    titulo: "Firmar", html, botones: [["no", "Cerrar"]],
    alAbrir: (d, fin) => {
      d.querySelectorAll("#seg-cat button").forEach((b) => { b.onclick = () => fin("cat:" + b.dataset.c); });
      d.querySelector("#g-dibujar").onclick = () => fin("dibujar");
      d.querySelector("#g-imagen").onclick = () => fin("imagen");
      d.querySelectorAll(".firma-g").forEach((b) => {
        b.onclick = (e) => {
          const borrar = e.target.closest("[data-borrar]");
          if (borrar) { borrarDeLista(cat, +borrar.dataset.borrar); fin("cat:" + cat); return; }
          fin("f" + b.dataset.i);
        };
      });
    },
  });
  if (!r || r === "no") return;
  if (r.startsWith("cat:")) return elegirFirma(r.slice(4));
  if (r === "dibujar") return dibujarFirmaNueva(cat);
  if (r === "imagen") return firmaDesdeImagen(cat);
  if (r[0] === "f") ponerFirma(t, l[+r.slice(1)], cat);
}

// selector de pluma, color y transparencia (lo usan el lapiz y el panel de firma)
function htmlPlumas(id) {
  return `<div class="plumas" id="${id}-plumas">${PLUMAS.map((p) => `<button data-p="${p.k}" aria-label="${p.t}"><svg viewBox="0 0 40 24" class="muestra-pluma"><path d="M4 16 Q 14 4 20 12 T 36 8" stroke-width="${Math.min(9, p.grosor)}" stroke-opacity="${p.op / 100}"/></svg><span>${p.t}</span></button>`).join("")}</div>
    <div class="colores" id="${id}-colores">${COLORES_TINTA.map(([n, c], i) => `<button class="color" data-i="${i}" style="background:${c}" aria-label="${n}"></button>`).join("")}</div>
    <div class="fila-herr deslizadores">
      <label class="grosor"><span>Grosor</span><input id="${id}-grosor" type="range" min="0.5" max="24" step="0.5"></label>
      <label class="grosor"><span>Opacidad</span><input id="${id}-op" type="range" min="10" max="100" step="5"><b id="${id}-opv"></b></label>
    </div>`;
}
// estado: {pluma, color, grosor, op}; al cambiar llama a alCambiar(estado)
function armarPlumas(raiz_, id, estado, alCambiar) {
  const q = (s) => raiz_.querySelector(s);
  const pintar = () => {
    raiz_.querySelectorAll(`#${id}-plumas button`).forEach((b) => b.classList.toggle("sel", b.dataset.p === estado.pluma));
    raiz_.querySelectorAll(`#${id}-colores .color`).forEach((b) => b.classList.toggle("sel", +b.dataset.i === estado.color));
    raiz_.querySelectorAll(`#${id}-plumas path`).forEach((p) => { p.style.stroke = COLORES_TINTA[estado.color][1]; });
    q(`#${id}-grosor`).value = estado.grosor;
    q(`#${id}-op`).value = estado.op;
    q(`#${id}-opv`).textContent = estado.op + " %";
  };
  raiz_.querySelectorAll(`#${id}-plumas button`).forEach((b) => {
    b.onclick = () => {
      const p = PLUMAS.find((x) => x.k === b.dataset.p);
      Object.assign(estado, { pluma: p.k, grosor: p.grosor, op: p.op });
      pintar(); alCambiar(estado);
    };
  });
  raiz_.querySelectorAll(`#${id}-colores .color`).forEach((b) => { b.onclick = () => { estado.color = +b.dataset.i; pintar(); alCambiar(estado); }; });
  q(`#${id}-grosor`).oninput = (e) => { estado.grosor = +e.target.value; pintar(); alCambiar(estado); };
  q(`#${id}-op`).oninput = (e) => { estado.op = +e.target.value; pintar(); alCambiar(estado); };
  pintar();
}

function dibujarFirmaNueva(cat = "firmas") {
  let trazos = [], guardarla = true;
  const est = { ...prefs.plumaFirma };
  const html = `<canvas class="pad-firma" id="pad"></canvas>${htmlPlumas("pf")}
    <div class="fila-herr" style="margin-top:6px">
      <label style="display:flex;gap:6px;align-items:center;font-size:13px;color:var(--texto2)"><input type="checkbox" id="guardarla" checked style="accent-color:var(--acento)">Guardar para la próxima</label>
      <button class="suave" id="pad-borrar" style="margin-left:auto">Borrar</button>
    </div>`;
  return dialogo({
    titulo: cat === "sellos" ? "Dibujá tu sello" : "Dibujá tu firma", html,
    botones: [["no", "Cancelar"], ["ok", "Usar", true]],
    alAbrir: (d) => {
      const cv = d.querySelector("#pad");
      const ctx = cv.getContext("2d");
      const dpr = window.devicePixelRatio || 1;
      const redibujar = () => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cv.width, cv.height);
        ctx.globalAlpha = est.op / 100;
        ctx.strokeStyle = COLORES_TINTA[est.color][1]; ctx.lineWidth = est.grosor * 1.4; ctx.lineCap = "round"; ctx.lineJoin = "round";
        for (const p of trazos) ctx.stroke(new Path2D(caminoSuave(p)));
      };
      requestAnimationFrame(() => { cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; redibujar(); });
      armarPlumas(d, "pf", est, () => { prefs.plumaFirma = { ...est }; guardarPrefs(); redibujar(); });
      let actual = null;
      const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); actual = [...pos(e)]; trazos.push(actual); redibujar(); };
      cv.onpointermove = (e) => {
        if (!actual) return;
        for (const ev of e.getCoalescedEvents ? e.getCoalescedEvents() : [e]) {
          const [x, y] = pos(ev);
          const n = actual.length;
          if (Math.hypot(x - actual[n - 2], y - actual[n - 1]) > 1.2) actual.push(x, y);
        }
        redibujar();
      };
      cv.onpointerup = cv.onpointercancel = () => { actual = null; };
      d.querySelector("#pad-borrar").onclick = () => { trazos = []; redibujar(); };
      d.querySelector("#guardarla").onchange = (e) => { guardarla = e.target.checked; };
    },
  }).then((r) => {
    if (r !== "ok") return;
    if (!trazos.length) { aviso("No dibujaste nada."); return; }
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of trazos) for (let i = 0; i < p.length; i += 2) {
      x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]);
    }
    const g = est.grosor * 1.4, m = g / 2 + 2;
    const f = {
      id: Date.now(), tipo: "trazo", w: Math.max(10, x1 - x0 + 2 * m), h: Math.max(10, y1 - y0 + 2 * m),
      color: COLORES_TINTA[est.color][1], grosor: g, op: est.op / 100,
      trazos: trazos.map((p) => p.map((v, i) => +(v - (i % 2 ? y0 : x0) + m).toFixed(1))),
    };
    if (guardarla) guardarEnLista(cat, f);
    const t = tabAct();
    if (t) ponerFirma(t, f, cat);
  });
}

// ---- firma o sello desde una foto o imagen: se quita el fondo claro (papel) y queda transparente
function cargarImagen(src) {
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
}
function elegirImagenArchivo() {
  return new Promise((res) => {
    const inp = $("imagen");
    inp.value = "";
    inp.onchange = () => res(inp.files[0] || null);
    inp.click();
  });
}
function recortarAlfa(cv) {
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  const { width: w, height: h } = cv;
  const px = ctx.getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (px[(y * w + x) * 4 + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) return null;
  const m = 4;
  x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(w - 1, x1 + m); y1 = Math.min(h - 1, y1 + m);
  const out = document.createElement("canvas");
  out.width = x1 - x0 + 1; out.height = y1 - y0 + 1;
  out.getContext("2d").drawImage(cv, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
  return out;
}
// sens: 0 (suave) .. 100 (fuerte)
function quitarFondo(img, quitar, sens) {
  const MAX = 1200;
  const k = Math.min(1, MAX / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, w, h);
  if (!quitar) return recortarAlfa(cv);
  const datos = ctx.getImageData(0, 0, w, h), px = datos.data;
  // 1) color del papel por bloques (lo mas claro de cada bloque), asi las sombras de la foto no molestan
  const B = Math.max(8, Math.round(Math.max(w, h) / 36));
  const bw = Math.ceil(w / B), bh = Math.ceil(h / B);
  let fondo = new Float32Array(bw * bh * 4); // r, g, b, luz
  const lum = (i) => px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11;
  for (let by = 0; by < bh; by++) for (let bx = 0; bx < bw; bx++) {
    const ls = [];
    for (let y = by * B; y < Math.min(h, by * B + B); y += 2) for (let x = bx * B; x < Math.min(w, bx * B + B); x += 2) {
      const i = (y * w + x) * 4;
      if (px[i + 3] > 128) ls.push(i);
    }
    const o = (by * bw + bx) * 4;
    if (!ls.length) { fondo.set([255, 255, 255, 255], o); continue; }
    ls.sort((a, b) => lum(a) - lum(b));
    const desde = Math.floor(ls.length * 0.8);
    let r = 0, g = 0, b = 0, n = 0;
    for (let j = desde; j < ls.length; j++) { r += px[ls[j]]; g += px[ls[j] + 1]; b += px[ls[j] + 2]; n++; }
    fondo.set([r / n, g / n, b / n, (r * 0.3 + g * 0.59 + b * 0.11) / n], o);
  }
  // 2) los bloques llenos de tinta toman el papel del vecino mas claro (dos pasadas)
  for (let pasada = 0; pasada < 2; pasada++) {
    const nuevo = fondo.slice();
    for (let by = 0; by < bh; by++) for (let bx = 0; bx < bw; bx++) {
      let mejor = (by * bw + bx) * 4;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const yy = by + dy, xx = bx + dx;
        if (yy < 0 || xx < 0 || yy >= bh || xx >= bw) continue;
        const o = (yy * bw + xx) * 4;
        if (fondo[o + 3] > fondo[mejor + 3] + 12) mejor = o;
      }
      nuevo.set(fondo.subarray(mejor, mejor + 4), (by * bw + bx) * 4);
    }
    fondo = nuevo;
  }
  // 3) cada pixel: cuanto mas oscuro que el papel, mas opaco; el color de la tinta se recupera
  const t0 = 12 + (100 - sens) * 0.45, t1 = t0 + 40;
  for (let y = 0; y < h; y++) {
    const fy = Math.min(bh - 1.001, Math.max(0, y / B - 0.5)), y0i = Math.floor(fy), ty = fy - y0i;
    for (let x = 0; x < w; x++) {
      const fx = Math.min(bw - 1.001, Math.max(0, x / B - 0.5)), x0i = Math.floor(fx), tx = fx - x0i;
      const i = (y * w + x) * 4;
      const o00 = (y0i * bw + x0i) * 4, o01 = o00 + 4, o10 = o00 + bw * 4, o11 = o10 + 4;
      const f = [0, 1, 2].map((c) => (fondo[o00 + c] * (1 - tx) + fondo[o01 + c] * tx) * (1 - ty) + (fondo[o10 + c] * (1 - tx) + fondo[o11 + c] * tx) * ty);
      const dist = Math.max(f[0] - px[i], f[1] - px[i + 1], f[2] - px[i + 2], 0);
      const a = Math.min(1, Math.max(0, (dist - t0) / (t1 - t0)));
      if (a <= 0) { px[i + 3] = 0; continue; }
      for (let c = 0; c < 3; c++) px[i + c] = Math.max(0, Math.min(255, Math.round(f[c] - (f[c] - px[i + c]) / Math.max(a, 0.35))));
      px[i + 3] = Math.round(px[i + 3] * a);
    }
  }
  ctx.putImageData(datos, 0, 0);
  return recortarAlfa(cv);
}

async function firmaDesdeImagen(cat = "firmas") {
  const archivo = await elegirImagenArchivo();
  if (!archivo) return;
  let img;
  try { img = await cargarImagen(URL.createObjectURL(archivo)); } catch (e) { aviso("No se pudo leer esa imagen."); return; }
  let quitar = true, sens = 50, guardarla = true, resultado = null;
  const html = `<div class="vista-img" id="vista-img"></div>
    <label class="fila-chk"><input type="checkbox" id="quitar" checked> Quitar el fondo claro (queda transparente)</label>
    <label class="grosor" id="fila-sens"><span>Intensidad</span><input id="sens" type="range" min="0" max="100" value="50"></label>
    <label class="fila-chk"><input type="checkbox" id="guardarla2" checked> Guardar para la próxima</label>`;
  const r = await dialogo({
    titulo: cat === "sellos" ? "Sello desde imagen" : "Firma desde imagen", html,
    botones: [["no", "Cancelar"], ["ok", "Usar", true]],
    alAbrir: (d) => {
      const vista = d.querySelector("#vista-img");
      const actualizar = () => {
        resultado = quitarFondo(img, quitar, sens);
        vista.innerHTML = "";
        if (resultado) { resultado.style.maxWidth = "100%"; resultado.style.maxHeight = "220px"; vista.append(resultado); }
        else vista.textContent = "No quedó nada: bajá la intensidad.";
        d.querySelector("#fila-sens").hidden = !quitar;
      };
      let tt = 0;
      d.querySelector("#quitar").onchange = (e) => { quitar = e.target.checked; actualizar(); };
      d.querySelector("#sens").oninput = (e) => { sens = +e.target.value; clearTimeout(tt); tt = setTimeout(actualizar, 120); };
      d.querySelector("#guardarla2").onchange = (e) => { guardarla = e.target.checked; };
      setTimeout(actualizar, 30);
    },
  });
  URL.revokeObjectURL(img.src);
  if (r !== "ok" || !resultado) return;
  const f = { id: Date.now(), tipo: "imagen", w: resultado.width, h: resultado.height, src: resultado.toDataURL("image/webp", 0.92) };
  if (!f.src.startsWith("data:image/webp")) f.src = resultado.toDataURL("image/png");
  if (guardarla) guardarEnLista(cat, f);
  const t = tabAct();
  if (t) ponerFirma(t, f, cat);
}

// firma sobre la pagina: posicion en fracciones de la pagina (asi acompaña al zoom)
// v1.4: Firmar pone directo la ultima firma (o sello) que usaste; «Cambiar…» abre la lista
function ultimaDe(cat) {
  const l = listaDe(cat);
  const id = cat === "sellos" ? prefs.selloUlt : prefs.firmaUlt;
  return l.find((x) => x.id === id) || l[0] || null;
}
function firmarRapido(cat = prefs.catUlt || "firmas") {
  const t = tabAct();
  if (!t) return;
  const f = ultimaDe(cat) || ultimaDe(cat === "sellos" ? "firmas" : "sellos");
  if (!f) return elegirFirma(cat);
  ponerFirma(t, f, ultimaDe(cat) ? cat : (cat === "sellos" ? "firmas" : "sellos"));
  aviso("Tu última " + (cat === "sellos" ? "imagen de sello" : "firma") + ". «Cambiar…» para elegir otra.", 2600);
}
function ponerFirma(t, f, cat = "firmas") {
  prefs.catUlt = cat;
  if (cat === "sellos") prefs.selloUlt = f.id; else prefs.firmaUlt = f.id;
  guardarPrefs();
  const n = t.viewer.currentPageNumber;
  const pv = t.viewer.getPageView(n - 1);
  if (!pv) return;
  // centrada en lo que se ve de la pagina actual
  const pr = pv.div.getBoundingClientRect(), cr = t.cont.getBoundingClientRect();
  const visY0 = Math.max(pr.top, cr.top), visY1 = Math.min(pr.bottom, cr.bottom);
  const cy = ((visY0 + visY1) / 2 - pr.top) / pr.height;
  let fw = cat === "sellos" ? 0.3 : 0.38;
  if (fw * (f.h / f.w) * (pr.width / pr.height) > 0.35) fw = 0.35 / ((f.h / f.w) * (pr.width / pr.height));
  const fh = fw * (f.h / f.w) * (pr.width / pr.height);
  const firma = { pag: n, x: 0.5 - fw / 2, y: Math.min(1 - fh, Math.max(0, cy - fh / 2)), w: fw, f: { ...f } };
  t.firmas.push(firma);
  marcarModificado(t, true);
  dibujarFirmas(t);
  editarFirma(t, firma);
}

function dibujarFirmas(t) {
  const capa = t.cont.querySelector(".capa-firmas");
  capa.innerHTML = "";
  for (const fi of t.firmas) {
    const el = document.createElement("div");
    el.className = "firma-en-pag" + (fi === t.firmaEdit ? " edit" : "") + (fi.detras ? " detras" : "");
    el.innerHTML = muestra(fi.f) + '<div class="tirador"></div><div class="girador"></div>'; // v1.7: flecha para girar
    fi.el = el;
    capa.append(el);
    arrastrarFirma(t, fi, el);
  }
  ubicarFirmas(t);
}
function ubicarFirmas(t) {
  if (t.capasDib) ubicarDibujos(t);
  if (t.cambios?.length) ubicarCambios(t);
  if (!t.firmas.length) return;
  cancelAnimationFrame(t.rafFirmas);
  t.rafFirmas = requestAnimationFrame(() => {
    for (const fi of t.firmas) {
      const pv = t.viewer.getPageView(fi.pag - 1);
      if (!pv || !fi.el) continue;
      const d = pv.div;
      const W = d.offsetWidth, H = d.offsetHeight;
      const w = fi.w * W, h = w * fi.f.h / fi.f.w;
      Object.assign(fi.el.style, {
        left: d.offsetLeft + fi.x * W + "px", top: d.offsetTop + fi.y * H + "px", width: w + "px", height: h + "px",
        transform: fi.giro ? `rotate(${fi.giro}deg)` : "", opacity: fi.op ?? 1, // v1.7
      });
    }
  });
}
function editarFirma(t, fi) {
  t.firmaEdit = fi;
  if (fi) { // v1.7: la barra muestra como esta
    $("f-transp").querySelector("span").textContent = (fi.op ?? 1) < 1 ? `${Math.round(fi.op * 100)} %` : "Transparencia";
    $("f-detras").querySelector("span").textContent = fi.detras ? "Detrás del texto" : "Delante del texto";
  }
  for (const x of t.firmas) x.el?.classList.toggle("edit", x === fi);
  if (fi) {
    if (modo === "marcar") salirDeModo();
    vistaDerecha(t);
    modo = "firma";
    $("herr-firma").hidden = false;
  } else if (modo === "firma") {
    modo = "ver"; $("herr-firma").hidden = true;
  }
  dibujarAcciones();
}
function arrastrarFirma(t, fi, el) {
  let ini = null;
  el.addEventListener("pointerdown", (e) => {
    e.preventDefault(); e.stopPropagation();
    if (t.firmaEdit !== fi) { editarFirma(t, fi); return; }
    el.setPointerCapture(e.pointerId);
    const pv = t.viewer.getPageView(fi.pag - 1);
    const r = el.getBoundingClientRect();
    ini = { x: e.clientX, y: e.clientY, fx: fi.x, fy: fi.y, fw: fi.w, W: pv.div.offsetWidth, H: pv.div.offsetHeight,
      tam: e.target.classList.contains("tirador"), gira: e.target.classList.contains("girador"),
      cx: r.left + r.width / 2, cy: r.top + r.height / 2, g0: fi.giro || 0 };
    ini.a0 = Math.atan2(e.clientY - ini.cy, e.clientX - ini.cx) * 180 / Math.PI;
  });
  el.addEventListener("pointermove", (e) => {
    if (!ini) return;
    const dx = (e.clientX - ini.x) / ini.W, dy = (e.clientY - ini.y) / ini.H;
    if (ini.gira) { // v1.7: girar libre (se pega a derecho y a cada 90)
      let g = ini.g0 + Math.atan2(e.clientY - ini.cy, e.clientX - ini.cx) * 180 / Math.PI - ini.a0;
      g = ((g % 360) + 540) % 360 - 180;
      for (const q of [-180, -90, 0, 90, 180]) if (Math.abs(g - q) < 4) g = q;
      fi.giro = g === -180 ? 180 : g;
    } else if (ini.tam) { // la esquina sigue el giro de la firma
      const a = (fi.giro || 0) * Math.PI / 180;
      const dl = (dx * ini.W * Math.cos(a) + dy * ini.H * Math.sin(a)) / ini.W;
      fi.w = Math.min(0.95, Math.max(0.06, ini.fw + dl));
    } else {
      const hFrac = fi.w * (fi.f.h / fi.f.w) * (ini.W / ini.H);
      fi.x = Math.min(1 - fi.w, Math.max(0, ini.fx + dx));
      fi.y = Math.min(1 - hFrac, Math.max(0, ini.fy + dy));
    }
    ubicarFirmas(t);
  });
  const fin = () => { ini = null; };
  el.addEventListener("pointerup", fin);
  el.addEventListener("pointercancel", fin);
}
$("f-listo").onclick = () => { const t = tabAct(); if (t) editarFirma(t, null); };
// v1.7: girar, transparencia y detras del texto (como en Windows)
$("f-girar").onclick = () => {
  const fi = tabAct()?.firmaEdit; if (!fi) return;
  fi.giro = ((((fi.giro || 0) + 90) % 360) + 540) % 360 - 180;
  ubicarFirmas(tabAct());
};
$("f-transp").onclick = () => {
  const fi = tabAct()?.firmaEdit; if (!fi) return;
  const pasos = [1, 0.75, 0.5, 0.25];
  fi.op = pasos[(pasos.indexOf(fi.op ?? 1) + 1) % pasos.length];
  $("f-transp").querySelector("span").textContent = fi.op < 1 ? `${Math.round(fi.op * 100)} %` : "Transparencia";
  ubicarFirmas(tabAct());
};
$("f-detras").onclick = () => {
  const t = tabAct(), fi = t?.firmaEdit; if (!fi) return;
  fi.detras = !fi.detras;
  fi.el?.classList.toggle("detras", fi.detras);
  $("f-detras").querySelector("span").textContent = fi.detras ? "Detrás del texto" : "Delante del texto";
  aviso(fi.detras ? "Detrás del texto: el texto de la hoja queda por encima (si debajo hay una foto o un fondo, la tapa)." : "Delante del texto.", 3800);
};
$("f-quitar").onclick = () => {
  const t = tabAct();
  if (!t?.firmaEdit) return;
  t.firmas.splice(t.firmas.indexOf(t.firmaEdit), 1);
  t.firmaEdit = null;
  dibujarFirmas(t);
  editarFirma(t, null);
  if (!t.firmas.length && !t.dibujos.length && !t.cambios.length && !t.editado) marcarModificado(t, false);
};
$("f-otra").onclick = () => { const t = tabAct(); if (t) { editarFirma(t, null); elegirFirma(); } };
$("f-mas-firma").onclick = () => { const t = tabAct(); if (t) { editarFirma(t, null); firmarRapido("firmas"); } };
$("f-mas-sello").onclick = () => { const t = tabAct(); if (t) { editarFirma(t, null); firmarRapido("sellos"); } };

// ---------------------------------------------------------------- cambiar texto del PDF (MuPDF; se carga solo al usarlo)
// Tocás un texto, se abre el parrafo entero (o solo la linea) para escribirlo de nuevo. Mientras tanto se ve una
// vista previa encima; al guardar, MuPDF borra el texto viejo de verdad (deja dibujos e imagenes) y escribe el nuevo.
let promEditor = null;
function cargarEditor() {
  promEditor ||= import("./editor.mjs").catch((e) => { promEditor = null; throw e; });
  return promEditor;
}
async function editorDe(t) {
  const E = await cargarEditor();
  if (!t.mupdf) { E.abrir(t.id, await t.pdf.getData()); t.mupdf = true; }
  return E;
}
function soltarEditor(t) {
  if (t.mupdf && promEditor) promEditor.then((E) => E.cerrar(t.id)).catch(() => {});
  t.mupdf = false;
}
const tamPag = (pv) => [pv.viewport.width / pv.viewport.scale, pv.viewport.height / pv.viewport.scale];
const dentroRect = (r, x, y, m = 0) => x >= r[0] - m && x <= r[2] + m && y >= r[1] - m && y <= r[3] + m;
const cssFam = { Helvetica: "Arial, Helvetica, 'Liberation Sans', sans-serif", Times: "'Times New Roman', Times, 'Liberation Serif', serif", Courier: "'Courier New', Courier, monospace" };

function armarCambios(t) {
  t.cont.addEventListener("click", (e) => {
    if (modo !== "marcar" || marcarTipo !== "cambiar" || t !== tabAct()) return;
    if (e.target.closest(".cambio-en-pag")) return;
    tocarCambiar(t, e.clientX, e.clientY);
  });
}
let ocupadoCambio = false;
async function tocarCambiar(t, x, y) {
  if (ocupadoCambio) return;
  const p = paginaEnPunto(t, x, y);
  if (!p) return;
  const pv = t.viewer.getPageView(p.n - 1);
  const [W, H] = tamPag(pv);
  const px = p.fx * W, py = p.fy * H;
  const ya = t.cambios.find((c) => c.pag === p.n && dentroRect(c.rect, px, py, 2));
  if (ya) { editarCambio(t, ya); return; }
  ocupadoCambio = true;
  let E, r;
  const tAviso = setTimeout(() => aviso("Preparando el editor de texto…", 20000), 250);
  try {
    E = await editorDe(t);
    r = E.bajoPunto(t.id, p.n, px, py);
  } catch (e) {
    console.error(e);
    clearTimeout(tAviso); ocupadoCambio = false;
    aviso(/password|encrypt/i.test(String(e)) ? "Este PDF está protegido: no se puede cambiar el texto." : "No se pudo preparar el editor de texto.");
    return;
  }
  clearTimeout(tAviso); $("toast").hidden = true; ocupadoCambio = false;
  if (!r) {
    aviso(t.ocr?.[p.n] ? "Esta página es una imagen escaneada: no tiene texto para cambiar." : "Tocá justo sobre un texto de la hoja.");
    return;
  }
  try { navigator.vibrate?.(12); } catch (e) { /* nada */ }
  editarCambio(t, { pag: p.n, W, H, bloque: r.bloque, linea: r.linea, alcance: r.bloque.lineas.length > 1 ? "parr" : "linea", txt: null });
}

// arma lo que se escribe segun el alcance (parrafo o linea)
function baseCambio(c) {
  const b = c.bloque, l = b.lineas[c.linea];
  if (c.alcance === "linea") {
    return { rect: l.bbox, orig: l.txt.trim(), tam: l.tam, color: l.color, fam: l.fam, negrita: l.negrita, cursiva: l.cursiva,
      base: l.base, x0: l.x0, inter: b.inter, dir: b.dir, ajustar: false, alin: b.alin === "just" ? "izq" : b.alin };
  }
  const l0 = b.lineas[0];
  return { rect: b.bbox, orig: b.txt, tam: b.tam, color: b.color, fam: b.fam, negrita: b.negrita, cursiva: b.cursiva,
    base: l0.base, x0: l0.x0, inter: b.inter, dir: b.dir, ajustar: true, alin: b.alin };
}
function datosCambio(c) {
  return { pag: c.pag, rect: c.rect, txt: c.txt, tam: c.tam, color: c.color, fam: c.fam, negrita: c.negrita, cursiva: c.cursiva,
    base: c.base, x0: c.x0, inter: c.inter, dir: c.dir, ajustar: c.ajustar, alin: c.alin };
}

async function editarCambio(t, c) {
  const nuevo = !t.cambios.includes(c);
  const varias = c.bloque.lineas.length > 1;
  let alcance = c.alcance, b = baseCambio(c);
  let txt = c.txt ?? b.orig, tam = c.tam ?? b.tam, negrita = c.negrita ?? b.negrita;
  const r = await dialogo({
    titulo: "Cambiar texto",
    html: `${varias && nuevo ? '<div class="seg" id="cb-alc"><button data-a="parr">Párrafo entero</button><button data-a="linea">Solo la línea</button></div>' : ""}
      <textarea id="cb-txt" rows="5" autocapitalize="sentences" spellcheck="true"></textarea>
      <div class="fila-cb">
        <span>Tamaño</span><button class="redondo" id="cb-menos" aria-label="Más chico">${svg('<path d="M5 12h14"/>')}</button>
        <b id="cb-tam"></b><button class="redondo" id="cb-mas" aria-label="Más grande">${svg('<path d="M12 5v14M5 12h14"/>')}</button>
        <button class="suave" id="cb-neg"><b>N</b> Negrita</button>
      </div>
      <p class="ayuda-cb">Letra parecida a la original (${b.fam === "Times" ? "con serifa" : b.fam === "Courier" ? "de máquina" : "sin serifa"}). Al guardar, el texto viejo se borra de verdad.</p>`,
    botones: [...(nuevo ? [] : [["quitar", "Dejar el original"]]), ["no", "Cancelar"], ["ok", "Aplicar", true]],
    alAbrir: (d) => {
      const ta = d.querySelector("#cb-txt");
      const pintar = () => {
        d.querySelector("#cb-tam").textContent = (Math.round(tam * 10) / 10).toString().replace(".", ",");
        d.querySelector("#cb-neg").classList.toggle("sel", negrita);
        for (const x of d.querySelectorAll("#cb-alc button")) x.classList.toggle("sel", x.dataset.a === alcance);
        Object.assign(ta.style, { fontFamily: cssFam[b.fam], fontWeight: negrita ? 700 : 400, fontStyle: b.cursiva ? "italic" : "normal" });
      };
      ta.value = txt;
      ta.oninput = () => { txt = ta.value; };
      d.querySelector("#cb-menos").onclick = () => { tam = Math.max(4, Math.round((tam - 0.5) * 10) / 10); pintar(); };
      d.querySelector("#cb-mas").onclick = () => { tam = Math.min(96, Math.round((tam + 0.5) * 10) / 10); pintar(); };
      d.querySelector("#cb-neg").onclick = () => { negrita = !negrita; pintar(); };
      for (const x of d.querySelectorAll("#cb-alc button")) {
        x.onclick = () => {
          if (alcance === x.dataset.a) return;
          const viejo = b.orig;
          alcance = x.dataset.a; c.alcance = alcance; b = baseCambio(c);
          if (txt === viejo) { txt = b.orig; ta.value = txt; } // si no lo habia tocado, muestra el nuevo alcance
          tam = b.tam; negrita = b.negrita;
          pintar();
        };
      }
      pintar();
      setTimeout(() => { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }, 60);
    },
  });
  if (r === "quitar") { quitarCambio(t, c); return; }
  if (r !== "ok") return;
  if (nuevo && txt === b.orig && tam === b.tam && negrita === b.negrita) return; // sin cambios
  Object.assign(c, b, { alcance, txt, tam, negrita });
  if (nuevo) {
    // si el nuevo pisa uno anterior en la misma pagina, el anterior se reemplaza
    t.cambios = t.cambios.filter((o) => !(o.pag === c.pag && Math.max(o.rect[0], c.rect[0]) < Math.min(o.rect[2], c.rect[2]) && Math.max(o.rect[1], c.rect[1]) < Math.min(o.rect[3], c.rect[3])));
    t.cambios.push(c);
    t.rehacerCambios = [];
  }
  t.cambioSel = c;
  marcarModificado(t, true);
  dibujarCambios(t);
}
function quitarCambio(t, c) {
  t.cambios = t.cambios.filter((x) => x !== c);
  if (t.cambioSel === c) t.cambioSel = null;
  if (!t.firmas.length && !t.dibujos.length && !t.cambios.length && !t.editado) marcarModificado(t, false);
  dibujarCambios(t);
}
function deshacerCambio() {
  const t = tabAct(); const c = t?.cambios.at(-1);
  if (!c) return;
  quitarCambio(t, c);
  (t.rehacerCambios ||= []).push(c);
  estadoBotonesCambio(t);
}
function rehacerCambio() {
  const t = tabAct(); const c = t?.rehacerCambios?.pop();
  if (!c) return;
  t.cambios.push(c); t.cambioSel = c;
  marcarModificado(t, true);
  dibujarCambios(t);
}
function quitarCambioSel() {
  const t = tabAct();
  if (t?.cambioSel) quitarCambio(t, t.cambioSel);
}
function estadoBotonesCambio(t) {
  if (!t || modo !== "marcar" || marcarTipo !== "cambiar") return;
  $("m-deshacer").disabled = !t.cambios.length;
  $("m-rehacer").disabled = !t.rehacerCambios?.length;
  $("m-borrar").disabled = !t.cambioSel;
}

// vista previa: tapa el texto viejo y muestra el nuevo con una letra parecida
function dibujarCambios(t) {
  const capa = t.cont.querySelector(".capa-firmas");
  capa.querySelectorAll(".cambio-en-pag").forEach((x) => x.remove());
  for (const c of t.cambios) {
    const el = document.createElement("div");
    el.className = "cambio-en-pag" + (c === t.cambioSel ? " edit" : "");
    const tapa = document.createElement("div");
    tapa.className = "tapa";
    const txt = document.createElement("div");
    txt.className = "txt";
    txt.textContent = c.txt;
    const [r, g, bl] = (c.color || [0, 0, 0]).map((v) => Math.round(v * 255));
    Object.assign(txt.style, { fontFamily: cssFam[c.fam], fontWeight: c.negrita ? 700 : 400, fontStyle: c.cursiva ? "italic" : "normal",
      color: `rgb(${r},${g},${bl})`, whiteSpace: c.ajustar ? "pre-wrap" : "pre" });
    el.append(tapa, txt);
    el.addEventListener("click", (e) => {
      if (modo !== "marcar" || marcarTipo !== "cambiar") return;
      e.stopPropagation();
      t.cambioSel = c;
      dibujarCambios(t);
      editarCambio(t, c);
    });
    c.el = el;
    capa.append(el);
  }
  ubicarCambios(t, true);
  estadoBotonesCambio(t);
}
function ubicarCambios(t, ya = false) {
  const hacer = () => {
    for (const c of t.cambios) {
      const pv = t.viewer.getPageView(c.pag - 1);
      if (!pv || !c.el) continue;
      const d = pv.div;
      const [W] = tamPag(pv);
      const s = d.offsetWidth / W; // puntos -> pixeles en pantalla
      const ox = d.offsetLeft, oy = d.offsetTop;
      const [tapa, txt] = c.el.children;
      Object.assign(tapa.style, { left: ox + (c.rect[0] - 1) * s + "px", top: oy + (c.rect[1] - 1) * s + "px",
        width: (c.rect[2] - c.rect[0] + 2) * s + "px", height: (c.rect[3] - c.rect[1] + 2) * s + "px" });
      const vert = Math.abs(c.dir[1]) > Math.abs(c.dir[0]);
      const ancho = (vert ? c.rect[3] - c.rect[1] : c.rect[2] - c.rect[0]) + 1;
      const ang = Math.atan2(c.dir[1], c.dir[0]);
      const alinear = !vert && c.dir[0] > 0 && c.alin && c.alin !== "izq"; // v1.7: centrado, derecha, justificado
      Object.assign(txt.style, {
        // un solo renglon centrado o a la derecha: caja ancha para que crezca parejo hacia los dos lados (o hacia la izquierda)
        left: ox + (alinear && !c.ajustar && c.alin !== "just" ? (c.alin === "centro" ? (c.rect[0] + c.rect[2]) / 2 * s - 1500 : c.rect[2] * s - 3000)
          : (alinear ? c.rect[0] * s : c.x0 * s)) + "px",
        top: oy + c.base * s + "px", fontSize: c.tam * s + "px", lineHeight: c.inter * s + "px",
        width: alinear && !c.ajustar && c.alin !== "just" ? "3000px" : c.ajustar || alinear ? ancho * s + "px" : "auto",
        textAlign: alinear ? { centro: "center", der: "right", just: "justify" }[c.alin] : "left", textAlignLast: c.alin === "just" ? "left" : "auto",
        whiteSpace: alinear && !c.ajustar ? "pre" : txt.style.whiteSpace,
        // el origen es la base del primer renglon (como en el PDF)
        transform: `rotate(${ang}rad) translateY(${-(c.inter * s) / 2 - c.tam * s * 0.32}px)`,
      });
    }
  };
  if (ya) { hacer(); return; }
  cancelAnimationFrame(t.rafCambios);
  t.rafCambios = requestAnimationFrame(hacer);
}

// pdf-lib (para estampar firmas y sellos) se carga recien al guardar con firma: la app abre mas rapido
let promesaPdfLib = null;
function cargarPdfLib() {
  if (window.PDFLib) return Promise.resolve(window.PDFLib);
  promesaPdfLib ||= new Promise((res, rej) => {
    const sc = document.createElement("script");
    sc.src = "lib/pdf-lib.min.js";
    sc.onload = () => res(window.PDFLib);
    sc.onerror = () => { promesaPdfLib = null; rej(new Error("No se pudo cargar pdf-lib")); };
    document.head.append(sc);
  });
  return promesaPdfLib;
}
async function pngDe(src) {
  const img = await cargarImagen(src);
  const cv = document.createElement("canvas");
  cv.width = img.naturalWidth; cv.height = img.naturalHeight;
  cv.getContext("2d").drawImage(img, 0, 0);
  const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
  return new Uint8Array(await blob.arrayBuffer());
}
// estampa firmas y sellos en el PDF (los dibujados quedan vectoriales, nitidos a cualquier zoom)
async function estamparFirmas(t, datos, lista = t.firmas) {
  const L = await cargarPdfLib();
  const doc = await L.PDFDocument.load(datos, { updateMetadata: false });
  for (const fi of lista) {
    const pag = await t.pdf.getPage(fi.pag);
    const vp = pag.getViewport({ scale: 1 });
    const x0 = fi.x * vp.width, y0 = fi.y * vp.height;
    const w = fi.w * vp.width, h = w * fi.f.h / fi.f.w;
    // v1.7: girada alrededor de su centro (como se ve)
    const ang = (fi.giro || 0) * Math.PI / 180, ccx = x0 + w / 2, ccy = y0 + h / 2;
    const gp = (px, py) => vp.convertToPdfPoint(ccx + (px - ccx) * Math.cos(ang) - (py - ccy) * Math.sin(ang),
      ccy + (px - ccx) * Math.sin(ang) + (py - ccy) * Math.cos(ang));
    const TL = gp(x0, y0), TR = gp(x0 + w, y0), BL = gp(x0, y0 + h);
    const hoja = doc.getPage(fi.pag - 1);
    const poner = (...ops) => { // v1.7: delante (al final) o detras del texto (al principio de la hoja)
      if ((fi.op ?? 1) < 1) {
        const gs = doc.context.register(doc.context.obj({ Type: "ExtGState", CA: fi.op, ca: fi.op }));
        ops.splice(1, 0, L.setGraphicsState(hoja.node.newExtGState("GSo", gs)));
      }
      if (!fi.detras) { hoja.pushOperators(...ops); return; }
      const ref = doc.context.register(doc.context.contentStream(ops));
      const viejo = hoja.node.get(L.PDFName.of("Contents"));
      const lista = viejo instanceof L.PDFArray ? viejo.asArray() : viejo ? [viejo] : [];
      hoja.node.set(L.PDFName.of("Contents"), doc.context.obj([ref, ...lista]));
    };
    if (fi.f.tipo === "imagen") { // imagen con fondo transparente: se dibuja en su caja
      const png = await pngDe(imgDe(fi.f));
      const im = await doc.embedPng(png);
      const nombre = hoja.node.newXObject("Firma", im.ref);
      poner(L.pushGraphicsState(),
        L.concatTransformationMatrix(TR[0] - TL[0], TR[1] - TL[1], -(BL[0] - TL[0]), -(BL[1] - TL[1]), BL[0], BL[1]),
        L.drawObject(nombre), L.popGraphicsState());
      continue;
    }
    const s = w / fi.f.w; // unidades de la firma -> puntos de pagina
    const a = (TR[0] - TL[0]) / fi.f.w, b = (TR[1] - TL[1]) / fi.f.w, c = (BL[0] - TL[0]) / fi.f.h, d = (BL[1] - TL[1]) / fi.f.h;
    const hex = fi.f.color.replace("#", "");
    const [r, g, bl] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    const ops = [L.pushGraphicsState(), L.concatTransformationMatrix(a, b, c, d, TL[0], TL[1]),
      L.setLineWidth(Math.max(fi.f.grosor, 0.7 / s)), L.setLineCap(L.LineCapStyle.Round), L.setLineJoin(L.LineJoinStyle.Round),
      L.setStrokingRgbColor(r, g, bl)];
    if ((fi.f.op ?? 1) < 1) { // transparencia de la pluma
      const gs = doc.context.register(doc.context.obj({ Type: "ExtGState", CA: fi.f.op, ca: fi.f.op }));
      ops.splice(1, 0, L.setGraphicsState(hoja.node.newExtGState("GS", gs)));
    }
    for (const p of fi.f.trazos) {
      ops.push(L.moveTo(p[0], p[1]));
      if (p.length < 4) { ops.push(L.lineTo(p[0] + 0.01, p[1])); continue; }
      let px = p[0], py = p[1];
      for (let i = 2; i < p.length - 2; i += 2) {
        const qx = p[i], qy = p[i + 1], ex = (p[i] + p[i + 2]) / 2, ey = (p[i + 1] + p[i + 3]) / 2;
        // curva cuadratica -> cubica
        ops.push(L.appendBezierCurve(px + 2 / 3 * (qx - px), py + 2 / 3 * (qy - py), ex + 2 / 3 * (qx - ex), ey + 2 / 3 * (qy - ey), ex, ey));
        px = ex; py = ey;
      }
      ops.push(L.lineTo(p[p.length - 2], p[p.length - 1]));
    }
    ops.push(L.stroke(), L.popGraphicsState());
    poner(...ops);
  }
  return await doc.save({ useObjectStreams: true });
}

// ---------------------------------------------------------------- guardar y compartir
async function bytesFinales(t) {
  if (modo === "marcar") salirDeModo();
  let datos = t.editado ? await t.pdf.saveDocument() : await t.pdf.getData();
  if (t.cambios.length) {
    try {
      const E = await cargarEditor();
      datos = E.aplicar(datos, t.cambios.map(datosCambio));
    } catch (e) {
      console.error(e);
      throw new Error(/password|encrypt/i.test(String(e)) ? "Este PDF está protegido y no se puede cambiar el texto." : "No se pudo cambiar el texto del PDF.");
    }
  }
  if (t.firmas.length || t.dibujos.length) {
    try {
      datos = await estamparFirmas(t, datos, [...dibujosComoFirmas(t), ...t.firmas]);
    } catch (e) {
      console.error(e);
      throw new Error(/encrypt/i.test(String(e)) ? "Este PDF está protegido y no se puede firmar." : "No se pudo poner la firma en el PDF.");
    }
  }
  return datos;
}

const escrituras = new Map();
function a64(u8) {
  let s = "";
  for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
  return btoa(s);
}
// manda los bytes a Android por partes y espera el resultado
function escribirNativo(datos, modoEsc, t, nombre) {
  return new Promise((resolve) => {
    const token = AN.nuevaEscritura();
    const PARTE = 3 * 262144;
    for (let i = 0; i < datos.length; i += PARTE) {
      if (!AN.escribirParte(token, a64(datos.subarray(i, i + PARTE)))) { resolve({ ok: false, msg: "No hay espacio para guardar." }); return; }
    }
    escrituras.set(token, resolve);
    AN.terminarEscritura(token, modoEsc, t.idNativo || "", nombre);
  });
}
function nombreCopia(n) { return n.replace(/(\.pdf)?$/i, " (PdFOL).pdf"); }

async function guardar(como) {
  const t = tabAct();
  if (!t) return false;
  if (!t.modificado && como !== "copia") { aviso("No hay cambios para guardar."); return true; }
  aviso("Guardando…", 20000);
  let datos;
  try { datos = await bytesFinales(t); } catch (e) { aviso(e.message || "No se pudo guardar."); return false; }
  const pag = t.viewer.currentPageNumber;
  const esc = t.ajuste === "pagina" ? "page-fit" : t.ajuste ? "page-width" : t.viewer.currentScaleValue;
  if (!AN) { // navegador (pruebas): se descarga
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([datos], { type: "application/pdf" }));
    a.download = como === "copia" ? nombreCopia(t.nombre) : t.nombre;
    a.click();
    await abrirDoc({ nombre: t.nombre, datos: datos.slice(), pagina: pag, escala: esc }, { reemplazar: t });
    aviso("PDF guardado.");
    return true;
  }
  let modoEsc = como === "copia" || !t.escribible || !t.idNativo ? "copia" : "original";
  let r = await escribirNativo(datos, modoEsc, t, modoEsc === "copia" ? nombreCopia(t.nombre) : t.nombre);
  if (!r.ok && r.msg === "sinpermiso") {
    $("toast").hidden = true;
    const q = await dialogo({
      titulo: "No se puede guardar encima",
      texto: "La app desde donde abriste este PDF no deja modificarlo. Guardá una copia con las marcas y firmas.",
      botones: [["no", "Cancelar"], ["copia", "Guardar copia", true]],
    });
    if (q !== "copia") return false;
    aviso("Guardando…", 20000);
    t.escribible = false;
    r = await escribirNativo(datos, "copia", t, nombreCopia(t.nombre));
  }
  if (!r.ok) { aviso(r.msg === "cancelado" ? "No se guardó." : (r.msg || "No se pudo guardar.")); return false; }
  const ex = r.extra || {};
  await abrirDoc({
    nombre: ex.nombre || t.nombre, idNativo: ex.id || t.idNativo, uri: ex.uri || t.uri, persistente: ex.persistente,
    escribible: ex.id ? true : t.escribible, pagina: pag, escala: esc,
  }, { reemplazar: t });
  aviso(ex.nombre && ex.nombre !== t.nombre ? `Guardado como «${ex.nombre}».` : "PDF guardado.");
  return true;
}

async function compartir() {
  const t = tabAct();
  if (!t) return;
  let datos;
  try { datos = t.modificado ? await bytesFinales(t) : await t.pdf.getData(); } catch (e) { aviso(e.message); return; }
  if (!AN) {
    const file = new File([datos], t.nombre, { type: "application/pdf" });
    if (navigator.canShare?.({ files: [file] })) navigator.share({ files: [file] }).catch(() => {});
    else aviso("Compartir funciona en la app de Android.");
    return;
  }
  const r = await escribirNativo(datos, "compartir", t, t.nombre);
  if (!r.ok) aviso(r.msg || "No se pudo compartir.");
}

// ---------------------------------------------------------------- recientes (solo los que Android deja volver a abrir)
function anotarReciente(nombre, uri) {
  prefs.recientes = [{ nombre, uri, fecha: Date.now() }, ...prefs.recientes.filter((r) => r.uri !== uri)].slice(0, 8);
  guardarPrefs();
}
function dibujarRecientes() {
  const c = $("recientes");
  c.innerHTML = "";
  if (!AN || !prefs.recientes.length) return;
  c.insertAdjacentHTML("beforeend", "<h2>Recientes</h2>");
  for (const r of prefs.recientes) {
    const b = document.createElement("button");
    b.className = "reciente";
    b.innerHTML = `${svg(ICO.doc, 'class="ic-doc"')}<div><div class="r-nom"></div><div class="r-fecha"></div></div>`;
    b.querySelector(".r-nom").textContent = r.nombre;
    b.querySelector(".r-fecha").textContent = new Date(r.fecha).toLocaleDateString("es", { day: "numeric", month: "short", year: "numeric" });
    b.onclick = async () => {
      let d = null;
      try { d = JSON.parse(AN.reabrir(r.uri) || "null"); } catch (e) { /* nada */ }
      if (!d) {
        aviso("Ese archivo ya no está disponible.");
        prefs.recientes = prefs.recientes.filter((x) => x !== r); guardarPrefs(); dibujarRecientes();
        return;
      }
      await abrirDoc({ nombre: d.nombre, idNativo: d.id, uri: r.uri, persistente: true, escribible: d.escribible });
    };
    c.append(b);
  }
}

// ---------------------------------------------------------------- apariencia, novedades, acerca de, actualizaciones
const TEMAS_FABRICA = {"Fluent": {"nombre": "Fluent", "version": 1, "solo_oscuro": false, "colores": {"lat_ini": ["#F3F6FA", "#20252D"], "lat_fin": ["#E3E9F2", "#1A1E25"], "lat_sel": ["#D3DEF2", "#2C3A55"], "fondo": ["#EEF2F7", "#1B1F27"], "tarjeta": ["#FFFFFF", "#242A33"], "borde": ["#D8E0EA", "#333B47"], "linea": ["#E5EAF1", "#2C333D"], "texto": ["#1B2433", "#E8ECF2"], "texto2": ["#64748B", "#98A3B3"], "acento": ["#2563EB", "#4C8DF6"], "acento_h": ["#1D4ED8", "#3B7BE6"], "suave": ["#E8EEF8", "#2B323D"], "suave_h": ["#DBE5F5", "#343C48"], "campo": ["#F5F7FB", "#1F242C"]}, "iconos": {"estilo": "fluent"}}, "Profesional": {"nombre": "Profesional", "version": 1, "solo_oscuro": false, "colores": {"lat_ini": ["#1E2A44", "#1E2A44"], "lat_fin": ["#E5E7EB", "#161B26"], "lat_sel": ["#DBE4F3", "#2A3752"], "fondo": ["#F3F4F6", "#161B26"], "tarjeta": ["#FFFFFF", "#1E2533"], "borde": ["#E5E7EB", "#2E3747"], "linea": ["#EEF0F3", "#283040"], "texto": ["#111827", "#E5E9F0"], "texto2": ["#6B7280", "#97A1B2"], "acento": ["#1E40AF", "#5B84E8"], "acento_h": ["#1E3A8A", "#4A73D6"], "suave": ["#EEF2F7", "#263042"], "suave_h": ["#E2E8F0", "#2F3A4F"], "campo": ["#F9FAFB", "#1A202C"], "barra_txt": ["#FFFFFF", "#FFFFFF"]}, "iconos": {"estilo": "profesional"}}, "Grafito": {"nombre": "Grafito", "version": 1, "solo_oscuro": false, "colores": {"lat_ini": ["#E9EBEF", "#14171C"], "lat_fin": ["#DADDE3", "#111318"], "lat_sel": ["#D0D6E2", "#2E3440"], "fondo": ["#F2F3F5", "#14171C"], "tarjeta": ["#FFFFFF", "#1E222A"], "borde": ["#DCDFE5", "#2A2F38"], "linea": ["#E8EAEE", "#23272F"], "texto": ["#1C1F24", "#E6E9EF"], "texto2": ["#6B7280", "#9AA3B2"], "acento": ["#3F6FD8", "#5B8DEF"], "acento_h": ["#335FC0", "#4A7BDC"], "suave": ["#E9ECF1", "#252A33"], "suave_h": ["#DEE2E9", "#2E3440"], "campo": ["#F6F7F9", "#191C22"]}, "iconos": {"estilo": "grafito"}}, "Negro": {"nombre": "Negro", "version": 1, "solo_oscuro": true, "colores": {"lat_ini": ["#000000", "#000000"], "lat_fin": ["#000000", "#000000"], "lat_sel": ["#1F1F1F", "#1F1F1F"], "fondo": ["#000000", "#000000"], "tarjeta": ["#0E0E0E", "#0E0E0E"], "borde": ["#262626", "#262626"], "linea": ["#1A1A1A", "#1A1A1A"], "texto": ["#F5F5F5", "#F5F5F5"], "texto2": ["#A3A3A3", "#A3A3A3"], "acento": ["#3B82F6", "#3B82F6"], "acento_h": ["#2563EB", "#2563EB"], "suave": ["#1A1A1A", "#1A1A1A"], "suave_h": ["#262626", "#262626"], "campo": ["#0A0A0A", "#0A0A0A"], "barra_txt": ["#FFFFFF", "#FFFFFF"]}, "iconos": {"estilo": "negro"}}};

// ---------------------------------------------------------------- v1.9: temas (los mismos de PdFOL de Windows) y tienda
// Un tema: colores [claro, oscuro] + estilo de iconos (clasico, fluent, profesional, grafito, negro) con sus ajustes.
// Los de la tienda estan en GitHub (temas/indice.json) y se guardan en el telefono: funcionan sin conexion.
const URL_TEMAS = "https://raw.githubusercontent.com/realmenes-gif/PdFOL/main/temas/";
const FORMATO_TEMA = 1;
const ESTILOS_ICONO = ["clasico", "fluent", "profesional", "grafito", "negro"];
const CLAVES_TEMA = ["lat_ini", "lat_fin", "lat_sel", "fondo", "tarjeta", "borde", "linea", "texto", "texto2", "acento",
  "acento_h", "suave", "suave_h", "campo"];
const TEMAS_CSS = { azul: "Azul gris", verde: "Verde gris" }; // los de siempre (en app.css)
let temasInstalados = {};
try { temasInstalados = JSON.parse(localStorage.getItem("pdfol_temas") || "{}") || {}; } catch (e) { temasInstalados = {}; }
function guardarTemasInstalados() { try { localStorage.setItem("pdfol_temas", JSON.stringify(temasInstalados)); } catch (e) { /* nada */ } }
const esHex = (v) => typeof v === "string" && /^#[0-9a-fA-F]{6}$/.test(v);
function validarTema(d) {
  if (!d || typeof d !== "object" || typeof d.nombre !== "string" || !d.nombre.trim()) throw new Error("el archivo no es un tema de PdFOL");
  if ((d.formato || 1) > FORMATO_TEMA || (d.minimo_android && compararVersion(d.minimo_android, VERSION) > 0)) {
    throw new Error(`necesita PdFOL para ${PLAT} ${d.minimo_android || "más nuevo"} (Buscar actualizaciones)`);
  }
  const col = d.colores || {};
  for (const k of CLAVES_TEMA) {
    let v = col[k];
    if (typeof v === "string") v = [v, v];
    if (!Array.isArray(v) || v.length !== 2 || !v.every(esHex)) throw new Error(`color «${k}» no válido`);
  }
  const est = d.iconos?.estilo || "clasico";
  if (!ESTILOS_ICONO.includes(est)) throw new Error(`usa íconos «${est}», que esta versión no sabe dibujar (Buscar actualizaciones)`);
  return d;
}
function todosLosTemas() { // nombre -> tema (los de la tienda reemplazan a uno de fabrica con el mismo nombre)
  const t = {};
  for (const n of Object.values(TEMAS_CSS)) t[n] = null;
  Object.assign(t, TEMAS_FABRICA);
  for (const [n, d] of Object.entries(temasInstalados)) { try { t[n] = validarTema(d); } catch (e) { /* para otra version */ } }
  return t;
}
function temaActual() { // {nombre, datos|null (css)}
  const n = TEMAS_CSS[prefs.tema] || prefs.tema;
  const todos = todosLosTemas();
  if (!(n in todos)) return { nombre: "Azul gris", datos: null };
  return { nombre: n, datos: todos[n] };
}
const pe = (nombre, def) => { const v = temaActual().datos?.iconos?.[nombre]; return v === undefined || v === null ? def : v; };
function aclararHex(h, k) {
  const n = parseInt(h.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = (v) => Math.round(v + (255 - v) * k);
  return "#" + [f(r), f(g), f(b)].map((v) => v.toString(16).padStart(2, "0")).join("");
}
function girarTono(h, giro) { // para el degradado del tema Negro
  const n = parseInt(h.slice(1), 16);
  let r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  let hh = 0, s = 0;
  if (mx !== mn) {
    const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hh /= 6;
  }
  hh = (hh + giro) % 1; s = Math.max(s, 0.65); const L = Math.min(Math.max(l, 0.55), 0.68);
  const q = L < 0.5 ? L * (1 + s) : L + s - L * s, p = 2 * L - q;
  const c = (t) => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return "#" + [c(hh + 1 / 3), c(hh), c(hh - 1 / 3)].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("");
}
function aplicarColoresTema() {
  const { datos } = temaActual();
  const st = raiz.style;
  for (const k of CLAVES_TEMA) st.removeProperty("--" + k.replace("_", "-"));
  st.removeProperty("--hoja-fondo");
  delete raiz.dataset.ic;
  delete raiz.dataset.barra;
  for (const p of ["--ic-radio", "--ic-op", "--ic-fondo", "--barra-txt"]) st.removeProperty(p);
  if (!datos) return;
  const i = esOscuro() ? 1 : 0;
  for (const k of CLAVES_TEMA) { let v = datos.colores[k]; if (typeof v === "string") v = [v, v]; st.setProperty("--" + k.replace("_", "-"), v[i]); }
  // el fondo detras de las hojas: un poco mas oscuro que el fondo
  const f = datos.colores.fondo[i], n = parseInt(f.slice(1), 16), k = esOscuro() ? 0.82 : 0.94;
  st.setProperty("--hoja-fondo", "#" + [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k).toString(16).padStart(2, "0")).join(""));
  // un tema con franja de titulo oscura (barra_txt, como Profesional): en Android toda la barra va de ese color
  if (datos.colores.barra_txt) {
    raiz.dataset.barra = "oscura";
    const bt = datos.colores.barra_txt;
    st.setProperty("--barra-txt", Array.isArray(bt) ? bt[i] : bt);
  }
  const ic = datos.iconos || {};
  raiz.dataset.ic = ic.estilo || "clasico";
  if (ic.radio !== undefined) st.setProperty("--ic-radio", `${Math.max(0, Math.min(0.5, +ic.radio)) * 100}%`);
  if (ic.opacidad !== undefined) st.setProperty("--ic-op", `${Math.round(Math.max(0, Math.min(255, +ic.opacidad)) / 255 * 100)}%`);
  if (ic.fondo_icono) { const v = Array.isArray(ic.fondo_icono) ? ic.fondo_icono[i] : ic.fondo_icono; if (esHex(v)) st.setProperty("--ic-fondo", v); }
}
// el icono de una accion segun el estilo del tema
function iconoAccion(a) {
  const est = raiz.dataset.ic || "clasico", osc = esOscuro();
  let c = a.c || "transparent";
  const ic = temaActual().datos?.iconos || {};
  if (ic.colores && esHex(ic.colores[a.k])) c = ic.colores[a.k];
  const mono = ic.mono ?? (est === "profesional" ? ["#1E3A5F", "#A9BCE6"] : null);
  const viva = ic.viva ?? (est === "negro" ? ["#38BDF8", "#A78BFA", "#F472B6", "#34D399", "#FBBF24", "#FB7185", "#22D3EE", "#818CF8"] : null);
  if (a.k === "mas" || c === "transparent") return `<span class="ic">${svg(a.i)}</span>`;
  const verde = a.k === "guardar" && c === "#16A34A";
  if (mono && !verde) c = raiz.dataset.barra === "oscura" ? "#C7D5F2" : Array.isArray(mono) ? mono[osc ? 1 : 0] : mono;
  else if (viva && (c === "#64748B" || c === "#94A3B8")) c = viva[[...a.k].reduce((s, ch) => s + ch.charCodeAt(0), 0) % viva.length];
  const acl = +(ic.aclarar_oscuro ?? (est === "grafito" ? 0.3 : 0));
  if (acl && osc && esHex(c)) c = aclararHex(c, acl);
  if (est === "negro") { // trazo y borde en degradado de dos colores
    const c1 = girarTono(c, 0), c2 = girarTono(c, +(ic.tono ?? 0.13)), id = "gr-" + a.k;
    const p = svg(`<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>${a.i}`, `style="stroke:url(#${id})"`);
    return `<span class="ic" style="--c:${c1};--c2:${c2}">${p}</span>`;
  }
  return `<span class="ic" style="--c:${c}">${svg(a.i)}</span>`;
}
// ---- Apariencia y tienda
function dialogoApariencia() {
  const todos = todosLosTemas(), act = temaActual().nombre;
  const muestra = (n) => {
    const d = todos[n];
    if (!d) return n === "Verde gris" ? "#9FB0A6" : "#4C6F9F";
    const i = (d.solo_oscuro || esOscuro()) ? 1 : 0;
    return `linear-gradient(135deg, ${d.colores.lat_ini[i]} 0 50%, ${d.colores.acento[i]} 50% 100%)`;
  };
  const opTema = (n) => `<button class="opcion${n === act ? " sel" : ""}" data-g="tema" data-v="${n}"><span class="muestra" style="background:${muestra(n)}"></span><span>${n}</span></button>`;
  const op = (grupo, val, txt) => `<button class="opcion${prefs[grupo] === val ? " sel" : ""}" data-g="${grupo}" data-v="${val}"><span>${txt}</span></button>`;
  dialogo({
    titulo: "Apariencia",
    html: `<p>Tema</p><div class="opciones temas">${Object.keys(todos).map(opTema).join("")}</div>
      <button class="suave tienda-b" id="b-tienda">${svg(ICO.apariencia)}<span>Tienda de temas</span></button>
      <p class="ayuda-tienda">Temas nuevos sin actualizar la app. Internet solo para verlos y bajarlos.</p>
      <p style="margin-top:14px">Modo</p><div class="opciones">${op("modo", "auto", "Automático (como el teléfono)")}${op("modo", "claro", "Claro")}${op("modo", "oscuro", "Oscuro")}</div>
      ${todos[act]?.solo_oscuro ? '<p class="ayuda-tienda">Este tema siempre se ve en oscuro.</p>' : ""}`,
    botones: [["ok", "Listo", true]],
    alAbrir: (d) => {
      d.querySelectorAll(".opcion").forEach((b) => {
        b.onclick = () => {
          const v = b.dataset.v;
          prefs[b.dataset.g] = b.dataset.g === "tema" ? (Object.keys(TEMAS_CSS).find((k) => TEMAS_CSS[k] === v) || v) : v;
          guardarPrefs(); aplicarTema(); dibujarAcciones();
          d.querySelectorAll(`.opcion[data-g="${b.dataset.g}"]`).forEach((x) => x.classList.toggle("sel", x === b));
        };
      });
      d.querySelector("#b-tienda").onclick = () => { cerrarCapas(); tiendaTemas(); };
    },
  });
}
async function bajarTema(nombre, binario) {
  const r = await fetch(URL_TEMAS + nombre + "?v=" + Math.floor(Date.now() / 60000), { cache: "no-store" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return binario ? r.blob() : r.json();
}
async function tiendaTemas() {
  dialogo({ titulo: "Tienda de temas", html: '<div id="tienda" class="tienda"><p class="ayuda-tienda">Buscando temas…</p></div>', botones: [["ok", "Listo", true]] });
  const caja = $("tienda");
  let indice;
  try { indice = await bajarTema("indice.json"); } catch (e) {
    if (caja?.isConnected) caja.innerHTML = '<p class="ayuda-tienda">No se pudo abrir la tienda. Revisá la conexión a internet y probá de nuevo.</p>';
    return;
  }
  if (!caja?.isConnected) return;
  const lista = (indice.temas || []).filter((e) => e && e.archivo);
  if (!lista.length) { caja.innerHTML = '<p class="ayuda-tienda">Todavía no hay temas publicados.</p>'; return; }
  caja.innerHTML = "";
  for (const e of lista) {
    const tarj = document.createElement("div");
    tarj.className = "tienda-tema";
    tarj.innerHTML = `<img alt="" loading="lazy"><div class="tienda-fila"><b></b><button class="primario"></button><button class="suave quitar">Quitar</button></div><p class="ayuda-tienda"></p>`;
    if (e.vista) tarj.querySelector("img").src = URL_TEMAS + e.vista; else tarj.querySelector("img").remove();
    tarj.querySelector("b").textContent = e.nombre || "?";
    const bI = tarj.querySelector(".primario"), bQ = tarj.querySelector(".quitar"), pD = tarj.querySelector("p");
    const pintar = () => {
      const ins = temasInstalados[e.nombre], v = +e.version || 1;
      let est = "nuevo";
      if (ins) est = (+ins.version || 1) >= v ? "instalado" : "actualizar";
      else if (TEMAS_FABRICA[e.nombre] || Object.values(TEMAS_CSS).includes(e.nombre)) est = v <= 1 ? "incluido" : "actualizar";
      bI.textContent = { nuevo: "Instalar", instalado: "Instalado ✓", incluido: "Incluido ✓", actualizar: "Actualizar" }[est];
      bI.disabled = est === "instalado" || est === "incluido";
      bQ.hidden = !ins;
      pD.textContent = e.descripcion || "";
      if (e.minimo_android && compararVersion(e.minimo_android, VERSION) > 0) {
        bI.textContent = "Necesita actualizar"; bI.disabled = true;
        pD.textContent = `Este tema necesita PdFOL para ${PLAT} ${e.minimo_android} o más nuevo.`;
      }
    };
    bI.onclick = async () => {
      bI.disabled = true; bI.textContent = "Instalando…";
      try {
        const d = validarTema(await bajarTema(e.archivo));
        temasInstalados[d.nombre] = d; guardarTemasInstalados();
        pintar();
        const r = await dialogo({ titulo: "Tienda de temas", texto: `«${d.nombre}» quedó instalado. ¿Usarlo ahora?`, botones: [["no", "Ahora no"], ["si", "Usarlo", true]] });
        if (r === "si") { prefs.tema = d.nombre; guardarPrefs(); aplicarTema(); dibujarAcciones(); aviso(`Tema: ${d.nombre}`); }
      } catch (er) { pD.textContent = "No se pudo instalar: " + (er.message || er); pintar(); bI.disabled = false; }
    };
    bQ.onclick = () => {
      delete temasInstalados[e.nombre]; guardarTemasInstalados();
      if (temaActual().nombre !== (TEMAS_CSS[prefs.tema] || prefs.tema)) { prefs.tema = "azul"; guardarPrefs(); }
      aplicarTema(); dibujarAcciones(); pintar();
    };
    pintar();
    caja.append(tarj);
  }
}

function htmlCambios(lista) {
  return lista.map(([v, items]) => `<div class="ver-tit">v${v}</div><ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul>`).join("");
}
function verNovedades() {
  dialogo({ titulo: "Novedades de PdFOL", html: htmlCambios(CAMBIOS), botones: [["ok", "Listo", true]] });
}
function acercaDe() {
  dialogo({
    titulo: `PdFOL v${VERSION} para ${PLAT}`,
    html: `<p>Visor de PDF: buscar, marcar y firmar.<br><b>by Meneses999</b></p>
      <p>Las firmas quedan dibujadas en el PDF (firma manuscrita, no certificado digital).</p>
      <p style="font-size:12px">Usa pdf.js (Mozilla, licencia Apache 2.0), pdf-lib (licencia MIT) y MuPDF (Artifex, licencia AGPL 3.0) para cambiar texto.</p>${htmlCambios(CAMBIOS.slice(0, 1))}
      <div class="ver-tit">Diagnóstico</div><pre style="white-space:pre-wrap;font-size:11px;color:var(--texto2);margin:4px 0 0">${textoDiag()}</pre>`,
    botones: [["ok", "Cerrar", true]],
  });
}
function textoDiag() {
  let java = "", tel = "";
  try { java = AN?.ultimoError ? AN.ultimoError() : ""; tel = AN?.telefono ? AN.telefono() : ""; } catch (e) { /* nada */ }
  const chrome = (navigator.userAgent.match(/Chrome\/([\d.]+)/) || [])[1] || "?";
  const lineas = [
    `Teléfono: ${tel || "?"} · WebView ${chrome}`,
    `Dibujo rápido: ${NATIVO_DISPONIBLE ? (NATIVO ? "prendido" : "apagado") : "no disponible"}`,
    `Hojas del motor: ${diag.ok} bien, ${diag.err} con error, ${diag.blancas} en blanco · volvió a pdf.js: ${diag.apagado}`,
    ...pest.map((x) => `· ${x.nombre}: ${x.nativo ? "motor del teléfono" : "pdf.js"}`),
    java ? `Último error del motor: ${java}` : "",
    ...diag.notas,
  ];
  return lineas.filter(Boolean).join("\n").replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]));
}
function compararVersion(a, b) {
  const x = a.split(".").map(Number), y = b.split(".").map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); }
  return 0;
}
async function buscarActualizacion(manual) {
  if (!manual && Date.now() - prefs.ultimaRevision < 12 * 3600e3) { marcarNueva(); return; }
  if (manual) aviso("Buscando actualizaciones…", 8000);
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`, { headers: { Accept: "application/vnd.github+json" } });
    const lista = await r.json();
    prefs.ultimaRevision = Date.now();
    let mejor = null;
    for (const rel of lista) {
      const m = (IOS ? /^ios-v(\d+(?:\.\d+)*)$/ : /^android-v(\d+(?:\.\d+)*)$/).exec(rel.tag_name || "");
      if (!m || rel.draft) continue;
      let abi = "";
      try { abi = AN?.abi ? AN.abi() : ""; } catch (e) { /* nada */ }
      const apks = (rel.assets || []).filter((a) => a.name.endsWith(IOS ? ".ipa" : ".apk"));
      const de32 = apks.find((a) => /32bits/i.test(a.name)), de64 = apks.find((a) => !/32bits/i.test(a.name));
      const apk = abi && !abi.startsWith("arm64") && de32 ? de32 : de64 || apks[0];
      if (apk && compararVersion(m[1], VERSION) > 0 && (!mejor || compararVersion(m[1], mejor.version) > 0)) {
        mejor = { version: m[1], url: apk.browser_download_url, notas: rel.body || "" };
      }
    }
    prefs.nuevaVersion = mejor;
    guardarPrefs();
    marcarNueva();
    if (manual) {
      $("toast").hidden = true;
      if (mejor) ofrecerActualizacion(); else dialogo({ titulo: "PdFOL está al día", texto: `Tenés la última versión (v${VERSION}).` });
    }
  } catch (e) {
    if (manual) aviso("Sin conexión: no se pudo revisar.");
  }
}
function marcarNueva() {
  const n = prefs.nuevaVersion;
  if (n && compararVersion(n.version, VERSION) <= 0) prefs.nuevaVersion = null;
  document.querySelector(".logo .punto").hidden = !prefs.nuevaVersion;
}
async function ofrecerActualizacion() {
  const n = prefs.nuevaVersion;
  if (!n) return;
  const notas = n.notas.replace(/\*\*/g, "").split("\n").filter((l) => /^\s*[-*]/.test(l)).map((l) => l.replace(/^\s*[-*]\s*/, ""));
  const r = await dialogo({
    titulo: `Hay una versión nueva: v${n.version}`,
    html: (notas.length ? `<ul>${notas.map((x) => `<li></li>`).join("")}</ul>` : "") + (IOS ? "<p>Se descarga el .ipa: instalalo con Sideloadly desde tu PC (igual que la primera vez). Tus firmas y preferencias se mantienen.</p>"
      : "<p>Se descarga el instalador; abrilo para actualizar. Tus firmas y preferencias se mantienen.</p>"),
    botones: [["no", "Después"], ["si", "Descargar", true]],
    alAbrir: (d) => d.querySelectorAll("li").forEach((li, i) => { li.textContent = notas[i]; }),
  });
  if (r === "si") { if (AN) AN.abrirUrl(n.url); else window.open(n.url); }
}

// ---------------------------------------------------------------- boton Atras de Android
window.pdfolAtras = function () {
  if (dialogoAbierto) { dialogoAbierto.alVelo ? dialogoAbierto.alVelo() : cerrarCapas(); return true; }
  if (sel) { limpiarSel(); return true; }
  if (!$("miniaturas").hidden && !esAncho()) { alternarMinis(); return true; }
  if (!$("busqueda").hidden) { cerrarBusqueda(); return true; }
  if (modo !== "ver") { salirDeModo(); return true; }
  if (pest.length) { cerrarPestana(act); return true; }
  return false;
};
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && (e.key === "f" || e.key === "b")) { e.preventDefault(); if ($("busqueda").hidden) alternarBusqueda(); else $("q").focus(); }
  if ((e.ctrlKey || e.metaKey) && e.key === "s") { e.preventDefault(); guardar(); }
  if ((e.ctrlKey || e.metaKey) && e.key === "o") { e.preventDefault(); elegirArchivo(); }
});

// ---------------------------------------------------------------- arranque
window.addEventListener("resize", () => {
  dibujarAcciones();
  const t = tabAct();
  if (t) { $("zoom-fab").hidden = !esAncho(); $("b-girar").hidden = esAncho(); ubicarFirmas(t); }
  // al girar el telefono o cambiar el tamaño: «Ajustar al ancho» se vuelve a ajustar
  clearTimeout(window._tAjuste);
  window._tAjuste = setTimeout(() => {
    for (const x of pest) if (x.ajuste) aplicarAjuste(x, x.ajuste, x.ajusteTope);
  }, 150);
  if (esAncho()) $("velo-minis").hidden = true;
});
$("ver").textContent = "v" + VERSION;
$("ver2").textContent = "v" + VERSION;
aplicarTema();
dibujarAcciones();
dibujarRecientes();
marcarNueva();
(async () => {
  // v1.6: el documento que llego se empieza a mostrar mientras se carga el visor (no despues)
  const libs = cargarLibs().catch((e) => { aviso(IOS ? "No se pudo cargar el visor. Actualizá iOS." : "No se pudo cargar el visor. Actualizá «Android System WebView» desde Play Store.", 15000); console.error(e); });
  if (AN) { await window.pdfolNativo.nuevos(); try { AN.listo(); } catch (e) { /* nada */ } }
  await libs;
  if (esAncho() && prefs.minis && tabAct()) alternarMinis();
  setTimeout(() => buscarActualizacion(false), 4000);
})();
// para las pruebas automaticas
// prueba automatica en el emulador: cambia un texto del documento abierto con MuPDF y lo cuenta en el registro
async function autopruebaEditor(t) {
  try {
    const t0 = Date.now();
    const E = await editorDe(t);
    const bs = E.bloques(t.id, 1);
    const b = bs[0];
    const datos = E.aplicar(await t.pdf.getData(), [{ pag: 1, rect: b.bbox, txt: "CAMBIADO POR PDFOL", tam: b.tam, color: b.color, fam: b.fam,
      negrita: b.negrita, cursiva: b.cursiva, base: b.lineas[0].base, x0: b.lineas[0].x0, inter: b.inter, dir: b.dir, ajustar: true }]);
    console.log(`PdFOL EDITOR OK bloques=${bs.length} primero="${b.txt.slice(0, 40)}" bytes=${datos.length} ms=${Date.now() - t0}`);
  } catch (e) { console.log("PdFOL EDITOR ERROR " + (e?.stack || e)); }
}
window._pdfol = { pest, abrirDoc, guardar, bytesFinales, ponerFirma, prefs, entrarMarcar, ponerTipoMarca, alternarBusqueda, buscar, salirDeModo,
  ev: (codigo) => eval(codigo) }; // v1.7: para las pruebas (llega a todo lo de este archivo)
