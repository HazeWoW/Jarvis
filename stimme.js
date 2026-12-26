/* Jarvis – Thorsten, die Stimme auf dem Gerät.   Version 1.2.0
   Läuft als eigener Hintergrundprozess. Lädt einmalig Sprachprogramm und
   Stimme, danach kommt alles aus dem Speicher des iPhones.
   Stimme: Thorsten-Voice (Thorsten Müller), CC0. Technik: Piper, ONNX Runtime.

   ===== HIER ANPASSEN (nur falls eine Quelle umzieht) ===== */
const PIPER = "https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/";
const ONNX = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/";
const STIMME = "/resolve/main/de/de_DE/thorsten/medium/de_DE-thorsten-medium.onnx";
const DATEIEN = {
  "piper.js":   { von: [PIPER + "piper_phonemize.js"], mb: .12, typ: "text/javascript" },
  "piper.wasm": { von: [PIPER + "piper_phonemize.wasm"], mb: .64, typ: "application/wasm" },
  "piper.data": { von: [PIPER + "piper_phonemize.data"], mb: 18.1, typ: "application/octet-stream" },
  "onnx.js":    { von: [ONNX + "ort.wasm.min.js"], mb: .15, typ: "text/javascript" },
  "onnx.wasm":  { von: [ONNX + "ort-wasm-simd.wasm"], mb: 10.6, typ: "application/wasm" },
  "stimme.json": { von: ["diffusionstudio", "rhasspy"].map(h => `https://huggingface.co/${h}/piper-voices${STIMME}.json`), mb: .01, typ: "application/json" },
  "stimme.onnx": { von: ["diffusionstudio", "rhasspy"].map(h => `https://huggingface.co/${h}/piper-voices${STIMME}`), mb: 63.2, typ: "application/octet-stream" },
};
/* ===== ENDE ANPASSEN ===== */
const LAGER = "thorsten-1", netz = self.fetch.bind(self);
const adresse = n => "./thorsten/" + n;
const melde = (art, mehr, uebergabe) => self.postMessage({ art, ...mehr }, uebergabe || []);

/* ---------- Laden (fertige Dateien werden nicht noch einmal geholt) ---------- */
async function laden() {
  const lager = await caches.open(LAGER), gesamt = Object.values(DATEIEN).reduce((a, d) => a + d.mb, 0);
  let fertig = 0, zuletzt = 0;
  for (const [n, d] of Object.entries(DATEIEN)) {
    if (!await lager.match(adresse(n))) {
      let blob = null, grund = "";
      for (const url of d.von) {
        try {
          const r = await netz(url, { credentials: "omit", referrerPolicy: "no-referrer" });
          if (!r.ok) throw new Error("Antwort " + r.status);
          const teile = [], leser = r.body.getReader(); let da = 0;
          for (;;) {
            const { done, value } = await leser.read(); if (done) break;
            teile.push(value); da += value.length;
            if (Date.now() - zuletzt > 200) { zuletzt = Date.now(); melde("stand", { anteil: Math.min(.99, (fertig + Math.min(d.mb, da / 1e6)) / gesamt) }); }
          }
          blob = new Blob(teile, { type: d.typ }); break;
        } catch (e) { grund = String(e.message || e); }
      }
      if (!blob) throw new Error(`${n} ließ sich nicht laden (${grund})`);
      await lager.put(adresse(n), new Response(blob, { headers: { "Content-Type": d.typ } }));
    }
    fertig += d.mb;
  }
  /* Erst wenn er wirklich startet, gilt er als geladen. Sonst Verdächtiges wegwerfen,
     damit der nächste Versuch es frisch holt (die große Stimme erst beim zweiten Mal). */
  try { await starten(); } catch (e) {
    const wieder = await lager.match(adresse("zweifel"));
    for (const n of Object.keys(DATEIEN)) if (n !== "stimme.onnx" || wieder) await lager.delete(adresse(n));
    wieder ? await lager.delete(adresse("zweifel")) : await lager.put(adresse("zweifel"), new Response("1"));
    throw e;
  }
  await lager.put(adresse("fertig"), new Response("1.2.0"));
}

/* ---------- Starten ---------- */
let bereit = null;
const starten = () => bereit ||= (async () => {
  const lager = await caches.open(LAGER);
  const hol = async n => { const r = await lager.match(adresse(n)); if (!r) throw new Error("Thorsten ist nicht vollständig geladen"); return r; };
  const blobUrl = async n => URL.createObjectURL(new Blob([await (await hol(n)).arrayBuffer()], { type: DATEIEN[n].typ }));
  const [pjs, pwasm, pdata, ojs, owasm] = await Promise.all(["piper.js", "piper.wasm", "piper.data", "onnx.js", "onnx.wasm"].map(blobUrl));
  const plan = await (await hol("stimme.json")).json(), modell = new Uint8Array(await (await hol("stimme.onnx")).arrayBuffer());
  abschotten();
  importScripts(pjs, ojs);
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.wasmPaths = Object.fromEntries(["ort-wasm-simd.wasm", "ort-wasm.wasm", "ort-wasm-simd-threaded.wasm", "ort-wasm-threaded.wasm"].map(n => [n, owasm]));
  const sitzung = await ort.InferenceSession.create(modell, { executionProviders: ["wasm"] });
  return { plan, sitzung, pwasm, pdata };
})().catch(e => { bereit = null; throw e; });

/* Fremder Code bekommt hier weder Netz noch Jarvis-Daten: Was du vorlesen lässt, bleibt auf dem Gerät. */
function abschotten() {
  const nurLokal = u => { if (!String(u && u.url || u).startsWith("blob:")) throw new Error("Netz gesperrt"); };
  self.fetch = (u, o) => { nurLokal(u); return netz(u, o); };
  const auf = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (m, u, ...r) { nurLokal(u); return auf.call(this, m, u, ...r); };
  for (const n of ["indexedDB", "WebSocket", "EventSource", "WebTransport", "caches"]) try { Object.defineProperty(self, n, { value: undefined, configurable: true }); } catch { }
}

/* ---------- Sprechen ---------- */
function laute(text, s) {
  return new Promise((ok, nein) => {
    let da = false; const fehler = [];
    createPiperPhonemize({
      print: z => { if (da) return; try { const p = JSON.parse(z).phoneme_ids; da = true; ok(p); } catch (e) { nein(e); } },
      printErr: z => fehler.push(z),
      locateFile: u => u.endsWith(".wasm") ? s.pwasm : u.endsWith(".data") ? s.pdata : u,
    }).then(m => { m.callMain(["-l", s.plan.espeak.voice, "--input", JSON.stringify([{ text }]), "--espeak_data", "/espeak-ng-data"]); if (!da) nein(new Error(fehler[0] || "Text nicht lesbar")); })
      .catch(e => { if (!da) nein(e); });
  });
}
async function sprechen({ text, tempo, klang }) {
  const s = await starten(), ids = await laute(text, s), i = s.plan.inference;
  const ein = {
    input: new ort.Tensor("int64", BigInt64Array.from(ids, BigInt), [1, ids.length]),
    input_lengths: new ort.Tensor("int64", BigInt64Array.from([BigInt(ids.length)]), [1]),
    scales: new ort.Tensor("float32", Float32Array.from([i.noise_scale, i.length_scale / (tempo || 1), i.noise_w]), [3]),
  };
  const aus = await s.sitzung.run(ein), roh = (aus.output || Object.values(aus)[0]).data;
  return wav(technik(Float32Array.from(roh), s.plan.audio.sample_rate, klang || 0), s.plan.audio.sample_rate);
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
      else if (d.art === "wecken") await starten();
      else if (d.art === "sprich" && d.nr > ab) { const ton = await sprechen(d); melde("ton", { nr: d.nr, ton }, [ton]); }
    } catch (e) { if (d.art !== "wecken") melde("fehler", { nr: d.nr, text: String(e && e.message || e).slice(0, 200) }); }
  });
};
