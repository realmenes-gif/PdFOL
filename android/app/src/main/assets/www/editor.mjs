// PdFOL · cambiar texto existente del PDF con MuPDF (WASM, se carga solo al usarlo).
// Coordenadas: puntos de la pagina vista (origen arriba a la izquierda, ya girada) = las de pdf.js a escala 1.
import * as mupdf from "./lib/mupdf/mupdf.js";

const docs = new Map(); // clave -> mupdf.PDFDocument (para leer el texto)

export function abrir(clave, bytes) {
  let d = docs.get(clave);
  if (!d) { d = mupdf.PDFDocument.openDocument(bytes, "application/pdf").asPDF(); docs.set(clave, d); }
  return d;
}
export function cerrar(clave) { const d = docs.get(clave); if (d) { try { d.destroy(); } catch (e) { /* nada */ } docs.delete(clave); } }

const masComun = (arr) => {
  const m = new Map(); let mejor = arr[0], n = 0;
  for (const v of arr) { const k = JSON.stringify(v); const c = (m.get(k) || 0) + 1; m.set(k, c); if (c > n) { n = c; mejor = v; } }
  return mejor;
};
function familia(nombre, font) {
  const s = (nombre || "").toLowerCase();
  const mono = /courier|mono|consol/.test(s) || font?.isMono?.();
  const serif = !mono && (/times|serif|roman|georgia|garamond|cambria|book/.test(s.replace("sans", "")) || (font?.isSerif?.() && !/sans|arial|helv|calibri|verdana/.test(s)));
  const negrita = /bold|black|heavy|semibold|demi/.test(s) || !!font?.isBold?.();
  const cursiva = /italic|oblique/.test(s) || !!font?.isItalic?.();
  return { fam: mono ? "Courier" : serif ? "Times" : "Helvetica", negrita, cursiva };
}
function aRgb(c) {
  if (!c) return [0, 0, 0];
  if (c.length === 1) return [c[0], c[0], c[0]];
  if (c.length === 4) return [(1 - c[0]) * (1 - c[3]), (1 - c[1]) * (1 - c[3]), (1 - c[2]) * (1 - c[3])];
  return c.slice(0, 3);
}

// bloques de texto (parrafos) de una pagina, con sus lineas
// v1.7: sin renglones repetidos encima (negrita «falsa»), con los renglones seguidos del mismo parrafo juntos
// (recuadro entero) y con su alineacion (izquierda, centro, derecha o justificado), como en PdFOL de Windows.
export function bloques(clave, nPag) {
  const d = docs.get(clave);
  const pag = d.loadPage(nPag - 1);
  const limites = pag.getBounds();
  const st = pag.toStructuredText("preserve-whitespace");
  const crudos = [];
  let b = null, l = null;
  st.walk({
    beginTextBlock(bbox) { b = { bbox, lineas: [] }; },
    endTextBlock() { if (b && b.lineas.length) crudos.push(b); b = null; },
    beginLine(bbox, wmode, dir) { l = { bbox, dir, txt: "", base: null, x0: null, info: [], ult: null, natural: 0 }; },
    endLine() { if (b && l && l.txt.trim()) b.lineas.push(l); l = null; },
    onChar(c, origin, font, size, quad, color) {
      if (!l) return;
      const u = l.ult; // la misma letra escrita varias veces encima cuenta una sola vez
      if (u && u.c === c && c.trim() && Math.hypot(origin[0] - u.x, origin[1] - u.y) < size * 0.12) return;
      l.ult = { c, x: origin[0], y: origin[1] };
      if (l.base === null) { l.base = origin[1]; l.x0 = origin[0]; }
      l.txt += c;
      try { l.natural += font.advanceGlyph(font.encodeCharacter(c.codePointAt(0)), 0) * size; } catch (e) { /* nada */ }
      if (c.trim()) l.info.push({ nombre: font.getName(), font, size: Math.round(size * 10) / 10, color: aRgb(color) });
    },
  });
  st.destroy?.();
  pag.destroy?.();
  // 1) renglones repetidos encima (BORRADOR escrito 4 veces corrido un poquito): queda uno
  const vistos = [];
  for (const blq of crudos) {
    blq.lineas = blq.lineas.filter((x) => {
      const t = x.txt.trim(), tam = x.info[0]?.size || 10;
      const dup = vistos.some((v) => v.t === t && Math.abs(v.b[0] - x.bbox[0]) < tam * 0.2 && Math.abs(v.b[1] - x.bbox[1]) < tam * 0.2);
      if (!dup) vistos.push({ t, b: x.bbox });
      return !dup;
    });
  }
  const lista = crudos.filter((blq) => blq.lineas.length);
  // 2) bloques seguidos del mismo parrafo (misma letra, renglon siguiente, alineados): uno solo
  const tamDe = (blq) => masComun(blq.lineas.flatMap((x) => x.info.map((i) => i.size)));
  const horiz = (blq) => blq.lineas.every((x) => Math.abs(x.dir[1]) < 0.01 && x.dir[0] > 0);
  const unidos = [];
  for (const blq of lista.sort((a, c) => a.bbox[1] - c.bbox[1] || a.bbox[0] - c.bbox[0])) {
    const prev = unidos.find((p) => {
      if (!horiz(p) || !horiz(blq)) return false;
      const tp = tamDe(p), tb = tamDe(blq);
      if (Math.abs(tp - tb) > 0.6) return false;
      const ul = p.lineas[p.lineas.length - 1], pl = blq.lineas[0];
      const salto = pl.base - ul.base;
      if (salto <= tb * 0.5 || salto > tb * 1.9) return false;
      const tol = Math.max(2, tb * 0.3);
      const izq = Math.abs(pl.bbox[0] - ul.bbox[0]) < tol, cen = Math.abs((pl.bbox[0] + pl.bbox[2]) / 2 - (ul.bbox[0] + ul.bbox[2]) / 2) < tol,
        der = Math.abs(pl.bbox[2] - ul.bbox[2]) < tol;
      return izq || cen || der;
    });
    if (prev) {
      prev.lineas.push(...blq.lineas);
      prev.bbox = [Math.min(prev.bbox[0], blq.bbox[0]), Math.min(prev.bbox[1], blq.bbox[1]), Math.max(prev.bbox[2], blq.bbox[2]), Math.max(prev.bbox[3], blq.bbox[3])];
    } else unidos.push(blq);
  }
  return unidos.map((blq) => {
    const inf = blq.lineas.flatMap((x) => x.info);
    const f0 = masComun(inf.map((i) => i.nombre));
    const fi = inf.find((i) => i.nombre === f0);
    const horizontal = horiz(blq);
    const lineas = blq.lineas.map((x) => {
      const fl = familia(masComun(x.info.map((i) => i.nombre)), x.info[0]?.font);
      return { bbox: x.bbox, txt: x.txt.replace(/\s+$/, ""), base: x.base, x0: x.x0, natural: x.natural,
        tam: masComun(x.info.map((i) => i.size)), color: masComun(x.info.map((i) => i.color)), ...fl };
    });
    // une las lineas que siguen el mismo renglon del parrafo (las cortadas por el ancho)
    const ancho = blq.bbox[2] - blq.bbox[0];
    let txt = "";
    lineas.forEach((x, i) => {
      txt += x.txt.trim();
      if (i < lineas.length - 1) txt += (x.bbox[2] >= blq.bbox[0] + ancho * 0.8 && !/[.:;]$/.test(x.txt.trim())) ? " " : "\n";
    });
    const dir = blq.lineas[0].dir;
    let inter = 0; // distancia entre renglones, medida perpendicular a la escritura
    for (let i = 1; i < lineas.length; i++) inter += (lineas[i].x0 - lineas[i - 1].x0) * -dir[1] + (lineas[i].base - lineas[i - 1].base) * dir[0];
    const tam = masComun(inf.map((i) => i.size));
    // alineacion
    let alin = "izq";
    if (horizontal) {
      const L0 = lineas.map((x) => x.bbox[0]), R0 = lineas.map((x) => x.bbox[2]), C0 = lineas.map((x) => (x.bbox[0] + x.bbox[2]) / 2);
      const rango = (a) => Math.max(...a) - Math.min(...a);
      const tol = Math.max(1.5, tam * 0.25);
      // justificado: algun renglon (no el ultimo) tiene los espacios estirados (ocupa mas que su ancho natural)
      const estirado = lineas.slice(0, -1).some((x) => / /.test(x.txt.trim()) && x.natural > 0 && (x.bbox[2] - x.bbox[0]) - x.natural > Math.max(2, x.natural * 0.015));
      if (lineas.length > 1) {
        if (rango(L0) <= tol && (estirado || (lineas.length > 2 && rango(R0.slice(0, -1)) <= tol && rango(R0) > tol))) alin = "just";
        else if (rango(L0) <= tol) alin = "izq";
        else if (rango(C0) <= tol * 1.5) alin = "centro";
        else if (rango(R0) <= tol) alin = "der";
      } else {
        const W = limites[2] - limites[0], cx = (limites[0] + limites[2]) / 2;
        if (Math.abs(C0[0] - cx) < W * 0.03 && L0[0] - limites[0] > W * 0.15) alin = "centro";
        else if (limites[2] - R0[0] < W * 0.14 && L0[0] - limites[0] > W * 0.45) alin = "der";
      }
    }
    return {
      bbox: blq.bbox, txt, lineas, horizontal, dir, alin,
      tam, color: masComun(inf.map((i) => i.color)), ...familia(f0, fi?.font),
      inter: lineas.length > 1 ? inter / (lineas.length - 1) : tam * 1.2,
    };
  });
}

// el bloque (o la linea) bajo un punto
export function bajoPunto(clave, nPag, x, y) {
  const bs = bloques(clave, nPag);
  const dentro = (r, m) => x >= r[0] - m && x <= r[2] + m && y >= r[1] - m && y <= r[3] + m;
  for (const m of [0, 4, 10]) {
    for (const b of bs) {
      if (!dentro(b.bbox, m)) continue;
      const li = b.lineas.findIndex((l) => dentro(l.bbox, m + 2));
      return { bloque: b, linea: li >= 0 ? li : 0 };
    }
  }
  return null;
}

// ---- escribir el texto nuevo
const BASE14 = {
  Helvetica: ["Helvetica", "Helvetica-Bold", "Helvetica-Oblique", "Helvetica-BoldOblique"],
  Times: ["Times-Roman", "Times-Bold", "Times-Italic", "Times-BoldItalic"],
  Courier: ["Courier", "Courier-Bold", "Courier-Oblique", "Courier-BoldOblique"],
};
const nombreBase14 = (e) => BASE14[e.fam][(e.negrita ? 1 : 0) + (e.cursiva ? 2 : 0)];

function partir(texto, font, tam, ancho) {
  const medir = (s) => { let w = 0; for (const ch of s) w += font.advanceGlyph(font.encodeCharacter(ch.codePointAt(0)), 0); return w * tam; };
  const out = [];
  for (const parr of texto.split("\n")) {
    const pal = parr.split(/ +/);
    let lin = "";
    for (const p of pal) {
      const prueba = lin ? lin + " " + p : p;
      if (lin && medir(prueba) > ancho) { out.push(lin); lin = p; } else lin = prueba;
    }
    out.push(lin);
  }
  return out;
}
function hexWinAnsi(s) {
  const cp1252 = { 0x20AC: 0x80, 0x201A: 0x82, 0x201E: 0x84, 0x2026: 0x85, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97 };
  let h = "";
  for (const ch of s) {
    const u = ch.codePointAt(0);
    const c = u < 256 ? u : cp1252[u] ?? 0x3F;
    h += c.toString(16).padStart(2, "0");
  }
  return h;
}
const num = (v) => (Math.round(v * 1000) / 1000).toString();

// cambios: [{pag, rect:[x0,y0,x1,y1], txt, tam, color:[r,g,b], fam, negrita, cursiva, base, x0, inter, dir}]
export function aplicar(bytes, cambios) {
  const d = mupdf.PDFDocument.openDocument(bytes, "application/pdf").asPDF();
  const porPag = new Map();
  for (const c of cambios) { if (!porPag.has(c.pag)) porPag.set(c.pag, []); porPag.get(c.pag).push(c); }
  const fuentes = new Map();
  const fuente = (nombre) => {
    if (!fuentes.has(nombre)) { const f = new mupdf.Font(nombre); fuentes.set(nombre, { f, ref: d.addSimpleFont(f, "Latin") }); }
    return fuentes.get(nombre);
  };
  for (const [nPag, lista] of porPag) {
    const pag = d.loadPage(nPag - 1);
    // 1) borra el texto viejo (deja dibujos e imagenes)
    for (const c of lista) {
      const a = pag.createAnnotation("Redact");
      a.setRect(c.rect);
      a.update();
    }
    pag.applyRedactions(false, mupdf.PDFPage.REDACT_IMAGE_NONE, mupdf.PDFPage.REDACT_LINE_ART_NONE, mupdf.PDFPage.REDACT_TEXT_REMOVE);
    // 2) escribe el nuevo en su lugar
    const inv = mupdf.Matrix.invert(pag.getTransform());
    const obj = pag.getObject();
    let recursos = obj.getInheritable("Resources");
    if (recursos.isNull()) { recursos = d.newDictionary(); }
    else if (recursos.isIndirect() || obj.get("Resources").isNull()) recursos = recursos.resolve(); // se copia abajo
    const propios = d.newDictionary();
    recursos.forEach((v, k) => propios.put(k, v));
    let dicFuentes = d.newDictionary();
    const fViejas = propios.get("Font");
    if (!fViejas.isNull()) fViejas.forEach((v, k) => dicFuentes.put(k, v));
    let ops = "";
    for (const [i, c] of lista.entries()) {
      if (!c.txt.trim()) continue;
      const nb = nombreBase14(c);
      const { f, ref } = fuente(nb);
      const clave = "PdfolF" + Object.keys(BASE14).flatMap((k) => BASE14[k]).indexOf(nb);
      dicFuentes.put(clave, ref);
      const dir = c.dir || [1, 0];
      const vert = Math.abs(dir[1]) > Math.abs(dir[0]);
      const ancho = c.ajustar === false ? Infinity : Math.max(vert ? c.rect[3] - c.rect[1] : c.rect[2] - c.rect[0], c.tam * 2) + 1;
      const lineas = partir(c.txt, f, c.tam, ancho);
      const inter = c.inter || c.tam * 1.2;
      const [r, g, b] = c.color || [0, 0, 0];
      ops += `q ${num(r)} ${num(g)} ${num(b)} rg BT\n`;
      const medir = (s) => { let w = 0; for (const ch of s) w += f.advanceGlyph(f.encodeCharacter(ch.codePointAt(0)), 0); return w * c.tam; };
      const alin = !vert && dir[0] > 0 ? c.alin || "izq" : "izq"; // v1.7: centrado, derecha y justificado como estaba
      const cajaAncho = c.rect[2] - c.rect[0];
      const finParr = new Set(); // renglones que terminan un parrafo (no se justifican)
      { let k = 0; for (const parr of c.txt.split("\n")) { k += partir(parr, f, c.tam, ancho).length; finParr.add(k - 1); } }
      lineas.forEach((ln, j) => {
        // cada renglon baja en perpendicular a la direccion de escritura
        let x = (c.x0 ?? c.rect[0]) - dir[1] * j * inter;
        const y = (c.base ?? c.rect[1] + c.tam) + dir[0] * j * inter;
        const w = medir(ln);
        let tw = 0;
        if (alin === "centro") x = (c.rect[0] + c.rect[2]) / 2 - w / 2;
        else if (alin === "der") x = c.rect[2] - w;
        else if (alin === "just" && !finParr.has(j)) {
          const esp = (ln.match(/ /g) || []).length;
          if (esp && cajaAncho - w > 0 && cajaAncho - w < cajaAncho * 0.35) tw = (cajaAncho - w) / esp;
          x = c.rect[0];
        }
        // texto (y hacia arriba) -> pagina vista (y hacia abajo) -> espacio PDF
        const m = mupdf.Matrix.concat([dir[0], dir[1], dir[1], -dir[0], x, y], inv);
        ops += `/${clave} ${num(c.tam)} Tf ${num(tw)} Tw ${m.map(num).join(" ")} Tm <${hexWinAnsi(ln)}> Tj\n`;
      });
      ops += "ET Q\n";
      void i;
    }
    propios.put("Font", dicFuentes);
    obj.put("Resources", propios);
    if (ops) {
      const nuevo = d.addStream("q\n" + ops + "Q\n", {});
      const cont = obj.get("Contents");
      // el contenido viejo va envuelto en q/Q para que su estado no afecte al texto nuevo
      const lista2 = d.newArray();
      lista2.push(d.addStream("q\n", {}));
      if (cont.isArray()) cont.forEach((v) => lista2.push(v)); else if (!cont.isNull()) lista2.push(cont);
      lista2.push(d.addStream("Q\n", {}));
      lista2.push(nuevo);
      obj.put("Contents", lista2);
    }
    pag.destroy?.();
  }
  const buf = d.saveToBuffer("garbage=compact,compress=yes");
  const out = buf.asUint8Array().slice();
  buf.destroy?.();
  d.destroy?.();
  return out;
}
