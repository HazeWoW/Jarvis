/* Jarvis – die Stimmen von Jarvis und Friday, auf dem Gerät.   Version 1.3.0
   Läuft als eigener Hintergrundprozess. Lädt einmalig Sprachprogramm und
   Stimmen, danach kommt alles aus dem Speicher des iPhones.
   Stimmen: Supertonic 3 von Supertone Inc., Lizenz BigScience OpenRAIL-M
   (https://huggingface.co/Supertone/supertonic-3), verkleinerte Fassung von
   safwan-o. Technik: ONNX Runtime (MIT).

   ===== HIER ANPASSEN (nur falls eine Quelle umzieht) ===== */
const MODELL = "https://huggingface.co/safwan-o/supertonic-3-int8/resolve/43b1caf218bced93b22f8e4dae830ae7553be8bb/";
/* 1.18.0 ist die letzte Fassung, die auf dem iPhone ohne 4 GB Speicherreserve startet. 1.22.0 nur als Ausweg. */
const ONNX = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/", ONNX2 = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/";
/* ===== ENDE ANPASSEN ===== */
const JS = "text/javascript", WASM = "application/wasm", ROH = "application/octet-stream", JSN = "application/json";
const STILE = ["M1", "M2", "M3", "M4", "M5", "F1", "F2", "F3", "F4", "F5"];
const DATEIEN = {
  "onnx.js": { url: ONNX + "ort.wasm.min.js", mb: .15, typ: JS },
  "onnx.wasm": { url: ONNX + "ort-wasm-simd.wasm", mb: 10.6, typ: WASM },
  "tts.json": { url: MODELL + "onnx/tts.json", mb: .01, typ: JSN },
  "zeichen.json": { url: MODELL + "onnx/unicode_indexer.json", mb: .28, typ: JSN },
  ...Object.fromEntries(STILE.map(n => [n + ".json", { url: `${MODELL}voice_styles/${n}.json`, mb: .29, typ: JSN }])),
  "dauer.onnx": { url: MODELL + "onnx/duration_predictor.onnx", mb: 3.7, typ: ROH },
  "text.onnx": { url: MODELL + "onnx/text_encoder.onnx", mb: 16.3, typ: ROH },
  "vocoder.onnx": { url: MODELL + "onnx/vocoder.onnx", mb: 25.7, typ: ROH },
  "klang.onnx": { url: MODELL + "onnx/vector_estimator.onnx", mb: 65.6, typ: ROH },
};
const AUSWEG = {
  "onnx2.mjs": { url: ONNX2 + "ort.wasm.bundle.min.mjs", mb: .05, typ: JS },
  "onnx2.wasm": { url: ONNX2 + "ort-wasm-simd-threaded.wasm", mb: 11.2, typ: WASM },
};
const ALLE = { ...DATEIEN, ...AUSWEG }, netz = self.fetch.bind(self);
const adresse = n => "./sprecher/" + n;
const melde = (art, mehr, uebergabe) => self.postMessage({ art, ...mehr }, uebergabe || []);
let lagerP; const lager = () => lagerP ||= caches.open("sprecher-1");

/* ---------- Laden (fertige Dateien werden nicht noch einmal geholt) ---------- */
async function holen(was) {
  const l = await lager(), gesamt = Object.values(was).reduce((a, d) => a + d.mb, 0);
  let fertig = 0, zuletzt = 0;
  for (const [n, d] of Object.entries(was)) {
    if (!await l.match(adresse(n))) {
      let blob;
      try {
        const r = await netz(d.url, { credentials: "omit", referrerPolicy: "no-referrer" });
        if (!r.ok) throw new Error("Antwort " + r.status);
        const teile = [], leser = r.body.getReader(); let da = 0;
        for (;;) {
          const { done, value } = await leser.read(); if (done) break;
          teile.push(value); da += value.length;
          if (Date.now() - zuletzt > 200) { zuletzt = Date.now(); melde("stand", { anteil: Math.min(.99, (fertig + Math.min(d.mb, da / 1e6)) / gesamt) }); }
        }
        blob = new Blob(teile, { type: d.typ });
      } catch (e) { throw new Error(`${n} ließ sich nicht laden (${e.message || e})`); }
      await l.put(adresse(n), new Response(blob, { headers: { "Content-Type": d.typ } }));
    }
    fertig += d.mb;
  }
}
async function laden() {
  const l = await lager(); await holen(DATEIEN);
  melde("start");
  try { await starten(); }
  catch (e1) {
    /* Erste Fassung startet nicht: die zweite probieren und merken. */
    try { await holen(AUSWEG); await l.put(adresse("motor2"), new Response("1")); bereit = null; await starten(); }
    catch (e2) {
      await l.delete(adresse("motor2"));
      /* Verdächtiges wegwerfen, damit der nächste Versuch es frisch holt. Die großen Dateien erst beim zweiten Mal. */
      const wieder = await l.match(adresse("zweifel"));
      for (const [n, d] of Object.entries(ALLE)) if (d.mb < 12 || wieder) await l.delete(adresse(n));
      wieder ? await l.delete(adresse("zweifel")) : await l.put(adresse("zweifel"), new Response("1"));
      throw new Error(`${e1.message || e1} / ${e2.message || e2}`);
    }
  }
  /* Einmal wirklich sprechen, erst dann gilt alles als geladen. */
  await sprechen({ text: "Bereit.", stil: "M2", tempo: 1, schritte: 2, klang: 0 });
  await l.put(adresse("fertig"), new Response("1.3.0"));
}

/* ---------- Starten ---------- */
let bereit = null, ortA = null;
const hol = async n => { const r = await (await lager()).match(adresse(n)); if (!r) throw new Error("Die Stimmen sind nicht vollständig geladen"); return r; };
const starten = () => bereit ||= (async () => {
  const zwei = !!await (await lager()).match(adresse("motor2"));
  const blobUrl = async n => URL.createObjectURL(new Blob([await (await hol(n)).arrayBuffer()], { type: ALLE[n].typ }));
  const [plan, zeichen] = await Promise.all(["tts.json", "zeichen.json"].map(async n => (await hol(n)).json()));
  const js = await blobUrl(zwei ? "onnx2.mjs" : "onnx.js"), wasm = zwei ? await (await hol("onnx2.wasm")).arrayBuffer() : await blobUrl("onnx.wasm");
  abschotten();
  if (zwei) {
    /* Diese Fassung will 4 GB reservieren, das lehnt das iPhone ab. 1 GB reicht. */
    const M = WebAssembly.Memory, N = function (d) { return new M(d.shared && d.maximum > 16384 ? { ...d, maximum: 16384 } : d); };
    N.prototype = M.prototype; WebAssembly.Memory = N;
    ortA = await import(js); ortA.env.wasm.wasmBinary = wasm;
  } else {
    importScripts(js); ortA = self.ort;
    ortA.env.wasm.wasmPaths = Object.fromEntries(["ort-wasm-simd.wasm", "ort-wasm.wasm", "ort-wasm-simd-threaded.wasm", "ort-wasm-threaded.wasm"].map(n => [n, wasm]));
  }
  ortA.env.wasm.numThreads = 1;
  const netzwerk = {};
  for (const n of ["dauer", "text", "klang", "vocoder"]) netzwerk[n] = await ortA.InferenceSession.create(new Uint8Array(await (await hol(n + ".onnx")).arrayBuffer()), { executionProviders: ["wasm"], graphOptimizationLevel: "all" });
  return { plan, zeichen, ...netzwerk };
})().catch(e => { bereit = null; throw e; });

/* Fremder Code bekommt hier weder Netz noch Jarvis-Daten: Was du vorlesen lässt, bleibt auf dem Gerät. */
let zu = false;
function abschotten() {
  if (zu) return; zu = true;
  const nurLokal = u => { if (!/^(blob|data):/.test(String(u && u.url || u))) throw new Error("Netz gesperrt"); };
  self.fetch = (u, o) => { nurLokal(u); return netz(u, o); };
  const auf = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (m, u, ...r) { nurLokal(u); return auf.call(this, m, u, ...r); };
  for (const n of ["indexedDB", "WebSocket", "EventSource", "WebTransport", "caches"]) try { Object.defineProperty(self, n, { value: undefined, configurable: true }); } catch { }
}

/* ---------- Text vorbereiten ---------- */
const EINER = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
const ZEHNER = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];
/* ein = "ein" statt "eins" (vor Hauptwörtern und in Zusammensetzungen) */
function wort(n, ein) {
  if (n === 1 && ein) return "ein";
  if (n < 20) return EINER[n];
  if (n < 100) return (n % 10 ? wort(n % 10, true) + "und" : "") + ZEHNER[Math.floor(n / 10)];
  if (n < 1000) return wort(Math.floor(n / 100), true) + "hundert" + (n % 100 ? wort(n % 100, ein) : "");
  if (n < 1e6) return wort(Math.floor(n / 1000), true) + "tausend" + (n % 1000 ? wort(n % 1000, ein) : "");
  return String(n).split("").map(z => EINER[z]).join(" ");
}
function ordnung(n, endung) {
  const u = { 1: "erst", 3: "dritt", 7: "siebt", 8: "acht" };
  return (u[n] || wort(n, false) + (n < 20 ? "t" : "st")) + endung;
}
const MONAT = "Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember";
function zahlen(t) {
  return t
    .replace(/(\d)\.(?=\d{3}(?!\d))/g, "$1")
    .replace(new RegExp(`\\b(\\d{1,2})\\. (?=(?:${MONAT}))`, "g"), (_, n, i, g) => ordnung(+n, /(?:am|auf|bis|zum|vom|den|dem)(?: [A-ZÄÖÜ][a-zäöüß]+,)? $/.test(g.slice(0, i)) ? "en " : "er "))
    .replace(/\b(\d+),(\d{2}) ?(?:€|Euro)/g, (_, a, b) => `${wort(+a, true)} Euro${+b ? " " + wort(+b) : ""}`)
    .replace(/\b(\d+) ?€/g, (_, a) => wort(+a, true) + " Euro")
    .replace(/\b(\d{1,2}):(\d{2})(?: Uhr)?/g, (_, h, m) => `${wort(+h, true)} Uhr${+m ? " " + wort(+m) : ""}`)
    .replace(/\b(\d{1,3})\. (?=Mal\b)/g, (_, n) => ordnung(+n, "en "))
    .replace(/\b(\d+),(\d+)/g, (_, a, b) => `${wort(+a)} Komma ${b.split("").map(z => EINER[z]).join(" ")}`)
    .replace(/\b(\d{1,6})(?= (?:Uhr|Tag|Euro|Prozent|Jahr|Monat)\b)/g, (_, n) => wort(+n, true))
    .replace(/\d+/g, n => n.length > 6 || (n.length > 1 && n[0] === "0") ? n.split("").map(z => EINER[z]).join(" ") : wort(+n));
}
function aufbereiten(text) {
  let t = zahlen(text).replace(/%/g, " Prozent").replace(/&/g, " und ").replace(/\+/g, " plus ")
    .normalize("NFKD").replace(/\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}\uFE0F]/gu, "")
    .replace(/[„“”«»]/g, '"').replace(/[‘’‚´`]/g, "'").replace(/[–—‑]/g, "-").replace(/[_\[\]|/#→←\\]/g, " ").replace(/@/g, " ät ")
    .replace(/"+/g, '"').replace(/ +([,.!?;:'])/g, "$1").replace(/\s+/g, " ").trim();
  if (!/[.!?;:,'"\])}…]$/.test(t)) t += ".";
  return `<de>${t}</de>`;
}

/* ---------- Sprechen ---------- */
const stilMerk = {};
const stil = n => stilMerk[n] ||= hol((STILE.includes(n) ? n : "M2") + ".json").then(r => r.json()).then(j => Object.fromEntries(["style_ttl", "style_dp"].map(k => [k, new ortA.Tensor("float32", Float32Array.from(j[k].data.flat(Infinity)), j[k].dims)])));
const zahlT = (w, dims) => new ortA.Tensor("float32", Float32Array.from(w), dims);
async function sprechen({ text, stil: wer, tempo, schritte, klang }) {
  const s = await starten(), st = await stil(wer), t = aufbereiten(text), n = t.length;
  const ids = new BigInt64Array(n); for (let i = 0; i < n; i++) { const c = t.charCodeAt(i); ids[i] = BigInt(c < s.zeichen.length ? s.zeichen[c] : -1); }
  const text_ids = new ortA.Tensor("int64", ids, [1, n]), text_mask = zahlT(new Float32Array(n).fill(1), [1, 1, n]);
  const dauer = (await s.dauer.run({ text_ids, style_dp: st.style_dp, text_mask })).duration.data[0] / (1.05 * (tempo || 1));
  const { text_emb } = await s.text.run({ text_ids, style_ttl: st.style_ttl, text_mask });
  const rate = s.plan.ae.sample_rate, stueck = s.plan.ae.base_chunk_size * s.plan.ttl.chunk_compress_factor, laenge = Math.max(1, Math.floor(dauer * rate)), L = Math.ceil(laenge / stueck), D = s.plan.ttl.latent_dim * s.plan.ttl.chunk_compress_factor;
  let x = new Float32Array(D * L);
  for (let i = 0; i < x.length; i++) x[i] = Math.sqrt(-2 * Math.log(Math.max(1e-10, Math.random()))) * Math.cos(2 * Math.PI * Math.random());
  const latent_mask = zahlT(new Float32Array(L).fill(1), [1, 1, L]), N = Math.max(2, Math.min(20, schritte || 8)), total_step = zahlT([N], [1]);
  for (let i = 0; i < N; i++) x = Float32Array.from((await s.klang.run({ noisy_latent: new ortA.Tensor("float32", x, [1, D, L]), text_emb, style_ttl: st.style_ttl, latent_mask, text_mask, current_step: zahlT([i], [1]), total_step })).denoised_latent.data);
  const roh = (await s.vocoder.run({ latent: new ortA.Tensor("float32", x, [1, D, L]) })).wav_tts.data;
  return wav(technik(Float32Array.from(roh.subarray(0, laenge)), rate, klang || 0), rate);
}

/* Technik-Klang: schlanker Bass, leichte Verdopplung, kurzer Metallschimmer, etwas Raum. k = 0 bis 1 */
function technik(x, rate, k) {
  const n = x.length + Math.round(rate * .45 * k), y = new Float32Array(n);
  if (k > 0) {
    const a = Math.exp(-2 * Math.PI * (70 + 110 * k) / rate); let vx = 0, vy = 0;
    for (let i = 0; i < x.length; i++) { vy = a * (vy + x[i] - vx); vx = x[i]; y[i] = vy; }
    const t = y.slice(), d1 = Math.round(rate * .0115), d2 = Math.round(rate * .0043), sch = new Float32Array(n);
    for (let i = 0; i < n; i++) { sch[i] = t[i] + (i >= d2 ? sch[i - d2] * .42 : 0); y[i] = t[i] + k * (.3 * (i >= d1 ? t[i - d1] : 0) + .22 * (sch[i] - t[i])); }
    const raum = new Float32Array(n);
    for (const [ms, r] of [[29.7, .62], [37.1, .59], [41.1, .57], [43.7, .55]]) { const d = Math.round(rate * ms / 1000), z = new Float32Array(n); for (let i = 0; i < n; i++) { z[i] = t[i] + (i >= d ? z[i - d] * r : 0); raum[i] += (z[i] - t[i]) * .25; } }
    for (let i = 0; i < n; i++) y[i] += raum[i] * .38 * k;
    const aus = Math.round(rate * .12); for (let i = 0; i < aus; i++) y[n - 1 - i] *= i / aus;
  } else y.set(x);
  let m = 0; for (const v of y) m = Math.max(m, Math.abs(v));
  const f = m > 0 ? .9 / m : 1; for (let i = 0; i < n; i++) y[i] *= f;
  return y;
}
function wav(x, rate) {
  const b = new DataView(new ArrayBuffer(44 + x.length * 2)), t = (p, s) => { for (let i = 0; i < s.length; i++) b.setUint8(p + i, s.charCodeAt(i)); };
  t(0, "RIFF"); b.setUint32(4, 36 + x.length * 2, true); t(8, "WAVEfmt "); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, rate, true); b.setUint32(28, rate * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); t(36, "data"); b.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
  return b.buffer;
}

/* ---------- Aufträge der Reihe nach ---------- */
let kette = Promise.resolve(), ab = 0;
self.onmessage = ({ data: d }) => {
  if (d.art === "stopp") { ab = d.bis; return; }
  kette = kette.then(async () => {
    try {
      if (d.art === "laden") { await laden(); melde("geladen"); }
      else if (d.art === "wecken") { await starten(); await stil(d.stil); }
      else if (d.art === "sprich" && d.nr > ab) { const ton = await sprechen(d); melde("ton", { nr: d.nr, ton }, [ton]); }
    } catch (e) { if (d.art !== "wecken") melde("fehler", { nr: d.nr, text: String(e && e.message || e).slice(0, 220) }); }
  });
};
