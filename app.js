/* ============================================================
   JARVIS – Alltagshelfer                          Version 1.2.0

   ===== HIER ANPASSEN (nur Standardwerte) =====
   Alles davon änderst du bequem in der App unter Verwaltung.    */
const STANDARD = {
  name: "Sascha",
  dienst: { url: "", key: "" },
  stufen: { locker: 1440, normal: 180, dringend: 30 },          // Minuten zwischen Erinnerungen
  vorlaufTermin: [1440, 120, 30],                                // Minuten vor dem Termin
  terminPuenktlich: true,                                        // zusätzlich genau zur Uhrzeit melden
  vorlaufBrief: [7, 3, 1],                                       // Tage vor der Frist
  briefZeit: "09:00",
  terminNachlauf: 3,                                             // Stunden, dann wandert ein Termin ins Archiv
  ruhe: { an: true, von: "22:00", bis: "07:00" },
  zeiten: { frueh: "07:30", vormittag: "10:00", mittag: "12:00", nachmittag: "15:00", abend: "18:30", nacht: "22:00", ohne: "09:00" },
  spaeter: [30, 60, 180],                                        // Minuten bei "Später"
  person: "jarvis",                                              // jarvis oder friday
  friday: { quelle: "iphone", natuerlich: "de-DE-SeraphinaMultilingualNeural" },
  klang: 30,                                                     // Technik-Klang von Thorsten, 0 bis 100
  stimme: { an: true, quelle: "iphone", name: "", natuerlich: "de-DE-ConradNeural", tempo: 1, briefeLokal: true },
  stimmen: ["de-DE-ConradNeural", "de-DE-FlorianMultilingualNeural", "de-DE-KillianNeural", "de-DE-ChristophNeural", "de-DE-KasperNeural", "de-DE-RalfNeural", "de-DE-KatjaNeural", "de-DE-SeraphinaMultilingualNeural"],
  ton: "butler",
  sprueche: {
    termin: ["{zeit}. Ich sage es lieber einmal zu oft.", "{zeit}. Nur, damit es keine Überraschung wird."],
    termin_jetzt: ["Es ist so weit.", "Jetzt. Ich wünsche gutes Gelingen."],
    brief_vorher: ["Die Frist ist {zeit}. Noch ist alles entspannt.", "Frist {zeit}. Jetzt erledigt ist später gefreut."],
    brief_heute: ["Heute ist der letzte Tag. Ich muss darauf bestehen.", "Heute läuft die Frist ab. Ich gehe nicht weg."],
    brief_danach: ["Die Frist war {zeit}. Das sollten wir sofort klären."],
    erste_locker: ["Nur ein kleiner Hinweis, ganz ohne Eile.", "Falls du gerade einen Moment hast."],
    erste_normal: ["Du wolltest daran denken. Ich habe es getan.", "Es wäre jetzt so weit."],
    erste_dringend: ["Jetzt wäre der richtige Moment. Wirklich jetzt.", "Das duldet leider keinen Aufschub."],
    wieder_locker: ["Steht noch auf der Liste. Kein Drama."],
    wieder_normal: ["Zum {anzahl}. Mal. Noch bin ich höflich.", "Immer noch offen. Ich habe Geduld, die Sache weniger."],
    wieder_dringend: ["Zum {anzahl}. Mal, und ich zähle mit.", "Ich muss leider darauf bestehen."],
    erledigt: ["Sehr schön. Ein Punkt weniger.", "Notiert und abgehakt.", "Wusste ich doch.", "Erledigt. Ich ziehe mich zurück."],
    nichts: ["Heute liegt nichts an. Genieß es.", "Alles ruhig. Verdächtig ruhig."],
    gruss_frueh: ["Guten Morgen, {name}."], gruss_tag: ["Hallo, {name}."], gruss_abend: ["Guten Abend, {name}."], gruss_nacht: ["Noch wach, {name}?"],
  },
  sprueche_friday: {
    termin: ["{zeit}. Hab ich für dich im Blick.", "{zeit}. Plan schon mal den Weg ein."],
    termin_jetzt: ["Los geht's!", "Jetzt. Du packst das."],
    brief_vorher: ["Frist {zeit}. Machen wir das schnell weg?", "{zeit} ist Schluss. Noch hast du Luft."],
    brief_heute: ["Letzter Tag, {name}. Ausreden sind aus.", "Heute oder nie. Eher heute."],
    brief_danach: ["Die Frist war {zeit}. Komm, wir retten das jetzt."],
    erste_locker: ["Nur so ein Gedanke. Kein Stress.", "Wenn du gerade eh stehst."],
    erste_normal: ["Hey, da war doch was.", "Kleiner Schubs von mir."],
    erste_dringend: ["Jetzt. Nicht gleich, jetzt.", "Das hier brennt ein bisschen."],
    wieder_locker: ["Liegt immer noch da. Ich sag's nur."],
    wieder_normal: ["Runde {anzahl}. Ich hab Zeit, du auch?", "Immer noch ich. Immer noch offen."],
    wieder_dringend: ["Runde {anzahl}. Ich kann das den ganzen Tag.", "Netter Versuch. Ich bin noch da."],
    erledigt: ["Na also!", "Boom. Weg damit.", "Läuft bei dir.", "Erledigt. Das war doch gar nicht so schlimm."],
    nichts: ["Nichts los heute. Füße hoch!", "Leere Liste. Hab ich gern."],
    gruss_frueh: ["Morgen, {name}!"], gruss_tag: ["Hey, {name}."], gruss_abend: ["Na, {name}? Feierabend?"], gruss_nacht: ["{name}, geh schlafen."],
  },
  kategorien: ["Rechnung", "Vertrag", "Behörde", "Versicherung", "Bank", "Gesundheit", "Wohnung", "Arbeit", "Sonstiges"],
  modelle: ["@cf/google/gemma-4-26b-a4b-it", "@cf/meta/llama-4-scout-17b-16e-instruct", "@cf/mistralai/mistral-small-3.1-24b-instruct"],
  sperreNach: 60,                                                // Sekunden im Hintergrund
  fotoKopie: true,                                               // hochgeladene Fotos in der App behalten
  bewegung: true, scan: true,
  backupTage: 30,
};
/* ===== ENDE ANPASSEN ===== */

const VERSION = "1.2.0", VERSION_DIENST = "1.1.0";
const STUFEN = { locker: "Locker", normal: "Normal", dringend: "Dringend" };
const ARTEN = { termin: "Termin", erinnerung: "Erinnerung", brief: "Brief" };
const WDH = { "": "Einmalig", tag: "Täglich", werktags: "Montag bis Freitag", woche: "Wöchentlich", zweiwochen: "Alle 2 Wochen", monat: "Monatlich", quartal: "Alle 3 Monate", halbjahr: "Alle 6 Monate", jahr: "Jährlich" };
const SPRUCH_NAMEN = { termin: "Termin, vorher", termin_jetzt: "Termin, genau zur Uhrzeit", brief_vorher: "Brief, vor der Frist", brief_heute: "Brief, letzter Tag", brief_danach: "Brief, Frist vorbei", erste_locker: "Locker, erstes Mal", erste_normal: "Normal, erstes Mal", erste_dringend: "Dringend, erstes Mal", wieder_locker: "Locker, wiederholt", wieder_normal: "Normal, wiederholt", wieder_dringend: "Dringend, wiederholt", erledigt: "Erledigt", nichts: "Nichts zu tun", gruss_frueh: "Begrüßung morgens", gruss_tag: "Begrüßung tagsüber", gruss_abend: "Begrüßung abends", gruss_nacht: "Begrüßung nachts" };
const PERSONEN = { jarvis: "Jarvis", friday: "Friday" };
const SACHLICH = { termin: ["{zeit}"], termin_jetzt: ["Beginnt jetzt"], brief_vorher: ["Frist {zeit}"], brief_heute: ["Frist läuft heute ab"], brief_danach: ["Frist war {zeit}"], erste_locker: ["Fällig"], erste_normal: ["Fällig"], erste_dringend: ["Dringend fällig"], wieder_locker: ["Noch offen"], wieder_normal: ["Noch offen, {anzahl}. Erinnerung"], wieder_dringend: ["Dringend, {anzahl}. Erinnerung"], erledigt: ["Erledigt."], nichts: ["Heute ist nichts fällig."], gruss_frueh: ["Guten Morgen."], gruss_tag: ["Guten Tag."], gruss_abend: ["Guten Abend."], gruss_nacht: ["Guten Abend."] };
const B = {
  haken: '<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="11"/><path class="ok" d="m10 15.5 3.5 3.5 6.5-7.5"/></svg>',
  ton: '<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>',
  zu: '<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  stift: '<svg viewBox="0 0 24 24"><path d="m4 20 1-4L16 5l3 3L8 19z"/></svg>',
  foto: '<svg viewBox="0 0 24 24"><path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13" r="3.3"/></svg>',
  bild: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="m5 17 5-5 4 4 2-2 4 4"/></svg>',
};
const $ = (s, w = document) => w.querySelector(s);
const $$ = (s, w = document) => [...w.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const warte = ms => new Promise(r => setTimeout(r, ms));
const neueId = () => Date.now().toString(36) + Array.from(crypto.getRandomValues(new Uint8Array(6)), x => (x % 36).toString(36)).join("");
const eins = l => l && l.length ? l[Math.floor(Math.random() * l.length)] : "";
const { zeitLesen, serie, einordnen, tagText, zwei } = window.Zeit;

const S = { ein: null, eintraege: [], tab: "heute", gesperrt: true, verbunden: null, status: null, ring: "ruhe", pegel: 0, auswahl: 0, suche: "", oeffne: "" };

/* ---------- Speicher (IndexedDB) ---------- */
let dbP;
const db = () => dbP ||= new Promise((ok, nein) => {
  const r = indexedDB.open("jarvis", 1);
  r.onupgradeneeded = () => { const d = r.result; d.createObjectStore("kv"); d.createObjectStore("eintraege", { keyPath: "id" }); d.createObjectStore("fotos", { keyPath: "id" }); };
  r.onsuccess = () => { r.result.onclose = () => { dbP = null; }; ok(r.result); };
  r.onerror = () => { dbP = null; nein(r.error); };
});
async function lager(name, art, f) {
  const d = await db();
  return new Promise((ok, nein) => { const t = d.transaction(name, art), r = f(t.objectStore(name)); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => nein(t.error); });
}
const kvLies = k => lager("kv", "readonly", s => s.get(k));
const kvSetz = (k, v) => lager("kv", "readwrite", s => s.put(v, k));
const einSpeichern = () => kvSetz("einstellungen", S.ein);
async function sichern(e) { e.geaendert = Date.now(); await lager("eintraege", "readwrite", s => s.put(e)); const i = S.eintraege.findIndex(x => x.id === e.id); i < 0 ? S.eintraege.push(e) : S.eintraege[i] = e; planBald(); }
async function entfernen(e) { await lager("eintraege", "readwrite", s => s.delete(e.id)); for (const f of e.fotos || []) if (!S.eintraege.some(x => x.id !== e.id && (x.fotos || []).includes(f))) await lager("fotos", "readwrite", s => s.delete(f)); S.eintraege = S.eintraege.filter(x => x.id !== e.id); planBald(); }
function mischen(a, b) {
  if (b === undefined || b === null) return structuredClone(a);
  if (Array.isArray(a) || typeof a !== "object") return b;
  const r = {}; for (const k of Object.keys(a)) r[k] = mischen(a[k], b[k]); return r;
}

/* ---------- Zeit ---------- */
function zeitpunkt(datum, zeit) { const [j, m, t] = datum.split("-").map(Number), [h, mi] = (zeit || S.ein.zeiten.ohne).split(":").map(Number); return new Date(j, m - 1, t, h, mi).getTime(); }
const wann = e => e.datum ? zeitpunkt(e.datum, e.art === "brief" ? S.ein.briefZeit : e.zeit) : null;
const heuteT = () => tagText(new Date());
function tagWort(datum, kurz) {
  const d = Math.round((new Date(datum + "T12:00") - new Date(heuteT() + "T12:00")) / 864e5);
  const n = { "-1": "gestern", 0: "heute", 1: "morgen", 2: "übermorgen" }[d];
  if (n) return n;
  const x = new Date(datum + "T12:00");
  return x.toLocaleDateString("de-DE", kurz ? { weekday: "short", day: "numeric", month: "short" } : { weekday: "long", day: "numeric", month: "long", ...(Math.abs(d) > 300 ? { year: "numeric" } : {}) });
}
const uhrT = t => { const d = new Date(t); return zwei(d.getHours()) + ":" + zwei(d.getMinutes()); };
function dauer(m) { return m % 1440 === 0 ? (m === 1440 ? "1 Tag" : m / 1440 + " Tage") : m % 60 === 0 ? (m === 60 ? "1 Stunde" : m / 60 + " Stunden") : m + " Minuten"; }
const offen = () => S.eintraege.filter(e => !e.erledigt);
const ueberfaellig = e => { const t = wann(e); return t !== null && (e.art === "brief" ? e.datum < heuteT() : t <= Date.now()); };
/* Stufe, wie sie gerade wirkt: Briefe und Termine werden von selbst dringend. */
function stufe(e) {
  if (e.erledigt) return "fertig";
  if (e.art === "erinnerung") return e.stufe || "normal";
  if (!e.datum) return "locker";
  if (e.art === "termin") return wann(e) - Date.now() < 2 * 36e5 ? "dringend" : e.datum === heuteT() ? "normal" : "locker";
  const tage = (new Date(e.datum + "T12:00") - new Date(heuteT() + "T12:00")) / 864e5;
  return tage <= 0 ? "dringend" : tage <= Math.max(0, ...S.ein.vorlaufBrief) ? "normal" : "locker";
}
const ichBin = () => PERSONEN[S.ein.person] || "Jarvis";
const spruchTeil = () => S.ein.person === "friday" ? "sprueche_friday" : "sprueche";
/* {name} kennt der Dienst nicht, darum hier schon einsetzen. */
const mitName = t => S.ein.name ? t.replaceAll("{name}", S.ein.name) : t.replace(/^\{name\}, (.)/, (_, c) => c.toUpperCase()).replace(/,? ?\{name\}/g, "");
const sprueche = () => Object.fromEntries(Object.entries(S.ein.ton === "butler" ? S.ein[spruchTeil()] : SACHLICH).map(([k, l]) => [k, l.map(mitName)]));

/* ---------- Verbindung zum Dienst ---------- */
const dienstDa = () => !!(S.ein.dienst.url && S.ein.dienst.key);
async function ruf(pfad, methode = "GET", inhalt, ms = 60000) {
  if (!dienstDa()) throw Object.assign(new Error("Noch kein Dienst verbunden"), { art: "ohne" });
  const ab = new AbortController(), t = setTimeout(() => ab.abort(), ms);
  let r, j;
  try {
    r = await fetch(S.ein.dienst.url + pfad, { method: methode, headers: { "x-schluessel": S.ein.dienst.key, ...(typeof inhalt === "object" ? { "content-type": "application/json" } : { "content-type": "text/plain" }) }, body: inhalt === undefined ? undefined : typeof inhalt === "string" ? inhalt : JSON.stringify(inhalt), signal: ab.signal });
    j = await r.json();
  } catch (e) { throw Object.assign(new Error("Dienst nicht erreichbar"), { art: "netz" }); }
  finally { clearTimeout(t); }
  if (!r.ok) {
    const w = { schluessel: "Der Schlüssel passt nicht", kontingent: "Das kostenlose KI-Kontingent für heute ist aufgebraucht", db_fehlt: "Im Worker fehlt die Datenbank DB", ki_fehlt: "Im Worker fehlt die Verbindung AI" };
    throw Object.assign(new Error(w[j.fehler] || "Der Dienst meldet einen Fehler: " + (j.text || j.fehler || r.status)), { art: j.fehler });
  }
  return j;
}
function planEintrag(e) {
  const t = wann(e);
  if (t === null) return null;
  const p = { id: e.id, art: e.art, titel: e.titel, stufe: e.stufe || "normal", faellig: t, betrag: e.betrag || "", absender: e.absender || "", snooze: e.snooze || null };
  if (e.art === "termin") {
    const v = [...S.ein.vorlaufTermin].sort((a, b) => a - b);
    p.zeiten = v.map((m, i) => ({ t: t - m * 60000, hart: i === 0 })); p.endet = t;
    if (S.ein.terminPuenktlich || !v.length) { p.zeiten.push({ t, hart: true }); p.endet = t + 1; }
  } else if (e.art === "brief") {
    p.zeiten = S.ein.vorlaufBrief.filter(x => x > 0).map(x => { const d = new Date(t); d.setDate(d.getDate() - x); return { t: d.getTime() }; });
    p.ab = t; p.alle = S.ein.stufen.dringend;
  } else { p.ab = t; p.alle = S.ein.stufen[p.stufe]; }
  p.sig = [p.faellig, p.snooze, p.ab, p.alle, (p.zeiten || []).map(z => z.t).join(), JSON.stringify(S.ein.ruhe)].join("|");
  return p;
}
/* Wann meldet sich Jarvis zu diesem Eintrag als Nächstes? Gleiche Regeln wie im Dienst. */
function naechsteMeldung(e) {
  const p = planEintrag(e), j = Date.now(); if (!p) return null;
  if (p.snooze > j) return p.snooze;
  const r = S.ein.ruhe, min = z => { const [h, m] = z.split(":").map(Number); return h * 60 + m; };
  const wach = t => { if (!r.an) return t; const d = new Date(t), x = d.getHours() * 60 + d.getMinutes(), v = min(r.von), b = min(r.bis); return v !== b && (v < b ? x >= v && x < b : x >= v || x < b) ? t + ((b - x + 1440) % 1440) * 60000 : t; };
  const k = (p.zeiten || []).filter(z => z.t > j).map(z => z.hart ? z.t : wach(z.t)).filter(t => !p.endet || t < p.endet);
  if (p.ab > j) k.push(p.ab);
  return k.length ? Math.min(...k) : p.ab ? 0 : null;
}
function meldungsText(e) {
  if (!e.datum || !/^\d{4}-\d\d-\d\d$/.test(e.datum)) return e.art === "brief" ? "Ohne Frist erinnere ich nicht." : "";
  const n = naechsteMeldung(e);
  if (n === null) return "Dafür ist es zu kurzfristig, ich kann nicht mehr erinnern.";
  if (n === 0) return `Schon fällig. Ich erinnere alle ${dauer(e.art === "brief" ? S.ein.stufen.dringend : S.ein.stufen[e.stufe || "normal"])}.`;
  return `Ich melde mich ${tagWort(tagText(new Date(n)), true)} um ${uhrT(n)}.`;
}
let planUhr;
function planBald() { kvSetz("planOffen", true); badge(); clearTimeout(planUhr); planUhr = setTimeout(planSenden, 700); }
async function planSenden() {
  if (!dienstDa()) return;
  try {
    await ruf("/plan", "PUT", { eintraege: offen().map(planEintrag).filter(Boolean), einstellungen: { ruhe: S.ein.ruhe, sprueche: sprueche() } }, 20000);
    await kvSetz("planOffen", false); setzVerbunden(true);
  } catch (e) { setzVerbunden(false, e.message); }
}
function setzVerbunden(v, text = "") { const neu = S.verbunden !== v; S.verbunden = v; S.verbText = text; if (neu && S.tab === "heute" && !S.gesperrt) kopfMalen(); }
function badge() {
  if (!navigator.setAppBadge) return;
  const n = offen().filter(e => e.art !== "termin" && e.datum && e.datum <= heuteT() && wann(e) <= Date.now()).length;
  (n ? navigator.setAppBadge(n) : navigator.clearAppBadge()).catch(() => {});
}

/* ---------- Mitteilungen ---------- */
const pushGeht = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
async function mitteilungenAn(leise) {
  if (!pushGeht()) throw new Error("Mitteilungen gehen nur, wenn Jarvis vom Home-Bildschirm gestartet wird");
  if (!leise && await Notification.requestPermission() !== "granted") throw new Error("Mitteilungen sind nicht erlaubt. Du kannst sie in den iPhone-Einstellungen unter Mitteilungen freigeben.");
  if (Notification.permission !== "granted") return;
  const { key } = await ruf("/vapid");
  const roh = Uint8Array.from(atob(key.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
  const reg = await navigator.serviceWorker.ready;
  let abo = await reg.pushManager.getSubscription();
  if (abo && await kvLies("vapid") !== key) { await abo.unsubscribe(); abo = null; }
  abo ||= await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: roh });
  await ruf("/geraet", "POST", abo.toJSON());
  await kvSetz("vapid", key);
}
async function statusHolen() {
  if (!dienstDa()) return;
  try {
    const s = S.status = await ruf("/status", "GET", undefined, 15000);
    if (!s.passt) { setzVerbunden(false, "Der Schlüssel passt nicht"); return; }
    setzVerbunden(true); if (S.tab === "heute" && !S.gesperrt) kopfMalen();
    if (await kvLies("planOffen")) planSenden();
    if (s.geraete === 0 && pushGeht() && Notification.permission === "granted") await mitteilungenAn(true);
  } catch (e) { setzVerbunden(false, e.message); }
}

/* ---------- Vorlesen ---------- */
const sprechbar = t => t.replace(/\b0?(\d{1,2}):(\d{2})( Uhr)?/g, (_, h, m) => `${+h} Uhr${m === "00" ? "" : " " + +m}`).replace(/€/g, "Euro");
const spieler = new Audio(); let sprechNr = 0, vorgewaermt = false;
const STILLE = "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==";
const stimmTeil = () => S.ein.person === "friday" ? S.ein.friday : S.ein.stimme;
const natuerlich = () => stimmTeil().quelle === "natuerlich" && dienstDa() && navigator.onLine;
/* Alles, was aus einem Brief stammt. Bleibt bei eingeschaltetem Schutz auf dem iPhone. */
const istBrief = e => e.art === "brief" || !!(e.absender || e.betrag || e.briefdatum || (e.fotos || []).length);
const briefSchutz = () => natuerlich() && S.ein.stimme.briefeLokal;
function still() { sprechNr++; spieler.pause(); if (S.tonEnde) S.tonEnde(); if (T.w) T.w.postMessage({ art: "stopp", bis: T.nr }); for (const a of T.offen.values()) a.nein(new Error("angehalten")); T.offen.clear(); if ("speechSynthesis" in window) speechSynthesis.cancel(); S.ring = "ruhe"; S.redet = false; }
/* Wer spricht? Fällt eine Stimme aus, übernimmt die nächste: Azure, Thorsten, Anna. */
function werSpricht(brief) {
  if (natuerlich() && !(brief && S.ein.stimme.briefeLokal)) return "natuerlich";
  return S.ein.person === "jarvis" && T.da && stimmTeil().quelle !== "iphone" ? "thorsten" : "iphone";
}
async function sprich(text, brief) {
  if (!S.ein.stimme.an) return melde("Vorlesen ist in der Verwaltung ausgeschaltet");
  if (S.redet) return still();
  const nr = ++sprechNr, wer = werSpricht(brief); S.redet = true; text = sprechbar(text);
  if (wer === "iphone") return sprichLokal(text, nr);
  /* iOS gibt Ton nur direkt beim Tippen frei: Spieler und Ersatzstimme jetzt schon wecken. */
  spieler.src = STILLE; spieler.play().catch(() => {});
  if (!vorgewaermt && "speechSynthesis" in window) { vorgewaermt = true; const u = new SpeechSynthesisUtterance(" "); u.volume = 0; u.lang = "de-DE"; speechSynthesis.speak(u); }
  S.ring = "denkt";
  /* Thorsten rechnet Satz für Satz: Der erste läuft schon, während der Rest entsteht. */
  const teile = wer === "thorsten" ? saetze(text) : [text], toene = teile.map(t => wer === "thorsten" ? thorstenTon(t, brief) : stimmeHolen(t));
  toene.forEach(t => t.catch(() => {}));
  let i = 0;
  try {
    for (; i < teile.length; i++) { const ton = await toene[i]; if (nr !== sprechNr) return; await abspielen(ton, nr); if (nr !== sprechNr) return; if (i + 1 < teile.length) S.ring = "denkt"; }
    S.ring = "ruhe"; S.redet = false;
  } catch (e) {
    if (nr !== sprechNr) return;
    melde((e.name === "NotAllowedError" ? "Das iPhone hat den Ton blockiert" : e.message) + ". Anna springt ein."); sprichLokal(teile.slice(i).join(" "), nr);
  }
}
function abspielen(ton, nr) {
  return new Promise((ok, nein) => {
    if (S.tonUrl) URL.revokeObjectURL(S.tonUrl);
    const aus = f => x => { S.tonEnde = spieler.onended = spieler.onerror = null; f(x); };
    S.tonEnde = aus(ok); spieler.onended = aus(ok); spieler.onerror = aus(() => nein(new Error("Der Ton ließ sich nicht abspielen")));
    spieler.src = S.tonUrl = URL.createObjectURL(ton);
    spieler.play().then(() => { if (nr === sprechNr) S.ring = "spricht"; }, e => { if (e.name !== "AbortError") aus(nein)(e); });
  });
}
const saetze = t => t.replace(/([^\d\s][.!?]) (?=[A-ZÄÖÜ0-9„])/g, "$1\n").split("\n").map(x => x.trim()).filter(Boolean);

/* ---------- Thorsten (rechnet in stimme.js, komplett auf dem Gerät) ---------- */
const T = { w: null, nr: 0, offen: new Map(), da: false, laedt: null, uhr: 0 };
function thorstenStart() {
  if (T.w) return T.w;
  const w = T.w = new Worker("stimme.js");
  w.onmessage = ({ data: d }) => {
    if (d.art === "stand") { T.laedt = d.anteil; return ladeBalken(); }
    if (d.art === "geladen") return thorstenFertig("");
    const a = T.offen.get(d.nr);
    if (a) { T.offen.delete(d.nr); d.art === "ton" ? a.ok(d.ton) : a.nein(new Error("Thorsten hat gepatzt: " + d.text)); }
    else if (d.art === "fehler") thorstenFertig(d.text);
  };
  w.onerror = e => { e.preventDefault(); const l = T.laedt !== null; thorstenAus(); if (l) thorstenFertig("Hintergrundprozess gestoppt"); };
  return w;
}
function thorstenAus() { clearTimeout(T.uhr); if (T.w) T.w.terminate(); T.w = null; for (const a of T.offen.values()) a.nein(new Error("Thorsten wurde unterbrochen")); T.offen.clear(); }
/* Nach drei Minuten Pause wieder beenden, das spart Speicher. */
function thorstenPause() { clearTimeout(T.uhr); T.uhr = setTimeout(() => { if (T.laedt === null && !T.offen.size) thorstenAus(); else thorstenPause(); }, 180000); }
async function thorstenTon(text, brief) {
  const wunsch = { text, stimme: "thorsten", tempo: S.ein.stimme.tempo, klang: S.ein.klang / 100 };
  const da = brief ? null : await merkerLies(wunsch); if (da) return da;
  const ton = await new Promise((ok, nein) => {
    const nr = ++T.nr; let z = setTimeout(() => { T.offen.delete(nr); nein(new Error("Thorsten braucht zu lange")); }, 45000);
    T.offen.set(nr, { ok: x => { clearTimeout(z); ok(x); }, nein: x => { clearTimeout(z); nein(x); } });
    thorstenStart().postMessage({ art: "sprich", nr, ...wunsch }); thorstenPause();
  });
  const b = new Blob([ton], { type: "audio/wav" }); if (!brief) merkerSetz(wunsch, b); return b;
}
async function thorstenLaden() {
  if (T.laedt !== null) return;
  if (!("caches" in window) || !("Worker" in window)) return melde("Dieser Browser kann die Stimme nicht laden.");
  thorstenAus(); T.laedt = 0; verwaltungNeu(); thorstenStart().postMessage({ art: "laden" });
}
async function thorstenFertig(fehler) {
  T.laedt = null; T.da = !fehler;
  if (fehler) { thorstenAus(); melde("Thorsten hat nicht geklappt: " + fehler + ". Schon Geladenes bleibt, versuch es einfach noch einmal."); }
  else { S.ein.stimme.quelle = "thorsten"; await einSpeichern(); melde("Thorsten ist bereit."); }
  verwaltungNeu();
}
async function thorstenWeg() {
  if (!confirm("Thorsten vom iPhone löschen? Du kannst ihn jederzeit neu laden.")) return;
  still(); thorstenAus(); await caches.delete("thorsten-1"); T.da = false; if (S.ein.stimme.quelle === "thorsten") S.ein.stimme.quelle = "iphone"; await einSpeichern(); verwaltungNeu(); melde("Thorsten ist gelöscht.");
}
function ladeBalken() { const b = $("#lade"); if (b) { b.value = T.laedt; $("#ladetext").textContent = `${Math.round(T.laedt * 100)} % geladen`; } }
const verwaltungNeu = () => { if (S.tab === "verwaltung" && !S.gesperrt) verwaltung($("#seite")); };
function sprichLokal(text, nr) {
  if (!("speechSynthesis" in window)) { S.redet = false; S.ring = "ruhe"; return; }
  speechSynthesis.cancel(); vorgewaermt = true;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "de-DE"; u.rate = S.ein.stimme.tempo;
  const v = speechSynthesis.getVoices().find(x => x.name === S.ein.stimme.name); if (v) u.voice = v;
  u.onstart = () => { if (nr === sprechNr) S.ring = "spricht"; }; u.onend = u.onerror = () => { if (nr === sprechNr) { S.ring = "ruhe"; S.redet = false; } };
  S.sprecher = u; speechSynthesis.speak(u);
}
/* Schon Vorgelesenes kommt aus dem Zwischenspeicher (die letzten 80 Stücke). */
const merkerName = async w => "./stimme/" + [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(w))))].map(x => x.toString(16).padStart(2, "0")).join("");
async function merkerLies(w) { try { const r = await (await caches.open("stimme")).match(await merkerName(w)); return r ? await r.blob() : null; } catch { return null; } }
async function merkerSetz(w, ton) { try { const c = await caches.open("stimme"); await c.put(await merkerName(w), new Response(ton)); const k = await c.keys(); for (const x of k.slice(0, Math.max(0, k.length - 80))) await c.delete(x); } catch { } }
async function stimmeHolen(text) {
  const wunsch = { text, stimme: stimmTeil().natuerlich, tempo: S.ein.stimme.tempo }, da = await merkerLies(wunsch);
  if (da) return da;
  const ab = new AbortController(), t = setTimeout(() => ab.abort(), 10000); let r;
  try { r = await fetch(S.ein.dienst.url + "/stimme", { method: "POST", headers: { "x-schluessel": S.ein.dienst.key, "content-type": "application/json" }, body: JSON.stringify(wunsch), signal: ab.signal }); if (r.ok) r = await r.blob(); }
  catch { throw new Error("Die natürliche Stimme ist nicht erreichbar"); } finally { clearTimeout(t); }
  if (!(r instanceof Blob)) {
    const f = (await r.json().catch(() => ({}))).fehler;
    throw new Error({ stimme_fehlt: "Azure ist noch nicht eingerichtet", unbekannt: "Der Worker-Code ist noch der alte", stimme_schluessel: "Azure lehnt Schlüssel oder Region ab", stimme_voll: "Das Azure-Kontingent ist gerade erschöpft", stimme_name: "Diese Stimme kennt Azure nicht" }[f] || "Azure meldet einen Fehler");
  }
  const ton = new Blob([r], { type: "audio/mpeg" }); merkerSetz(wunsch, ton); return ton;
}
const gruss = () => { const d = new Date(), h = d.getHours(), l = sprueche()[h < 4 ? "gruss_nacht" : h < 11 ? "gruss_frueh" : h < 18 ? "gruss_tag" : "gruss_abend"]; return l[d.getDate() % l.length] || ""; };
const mz = (n, a, b) => n === 1 ? a : `${n} ${b}`;
const heutige = () => offen().filter(e => e.datum && e.datum <= heuteT()).sort((a, b) => wann(a) - wann(b));
function lageSatz() {
  const h = heutige(), t = h.filter(e => e.art === "termin" && wann(e) > Date.now()).length, r = h.filter(e => e.art === "erinnerung").length, b = h.filter(e => e.art === "brief").length;
  const l = [t && mz(t, "ein Termin", "Termine"), r && mz(r, "eine Erinnerung", "Erinnerungen"), b && mz(b, "ein Brief mit Frist", "Briefe mit Frist")].filter(Boolean);
  if (!l.length) { S.nichts ||= eins(sprueche().nichts); return S.nichts; }
  const s = l.length > 1 ? l.slice(0, -1).join(", ") + " und " + l.at(-1) : l[0];
  return `Heute ${s}.`.replace("Heute ein", "Heute steht ein").replace(/^(Heute steht .*)\.$/, "$1 an.");
}
function vorleseText(e) {
  const z = !e.datum ? "" : e.art === "brief" ? `Frist ${tagWort(e.datum)}` : `${tagWort(e.datum)}${e.zeit ? " um " + e.zeit + " Uhr" : ""}`;
  let neu = "";
  if (!e.erledigt && e.snooze > Date.now()) {
    const t = `${tagWort(tagText(new Date(e.snooze)))} um ${uhrT(e.snooze)} Uhr`;
    neu = e.art === "brief" ? `Ich erinnere dich wieder ${t}` : `verschoben auf ${t}`;
  }
  const wannT = neu && e.art !== "brief" ? `Ursprünglich ${z}, ${neu}` : [z, neu].filter(Boolean).join(". ");
  return [e.titel + (e.absender ? `, von ${e.absender}` : ""), e.betrag, wannT, e.notiz].filter(Boolean).map(x => String(x).trim().replace(/([^.!?])$/, "$1.")).join(" ");
}
function tagVorlesen() {
  const zu = briefSchutz(), h = heutige().filter(e => !zu || !istBrief(e)), m = offen().filter(e => e.datum && tagWort(e.datum) === "morgen").sort((a, b) => wann(a) - wann(b));
  const mt = m.filter(e => !zu || !istBrief(e)).map(e => e.titel), mb = m.length - mt.length; if (mb) mt.push(mz(mb, "ein Brief", "Briefe"));
  sprich([gruss(), lageSatz(), ...h.map(e => {
    const v = e.snooze > Date.now(), vt = v && tagText(new Date(e.snooze));
    return (e.datum < heuteT() ? "Noch offen: " : "") + (!v && e.zeit && e.art !== "brief" ? `${e.zeit} Uhr, ` : "") + e.titel + (v ? `, verschoben auf ${vt === heuteT() ? "" : tagWort(vt) + " um "}${uhrT(e.snooze)} Uhr` : "") + ".";
  }), mt.length ? "Morgen: " + mt.join(", ") + "." : ""].filter(Boolean).join(" "), !zu && [...h, ...m].some(istBrief));
}

/* ---------- Ring ---------- */
const TON = { jarvis: { l: "143,220,255", m: "91,157,189", g: "70,160,205", h: "224,245,255" }, friday: { l: "255,179,128", m: "184,122,84", g: "214,120,60", h: "255,240,226" } };
const FARBE = { locker: "#8fdcff", normal: "#ffb84d", dringend: "#ff6b66" };
function ringLauf(cv, mitTag) {
  const g = cv.getContext("2d"); let zuletzt = 0, dreh = 0, p = 0;
  function mal(t) {
    if (!cv.isConnected) return;
    requestAnimationFrame(mal);
    if (document.hidden || (S.gesperrt && mitTag) || t - zuletzt < 32) return;
    const dt = Math.min(100, t - zuletzt); zuletzt = t;
    const ruhig = !S.ein.bewegung || matchMedia("(prefers-reduced-motion:reduce)").matches;
    const w = cv.clientWidth, dpr = Math.min(3, devicePixelRatio || 1);
    if (!w) return;
    if (cv.width !== Math.round(w * dpr)) cv.width = cv.height = Math.round(w * dpr);
    g.setTransform(dpr * w / 300, 0, 0, dpr * w / 300, 0, 0); g.clearRect(0, 0, 300, 300); g.translate(150, 150);
    dreh += ruhig ? 0 : dt * (S.ring === "denkt" ? .0032 : .00012);
    p += (((S.ring === "hoert" ? S.pegel : S.ring === "spricht" ? .35 + .3 * Math.abs(Math.sin(t / 130) * Math.sin(t / 310)) : 0)) - p) * .35;
    const puls = ruhig ? .5 : .5 + .5 * Math.sin(t / 1500);
    const F = TON[S.ein.person] || TON.jarvis, jetzt = new Date(), anteil = (jetzt.getHours() * 60 + jetzt.getMinutes()) / 1440;
    const s = g.createRadialGradient(0, 0, 10, 0, 0, 112);
    s.addColorStop(0, `rgba(${F.g},${.16 + .06 * puls + p * .3})`); s.addColorStop(1, `rgba(${F.g},0)`);
    g.fillStyle = s; g.beginPath(); g.arc(0, 0, 112, 0, 7); g.fill();
    /* 24-Stunden-Kranz: Mitternacht oben */
    for (let i = 0; i < 96; i++) {
      const a = i / 96 * 2 * Math.PI - Math.PI / 2, gross = i % 24 === 0, stunde = i % 4 === 0;
      g.strokeStyle = i / 96 <= anteil ? `rgba(${F.l},.85)` : `rgba(${F.m},.3)`; g.lineWidth = stunde ? 1.8 : 1;
      const r1 = gross ? 118 : stunde ? 122 : 126;
      g.beginPath(); g.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); g.lineTo(Math.cos(a) * 130, Math.sin(a) * 130); g.stroke();
    }
    /* innere Segmente */
    g.lineCap = "butt";
    for (const [r, b, n, l, v, al] of [[106, 5, 7, .62, 1, .55], [96, 1.2, 3, .8, -1.7, .7], [90, 2.5, 24, .45, .6, .35]]) {
      g.strokeStyle = `rgba(${F.l},${al * (.75 + .25 * puls)})`; g.lineWidth = b;
      for (let i = 0; i < n; i++) { const a = dreh * v + i / n * 2 * Math.PI; g.beginPath(); g.arc(0, 0, r, a, a + l * 2 * Math.PI / n); g.stroke(); }
    }
    /* Stimme */
    if (p > .01) {
      g.strokeStyle = `rgba(${F.h},.9)`; g.lineWidth = 2;
      for (let i = 0; i < 72; i++) { const a = i / 72 * 2 * Math.PI, h = 2 + 34 * p * (.35 + .65 * Math.abs(Math.sin(i * 1.7 + t / 90) * Math.cos(i * .6 - t / 170))); g.beginPath(); g.moveTo(Math.cos(a) * 84, Math.sin(a) * 84); g.lineTo(Math.cos(a) * (84 - h), Math.sin(a) * (84 - h)); g.stroke(); }
    }
    if (mitTag) {
      for (const e of S.eintraege) {
        if (e.datum !== heuteT() || (e.erledigt && e.vorbei)) continue;
        const d = new Date(wann(e)), a = (d.getHours() * 60 + d.getMinutes()) / 1440 * 2 * Math.PI - Math.PI / 2, x = Math.cos(a) * 139, y = Math.sin(a) * 139;
        g.beginPath(); g.arc(x, y, 5, 0, 7);
        if (e.erledigt) { g.strokeStyle = `rgb(${F.m})`; g.lineWidth = 1.5; g.stroke(); } else { g.fillStyle = FARBE[stufe(e)]; g.fill(); }
      }
      const a = anteil * 2 * Math.PI - Math.PI / 2;
      g.strokeStyle = "#eef9ff"; g.lineWidth = 2.4; g.beginPath(); g.moveTo(Math.cos(a) * 112, Math.sin(a) * 112); g.lineTo(Math.cos(a) * 133, Math.sin(a) * 133); g.stroke();
    }
  }
  requestAnimationFrame(mal);
}

/* ---------- Seiten ---------- */
function karte(e) {
  const st = stufe(e), t = wann(e);
  let z = e.erledigt ? (e.vorbei ? "War " : "Erledigt ") + tagWort(tagText(new Date(e.erledigt)), true) : "";
  if (!e.erledigt) {
    if (e.art === "brief") z = e.datum ? `<em>${e.datum < heuteT() ? "Frist war" : "Frist"} ${tagWort(e.datum, true)}</em>` : "Ohne Frist";
    else z = `<em>${tagWort(e.datum, true)}${e.zeit ? ", " + e.zeit : ""}</em>`;
    if (e.snooze > Date.now()) z += `, wieder ${tagWort(tagText(new Date(e.snooze)), true)} ${uhrT(e.snooze)}`;
  }
  const mehr = [e.absender, (e.betrag || "").replace(/ /g, "\u00a0"), e.wdh && WDH[e.wdh]].filter(Boolean).map(esc).join(" · ");
  return `<div class="karte ${st}" data-id="${e.id}"><button class="haken" data-tu="haken" aria-label="${e.erledigt ? "Wieder öffnen" : "Erledigt"}: ${esc(e.titel)}">${B.haken}</button><button class="inhalt" data-tu="auf"><strong>${esc(e.titel)}</strong><small>${z}${mehr ? (z ? " · " : "") + mehr : ""}</small></button><button class="ton" data-tu="ton" aria-label="Vorlesen: ${esc(e.titel)}">${B.ton}</button></div>`;
}
const liste = l => `<div class="liste">${l.map(karte).join("")}</div>`;
function hinweise() {
  let h = "";
  if (!dienstDa()) h += `<div class="hinweis">Damit ich dich erinnern und Sprache verstehen kann, fehlt noch die Verbindung zu Cloudflare. Das sind einmalig sieben Schritte.<br><button class="k" data-tu="einrichten">Jetzt einrichten</button></div>`;
  else if (S.verbunden === false) h += `<div class="hinweis">${esc(S.verbText)}. Neue Erinnerungen sind gespeichert, aber noch nicht scharf.<br><button class="k" data-tu="nochmal">Erneut versuchen</button></div>`;
  else if (S.status && S.status.passt && S.status.version < VERSION_DIENST) h += `<div class="hinweis">Der Code im Cloudflare-Worker ist noch die alte Version ${esc(S.status.version)}.<br><button class="k" data-tu="worker">Neuen Code kopieren</button></div>`;
  else if (pushGeht() && Notification.permission !== "granted") h += `<div class="hinweis">Mitteilungen sind noch aus. Ohne sie kann ich dich nicht erinnern.<br><button class="k" data-tu="push">Mitteilungen einschalten</button></div>`;
  else if (S.status && S.status.pushFehler) h += `<div class="hinweis">Die letzte Mitteilung kam nicht durch.<br><button class="k" data-tu="push">Neu anmelden</button></div>`;
  if (S.ein.backupTage && S.eintraege.length > 4 && Date.now() - (S.backup || 0) > S.ein.backupTage * 864e5) h += `<div class="hinweis">${S.backup ? "Das letzte Backup ist eine Weile her." : "Es gibt noch kein Backup."}<br><button class="k" data-tu="backup">Jetzt sichern</button></div>`;
  return h;
}
function kopfMalen() {
  const k = $("#kopfzeile"); if (!k) return;
  k.innerHTML = `<span>${new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })}</span><span class="${S.verbunden ? "an" : "aus"}">${S.verbunden ? "Verbunden" : dienstDa() ? "Offline" : "Nicht verbunden"}</span>`;
  $("#hinweise").innerHTML = hinweise();
}
const SEITEN = {
  heute(w) {
    const h = heutige(), bald = offen().filter(e => e.datum > heuteT()).sort((a, b) => wann(a) - wann(b)).slice(0, 5), ohne = offen().filter(e => e.art === "brief" && !e.datum);
    w.innerHTML = `<header class="kopf" id="kopfzeile"></header>
      <button class="ringfeld" data-tu="tag" aria-label="Tagesüberblick vorlesen"><canvas></canvas><span class="ringmitte"><b id="uhr">${uhrT(Date.now())}</b><span>${h.length ? h.length + " offen" : "Nichts offen"}</span></span></button>
      <p class="ansage">${esc(gruss())} ${esc(lageSatz())}</p>
      <div class="schnell"><button class="k" data-tu="tippen">${B.stift}Tippen</button><button class="k" data-tu="foto">${B.foto}Brief</button></div>
      <div id="hinweise" style="margin-top:16px"></div>
      ${h.length ? `<h2>Heute</h2>${liste(h)}` : ""}
      ${bald.length ? `<h2>Demnächst</h2>${liste(bald)}` : ""}
      ${ohne.length ? `<h2>Papiere ohne Frist</h2>${liste(ohne.slice(0, 3))}` : ""}
      ${!h.length && !bald.length && !ohne.length ? `<div class="leer" style="margin-top:18px">Tipp auf das Mikrofon und sag zum Beispiel: „Morgen früh Batterien mitnehmen“ oder „Donnerstag 14 Uhr Zahnarzt“.</div>` : ""}`;
    kopfMalen(); ringLauf($("canvas", w), true);
  },
  alles(w) {
    const l = offen().filter(e => e.datum).sort((a, b) => wann(a) - wann(b)), gr = new Map();
    const passt = e => !S.suche || [e.titel, e.absender, e.notiz, e.kategorie, e.betrag].join(" ").toLowerCase().includes(S.suche.toLowerCase());
    for (const e of l.filter(passt)) { const k = e.datum < heuteT() ? "Überfällig" : tagWort(e.datum); gr.set(k, [...(gr.get(k) || []), e]); }
    const f = S.eintraege.filter(e => e.erledigt && passt(e)).sort((a, b) => b.erledigt - a.erledigt);
    w.innerHTML = `<h1>Alles</h1><input class="suche" type="search" placeholder="Suchen" aria-label="Suchen" value="${esc(S.suche)}"><div id="treffer">${[...gr].map(([k, x]) => `<h2>${k[0].toUpperCase() + k.slice(1)}</h2>${liste(x)}`).join("") || `<div class="leer" style="margin-top:14px">${S.suche ? "Dazu finde ich nichts Offenes." : "Keine offenen Termine oder Erinnerungen."}</div>`}
      ${f.length ? `<h2>Archiv</h2>${liste(f.slice(0, S.suche ? 100 : 30))}` : ""}</div>`;
    sucheAn(w, "alles");
  },
  papiere(w) {
    const passt = e => !S.suche || [e.titel, e.absender, e.notiz, e.kategorie, e.betrag].join(" ").toLowerCase().includes(S.suche.toLowerCase());
    const l = S.eintraege.filter(e => e.art === "brief" && passt(e)), o = l.filter(e => !e.erledigt).sort((a, b) => (wann(a) ?? 9e15) - (wann(b) ?? 9e15));
    const gr = new Map(); for (const e of l.filter(e => e.erledigt).sort((a, b) => b.erledigt - a.erledigt)) { const k = e.kategorie || "Sonstiges"; gr.set(k, [...(gr.get(k) || []), e]); }
    w.innerHTML = `<h1>Papiere</h1><input class="suche" type="search" placeholder="Absender, Titel, Betrag" aria-label="Papiere durchsuchen" value="${esc(S.suche)}"><div id="treffer"><button class="k haupt breit" data-tu="foto" style="margin-top:8px">${B.foto}Brief fotografieren</button>
      ${o.length ? `<h2>Offen</h2>${liste(o)}` : ""}${gr.size ? `<h2>Abgelegt</h2>${[...gr].map(([k, x]) => `<details ${S.suche ? "open" : ""}><summary>${esc(k)} (${x.length})</summary><div class="innen">${liste(x)}</div></details>`).join("")}` : ""}
      ${!l.length ? `<div class="leer" style="margin-top:14px">${S.suche ? "Dazu finde ich kein Papier." : "Noch keine Papiere. Fotografier einen Brief, ich lese Absender, Betrag und Frist aus."}</div>` : ""}</div>`;
    sucheAn(w, "papiere");
  },
  verwaltung(w) { verwaltung(w); },
};
function sucheAn(w, tab) {
  $(".suche", w).oninput = ev => { S.suche = ev.target.value; const x = document.createElement("div"); const alt = S.suche; SEITEN[tab](x); S.suche = alt; $("#treffer", w).innerHTML = $("#treffer", x).innerHTML; };
}
function zeige(tab = S.tab, oben) {
  if (tab !== S.tab) { S.suche = ""; oben = true; }
  S.tab = tab;
  $$("#dock [data-tab]").forEach(b => { b.classList.toggle("aktiv", b.dataset.tab === tab); b.dataset.tab === tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"); });
  SEITEN[tab]($("#seite")); if (oben) scrollTo(0, 0);
}
function melde(text, knopf, f) {
  const m = $("#meldung"); m.innerHTML = `<span>${esc(text.replace(/\.\.$/, "."))}</span>${knopf ? `<button>${esc(knopf)}</button>` : ""}`;
  if (knopf) $("button", m).onclick = () => { m.classList.remove("da"); f(); };
  m.classList.add("da"); clearTimeout(melde.u); melde.u = setTimeout(() => m.classList.remove("da"), knopf ? 6000 : 3800);
}

/* ---------- Erledigt, Später, Aufräumen ---------- */
async function erledigen(e) {
  const vorher = structuredClone(e); let kopie = null;
  if (e.wdh && e.datum) {
    kopie = { ...structuredClone(e), id: neueId(), wdh: "", erledigt: Date.now(), snooze: null };
    e.datum = serie(e.datum, e.wdh, new Date(Math.max(Date.now(), zeitpunkt(e.datum, "00:00"))), e.anker); e.snooze = null;
    await sichern(kopie);
  } else { e.erledigt = Date.now(); e.snooze = null; }
  await sichern(e); zeige();
  melde(eins(sprueche().erledigt) + (kopie ? ` Nächstes Mal: ${tagWort(e.datum, true)}.` : ""), "Rückgängig", async () => { if (kopie) await entfernen({ ...kopie, fotos: [] }); await sichern(vorher); zeige(); });
}
async function aufraeumen() {
  for (const e of offen()) if (e.art === "termin" && e.datum && wann(e) + S.ein.terminNachlauf * 36e5 < Date.now()) {
    if (e.wdh) e.datum = serie(e.datum, e.wdh, new Date(), e.anker) || e.datum; else { e.erledigt = wann(e); e.vorbei = true; }
    await sichern(e);
  }
}

/* ---------- Blatt ---------- */
function blatt(html, { voll, zu } = {}) {
  const b = $("#blatt"); b.innerHTML = `<div class="bogen ${voll ? "voll" : ""}" role="dialog" aria-modal="true">${html}</div>`; b.hidden = false; $("#meldung").classList.remove("da");
  document.body.style.overflow = "hidden"; $("#app").inert = true; S.zu = zu;
  $$("[data-zu]", b).forEach(k => k.onclick = blattZu);
  return b.firstChild;
}
function blattZu() { $("#blatt").hidden = true; $("#blatt").innerHTML = ""; document.body.style.overflow = ""; $("#app").inert = false; const z = S.zu; S.zu = null; if (z) z(); }
const kopf = t => `<div class="bogenkopf"><h1>${esc(t)}</h1><button class="zu" data-zu aria-label="Schließen">${B.zu}</button></div>`;
const wahl = (name, o, w) => `<div class="wahl" data-wahl="${name}">${Object.entries(o).map(([k, v]) => `<button type="button" data-w="${k}" aria-pressed="${k === w}">${v}</button>`).join("")}</div>`;
const auswahl = (o, w) => Object.entries(o).map(([k, v]) => `<option value="${esc(k)}" ${k === w ? "selected" : ""}>${esc(v)}</option>`).join("");

/* ---------- Eintrag ansehen / ändern ---------- */
async function editor(e, { neu, titel, hinweis, fertig, abbruch } = {}) {
  let art = e.art, gespeichert = false; const urls = [];
  const fotos = (await Promise.all((e.fotos || []).map(id => lager("fotos", "readonly", s => s.get(id))))).filter(Boolean);
  for (const f of fotos) urls.push(URL.createObjectURL(new Blob([f.daten], { type: f.typ })));
  const w = blatt(kopf(titel || (neu ? "Stimmt das so?" : ARTEN[e.art])) + `<div id="ed"></div>`, { zu() { urls.forEach(URL.revokeObjectURL); if (!gespeichert && abbruch) abbruch(); } });
  const lesen = () => {
    const f = n => { const x = $(`[name=${n}]`, w); return x ? x.value.trim() : undefined; };
    for (const n of ["titel", "datum", "zeit", "wdh", "notiz", "absender", "betrag", "kategorie", "briefdatum"]) { const v = f(n); if (v !== undefined) e[n] = v; }
    const s = $("[data-wahl=stufe] [aria-pressed=true]", w); if (s) e.stufe = s.dataset.w;
  };
  function mal() {
    const br = art === "brief";
    $("#ed", w).innerHTML = `${hinweis ? `<div class="hinweis">${esc(hinweis)}</div>` : ""}
      ${!neu ? `<div class="reihe" style="margin-bottom:16px">${e.erledigt ? `<button class="k haupt" data-a="wieder">Wieder öffnen</button>` : `<button class="k haupt" data-a="erledigt">Erledigt</button>${e.datum ? `<button class="k" data-a="spaeter">Später</button>` : ""}`}<button class="k" data-a="ton" aria-label="Vorlesen">${B.ton}</button></div><div id="spaeter"></div>` : ""}
      ${urls.length ? `<div class="seiten">${urls.map((u, i) => `<figure><img src="${u}" data-gross="${i}" alt="Seite ${i + 1}"></figure>`).join("")}</div>` : ""}
      <div class="f">${wahl("art", ARTEN, art)}</div>
      <label class="f"><span>${br ? "Worum geht es?" : "Was?"}</span><input name="titel" value="${esc(e.titel)}" autocomplete="off" enterkeyhint="done"></label>
      ${br ? `<label class="f"><span>Absender</span><input name="absender" value="${esc(e.absender)}" autocomplete="off"></label>
        <div class="zwei"><label class="f"><span>Betrag</span><input name="betrag" value="${esc(e.betrag)}" autocomplete="off" placeholder="z. B. 84,50 €"></label><label class="f"><span>Ablage</span><select name="kategorie">${auswahl(Object.fromEntries([...new Set([...S.ein.kategorien, e.kategorie].filter(Boolean))].map(k => [k, k])), e.kategorie || "Sonstiges")}</select></label></div>
        <div class="zwei"><label class="f"><span>Frist (leer = keine)</span><input type="date" name="datum" value="${esc(e.datum)}"></label><label class="f"><span>Briefdatum</span><input type="date" name="briefdatum" value="${esc(e.briefdatum)}"></label></div>`
      : `<div class="zwei"><label class="f"><span>Tag</span><input type="date" name="datum" value="${esc(e.datum)}"></label><label class="f"><span>Uhrzeit</span><input type="time" name="zeit" value="${esc(e.zeit)}"></label></div>`}
      ${art === "erinnerung" ? `<div class="f"><span>Dringlichkeit, erinnert alle ${dauer(S.ein.stufen[e.stufe || "normal"])}</span>${wahl("stufe", STUFEN, e.stufe || "normal")}</div>` : ""}
      ${!br || e.wdh ? `<label class="f"><span>Wiederholung</span><select name="wdh">${auswahl(WDH, e.wdh || "")}</select></label>` : ""}
      ${e.erledigt ? "" : `<p class="klein" id="merk" style="color:var(--eis)"></p>`}
      <label class="f"><span>Notiz</span><textarea name="notiz" rows="2">${esc(e.notiz)}</textarea></label>
      <button class="k haupt breit" data-a="speichern">${neu ? "Passt so" : "Änderungen speichern"}</button>
      ${!neu ? `<div class="reihe" style="margin-top:10px">${art === "termin" ? `<button class="k" data-a="kalender">In Apple-Kalender</button>` : ""}${urls.length ? `<button class="k" data-a="teilen">Fotos teilen</button>` : ""}<button class="k rot" data-a="loeschen">Löschen</button></div>` : ""}`;
  }
  const merk = () => { const m = $("#merk", w); if (m) { lesen(); m.textContent = meldungsText({ ...e, art }); } };
  mal(); merk(); w.oninput = w.onchange = merk;
  w.onclick = async ev => {
    const g = ev.target.closest("[data-gross]"); if (g) return gross(urls[g.dataset.gross]);
    const wb = ev.target.closest("[data-wahl] button");
    if (wb) { lesen(); if (wb.parentElement.dataset.wahl === "art") { art = wb.dataset.w; if (art !== "brief" && !e.datum) { e.datum = heuteT(); } } else e.stufe = wb.dataset.w; mal(); return merk(); }
    const a = ev.target.closest("[data-a]"); if (!a) return;
    const tu = a.dataset.a;
    if (tu === "ton") return sprich(vorleseText(e), istBrief(e));
    if (tu === "spaeter") { const s = $("#spaeter", w); s.innerHTML = s.innerHTML ? "" : `<div class="reihe" style="margin-bottom:16px">${spaeterWahl().map(([t, z]) => `<button class="k" data-bis="${z}">${t}</button>`).join("")}</div>`; return $$("[data-bis]", s).forEach(b => b.onclick = async () => { const x = S.eintraege.find(y => y.id === e.id); x.snooze = +b.dataset.bis; await sichern(x); gespeichert = true; blattZu(); zeige(); melde(`Gut. Ich melde mich ${tagWort(tagText(new Date(x.snooze)), true)} um ${uhrT(x.snooze)}.`); }); }
    if (tu === "kalender") return kalender(e, a);
    if (tu === "teilen") return teilen(fotos.map((f, i) => new File([f.daten], `${(e.titel || "Brief").replace(/[^\wäöüÄÖÜß -]/g, "")} ${i + 1}.jpg`, { type: f.typ })));
    if (tu === "loeschen") { if (!confirm(`„${e.titel}“ endgültig löschen?${fotos.length ? " Die Fotos in Jarvis werden mitgelöscht." : ""}`)) return; await entfernen(e); gespeichert = true; blattZu(); zeige(); return melde("Gelöscht."); }
    if (tu === "erledigt") { gespeichert = true; blattZu(); return erledigen(S.eintraege.find(x => x.id === e.id)); }
    if (tu === "wieder") { const x = S.eintraege.find(y => y.id === e.id); if (x.art === "termin" && wann(x) < Date.now()) { gespeichert = true; blattZu(); return editor({ ...structuredClone(x), erledigt: null, vorbei: false }, { titel: "Neuer Zeitpunkt" }); } x.erledigt = null; x.vorbei = false; await sichern(x); gespeichert = true; blattZu(); zeige(); return melde("Wieder offen."); }
    if (tu === "speichern") {
      lesen(); e.art = art;
      if (!e.titel) { melde("Es fehlt noch, worum es geht."); return $("[name=titel]", w).focus(); }
      if (art !== "brief") { if (!e.datum) { melde("Es fehlt noch der Tag."); return; } if (!e.zeit) e.zeit = S.ein.zeiten.ohne; }
      const alt = S.eintraege.find(x => x.id === e.id);
      if (!alt || alt.datum !== e.datum || alt.zeit !== e.zeit) e.snooze = null;
      if (e.wdh) e.anker = +e.datum.slice(8);
      if (art === "termin" && !e.erledigt && !e.wdh && wann(e) + S.ein.terminNachlauf * 36e5 < Date.now()) { melde("Der Termin liegt in der Vergangenheit."); return; }
      await sichern(e); gespeichert = true; blattZu(); zeige();
      if (fertig) fertig(); else melde((neu ? "Notiert. " : "Gespeichert. ") + (e.erledigt ? "" : meldungsText(e)));
    }
  };
}
function spaeterWahl() {
  const j = Date.now(), z = S.ein.zeiten, l = S.ein.spaeter.map(m => ["In " + dauer(m).replace("Tage", "Tagen"), j + m * 60000]), h = heuteT(), mo = tagText(new Date(j + 864e5));
  if (zeitpunkt(h, z.abend) > j + 36e5) l.push(["Heute Abend", zeitpunkt(h, z.abend)]);
  l.push(["Morgen früh", zeitpunkt(mo, z.frueh)]); return l;
}
function gross(u) { const d = document.createElement("div"); d.className = "gross"; d.innerHTML = `<img src="${u}" alt="Brief in groß"><button aria-label="Schließen">${B.zu}</button>`; $("button", d).onclick = () => d.remove(); $("img", d).onclick = () => d.classList.toggle("nah"); $("#blatt").append(d); }
async function teilen(files, text) {
  try { if (navigator.canShare && navigator.canShare({ files })) return await navigator.share({ files }), true; } catch (e) { if (e.name === "AbortError") return false; }
  for (const f of files) { const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
  return true;
}
function icsText(e) {
  const f = t => new Date(t).toISOString().replace(/[-:]|\.\d+/g, ""), x = s => String(s || "").replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\r?\n/g, "\\n"), t = wann(e);
  const r = { tag: "DAILY", werktags: "WEEKLY;BYDAY=MO,TU,WE,TH,FR", woche: "WEEKLY", zweiwochen: "WEEKLY;INTERVAL=2", monat: "MONTHLY", quartal: "MONTHLY;INTERVAL=3", halbjahr: "MONTHLY;INTERVAL=6", jahr: "YEARLY" }[e.wdh];
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Jarvis//DE", "BEGIN:VEVENT", "UID:" + e.id + "@jarvis", "DTSTAMP:" + f(Date.now()), "DTSTART:" + f(t), "DTEND:" + f(t + 36e5), "SUMMARY:" + x(e.titel), e.notiz && "DESCRIPTION:" + x(e.notiz), r && "RRULE:FREQ=" + r, "END:VEVENT", "END:VCALENDAR"].filter(Boolean).join("\r\n") + "\r\n";
}
async function kalender(e, knopf) {
  const x = S.eintraege.find(y => y.id === e.id) || e;
  knopf.disabled = true;
  try {
    const { url } = await ruf("/ics", "POST", { inhalt: icsText(x) }, 15000);
    const a = document.createElement("a"); a.className = "k haupt"; a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Kalender öffnen"; knopf.replaceWith(a);
  } catch { knopf.disabled = false; await teilen([new File([icsText(x)], "termin.ics", { type: "text/calendar" })]); }
}

/* ---------- Verstehen ---------- */
function ausText(text, ki) {
  const j = new Date(), l = zeitLesen(ki && ki.ausschnitt || text, j, S.ein.zeiten), o = einordnen(text, l);
  let datum = l.datum, zeit = l.zeit, geraten = false;
  if (ki) {
    if (!datum && /^\d{4}-\d\d-\d\d$/.test(ki.datum) && ki.datum >= heuteT()) datum = ki.datum;
    if (!zeit && /^([01]\d|2[0-3]):[0-5]\d$/.test(ki.zeit)) zeit = ki.zeit;
    if (ARTEN[ki.art] && ki.art !== "brief") o.art = ki.art;
    if (STUFEN[ki.stufe] && o.stufe === "normal") o.stufe = ki.stufe;
  }
  if (!zeit) { geraten = true; if (!datum || datum === heuteT()) { const t = new Date(Math.ceil((j.getTime() + 36e5) / 9e5) * 9e5); if (!l.wdh || l.wdh === "tag" || l.wdh === "werktags" || datum) { datum = tagText(t); } else datum = tagText(j); zeit = zwei(t.getHours()) + ":" + zwei(t.getMinutes()); } else zeit = S.ein.zeiten.ohne; }
  if (!datum) datum = zeit > uhrT(j) ? heuteT() : tagText(new Date(j.getTime() + 864e5));
  if (l.wdh === "werktags" && [0, 6].includes(new Date(datum + "T12:00").getDay())) datum = serie(datum, "werktags", new Date(datum + "T12:00"));
  return { id: neueId(), art: o.art, titel: String(ki && ki.titel || l.rest || text).slice(0, 120), datum, zeit, stufe: o.stufe, wdh: l.wdh, notiz: "", fotos: [], erstellt: Date.now(), erledigt: null, snooze: null, geraten };
}
function bestaetigen(l, warum, i = 0) {
  const e = l[i], h = [warum, e.geraten && "Du hast keine Uhrzeit genannt, ich habe eine vorgeschlagen."].filter(Boolean).join(" ");
  delete e.geraten;
  const weiter = () => i + 1 < l.length ? bestaetigen(l, "", i + 1) : melde(l.length > 1 ? "Alles notiert." : "Notiert. " + meldungsText(e));
  editor(e, { neu: true, titel: l.length > 1 ? `${i + 1} von ${l.length}` : "Stimmt das so?", hinweis: h, fertig: weiter, abbruch: () => { if (i + 1 < l.length) bestaetigen(l, "", i + 1); } });
}
function tippen(vor = "") {
  const w = blatt(kopf("Was steht an?") + `<label class="f"><span>Einfach schreiben, wie du es sagen würdest</span><textarea name="t" rows="3" placeholder="Donnerstag 14 Uhr Zahnarzt">${esc(vor)}</textarea></label><button class="k haupt breit">Weiter</button><p class="leise klein" style="margin-top:12px">Mit der Mikrofontaste der iPhone-Tastatur kannst du hier auch diktieren, das braucht keine KI.</p>`);
  const t = $("textarea", w), k = $(".haupt", w); t.focus();
  k.onclick = async () => { const x = t.value.trim(); if (!x) return t.focus(); k.disabled = true; k.textContent = "Einen Moment"; const halt = S.zu = () => {}; await verstehenMit(x, () => S.zu === halt); };
}
/* gilt() sagt, ob das Blatt inzwischen geschlossen wurde. */
async function verstehenMit(text, gilt) {
  let l = null, warum = "";
  if (dienstDa()) {
    S.ring = "denkt";
    try { const r = await ruf("/ki/verstehen", "POST", { text, modelle: S.ein.modelle }, 25000); if (Array.isArray(r.eintraege)) l = r.eintraege.filter(x => x && typeof x === "object").slice(0, 8); }
    catch (e) { warum = e.message + ". Ich habe es ohne KI sortiert."; }
    S.ring = "ruhe";
  }
  if (!gilt()) return;
  const e = l && l.length ? l.map(k => l.length === 1 ? ausText(text, { ...k, ausschnitt: "" }) : ausText(k.ausschnitt || k.titel || text, k)) : [ausText(text)];
  S.zu = null; bestaetigen(e, warum);
}

/* ---------- Aufnahme ---------- */
async function aufnahme() {
  if (!dienstDa()) { tippen(); return melde("Zum Sprechen fehlt noch die Verbindung zu Cloudflare."); }
  if (!navigator.mediaDevices) return tippen();
  still();
  const AC = window.AudioContext || window.webkitAudioContext, ctx = new AC(); ctx.resume();
  let strom, vorbei = false; const teile = [];
  const ende = () => { vorbei = true; S.ring = "ruhe"; S.pegel = 0; clearInterval(uhr); strom && strom.getTracks().forEach(t => t.stop()); ctx.state !== "closed" && ctx.close(); };
  let uhr;
  const zu = () => ende();
  const w = blatt(`${kopf("Ich höre")}<div class="aufnahme"><div class="ringfeld"><canvas></canvas><div class="ringmitte"><b>0:00</b><span>Sprich einfach</span></div></div><p class="worte leise">„Morgen früh Batterien mitnehmen“</p></div><button class="k haupt breit" disabled>Fertig</button>`, { voll: true, zu });
  ringLauf($("canvas", w), false);
  try { strom = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
  catch { if (vorbei) return; blattZu(); tippen(); return melde("Kein Zugriff auf das Mikrofon. Du kannst es in den iPhone-Einstellungen erlauben."); }
  if (vorbei) return strom.getTracks().forEach(t => t.stop());
  S.ring = "hoert"; const start = Date.now(), rate = ctx.sampleRate;
  const q = ctx.createMediaStreamSource(strom), p = ctx.createScriptProcessor(4096, 1, 1), stumm = ctx.createGain(); stumm.gain.value = 0;
  p.onaudioprocess = ev => { if (vorbei) return; const d = ev.inputBuffer.getChannelData(0); teile.push(new Float32Array(d)); let s = 0; for (const x of d) s += x * x; S.pegel = Math.min(1, Math.sqrt(s / d.length) * 7); };
  q.connect(p); p.connect(stumm); stumm.connect(ctx.destination);
  const k = $(".haupt", w); k.disabled = false;
  uhr = setInterval(() => { const s = Math.floor((Date.now() - start) / 1000); $(".ringmitte b", w).textContent = `${Math.floor(s / 60)}:${zwei(s % 60)}`; if (s >= 45) k.click(); }, 250);
  k.onclick = async () => {
    if (vorbei) return; k.disabled = true; ende(); S.ring = "denkt";
    $(".bogenkopf h1", w).textContent = "Ich denke nach"; $(".ringmitte span", w).textContent = "Einen Moment"; $(".worte", w).textContent = "";
    const halt = S.zu = () => { S.ring = "ruhe"; }, gilt = () => S.zu === halt;
    try {
      if (!teile.length || Date.now() - start < 500) throw new Error("Das war zu kurz");
      const { text } = await ruf("/ki/hoeren", "POST", await wavBase64(teile, rate), 45000);
      if (!gilt()) return;
      if (!text) throw new Error("Ich habe nichts verstanden");
      $(".worte", w).textContent = `„${text}“`; $(".worte", w).classList.remove("leise");
      await verstehenMit(text, gilt);
    } catch (e) { if (!gilt()) return; S.zu = null; S.ring = "ruhe"; blattZu(); tippen(); melde(e.message + ". Tipp es kurz ein."); }
  };
}
async function wavBase64(teile, rate) {
  const n = teile.reduce((a, t) => a + t.length, 0), roh = new Float32Array(n); let o = 0; for (const t of teile) { roh.set(t, o); o += t.length; }
  const f = rate / 16000, m = Math.floor(n / f), b = new DataView(new ArrayBuffer(44 + m * 2)), txt = (p, s) => [...s].forEach((c, i) => b.setUint8(p + i, c.charCodeAt(0)));
  txt(0, "RIFF"); b.setUint32(4, 36 + m * 2, true); txt(8, "WAVEfmt "); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 16000, true); b.setUint32(28, 32000, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); txt(36, "data"); b.setUint32(40, m * 2, true);
  for (let i = 0; i < m; i++) { const a = Math.floor(i * f), e = Math.max(a + 1, Math.floor((i + 1) * f)); let s = 0; for (let k = a; k < e && k < n; k++) s += roh[k]; s = Math.max(-1, Math.min(1, s / (e - a))); b.setInt16(44 + i * 2, s * 32767, true); }
  return (await dataUrl(new Blob([b.buffer]))).split(",")[1];
}
const dataUrl = b => new Promise((ok, nein) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => nein(r.error); r.readAsDataURL(b); });

/* ---------- Brief ---------- */
async function verkleinern(blob, kante, q) {
  const u = URL.createObjectURL(blob);
  try {
    const i = new Image(); i.src = u; await i.decode();
    const f = Math.min(1, kante / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement("canvas");
    c.width = Math.round(i.naturalWidth * f); c.height = Math.round(i.naturalHeight * f); c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
    const r = await new Promise(ok => c.toBlob(ok, "image/jpeg", q)); c.width = c.height = 0; if (!r) throw new Error(); return r;
  } catch { throw new Error("Dieses Bild kann ich nicht öffnen"); } finally { URL.revokeObjectURL(u); }
}
function brief() {
  const seiten = []; let ausMediathek = false, laeuft = false;
  const zu = () => { seiten.forEach(s => URL.revokeObjectURL(s.url)); S.ring = "ruhe"; };
  const w = blatt(kopf("Brief") + `<div id="br"></div>`, { zu });
  const mal = () => {
    $("#br", w).innerHTML = `${seiten.length ? `<div class="seiten ${laeuft && S.ein.scan ? "scan" : ""}">${seiten.map((s, i) => `<figure><img src="${s.url}" alt="Seite ${i + 1}">${laeuft ? "" : `<button data-weg="${i}" aria-label="Seite ${i + 1} entfernen">${B.zu}</button>`}</figure>`).join("")}</div>` : `<p class="leise">Leg den Brief flach hin und fotografier jede Seite einzeln, höchstens vier.</p>`}
      ${laeuft ? `<p class="ansage">Ich lese den Brief.</p>` : `<div class="reihe"><button class="k ${seiten.length ? "" : "haupt"}" data-q="kamera">${B.foto}${seiten.length ? "Weitere Seite" : "Fotografieren"}</button><button class="k" data-q="mediathek">${B.bild}Mediathek</button></div>
      ${seiten.length ? `${ausMediathek ? `<label class="schalter" style="margin-top:12px"><span>Fotos auch in Jarvis behalten</span><input type="checkbox" id="kopie" ${S.kopie ?? S.ein.fotoKopie ? "checked" : ""}></label>` : ""}<button class="k haupt breit" data-q="lesen" style="margin-top:12px">Auslesen</button>` : ""}
      <button class="k breit" data-q="hand" style="margin-top:10px">Selbst ausfüllen</button>`}`;
    const kp = $("#kopie", w); if (kp) kp.onchange = () => { S.kopie = kp.checked; };
  };
  mal();
  const nimm = async (files, quelle) => {
    S.auswahl = 0;
    for (const f of files) {
      if (seiten.length >= 4) { melde("Mehr als vier Seiten gehen nicht auf einmal."); break; }
      try { const b = await verkleinern(f, 2000, .8); seiten.push({ b, url: URL.createObjectURL(b) }); if (quelle === "mediathek") ausMediathek = true; } catch (e) { melde(e.message); }
    }
    if ($("#br", w)) mal();
  };
  for (const id of ["kamera", "mediathek"]) { const i = $("#" + id); i.onchange = () => { const f = [...i.files]; i.value = ""; nimm(f, id); }; i.oncancel = () => { S.auswahl = 0; }; }
  const weiter = async (d, hinweis) => {
    const ids = [];
    if (!ausMediathek || (S.kopie ?? S.ein.fotoKopie)) for (const s of seiten) { const id = neueId(); await lager("fotos", "readwrite", ablegen(s.b, id)); ids.push(id); }
    S.kopie = undefined;
    const g = /^\d{4}-\d\d-\d\d$/, t = x => String(x ?? "").trim();
    const e = { id: neueId(), art: "brief", titel: t(d.titel).slice(0, 120), absender: t(d.absender).slice(0, 120), betrag: t(d.betrag).slice(0, 40), datum: g.test(d.frist) ? d.frist : "", briefdatum: g.test(d.briefdatum) ? d.briefdatum : "", kategorie: S.ein.kategorien.includes(d.kategorie) ? d.kategorie : S.ein.kategorien.at(-1) || "", notiz: t(d.zusammenfassung).slice(0, 600), stufe: "normal", wdh: "", zeit: "", fotos: ids, erstellt: Date.now(), erledigt: null, snooze: null };
    S.zu = null; zu();
    editor(e, { neu: true, titel: d.titel ? "Stimmt das so?" : "Brief", hinweis, fertig: () => melde("Abgelegt. " + meldungsText(e)), abbruch: async () => { for (const id of ids) await lager("fotos", "readwrite", s => s.delete(id)); } });
  };
  const ablegen = (b, id) => s => s.put({ id, typ: "image/jpeg", daten: b.puffer });
  w.onclick = async ev => {
    const x = ev.target.closest("[data-weg]"); if (x) { URL.revokeObjectURL(seiten.splice(+x.dataset.weg, 1)[0].url); return mal(); }
    const q = ev.target.closest("[data-q]"); if (!q || laeuft) return;
    if (q.dataset.q === "kamera" || q.dataset.q === "mediathek") { S.auswahl = Date.now(); return $("#" + q.dataset.q).click(); }
    for (const s of seiten) s.b.puffer ||= await s.b.arrayBuffer();
    if (q.dataset.q === "hand") return weiter({}, "");
    if (!dienstDa()) return weiter({}, "Zum Auslesen fehlt noch die Verbindung zu Cloudflare. Trag die Daten bitte selbst ein.");
    laeuft = true; mal();
    try {
      const bilder = []; for (const s of seiten) bilder.push(await dataUrl(await verkleinern(s.b, 1500, .65)));
      const d = await ruf("/ki/brief", "POST", { bilder, kategorien: S.ein.kategorien, modelle: S.ein.modelle }, 90000);
      if (!$("#br", w) || S.zu !== zu) return;
      const fehlt = !d.frist && "Ich habe keine Frist gefunden.";
      await weiter(d, "Bitte Betrag und Frist kurz mit dem Brief vergleichen." + (fehlt ? " " + fehlt : ""));
    } catch (e) { if (S.zu !== zu) return; await weiter({}, e.message + ". Trag die Daten bitte selbst ein."); }
  };
}

/* ---------- Backup ---------- */
async function backup() {
  melde("Backup wird erstellt."); const teile = [JSON.stringify({ jarvis: 1, version: VERSION, erstellt: Date.now(), einstellungen: { ...S.ein, dienst: { url: S.ein.dienst.url, key: "" } }, eintraege: S.eintraege }).slice(0, -1), ',"fotos":['];
  const ids = await lager("fotos", "readonly", s => s.getAllKeys());
  for (let i = 0; i < ids.length; i++) { const f = await lager("fotos", "readonly", s => s.get(ids[i])); teile.push((i ? "," : "") + JSON.stringify({ id: f.id, typ: f.typ, d: (await dataUrl(new Blob([f.daten]))).split(",")[1] })); }
  teile.push("]}");
  const datei = new File(teile, `Jarvis-Backup-${heuteT()}.json`, { type: "application/json" });
  const fertig = async () => { S.backup = Date.now(); await kvSetz("backup", S.backup); zeige(); melde("Backup gesichert."); };
  /* Teilen braucht einen frischen Tipp, falls das Packen länger gedauert hat. */
  if (ids.length > 3) melde(`Backup ist fertig (${(datei.size / 1048576).toFixed(1).replace(".", ",")} MB).`, "Sichern", async () => { if (await teilen([datei])) fertig(); }), clearTimeout(melde.u);
  else if (await teilen([datei])) fertig();
}
async function einspielen(datei) {
  let d; try { d = JSON.parse(await datei.text()); if (d.jarvis !== 1 || !Array.isArray(d.eintraege)) throw 0; } catch { return melde("Das ist kein Jarvis-Backup."); }
  if (!confirm(`Backup vom ${new Date(d.erstellt).toLocaleDateString("de-DE")} mit ${d.eintraege.length} Einträgen einspielen? Vorhandene Einträge bleiben, gleiche werden durch den neueren Stand ersetzt.`)) return;
  for (const f of d.fotos || []) await lager("fotos", "readwrite", ((p) => s => s.put(p))({ id: f.id, typ: "image/jpeg", daten: Uint8Array.from(atob(f.d), c => c.charCodeAt(0)).buffer }));
  const gut = e => e && typeof e.id === "string" && /^[a-z0-9]+$/.test(e.id) && ARTEN[e.art] && (!e.datum || /^\d{4}-\d\d-\d\d$/.test(e.datum));
  for (const e of d.eintraege.filter(gut)) { const a = S.eintraege.find(x => x.id === e.id); if (!a || a.geaendert < e.geaendert) await lager("eintraege", "readwrite", s => s.put(e)); }
  S.ein = { ...mischen(STANDARD, d.einstellungen), dienst: { url: S.ein.dienst.url || d.einstellungen.dienst.url, key: S.ein.dienst.key } };
  await einSpeichern(); S.eintraege = await lager("eintraege", "readonly", s => s.getAll()); planBald(); zeige(); melde("Backup eingespielt.");
}

/* ---------- Einrichtung ---------- */
async function einrichten() {
  if (!S.ein.dienst.key) { S.ein.dienst.key = Array.from(crypto.getRandomValues(new Uint8Array(32)), x => "abcdefghijkmnpqrstuvwxyz23456789"[x % 32]).join(""); await einSpeichern(); }
  const code = fetch("cloudflare-worker.js").then(r => { if (!r.ok) throw 0; return r.text(); }).catch(() => ""); let text = ""; code.then(t => { text = t; });
  const w = blatt(kopf("Verbindung") + `<p class="leise">Alles passiert auf dash.cloudflare.com, die App kannst du zwischendurch verlassen. Die Menünamen sind dort meist englisch.</p>
    <div class="schritt"><h3>1. Worker anlegen</h3><ol><li>Workers &amp; Pages öffnen, Create application, „Hello World“ wählen.</li><li>Name: <code>jarvis</code>, dann Deploy.</li></ol></div>
    <div class="schritt"><h3>2. Datenbank anlegen</h3><ol><li>Unter D1 SQL database: Create Database.</li><li>Name: <code>jarvis</code>, dann Create.</li></ol></div>
    <div class="schritt"><h3>3. Beides verbinden</h3><p>Im Worker „jarvis“, Reiter Bindings, Add binding:</p><ul><li>D1 database, Variable name <code>DB</code>, Datenbank jarvis</li><li>Workers AI, Variable name <code>AI</code></li></ul></div>
    <div class="schritt"><h3>4. Schlüssel hinterlegen</h3><p>Im Worker unter Settings, Variables and Secrets, Add. Typ Secret, Name <code>SCHLUESSEL</code>, als Wert diesen Schlüssel einsetzen und mit Deploy speichern.</p><button class="k breit" data-c="key">Schlüssel kopieren</button></div>
    <div class="schritt"><h3>5. Wecker stellen</h3><p>Im Worker unter Settings, Trigger Events, Add, Cron Triggers. Als Cron-Ausdruck:</p><button class="k breit" data-c="cron"><code>* * * * *</code> kopieren</button></div>
    <div class="schritt"><h3>6. Code einsetzen</h3><p>Im Worker „Edit code“ öffnen, alles markieren und löschen, den Code einfügen, dann Deploy.</p><button class="k breit" data-c="code">Code kopieren</button></div>
    <div class="schritt"><h3>7. Adresse eintragen</h3><label class="f"><span>Adresse des Workers</span><input name="url" inputmode="url" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="jarvis.dein-name.workers.dev" value="${esc(S.ein.dienst.url)}"></label><button class="k haupt breit" data-c="pruefen">Verbindung prüfen</button><div id="erg" style="margin-top:14px"></div></div>`, { zu: () => zeige() });
  w.onclick = async ev => {
    const k = ev.target.closest("[data-c]"); if (!k) return; const c = k.dataset.c;
    if (c !== "pruefen") {
      const t = c === "key" ? S.ein.dienst.key : c === "cron" ? "* * * * *" : text;
      if (!t) return melde("Die Datei cloudflare-worker.js fehlt auf GitHub.");
      try { await navigator.clipboard.writeText(t); melde("Kopiert."); } catch { const a = document.createElement("textarea"); a.value = t; k.after(a); a.select(); melde("Bitte von Hand kopieren."); } return;
    }
    let u = $("[name=url]", w).value.trim().replace(/\/+$/, ""); if (!u) return $("[name=url]", w).focus();
    if (!/^https?:\/\//.test(u)) u = "https://" + u;
    if (!/^https:\/\//.test(u) && !/^http:\/\/localhost/.test(u)) return melde("Die Adresse muss mit https beginnen.");
    S.ein.dienst.url = u; await einSpeichern(); k.disabled = true; k.textContent = "Ich prüfe"; $("#meldung").classList.remove("da");
    let s = null; try { s = await ruf("/status", "GET", undefined, 15000); if (s.dienst !== "jarvis") s = null; } catch { }
    k.disabled = false; k.textContent = "Verbindung prüfen"; S.status = s;
    const z = (ok, gut, schlecht, wart) => `<li class="${ok ? "ok" : wart ? "warte" : ""}">${ok ? gut : schlecht}</li>`, cron = s && s.cron && Date.now() - s.cron < 5 * 60000;
    $("#erg", w).innerHTML = !s ? `<ul class="pruef"><li>Unter dieser Adresse antwortet Jarvis nicht. Prüf Schritt 6 und die Schreibweise.</li></ul>` : `<ul class="pruef">${z(true, "Worker antwortet")}${z(s.passt, "Schlüssel passt", s.schluessel ? "Schlüssel ist ein anderer, noch einmal kopieren (Schritt 4)" : "SCHLUESSEL fehlt (Schritt 4)")}${z(s.db, "Datenbank verbunden", "DB fehlt (Schritt 3)")}${z(s.ki, "KI verbunden", "AI fehlt (Schritt 3)")}${s.passt && s.db ? z(cron, "Wecker läuft", "Wecker ist noch nicht gelaufen. Nach dem Einrichten kann das bis zu 15 Minuten dauern, danach Schritt 5 prüfen.", true) : ""}</ul>${s.passt && s.db ? `<button class="k haupt breit" data-p>Mitteilungen einschalten und testen</button>` : ""}`;
    if (s && s.passt && s.db) { setzVerbunden(true); planSenden(); $("[data-p]", w).onclick = pushKnopf; }
  };
}
function azure() {
  const w = blatt(kopf("Azure-Stimme") + `<p class="leise">Einmalig, am besten am Rechner. Im Gratis-Tarif F0 entstehen keine Kosten.</p>
    <div class="schritt"><h3>1. Speech anlegen</h3><ol><li>Auf portal.azure.com mit einem Microsoft-Konto anmelden. Beim ersten Mal kann eine Karte zur Prüfung verlangt werden.</li><li>„Ressource erstellen“, nach <code>Speech</code> suchen, Erstellen.</li><li>Ressourcengruppe neu: <code>jarvis</code>. Region: West Europe. Name frei wählbar.</li><li>Tarif: unbedingt <code>Free F0</code>. Dann Überprüfen + erstellen.</li></ol></div>
    <div class="schritt"><h3>2. Schlüssel holen</h3><p>In der Ressource links „Schlüssel und Endpunkt“ öffnen. Du brauchst Schlüssel 1 und Standort/Region.</p></div>
    <div class="schritt"><h3>3. In Cloudflare eintragen</h3><p>Im Worker unter Settings, Variables and Secrets, Add:</p><ul><li>Typ Secret, Name <code>AZURE_KEY</code>, Wert: Schlüssel 1</li><li>Typ Text, Name <code>AZURE_REGION</code>, Wert: die Region, zum Beispiel <code>westeurope</code></li></ul><p>Mit Deploy speichern.</p></div>
    <button class="k haupt breit">Verbindung prüfen</button>`, { zu: () => zeige() });
  $(".haupt", w).onclick = async () => { await statusHolen(); melde(!S.verbunden ? S.verbText || "Dienst nicht erreichbar" : S.status.stimme ? "Beides ist eingetragen. Ob es stimmt, zeigt „Probe hören“." : "AZURE_KEY oder AZURE_REGION fehlt noch im Worker."); };
}
async function pushKnopf() {
  try { await mitteilungenAn(); const r = await ruf("/test", "POST", {}); melde(r.gesendet ? "Testmitteilung ist unterwegs." : "Nicht angekommen: " + r.fehler); if (S.status) S.status.pushFehler = ""; if (S.tab === "heute") kopfMalen(); }
  catch (e) { melde(e.message); }
}

/* ---------- Verwaltung ---------- */
function verwaltung(w) {
  const E = S.ein, offenIst = new Set($$("details[open]", w).map(d => d.dataset.n));
  const feld = (t, pfad, wert, art = "text", mehr = "") => `<label class="f"><span>${t}</span><input type="${art}" data-p="${pfad}" value="${esc(wert)}" ${mehr}></label>`;
  const schalt = (t, pfad, an) => `<label class="schalter"><span>${t}</span><input type="checkbox" data-p="${pfad}" ${an ? "checked" : ""}></label>`;
  const teil = (n, inhalt) => `<details data-n="${n}" ${offenIst.has(n) ? "open" : ""}><summary>${n}</summary><div class="innen">${inhalt}</div></details>`;
  const stimmen = "speechSynthesis" in window ? speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang)) : [];
  const zahl = 'inputmode="numeric" min="1"';
  w.innerHTML = `<h1 style="margin-bottom:16px">Verwaltung</h1>
  ${teil("Verbindung und Mitteilungen", `<p>${S.verbunden ? "Verbunden mit " + esc(E.dienst.url.replace("https://", "")) : dienstDa() ? esc(S.verbText || "Noch nicht geprüft") : "Noch nicht eingerichtet"}${S.status && S.status.cron ? `. Letzter Weckruf: ${uhrT(S.status.cron)} Uhr` : ""}</p><div class="reihe"><button class="k" data-tu="einrichten">Einrichtung</button><button class="k" data-tu="push">Mitteilung testen</button></div>`)}
  ${teil("Dringlichkeit", `<p class="leise klein">So oft erinnere ich, bis du „Erledigt“ drückst. Angabe in Minuten.</p>${feld("Locker", "stufen.locker", E.stufen.locker, "number", zahl)}${feld("Normal", "stufen.normal", E.stufen.normal, "number", zahl)}${feld("Dringend", "stufen.dringend", E.stufen.dringend, "number", zahl)}`)}
  ${teil("Vorwarnung", `${feld("Termine: Minuten vorher, mit Komma getrennt", "vorlaufTermin", E.vorlaufTermin.join(", "))}${schalt("Termine auch genau zur Uhrzeit melden", "terminPuenktlich", E.terminPuenktlich)}${feld("Briefe: Tage vor der Frist", "vorlaufBrief", E.vorlaufBrief.join(", "))}${feld("Uhrzeit für Briefe", "briefZeit", E.briefZeit, "time")}${feld("Termin ins Archiv nach (Stunden)", "terminNachlauf", E.terminNachlauf, "number", zahl)}${feld("„Später“: Minuten zur Auswahl", "spaeter", E.spaeter.join(", "))}`)}
  ${teil("Nachtruhe", `${schalt("Nachts nicht stören", "ruhe.an", E.ruhe.an)}<div class="zwei">${feld("Von", "ruhe.von", E.ruhe.von, "time")}${feld("Bis", "ruhe.bis", E.ruhe.bis, "time")}</div><p class="leise klein">Eine Uhrzeit, die du selbst festlegst, gilt auch nachts. Nur Wiederholungen und Vorwarnungen warten bis zum Morgen. Die letzte Vorwarnung vor einem Termin und die Meldung zur Uhrzeit kommen immer.</p>`)}
  ${teil("Tageszeiten", `<p class="leise klein">Was ich meine, wenn du „morgen früh“ oder „heute Abend“ sagst.</p><div class="zwei">${Object.entries({ frueh: "Früh", vormittag: "Vormittag", mittag: "Mittag", nachmittag: "Nachmittag", abend: "Abend", nacht: "Nacht", ohne: "Tag ohne Uhrzeit" }).map(([k, n]) => feld(n, "zeiten." + k, E.zeiten[k], "time")).join("")}</div>`)}
  ${teil("Persönlichkeit", `<div class="f"><span>Wer hilft dir?</span>${wahl("person", PERSONEN, E.person)}</div><p class="leise klein">${E.person === "friday" ? "Friday ist locker und direkt. Sie hat eigene Sprüche, Farben und eine eigene Stimme." : "Jarvis ist der trockene Butler. Er hat eigene Sprüche, Farben und eine eigene Stimme."}</p>`)}
  ${teil("Stimme", (() => {
    const fr = E.person === "friday", q = stimmTeil().quelle, p = fr ? "friday" : "stimme";
    const waehl = fr ? { iphone: "iPhone", natuerlich: "Azure" } : { thorsten: "Thorsten", natuerlich: "Azure", iphone: "iPhone" };
    let t = `${schalt("Vorlesen", "stimme.an", E.stimme.an)}<div class="f"><span>Stimme von ${ichBin()}</span>${wahl("quelle", waehl, q)}</div>`;
    if (q === "thorsten") t += T.laedt !== null ? `<p id="ladetext">${Math.round(T.laedt * 100)} % geladen</p><progress id="lade" max="1" value="${T.laedt}"></progress><p class="leise klein">Lass Jarvis solange geöffnet.</p>`
      : T.da ? `<label class="f"><span>Technik-Klang (links aus, rechts deutlich)</span><input type="range" min="0" max="100" step="10" data-p="klang" value="${E.klang}"></label><p class="leise klein">Thorsten rechnet auf deinem iPhone. Kein Text verlässt das Gerät, auch bei Briefen nicht.</p>`
      : `<div class="hinweis">Thorsten muss einmal geladen werden, rund 93 MB, am besten im WLAN. Bis dahin spricht Anna.<br><button class="k" data-tu="tladen">Thorsten laden</button></div>`;
    if (q === "natuerlich") t += `${S.status && !S.status.stimme ? `<div class="hinweis">Azure ist noch nicht verbunden, bis dahin springt eine andere Stimme ein.<br><button class="k" data-tu="azure">Azure einrichten</button></div>` : ""}<label class="f"><span>Stimme</span><select data-p="${p}.natuerlich">${auswahl(Object.fromEntries([...new Set([...E.stimmen, stimmTeil().natuerlich])].map(x => [x, x.replace(/^[a-z]+-[A-Z]+-|Multilingual|Neural/g, "")])), stimmTeil().natuerlich)}</select></label>${schalt("Briefe nur auf dem iPhone vorlesen", "stimme.briefeLokal", E.stimme.briefeLokal)}<p class="leise klein">Azure gehört zu Microsoft, der gesprochene Text geht dorthin. Ist der Schalter an, bleiben Titel, Absender und Beträge aus Briefen auf dem iPhone.</p>`;
    if (q === "iphone" || !T.da) t += `<label class="f"><span>iPhone-Stimme</span><select data-p="stimme.name">${auswahl({ "": "Standard", ...Object.fromEntries(stimmen.map(v => [v.name, v.name])) }, E.stimme.name)}</select></label>`;
    t += `<label class="f"><span>Tempo</span><input type="range" min="0.7" max="1.4" step="0.05" data-p="stimme.tempo" value="${E.stimme.tempo}"></label><button class="k breit" data-tu="probe">${B.ton}Probe hören</button>`;
    if (q === "natuerlich") t += `<label class="f" style="margin-top:14px"><span>Azure-Stimmen zur Auswahl, eine pro Zeile</span><textarea data-p="stimmen" rows="5" autocapitalize="off" spellcheck="false">${esc(E.stimmen.join("\n"))}</textarea></label><button class="k breit" data-tu="azure">Azure-Anleitung</button>`;
    if (T.da && !fr) t += `<button class="k rot breit" data-tu="tweg" style="margin-top:10px">Thorsten löschen</button>`;
    return t;
  })())}
  ${teil("Ton und Sprüche", `<div class="f"><span>Ton</span>${wahl("ton", { butler: "Mit Charakter", sachlich: "Sachlich" }, E.ton)}</div>${feld("So nenne ich dich", "name", E.name)}<p class="leise klein">Ein Spruch pro Zeile, ich wechsle ab. Hier stehen die Sprüche von ${ichBin()}. Platzhalter: {name}, {zeit}, {anzahl}, {titel}, {betrag}, {absender}</p>${Object.entries(SPRUCH_NAMEN).map(([k, n]) => `<label class="f"><span>${n}</span><textarea data-p="${spruchTeil()}.${k}" rows="3">${esc(E[spruchTeil()][k].join("\n"))}</textarea></label>`).join("")}`)}
  ${teil("Papiere", `<label class="f"><span>Ablage, eine Kategorie pro Zeile. Die letzte gilt für alles Übrige.</span><textarea data-p="kategorien" rows="9">${esc(E.kategorien.join("\n"))}</textarea></label>${schalt("Kopie von Mediathek-Fotos behalten", "fotoKopie", E.fotoKopie)}`)}
  ${teil("KI-Modelle", `<label class="f"><span>Der Reihe nach, eins pro Zeile. Fällt eins aus, übernimmt das nächste.</span><textarea data-p="modelle" rows="5" autocapitalize="off" spellcheck="false">${esc(E.modelle.join("\n"))}</textarea></label>`)}
  ${teil("Darstellung", `${schalt("Bewegung", "bewegung", E.bewegung)}${schalt("Scan-Linie beim Auslesen", "scan", E.scan)}`)}
  ${teil("Sperre", `${feld("PIN verlangen nach (Sekunden im Hintergrund)", "sperreNach", E.sperreNach, "number", 'inputmode="numeric" min="0"')}<button class="k breit" data-tu="pin">PIN ändern</button><p class="leise klein" style="margin-top:12px">Die PIN hält neugierige Blicke ab. Verschlüsselt sind die Daten durch die Codesperre deines iPhones, nicht durch die PIN.</p>`)}
  ${teil("Backup", `<p>${S.backup ? "Zuletzt am " + new Date(S.backup).toLocaleDateString("de-DE") : "Noch kein Backup"}. Enthalten sind Einträge, Fotos und Einstellungen, nicht aber PIN und Schlüssel. Die Datei ist nicht verschlüsselt.</p><div class="reihe"><button class="k" data-tu="backup">Sichern</button><button class="k" data-tu="einspielen">Einspielen</button></div><div style="height:14px"></div>${feld("Erinnern nach (Tage, 0 = nie)", "backupTage", E.backupTage, "number", 'inputmode="numeric" min="0"')}`)}
  <div class="reihe" style="margin-top:20px"><button class="k" data-tu="standard">Standardwerte</button></div><p class="leise klein" style="margin-top:16px">Jarvis ${VERSION}</p>`;
  w.onchange = async ev => {
    const x = ev.target.closest("[data-p]"); if (!x) return;
    const pf = x.dataset.p.split("."), alt = pf.reduce((o, k) => o[k], E); let v = x.type === "checkbox" ? x.checked : x.value.trim();
    if (Array.isArray(alt)) { v = x.tagName === "TEXTAREA" ? v.split("\n").map(s => s.trim()).filter(Boolean) : v.split(/[,; ]+/).map(Number).filter(n => n > 0).slice(0, 6); if (!v.length && ["kategorien", "modelle", "spaeter", "stimmen"].includes(pf[0])) { melde("Mindestens ein Eintrag muss bleiben."); return verwaltung(w); } }
    else if (typeof alt === "number") { v = Number(String(v).replace(",", ".")); if (!Number.isFinite(v) || v < (["sperreNach", "backupTage", "klang"].includes(pf[0]) ? 0 : pf[0] === "stufen" ? 5 : .5)) { melde(pf[0] === "stufen" ? "Mindestens 5 Minuten." : "Dieser Wert geht nicht."); return verwaltung(w); } }
    else if (x.type === "time" && !v) return verwaltung(w);
    pf.slice(0, -1).reduce((o, k) => o[k], E)[pf.at(-1)] = v; S.nichts = "";
    await einSpeichern(); darstellung(); planBald(); melde("Gespeichert.");
  };
}
const darstellung = () => { document.body.classList.toggle("bewegt", S.ein.bewegung); document.body.classList.toggle("friday", S.ein.person === "friday"); };

/* ---------- PIN ---------- */
async function pinHash(pin, salz) { const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]); return [...new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: salz, iterations: 210000 }, k, 256))].map(x => zwei(x.toString(16))).join(""); }
function pinFeld(titel, text, pruef, abbrechen) {
  return new Promise(ok => {
    const s = $("#sperre"); let pin = "", zu = false; s.hidden = false;
    s.innerHTML = `<h1>${esc(titel)}</h1><p class="leise" id="pt">${esc(text)}</p><div class="punkte"></div><div class="tasten">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-z="${n}">${n}</button>`).join("")}<button class="ohne" data-z="weg">${abbrechen ? "Abbrechen" : ""}</button><button data-z="0">0</button><button class="ohne" data-z="zur" aria-label="Letzte Ziffer löschen">Löschen</button></div>`;
    const p = $(".punkte", s), mal = () => { p.innerHTML = Array.from({ length: 4 }, (_, i) => `<i class="${i < pin.length ? "voll" : ""}"></i>`).join(""); }; mal();
    const taste = async z => {
      if (zu) return;
      if (z === "weg") { if (abbrechen) { s.onclick = null; pinFeld.taste = null; ok(null); } return; }
      if (z === "zur") { pin = pin.slice(0, -1); return mal(); }
      if (pin.length < 4) pin += z; mal();
      if (pin.length === 4) {
        zu = true; const f = await pruef(pin);
        if (f === true) { s.onclick = null; pinFeld.taste = null; const x = pin; pin = ""; return ok(x); }
        p.classList.add("falsch"); $("#pt", s).textContent = f; setTimeout(() => { p.classList.remove("falsch"); pin = ""; zu = false; mal(); }, 330);
      }
    };
    s.onclick = ev => { const b = ev.target.closest("[data-z]"); if (b) taste(b.dataset.z); };
    pinFeld.taste = k => { if (/^\d$/.test(k)) taste(k); else if (k === "Backspace") taste("zur"); };
  });
}
async function pinPruefen(pin) {
  const p = await kvLies("pin"), rest = (p.gesperrtBis || 0) - Date.now();
  if (rest > 0) return `Zu viele Versuche. Warte noch ${Math.ceil(rest / 1000)} Sekunden.`;
  if (await pinHash(pin, p.salz) === p.hash) { if (p.falsch) await kvSetz("pin", { ...p, falsch: 0, gesperrtBis: 0 }); return true; }
  const n = (p.falsch || 0) + 1; await kvSetz("pin", { ...p, falsch: n, gesperrtBis: n >= 5 ? Date.now() + Math.min(600, 30 * 2 ** (n - 5)) * 1000 : 0 }); return "Das war nicht richtig.";
}
async function pinNeu(erstes) {
  for (;;) {
    const a = await pinFeld(erstes ? "Guten Tag. Jarvis." : "Neue PIN", erstes ? "Leg eine PIN mit vier Ziffern fest." : "Vier Ziffern", async () => true, !erstes); if (!a) return false;
    const b = await pinFeld("Noch einmal", "Zur Sicherheit", async x => x === a || "Passt nicht zur ersten Eingabe.", true); if (!b) continue;
    const salz = crypto.getRandomValues(new Uint8Array(16)); await kvSetz("pin", { salz, hash: await pinHash(a, salz) }); return true;
  }
}
async function sperren() {
  if (S.gesperrt) return; if ($(".aufnahme")) blattZu(); S.gesperrt = true; still();
  await entsperren();
}
async function entsperren() {
  $("#app").hidden = true; $("#blatt").inert = true; $("#blatt").style.visibility = "hidden";
  if (await kvLies("pin")) await pinFeld(ichBin(), "PIN eingeben", pinPruefen); else await pinNeu(true);
  S.gesperrt = false; $("#sperre").hidden = true; $("#sperre").innerHTML = ""; $("#app").hidden = false; $("#blatt").inert = false; $("#blatt").style.visibility = "";
  await aufraeumen(); zeige(); statusHolen(); badge(); eintragOeffnen(); vorwaermen();
}
/* Thorsten schon einmal wecken, damit der erste Satz schneller kommt. */
function vorwaermen() { if (T.da && werSpricht(true) === "thorsten" && S.ein.stimme.an) setTimeout(() => { if (!S.gesperrt && !document.hidden) { thorstenStart().postMessage({ art: "wecken" }); thorstenPause(); } }, 1200); }
function eintragOeffnen() { const e = S.oeffne && S.eintraege.find(x => x.id === S.oeffne); S.oeffne = ""; if (e && !S.gesperrt) { if ($("#blatt").hidden) editor(structuredClone(e)); } }

/* ---------- Bedienung ---------- */
$("#dock").onclick = ev => { const b = ev.target.closest("button"); if (!b) return; if (b.id === "mikro") aufnahme(); else zeige(b.dataset.tab); };
$("#seite").addEventListener("click", async ev => {
  const b = ev.target.closest("[data-tu], [data-wahl] button"); if (!b) return;
  if (b.dataset.w) { const wo = b.parentElement.dataset.wahl; still(); if (wo === "quelle") stimmTeil().quelle = b.dataset.w; else S.ein[wo] = b.dataset.w; S.nichts = ""; darstellung(); await einSpeichern(); planBald(); return verwaltung($("#seite")); }
  const e = S.eintraege.find(x => x.id === b.closest("[data-id]")?.dataset.id);
  const tun = {
    tag: tagVorlesen, tippen: () => tippen(), foto: brief, einrichten, azure, tladen: thorstenLaden, tweg: thorstenWeg, push: pushKnopf, backup,
    nochmal: async () => { await planSenden(); await statusHolen(); if (S.verbunden) { zeige(); melde("Verbindung steht wieder."); } else melde(S.verbText); },
    haken: async () => { if (!e.erledigt) return erledigen(e); e.erledigt = null; e.vorbei = false; if (e.art === "termin" && wann(e) < Date.now()) return editor(Object.assign(structuredClone(e), { erledigt: null }), { titel: "Neuer Zeitpunkt" }); await sichern(e); zeige(); },
    auf: () => editor(structuredClone(e)), ton: () => sprich(vorleseText(e), istBrief(e)),
    worker: () => {
      const w = blatt(kopf("Worker-Code") + `<ol><li>Unten den Code kopieren. Am Rechner geht es auch über cloudflare-worker.js in deinem GitHub-Repo.</li><li>In Cloudflare den Worker öffnen, „Edit code“.</li><li>Alles markieren, löschen, einfügen, Deploy.</li></ol><p class="leise">Datenbank, Schlüssel und Wecker bleiben, wie sie sind.</p><button class="k haupt breit" disabled>Code wird geladen</button>`, { zu: () => { zeige(); statusHolen().then(() => zeige()); } }), k = $(".haupt", w);
      fetch("cloudflare-worker.js", { cache: "no-store" }).then(r => { if (!r.ok) throw 0; return r.text(); }).then(t => { k.disabled = false; k.textContent = "Code kopieren"; k.onclick = () => navigator.clipboard.writeText(t).then(() => melde("Kopiert.")); }).catch(() => { k.textContent = "cloudflare-worker.js fehlt auf GitHub"; });
    },
    probe: () => sprich(`${gruss()} ${lageSatz()}`), einspielen: () => { S.auswahl = Date.now(); $("#backupdatei").click(); },
    pin: async () => { const alt = await pinFeld("PIN ändern", "Erst die bisherige PIN", pinPruefen, true); const ok = alt && await pinNeu(false); $("#sperre").hidden = true; if (ok) melde("PIN geändert."); },
    standard: async () => { if (!confirm("Alle Einstellungen auf Standard setzen? Einträge, Verbindung und PIN bleiben.")) return; S.ein = { ...structuredClone(STANDARD), dienst: S.ein.dienst }; await einSpeichern(); darstellung(); planBald(); zeige(); melde("Standardwerte sind aktiv."); },
  }[b.dataset.tu];
  if (tun) await tun();
});
$("#backupdatei").onchange = ev => { S.auswahl = 0; const f = ev.target.files[0]; ev.target.value = ""; if (f) einspielen(f); };
$("#blatt").addEventListener("click", ev => { if (ev.target.id === "blatt" && !$("textarea[name=t], [name=titel], .aufnahme, #br figure", ev.target)) blattZu(); });
addEventListener("keydown", ev => { if (pinFeld.taste && !$("#sperre").hidden) pinFeld.taste(ev.key); else if (ev.key === "Escape" && !$("#blatt").hidden) blattZu(); });
let versteckt = 0;
document.addEventListener("visibilitychange", async () => {
  if (document.hidden) { versteckt = Date.now(); if (T.w && T.laedt === null && !S.redet) thorstenAus(); return; }
  if (S.gesperrt || !versteckt) return;
  const weg = (Date.now() - versteckt) / 1000, auswahl = S.auswahl && Date.now() - S.auswahl < 6e5; versteckt = 0;
  if (weg >= S.ein.sperreNach && !auswahl) return sperren();
  await aufraeumen(); if (S.tab !== "verwaltung") zeige(); statusHolen(); badge(); eintragOeffnen(); vorwaermen();
});
addEventListener("online", () => { if (!S.gesperrt) statusHolen(); });
setInterval(() => { if (S.gesperrt || document.hidden) return; const u = $("#uhr"), t = uhrT(Date.now()); if (u && u.textContent !== t) { aufraeumen(); if ($("#blatt").hidden && S.tab === "heute") zeige(); } }, 5000);
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
  navigator.serviceWorker.addEventListener("message", ev => { if (ev.data && ev.data.oeffne !== undefined) { S.oeffne = ev.data.oeffne; if (!S.gesperrt && !document.hidden) eintragOeffnen(); } });
}

(async function start() {
  try {
    S.ein = mischen(STANDARD, await kvLies("einstellungen")); S.eintraege = await lager("eintraege", "readonly", s => s.getAll()); S.backup = await kvLies("backup");
    if (await kvLies("version") !== VERSION) { await kvSetz("planOffen", true); await kvSetz("version", VERSION); }
  } catch { $("#sperre").hidden = false; $("#sperre").innerHTML = "<h1>Speicher gesperrt</h1><p>Der Browser lässt Jarvis nichts speichern. Privates Surfen ausschalten und neu öffnen.</p>"; return; }
  S.oeffne = new URLSearchParams(location.search).get("e") || ""; if (S.oeffne) history.replaceState(null, "", "./");
  try { T.da = "caches" in window && !!await (await caches.open("thorsten-1")).match("./thorsten/fertig"); } catch { }
  darstellung(); navigator.storage?.persist?.().catch(() => {});
  if ("speechSynthesis" in window) speechSynthesis.getVoices();
  await entsperren();
})();
