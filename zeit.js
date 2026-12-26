/* Jarvis – versteht deutsche Zeitangaben ganz ohne KI.   Version 1.0.0 */
(function (welt) {
"use strict";
const R = (s, f = "iu") => new RegExp("(?<![a-zäöüß0-9])(?:" + s + ")(?![a-zäöüß0-9])", f);
const zwei = n => String(n).padStart(2, "0");
const tagText = d => `${d.getFullYear()}-${zwei(d.getMonth() + 1)}-${zwei(d.getDate())}`;
const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const ZAHL = { ein: 1, eine: 1, einem: 1, einen: 1, einer: 1, eins: 1, zwei: 2, drei: 3, vier: 4, "fünf": 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, "zwölf": 12, "fünfzehn": 15, zwanzig: 20, "dreißig": 30, "fünfundvierzig": 45 };
const Z = "\\d{1,3}|" + Object.keys(ZAHL).sort((a, b) => b.length - a.length).join("|");
const H = "\\d{1,2}|eins|ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf";
const zahl = s => /^\d+$/.test(s) ? +s : ZAHL[s.toLowerCase()];
const TAGE = { sonntag: 0, montag: 1, dienstag: 2, mittwoch: 3, donnerstag: 4, freitag: 5, samstag: 6, sonnabend: 6 };
const WT = Object.keys(TAGE).join("|");
const MONATE = ["januar", "februar", "märz", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "dezember"];
const TEIL = "früh|morgens|morgen|vormittags?|mittags?|nachmittags?|abends?|nachts?";
const teilName = s => { s = s.toLowerCase(); return /^(früh|morgen)/.test(s) ? "frueh" : /^vorm/.test(s) ? "vormittag" : /^mittag/.test(s) ? "mittag" : /^nachm/.test(s) ? "nachmittag" : /^abend/.test(s) ? "abend" : "nacht"; };

/* Ergebnis: {datum, zeit, wdh, rest, teil} – leer, wenn nichts genannt ist. */
function zeitLesen(text, jetzt, zeiten) {
  let t = " " + String(text).replace(/\s+/g, " ") + " ";
  const heute = new Date(jetzt.getFullYear(), jetzt.getMonth(), jetzt.getDate());
  let datum = null, zeit = null, wdh = "", teil = null, wtag = null, genau = false;
  const nimm = (re, f) => { const m = t.match(re); if (!m || f(m) === false) return false; t = t.replace(m[0], " "); return true; };
  const naechsterTag = (w, ab = 1) => plus(heute, ((w - heute.getDay() + 7 - ab) % 7) + ab);

  /* Wiederholung */
  nimm(R("(?:alle zwei|alle 2) wochen|alle (?:14|vierzehn) tage"), () => { wdh = "zweiwochen"; });
  nimm(R("werktags|jeden (?:werktag|arbeitstag)|montags? bis freitags?"), () => { wdh = "werktags"; });
  nimm(R(`jeden (${WT})(${TEIL})?`), m => { wdh = wdh || "woche"; wtag = TAGE[m[1].toLowerCase()]; if (m[2]) teil = teilName(m[2]); });
  nimm(R(`(${WT})s`), m => { wdh = wdh || "woche"; wtag = TAGE[m[1].toLowerCase()]; });
  nimm(R("jeden (morgen|abend|mittag|nachmittag|vormittag)"), m => { wdh = "tag"; teil = teilName(m[1]); });
  nimm(R("jeden tag|täglich"), () => { wdh = "tag"; });
  nimm(R("jede woche|wöchentlich"), () => { wdh = wdh || "woche"; });
  nimm(R("jeden monat|monatlich"), () => { wdh = "monat"; });
  nimm(R("jedes quartal|vierteljährlich|alle (?:drei|3) monate"), () => { wdh = "quartal"; });
  nimm(R("halbjährlich|alle (?:sechs|6) monate"), () => { wdh = "halbjahr"; });
  nimm(R("jedes jahr|jährlich"), () => { wdh = "jahr"; });

  /* in 20 Minuten, in drei Tagen … */
  const inMin = n => { const d = new Date(jetzt.getTime() + n * 60000); datum = tagText(d); zeit = zwei(d.getHours()) + ":" + zwei(d.getMinutes()); genau = true; };
  nimm(R("in (?:einer|ner|1) ?(?:halben|1/2) stunde"), () => inMin(30)) ||
  nimm(R("in (?:einer|ner) viertelstunde"), () => inMin(15)) ||
  nimm(R("in (?:einer )?dreiviertelstunde"), () => inMin(45)) ||
  nimm(R("in (?:anderthalb|eineinhalb|1,5) stunden"), () => inMin(90)) ||
  nimm(R(`in (${Z}) (minuten?|min|stunden?|std)`), m => inMin(zahl(m[1]) * (/^m/i.test(m[2]) ? 1 : 60)));
  if (!datum) nimm(R(`in (${Z}) (tag(?:en)?|wochen?|monat(?:en)?|jahr(?:en)?)`), m => {
    const n = zahl(m[1]), e = m[2].toLowerCase();
    if (/^t/.test(e)) datum = tagText(plus(heute, n));
    else if (/^w/.test(e)) datum = tagText(plus(heute, 7 * n));
    else datum = tagText(monatPlus(heute, /^m/.test(e) ? n : 12 * n));
  });

  /* 3.1., 03.01.2027, 3. Januar */
  const fest = (d, mo, j) => {
    let jahr = j ? (+j < 100 ? 2000 + +j : +j) : heute.getFullYear();
    let x = new Date(jahr, mo, d);
    if (x.getMonth() !== mo || x.getDate() !== +d) return false;
    if (!j && x < heute) x = new Date(jahr + 1, mo, d);
    datum = tagText(x);
  };
  if (!datum) {
    nimm(/(?<!\d)(?:am |bis (?:zum )?|zum |vom )?(\d{1,2})\. ?(\d{1,2})\.(?: ?(20\d\d|\d\d)(?! ?uhr)(?!\d))?/iu, m => +m[2] < 1 || +m[2] > 12 ? false : fest(+m[1], +m[2] - 1, m[3])) ||
    nimm(R(`(?:am |bis (?:zum )?|zum )?(\\d{1,2})\\.? (${MONATE.join("|")})(?: (20\\d\\d))?`), m => fest(+m[1], MONATE.indexOf(m[2].toLowerCase()), m[3])) ||
    nimm(/(?<![a-zäöüß0-9])(?:am|bis zum|zum) (\d{1,2})\.(?! ?\d)/iu, m => {
      if (+m[1] < 1 || +m[1] > 31) return false;
      for (let i = 0; i < 12; i++) { const x = new Date(heute.getFullYear(), heute.getMonth() + i, +m[1]); if (x.getDate() === +m[1] && x >= heute) { datum = tagText(x); return; } }
    });
    if (datum) nimm(R(`(?:am )?(?:${WT}),?`), () => {});
  }

  /* heute, morgen, Wochentage */
  if (!datum) {
    nimm(R(`übermorgen(?: (${TEIL}))?`), m => { datum = tagText(plus(heute, 2)); if (m[1]) teil = teilName(m[1]); }) ||
    nimm(R(`heute(?: (${TEIL}))?`), m => { datum = tagText(heute); if (m[1]) teil = teilName(m[1]); }) ||
    nimm(R(`(?:am |bis |nächsten |nächster |kommenden |diesen )*(?:nächste woche (?:am )?)(${WT}) ?(${TEIL})?|(?:am )?(${WT})(?: (${TEIL}))? nächste woche`), m => {
      const w = TAGE[(m[1] || m[3]).toLowerCase()], mo = plus(heute, ((8 - heute.getDay()) % 7) || 7);
      datum = tagText(plus(mo, (w + 6) % 7)); const p = m[2] || m[4]; if (p) teil = teilName(p);
    }) ||
    nimm(R(`(?:(?:am|bis|bis zum|nächsten|nächster|kommenden|diesen) )*(${WT}) ?(${TEIL})?`), m => { wtag = TAGE[m[1].toLowerCase()]; if (m[2]) teil = teilName(m[2]); }) ||
    nimm(R("(?<!am )(?<!jeden )(?<!guten )morgen(?: (früh|vormittag|mittag|nachmittag|abend|nacht))?"), m => { datum = tagText(plus(heute, 1)); if (m[1]) teil = teilName(m[1]); }) ||
    nimm(R("(?:am|dieses|nächstes) wochenende"), () => { datum = tagText(naechsterTag(6, 0)); }) ||
    nimm(R("nächste woche"), () => { datum = tagText(plus(heute, ((8 - heute.getDay()) % 7) || 7)); }) ||
    nimm(R("nächsten monat"), () => { datum = tagText(new Date(heute.getFullYear(), heute.getMonth() + 1, 1)); }) ||
    nimm(R("(?:am |zum |bis )?(?:ende des monats|monatsende)"), () => { datum = tagText(new Date(heute.getFullYear(), heute.getMonth() + 1, 0)); });
  }

  /* Uhrzeit */
  if (!genau) {
    let h = null, mi = 0;
    const vor = "(?:(?:um|gegen|ab|bis|so um) )?";
    nimm(R(vor + "(\\d{1,2})[:.](\\d{2})(?! ?(?:€|euro|liter|kg|meter|prozent|%))(?: uhr)?"), m => { if (+m[1] > 23 || +m[2] > 59) return false; h = +m[1]; mi = +m[2]; }) ||
    nimm(R(vor + `(${H}) uhr (\\d{1,2}|${Object.keys(ZAHL).join("|")})(?! ?(?:€|euro|stück|x))`), m => { h = zahl(m[1]); mi = zahl(m[2]); if (h > 24 || mi > 59) { h = null; return false; } }) ||
    nimm(R(vor + `(${H}) uhr`), m => { h = zahl(m[1]); if (h > 24) { h = null; return false; } }) ||
    nimm(R(vor + `halb (${H})`), m => { h = zahl(m[1]) - 1; mi = 30; }) ||
    nimm(R(vor + `(viertel|zehn|fünf|zwanzig|\\d{1,2}) (nach|vor) (${H})`), m => { const x = /^v/i.test(m[1]) ? 15 : zahl(m[1]); h = zahl(m[3]); if (/^n/i.test(m[2])) mi = x; else { h--; mi = 60 - x; } }) ||
    nimm(R(vor + `dreiviertel (${H})`), m => { h = zahl(m[1]) - 1; mi = 45; }) ||
    nimm(R(vor + `viertel (${H})`), m => { h = zahl(m[1]) - 1; mi = 15; }) ||
    nimm(R(`(?:um|gegen) (${H})(?! ?(?:€|euro|prozent))`), m => { h = zahl(m[1]); if (h > 24) { h = null; return false; } });
    if (h !== null || teil === null)
      nimm(R(`(?:am |in der |zu )?(${TEIL.replace("morgen|", "")}|(?<=am )morgen|mitternacht)`), m => { if (/mittern/i.test(m[1])) { h = 0; teil = "nacht"; } else teil = teilName(m[1]); });
    if (h !== null) {
      if (h < 0) h += 12;
      if (h === 24) h = 0;
      if (h < 12 && (teil === "nachmittag" || teil === "abend" || (teil === "mittag" && h < 5))) h += 12;
      else if (teil === "nacht" && h >= 8 && h < 12) h += 12;
      else if (!teil && h >= 1 && h <= 5) h += 12;
      else if (!teil && h >= 6 && h < 12 && (datum === tagText(heute) || (!datum && wtag === null)) && h * 60 + mi <= jetzt.getHours() * 60 + jetzt.getMinutes() && (h + 12) * 60 + mi > jetzt.getHours() * 60 + jetzt.getMinutes() && datum) h += 12;
      zeit = zwei(h) + ":" + zwei(mi);
    } else if (teil) zeit = zeiten[teil];
  }

  if (!datum && wtag !== null) {
    const spaeter = zeit && zeit > zwei(jetzt.getHours()) + ":" + zwei(jetzt.getMinutes());
    datum = tagText(naechsterTag(wtag, spaeter ? 0 : 1));
  }
  if (!datum && zeit) datum = tagText(zeit > zwei(jetzt.getHours()) + ":" + zwei(jetzt.getMinutes()) ? heute : plus(heute, 1));
  if (wdh === "werktags" && !datum) datum = tagText(heute);
  return { datum, zeit, wdh, teil, rest: putzen(t) };
}

function putzen(t) {
  t = t.replace(/\s+/g, " ").trim();
  const re = [
    /^(?:hey |hallo |ok )?jarvis[,.!]? ?/iu,
    /^(?:bitte |kannst du |könntest du )*(?:erinner[en]?|sag|merk|notier[en]?|schreib)(?: mir| mich| dir)?(?: bitte)?(?: auf)?(?: mal)?(?: daran| dran)?[,:]? ?(?:dass ich |dass |an (?:den |die |das |meine[nr]? )?|zu )?/iu,
    /^(?:ich )?(?:muss|soll|darf nicht vergessen)(?: ich)?(?: noch)? /iu,
    /^(?:und|dann|noch|am|um|bis|zum|ab|im|habe? ich|hab|ist|dringend|unbedingt|wichtig)[ ,:]+/iu,
    /[ ,]+(?:und|am|um|bis|zum|ab|im|gegen|bitte|erinnern|muss|dringend|unbedingt|wichtig)$/iu,
    /^[\s,.:;!-]+|[\s,.:;!-]+$/gu,
  ];
  for (let i = 0; i < 4; i++) for (const r of re) t = t.replace(r, "");
  t = t.replace(/ ([,.])/g, "$1").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function monatPlus(d, n) {
  const x = new Date(d.getFullYear(), d.getMonth() + n, 1, d.getHours(), d.getMinutes());
  x.setDate(Math.min(d.getDate(), new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate()));
  return x;
}
/* Nächstes Datum einer Serie nach "nach". anker = ursprünglicher Tag im Monat */
function serie(datum, wdh, nach, anker) {
  const [j, m, t] = datum.split("-").map(Number);
  const basis = new Date(j, m - 1, t), ziel = new Date(nach.getFullYear(), nach.getMonth(), nach.getDate());
  let x = basis;
  for (let i = 1; i < 4000; i++) {
    if (wdh === "tag") x = plus(basis, i);
    else if (wdh === "werktags") { x = plus(basis, i); if (x.getDay() % 6 === 0) continue; }
    else if (wdh === "woche") x = plus(basis, 7 * i);
    else if (wdh === "zweiwochen") x = plus(basis, 14 * i);
    else {
      const n = { monat: 1, quartal: 3, halbjahr: 6, jahr: 12 }[wdh];
      if (!n) return null;
      x = monatPlus(new Date(j, m - 1, 1), n * i);
      x.setDate(Math.min(anker || t, new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate()));
    }
    if (x > ziel || (i === 1 && x > basis && x >= ziel && wdh !== "tag" && wdh !== "werktags")) return tagText(x);
  }
  return null;
}
/* Einordnung ohne KI */
function einordnen(text, l) {
  const termin = !!l.zeit && !l.wdh && R("termin|zahnarzt|arzt|ärztin|treffen|treffe|besprechung|meeting|friseur|werkstatt|tüv|verabredung|verabredet|geburtstag|konzert|kino|vorstellung|elternabend|handwerker|besichtigung|prüfung|flug|abfahrt|physio|\\w*termin|\\w*arzt").test(text);
  const stufe = R("dringend|unbedingt|wichtig|sofort|auf keinen fall vergessen").test(text) ? "dringend" : R("irgendwann|bei gelegenheit|wenn ich zeit habe|wenn zeit ist|nicht eilig|ohne eile").test(text) ? "locker" : "normal";
  return { art: termin ? "termin" : "erinnerung", stufe };
}
const api = { zeitLesen, serie, einordnen, putzen, tagText, zwei };
if (typeof module !== "undefined" && module.exports) module.exports = api; else welt.Zeit = api;
})(typeof window !== "undefined" ? window : globalThis);
