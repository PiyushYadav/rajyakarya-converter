const $ = id => document.getElementById(id);
const HASH = "9127529f972a9351ebc9d873c150c6644a9baf588f79ec99515b80f9d36be33a";
const AUTH_KEY = "rajyakaryahindi_auth";
const THEME_KEY = "rajyakaryahindi-theme";
const AUTOCONVERT_KEY = "rajyakaryahindi-autoconvert";
const EDITOR_SIZE_KEY = "rajyakaryahindi-editor-size";
const QUICKVIEW_PREF_KEY = "rajyakaryahindi-quickview";
const DRAFT_KEY = "rajyakaryahindi-draft";
const RECENT_KEY = "rajyakaryahindi-recent";
const MAX_RECENT = 10;
const MAX_HISTORY = 100;
const TYPING_PAUSE_MS = 600;
const SPACE_ONLY_RE = /^[ \u00A0]+$/;
const UNICODE_WORD_BREAK_RE = /[।॥.,?!;:\-()\[\]{}"'\/\\]/;
// Optically matched S/M/L/XL sizes (DevLys 010 cap height is 516/1000 vs Unicode ~622/1000 => ~1.21x)
const EDITOR_FONT_SIZES = {
  S:  { unicode: 18, legacy: 22 },
  M:  { unicode: 22, legacy: 27 },
  L:  { unicode: 28, legacy: 34 },
  XL: { unicode: 34, legacy: 41 }
};

let activeField = null;
let editorAutoSwitched = false;
let editorHeaderKind = "editor";
let lastKnownEditorState = { value: "", selStart: 0, selEnd: 0 };
let preComposeEditorState = null;
let currentEditorSize = "M";
let lastFocusedBeforeEditor = null;
let lastFocusedBeforeRecent = null;
let editorSnapshotBeforeOpen = null;
let mismatchCheckTimer = null;
let lastMismatchToast = { field: null, value: "" };
let flashTimer = null;
let toastActionHandler = null;
let autoConvertTimer = null;
let draftSaveTimer = null;
let recentPulseTimer = null;
let autoConvertEnabled = true;
let isAutoConverting = false;
let isProgrammaticEdit = false;
let quickViewOpen = false;
let quickViewPreferred = true;
let draftNeedsFreshStart = false;
let panesInSync = true;
let unsyncedSourceField = null;
let keepFocusTap = { field: null, ts: 0 };
let activeMobileField = null;
let quickViewScrollRaf = null;
let quickViewPendingMode = null;
let quickViewPendingInstant = false;
let lastQuickViewInputTs = 0;
let lastManualScrollTs = 0;
let lastSyncedCaret = { field: null, start: -1, end: -1 };
let autoConvertPendingSource = null;
let pendingUpdateToast = false;
let editorFindMatches = [];
let editorFindIndex = -1;
let editorFindMirror = null;
const findInputStates = {
  editorFindInput: { lastSnap: { value: "", selStart: 0, selEnd: 0 }, preCompose: null, script: null },
  editorReplaceInput: { lastSnap: { value: "", selStart: 0, selEnd: 0 }, preCompose: null, script: null }
};
let paneSyncRaf = null;
let paneSyncPending = null;
let paneScrollMaster = { id: null, ts: 0 };
const scrollAnimState = new WeakMap();
const programmaticScrollMeta = new WeakMap();
const paneMirrors = { legacy_text: null, unicode_text: null };
let lastAppliedVh = 0;
let lastAppliedVw = 0;
let lastAppliedOffsetTop = -1;
let lastCalibratedPaneKey = "";
let lastMasterPane = "legacy_text";
let legacyLatinSpans = [];
let editorLatinSpans = [];
let qvMeasureSpan = null;
let qvFontCalibrationCache = {};
function createLineRenderState() {
  return {
    key: "",
    mode: "plain",
    field: null,
    targetId: null,
    plainValue: null,
    innerW: 0,
    basePx: 18,
    rowPx: 27,
    vlines: [],
    items: [],
    activeIdx: -1
  };
}
let qvLineRenderState = createLineRenderState();
let paneLineMirrorState = createLineRenderState();
const QUICKVIEW_PAUSE_MS = 380;
const QV_SCROLL_DEADZONE_PX = 4;
const QV_MAX_VLINE_WORDS_DESKTOP = 6000;
const QV_MAX_VLINE_WORDS_MOBILE = 3500;
function getMaxVLineWords() {
  return window.innerWidth >= 900 ? QV_MAX_VLINE_WORDS_DESKTOP : QV_MAX_VLINE_WORDS_MOBILE;
}
const NAV_KEYS = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"]);
const DEVANAGARI_RE = /[\u0900-\u097F]/g;
const HAS_DEVANAGARI_RE = /[\u0900-\u097F]/;
const DEVA_MIXED_RUN_RE = /([\u0900-\u097F\u200C\u200D]+(?:[\s.,!?:;।॥0-9\-]+[\u0900-\u097F\u200C\u200D]+)*(?:[.,!?:;।॥]+(?=\s|$))?)/;
const LATIN_URL_START_RE = /^(?:https?:\/\/|www\.|mailto:)/i;
const LATIN_EMAIL_RE = /^[A-Za-z0-9][A-Za-z0-9._%+\-]*@[A-Za-z0-9.\-]*[A-Za-z][A-Za-z0-9.\-]*$/;
const LATIN_RUN_RE = /(?:https?:\/\/[^\s\u0900-\u097F।॥"<>\u201C\u201D\u2018\u2019]+|www\.[A-Za-z0-9][^\s\u0900-\u097F।॥"<>\u201C\u201D\u2018\u2019]*|mailto:[A-Za-z0-9._%+\-]+@[^\s\u0900-\u097F।॥"<>\u201C\u201D\u2018\u2019]+)|(?:[A-Za-z0-9][A-Za-z0-9._%+\-]*@[A-Za-z0-9.\-]*[A-Za-z][A-Za-z0-9.\-]*)|(?:[A-Za-z0-9]*[A-Za-z](?:[A-Za-z0-9._@/+\-&']|:(?!(?:https?:\/\/|www\.[A-Za-z0-9]|mailto:[A-Za-z0-9._%+\-]+@|[A-Za-z0-9][A-Za-z0-9._%+\-]*@[A-Za-z0-9.\-]*[A-Za-z])))*(?:[ \t]+(?:[&+][ \t]+)?(?!(?:https?:\/\/|www\.[A-Za-z0-9]|mailto:[A-Za-z0-9._%+\-]+@|[A-Za-z0-9][A-Za-z0-9._%+\-]*@[A-Za-z0-9.\-]*[A-Za-z]))[A-Za-z0-9]*[A-Za-z](?:[A-Za-z0-9._@/+\-&']|:(?!(?:https?:\/\/|www\.[A-Za-z0-9]|mailto:[A-Za-z0-9._%+\-]+@|[A-Za-z0-9][A-Za-z0-9._%+\-]*@[A-Za-z0-9.\-]*[A-Za-z])))*)*)/gi;
const DEVLYS_NON_ASCII_RE = /[¡‚äïêëéèçæåàáâãƒ„…†‡ˆ‰Š‹ŒŽ]/g;
const HAS_DEVLYS_NON_ASCII_RE = /[¡‚äïêëéèçæåàáâãƒ„…†‡ˆ‰Š‹ŒŽ]/;
const DEVLYS_COMMON_WORDS = new Set([
  "gS", "gSa", "esa", "dks", "ds", "dh", "dk", "ls", "fd", "vkSj", "gks", "fd;k", "tkrk",
  "gksxk", "fnukad", "vkns'k", "dk;kZy;", "laca/k", "lHkh", "vf/kdkfj;ksa", "lwfpr", "djsa",
  "Hkonh;", "mi;qZä", "fo\"k;", "fo\"k;kUrxZr", "ys[k", "cSBd", "vk;ksftr", "mifLFkr",
  "lqfuf'pr", "gksuk", "izfr", "egksn;", "d`i;k", "funsZ'k", "vuqlkj", "izkIr", "tkjh",
  "fd;s", "tkus", "okys", "gksus", "ugha", "gSA", "gSaA", "djsaA", "gksA", "gksxkA",
  ";gk¡", "ogk¡", "tgk¡", "dgk¡", "nsoY;kl"
]);
const DEVLYS_STRONG_TOK_RE = /[a-z][";/\[\]\{\}~Z][a-zA-Z]|[a-z]'(?!s$|t$|m$|d$|re$|ve$|ll$)[a-z]|[a-z]A(?=$|[,.!?])|[A-Za-z]Z[a-zA-Z]|[a-zA-Z]Q\+|^[A-Za-z]{3,};$/;
const DEVLYS_SINGLE_WORD_RE = /[a-z][";\[\]\{\}~Z][a-zA-Z]|[a-z]'(?!s$|t$|m$|d$|re$|ve$|ll$)[a-z]|[a-z]A(?=$|[,.!?])|[A-Za-z]Z[a-zA-Z]|[a-zA-Z]Q\+|^[A-Za-z]{2,};$/;
const QV_CAL_UNICODE = "कार्यालय आदेश दिनांक उपर्युक्त विषयान्तर्गत संबंधित अधिकारियों को सूचित किया जाता है";
const QV_CAL_LEGACY = "dk;kZy; vkns'k fnukad mi;qZä fo\"k;kUrxZr lacaf/kr vf/kdkfj;ksa dks lwfpr fd;k tkrk gS";

// Pure-JS SHA-256 fallback for non-HTTPS contexts (e.g. file:// or local LAN HTTP)
function sha256Fallback(message) {
  const bytes = new TextEncoder().encode(message);
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const w = new Uint32Array(64);
  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  return H.map(x => x.toString(16).padStart(8, "0")).join("");
}

async function hashPassword(pwd) {
  if (window.crypto && window.crypto.subtle) {
    const buffer = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pwd));
    return Array.from(new Uint8Array(buffer)).map(b => b.toString(16).padStart(2, "0")).join("");
  }
  return sha256Fallback(pwd);
}

function setBackgroundInert(inert) {
  const header = $("appHeader");
  const main = $("appMain");
  if (header) header.inert = inert;
  if (main) main.inert = inert;
}

function syncInertState() {
  const locked = $("passwordOverlay").style.display !== "none";
  const editorOpen = $("editorOverlay").classList.contains("open");
  const recentOpen = $("recentOverlay").classList.contains("open");
  setBackgroundInert(locked || editorOpen || recentOpen);
  const editorOverlay = $("editorOverlay");
  if (editorOverlay) {
    editorOverlay.inert = locked || (editorOpen && recentOpen);
  }
}

function setCapsLockActive(active) {
  const badge = $("capsLockBadge");
  const input = $("pwd");
  const field = input ? input.closest(".pwd-field") : null;
  const on = Boolean(active);
  if (badge) badge.hidden = !on;
  if (field) field.classList.toggle("has-caps", on);
}

function syncCapsLockState(e) {
  if (e && typeof e.getModifierState === "function") {
    setCapsLockActive(e.getModifierState("CapsLock"));
    return;
  }
  const pwdEl = $("pwd");
  if (!pwdEl || document.activeElement !== pwdEl || !pwdEl.value) {
    setCapsLockActive(false);
    return;
  }
  // Fallback heuristic when an input/synthetic event lacks getModifierState:
  // if the latest character is an ASCII uppercase letter without Shift held, CapsLock is likely on
  const shiftOn = Boolean(e && e.shiftKey);
  const lastCh = pwdEl.value.slice(-1);
  if (!shiftOn && /^[A-Z]$/.test(lastCh)) {
    setCapsLockActive(true);
  } else if (/^[a-z]$/.test(lastCh) || (shiftOn && /^[A-Z]$/.test(lastCh))) {
    setCapsLockActive(false);
  }
}

function setPasswordVisible(visible) {
  const input = $("pwd");
  const btn = $("togglePwd");
  if (!input || !btn) return;
  input.type = visible ? "text" : "password";
  btn.setAttribute("aria-pressed", String(visible));
  btn.setAttribute("aria-label", visible ? "Hide password" : "Show password");
  btn.title = visible ? "Hide password" : "Show password";
}

function normalizeLatinSpans(spans, maxLen) {
  if (!Array.isArray(spans) || !spans.length || maxLen <= 0) return [];
  const valid = [];
  for (let i = 0; i < spans.length; i++) {
    const pair = spans[i];
    if (!Array.isArray(pair) || pair.length < 2) continue;
    const s = Math.max(0, Math.min(maxLen, Math.floor(Number(pair[0]))));
    const e = Math.max(0, Math.min(maxLen, Math.floor(Number(pair[1]))));
    if (Number.isFinite(s) && Number.isFinite(e) && e > s) {
      valid.push([s, e]);
    }
  }
  if (valid.length <= 1) return valid;
  valid.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const merged = [valid[0]];
  for (let i = 1; i < valid.length; i++) {
    const prev = merged[merged.length - 1];
    if (valid[i][0] <= prev[1]) {
      prev[1] = Math.max(prev[1], valid[i][1]);
    } else {
      merged.push(valid[i]);
    }
  }
  return merged;
}

function serializeLatinSpansKey(spans) {
  if (!spans || !spans.length) return "";
  let out = "";
  for (let i = 0; i < spans.length; i++) {
    if (i > 0) out += ",";
    out += spans[i][0] + ":" + spans[i][1];
  }
  return out;
}

function trimLatinMatch(raw) {
  if (!raw) return "";
  if (LATIN_URL_START_RE.test(raw)) {
    let s = raw;
    while (s.length) {
      const last = s[s.length - 1];
      if (last === "." || last === "," || last === ";" || last === ":" || last === "!" || last === "?" || last === '"' || last === "'" || last === "\u201C" || last === "\u201D" || last === "\u2018" || last === "\u2019") {
        s = s.slice(0, -1);
      } else if (last === ")" && (s.split(")").length > s.split("(").length)) {
        s = s.slice(0, -1);
      } else if (last === "]" && (s.split("]").length > s.split("[").length)) {
        s = s.slice(0, -1);
      } else if (last === "}" && (s.split("}").length > s.split("{").length)) {
        s = s.slice(0, -1);
      } else {
        break;
      }
    }
    return s;
  }
  if (LATIN_EMAIL_RE.test(raw)) {
    return raw.replace(/[.,;:\-/]+$/, "");
  }
  return raw.replace(/[,;:\-/]+$/, "");
}

function convertUnicodeToDevlysWithSpans(unicodeText) {
  if (!unicodeText) return { text: "", spans: [] };
  if (typeof unicodeToDevlys !== "function") return { text: unicodeText, spans: [] };
  LATIN_RUN_RE.lastIndex = 0;
  const parts = [];
  const spans = [];
  let cursor = 0;
  let outLen = 0;
  let match;
  while ((match = LATIN_RUN_RE.exec(unicodeText)) !== null) {
    const rawStart = match.index;
    const trimmed = trimLatinMatch(match[0]);
    if (!trimmed) continue;
    const end = rawStart + trimmed.length;
    if (trimmed.length < match[0].length) {
      LATIN_RUN_RE.lastIndex = end;
    }
    if (rawStart > cursor) {
      const conv = unicodeToDevlys(unicodeText.slice(cursor, rawStart));
      parts.push(conv);
      outLen += conv.length;
    }
    const spanStart = outLen;
    parts.push(trimmed);
    outLen += trimmed.length;
    spans.push([spanStart, outLen]);
    cursor = end;
  }
  if (cursor < unicodeText.length) {
    const conv = unicodeToDevlys(unicodeText.slice(cursor));
    parts.push(conv);
    outLen += conv.length;
  }
  return { text: parts.join(""), spans };
}

function convertDevlysToUnicodeWithSpans(legacyText, spans) {
  if (!legacyText) return "";
  if (typeof devlysToUnicode !== "function") return legacyText;
  const cleanSpans = normalizeLatinSpans(spans, legacyText.length);
  if (!cleanSpans.length) return devlysToUnicode(legacyText);
  const parts = [];
  let cursor = 0;
  for (let i = 0; i < cleanSpans.length; i++) {
    const s = cleanSpans[i][0];
    const e = cleanSpans[i][1];
    if (s > cursor) {
      parts.push(devlysToUnicode(legacyText.slice(cursor, s)));
    }
    parts.push(legacyText.slice(s, e));
    cursor = e;
  }
  if (cursor < legacyText.length) {
    parts.push(devlysToUnicode(legacyText.slice(cursor)));
  }
  return parts.join("");
}

function shiftLatinSpansForEdit(spans, prevVal, nextVal, prevSelStart, prevSelEnd) {
  if (!spans || !spans.length || !nextVal) return [];
  if (prevVal === nextVal) return normalizeLatinSpans(spans, nextVal.length);
  const diff = extractEditDiff(prevVal, nextVal, prevSelStart, prevSelEnd);
  const editStart = diff.prefix.length;
  const editOldEnd = prevVal.length - diff.suffix.length;
  const delta = nextVal.length - prevVal.length;
  const next = [];
  for (let i = 0; i < spans.length; i++) {
    const s = spans[i][0];
    const e = spans[i][1];
    if (e <= editStart) {
      next.push([s, e]);
    } else if (s >= editOldEnd) {
      next.push([s + delta, e + delta]);
    }
    // Spans directly overlapped by an edit in #legacy_text are dropped cleanly
  }
  return normalizeLatinSpans(next, nextVal.length);
}

function runUnicodeToDevlysPane() {
  const unicodeVal = $("unicode_text").value;
  const res = convertUnicodeToDevlysWithSpans(unicodeVal);
  $("legacy_text").value = res.text;
  legacyLatinSpans = res.spans;
}

function runDevlysToUnicodePane() {
  const legacyVal = $("legacy_text").value;
  legacyLatinSpans = normalizeLatinSpans(legacyLatinSpans, legacyVal.length);
  $("unicode_text").value = convertDevlysToUnicodeWithSpans(legacyVal, legacyLatinSpans);
}

function escapeHtmlText(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatRichHtmlChunk(str, isLineStart) {
  let s = escapeHtmlText(str).replace(/\t/g, "&nbsp;&nbsp;&nbsp;&nbsp;");
  if (isLineStart) {
    s = s.replace(/^ +/, m => "&nbsp;".repeat(m.length));
  }
  return s.replace(/ {2,}/g, m => " " + "&nbsp;".repeat(m.length - 1));
}

function buildRichHtmlLineContent(legacyText, lineStart, lineEnd, cleanSpans) {
  if (lineEnd <= lineStart) return "";
  const parts = [];
  let cursor = lineStart;
  for (let i = 0; i < cleanSpans.length; i++) {
    const s = cleanSpans[i][0];
    const e = cleanSpans[i][1];
    if (e <= lineStart) continue;
    if (s >= lineEnd) break;
    const cs = Math.max(s, lineStart);
    const ce = Math.min(e, lineEnd);
    if (cs > cursor) {
      parts.push('<span style="font-family:\'DevLys 010\',sans-serif;">' + formatRichHtmlChunk(legacyText.slice(cursor, cs), cursor === lineStart) + "</span>");
    }
    parts.push('<span style="font-family:Calibri,sans-serif;">' + formatRichHtmlChunk(legacyText.slice(cs, ce), cs === lineStart) + "</span>");
    cursor = ce;
  }
  if (cursor < lineEnd) {
    parts.push('<span style="font-family:\'DevLys 010\',sans-serif;">' + formatRichHtmlChunk(legacyText.slice(cursor, lineEnd), cursor === lineStart) + "</span>");
  }
  return parts.join("");
}

function buildRichHtmlForDevlys(legacyText, spans) {
  const cleanSpans = normalizeLatinSpans(spans, legacyText.length);
  if (!cleanSpans.length) return null;
  if (!/\r?\n/.test(legacyText)) {
    return "<span>" + buildRichHtmlLineContent(legacyText, 0, legacyText.length, cleanSpans) + "</span>";
  }
  const paragraphs = [];
  const nlRe = /\r?\n/g;
  let lineStart = 0;
  let m;
  while ((m = nlRe.exec(legacyText)) !== null) {
    const inner = buildRichHtmlLineContent(legacyText, lineStart, m.index, cleanSpans);
    paragraphs.push('<p style="margin:0;">' + (inner || "&nbsp;") + "</p>");
    lineStart = m.index + m[0].length;
  }
  const lastInner = buildRichHtmlLineContent(legacyText, lineStart, legacyText.length, cleanSpans);
  paragraphs.push('<p style="margin:0;">' + (lastInner || "&nbsp;") + "</p>");
  return paragraphs.join("");
}

function isUnlocked() {
  return $("passwordOverlay").style.display === "none";
}

function lockApp() {
  flushAutoConvert();
  saveDraft();
  try { localStorage.removeItem(AUTH_KEY); } catch (e) {}

  if ($("editorOverlay").classList.contains("open")) {
    hideEditorOverlay(false);
  }
  if ($("recentOverlay").classList.contains("open")) {
    closeRecentModal(false);
  }

  draftNeedsFreshStart = false;
  panesInSync = true;
  legacyLatinSpans = [];
  unsyncedSourceField = null;
  cancelPendingConversions();
  mainHistory.reset();
  lastMismatchToast = { field: null, value: "" };
  hideToast();
  setQuickViewOpen(false, false);
  clearAllMirrors();
  setMobileFocusMode(null);

  // Clear visible DOM values while locked without deleting saved localStorage data
  isProgrammaticEdit = true;
  try {
    $("legacy_text").value = "";
    $("unicode_text").value = "";
    $("fullEditor").value = "";
    if ($("editorFindInput")) $("editorFindInput").value = "";
    if ($("editorReplaceInput")) $("editorReplaceInput").value = "";
    syncAllKnownFieldStates();
    updateCount();
    updateUndoButtons();
  } finally {
    isProgrammaticEdit = false;
  }

  $("pwd").value = "";
  $("msg").textContent = "";
  setPasswordVisible(false);
  setCapsLockActive(false);
  $("passwordOverlay").style.display = "flex";
  syncInertState();
  setTimeout(() => $("pwd").focus(), 30);
}

function unlockAndResume(showToastMsg) {
  $("passwordOverlay").style.display = "none";
  $("pwd").value = "";
  $("msg").textContent = "";
  setPasswordVisible(false);
  setCapsLockActive(false);
  syncInertState();

  const restored = restoreDraft();
  draftNeedsFreshStart = restored;
  panesInSync = inferPanesInSync();
  unsyncedSourceField = null;
  if (panesInSync && legacyLatinSpans.length && $("unicode_text").value.trim()) {
    lastMasterPane = "unicode_text";
  }
  syncAllKnownFieldStates();
  updateCount();
  updateUndoButtons();
  updateQuickView();
  refreshMainPaneMirror(lastMasterPane, true);
  if (pendingUpdateToast) {
    pendingUpdateToast = false;
    showAppUpdatedToast();
  } else if (showToastMsg) {
    flash(showToastMsg);
  } else if (restored) {
    flash("Draft restored");
  }
}

async function checkPassword() {
  const pwd = $("pwd").value;
  const message = $("msg");
  if (!pwd) {
    message.textContent = "Please enter the password.";
    return;
  }
  try {
    const hash = await hashPassword(pwd);
    if (hash === HASH) {
      try { localStorage.setItem(AUTH_KEY, "yes"); } catch (e) {}
      unlockAndResume("Unlocked");
    } else {
      message.textContent = "Incorrect password";
      $("pwd").select();
    }
  } catch (e) {
    message.textContent = "Unable to verify password.";
  }
}

function countWordsForText(text, isLegacy) {
  const trimmed = text ? text.trim() : "";
  if (!trimmed) return 0;
  const tokens = trimmed.split(/\s+/);
  const skip = isLegacy ? "%" : ":";
  let count = 0;
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i] !== skip) count++;
  }
  return count;
}

function countParagraphs(text) {
  if (!text || !text.trim()) return 0;
  const parts = text.split(/\r?\n/);
  let count = 0;
  for (let i = 0; i < parts.length; i++) {
    if (parts[i].trim().length > 0) count++;
  }
  return count;
}

function getSelectionSummary(el, isLegacy) {
  if (!el) return null;
  const start = el.selectionStart ?? 0;
  const end = el.selectionEnd ?? 0;
  if (end <= start) return null;
  const slice = el.value.slice(start, end);
  if (!slice) return null;
  return {
    words: countWordsForText(slice, isLegacy),
    chars: slice.length
  };
}

function updateMainStatusBar() {
  const legacyVal = $("legacy_text").value;
  const unicodeVal = $("unicode_text").value;
  const activeEl = (document.activeElement && (document.activeElement.id === "legacy_text" || document.activeElement.id === "unicode_text"))
    ? document.activeElement
    : null;
  const activeId = activeEl ? activeEl.id : lastMasterPane;
  const useLegacy = Boolean((activeId === "legacy_text" && legacyVal) || (!unicodeVal && legacyVal));
  const primaryText = useLegacy ? legacyVal : unicodeVal;
  const words = countWordsForText(primaryText, useLegacy);
  const paragraphs = countParagraphs(primaryText);

  const sel = activeEl ? getSelectionSummary(activeEl, activeEl.id === "legacy_text") : null;
  if (sel) {
    const wLabel = sel.words === 1 ? "word" : "words";
    const cLabel = sel.chars === 1 ? "char" : "chars";
    $("lblcount1").textContent = `Selected: ${sel.words} ${wLabel} (${sel.chars} ${cLabel}) · Total: ${words}w`;
  } else {
    $("lblcount1").textContent = `Words: ${words} · Paragraphs: ${paragraphs}`;
  }
}

function updateCount(options) {
  const legacyVal = $("legacy_text").value;
  const unicodeVal = $("unicode_text").value;
  const l = legacyVal.length;
  const u = unicodeVal.length;
  updateMainStatusBar();
  if ($("legacyCount")) $("legacyCount").textContent = l + (l === 1 ? " char" : " chars");
  if ($("unicodeCount")) $("unicodeCount").textContent = u + (u === 1 ? " char" : " chars");
  syncActionButtonStates();
  const shouldSyncQV = !options || options.syncQuickView !== false;
  if (shouldSyncQV) {
    updateQuickView(true, options && options.instantScroll);
  }
}

function syncActionButtonStates() {
  const legacyVal = $("legacy_text").value;
  const unicodeVal = $("unicode_text").value;
  const legacyReady = Boolean(legacyVal || (autoConvertEnabled && autoConvertPendingSource === "unicode_text" && unicodeVal));
  const unicodeReady = Boolean(unicodeVal || (autoConvertEnabled && autoConvertPendingSource === "legacy_text" && legacyVal));
  const hasAny = Boolean(legacyVal || unicodeVal);

  const legCopy = document.querySelector('[data-copy="legacy_text"]');
  const uniCopy = document.querySelector('[data-copy="unicode_text"]');
  const legShare = document.querySelector('[data-share="legacy_text"]');
  const uniShare = document.querySelector('[data-share="unicode_text"]');
  const legClear = document.querySelector('[data-clear="legacy_text"]');
  const uniClear = document.querySelector('[data-clear="unicode_text"]');

  if (legCopy) legCopy.disabled = !legacyReady;
  if (uniCopy) uniCopy.disabled = !unicodeReady;
  if (legShare) legShare.disabled = !legacyReady;
  if (uniShare) uniShare.disabled = !unicodeReady;
  if (legClear) legClear.disabled = !legacyVal;
  if (uniClear) uniClear.disabled = !unicodeVal;
  if ($("toUnicode")) $("toUnicode").disabled = !legacyVal.trim();
  if ($("toLegacy")) $("toLegacy").disabled = !unicodeVal.trim();
  if ($("clear")) $("clear").disabled = !hasAny;
  if ($("saveDraftBtn")) $("saveDraftBtn").disabled = !Boolean(legacyVal.trim() || unicodeVal.trim());

  const qvCopy = $("quickViewCopy");
  if (qvCopy) {
    const qvReady = activeMobileField === "legacy_text" ? unicodeReady : legacyReady;
    qvCopy.disabled = !qvReady;
  }
}

function inferPanesInSync() {
  const legacy = $("legacy_text").value;
  const unicode = $("unicode_text").value;
  if (!legacy && !unicode) return true;
  if (!legacy || !unicode) return false;
  if (legacy.length + unicode.length > 20000) return true;
  try {
    if (convertDevlysToUnicodeWithSpans(legacy, legacyLatinSpans) === unicode) return true;
    if (convertUnicodeToDevlysWithSpans(unicode).text === legacy) return true;
  } catch (e) {}
  return false;
}

function syncQuickViewStatus() {
  const drawer = $("quickViewDrawer");
  if (!drawer || !quickViewOpen || !activeMobileField) {
    if (drawer) drawer.classList.remove("qv-stale");
    return;
  }
  const sourceVal = $(activeMobileField).value;
  const showingUnicode = activeMobileField === "legacy_text";
  const outputVal = showingUnicode ? $("unicode_text").value : $("legacy_text").value;
  const isStale = Boolean(!autoConvertEnabled && !panesInSync && (sourceVal || outputVal));
  drawer.classList.toggle("qv-stale", isStale);
  $("quickViewTitle").textContent = showingUnicode ? "Unicode Preview" : "DevLys 010 Preview";
  if (isStale && outputVal) {
    $("quickViewCount").textContent = "Outdated";
  } else {
    const len = outputVal.length;
    $("quickViewCount").textContent = len + (len === 1 ? " char" : " chars");
  }
  syncActionButtonStates();
}

function markPanesUnsynced(sourceId) {
  const hasAny = Boolean($("legacy_text").value || $("unicode_text").value);
  panesInSync = !hasAny;
  unsyncedSourceField = panesInSync ? null : (sourceId || null);
  if (!panesInSync) {
    clearAllPaneLineMirrors(false);
    syncQuickViewStatus();
  }
}

function bindKeepMobileFocus(btn) {
  if (!btn) return;
  btn.addEventListener("mousedown", e => e.preventDefault());
  btn.addEventListener("touchstart", () => {
    if (activeMobileField) {
      keepFocusTap = { field: activeMobileField, ts: Date.now() };
    }
  }, { passive: true });
}

function restoreMobileFocusIfNeeded(preferredFieldId) {
  if (
    ($("editorOverlay") && $("editorOverlay").classList.contains("open")) ||
    ($("recentOverlay") && $("recentOverlay").classList.contains("open")) ||
    !isUnlocked()
  ) {
    return;
  }
  if (
    !preferredFieldId &&
    document.activeElement &&
    (document.activeElement.id === "legacy_text" || document.activeElement.id === "unicode_text")
  ) {
    return;
  }
  const recentField = (Date.now() - keepFocusTap.ts) < 800 ? keepFocusTap.field : null;
  const focusId = preferredFieldId || activeMobileField || recentField;
  if (!focusId) return;
  clearTimeout(kbFocusBlurTimer);
  const el = $(focusId);
  if (el && document.activeElement !== el) {
    try {
      el.focus({ preventScroll: true });
    } catch (e) {
      el.focus();
    }
  }
}

function saveDraft() {
  clearTimeout(draftSaveTimer);
  if (!isUnlocked()) return;
  try {
    const legacy = $("legacy_text").value;
    const unicode = $("unicode_text").value;
    if (!legacy && !unicode) {
      localStorage.removeItem(DRAFT_KEY);
    } else {
      const latinSpans = normalizeLatinSpans(legacyLatinSpans, legacy.length);
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ legacy, unicode, latinSpans }));
    }
  } catch (e) {}
}

function scheduleSaveDraft() {
  clearTimeout(draftSaveTimer);
  draftSaveTimer = setTimeout(saveDraft, 300);
}

function restoreDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (data && typeof data === "object") {
      isProgrammaticEdit = true;
      try {
        if (typeof data.legacy === "string") $("legacy_text").value = data.legacy;
        if (typeof data.unicode === "string") $("unicode_text").value = data.unicode;
        legacyLatinSpans = normalizeLatinSpans(data.latinSpans, $("legacy_text").value.length);
      } finally {
        isProgrammaticEdit = false;
      }
      return Boolean($("legacy_text").value || $("unicode_text").value);
    }
  } catch (e) {}
  return false;
}

// Floating keyboard-safe toast with optional quick action button
function hideToast() {
  clearTimeout(flashTimer);
  const toast = $("toast");
  const actionBtn = $("toastAction");
  if (!toast) return;
  toast.classList.remove("show", "has-action");
  toastActionHandler = null;
  if (actionBtn) {
    actionBtn.hidden = true;
    actionBtn.textContent = "";
  }
}

function flash(message, options) {
  const toast = $("toast");
  const textEl = $("toastText");
  const actionBtn = $("toastAction");
  if (!toast || !textEl) return;

  clearTimeout(flashTimer);
  textEl.textContent = message;

  const hasAction = Boolean(options && options.actionLabel && typeof options.onAction === "function");
  if (hasAction && actionBtn) {
    toastActionHandler = options.onAction;
    actionBtn.textContent = options.actionLabel;
    actionBtn.hidden = false;
    toast.classList.add("has-action");
  } else if (actionBtn) {
    toastActionHandler = null;
    actionBtn.hidden = true;
    actionBtn.textContent = "";
    toast.classList.remove("has-action");
  }

  toast.classList.add("show");
  const duration = (options && options.duration) || (hasAction ? 4200 : 2100);
  flashTimer = setTimeout(hideToast, duration);
}

function triggerRecentPulse() {
  const btn = $("recentBtn");
  if (!btn) return;
  clearTimeout(recentPulseTimer);
  btn.classList.remove("recent-pulse");
  void btn.offsetWidth;
  btn.classList.add("recent-pulse");
  recentPulseTimer = setTimeout(() => btn.classList.remove("recent-pulse"), 2000);
}

function editorCount() {
  const fullEditor = $("fullEditor");
  const text = fullEditor.value;
  const isLegacy = activeField === "legacy_text";
  const words = countWordsForText(text, isLegacy);
  const showSel = !isEditorFindOpen() || document.activeElement === fullEditor;
  const sel = showSel ? getSelectionSummary(fullEditor, isLegacy) : null;
  if (sel) {
    $("editorCount").textContent = `Selected: ${sel.words}w (${sel.chars}c) | Total: ${words}w · ${text.length}c`;
  } else {
    $("editorCount").textContent = `Words: ${words} | Characters: ${text.length}`;
  }
  const hasText = Boolean(text);
  const hasTrimmed = Boolean(text.trim());
  const edCopy = document.querySelector('[data-copy="fullEditor"]');
  const edClear = document.querySelector('[data-clear="fullEditor"]');
  if (edCopy) edCopy.disabled = !hasText;
  if (edClear) edClear.disabled = !hasText;
  if ($("editorConvert")) $("editorConvert").disabled = !hasTrimmed;
  if ($("editorSaveDraftBtn")) $("editorSaveDraftBtn").disabled = !hasTrimmed;
  if ($("editorShare")) $("editorShare").disabled = !hasTrimmed;
}

// Unified smooth scroll, font calibration, QuickView & 1:1 line-mirrored dual-pane sync engine
function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

function otherPaneId(id) {
  return id === "legacy_text" ? "unicode_text" : "legacy_text";
}

function mirrorIdForPane(paneId) {
  return paneId === "legacy_text" ? "legacy_mirror" : "unicode_mirror";
}

function cardForPane(paneId) {
  return document.querySelector(paneId === "legacy_text" ? ".card-legacy" : ".card-unicode");
}

function isOppositePaneVisible(sourceId) {
  if (!sourceId) return false;
  if ($("editorOverlay") && $("editorOverlay").classList.contains("open")) return false;
  if (document.body.classList.contains("kb-focus-legacy") || document.body.classList.contains("kb-focus-unicode")) {
    return false;
  }
  const targetEl = $(otherPaneId(sourceId));
  return Boolean(targetEl && targetEl.clientHeight > 0 && targetEl.clientWidth > 0);
}

function setQuickViewPending(pending) {
  const drawer = $("quickViewDrawer");
  if (!drawer) return;
  drawer.classList.toggle("qv-pending", Boolean(pending && quickViewOpen));
}

function setPanePending(targetId, pending) {
  const legacyCard = document.querySelector(".card-legacy");
  const unicodeCard = document.querySelector(".card-unicode");
  if (!pending || !targetId) {
    if (legacyCard) legacyCard.classList.remove("pane-pending");
    if (unicodeCard) unicodeCard.classList.remove("pane-pending");
    return;
  }
  const showOnLegacy = targetId === "legacy_text" && isOppositePaneVisible("unicode_text");
  const showOnUnicode = targetId === "unicode_text" && isOppositePaneVisible("legacy_text");
  if (legacyCard) legacyCard.classList.toggle("pane-pending", showOnLegacy);
  if (unicodeCard) unicodeCard.classList.toggle("pane-pending", showOnUnicode);
}

function applyProgrammaticScrollTop(el, val) {
  if (!el) return;
  programmaticScrollMeta.set(el, { val, until: Date.now() + 140 });
  el.scrollTop = val;
}

function isProgrammaticScrollEvent(el) {
  if (!el) return false;
  const meta = programmaticScrollMeta.get(el);
  return Boolean(meta && Date.now() < meta.until && Math.abs(el.scrollTop - meta.val) <= 3);
}

function cancelElementScrollAnim(el) {
  if (!el) return;
  const st = scrollAnimState.get(el);
  if (st && st.raf !== null && typeof cancelAnimationFrame === "function") {
    cancelAnimationFrame(st.raf);
  }
  scrollAnimState.delete(el);
}

function animateElementScroll(el, targetTop, options) {
  if (!el) return;
  const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
  const clamped = Math.max(0, Math.min(maxScroll, Math.round(targetTop)));
  const current = el.scrollTop;
  const diff = clamped - current;
  const instant = Boolean(options && options.instant) || prefersReducedMotion() || typeof requestAnimationFrame !== "function";
  const follow = Boolean(options && options.follow);

  if (instant) {
    cancelElementScrollAnim(el);
    applyProgrammaticScrollTop(el, clamped);
    return;
  }

  if (Math.abs(diff) < (follow ? 1 : QV_SCROLL_DEADZONE_PX)) {
    if (follow && Math.abs(diff) >= 0.5) {
      applyProgrammaticScrollTop(el, clamped);
    }
    return;
  }

  // Mode 1: Continuous damped follower while user drags/wheels the sibling pane (zero staircase lag)
  if (follow) {
    const existing = scrollAnimState.get(el);
    if (existing && existing.raf !== null && existing.mode === "follow") {
      existing.target = clamped;
      return;
    }
    cancelElementScrollAnim(el);
    const st = { raf: null, target: clamped, mode: "follow" };
    scrollAnimState.set(el, st);
    const stepFollow = () => {
      if (scrollAnimState.get(el) !== st) return;
      const cur = el.scrollTop;
      const delta = st.target - cur;
      if (Math.abs(delta) <= 0.75) {
        applyProgrammaticScrollTop(el, st.target);
        scrollAnimState.delete(el);
        return;
      }
      applyProgrammaticScrollTop(el, cur + delta * 0.36);
      st.raf = requestAnimationFrame(stepFollow);
    };
    st.raf = requestAnimationFrame(stepFollow);
    return;
  }

  // Mode 2: Smooth cubic-out glide after typing pause or cursor navigation
  cancelElementScrollAnim(el);
  const startTop = current;
  const distance = clamped - startTop;
  const duration = Math.max(170, Math.min(280, Math.round(150 + Math.abs(distance) * 0.35)));
  const startTime = performance.now();
  const st = { raf: null, target: clamped, mode: "glide" };
  scrollAnimState.set(el, st);

  const stepGlide = now => {
    if (scrollAnimState.get(el) !== st) return;
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    applyProgrammaticScrollTop(el, Math.round(startTop + distance * eased));
    if (progress < 1) {
      st.raf = requestAnimationFrame(stepGlide);
    } else {
      applyProgrammaticScrollTop(el, clamped);
      scrollAnimState.delete(el);
    }
  };
  st.raf = requestAnimationFrame(stepGlide);
}

function animateQuickViewScroll(content, targetTop, options) {
  animateElementScroll(content, targetTop, options);
}

function cancelQuickViewScrollAnim() {
  cancelElementScrollAnim($("quickViewContent"));
}

function tokenizeWords(text) {
  const words = [];
  const re = /\S+/g;
  let match;
  while ((match = re.exec(text)) !== null) {
    words.push({ start: match.index, end: match.index + match[0].length });
  }
  return words;
}

// Keep colon pairs 1:1 across DevLys ('fo"k; %') and Unicode ('विषय:' / 'विषय :')
function tokenizeLineForAlignment(line, isLegacy) {
  const raw = [];
  const re = /\S+/g;
  let match;
  while ((match = re.exec(line)) !== null) {
    raw.push({ start: match.index, end: match.index + match[0].length, text: match[0] });
  }
  if (raw.length <= 1) return raw;
  const attachTok = isLegacy ? "%" : ":";
  const merged = [];
  for (let i = 0; i < raw.length; i++) {
    const tok = raw[i];
    if (tok.text === attachTok && merged.length > 0) {
      const prev = merged[merged.length - 1];
      merged[merged.length - 1] = {
        start: prev.start,
        end: tok.end,
        text: line.slice(prev.start, tok.end)
      };
    } else {
      merged.push(tok);
    }
  }
  return merged;
}

function clearQuickViewMirror() {
  cancelQuickViewScrollAnim();
  setQuickViewPending(false);
  const drawer = $("quickViewDrawer");
  if (drawer) drawer.classList.remove("qv-stale");
  const content = $("quickViewContent");
  if (content) {
    content.textContent = "";
    content.classList.remove("qv-line-mode", "legacy-font", "empty");
  }
  qvLineRenderState = createLineRenderState();
}

function clearPaneLineMirror(paneId, wipeDom = false) {
  const card = cardForPane(paneId);
  const mirrorEl = $(mirrorIdForPane(paneId));
  if (card) card.classList.remove("pane-synced");
  if (mirrorEl) {
    cancelElementScrollAnim(mirrorEl);
    if (wipeDom) mirrorEl.textContent = "";
  }
  if (paneLineMirrorState.targetId === paneId) {
    paneLineMirrorState = createLineRenderState();
  }
}

function clearAllPaneLineMirrors(wipeDom = false) {
  clearPaneLineMirror("legacy_text", wipeDom);
  clearPaneLineMirror("unicode_text", wipeDom);
}

function invalidatePaneMirrors() {
  ["legacy_text", "unicode_text"].forEach(id => {
    const entry = paneMirrors[id];
    if (entry) {
      entry.key = "";
      entry.words = [];
      entry.vlines = null;
    }
  });
  paneLineMirrorState.key = "";
}

function clearAllMirrors() {
  clearQuickViewMirror();
  clearAllPaneLineMirrors(true);
  clearEditorFindMirror();
  clearEditorFindHighlights();
  if (paneSyncRaf !== null && typeof cancelAnimationFrame === "function") {
    cancelAnimationFrame(paneSyncRaf);
    paneSyncRaf = null;
  }
  paneSyncPending = null;
  setPanePending(null, false);
  cancelElementScrollAnim($("legacy_text"));
  cancelElementScrollAnim($("unicode_text"));
  ["legacy_text", "unicode_text"].forEach(id => {
    const entry = paneMirrors[id];
    if (entry) {
      if (entry.el) entry.el.textContent = "";
      entry.key = "";
      entry.words = [];
      entry.vlines = null;
    }
  });
  if (qvMeasureSpan) {
    qvMeasureSpan.textContent = "";
  }
}

function ensurePaneMirror(paneEl) {
  const id = paneEl.id === "unicode_text" ? "unicode_text" : "legacy_text";
  let entry = paneMirrors[id];
  if (!entry) {
    const div = document.createElement("div");
    div.className = "qv-scroll-mirror";
    div.setAttribute("aria-hidden", "true");
    document.body.appendChild(div);
    entry = { el: div, key: "", words: [], vlines: null };
    paneMirrors[id] = entry;
  }
  const cs = window.getComputedStyle(paneEl);
  const text = paneEl.value;
  const width = paneEl.clientWidth;
  const key = [
    id, width, cs.fontFamily, cs.fontSize, cs.lineHeight,
    cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft,
    cs.textAlign, cs.textJustify, cs.textAlignLast, text
  ].join("\u0001");

  if (entry.key !== key) {
    const m = entry.el;
    m.style.width = width + "px";
    m.style.fontFamily = cs.fontFamily;
    m.style.fontSize = cs.fontSize;
    m.style.lineHeight = cs.lineHeight;
    m.style.fontWeight = cs.fontWeight;
    m.style.letterSpacing = cs.letterSpacing;
    m.style.fontKerning = cs.fontKerning;
    m.style.fontFeatureSettings = cs.fontFeatureSettings;
    m.style.paddingTop = cs.paddingTop;
    m.style.paddingRight = cs.paddingRight;
    m.style.paddingBottom = cs.paddingBottom;
    m.style.paddingLeft = cs.paddingLeft;
    m.style.textAlign = cs.textAlign;
    m.style.textJustify = cs.textJustify;
    m.style.textAlignLast = cs.textAlignLast;
    m.style.direction = cs.direction;
    m.lang = paneEl.lang || "";
    m.textContent = text;
    entry.key = key;
    entry.words = tokenizeWords(text);
    entry.vlines = null;
  }
  return entry;
}

function ensureMeasureSpan() {
  if (!qvMeasureSpan) {
    qvMeasureSpan = document.createElement("span");
    qvMeasureSpan.className = "qv-measure-span";
    qvMeasureSpan.setAttribute("aria-hidden", "true");
    document.body.appendChild(qvMeasureSpan);
  }
  return qvMeasureSpan;
}

// Measure device-specific horizontal advance ratio (Unicode width / DevLys width) at a given font size
function measureUnicodeToLegacyWidthRatio(refPx, fontWeight) {
  let ratio = 1.21;
  try {
    const span = ensureMeasureSpan();
    const sysFont = window.getComputedStyle(document.body).fontFamily || "sans-serif";
    const legacyFont = '"DevLys 010", sans-serif';

    span.style.fontSize = refPx + "px";
    span.style.fontWeight = fontWeight || "400";
    span.style.fontKerning = "normal";
    span.style.fontFeatureSettings = '"kern" 1';

    span.style.fontFamily = sysFont;
    span.lang = "hi";
    span.textContent = QV_CAL_UNICODE;
    const uniW = span.getBoundingClientRect().width;

    span.style.fontFamily = legacyFont;
    span.lang = "";
    span.textContent = QV_CAL_LEGACY;
    const legW = span.getBoundingClientRect().width;

    span.textContent = "";
    if (uniW > 40 && legW > 40) {
      ratio = uniW / legW;
    }
  } catch (e) {}
  return ratio;
}

// Calibrate #legacy_text font-size & shared pixel line-height so DevLys and Unicode share exact row pitch
function calibrateMainPanesTypography(force = false) {
  const unicodeEl = $("unicode_text");
  if (!unicodeEl) return;
  const cs = window.getComputedStyle(unicodeEl);
  const unicodePx = parseFloat(cs.fontSize) || (window.innerWidth <= 560 ? 19 : 20);
  const key = `${unicodePx.toFixed(1)}|${cs.fontWeight}`;
  if (!force && lastCalibratedPaneKey === key) return;
  lastCalibratedPaneKey = key;

  const ratio = measureUnicodeToLegacyWidthRatio(unicodePx, cs.fontWeight);
  const rawLegacyPx = unicodePx * ratio;
  const minLegacy = unicodePx * 1.05;
  const maxLegacy = unicodePx * 1.38;
  const legacyPx = Math.round(Math.max(minLegacy, Math.min(maxLegacy, rawLegacyPx)) * 10) / 10;
  const sharedLineHeightPx = Math.round(Math.max(unicodePx * 1.65, legacyPx * 1.46));

  document.documentElement.style.setProperty("--legacy-font-size", `${legacyPx}px`);
  document.documentElement.style.setProperty("--latin-size-ratio", (unicodePx / legacyPx).toFixed(4));
  document.documentElement.style.setProperty("--pane-line-height", `${sharedLineHeightPx}px`);
  invalidatePaneMirrors();
}

// Measure device-specific horizontal width ratio for QuickView font calibration
function getCalibratedQuickViewFontSize(sourceEl, showingUnicode) {
  const cs = window.getComputedStyle(sourceEl);
  const sourcePx = parseFloat(cs.fontSize) || (showingUnicode ? 23 : 19);
  const cacheKey = `${sourceEl.id}|${sourcePx.toFixed(1)}|${showingUnicode ? "u" : "l"}`;
  if (qvFontCalibrationCache[cacheKey]) {
    return qvFontCalibrationCache[cacheKey];
  }

  const uniOverLeg = measureUnicodeToLegacyWidthRatio(sourcePx, cs.fontWeight);
  const ratio = showingUnicode ? (1 / uniOverLeg) : uniOverLeg;
  const rawBase = sourcePx * ratio * 0.98;
  const minBase = showingUnicode ? 14 : 17;
  const maxBase = showingUnicode ? 21 : 25;
  const basePx = Math.round(Math.max(minBase, Math.min(maxBase, rawBase)) * 10) / 10;
  qvFontCalibrationCache[cacheKey] = basePx;
  return basePx;
}

function measureWordRectInNode(textNode, start, end, preferEnd) {
  if (!textNode || textNode.nodeType !== 3) return null;
  const len = textNode.nodeValue ? textNode.nodeValue.length : 0;
  if (len === 0) return null;
  const s = Math.max(0, Math.min(len - 1, start));
  const e = Math.max(s + 1, Math.min(len, end));
  const range = document.createRange();
  range.setStart(textNode, s);
  range.setEnd(textNode, e);
  const rects = range.getClientRects();
  if (rects && rects.length > 0) {
    return preferEnd ? rects[rects.length - 1] : rects[0];
  }
  const box = range.getBoundingClientRect();
  return (box && (box.width > 0 || box.height > 0)) ? box : null;
}

// Extract exact visual wrapped lines currently rendered inside a textarea via its justified mirror
function extractSourceVisualLines(sourceEl, srcIsLegacy) {
  const entry = ensurePaneMirror(sourceEl);
  if (entry.vlines) return entry.vlines;
  if (entry.words.length > getMaxVLineWords()) return null;

  const mirror = entry.el;
  const text = sourceEl.value;
  const textNode = mirror.firstChild;
  const nodeLen = (textNode && textNode.nodeType === 3 && textNode.nodeValue) ? textNode.nodeValue.length : 0;
  const cs = window.getComputedStyle(sourceEl);
  const fontPx = parseFloat(cs.fontSize) || (srcIsLegacy ? 23 : 19);
  const parsedLH = parseFloat(cs.lineHeight);
  const linePx = Number.isFinite(parsedLH) ? parsedLH : fontPx * (srcIsLegacy ? 1.5 : 1.65);
  const padTop = parseFloat(cs.paddingTop) || 10;
  const mirrorTop = mirror.getBoundingClientRect().top;
  const lineTol = Math.max(4, linePx * 0.45);

  // Reuse a single Range object across the entire document to avoid thousands of allocations
  const range = (textNode && nodeLen > 0) ? document.createRange() : null;
  const measureToken = (paraStart, tok) => {
    if (!range) return null;
    const s = Math.max(0, Math.min(nodeLen - 1, paraStart + tok.start));
    const e = Math.max(s + 1, Math.min(nodeLen, paraStart + tok.end));
    range.setStart(textNode, s);
    range.setEnd(textNode, e);
    const rects = range.getClientRects();
    const rect = (rects && rects.length > 0) ? rects[0] : range.getBoundingClientRect();
    if (!rect || (rect.width === 0 && rect.height === 0)) return null;
    return {
      top: rect.top - mirrorTop,
      height: rect.height > 0 ? rect.height : linePx
    };
  };

  const paragraphs = text.split("\n");
  const vlines = [];
  let charOffset = 0;
  let lastBottomY = padTop;
  let estWordsPerLine = 10;

  for (let p = 0; p < paragraphs.length; p++) {
    const para = paragraphs[p];
    const paraStart = charOffset;
    const paraEnd = paraStart + para.length;
    const tokens = tokenizeLineForAlignment(para, srcIsLegacy);
    const n = tokens.length;

    if (!n || !range) {
      const topY = lastBottomY;
      vlines.push({
        paraIdx: p,
        startChar: paraStart,
        endChar: paraEnd,
        wordStart: 0,
        wordEnd: 0,
        isBlank: true,
        isWrapped: false,
        topY,
        midY: topY + linePx * 0.5
      });
      lastBottomY = topY + linePx;
    } else {
      const firstM = measureToken(paraStart, tokens[0]);
      const firstTop = firstM ? firstM.top : lastBottomY;
      const firstH = firstM ? firstM.height : linePx;

      // Fast path: check if entire paragraph fits on a single visual line (2 DOM queries total)
      if (n === 1) {
        vlines.push({
          paraIdx: p,
          startChar: paraStart,
          endChar: paraEnd,
          wordStart: 0,
          wordEnd: 1,
          isBlank: false,
          isWrapped: false,
          topY: firstTop,
          midY: firstTop + firstH * 0.5
        });
        lastBottomY = firstTop + Math.max(firstH, linePx);
      } else {
        const lastM = measureToken(paraStart, tokens[n - 1]);
        const lastTop = lastM ? lastM.top : firstTop;

        if (Math.abs(lastTop - firstTop) <= lineTol) {
          vlines.push({
            paraIdx: p,
            startChar: paraStart,
            endChar: paraEnd,
            wordStart: 0,
            wordEnd: n,
            isBlank: false,
            isWrapped: false,
            topY: firstTop,
            midY: firstTop + firstH * 0.5
          });
          lastBottomY = firstTop + Math.max(firstH, linePx);
        } else {
          // Adaptive galloping + binary search: O(lines * log(wordsPerLine)) instead of O(words)
          let curStartIdx = 0;
          let curTop = firstTop;
          let curHeight = firstH;

          while (curStartIdx < n) {
            if (curStartIdx === n - 1 || Math.abs(lastTop - curTop) <= lineTol) {
              vlines.push({
                paraIdx: p,
                startChar: curStartIdx === 0 ? paraStart : (paraStart + tokens[curStartIdx].start),
                endChar: paraEnd,
                wordStart: curStartIdx,
                wordEnd: n,
                isBlank: false,
                isWrapped: false,
                topY: curTop,
                midY: curTop + curHeight * 0.5
              });
              lastBottomY = curTop + Math.max(curHeight, linePx);
              break;
            }

            let lo = curStartIdx;
            let step = Math.max(2, estWordsPerLine);
            let hi = Math.min(n - 1, curStartIdx + step);
            let hiM = measureToken(paraStart, tokens[hi]);
            let hiTop = hiM ? hiM.top : lastTop;

            while (hi < n - 1 && Math.abs(hiTop - curTop) <= lineTol) {
              lo = hi;
              step = Math.min(step * 2, n - 1 - lo);
              hi = Math.min(n - 1, lo + Math.max(1, step));
              hiM = measureToken(paraStart, tokens[hi]);
              hiTop = hiM ? hiM.top : lastTop;
            }

            let nextM = hiM;
            while (lo + 1 < hi) {
              const mid = (lo + hi) >> 1;
              const midM = measureToken(paraStart, tokens[mid]);
              const midTop = midM ? midM.top : curTop;
              if (Math.abs(midTop - curTop) <= lineTol) {
                lo = mid;
              } else {
                hi = mid;
                nextM = midM;
              }
            }

            const lineWordCount = hi - curStartIdx;
            estWordsPerLine = Math.max(2, Math.round(estWordsPerLine * 0.7 + lineWordCount * 0.3));

            vlines.push({
              paraIdx: p,
              startChar: curStartIdx === 0 ? paraStart : (paraStart + tokens[curStartIdx].start),
              endChar: paraStart + tokens[hi - 1].end,
              wordStart: curStartIdx,
              wordEnd: hi,
              isBlank: false,
              isWrapped: true,
              topY: curTop,
              midY: curTop + curHeight * 0.5
            });

            curStartIdx = hi;
            curTop = nextM ? nextM.top : (curTop + linePx);
            curHeight = nextM ? nextM.height : linePx;
          }
        }
      }
    }

    charOffset = paraEnd + 1;
  }

  entry.vlines = vlines;
  return vlines;
}

// Preserve leading Tab/space indentation as NBSP while keeping inter-word spaces adjustable for word-spacing
function formatQuickViewLineDisplay(seg) {
  if (!seg) return { display: "\u00A0", spaceCount: 0, isBlank: true };
  let lead = "";
  let i = 0;
  while (i < seg.length && (seg[i] === " " || seg[i] === "\t")) {
    lead += seg[i] === "\t" ? "\u00A0\u00A0\u00A0\u00A0" : "\u00A0";
    i++;
  }
  const rest = seg.slice(i).trimEnd();
  if (!rest) return { display: "\u00A0", spaceCount: 0, isBlank: true };
  const normalized = rest.replace(/[ \t]+/g, " ");
  let spaceCount = 0;
  for (let j = 0; j < normalized.length; j++) {
    if (normalized[j] === " ") spaceCount++;
  }
  return { display: lead + normalized, spaceCount, isBlank: false };
}

// Map source visual lines 1:1 onto output paragraph tokens (also returning exact character spans in outputVal)
function buildMappedLineSegments(sourceVal, outputVal, srcVLines, srcIsLegacy) {
  const srcParas = sourceVal.split("\n");
  const outParas = outputVal.split("\n");
  const sameParaCount = srcParas.length === outParas.length;

  const outStarts = new Array(outParas.length);
  let acc = 0;
  for (let i = 0; i < outParas.length; i++) {
    outStarts[i] = acc;
    acc += outParas[i].length + 1;
  }

  const byPara = new Map();
  for (let i = 0; i < srcVLines.length; i++) {
    const vl = srcVLines[i];
    let arr = byPara.get(vl.paraIdx);
    if (!arr) {
      arr = [];
      byPara.set(vl.paraIdx, arr);
    }
    arr.push(i);
  }

  const mapped = new Array(srcVLines.length);
  for (let p = 0; p < srcParas.length; p++) {
    const indices = byPara.get(p) || [];
    if (!indices.length) continue;

    let outParaIdx = p;
    if (!sameParaCount) {
      outParaIdx = srcParas.length <= 1
        ? 0
        : Math.min(outParas.length - 1, Math.round((p / (srcParas.length - 1)) * (outParas.length - 1)));
    }
    const outPara = outParas[outParaIdx] || "";
    const outParaBase = outStarts[outParaIdx] || 0;
    const srcTokens = tokenizeLineForAlignment(srcParas[p], srcIsLegacy);
    const outTokens = tokenizeLineForAlignment(outPara, !srcIsLegacy);

    if (!outTokens.length) {
      for (let k = 0; k < indices.length; k++) {
        mapped[indices[k]] = { seg: "", outStart: outParaBase, outEnd: outParaBase + outPara.length };
      }
      continue;
    }

    const leadMatch = outPara.match(/^[ \t]+/);
    const leadIndent = leadMatch ? leadMatch[0] : "";
    const nSrc = srcTokens.length;
    const nOut = outTokens.length;
    let prevOutEnd = 0;

    for (let k = 0; k < indices.length; k++) {
      const vIdx = indices[k];
      const vl = srcVLines[vIdx];
      let owStart = prevOutEnd;
      let owEnd;

      if (k === indices.length - 1) {
        owEnd = nOut;
      } else if (nSrc === nOut) {
        owEnd = vl.wordEnd;
      } else if (nSrc > 0) {
        owEnd = Math.round((vl.wordEnd / nSrc) * nOut);
      } else {
        owEnd = Math.round(((k + 1) / indices.length) * nOut);
      }
      owEnd = Math.max(owStart, Math.min(nOut, owEnd));
      prevOutEnd = owEnd;

      let seg = "";
      let outStart = outParaBase;
      let outEnd = outParaBase;
      if (owStart < owEnd) {
        const sRel = outTokens[owStart].start;
        const eRel = outTokens[owEnd - 1].end;
        seg = outPara.slice(sRel, eRel);
        outStart = outParaBase + (k === 0 ? 0 : sRel);
        outEnd = outParaBase + eRel;
      } else {
        const anchorRel = owStart < nOut ? outTokens[owStart].start : outPara.length;
        outStart = outParaBase + anchorRel;
        outEnd = outStart;
      }
      if (k === 0 && leadIndent && seg) {
        seg = leadIndent + seg;
      }
      mapped[vIdx] = { seg, outStart, outEnd };
    }
  }
  return mapped;
}

// Compute single-line word-spacing (preferred) and gentle font-size fit without touching Devanagari letter-spacing
function computeLineFit(measuredW, boxW, spaceCount, isWrapped, basePx) {
  if (boxW <= 20 || measuredW <= 0) {
    return { wordSpacing: "", fontSize: "", allowWrap: false };
  }

  if (measuredW <= boxW) {
    if (isWrapped && spaceCount >= 1) {
      const fillRatio = measuredW / boxW;
      if (fillRatio >= 0.55) {
        const extra = (boxW - measuredW) / spaceCount;
        const maxExpand = basePx * 0.65;
        const ws = Math.min(extra, maxExpand);
        if (ws > 0.15) {
          return { wordSpacing: ws.toFixed(2) + "px", fontSize: "", allowWrap: false };
        }
      }
    }
    return { wordSpacing: "", fontSize: "", allowWrap: false };
  }

  const overflow = measuredW - boxW;
  const maxTightenPerGap = basePx * 0.14;
  const maxTightenTotal = spaceCount * maxTightenPerGap;

  if (spaceCount >= 1 && overflow <= maxTightenTotal) {
    const ws = -(overflow / spaceCount);
    return { wordSpacing: ws.toFixed(2) + "px", fontSize: "", allowWrap: false };
  }

  const effectiveW = Math.max(1, measuredW - maxTightenTotal);
  const minPx = Math.max(11.5, Math.round(basePx * 0.72 * 10) / 10);
  const neededPx = basePx * (boxW / effectiveW) * 0.99;

  if (neededPx >= minPx) {
    return {
      wordSpacing: spaceCount >= 1 ? "-0.14em" : "",
      fontSize: neededPx.toFixed(2) + "px",
      allowWrap: false
    };
  }

  return { wordSpacing: "", fontSize: minPx.toFixed(1) + "px", allowWrap: true };
}

// Shared in-place DOM diffing 1:1 line renderer (powers BOTH QuickView and side-by-side textbox mirrors)
function populateSyncedLineText(textSpan, seg, outStart, outEnd, latinSpans) {
  if (!latinSpans || !latinSpans.length || !seg || outEnd <= outStart) {
    textSpan.textContent = formatQuickViewLineDisplay(seg).display;
    return "";
  }
  // Find any latin spans overlapping [outStart, outEnd)
  const overlaps = [];
  for (let i = 0; i < latinSpans.length; i++) {
    const s = latinSpans[i][0];
    const e = latinSpans[i][1];
    if (e <= outStart) continue;
    if (s >= outEnd) break;
    overlaps.push([Math.max(s, outStart) - outStart, Math.min(e, outEnd) - outStart]);
  }
  if (!overlaps.length) {
    textSpan.textContent = formatQuickViewLineDisplay(seg).display;
    return "";
  }

  let lead = "";
  let trimLead = 0;
  while (trimLead < seg.length && (seg[trimLead] === " " || seg[trimLead] === "\t")) {
    lead += seg[trimLead] === "\t" ? "\u00A0\u00A0\u00A0\u00A0" : "\u00A0";
    trimLead++;
  }
  const rest = seg.slice(trimLead).trimEnd();
  if (!rest) {
    textSpan.textContent = "\u00A0";
    return "";
  }
  const restEnd = trimLead + rest.length;
  const frag = document.createDocumentFragment();
  if (lead) frag.appendChild(document.createTextNode(lead));

  let cursor = trimLead;
  let keyOut = "";
  for (let i = 0; i < overlaps.length; i++) {
    const s = Math.max(trimLead, overlaps[i][0]);
    const e = Math.min(restEnd, overlaps[i][1]);
    if (e <= s) continue;
    if (s > cursor) {
      const before = seg.slice(cursor, s).replace(/[ \t]+/g, " ");
      if (before) frag.appendChild(document.createTextNode(before));
    }
    const latinText = seg.slice(s, e).replace(/[ \t]+/g, " ");
    if (latinText) {
      const span = document.createElement("span");
      span.className = "latin-run";
      span.textContent = latinText;
      frag.appendChild(span);
      keyOut += s + ":" + e + ",";
    }
    cursor = e;
  }
  if (cursor < restEnd) {
    const after = seg.slice(cursor, restEnd).replace(/[ \t]+/g, " ");
    if (after) frag.appendChild(document.createTextNode(after));
  }
  textSpan.textContent = "";
  textSpan.appendChild(frag);
  return keyOut;
}

function renderSyncedLinesInto(sourceEl, containerEl, outputVal, showingUnicode, basePx, rowPx, stateObj, targetId) {
  const srcIsLegacy = sourceEl.id === "legacy_text";
  const srcVLines = extractSourceVisualLines(sourceEl, srcIsLegacy);
  if (!srcVLines || !srcVLines.length) return null;

  const activeLatinSpans = showingUnicode ? [] : normalizeLatinSpans(legacyLatinSpans, outputVal.length);
  const latinSpansKey = serializeLatinSpansKey(activeLatinSpans);
  const lineHeightRatio = showingUnicode ? 1.5 : 1.45;
  const renderKey = [
    sourceEl.id, targetId || "", sourceEl.clientWidth, containerEl.clientWidth, basePx, rowPx,
    latinSpansKey, sourceEl.value, outputVal
  ].join("\u0001");

  if (stateObj.mode === "lines" && stateObj.key === renderKey) {
    return stateObj;
  }

  const cs = window.getComputedStyle(containerEl);
  const padL = parseFloat(cs.paddingLeft) || 12;
  const padR = parseFloat(cs.paddingRight) || 12;
  const estInnerW = Math.max(40, containerEl.clientWidth - padL - padR - 2);

  const canReuse = stateObj.mode === "lines" && stateObj.field === sourceEl.id && stateObj.targetId === (targetId || null);
  const preLayoutChanged = !canReuse || stateObj.innerW !== estInnerW || stateObj.basePx !== basePx || stateObj.rowPx !== rowPx;

  containerEl.classList.add("qv-line-mode");
  containerEl.style.fontSize = basePx + "px";
  containerEl.style.lineHeight = rowPx + "px";

  let items;
  let activeIdx = canReuse ? stateObj.activeIdx : -1;
  if (!canReuse) {
    containerEl.textContent = "";
    items = [];
  } else {
    items = stateObj.items;
  }

  const mappedLines = buildMappedLineSegments(sourceEl.value, outputVal, srcVLines, srcIsLegacy);
  const newCount = srcVLines.length;
  const oldCount = items.length;
  const dirtyEntries = [];
  let appendFrag = null;

  for (let i = 0; i < newCount; i++) {
    const vl = srcVLines[i];
    const mapped = mappedLines[i] || { seg: "", outStart: 0, outEnd: 0 };
    const fmt = formatQuickViewLineDisplay(mapped.seg);
    const lineLatinSig = activeLatinSpans.length ? (latinSpansKey + "|" + mapped.outStart + ":" + mapped.outEnd) : "";
    let item = items[i];
    let isNew = false;

    if (!item) {
      const rowEl = document.createElement("span");
      rowEl.className = canReuse ? "qv-line qv-line-enter" : "qv-line";
      rowEl.dataset.lineIdx = String(i);
      rowEl.style.height = rowPx + "px";
      rowEl.style.minHeight = rowPx + "px";
      rowEl.style.lineHeight = rowPx + "px";

      const textSpan = document.createElement("span");
      textSpan.className = "qv-line-text";
      populateSyncedLineText(textSpan, mapped.seg, mapped.outStart, mapped.outEnd, activeLatinSpans);
      rowEl.appendChild(textSpan);

      if (!appendFrag) appendFrag = document.createDocumentFragment();
      appendFrag.appendChild(rowEl);

      item = {
        rowEl,
        textSpan,
        display: fmt.display,
        latinKey: lineLatinSig,
        spaceCount: fmt.spaceCount,
        isBlank: fmt.isBlank,
        isWrapped: vl.isWrapped,
        outStart: mapped.outStart,
        outEnd: mapped.outEnd
      };
      items[i] = item;
      isNew = true;
    } else {
      item.outStart = mapped.outStart;
      item.outEnd = mapped.outEnd;
    }
    const contentChanged = isNew || item.display !== fmt.display || item.latinKey !== lineLatinSig || item.isWrapped !== vl.isWrapped || item.isBlank !== fmt.isBlank;
    if (contentChanged || preLayoutChanged) {
      if (!isNew) {
        if (item.display !== fmt.display || item.latinKey !== lineLatinSig) {
          populateSyncedLineText(item.textSpan, mapped.seg, mapped.outStart, mapped.outEnd, activeLatinSpans);
          item.display = fmt.display;
          item.latinKey = lineLatinSig;
        }
        item.spaceCount = fmt.spaceCount;
        item.isBlank = fmt.isBlank;
        item.isWrapped = vl.isWrapped;
        item.rowEl.style.wordSpacing = "";
        item.rowEl.style.fontSize = "";
        item.rowEl.classList.remove("qv-line-wrap");
        item.rowEl.style.height = rowPx + "px";
        item.rowEl.style.minHeight = rowPx + "px";
        item.rowEl.style.lineHeight = rowPx + "px";
      }
      if (!item.isBlank) {
        dirtyEntries.push(item);
      }
    }
  }

  if (appendFrag) {
    containerEl.appendChild(appendFrag);
  }

  if (oldCount > newCount) {
    for (let i = oldCount - 1; i >= newCount; i--) {
      if (items[i] && items[i].rowEl && items[i].rowEl.parentNode === containerEl) {
        containerEl.removeChild(items[i].rowEl);
      }
    }
    items.length = newCount;
    if (activeIdx >= newCount) {
      activeIdx = -1;
    }
  }

  // Measure actual innerW AFTER appending/removing rows so scrollbar width is reflected accurately
  const innerW = Math.max(40, containerEl.clientWidth - padL - padR - 2);
  let entriesToFit = dirtyEntries;
  if (innerW !== estInnerW) {
    entriesToFit = [];
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (!it || it.isBlank) continue;
      it.rowEl.style.wordSpacing = "";
      it.rowEl.style.fontSize = "";
      it.rowEl.classList.remove("qv-line-wrap");
      it.rowEl.style.height = rowPx + "px";
      it.rowEl.style.minHeight = rowPx + "px";
      it.rowEl.style.lineHeight = rowPx + "px";
      entriesToFit.push(it);
    }
  }

  if (entriesToFit.length > 0) {
    const widths = new Array(entriesToFit.length);
    for (let i = 0; i < entriesToFit.length; i++) {
      widths[i] = entriesToFit[i].textSpan.getBoundingClientRect().width;
    }
    for (let i = 0; i < entriesToFit.length; i++) {
      const entry = entriesToFit[i];
      if (widths[i] <= 0) continue;
      const fit = computeLineFit(widths[i], innerW, entry.spaceCount, entry.isWrapped, basePx);
      if (fit.wordSpacing) entry.rowEl.style.wordSpacing = fit.wordSpacing;
      if (fit.fontSize) entry.rowEl.style.fontSize = fit.fontSize;
      if (fit.allowWrap) {
        entry.rowEl.classList.add("qv-line-wrap");
        entry.rowEl.style.height = "auto";
        entry.rowEl.style.lineHeight = String(lineHeightRatio);
      }
    }
  }

  return {
    key: renderKey,
    mode: "lines",
    field: sourceEl.id,
    targetId: targetId || null,
    innerW,
    basePx,
    rowPx,
    vlines: srcVLines,
    items,
    activeIdx
  };
}

function setSyncedActiveLine(containerEl, stateObj, idx) {
  if (!containerEl || stateObj.mode !== "lines") return;
  if (stateObj.activeIdx === idx) return;
  const prev = stateObj.activeIdx >= 0 ? containerEl.children[stateObj.activeIdx] : null;
  if (prev) prev.classList.remove("qv-line-active");
  const next = idx >= 0 ? containerEl.children[idx] : null;
  if (next) next.classList.add("qv-line-active");
  stateObj.activeIdx = idx;
}

function findVisualLineForCaret(vlines, caret, totalLen) {
  if (!vlines.length) return -1;
  if (caret <= 0) return 0;
  if (caret >= totalLen) return vlines.length - 1;
  for (let i = 0; i < vlines.length; i++) {
    if (caret >= vlines[i].startChar && caret <= vlines[i].endChar) {
      return i;
    }
    if (caret < vlines[i].startChar) {
      return Math.max(0, i - 1);
    }
  }
  return vlines.length - 1;
}

// Continuous fractional visual-line lookup inside a source textarea (via its justified mirror)
function findFractionalVisualLineAtScrollY(sourceEl, vlines, targetY) {
  const n = vlines.length;
  if (n <= 1) return { idxA: 0, idxB: 0, t: 0 };

  const entry = ensurePaneMirror(sourceEl);
  const mirrorH = entry.el.scrollHeight;
  const sourceH = sourceEl.scrollHeight;
  const scaledY = (sourceH > 0 && mirrorH > 0) ? (targetY * (mirrorH / sourceH)) : targetY;

  if (scaledY <= vlines[0].midY) return { idxA: 0, idxB: 0, t: 0 };
  if (scaledY >= vlines[n - 1].midY) return { idxA: n - 1, idxB: n - 1, t: 0 };

  let lo = 0;
  let hi = n - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (vlines[mid].midY <= scaledY) {
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  const idxA = Math.max(0, Math.min(n - 2, hi));
  const idxB = idxA + 1;
  const span = vlines[idxB].midY - vlines[idxA].midY;
  const t = span > 0.5 ? Math.max(0, Math.min(1, (scaledY - vlines[idxA].midY) / span)) : 0;
  return { idxA, idxB, t };
}

// Continuous fractional visual-line lookup inside a .qv-line container (for reverse scrolling passive mirror -> source textarea)
function findFractionalVisualLineInContainer(containerEl, sampleY) {
  const n = containerEl.children.length;
  if (n <= 1) return { idxA: 0, idxB: 0, t: 0 };

  const midOf = i => {
    const el = containerEl.children[i];
    return el.offsetTop + el.offsetHeight * 0.5;
  };

  if (sampleY <= midOf(0)) return { idxA: 0, idxB: 0, t: 0 };
  if (sampleY >= midOf(n - 1)) return { idxA: n - 1, idxB: n - 1, t: 0 };

  let lo = 0;
  let hi = n - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (midOf(mid) <= sampleY) {
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  const idxA = Math.max(0, Math.min(n - 2, hi));
  const idxB = idxA + 1;
  const y0 = midOf(idxA);
  const y1 = midOf(idxB);
  const span = y1 - y0;
  const t = span > 0.5 ? Math.max(0, Math.min(1, (sampleY - y0) / span)) : 0;
  return { idxA, idxB, t };
}

function scrollLineContainerToIndex(containerEl, vIdx, viewportAnchorRatio, animOptions) {
  const maxScroll = containerEl.scrollHeight - containerEl.clientHeight;
  if (maxScroll <= 0) {
    animateElementScroll(containerEl, 0, { instant: true });
    return;
  }
  const lineEl = containerEl.children[vIdx];
  if (!lineEl) return;
  const targetTop = Math.round(
    lineEl.offsetTop - viewportAnchorRatio * Math.max(0, containerEl.clientHeight - lineEl.offsetHeight)
  );
  animateElementScroll(containerEl, targetTop, animOptions);
}

function scrollLineContainerToFractionalLine(containerEl, fracPos, viewportAnchorRatio) {
  const maxScroll = containerEl.scrollHeight - containerEl.clientHeight;
  if (maxScroll <= 0) {
    animateElementScroll(containerEl, 0, { instant: true });
    return;
  }
  const elA = containerEl.children[fracPos.idxA];
  const elB = containerEl.children[fracPos.idxB] || elA;
  if (!elA) return;

  const interpTop = elA.offsetTop + fracPos.t * (elB.offsetTop - elA.offsetTop);
  const interpH = elA.offsetHeight + fracPos.t * (elB.offsetHeight - elA.offsetHeight);
  const targetTop = interpTop - viewportAnchorRatio * Math.max(0, containerEl.clientHeight - interpH);
  animateElementScroll(containerEl, targetTop, { follow: true });
}

// Mirror-based word lookup & Devanagari/DevLys alignment anchor mapper (fallback for docs > QV_MAX_VLINE_WORDS)
function findSourceCharAtScrollY(sourceEl, targetY) {
  const entry = ensurePaneMirror(sourceEl);
  const mirror = entry.el;
  const textNode = mirror.firstChild;
  const words = entry.words;
  if (!textNode || !words.length) return null;

  const mirrorH = mirror.scrollHeight;
  const sourceH = sourceEl.scrollHeight;
  const scaledY = (sourceH > 0 && mirrorH > 0) ? (targetY * (mirrorH / sourceH)) : targetY;
  const mirrorTop = mirror.getBoundingClientRect().top;

  let lo = 0;
  let hi = words.length - 1;
  let bestIdx = 0;
  let bestDist = Infinity;

  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const w = words[mid];
    const rect = measureWordRectInNode(textNode, w.start, w.end, false);
    if (!rect) break;
    const midY = (rect.top - mirrorTop) + rect.height * 0.5;
    const dist = Math.abs(midY - scaledY);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = mid;
    }
    if (midY < scaledY) {
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }

  const chosen = words[bestIdx];
  return chosen ? Math.floor((chosen.start + chosen.end) * 0.5) : null;
}

function mapSourceCharToOutputAnchor(sourceVal, outputVal, sourceChar, srcIsLegacy = false) {
  if (!outputVal) return { kind: "top" };
  if (sourceChar <= 0) return { kind: "top" };
  if (sourceChar >= sourceVal.length || !sourceVal.slice(sourceChar).trim()) {
    return { kind: "bottom" };
  }

  const srcLines = sourceVal.split("\n");
  const outLines = outputVal.split("\n");

  let pos = 0;
  let srcLineIdx = srcLines.length - 1;
  let colInLine = srcLines[srcLineIdx].length;
  for (let i = 0; i < srcLines.length; i++) {
    const lineEnd = pos + srcLines[i].length;
    if (sourceChar <= lineEnd) {
      srcLineIdx = i;
      colInLine = sourceChar - pos;
      break;
    }
    pos = lineEnd + 1;
  }

  let outLineIdx;
  if (srcLines.length === outLines.length) {
    outLineIdx = srcLineIdx;
  } else if (srcLines.length <= 1) {
    outLineIdx = 0;
  } else {
    outLineIdx = Math.min(
      outLines.length - 1,
      Math.round((srcLineIdx / (srcLines.length - 1)) * (outLines.length - 1))
    );
  }

  const outStarts = new Array(outLines.length);
  let acc = 0;
  for (let i = 0; i < outLines.length; i++) {
    outStarts[i] = acc;
    acc += outLines[i].length + 1;
  }

  const outLine = outLines[outLineIdx];
  const outWords = tokenizeLineForAlignment(outLine, !srcIsLegacy);

  if (!outWords.length) {
    for (let delta = 1; delta < outLines.length; delta++) {
      if (outLineIdx - delta >= 0) {
        const prevWords = tokenizeLineForAlignment(outLines[outLineIdx - delta], !srcIsLegacy);
        if (prevWords.length) {
          const w = prevWords[prevWords.length - 1];
          const base = outStarts[outLineIdx - delta];
          return { kind: "range", start: base + w.start, end: base + w.end, lineDelta: delta, preferEnd: true };
        }
      }
      if (outLineIdx + delta < outLines.length) {
        const nextWords = tokenizeLineForAlignment(outLines[outLineIdx + delta], !srcIsLegacy);
        if (nextWords.length) {
          const w = nextWords[0];
          const base = outStarts[outLineIdx + delta];
          return { kind: "range", start: base + w.start, end: base + w.end, lineDelta: -delta, preferEnd: false };
        }
      }
    }
    return { kind: "ratio", ratio: outLineIdx / Math.max(1, outLines.length - 1) };
  }

  const srcWords = tokenizeLineForAlignment(srcLines[srcLineIdx], srcIsLegacy);
  if (!srcWords.length) {
    const w = outWords[0];
    const base = outStarts[outLineIdx];
    return { kind: "range", start: base + w.start, end: base + w.end, lineDelta: 0, preferEnd: false };
  }

  let srcWordIdx = 0;
  let preferEnd = false;
  for (let i = 0; i < srcWords.length; i++) {
    const w = srcWords[i];
    if (colInLine < w.start) {
      srcWordIdx = i;
      preferEnd = false;
      break;
    }
    if (colInLine <= w.end) {
      srcWordIdx = i;
      preferEnd = (colInLine - w.start) >= (w.end - w.start) * 0.5;
      break;
    }
    srcWordIdx = i;
    preferEnd = true;
  }

  let outWordIdx;
  if (srcWords.length === outWords.length) {
    outWordIdx = srcWordIdx;
  } else if (srcWords.length <= 1) {
    outWordIdx = preferEnd ? (outWords.length - 1) : 0;
  } else {
    outWordIdx = Math.round((srcWordIdx / (srcWords.length - 1)) * (outWords.length - 1));
    outWordIdx = Math.max(0, Math.min(outWords.length - 1, outWordIdx));
  }

  const targetWord = outWords[outWordIdx];
  const base = outStarts[outLineIdx];
  return { kind: "range", start: base + targetWord.start, end: base + targetWord.end, lineDelta: 0, preferEnd };
}

function measureAnchorInTextareaMirror(paneEl, anchor) {
  const entry = ensurePaneMirror(paneEl);
  const mirror = entry.el;
  const textNode = mirror.firstChild;
  if (!textNode) return null;

  const cs = window.getComputedStyle(paneEl);
  const parsedLH = parseFloat(cs.lineHeight);
  const linePx = Number.isFinite(parsedLH) ? parsedLH : 33;
  const mirrorH = mirror.scrollHeight;
  const paneH = paneEl.scrollHeight;
  const scale = (mirrorH > 0 && paneH > 0) ? (paneH / mirrorH) : 1;

  if (anchor.kind === "top") {
    return { top: 0, height: linePx };
  }
  if (anchor.kind === "bottom") {
    return { top: Math.max(0, paneH - linePx), height: linePx };
  }
  if (anchor.kind === "range") {
    const rect = measureWordRectInNode(textNode, anchor.start, anchor.end, anchor.preferEnd);
    if (rect) {
      const mirrorTop = mirror.getBoundingClientRect().top;
      const rawTop = (rect.top - mirrorTop) + (anchor.lineDelta * linePx);
      return {
        top: Math.max(0, rawTop * scale),
        height: (rect.height || linePx) * scale
      };
    }
  }
  if (anchor.kind === "ratio") {
    return { top: anchor.ratio * Math.max(0, paneH - linePx), height: linePx };
  }
  return null;
}

function getSourceCaretViewportRatio(sourceEl, caret) {
  const val = sourceEl.value;
  if (!val) return 0.5;
  const srcIsLegacy = sourceEl.id === "legacy_text";
  const selfAnchor = mapSourceCharToOutputAnchor(val, val, caret, srcIsLegacy);
  const pos = measureAnchorInTextareaMirror(sourceEl, selfAnchor);
  if (!pos) return 0.5;
  const denom = Math.max(1, sourceEl.clientHeight - pos.height);
  const ratio = (pos.top - sourceEl.scrollTop) / denom;
  if (ratio >= -0.05 && ratio <= 1.05) {
    return Math.max(0.08, Math.min(0.92, ratio));
  }
  return 0.5;
}

// Activate a passive 1:1 synced pane for direct editing (placing caret right where user clicked)
function activatePaneForEditing(paneId, pointerEvent) {
  const paneEl = $(paneId);
  const mirrorEl = $(mirrorIdForPane(paneId));
  if (!paneEl) return;

  const savedScrollTop = mirrorEl ? mirrorEl.scrollTop : paneEl.scrollTop;
  let targetCaret = paneEl.value.length;

  if (pointerEvent && mirrorEl && paneLineMirrorState.mode === "lines" && paneLineMirrorState.targetId === paneId) {
    const lineEl = pointerEvent.target && pointerEvent.target.closest ? pointerEvent.target.closest(".qv-line") : null;
    if (lineEl && lineEl.dataset.lineIdx !== undefined) {
      const idx = Number(lineEl.dataset.lineIdx);
      const item = paneLineMirrorState.items[idx];
      if (item) {
        const textSpan = item.textSpan;
        const spanRect = textSpan ? textSpan.getBoundingClientRect() : lineEl.getBoundingClientRect();
        const spanW = Math.max(1, spanRect.width);
        const clickRatio = Math.max(0, Math.min(1, (pointerEvent.clientX - spanRect.left) / spanW));
        targetCaret = Math.round(item.outStart + clickRatio * Math.max(0, item.outEnd - item.outStart));
      }
    }
  }

  const clickOffsetInBox = (pointerEvent && mirrorEl)
    ? (pointerEvent.clientY - mirrorEl.getBoundingClientRect().top)
    : null;

  draftNeedsFreshStart = false;
  lastMasterPane = paneId;
  clearPaneLineMirror(paneId, false);
  try {
    paneEl.focus({ preventScroll: true });
  } catch (e) {
    paneEl.focus();
  }

  let nextScrollTop = savedScrollTop;
  if (clickOffsetInBox !== null && paneEl.value) {
    const selfAnchor = mapSourceCharToOutputAnchor(paneEl.value, paneEl.value, targetCaret, paneId === "legacy_text");
    const pos = measureAnchorInTextareaMirror(paneEl, selfAnchor);
    if (pos) {
      const maxS = Math.max(0, paneEl.scrollHeight - paneEl.clientHeight);
      nextScrollTop = Math.max(0, Math.min(maxS, Math.round(pos.top - clickOffsetInBox + pos.height * 0.5)));
    }
  }

  applyProgrammaticScrollTop(paneEl, nextScrollTop);
  try {
    paneEl.setSelectionRange(targetCaret, targetCaret);
  } catch (e) {}
  lastSyncedCaret = { field: paneId, start: targetCaret, end: targetCaret };

  if (isOppositePaneVisible(paneId)) {
    syncOppositePane(paneId, "caret", true);
  }
}

// Reverse scroll: user scrolled the 1:1 passive mirror -> smoothly follow the master <textarea>
function syncSourceFromPassiveMirrorScroll(passivePaneId) {
  const mirrorEl = $(mirrorIdForPane(passivePaneId));
  const sourceId = otherPaneId(passivePaneId);
  const sourceEl = $(sourceId);
  if (!mirrorEl || !sourceEl || paneLineMirrorState.mode !== "lines" || paneLineMirrorState.targetId !== passivePaneId) {
    return;
  }
  const sourceMax = sourceEl.scrollHeight - sourceEl.clientHeight;
  if (sourceMax <= 0) {
    animateElementScroll(sourceEl, 0, { instant: true });
    return;
  }
  const mirrorMax = mirrorEl.scrollHeight - mirrorEl.clientHeight;
  if (mirrorMax <= 0 || mirrorEl.scrollTop <= 1) {
    animateElementScroll(sourceEl, 0, { follow: true });
    return;
  }
  if (mirrorEl.scrollTop >= mirrorMax - 1) {
    animateElementScroll(sourceEl, sourceMax, { follow: true });
    return;
  }

  const scrollFraction = Math.min(1, Math.max(0, mirrorEl.scrollTop / mirrorMax));
  const sampleY = mirrorEl.scrollTop + scrollFraction * mirrorEl.clientHeight;
  const frac = findFractionalVisualLineInContainer(mirrorEl, sampleY);
  const vlines = paneLineMirrorState.vlines;
  const vlA = vlines[frac.idxA];
  const vlB = vlines[frac.idxB] || vlA;
  if (vlA) {
    const entry = ensurePaneMirror(sourceEl);
    const mirrorH = entry.el.scrollHeight;
    const scale = (mirrorH > 0 && sourceEl.scrollHeight > 0) ? (sourceEl.scrollHeight / mirrorH) : 1;
    const interpTop = (vlA.topY + frac.t * (vlB.topY - vlA.topY)) * scale;
    const rowPx = paneLineMirrorState.rowPx || 33;
    const desiredOffset = scrollFraction * Math.max(0, sourceEl.clientHeight - rowPx);
    animateElementScroll(sourceEl, interpTop - desiredOffset, { follow: true });
    return;
  }
  animateElementScroll(sourceEl, Math.round(scrollFraction * sourceMax), { follow: true });
}

// Bidirectional 1:1 visual-line mirror & smooth scroll sync between #legacy_text and #unicode_text
function syncOppositePane(sourceId, mode = "caret", instant = false) {
  if (!sourceId) return;
  if (!isOppositePaneVisible(sourceId)) {
    clearAllPaneLineMirrors(false);
    return;
  }

  const sourceEl = $(sourceId);
  const targetId = otherPaneId(sourceId);
  const targetEl = $(targetId);
  const targetCard = cardForPane(targetId);
  const targetMirrorEl = $(mirrorIdForPane(targetId));
  if (!sourceEl || !targetEl || !targetCard || !targetMirrorEl) return;

  // Source pane is always the live editable <textarea>
  clearPaneLineMirror(sourceId, false);

  const sourceVal = sourceEl.value;
  const targetVal = targetEl.value;
  if (!panesInSync || !sourceVal.trim() || !targetVal.trim()) {
    clearPaneLineMirror(targetId, true);
    return;
  }

  lastMasterPane = sourceId;
  const srcIsLegacy = sourceId === "legacy_text";
  const showingUnicode = targetId === "unicode_text";

  // Reveal target 1:1 mirror before measuring width so clientWidth is exact
  const wasSynced = targetCard.classList.contains("pane-synced");
  targetCard.classList.add("pane-synced");

  const targetCS = window.getComputedStyle(targetEl);
  const basePx = parseFloat(targetCS.fontSize) || (showingUnicode ? 20 : 24);
  const parsedLH = parseFloat(targetCS.lineHeight);
  const rowPx = Number.isFinite(parsedLH) ? Math.round(parsedLH) : Math.round(basePx * (showingUnicode ? 1.5 : 1.45));

  const nextState = renderSyncedLinesInto(
    sourceEl,
    targetMirrorEl,
    targetVal,
    showingUnicode,
    basePx,
    rowPx,
    paneLineMirrorState,
    targetId
  );

  // Exact 1:1 visual-line mode (matches every single line row-for-row across both boxes)
  if (nextState) {
    paneLineMirrorState = nextState;
    const vlines = nextState.vlines;
    const mirrorMax = targetMirrorEl.scrollHeight - targetMirrorEl.clientHeight;
    const isSourceFocused = document.activeElement === sourceEl;
    const effectiveInstant = Boolean(instant || !wasSynced);
    const caretAnim = effectiveInstant ? { instant: true } : { follow: false };

    if (mode === "scroll") {
      if (mirrorMax <= 0) {
        animateElementScroll(targetMirrorEl, 0, { instant: true });
        return;
      }
      const sourceMax = sourceEl.scrollHeight - sourceEl.clientHeight;
      if (sourceMax <= 0 || sourceEl.scrollTop <= 1) {
        animateElementScroll(targetMirrorEl, 0, { follow: true });
        return;
      }
      if (sourceEl.scrollTop >= sourceMax - 1) {
        animateElementScroll(targetMirrorEl, mirrorMax, { follow: true });
        return;
      }
      const scrollFraction = Math.min(1, Math.max(0, sourceEl.scrollTop / sourceMax));
      const sampleY = sourceEl.scrollTop + scrollFraction * sourceEl.clientHeight;
      const fracPos = findFractionalVisualLineAtScrollY(sourceEl, vlines, sampleY);
      scrollLineContainerToFractionalLine(targetMirrorEl, fracPos, scrollFraction);
      return;
    }

    const start = sourceEl.selectionStart ?? sourceVal.length;
    const caret = sourceEl.selectionEnd ?? sourceVal.length;
    if (isSourceFocused) {
      lastSyncedCaret = { field: sourceId, start, end: caret };
    }
    const vIdx = findVisualLineForCaret(vlines, caret, sourceVal.length);
    setSyncedActiveLine(targetMirrorEl, paneLineMirrorState, isSourceFocused ? vIdx : -1);

    if (mirrorMax <= 0) {
      animateElementScroll(targetMirrorEl, 0, { instant: true });
      return;
    }
    if (!isSourceFocused) {
      // Align mirror to match sourceEl's current scroll position directly
      const sourceMax = sourceEl.scrollHeight - sourceEl.clientHeight;
      if (sourceMax <= 0 || sourceEl.scrollTop <= 1) {
        animateElementScroll(targetMirrorEl, 0, caretAnim);
      } else if (sourceEl.scrollTop >= sourceMax - 1) {
        animateElementScroll(targetMirrorEl, mirrorMax, caretAnim);
      } else {
        const frac = Math.min(1, Math.max(0, sourceEl.scrollTop / sourceMax));
        const sampleY = sourceEl.scrollTop + frac * sourceEl.clientHeight;
        const fracPos = findFractionalVisualLineAtScrollY(sourceEl, vlines, sampleY);
        const elA = targetMirrorEl.children[fracPos.idxA];
        const elB = targetMirrorEl.children[fracPos.idxB] || elA;
        if (elA) {
          const interpTop = elA.offsetTop + fracPos.t * (elB.offsetTop - elA.offsetTop);
          const interpH = elA.offsetHeight + fracPos.t * (elB.offsetHeight - elA.offsetHeight);
          animateElementScroll(targetMirrorEl, interpTop - frac * Math.max(0, targetMirrorEl.clientHeight - interpH), caretAnim);
        }
      }
      return;
    }

    if (vIdx <= 0) {
      animateElementScroll(targetMirrorEl, 0, caretAnim);
    } else if (vIdx >= vlines.length - 1 || !sourceVal.slice(caret).trim()) {
      animateElementScroll(targetMirrorEl, mirrorMax, caretAnim);
    } else {
      const entry = ensurePaneMirror(sourceEl);
      const mirrorH = entry.el.scrollHeight;
      const scale = (mirrorH > 0 && sourceEl.scrollHeight > 0) ? (sourceEl.scrollHeight / mirrorH) : 1;
      const srcLineTop = vlines[vIdx].topY * scale;
      const denom = Math.max(1, sourceEl.clientHeight - rowPx);
      const rawRatio = (srcLineTop - sourceEl.scrollTop) / denom;
      const anchorRatio = (rawRatio >= -0.05 && rawRatio <= 1.05)
        ? Math.max(0, Math.min(1, rawRatio))
        : 0.5;
      scrollLineContainerToIndex(targetMirrorEl, vIdx, anchorRatio, caretAnim);
    }
    return;
  }

  // Huge-document fallback (> QV_MAX_VLINE_WORDS words): show native target <textarea> with mirror scroll sync
  clearPaneLineMirror(targetId, true);
  const targetMax = targetEl.scrollHeight - targetEl.clientHeight;
  if (targetMax <= 0) {
    animateElementScroll(targetEl, 0, { instant: true });
    return;
  }

  if (mode === "scroll") {
    const sourceMax = sourceEl.scrollHeight - sourceEl.clientHeight;
    if (sourceMax <= 0 || sourceEl.scrollTop <= 1) {
      animateElementScroll(targetEl, 0, { follow: true });
      return;
    }
    if (sourceEl.scrollTop >= sourceMax - 1) {
      animateElementScroll(targetEl, targetMax, { follow: true });
      return;
    }
    const scrollFraction = Math.min(1, Math.max(0, sourceEl.scrollTop / sourceMax));
    const sampleY = sourceEl.scrollTop + scrollFraction * sourceEl.clientHeight;
    const sourceChar = findSourceCharAtScrollY(sourceEl, sampleY);
    if (sourceChar !== null) {
      const anchor = mapSourceCharToOutputAnchor(sourceVal, targetVal, sourceChar, srcIsLegacy);
      const pos = measureAnchorInTextareaMirror(targetEl, anchor);
      if (pos) {
        const desiredOffset = scrollFraction * Math.max(0, targetEl.clientHeight - pos.height);
        animateElementScroll(targetEl, pos.top - desiredOffset, { follow: true });
        return;
      }
    }
    animateElementScroll(targetEl, Math.round(scrollFraction * targetMax), { follow: true });
    return;
  }

  const start = sourceEl.selectionStart ?? sourceVal.length;
  const caret = sourceEl.selectionEnd ?? sourceVal.length;
  lastSyncedCaret = { field: sourceId, start, end: caret };
  const animOpts = instant ? { instant: true } : { follow: false };
  if (caret <= 0) {
    animateElementScroll(targetEl, 0, animOpts);
    return;
  }
  if (caret >= sourceVal.length || !sourceVal.slice(caret).trim()) {
    animateElementScroll(targetEl, targetMax, animOpts);
    return;
  }
  const anchor = mapSourceCharToOutputAnchor(sourceVal, targetVal, caret, srcIsLegacy);
  const pos = measureAnchorInTextareaMirror(targetEl, anchor);
  if (pos) {
    const viewportRatio = getSourceCaretViewportRatio(sourceEl, caret);
    const desiredOffset = viewportRatio * Math.max(0, targetEl.clientHeight - pos.height);
    animateElementScroll(targetEl, pos.top - desiredOffset, animOpts);
    return;
  }
  const fallbackRatio = sourceVal.length > 0 ? Math.min(1, Math.max(0, caret / sourceVal.length)) : 0;
  animateElementScroll(targetEl, Math.round(fallbackRatio * targetMax), animOpts);
}

function schedulePaneSync(sourceId, mode = "caret", instant = false) {
  if (!sourceId || !isOppositePaneVisible(sourceId)) return;
  if (mode === "scroll" && paneSyncPending && paneSyncPending.mode === "caret" && paneSyncPending.sourceId === sourceId) {
    const recentMaster = paneScrollMaster.id === sourceId && (Date.now() - paneScrollMaster.ts) < 1200;
    if (!recentMaster) return;
  }
  const prevInstant = paneSyncPending && paneSyncPending.mode === "caret" ? paneSyncPending.instant : false;
  paneSyncPending = { sourceId, mode, instant: Boolean(instant || (mode === "caret" && prevInstant)) };

  if (typeof requestAnimationFrame === "function") {
    if (paneSyncRaf !== null) cancelAnimationFrame(paneSyncRaf);
    paneSyncRaf = requestAnimationFrame(() => {
      const job = paneSyncPending;
      paneSyncRaf = null;
      paneSyncPending = null;
      if (job) syncOppositePane(job.sourceId, job.mode, job.instant);
    });
  } else {
    const job = paneSyncPending;
    paneSyncPending = null;
    if (job) syncOppositePane(job.sourceId, job.mode, job.instant);
  }
}

function refreshMainPaneMirror(preferredSourceId, instant = true) {
  const sourceId = preferredSourceId || lastMasterPane || "legacy_text";
  if (isOppositePaneVisible(sourceId)) {
    schedulePaneSync(sourceId, "caret", instant);
  } else {
    clearAllPaneLineMirrors(false);
  }
}

function scrollQuickViewToSourceChar(sourceEl, content, outputVal, sourceChar, viewportAnchorRatio, animOptions) {
  const maxScroll = content.scrollHeight - content.clientHeight;
  if (maxScroll <= 0) {
    animateQuickViewScroll(content, 0, { instant: true });
    return;
  }

  const anchor = mapSourceCharToOutputAnchor(sourceEl.value, outputVal, sourceChar, sourceEl.id === "legacy_text");
  if (anchor.kind === "top") {
    animateQuickViewScroll(content, 0, animOptions);
    return;
  }
  if (anchor.kind === "bottom") {
    animateQuickViewScroll(content, maxScroll, animOptions);
    return;
  }
  if (anchor.kind === "range" && content.firstChild) {
    const rect = measureWordRectInNode(content.firstChild, anchor.start, anchor.end, anchor.preferEnd);
    if (rect) {
      const contentRect = content.getBoundingClientRect();
      const computedLine = parseFloat(window.getComputedStyle(content).lineHeight);
      const linePx = Number.isFinite(computedLine) ? computedLine : (rect.height || 26);
      const wordTopInContent = (rect.top - contentRect.top) + content.scrollTop + (anchor.lineDelta * linePx);
      const wordHeight = rect.height || linePx;
      const desiredOffset = viewportAnchorRatio * Math.max(0, content.clientHeight - wordHeight);
      const targetScroll = Math.round(wordTopInContent - desiredOffset);
      animateQuickViewScroll(content, targetScroll, animOptions);
      return;
    }
  }

  const fallbackRatio = anchor.kind === "ratio"
    ? anchor.ratio
    : (sourceEl.value.length > 0 ? Math.min(1, Math.max(0, sourceChar / sourceEl.value.length)) : 0);
  animateQuickViewScroll(content, Math.round(fallbackRatio * maxScroll), animOptions);
}

function syncQuickViewScroll(mode = "caret", instant = false) {
  const content = $("quickViewContent");
  if (!content || !quickViewOpen || !activeMobileField) return;
  const sourceEl = $(activeMobileField);
  if (!sourceEl) return;

  const showingUnicode = activeMobileField === "legacy_text";
  const outputVal = showingUnicode ? $("unicode_text").value : $("legacy_text").value;
  if (!outputVal) {
    animateQuickViewScroll(content, 0, { instant: true });
    return;
  }

  const maxScroll = content.scrollHeight - content.clientHeight;
  const caretAnim = instant ? { instant: true } : { follow: false };

  // Exact 1:1 visual-line sync when in line mode
  if (qvLineRenderState.mode === "lines" && qvLineRenderState.vlines.length > 0) {
    const vlines = qvLineRenderState.vlines;
    if (mode === "scroll") {
      if (maxScroll <= 0) {
        animateQuickViewScroll(content, 0, { instant: true });
        return;
      }
      const sourceMax = sourceEl.scrollHeight - sourceEl.clientHeight;
      if (sourceMax <= 0 || sourceEl.scrollTop <= 1) {
        animateQuickViewScroll(content, 0, { follow: true });
        return;
      }
      if (sourceEl.scrollTop >= sourceMax - 1) {
        animateQuickViewScroll(content, maxScroll, { follow: true });
        return;
      }
      const scrollFraction = Math.min(1, Math.max(0, sourceEl.scrollTop / sourceMax));
      const sampleY = sourceEl.scrollTop + scrollFraction * sourceEl.clientHeight;
      const fracPos = findFractionalVisualLineAtScrollY(sourceEl, vlines, sampleY);
      scrollLineContainerToFractionalLine(content, fracPos, scrollFraction);
      return;
    }

    const start = sourceEl.selectionStart ?? sourceEl.value.length;
    const caret = sourceEl.selectionEnd ?? sourceEl.value.length;
    lastSyncedCaret = { field: activeMobileField, start, end: caret };
    const vIdx = findVisualLineForCaret(vlines, caret, sourceEl.value.length);
    setSyncedActiveLine(content, qvLineRenderState, vIdx);

    if (maxScroll <= 0) {
      animateQuickViewScroll(content, 0, { instant: true });
      return;
    }
    if (vIdx <= 0) {
      animateQuickViewScroll(content, 0, caretAnim);
    } else if (vIdx >= vlines.length - 1 || !sourceEl.value.slice(caret).trim()) {
      animateQuickViewScroll(content, maxScroll, caretAnim);
    } else {
      scrollLineContainerToIndex(content, vIdx, 0.5, caretAnim);
    }
    return;
  }

  // Large-document fallback (> QV_MAX_VLINE_WORDS words)
  if (maxScroll <= 0) {
    animateQuickViewScroll(content, 0, { instant: true });
    return;
  }

  if (mode === "scroll") {
    const sourceMax = sourceEl.scrollHeight - sourceEl.clientHeight;
    if (sourceMax <= 0 || sourceEl.scrollTop <= 1) {
      animateQuickViewScroll(content, 0, { follow: true });
      return;
    }
    if (sourceEl.scrollTop >= sourceMax - 1) {
      animateQuickViewScroll(content, maxScroll, { follow: true });
      return;
    }
    const scrollFraction = Math.min(1, Math.max(0, sourceEl.scrollTop / sourceMax));
    const sampleY = sourceEl.scrollTop + scrollFraction * sourceEl.clientHeight;
    const sourceChar = findSourceCharAtScrollY(sourceEl, sampleY);
    if (sourceChar !== null) {
      scrollQuickViewToSourceChar(sourceEl, content, outputVal, sourceChar, scrollFraction, { follow: true });
    } else {
      animateQuickViewScroll(content, Math.round(scrollFraction * maxScroll), { follow: true });
    }
    return;
  }

  const start = sourceEl.selectionStart ?? sourceEl.value.length;
  const caret = sourceEl.selectionEnd ?? sourceEl.value.length;
  lastSyncedCaret = { field: activeMobileField, start, end: caret };
  scrollQuickViewToSourceChar(sourceEl, content, outputVal, caret, 0.5, caretAnim);
}

function scheduleQuickViewScroll(mode = "caret", instant = false) {
  if (!quickViewOpen || !activeMobileField) return;
  const recentManualScroll = (Date.now() - lastManualScrollTs) < 1200;
  if (mode === "scroll" && quickViewPendingMode === "caret" && !recentManualScroll) return;
  quickViewPendingMode = mode;
  quickViewPendingInstant = Boolean(instant || (quickViewPendingInstant && mode === "caret"));

  if (typeof requestAnimationFrame === "function") {
    if (quickViewScrollRaf !== null) cancelAnimationFrame(quickViewScrollRaf);
    quickViewScrollRaf = requestAnimationFrame(() => {
      const runMode = quickViewPendingMode || mode;
      const runInstant = quickViewPendingInstant;
      quickViewScrollRaf = null;
      quickViewPendingMode = null;
      quickViewPendingInstant = false;
      syncQuickViewScroll(runMode, runInstant);
    });
  } else {
    quickViewPendingMode = null;
    quickViewPendingInstant = false;
    syncQuickViewScroll(mode, instant);
  }
}

function getVisibleConvertLabel(showingUnicode) {
  const btn = $(showingUnicode ? "toUnicode" : "toLegacy");
  if (btn) {
    const shortSpan = btn.querySelector(".convert-short");
    const fullSpan = btn.querySelector(".convert-full");
    if (shortSpan && window.getComputedStyle(shortSpan).display !== "none") {
      return shortSpan.textContent.trim();
    }
    if (fullSpan && fullSpan.textContent.trim()) {
      return fullSpan.textContent.trim();
    }
  }
  return showingUnicode ? "To Unicode" : "To DevLys";
}

function populatePlainWithLatinSpans(el, text, spans) {
  const cleanSpans = normalizeLatinSpans(spans, text ? text.length : 0);
  if (!cleanSpans.length) {
    el.textContent = text;
    return;
  }
  const frag = document.createDocumentFragment();
  let cursor = 0;
  for (let i = 0; i < cleanSpans.length; i++) {
    const s = cleanSpans[i][0];
    const e = cleanSpans[i][1];
    if (s > cursor) {
      frag.appendChild(document.createTextNode(text.slice(cursor, s)));
    }
    const span = document.createElement("span");
    span.className = "latin-run";
    span.textContent = text.slice(s, e);
    frag.appendChild(span);
    cursor = e;
  }
  if (cursor < text.length) {
    frag.appendChild(document.createTextNode(text.slice(cursor)));
  }
  el.textContent = "";
  el.appendChild(frag);
}

function updateQuickView(shouldSyncScroll = true, instantScroll = false) {
  const drawer = $("quickViewDrawer");
  const content = $("quickViewContent");
  if (!drawer || !content || !quickViewOpen || !activeMobileField) return;
  const sourceEl = $(activeMobileField);
  if (!sourceEl) return;

  const showingUnicode = activeMobileField === "legacy_text";
  const outputVal = showingUnicode ? $("unicode_text").value : $("legacy_text").value;
  syncQuickViewStatus();

  if (outputVal) {
    const canUseSyncedLines = Boolean(panesInSync && sourceEl.value.trim());
    const basePx = getCalibratedQuickViewFontSize(sourceEl, showingUnicode);
    const rowPx = Math.round(basePx * (showingUnicode ? 1.5 : 1.45));
    const qvLatinSpans = showingUnicode ? [] : normalizeLatinSpans(legacyLatinSpans, outputVal.length);
    const qvPlainKey = outputVal + "\u0001" + serializeLatinSpansKey(qvLatinSpans);

    if (canUseSyncedLines) {
      content.classList.remove("empty");
      content.classList.toggle("legacy-font", !showingUnicode);
      content.lang = showingUnicode ? "hi" : "";
      const nextState = renderSyncedLinesInto(
        sourceEl,
        content,
        outputVal,
        showingUnicode,
        basePx,
        rowPx,
        qvLineRenderState,
        "quickViewContent"
      );
      if (nextState) {
        nextState.plainValue = qvPlainKey;
        qvLineRenderState = nextState;
      } else {
        content.classList.remove("qv-line-mode");
        content.style.fontSize = basePx + "px";
        content.style.lineHeight = showingUnicode ? "1.5" : "1.45";
        if (qvLineRenderState.mode !== "plain" || qvLineRenderState.plainValue !== qvPlainKey) {
          populatePlainWithLatinSpans(content, outputVal, qvLatinSpans);
        }
        qvLineRenderState = createLineRenderState();
        qvLineRenderState.mode = "plain";
        qvLineRenderState.field = sourceEl.id;
        qvLineRenderState.plainValue = qvPlainKey;
        qvLineRenderState.basePx = basePx;
        qvLineRenderState.rowPx = rowPx;
      }
      if (shouldSyncScroll) {
        scheduleQuickViewScroll("caret", instantScroll);
      }
    } else {
      // Boxes are out of sync (e.g., Auto: Off): never re-slice or deform existing converted text against new source lines!
      const qvCS = window.getComputedStyle(content);
      const qvPadL = parseFloat(qvCS.paddingLeft) || 12;
      const qvPadR = parseFloat(qvCS.paddingRight) || 12;
      const curInnerW = Math.max(40, content.clientWidth - qvPadL - qvPadR - 2);
      const widthOk = qvLineRenderState.mode !== "lines" || Math.abs(qvLineRenderState.innerW - curInnerW) <= 2;
      const alreadyShowingSameOutput = qvLineRenderState.field === sourceEl.id &&
        qvLineRenderState.plainValue === qvPlainKey &&
        widthOk &&
        (qvLineRenderState.mode === "lines" || qvLineRenderState.mode === "plain");
      if (!alreadyShowingSameOutput) {
        content.classList.remove("empty", "qv-line-mode");
        content.classList.toggle("legacy-font", !showingUnicode);
        content.lang = showingUnicode ? "hi" : "";
        content.style.fontSize = basePx + "px";
        content.style.lineHeight = showingUnicode ? "1.5" : "1.45";
        populatePlainWithLatinSpans(content, outputVal, qvLatinSpans);
        qvLineRenderState = createLineRenderState();
        qvLineRenderState.mode = "plain";
        qvLineRenderState.field = sourceEl.id;
        qvLineRenderState.plainValue = qvPlainKey;
        qvLineRenderState.basePx = basePx;
        qvLineRenderState.rowPx = rowPx;
      }
    }
  } else {
    content.classList.remove("qv-line-mode", "legacy-font");
    content.classList.add("empty");
    content.style.fontSize = "";
    content.style.lineHeight = "";
    content.lang = "";
    if (autoConvertEnabled) {
      const emptyKey = "auto";
      if (qvLineRenderState.mode !== "empty" || qvLineRenderState.key !== emptyKey) {
        content.textContent = "Live converted output will appear here…";
      }
      qvLineRenderState = createLineRenderState();
      qvLineRenderState.mode = "empty";
      qvLineRenderState.key = emptyKey;
    } else {
      const label = getVisibleConvertLabel(showingUnicode);
      const emptyKey = "manual:" + label;
      if (qvLineRenderState.mode !== "empty" || qvLineRenderState.key !== emptyKey) {
        content.textContent = "";
        content.appendChild(document.createTextNode("Tap "));
        const pill = document.createElement("span");
        pill.className = "qv-hint-pill";
        pill.textContent = label;
        content.appendChild(pill);
        content.appendChild(document.createTextNode(" below to preview output…"));
      }
      qvLineRenderState = createLineRenderState();
      qvLineRenderState.mode = "empty";
      qvLineRenderState.key = emptyKey;
    }
  }
}

// Keep the active typing line/cursor visibly inside the textarea when QuickView shrinks it
function ensureSourceCaretVisible(sourceEl) {
  if (!sourceEl) return;
  const maxScroll = sourceEl.scrollHeight - sourceEl.clientHeight;
  if (maxScroll <= 0) {
    if (sourceEl.scrollTop !== 0) {
      applyProgrammaticScrollTop(sourceEl, 0);
    }
    return;
  }

  const val = sourceEl.value;
  const caret = sourceEl.selectionEnd ?? val.length;
  if (caret <= 0) {
    applyProgrammaticScrollTop(sourceEl, 0);
    return;
  }
  if (caret >= val.length || !val.slice(caret).trim()) {
    applyProgrammaticScrollTop(sourceEl, maxScroll);
    return;
  }

  const srcIsLegacy = sourceEl.id === "legacy_text";
  const selfAnchor = mapSourceCharToOutputAnchor(val, val, caret, srcIsLegacy);
  const pos = measureAnchorInTextareaMirror(sourceEl, selfAnchor);
  if (!pos) return;

  const pad = 8;
  const visibleTop = sourceEl.scrollTop + pad;
  const visibleBottom = sourceEl.scrollTop + sourceEl.clientHeight - pad;
  const lineTop = pos.top;
  const lineBottom = pos.top + pos.height;

  if (lineTop < visibleTop || lineBottom > visibleBottom) {
    const targetTop = Math.round(lineTop - Math.max(0, sourceEl.clientHeight - pos.height) * 0.55);
    applyProgrammaticScrollTop(sourceEl, Math.max(0, Math.min(maxScroll, targetTop)));
  }
}

function setQuickViewOpen(open, savePref = false) {
  if (savePref) {
    quickViewPreferred = Boolean(open);
    try { localStorage.setItem(QUICKVIEW_PREF_KEY, quickViewPreferred ? "1" : "0"); } catch (e) {}
  }
  const nextOpen = Boolean(open && activeMobileField);
  const wasOpen = quickViewOpen;
  quickViewOpen = nextOpen;
  if (!quickViewOpen) {
    if (quickViewScrollRaf !== null && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(quickViewScrollRaf);
      quickViewScrollRaf = null;
    }
    quickViewPendingMode = null;
    quickViewPendingInstant = false;
    lastSyncedCaret = { field: null, start: -1, end: -1 };
    clearQuickViewMirror();
  }
  document.body.classList.toggle("quick-view-open", quickViewOpen);
  const drawer = $("quickViewDrawer");
  if (drawer) drawer.setAttribute("aria-hidden", String(!quickViewOpen));
  document.querySelectorAll("[data-quick-view]").forEach(btn => {
    const isActive = quickViewOpen && btn.dataset.quickView === activeMobileField;
    btn.setAttribute("aria-pressed", String(isActive));
  });
  if (quickViewOpen) {
    flushAutoConvert();
    const sourceEl = $(activeMobileField);
    updateQuickView(true, !wasOpen);
    if (sourceEl) {
      if (typeof requestAnimationFrame === "function") {
        requestAnimationFrame(() => {
          if (quickViewOpen && activeMobileField === sourceEl.id) {
            ensureSourceCaretVisible(sourceEl);
          }
        });
      } else {
        ensureSourceCaretVisible(sourceEl);
      }
    }
  }
}

let kbFocusBlurTimer = null;
let maxViewportHeight = 0;
let lastViewportWidth = 0;

function isVirtualKeyboardOpen(vh) {
  return maxViewportHeight > 0 && (maxViewportHeight - vh) > 100;
}

function setMobileFocusMode(fieldId) {
  clearTimeout(kbFocusBlurTimer);
  const editorOpen = $("editorOverlay") && $("editorOverlay").classList.contains("open");
  const isMobile = window.innerWidth < 900;
  const nextField = (!editorOpen && isMobile && (fieldId === "legacy_text" || fieldId === "unicode_text")) ? fieldId : null;
  const fieldChanged = nextField !== activeMobileField;
  activeMobileField = nextField;

  document.body.classList.toggle("kb-focus-legacy", nextField === "legacy_text");
  document.body.classList.toggle("kb-focus-unicode", nextField === "unicode_text");

  if (nextField) {
    clearAllPaneLineMirrors(false);
  } else if (fieldChanged) {
    refreshMainPaneMirror(lastMasterPane, true);
  }

  if (!nextField && quickViewOpen) {
    setQuickViewOpen(false, false);
  } else if (nextField && (quickViewOpen || quickViewPreferred)) {
    if (!quickViewOpen || fieldChanged) {
      setQuickViewOpen(true, false);
    }
  }

  document.body.scrollTop = 0;
  if (window.scrollY !== 0) window.scrollTo(0, 0);
}

function syncWorkspaceScroll() {
  if (window.scrollY !== 0 || window.scrollX !== 0) {
    window.scrollTo(0, 0);
  }
  const editorOpen = $("editorOverlay") && $("editorOverlay").classList.contains("open");
  if (editorOpen || window.innerWidth >= 900) {
    setMobileFocusMode(null);
    return;
  }
  const vh = Math.round(window.visualViewport ? window.visualViewport.height : window.innerHeight);
  const active = document.activeElement;
  const isMainField = Boolean(active && (active.id === "legacy_text" || active.id === "unicode_text"));

  if (isMainField && isVirtualKeyboardOpen(vh)) {
    setMobileFocusMode(active.id);
  } else {
    const wasFocused = document.body.classList.contains("kb-focus-legacy") || document.body.classList.contains("kb-focus-unicode");
    setMobileFocusMode(null);
    if (wasFocused && isMainField && !isVirtualKeyboardOpen(vh)) {
      active.blur();
    }
  }
}

function setAppHeight() {
  const vh = Math.round(window.visualViewport ? window.visualViewport.height : window.innerHeight);
  const vw = Math.round(window.innerWidth);
  const vTop = Math.max(0, Math.round(window.visualViewport ? window.visualViewport.offsetTop : 0));
  if (vw !== lastViewportWidth || vh > maxViewportHeight) {
    maxViewportHeight = vh;
    lastViewportWidth = vw;
  }
  if (vTop !== lastAppliedOffsetTop) {
    lastAppliedOffsetTop = vTop;
    document.documentElement.style.setProperty("--app-offset-top", `${vTop}px`);
  }
  const sizeChanged = vh !== lastAppliedVh || vw !== lastAppliedVw;
  if (sizeChanged) {
    lastAppliedVh = vh;
    lastAppliedVw = vw;
    const avail = Math.max(120, vh - 43);
    const maxQvForTyping = Math.max(62, avail - 128);
    const qvHeight = Math.max(62, Math.min(132, Math.round(avail * 0.34), maxQvForTyping));
    document.documentElement.style.setProperty("--app-height", `${vh}px`);
    document.documentElement.style.setProperty("--qv-height", `${qvHeight}px`);
    calibrateMainPanesTypography(false);
    if (quickViewOpen && activeMobileField) {
      updateQuickView(true, true);
      const activeEl = $(activeMobileField);
      if (activeEl) ensureSourceCaretVisible(activeEl);
    } else {
      refreshMainPaneMirror(lastMasterPane, true);
    }
    if (isEditorFindOpen() && editorFindMatches.length > 0) {
      renderEditorFindHighlights();
    }
  }
  if (window.scrollY !== 0) window.scrollTo(0, 0);
  syncWorkspaceScroll();
}

function classifyTypingInput(inputEvent, isLegacy) {
  const inputType = (inputEvent && inputEvent.inputType) || "";
  const data = inputEvent && typeof inputEvent.data === "string" ? inputEvent.data : "";
  const isDelete = inputType.startsWith("delete");
  const isPasteOrCut = inputType === "insertFromPaste" || inputType === "insertFromDrop" || inputType === "deleteByCut";
  const isLineBreak = inputType === "insertLineBreak" || inputType === "insertParagraph" || /[\r\n]/.test(data);
  const isSpaceOnly = !isDelete && !isPasteOrCut && !isLineBreak && !(inputEvent && inputEvent.isComposing) && Boolean(data) && SPACE_ONLY_RE.test(data);
  const isBulk = isPasteOrCut || (!isSpaceOnly && data.length > 1);
  // In DevLys 010, ASCII punctuation keys (;, ', ", /, [, ,, ., ?, :) are normal Hindi letters—do not split words on them
  const isPunctBreak = !isDelete && !isLegacy && Boolean(data) && UNICODE_WORD_BREAK_RE.test(data);
  const isWordBreak = isBulk || isLineBreak || isPunctBreak;
  return {
    data,
    editKind: isDelete ? "delete" : "insert",
    isDelete,
    isPasteOrCut,
    isLineBreak,
    isSpaceOnly,
    isWordBreak
  };
}

// Bounded MS Word-style Undo / Redo history manager
function createHistoryManager(equalsFn) {
  return {
    stack: [],
    index: -1,
    timer: null,
    pending: false,
    pendingHasContent: false,
    canAbsorbSpace: false,
    lastField: null,
    lastEditKind: null,
    init(state) {
      clearTimeout(this.timer);
      this.timer = null;
      this.pending = false;
      this.pendingHasContent = false;
      this.canAbsorbSpace = false;
      this.lastField = null;
      this.lastEditKind = null;
      this.stack = [state];
      this.index = 0;
    },
    commit(state, options) {
      clearTimeout(this.timer);
      this.timer = null;
      this.pending = false;
      this.pendingHasContent = false;
      const cur = this.stack[this.index];
      if (cur && equalsFn(cur, state)) return false;
      this.stack.length = this.index + 1;
      this.stack.push(state);
      if (this.stack.length > MAX_HISTORY) {
        this.stack.shift();
      }
      this.index = this.stack.length - 1;
      this.canAbsorbSpace = Boolean(options && options.canAbsorbSpace);
      return true;
    },
    replaceCurrent(state) {
      if (this.index >= 0) {
        this.stack[this.index] = state;
      } else {
        this.init(state);
      }
    },
    canUndo() {
      return this.index > 0 || (this.pending && this.pendingHasContent);
    },
    canRedo() {
      return !(this.pending && this.pendingHasContent) && this.index >= 0 && this.index < this.stack.length - 1;
    },
    undo(getCurrentState) {
      if (this.pending) {
        if (this.pendingHasContent && getCurrentState) {
          this.commit(getCurrentState());
        } else {
          clearTimeout(this.timer);
          this.timer = null;
          this.pending = false;
          this.pendingHasContent = false;
        }
      }
      if (this.index <= 0) return null;
      this.index -= 1;
      this.lastEditKind = null;
      this.canAbsorbSpace = false;
      return this.stack[this.index];
    },
    redo() {
      if ((this.pending && this.pendingHasContent) || this.index < 0 || this.index >= this.stack.length - 1) return null;
      clearTimeout(this.timer);
      this.timer = null;
      this.pending = false;
      this.pendingHasContent = false;
      this.index += 1;
      this.lastEditKind = null;
      this.canAbsorbSpace = false;
      return this.stack[this.index];
    },
    recordTyping(getCurrentState, inputEvent, fieldId, onCommit, isLegacy = false, prevSnap = null) {
      const info = classifyTypingInput(inputEvent, isLegacy);
      const nextState = getCurrentState();
      const replacedSelection = prevSnap
        ? (prevSnap.selStart !== prevSnap.selEnd || nextState.value.length !== prevSnap.value.length + info.data.length)
        : false;
      const isPlainSpace = info.isSpaceOnly && !replacedSelection;

      if (isPlainSpace) {
        clearTimeout(this.timer);
        this.timer = null;
        if (this.pending && this.pendingHasContent) {
          this.lastField = fieldId;
          this.commit(nextState, { canAbsorbSpace: this.lastEditKind === "insert" });
          if (onCommit) onCommit();
          return;
        }
        if (
          !this.pending &&
          this.canAbsorbSpace &&
          this.lastField === fieldId &&
          this.index > 0 &&
          this.index === this.stack.length - 1
        ) {
          const cur = this.stack[this.index];
          const expectedVal = cur.value.slice(0, cur.selStart) + info.data + cur.value.slice(cur.selEnd);
          if (
            cur.field === nextState.field &&
            cur.headerKind === nextState.headerKind &&
            nextState.value === expectedVal &&
            nextState.selStart === cur.selStart + info.data.length
          ) {
            this.stack[this.index] = nextState;
            return;
          }
        }
        this.lastField = fieldId;
        this.lastEditKind = "insert";
        this.pending = true;
        this.pendingHasContent = false;
        return;
      }

      if (this.pending && !this.pendingHasContent) {
        if (info.isDelete && this.lastField === fieldId) {
          const cur = this.stack[this.index];
          if (cur && equalsFn(cur, nextState)) {
            clearTimeout(this.timer);
            this.timer = null;
            this.pending = false;
            this.pendingHasContent = false;
            this.lastEditKind = null;
            return;
          }
          if (cur && nextState.value.length > cur.value.length && nextState.value.startsWith(cur.value) && SPACE_ONLY_RE.test(nextState.value.slice(cur.value.length))) {
            return;
          }
        }
        if (this.lastField !== fieldId) {
          this.pending = false;
          this.pendingHasContent = false;
        }
      } else if (this.pending && (this.lastField !== fieldId || this.lastEditKind !== info.editKind)) {
        this.commit(nextState, { canAbsorbSpace: false });
        if (onCommit) onCommit();
      }

      const allowAbsorb = !info.isDelete && !info.isPasteOrCut && !info.isLineBreak;
      this.lastField = fieldId;
      this.lastEditKind = info.editKind;
      this.pending = true;
      this.pendingHasContent = true;
      clearTimeout(this.timer);

      if (info.isWordBreak) {
        this.commit(nextState, { canAbsorbSpace: allowAbsorb });
        if (onCommit) onCommit();
      } else {
        this.timer = setTimeout(() => {
          this.commit(getCurrentState(), { canAbsorbSpace: allowAbsorb });
          if (onCommit) onCommit();
        }, TYPING_PAUSE_MS);
      }
    },
    flush(getCurrentState) {
      if (this.pending && this.pendingHasContent && getCurrentState) {
        this.commit(getCurrentState(), { canAbsorbSpace: false });
      }
      clearTimeout(this.timer);
      this.timer = null;
      this.pending = false;
      this.pendingHasContent = false;
      this.lastEditKind = null;
    }
  };
}

// Typing-only delta Undo / Redo manager for main workspace (never records conversion steps)
const lastKnownFieldState = {
  legacy_text: { value: "", selStart: 0, selEnd: 0 },
  unicode_text: { value: "", selStart: 0, selEnd: 0 }
};

function syncKnownFieldState(fieldId) {
  const el = $(fieldId);
  if (!el || !lastKnownFieldState[fieldId]) return;
  const val = el.value;
  lastKnownFieldState[fieldId] = {
    value: val,
    selStart: el.selectionStart ?? val.length,
    selEnd: el.selectionEnd ?? val.length
  };
}

function syncAllKnownFieldStates() {
  syncKnownFieldState("legacy_text");
  syncKnownFieldState("unicode_text");
}

function createMainDeltaHistory() {
  return {
    stack: [],
    index: -1,
    timer: null,
    pending: null,
    reset() {
      clearTimeout(this.timer);
      this.timer = null;
      this.pending = null;
      this.stack = [];
      this.index = -1;
    },
    commitEntry(entry) {
      clearTimeout(this.timer);
      this.timer = null;
      this.pending = null;
      if (!entry) return false;
      if (entry.kind === "field" && entry.before === entry.after) return false;
      if (entry.kind === "both" && entry.beforeLegacy === entry.afterLegacy && entry.beforeUnicode === entry.afterUnicode) {
        return false;
      }
      this.stack.length = this.index + 1;
      this.stack.push(entry);
      if (this.stack.length > MAX_HISTORY) {
        this.stack.shift();
      }
      this.index = this.stack.length - 1;
      return true;
    },
    flush() {
      clearTimeout(this.timer);
      this.timer = null;
      if (!this.pending) return;
      const p = this.pending;
      this.pending = null;
      if (!p.hasContent) return;
      this.commitEntry({
        kind: "field",
        field: p.field,
        before: p.before,
        after: p.after,
        canAbsorbSpace: Boolean(p.canAbsorbSpace),
        beforeLatinSpans: p.beforeLatinSpans,
        afterLatinSpans: p.afterLatinSpans,
        beforeSelStart: p.beforeSelStart,
        beforeSelEnd: p.beforeSelEnd,
        afterSelStart: p.afterSelStart,
        afterSelEnd: p.afterSelEnd
      });
    },
    canUndo() {
      return this.index >= 0 || Boolean(this.pending && this.pending.hasContent && this.pending.before !== this.pending.after);
    },
    canRedo() {
      return !(this.pending && this.pending.hasContent) && this.index < this.stack.length - 1;
    },
    undo() {
      if (this.pending) {
        this.flush();
      }
      if (this.index < 0) return null;
      const entry = this.stack[this.index];
      this.index -= 1;
      return entry;
    },
    redo() {
      if ((this.pending && this.pending.hasContent) || this.index >= this.stack.length - 1) return null;
      clearTimeout(this.timer);
      this.timer = null;
      this.pending = null;
      this.index += 1;
      return this.stack[this.index];
    },
    recordTyping(fieldId, prevSnap, nextSnap, inputEvent, onCommit) {
      if (!prevSnap || !nextSnap || prevSnap.value === nextSnap.value) return;
      const info = classifyTypingInput(inputEvent, fieldId === "legacy_text");
      const replacedSelection = prevSnap.selStart !== prevSnap.selEnd ||
        nextSnap.value.length !== prevSnap.value.length + info.data.length;
      const isPlainSpace = info.isSpaceOnly && !replacedSelection;

      if (isPlainSpace) {
        clearTimeout(this.timer);
        this.timer = null;
        if (this.pending && this.pending.field === fieldId && this.pending.hasContent) {
          this.pending.after = nextSnap.value;
          this.pending.afterLatinSpans = nextSnap.latinSpans || null;
          this.pending.afterSelStart = nextSnap.selStart;
          this.pending.afterSelEnd = nextSnap.selEnd;
          this.pending.canAbsorbSpace = this.pending.editKind === "insert";
          this.flush();
          if (onCommit) onCommit();
          return;
        }
        if (this.pending && this.pending.field === fieldId && !this.pending.hasContent) {
          this.pending.after = nextSnap.value;
          this.pending.afterLatinSpans = nextSnap.latinSpans || null;
          this.pending.afterSelStart = nextSnap.selStart;
          this.pending.afterSelEnd = nextSnap.selEnd;
          return;
        }
        if (this.pending && this.pending.field !== fieldId) {
          this.flush();
          if (onCommit) onCommit();
        }
        const top = this.index >= 0 && this.index === this.stack.length - 1 ? this.stack[this.index] : null;
        if (
          top &&
          top.kind === "field" &&
          top.canAbsorbSpace &&
          top.field === fieldId &&
          top.after === prevSnap.value &&
          top.afterSelStart === prevSnap.selStart &&
          top.afterSelEnd === prevSnap.selEnd
        ) {
          top.after = nextSnap.value;
          top.afterLatinSpans = nextSnap.latinSpans || null;
          top.afterSelStart = nextSnap.selStart;
          top.afterSelEnd = nextSnap.selEnd;
          return;
        }
        this.pending = {
          field: fieldId,
          editKind: "insert",
          hasContent: false,
          canAbsorbSpace: false,
          before: prevSnap.value,
          after: nextSnap.value,
          beforeLatinSpans: prevSnap.latinSpans || null,
          afterLatinSpans: nextSnap.latinSpans || null,
          beforeSelStart: prevSnap.selStart,
          beforeSelEnd: prevSnap.selEnd,
          afterSelStart: nextSnap.selStart,
          afterSelEnd: nextSnap.selEnd
        };
        return;
      }

      if (this.pending && !this.pending.hasContent) {
        if (this.pending.field === fieldId && info.isDelete) {
          if (nextSnap.value === this.pending.before) {
            clearTimeout(this.timer);
            this.timer = null;
            this.pending = null;
            return;
          }
          if (nextSnap.value.length > this.pending.before.length && nextSnap.value.startsWith(this.pending.before) && SPACE_ONLY_RE.test(nextSnap.value.slice(this.pending.before.length))) {
            this.pending.after = nextSnap.value;
            this.pending.afterLatinSpans = nextSnap.latinSpans || null;
            this.pending.afterSelStart = nextSnap.selStart;
            this.pending.afterSelEnd = nextSnap.selEnd;
            return;
          }
          this.pending.editKind = "delete";
          this.pending.hasContent = true;
          this.pending.canAbsorbSpace = false;
          this.pending.after = nextSnap.value;
          this.pending.afterLatinSpans = nextSnap.latinSpans || null;
          this.pending.afterSelStart = nextSnap.selStart;
          this.pending.afterSelEnd = nextSnap.selEnd;
        } else if (this.pending.field !== fieldId) {
          this.pending = null;
        }
      } else if (this.pending && (this.pending.field !== fieldId || this.pending.editKind !== info.editKind)) {
        this.flush();
        if (onCommit) onCommit();
      }

      const allowAbsorb = !info.isDelete && !info.isPasteOrCut && !info.isLineBreak;
      if (!this.pending) {
        this.pending = {
          field: fieldId,
          editKind: info.editKind,
          hasContent: true,
          canAbsorbSpace: allowAbsorb,
          before: prevSnap.value,
          after: nextSnap.value,
          beforeLatinSpans: prevSnap.latinSpans || null,
          afterLatinSpans: nextSnap.latinSpans || null,
          beforeSelStart: prevSnap.selStart,
          beforeSelEnd: prevSnap.selEnd,
          afterSelStart: nextSnap.selStart,
          afterSelEnd: nextSnap.selEnd
        };
      } else {
        this.pending.hasContent = true;
        this.pending.canAbsorbSpace = allowAbsorb;
        this.pending.after = nextSnap.value;
        this.pending.afterLatinSpans = nextSnap.latinSpans || null;
        this.pending.afterSelStart = nextSnap.selStart;
        this.pending.afterSelEnd = nextSnap.selEnd;
      }

      clearTimeout(this.timer);
      if (info.isWordBreak) {
        this.flush();
        if (onCommit) onCommit();
      } else {
        this.timer = setTimeout(() => {
          this.flush();
          if (onCommit) onCommit();
        }, TYPING_PAUSE_MS);
      }
    }
  };
}

const mainHistory = createMainDeltaHistory();
const editorHistory = createHistoryManager(
  (a, b) => a.field === b.field &&
    a.value === b.value &&
    a.headerKind === b.headerKind &&
    serializeLatinSpansKey(a.latinSpans) === serializeLatinSpansKey(b.latinSpans)
);

function captureEditorState() {
  const fullEditor = $("fullEditor");
  return {
    field: activeField,
    headerKind: editorHeaderKind,
    value: fullEditor.value,
    latinSpans: activeField === "legacy_text" ? normalizeLatinSpans(editorLatinSpans, fullEditor.value.length) : [],
    selStart: fullEditor.selectionStart ?? fullEditor.value.length,
    selEnd: fullEditor.selectionEnd ?? fullEditor.value.length
  };
}

function updateUndoButtons() {
  $("undo").disabled = !mainHistory.canUndo();
  $("redo").disabled = !mainHistory.canRedo();
  $("editorUndo").disabled = !editorHistory.canUndo();
  $("editorRedo").disabled = !editorHistory.canRedo();
}

function commitFieldEdit(fieldId, beforeSnap, afterSnap) {
  mainHistory.commitEntry({
    kind: "field",
    field: fieldId,
    before: beforeSnap.value,
    after: afterSnap.value,
    beforeLatinSpans: beforeSnap.latinSpans || null,
    afterLatinSpans: afterSnap.latinSpans || null,
    beforeSelStart: beforeSnap.selStart,
    beforeSelEnd: beforeSnap.selEnd,
    afterSelStart: afterSnap.selStart,
    afterSelEnd: afterSnap.selEnd
  });
  updateUndoButtons();
}

function commitBothEdit(beforeLegacy, beforeUnicode, afterLegacy, afterUnicode, activeId, beforeLatinSpans, afterLatinSpans) {
  const el = activeId ? $(activeId) : null;
  mainHistory.commitEntry({
    kind: "both",
    beforeLegacy,
    beforeUnicode,
    afterLegacy,
    afterUnicode,
    beforeLatinSpans: Array.isArray(beforeLatinSpans) ? normalizeLatinSpans(beforeLatinSpans, beforeLegacy.length) : null,
    afterLatinSpans: Array.isArray(afterLatinSpans) ? normalizeLatinSpans(afterLatinSpans, afterLegacy.length) : null,
    activeId: activeId || null,
    beforeSelStart: el ? (el.selectionStart ?? el.value.length) : null,
    beforeSelEnd: el ? (el.selectionEnd ?? el.value.length) : null,
    afterSelStart: 0,
    afterSelEnd: 0
  });
  updateUndoButtons();
}

function commitEditorSnapshot() {
  editorHistory.commit(captureEditorState());
  updateUndoButtons();
}

function shouldRestoreFocusOnUndo(isEditor, fromKeyboard = false) {
  if (fromKeyboard || window.innerWidth >= 900) return true;
  const vh = Math.round(window.visualViewport ? window.visualViewport.height : window.innerHeight);
  if (!isVirtualKeyboardOpen(vh)) return false;
  if (isEditor) {
    return document.activeElement === $("fullEditor") ||
      ((Date.now() - keepFocusTap.ts) < 800 && keepFocusTap.field === "fullEditor");
  }
  const active = document.activeElement;
  const mainFocused = Boolean(active && (active.id === "legacy_text" || active.id === "unicode_text"));
  const recentMainTap = (Date.now() - keepFocusTap.ts) < 800 &&
    (keepFocusTap.field === "legacy_text" || keepFocusTap.field === "unicode_text");
  return mainFocused || Boolean(activeMobileField) || recentMainTap;
}

function applyMainDelta(entry, direction, message, fromKeyboard = false) {
  if (!entry) return;
  const isUndo = direction === "undo";
  const shouldFocus = shouldRestoreFocusOnUndo(false, fromKeyboard);
  cancelPendingConversions();
  lastMismatchToast = { field: null, value: "" };
  isProgrammaticEdit = true;
  let focusId = null;
  try {
    if (entry.kind === "both") {
      const nextLegacy = isUndo ? entry.beforeLegacy : entry.afterLegacy;
      const nextUnicode = isUndo ? entry.beforeUnicode : entry.afterUnicode;
      $("legacy_text").value = nextLegacy;
      $("unicode_text").value = nextUnicode;
      const savedBothSpans = isUndo ? entry.beforeLatinSpans : entry.afterLatinSpans;
      if (!nextLegacy) {
        legacyLatinSpans = [];
      } else if (Array.isArray(savedBothSpans)) {
        legacyLatinSpans = normalizeLatinSpans(savedBothSpans, nextLegacy.length);
      } else if (nextUnicode) {
        const rebuilt = convertUnicodeToDevlysWithSpans(nextUnicode);
        legacyLatinSpans = rebuilt.text === nextLegacy ? rebuilt.spans : [];
      } else {
        legacyLatinSpans = [];
      }
      focusId = entry.activeId;
      if (shouldFocus && focusId && $(focusId)) {
        const el = $(focusId);
        const s = isUndo ? entry.beforeSelStart : entry.afterSelStart;
        const e = isUndo ? entry.beforeSelEnd : entry.afterSelEnd;
        try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); }
        if (typeof s === "number" && typeof e === "number") {
          const maxLen = el.value.length;
          el.setSelectionRange(Math.min(s, maxLen), Math.min(e, maxLen));
        }
      }
      panesInSync = inferPanesInSync();
      unsyncedSourceField = null;
      if (!panesInSync || (!$("legacy_text").value && !$("unicode_text").value)) {
        clearAllPaneLineMirrors(true);
      }
    } else {
      const fieldId = entry.field;
      const el = $(fieldId);
      focusId = fieldId;
      if (el) {
        const prevVal = el.value;
        const nextVal = isUndo ? entry.before : entry.after;
        const s = isUndo ? entry.beforeSelStart : entry.afterSelStart;
        const e = isUndo ? entry.beforeSelEnd : entry.afterSelEnd;
        el.value = nextVal;
        if (fieldId === "legacy_text") {
          const savedSpans = isUndo ? entry.beforeLatinSpans : entry.afterLatinSpans;
          legacyLatinSpans = Array.isArray(savedSpans)
            ? normalizeLatinSpans(savedSpans, nextVal.length)
            : shiftLatinSpansForEdit(legacyLatinSpans, prevVal, nextVal, null, null);
        }
        if (shouldFocus) {
          try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); }
          if (typeof s === "number" && typeof e === "number") {
            const maxLen = nextVal.length;
            el.setSelectionRange(Math.min(s, maxLen), Math.min(e, maxLen));
          }
        }
      }
      // Keep opposite pane / QuickView synced when Auto: On; leave converted text untouched when Auto: Off
      if (autoConvertEnabled) {
        if (fieldId === "legacy_text") {
          runDevlysToUnicodePane();
        } else {
          runUnicodeToDevlysPane();
        }
        panesInSync = true;
        unsyncedSourceField = null;
      } else {
        panesInSync = inferPanesInSync();
        unsyncedSourceField = panesInSync ? null : fieldId;
      }
      if (!panesInSync || (!$("legacy_text").value && !$("unicode_text").value)) {
        clearAllPaneLineMirrors(true);
      }
    }
    syncAllKnownFieldStates();
    updateCount();
    saveDraft();
    refreshMainPaneMirror(focusId || lastMasterPane, false);
    if (quickViewOpen && activeMobileField && $(activeMobileField)) {
      ensureSourceCaretVisible($(activeMobileField));
    }
  } finally {
    isProgrammaticEdit = false;
  }
  updateUndoButtons();
  flash(message);
}

function performUndo(fromKeyboard = false) {
  if (!mainHistory.canUndo()) return;
  draftNeedsFreshStart = false;
  const entry = mainHistory.undo();
  if (!entry) return;
  const remaining = mainHistory.index + 1;
  applyMainDelta(entry, "undo", remaining > 0 ? `Undone (${remaining} left)` : "Undone (start)", fromKeyboard);
}

function performRedo(fromKeyboard = false) {
  if (!mainHistory.canRedo()) return;
  const entry = mainHistory.redo();
  if (!entry) return;
  const ahead = mainHistory.stack.length - 1 - mainHistory.index;
  applyMainDelta(entry, "redo", ahead > 0 ? `Redone (${ahead} left)` : "Redone", fromKeyboard);
}

function applyEditorFontSize(sizeKey, save = true) {
  if (sizeKey && EDITOR_FONT_SIZES[sizeKey]) {
    currentEditorSize = sizeKey;
    if (save) {
      try { localStorage.setItem(EDITOR_SIZE_KEY, currentEditorSize); } catch (e) {}
    }
  }
  const preset = EDITOR_FONT_SIZES[currentEditorSize] || EDITOR_FONT_SIZES.M;
  const isLegacy = activeField === "legacy_text";
  const fullEditor = $("fullEditor");
  fullEditor.style.fontSize = (isLegacy ? preset.legacy : preset.unicode) + "px";
  fullEditor.style.lineHeight = isLegacy ? "1.5" : "1.65";
  document.querySelectorAll("[data-size]").forEach(btn =>
    btn.classList.toggle("active", btn.dataset.size === currentEditorSize)
  );
  if (isEditorFindOpen() && editorFindMatches.length > 0) {
    renderEditorFindHighlights();
  }
}

function setEditorConvertLabel(isLegacy) {
  const btn = $("editorConvert");
  if (!btn) return;
  const full = isLegacy ? "Convert to Unicode" : "Convert to DevLys";
  const shortLabel = isLegacy ? "To Unicode" : "To DevLys";
  btn.setAttribute("aria-label", full);
  const fullSpan = btn.querySelector(".convert-full");
  const shortSpan = btn.querySelector(".convert-short");
  if (fullSpan && shortSpan) {
    fullSpan.textContent = full;
    shortSpan.textContent = shortLabel;
  } else {
    btn.textContent = full;
  }
}

function applyEditorFieldUI(fieldId, kind = "editor") {
  activeField = fieldId;
  if (activeField !== "legacy_text") editorLatinSpans = [];
  editorHeaderKind = kind;
  editorAutoSwitched = kind === "detected";
  const isLegacy = activeField === "legacy_text";
  const fullEditor = $("fullEditor");
  if (fullEditor) {
    fullEditor.classList.toggle("legacy-font", isLegacy);
    fullEditor.lang = isLegacy ? "" : "hi";
    fullEditor.placeholder = isLegacy
      ? "nsoY;kl 010 Q+‚UV ;gk¡ Hkjsa"
      : "यूनिकोड / मंगल फ़ॉन्ट यहाँ भरें";
  }
  applyEditorFontSize(null, false);
  const titleEl = $("editorTitle");
  const badgeEl = $("editorDetectBadge");
  if (titleEl) {
    if (kind === "result") {
      titleEl.textContent = isLegacy ? "DevLys 010 Result" : "Unicode / Mangal Result";
    } else if (kind === "detected") {
      titleEl.textContent = isLegacy ? "DevLys 010" : "Unicode / Mangal";
    } else {
      titleEl.textContent = isLegacy ? "DevLys 010 Editor" : "Unicode / Mangal Editor";
    }
  }
  if (badgeEl) {
    const showBadge = kind === "detected";
    badgeEl.hidden = !showBadge;
    if (showBadge) {
      badgeEl.title = isLegacy ? "Auto-detected DevLys 010" : "Auto-detected Unicode";
      badgeEl.setAttribute("aria-label", badgeEl.title);
    }
  }
  setEditorConvertLabel(isLegacy);
  if (isEditorFindOpen()) {
    syncAllFindInputStyles();
  }
}

function syncKnownEditorState() {
  const el = $("fullEditor");
  if (!el) return;
  const val = el.value;
  lastKnownEditorState = {
    value: val,
    selStart: el.selectionStart ?? val.length,
    selEnd: el.selectionEnd ?? val.length
  };
}

function extractEditDiff(prevVal, nextVal, prevSelStart, prevSelEnd) {
  const prevLen = prevVal.length;
  const nextLen = nextVal.length;

  if (
    typeof prevSelStart === "number" &&
    typeof prevSelEnd === "number" &&
    prevSelStart >= 0 &&
    prevSelEnd >= prevSelStart &&
    prevSelEnd <= prevLen
  ) {
    const p = prevVal.slice(0, prevSelStart);
    const s = prevVal.slice(prevSelEnd);
    if (nextLen >= p.length + s.length && nextVal.startsWith(p) && nextVal.endsWith(s)) {
      return {
        prefix: p,
        inserted: nextVal.slice(p.length, nextLen - s.length),
        suffix: s
      };
    }
  }

  let start = 0;
  const minLen = Math.min(prevLen, nextLen);
  while (start < minLen && prevVal.charCodeAt(start) === nextVal.charCodeAt(start)) {
    start++;
  }
  let prevEnd = prevLen;
  let nextEnd = nextLen;
  while (prevEnd > start && nextEnd > start && prevVal.charCodeAt(prevEnd - 1) === nextVal.charCodeAt(nextEnd - 1)) {
    prevEnd--;
    nextEnd--;
  }
  return {
    prefix: nextVal.slice(0, start),
    inserted: nextVal.slice(start, nextEnd),
    suffix: nextVal.slice(nextEnd)
  };
}

// Convert only non-Devanagari DevLys chunks to Unicode while keeping Devanagari Unicode runs verbatim
function convertDevlysSegmentsToUnicode(text, spans) {
  if (!text || typeof devlysToUnicode !== "function") return text || "";
  const cleanSpans = normalizeLatinSpans(spans, text.length);
  if (cleanSpans.length) {
    const outParts = [];
    let cursor = 0;
    for (let i = 0; i < cleanSpans.length; i++) {
      const s = cleanSpans[i][0];
      const e = cleanSpans[i][1];
      if (s > cursor) {
        outParts.push(convertDevlysSegmentsToUnicode(text.slice(cursor, s)));
      }
      outParts.push(text.slice(s, e));
      cursor = e;
    }
    if (cursor < text.length) {
      outParts.push(convertDevlysSegmentsToUnicode(text.slice(cursor)));
    }
    return outParts.join("");
  }
  if (!HAS_DEVANAGARI_RE.test(text)) {
    return devlysToUnicode(text);
  }
  const parts = text.split(DEVA_MIXED_RUN_RE);
  let out = "";
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;
    if (i % 2 === 1) {
      out += part;
    } else if (part.trim()) {
      out += devlysToUnicode(part);
    } else {
      out += part;
    }
  }
  return out;
}

// Handle script detection & seamless DevLys->Unicode upgrade on editor edits without corrupting pre-existing text
function handleEditorScriptSync(prevSnap, announceSwitch = false) {
  if (!activeField || !$("editorOverlay").classList.contains("open")) return false;
  const fullEditor = $("fullEditor");
  const curVal = fullEditor.value;

  if (!curVal.trim()) {
    if (editorAutoSwitched && editorSnapshotBeforeOpen && editorSnapshotBeforeOpen.field) {
      applyEditorFieldUI(editorSnapshotBeforeOpen.field, "editor");
      editorCount();
      return true;
    }
    return false;
  }

  const prevVal = prevSnap ? prevSnap.value : "";
  const diff = extractEditDiff(
    prevVal,
    curVal,
    prevSnap ? prevSnap.selStart : null,
    prevSnap ? prevSnap.selEnd : null
  );
  const inserted = diff.inserted;

  // Case 1: DevLys editor received Unicode Devanagari -> upgrade pre-existing DevLys cleanly so zero gibberish occurs
  if (activeField === "legacy_text" && inserted && HAS_DEVANAGARI_RE.test(inserted)) {
    const hasExistingText = Boolean(diff.prefix.trim() || diff.suffix.trim());
    const origField = editorSnapshotBeforeOpen ? editorSnapshotBeforeOpen.field : null;
    const nextKind = origField === "unicode_text" ? "editor" : "detected";

    if (hasExistingText && typeof devlysToUnicode === "function") {
      const prefixSpans = [];
      const suffixSpans = [];
      if (editorLatinSpans.length) {
        const prefixLen = diff.prefix.length;
        const suffixStart = prefixLen + inserted.length;
        for (let i = 0; i < editorLatinSpans.length; i++) {
          const s = editorLatinSpans[i][0];
          const e = editorLatinSpans[i][1];
          if (e <= prefixLen) {
            prefixSpans.push([s, e]);
          } else if (s >= suffixStart) {
            suffixSpans.push([s - suffixStart, e - suffixStart]);
          }
        }
      }
      const convPrefix = convertDevlysSegmentsToUnicode(diff.prefix, prefixSpans);
      const convSuffix = convertDevlysSegmentsToUnicode(diff.suffix, suffixSpans);
      const nextVal = convPrefix + inserted + convSuffix;
      const nextCaret = convPrefix.length + inserted.length;
      const savedScroll = fullEditor.scrollTop;

      isProgrammaticEdit = true;
      try {
        fullEditor.value = nextVal;
        applyEditorFieldUI("unicode_text", nextKind);
        fullEditor.scrollTop = savedScroll;
        try { fullEditor.setSelectionRange(nextCaret, nextCaret); } catch (e) {}
      } finally {
        isProgrammaticEdit = false;
      }
      editorCount();
      flash("Converted existing DevLys to Unicode");
      return true;
    }

    applyEditorFieldUI("unicode_text", nextKind);
    editorCount();
    if (announceSwitch) {
      flash("Detected Unicode — switched to Unicode editor");
    }
    return true;
  }

  // Case 2: Unicode editor received unmistakable DevLys
  if (activeField === "unicode_text" && inserted) {
    const hasExistingUnicode = HAS_DEVANAGARI_RE.test(diff.prefix) || HAS_DEVANAGARI_RE.test(diff.suffix);
    if (hasExistingUnicode) {
      // Keep existing Unicode document clean by converting only the pasted/typed DevLys chunk to Unicode
      if (detectPastedScript(inserted) === "legacy" && typeof devlysToUnicode === "function") {
        const convInserted = devlysToUnicode(inserted);
        const nextVal = diff.prefix + convInserted + diff.suffix;
        const nextCaret = diff.prefix.length + convInserted.length;
        const savedScroll = fullEditor.scrollTop;

        isProgrammaticEdit = true;
        try {
          fullEditor.value = nextVal;
          fullEditor.scrollTop = savedScroll;
          try { fullEditor.setSelectionRange(nextCaret, nextCaret); } catch (e) {}
        } finally {
          isProgrammaticEdit = false;
        }
        editorCount();
        flash("Detected DevLys — converted pasted text to Unicode");
        return true;
      }
      return false;
    }

    if (detectPastedScript(curVal) === "legacy") {
      const origField = editorSnapshotBeforeOpen ? editorSnapshotBeforeOpen.field : null;
      const nextKind = origField === "legacy_text" ? "editor" : "detected";
      applyEditorFieldUI("legacy_text", nextKind);
      editorCount();
      if (announceSwitch) {
        flash("Detected DevLys 010 — switched to DevLys 010 editor");
      }
      return true;
    }
  }

  return false;
}

// Initial script check when opening the fullscreen editor on existing content
function flushPendingEditorCompositionUpgrade() {
  const fullEditor = $("fullEditor");
  if (!fullEditor || activeField !== "legacy_text") return false;
  const hasDeva = HAS_DEVANAGARI_RE.test(fullEditor.value);
  if (!preComposeEditorState && !hasDeva) return false;
  const baseSnap = preComposeEditorState || { ...lastKnownEditorState };
  preComposeEditorState = null;
  let changed = false;
  if (editorLatinSpans.length && baseSnap.value !== fullEditor.value) {
    editorLatinSpans = shiftLatinSpansForEdit(
      editorLatinSpans,
      baseSnap.value,
      fullEditor.value,
      baseSnap.selStart,
      baseSnap.selEnd
    );
    changed = true;
  }
  if (hasDeva && handleEditorScriptSync(baseSnap, false)) {
    changed = true;
  }
  if (activeField !== "legacy_text") editorLatinSpans = [];
  syncKnownEditorState();
  return changed || baseSnap.value !== fullEditor.value;
}

function syncEditorScriptOnOpen() {
  if (!activeField || !$("editorOverlay").classList.contains("open")) return false;
  const fullEditor = $("fullEditor");
  const val = fullEditor.value;
  if (!val.trim()) return false;

  if (activeField === "legacy_text" && HAS_DEVANAGARI_RE.test(val)) {
    if (detectPastedScript(val) !== "unicode" && typeof devlysToUnicode === "function") {
      isProgrammaticEdit = true;
      try {
        fullEditor.value = convertDevlysSegmentsToUnicode(val, editorLatinSpans);
      } finally {
        isProgrammaticEdit = false;
      }
    }
    editorLatinSpans = [];
    applyEditorFieldUI("unicode_text", "detected");
    editorCount();
    return true;
  }

  const detected = detectPastedScript(val);
  const expectedField = detected === "unicode"
    ? "unicode_text"
    : (detected === "legacy" ? "legacy_text" : null);

  if (expectedField && expectedField !== activeField) {
    if (expectedField !== "legacy_text") editorLatinSpans = [];
    applyEditorFieldUI(expectedField, "detected");
    editorCount();
    return true;
  }
  return false;
}

function applyEditorSnapshot(snap, message, fromKeyboard = false) {
  if (!snap) return;
  const shouldFocus = shouldRestoreFocusOnUndo(true, fromKeyboard);
  preComposeEditorState = null;
  isProgrammaticEdit = true;
  try {
    const fullEditor = $("fullEditor");
    fullEditor.value = snap.value;
    editorLatinSpans = snap.field === "legacy_text" ? normalizeLatinSpans(snap.latinSpans, snap.value.length) : [];
    applyEditorFieldUI(snap.field, snap.headerKind || "editor");
    if (shouldFocus) {
      try { fullEditor.focus({ preventScroll: true }); } catch (err) { fullEditor.focus(); }
      if (typeof snap.selStart === "number" && typeof snap.selEnd === "number") {
        const maxLen = fullEditor.value.length;
        fullEditor.setSelectionRange(Math.min(snap.selStart, maxLen), Math.min(snap.selEnd, maxLen));
      }
    }
    syncKnownEditorState();
    editorCount();
    if (isEditorFindOpen()) {
      syncAllFindInputStyles();
      updateEditorFindMatches(false);
    }
  } finally {
    isProgrammaticEdit = false;
  }
  updateUndoButtons();
  flash(message);
}

function performEditorUndo(fromKeyboard = false) {
  if (flushPendingEditorCompositionUpgrade()) {
    editorHistory.commit(captureEditorState());
  }
  const snap = editorHistory.undo(() => captureEditorState());
  if (!snap) return;
  applyEditorSnapshot(snap, editorHistory.index > 0 ? `Undone (${editorHistory.index} left)` : "Undone (start)", fromKeyboard);
}

function performEditorRedo(fromKeyboard = false) {
  const snap = editorHistory.redo();
  if (!snap) return;
  const ahead = editorHistory.stack.length - 1 - editorHistory.index;
  applyEditorSnapshot(snap, ahead > 0 ? `Redone (${ahead} left)` : "Redone", fromKeyboard);
}

// Auto-convert helpers (card Clear buttons appear only when Auto: Off; Copy becomes Primary CTA when Auto: On)
function syncIndividualClearButtons() {
  ["legacy_text", "unicode_text"].forEach(id => {
    const btn = document.querySelector(`[data-clear="${id}"]`);
    if (!btn) return;
    btn.textContent = "Clear";
    btn.title = "Clear this box";
  });
  syncActionButtonStates();
}

function applyAutoConvert(enabled, save = true) {
  const wasPendingSource = autoConvertTimer ? autoConvertPendingSource : null;
  autoConvertEnabled = Boolean(enabled);
  document.documentElement.dataset.auto = autoConvertEnabled ? "on" : "off";
  const btn = $("autoConvert");
  btn.setAttribute("aria-pressed", String(autoConvertEnabled));
  btn.textContent = autoConvertEnabled ? "Auto: On" : "Auto: Off";
  if (!autoConvertEnabled) {
    cancelPendingConversions();
    if (wasPendingSource) {
      markPanesUnsynced(wasPendingSource);
    }
  } else if (!panesInSync) {
    let syncSource = (unsyncedSourceField && $(unsyncedSourceField) && $(unsyncedSourceField).value)
      ? unsyncedSourceField
      : null;
    if (!syncSource) {
      const otherId = unsyncedSourceField ? otherPaneId(unsyncedSourceField) : lastMasterPane;
      if (otherId && $(otherId) && $(otherId).value) {
        syncSource = otherId;
      } else if ($("unicode_text") && $("unicode_text").value) {
        syncSource = "unicode_text";
      } else if ($("legacy_text") && $("legacy_text").value) {
        syncSource = "legacy_text";
      }
    }
    if (syncSource) {
      runAutoConvertNow(syncSource, false);
    } else {
      panesInSync = true;
      unsyncedSourceField = null;
    }
  }
  syncIndividualClearButtons();
  updateQuickView();
  if (save) {
    try { localStorage.setItem(AUTOCONVERT_KEY, autoConvertEnabled ? "1" : "0"); } catch (e) {}
  }
}

function fixAndConvertMainBox(wrongId, rightId) {
  const wrongEl = $(wrongId);
  const rightEl = $(rightId);
  if (!wrongEl || !rightEl) return;
  const sourceVal = wrongEl.value;
  if (!sourceVal.trim()) return;

  draftNeedsFreshStart = false;
  cancelPendingConversions();
  mainHistory.flush();
  const beforeLegacy = $("legacy_text").value;
  const beforeUnicode = $("unicode_text").value;
  const beforeLatinSpans = normalizeLatinSpans(legacyLatinSpans, beforeLegacy.length);

  let cleanSourceVal = sourceVal;
  if (wrongId === "legacy_text" && HAS_DEVANAGARI_RE.test(sourceVal) && detectPastedScript(sourceVal) !== "unicode") {
    cleanSourceVal = convertDevlysSegmentsToUnicode(sourceVal, legacyLatinSpans);
  }

  isProgrammaticEdit = true;
  try {
    rightEl.value = cleanSourceVal;
    if (rightId === "unicode_text") {
      runUnicodeToDevlysPane();
    } else {
      legacyLatinSpans = [];
      runDevlysToUnicodePane();
    }
    panesInSync = true;
    unsyncedSourceField = null;
    lastMasterPane = rightId;
    lastMismatchToast = { field: null, value: "" };
    syncAllKnownFieldStates();
    updateCount({ instantScroll: true });
    saveDraft();
  } finally {
    isProgrammaticEdit = false;
  }

  commitBothEdit(beforeLegacy, beforeUnicode, $("legacy_text").value, $("unicode_text").value, rightId, beforeLatinSpans, legacyLatinSpans);

  if (document.body.classList.contains("kb-focus-legacy") || document.body.classList.contains("kb-focus-unicode")) {
    setMobileFocusMode(rightId);
  }
  if (activeMobileField === rightId) {
    keepFocusTap = { field: rightId, ts: Date.now() };
  }
  try {
    rightEl.focus();
    rightEl.setSelectionRange(cleanSourceVal.length, cleanSourceVal.length);
  } catch (e) {}

  if (isOppositePaneVisible(rightId)) {
    refreshMainPaneMirror(rightId, false);
  } else if (quickViewOpen) {
    updateQuickView(true, true);
    ensureSourceCaretVisible(rightEl);
  }

  const outLabel = wrongId === "legacy_text" ? "DevLys 010" : "Unicode";
  flash(`Fixed & converted to ${outLabel}`, {
    actionLabel: "Copy",
    onAction: () => {
      const outBtn = document.querySelector(`[data-copy="${wrongId}"]`);
      const val = $(wrongId).value;
      const richHtml = wrongId === "legacy_text" ? buildRichHtmlForDevlys(val, legacyLatinSpans) : null;
      copyValue(val, outBtn, { label: `Copied ${outLabel}`, richHtml, clearTarget: "main" });
    },
    duration: 4200
  });
}

function checkMainBoxScriptMismatch(sourceId) {
  if (!sourceId || !isUnlocked()) return;
  if ($("editorOverlay") && $("editorOverlay").classList.contains("open")) return;
  const el = $(sourceId);
  if (!el) return;
  const val = el.value;
  if (!val.trim()) {
    if (lastMismatchToast.field === sourceId) {
      lastMismatchToast = { field: null, value: "" };
    }
    return;
  }
  const detected = detectPastedScript(val);
  // Any Unicode Devanagari inside DevLys box is always a mismatch (DevLys 010 never uses U+0900..U+097F)
  const isMismatch = (sourceId === "legacy_text" && HAS_DEVANAGARI_RE.test(val)) ||
    (sourceId === "unicode_text" && detected === "legacy");
  if (!isMismatch) {
    if (lastMismatchToast.field === sourceId) {
      lastMismatchToast = { field: null, value: "" };
    }
    return;
  }
  if (lastMismatchToast.field === sourceId && lastMismatchToast.value === val) {
    return;
  }
  lastMismatchToast = { field: sourceId, value: val };
  const rightId = otherPaneId(sourceId);
  const msg = sourceId === "legacy_text"
    ? "Unicode typed in DevLys box"
    : "DevLys typed in Unicode box";
  flash(msg, {
    actionLabel: "Fix & Convert",
    onAction: () => {
      hideToast();
      fixAndConvertMainBox(sourceId, rightId);
    },
    duration: 5500
  });
}

function scheduleMainMismatchCheck(sourceId) {
  clearTimeout(mismatchCheckTimer);
  mismatchCheckTimer = null;
  if (!sourceId) return;
  mismatchCheckTimer = setTimeout(() => {
    mismatchCheckTimer = null;
    checkMainBoxScriptMismatch(sourceId);
  }, QUICKVIEW_PAUSE_MS);
}

function runAutoConvertNow(sourceId, checkMismatch = false) {
  if (!sourceId || !autoConvertEnabled || isAutoConverting) return;
  clearTimeout(autoConvertTimer);
  autoConvertTimer = null;
  autoConvertPendingSource = null;
  setQuickViewPending(false);
  setPanePending(null, false);
  isAutoConverting = true;
  try {
    if (sourceId === "legacy_text") {
      runDevlysToUnicodePane();
    } else {
      runUnicodeToDevlysPane();
    }
    panesInSync = true;
    unsyncedSourceField = null;
    syncAllKnownFieldStates();
    updateCount({ syncQuickView: true });
    saveDraft();
    if (isOppositePaneVisible(sourceId)) {
      schedulePaneSync(sourceId, "caret", false);
    }
  } finally {
    isAutoConverting = false;
  }
  if (checkMismatch) {
    checkMainBoxScriptMismatch(sourceId);
  }
}

function cancelPendingConversions() {
  clearTimeout(autoConvertTimer);
  autoConvertTimer = null;
  autoConvertPendingSource = null;
  clearTimeout(mismatchCheckTimer);
  mismatchCheckTimer = null;
  setQuickViewPending(false);
  setPanePending(null, false);
}

function flushAutoConvert() {
  if (autoConvertTimer && autoConvertPendingSource) {
    runAutoConvertNow(autoConvertPendingSource, false);
  }
}

function scheduleAutoConvert(sourceId, immediate = false) {
  if (!autoConvertEnabled || isAutoConverting) return;
  clearTimeout(autoConvertTimer);
  autoConvertTimer = null;
  if (immediate) {
    runAutoConvertNow(sourceId, false);
    return;
  }
  autoConvertPendingSource = sourceId;
  syncActionButtonStates();
  // Universal calm pause-based debounce for both QuickView and side-by-side textboxes
  if (quickViewOpen) {
    setQuickViewPending(true);
  } else if (isOppositePaneVisible(sourceId)) {
    setPanePending(otherPaneId(sourceId), true);
  }
  autoConvertTimer = setTimeout(() => runAutoConvertNow(sourceId, true), QUICKVIEW_PAUSE_MS);
}

function runManualConvert(sourceId) {
  if (!sourceId) return;
  const sourceEl = $(sourceId);
  if (!sourceEl) return;
  if (!sourceEl.value.trim()) {
    flash("Nothing to convert");
    return;
  }
  cancelPendingConversions();
  mainHistory.flush();
  if (sourceId === "legacy_text") {
    runDevlysToUnicodePane();
  } else {
    runUnicodeToDevlysPane();
  }
  panesInSync = true;
  unsyncedSourceField = null;
  lastMasterPane = sourceId;
  syncAllKnownFieldStates();
  updateCount({ instantScroll: false });
  saveDraft();
  saveRecentDraft();
  updateUndoButtons();
  restoreMobileFocusIfNeeded(sourceId);
  if (quickViewOpen && activeMobileField === sourceId) {
    ensureSourceCaretVisible(sourceEl);
  } else if (isOppositePaneVisible(sourceId)) {
    schedulePaneSync(sourceId, "caret", false);
  }
  flash(sourceId === "legacy_text" ? "Converted to Unicode" : "Converted to DevLys 010");
}

// Share helper (Web Share API with .txt download fallback on desktop)
async function shareText(text) {
  const clean = (text || "").trim();
  if (!clean) {
    flash("Nothing to share");
    return;
  }
  if (navigator.share) {
    try {
      await navigator.share({ title: "RajyaKaryaHindi", text: clean });
      flash("Shared");
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  const blob = new Blob([clean], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "RajyaKaryaHindi-text.txt";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  flash("Saved as .txt");
}

// Recent drafts history (last 10 saved locally, with individual delete)
function loadRecentDrafts() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

function saveRecentDraft(legacyVal, unicodeVal, latinSpansVal) {
  const legacy = (legacyVal !== undefined ? legacyVal : $("legacy_text").value) || "";
  const unicode = (unicodeVal !== undefined ? unicodeVal : $("unicode_text").value) || "";
  if (!legacy.trim() && !unicode.trim()) return;
  const rawSpans = latinSpansVal !== undefined
    ? latinSpansVal
    : (legacyVal === undefined ? legacyLatinSpans : []);
  const latinSpans = normalizeLatinSpans(rawSpans, legacy.length);
  try {
    let list = loadRecentDrafts().filter(
      item => !(item.legacy === legacy && item.unicode === unicode)
    );
    list.unshift({ legacy, unicode, latinSpans, ts: Date.now() });
    if (list.length > MAX_RECENT) list = list.slice(0, MAX_RECENT);
    localStorage.setItem(RECENT_KEY, JSON.stringify(list));
  } catch (e) {}
}

function saveMainDraftSnapshot() {
  if (autoConvertEnabled) flushAutoConvert();
  const legacy = $("legacy_text").value || "";
  const unicode = $("unicode_text").value || "";
  if (!legacy.trim() && !unicode.trim()) {
    flash("Nothing to save");
    return;
  }
  saveDraft();
  saveRecentDraft(legacy, unicode, legacyLatinSpans);
  triggerRecentPulse();
  flash("Saved to Recent drafts", {
    actionLabel: "Open",
    onAction: () => {
      hideToast();
      openRecentModal();
    },
    duration: 3600
  });
}

function saveEditorDraftSnapshot() {
  const fullEditor = $("fullEditor");
  if (!fullEditor || !fullEditor.value.trim()) {
    flash("Nothing to save");
    return;
  }
  flushPendingEditorCompositionUpgrade();
  let val = fullEditor.value;
  let mixedUpgraded = false;
  if (activeField === "legacy_text" && HAS_DEVANAGARI_RE.test(val) && detectPastedScript(val) !== "unicode") {
    val = convertDevlysSegmentsToUnicode(val, editorLatinSpans);
    mixedUpgraded = true;
  }
  const detected = mixedUpgraded ? "unicode" : detectPastedScript(val);
  const resolvedField = detected === "unicode"
    ? "unicode_text"
    : (detected === "legacy" ? "legacy_text" : activeField);

  if (resolvedField === "legacy_text") {
    const spans = normalizeLatinSpans(editorLatinSpans, val.length);
    const pairedUnicode = convertDevlysToUnicodeWithSpans(val, spans);
    saveRecentDraft(val, pairedUnicode, spans);
  } else {
    const res = convertUnicodeToDevlysWithSpans(val);
    saveRecentDraft(res.text, val, res.spans);
  }

  flash("Saved to Recent drafts", {
    actionLabel: "Open",
    onAction: () => {
      hideToast();
      openRecentModal();
    },
    duration: 3600
  });
  const btn = $("editorSaveDraftBtn");
  if (btn) {
    btn.classList.add("copied");
    const lbl = btn.querySelector(".editor-btn-label");
    if (lbl) {
      if (!btn.dataset.origLabel) {
        btn.dataset.origLabel = lbl.textContent.trim() || "Save Draft";
      }
      lbl.textContent = "Saved ✓";
    }
    clearTimeout(btn._draftSavedTimer);
    btn._draftSavedTimer = setTimeout(() => {
      if (lbl) lbl.textContent = btn.dataset.origLabel || "Save Draft";
      btn.classList.remove("copied");
    }, 1500);
  }
}

function restoreRecentDraftsList(backup, message) {
  if (!Array.isArray(backup)) return;
  try {
    if (backup.length === 0) {
      localStorage.removeItem(RECENT_KEY);
    } else {
      localStorage.setItem(RECENT_KEY, JSON.stringify(backup));
    }
  } catch (e) {}
  if ($("recentOverlay") && $("recentOverlay").classList.contains("open")) {
    renderRecentList();
  }
  if (message) flash(message);
}

function deleteRecentDraft(index) {
  const backup = loadRecentDrafts();
  if (index < 0 || index >= backup.length) return;
  const next = backup.slice();
  next.splice(index, 1);
  try {
    if (next.length === 0) {
      localStorage.removeItem(RECENT_KEY);
    } else {
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    }
  } catch (e) {}
  renderRecentList();
  flash("Draft removed", {
    actionLabel: "Undo",
    onAction: () => {
      hideToast();
      restoreRecentDraftsList(backup, "Draft restored to Recent");
    },
    duration: 5000
  });
}

function formatRelativeTime(ts) {
  const diff = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diff < 60) return "Just now";
  if (diff < 3600) return Math.floor(diff / 60) + "m ago";
  if (diff < 86400) return Math.floor(diff / 3600) + "h ago";
  const days = Math.floor(diff / 86400);
  return days === 1 ? "Yesterday" : days + "d ago";
}

function renderRecentList() {
  const listEl = $("recentList");
  const items = loadRecentDrafts();
  $("recentClearAll").disabled = items.length === 0;
  listEl.textContent = "";
  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "recent-empty";
    empty.textContent = "No recent drafts yet. Converted, cleared, or discarded drafts appear here automatically.";
    listEl.appendChild(empty);
    return;
  }
  items.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "recent-row";
    row.setAttribute("role", "listitem");

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "recent-item";

    const hasUnicode = Boolean(item.unicode && item.unicode.trim());
    const hasLegacy = Boolean(item.legacy && item.legacy.trim());

    const preview = document.createElement("div");
    preview.className = hasUnicode ? "recent-preview" : "recent-preview legacy-font";
    preview.textContent = (hasUnicode ? item.unicode : item.legacy).trim();

    const meta = document.createElement("div");
    meta.className = "recent-meta";

    const leftMeta = document.createElement("span");
    leftMeta.className = "recent-meta-left";

    const badge = document.createElement("span");
    badge.className = "recent-badge";
    badge.textContent = (hasUnicode && hasLegacy) ? "Both" : (hasUnicode ? "Unicode" : "DevLys");

    const chars = Math.max((item.unicode || "").length, (item.legacy || "").length);
    const countSpan = document.createElement("span");
    countSpan.textContent = chars + (chars === 1 ? " char" : " chars");

    leftMeta.appendChild(badge);
    leftMeta.appendChild(countSpan);

    const rightSpan = document.createElement("span");
    rightSpan.textContent = formatRelativeTime(item.ts || Date.now());

    meta.appendChild(leftMeta);
    meta.appendChild(rightSpan);

    btn.appendChild(preview);
    btn.appendChild(meta);
    btn.addEventListener("click", () => {
      draftNeedsFreshStart = false;
      if (autoConvertEnabled) flushAutoConvert();
      cancelPendingConversions();
      mainHistory.flush();
      const beforeLegacy = $("legacy_text").value;
      const beforeUnicode = $("unicode_text").value;
      const beforeLatinSpans = normalizeLatinSpans(legacyLatinSpans, beforeLegacy.length);
      const afterLegacy = item.legacy || "";
      const afterUnicode = item.unicode || "";
      isProgrammaticEdit = true;
      try {
        $("legacy_text").value = afterLegacy;
        $("unicode_text").value = afterUnicode;
        legacyLatinSpans = normalizeLatinSpans(item.latinSpans, afterLegacy.length);
        panesInSync = inferPanesInSync();
        unsyncedSourceField = null;
        if (panesInSync && legacyLatinSpans.length && afterUnicode.trim()) {
          lastMasterPane = "unicode_text";
        }
        syncAllKnownFieldStates();
        updateCount();
        saveDraft();
      } finally {
        isProgrammaticEdit = false;
      }
      commitBothEdit(beforeLegacy, beforeUnicode, afterLegacy, afterUnicode, lastMasterPane, beforeLatinSpans, legacyLatinSpans);
      const wasEditorOpen = $("editorOverlay") && $("editorOverlay").classList.contains("open");
      if (wasEditorOpen) {
        hideEditorOverlay(false);
      }
      closeRecentModal(!wasEditorOpen);
      refreshMainPaneMirror(lastMasterPane, true);
      flash("Draft restored");
    });

    const actionsWrap = document.createElement("div");
    actionsWrap.className = "recent-row-actions";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "recent-copy icon-copy-btn";
    const copyText = hasUnicode ? item.unicode : item.legacy;
    const copyLabel = hasUnicode ? "Copy Unicode" : "Copy DevLys 010";
    copyBtn.setAttribute("aria-label", copyLabel);
    copyBtn.title = copyLabel;
    copyBtn.innerHTML = '<svg class="ic ic-copy" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><svg class="ic ic-check" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
    copyBtn.addEventListener("click", () => {
      const richHtml = !hasUnicode ? buildRichHtmlForDevlys(copyText, item.latinSpans) : null;
      copyValue(copyText, copyBtn, { label: hasUnicode ? "Copied Unicode" : "Copied DevLys 010", richHtml });
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "recent-delete";
    delBtn.setAttribute("aria-label", "Delete draft");
    delBtn.title = "Delete draft";
    delBtn.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
    delBtn.addEventListener("click", () => deleteRecentDraft(idx));

    actionsWrap.appendChild(copyBtn);
    actionsWrap.appendChild(delBtn);
    row.appendChild(btn);
    row.appendChild(actionsWrap);
    listEl.appendChild(row);
  });
}

function openRecentModal() {
  lastFocusedBeforeRecent = document.activeElement;
  renderRecentList();
  $("recentOverlay").classList.add("open");
  $("recentOverlay").setAttribute("aria-hidden", "false");
  syncInertState();
  $("recentClose").focus();
}

function closeRecentModal(restoreFocus = true) {
  $("recentOverlay").classList.remove("open");
  $("recentOverlay").setAttribute("aria-hidden", "true");
  syncInertState();
  if (restoreFocus && lastFocusedBeforeRecent && typeof lastFocusedBeforeRecent.focus === "function") {
    lastFocusedBeforeRecent.focus();
  }
  lastFocusedBeforeRecent = null;
}

// Fullscreen editor (Cancel discards cleanly + backs up to Recent if changed; Done saves & smart-routes)
function openEditor(id) {
  draftNeedsFreshStart = false;
  flushAutoConvert();
  clearTimeout(kbFocusBlurTimer);
  lastFocusedBeforeEditor = document.activeElement;
  mainHistory.flush();
  const sourceEl = $(id);
  const initialValue = sourceEl.value;
  editorSnapshotBeforeOpen = {
    field: id,
    value: initialValue,
    selStart: sourceEl.selectionStart ?? initialValue.length,
    selEnd: sourceEl.selectionEnd ?? initialValue.length,
    legacy: $("legacy_text").value,
    unicode: $("unicode_text").value
  };

  // Tear down QuickView & mobile focus mirrors BEFORE showing the fullscreen editor so nothing can overlap
  setQuickViewOpen(false, false);
  clearAllMirrors();
  setMobileFocusMode(null);

  const fullEditor = $("fullEditor");
  fullEditor.value = initialValue;
  editorLatinSpans = id === "legacy_text" ? normalizeLatinSpans(legacyLatinSpans, initialValue.length) : [];
  document.body.classList.add("editor-open");
  $("editorOverlay").classList.add("open");
  $("editorOverlay").setAttribute("aria-hidden", "false");
  preComposeEditorState = null;
  applyEditorFieldUI(id, "editor");
  syncEditorScriptOnOpen();
  syncKnownEditorState();
  editorHistory.init(captureEditorState());
  updateUndoButtons();
  syncInertState();
  setAppHeight();
  editorCount();
  setTimeout(() => fullEditor.focus(), 50);
}

// Fullscreen Editor Find & Replace with bidirectional DevLys 010 <-> Unicode autodetect
function isEditorFindOpen() {
  const bar = $("editorFindBar");
  return Boolean(bar && !bar.hidden);
}

function syncFindInputKnownState(inputEl) {
  if (!inputEl || !findInputStates[inputEl.id]) return;
  const val = inputEl.value;
  findInputStates[inputEl.id].lastSnap = {
    value: val,
    selStart: inputEl.selectionStart ?? val.length,
    selEnd: inputEl.selectionEnd ?? val.length
  };
}

function applyFindInputStyle(inputEl) {
  if (!inputEl || !findInputStates[inputEl.id]) return;
  const st = findInputStates[inputEl.id];
  const editorIsLegacy = activeField === "legacy_text";
  let showLegacy = editorIsLegacy;
  if (st.script === "unicode") {
    showLegacy = false;
  } else if (st.script === "legacy") {
    showLegacy = true;
  }

  inputEl.classList.toggle("legacy-font", showLegacy);
  inputEl.lang = showLegacy ? "" : "hi";

  const badgeId = inputEl.id === "editorFindInput" ? "editorFindScriptBadge" : "editorReplaceScriptBadge";
  const badgeEl = $(badgeId);
  if (badgeEl) {
    const hasVal = Boolean(inputEl.value.trim());
    const crossScript = hasVal && (
      (editorIsLegacy && st.script === "unicode") ||
      (!editorIsLegacy && st.script === "legacy")
    );
    badgeEl.hidden = !crossScript;
    if (crossScript) {
      const tip = editorIsLegacy
        ? "Auto-converting Unicode to match DevLys 010"
        : "Auto-converting DevLys 010 to match Unicode";
      badgeEl.title = tip;
      badgeEl.setAttribute("aria-label", tip);
    }
  }
}

function syncAllFindInputStyles() {
  applyFindInputStyle($("editorFindInput"));
  applyFindInputStyle($("editorReplaceInput"));
}

function detectFindScript(text) {
  if (!text || !text.trim()) return null;
  const base = detectPastedScript(text);
  if (base) return base;
  const clean = text.trim();
  if (HAS_DEVANAGARI_RE.test(clean)) return "unicode";
  const cleanLeadStripped = clean.replace(/^[\s"'(\[{<\u201C\u201D\u2018\u2019]+/, "");
  if (!clean.includes(" ") && /^(https?:\/\/|www\.|mailto:|[A-Za-z]:\\)/i.test(cleanLeadStripped)) return null;
  const tokens = clean.split(/\s+/);
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    const tokClean = tok.replace(/^[\s"'(\[{<\u201C\u201D\u2018\u2019]+|[\s"')\]}>.,;:!?\u201C\u201D\u2018\u2019]+$/g, "");
    if (/(https?:\/\/|^www\.|^mailto:|@)/i.test(tokClean) || /^[A-Za-z]:\\/.test(tokClean)) continue;
    const stripped = tok.replace(/^[.,!?:;()-]+|[.,!?:;()-]+$/g, "");
    const inCommon = DEVLYS_COMMON_WORDS.has(tok) || DEVLYS_COMMON_WORDS.has(stripped);
    if (inCommon && (stripped.length >= 3 || /[a-z][A-Z]/.test(stripped))) {
      return "legacy";
    }
    if (DEVLYS_SINGLE_WORD_RE.test(tok) || HAS_DEVLYS_NON_ASCII_RE.test(tok)) {
      return "legacy";
    }
  }
  return null;
}

function syncFindInputScript(inputEl, prevSnap) {
  if (!inputEl || !findInputStates[inputEl.id]) return;
  const st = findInputStates[inputEl.id];
  const curVal = inputEl.value;

  if (!curVal.trim()) {
    st.script = null;
    applyFindInputStyle(inputEl);
    return;
  }

  const wasLegacy = st.script === "legacy" || (st.script === null && activeField === "legacy_text");
  const prevVal = prevSnap ? prevSnap.value : "";
  const diff = extractEditDiff(
    prevVal,
    curVal,
    prevSnap ? prevSnap.selStart : null,
    prevSnap ? prevSnap.selEnd : null
  );
  const inserted = diff.inserted;

  // Case 1: DevLys-styled input received Unicode Devanagari -> seamlessly upgrade pre-existing DevLys to Unicode
  if (wasLegacy && inserted && HAS_DEVANAGARI_RE.test(inserted)) {
    const hasExisting = Boolean(diff.prefix.trim() || diff.suffix.trim());
    if (hasExisting && typeof devlysToUnicode === "function") {
      const convPrefix = convertDevlysSegmentsToUnicode(diff.prefix);
      const convSuffix = convertDevlysSegmentsToUnicode(diff.suffix);
      const nextVal = convPrefix + inserted + convSuffix;
      const nextCaret = convPrefix.length + inserted.length;
      inputEl.value = nextVal;
      try { inputEl.setSelectionRange(nextCaret, nextCaret); } catch (e) {}
    }
    st.script = "unicode";
    applyFindInputStyle(inputEl);
    return;
  }

  // Case 2: Unicode-styled input received DevLys -> convert pasted DevLys if Unicode already present, else switch to DevLys
  if (!wasLegacy && inserted) {
    const hasExistingUnicode = HAS_DEVANAGARI_RE.test(diff.prefix) || HAS_DEVANAGARI_RE.test(diff.suffix);
    if (hasExistingUnicode) {
      if (detectFindScript(inserted) === "legacy" && typeof devlysToUnicode === "function") {
        const convInserted = devlysToUnicode(inserted);
        const nextVal = diff.prefix + convInserted + diff.suffix;
        const nextCaret = diff.prefix.length + convInserted.length;
        inputEl.value = nextVal;
        try { inputEl.setSelectionRange(nextCaret, nextCaret); } catch (e) {}
      }
      st.script = "unicode";
      applyFindInputStyle(inputEl);
      return;
    }
  }

  // Case 3: General re-evaluation (deletions, edits, pastes into empty field)
  if (HAS_DEVANAGARI_RE.test(curVal)) {
    if (st.script === "legacy" && typeof devlysToUnicode === "function" && detectPastedScript(curVal) !== "unicode") {
      const upgraded = convertDevlysSegmentsToUnicode(curVal);
      inputEl.value = upgraded;
      try { inputEl.setSelectionRange(upgraded.length, upgraded.length); } catch (e) {}
    }
    st.script = "unicode";
  } else if (detectFindScript(curVal) === "legacy") {
    st.script = "legacy";
  } else if (activeField === "legacy_text" && st.script === "unicode") {
    st.script = null;
  } else if (activeField === "unicode_text" && st.script === "legacy") {
    st.script = null;
  }

  applyFindInputStyle(inputEl);
}

function getEffectiveFindQuery(rawFind, editorField) {
  if (!rawFind) return "";
  const st = findInputStates.editorFindInput;
  if (editorField === "legacy_text") {
    if (HAS_DEVANAGARI_RE.test(rawFind) && typeof unicodeToDevlys === "function") {
      const cleanUni = (st && st.script === "legacy") ? convertDevlysSegmentsToUnicode(rawFind) : rawFind;
      return convertUnicodeToDevlysWithSpans(cleanUni).text;
    }
    return rawFind;
  }
  if (!HAS_DEVANAGARI_RE.test(rawFind) && ((st && st.script === "legacy") || detectFindScript(rawFind) === "legacy") && typeof devlysToUnicode === "function") {
    return devlysToUnicode(rawFind);
  }
  return rawFind;
}

function getEffectiveReplaceData(rawReplace, editorField) {
  if (!rawReplace) return { text: "", spans: [] };
  const st = findInputStates.editorReplaceInput;
  if (editorField === "legacy_text") {
    if (HAS_DEVANAGARI_RE.test(rawReplace) && typeof unicodeToDevlys === "function") {
      const cleanUni = (st && st.script === "legacy") ? convertDevlysSegmentsToUnicode(rawReplace) : rawReplace;
      return convertUnicodeToDevlysWithSpans(cleanUni);
    }
    const trimmedRep = rawReplace.trim();
    if (trimmedRep && !/\s/.test(trimmedRep) && (LATIN_URL_START_RE.test(trimmedRep) || LATIN_EMAIL_RE.test(trimmedRep))) {
      return convertUnicodeToDevlysWithSpans(rawReplace);
    }
    return { text: rawReplace, spans: [] };
  }
  if (!HAS_DEVANAGARI_RE.test(rawReplace) && ((st && st.script === "legacy") || detectFindScript(rawReplace) === "legacy") && typeof devlysToUnicode === "function") {
    return { text: devlysToUnicode(rawReplace), spans: [] };
  }
  return { text: rawReplace, spans: [] };
}

function ensureEditorFindMirror(fullEditor) {
  if (!editorFindMirror) {
    const div = document.createElement("div");
    div.className = "qv-scroll-mirror";
    div.setAttribute("aria-hidden", "true");
    document.body.appendChild(div);
    editorFindMirror = { el: div, key: "" };
  }
  const cs = window.getComputedStyle(fullEditor);
  const text = fullEditor.value;
  const width = fullEditor.clientWidth;
  const key = [
    width, cs.fontFamily, cs.fontSize, cs.lineHeight,
    cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft,
    cs.textAlign, cs.textJustify, cs.textAlignLast, text
  ].join("\u0001");

  if (editorFindMirror.key !== key) {
    const m = editorFindMirror.el;
    m.style.width = width + "px";
    m.style.fontFamily = cs.fontFamily;
    m.style.fontSize = cs.fontSize;
    m.style.lineHeight = cs.lineHeight;
    m.style.fontWeight = cs.fontWeight;
    m.style.letterSpacing = cs.letterSpacing;
    m.style.fontKerning = cs.fontKerning;
    m.style.fontFeatureSettings = cs.fontFeatureSettings;
    m.style.paddingTop = cs.paddingTop;
    m.style.paddingRight = cs.paddingRight;
    m.style.paddingBottom = cs.paddingBottom;
    m.style.paddingLeft = cs.paddingLeft;
    m.style.textAlign = cs.textAlign;
    m.style.textJustify = cs.textJustify;
    m.style.textAlignLast = cs.textAlignLast;
    m.style.direction = cs.direction;
    m.lang = fullEditor.lang || "";
    m.textContent = text;
    editorFindMirror.key = key;
  }
  return editorFindMirror;
}

function clearEditorFindMirror() {
  if (editorFindMirror) {
    if (editorFindMirror.el) editorFindMirror.el.textContent = "";
    editorFindMirror.key = "";
  }
}

function ensureEditorHighlightsEl() {
  let hl = $("editorHighlights");
  if (hl) return hl;
  const fullEditor = $("fullEditor");
  const paper = fullEditor ? fullEditor.parentElement : null;
  if (!paper) return null;
  hl = document.createElement("div");
  hl.id = "editorHighlights";
  hl.className = "editor-highlights";
  hl.setAttribute("aria-hidden", "true");
  paper.insertBefore(hl, fullEditor);
  return hl;
}

function clearEditorFindHighlights() {
  const hl = $("editorHighlights");
  const paper = hl ? hl.parentElement : null;
  if (paper) paper.classList.remove("find-highlights-active");
  if (hl) hl.textContent = "";
}

function syncEditorHighlightsScroll() {
  const hl = $("editorHighlights");
  const fullEditor = $("fullEditor");
  if (!hl || !fullEditor) return;
  hl.scrollTop = fullEditor.scrollTop;
  hl.scrollLeft = fullEditor.scrollLeft;
}

function renderEditorFindHighlights() {
  const fullEditor = $("fullEditor");
  if (!fullEditor) return;
  const hl = ensureEditorHighlightsEl();
  if (!hl) return;
  const paper = hl.parentElement;

  if (!isEditorFindOpen() || editorFindMatches.length === 0) {
    clearEditorFindHighlights();
    return;
  }

  const cs = window.getComputedStyle(fullEditor);
  hl.classList.toggle("legacy-font", fullEditor.classList.contains("legacy-font"));
  hl.style.width = fullEditor.clientWidth + "px";
  hl.style.fontFamily = cs.fontFamily;
  hl.style.fontSize = cs.fontSize;
  hl.style.lineHeight = cs.lineHeight;
  hl.style.fontWeight = cs.fontWeight;
  hl.style.letterSpacing = cs.letterSpacing;
  hl.style.fontKerning = cs.fontKerning;
  hl.style.fontFeatureSettings = cs.fontFeatureSettings;
  hl.style.paddingTop = cs.paddingTop;
  hl.style.paddingRight = cs.paddingRight;
  hl.style.paddingBottom = cs.paddingBottom;
  hl.style.paddingLeft = cs.paddingLeft;
  hl.style.textAlign = cs.textAlign;
  hl.style.textJustify = cs.textJustify;
  hl.style.textAlignLast = cs.textAlignLast;
  hl.style.direction = cs.direction;
  hl.lang = fullEditor.lang || "";

  const text = fullEditor.value;
  const frag = document.createDocumentFragment();
  let cursor = 0;
  for (let i = 0; i < editorFindMatches.length; i++) {
    const m = editorFindMatches[i];
    if (m.start > cursor) {
      frag.appendChild(document.createTextNode(text.slice(cursor, m.start)));
    }
    const mark = document.createElement("mark");
    mark.className = i === editorFindIndex ? "find-hl find-hl-active" : "find-hl";
    mark.textContent = text.slice(m.start, m.end);
    frag.appendChild(mark);
    cursor = m.end;
  }
  if (cursor < text.length) {
    frag.appendChild(document.createTextNode(text.slice(cursor)));
  }
  if (text.endsWith("\n")) {
    frag.appendChild(document.createTextNode("\u200B"));
  }

  hl.textContent = "";
  hl.appendChild(frag);
  if (paper) paper.classList.add("find-highlights-active");
  syncEditorHighlightsScroll();
}

function scrollEditorToRange(start, end) {
  const fullEditor = $("fullEditor");
  if (!fullEditor) return;
  try {
    fullEditor.setSelectionRange(start, end);
  } catch (e) {}

  const maxScroll = fullEditor.scrollHeight - fullEditor.clientHeight;
  if (maxScroll <= 0) return;

  const entry = ensureEditorFindMirror(fullEditor);
  const mirror = entry.el;
  const textNode = mirror.firstChild;
  if (!textNode) return;

  const rect = measureWordRectInNode(textNode, start, end, false);
  if (!rect) return;
  const mirrorTop = mirror.getBoundingClientRect().top;
  const mirrorH = mirror.scrollHeight;
  const scale = (mirrorH > 0 && fullEditor.scrollHeight > 0) ? (fullEditor.scrollHeight / mirrorH) : 1;
  const matchTop = (rect.top - mirrorTop) * scale;
  const matchHeight = (rect.height || 26) * scale;
  const pad = 24;

  if (matchTop < fullEditor.scrollTop + pad || (matchTop + matchHeight) > (fullEditor.scrollTop + fullEditor.clientHeight - pad)) {
    const targetTop = Math.round(matchTop - Math.max(0, fullEditor.clientHeight - matchHeight) * 0.42);
    animateElementScroll(fullEditor, targetTop, { follow: false });
  }
}

function renderEditorFindUI() {
  const findInput = $("editorFindInput");
  const countEl = $("editorFindCount");
  const prevBtn = $("editorFindPrev");
  const nextBtn = $("editorFindNext");
  const repOneBtn = $("editorReplaceOne");
  const repAllBtn = $("editorReplaceAll");
  const hasQuery = Boolean(findInput && findInput.value);
  const total = editorFindMatches.length;

  if (countEl) {
    if (!hasQuery) {
      countEl.textContent = "";
      countEl.classList.remove("no-match");
    } else if (total === 0) {
      countEl.textContent = "0 / 0";
      countEl.classList.add("no-match");
    } else {
      countEl.textContent = `${editorFindIndex + 1} / ${total}`;
      countEl.classList.remove("no-match");
    }
  }
  const hasMatches = total > 0;
  if (prevBtn) prevBtn.disabled = !hasMatches;
  if (nextBtn) nextBtn.disabled = !hasMatches;
  if (repOneBtn) repOneBtn.disabled = !hasMatches;
  if (repAllBtn) repAllBtn.disabled = !hasMatches;
  renderEditorFindHighlights();
}

function updateEditorFindMatches(autoJump = true, preferPos = null) {
  const fullEditor = $("fullEditor");
  const findInput = $("editorFindInput");
  if (!fullEditor || !findInput) return;

  const rawQuery = findInput.value;
  const needle = getEffectiveFindQuery(rawQuery, activeField);
  const haystack = fullEditor.value;
  const matches = [];

  if (needle && haystack) {
    // DevLys 010 is strictly case-sensitive ('d'=क vs 'D'=क्, 'k'=ा vs 'K'=ज्ञ); Unicode matches Latin case-insensitively
    const useCaseInsensitive = activeField === "unicode_text" &&
      haystack.toLowerCase().length === haystack.length &&
      needle.toLowerCase().length === needle.length;
    const searchHay = useCaseInsensitive ? haystack.toLowerCase() : haystack;
    const searchNeedle = useCaseInsensitive ? needle.toLowerCase() : needle;

    let pos = 0;
    const step = searchNeedle.length;
    while (pos <= searchHay.length - step) {
      const found = searchHay.indexOf(searchNeedle, pos);
      if (found === -1) break;
      matches.push({ start: found, end: found + step });
      pos = found + step;
    }
  }

  editorFindMatches = matches;
  if (matches.length === 0) {
    editorFindIndex = -1;
    renderEditorFindUI();
    return;
  }

  const anchorPos = preferPos !== null ? preferPos : (fullEditor.selectionStart ?? 0);
  let nextIdx = matches.findIndex(m => m.start >= anchorPos);
  if (nextIdx === -1) nextIdx = 0;
  editorFindIndex = nextIdx;
  renderEditorFindUI();

  if (autoJump) {
    const m = matches[editorFindIndex];
    scrollEditorToRange(m.start, m.end);
  }
}

function flushFindInputComposition(inputId) {
  const el = $(inputId);
  const st = findInputStates[inputId];
  if (!el || !st || !st.preCompose) return false;
  const base = st.preCompose;
  st.preCompose = null;
  syncFindInputScript(el, base);
  syncFindInputKnownState(el);
  return true;
}

function stepEditorFindMatch(delta) {
  if (flushFindInputComposition("editorFindInput")) {
    updateEditorFindMatches(true);
    return;
  }
  if (!editorFindMatches.length) return;
  const total = editorFindMatches.length;
  editorFindIndex = (editorFindIndex + delta + total) % total;
  renderEditorFindUI();
  const m = editorFindMatches[editorFindIndex];
  scrollEditorToRange(m.start, m.end);
}

function replaceCurrentEditorMatch() {
  const fullEditor = $("fullEditor");
  const repInput = $("editorReplaceInput");
  if (!fullEditor || !repInput || !editorFindMatches.length || editorFindIndex < 0) return;

  flushFindInputComposition("editorReplaceInput");

  const m = editorFindMatches[editorFindIndex];
  const repData = getEffectiveReplaceData(repInput.value, activeField);
  const replacement = repData.text;
  editorHistory.flush(() => captureEditorState());

  const prevVal = fullEditor.value;
  isProgrammaticEdit = true;
  try {
    fullEditor.setRangeText(replacement, m.start, m.end, "end");
    if (activeField === "legacy_text" && (editorLatinSpans.length || repData.spans.length)) {
      const shifted = shiftLatinSpansForEdit(editorLatinSpans, prevVal, fullEditor.value, m.start, m.end);
      for (let i = 0; i < repData.spans.length; i++) {
        shifted.push([m.start + repData.spans[i][0], m.start + repData.spans[i][1]]);
      }
      editorLatinSpans = normalizeLatinSpans(shifted, fullEditor.value.length);
    }
    syncKnownEditorState();
    editorCount();
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  updateEditorFindMatches(true, m.start + replacement.length);
}

function replaceAllEditorMatches() {
  const fullEditor = $("fullEditor");
  const repInput = $("editorReplaceInput");
  if (!fullEditor || !repInput || !editorFindMatches.length) return;

  flushFindInputComposition("editorReplaceInput");

  const count = editorFindMatches.length;
  const repData = getEffectiveReplaceData(repInput.value, activeField);
  const replacement = repData.text;
  const src = fullEditor.value;
  let out = "";
  let cursor = 0;
  const newMatchStarts = [];
  for (let i = 0; i < count; i++) {
    const m = editorFindMatches[i];
    out += src.slice(cursor, m.start);
    newMatchStarts.push(out.length);
    out += replacement;
    cursor = m.end;
  }
  out += src.slice(cursor);

  editorHistory.flush(() => captureEditorState());
  const savedScroll = fullEditor.scrollTop;
  isProgrammaticEdit = true;
  try {
    if (activeField === "legacy_text" && (editorLatinSpans.length || repData.spans.length)) {
      const nextSpans = [];
      for (let i = 0; i < editorLatinSpans.length; i++) {
        const s = editorLatinSpans[i][0];
        const e = editorLatinSpans[i][1];
        let delta = 0;
        let overlapped = false;
        for (let j = 0; j < count; j++) {
          const m = editorFindMatches[j];
          if (m.end <= s) {
            delta += replacement.length - (m.end - m.start);
          } else if (m.start < e) {
            overlapped = true;
            break;
          } else {
            break;
          }
        }
        if (!overlapped) {
          nextSpans.push([s + delta, e + delta]);
        }
      }
      if (repData.spans.length) {
        for (let j = 0; j < newMatchStarts.length; j++) {
          const base = newMatchStarts[j];
          for (let k = 0; k < repData.spans.length; k++) {
            nextSpans.push([base + repData.spans[k][0], base + repData.spans[k][1]]);
          }
        }
      }
      editorLatinSpans = normalizeLatinSpans(nextSpans, out.length);
    }
    fullEditor.value = out;
    fullEditor.scrollTop = savedScroll;
    syncKnownEditorState();
    editorCount();
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  updateEditorFindMatches(false);
  flash(`Replaced ${count} ${count === 1 ? "match" : "matches"}`);
}

function setEditorReplaceOpen(open) {
  const row = $("editorReplaceRow");
  const toggle = $("editorReplaceToggle");
  if (!row || !toggle) return;
  const next = Boolean(open);
  row.hidden = !next;
  toggle.setAttribute("aria-expanded", String(next));
  if (next) {
    applyFindInputStyle($("editorReplaceInput"));
  }
}

function openEditorFind(showReplace = false) {
  const bar = $("editorFindBar");
  const btn = $("editorFindBtn");
  const findInput = $("editorFindInput");
  const fullEditor = $("fullEditor");
  if (!bar || !findInput || !fullEditor) return;

  const wasOpen = !bar.hidden;
  bar.hidden = false;
  if (btn) btn.setAttribute("aria-expanded", "true");
  if (showReplace) {
    setEditorReplaceOpen(true);
  }

  // Pre-fill Find from single-line selection in #fullEditor when newly opening
  const selStart = fullEditor.selectionStart ?? 0;
  const selEnd = fullEditor.selectionEnd ?? 0;
  if (!wasOpen && selEnd > selStart && (selEnd - selStart) <= 120) {
    const selText = fullEditor.value.slice(selStart, selEnd);
    if (selText.trim() && !/[\r\n]/.test(selText)) {
      findInput.value = selText;
      findInputStates.editorFindInput.script = activeField === "legacy_text"
        ? (detectFindScript(selText) === "legacy" ? "legacy" : null)
        : (HAS_DEVANAGARI_RE.test(selText) ? "unicode" : null);
      syncFindInputKnownState(findInput);
    }
  }

  syncAllFindInputStyles();
  updateEditorFindMatches(true);
  editorCount();

  const focusEl = (showReplace && findInput.value) ? $("editorReplaceInput") : findInput;
  if (focusEl) {
    focusEl.focus();
    focusEl.select();
  }
}

function closeEditorFind(restoreEditorFocus = true) {
  const bar = $("editorFindBar");
  const btn = $("editorFindBtn");
  if (!bar) return;
  const wasOpen = !bar.hidden;
  bar.hidden = true;
  setEditorReplaceOpen(false);
  if (btn) btn.setAttribute("aria-expanded", "false");
  editorFindMatches = [];
  editorFindIndex = -1;
  renderEditorFindUI();
  clearEditorFindMirror();
  clearEditorFindHighlights();
  if (wasOpen && restoreEditorFocus && $("fullEditor") && $("editorOverlay").classList.contains("open")) {
    $("fullEditor").focus();
    editorCount();
  }
}

function hideEditorOverlay(restoreFocus = true) {
  closeEditorFind(false);
  if ($("editorSaveDraftBtn")) $("editorSaveDraftBtn").disabled = true;
  if ($("editorFindInput")) $("editorFindInput").value = "";
  if ($("editorReplaceInput")) $("editorReplaceInput").value = "";
  findInputStates.editorFindInput = { lastSnap: { value: "", selStart: 0, selEnd: 0 }, preCompose: null, script: null };
  findInputStates.editorReplaceInput = { lastSnap: { value: "", selStart: 0, selEnd: 0 }, preCompose: null, script: null };
  $("editorOverlay").classList.remove("open");
  $("editorOverlay").setAttribute("aria-hidden", "true");
  document.body.classList.remove("editor-open");
  activeField = null;
  editorLatinSpans = [];
  editorAutoSwitched = false;
  editorHeaderKind = "editor";
  editorSnapshotBeforeOpen = null;
  preComposeEditorState = null;
  lastKnownEditorState = { value: "", selStart: 0, selEnd: 0 };
  const badgeEl = $("editorDetectBadge");
  if (badgeEl) badgeEl.hidden = true;
  editorHistory.init({ field: null, headerKind: "editor", value: "", latinSpans: [], selStart: 0, selEnd: 0 });
  editorHistory.stack = [];
  editorHistory.index = -1;
  updateUndoButtons();
  syncInertState();
  setAppHeight();
  if (restoreFocus && lastFocusedBeforeEditor && typeof lastFocusedBeforeEditor.focus === "function") {
    lastFocusedBeforeEditor.focus();
  }
  lastFocusedBeforeEditor = null;
}

function saveAndCloseEditor() {
  let routedToastMsg = null;
  if (activeField) {
    // Final safety check in case user tapped Done mid-IME composition before compositionend fired
    flushPendingEditorCompositionUpgrade();
    const snap = editorSnapshotBeforeOpen;
    const origField = snap ? snap.field : activeField;
    let nextValue = $("fullEditor").value;
    let mixedUpgraded = false;
    if (activeField === "legacy_text" && HAS_DEVANAGARI_RE.test(nextValue)) {
      nextValue = convertDevlysSegmentsToUnicode(nextValue, editorLatinSpans);
      mixedUpgraded = true;
    }
    const detected = mixedUpgraded ? "unicode" : detectPastedScript(nextValue);
    const detectedField = detected === "unicode"
      ? "unicode_text"
      : (detected === "legacy" ? "legacy_text" : null);
    const targetField = detectedField || activeField;
    const autoRouted = Boolean(
      nextValue.trim() &&
      (mixedUpgraded || (detectedField && detectedField !== activeField) || (editorAutoSwitched && targetField !== origField))
    );

    const beforeLegacy = $("legacy_text").value;
    const beforeUnicode = $("unicode_text").value;
    const beforeLatinSpans = normalizeLatinSpans(legacyLatinSpans, beforeLegacy.length);
    const prevValue = $(targetField).value;
    const prevSelStart = (snap && snap.field === targetField) ? snap.selStart : prevValue.length;
    const prevSelEnd = (snap && snap.field === targetField) ? snap.selEnd : prevValue.length;
    const changed = prevValue !== nextValue || !snap || targetField !== snap.field;

    isProgrammaticEdit = true;
    try {
      if (targetField === "legacy_text") {
        legacyLatinSpans = normalizeLatinSpans(editorLatinSpans, nextValue.length);
      }
      $(targetField).value = nextValue;
      lastMismatchToast = { field: null, value: "" };
      if (autoConvertEnabled) {
        scheduleAutoConvert(targetField, true);
      } else {
        panesInSync = inferPanesInSync();
        unsyncedSourceField = panesInSync ? null : targetField;
        syncAllKnownFieldStates();
        updateCount();
        saveDraft();
      }
    } finally {
      isProgrammaticEdit = false;
    }

    if (autoRouted) {
      commitBothEdit(beforeLegacy, beforeUnicode, $("legacy_text").value, $("unicode_text").value, targetField, beforeLatinSpans, legacyLatinSpans);
      saveRecentDraft();
      const targetLabel = targetField === "unicode_text" ? "Unicode" : "DevLys 010";
      const otherLabel = targetField === "unicode_text" ? "DevLys 010" : "Unicode";
      routedToastMsg = autoConvertEnabled
        ? `Detected ${targetLabel} — moved & converted to ${otherLabel}`
        : `Detected ${targetLabel} — placed in ${targetLabel} box`;
    } else if (changed && prevValue !== nextValue) {
      commitFieldEdit(
        targetField,
        {
          value: prevValue,
          latinSpans: targetField === "legacy_text" ? beforeLatinSpans : null,
          selStart: prevSelStart,
          selEnd: prevSelEnd
        },
        {
          value: nextValue,
          latinSpans: targetField === "legacy_text" ? normalizeLatinSpans(legacyLatinSpans, nextValue.length) : null,
          selStart: nextValue.length,
          selEnd: nextValue.length
        }
      );
      saveRecentDraft();
    } else if (changed) {
      saveRecentDraft();
    }
    if (panesInSync && legacyLatinSpans.length && $("unicode_text").value.trim()) {
      lastMasterPane = "unicode_text";
      if (lastFocusedBeforeEditor === $("legacy_text")) {
        lastFocusedBeforeEditor = $("unicode_text");
      }
    } else {
      lastMasterPane = targetField;
    }
  }
  hideEditorOverlay();
  refreshMainPaneMirror(lastMasterPane, true);
  if (routedToastMsg) {
    flash(routedToastMsg, { duration: 3600 });
  }
}

function discardAndCloseEditor() {
  const snap = editorSnapshotBeforeOpen;
  const currentField = activeField;
  let currentValue = $("fullEditor").value;
  const effectiveSpans = (currentField === "legacy_text" && preComposeEditorState && editorLatinSpans.length)
    ? shiftLatinSpansForEdit(
      editorLatinSpans,
      preComposeEditorState.value,
      currentValue,
      preComposeEditorState.selStart,
      preComposeEditorState.selEnd
    )
    : editorLatinSpans;
  let mixedUpgraded = false;
  if (currentField === "legacy_text" && HAS_DEVANAGARI_RE.test(currentValue) && detectPastedScript(currentValue) !== "unicode") {
    currentValue = convertDevlysSegmentsToUnicode(currentValue, effectiveSpans);
    mixedUpgraded = true;
  }
  const detected = mixedUpgraded ? "unicode" : detectPastedScript(currentValue);
  const resolvedField = detected === "unicode"
    ? "unicode_text"
    : (detected === "legacy" ? "legacy_text" : currentField);
  const changed = Boolean(snap && (resolvedField !== snap.field || currentValue !== snap.value));
  const hasContent = Boolean(currentValue && currentValue.trim());

  if (changed && hasContent) {
    if (resolvedField === "legacy_text") {
      const spans = normalizeLatinSpans(effectiveSpans, currentValue.length);
      const pairedUnicode = autoConvertEnabled
        ? convertDevlysToUnicodeWithSpans(currentValue, spans)
        : "";
      saveRecentDraft(currentValue, pairedUnicode, spans);
    } else {
      const res = autoConvertEnabled
        ? convertUnicodeToDevlysWithSpans(currentValue)
        : { text: "", spans: [] };
      saveRecentDraft(res.text, currentValue, res.spans);
    }
  }

  hideEditorOverlay();
  refreshMainPaneMirror(lastMasterPane, true);

  if (changed && hasContent) {
    triggerRecentPulse();
    flash("Edits discarded — saved in Recent", {
      actionLabel: "Open",
      onAction: () => {
        hideToast();
        openRecentModal();
      },
      duration: 4200
    });
  } else if (changed) {
    flash("Edits discarded");
  }
}

function convertFromEditor() {
  editorHistory.flush(() => captureEditorState());
  const fullEditor = $("fullEditor");
  if (!fullEditor.value.trim()) {
    flash("Nothing to convert");
    return;
  }
  flushPendingEditorCompositionUpgrade();
  let currentVal = fullEditor.value;
  let mixedUpgraded = false;
  if (activeField === "legacy_text" && HAS_DEVANAGARI_RE.test(currentVal) && detectPastedScript(currentVal) !== "unicode") {
    currentVal = convertDevlysSegmentsToUnicode(currentVal, editorLatinSpans);
    mixedUpgraded = true;
  }
  const detected = mixedUpgraded ? "unicode" : detectPastedScript(currentVal);
  const sourceField = detected === "unicode"
    ? "unicode_text"
    : (detected === "legacy" ? "legacy_text" : activeField);
  const wasAutoDetected = Boolean(mixedUpgraded || (detected && (sourceField !== activeField || editorAutoSwitched)));

  if (sourceField === "legacy_text") {
    const converted = convertDevlysToUnicodeWithSpans(currentVal, editorLatinSpans);
    editorLatinSpans = [];
    fullEditor.value = converted;
    applyEditorFieldUI("unicode_text", "result");
    syncKnownEditorState();
    editorCount();
    editorHistory.init(captureEditorState());
    updateUndoButtons();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
    const edCopyBtn = document.querySelector('[data-copy="fullEditor"]');
    if (edCopyBtn && !edCopyBtn.disabled) {
      edCopyBtn.classList.remove("copy-ready-pulse");
      void edCopyBtn.offsetWidth;
      edCopyBtn.classList.add("copy-ready-pulse");
      setTimeout(() => edCopyBtn.classList.remove("copy-ready-pulse"), 1800);
    }
    flash(wasAutoDetected ? "Detected DevLys — converted to Unicode" : "Converted to Unicode");
  } else {
    const res = convertUnicodeToDevlysWithSpans(currentVal);
    fullEditor.value = res.text;
    editorLatinSpans = res.spans;
    applyEditorFieldUI("legacy_text", "result");
    syncKnownEditorState();
    editorCount();
    editorHistory.init(captureEditorState());
    updateUndoButtons();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
    const edCopyBtn = document.querySelector('[data-copy="fullEditor"]');
    if (edCopyBtn && !edCopyBtn.disabled) {
      edCopyBtn.classList.remove("copy-ready-pulse");
      void edCopyBtn.offsetWidth;
      edCopyBtn.classList.add("copy-ready-pulse");
      setTimeout(() => edCopyBtn.classList.remove("copy-ready-pulse"), 1800);
    }
    flash(wasAutoDetected ? "Detected Unicode — converted to DevLys 010" : "Converted to DevLys 010");
  }
}

function markButtonCopied(button) {
  if (!button) return;
  clearTimeout(button._copiedTimer);
  if (button.classList.contains("icon-copy-btn")) {
    button.classList.add("copied");
    button._copiedTimer = setTimeout(() => {
      button.classList.remove("copied");
    }, 1500);
    return;
  }
  const labelEl = button.querySelector(".copy-label") || button;
  if (!button.dataset.origLabel) {
    button.dataset.origLabel = labelEl.textContent.trim() || "Copy";
  }
  labelEl.textContent = "Copied ✓";
  button.classList.add("copied");
  button._copiedTimer = setTimeout(() => {
    labelEl.textContent = button.dataset.origLabel || "Copy";
    button.classList.remove("copied");
  }, 1500);
}

async function copyValue(value, triggerBtn, options) {
  if (!value) {
    flash("Nothing to copy");
    return false;
  }
  const richHtml = options && options.richHtml ? options.richHtml : null;
  const execFallbackCopy = () => {
    const prevActive = document.activeElement;
    const isTextInput = Boolean(prevActive && (prevActive.tagName === "TEXTAREA" || prevActive.tagName === "INPUT"));
    const prevSelStart = isTextInput ? prevActive.selectionStart : null;
    const prevSelEnd = isTextInput ? prevActive.selectionEnd : null;
    const temp = document.createElement("textarea");
    temp.value = value;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    temp.style.pointerEvents = "none";
    document.body.appendChild(temp);
    temp.select();
    temp.setSelectionRange(0, temp.value.length);
    let copied = false;
    const onCopy = e => {
      if (!richHtml || !e.clipboardData) return;
      e.preventDefault();
      e.clipboardData.setData("text/html", richHtml);
      e.clipboardData.setData("text/plain", value);
    };
    if (richHtml) document.addEventListener("copy", onCopy, true);
    try {
      copied = document.execCommand("copy");
    } catch (e) {
      copied = false;
    } finally {
      if (richHtml) document.removeEventListener("copy", onCopy, true);
      document.body.removeChild(temp);
      if (prevActive && prevActive !== document.body && typeof prevActive.focus === "function") {
        try {
          prevActive.focus({ preventScroll: true });
        } catch (e) {
          try { prevActive.focus(); } catch (e2) {}
        }
        if (isTextInput && typeof prevSelStart === "number" && typeof prevSelEnd === "number") {
          try { prevActive.setSelectionRange(prevSelStart, prevSelEnd); } catch (e) {}
        }
      }
    }
    return copied;
  };

  let ok = false;
  if (richHtml) {
    try {
      if (navigator.clipboard && navigator.clipboard.write && typeof ClipboardItem === "function") {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/html": new Blob([richHtml], { type: "text/html" }),
            "text/plain": new Blob([value], { type: "text/plain" })
          })
        ]);
        ok = true;
      }
    } catch {}
    if (!ok) {
      ok = execFallbackCopy();
    }
    if (!ok) {
      try {
        await navigator.clipboard.writeText(value);
        ok = true;
      } catch {}
    }
  } else {
    try {
      await navigator.clipboard.writeText(value);
      ok = true;
    } catch {}
    if (!ok) {
      ok = execFallbackCopy();
    }
  }
  if (ok) {
    markButtonCopied(triggerBtn);
    const label = (options && options.label) || "Copied";
    const clearTarget = options && options.clearTarget;
    if (clearTarget === "main") {
      flash(label, {
        actionLabel: "Clear",
        onAction: () => {
          hideToast();
          clearAllTextareas();
        },
        duration: 3600
      });
    } else if (clearTarget === "fullEditor") {
      flash(label, {
        actionLabel: "Clear",
        onAction: () => {
          hideToast();
          clearTextarea($("fullEditor"));
        },
        duration: 3600
      });
    } else {
      flash(label);
    }
    return true;
  }
  flash("Copy failed — select and copy manually");
  return false;
}

// Detect whether text is Unicode Devanagari or DevLys 010 (returns 'unicode', 'legacy', or null; safe on mixed/English text)
function detectPastedScript(text) {
  if (!text || !text.trim()) return null;
  const clean = text.trim();
  const devaMatches = clean.match(DEVANAGARI_RE);
  const devaCount = devaMatches ? devaMatches.length : 0;
  const nonSpace = clean.replace(/\s+/g, "").length;
  if (nonSpace === 0) return null;

  let wordHits = 0;
  let strongHits = 0;
  let nonAsciiHits = 0;
  let tokLen = 0;
  const cleanLeadStripped = clean.replace(/^[\s"'(\[{<\u201C\u201D\u2018\u2019]+/, "");
  const skipDevlys = !clean.includes(" ") && /^(https?:\/\/|www\.|mailto:|[A-Za-z]:\\)/i.test(cleanLeadStripped);
  if (!skipDevlys) {
    const tokens = clean.split(/\s+/);
    tokLen = tokens.length;
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      const tokClean = tok.replace(/^[\s"'(\[{<\u201C\u201D\u2018\u2019]+|[\s"')\]}>.,;:!?\u201C\u201D\u2018\u2019]+$/g, "");
      if (/(https?:\/\/|^www\.|^mailto:|@)/i.test(tokClean) || /^[A-Za-z]:\\/.test(tokClean)) continue;
      const stripped = tok.replace(/^[.,!?:;()-]+|[.,!?:;()-]+$/g, "");
      if (DEVLYS_COMMON_WORDS.has(tok) || DEVLYS_COMMON_WORDS.has(stripped)) {
        wordHits++;
      }
      if (DEVLYS_STRONG_TOK_RE.test(tok)) {
        strongHits++;
      }
    }
    const nonAsciiMatches = clean.match(DEVLYS_NON_ASCII_RE);
    nonAsciiHits = nonAsciiMatches ? nonAsciiMatches.length : 0;
  }
  const score = wordHits * 2 + strongHits * 2 + nonAsciiHits * 2;

  if (devaCount > 0) {
    // Guard against scrambling an existing DevLys document that contains a stray Unicode word
    if (score >= 4 && devaCount < score * 2) return null;
    const latinMatches = clean.match(/[A-Za-z]/g);
    const latinCount = latinMatches ? latinMatches.length : 0;
    if (devaCount >= 2 || latinCount === 0 || nonSpace <= 6) {
      return "unicode";
    }
    return null;
  }

  if (score >= 3 || (tokLen <= 2 && wordHits >= 1 && (strongHits >= 1 || nonAsciiHits >= 1))) {
    return "legacy";
  }
  return null;
}

// Unified paste handler: wrong-box routing, smart stale-draft replacement, instant conversion & 1-tap Copy toast
function applyPastedTextToField(textarea, text) {
  if (!textarea || !text) return;

  if (textarea.id === "fullEditor") {
    editorHistory.flush(() => captureEditorState());
    const start = textarea.selectionStart ?? textarea.value.length;
    const end = textarea.selectionEnd ?? textarea.value.length;
    const prevSnap = { value: textarea.value, selStart: start, selEnd: end };
    let switched = false;
    isProgrammaticEdit = true;
    try {
      textarea.setRangeText(text, start, end, "end");
      if (activeField === "legacy_text" && editorLatinSpans.length) {
        editorLatinSpans = shiftLatinSpansForEdit(editorLatinSpans, prevSnap.value, textarea.value, start, end);
      }
      switched = handleEditorScriptSync(prevSnap, true);
      if (activeField !== "legacy_text") editorLatinSpans = [];
      syncKnownEditorState();
      editorCount();
      if (isEditorFindOpen()) updateEditorFindMatches(false);
    } finally {
      isProgrammaticEdit = false;
    }
    commitEditorSnapshot();
    textarea.focus();
    if (!switched) flash("Pasted");
    return;
  }

  const origId = textarea.id;
  const origStart = textarea.selectionStart ?? textarea.value.length;
  const origEnd = textarea.selectionEnd ?? textarea.value.length;
  const origSelectedAll = textarea.value.length > 0 && origStart === 0 && origEnd === textarea.value.length;
  const detected = detectPastedScript(text);

  let targetId = origId;
  let routed = false;
  if (origId === "legacy_text" && detected === "unicode") {
    targetId = "unicode_text";
    routed = true;
  } else if (origId === "unicode_text" && detected === "legacy") {
    if (!textarea.value.trim() || draftNeedsFreshStart || origSelectedAll) {
      targetId = "legacy_text";
      routed = true;
    }
  }

  const targetEl = $(targetId);
  if (!targetEl) return;

  const hadExistingContent = Boolean($("legacy_text").value || $("unicode_text").value);
  const replacedStale = Boolean(draftNeedsFreshStart && hadExistingContent);
  draftNeedsFreshStart = false;

  mainHistory.flush();
  lastQuickViewInputTs = Date.now();
  lastManualScrollTs = 0;

  if (replacedStale) {
    saveRecentDraft();
    const beforeLegacy = $("legacy_text").value;
    const beforeUnicode = $("unicode_text").value;
    const beforeLatinSpans = normalizeLatinSpans(legacyLatinSpans, beforeLegacy.length);
    isProgrammaticEdit = true;
    try {
      $("legacy_text").value = "";
      $("unicode_text").value = "";
      legacyLatinSpans = [];
      targetEl.value = text;
      try { targetEl.setSelectionRange(text.length, text.length); } catch (e) {}
      lastMasterPane = targetId;
      if (autoConvertEnabled) {
        scheduleAutoConvert(targetId, true);
      } else {
        panesInSync = inferPanesInSync();
        unsyncedSourceField = panesInSync ? null : targetId;
        syncAllKnownFieldStates();
        clearAllPaneLineMirrors(true);
        updateCount();
        saveDraft();
        refreshMainPaneMirror(targetId, false);
      }
    } finally {
      isProgrammaticEdit = false;
    }
    commitBothEdit(beforeLegacy, beforeUnicode, $("legacy_text").value, $("unicode_text").value, targetId, beforeLatinSpans, legacyLatinSpans);
  } else {
    const start = routed ? targetEl.value.length : origStart;
    const end = routed ? targetEl.value.length : origEnd;
    const shouldReplaceRouted = routed && (!textarea.value.trim() || origSelectedAll) && autoConvertEnabled;
    const beforeSnap = {
      value: targetEl.value,
      latinSpans: targetId === "legacy_text" ? normalizeLatinSpans(legacyLatinSpans, targetEl.value.length) : null,
      selStart: shouldReplaceRouted ? 0 : start,
      selEnd: shouldReplaceRouted ? targetEl.value.length : end
    };
    isProgrammaticEdit = true;
    try {
      if (shouldReplaceRouted) {
        if (targetEl.value.trim()) saveRecentDraft();
        if (targetId === "legacy_text") legacyLatinSpans = [];
        targetEl.value = text;
        try { targetEl.setSelectionRange(text.length, text.length); } catch (e) {}
      } else {
        const prefix = (routed && targetEl.value && !/\s$/.test(targetEl.value)) ? "\n" : "";
        targetEl.setRangeText(prefix + text, start, end, "end");
        if (targetId === "legacy_text") {
          legacyLatinSpans = shiftLatinSpansForEdit(legacyLatinSpans, beforeSnap.value, targetEl.value, start, end);
        }
      }
      lastMasterPane = targetId;
      if (autoConvertEnabled) {
        scheduleAutoConvert(targetId, true);
      } else {
        panesInSync = inferPanesInSync();
        unsyncedSourceField = panesInSync ? null : targetId;
        syncKnownFieldState(targetId);
        clearAllPaneLineMirrors(false);
        updateCount();
        saveDraft();
        refreshMainPaneMirror(targetId, false);
      }
    } finally {
      isProgrammaticEdit = false;
    }
    commitFieldEdit(targetId, beforeSnap, {
      value: targetEl.value,
      latinSpans: targetId === "legacy_text" ? normalizeLatinSpans(legacyLatinSpans, targetEl.value.length) : null,
      selStart: targetEl.selectionStart ?? targetEl.value.length,
      selEnd: targetEl.selectionEnd ?? targetEl.value.length
    });
  }

  if (routed && (document.body.classList.contains("kb-focus-legacy") || document.body.classList.contains("kb-focus-unicode"))) {
    setMobileFocusMode(targetId);
  }
  targetEl.focus();
  if (routed && isOppositePaneVisible(targetId)) {
    refreshMainPaneMirror(targetId, false);
  }

  const otherId = otherPaneId(targetId);
  const targetLabel = targetId === "unicode_text" ? "Unicode" : "DevLys 010";
  const otherLabel = otherId === "unicode_text" ? "Unicode" : "DevLys 010";

  if (autoConvertEnabled && $(otherId) && $(otherId).value) {
    let msg = `Converted to ${otherLabel}`;
    if (routed) {
      msg = `Detected ${targetLabel} — converted to ${otherLabel}`;
    } else if (replacedStale) {
      msg = `Replaced previous draft · Converted to ${otherLabel}`;
    }
    flash(msg, {
      actionLabel: "Copy",
      onAction: () => {
        flushAutoConvert();
        const outBtn = document.querySelector(`[data-copy="${otherId}"]`);
        const val = $(otherId).value;
        const richHtml = otherId === "legacy_text" ? buildRichHtmlForDevlys(val, legacyLatinSpans) : null;
        copyValue(val, outBtn, { label: `Copied ${otherLabel}`, richHtml, clearTarget: "main" });
      },
      duration: 4200
    });
  } else if (routed) {
    flash(`Detected ${targetLabel} — placed in ${targetLabel} box`);
  } else if (replacedStale) {
    flash("Replaced previous draft", {
      actionLabel: "Undo",
      onAction: () => {
        hideToast();
        performUndo();
      },
      duration: 4200
    });
  } else {
    flash("Pasted");
  }
}

async function pasteIntoTextarea(textarea) {
  if (!textarea) return;
  try {
    const text = await navigator.clipboard.readText();
    if (!text) {
      flash("Clipboard is empty");
      return;
    }
    applyPastedTextToField(textarea, text);
  } catch (error) {
    flash("Allow clipboard access, then try Paste again");
    textarea.focus();
  }
}

function clearAllTextareas() {
  draftNeedsFreshStart = false;
  lastMismatchToast = { field: null, value: "" };
  if (autoConvertEnabled) flushAutoConvert();
  cancelPendingConversions();
  if (!$("legacy_text").value && !$("unicode_text").value) return;
  saveRecentDraft();
  mainHistory.flush();
  const activeId = (document.activeElement && (document.activeElement.id === "legacy_text" || document.activeElement.id === "unicode_text"))
    ? document.activeElement.id
    : lastMasterPane;
  const beforeLegacy = $("legacy_text").value;
  const beforeUnicode = $("unicode_text").value;
  const beforeLatinSpans = normalizeLatinSpans(legacyLatinSpans, beforeLegacy.length);
  isProgrammaticEdit = true;
  try {
    $("legacy_text").value = "";
    $("unicode_text").value = "";
    legacyLatinSpans = [];
    panesInSync = true;
    unsyncedSourceField = null;
    syncAllKnownFieldStates();
    clearAllPaneLineMirrors(true);
    updateCount();
    saveDraft();
  } finally {
    isProgrammaticEdit = false;
  }
  commitBothEdit(beforeLegacy, beforeUnicode, "", "", activeId, beforeLatinSpans, []);
  restoreMobileFocusIfNeeded();
  flash("Cleared — tap Undo to restore");
}

function clearTextarea(textarea) {
  if (!textarea) return;
  if (textarea.id !== "fullEditor" && autoConvertEnabled) {
    clearAllTextareas();
    return;
  }
  if (!textarea.value) return;

  const beforeSnap = {
    value: textarea.value,
    latinSpans: textarea.id === "legacy_text" ? normalizeLatinSpans(legacyLatinSpans, textarea.value.length) : null,
    selStart: textarea.selectionStart ?? textarea.value.length,
    selEnd: textarea.selectionEnd ?? textarea.value.length
  };
  if (textarea.id === "fullEditor") {
    editorHistory.flush(() => captureEditorState());
  } else {
    draftNeedsFreshStart = false;
    lastMismatchToast = { field: null, value: "" };
    cancelPendingConversions();
    saveRecentDraft();
    mainHistory.flush();
  }
  isProgrammaticEdit = true;
  try {
    textarea.value = "";
    if (textarea.id === "fullEditor") {
      editorLatinSpans = [];
      preComposeEditorState = null;
      handleEditorScriptSync(lastKnownEditorState, false);
      syncKnownEditorState();
      editorCount();
      if (isEditorFindOpen()) updateEditorFindMatches(false);
    } else {
      if (textarea.id === "legacy_text") legacyLatinSpans = [];
      panesInSync = inferPanesInSync();
      unsyncedSourceField = panesInSync ? null : textarea.id;
      syncKnownFieldState(textarea.id);
      clearAllPaneLineMirrors(true);
      updateCount();
      saveDraft();
    }
  } finally {
    isProgrammaticEdit = false;
  }
  if (textarea.id === "fullEditor") {
    commitEditorSnapshot();
  } else {
    commitFieldEdit(textarea.id, beforeSnap, { value: "", latinSpans: textarea.id === "legacy_text" ? [] : null, selStart: 0, selEnd: 0 });
    restoreMobileFocusIfNeeded(textarea.id);
  }
  flash("Cleared — tap Undo to restore");
}

function enableTabAsSpaces(textarea) {
  textarea.addEventListener("keydown", function (event) {
    // Allow Shift+Tab to move focus normally for keyboard accessibility (WCAG 2.1.2)
    if (event.key !== "Tab" || event.shiftKey) return;
    event.preventDefault();
    if (this.id === "fullEditor") {
      editorHistory.flush(() => captureEditorState());
    } else {
      mainHistory.flush();
    }
    const beforeSnap = {
      value: this.value,
      latinSpans: this.id === "legacy_text" ? normalizeLatinSpans(legacyLatinSpans, this.value.length) : null,
      selStart: this.selectionStart ?? this.value.length,
      selEnd: this.selectionEnd ?? this.value.length
    };
    isProgrammaticEdit = true;
    try {
      this.setRangeText("    ", this.selectionStart, this.selectionEnd, "end");
      if (this.id === "legacy_text") {
        legacyLatinSpans = shiftLatinSpansForEdit(
          legacyLatinSpans,
          beforeSnap.value,
          this.value,
          beforeSnap.selStart,
          beforeSnap.selEnd
        );
      }
      if (this.id === "fullEditor") {
        if (activeField === "legacy_text" && editorLatinSpans.length) {
          editorLatinSpans = shiftLatinSpansForEdit(editorLatinSpans, beforeSnap.value, this.value, beforeSnap.selStart, beforeSnap.selEnd);
        }
        syncKnownEditorState();
        editorCount();
        if (isEditorFindOpen()) updateEditorFindMatches(false);
      } else {
        lastQuickViewInputTs = Date.now();
        lastManualScrollTs = 0;
        syncKnownFieldState(this.id);
        updateCount({ syncQuickView: false });
        scheduleSaveDraft();
        if (autoConvertEnabled) {
          scheduleAutoConvert(this.id);
        } else {
          markPanesUnsynced(this.id);
        }
      }
    } finally {
      isProgrammaticEdit = false;
    }
    if (this.id === "fullEditor") {
      commitEditorSnapshot();
    } else {
      commitFieldEdit(this.id, beforeSnap, {
        value: this.value,
        latinSpans: this.id === "legacy_text" ? normalizeLatinSpans(legacyLatinSpans, this.value.length) : null,
        selStart: this.selectionStart ?? this.value.length,
        selEnd: this.selectionEnd ?? this.value.length
      });
    }
  });
}

function applyTheme(theme, save = true) {
  const dark = theme === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const button = $("themeToggle");
  button.setAttribute("aria-pressed", String(dark));
  button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  $("themeLabel").textContent = dark ? "Light" : "Dark";
  $("themeIcon").textContent = dark ? "☀" : "☾";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = dark ? "#091b2e" : "#f6faff";
  if (save) {
    try { localStorage.setItem(THEME_KEY, dark ? "dark" : "light"); } catch (error) {}
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light", false);
  $("themeToggle").addEventListener("click", () =>
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark")
  );
  $("lockBtn").addEventListener("click", lockApp);

  try {
    const savedSize = localStorage.getItem(EDITOR_SIZE_KEY);
    if (savedSize && EDITOR_FONT_SIZES[savedSize]) {
      currentEditorSize = savedSize;
    }
  } catch (e) {}
  applyEditorFontSize(currentEditorSize, false);

  try {
    const savedQuickView = localStorage.getItem(QUICKVIEW_PREF_KEY);
    quickViewPreferred = savedQuickView === null ? true : savedQuickView === "1";
  } catch (e) {
    quickViewPreferred = true;
  }

  try {
    const savedAuto = localStorage.getItem(AUTOCONVERT_KEY);
    applyAutoConvert(savedAuto === null ? true : savedAuto === "1", false);
  } catch (e) {
    applyAutoConvert(true, false);
  }
  bindKeepMobileFocus($("autoConvert"));
  $("autoConvert").addEventListener("click", () => {
    applyAutoConvert(!autoConvertEnabled);
    restoreMobileFocusIfNeeded();
    flash(autoConvertEnabled ? "Auto-convert On" : "Auto-convert Off");
  });

  $("togglePwd").addEventListener("click", () => {
    const input = $("pwd");
    const nextVisible = input.type === "password";
    const start = input.selectionStart;
    const end = input.selectionEnd;
    setPasswordVisible(nextVisible);
    input.focus();
    if (typeof start === "number" && typeof end === "number") {
      try { input.setSelectionRange(start, end); } catch (e) {}
    }
  });

  $("passwordOpen").addEventListener("click", checkPassword);
  $("pwd").addEventListener("keydown", e => {
    syncCapsLockState(e);
    if (e.key === "Enter") {
      e.preventDefault();
      checkPassword();
    }
  });
  $("pwd").addEventListener("keyup", e => {
    syncCapsLockState(e);
  });
  $("pwd").addEventListener("input", e => {
    syncCapsLockState(e);
  });
  const syncPasswordOverlayPosition = () => {
    setAppHeight();
    const overlay = $("passwordOverlay");
    if (overlay && overlay.style.display !== "none") {
      overlay.scrollTop = overlay.scrollHeight;
    }
  };
  $("pwd").addEventListener("focus", e => {
    syncCapsLockState(e);
    syncPasswordOverlayPosition();
    setTimeout(syncPasswordOverlayPosition, 120);
    setTimeout(syncPasswordOverlayPosition, 300);
  });
  $("pwd").addEventListener("blur", () => {
    setCapsLockActive(false);
    setTimeout(setAppHeight, 120);
  });

  bindKeepMobileFocus($("toastAction"));
  $("toastAction").addEventListener("click", () => {
    if (typeof toastActionHandler === "function") {
      toastActionHandler();
      restoreMobileFocusIfNeeded();
    }
  });

  $("legacy_text").addEventListener("input", e => {
    draftNeedsFreshStart = false;
    lastQuickViewInputTs = Date.now();
    lastManualScrollTs = 0;
    const prevSnap = { ...lastKnownFieldState.legacy_text, latinSpans: normalizeLatinSpans(legacyLatinSpans, lastKnownFieldState.legacy_text.value.length) };
    syncKnownFieldState("legacy_text");
    if (!isProgrammaticEdit) {
      legacyLatinSpans = shiftLatinSpansForEdit(
        legacyLatinSpans,
        prevSnap.value,
        lastKnownFieldState.legacy_text.value,
        prevSnap.selStart,
        prevSnap.selEnd
      );
    }
    const nextSnap = { ...lastKnownFieldState.legacy_text, latinSpans: normalizeLatinSpans(legacyLatinSpans, lastKnownFieldState.legacy_text.value.length) };
    updateCount({ syncQuickView: false });
    scheduleSaveDraft();
    if (!isProgrammaticEdit) {
      if (autoConvertEnabled) {
        scheduleAutoConvert("legacy_text");
      } else {
        markPanesUnsynced("legacy_text");
        scheduleMainMismatchCheck("legacy_text");
      }
      mainHistory.recordTyping("legacy_text", prevSnap, nextSnap, e, updateUndoButtons);
      updateUndoButtons();
    }
  });
  $("unicode_text").addEventListener("input", e => {
    draftNeedsFreshStart = false;
    lastQuickViewInputTs = Date.now();
    lastManualScrollTs = 0;
    const prevSnap = { ...lastKnownFieldState.unicode_text };
    syncKnownFieldState("unicode_text");
    const nextSnap = { ...lastKnownFieldState.unicode_text };
    updateCount({ syncQuickView: false });
    scheduleSaveDraft();
    if (!isProgrammaticEdit) {
      if (autoConvertEnabled) {
        scheduleAutoConvert("unicode_text");
      } else {
        markPanesUnsynced("unicode_text");
        scheduleMainMismatchCheck("unicode_text");
      }
      mainHistory.recordTyping("unicode_text", prevSnap, nextSnap, e, updateUndoButtons);
      updateUndoButtons();
    }
  });
  $("fullEditor").addEventListener("scroll", () => {
    if (isEditorFindOpen() && editorFindMatches.length > 0) {
      syncEditorHighlightsScroll();
    }
  }, { passive: true });
  $("fullEditor").addEventListener("compositionstart", () => {
    preComposeEditorState = { ...lastKnownEditorState };
  });
  $("fullEditor").addEventListener("click", () => {
    if (!preComposeEditorState) syncKnownEditorState();
  });
  $("fullEditor").addEventListener("keyup", e => {
    if (NAV_KEYS.has(e.key) && !preComposeEditorState) {
      syncKnownEditorState();
    }
  });
  $("fullEditor").addEventListener("input", e => {
    if (isProgrammaticEdit) {
      editorCount();
      return;
    }
    if (e.isComposing) {
      editorCount();
      // Hold off recording mixed DevLys+Unicode or tracked-span edits mid-composition until compositionend shifts/upgrades cleanly
      const holdForCompositionEnd = activeField === "legacy_text" &&
        (HAS_DEVANAGARI_RE.test($("fullEditor").value) || editorLatinSpans.length > 0);
      if (!holdForCompositionEnd) {
        editorHistory.recordTyping(() => captureEditorState(), e, "fullEditor", updateUndoButtons, activeField === "legacy_text");
        updateUndoButtons();
      }
      return;
    }
    const prevSnap = { ...lastKnownEditorState };
    if (activeField === "legacy_text" && editorLatinSpans.length) {
      editorLatinSpans = shiftLatinSpansForEdit(editorLatinSpans, prevSnap.value, $("fullEditor").value, prevSnap.selStart, prevSnap.selEnd);
    }
    handleEditorScriptSync(prevSnap, e.inputType === "insertFromPaste");
    if (activeField !== "legacy_text") editorLatinSpans = [];
    syncKnownEditorState();
    editorCount();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
    editorHistory.recordTyping(() => captureEditorState(), e, "fullEditor", updateUndoButtons, activeField === "legacy_text", prevSnap);
    updateUndoButtons();
  });
  $("fullEditor").addEventListener("compositionend", () => {
    if (isProgrammaticEdit) return;
    const baseSnap = preComposeEditorState || { ...lastKnownEditorState };
    preComposeEditorState = null;
    let spansShifted = false;
    if (activeField === "legacy_text" && editorLatinSpans.length) {
      editorLatinSpans = shiftLatinSpansForEdit(
        editorLatinSpans,
        baseSnap.value,
        $("fullEditor").value,
        baseSnap.selStart,
        baseSnap.selEnd
      );
      spansShifted = true;
    }
    const upgraded = handleEditorScriptSync(baseSnap, false);
    if (activeField !== "legacy_text") editorLatinSpans = [];
    syncKnownEditorState();
    editorCount();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
    if (upgraded || spansShifted) {
      editorHistory.commit(captureEditorState());
      updateUndoButtons();
    } else if (!editorHistory.pending) {
      editorHistory.replaceCurrent(captureEditorState());
    }
  });

  bindKeepMobileFocus($("toUnicode"));
  bindKeepMobileFocus($("toLegacy"));
  bindKeepMobileFocus($("clear"));
  $("toUnicode").addEventListener("click", () => runManualConvert("legacy_text"));
  $("toLegacy").addEventListener("click", () => runManualConvert("unicode_text"));
  $("clear").addEventListener("click", clearAllTextareas);

  $("recentBtn").addEventListener("click", openRecentModal);
  if ($("saveDraftBtn")) {
    bindKeepMobileFocus($("saveDraftBtn"));
    $("saveDraftBtn").addEventListener("click", () => {
      saveMainDraftSnapshot();
      restoreMobileFocusIfNeeded();
    });
  }
  $("recentClose").addEventListener("click", () => closeRecentModal());
  $("recentOverlay").addEventListener("click", e => {
    if (e.target === $("recentOverlay")) closeRecentModal();
  });
  $("recentClearAll").addEventListener("click", () => {
    const backup = loadRecentDrafts();
    if (backup.length === 0) return;
    try { localStorage.removeItem(RECENT_KEY); } catch (e) {}
    renderRecentList();
    flash("Recent history cleared", {
      actionLabel: "Undo",
      onAction: () => {
        hideToast();
        restoreRecentDraftsList(backup, "Recent history restored");
      },
      duration: 5000
    });
  });
  bindKeepMobileFocus($("undo"));
  bindKeepMobileFocus($("redo"));
  $("undo").addEventListener("click", () => performUndo(false));
  $("redo").addEventListener("click", () => performRedo(false));

  document.querySelectorAll("[data-clear]").forEach(b => {
    if (b.dataset.clear !== "fullEditor") {
      bindKeepMobileFocus(b);
    }
    b.addEventListener("click", () => clearTextarea($(b.dataset.clear)));
  });
  document.querySelectorAll("[data-paste]").forEach(b => {
    if (b.dataset.paste !== "fullEditor") {
      bindKeepMobileFocus(b);
    }
    b.addEventListener("click", () => pasteIntoTextarea($(b.dataset.paste)));
  });
  document.querySelectorAll("[data-copy]").forEach(b => {
    if (b.dataset.copy !== "fullEditor") {
      bindKeepMobileFocus(b);
    }
    b.addEventListener("click", () => {
      const targetId = b.dataset.copy;
      if (targetId === "fullEditor") flushPendingEditorCompositionUpgrade();
      else flushAutoConvert();
      const label = targetId === "unicode_text" ? "Copied Unicode" : (targetId === "legacy_text" ? "Copied DevLys 010" : "Copied");
      const val = $(targetId).value;
      const richHtml = targetId === "legacy_text"
        ? buildRichHtmlForDevlys(val, legacyLatinSpans)
        : (targetId === "fullEditor" && activeField === "legacy_text" ? buildRichHtmlForDevlys(val, editorLatinSpans) : null);
      copyValue(val, b, {
        label,
        richHtml,
        clearTarget: targetId === "fullEditor" ? "fullEditor" : "main"
      });
    });
  });
  document.querySelectorAll("[data-share]").forEach(b => {
    bindKeepMobileFocus(b);
    b.addEventListener("click", () => {
      flushAutoConvert();
      shareText($(b.dataset.share).value);
    });
  });
  document.querySelectorAll("[data-expand]").forEach(b =>
    b.addEventListener("click", () => openEditor(b.dataset.expand))
  );

  // Mobile Quick View controls (preserve mobile virtual keyboard focus across taps)
  document.querySelectorAll("[data-quick-view]").forEach(b => {
    bindKeepMobileFocus(b);
    b.addEventListener("click", () => {
      setQuickViewOpen(!quickViewOpen, true);
      restoreMobileFocusIfNeeded();
    });
  });
  bindKeepMobileFocus($("quickViewClose"));
  $("quickViewClose").addEventListener("click", () => {
    setQuickViewOpen(false, true);
    restoreMobileFocusIfNeeded();
  });
  bindKeepMobileFocus($("quickViewCopy"));
  $("quickViewCopy").addEventListener("click", () => {
    flushAutoConvert();
    const targetId = activeMobileField === "legacy_text" ? "unicode_text" : "legacy_text";
    const label = targetId === "unicode_text" ? "Copied Unicode" : "Copied DevLys 010";
    const val = $(targetId).value;
    const richHtml = targetId === "legacy_text" ? buildRichHtmlForDevlys(val, legacyLatinSpans) : null;
    copyValue(val, $("quickViewCopy"), { label, richHtml, clearTarget: "main" });
  });
  // Cancel any in-flight scroll glide if user manually touches/scrolls inside QuickView
  $("quickViewContent").addEventListener("touchstart", cancelQuickViewScrollAnim, { passive: true });
  $("quickViewContent").addEventListener("wheel", cancelQuickViewScrollAnim, { passive: true });

  $("editorBack").addEventListener("click", discardAndCloseEditor);
  $("editorDone").addEventListener("click", saveAndCloseEditor);
  $("editorConvert").addEventListener("click", convertFromEditor);
  [$("editorUndo"), $("editorRedo")].forEach(btn => {
    if (!btn) return;
    btn.addEventListener("mousedown", e => {
      const vh = Math.round(window.visualViewport ? window.visualViewport.height : window.innerHeight);
      if (window.innerWidth >= 900 || isVirtualKeyboardOpen(vh)) {
        e.preventDefault();
      }
    });
    btn.addEventListener("touchstart", () => {
      const vh = Math.round(window.visualViewport ? window.visualViewport.height : window.innerHeight);
      if (isVirtualKeyboardOpen(vh) && document.activeElement === $("fullEditor")) {
        keepFocusTap = { field: "fullEditor", ts: Date.now() };
      }
    }, { passive: true });
  });
  $("editorUndo").addEventListener("click", () => performEditorUndo(false));
  $("editorRedo").addEventListener("click", () => performEditorRedo(false));
  if ($("editorSaveDraftBtn")) $("editorSaveDraftBtn").addEventListener("click", saveEditorDraftSnapshot);
  $("editorShare").addEventListener("click", () => shareText($("fullEditor").value));
  $("editorFindBtn").addEventListener("click", () => {
    if (isEditorFindOpen()) {
      closeEditorFind(true);
    } else {
      openEditorFind(false);
    }
  });
  $("editorFindClose").addEventListener("click", () => closeEditorFind(true));
  $("editorReplaceToggle").addEventListener("mousedown", e => e.preventDefault());
  $("editorReplaceToggle").addEventListener("click", () => {
    const isOpen = !$("editorReplaceRow").hidden;
    setEditorReplaceOpen(!isOpen);
    if (!isOpen && $("editorReplaceInput")) {
      $("editorReplaceInput").focus();
    }
  });
  [$("editorFindPrev"), $("editorFindNext"), $("editorReplaceOne"), $("editorReplaceAll")].forEach(btn => {
    if (btn) btn.addEventListener("mousedown", e => e.preventDefault());
  });
  $("editorFindPrev").addEventListener("click", () => stepEditorFindMatch(-1));
  $("editorFindNext").addEventListener("click", () => stepEditorFindMatch(1));
  $("editorReplaceOne").addEventListener("click", replaceCurrentEditorMatch);
  $("editorReplaceAll").addEventListener("click", replaceAllEditorMatches);

  ["editorFindInput", "editorReplaceInput"].forEach(inputId => {
    const el = $(inputId);
    if (!el) return;
    const st = findInputStates[inputId];
    el.addEventListener("focus", () => {
      applyFindInputStyle(el);
      syncFindInputKnownState(el);
      editorCount();
    });
    el.addEventListener("click", () => {
      if (!st.preCompose) syncFindInputKnownState(el);
    });
    el.addEventListener("keyup", e => {
      if (NAV_KEYS.has(e.key) && !st.preCompose) syncFindInputKnownState(el);
    });
    el.addEventListener("compositionstart", () => {
      st.preCompose = { ...st.lastSnap };
    });
    el.addEventListener("input", e => {
      if (e.isComposing) {
        const wasLegacy = st.script === "legacy" || (st.script === null && activeField === "legacy_text");
        if (wasLegacy && HAS_DEVANAGARI_RE.test(el.value)) {
          return;
        }
        if (inputId === "editorFindInput") updateEditorFindMatches(true);
        return;
      }
      const prevSnap = { ...st.lastSnap };
      syncFindInputScript(el, prevSnap);
      syncFindInputKnownState(el);
      if (inputId === "editorFindInput") {
        updateEditorFindMatches(true);
      }
    });
    el.addEventListener("compositionend", () => {
      const baseSnap = st.preCompose || { ...st.lastSnap };
      st.preCompose = null;
      syncFindInputScript(el, baseSnap);
      syncFindInputKnownState(el);
      if (inputId === "editorFindInput") {
        updateEditorFindMatches(true);
      }
    });
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        if (inputId === "editorFindInput") {
          stepEditorFindMatch(e.shiftKey ? -1 : 1);
        } else {
          replaceCurrentEditorMatch();
        }
      }
    });
  });

  document.addEventListener("keyup", e => {
    if (e.key === "CapsLock" && $("passwordOverlay") && $("passwordOverlay").style.display !== "none") {
      syncCapsLockState(e);
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "CapsLock" && $("passwordOverlay") && $("passwordOverlay").style.display !== "none") {
      syncCapsLockState(e);
    }
    const recentOpen = $("recentOverlay").classList.contains("open");
    const editorOpen = $("editorOverlay").classList.contains("open");
    if (e.key === "Escape") {
      if (recentOpen) {
        closeRecentModal();
        return;
      }
      if (editorOpen) {
        if (isEditorFindOpen()) {
          closeEditorFind(true);
        } else {
          discardAndCloseEditor();
        }
        return;
      }
    }
    if (!isUnlocked() || recentOpen) return;
    const mod = e.ctrlKey || e.metaKey;
    if (!mod || e.altKey) return;
    const key = e.key.toLowerCase();
    const focusedId = document.activeElement ? document.activeElement.id : "";
    const inFindInput = focusedId === "editorFindInput" || focusedId === "editorReplaceInput";
    if (key === "s" && !e.shiftKey) {
      e.preventDefault();
      if (editorOpen) saveEditorDraftSnapshot();
      else saveMainDraftSnapshot();
      return;
    }
    if (editorOpen && key === "f") {
      e.preventDefault();
      openEditorFind(false);
      return;
    }
    if (editorOpen && key === "h") {
      e.preventDefault();
      openEditorFind(true);
      return;
    }
    if (key === "z" && !e.shiftKey) {
      if (inFindInput) return;
      e.preventDefault();
      if (editorOpen) performEditorUndo(true);
      else performUndo(true);
    } else if (key === "y" || (key === "z" && e.shiftKey)) {
      if (inFindInput) return;
      e.preventDefault();
      if (editorOpen) performEditorRedo(true);
      else performRedo(true);
    } else if (key === "enter") {
      if (inFindInput) return;
      e.preventDefault();
      if (editorOpen) {
        convertFromEditor();
      } else if (document.activeElement && document.activeElement.id === "unicode_text") {
        $("toLegacy").click();
      } else {
        $("toUnicode").click();
      }
    } else if (key === "c" && e.shiftKey) {
      e.preventDefault();
      if (editorOpen) {
        flushPendingEditorCompositionUpgrade();
        const edBtn = document.querySelector('[data-copy="fullEditor"]');
        const val = $("fullEditor").value;
        const richHtml = activeField === "legacy_text" ? buildRichHtmlForDevlys(val, editorLatinSpans) : null;
        copyValue(val, edBtn, { label: "Copied", richHtml, clearTarget: "fullEditor" });
      } else {
        flushAutoConvert();
        const activeId = (document.activeElement && (document.activeElement.id === "legacy_text" || document.activeElement.id === "unicode_text"))
          ? document.activeElement.id
          : lastMasterPane;
        const outputId = otherPaneId(activeId || "legacy_text");
        const outLabel = outputId === "unicode_text" ? "Unicode" : "DevLys 010";
        const outBtn = document.querySelector(`[data-copy="${outputId}"]`);
        const val = $(outputId).value;
        const richHtml = outputId === "legacy_text" ? buildRichHtmlForDevlys(val, legacyLatinSpans) : null;
        copyValue(val, outBtn, { label: `Copied ${outLabel}`, richHtml, clearTarget: "main" });
      }
    } else if (key === "e" && !e.shiftKey) {
      e.preventDefault();
      if (editorOpen) {
        saveAndCloseEditor();
      } else {
        const target = (document.activeElement && document.activeElement.id === "unicode_text") ? "unicode_text" : "legacy_text";
        openEditor(target);
      }
    }
  });

  document.querySelectorAll("[data-size]").forEach(b =>
    b.addEventListener("click", () => applyEditorFontSize(b.dataset.size))
  );

  ["legacy_text", "unicode_text", "fullEditor"].forEach(id => enableTabAsSpaces($(id)));
  ["legacy_text", "unicode_text"].forEach(id => {
    const el = $(id);
    el.addEventListener("focus", () => {
      lastMasterPane = id;
      syncKnownFieldState(id);
      updateMainStatusBar();
      const ownCard = cardForPane(id);
      if (ownCard && ownCard.classList.contains("pane-synced")) {
        clearPaneLineMirror(id, false);
      }
      setAppHeight();
      setTimeout(setAppHeight, 120);
      if (isOppositePaneVisible(id)) {
        schedulePaneSync(id, "caret", true);
      }
    });
    el.addEventListener("blur", () => {
      clearTimeout(kbFocusBlurTimer);
      const keepTapActive = (Date.now() - keepFocusTap.ts) < 400;
      kbFocusBlurTimer = setTimeout(setAppHeight, keepTapActive ? 260 : 140);
      const otherMirror = $(mirrorIdForPane(otherPaneId(id)));
      if (otherMirror && paneLineMirrorState.targetId === otherPaneId(id)) {
        setSyncedActiveLine(otherMirror, paneLineMirrorState, -1);
      }
      setTimeout(updateMainStatusBar, 0);
    });

    // Passive 1:1 mirror view interactions (scroll syncs master 1:1; click/tap switches to live editing)
    const mirrorEl = $(mirrorIdForPane(id));
    if (mirrorEl) {
      let touchDragMoved = false;
      let touchStartY = 0;
      let lastTouchTs = 0;
      const markMirrorScroll = () => {
        const now = Date.now();
        cancelElementScrollAnim(mirrorEl);
        programmaticScrollMeta.delete(mirrorEl);
        paneScrollMaster = { id: mirrorEl.id, ts: now };
      };
      mirrorEl.addEventListener("wheel", markMirrorScroll, { passive: true });
      mirrorEl.addEventListener("touchstart", e => {
        lastTouchTs = Date.now();
        touchDragMoved = false;
        touchStartY = (e.touches && e.touches[0]) ? e.touches[0].clientY : 0;
        markMirrorScroll();
      }, { passive: true });
      mirrorEl.addEventListener("touchmove", e => {
        if (e.touches && e.touches[0] && Math.abs(e.touches[0].clientY - touchStartY) > 5) {
          touchDragMoved = true;
        }
        markMirrorScroll();
      }, { passive: true });
      mirrorEl.addEventListener("scroll", () => {
        if (isProgrammaticScrollEvent(mirrorEl)) return;
        const now = Date.now();
        const masterId = otherPaneId(id);
        if (paneScrollMaster.id === masterId && (now - paneScrollMaster.ts) < 220) {
          return;
        }
        paneScrollMaster = { id: mirrorEl.id, ts: now };
        syncSourceFromPassiveMirrorScroll(id);
      }, { passive: true });
      mirrorEl.addEventListener("mousedown", e => {
        // Let touch taps go through click so mobile virtual keyboards open reliably
        if ((Date.now() - lastTouchTs) < 600) return;
        const rect = mirrorEl.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        // Ignore clicks on the vertical scrollbar track/thumb so users can drag the scrollbar freely
        if (e.button !== 0 || relX > mirrorEl.clientWidth) {
          markMirrorScroll();
          return;
        }
        e.preventDefault();
        activatePaneForEditing(id, e);
      });
      mirrorEl.addEventListener("click", e => {
        if (touchDragMoved) {
          touchDragMoved = false;
          return;
        }
        if (cardForPane(id) && cardForPane(id).classList.contains("pane-synced")) {
          activatePaneForEditing(id, e);
        }
      });
    }
    const markManualScroll = () => {
      const now = Date.now();
      cancelElementScrollAnim(el);
      programmaticScrollMeta.delete(el);
      paneScrollMaster = { id, ts: now };
      if (quickViewOpen && activeMobileField === id) {
        lastManualScrollTs = now;
      }
    };
    el.addEventListener("pointerdown", markManualScroll, { passive: true });
    el.addEventListener("touchstart", markManualScroll, { passive: true });
    el.addEventListener("touchmove", markManualScroll, { passive: true });
    el.addEventListener("wheel", markManualScroll, { passive: true });
    el.addEventListener("scroll", () => {
      if (isProgrammaticScrollEvent(el)) return;
      const now = Date.now();
      if (quickViewOpen && activeMobileField === id) {
        if (!panesInSync) return;
        const manualScroll = (now - lastManualScrollTs) < 1500;
        const waitingOnTypingPause = Boolean(autoConvertTimer || (now - lastQuickViewInputTs) < (QUICKVIEW_PAUSE_MS + 60));
        if (manualScroll || !waitingOnTypingPause) {
          scheduleQuickViewScroll("scroll");
        }
        return;
      }
      if (!isOppositePaneVisible(id)) return;
      const otherId = otherPaneId(id);
      const otherMirrorId = mirrorIdForPane(otherId);
      if ((paneScrollMaster.id === otherId || paneScrollMaster.id === otherMirrorId) && (now - paneScrollMaster.ts) < 220) {
        return;
      }
      const isMaster = paneScrollMaster.id === id && (now - paneScrollMaster.ts) < 1500;
      const waitingOnTypingPause = Boolean(
        autoConvertTimer || (now - lastQuickViewInputTs) < (QUICKVIEW_PAUSE_MS + 60)
      );
      if (isMaster || !waitingOnTypingPause) {
        paneScrollMaster = { id, ts: now };
        schedulePaneSync(id, "scroll");
      }
    }, { passive: true });
    el.addEventListener("paste", e => {
      if (isProgrammaticEdit) return;
      const text = e.clipboardData && e.clipboardData.getData("text/plain");
      if (!text) return;
      e.preventDefault();
      applyPastedTextToField(el, text);
    });
    el.addEventListener("click", () => {
      draftNeedsFreshStart = false;
      syncKnownFieldState(id);
      lastManualScrollTs = 0;
      if (!panesInSync) return;
      if (quickViewOpen && activeMobileField === id) {
        scheduleQuickViewScroll("caret");
      } else if (isOppositePaneVisible(id)) {
        schedulePaneSync(id, "caret");
      }
    });
    el.addEventListener("keyup", e => {
      if (!NAV_KEYS.has(e.key)) return;
      syncKnownFieldState(id);
      lastManualScrollTs = 0;
      if (!panesInSync) return;
      if (quickViewOpen && activeMobileField === id) {
        scheduleQuickViewScroll("caret");
      } else if (isOppositePaneVisible(id)) {
        schedulePaneSync(id, "caret");
      }
    });
  });

  document.addEventListener("selectionchange", () => {
    const active = document.activeElement;
    if (active && (active.id === "editorFindInput" || active.id === "editorReplaceInput")) {
      const st = findInputStates[active.id];
      if (st && !st.preCompose) {
        syncFindInputKnownState(active);
      }
      return;
    }
    if (active && active.id === "fullEditor") {
      if (!preComposeEditorState && !isProgrammaticEdit) {
        syncKnownEditorState();
        editorCount();
      }
      return;
    }
    if (!active || (active.id !== "legacy_text" && active.id !== "unicode_text")) return;
    if (!isProgrammaticEdit) {
      updateMainStatusBar();
    }
    // Stay calm while waiting for a typing pause to finish
    if (autoConvertTimer || (Date.now() - lastQuickViewInputTs) < (QUICKVIEW_PAUSE_MS + 60)) {
      return;
    }
    const start = active.selectionStart ?? -1;
    const end = active.selectionEnd ?? -1;
    if (
      lastSyncedCaret.field === active.id &&
      lastSyncedCaret.start === start &&
      lastSyncedCaret.end === end
    ) {
      return;
    }
    if (!panesInSync) return;
    lastManualScrollTs = 0;
    if (quickViewOpen && activeMobileField === active.id) {
      scheduleQuickViewScroll("caret");
    } else if (isOppositePaneVisible(active.id)) {
      schedulePaneSync(active.id, "caret");
    }
  });

  if (window.visualViewport) {
    visualViewport.addEventListener("resize", setAppHeight);
    visualViewport.addEventListener("scroll", setAppHeight);
  }
  window.addEventListener("resize", setAppHeight);

  // Only restore drafts into DOM after authentication
  let unlocked = false;
  try { unlocked = localStorage.getItem(AUTH_KEY) === "yes"; } catch (e) {}
  if (unlocked) {
    unlockAndResume();
  } else {
    syncInertState();
    $("pwd").focus();
  }

  window.addEventListener("pagehide", () => {
    if (isUnlocked()) {
      flushAutoConvert();
      saveDraft();
      saveRecentDraft();
    }
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      qvFontCalibrationCache = {};
      lastCalibratedPaneKey = "";
      invalidatePaneMirrors();
      qvLineRenderState.key = "";
      calibrateMainPanesTypography(true);
      if (quickViewOpen && activeMobileField) {
        updateQuickView(true, true);
      } else {
        refreshMainPaneMirror(lastMasterPane, true);
      }
    }).catch(() => {});
  }

  syncAllKnownFieldStates();
  calibrateMainPanesTypography(true);
  setAppHeight();
  updateCount();
  updateUndoButtons();
});

function showAppUpdatedToast() {
  flash("App updated — reload for latest version", {
    actionLabel: "Reload",
    onAction: () => {
      if (isUnlocked()) {
        flushAutoConvert();
        saveDraft();
        saveRecentDraft();
      }
      window.location.reload();
    },
    duration: 8000
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let updateNotified = false;
    const handleServiceWorkerUpdate = () => {
      if (updateNotified) return;
      updateNotified = true;
      if (isUnlocked()) {
        flushAutoConvert();
        saveDraft();
        showAppUpdatedToast();
      } else {
        pendingUpdateToast = true;
      }
    };

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (hadController) {
        handleServiceWorkerUpdate();
      }
    });

    navigator.serviceWorker.register("service-worker.js")
      .then(reg => {
        if (reg && reg.waiting && hadController) {
          handleServiceWorkerUpdate();
        }
      })
      .catch(() => {});
  });
}
