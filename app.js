const $ = id => document.getElementById(id);
const THEME_KEY = "rajyakaryahindi-theme";
const AUTOCONVERT_KEY = "rajyakaryahindi-autoconvert";
const EDITOR_SIZE_KEY = "rajyakaryahindi-editor-size";
const QUICKVIEW_PREF_KEY = "rajyakaryahindi-quickview";
const DRAFT_KEY = "rajyakaryahindi-draft";
const RECENT_KEY = "rajyakaryahindi-recent";
const SAVE_FORMAT_KEY = "rajyakaryahindi-save-format";
const EDITOR_AUTOSAVE_PREF_KEY = "rajyakaryahindi-editor-autosave";
const EDITOR_AUTOSAVE_DEBOUNCE_MS = 1500;
const RULER_PREF_KEY = "rajyakaryahindi-editor-ruler";
const EDITOR_VIEW_MODE_KEY = "rajyakaryahindi-editor-view-mode";
const CUSTOM_TEMPLATES_KEY = "rajyakaryahindi-custom-templates";
const MAX_CUSTOM_TEMPLATES = 25;
const MAX_RECENT = 10;
const MAX_HISTORY = 100;
const TYPING_PAUSE_MS = 600;
const SPACE_ONLY_RE = /^[ \u00A0]+$/;
const UNICODE_WORD_BREAK_RE = /[।॥.,?!;:\-()\[\]{}"'\/\\]/;
// Exact A4 PDF geometry (595pt x 842pt, standard 1-inch = 72pt = 25.4mm margins => 451pt printable width)
const DEFAULT_DOC_SIZE_PT = 12;
const UNICODE_EDITOR_LINE_HEIGHT = 1.50;
let devlysOpticalScale = 1.10;
let devlysWordSpacingEm = 0;
let editorDevlysMetricsCalibratedPx = 0;
const A4_WIDTH_PT = 595;
const A4_HEIGHT_PT = 842;
const A4_WIDTH_CM = 21.0;
const A4_HEIGHT_CM = 29.7;
const A4_MARGIN_CM = 2.54;
const A4_MARGIN_X_PT = 72;
const A4_MARGIN_TOP_PT = 72;
const A4_MARGIN_BOTTOM_PT = 72;
const A4_CONTENT_H_PT = A4_HEIGHT_PT - A4_MARGIN_TOP_PT - A4_MARGIN_BOTTOM_PT;
const A4_WIDTH_96DPI_PX = Math.round(A4_WIDTH_PT * (96 / 72));
const EDITOR_PT_SIZES = [10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36];
const VALID_ALIGNS = new Set(["left", "center", "right", "justify"]);
const VALID_RULES = new Set(["single", "double"]);
const VALID_VALIGNS = new Set(["top", "middle", "bottom"]);
const PT_PER_CM = 72 / 2.54;
const MM_PER_PT = 25.4 / 72;
const DEFAULT_MARGINS_PT = { top: 72, right: 72, bottom: 72, left: 72 };
const MARGIN_MIN_PT = 14;   // ~0.5 cm
const MARGIN_MAX_PT = 198;  // ~7.0 cm
const MARGIN_MIN_CONTENT_W_PT = 170; // ~6.0 cm minimum text column
const MARGIN_MIN_CONTENT_H_PT = 227; // ~8.0 cm minimum page body height
const MARGIN_PRESETS_PT = {
  normal:   { top: 72, right: 72, bottom: 72, left: 72 },
  narrow:   { top: 36, right: 36, bottom: 36, left: 36 },
  moderate: { top: 72, right: 54, bottom: 72, left: 54 },
  wide:     { top: 72, right: 113, bottom: 72, left: 113 }
};
const EDITOR_FONT_SIZES = {
  Fit: { factor: null },
  "75": { factor: 0.75 },
  "100": { factor: 1.0 },
  "125": { factor: 1.25 }
};
const LEGACY_EDITOR_SIZE_MAP = { S: "Fit", M: "Fit", L: "100", XL: "125" };
const STANDARD_TEMPLATES = {
  official_order: {
    id: "official_order",
    label: "Official Order (आदेश)",
    field: "legacy_text",
    richDoc: {
      "text": "dk;kZy; %\nØekad %                                                                                         fnukad %\n&  vkns'k %&\n        Jheku~ -------------------------------------------  ds vkns'k Øekad % ------------------------------------------- fnukad % ----------------------- fd vuqikyuk esa\n\nØ-la-\tdkfeZd uke e; in\t\t\tfo-fo-\n1\t2\t3\t4\t5\n1-\t\t\t\t\n2-\t\t\t\t\n3-\t\t\t\t\n",
      "blocks": [
        {
          "align": "left",
          "rule": "double",
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0
        },
        {
          "align": "left",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0
        },
        {
          "align": "center",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0
        },
        {
          "align": "left",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0
        },
        {
          "align": "left",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0
        },
        {
          "align": "left",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0
        },
        {
          "align": "left",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0
        },
        {
          "align": "left",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0
        },
        {
          "align": "left",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0
        },
        {
          "align": "left",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0
        },
        {
          "align": "center",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0
        }
      ],
      "runs": [
        {
          "start": 0,
          "end": 9,
          "bold": false,
          "italic": false,
          "underline": null,
          "size": 18
        },
        {
          "start": 115,
          "end": 127,
          "bold": false,
          "italic": false,
          "underline": "single",
          "size": null
        },
        {
          "start": 300,
          "end": 305,
          "bold": true,
          "italic": false,
          "underline": null,
          "size": null
        },
        {
          "start": 306,
          "end": 322,
          "bold": true,
          "italic": false,
          "underline": null,
          "size": null
        },
        {
          "start": 325,
          "end": 331,
          "bold": true,
          "italic": false,
          "underline": null,
          "size": null
        },
        {
          "start": 332,
          "end": 333,
          "bold": true,
          "italic": false,
          "underline": null,
          "size": null
        },
        {
          "start": 334,
          "end": 335,
          "bold": true,
          "italic": false,
          "underline": null,
          "size": null
        },
        {
          "start": 336,
          "end": 337,
          "bold": true,
          "italic": false,
          "underline": null,
          "size": null
        },
        {
          "start": 338,
          "end": 339,
          "bold": true,
          "italic": false,
          "underline": null,
          "size": null
        },
        {
          "start": 340,
          "end": 341,
          "bold": true,
          "italic": false,
          "underline": null,
          "size": null
        }
      ],
      "margins": {
        "top": 72,
        "right": 72,
        "bottom": 72,
        "left": 72
      },
      "items": [
        {
          "type": "p",
          "text": "dk;kZy; %",
          "align": "left",
          "rule": "double",
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0,
          "runs": [
            {
              "start": 0,
              "end": 9,
              "bold": false,
              "italic": false,
              "underline": null,
              "size": 18
            }
          ]
        },
        {
          "type": "p",
          "text": "Øekad %                                                                                         fnukad %",
          "align": "left",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0,
          "runs": []
        },
        {
          "type": "p",
          "text": "&  vkns'k %&",
          "align": "center",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0,
          "runs": [
            {
              "start": 0,
              "end": 12,
              "bold": false,
              "italic": false,
              "underline": "single",
              "size": null
            }
          ]
        },
        {
          "type": "p",
          "text": "        Jheku~ -------------------------------------------  ds vkns'k Øekad % ------------------------------------------- fnukad % ----------------------- fd vuqikyuk esa",
          "align": "left",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0,
          "runs": []
        },
        {
          "type": "p",
          "text": "",
          "align": "left",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0,
          "runs": []
        },
        {
          "type": "table",
          "wrap": true,
          "rows": [
            [
              {
                "text": "Ø-la-",
                "align": "center",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": [
                  {
                    "start": 0,
                    "end": 5,
                    "bold": true,
                    "italic": false,
                    "underline": null,
                    "size": null
                  }
                ]
              },
              {
                "text": "dkfeZd uke e; in",
                "align": "center",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": [
                  {
                    "start": 0,
                    "end": 16,
                    "bold": true,
                    "italic": false,
                    "underline": null,
                    "size": null
                  }
                ]
              },
              {
                "text": "",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              },
              {
                "text": "",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              },
              {
                "text": "fo-fo-",
                "align": "center",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": [
                  {
                    "start": 0,
                    "end": 6,
                    "bold": true,
                    "italic": false,
                    "underline": null,
                    "size": null
                  }
                ]
              }
            ],
            [
              {
                "text": "1",
                "align": "center",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": [
                  {
                    "start": 0,
                    "end": 1,
                    "bold": true,
                    "italic": false,
                    "underline": null,
                    "size": null
                  }
                ]
              },
              {
                "text": "2",
                "align": "center",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": [
                  {
                    "start": 0,
                    "end": 1,
                    "bold": true,
                    "italic": false,
                    "underline": null,
                    "size": null
                  }
                ]
              },
              {
                "text": "3",
                "align": "center",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": [
                  {
                    "start": 0,
                    "end": 1,
                    "bold": true,
                    "italic": false,
                    "underline": null,
                    "size": null
                  }
                ]
              },
              {
                "text": "4",
                "align": "center",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": [
                  {
                    "start": 0,
                    "end": 1,
                    "bold": true,
                    "italic": false,
                    "underline": null,
                    "size": null
                  }
                ]
              },
              {
                "text": "5",
                "align": "center",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": [
                  {
                    "start": 0,
                    "end": 1,
                    "bold": true,
                    "italic": false,
                    "underline": null,
                    "size": null
                  }
                ]
              }
            ],
            [
              {
                "text": "1-",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              },
              {
                "text": "",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              },
              {
                "text": "",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              },
              {
                "text": "",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              },
              {
                "text": "",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              }
            ],
            [
              {
                "text": "2-",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              },
              {
                "text": "",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              },
              {
                "text": "",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              },
              {
                "text": "",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              },
              {
                "text": "",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              }
            ],
            [
              {
                "text": "3-",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              },
              {
                "text": "",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              },
              {
                "text": "",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              },
              {
                "text": "",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              },
              {
                "text": "",
                "align": "left",
                "valign": "top",
                "wrap": true,
                "colspan": 1,
                "rowspan": 1,
                "runs": []
              }
            ]
          ],
          "colWidths": [
            7.2,
            21.92,
            20.74,
            18.61,
            31.53
          ],
          "rowHeights": [
            16,
            null,
            16,
            null,
            null
          ]
        },
        {
          "type": "p",
          "text": "",
          "align": "center",
          "rule": null,
          "indentLeft": 0,
          "firstIndent": 0,
          "indentRight": 0,
          "spaceBefore": 0,
          "runs": []
        }
      ]
    }
  }
};

let activeField = null;
let editorAutoSwitched = false;
let editorHeaderKind = "editor";
let lastKnownEditorState = { value: "", selStart: 0, selEnd: 0 };
let preComposeEditorState = null;
let currentEditorSize = "Fit";
let lastFocusedBeforeEditor = null;
let lastFocusedBeforeRecent = null;
let lastFocusedBeforeAbout = null;
let lastFocusedBeforeSave = null;
let lastFocusedBeforeTemplateSave = null;
let isSavingTemplate = false;
let saveModalContext = "main";
let saveSelectedSource = "unicode_text";
let saveSelectedFormat = "txt";
let saveNameTouched = false;
let isSavingFile = false;
let editorAutoSavePreferred = false;
let saveModalPromptedForAutoSave = false;
function createEmptyEditorAutoSaveState() {
  return {
    enabled: false,
    linked: false,
    kind: null, // "file" | "template" | "draft"
    ext: null,
    label: "",
    fileHandle: null,
    templateId: null,
    templateName: null,
    templateExportHandle: null,
    recentEntryId: null,
    lastSavedKey: "",
    lastSavedAt: 0,
    dirty: false,
    saving: false,
    rerunAfterSave: false,
    timer: null
  };
}
let editorAutoSave = createEmptyEditorAutoSaveState();
let editorSnapshotBeforeOpen = null;
let savedFieldRichDocs = { legacy_text: null, unicode_text: null };
let editorTypingFormat = null;
let lastEditorSel = { start: 0, end: 0 };
let lastNonEmptyEditorSel = { start: 0, end: 0, ts: 0, collapsedAt: 0 };
let pendingFormatSel = { start: 0, end: 0, ts: 0 };
let activeTableCellRef = null;
let editingTableCellRef = null;
let selectedTableRange = null;
let tableDragAnchor = null;
let lastTableCellTap = { ref: null, ts: 0 };
let touchCellTapCandidate = null;
let suppressEditorFocusUntil = 0;
let dismissOnlyEditorTap = false;
let dismissOnlyEditorTapUntil = 0;
let inAppClipboard = null;
let editorMargins = { ...DEFAULT_MARGINS_PT };
let editorShowRuler = true;
let editorViewMode = window.innerWidth < 768 ? "mobile" : "print";
let activeRibbonTab = null;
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

function setBackgroundInert(inert) {
  const header = $("appHeader");
  const main = $("appMain");
  if (header) header.inert = inert;
  if (main) main.inert = inert;
}

function isPhonePhysicalLandscape() {
  const shortEdge = Math.min(window.screen.width || 0, window.screen.height || 0);
  const isCoarsePointer = Boolean(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  if (!isCoarsePointer || shortEdge <= 0 || shortEdge >= 600) return false;
  if (window.screen && window.screen.orientation && typeof window.screen.orientation.type === "string") {
    return window.screen.orientation.type.startsWith("landscape");
  }
  if (typeof window.orientation === "number") {
    return Math.abs(window.orientation) === 90;
  }
  return window.innerWidth > window.innerHeight && (window.screen.width > window.screen.height);
}

function syncPhoneOrientationGuard() {
  const locked = isPhonePhysicalLandscape();
  const wasLocked = document.body.classList.contains("phone-landscape-locked");
  document.body.classList.toggle("phone-landscape-locked", locked);
  const guard = $("landscapeGuard");
  if (guard) guard.setAttribute("aria-hidden", String(!locked));
  if (locked) {
    const active = document.activeElement;
    if (active && typeof active.blur === "function" && active !== document.body) {
      active.blur();
    }
  }
  if (locked !== wasLocked) {
    syncInertState();
  }
}

function syncInertState() {
  const landscapeLocked = document.body.classList.contains("phone-landscape-locked");
  const editorOpen = $("editorOverlay").classList.contains("open");
  const recentOpen = $("recentOverlay").classList.contains("open");
  const aboutOverlay = $("aboutOverlay");
  const aboutOpen = Boolean(aboutOverlay && aboutOverlay.classList.contains("open"));
  const saveOverlay = $("saveOverlay");
  const saveOpen = Boolean(saveOverlay && saveOverlay.classList.contains("open"));
  const tplOverlay = $("templateSaveOverlay");
  const tplOpen = Boolean(tplOverlay && tplOverlay.classList.contains("open"));
  const topModalOpen = saveOpen || tplOpen;
  setBackgroundInert(landscapeLocked || editorOpen || recentOpen || aboutOpen || topModalOpen);
  const editorOverlay = $("editorOverlay");
  if (editorOverlay) {
    editorOverlay.inert = landscapeLocked || (editorOpen && (recentOpen || aboutOpen || topModalOpen));
  }
  const recentOverlay = $("recentOverlay");
  if (recentOverlay) {
    recentOverlay.inert = landscapeLocked || (recentOpen && (aboutOpen || topModalOpen));
  }
  if (aboutOverlay) {
    aboutOverlay.inert = landscapeLocked || (aboutOpen && topModalOpen);
  }
  if (saveOverlay) {
    saveOverlay.inert = landscapeLocked || (saveOpen && tplOpen);
  }
  if (tplOverlay) {
    tplOverlay.inert = landscapeLocked;
  }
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

function initializeWorkspace() {
  try { localStorage.removeItem("rajyakaryahindi_auth"); } catch (e) {}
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
  if (restored) {
    flash("Draft restored");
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
  syncMainPaneRichViews();
  const shouldSyncQV = !options || options.syncQuickView !== false;
  if (shouldSyncQV) {
    updateQuickView(true, options && options.instantScroll);
  }
}

function syncActionButtonStates() {
  const legacyVal = $("legacy_text").value;
  const unicodeVal = $("unicode_text").value;
  const legStruct = paneHasStructuredDoc("legacy_text");
  const uniStruct = paneHasStructuredDoc("unicode_text");
  const legacyReady = Boolean(legacyVal || legStruct || (autoConvertEnabled && autoConvertPendingSource === "unicode_text" && (unicodeVal || uniStruct)));
  const unicodeReady = Boolean(unicodeVal || uniStruct || (autoConvertEnabled && autoConvertPendingSource === "legacy_text" && (legacyVal || legStruct)));
  const hasAny = Boolean(legacyVal || unicodeVal || legStruct || uniStruct);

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
  if (legClear) legClear.disabled = !(legacyVal || legStruct);
  if (uniClear) uniClear.disabled = !(unicodeVal || uniStruct);
  if ($("toUnicode")) $("toUnicode").disabled = !(legacyVal.trim() || legStruct);
  if ($("toLegacy")) $("toLegacy").disabled = !(unicodeVal.trim() || uniStruct);
  if ($("clear")) $("clear").disabled = !hasAny;
  if ($("saveDraftBtn")) $("saveDraftBtn").disabled = !Boolean(legacyVal.trim() || unicodeVal.trim() || legStruct || uniStruct);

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

function isEditableElement(el) {
  if (!el) return false;
  const tag = el.tagName ? el.tagName.toUpperCase() : "";
  return tag === "TEXTAREA" || tag === "INPUT" || Boolean(el.isContentEditable) || el.id === "fullEditor";
}

function canFocusEditableWithoutKeyboardPopup(el, fromKeyboard = false) {
  if (!el || typeof el.focus !== "function") return false;
  if (fromKeyboard) return true;
  if (!isEditableElement(el)) return true;
  if (isTouchDevice()) return false;
  return window.innerWidth >= 900;
}

function safeFocusElement(el, fromKeyboard = false) {
  if (!canFocusEditableWithoutKeyboardPopup(el, fromKeyboard)) return false;
  try {
    el.focus({ preventScroll: true });
  } catch (e) {
    try { el.focus(); } catch (e2) {}
  }
  return true;
}

function restoreMobileFocusIfNeeded(preferredFieldId) {
  if (
    ($("editorOverlay") && $("editorOverlay").classList.contains("open")) ||
    ($("recentOverlay") && $("recentOverlay").classList.contains("open")) ||
    ($("aboutOverlay") && $("aboutOverlay").classList.contains("open")) ||
    ($("saveOverlay") && $("saveOverlay").classList.contains("open")) ||
    ($("templateSaveOverlay") && $("templateSaveOverlay").classList.contains("open"))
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
  // Never open a closed virtual keyboard on touch/mobile devices when a button is tapped
  if (isTouchDevice() || window.innerWidth < 900) {
    const vh = Math.round(window.visualViewport ? window.visualViewport.height : window.innerHeight);
    if (!isVirtualKeyboardOpen(vh)) return;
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
  try {
    const legacy = $("legacy_text").value;
    const unicode = $("unicode_text").value;
    if (!legacy && !unicode) {
      localStorage.removeItem(DRAFT_KEY);
    } else {
      const latinSpans = normalizeLatinSpans(legacyLatinSpans, legacy.length);
      const richDocs = {};
      if (savedFieldRichDocs.legacy_text && savedFieldRichDocs.legacy_text.text === legacy && hasRichFormatting(savedFieldRichDocs.legacy_text)) {
        richDocs.legacy_text = savedFieldRichDocs.legacy_text;
      }
      if (savedFieldRichDocs.unicode_text && savedFieldRichDocs.unicode_text.text === unicode && hasRichFormatting(savedFieldRichDocs.unicode_text)) {
        richDocs.unicode_text = savedFieldRichDocs.unicode_text;
      }
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ legacy, unicode, latinSpans, richDocs }));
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
        savedFieldRichDocs = { legacy_text: null, unicode_text: null };
        if (data.richDocs && typeof data.richDocs === "object") {
          if (data.richDocs.legacy_text && data.richDocs.legacy_text.text === $("legacy_text").value) {
            savedFieldRichDocs.legacy_text = normalizeRichDoc(data.richDocs.legacy_text, $("legacy_text").value);
          }
          if (data.richDocs.unicode_text && data.richDocs.unicode_text.text === $("unicode_text").value) {
            savedFieldRichDocs.unicode_text = normalizeRichDoc(data.richDocs.unicode_text, $("unicode_text").value);
          }
        }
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
  if (!fullEditor) return;
  const text = getEditorText();
  const hasTableDom = Boolean(fullEditor.querySelector(".ed-table"));
  const pbCount = fullEditor.querySelectorAll(".ed-pagebreak").length;
  const pageTotal = pbCount + 1;
  fullEditor.classList.toggle("is-empty", text.length === 0 && !hasTableDom && pbCount === 0);
  const isLegacy = activeField === "legacy_text";
  const words = countWordsForText(text, isLegacy);
  const showSel = !isEditorFindOpen() || isEditorFocused();
  let sel = null;
  if (showSel) {
    const offs = getEditorSelectionOffsets();
    if (offs.inEditor && offs.end > offs.start) {
      const slice = text.slice(offs.start, offs.end);
      if (slice) {
        sel = { words: countWordsForText(slice, isLegacy), chars: slice.length };
      }
    }
  }
  const pgSuffix = pageTotal > 1 ? ` · Pg ${getCurrentEditorPageIndex() + 1}/${pageTotal}` : "";
  if (sel) {
    $("editorCount").textContent = `Sel: ${sel.words}w (${sel.chars}c) · ${words}w${pgSuffix}`;
  } else {
    $("editorCount").textContent = `Words: ${words} · Chars: ${text.length}${pgSuffix}`;
  }
  const hasText = Boolean(text);
  const hasTrimmed = Boolean(text.trim());
  const hasAnyDoc = hasText || hasTableDom || pbCount > 0;
  const hasSavable = hasTrimmed || hasTableDom || pbCount > 0;
  document.querySelectorAll('[data-copy="fullEditor"]').forEach(btn => { btn.disabled = !hasAnyDoc; });
  const edClear = document.querySelector('[data-clear="fullEditor"]');
  if (edClear) edClear.disabled = !hasAnyDoc;
  if ($("editorConvert")) $("editorConvert").disabled = !hasTrimmed;
  if ($("editorSaveDraftBtn")) $("editorSaveDraftBtn").disabled = !hasSavable;
  if ($("editorExportDocxBtn")) $("editorExportDocxBtn").disabled = !hasSavable;
  if ($("editorSaveAsTemplateBtn")) $("editorSaveAsTemplateBtn").disabled = !hasSavable;
  if ($("editorQatSave")) $("editorQatSave").disabled = !hasSavable;
  if ($("editorQuickSaveRecent")) $("editorQuickSaveRecent").disabled = !hasTrimmed;
  if ($("editorShare")) $("editorShare").disabled = !hasTrimmed;
  syncFormatToolbarState();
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

function richViewIdForPane(paneId) {
  return paneId === "legacy_text" ? "legacy_rich_view" : "unicode_rich_view";
}

function cardForPane(paneId) {
  return document.querySelector(paneId === "legacy_text" ? ".card-legacy" : ".card-unicode");
}

function paneHasStructuredDoc(paneId) {
  const doc = savedFieldRichDocs[paneId];
  const el = $(paneId);
  return Boolean(doc && el && doc.text === el.value && docHasStructuredItems(doc));
}

function buildPreviewSpanEl(text, style, isLatin) {
  const hasStyle = !isDefaultRunStyle(style) || isLatin;
  if (!hasStyle) return document.createTextNode(text);
  const span = document.createElement("span");
  span.className = isLatin ? "pv-run pv-latin" : "pv-run";
  if (style.bold) span.dataset.b = "1";
  if (style.italic) span.dataset.i = "1";
  if (style.underline) span.dataset.u = style.underline;
  if (style.size != null) {
    const ratio = Math.max(0.75, Math.min(2.2, style.size / DEFAULT_DOC_SIZE_PT));
    span.style.fontSize = isLatin
      ? `${(ratio / devlysOpticalScale).toFixed(3)}em`
      : `${ratio.toFixed(3)}em`;
  } else if (isLatin) {
    span.style.fontSize = `${(1 / devlysOpticalScale).toFixed(3)}em`;
  }
  span.textContent = text;
  return span;
}

function renderPaneRichView(paneId) {
  const card = cardForPane(paneId);
  const viewEl = $(richViewIdForPane(paneId));
  const el = $(paneId);
  if (!card || !viewEl || !el) return false;

  if (!paneHasStructuredDoc(paneId)) {
    card.classList.remove("pane-rich-mode");
    viewEl.hidden = true;
    if (viewEl.dataset.renderKey) {
      viewEl.dataset.renderKey = "";
      viewEl.textContent = "";
    }
    return false;
  }

  const doc = normalizeRichDoc(savedFieldRichDocs[paneId], el.value);
  const isLegacy = paneId === "legacy_text";
  const spans = isLegacy ? normalizeLatinSpans(legacyLatinSpans, doc.text.length) : [];
  const renderKey = [
    paneId,
    doc.text,
    serializeRichDocKey(doc),
    isLegacy ? serializeLatinSpansKey(spans) : ""
  ].join("\u0001");

  clearPaneLineMirror(paneId, false);
  card.classList.add("pane-rich-mode");
  viewEl.hidden = false;

  if (viewEl.dataset.renderKey === renderKey) {
    return true;
  }

  const items = docToItems(doc);
  const map = computeItemsOffsetMap(items);
  const frag = document.createDocumentFragment();
  const indentScalePx = 0.72;
  let cellMapIdx = 0;
  let pageNum = 1;

  for (let ii = 0; ii < items.length; ii++) {
    const it = items[ii];
    if (it.type === "pagebreak") {
      pageNum += 1;
      const pbDiv = document.createElement("div");
      pbDiv.className = "pv-pagebreak";
      const l1 = document.createElement("span");
      l1.className = "pv-pb-line";
      const pill = document.createElement("span");
      pill.className = "pv-pb-pill";
      pill.textContent = `Page ${pageNum}`;
      const l2 = document.createElement("span");
      l2.className = "pv-pb-line";
      pbDiv.appendChild(l1);
      pbDiv.appendChild(pill);
      pbDiv.appendChild(l2);
      frag.appendChild(pbDiv);
      continue;
    }

    if (it.type === "table") {
      const wrapDiv = document.createElement("div");
      wrapDiv.className = "pv-table-wrap";
      const tbl = document.createElement("table");
      tbl.className = "pv-table";
      if (tableHasNoWrapCell(it)) tbl.dataset.hasNowrap = "1";

      const gInfo = buildTableGrid(it);
      const effCols = getEffectiveColWidths(it, gInfo.colCount);
      const colgroup = document.createElement("colgroup");
      for (let c = 0; c < gInfo.colCount; c++) {
        const col = document.createElement("col");
        col.style.width = `${effCols[c]}%`;
        colgroup.appendChild(col);
      }
      tbl.appendChild(colgroup);

      const tbody = document.createElement("tbody");
      for (let ri = 0; ri < it.rows.length; ri++) {
        const tr = document.createElement("tr");
        const rh = (Array.isArray(it.rowHeights) && it.rowHeights[ri]) ? it.rowHeights[ri] : null;
        if (rh) tr.style.height = `${Math.max(22, Math.round(rh * 1.15))}px`;
        const row = it.rows[ri];
        for (let ci = 0; ci < row.length; ci++) {
          const cell = row[ci];
          const cMap = map.cellRanges[cellMapIdx++];
          const cGlobalStart = cMap ? cMap.start : 0;
          const td = document.createElement("td");
          td.className = "pv-td";
          td.dataset.ii = String(ii);
          td.dataset.ri = String(ri);
          td.dataset.ci = String(ci);
          td.dataset.align = cell.align;
          td.dataset.valign = cell.valign;
          td.dataset.wrap = cell.wrap ? "1" : "0";
          if (cell.colspan > 1) td.setAttribute("colspan", String(cell.colspan));
          if (cell.rowspan > 1) td.setAttribute("rowspan", String(cell.rowspan));

          const cLines = cell.text.split("\n");
          let localOff = 0;
          for (let li = 0; li < cLines.length; li++) {
            const lineTxt = cLines[li];
            const lineDiv = document.createElement("div");
            lineDiv.className = "pv-cell-line";
            if (lineTxt.length === 0) {
              lineDiv.appendChild(document.createElement("br"));
            } else {
              const segs = splitParagraphIntoStyledRuns(lineTxt, cGlobalStart + localOff, map.runs, spans);
              for (let k = 0; k < segs.length; k++) {
                lineDiv.appendChild(buildPreviewSpanEl(segs[k].text, segs[k].style, segs[k].isLatin));
              }
            }
            td.appendChild(lineDiv);
            localOff += lineTxt.length + 1;
          }
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
      tbl.appendChild(tbody);
      wrapDiv.appendChild(tbl);
      frag.appendChild(wrapDiv);
      continue;
    }

    const pInfo = map.pRanges[ii];
    const pStart = pInfo ? pInfo.start : 0;
    const pEnd = pInfo ? pInfo.end : pStart;
    const blk = normalizeBlockMeta(it);
    const div = document.createElement("div");
    div.className = "pv-p";
    div.dataset.start = String(pStart);
    div.dataset.end = String(pEnd);
    div.dataset.align = blk.align;
    if (blk.rule) div.dataset.rule = blk.rule;
    if (blk.indentLeft) div.style.marginLeft = `${Math.round(blk.indentLeft * indentScalePx)}px`;
    if (blk.firstIndent) div.style.textIndent = `${Math.round(blk.firstIndent * indentScalePx)}px`;
    if (blk.indentRight) div.style.marginRight = `${Math.round(blk.indentRight * indentScalePx)}px`;
    if (blk.spaceBefore) div.style.marginTop = `${Math.round(blk.spaceBefore * indentScalePx)}px`;
    if (it.text.length === 0) {
      div.appendChild(document.createElement("br"));
    } else {
      const segs = splitParagraphIntoStyledRuns(it.text, pStart, map.runs, spans);
      for (let k = 0; k < segs.length; k++) {
        div.appendChild(buildPreviewSpanEl(segs[k].text, segs[k].style, segs[k].isLatin));
      }
    }
    frag.appendChild(div);
  }

  const hint = document.createElement("div");
  hint.className = "pv-edit-hint";
  hint.setAttribute("aria-hidden", "true");
  hint.textContent = "Tap any cell or line to edit in fullscreen";
  frag.appendChild(hint);

  viewEl.textContent = "";
  viewEl.appendChild(frag);
  viewEl.dataset.renderKey = renderKey;
  return true;
}

function syncMainPaneRichViews() {
  const legRich = renderPaneRichView("legacy_text");
  const uniRich = renderPaneRichView("unicode_text");
  return legRich || uniRich;
}

function syncRichViewScroll(sourcePaneId) {
  const srcView = $(richViewIdForPane(sourcePaneId));
  const targetPaneId = otherPaneId(sourcePaneId);
  const dstView = $(richViewIdForPane(targetPaneId));
  if (!srcView || !dstView || srcView.hidden || dstView.hidden) return;
  const srcMax = srcView.scrollHeight - srcView.clientHeight;
  const dstMax = dstView.scrollHeight - dstView.clientHeight;
  if (dstMax <= 0) return;
  const frac = srcMax > 0 ? Math.max(0, Math.min(1, srcView.scrollTop / srcMax)) : 0;
  animateElementScroll(dstView, Math.round(frac * dstMax), { follow: true });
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

// Calibrate Large Editor DevLys 010 optical scale, space width, and vertical pitch to match Unicode 1:1
function calibrateEditorDevlysMetrics(force = false, targetUniPx = 16) {
  const refPx = Math.max(6, Math.min(32, Number(targetUniPx) || 16));
  const pxBucket = Math.round(refPx * 2);
  const fontLoaded = !document.fonts || typeof document.fonts.check !== "function" || document.fonts.check('16px "DevLys 010"');
  if (editorDevlysMetricsCalibratedPx === pxBucket && fontLoaded && !force) {
    return {
      optical: devlysOpticalScale,
      wordSpacingEm: devlysWordSpacingEm,
      lineHeight: +(UNICODE_EDITOR_LINE_HEIGHT / devlysOpticalScale).toFixed(4)
    };
  }
  const uniFont = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans Devanagari", "Kohinoor Devanagari", sans-serif';
  const legFont = '"DevLys 010", sans-serif';
  let nextOptical = 1.08;
  let nextWordSpacingEm = -0.06;

  try {
    const span = ensureMeasureSpan();
    const prevWS = span.style.whiteSpace;
    const prevWordSp = span.style.wordSpacing;
    const prevDisp = span.style.display;
    span.style.display = "inline-block";
    span.style.whiteSpace = "pre";
    span.style.wordSpacing = "0px";
    span.style.fontWeight = "400";
    span.style.fontKerning = "normal";
    span.style.fontFeatureSettings = '"kern" 1';

    // 1. Compare pure letter widths (excluding spaces) so letter width matches 1:1 in both directions
    const uniLetters = QV_CAL_UNICODE.replace(/ /g, "");
    const legLetters = QV_CAL_LEGACY.replace(/ /g, "");

    span.style.fontSize = refPx + "px";
    span.style.fontFamily = uniFont;
    span.lang = "hi";
    span.textContent = uniLetters;
    const uniLetterW = span.getBoundingClientRect().width;

    span.style.fontFamily = legFont;
    span.lang = "";
    span.textContent = legLetters;
    const legLetterW = span.getBoundingClientRect().width;

    const measuredReal = uniLetterW > 40 && legLetterW > 40 && fontLoaded;
    if (measuredReal) {
      const ratio = uniLetterW / legLetterW;
      nextOptical = Math.max(1.00, Math.min(1.20, Math.round(ratio * 1000) / 1000));
    }

    // 2. Compare space-run widths using solid non-zero glyphs ('क' vs DevLys 'd') so word spacing & multi-space lines match 1:1
    const uniSpaceProbe = "क" + " ".repeat(40) + "क";
    const uniAnchorProbe = "कक";
    const legSpaceProbe = "d" + " ".repeat(40) + "d";
    const legAnchorProbe = "dd";

    span.style.fontSize = refPx + "px";
    span.style.fontFamily = uniFont;
    span.lang = "hi";
    span.textContent = uniSpaceProbe;
    const uniSpTotal = span.getBoundingClientRect().width;
    span.textContent = uniAnchorProbe;
    const uniSpAnchor = span.getBoundingClientRect().width;
    const uniSpaceW = uniSpTotal - uniSpAnchor;

    const legPx = refPx * nextOptical;
    span.style.fontSize = legPx + "px";
    span.style.fontFamily = legFont;
    span.lang = "";
    span.textContent = legSpaceProbe;
    const legSpTotal = span.getBoundingClientRect().width;
    span.textContent = legAnchorProbe;
    const legSpAnchor = span.getBoundingClientRect().width;
    const legSpaceW = legSpTotal - legSpAnchor;

    if (measuredReal && uniSpaceW > 20 && legSpaceW > 20) {
      const deltaPerSpacePx = (uniSpaceW - legSpaceW) / 40;
      let rawEm = deltaPerSpacePx / legPx;
      rawEm = Math.max(-0.38, Math.min(0.18, rawEm));

      // 1-step verification pass so 40 spaces in DevLys match 40 spaces in Unicode pixel-for-pixel
      span.style.wordSpacing = rawEm.toFixed(4) + "em";
      span.textContent = legSpaceProbe;
      const verifiedTotal = span.getBoundingClientRect().width;
      const verifiedSpaceW = verifiedTotal - legSpAnchor;
      if (verifiedSpaceW > 10) {
        const residualEm = ((uniSpaceW - verifiedSpaceW) / 40) / legPx;
        rawEm = Math.max(-0.38, Math.min(0.18, rawEm + residualEm));
      }
      nextWordSpacingEm = Math.round(rawEm * 10000) / 10000;
      editorDevlysMetricsCalibratedPx = pxBucket;
    }

    span.textContent = "";
    span.style.whiteSpace = prevWS;
    span.style.wordSpacing = prevWordSp;
    span.style.display = prevDisp;
  } catch (e) {}

  devlysOpticalScale = nextOptical;
  devlysWordSpacingEm = nextWordSpacingEm;
  const lineHeight = +(UNICODE_EDITOR_LINE_HEIGHT / devlysOpticalScale).toFixed(4);

  document.documentElement.style.setProperty("--ed-devlys-optical", String(devlysOpticalScale));
  document.documentElement.style.setProperty("--ed-devlys-lh", String(lineHeight));
  document.documentElement.style.setProperty("--ed-devlys-word-spacing", `${devlysWordSpacingEm}em`);
  return { optical: devlysOpticalScale, wordSpacingEm: devlysWordSpacingEm, lineHeight };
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
  syncMainPaneRichViews();
  const targetId = otherPaneId(sourceId);
  if (paneHasStructuredDoc(sourceId) || paneHasStructuredDoc(targetId)) {
    clearAllPaneLineMirrors(false);
    return;
  }
  if (!isOppositePaneVisible(sourceId)) {
    clearAllPaneLineMirrors(false);
    return;
  }

  const sourceEl = $(sourceId);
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
  const hasRich = syncMainPaneRichViews();
  const sourceId = preferredSourceId || lastMasterPane || "legacy_text";
  if (hasRich) {
    clearAllPaneLineMirrors(false);
    return;
  }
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
  const rawField = (!editorOpen && isMobile && (fieldId === "legacy_text" || fieldId === "unicode_text")) ? fieldId : null;
  const nextField = (rawField && !paneHasStructuredDoc(rawField)) ? rawField : null;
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
  const widthChanged = vw !== lastAppliedVw;
  const heightShrunk = lastAppliedVh > 0 && (lastAppliedVh - vh) > 100;
  const sizeChanged = vh !== lastAppliedVh || widthChanged;
  if (sizeChanged) {
    lastAppliedVh = vh;
    lastAppliedVw = vw;
    const avail = Math.max(120, vh - 43);
    const maxQvForTyping = Math.max(62, avail - 128);
    const qvHeight = Math.max(62, Math.min(132, Math.round(avail * 0.34), maxQvForTyping));
    document.documentElement.style.setProperty("--app-height", `${vh}px`);
    document.documentElement.style.setProperty("--qv-height", `${qvHeight}px`);
    if (widthChanged) {
      calibrateMainPanesTypography(false);
    }
    if (quickViewOpen && activeMobileField) {
      updateQuickView(true, true);
      const activeEl = $(activeMobileField);
      if (activeEl) ensureSourceCaretVisible(activeEl);
    } else if (widthChanged) {
      refreshMainPaneMirror(lastMasterPane, true);
    }
    if ($("editorOverlay") && $("editorOverlay").classList.contains("open")) {
      syncEditorAutoSaveUI();
      if (widthChanged) {
        applyEditorFontSize(null, false);
        if (activeRibbonTab) setRibbonTab(activeRibbonTab);
      }
      if (heightShrunk && isEditorFocused()) {
        scheduleEditorCaretVisible({ center: false, delayed: true });
      }
    }
    if (widthChanged && isEditorFindOpen() && editorFindMatches.length > 0) {
      renderEditorFindHighlights();
    }
  }
  if (window.scrollY !== 0) window.scrollTo(0, 0);
  syncPhoneOrientationGuard();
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
      if (
        entry.kind === "field" &&
        entry.before === entry.after &&
        serializeRichDocKey(entry.beforeRichDoc) === serializeRichDocKey(entry.afterRichDoc)
      ) return false;
      if (
        entry.kind === "both" &&
        entry.beforeLegacy === entry.afterLegacy &&
        entry.beforeUnicode === entry.afterUnicode &&
        serializeRichDocKey(entry.beforeRichDocs && entry.beforeRichDocs.legacy_text) === serializeRichDocKey(entry.afterRichDocs && entry.afterRichDocs.legacy_text) &&
        serializeRichDocKey(entry.beforeRichDocs && entry.beforeRichDocs.unicode_text) === serializeRichDocKey(entry.afterRichDocs && entry.afterRichDocs.unicode_text)
      ) {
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
// =========================================================================
// Rich Document Model & WYSIWYG Large Editor Engine (Bold, Italic,
// Single/Double Underline, Paragraph Alignment, Selected Text Size, PDF/HTML)
// =========================================================================
function isEditorFocused() {
  const ed = $("fullEditor");
  const active = document.activeElement;
  return Boolean(ed && active && (active === ed || ed.contains(active)));
}

function normalizeRunStyle(raw) {
  const bold = Boolean(raw && raw.bold);
  const italic = Boolean(raw && raw.italic);
  const underline = (raw && (raw.underline === "single" || raw.underline === "double")) ? raw.underline : null;
  let size = null;
  if (raw && raw.size != null && raw.size !== "") {
    const n = Number(raw.size);
    if (Number.isFinite(n) && n >= 8 && n <= 72) {
      const rounded = Math.round(n);
      if (rounded !== DEFAULT_DOC_SIZE_PT) size = rounded;
    }
  }
  return { bold, italic, underline, size };
}

function isDefaultRunStyle(st) {
  return !st || (!st.bold && !st.italic && !st.underline && st.size == null);
}

function runStylesEqual(a, b) {
  return Boolean(a.bold) === Boolean(b.bold) &&
    Boolean(a.italic) === Boolean(b.italic) &&
    (a.underline || null) === (b.underline || null) &&
    (a.size ?? null) === (b.size ?? null);
}

function normalizeRichRuns(runs, maxLen) {
  if (!Array.isArray(runs) || !runs.length || maxLen <= 0) return [];
  const valid = [];
  for (let i = 0; i < runs.length; i++) {
    const r = runs[i];
    if (!r) continue;
    const s = Math.max(0, Math.min(maxLen, Math.floor(Number(r.start))));
    const e = Math.max(0, Math.min(maxLen, Math.floor(Number(r.end))));
    if (!Number.isFinite(s) || !Number.isFinite(e) || e <= s) continue;
    const st = normalizeRunStyle(r);
    if (isDefaultRunStyle(st)) continue;
    valid.push({ start: s, end: e, bold: st.bold, italic: st.italic, underline: st.underline, size: st.size });
  }
  if (!valid.length) return [];
  valid.sort((a, b) => a.start - b.start || a.end - b.end);

  // Flatten any overlaps cleanly (later run wins on overlap) and merge adjacent identical runs
  const ptsSet = new Set();
  for (let i = 0; i < valid.length; i++) {
    ptsSet.add(valid[i].start);
    ptsSet.add(valid[i].end);
  }
  const pts = Array.from(ptsSet).sort((a, b) => a - b);
  const merged = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const segS = pts[i];
    const segE = pts[i + 1];
    if (segE <= segS) continue;
    let active = null;
    for (let j = 0; j < valid.length; j++) {
      if (valid[j].start <= segS && valid[j].end >= segE) {
        active = valid[j];
      }
    }
    if (!active || isDefaultRunStyle(active)) continue;
    const prev = merged.length ? merged[merged.length - 1] : null;
    if (prev && prev.end === segS && runStylesEqual(prev, active)) {
      prev.end = segE;
    } else {
      merged.push({
        start: segS,
        end: segE,
        bold: active.bold,
        italic: active.italic,
        underline: active.underline,
        size: active.size
      });
    }
  }
  return merged;
}

function normalizeDocMargins(raw) {
  const src = (raw && typeof raw === "object") ? raw : DEFAULT_MARGINS_PT;
  const clamp = v => {
    const n = Number(v);
    if (!Number.isFinite(n)) return 72;
    return Math.max(MARGIN_MIN_PT, Math.min(MARGIN_MAX_PT, Math.round(n * 10) / 10));
  };
  let top = clamp(src.top);
  let right = clamp(src.right);
  let bottom = clamp(src.bottom);
  let left = clamp(src.left);
  if (left + right > A4_WIDTH_PT - MARGIN_MIN_CONTENT_W_PT) {
    const excess = (left + right) - (A4_WIDTH_PT - MARGIN_MIN_CONTENT_W_PT);
    right = Math.max(MARGIN_MIN_PT, Math.round((right - excess / 2) * 10) / 10);
    left = Math.max(MARGIN_MIN_PT, Math.round((left - excess / 2) * 10) / 10);
  }
  if (top + bottom > A4_HEIGHT_PT - MARGIN_MIN_CONTENT_H_PT) {
    const excess = (top + bottom) - (A4_HEIGHT_PT - MARGIN_MIN_CONTENT_H_PT);
    bottom = Math.max(MARGIN_MIN_PT, Math.round((bottom - excess / 2) * 10) / 10);
    top = Math.max(MARGIN_MIN_PT, Math.round((top - excess / 2) * 10) / 10);
  }
  return { top, right, bottom, left };
}

function areDefaultMargins(m) {
  if (!m) return true;
  return Math.abs(m.top - DEFAULT_MARGINS_PT.top) < 0.6 &&
    Math.abs(m.right - DEFAULT_MARGINS_PT.right) < 0.6 &&
    Math.abs(m.bottom - DEFAULT_MARGINS_PT.bottom) < 0.6 &&
    Math.abs(m.left - DEFAULT_MARGINS_PT.left) < 0.6;
}

function serializeMarginsKey(m) {
  const n = normalizeDocMargins(m);
  return `${Math.round(n.top)},${Math.round(n.right)},${Math.round(n.bottom)},${Math.round(n.left)}`;
}

function ptToCmDisplay(pt) {
  return (pt / PT_PER_CM).toFixed(1);
}

function normalizeBlockMeta(raw) {
  const align = (raw && VALID_ALIGNS.has(raw.align)) ? raw.align : "left";
  const rule = (raw && VALID_RULES.has(raw.rule)) ? raw.rule : null;
  const r1 = v => {
    const n = Number(v);
    return Number.isFinite(n) ? (Math.round(n * 10) / 10) : 0;
  };
  const indentLeft = Math.max(0, Math.min(340, r1(raw && raw.indentLeft)));
  let firstIndent = Math.max(-340, Math.min(340, r1(raw && raw.firstIndent)));
  if (indentLeft + firstIndent < 0) firstIndent = -indentLeft;
  const indentRight = Math.max(0, Math.min(340, r1(raw && raw.indentRight)));
  const spaceBefore = Math.max(0, Math.min(620, r1(raw && raw.spaceBefore)));
  return { align, rule, indentLeft, firstIndent, indentRight, spaceBefore };
}

function hasCustomBlockMeta(b) {
  if (!b) return false;
  return (b.align && b.align !== "left") ||
    VALID_RULES.has(b.rule) ||
    Math.abs(b.indentLeft || 0) >= 0.5 ||
    Math.abs(b.firstIndent || 0) >= 0.5 ||
    Math.abs(b.indentRight || 0) >= 0.5 ||
    Math.abs(b.spaceBefore || 0) >= 0.5;
}

function serializeCellStyle(st) {
  if (!st) return "";
  const n = normalizeRunStyle(st);
  if (isDefaultRunStyle(n)) return "";
  return `${n.bold ? 1 : 0},${n.italic ? 1 : 0},${n.underline || ""},${n.size ?? ""}`;
}

function parseCellStyle(str) {
  if (!str || typeof str !== "string") return null;
  const parts = str.split(",");
  if (parts.length < 4) return null;
  const st = normalizeRunStyle({
    bold: parts[0] === "1",
    italic: parts[1] === "1",
    underline: (parts[2] === "single" || parts[2] === "double") ? parts[2] : null,
    size: parts[3] ? Number(parts[3]) : null
  });
  return isDefaultRunStyle(st) ? null : st;
}

function getCellBaseInlineStyle(cell) {
  if (!cell) return { bold: false, italic: false, underline: null, size: null };
  if (cell.text && cell.runs && cell.runs.length) {
    let probe = 0;
    while (probe < cell.text.length && /\s/.test(cell.text[probe])) probe++;
    if (probe >= cell.text.length) probe = 0;
    for (let i = 0; i < cell.runs.length; i++) {
      const r = cell.runs[i];
      if (probe >= r.start && probe < r.end) {
        return {
          bold: Boolean(r.bold),
          italic: Boolean(r.italic),
          underline: r.underline || null,
          size: r.size ?? null
        };
      }
    }
    return { bold: false, italic: false, underline: null, size: null };
  }
  if (cell.cellStyle && !isDefaultRunStyle(cell.cellStyle)) {
    return normalizeRunStyle(cell.cellStyle);
  }
  return { bold: false, italic: false, underline: null, size: null };
}

function applyPlainTextKeepingCellFormat(targetCell, rawText, fallbackStyle = null) {
  if (!targetCell) return;
  let ownStyle = getCellBaseInlineStyle(targetCell);
  if (isDefaultRunStyle(ownStyle) && fallbackStyle && !isDefaultRunStyle(fallbackStyle)) {
    ownStyle = normalizeRunStyle(fallbackStyle);
  }
  const cleanTxt = String(rawText || "").replace(/\r\n?/g, "\n").replace(/\t/g, "    ");
  targetCell.text = cleanTxt;
  if (cleanTxt.length > 0 && !isDefaultRunStyle(ownStyle)) {
    targetCell.runs = [{
      start: 0,
      end: cleanTxt.length,
      bold: Boolean(ownStyle.bold),
      italic: Boolean(ownStyle.italic),
      underline: ownStyle.underline || null,
      size: ownStyle.size ?? null
    }];
    targetCell.cellStyle = normalizeRunStyle(ownStyle);
  } else {
    targetCell.runs = [];
    if (cleanTxt.length === 0 && !isDefaultRunStyle(ownStyle)) {
      targetCell.cellStyle = normalizeRunStyle(ownStyle);
    }
  }
}

function normalizeTableCell(raw, fallbackWrap = true) {
  const cleanText = String(raw && typeof raw.text === "string" ? raw.text : "")
    .replace(/\r\n?/g, "\n")
    .replace(/\t/g, "    ");
  const align = (raw && VALID_ALIGNS.has(raw.align)) ? raw.align : "left";
  const valign = (raw && VALID_VALIGNS.has(raw.valign)) ? raw.valign : "top";
  const wrap = (raw && typeof raw.wrap === "boolean") ? raw.wrap : Boolean(fallbackWrap !== false);
  const colspan = Math.max(1, Math.min(12, Math.floor(Number(raw && raw.colspan) || 1)));
  const rowspan = Math.max(1, Math.min(30, Math.floor(Number(raw && raw.rowspan) || 1)));
  const runs = normalizeRichRuns(raw && raw.runs, cleanText.length);
  const rawCs = raw && raw.cellStyle ? normalizeRunStyle(raw.cellStyle) : null;
  const cellStyle = (rawCs && !isDefaultRunStyle(rawCs)) ? rawCs : null;
  const out = { text: cleanText, align, valign, wrap, colspan, rowspan, runs };
  if (cellStyle) out.cellStyle = cellStyle;
  return out;
}

function createEmptyTableCell(wrap = true) {
  return { text: "", align: "left", valign: "top", wrap: Boolean(wrap), colspan: 1, rowspan: 1, runs: [] };
}

function normalizeColWidths(raw, colCount) {
  const n = Math.max(1, Math.min(12, Math.floor(Number(colCount) || 1)));
  if (!Array.isArray(raw) || raw.length !== n) return null;
  const parsed = [];
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const v = Number(raw[i]);
    if (!Number.isFinite(v) || v <= 0) return null;
    parsed.push(v);
    sum += v;
  }
  if (sum <= 0) return null;
  const minPct = Math.min(6, 100 / (n * 2));
  const scaled = parsed.map(v => Math.max(minPct, (v / sum) * 100));
  const s2 = scaled.reduce((a, b) => a + b, 0);
  const rounded = [];
  let acc = 0;
  for (let i = 0; i < n; i++) {
    if (i === n - 1) {
      rounded.push(Math.max(minPct, Math.round((100 - acc) * 100) / 100));
    } else {
      const r = Math.round(((scaled[i] / s2) * 100) * 100) / 100;
      rounded.push(r);
      acc += r;
    }
  }
  return rounded;
}

function getEffectiveColWidths(table, colCount) {
  const n = Math.max(1, Math.min(12, Math.floor(Number(colCount) || 1)));
  const norm = normalizeColWidths(table && table.colWidths, n);
  if (norm) return norm;
  const out = [];
  let acc = 0;
  const each = Math.round((100 / n) * 100) / 100;
  for (let i = 0; i < n; i++) {
    if (i === n - 1) out.push(Math.round((100 - acc) * 100) / 100);
    else { out.push(each); acc += each; }
  }
  return out;
}

function normalizeRowHeights(raw, rowCount) {
  const n = Math.max(1, Math.min(30, Math.floor(Number(rowCount) || 1)));
  if (!Array.isArray(raw)) return null;
  const out = new Array(n).fill(null);
  let hasAny = false;
  for (let i = 0; i < n && i < raw.length; i++) {
    const v = raw[i];
    if (v === null || v === undefined || v === "") continue;
    const num = Number(v);
    if (Number.isFinite(num) && num >= 14) {
      out[i] = Math.max(16, Math.min(600, Math.round(num * 10) / 10));
      hasAny = true;
    }
  }
  return hasAny ? out : null;
}

function buildTableGrid(table) {
  const rows = (table && Array.isArray(table.rows) && table.rows.length) ? table.rows : [];
  const rowCount = rows.length;
  const grid = Array.from({ length: rowCount }, () => []);
  const entries = [];
  let maxCols = 0;

  for (let r = 0; r < rowCount; r++) {
    const row = Array.isArray(rows[r]) ? rows[r] : [];
    let cCursor = 0;
    for (let ci = 0; ci < row.length; ci++) {
      while (grid[r][cCursor]) cCursor++;
      const cell = row[ci];
      if (!cell) continue;
      const cs = Math.max(1, Math.min(12, Math.floor(Number(cell.colspan) || 1)));
      const rs = Math.max(1, Math.min(rowCount - r, Math.floor(Number(cell.rowspan) || 1)));
      cell.colspan = cs;
      cell.rowspan = rs;
      const entry = {
        cell,
        rowIdx: r,
        cellIdx: ci,
        r0: r,
        c0: cCursor,
        r1: r + rs - 1,
        c1: cCursor + cs - 1
      };
      entries.push(entry);
      for (let rr = r; rr <= entry.r1; rr++) {
        for (let cc = cCursor; cc <= entry.c1; cc++) {
          grid[rr][cc] = entry;
        }
      }
      if (entry.c1 + 1 > maxCols) maxCols = entry.c1 + 1;
      cCursor += cs;
    }
  }
  return { grid, rowCount, colCount: Math.max(1, maxCols), entries };
}

function normalizeTableItem(raw) {
  const defaultWrap = (raw && typeof raw.wrap === "boolean") ? raw.wrap : true;
  const srcRows = (raw && Array.isArray(raw.rows) && raw.rows.length) ? raw.rows : [[createEmptyTableCell(defaultWrap)]];
  const rows = [];
  for (let r = 0; r < srcRows.length; r++) {
    const srcRow = Array.isArray(srcRows[r]) ? srcRows[r] : [];
    const normRow = [];
    for (let c = 0; c < srcRow.length; c++) {
      normRow.push(normalizeTableCell(srcRow[c], defaultWrap));
    }
    rows.push(normRow);
  }
  if (!rows.length || !rows.some(r => r.length > 0)) {
    return { type: "table", wrap: defaultWrap, rows: [[createEmptyTableCell(defaultWrap)]], colWidths: null, rowHeights: null };
  }
  const g = buildTableGrid({ rows });
  const colWidths = normalizeColWidths(raw && raw.colWidths, g.colCount);
  const rowHeights = normalizeRowHeights(raw && raw.rowHeights, rows.length);
  return { type: "table", wrap: defaultWrap, rows, colWidths, rowHeights };
}

function cloneTableItem(tbl) {
  const norm = normalizeTableItem(tbl);
  return {
    type: "table",
    wrap: norm.wrap,
    colWidths: norm.colWidths ? norm.colWidths.slice() : null,
    rowHeights: norm.rowHeights ? norm.rowHeights.slice() : null,
    rows: norm.rows.map(row => row.map(cell => ({
      text: cell.text,
      align: cell.align,
      valign: cell.valign,
      wrap: cell.wrap,
      colspan: cell.colspan,
      rowspan: cell.rowspan,
      runs: cell.runs.map(r => ({
        start: r.start,
        end: r.end,
        bold: Boolean(r.bold),
        italic: Boolean(r.italic),
        underline: r.underline || null,
        size: r.size ?? null
      })),
      ...(cell.cellStyle ? { cellStyle: { ...cell.cellStyle } } : {})
    })))
  };
}

function createTableItem(rowCount, colCount, wrap = true) {
  const rN = Math.max(1, Math.min(30, Math.floor(Number(rowCount) || 3)));
  const cN = Math.max(1, Math.min(12, Math.floor(Number(colCount) || 3)));
  const rows = [];
  for (let r = 0; r < rN; r++) {
    const row = [];
    for (let c = 0; c < cN; c++) {
      row.push(createEmptyTableCell(wrap));
    }
    rows.push(row);
  }
  return { type: "table", wrap: Boolean(wrap), rows, colWidths: null, rowHeights: null };
}

function tableHasNoWrapCell(table) {
  if (!table || !Array.isArray(table.rows)) return false;
  for (let r = 0; r < table.rows.length; r++) {
    const row = table.rows[r];
    for (let c = 0; c < row.length; c++) {
      if (row[c] && row[c].wrap === false) return true;
    }
  }
  return false;
}

function docHasTables(doc) {
  return Boolean(doc && Array.isArray(doc.items) && doc.items.some(it => it && it.type === "table"));
}

function docHasPageBreaks(doc) {
  return Boolean(doc && Array.isArray(doc.items) && doc.items.some(it => it && it.type === "pagebreak"));
}

function docHasStructuredItems(doc) {
  return Boolean(doc && Array.isArray(doc.items) && doc.items.some(it => it && (it.type === "table" || it.type === "pagebreak")));
}

function normalizeDocItem(raw) {
  if (raw && raw.type === "pagebreak") {
    return { type: "pagebreak" };
  }
  if (raw && raw.type === "table") {
    return normalizeTableItem(raw);
  }
  const cleanText = String(raw && typeof raw.text === "string" ? raw.text : "").replace(/\r\n?/g, "\n").replace(/\n/g, " ");
  const meta = normalizeBlockMeta(raw);
  const runs = normalizeRichRuns(raw && raw.runs, cleanText.length);
  return { type: "p", text: cleanText, ...meta, runs };
}

function computeItemsOffsetMap(items) {
  const parts = [];
  const pRanges = [];
  const cellRanges = [];
  const globalRuns = [];
  let offset = 0;

  for (let ii = 0; ii < items.length; ii++) {
    const it = items[ii];
    if (ii > 0) {
      parts.push("\n");
      offset += 1;
    }
    if (it.type === "pagebreak") {
      pRanges.push({ itemIdx: ii, type: "pagebreak", start: offset, end: offset, item: it });
      continue;
    }
    if (it.type === "table") {
      const tblStart = offset;
      for (let ri = 0; ri < it.rows.length; ri++) {
        if (ri > 0) {
          parts.push("\n");
          offset += 1;
        }
        const row = it.rows[ri];
        for (let ci = 0; ci < row.length; ci++) {
          if (ci > 0) {
            parts.push("\t");
            offset += 1;
          }
          const cell = row[ci];
          const cStart = offset;
          parts.push(cell.text);
          offset += cell.text.length;
          cellRanges.push({ itemIdx: ii, rowIdx: ri, cellIdx: ci, start: cStart, end: offset, cell });
          if (cell.runs && cell.runs.length) {
            for (let k = 0; k < cell.runs.length; k++) {
              const r = cell.runs[k];
              globalRuns.push({
                start: cStart + r.start,
                end: cStart + r.end,
                bold: r.bold,
                italic: r.italic,
                underline: r.underline,
                size: r.size
              });
            }
          }
        }
      }
      pRanges.push({ itemIdx: ii, type: "table", start: tblStart, end: offset, item: it });
    } else {
      const pStart = offset;
      parts.push(it.text);
      offset += it.text.length;
      pRanges.push({ itemIdx: ii, type: "p", start: pStart, end: offset, item: it });
      if (it.runs && it.runs.length) {
        for (let k = 0; k < it.runs.length; k++) {
          const r = it.runs[k];
          globalRuns.push({
            start: pStart + r.start,
            end: pStart + r.end,
            bold: r.bold,
            italic: r.italic,
            underline: r.underline,
            size: r.size
          });
        }
      }
    }
  }
  const text = parts.join("");
  return { text, pRanges, cellRanges, runs: normalizeRichRuns(globalRuns, text.length) };
}

function docToItems(doc) {
  if (doc && Array.isArray(doc.items) && doc.items.length) {
    return doc.items.map(it => it && it.type === "table" ? cloneTableItem(it) : normalizeDocItem(it));
  }
  const norm = normalizeRichDoc(doc);
  const paraRanges = getParagraphRanges(norm.text);
  const items = [];
  for (let p = 0; p < paraRanges.length; p++) {
    const pr = paraRanges[p];
    const blk = normalizeBlockMeta(norm.blocks[p]);
    const localRuns = [];
    for (let i = 0; i < norm.runs.length; i++) {
      const r = norm.runs[i];
      if (r.end <= pr.start) continue;
      if (r.start >= pr.end) break;
      const rs = Math.max(0, r.start - pr.start);
      const reIdx = Math.min(pr.text.length, r.end - pr.start);
      if (reIdx > rs) {
        localRuns.push({ start: rs, end: reIdx, bold: r.bold, italic: r.italic, underline: r.underline, size: r.size });
      }
    }
    items.push({ type: "p", text: pr.text, ...blk, runs: normalizeRichRuns(localRuns, pr.text.length) });
  }
  return items.length ? items : [{ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] }];
}

function itemsToDoc(rawItems, margins = DEFAULT_MARGINS_PT) {
  const items = (Array.isArray(rawItems) && rawItems.length)
    ? rawItems.map(it => normalizeDocItem(it))
    : [{ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] }];
  const normMargins = normalizeDocMargins(margins);
  const hasStruct = items.some(it => it.type === "table" || it.type === "pagebreak");
  const map = computeItemsOffsetMap(items);

  if (!hasStruct) {
    const blocks = items.map(it => normalizeBlockMeta(it));
    return { text: map.text, blocks, runs: map.runs, margins: normMargins };
  }

  const lineCount = map.text.split("\n").length;
  const blocks = new Array(lineCount);
  let lineIdx = 0;
  for (let ii = 0; ii < items.length && lineIdx < lineCount; ii++) {
    const it = items[ii];
    if (it.type === "pagebreak") {
      blocks[lineIdx++] = normalizeBlockMeta(null);
    } else if (it.type === "table") {
      for (let ri = 0; ri < it.rows.length && lineIdx < lineCount; ri++) {
        let extraNls = 0;
        for (let ci = 0; ci < it.rows[ri].length; ci++) {
          const cTxt = it.rows[ri][ci].text;
          for (let k = 0; k < cTxt.length; k++) if (cTxt.charCodeAt(k) === 10) extraNls++;
        }
        const spanLines = 1 + extraNls;
        for (let s = 0; s < spanLines && lineIdx < lineCount; s++) {
          blocks[lineIdx++] = normalizeBlockMeta(null);
        }
      }
    } else {
      blocks[lineIdx++] = normalizeBlockMeta(it);
    }
  }
  while (lineIdx < lineCount) blocks[lineIdx++] = normalizeBlockMeta(null);
  return { text: map.text, blocks, runs: map.runs, margins: normMargins, items };
}

function createPlainRichDoc(text, margins = DEFAULT_MARGINS_PT) {
  const clean = String(text == null ? "" : text).replace(/\r\n?/g, "\n");
  const paraCount = clean.split("\n").length;
  const blocks = new Array(paraCount);
  for (let i = 0; i < paraCount; i++) {
    blocks[i] = normalizeBlockMeta(null);
  }
  return { text: clean, blocks, runs: [], margins: normalizeDocMargins(margins) };
}

function normalizeRichDoc(doc, textOverride) {
  if (doc && Array.isArray(doc.items) && doc.items.length) {
    const built = itemsToDoc(doc.items, doc.margins);
    if (textOverride === undefined || built.text === String(textOverride).replace(/\r\n?/g, "\n")) {
      return built;
    }
  }
  const rawText = textOverride !== undefined ? textOverride : (doc && typeof doc.text === "string" ? doc.text : "");
  const clean = String(rawText).replace(/\r\n?/g, "\n");
  const paraCount = clean.split("\n").length;
  const srcBlocks = (doc && Array.isArray(doc.blocks)) ? doc.blocks : [];
  const blocks = new Array(paraCount);
  for (let i = 0; i < paraCount; i++) {
    blocks[i] = normalizeBlockMeta(srcBlocks[i]);
  }
  const runs = normalizeRichRuns(doc && doc.runs, clean.length);
  const margins = normalizeDocMargins(doc && doc.margins);
  return { text: clean, blocks, runs, margins };
}

function cloneRichDoc(doc) {
  if (!doc) return createPlainRichDoc("");
  if (docHasStructuredItems(doc)) {
    return itemsToDoc(docToItems(doc), doc.margins);
  }
  return {
    text: doc.text || "",
    blocks: (doc.blocks || []).map(b => normalizeBlockMeta(b)),
    runs: (doc.runs || []).map(r => ({
      start: r.start,
      end: r.end,
      bold: Boolean(r.bold),
      italic: Boolean(r.italic),
      underline: r.underline || null,
      size: r.size ?? null
    })),
    margins: normalizeDocMargins(doc.margins)
  };
}

function hasRichFormatting(doc) {
  if (!doc) return false;
  if (docHasStructuredItems(doc)) return true;
  if (doc.runs && doc.runs.length > 0) return true;
  if (doc.margins && !areDefaultMargins(doc.margins)) return true;
  if (doc.blocks) {
    for (let i = 0; i < doc.blocks.length; i++) {
      if (hasCustomBlockMeta(doc.blocks[i])) return true;
    }
  }
  return false;
}

function serializeRichDocKey(doc) {
  if (!doc) return "";
  let bStr = "";
  const blocks = doc.blocks || [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (i > 0) bStr += ",";
    bStr += (b.align || "left") +
      (b.rule ? (":" + b.rule) : "") +
      ((b.indentLeft || b.firstIndent || b.indentRight || b.spaceBefore)
        ? `/${Math.round((b.indentLeft || 0) * 10)}/${Math.round((b.firstIndent || 0) * 10)}/${Math.round((b.indentRight || 0) * 10)}/${Math.round((b.spaceBefore || 0) * 10)}`
        : "");
  }
  let rStr = "";
  const runs = doc.runs || [];
  for (let i = 0; i < runs.length; i++) {
    const r = runs[i];
    if (i > 0) rStr += ";";
    rStr += `${r.start}:${r.end}:${r.bold ? 1 : 0}${r.italic ? 1 : 0}${r.underline || ""}:${r.size ?? ""}`;
  }
  let tStr = "";
  if (docHasStructuredItems(doc)) {
    const parts = [];
    for (let ii = 0; ii < doc.items.length; ii++) {
      const it = doc.items[ii];
      if (it.type === "pagebreak") {
        parts.push("PB");
      } else if (it.type !== "table") {
        parts.push(`p:${it.align}:${it.rule || ""}:${it.text.length}`);
      } else {
        const rParts = it.rows.map(row => row.map(c =>
          `${c.colspan}x${c.rowspan}:${c.align}:${c.valign}:${c.wrap ? 1 : 0}:${c.text.length}:${serializeCellStyle(c.cellStyle)}:${c.runs.map(r => `${r.start}-${r.end}-${r.bold?1:0}${r.italic?1:0}${r.underline||""}${r.size||""}`).join(".")}`
        ).join(","));
        const cwS = Array.isArray(it.colWidths) ? it.colWidths.join(",") : "";
        const rhS = Array.isArray(it.rowHeights) ? it.rowHeights.map(v => v || "").join(",") : "";
        parts.push(`T[${it.wrap ? 1 : 0}|${cwS}|${rhS}](${rParts.join("/")})`);
      }
    }
    tStr = "|" + parts.join("~");
  }
  return bStr + "|" + rStr + "|" + serializeMarginsKey(doc.margins) + tStr;
}

function getParagraphRanges(text) {
  const paras = String(text || "").split("\n");
  const ranges = new Array(paras.length);
  let offset = 0;
  for (let i = 0; i < paras.length; i++) {
    const len = paras[i].length;
    ranges[i] = { index: i, start: offset, end: offset + len, text: paras[i] };
    offset += len + 1;
  }
  return ranges;
}

function getStyleAtOffset(runs, offset, textLen) {
  const def = { bold: false, italic: false, underline: null, size: null };
  if (!runs || !runs.length || textLen <= 0) return def;
  const probe = offset > 0 ? offset - 1 : 0;
  for (let i = 0; i < runs.length; i++) {
    const r = runs[i];
    if (probe >= r.start && probe < r.end) {
      return { bold: r.bold, italic: r.italic, underline: r.underline, size: r.size };
    }
  }
  return def;
}

function readElementInlineStyle(el, inherited) {
  const st = {
    bold: inherited.bold,
    italic: inherited.italic,
    underline: inherited.underline,
    size: inherited.size
  };
  const tag = el.tagName ? el.tagName.toUpperCase() : "";
  if (tag === "B" || tag === "STRONG") st.bold = true;
  if (tag === "I" || tag === "EM") st.italic = true;
  if (tag === "U") st.underline = st.underline || "single";

  if (el.dataset) {
    if (el.dataset.b === "1") st.bold = true;
    else if (el.dataset.b === "0") st.bold = false;
    if (el.dataset.i === "1") st.italic = true;
    else if (el.dataset.i === "0") st.italic = false;
    if (el.dataset.u === "single" || el.dataset.u === "double") st.underline = el.dataset.u;
    else if (el.dataset.u === "none") st.underline = null;
    if (el.dataset.sz) {
      const n = Number(el.dataset.sz);
      if (Number.isFinite(n) && n >= 8 && n <= 72) {
        st.size = Math.round(n) === DEFAULT_DOC_SIZE_PT ? null : Math.round(n);
      }
    }
  }

  if (el.style) {
    const fw = el.style.fontWeight;
    if (fw === "bold" || Number(fw) >= 600) st.bold = true;
    else if (fw === "normal" || (fw && Number(fw) < 500)) st.bold = false;
    if (el.style.fontStyle === "italic") st.italic = true;
    else if (el.style.fontStyle === "normal") st.italic = false;
    const td = el.style.textDecorationLine || el.style.textDecoration || "";
    const tds = el.style.textDecorationStyle || "";
    if (td.includes("underline")) {
      st.underline = (tds === "double" || td.includes("double")) ? "double" : "single";
    }
  }
  return st;
}

function readBlockAlign(el) {
  if (!el) return "left";
  if (el.dataset && VALID_ALIGNS.has(el.dataset.align)) return el.dataset.align;
  if (el.style && VALID_ALIGNS.has(el.style.textAlign)) return el.style.textAlign;
  return "left";
}

function readBlockRule(el) {
  if (!el) return null;
  if (el.dataset && VALID_RULES.has(el.dataset.rule)) return el.dataset.rule;
  return null;
}

function readBlockPosMeta(el) {
  if (!el || !el.dataset) {
    return { indentLeft: 0, firstIndent: 0, indentRight: 0, spaceBefore: 0 };
  }
  const num = k => {
    const v = Number(el.dataset[k]);
    return Number.isFinite(v) ? (Math.round(v * 10) / 10) : 0;
  };
  return {
    indentLeft: num("il"),
    firstIndent: num("fi"),
    indentRight: num("ir"),
    spaceBefore: num("sb")
  };
}

function isTrailingBrInBlock(brNode, blockEl) {
  if (!brNode || !blockEl || blockEl === brNode) return true;
  let cur = brNode;
  while (cur && cur !== blockEl) {
    let sib = cur.nextSibling;
    while (sib) {
      if (sib.nodeType === 3) {
        if ((sib.nodeValue || "").replace(/\u200B/g, "").length > 0) return false;
      } else if (sib.nodeType === 1) {
        if (sib.tagName.toUpperCase() === "BR") return false;
        if ((sib.textContent || "").replace(/\u200B/g, "").length > 0) return false;
        if (sib.querySelector && sib.querySelector("br")) return false;
      }
      sib = sib.nextSibling;
    }
    cur = cur.parentNode;
  }
  return true;
}

function readCellValign(el) {
  if (!el) return "top";
  if (el.dataset && VALID_VALIGNS.has(el.dataset.valign)) return el.dataset.valign;
  if (el.style && VALID_VALIGNS.has(el.style.verticalAlign)) return el.style.verticalAlign;
  return "top";
}

function readCellWrap(el) {
  if (!el) return true;
  if (el.dataset && el.dataset.wrap === "0") return false;
  if (el.dataset && el.dataset.wrap === "1") return true;
  if (el.style && el.style.whiteSpace === "pre") return false;
  return true;
}

function collectEditorBlockEntries() {
  const ed = $("fullEditor");
  if (!ed) return [{ kind: "p", itemIdx: 0, el: null, align: "left", segments: [], start: 0, end: 0, sep: "" }];

  const BLOCK_TAGS = new Set(["DIV", "P", "H1", "H2", "H3", "H4", "H5", "H6", "LI", "BLOCKQUOTE", "PRE"]);
  const entries = [];
  let curEntry = null;
  let nextItemIdx = 0;

  const startParaEntry = (align, el, rule = null, pos = null) => {
    const p = pos || { indentLeft: 0, firstIndent: 0, indentRight: 0, spaceBefore: 0 };
    curEntry = {
      kind: "p",
      itemIdx: nextItemIdx++,
      el: el || ed,
      align: align || "left",
      rule: VALID_RULES.has(rule) ? rule : null,
      indentLeft: p.indentLeft || 0,
      firstIndent: p.firstIndent || 0,
      indentRight: p.indentRight || 0,
      spaceBefore: p.spaceBefore || 0,
      segments: [],
      sep: "\n"
    };
    entries.push(curEntry);
  };

  const walkCellElement = (tdEl, tblIdx, ri, ci, isLastCellInRow) => {
    const cAlign = readBlockAlign(tdEl);
    const cValign = readCellValign(tdEl);
    const cWrap = readCellWrap(tdEl);
    const cStyle = tdEl.dataset ? parseCellStyle(tdEl.dataset.cs) : null;
    const colspan = Math.max(1, Math.min(12, parseInt(tdEl.getAttribute("colspan") || "1", 10) || 1));
    const rowspan = Math.max(1, Math.min(30, parseInt(tdEl.getAttribute("rowspan") || "1", 10) || 1));
    const cellLines = [];
    let curLine = null;

    const startCellLine = lineEl => {
      curLine = {
        kind: "cell-line",
        itemIdx: tblIdx,
        rowIdx: ri,
        cellIdx: ci,
        tdEl,
        el: lineEl || tdEl,
        align: cAlign,
        valign: cValign,
        wrap: cWrap,
        cellStyle: cStyle,
        colspan,
        rowspan,
        segments: [],
        sep: "\n"
      };
      cellLines.push(curLine);
    };

    const walkCellNode = (node, inhStyle, lineRoot) => {
      if (node.nodeType === 3) {
        const raw = (node.nodeValue || "").replace(/\r\n?/g, "\n").replace(/\u200B/g, "").replace(/\u00A0/g, " ").replace(/\t/g, "    ");
        if (!raw) return;
        if (!curLine) startCellLine(lineRoot || tdEl);
        curLine.segments.push({ node, text: raw, style: { ...inhStyle } });
        return;
      }
      if (node.nodeType !== 1) return;
      const tag = node.tagName.toUpperCase();
      if (tag === "BR") {
        if (!curLine) {
          startCellLine(lineRoot || tdEl);
          return;
        }
        if (!isTrailingBrInBlock(node, lineRoot || tdEl)) {
          startCellLine(lineRoot || tdEl);
        }
        return;
      }
      if (BLOCK_TAGS.has(tag)) {
        const nextSt = readElementInlineStyle(node, inhStyle);
        startCellLine(node);
        for (let c = node.firstChild; c; c = c.nextSibling) {
          walkCellNode(c, nextSt, node);
        }
        curLine = null;
        return;
      }
      const nextSt = readElementInlineStyle(node, inhStyle);
      for (let c = node.firstChild; c; c = c.nextSibling) {
        walkCellNode(c, nextSt, lineRoot);
      }
    };

    const baseSt = { bold: false, italic: false, underline: null, size: null };
    for (let c = tdEl.firstChild; c; c = c.nextSibling) {
      walkCellNode(c, baseSt, tdEl);
    }
    if (!cellLines.length) {
      startCellLine(tdEl);
    }
    for (let k = 0; k < cellLines.length; k++) {
      cellLines[k].sep = (k < cellLines.length - 1) ? "\n" : (isLastCellInRow ? "\n" : "\t");
      entries.push(cellLines[k]);
    }
  };

  const walkTableElement = tableEl => {
    curEntry = null;
    const tblIdx = nextItemIdx++;
    let tableColWidths = null;
    if (tableEl.dataset && tableEl.dataset.colWidths) {
      const parsedW = tableEl.dataset.colWidths.split(",").map(Number);
      if (parsedW.length && parsedW.every(v => Number.isFinite(v) && v > 0)) tableColWidths = parsedW;
    }
    const trs = tableEl.querySelectorAll(":scope > tbody > tr, :scope > tr");
    for (let ri = 0; ri < trs.length; ri++) {
      const tr = trs[ri];
      const rawH = tr.dataset && tr.dataset.rowH ? Number(tr.dataset.rowH) : null;
      const rowHeight = (Number.isFinite(rawH) && rawH >= 14) ? rawH : null;
      const tds = tr.querySelectorAll(":scope > td, :scope > th");
      if (!tds.length) {
        entries.push({
          kind: "cell-empty-row",
          itemIdx: tblIdx,
          rowIdx: ri,
          cellIdx: -1,
          tableEl,
          el: tr,
          align: "left",
          segments: [],
          tableColWidths,
          rowHeight,
          sep: "\n"
        });
      } else {
        const beforeCount = entries.length;
        for (let ci = 0; ci < tds.length; ci++) {
          walkCellElement(tds[ci], tblIdx, ri, ci, ci === tds.length - 1);
        }
        for (let k = beforeCount; k < entries.length; k++) {
          entries[k].tableEl = tableEl;
          entries[k].tableColWidths = tableColWidths;
          entries[k].rowHeight = rowHeight;
        }
      }
    }
  };

  const walkNode = (node, inheritedStyle, blockEl) => {
    if (node.nodeType === 3) {
      const raw = (node.nodeValue || "").replace(/\r\n?/g, "\n").replace(/\u200B/g, "").replace(/\u00A0/g, " ");
      if (!raw) return;
      if (!curEntry) startParaEntry("left", blockEl || ed);
      curEntry.segments.push({ node, text: raw, style: { ...inheritedStyle } });
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toUpperCase();
    if (tag === "TABLE") {
      walkTableElement(node);
      return;
    }
    if (node.classList && node.classList.contains("ed-page")) {
      curEntry = null;
      for (let c = node.firstChild; c; c = c.nextSibling) {
        walkNode(c, inheritedStyle, node);
      }
      curEntry = null;
      return;
    }
    if (node.classList && node.classList.contains("ed-pagebreak")) {
      curEntry = null;
      entries.push({
        kind: "pagebreak",
        itemIdx: nextItemIdx++,
        el: node,
        align: "left",
        segments: [],
        sep: "\n"
      });
      return;
    }
    if (node.classList && node.classList.contains("ed-table-wrap")) {
      const tbl = node.querySelector("table");
      if (tbl) {
        walkTableElement(tbl);
        return;
      }
    }
    if (tag === "BR") {
      if (!curEntry) {
        startParaEntry("left", blockEl || ed);
        return;
      }
      const isTrailing = isTrailingBrInBlock(node, blockEl || ed);
      if (!isTrailing) {
        startParaEntry(curEntry.align, blockEl || ed);
      }
      return;
    }
    if (BLOCK_TAGS.has(tag)) {
      const align = readBlockAlign(node);
      const rule = readBlockRule(node);
      const pos = readBlockPosMeta(node);
      const nextStyle = readElementInlineStyle(node, inheritedStyle);
      startParaEntry(align, node, rule, pos);
      for (let c = node.firstChild; c; c = c.nextSibling) {
        walkNode(c, nextStyle, node);
      }
      curEntry = null;
      return;
    }
    const nextStyle = readElementInlineStyle(node, inheritedStyle);
    for (let c = node.firstChild; c; c = c.nextSibling) {
      walkNode(c, nextStyle, blockEl);
    }
  };

  const baseStyle = { bold: false, italic: false, underline: null, size: null };
  for (let c = ed.firstChild; c; c = c.nextSibling) {
    walkNode(c, baseStyle, ed);
  }

  if (!entries.length) {
    entries.push({ kind: "p", itemIdx: 0, el: ed, align: "left", segments: [], sep: "" });
  }

  let offset = 0;
  for (let i = 0; i < entries.length; i++) {
    const b = entries[i];
    b.start = offset;
    for (let j = 0; j < b.segments.length; j++) {
      const seg = b.segments[j];
      seg.start = offset;
      offset += seg.text.length;
      seg.end = offset;
    }
    b.end = offset;
    if (i < entries.length - 1) {
      offset += 1;
    } else {
      b.sep = "";
    }
  }
  return entries;
}

function extractEditorRichDoc() {
  const entries = collectEditorBlockEntries();
  let hasStruct = false;
  for (let i = 0; i < entries.length; i++) {
    if (entries[i].kind === "cell-line" || entries[i].kind === "cell-empty-row" || entries[i].kind === "pagebreak") {
      hasStruct = true;
      break;
    }
  }

  if (!hasStruct) {
    const textParts = [];
    const blocks = [];
    const rawRuns = [];
    for (let i = 0; i < entries.length; i++) {
      const b = entries[i];
      let pText = "";
      for (let j = 0; j < b.segments.length; j++) {
        const seg = b.segments[j];
        pText += seg.text;
        if (!isDefaultRunStyle(seg.style)) {
          rawRuns.push({
            start: seg.start,
            end: seg.end,
            bold: seg.style.bold,
            italic: seg.style.italic,
            underline: seg.style.underline,
            size: seg.style.size
          });
        }
      }
      textParts.push(pText);
      blocks.push(normalizeBlockMeta(b));
    }
    const text = textParts.join("\n");
    return {
      text,
      blocks,
      runs: normalizeRichRuns(rawRuns, text.length),
      margins: normalizeDocMargins(editorMargins)
    };
  }

  // Group entries into structured items (paragraphs + tables)
  const items = [];
  let i = 0;
  while (i < entries.length) {
    const e = entries[i];
    if (e.kind === "pagebreak") {
      items.push({ type: "pagebreak" });
      i++;
      continue;
    }
    if (e.kind !== "cell-line" && e.kind !== "cell-empty-row") {
      let pText = "";
      const localRuns = [];
      let localOff = 0;
      for (let j = 0; j < e.segments.length; j++) {
        const seg = e.segments[j];
        pText += seg.text;
        if (!isDefaultRunStyle(seg.style)) {
          localRuns.push({
            start: localOff,
            end: localOff + seg.text.length,
            bold: seg.style.bold,
            italic: seg.style.italic,
            underline: seg.style.underline,
            size: seg.style.size
          });
        }
        localOff += seg.text.length;
      }
      items.push({
        type: "p",
        text: pText,
        ...normalizeBlockMeta(e),
        runs: normalizeRichRuns(localRuns, pText.length)
      });
      i++;
      continue;
    }

    // Collect all cell-lines & empty spanned rows belonging to this table (same e.itemIdx)
    const tblId = e.itemIdx;
    const rowsMap = new Map();
    const rowHMap = new Map();
    let tableColWidths = e.tableColWidths || null;
    let anyWrapFalse = false;
    while (i < entries.length && (entries[i].kind === "cell-line" || entries[i].kind === "cell-empty-row") && entries[i].itemIdx === tblId) {
      const ce = entries[i];
      if (!tableColWidths && ce.tableColWidths) tableColWidths = ce.tableColWidths;
      if (!rowsMap.has(ce.rowIdx)) rowsMap.set(ce.rowIdx, new Map());
      if (ce.rowHeight && !rowHMap.has(ce.rowIdx)) rowHMap.set(ce.rowIdx, ce.rowHeight);
      if (ce.kind === "cell-line") {
        const rMap = rowsMap.get(ce.rowIdx);
        if (!rMap.has(ce.cellIdx)) {
          rMap.set(ce.cellIdx, {
            lines: [],
            align: ce.align,
            valign: ce.valign,
            wrap: ce.wrap,
            cellStyle: ce.cellStyle || null,
            colspan: ce.colspan,
            rowspan: ce.rowspan
          });
        }
        if (ce.wrap === false) anyWrapFalse = true;
        rMap.get(ce.cellIdx).lines.push(ce);
      }
      i++;
    }
    const rowKeys = Array.from(rowsMap.keys()).sort((a, b) => a - b);
    const rows = [];
    const rowHeights = [];
    for (let rk = 0; rk < rowKeys.length; rk++) {
      const rKey = rowKeys[rk];
      const rMap = rowsMap.get(rKey);
      const cellKeys = Array.from(rMap.keys()).sort((a, b) => a - b);
      const rowCells = [];
      for (let ck = 0; ck < cellKeys.length; ck++) {
        const info = rMap.get(cellKeys[ck]);
        let cText = "";
        const cRuns = [];
        let cOff = 0;
        for (let li = 0; li < info.lines.length; li++) {
          if (li > 0) {
            cText += "\n";
            cOff += 1;
          }
          const segs = info.lines[li].segments;
          for (let s = 0; s < segs.length; s++) {
            const seg = segs[s];
            cText += seg.text;
            if (!isDefaultRunStyle(seg.style)) {
              cRuns.push({
                start: cOff,
                end: cOff + seg.text.length,
                bold: seg.style.bold,
                italic: seg.style.italic,
                underline: seg.style.underline,
                size: seg.style.size
              });
            }
            cOff += seg.text.length;
          }
        }
        rowCells.push(normalizeTableCell({
          text: cText,
          align: info.align,
          valign: info.valign,
          wrap: info.wrap,
          cellStyle: info.cellStyle || null,
          colspan: info.colspan,
          rowspan: info.rowspan,
          runs: cRuns
        }));
      }
      rows.push(rowCells);
      rowHeights.push(rowHMap.get(rKey) || null);
    }
    items.push(normalizeTableItem({ type: "table", wrap: !anyWrapFalse, rows, colWidths: tableColWidths, rowHeights }));
  }
  return itemsToDoc(items, editorMargins);
}

function getEditorText() {
  const entries = collectEditorBlockEntries();
  let out = "";
  for (let i = 0; i < entries.length; i++) {
    const segs = entries[i].segments;
    for (let j = 0; j < segs.length; j++) out += segs[j].text;
    if (i < entries.length - 1) out += entries[i].sep || "\n";
  }
  return out;
}

function clearLastNonEmptyEditorSel() {
  lastNonEmptyEditorSel = { start: 0, end: 0, ts: 0, collapsedAt: 0 };
}

function entryMatchesChild(entry, node) {
  if (!entry || !node) return false;
  if (entry.el === node || entry.tdEl === node) return true;
  if (node.contains) {
    if (entry.el && node.contains(entry.el)) return true;
    if (entry.tdEl && node.contains(entry.tdEl)) return true;
  }
  return false;
}

function resolveContainerChildOffset(entries, container, offset, isEnd) {
  const matching = entries.filter(b => entryMatchesChild(b, container));
  if (!matching.length) return null;
  if (offset <= 0) return matching[0].start;
  if (offset >= container.childNodes.length) return matching[matching.length - 1].end;

  if (isEnd) {
    for (let idx = Math.min(offset - 1, container.childNodes.length - 1); idx >= 0; idx--) {
      const ch = container.childNodes[idx];
      let lastFound = null;
      for (let k = 0; k < matching.length; k++) {
        if (entryMatchesChild(matching[k], ch)) lastFound = matching[k];
      }
      if (lastFound) return lastFound.end;
    }
    return matching[0].start;
  }

  for (let idx = offset; idx < container.childNodes.length; idx++) {
    const ch = container.childNodes[idx];
    for (let k = 0; k < matching.length; k++) {
      if (entryMatchesChild(matching[k], ch)) return matching[k].start;
    }
  }
  return matching[matching.length - 1].end;
}

function domPositionToEditorOffset(entries, container, offset, isEnd = false) {
  const ed = $("fullEditor");
  if (!ed || !entries.length) return 0;
  const totalLen = entries[entries.length - 1].end;

  if (container === ed) {
    if (offset <= 0) return 0;
    if (offset >= ed.childNodes.length) return totalLen;
    const resolved = resolveContainerChildOffset(entries, ed, offset, isEnd);
    return resolved !== null ? resolved : totalLen;
  }

  // Exact match on a text node segment (or fallback via parent element for non-segment text nodes)
  if (container.nodeType === 3) {
    for (let i = 0; i < entries.length; i++) {
      const segs = entries[i].segments;
      for (let j = 0; j < segs.length; j++) {
        if (segs[j].node === container) {
          const clamped = Math.max(0, Math.min(segs[j].text.length, offset));
          return segs[j].start + clamped;
        }
      }
    }
    if (container.parentNode && ed.contains(container.parentNode)) {
      const parent = container.parentNode;
      const childIdx = Array.prototype.indexOf.call(parent.childNodes, container);
      if (childIdx >= 0) {
        return domPositionToEditorOffset(entries, parent, childIdx + (offset > 0 ? 1 : 0), isEnd);
      }
    }
  }

  // Element container is a <td> with multiple .ed-cell-line children
  if (container.nodeType === 1 && (container.tagName === "TD" || container.tagName === "TH")) {
    const cellEntries = entries.filter(b => b.tdEl === container);
    if (cellEntries.length) {
      if (offset <= 0) return cellEntries[0].start;
      if (offset >= container.childNodes.length) return cellEntries[cellEntries.length - 1].end;
      const resolved = resolveContainerChildOffset(cellEntries, container, offset, isEnd);
      return resolved !== null ? resolved : cellEntries[cellEntries.length - 1].end;
    }
  }

  // Element container inside a block or cell line
  for (let i = 0; i < entries.length; i++) {
    const b = entries[i];
    if (b.el === container) {
      if (offset <= 0 || !b.segments.length) return b.start;
      if (offset >= container.childNodes.length) return b.end;
      const targetChild = container.childNodes[offset];
      for (let j = 0; j < b.segments.length; j++) {
        const segNode = b.segments[j].node;
        if (segNode === targetChild || (targetChild.contains && targetChild.contains(segNode))) {
          return b.segments[j].start;
        }
      }
      return b.end;
    }
    if (b.el && b.el !== ed && b.el.contains(container)) {
      if (offset <= 0) {
        for (let j = 0; j < b.segments.length; j++) {
          if (container.contains(b.segments[j].node)) return b.segments[j].start;
        }
        return b.start;
      }
      let lastEnd = b.start;
      for (let j = 0; j < b.segments.length; j++) {
        if (container.contains(b.segments[j].node)) {
          lastEnd = b.segments[j].end;
        }
      }
      return lastEnd;
    }
  }

  // Ancestor container wrapping one or more entries (e.g. .ed-table-wrap, <table>, <tbody>, <tr>)
  if (container.nodeType === 1) {
    const resolved = resolveContainerChildOffset(entries, container, offset, isEnd);
    if (resolved !== null) return resolved;
  }

  return totalLen;
}

function getEditorSelectionOffsets() {
  const ed = $("fullEditor");
  if (!ed) return { start: 0, end: 0, collapsed: true, inEditor: false };
  const entries = collectEditorBlockEntries();
  const totalLen = entries.length ? entries[entries.length - 1].end : 0;
  const sel = window.getSelection ? window.getSelection() : null;
  if (!sel || sel.rangeCount === 0) {
    const s = Math.max(0, Math.min(totalLen, lastEditorSel.start));
    const e = Math.max(s, Math.min(totalLen, lastEditorSel.end));
    return { start: s, end: e, collapsed: s === e, inEditor: false };
  }
  const range = sel.getRangeAt(0);
  const inEd = ed.contains(range.startContainer) && ed.contains(range.endContainer);
  if (!inEd) {
    const s = Math.max(0, Math.min(totalLen, lastEditorSel.start));
    const e = Math.max(s, Math.min(totalLen, lastEditorSel.end));
    return { start: s, end: e, collapsed: s === e, inEditor: false };
  }
  const collapsedDom = range.collapsed;
  const a = domPositionToEditorOffset(entries, range.startContainer, range.startOffset, false);
  const b = collapsedDom ? a : domPositionToEditorOffset(entries, range.endContainer, range.endOffset, true);
  const start = Math.min(a, b);
  const end = Math.max(a, b);
  lastEditorSel = { start, end };
  if (end > start) {
    lastNonEmptyEditorSel = { start, end, ts: Date.now(), collapsedAt: 0 };
  } else if (lastNonEmptyEditorSel.end > lastNonEmptyEditorSel.start && lastNonEmptyEditorSel.collapsedAt === 0) {
    lastNonEmptyEditorSel.collapsedAt = Date.now();
  }
  return { start, end, collapsed: start === end, inEditor: true };
}

function editorOffsetToDomPosition(entries, targetOffset) {
  const ed = $("fullEditor");
  if (!ed || !entries.length) return { node: ed, offset: 0 };
  const totalLen = entries[entries.length - 1].end;
  const off = Math.max(0, Math.min(totalLen, targetOffset));
  const clampNodeOff = (node, rawOff) => {
    const maxOff = (node && node.nodeType === 3)
      ? (node.nodeValue ? node.nodeValue.length : 0)
      : (node && node.childNodes ? node.childNodes.length : 0);
    return Math.max(0, Math.min(maxOff, rawOff));
  };

  for (let i = 0; i < entries.length; i++) {
    const b = entries[i];
    if (off >= b.start && off <= b.end) {
      if (!b.segments.length) {
        return { node: b.el || ed, offset: 0 };
      }
      for (let j = 0; j < b.segments.length; j++) {
        const seg = b.segments[j];
        if (off >= seg.start && off <= seg.end) {
          return { node: seg.node, offset: clampNodeOff(seg.node, off - seg.start) };
        }
      }
      const lastSeg = b.segments[b.segments.length - 1];
      return { node: lastSeg.node, offset: clampNodeOff(lastSeg.node, lastSeg.text.length) };
    }
  }
  const lastB = entries[entries.length - 1];
  if (lastB.segments.length) {
    const lastSeg = lastB.segments[lastB.segments.length - 1];
    return { node: lastSeg.node, offset: clampNodeOff(lastSeg.node, lastSeg.text.length) };
  }
  return { node: lastB.el || ed, offset: 0 };
}

function buildEditorDomRange(start, end, entriesOverride = null) {
  const ed = $("fullEditor");
  if (!ed) return null;
  const entries = entriesOverride || collectEditorBlockEntries();
  if (!entries.length) return null;
  const p1 = editorOffsetToDomPosition(entries, start);
  const p2 = editorOffsetToDomPosition(entries, end);
  try {
    const range = document.createRange();
    range.setStart(p1.node, p1.offset);
    range.setEnd(p2.node, p2.offset);
    return range;
  } catch (e) {
    return null;
  }
}

function setEditorSelectionOffsets(start, end) {
  const ed = $("fullEditor");
  if (!ed) return;
  const textLen = getEditorText().length;
  const s = Math.max(0, Math.min(textLen, start));
  const e = Math.max(s, Math.min(textLen, end));
  lastEditorSel = { start: s, end: e };
  if (e > s) {
    lastNonEmptyEditorSel = { start: s, end: e, ts: Date.now(), collapsedAt: 0 };
  } else {
    clearLastNonEmptyEditorSel();
  }
  const range = buildEditorDomRange(s, e);
  if (!range || !window.getSelection) return;
  try {
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  } catch (err) {}
}

function buildStyledSpanEl(text, style, isLatin) {
  const hasStyle = !isDefaultRunStyle(style) || isLatin;
  if (!hasStyle) {
    return document.createTextNode(text);
  }
  const span = document.createElement("span");
  span.className = isLatin ? "ed-run ed-latin" : "ed-run";
  if (style.bold) span.dataset.b = "1";
  if (style.italic) span.dataset.i = "1";
  if (style.underline) span.dataset.u = style.underline;
  if (style.size != null) {
    span.dataset.sz = String(style.size);
    span.style.fontSize = isLatin
      ? `calc(var(--ed-pt-scale, 1.75px) * ${style.size})`
      : `calc(var(--ed-pt-scale, 1.75px) * var(--ed-font-optical, 1) * ${style.size})`;
  } else if (isLatin) {
    span.style.fontSize = `calc(var(--ed-pt-scale, 1.75px) * ${DEFAULT_DOC_SIZE_PT})`;
  }
  span.textContent = text;
  return span;
}

function splitParagraphIntoStyledRuns(paraText, paraStart, runs, latinSpans) {
  const paraLen = paraText.length;
  if (paraLen === 0) return [];
  const paraEnd = paraStart + paraLen;
  const pts = new Set([0, paraLen]);

  if (runs && runs.length) {
    for (let i = 0; i < runs.length; i++) {
      const r = runs[i];
      if (r.end <= paraStart) continue;
      if (r.start >= paraEnd) break;
      pts.add(Math.max(0, r.start - paraStart));
      pts.add(Math.min(paraLen, r.end - paraStart));
    }
  }
  if (latinSpans && latinSpans.length) {
    for (let i = 0; i < latinSpans.length; i++) {
      const s = latinSpans[i][0];
      const e = latinSpans[i][1];
      if (e <= paraStart) continue;
      if (s >= paraEnd) break;
      pts.add(Math.max(0, s - paraStart));
      pts.add(Math.min(paraLen, e - paraStart));
    }
  }

  const sorted = Array.from(pts).sort((a, b) => a - b);
  const out = [];
  for (let i = 0; i < sorted.length - 1; i++) {
    const s = sorted[i];
    const e = sorted[i + 1];
    if (e <= s) continue;
    const absS = paraStart + s;
    const st = { bold: false, italic: false, underline: null, size: null };
    if (runs && runs.length) {
      for (let j = 0; j < runs.length; j++) {
        if (runs[j].start <= absS && runs[j].end >= paraStart + e) {
          st.bold = runs[j].bold;
          st.italic = runs[j].italic;
          st.underline = runs[j].underline;
          st.size = runs[j].size;
          break;
        }
      }
    }
    let isLatin = false;
    if (latinSpans && latinSpans.length) {
      for (let j = 0; j < latinSpans.length; j++) {
        if (latinSpans[j][0] <= absS && latinSpans[j][1] >= paraStart + e) {
          isLatin = true;
          break;
        }
      }
    }
    out.push({ start: s, end: e, text: paraText.slice(s, e), style: st, isLatin });
  }
  return out;
}

function renderEditorRichDoc(doc, isLegacy = (activeField === "legacy_text"), latinSpans = null) {
  const ed = $("fullEditor");
  if (!ed) return;
  const norm = normalizeRichDoc(doc);
  const spans = isLegacy
    ? normalizeLatinSpans(latinSpans !== null ? latinSpans : editorLatinSpans, norm.text.length)
    : [];
  const items = docToItems(norm);
  const map = computeItemsOffsetMap(items);
  const frag = document.createDocumentFragment();

  let cellMapIdx = 0;
  let pageNum = 1;
  const createPageEl = num => {
    const pg = document.createElement("div");
    pg.className = "ed-page";
    pg.dataset.page = String(num);
    return pg;
  };
  let curPageEl = createPageEl(1);
  frag.appendChild(curPageEl);

  for (let ii = 0; ii < items.length; ii++) {
    const it = items[ii];
    if (it.type === "pagebreak") {
      pageNum += 1;
      const pbDiv = document.createElement("div");
      pbDiv.className = "ed-pagebreak";
      pbDiv.dataset.pb = "1";
      pbDiv.dataset.ii = String(ii);
      pbDiv.dataset.pageNum = String(pageNum);
      pbDiv.setAttribute("contenteditable", "false");
      pbDiv.setAttribute("role", "separator");
      pbDiv.setAttribute("aria-label", `Page ${pageNum}`);

      const bar = document.createElement("div");
      bar.className = "ed-pb-bar";
      const l1 = document.createElement("span");
      l1.className = "ed-pb-line";
      const pill = document.createElement("span");
      pill.className = "ed-pb-pill";
      pill.textContent = `Page ${pageNum}`;
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "ed-pb-del";
      delBtn.dataset.pbDel = String(ii);
      delBtn.title = "Remove page break";
      delBtn.setAttribute("aria-label", `Remove break before Page ${pageNum}`);
      delBtn.textContent = "×";
      const l2 = document.createElement("span");
      l2.className = "ed-pb-line";
      bar.appendChild(l1);
      bar.appendChild(pill);
      bar.appendChild(delBtn);
      bar.appendChild(l2);
      pbDiv.appendChild(bar);

      // Dedicated per-page horizontal ruler directly above Page N
      const pbRuler = document.createElement("div");
      pbRuler.className = "ed-pb-ruler editor-ruler";
      pbRuler.dataset.pageNum = String(pageNum);
      pbRuler.setAttribute("role", "group");
      pbRuler.setAttribute("aria-label", `Page ${pageNum} horizontal margin ruler`);
      const pbRulerSvg = document.createElement("div");
      pbRulerSvg.className = "ed-pb-ruler-svg";
      pbRulerSvg.setAttribute("aria-hidden", "true");
      pbRuler.appendChild(pbRulerSvg);

      const mkHHandle = (side, ariaLabel, titleText) => {
        const h = document.createElement("div");
        h.className = `ruler-handle ruler-handle-h ruler-handle-margin ruler-handle-${side}`;
        h.dataset.marginSide = side;
        h.dataset.pageIdx = String(pageNum - 1);
        h.setAttribute("role", "slider");
        h.setAttribute("tabindex", "0");
        h.setAttribute("aria-label", ariaLabel);
        h.setAttribute("aria-valuemin", "0.5");
        h.setAttribute("aria-valuemax", "7.0");
        h.setAttribute("aria-valuenow", ptToCmDisplay(editorMargins[side]));
        h.title = titleText;
        const barEl = document.createElement("span");
        barEl.className = "ruler-margin-bar";
        barEl.setAttribute("aria-hidden", "true");
        h.appendChild(barEl);
        return h;
      };
      pbRuler.appendChild(mkHHandle("left", `Page ${pageNum} left margin`, "Drag to adjust left page margin"));
      pbRuler.appendChild(mkHHandle("right", `Page ${pageNum} right margin`, "Drag to adjust right page margin"));
      pbDiv.appendChild(pbRuler);

      frag.appendChild(pbDiv);
      curPageEl = createPageEl(pageNum);
      frag.appendChild(curPageEl);
      continue;
    }
    if (it.type === "table") {
      const wrapDiv = document.createElement("div");
      wrapDiv.className = "ed-table-wrap";
      wrapDiv.dataset.tbl = "1";
      wrapDiv.dataset.ii = String(ii);

      const hasNoWrap = tableHasNoWrapCell(it);
      if (hasNoWrap) {
        wrapDiv.classList.add("has-nowrap");
        wrapDiv.addEventListener("scroll", () => {
          syncTableSelectionHandle();
          if (isEditorFindOpen() && editorFindMatches.length > 0) renderEditorFindHighlights();
        }, { passive: true });
      }
      const tbl = document.createElement("table");
      tbl.className = "ed-table";
      tbl.dataset.ii = String(ii);
      if (hasNoWrap) tbl.dataset.hasNowrap = "1";

      const gInfo = buildTableGrid(it);
      const effCols = getEffectiveColWidths(it, gInfo.colCount);
      if (it.colWidths) tbl.dataset.colWidths = effCols.join(",");
      const colgroup = document.createElement("colgroup");
      for (let c = 0; c < gInfo.colCount; c++) {
        const col = document.createElement("col");
        col.style.width = `${effCols[c]}%`;
        colgroup.appendChild(col);
      }
      tbl.appendChild(colgroup);

      const tbody = document.createElement("tbody");
      for (let ri = 0; ri < it.rows.length; ri++) {
        const tr = document.createElement("tr");
        tr.className = "ed-tr";
        tr.dataset.ri = String(ri);
        const rh = (Array.isArray(it.rowHeights) && it.rowHeights[ri]) ? it.rowHeights[ri] : null;
        if (rh) {
          tr.dataset.rowH = String(rh);
          tr.style.height = `calc(var(--ed-pt-scale, 1.3333px) * ${rh})`;
        }
        const row = it.rows[ri];
        for (let ci = 0; ci < row.length; ci++) {
          const cell = row[ci];
          const cMap = map.cellRanges[cellMapIdx++];
          const cGlobalStart = cMap ? cMap.start : 0;
          const td = document.createElement("td");
          td.className = "ed-td";
          td.dataset.ii = String(ii);
          td.dataset.ri = String(ri);
          td.dataset.ci = String(ci);
          td.dataset.align = cell.align;
          td.dataset.valign = cell.valign;
          td.dataset.wrap = cell.wrap ? "1" : "0";
          const csAttr = serializeCellStyle(cell.cellStyle);
          if (csAttr) td.dataset.cs = csAttr;
          if (cell.colspan > 1) td.setAttribute("colspan", String(cell.colspan));
          if (cell.rowspan > 1) td.setAttribute("rowspan", String(cell.rowspan));

          const cLines = cell.text.split("\n");
          let localOff = 0;
          for (let li = 0; li < cLines.length; li++) {
            const lineTxt = cLines[li];
            const lineDiv = document.createElement("div");
            lineDiv.className = "ed-cell-line";
            if (lineTxt.length === 0) {
              lineDiv.appendChild(document.createElement("br"));
            } else {
              const segs = splitParagraphIntoStyledRuns(lineTxt, cGlobalStart + localOff, map.runs, spans);
              for (let k = 0; k < segs.length; k++) {
                lineDiv.appendChild(buildStyledSpanEl(segs[k].text, segs[k].style, segs[k].isLatin));
              }
            }
            td.appendChild(lineDiv);
            localOff += lineTxt.length + 1;
          }
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
      tbl.appendChild(tbody);
      wrapDiv.appendChild(tbl);
      const handlesEl = document.createElement("div");
      handlesEl.className = "ed-tbl-handles";
      handlesEl.setAttribute("contenteditable", "false");
      handlesEl.setAttribute("aria-hidden", "true");
      wrapDiv.appendChild(handlesEl);
      curPageEl.appendChild(wrapDiv);
      continue;
    }

    const pInfo = map.pRanges[ii];
    const pStart = pInfo ? pInfo.start : 0;
    const blk = normalizeBlockMeta(it);
    const div = document.createElement("div");
    div.className = "ed-p";
    div.dataset.ii = String(ii);
    div.dataset.align = blk.align;
    if (blk.rule) div.dataset.rule = blk.rule;
    if (blk.indentLeft) {
      div.dataset.il = String(blk.indentLeft);
      div.style.marginLeft = `calc(var(--ed-pt-scale, 1.3333px) * ${blk.indentLeft})`;
    }
    if (blk.firstIndent) {
      div.dataset.fi = String(blk.firstIndent);
      div.style.textIndent = `calc(var(--ed-pt-scale, 1.3333px) * ${blk.firstIndent})`;
    }
    if (blk.indentRight) {
      div.dataset.ir = String(blk.indentRight);
      div.style.marginRight = `calc(var(--ed-pt-scale, 1.3333px) * ${blk.indentRight})`;
    }
    if (blk.spaceBefore) {
      div.dataset.sb = String(blk.spaceBefore);
      div.style.marginTop = `calc(var(--ed-pt-scale, 1.3333px) * ${blk.spaceBefore})`;
    }
    if (it.text.length === 0) {
      div.appendChild(document.createElement("br"));
    } else {
      const segs = splitParagraphIntoStyledRuns(it.text, pStart, map.runs, spans);
      for (let k = 0; k < segs.length; k++) {
        div.appendChild(buildStyledSpanEl(segs[k].text, segs[k].style, segs[k].isLatin));
      }
    }
    curPageEl.appendChild(div);
  }

  const scroller = getEditorScroller();
  const prevScrollTop = scroller ? scroller.scrollTop : 0;
  const prevScrollLeft = scroller ? scroller.scrollLeft : 0;
  const prevMinH = ed.style.minHeight;
  const curH = ed.offsetHeight;
  if (curH > 0) ed.style.minHeight = curH + "px";
  ed.textContent = "";
  ed.appendChild(frag);
  ed.style.minHeight = prevMinH;
  if (scroller) {
    if (scroller.scrollTop !== prevScrollTop) scroller.scrollTop = prevScrollTop;
    if (scroller.scrollLeft !== prevScrollLeft) scroller.scrollLeft = prevScrollLeft;
  }
  ed.classList.add("ed-paged");
  ed.classList.toggle("is-empty", norm.text.length === 0 && !docHasStructuredItems(norm));
  applyActiveTableCellVisuals();
  scheduleEditorRulerSync(true);
  scheduleTableHandlesSync();
}

function spliceLocalTextAndRuns(text, runs, localS, localE, rep, explicitStyle = null) {
  const s = Math.max(0, Math.min(text.length, localS));
  const e = Math.max(s, Math.min(text.length, localE));
  const nextText = text.slice(0, s) + rep + text.slice(e);
  const delta = rep.length - (e - s);
  const inh = explicitStyle ? normalizeRunStyle(explicitStyle) : getStyleAtOffset(runs, s, text.length);
  const nextRuns = [];
  for (let i = 0; i < runs.length; i++) {
    const r = runs[i];
    if (r.end <= s) nextRuns.push({ ...r });
    else if (r.start >= e) nextRuns.push({ ...r, start: r.start + delta, end: r.end + delta });
    else {
      if (r.start < s) nextRuns.push({ ...r, start: r.start, end: s });
      if (r.end > e) nextRuns.push({ ...r, start: e + delta, end: r.end + delta });
    }
  }
  if (rep.length > 0 && !isDefaultRunStyle(inh)) {
    nextRuns.push({ start: s, end: s + rep.length, bold: inh.bold, italic: inh.italic, underline: inh.underline, size: inh.size });
  }
  return { text: nextText, runs: normalizeRichRuns(nextRuns, nextText.length) };
}

function replaceEditorRangeInDoc(doc, start, end, replacement, explicitStyle = null) {
  const norm = normalizeRichDoc(doc);
  const s = Math.max(0, Math.min(norm.text.length, start));
  const e = Math.max(s, Math.min(norm.text.length, end));
  const rep = String(replacement == null ? "" : replacement).replace(/\r\n?/g, "\n");

  if (docHasStructuredItems(norm)) {
    if (s === 0 && e === norm.text.length) {
      return createPlainRichDoc(rep, norm.margins);
    }
    const items = docToItems(norm);
    const map = computeItemsOffsetMap(items);

    // Check if [s, e] falls cleanly inside a single table cell
    for (let k = 0; k < map.cellRanges.length; k++) {
      const cr = map.cellRanges[k];
      if (s >= cr.start && e <= cr.end) {
        const cellRep = rep.replace(/\t/g, "    ");
        let effStyle = explicitStyle;
        if (!effStyle) {
          const isEmptyCell = cr.cell.text.length === 0;
          const replacingAll = s === cr.start && e === cr.end;
          if (isEmptyCell || replacingAll) {
            const baseSt = getCellBaseInlineStyle(cr.cell);
            if (!isDefaultRunStyle(baseSt)) effStyle = baseSt;
          }
        }
        const spliced = spliceLocalTextAndRuns(cr.cell.text, cr.cell.runs, s - cr.start, e - cr.start, cellRep, effStyle);
        cr.cell.text = spliced.text;
        cr.cell.runs = spliced.runs;
        if (spliced.text.length === 0 && effStyle && !isDefaultRunStyle(effStyle)) {
          cr.cell.cellStyle = normalizeRunStyle(effStyle);
        }
        return itemsToDoc(items, norm.margins);
      }
    }

    // Check if [s, e] falls cleanly inside a single paragraph item
    for (let ii = 0; ii < map.pRanges.length; ii++) {
      const pr = map.pRanges[ii];
      if (pr.type !== "p") continue;
      if (s >= pr.start && e <= pr.end) {
        const spliced = spliceLocalTextAndRuns(pr.item.text, pr.item.runs, s - pr.start, e - pr.start, rep, explicitStyle);
        const lines = spliced.text.split("\n");
        if (lines.length === 1) {
          pr.item.text = spliced.text;
          pr.item.runs = spliced.runs;
        } else {
          const baseMeta = normalizeBlockMeta(pr.item);
          const newPs = [];
          let lOff = 0;
          for (let li = 0; li < lines.length; li++) {
            const lt = lines[li];
            const lRuns = [];
            for (let r = 0; r < spliced.runs.length; r++) {
              const rn = spliced.runs[r];
              const rs = Math.max(lOff, rn.start) - lOff;
              const reIdx = Math.min(lOff + lt.length, rn.end) - lOff;
              if (reIdx > rs) lRuns.push({ start: rs, end: reIdx, bold: rn.bold, italic: rn.italic, underline: rn.underline, size: rn.size });
            }
            newPs.push({
              type: "p",
              text: lt,
              align: baseMeta.align,
              rule: li === 0 ? baseMeta.rule : null,
              indentLeft: baseMeta.indentLeft,
              firstIndent: baseMeta.firstIndent,
              indentRight: baseMeta.indentRight,
              spaceBefore: li === 0 ? baseMeta.spaceBefore : 0,
              runs: normalizeRichRuns(lRuns, lt.length)
            });
            lOff += lt.length + 1;
          }
          items.splice(ii, 1, ...newPs);
        }
        return itemsToDoc(items, norm.margins);
      }
    }

    // Multi-item range splice: preserve untouched tables, pagebreaks & paragraphs outside [s, e]
    const nextItems = [];
    let pendingMergeHead = null;
    const flushHead = () => {
      if (pendingMergeHead) {
        nextItems.push(pendingMergeHead);
        pendingMergeHead = null;
      }
    };
    let cellCursor = 0;
    let insertedRep = false;

    for (let ii = 0; ii < items.length; ii++) {
      const it = items[ii];
      const pr = map.pRanges[ii];
      if (!pr) continue;

      if (it.type === "pagebreak") {
        if (pr.start < s || pr.start > e) {
          flushHead();
          nextItems.push({ type: "pagebreak" });
        }
        continue;
      }

      if (it.type === "table") {
        const tblCells = [];
        for (let ri = 0; ri < it.rows.length; ri++) {
          for (let ci = 0; ci < it.rows[ri].length; ci++) {
            tblCells.push(map.cellRanges[cellCursor++]);
          }
        }
        // Untouched table completely before or after [s, e]
        if (pr.end < s || pr.start > e) {
          flushHead();
          nextItems.push(it);
          continue;
        }
        // Fully enclosed table strictly inside a broader selection -> remove it
        if (s < pr.start && e > pr.end) {
          continue;
        }
        // Partially overlapped table -> remove only selected text inside overlapped cells, keep table intact
        flushHead();
        for (let k = 0; k < tblCells.length; k++) {
          const cr = tblCells[k];
          if (!cr || cr.end <= s || cr.start >= e) continue;
          const locS = Math.max(0, s - cr.start);
          const locE = Math.min(cr.cell.text.length, e - cr.start);
          if (locE > locS) {
            const baseSt = getCellBaseInlineStyle(cr.cell);
            const sp = spliceLocalTextAndRuns(cr.cell.text, cr.cell.runs, locS, locE, "", null);
            cr.cell.text = sp.text;
            cr.cell.runs = sp.runs;
            if (!sp.text && !isDefaultRunStyle(baseSt)) {
              cr.cell.cellStyle = normalizeRunStyle(baseSt);
            }
          }
        }
        nextItems.push(it);
        continue;
      }

      // Paragraph item
      if (pr.end < s || pr.start > e) {
        flushHead();
        nextItems.push(it);
        continue;
      }

      const locS = Math.max(0, Math.min(it.text.length, s - pr.start));
      const locE = Math.max(locS, Math.min(it.text.length, e - pr.start));
      const startsHere = s >= pr.start && s <= pr.end;
      const endsHere = e >= pr.start && e <= pr.end;

      if (startsHere && !endsHere) {
        const headTxt = it.text.slice(0, locS);
        const headRuns = [];
        for (let r = 0; r < it.runs.length; r++) {
          const rn = it.runs[r];
          if (rn.start < locS) headRuns.push({ ...rn, end: Math.min(locS, rn.end) });
        }
        const repClean = rep.replace(/\n/g, " ");
        const sp = spliceLocalTextAndRuns(headTxt, headRuns, headTxt.length, headTxt.length, repClean, explicitStyle);
        insertedRep = true;
        pendingMergeHead = {
          type: "p",
          text: sp.text,
          ...normalizeBlockMeta(it),
          runs: sp.runs
        };
      } else if (!startsHere && endsHere) {
        const tailTxt = it.text.slice(locE);
        const tailRuns = [];
        for (let r = 0; r < it.runs.length; r++) {
          const rn = it.runs[r];
          if (rn.end > locE) {
            tailRuns.push({ ...rn, start: Math.max(0, rn.start - locE), end: rn.end - locE });
          }
        }
        if (pendingMergeHead) {
          const baseLen = pendingMergeHead.text.length;
          const mergedText = pendingMergeHead.text + tailTxt;
          const mergedRuns = pendingMergeHead.runs.slice();
          for (let r = 0; r < tailRuns.length; r++) {
            mergedRuns.push({ ...tailRuns[r], start: baseLen + tailRuns[r].start, end: baseLen + tailRuns[r].end });
          }
          pendingMergeHead.text = mergedText;
          pendingMergeHead.runs = normalizeRichRuns(mergedRuns, mergedText.length);
          flushHead();
        } else {
          const prefixRep = !insertedRep ? rep.replace(/\n/g, " ") : "";
          insertedRep = true;
          const combined = prefixRep + tailTxt;
          const shiftedRuns = tailRuns.map(rn => ({ ...rn, start: rn.start + prefixRep.length, end: rn.end + prefixRep.length }));
          nextItems.push({
            type: "p",
            text: combined,
            ...normalizeBlockMeta(it),
            runs: normalizeRichRuns(shiftedRuns, combined.length)
          });
        }
      }
      // Paragraphs strictly inside (s, e) are removed cleanly
    }
    flushHead();

    if (!nextItems.length) {
      nextItems.push({ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] });
    } else if (nextItems[nextItems.length - 1].type === "table" || nextItems[nextItems.length - 1].type === "pagebreak") {
      nextItems.push({ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] });
    }
    return itemsToDoc(nextItems, norm.margins);
  }

  const nextText = norm.text.slice(0, s) + rep + norm.text.slice(e);
  const delta = rep.length - (e - s);

  // Update paragraph blocks (preserve alignment & horizontal indents, don't duplicate rule/spaceBefore onto inserted lines)
  const startParaIdx = norm.text.slice(0, s).split("\n").length - 1;
  const endParaIdx = norm.text.slice(0, e).split("\n").length - 1;
  const startBlk = normalizeBlockMeta(norm.blocks[startParaIdx]);
  const insertedNewlines = rep.split("\n").length - 1;
  const nextBlocks = norm.blocks.slice(0, startParaIdx + 1).map(b => normalizeBlockMeta(b));
  for (let i = 0; i < insertedNewlines; i++) {
    nextBlocks.push(normalizeBlockMeta({
      align: startBlk.align,
      rule: null,
      indentLeft: startBlk.indentLeft,
      firstIndent: startBlk.firstIndent,
      indentRight: startBlk.indentRight,
      spaceBefore: 0
    }));
  }
  for (let i = endParaIdx + 1; i < norm.blocks.length; i++) {
    nextBlocks.push(normalizeBlockMeta(norm.blocks[i]));
  }

  // Update inline runs
  const inheritStyle = explicitStyle
    ? normalizeRunStyle(explicitStyle)
    : getStyleAtOffset(norm.runs, s, norm.text.length);
  const nextRuns = [];
  for (let i = 0; i < norm.runs.length; i++) {
    const r = norm.runs[i];
    if (r.end <= s) {
      nextRuns.push({ ...r });
    } else if (r.start >= e) {
      nextRuns.push({ ...r, start: r.start + delta, end: r.end + delta });
    } else {
      if (r.start < s) {
        nextRuns.push({ ...r, start: r.start, end: s });
      }
      if (r.end > e) {
        nextRuns.push({ ...r, start: e + delta, end: r.end + delta });
      }
    }
  }
  if (rep.length > 0 && !isDefaultRunStyle(inheritStyle)) {
    nextRuns.push({
      start: s,
      end: s + rep.length,
      bold: inheritStyle.bold,
      italic: inheritStyle.italic,
      underline: inheritStyle.underline,
      size: inheritStyle.size
    });
  }

  return normalizeRichDoc({ text: nextText, blocks: nextBlocks, runs: nextRuns, margins: norm.margins }, nextText);
}

function replaceEditorRange(start, end, replacement, selectMode = "end", explicitStyle = null) {
  const ed = $("fullEditor");
  if (!ed) return "";
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;
  const doc = extractEditorRichDoc();
  const nextDoc = replaceEditorRangeInDoc(doc, start, end, replacement, explicitStyle);
  const repLen = String(replacement == null ? "" : replacement).replace(/\r\n?/g, "\n").length;
  renderEditorRichDoc(nextDoc);
  if (scroller) scroller.scrollTop = savedScroll;
  const caretEnd = Math.max(0, Math.min(nextDoc.text.length, start + repLen));
  if (selectMode === "select") {
    setEditorSelectionOffsets(start, caretEnd);
  } else {
    setEditorSelectionOffsets(caretEnd, caretEnd);
  }
  return nextDoc.text;
}

function mutateLocalRunsInRange(textLen, runs, localS, localE, mutator) {
  const s = Math.max(0, Math.min(textLen, localS));
  const e = Math.max(s, Math.min(textLen, localE));
  if (e <= s) return normalizeRichRuns(runs, textLen);
  const pts = new Set([0, textLen, s, e]);
  for (let i = 0; i < runs.length; i++) {
    pts.add(runs[i].start);
    pts.add(runs[i].end);
  }
  const sorted = Array.from(pts).sort((a, b) => a - b);
  const nextRuns = [];
  for (let i = 0; i < sorted.length - 1; i++) {
    const segS = sorted[i];
    const segE = sorted[i + 1];
    if (segE <= segS) continue;
    let st = { bold: false, italic: false, underline: null, size: null };
    for (let j = 0; j < runs.length; j++) {
      if (runs[j].start <= segS && runs[j].end >= segE) {
        st = { bold: runs[j].bold, italic: runs[j].italic, underline: runs[j].underline, size: runs[j].size };
        break;
      }
    }
    if (segS >= s && segE <= e) {
      st = normalizeRunStyle(mutator(st));
    }
    if (!isDefaultRunStyle(st)) {
      nextRuns.push({ start: segS, end: segE, bold: st.bold, italic: st.italic, underline: st.underline, size: st.size });
    }
  }
  return normalizeRichRuns(nextRuns, textLen);
}

function applyRunMutationToRange(doc, start, end, mutator) {
  const norm = normalizeRichDoc(doc);
  const s = Math.max(0, Math.min(norm.text.length, start));
  const e = Math.max(s, Math.min(norm.text.length, end));
  if (e <= s) return norm;

  if (docHasStructuredItems(norm)) {
    const items = docToItems(norm);
    const map = computeItemsOffsetMap(items);
    for (let ii = 0; ii < map.pRanges.length; ii++) {
      const pr = map.pRanges[ii];
      if (pr.type !== "p") continue;
      if (pr.end <= s || pr.start >= e) continue;
      pr.item.runs = mutateLocalRunsInRange(pr.item.text.length, pr.item.runs, s - pr.start, e - pr.start, mutator);
    }
    for (let k = 0; k < map.cellRanges.length; k++) {
      const cr = map.cellRanges[k];
      if (cr.end <= s || cr.start >= e) continue;
      cr.cell.runs = mutateLocalRunsInRange(cr.cell.text.length, cr.cell.runs, s - cr.start, e - cr.start, mutator);
    }
    return itemsToDoc(items, norm.margins);
  }

  const nextRuns = mutateLocalRunsInRange(norm.text.length, norm.runs, s, e, mutator);
  return normalizeRichDoc({ text: norm.text, blocks: norm.blocks, runs: nextRuns, margins: norm.margins }, norm.text);
}

function inspectSelectionStyle(doc, start, end) {
  const norm = normalizeRichDoc(doc);
  const s = Math.max(0, Math.min(norm.text.length, start));
  const e = Math.max(s, Math.min(norm.text.length, end));

  // If inside a table cell (or multi-cell selection), inspect active/selected cell alignment & style
  const tblCtx = getActiveTableContext(norm);
  if (tblCtx && tblCtx.selectedEntries.length) {
    const selEntries = tblCtx.selectedEntries;
    let firstAlign = selEntries[0].cell.align;
    let mixedAlign = false;
    for (let i = 1; i < selEntries.length; i++) {
      if (selEntries[i].cell.align !== firstAlign) mixedAlign = true;
    }
    const cellAlign = mixedAlign ? null : firstAlign;

    if (selEntries.length > 1 || isSingleSelectedTableCellNotEditing(tblCtx)) {
      let allBold = true, allItalic = true, allSingleU = true, allDoubleU = true;
      let commonSize = undefined, mixedSize = false, sawContent = false;
      for (let k = 0; k < selEntries.length; k++) {
        const c = selEntries[k].cell;
        if (!c.text.replace(/\n/g, "")) {
          if (c.cellStyle && !isDefaultRunStyle(c.cellStyle)) {
            sawContent = true;
            if (!c.cellStyle.bold) allBold = false;
            if (!c.cellStyle.italic) allItalic = false;
            if (c.cellStyle.underline !== "single") allSingleU = false;
            if (c.cellStyle.underline !== "double") allDoubleU = false;
            const sz = c.cellStyle.size ?? DEFAULT_DOC_SIZE_PT;
            if (commonSize === undefined) commonSize = sz;
            else if (commonSize !== sz) mixedSize = true;
          }
          continue;
        }
        const pts = new Set([0, c.text.length]);
        c.runs.forEach(r => { pts.add(r.start); pts.add(r.end); });
        const sorted = Array.from(pts).sort((a, b) => a - b);
        for (let i = 0; i < sorted.length - 1; i++) {
          const ss = sorted[i], se = sorted[i + 1];
          if (!c.text.slice(ss, se).replace(/\n/g, "")) continue;
          sawContent = true;
          let st = { bold: false, italic: false, underline: null, size: null };
          for (let j = 0; j < c.runs.length; j++) {
            if (c.runs[j].start <= ss && c.runs[j].end >= se) { st = c.runs[j]; break; }
          }
          if (!st.bold) allBold = false;
          if (!st.italic) allItalic = false;
          if (st.underline !== "single") allSingleU = false;
          if (st.underline !== "double") allDoubleU = false;
          const sz = st.size ?? DEFAULT_DOC_SIZE_PT;
          if (commonSize === undefined) commonSize = sz;
          else if (commonSize !== sz) mixedSize = true;
        }
      }
      return {
        bold: sawContent && allBold,
        italic: sawContent && allItalic,
        underline: sawContent ? (allDoubleU ? "double" : (allSingleU ? "single" : null)) : null,
        size: mixedSize ? null : (commonSize ?? DEFAULT_DOC_SIZE_PT),
        mixedSize,
        align: cellAlign,
        rule: null
      };
    }

    // Single cell active -> inspect inline runs over [s, e] with cell's align
    if (e <= s) {
      let base = (editorTypingFormat && editorTypingFormat.offset === s)
        ? editorTypingFormat
        : getStyleAtOffset(norm.runs, s, norm.text.length);
      if (isDefaultRunStyle(base) && tblCtx.activeEntry && !tblCtx.activeEntry.cell.text && tblCtx.activeEntry.cell.cellStyle) {
        base = tblCtx.activeEntry.cell.cellStyle;
      }
      return {
        bold: Boolean(base.bold),
        italic: Boolean(base.italic),
        underline: base.underline || null,
        size: base.size ?? DEFAULT_DOC_SIZE_PT,
        mixedSize: false,
        align: cellAlign,
        rule: null
      };
    }
  }

  // Paragraph alignment across selection
  const paraRanges = getParagraphRanges(norm.text);
  let firstAlign = null;
  let mixedAlign = false;
  let firstRule = undefined;
  let mixedRule = false;
  for (let p = 0; p < paraRanges.length; p++) {
    const pr = paraRanges[p];
    const intersects = (e === s)
      ? (s >= pr.start && s <= pr.end)
      : (pr.end >= s && pr.start <= e && !(pr.end === s && pr.end < norm.text.length && s < e) && !(pr.start === e && s < e));
    if (intersects) {
      const a = (norm.blocks[p] && norm.blocks[p].align) || "left";
      const rl = (norm.blocks[p] && VALID_RULES.has(norm.blocks[p].rule)) ? norm.blocks[p].rule : null;
      if (firstAlign === null) firstAlign = a;
      else if (firstAlign !== a) mixedAlign = true;
      if (firstRule === undefined) firstRule = rl;
      else if (firstRule !== rl) mixedRule = true;
    }
  }
  const align = (tblCtx && tblCtx.activeEntry) ? tblCtx.activeEntry.cell.align : (mixedAlign ? null : (firstAlign || "left"));
  const rule = (tblCtx && tblCtx.activeEntry) ? null : (mixedRule ? null : (firstRule ?? null));

  if (e <= s) {
    const base = (editorTypingFormat && editorTypingFormat.offset === s)
      ? editorTypingFormat
      : getStyleAtOffset(norm.runs, s, norm.text.length);
    return {
      bold: Boolean(base.bold),
      italic: Boolean(base.italic),
      underline: base.underline || null,
      size: base.size ?? DEFAULT_DOC_SIZE_PT,
      mixedSize: false,
      align,
      rule
    };
  }

  const pts = new Set([s, e]);
  for (let i = 0; i < norm.runs.length; i++) {
    if (norm.runs[i].end > s && norm.runs[i].start < e) {
      pts.add(Math.max(s, norm.runs[i].start));
      pts.add(Math.min(e, norm.runs[i].end));
    }
  }
  const sorted = Array.from(pts).sort((a, b) => a - b);
  let allBold = true;
  let allItalic = true;
  let allSingleU = true;
  let allDoubleU = true;
  let commonSize = undefined;
  let mixedSize = false;
  let sawContent = false;

  for (let i = 0; i < sorted.length - 1; i++) {
    const segS = sorted[i];
    const segE = sorted[i + 1];
    if (segE <= segS) continue;
    const slice = norm.text.slice(segS, segE);
    if (!slice.replace(/[\n\t]/g, "")) continue;
    sawContent = true;
    let st = { bold: false, italic: false, underline: null, size: null };
    for (let j = 0; j < norm.runs.length; j++) {
      if (norm.runs[j].start <= segS && norm.runs[j].end >= segE) {
        st = norm.runs[j];
        break;
      }
    }
    if (!st.bold) allBold = false;
    if (!st.italic) allItalic = false;
    if (st.underline !== "single") allSingleU = false;
    if (st.underline !== "double") allDoubleU = false;
    const sz = st.size ?? DEFAULT_DOC_SIZE_PT;
    if (commonSize === undefined) commonSize = sz;
    else if (commonSize !== sz) mixedSize = true;
  }

  return {
    bold: sawContent && allBold,
    italic: sawContent && allItalic,
    underline: sawContent ? (allDoubleU ? "double" : (allSingleU ? "single" : null)) : null,
    size: mixedSize ? null : (commonSize ?? DEFAULT_DOC_SIZE_PT),
    mixedSize,
    align,
    rule
  };
}

function isTouchDevice() {
  return Boolean(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
}

function renderEditorGhostSelection(start, end) {
  try {
    if (typeof CSS === "undefined" || !CSS.highlights || typeof Highlight === "undefined") return;
    if (end <= start) {
      CSS.highlights.delete("rk-sel");
      return;
    }
    const r = buildEditorDomRange(start, end);
    if (r) CSS.highlights.set("rk-sel", new Highlight(r));
    else CSS.highlights.delete("rk-sel");
  } catch (e) {}
}

function clearEditorGhostSelection() {
  try {
    if (typeof CSS !== "undefined" && CSS.highlights) {
      CSS.highlights.delete("rk-sel");
    }
  } catch (e) {}
}

function dismissNativeSelectionForMenu() {
  if (!isTouchDevice()) return;
  const ed = $("fullEditor");
  try {
    const sel = window.getSelection ? window.getSelection() : null;
    if (sel && sel.rangeCount > 0 && ed && ed.contains(sel.getRangeAt(0).startContainer)) {
      sel.removeAllRanges();
    }
  } catch (e) {}
  if (ed && isEditorFocused() && typeof ed.blur === "function") {
    ed.blur();
  }
}

function clearPendingFormatSel() {
  pendingFormatSel = { start: 0, end: 0, ts: 0 };
  clearEditorGhostSelection();
}

function getEffectiveFormatSelection() {
  const offs = getEditorSelectionOffsets();
  if (offs.inEditor && offs.end > offs.start) {
    return { start: offs.start, end: offs.end };
  }
  const now = Date.now();
  const maxLen = getEditorText().length;
  const withinWindow = activeRibbonTab !== null || (now - pendingFormatSel.ts) < 3500;
  if (withinWindow && pendingFormatSel.ts > 0) {
    const s = Math.max(0, Math.min(maxLen, pendingFormatSel.start));
    const e = Math.max(s, Math.min(maxLen, pendingFormatSel.end));
    if (e > s || !offs.inEditor) return { start: s, end: e };
  }
  if (
    lastNonEmptyEditorSel.end > lastNonEmptyEditorSel.start &&
    (lastNonEmptyEditorSel.collapsedAt === 0 || (now - lastNonEmptyEditorSel.collapsedAt) < 900)
  ) {
    const s = Math.max(0, Math.min(maxLen, lastNonEmptyEditorSel.start));
    const e = Math.max(s, Math.min(maxLen, lastNonEmptyEditorSel.end));
    if (e > s) return { start: s, end: e };
  }
  return { start: offs.start, end: offs.end };
}

// =========================================================================
// Rich Editor Table Engine (Insert, Rows/Cols, Merge/Split, Align, Wrap)
// =========================================================================
function findTdElementFromNode(node) {
  const ed = $("fullEditor");
  if (!ed || !node) return null;
  let cur = node.nodeType === 3 ? node.parentElement : node;
  while (cur && cur !== ed) {
    if (cur.tagName === "TD" || cur.tagName === "TH") return cur;
    cur = cur.parentElement;
  }
  return null;
}

function readTdRef(tdEl) {
  const ed = $("fullEditor");
  if (!ed || !tdEl) return null;
  const entries = collectEditorBlockEntries();
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    if (e.kind === "cell-line" && e.tdEl === tdEl) {
      return { itemIdx: e.itemIdx, rowIdx: e.rowIdx, cellIdx: e.cellIdx };
    }
  }
  if (!tdEl.dataset) return null;
  const ii = parseInt(tdEl.dataset.ii, 10);
  const ri = parseInt(tdEl.dataset.ri, 10);
  const ci = parseInt(tdEl.dataset.ci, 10);
  if (!Number.isFinite(ii) || !Number.isFinite(ri) || !Number.isFinite(ci)) return null;
  return { itemIdx: ii, rowIdx: ri, cellIdx: ci };
}

function findTdElementByRef(itemIdx, rowIdx, cellIdx, entriesOverride = null) {
  const entries = entriesOverride || collectEditorBlockEntries();
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    if (e.kind === "cell-line" && e.itemIdx === itemIdx && e.rowIdx === rowIdx && e.cellIdx === cellIdx) {
      return e.tdEl;
    }
  }
  const ed = $("fullEditor");
  return ed ? ed.querySelector(`.ed-td[data-ii="${itemIdx}"][data-ri="${rowIdx}"][data-ci="${cellIdx}"]`) : null;
}

function sameTableCellRef(a, b) {
  return Boolean(a && b && a.itemIdx === b.itemIdx && a.rowIdx === b.rowIdx && a.cellIdx === b.cellIdx);
}

function isTouchCellSelectMode() {
  return isTouchDevice();
}

function isSingleSelectedTableCellNotEditing(tblCtx) {
  return Boolean(
    isTouchCellSelectMode() &&
    tblCtx &&
    tblCtx.selectedEntries &&
    tblCtx.selectedEntries.length === 1 &&
    tblCtx.activeEntry &&
    activeTableCellRef &&
    !sameTableCellRef(editingTableCellRef, activeTableCellRef)
  );
}

function syncTouchTableEditability() {
  const ed = $("fullEditor");
  if (!ed) return;
  const touchMode = isTouchCellSelectMode();
  const wraps = ed.querySelectorAll(".ed-table-wrap");
  if (!wraps.length) return;

  if (!touchMode) {
    wraps.forEach(w => {
      if (w.hasAttribute("contenteditable")) w.removeAttribute("contenteditable");
    });
    ed.querySelectorAll(".ed-td").forEach(td => {
      if (td.hasAttribute("contenteditable")) td.removeAttribute("contenteditable");
      td.classList.remove("ed-td-editing");
    });
    return;
  }

  wraps.forEach(w => {
    if (w.getAttribute("contenteditable") !== "false") {
      w.setAttribute("contenteditable", "false");
    }
  });
  let editTd = null;
  if (editingTableCellRef) {
    editTd = findTdElementByRef(editingTableCellRef.itemIdx, editingTableCellRef.rowIdx, editingTableCellRef.cellIdx);
    if (!editTd) editingTableCellRef = null;
  }
  ed.querySelectorAll(".ed-td").forEach(td => {
    const isEdit = Boolean(editTd && td === editTd);
    if (isEdit) {
      if (td.getAttribute("contenteditable") !== "true") td.setAttribute("contenteditable", "true");
      td.classList.add("ed-td-editing");
    } else {
      if (td.getAttribute("contenteditable") !== "false") td.setAttribute("contenteditable", "false");
      td.classList.remove("ed-td-editing");
    }
  });
}

function suppressEditorKeyboardForTableTouch(durationMs = 600) {
  suppressEditorFocusUntil = Math.max(suppressEditorFocusUntil, Date.now() + durationMs);
  const ed = $("fullEditor");
  if (ed && isTouchCellSelectMode()) {
    ed.setAttribute("inputmode", "none");
  }
}

function isDismissOnlyEditorTapActive() {
  return Boolean(dismissOnlyEditorTap || Date.now() < dismissOnlyEditorTapUntil);
}

function blurEditorWithoutSelection() {
  const ed = $("fullEditor");
  try {
    const sel = window.getSelection ? window.getSelection() : null;
    if (sel && sel.rangeCount > 0 && ed && ed.contains(sel.getRangeAt(0).startContainer)) {
      sel.removeAllRanges();
    }
  } catch (e) {}
  const ae = document.activeElement;
  if (ae && ed && (ae === ed || ed.contains(ae)) && typeof ae.blur === "function") {
    try { ae.blur(); } catch (e) {}
  }
}

function armDismissOnlyEditorTap(durationMs = 700) {
  dismissOnlyEditorTap = true;
  dismissOnlyEditorTapUntil = Date.now() + durationMs;
  suppressEditorKeyboardForTableTouch(durationMs);
  suppressNextTableClick = true;
  tableDragAnchor = null;
  touchCellTapCandidate = null;
  blurEditorWithoutSelection();
}

function releaseEditorKeyboardSuppression() {
  suppressEditorFocusUntil = 0;
  dismissOnlyEditorTap = false;
  dismissOnlyEditorTapUntil = 0;
  const ed = $("fullEditor");
  if (ed && ed.hasAttribute("inputmode")) {
    ed.removeAttribute("inputmode");
  }
}

function exitTableCellEditMode(blurEditor = false) {
  const hadEdit = Boolean(editingTableCellRef);
  editingTableCellRef = null;
  syncTouchTableEditability();
  if (blurEditor) {
    blurEditorWithoutSelection();
  }
  return hadEdit;
}

function placeCaretInsideTdAtPoint(td, clientX, clientY) {
  if (!td || !window.getSelection) return false;
  let range = null;
  if (Number.isFinite(clientX) && Number.isFinite(clientY)) {
    try {
      if (typeof document.caretRangeFromPoint === "function") {
        const r = document.caretRangeFromPoint(clientX, clientY);
        if (r && td.contains(r.startContainer)) {
          r.collapse(true);
          range = r;
        }
      } else if (typeof document.caretPositionFromPoint === "function") {
        const pos = document.caretPositionFromPoint(clientX, clientY);
        if (pos && pos.offsetNode && td.contains(pos.offsetNode)) {
          const r = document.createRange();
          r.setStart(pos.offsetNode, pos.offset);
          r.collapse(true);
          range = r;
        }
      }
    } catch (e) {
      range = null;
    }
  }
  if (range) {
    try {
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      return true;
    } catch (e) {}
  }
  return false;
}

function enterTableCellEditMode(ref, clientX = null, clientY = null) {
  const ed = $("fullEditor");
  if (!ed || !ref) return false;
  const td = findTdElementByRef(ref.itemIdx, ref.rowIdx, ref.cellIdx);
  if (!td) return false;

  releaseEditorKeyboardSuppression();
  activeTableCellRef = { itemIdx: ref.itemIdx, rowIdx: ref.rowIdx, cellIdx: ref.cellIdx };
  selectedTableRange = null;
  editingTableCellRef = { itemIdx: ref.itemIdx, rowIdx: ref.rowIdx, cellIdx: ref.cellIdx };
  applyActiveTableCellVisuals();

  const focusTarget = isTouchCellSelectMode() ? td : ed;
  try { focusTarget.focus({ preventScroll: true }); } catch (e) { try { focusTarget.focus(); } catch (e2) {} }

  const placedAtTap = placeCaretInsideTdAtPoint(td, clientX, clientY);
  if (!placedAtTap) {
    const entries = collectEditorBlockEntries();
    const cellLines = entries.filter(e => e.tdEl === td);
    if (cellLines.length) {
      const targetOff = cellLines[cellLines.length - 1].end;
      setEditorSelectionOffsets(targetOff, targetOff);
    }
  }
  syncKnownEditorState();
  syncFormatToolbarState();
  scheduleEditorCaretVisible({ center: false, delayed: true });
  return true;
}

function clearTableSelection(clearActive = false) {
  selectedTableRange = null;
  tableDragAnchor = null;
  touchCellTapCandidate = null;
  if (clearActive) {
    activeTableCellRef = null;
    editingTableCellRef = null;
  }
  applyActiveTableCellVisuals();
}

function syncActiveTableCellFromSelection() {
  const ed = $("fullEditor");
  if (!ed) return null;
  const sel = window.getSelection ? window.getSelection() : null;
  if (!sel || sel.rangeCount === 0) return activeTableCellRef;
  const range = sel.getRangeAt(0);
  if (!ed.contains(range.startContainer)) return activeTableCellRef;
  const tdStart = findTdElementFromNode(range.startContainer);
  const tdEnd = findTdElementFromNode(range.endContainer);
  if (tdStart) {
    const refStart = readTdRef(tdStart);
    activeTableCellRef = refStart;
    if (tdEnd && tdEnd !== tdStart) {
      const refEnd = readTdRef(tdEnd);
      if (refStart && refEnd && refStart.itemIdx === refEnd.itemIdx) {
        const items = docToItems(extractEditorRichDoc());
        const tbl = items[refStart.itemIdx];
        if (tbl && tbl.type === "table") {
          const g = buildTableGrid(tbl);
          const e1 = g.entries.find(en => en.rowIdx === refStart.rowIdx && en.cellIdx === refStart.cellIdx);
          const e2 = g.entries.find(en => en.rowIdx === refEnd.rowIdx && en.cellIdx === refEnd.cellIdx);
          if (e1 && e2) {
            selectedTableRange = {
              itemIdx: refStart.itemIdx,
              r1: Math.min(e1.r0, e2.r0),
              c1: Math.min(e1.c0, e2.c0),
              r2: Math.max(e1.r1, e2.r1),
              c2: Math.max(e1.c1, e2.c1)
            };
          }
        }
      }
    }
    applyActiveTableCellVisuals();
    return activeTableCellRef;
  }
  activeTableCellRef = null;
  editingTableCellRef = null;
  selectedTableRange = null;
  applyActiveTableCellVisuals();
  return null;
}

function expandTableSelectionRect(gridInfo, r1, c1, r2, c2) {
  let nr1 = Math.max(0, Math.min(gridInfo.rowCount - 1, Math.min(r1, r2)));
  let nr2 = Math.max(0, Math.min(gridInfo.rowCount - 1, Math.max(r1, r2)));
  let nc1 = Math.max(0, Math.min(gridInfo.colCount - 1, Math.min(c1, c2)));
  let nc2 = Math.max(0, Math.min(gridInfo.colCount - 1, Math.max(c1, c2)));
  let changed = true;
  let guard = 0;
  while (changed && guard++ < 40) {
    changed = false;
    for (let i = 0; i < gridInfo.entries.length; i++) {
      const en = gridInfo.entries[i];
      if (en.r1 < nr1 || en.r0 > nr2 || en.c1 < nc1 || en.c0 > nc2) continue;
      if (en.r0 < nr1) { nr1 = en.r0; changed = true; }
      if (en.r1 > nr2) { nr2 = en.r1; changed = true; }
      if (en.c0 < nc1) { nc1 = en.c0; changed = true; }
      if (en.c1 > nc2) { nc2 = en.c1; changed = true; }
    }
  }
  return { r1: nr1, c1: nc1, r2: nr2, c2: nc2 };
}

function getActiveTableContext(docOverride = null) {
  const doc = docOverride || extractEditorRichDoc();
  if (!docHasTables(doc) || !activeTableCellRef) return null;
  const items = docToItems(doc);
  const { itemIdx, rowIdx, cellIdx } = activeTableCellRef;
  const tbl = items[itemIdx];
  if (!tbl || tbl.type !== "table") return null;
  const gridInfo = buildTableGrid(tbl);
  let activeEntry = gridInfo.entries.find(e => e.rowIdx === rowIdx && e.cellIdx === cellIdx);
  if (!activeEntry) activeEntry = gridInfo.entries[0] || null;
  if (!activeEntry) return null;

  let selectedEntries = [activeEntry];
  let rect = { r1: activeEntry.r0, c1: activeEntry.c0, r2: activeEntry.r1, c2: activeEntry.c1 };
  if (selectedTableRange && selectedTableRange.itemIdx === itemIdx) {
    rect = expandTableSelectionRect(gridInfo, selectedTableRange.r1, selectedTableRange.c1, selectedTableRange.r2, selectedTableRange.c2);
    const list = gridInfo.entries.filter(e => e.r0 >= rect.r1 && e.r1 <= rect.r2 && e.c0 >= rect.c1 && e.c1 <= rect.c2);
    if (list.length) selectedEntries = list;
  }
  return { doc, items, itemIdx, table: tbl, gridInfo, activeEntry, selectedEntries, rect };
}

function findTdAtClientPoint(tableEl, clientX, clientY) {
  if (!tableEl) return null;
  if (document.elementFromPoint) {
    const hit = document.elementFromPoint(clientX, clientY);
    const tdHit = findTdElementFromNode(hit);
    if (tdHit && tableEl.contains(tdHit)) return tdHit;
  }
  const tblRect = tableEl.getBoundingClientRect();
  if (tblRect.width <= 0 || tblRect.height <= 0) return null;
  const cx = Math.max(tblRect.left + 2, Math.min(tblRect.right - 2, clientX));
  const cy = Math.max(tblRect.top + 2, Math.min(tblRect.bottom - 2, clientY));
  const tds = tableEl.querySelectorAll("td.ed-td, th.ed-td");
  let bestTd = null;
  let bestDist = Infinity;
  for (let i = 0; i < tds.length; i++) {
    const r = tds[i].getBoundingClientRect();
    if (cx >= r.left && cx < r.right && cy >= r.top && cy < r.bottom) {
      return tds[i];
    }
    const dx = cx < r.left ? (r.left - cx) : (cx > r.right ? cx - r.right : 0);
    const dy = cy < r.top ? (r.top - cy) : (cy > r.bottom ? cy - r.bottom : 0);
    const dist = dx * dx + dy * dy;
    if (dist < bestDist) {
      bestDist = dist;
      bestTd = tds[i];
    }
  }
  return bestTd;
}

function updateTableDragSelectionToPoint(clientX, clientY) {
  if (!tableDragAnchor) return false;
  const td = findTdAtClientPoint(tableDragAnchor.tableEl, clientX, clientY);
  if (!td) return false;
  const ref = readTdRef(td);
  if (!ref || ref.itemIdx !== tableDragAnchor.itemIdx) return false;
  const doc = extractEditorRichDoc();
  const tbl = docHasTables(doc) ? doc.items[ref.itemIdx] : null;
  if (!tbl || tbl.type !== "table") return false;
  const g = buildTableGrid(tbl);
  const curEn = g.entries.find(en => en.rowIdx === ref.rowIdx && en.cellIdx === ref.cellIdx);
  if (!curEn) return false;

  const sameCell = curEn.r0 === tableDragAnchor.r0 && curEn.c0 === tableDragAnchor.c0 && curEn.r1 === tableDragAnchor.r1 && curEn.c1 === tableDragAnchor.c1;
  if (sameCell && !tableDragAnchor.fromHandle) {
    if (selectedTableRange) {
      selectedTableRange = null;
      applyActiveTableCellVisuals();
      syncTableToolbarState(doc);
    }
    return false;
  }

  tableDragAnchor.hasMovedCells = true;
  if (tableDragAnchor.wrapEl) tableDragAnchor.wrapEl.classList.add("tbl-selecting");
  suppressNextTableClick = true;
  if (sameCell) {
    selectedTableRange = null;
  } else {
    selectedTableRange = {
      itemIdx: ref.itemIdx,
      r1: Math.min(tableDragAnchor.r0, curEn.r0),
      c1: Math.min(tableDragAnchor.c0, curEn.c0),
      r2: Math.max(tableDragAnchor.r1, curEn.r1),
      c2: Math.max(tableDragAnchor.c1, curEn.c1)
    };
  }
  try {
    const sel = window.getSelection ? window.getSelection() : null;
    if (sel && sel.rangeCount > 0) sel.removeAllRanges();
  } catch (err) {}
  applyActiveTableCellVisuals();
  syncTableToolbarState(doc);

  // Smooth edge auto-scroll when dragging vertically near top/bottom of editor stage
  const stage = getEditorScroller();
  if (stage) {
    const stRect = stage.getBoundingClientRect();
    const edge = 44;
    if (clientY > stRect.bottom - edge) {
      stage.scrollTop += Math.min(18, Math.ceil((clientY - (stRect.bottom - edge)) * 0.45));
    } else if (clientY < stRect.top + edge) {
      stage.scrollTop -= Math.min(18, Math.ceil(((stRect.top + edge) - clientY) * 0.45));
    }
  }
  return true;
}

function startTableHandleDrag(clientX, clientY, pointerId = undefined) {
  if (!activeTableCellRef) return false;
  const handle = $("editorTblSelHandle");
  const entries = collectEditorBlockEntries();
  const { itemIdx, rowIdx, cellIdx } = activeTableCellRef;
  const activeTd = findTdElementByRef(itemIdx, rowIdx, cellIdx, entries);
  if (!activeTd) return false;
  const wrapDiv = activeTd.closest(".ed-table-wrap");
  const tbl = activeTd.closest("table.ed-table");
  if (!wrapDiv || !tbl) return false;

  const doc = extractEditorRichDoc();
  const tblModel = docHasTables(doc) ? doc.items[itemIdx] : null;
  if (!tblModel || tblModel.type !== "table") return false;
  const g = buildTableGrid(tblModel);
  let anchorEn = null;
  if (selectedTableRange && selectedTableRange.itemIdx === itemIdx) {
    anchorEn = g.grid[selectedTableRange.r1] && g.grid[selectedTableRange.r1][selectedTableRange.c1];
  }
  if (!anchorEn) {
    anchorEn = g.entries.find(en => en.rowIdx === rowIdx && en.cellIdx === cellIdx);
  }
  if (!anchorEn) return false;

  // Exit cell edit mode, suppress keyboard, clear native text selection & blur editor so OS caret/text handles can NEVER trap the blue dot
  suppressEditorKeyboardForTableTouch(700);
  exitTableCellEditMode(true);

  if (handle) {
    handle.classList.add("dragging");
    if (pointerId !== undefined) {
      try { handle.setPointerCapture(pointerId); } catch (err) {}
    }
  }
  wrapDiv.classList.add("tbl-selecting");
  suppressNextTableClick = true;
  tableDragAnchor = {
    itemIdx,
    r0: anchorEn.r0,
    c0: anchorEn.c0,
    r1: anchorEn.r1,
    c1: anchorEn.c1,
    pointerId,
    tableEl: tbl,
    wrapEl: wrapDiv,
    handleEl: handle || null,
    fromHandle: true,
    lockScroll: true,
    hasMovedCells: false,
    startX: clientX,
    startY: clientY
  };
  return true;
}

function bindTableSelectionHandleEvents() {
  const handle = $("editorTblSelHandle");
  if (!handle || handle.dataset.bound === "1") return;
  handle.dataset.bound = "1";
  let lastTouchStartTs = 0;

  handle.addEventListener("touchstart", e => {
    if (!activeTableCellRef || !e.touches || !e.touches.length) return;
    e.preventDefault();
    e.stopPropagation();
    lastTouchStartTs = Date.now();
    const t = e.touches[0];
    startTableHandleDrag(t.clientX, t.clientY, undefined);
  }, { passive: false });

  handle.addEventListener("mousedown", e => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
  });

  handle.addEventListener("pointerdown", e => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (!activeTableCellRef) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.pointerType === "touch" && tableDragAnchor && tableDragAnchor.fromHandle && (Date.now() - lastTouchStartTs) < 400) {
      tableDragAnchor.pointerId = e.pointerId;
      try { handle.setPointerCapture(e.pointerId); } catch (err) {}
      return;
    }
    startTableHandleDrag(e.clientX, e.clientY, e.pointerId);
  });
}

function syncTableSelectionHandle() {
  const handle = $("editorTblSelHandle");
  const paper = $("editorPaper");
  const ed = $("fullEditor");
  if (!handle || !paper || !ed) return;
  bindTableSelectionHandleEvents();

  if (!activeTableCellRef || !$("editorOverlay") || !$("editorOverlay").classList.contains("open")) {
    handle.hidden = true;
    return;
  }

  const entries = collectEditorBlockEntries();
  const { itemIdx, rowIdx, cellIdx } = activeTableCellRef;
  const activeTd = findTdElementByRef(itemIdx, rowIdx, cellIdx, entries);
  if (!activeTd) {
    handle.hidden = true;
    return;
  }
  const wrapDiv = activeTd.closest(".ed-table-wrap");
  const tbl = activeTd.closest("table.ed-table");
  if (!wrapDiv || !tbl) {
    handle.hidden = true;
    return;
  }

  const paperRect = paper.getBoundingClientRect();
  const wrapRect = wrapDiv.getBoundingClientRect();
  if (paperRect.width <= 0 || paperRect.height <= 0) {
    handle.hidden = true;
    return;
  }

  const targetCells = Array.from(tbl.querySelectorAll(".ed-td-selected"));
  const activeBoxes = (targetCells.length > 0 ? targetCells : [activeTd]).map(td => td.getBoundingClientRect());
  let maxRight = -Infinity;
  let maxBottom = -Infinity;
  let minLeft = Infinity;
  for (let i = 0; i < activeBoxes.length; i++) {
    if (activeBoxes[i].right > maxRight) maxRight = activeBoxes[i].right;
    if (activeBoxes[i].bottom > maxBottom) maxBottom = activeBoxes[i].bottom;
    if (activeBoxes[i].left < minLeft) minLeft = activeBoxes[i].left;
  }
  if (!Number.isFinite(maxRight) || !Number.isFinite(maxBottom)) {
    handle.hidden = true;
    return;
  }

  // Position cleanly at the exact bottom-right corner outside contenteditable (never covering cell text)
  let cornerClientX = maxRight;
  let cornerClientY = maxBottom;
  if (wrapDiv.classList.contains("has-nowrap")) {
    const visRightClient = wrapRect.right - 10;
    if (cornerClientX > visRightClient && minLeft < visRightClient) {
      cornerClientX = visRightClient;
    }
  }

  const leftPx = Math.max(10, Math.min(paperRect.width - 10, cornerClientX - paperRect.left));
  const topPx = Math.max(10, cornerClientY - paperRect.top);
  handle.style.left = `${leftPx.toFixed(1)}px`;
  handle.style.top = `${topPx.toFixed(1)}px`;
  handle.hidden = false;
}

function applyActiveTableCellVisuals() {
  const ed = $("fullEditor");
  if (!ed) return;
  syncTouchTableEditability();
  ed.querySelectorAll(".ed-td-active, .ed-td-selected").forEach(el => {
    el.classList.remove("ed-td-active", "ed-td-selected");
  });
  if (!activeTableCellRef) {
    syncTableSelectionHandle();
    syncQatClearButtonState(null, null);
    return;
  }
  const entries = collectEditorBlockEntries();
  const { itemIdx, rowIdx, cellIdx } = activeTableCellRef;
  const activeTd = findTdElementByRef(itemIdx, rowIdx, cellIdx, entries);
  if (activeTd) activeTd.classList.add("ed-td-active");

  if (selectedTableRange && selectedTableRange.itemIdx === itemIdx) {
    const doc = extractEditorRichDoc();
    if (!docHasTables(doc)) {
      syncTableSelectionHandle();
      return;
    }
    const tbl = doc.items[itemIdx];
    if (!tbl || tbl.type !== "table") {
      syncTableSelectionHandle();
      return;
    }
    const g = buildTableGrid(tbl);
    const rect = expandTableSelectionRect(g, selectedTableRange.r1, selectedTableRange.c1, selectedTableRange.r2, selectedTableRange.c2);
    const selList = g.entries.filter(e => e.r0 >= rect.r1 && e.r1 <= rect.r2 && e.c0 >= rect.c1 && e.c1 <= rect.c2);
    if (selList.length > 1) {
      selList.forEach(en => {
        const td = findTdElementByRef(itemIdx, en.rowIdx, en.cellIdx, entries);
        if (td) td.classList.add("ed-td-selected");
      });
    }
  }
  syncTableSelectionHandle();
  syncQatClearButtonState();
}

function focusTableCell(itemIdx, rowIdx, cellIdx, atEnd = false, shouldFocus = true) {
  const ed = $("fullEditor");
  if (!ed) return;
  const ref = { itemIdx, rowIdx, cellIdx };
  activeTableCellRef = ref;
  const touchMode = isTouchCellSelectMode();
  if (touchMode) {
    editingTableCellRef = shouldFocus ? { ...ref } : null;
  }
  const td = findTdElementByRef(itemIdx, rowIdx, cellIdx);
  if (!td) return;
  applyActiveTableCellVisuals();
  const entries = collectEditorBlockEntries();
  const cellLines = entries.filter(e => e.tdEl === td);
  if (cellLines.length) {
    const targetOff = atEnd ? cellLines[cellLines.length - 1].end : cellLines[0].start;
    lastEditorSel = { start: targetOff, end: targetOff };
    if (shouldFocus) {
      const targetEl = touchMode ? td : ed;
      try { targetEl.focus({ preventScroll: true }); } catch (e) { try { targetEl.focus(); } catch (e2) {} }
      setEditorSelectionOffsets(targetOff, targetOff);
    }
  }
  syncFormatToolbarState();
}

function getLiveTextSelectionForClear() {
  const ed = $("fullEditor");
  if (!ed) return null;
  const offs = getEditorSelectionOffsets();
  if (offs.inEditor && offs.end > offs.start) {
    return { start: offs.start, end: offs.end };
  }
  const now = Date.now();
  const maxLen = getEditorText().length;
  const hasPending = pendingFormatSel.end > pendingFormatSel.start &&
    (activeRibbonTab !== null || (now - pendingFormatSel.ts) < 1200);
  if (hasPending) {
    const s = Math.max(0, Math.min(maxLen, pendingFormatSel.start));
    const e = Math.max(s, Math.min(maxLen, pendingFormatSel.end));
    if (e > s) return { start: s, end: e };
  }
  return null;
}

function syncQatClearButtonState(docOverride = null, ctxOverride = undefined) {
  const btn = $("editorClearSelBtn");
  const txtEl = $("editorClearSelText");
  const qatClear = $("editorQatClear");
  const qatCopy = $("editorQatCopy");
  const qatPaste = $("editorQatPaste");
  const isOpen = Boolean($("editorOverlay") && $("editorOverlay").classList.contains("open"));

  if (!isOpen) {
    if (btn) btn.disabled = true;
    if (qatClear) qatClear.disabled = true;
    if (qatCopy) qatCopy.disabled = true;
    if (qatPaste) qatPaste.disabled = true;
    return;
  }

  const selRange = getLiveTextSelectionForClear();
  const hasTextSel = Boolean(selRange && selRange.end > selRange.start);
  const ctx = ctxOverride !== undefined ? ctxOverride : getActiveTableContext(docOverride);
  const hasActiveCell = Boolean(ctx && ctx.selectedEntries && ctx.selectedEntries.length > 0);
  const isMultiCell = Boolean(hasActiveCell && ctx.selectedEntries.length > 1);
  const hasCellText = Boolean(hasActiveCell && ctx.selectedEntries.some(en => Boolean(en.cell && en.cell.text)));
  const hasCellStyle = Boolean(
    hasActiveCell &&
    ctx.selectedEntries.some(en => Boolean(en.cell && en.cell.cellStyle && !isDefaultRunStyle(en.cell.cellStyle)))
  );

  // Clear (Home menu + QAT): enabled when text is highlighted OR active/selected cell(s) have text
  const canClear = hasTextSel || hasCellText;
  let clearLabel = "Remove Selection / Cell";
  if (isMultiCell) {
    clearLabel = `Clear ${ctx.selectedEntries.length} Selected Cells`;
  } else if (hasTextSel) {
    clearLabel = "Remove Selected Text";
  } else if (hasActiveCell) {
    clearLabel = "Clear Active Cell";
  }
  if (btn) {
    btn.disabled = !canClear;
    btn.title = clearLabel;
    btn.setAttribute("aria-label", clearLabel);
  }
  if (txtEl) txtEl.textContent = clearLabel;
  if (qatClear) {
    qatClear.disabled = !canClear;
    qatClear.title = clearLabel;
    qatClear.setAttribute("aria-label", clearLabel);
  }

  // QAT Copy (selection or active cell(s) with formatting ONLY — bottom button copies full document)
  const canCopySel = hasTextSel || hasCellText || hasCellStyle;
  let copyLabel = "Copy selection or active cell (with formatting)";
  if (isMultiCell) {
    copyLabel = `Copy ${ctx.selectedEntries.length} Selected Cells (with formatting)`;
  } else if (hasTextSel) {
    copyLabel = "Copy Selected Text (with formatting)";
  } else if (hasActiveCell) {
    copyLabel = "Copy Active Cell (with formatting)";
  }
  if (qatCopy) {
    qatCopy.disabled = !canCopySel;
    qatCopy.title = copyLabel;
    qatCopy.setAttribute("aria-label", copyLabel);
  }

  // QAT Paste (always enabled while editor is open, contextual tooltip for table cells)
  if (qatPaste) {
    qatPaste.disabled = false;
    const pasteLabel = isMultiCell
      ? `Paste into ${ctx.selectedEntries.length} Selected Cells`
      : (hasActiveCell ? "Paste into Active Cell (with formatting)" : "Paste with formatting (Ctrl+V)");
    qatPaste.title = pasteLabel;
    qatPaste.setAttribute("aria-label", pasteLabel);
  }
}

function syncTableToolbarState(docOverride = null) {
  const ctx = getActiveTableContext(docOverride);
  const inTbl = Boolean(ctx);
  const tblTab = $("ribbonTabTable");
  if (tblTab) {
    tblTab.classList.toggle("tab-contextual", inTbl);
  }
  const setDis = (id, dis) => { const el = $(id); if (el) el.disabled = Boolean(dis); };
  const setAct = (id, on) => {
    const el = $(id);
    if (!el) return;
    el.classList.toggle("active", Boolean(on));
    el.setAttribute("aria-pressed", String(Boolean(on)));
  };

  setDis("tblRowAbove", !inTbl);
  setDis("tblRowBelow", !inTbl);
  setDis("tblRowDel", !inTbl || ctx.gridInfo.rowCount <= 1);
  setDis("tblColLeft", !inTbl);
  setDis("tblColRight", !inTbl);
  setDis("tblColDel", !inTbl || ctx.gridInfo.colCount <= 1);
  setDis("tblDelete", !inTbl);

  const canMergeRight = Boolean(inTbl && ctx.activeEntry.c1 + 1 < ctx.gridInfo.colCount);
  const canMergeDown = Boolean(inTbl && ctx.activeEntry.r1 + 1 < ctx.gridInfo.rowCount);
  const canMergeSel = Boolean(inTbl && ctx.selectedEntries.length > 1);
  const canSplit = Boolean(inTbl && (ctx.activeEntry.cell.colspan > 1 || ctx.activeEntry.cell.rowspan > 1));

  setDis("tblMergeRight", !canMergeRight);
  setDis("tblMergeDown", !canMergeDown);
  setDis("tblMergeSel", !canMergeSel);
  setDis("tblSplitCell", !canSplit);
  const anySelectedCellHasText = Boolean(inTbl && ctx.selectedEntries.some(en => Boolean(en.cell.text)));
  setDis("tblCopyCell", !inTbl);
  setDis("tblPasteCells", !inTbl);
  setDis("tblClearCells", !anySelectedCellHasText);
  if ($("tblCopyCell")) {
    $("tblCopyCell").textContent = (inTbl && ctx.selectedEntries.length > 1) ? "Copy Cells" : "Copy Cell";
  }
  if ($("tblPasteCells")) {
    $("tblPasteCells").textContent = (inTbl && ctx.selectedEntries.length > 1)
      ? `Paste (${ctx.selectedEntries.length} Cells)`
      : "Paste to Cells";
  }
  if ($("tblClearCells")) {
    $("tblClearCells").textContent = (inTbl && ctx.selectedEntries.length > 1)
      ? `Clear Cells (${ctx.selectedEntries.length})`
      : "Clear Cell";
  }
  syncQatClearButtonState(docOverride, ctx);

  ["tblAlignLeft", "tblAlignCenter", "tblAlignRight", "tblAlignJustify"].forEach(id => setDis(id, !inTbl));
  ["tblValignTop", "tblValignMiddle", "tblValignBottom"].forEach(id => setDis(id, !inTbl));
  setDis("tblWrapCell", !inTbl);
  setDis("tblWrapAll", !inTbl);

  if (!inTbl) {
    ["tblAlignLeft", "tblAlignCenter", "tblAlignRight", "tblAlignJustify", "tblValignTop", "tblValignMiddle", "tblValignBottom"].forEach(id => setAct(id, false));
    setAct("tblWrapCell", false);
    setAct("tblWrapAll", false);
    if ($("tblWrapCell")) $("tblWrapCell").textContent = "Wrap Cell: On";
    if ($("tblColWidthInput")) { $("tblColWidthInput").disabled = true; $("tblColWidthInput").value = ""; }
    if ($("tblRowHeightInput")) { $("tblRowHeightInput").disabled = true; $("tblRowHeightInput").value = ""; }
    if ($("tblResetSizeBtn")) $("tblResetSizeBtn").disabled = true;
    return;
  }

  const selCells = ctx.selectedEntries.map(e => e.cell);
  const commonAlign = selCells.every(c => c.align === selCells[0].align) ? selCells[0].align : null;
  const commonValign = selCells.every(c => c.valign === selCells[0].valign) ? selCells[0].valign : null;
  const allWrap = selCells.every(c => c.wrap !== false);
  const tableAllWrap = !tableHasNoWrapCell(ctx.table);

  setAct("tblAlignLeft", commonAlign === "left");
  setAct("tblAlignCenter", commonAlign === "center");
  setAct("tblAlignRight", commonAlign === "right");
  setAct("tblAlignJustify", commonAlign === "justify");
  setAct("tblValignTop", commonValign === "top");
  setAct("tblValignMiddle", commonValign === "middle");
  setAct("tblValignBottom", commonValign === "bottom");
  setAct("tblWrapCell", allWrap);
  setAct("tblWrapAll", tableAllWrap);
  if ($("tblWrapCell")) $("tblWrapCell").textContent = allWrap ? "Wrap Cell: On" : "Wrap Cell: Off";

  const colWInp = $("tblColWidthInput");
  const rowHInp = $("tblRowHeightInput");
  const rstBtn = $("tblResetSizeBtn");
  const effCols = getEffectiveColWidths(ctx.table, ctx.gridInfo.colCount);
  const c0 = ctx.activeEntry.c0;
  const r0 = ctx.activeEntry.r0;
  if (colWInp) {
    colWInp.disabled = ctx.gridInfo.colCount <= 1;
    if (document.activeElement !== colWInp) {
      colWInp.value = String(Math.round(effCols[c0] || (100 / ctx.gridInfo.colCount)));
    }
  }
  if (rowHInp) {
    rowHInp.disabled = false;
    if (document.activeElement !== rowHInp) {
      const rh = (Array.isArray(ctx.table.rowHeights) && ctx.table.rowHeights[r0]) ? ctx.table.rowHeights[r0] : null;
      rowHInp.value = rh ? ptToCmDisplay(rh) : "";
    }
  }
  if (rstBtn) {
    const hasCustomSizes = Boolean(ctx.table.colWidths || ctx.table.rowHeights);
    rstBtn.disabled = !hasCustomSizes;
  }
}

function insertTableInEditor(rowCount = 3, colCount = 3) {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  const ed = $("fullEditor");
  if (!ed) return;

  const rN = Math.max(1, Math.min(30, Math.floor(Number(rowCount) || 3)));
  const cN = Math.max(1, Math.min(12, Math.floor(Number(colCount) || 3)));

  editorHistory.flush(() => captureEditorState());
  const doc = extractEditorRichDoc();
  const items = docToItems(doc);
  const sel = getEffectiveFormatSelection();
  clearPendingFormatSel();
  const map = computeItemsOffsetMap(items);

  // Determine insertion index in items
  let insertAt = items.length;
  for (let ii = 0; ii < map.pRanges.length; ii++) {
    const pr = map.pRanges[ii];
    if (sel.start >= pr.start && sel.start <= pr.end) {
      if (pr.type === "p" && pr.item.text === "") {
        insertAt = ii;
        items.splice(ii, 1); // replace empty current paragraph with table
      } else {
        insertAt = ii + 1;
      }
      break;
    }
  }

  const newTable = createTableItem(rN, cN, true);
  items.splice(insertAt, 0, newTable);

  // Always guarantee an editable paragraph after the table so the user can type below it
  if (insertAt + 1 >= items.length || items[insertAt + 1].type === "table") {
    items.splice(insertAt + 1, 0, { type: "p", text: "", ...normalizeBlockMeta(null), runs: [] });
  }

  const nextDoc = itemsToDoc(items, doc.margins);
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;
  selectedTableRange = null;
  activeTableCellRef = { itemIdx: insertAt, rowIdx: 0, cellIdx: 0 };
  editorTypingFormat = null;

  isProgrammaticEdit = true;
  try {
    renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
    if (scroller) scroller.scrollTop = savedScroll;
    focusTableCell(insertAt, 0, 0, false, !isTouchCellSelectMode());
    syncKnownEditorState();
    editorCount();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  flash(`Inserted ${rN}×${cN} table`);
}

function mergeTableCellsInRect(table, r1, c1, r2, c2) {
  const g = buildTableGrid(table);
  const rect = expandTableSelectionRect(g, r1, c1, r2, c2);
  const toMerge = g.entries.filter(e => e.r0 >= rect.r1 && e.r1 <= rect.r2 && e.c0 >= rect.c1 && e.c1 <= rect.c2);
  if (toMerge.length <= 1) return null;

  toMerge.sort((a, b) => a.r0 - b.r0 || a.c0 - b.c0);
  const primary = toMerge[0];
  const mergedParts = [];
  const mergedRuns = [];
  let accLen = 0;

  for (let i = 0; i < toMerge.length; i++) {
    const c = toMerge[i].cell;
    if (!c.text) continue;
    if (mergedParts.length > 0) {
      mergedParts.push("\n");
      accLen += 1;
    }
    mergedParts.push(c.text);
    for (let k = 0; k < c.runs.length; k++) {
      const r = c.runs[k];
      mergedRuns.push({ start: accLen + r.start, end: accLen + r.end, bold: r.bold, italic: r.italic, underline: r.underline, size: r.size });
    }
    accLen += c.text.length;
  }

  primary.cell.text = mergedParts.join("");
  primary.cell.runs = normalizeRichRuns(mergedRuns, primary.cell.text.length);
  primary.cell.rowspan = rect.r2 - rect.r1 + 1;
  primary.cell.colspan = rect.c2 - rect.c1 + 1;

  const absorbedSet = new Set(toMerge.slice(1).map(e => e.cell));
  for (let r = 0; r < table.rows.length; r++) {
    table.rows[r] = table.rows[r].filter(c => !absorbedSet.has(c));
  }
  // Remove any completely empty rows only if they have zero cells AND zero cells spanning through them
  const g2 = buildTableGrid(table);
  const primAfter = g2.entries.find(e => e.cell === primary.cell);
  return primAfter ? { rowIdx: primAfter.rowIdx, cellIdx: primAfter.cellIdx } : { rowIdx: 0, cellIdx: 0 };
}

function modifyTableStructure(op) {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  const ctx = getActiveTableContext();
  if (!ctx) {
    flash("Tap inside a table cell first");
    return;
  }

  editorHistory.flush(() => captureEditorState());
  const { doc, items, itemIdx, table, gridInfo, activeEntry } = ctx;
  let nextRef = { itemIdx, rowIdx: activeEntry.rowIdx, cellIdx: activeEntry.cellIdx };
  let toastMsg = "";

  if (op === "deleteTable") {
    items.splice(itemIdx, 1);
    if (!items.length) items.push({ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] });
    const nextDoc = itemsToDoc(items, doc.margins);
    activeTableCellRef = null;
    editingTableCellRef = null;
    selectedTableRange = null;
    const scroller = getEditorScroller();
    const savedScroll = scroller ? scroller.scrollTop : 0;
    isProgrammaticEdit = true;
    try {
      renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
      if (scroller) scroller.scrollTop = savedScroll;
      syncKnownEditorState();
      editorCount();
      if (isEditorFindOpen()) updateEditorFindMatches(false);
    } finally {
      isProgrammaticEdit = false;
    }
    commitEditorSnapshot();
    flash("Table deleted", {
      actionLabel: "Undo",
      onAction: () => { hideToast(); performEditorUndo(false); },
      duration: 4200
    });
    return;
  }

  if (op === "rowAbove" || op === "rowBelow") {
    const insertR = op === "rowAbove" ? activeEntry.r0 : (activeEntry.r1 + 1);
    const spannedCols = new Set();
    for (let i = 0; i < gridInfo.entries.length; i++) {
      const en = gridInfo.entries[i];
      if (en.r0 < insertR && en.r1 >= insertR) {
        en.cell.rowspan += 1;
        for (let c = en.c0; c <= en.c1; c++) spannedCols.add(c);
      }
    }
    const newRow = [];
    for (let c = 0; c < gridInfo.colCount; c++) {
      if (!spannedCols.has(c)) newRow.push(createEmptyTableCell(table.wrap));
    }
    table.rows.splice(insertR, 0, newRow);
    if (Array.isArray(table.rowHeights)) {
      table.rowHeights.splice(insertR, 0, null);
    }
    nextRef = { itemIdx, rowIdx: insertR, cellIdx: 0 };
    toastMsg = op === "rowAbove" ? "Row added above" : "Row added below";
  } else if (op === "rowDel") {
    if (gridInfo.rowCount <= 1) return;
    const delR = activeEntry.r0;
    const promoted = [];
    for (let i = 0; i < gridInfo.entries.length; i++) {
      const en = gridInfo.entries[i];
      if (en.r0 < delR && en.r1 >= delR) {
        en.cell.rowspan = Math.max(1, en.cell.rowspan - 1);
      } else if (en.r0 === delR && en.r1 > delR) {
        en.cell.rowspan -= 1;
        promoted.push({ c0: en.c0, cell: en.cell });
      }
    }
    if (promoted.length && delR + 1 < table.rows.length) {
      const nextRowGrid = [];
      for (let c = 0; c < gridInfo.colCount; c++) {
        const gNext = gridInfo.grid[delR + 1][c];
        if (gNext && gNext.r0 === delR + 1 && gNext.c0 === c) {
          nextRowGrid.push({ c0: c, cell: gNext.cell });
        }
      }
      promoted.forEach(p => nextRowGrid.push(p));
      nextRowGrid.sort((a, b) => a.c0 - b.c0);
      table.rows[delR + 1] = nextRowGrid.map(x => x.cell);
    }
    table.rows.splice(delR, 1);
    if (Array.isArray(table.rowHeights)) {
      table.rowHeights.splice(delR, 1);
      table.rowHeights = normalizeRowHeights(table.rowHeights, table.rows.length);
    }
    const targetR = Math.min(delR, table.rows.length - 1);
    nextRef = { itemIdx, rowIdx: targetR, cellIdx: 0 };
    toastMsg = "Row deleted";
  } else if (op === "colLeft" || op === "colRight") {
    const insertC = op === "colLeft" ? activeEntry.c0 : (activeEntry.c1 + 1);
    const spannedRows = new Set();
    for (let i = 0; i < gridInfo.entries.length; i++) {
      const en = gridInfo.entries[i];
      if (en.c0 < insertC && en.c1 >= insertC) {
        en.cell.colspan += 1;
        for (let r = en.r0; r <= en.r1; r++) spannedRows.add(r);
      }
    }
    for (let r = 0; r < table.rows.length; r++) {
      if (spannedRows.has(r)) continue;
      let insertIdx = 0;
      const row = table.rows[r];
      for (let ci = 0; ci < row.length; ci++) {
        const en = gridInfo.entries.find(e => e.rowIdx === r && e.cellIdx === ci);
        if (en && en.c0 < insertC) insertIdx = ci + 1;
      }
      row.splice(insertIdx, 0, createEmptyTableCell(table.wrap));
    }
    if (Array.isArray(table.colWidths) && table.colWidths.length === gridInfo.colCount) {
      const share = 100 / (gridInfo.colCount + 1);
      const nextW = table.colWidths.map(w => w * (1 - share / 100));
      nextW.splice(insertC, 0, share);
      table.colWidths = normalizeColWidths(nextW, gridInfo.colCount + 1);
    }
    const gAfter = buildTableGrid(table);
    const landed = gAfter.grid[activeEntry.r0] && gAfter.grid[activeEntry.r0][insertC];
    nextRef = landed ? { itemIdx, rowIdx: landed.rowIdx, cellIdx: landed.cellIdx } : { itemIdx, rowIdx: 0, cellIdx: 0 };
    toastMsg = op === "colLeft" ? "Column added left" : "Column added right";
  } else if (op === "colDel") {
    if (gridInfo.colCount <= 1) return;
    const delC = activeEntry.c0;
    const toRemove = new Set();
    for (let i = 0; i < gridInfo.entries.length; i++) {
      const en = gridInfo.entries[i];
      if (en.c0 <= delC && en.c1 >= delC) {
        if (en.cell.colspan > 1) {
          en.cell.colspan -= 1;
        } else {
          toRemove.add(en.cell);
        }
      }
    }
    for (let r = 0; r < table.rows.length; r++) {
      table.rows[r] = table.rows[r].filter(c => !toRemove.has(c));
    }
    if (Array.isArray(table.colWidths) && table.colWidths.length === gridInfo.colCount) {
      const nextW = table.colWidths.slice();
      nextW.splice(delC, 1);
      table.colWidths = normalizeColWidths(nextW, Math.max(1, gridInfo.colCount - 1));
    }
    nextRef = { itemIdx, rowIdx: Math.min(activeEntry.r0, table.rows.length - 1), cellIdx: 0 };
    toastMsg = "Column deleted";
  } else if (op === "mergeRight") {
    if (activeEntry.c1 + 1 >= gridInfo.colCount) {
      flash("No cell to the right");
      return;
    }
    const res = mergeTableCellsInRect(table, activeEntry.r0, activeEntry.c0, activeEntry.r1, activeEntry.c1 + 1);
    if (!res) return;
    nextRef = { itemIdx, rowIdx: res.rowIdx, cellIdx: res.cellIdx };
    toastMsg = "Merged cell right";
  } else if (op === "mergeDown") {
    if (activeEntry.r1 + 1 >= gridInfo.rowCount) {
      flash("No cell below");
      return;
    }
    const res = mergeTableCellsInRect(table, activeEntry.r0, activeEntry.c0, activeEntry.r1 + 1, activeEntry.c1);
    if (!res) return;
    nextRef = { itemIdx, rowIdx: res.rowIdx, cellIdx: res.cellIdx };
    toastMsg = "Merged cell down";
  } else if (op === "mergeSel") {
    if (ctx.selectedEntries.length <= 1) {
      flash("Select 2+ cells (Shift+click or drag) first");
      return;
    }
    const res = mergeTableCellsInRect(table, ctx.rect.r1, ctx.rect.c1, ctx.rect.r2, ctx.rect.c2);
    if (!res) return;
    nextRef = { itemIdx, rowIdx: res.rowIdx, cellIdx: res.cellIdx };
    toastMsg = "Cells merged";
  } else if (op === "splitCell") {
    if (activeEntry.cell.colspan <= 1 && activeEntry.cell.rowspan <= 1) {
      flash("Cell is not merged");
      return;
    }
    const { r0, c0, r1, c1, cell } = activeEntry;
    const cellWrap = cell.wrap;
    cell.colspan = 1;
    cell.rowspan = 1;
    for (let r = r0; r <= r1; r++) {
      // Rebuild row in column order by inserting new 1x1 cells at every newly uncovered slot
      const rowSlots = [];
      for (let c = 0; c < gridInfo.colCount; c++) {
        const gCell = gridInfo.grid[r][c];
        if (gCell === activeEntry) {
          if (r === r0 && c === c0) {
            rowSlots.push({ c0: c, cell });
          } else {
            rowSlots.push({ c0: c, cell: createEmptyTableCell(cellWrap) });
          }
        } else if (gCell && gCell.r0 === r && gCell.c0 === c) {
          rowSlots.push({ c0: c, cell: gCell.cell });
        }
      }
      rowSlots.sort((a, b) => a.c0 - b.c0);
      table.rows[r] = rowSlots.map(x => x.cell);
    }
    const gAfter = buildTableGrid(table);
    const origAfter = gAfter.entries.find(e => e.cell === cell);
    nextRef = origAfter ? { itemIdx, rowIdx: origAfter.rowIdx, cellIdx: origAfter.cellIdx } : { itemIdx, rowIdx: r0, cellIdx: 0 };
    toastMsg = "Cell split";
  } else {
    return;
  }

  const nextDoc = itemsToDoc(items, doc.margins);
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;
  selectedTableRange = null;
  activeTableCellRef = nextRef;

  isProgrammaticEdit = true;
  try {
    renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
    if (scroller) scroller.scrollTop = savedScroll;
    const keepQuiet = Boolean(isTouchCellSelectMode());
    focusTableCell(nextRef.itemIdx, nextRef.rowIdx, nextRef.cellIdx, false, !keepQuiet);
    syncKnownEditorState();
    editorCount();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  if (toastMsg) flash(toastMsg);
}

function applyTableCellAlignment(align) {
  if (!VALID_ALIGNS.has(align)) return;
  const ctx = getActiveTableContext();
  if (!ctx) return;
  let changed = false;
  ctx.selectedEntries.forEach(en => {
    if (en.cell.align !== align) {
      en.cell.align = align;
      changed = true;
    }
  });
  if (!changed) {
    syncFormatToolbarState();
    return;
  }
  editorHistory.flush(() => captureEditorState());
  const sel = getEffectiveFormatSelection();
  const nextDoc = itemsToDoc(ctx.items, ctx.doc.margins);
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;
  const keepMenuQuiet = Boolean((activeRibbonTab && isTouchDevice()) || isSingleSelectedTableCellNotEditing(ctx));
  isProgrammaticEdit = true;
  try {
    renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
    if (scroller) scroller.scrollTop = savedScroll;
    if (!keepMenuQuiet && ctx.selectedEntries.length === 1 && !isTouchDevice()) {
      const ed = $("fullEditor");
      if (safeFocusElement(ed)) {
        setEditorSelectionOffsets(sel.start, sel.end);
      }
    }
    syncKnownEditorState();
    editorCount();
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  syncFormatToolbarState();
}

function applyTableCellValign(valign) {
  if (!VALID_VALIGNS.has(valign)) return;
  const ctx = getActiveTableContext();
  if (!ctx) return;
  let changed = false;
  ctx.selectedEntries.forEach(en => {
    if (en.cell.valign !== valign) {
      en.cell.valign = valign;
      changed = true;
    }
  });
  if (!changed) {
    syncFormatToolbarState();
    return;
  }
  editorHistory.flush(() => captureEditorState());
  const sel = getEffectiveFormatSelection();
  const nextDoc = itemsToDoc(ctx.items, ctx.doc.margins);
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;
  const keepMenuQuiet = Boolean((activeRibbonTab && isTouchDevice()) || isSingleSelectedTableCellNotEditing(ctx));
  isProgrammaticEdit = true;
  try {
    renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
    if (scroller) scroller.scrollTop = savedScroll;
    if (!keepMenuQuiet && ctx.selectedEntries.length === 1 && !isTouchDevice()) {
      const ed = $("fullEditor");
      if (safeFocusElement(ed)) {
        setEditorSelectionOffsets(sel.start, sel.end);
      }
    }
    syncKnownEditorState();
    editorCount();
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  syncFormatToolbarState();
}

function toggleTableTextWrap(scope = "cell") {
  const ctx = getActiveTableContext();
  if (!ctx) return;
  editorHistory.flush(() => captureEditorState());
  let nextWrap;
  if (scope === "table") {
    const currentlyAllWrap = !tableHasNoWrapCell(ctx.table);
    nextWrap = !currentlyAllWrap;
    ctx.table.wrap = nextWrap;
    for (let r = 0; r < ctx.table.rows.length; r++) {
      for (let c = 0; c < ctx.table.rows[r].length; c++) {
        ctx.table.rows[r][c].wrap = nextWrap;
      }
    }
  } else {
    const selCells = ctx.selectedEntries.map(e => e.cell);
    const currentlyWrap = selCells.every(c => c.wrap !== false);
    nextWrap = !currentlyWrap;
    selCells.forEach(c => { c.wrap = nextWrap; });
    ctx.table.wrap = !tableHasNoWrapCell(ctx.table);
  }
  const sel = getEffectiveFormatSelection();
  const nextDoc = itemsToDoc(ctx.items, ctx.doc.margins);
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;
  const keepMenuQuiet = Boolean((activeRibbonTab && isTouchDevice()) || isSingleSelectedTableCellNotEditing(ctx));
  isProgrammaticEdit = true;
  try {
    renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
    if (scroller) scroller.scrollTop = savedScroll;
    if (!keepMenuQuiet && ctx.selectedEntries.length === 1 && !isTouchDevice()) {
      const ed = $("fullEditor");
      if (safeFocusElement(ed)) {
        setEditorSelectionOffsets(sel.start, sel.end);
      }
    }
    syncKnownEditorState();
    editorCount();
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  syncFormatToolbarState();
  flash(scope === "table"
    ? (nextWrap ? "Table text wrap: On" : "Table text wrap: Off")
    : (nextWrap ? "Cell text wrap: On" : "Cell text wrap: Off"));
}

function handleTableKeydown(event) {
  const ed = $("fullEditor");
  if (!ed) return false;
  const sel = window.getSelection ? window.getSelection() : null;
  if (!sel || sel.rangeCount === 0) return false;
  const range = sel.getRangeAt(0);
  const td = findTdElementFromNode(range.startContainer);
  if (!td) {
    // Guard against Backspace/Delete outside a table deleting a whole contenteditable="false" table
    if (range.collapsed && (event.key === "Backspace" || event.key === "Delete")) {
      let blk = range.startContainer.nodeType === 3 ? range.startContainer.parentElement : range.startContainer;
      while (blk && blk.parentElement && blk.parentElement !== ed && !blk.parentElement.classList.contains("ed-page")) {
        blk = blk.parentElement;
      }
      if (blk && blk.classList && blk.classList.contains("ed-p")) {
        const entries = collectEditorBlockEntries();
        const off = domPositionToEditorOffset(entries, range.startContainer, range.startOffset);
        const curEn = entries.find(en => en.el === blk);
        if (curEn) {
          if (event.key === "Backspace" && off <= curEn.start) {
            if (blk.previousElementSibling && blk.previousElementSibling.classList.contains("ed-table-wrap")) {
              event.preventDefault();
              return true;
            }
            if (!blk.previousElementSibling && blk.parentElement && blk.parentElement.classList.contains("ed-page") && blk.parentElement.previousElementSibling && blk.parentElement.previousElementSibling.classList.contains("ed-pagebreak")) {
              event.preventDefault();
              return true;
            }
          }
          if (event.key === "Delete" && off >= curEn.end) {
            if (blk.nextElementSibling && blk.nextElementSibling.classList.contains("ed-table-wrap")) {
              event.preventDefault();
              return true;
            }
            if (!blk.nextElementSibling && blk.parentElement && blk.parentElement.classList.contains("ed-page") && blk.parentElement.nextElementSibling && blk.parentElement.nextElementSibling.classList.contains("ed-pagebreak")) {
              event.preventDefault();
              return true;
            }
          }
        }
      }
    }
    return false;
  }
  const ref = readTdRef(td);
  if (!ref) return false;
  activeTableCellRef = ref;

  if (event.key === "Tab") {
    event.preventDefault();
    const doc = extractEditorRichDoc();
    const items = docToItems(doc);
    const tbl = items[ref.itemIdx];
    if (!tbl || tbl.type !== "table") return true;
    const g = buildTableGrid(tbl);
    const idx = g.entries.findIndex(e => e.rowIdx === ref.rowIdx && e.cellIdx === ref.cellIdx);
    if (idx === -1) return true;
    if (event.shiftKey) {
      if (idx > 0) {
        const prev = g.entries[idx - 1];
        selectedTableRange = null;
        focusTableCell(ref.itemIdx, prev.rowIdx, prev.cellIdx, true, true);
      }
    } else if (idx + 1 < g.entries.length) {
      const next = g.entries[idx + 1];
      selectedTableRange = null;
      focusTableCell(ref.itemIdx, next.rowIdx, next.cellIdx, false, true);
    } else {
      // Tab on very last cell appends a new row below (MS Word behavior)
      modifyTableStructure("rowBelow");
    }
    return true;
  }

  // Prevent Backspace at cell start or Delete at cell end from destroying table cells
  if (range.collapsed && (event.key === "Backspace" || event.key === "Delete")) {
    const entries = collectEditorBlockEntries();
    const cellLines = entries.filter(e => e.tdEl === td);
    if (cellLines.length) {
      const off = domPositionToEditorOffset(entries, range.startContainer, range.startOffset);
      if (event.key === "Backspace" && off <= cellLines[0].start) {
        event.preventDefault();
        return true;
      }
      if (event.key === "Delete" && off >= cellLines[cellLines.length - 1].end) {
        event.preventDefault();
        return true;
      }
    }
  }
  return false;
}

// =========================================================================
// Interactive Table Column & Row Resize Engine (Drag Borders + Menu Inputs)
// =========================================================================
let tableHandlesSyncRaf = null;
let activeTableResizeDrag = null;
let suppressNextTableClick = false;

function scheduleTableHandlesSync() {
  if (typeof requestAnimationFrame !== "function") {
    syncAllTableResizeHandles();
    return;
  }
  if (tableHandlesSyncRaf !== null) cancelAnimationFrame(tableHandlesSyncRaf);
  tableHandlesSyncRaf = requestAnimationFrame(() => {
    tableHandlesSyncRaf = null;
    syncAllTableResizeHandles();
  });
}

function getEditorTablePtScale() {
  const ed = $("fullEditor");
  if (ed) {
    const raw = parseFloat(ed.style.getPropertyValue("--ed-pt-scale"));
    if (Number.isFinite(raw) && raw > 0.2) return raw;
  }
  return 96 / 72;
}

function commitTableSizesToModel(itemIdx, nextColWidths, nextRowHeights, toastMsg = null) {
  const ed = $("fullEditor");
  if (!ed) return;
  const doc = extractEditorRichDoc();
  const items = docToItems(doc);
  const tbl = items[itemIdx];
  if (!tbl || tbl.type !== "table") return;
  const g = buildTableGrid(tbl);

  if (nextColWidths !== undefined) {
    tbl.colWidths = nextColWidths ? normalizeColWidths(nextColWidths, g.colCount) : null;
  }
  if (nextRowHeights !== undefined) {
    tbl.rowHeights = nextRowHeights ? normalizeRowHeights(nextRowHeights, g.rowCount) : null;
  }

  const nextDoc = itemsToDoc(items, doc.margins);
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;
  isProgrammaticEdit = true;
  try {
    renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
    if (scroller) scroller.scrollTop = savedScroll;
    syncKnownEditorState();
    editorCount();
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  syncFormatToolbarState();
  if (toastMsg) flash(toastMsg);
}

function bindColResizerHandle(handle, wrapDiv, tbl, itemIdx, colIdx, colCount) {
  const ensureTip = () => {
    let tip = wrapDiv.querySelector(".ed-tbl-resize-tip");
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "ed-tbl-resize-tip";
      tip.setAttribute("contenteditable", "false");
      tip.hidden = true;
      wrapDiv.appendChild(tip);
    }
    return tip;
  };

  handle.addEventListener("touchstart", e => {
    e.preventDefault();
    e.stopPropagation();
    suppressNextTableClick = true;
    suppressEditorKeyboardForTableTouch(700);
    exitTableCellEditMode(true);
  }, { passive: false });

  handle.addEventListener("mousedown", e => {
    e.preventDefault();
    e.stopPropagation();
    suppressNextTableClick = true;
    suppressEditorKeyboardForTableTouch(700);
  });

  handle.addEventListener("click", e => {
    e.preventDefault();
    e.stopPropagation();
    suppressEditorKeyboardForTableTouch(400);
  });

  handle.addEventListener("dblclick", e => {
    e.preventDefault();
    e.stopPropagation();
    suppressEditorKeyboardForTableTouch(500);
    editorHistory.flush(() => captureEditorState());
    commitTableSizesToModel(itemIdx, null, undefined, "Equalized column widths");
  });

  handle.addEventListener("pointerdown", e => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    e.stopPropagation();
    suppressNextTableClick = true;
    const isTouch = e.pointerType === "touch" || isTouchCellSelectMode();
    if (isTouch) {
      suppressEditorKeyboardForTableTouch(700);
      exitTableCellEditMode(true);
    }
    try { handle.setPointerCapture(e.pointerId); } catch (err) {}

    const tblRect = tbl.getBoundingClientRect();
    const tblW = Math.max(120, tblRect.width);
    const cols = Array.from(tbl.querySelectorAll(":scope > colgroup > col"));
    let startWidths;
    if (tbl.dataset.colWidths) {
      const p = tbl.dataset.colWidths.split(",").map(Number);
      startWidths = normalizeColWidths(p, colCount);
    }
    if (!startWidths) {
      const rawPcts = cols.map(c => parseFloat(c.style.width) || (100 / colCount));
      startWidths = normalizeColWidths(rawPcts, colCount) || getEffectiveColWidths(null, colCount);
    }

    const minPct = Math.max(6, Math.min(12, Math.round((44 / tblW) * 100)));
    const ptScale = getEditorTablePtScale();
    const tip = ensureTip();
    if (!isTouch) handle.classList.add("dragging");
    wrapDiv.classList.add("tbl-resizing");

    activeTableResizeDrag = {
      kind: "col",
      pointerId: e.pointerId,
      isTouch,
      itemIdx,
      colIdx,
      startX: e.clientX,
      tblW,
      startWidths,
      liveWidths: startWidths.slice(),
      minPct,
      cols,
      ptScale,
      tip,
      historyFlushed: false,
      changed: false
    };

    const showColTip = widths => {
      let leftPct = 0;
      for (let i = 0; i <= colIdx; i++) leftPct += widths[i];
      const leftPx = (leftPct / 100) * tblW;
      handle.style.left = `${leftPx.toFixed(1)}px`;
      const cm = ((widths[colIdx] / 100) * tblW) / (ptScale * PT_PER_CM);
      tip.hidden = false;
      tip.textContent = `Col ${colIdx + 1}: ${cm.toFixed(1)} cm (${Math.round(widths[colIdx])}%)`;
      tip.style.left = `${Math.max(4, Math.min(tblW - 125, leftPx - 54)).toFixed(1)}px`;
      tip.style.top = "4px";
    };
    if (!isTouch) showColTip(startWidths);

    const onMove = ev => {
      if (!activeTableResizeDrag || ev.pointerId !== activeTableResizeDrag.pointerId) return;
      ev.preventDefault();
      const d = activeTableResizeDrag;
      if (d.isTouch && !d.changed && Math.abs(ev.clientX - d.startX) < 4) return;
      if (!d.historyFlushed) {
        editorHistory.flush(() => captureEditorState());
        d.historyFlushed = true;
        handle.classList.add("dragging");
      }
      const deltaPct = ((ev.clientX - d.startX) / d.tblW) * 100;
      const pairSum = d.startWidths[d.colIdx] + d.startWidths[d.colIdx + 1];
      const clampedLeft = Math.max(d.minPct, Math.min(pairSum - d.minPct, d.startWidths[d.colIdx] + deltaPct));
      const newLeft = Math.round(clampedLeft * 100) / 100;
      const newRight = Math.round((pairSum - newLeft) * 100) / 100;
      const next = d.startWidths.slice();
      next[d.colIdx] = newLeft;
      next[d.colIdx + 1] = newRight;
      d.liveWidths = next;
      d.changed = true;
      for (let i = 0; i < d.cols.length && i < next.length; i++) {
        d.cols[i].style.width = `${next[i]}%`;
      }
      tbl.dataset.colWidths = next.join(",");
      showColTip(next);
    };

    const onUp = ev => {
      if (!activeTableResizeDrag || ev.pointerId !== activeTableResizeDrag.pointerId) return;
      const d = activeTableResizeDrag;
      activeTableResizeDrag = null;
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointercancel", onUp);
      try { handle.releasePointerCapture(ev.pointerId); } catch (err) {}
      handle.classList.remove("dragging");
      wrapDiv.classList.remove("tbl-resizing");
      d.tip.hidden = true;
      if (d.isTouch) suppressEditorKeyboardForTableTouch(500);
      if (d.changed) {
        commitTableSizesToModel(d.itemIdx, d.liveWidths, undefined);
      }
    };

    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
    document.addEventListener("pointercancel", onUp);
  });
}

function bindRowResizerHandle(handle, wrapDiv, tbl, tr, itemIdx, rowIdx, rowCount) {
  const ensureTip = () => {
    let tip = wrapDiv.querySelector(".ed-tbl-resize-tip");
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "ed-tbl-resize-tip";
      tip.setAttribute("contenteditable", "false");
      tip.hidden = true;
      wrapDiv.appendChild(tip);
    }
    return tip;
  };

  handle.addEventListener("touchstart", e => {
    e.preventDefault();
    e.stopPropagation();
    suppressNextTableClick = true;
    suppressEditorKeyboardForTableTouch(700);
    exitTableCellEditMode(true);
  }, { passive: false });

  handle.addEventListener("mousedown", e => {
    e.preventDefault();
    e.stopPropagation();
    suppressNextTableClick = true;
    suppressEditorKeyboardForTableTouch(700);
  });

  handle.addEventListener("click", e => {
    e.preventDefault();
    e.stopPropagation();
    suppressEditorKeyboardForTableTouch(400);
  });

  handle.addEventListener("dblclick", e => {
    e.preventDefault();
    e.stopPropagation();
    suppressEditorKeyboardForTableTouch(500);
    editorHistory.flush(() => captureEditorState());
    const doc = extractEditorRichDoc();
    const tblModel = docHasTables(doc) ? doc.items[itemIdx] : null;
    if (!tblModel || tblModel.type !== "table") return;
    const nextRh = Array.isArray(tblModel.rowHeights) ? tblModel.rowHeights.slice() : new Array(rowCount).fill(null);
    nextRh[rowIdx] = null;
    commitTableSizesToModel(itemIdx, undefined, nextRh, `Row ${rowIdx + 1} height reset to Auto`);
  });

  handle.addEventListener("pointerdown", e => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    e.stopPropagation();
    suppressNextTableClick = true;
    const isTouch = e.pointerType === "touch" || isTouchCellSelectMode();
    if (isTouch) {
      suppressEditorKeyboardForTableTouch(700);
      exitTableCellEditMode(true);
    }
    try { handle.setPointerCapture(e.pointerId); } catch (err) {}

    const ptScale = getEditorTablePtScale();
    const startHpx = Math.max(20, tr.getBoundingClientRect().height);
    const startHpt = Math.max(16, Math.round((startHpx / ptScale) * 10) / 10);
    const tip = ensureTip();
    if (!isTouch) handle.classList.add("dragging");
    wrapDiv.classList.add("tbl-resizing");

    activeTableResizeDrag = {
      kind: "row",
      pointerId: e.pointerId,
      isTouch,
      itemIdx,
      rowIdx,
      rowCount,
      startY: e.clientY,
      startHpt,
      liveHpt: startHpt,
      ptScale,
      tip,
      historyFlushed: false,
      changed: false
    };

    const showRowTip = hPt => {
      const yPx = tr.offsetTop + tr.offsetHeight;
      handle.style.top = `${yPx.toFixed(1)}px`;
      tip.hidden = false;
      tip.textContent = `Row ${rowIdx + 1}: ${ptToCmDisplay(hPt)} cm`;
      tip.style.left = "8px";
      tip.style.top = `${Math.max(4, yPx - 24).toFixed(1)}px`;
    };
    if (!isTouch) showRowTip(startHpt);

    const onMove = ev => {
      if (!activeTableResizeDrag || ev.pointerId !== activeTableResizeDrag.pointerId) return;
      ev.preventDefault();
      const d = activeTableResizeDrag;
      if (d.isTouch && !d.changed && Math.abs(ev.clientY - d.startY) < 4) return;
      if (!d.historyFlushed) {
        editorHistory.flush(() => captureEditorState());
        d.historyFlushed = true;
        handle.classList.add("dragging");
      }
      const deltaPt = (ev.clientY - d.startY) / d.ptScale;
      const nextPt = Math.max(16, Math.min(600, Math.round((d.startHpt + deltaPt) * 2) / 2));
      d.liveHpt = nextPt;
      d.changed = true;
      tr.dataset.rowH = String(nextPt);
      tr.style.height = `calc(var(--ed-pt-scale, 1.3333px) * ${nextPt})`;
      showRowTip(nextPt);
    };

    const onUp = ev => {
      if (!activeTableResizeDrag || ev.pointerId !== activeTableResizeDrag.pointerId) return;
      const d = activeTableResizeDrag;
      activeTableResizeDrag = null;
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointercancel", onUp);
      try { handle.releasePointerCapture(ev.pointerId); } catch (err) {}
      handle.classList.remove("dragging");
      wrapDiv.classList.remove("tbl-resizing");
      d.tip.hidden = true;
      if (d.isTouch) suppressEditorKeyboardForTableTouch(500);
      if (d.changed) {
        const doc = extractEditorRichDoc();
        const tblModel = docHasTables(doc) ? doc.items[d.itemIdx] : null;
        const nextRh = (tblModel && Array.isArray(tblModel.rowHeights))
          ? tblModel.rowHeights.slice()
          : new Array(d.rowCount).fill(null);
        while (nextRh.length < d.rowCount) nextRh.push(null);
        nextRh[d.rowIdx] = d.liveHpt;
        commitTableSizesToModel(d.itemIdx, undefined, nextRh);
      }
    };

    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
    document.addEventListener("pointercancel", onUp);
  });
}

function syncAllTableResizeHandles() {
  if (activeTableResizeDrag) return;
  const ed = $("fullEditor");
  if (!ed) return;
  const wraps = ed.querySelectorAll(".ed-table-wrap");
  if (!wraps.length) return;

  const entries = collectEditorBlockEntries();
  const docForGrid = extractEditorRichDoc();

  wraps.forEach(wrapDiv => {
    const tbl = wrapDiv.querySelector("table.ed-table");
    const handlesEl = wrapDiv.querySelector(".ed-tbl-handles");
    if (!tbl || !handlesEl) return;

    // Resolve live itemIdx from DOM entries so inserting lines above the table never stales handles
    let itemIdx = parseInt(wrapDiv.dataset.ii || tbl.dataset.ii || "0", 10);
    for (let ei = 0; ei < entries.length; ei++) {
      if (entries[ei].tableEl === tbl) {
        itemIdx = entries[ei].itemIdx;
        break;
      }
    }

    const tblW = tbl.offsetWidth;
    const tblH = tbl.offsetHeight;
    if (tblW <= 10 || tblH <= 10) return;

    handlesEl.style.left = `${tbl.offsetLeft}px`;
    handlesEl.style.top = `${tbl.offsetTop}px`;
    handlesEl.style.width = `${tblW}px`;
    handlesEl.style.height = `${tblH}px`;
    handlesEl.textContent = "";

    const cols = Array.from(tbl.querySelectorAll(":scope > colgroup > col"));
    const colCount = cols.length;
    if (colCount > 1) {
      let widths;
      if (tbl.dataset.colWidths) {
        widths = normalizeColWidths(tbl.dataset.colWidths.split(",").map(Number), colCount);
      }
      if (!widths) {
        widths = normalizeColWidths(cols.map(c => parseFloat(c.style.width) || (100 / colCount)), colCount)
          || getEffectiveColWidths(null, colCount);
      }
      const tblRect = tbl.getBoundingClientRect();
      const edgePxByCol = new Array(colCount - 1).fill(null);
      const tblModel = docHasTables(docForGrid) ? docForGrid.items[itemIdx] : null;
      if (tblModel && tblModel.type === "table") {
        const gLive = buildTableGrid(tblModel);
        for (let ei = 0; ei < gLive.entries.length; ei++) {
          const en = gLive.entries[ei];
          if (en.c1 < colCount - 1 && edgePxByCol[en.c1] === null) {
            const tdEl = findTdElementByRef(itemIdx, en.rowIdx, en.cellIdx, entries);
            if (tdEl) {
              const tdRect = tdEl.getBoundingClientRect();
              if (tdRect.width > 0) edgePxByCol[en.c1] = tdRect.right - tblRect.left;
            }
          }
        }
      }
      let cumPct = 0;
      for (let c = 0; c < colCount - 1; c++) {
        cumPct += widths[c];
        const leftPx = edgePxByCol[c] !== null ? edgePxByCol[c] : ((cumPct / 100) * tblW);
        const bar = document.createElement("div");
        bar.className = "ed-col-resizer";
        bar.style.left = `${leftPx.toFixed(1)}px`;
        bar.style.height = `${tblH}px`;
        bar.title = "Drag to resize column · Double-click to equalize";
        bindColResizerHandle(bar, wrapDiv, tbl, itemIdx, c, colCount);
        handlesEl.appendChild(bar);
      }
    }

    const trs = Array.from(tbl.querySelectorAll(":scope > tbody > tr, :scope > tr"));
    for (let r = 0; r < trs.length; r++) {
      const tr = trs[r];
      const y = tr.offsetTop + tr.offsetHeight;
      if (y <= 0) continue;
      const bar = document.createElement("div");
      bar.className = "ed-row-resizer";
      bar.style.top = `${y.toFixed(1)}px`;
      bar.style.width = `${tblW}px`;
      bar.title = "Drag to resize row · Double-click to reset auto height";
      bindRowResizerHandle(bar, wrapDiv, tbl, tr, itemIdx, r, trs.length);
      handlesEl.appendChild(bar);
    }
  });
  syncTableSelectionHandle();
}

function applyActiveTableColWidthPercent(pct) {
  const ctx = getActiveTableContext();
  if (!ctx || ctx.gridInfo.colCount <= 1) return;
  const n = ctx.gridInfo.colCount;
  const c0 = ctx.activeEntry.c0;
  const clamped = Math.max(8, Math.min(92, Math.round(Number(pct) * 100) / 100));
  if (!Number.isFinite(clamped)) return;
  const cur = getEffectiveColWidths(ctx.table, n).slice();
  const otherSum = cur.reduce((acc, v, i) => (i === c0 ? acc : acc + v), 0);
  const targetOther = 100 - clamped;
  const next = cur.map((v, i) => {
    if (i === c0) return clamped;
    if (otherSum > 0) return (v / otherSum) * targetOther;
    return targetOther / (n - 1);
  });
  editorHistory.flush(() => captureEditorState());
  commitTableSizesToModel(ctx.itemIdx, next, undefined);
}

function applyActiveTableRowHeightCm(cmVal) {
  const ctx = getActiveTableContext();
  if (!ctx) return;
  const r0 = ctx.activeEntry.r0;
  const nextRh = Array.isArray(ctx.table.rowHeights)
    ? ctx.table.rowHeights.slice()
    : new Array(ctx.gridInfo.rowCount).fill(null);
  while (nextRh.length < ctx.gridInfo.rowCount) nextRh.push(null);

  if (cmVal === "" || cmVal === null || cmVal === undefined) {
    nextRh[r0] = null;
  } else {
    const cm = parseFloat(cmVal);
    if (!Number.isFinite(cm) || cm < 0.5) return;
    nextRh[r0] = Math.max(16, Math.min(600, Math.round(cm * PT_PER_CM * 10) / 10));
  }
  editorHistory.flush(() => captureEditorState());
  commitTableSizesToModel(ctx.itemIdx, undefined, nextRh);
}

function resetActiveTableSizes() {
  const ctx = getActiveTableContext();
  if (!ctx) return;
  editorHistory.flush(() => captureEditorState());
  commitTableSizesToModel(ctx.itemIdx, null, null, "Table column widths & row heights reset");
}

// =========================================================================
// Multi-Page Document Engine (Add/Break/Duplicate/Reorder/Delete/Jump)
// =========================================================================
function getDocPageSlices(doc) {
  const items = docToItems(doc);
  const pages = [];
  let startIdx = 0;
  for (let i = 0; i < items.length; i++) {
    if (items[i].type === "pagebreak") {
      pages.push({ pageNum: pages.length + 1, startIdx, endIdx: i, breakIdx: i, items: items.slice(startIdx, i) });
      startIdx = i + 1;
    }
  }
  pages.push({ pageNum: pages.length + 1, startIdx, endIdx: items.length, breakIdx: -1, items: items.slice(startIdx) });
  return { items, pages };
}

function getCurrentEditorPageIndex(docOverride = null) {
  const doc = docOverride || extractEditorRichDoc();
  const { items, pages } = getDocPageSlices(doc);
  if (pages.length <= 1) return 0;
  const map = computeItemsOffsetMap(items);
  const sel = getEffectiveFormatSelection();
  const caret = sel.start;
  let itemIdx = items.length - 1;
  for (let i = 0; i < map.pRanges.length; i++) {
    const pr = map.pRanges[i];
    if (caret <= pr.end) {
      itemIdx = pr.itemIdx;
      break;
    }
  }
  for (let p = 0; p < pages.length; p++) {
    if (itemIdx >= pages[p].startIdx && itemIdx <= pages[p].endIdx) {
      return p;
    }
  }
  return pages.length - 1;
}

function getPageSnippet(pageSlice) {
  for (let i = 0; i < pageSlice.items.length; i++) {
    const it = pageSlice.items[i];
    if (it.type === "p" && it.text && it.text.trim()) {
      const raw = it.text.trim();
      const disp = (activeField === "legacy_text" && typeof devlysToUnicode === "function" && !HAS_DEVANAGARI_RE.test(raw))
        ? devlysToUnicode(raw).trim()
        : raw;
      return disp.slice(0, 32);
    }
    if (it.type === "table") {
      return `[Table ${it.rows.length}×${it.rows[0] ? it.rows[0].length : 1}]`;
    }
  }
  return "(Empty page)";
}

function renderPagesMenuPanel(docOverride = null) {
  const doc = docOverride || extractEditorRichDoc();
  const { pages } = getDocPageSlices(doc);
  const curIdx = getCurrentEditorPageIndex(doc);
  const total = pages.length;

  const badge = $("pagesStatusBadge");
  if (badge) badge.textContent = `Page ${curIdx + 1} of ${total}`;

  if ($("pageMoveUpBtn")) $("pageMoveUpBtn").disabled = curIdx <= 0;
  if ($("pageMoveDownBtn")) $("pageMoveDownBtn").disabled = curIdx >= total - 1;
  if ($("pageDeleteBtn")) $("pageDeleteBtn").disabled = total <= 1;

  const listEl = $("pagesNavList");
  if (!listEl) return;
  listEl.textContent = "";
  for (let p = 0; p < total; p++) {
    const pg = pages[p];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = p === curIdx ? "pages-nav-item active" : "pages-nav-item";
    btn.setAttribute("aria-current", p === curIdx ? "page" : "false");

    const numSpan = document.createElement("span");
    numSpan.className = "pages-nav-num";
    numSpan.textContent = `P${pg.pageNum}`;

    const prevSpan = document.createElement("span");
    prevSpan.className = "pages-nav-preview";
    prevSpan.textContent = getPageSnippet(pg);

    btn.appendChild(numSpan);
    btn.appendChild(prevSpan);
    const pageIndex = p;
    btn.addEventListener("click", () => {
      closeRibbonDropdown();
      jumpToEditorPage(pageIndex, true);
    });
    listEl.appendChild(btn);
  }
}

function jumpToEditorPage(pageIdx, focusCaret = true) {
  const ed = $("fullEditor");
  if (!ed) return;
  const doc = extractEditorRichDoc();
  const { items, pages } = getDocPageSlices(doc);
  const idx = Math.max(0, Math.min(pages.length - 1, pageIdx));
  const pg = pages[idx];
  const map = computeItemsOffsetMap(items);
  const firstPr = map.pRanges[pg.startIdx];
  const targetOff = firstPr ? firstPr.start : 0;

  if (focusCaret) {
    if (safeFocusElement(ed)) {
      setEditorSelectionOffsets(targetOff, targetOff);
      syncActiveTableCellFromSelection();
    } else {
      lastEditorSel = { start: targetOff, end: targetOff };
    }
    syncKnownEditorState();
    editorCount();
  }

  const scroller = getEditorScroller();
  if (scroller) {
    if (idx === 0) {
      animateElementScroll(scroller, 0, { follow: false });
    } else {
      const pbEl = ed.querySelector(`.ed-pagebreak[data-page-num="${idx + 1}"]`);
      const pgEl = ed.querySelector(`.ed-page[data-page="${idx + 1}"]`);
      const targetEl = pbEl || pgEl;
      if (targetEl) {
        const scRect = scroller.getBoundingClientRect();
        const tRect = targetEl.getBoundingClientRect();
        const stickyRuler = (editorShowRuler && editorViewMode !== "mobile") ? $("editorRulerH") : null;
        const stickyH = (stickyRuler && stickyRuler.offsetHeight) ? stickyRuler.offsetHeight : 0;
        const targetTop = Math.max(0, (tRect.top - scRect.top) + scroller.scrollTop - stickyH - 6);
        animateElementScroll(scroller, targetTop, { follow: false });
      } else {
        scheduleEditorCaretVisible({ center: false });
      }
    }
  }
}

function commitMultiPageItems(nextItems, margins, focusPageIdx, toastMsg, undoToast = false) {
  const ed = $("fullEditor");
  if (!ed) return;
  const cleanItems = nextItems.length ? nextItems : [{ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] }];
  const nextDoc = itemsToDoc(cleanItems, margins);
  activeTableCellRef = null;
  editingTableCellRef = null;
  selectedTableRange = null;
  tableDragAnchor = null;
  editorTypingFormat = null;
  clearPendingFormatSel();

  isProgrammaticEdit = true;
  try {
    renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
    syncKnownEditorState();
    editorCount();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  jumpToEditorPage(focusPageIdx, true);
  if (toastMsg) {
    if (undoToast) {
      flash(toastMsg, {
        actionLabel: "Undo",
        onAction: () => { hideToast(); performEditorUndo(false); },
        duration: 4200
      });
    } else {
      flash(toastMsg);
    }
  }
}

function addPageAtEnd() {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  editorHistory.flush(() => captureEditorState());
  const doc = extractEditorRichDoc();
  const { items, pages } = getDocPageSlices(doc);
  items.push({ type: "pagebreak" });
  items.push({ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] });
  commitMultiPageItems(items, doc.margins, pages.length, `Added Page ${pages.length + 1}`);
}

function insertPageBreakAtCursor() {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  editorHistory.flush(() => captureEditorState());
  const doc = extractEditorRichDoc();
  const items = docToItems(doc);
  const map = computeItemsOffsetMap(items);
  const sel = getEffectiveFormatSelection();
  const caret = sel.start;

  let targetIdx = items.length - 1;
  let splitLocal = null;
  for (let i = 0; i < map.pRanges.length; i++) {
    const pr = map.pRanges[i];
    if (caret >= pr.start && caret <= pr.end) {
      targetIdx = pr.itemIdx;
      if (pr.type === "p") {
        splitLocal = caret - pr.start;
      }
      break;
    }
  }

  const targetItem = items[targetIdx];
  if (targetItem && targetItem.type === "p" && splitLocal !== null) {
    const beforeTxt = targetItem.text.slice(0, splitLocal);
    const afterTxt = targetItem.text.slice(splitLocal);
    const beforeRuns = [];
    const afterRuns = [];
    for (let k = 0; k < targetItem.runs.length; k++) {
      const r = targetItem.runs[k];
      if (r.start < splitLocal) {
        beforeRuns.push({ ...r, end: Math.min(splitLocal, r.end) });
      }
      if (r.end > splitLocal) {
        afterRuns.push({ ...r, start: Math.max(0, r.start - splitLocal), end: r.end - splitLocal });
      }
    }
    const meta = normalizeBlockMeta(targetItem);
    const pBefore = { type: "p", text: beforeTxt, ...meta, runs: normalizeRichRuns(beforeRuns, beforeTxt.length) };
    const pAfter = {
      type: "p",
      text: afterTxt,
      align: meta.align,
      rule: null,
      indentLeft: meta.indentLeft,
      firstIndent: meta.firstIndent,
      indentRight: meta.indentRight,
      spaceBefore: 0,
      runs: normalizeRichRuns(afterRuns, afterTxt.length)
    };
    items.splice(targetIdx, 1, pBefore, { type: "pagebreak" }, pAfter);
  } else {
    items.splice(targetIdx + 1, 0, { type: "pagebreak" }, { type: "p", text: "", ...normalizeBlockMeta(null), runs: [] });
  }

  const nextDoc = itemsToDoc(items, doc.margins);
  const newPages = getDocPageSlices(nextDoc).pages;
  let pbSeen = 0;
  for (let i = 0; i <= targetIdx + 1 && i < items.length; i++) {
    if (items[i].type === "pagebreak") pbSeen++;
  }
  const landedPage = Math.min(newPages.length - 1, pbSeen);
  commitMultiPageItems(items, doc.margins, landedPage, `Inserted Page ${landedPage + 1}`);
}

function duplicateCurrentPage() {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  editorHistory.flush(() => captureEditorState());
  const doc = extractEditorRichDoc();
  const { pages } = getDocPageSlices(doc);
  const curIdx = getCurrentEditorPageIndex(doc);
  const clonedPageItems = pages[curIdx].items.length
    ? pages[curIdx].items.map(it => it.type === "table" ? cloneTableItem(it) : normalizeDocItem(it))
    : [{ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] }];

  const nextPages = pages.map(pg => pg.items);
  nextPages.splice(curIdx + 1, 0, clonedPageItems);
  const flat = [];
  for (let p = 0; p < nextPages.length; p++) {
    if (p > 0) flat.push({ type: "pagebreak" });
    const chunk = nextPages[p].length ? nextPages[p] : [{ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] }];
    for (let k = 0; k < chunk.length; k++) flat.push(chunk[k]);
  }
  commitMultiPageItems(flat, doc.margins, curIdx + 1, `Duplicated as Page ${curIdx + 2}`);
}

function moveCurrentPage(delta) {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  const doc = extractEditorRichDoc();
  const { pages } = getDocPageSlices(doc);
  const curIdx = getCurrentEditorPageIndex(doc);
  const targetIdx = curIdx + delta;
  if (targetIdx < 0 || targetIdx >= pages.length) return;

  editorHistory.flush(() => captureEditorState());
  const nextPages = pages.map(pg => pg.items);
  const [moved] = nextPages.splice(curIdx, 1);
  nextPages.splice(targetIdx, 0, moved);

  const flat = [];
  for (let p = 0; p < nextPages.length; p++) {
    if (p > 0) flat.push({ type: "pagebreak" });
    const chunk = nextPages[p].length ? nextPages[p] : [{ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] }];
    for (let k = 0; k < chunk.length; k++) flat.push(chunk[k]);
  }
  commitMultiPageItems(flat, doc.margins, targetIdx, `Moved to Page ${targetIdx + 1}`);
  if (activeRibbonTab === "insert") renderPagesMenuPanel();
}

function deleteCurrentPage() {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  const doc = extractEditorRichDoc();
  const { pages } = getDocPageSlices(doc);
  if (pages.length <= 1) {
    flash("Cannot delete the only page");
    return;
  }
  const curIdx = getCurrentEditorPageIndex(doc);
  editorHistory.flush(() => captureEditorState());
  const nextPages = pages.map(pg => pg.items);
  nextPages.splice(curIdx, 1);

  const flat = [];
  for (let p = 0; p < nextPages.length; p++) {
    if (p > 0) flat.push({ type: "pagebreak" });
    const chunk = nextPages[p].length ? nextPages[p] : [{ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] }];
    for (let k = 0; k < chunk.length; k++) flat.push(chunk[k]);
  }
  const landIdx = Math.min(curIdx, nextPages.length - 1);
  commitMultiPageItems(flat, doc.margins, landIdx, `Deleted Page ${curIdx + 1}`, true);
}

function removePageBreakAtItemIndex(pbItemIdx) {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  const doc = extractEditorRichDoc();
  const items = docToItems(doc);
  if (!items[pbItemIdx] || items[pbItemIdx].type !== "pagebreak") return;
  editorHistory.flush(() => captureEditorState());
  items.splice(pbItemIdx, 1);
  if (!items.length) items.push({ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] });
  let prevPageIdx = 0;
  for (let i = 0; i < pbItemIdx; i++) {
    if (items[i] && items[i].type === "pagebreak") prevPageIdx++;
  }
  commitMultiPageItems(items, doc.margins, prevPageIdx, "Page break removed", true);
}

function buildPlainTextForExport(text, richDoc) {
  if (!richDoc || !docHasPageBreaks(richDoc)) return text || "";
  const { pages } = getDocPageSlices(richDoc);
  if (pages.length <= 1) return text || "";
  const pageBlocks = [];
  for (let p = 0; p < pages.length; p++) {
    const pgText = computeItemsOffsetMap(pages[p].items).text;
    if (p === 0) {
      pageBlocks.push(pgText);
    } else {
      pageBlocks.push(`--- Page ${p + 1} ---\n${pgText}`);
    }
  }
  return pageBlocks.join("\n\n");
}

function syncFormatToolbarState() {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  const doc = extractEditorRichDoc();
  const offs = getEffectiveFormatSelection();
  const info = inspectSelectionStyle(doc, offs.start, offs.end);

  const setBtn = (id, on) => {
    const el = $(id);
    if (!el) return;
    el.classList.toggle("active", Boolean(on));
    el.setAttribute("aria-pressed", String(Boolean(on)));
  };

  setBtn("fmtBold", info.bold);
  setBtn("fmtItalic", info.italic);
  setBtn("fmtUnderline", info.underline === "single");
  setBtn("fmtDoubleUnderline", info.underline === "double");
  setBtn("fmtAlignLeft", info.align === "left");
  setBtn("fmtAlignCenter", info.align === "center");
  setBtn("fmtAlignRight", info.align === "right");
  setBtn("fmtAlignJustify", info.align === "justify");
  setBtn("fmtLineUnderline", info.rule === "single");
  setBtn("fmtLineDoubleUnderline", info.rule === "double");

  const selEl = $("fmtSizeSelect");
  if (selEl) {
    if (info.mixedSize || info.size == null) {
      selEl.value = "";
    } else {
      const nearest = EDITOR_PT_SIZES.reduce((best, val) =>
        Math.abs(val - info.size) < Math.abs(best - info.size) ? val : best, DEFAULT_DOC_SIZE_PT);
      selEl.value = String(nearest);
    }
  }
  syncTableToolbarState(doc);
  if (activeRibbonTab === "insert") renderPagesMenuPanel(doc);
  syncActiveRulerMarkers();
}

function applyEditorInlineFormat(prop, explicitValue) {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  const ed = $("fullEditor");
  if (!ed) return;
  const sel = getEffectiveFormatSelection();
  clearPendingFormatSel();
  const doc = extractEditorRichDoc();
  const curInfo = inspectSelectionStyle(doc, sel.start, sel.end);

  // Multi-cell table selection OR single selected (non-editing) cell on touch: format all text & cellStyle
  const tblCtx = getActiveTableContext(doc);
  if (tblCtx && (tblCtx.selectedEntries.length > 1 || isSingleSelectedTableCellNotEditing(tblCtx))) {
    editorHistory.flush(() => captureEditorState());
    let nextVal = explicitValue;
    if (prop === "bold") nextVal = !curInfo.bold;
    else if (prop === "italic") nextVal = !curInfo.italic;
    else if (prop === "underline") nextVal = curInfo.underline === explicitValue ? null : explicitValue;
    else if (prop === "size") {
      const n = Number(explicitValue);
      nextVal = (Number.isFinite(n) && n !== DEFAULT_DOC_SIZE_PT) ? Math.round(n) : null;
    }
    tblCtx.selectedEntries.forEach(en => {
      const nextCs = normalizeRunStyle({ ...getCellBaseInlineStyle(en.cell), [prop]: nextVal });
      en.cell.cellStyle = isDefaultRunStyle(nextCs) ? null : nextCs;
      if (en.cell.text.length > 0) {
        en.cell.runs = mutateLocalRunsInRange(en.cell.text.length, en.cell.runs, 0, en.cell.text.length, st => ({
          ...st,
          [prop]: nextVal
        }));
      }
    });
    const nextDoc = itemsToDoc(tblCtx.items, doc.margins);
    const scroller = getEditorScroller();
    const savedScroll = scroller ? scroller.scrollTop : 0;
    editorTypingFormat = null;
    isProgrammaticEdit = true;
    try {
      renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
      if (scroller) scroller.scrollTop = savedScroll;
      syncKnownEditorState();
      editorCount();
      if (isEditorFindOpen()) updateEditorFindMatches(false);
    } finally {
      isProgrammaticEdit = false;
    }
    commitEditorSnapshot();
    syncFormatToolbarState();
    return;
  }

  if (sel.end > sel.start) {
    editorHistory.flush(() => captureEditorState());
    let nextVal = explicitValue;
    if (prop === "bold") nextVal = !curInfo.bold;
    else if (prop === "italic") nextVal = !curInfo.italic;
    else if (prop === "underline") {
      nextVal = curInfo.underline === explicitValue ? null : explicitValue;
    } else if (prop === "size") {
      const n = Number(explicitValue);
      nextVal = (Number.isFinite(n) && n !== DEFAULT_DOC_SIZE_PT) ? Math.round(n) : null;
    }

    const nextDoc = applyRunMutationToRange(doc, sel.start, sel.end, st => ({
      ...st,
      [prop]: nextVal
    }));

    const scroller = getEditorScroller();
    const savedScroll = scroller ? scroller.scrollTop : 0;
    const keepMenuQuiet = Boolean(activeRibbonTab && isTouchDevice());
    editorTypingFormat = null;
    isProgrammaticEdit = true;
    try {
      renderEditorRichDoc(nextDoc);
      if (scroller) scroller.scrollTop = savedScroll;
      if (keepMenuQuiet || isTouchDevice()) {
        pendingFormatSel = { start: sel.start, end: sel.end, ts: Date.now() };
        lastEditorSel = { start: sel.start, end: sel.end };
        renderEditorGhostSelection(sel.start, sel.end);
      } else {
        if (safeFocusElement(ed)) setEditorSelectionOffsets(sel.start, sel.end);
      }
      syncKnownEditorState();
      editorCount();
      if (isEditorFindOpen()) updateEditorFindMatches(false);
    } finally {
      isProgrammaticEdit = false;
    }
    commitEditorSnapshot();
    syncFormatToolbarState();
    return;
  }

  // Collapsed caret: update pending typing format for upcoming typed text
  const base = (editorTypingFormat && editorTypingFormat.offset === sel.start)
    ? { ...editorTypingFormat }
    : { ...getStyleAtOffset(doc.runs, sel.start, doc.text.length), offset: sel.start };

  if (prop === "bold") base.bold = !base.bold;
  else if (prop === "italic") base.italic = !base.italic;
  else if (prop === "underline") base.underline = base.underline === explicitValue ? null : explicitValue;
  else if (prop === "size") {
    const n = Number(explicitValue);
    base.size = (Number.isFinite(n) && n !== DEFAULT_DOC_SIZE_PT) ? Math.round(n) : null;
  }
  base.offset = sel.start;
  editorTypingFormat = base;
  if (tblCtx && tblCtx.activeEntry && !tblCtx.activeEntry.cell.text) {
    const tdEl = findTdElementByRef(tblCtx.itemIdx, tblCtx.activeEntry.rowIdx, tblCtx.activeEntry.cellIdx);
    if (tdEl) {
      const csStr = serializeCellStyle(base);
      if (csStr) tdEl.dataset.cs = csStr;
      else delete tdEl.dataset.cs;
    }
  }
  if (safeFocusElement(ed)) {
    setEditorSelectionOffsets(sel.start, sel.start);
  }
  syncFormatToolbarState();
  if (prop === "size") {
    flash(`Next text size: ${base.size ?? DEFAULT_DOC_SIZE_PT} pt`);
  }
}

function stepEditorSelectionSize(delta) {
  const sel = getEffectiveFormatSelection();
  const doc = extractEditorRichDoc();
  const info = inspectSelectionStyle(doc, sel.start, sel.end);
  const curPt = info.size ?? DEFAULT_DOC_SIZE_PT;
  let idx = EDITOR_PT_SIZES.indexOf(curPt);
  if (idx === -1) {
    idx = EDITOR_PT_SIZES.reduce((bi, val, i) =>
      Math.abs(val - curPt) < Math.abs(EDITOR_PT_SIZES[bi] - curPt) ? i : bi, 2);
  }
  const nextIdx = Math.max(0, Math.min(EDITOR_PT_SIZES.length - 1, idx + delta));
  applyEditorInlineFormat("size", EDITOR_PT_SIZES[nextIdx]);
}

function applyEditorAlignment(align) {
  if (!VALID_ALIGNS.has(align)) return;
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  const ed = $("fullEditor");
  if (!ed) return;

  // If cursor is inside a table cell (or multi-cell selection), align the cell(s)
  if (getActiveTableContext()) {
    applyTableCellAlignment(align);
    return;
  }

  const sel = getEffectiveFormatSelection();
  clearPendingFormatSel();
  const doc = extractEditorRichDoc();
  const items = docToItems(doc);
  const map = computeItemsOffsetMap(items);
  let changed = false;

  for (let ii = 0; ii < map.pRanges.length; ii++) {
    const pr = map.pRanges[ii];
    if (pr.type !== "p") continue;
    const intersects = (sel.end === sel.start)
      ? (sel.start >= pr.start && sel.start <= pr.end)
      : (pr.end >= sel.start && pr.start <= sel.end && !(pr.end === sel.start && pr.end < doc.text.length) && !(pr.start === sel.end));
    if (intersects && pr.item.align !== align) {
      pr.item.align = align;
      changed = true;
    }
  }

  if (!changed) {
    if (safeFocusElement(ed)) setEditorSelectionOffsets(sel.start, sel.end);
    syncFormatToolbarState();
    return;
  }

  editorHistory.flush(() => captureEditorState());
  const nextDoc = itemsToDoc(items, doc.margins);
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;
  const keepMenuQuiet = Boolean(activeRibbonTab && isTouchDevice());
  isProgrammaticEdit = true;
  try {
    renderEditorRichDoc(nextDoc);
    if (scroller) scroller.scrollTop = savedScroll;
    if (keepMenuQuiet || isTouchDevice()) {
      pendingFormatSel = { start: sel.start, end: sel.end, ts: Date.now() };
      lastEditorSel = { start: sel.start, end: sel.end };
      renderEditorGhostSelection(sel.start, sel.end);
    } else {
      if (safeFocusElement(ed)) setEditorSelectionOffsets(sel.start, sel.end);
    }
    syncKnownEditorState();
    editorCount();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  syncFormatToolbarState();
}

function applyEditorLineRule(ruleKind) {
  if (!VALID_RULES.has(ruleKind)) return;
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  const ed = $("fullEditor");
  if (!ed) return;
  if (getActiveTableContext()) {
    flash("Full-line rules apply to paragraphs outside tables");
    return;
  }
  const sel = getEffectiveFormatSelection();
  clearPendingFormatSel();
  const doc = extractEditorRichDoc();
  const items = docToItems(doc);
  const map = computeItemsOffsetMap(items);
  const touched = [];

  for (let ii = 0; ii < map.pRanges.length; ii++) {
    const pr = map.pRanges[ii];
    if (pr.type !== "p") continue;
    const intersects = (sel.end === sel.start)
      ? (sel.start >= pr.start && sel.start <= pr.end)
      : (pr.end >= sel.start && pr.start <= sel.end && !(pr.end === sel.start && pr.end < doc.text.length) && !(pr.start === sel.end));
    if (intersects) touched.push(pr.item);
  }
  if (!touched.length) return;

  const allSame = touched.every(it => it.rule === ruleKind);
  const nextRule = allSame ? null : ruleKind;
  for (let i = 0; i < touched.length; i++) {
    touched[i].rule = nextRule;
  }

  editorHistory.flush(() => captureEditorState());
  const nextDoc = itemsToDoc(items, doc.margins);
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;
  const keepMenuQuiet = Boolean(activeRibbonTab && isTouchDevice());
  isProgrammaticEdit = true;
  try {
    renderEditorRichDoc(nextDoc);
    if (scroller) scroller.scrollTop = savedScroll;
    if (keepMenuQuiet || isTouchDevice()) {
      pendingFormatSel = { start: sel.start, end: sel.end, ts: Date.now() };
      lastEditorSel = { start: sel.start, end: sel.end };
      renderEditorGhostSelection(sel.start, sel.end);
    } else {
      if (safeFocusElement(ed)) setEditorSelectionOffsets(sel.start, sel.end);
    }
    syncKnownEditorState();
    editorCount();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  syncFormatToolbarState();
}

function clearEditorSelectionFormat() {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  const ed = $("fullEditor");
  if (!ed) return;
  const sel = getEffectiveFormatSelection();
  clearPendingFormatSel();
  const doc = extractEditorRichDoc();
  editorTypingFormat = null;

  let nextDoc;
  const tblCtx = getActiveTableContext(doc);
  if (tblCtx && tblCtx.selectedEntries.length) {
    if (tblCtx.selectedEntries.length > 1 || sel.end <= sel.start) {
      tblCtx.selectedEntries.forEach(en => {
        en.cell.align = "left";
        en.cell.valign = "top";
        en.cell.runs = [];
        delete en.cell.cellStyle;
      });
      nextDoc = itemsToDoc(tblCtx.items, doc.margins);
    } else {
      tblCtx.activeEntry.cell.align = "left";
      tblCtx.activeEntry.cell.valign = "top";
      delete tblCtx.activeEntry.cell.cellStyle;
      nextDoc = applyRunMutationToRange(itemsToDoc(tblCtx.items, doc.margins), sel.start, sel.end, () => ({ bold: false, italic: false, underline: null, size: null }));
    }
  } else {
    const items = docToItems(doc);
    const map = computeItemsOffsetMap(items);
    for (let ii = 0; ii < map.pRanges.length; ii++) {
      const pr = map.pRanges[ii];
      if (pr.type !== "p") continue;
      const intersects = (sel.end === sel.start)
        ? (sel.start >= pr.start && sel.start <= pr.end)
        : (pr.end >= sel.start && pr.start <= sel.end && !(pr.end === sel.start && pr.end < doc.text.length) && !(pr.start === sel.end));
      if (intersects) {
        Object.assign(pr.item, normalizeBlockMeta(null));
      }
    }
    const baseDoc = itemsToDoc(items, doc.margins);
    nextDoc = sel.end > sel.start
      ? applyRunMutationToRange(baseDoc, sel.start, sel.end, () => ({ bold: false, italic: false, underline: null, size: null }))
      : baseDoc;
  }

  editorHistory.flush(() => captureEditorState());
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;
  isProgrammaticEdit = true;
  try {
    renderEditorRichDoc(nextDoc);
    if (scroller) scroller.scrollTop = savedScroll;
    if (safeFocusElement(ed)) setEditorSelectionOffsets(sel.start, sel.end);
    syncKnownEditorState();
    editorCount();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  syncFormatToolbarState();
  flash("Formatting cleared");
}

// =========================================================================
// Format Painter Engine (Text, Paragraphs, and Table Cells — Once or Locked)
// =========================================================================
let formatPainterState = null;

function syncFormatPainterUI() {
  const on = Boolean(formatPainterState);
  const locked = Boolean(formatPainterState && formatPainterState.mode === "locked");
  const menuBtn = $("editorMenuFormatPainter");
  const menuHint = $("editorMenuPainterHint");
  if (menuBtn) {
    menuBtn.classList.toggle("painter-locked", locked);
    menuBtn.setAttribute("aria-pressed", String(on));
    menuBtn.title = locked
      ? "Format Painter LOCKED — tap to turn off (Esc)"
      : (on ? "Format Painter active — select text or tap cell (Esc to cancel)" : "Copy formatting from current text or table cell and paint onto target");
  }
  if (menuHint) {
    menuHint.textContent = locked ? "Locked" : (on ? "Active" : "Text/Cell");
  }
  const ed = $("fullEditor");
  if (ed) {
    ed.classList.toggle("format-painter-active", on);
  }
}

function cancelFormatPainter(showToast = false) {
  if (!formatPainterState) {
    syncFormatPainterUI();
    return;
  }
  formatPainterState = null;
  syncFormatPainterUI();
  if (showToast) flash("Format Painter off");
}

function activateFormatPainter(locked = false) {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  const doc = extractEditorRichDoc();
  const sel = getEffectiveFormatSelection();
  const info = inspectSelectionStyle(doc, sel.start, sel.end);
  const inline = {
    bold: Boolean(info.bold),
    italic: Boolean(info.italic),
    underline: info.underline || null,
    size: (info.size != null && info.size !== DEFAULT_DOC_SIZE_PT) ? info.size : null
  };

  const tblCtx = getActiveTableContext(doc);
  if (tblCtx && tblCtx.activeEntry) {
    const c = tblCtx.activeEntry.cell;
    // If caret is collapsed inside a non-empty cell and cell has uniform style at start, inspect cell style cleanly
    let cellInline = inline;
    if (sel.end <= sel.start && c.text.length > 0 && c.runs && c.runs.length) {
      const st0 = getStyleAtOffset(c.runs, Math.min(1, c.text.length), c.text.length);
      cellInline = { bold: st0.bold, italic: st0.italic, underline: st0.underline, size: st0.size };
    }
    formatPainterState = {
      mode: locked ? "locked" : "once",
      sourceKind: "cell",
      inline: cellInline,
      cell: { align: c.align, valign: c.valign, wrap: c.wrap !== false },
      block: { align: c.align, rule: null, indentLeft: 0, firstIndent: 0, indentRight: 0, spaceBefore: 0 }
    };
    syncFormatPainterUI();
    flash(locked
      ? "Cell Format Painter locked — tap/drag cells (Esc to stop)"
      : "Cell format copied — tap or drag target cell(s)");
    return;
  }

  // Paragraph + text mode
  let srcBlock = normalizeBlockMeta({ align: info.align || "left", rule: info.rule || null });
  if (docHasStructuredItems(doc)) {
    const items = docToItems(doc);
    const map = computeItemsOffsetMap(items);
    for (let ii = 0; ii < map.pRanges.length; ii++) {
      const pr = map.pRanges[ii];
      if (pr.type === "p" && sel.start >= pr.start && sel.start <= pr.end) {
        srcBlock = normalizeBlockMeta(pr.item);
        break;
      }
    }
  } else {
    const pIdxs = getSelectedParagraphIndices(doc, sel);
    srcBlock = normalizeBlockMeta(doc.blocks[pIdxs[0] || 0]);
  }

  formatPainterState = {
    mode: locked ? "locked" : "once",
    sourceKind: "text",
    inline,
    block: srcBlock,
    cell: { align: srcBlock.align, valign: "top", wrap: true }
  };
  syncFormatPainterUI();
  flash(locked
    ? "Format Painter locked — select text or tap cells (Esc to stop)"
    : "Format copied — select text or tap paragraph/cell");
}

function toggleFormatPainter(forceLocked = false) {
  if (forceLocked) {
    activateFormatPainter(true);
    return;
  }
  if (formatPainterState) {
    cancelFormatPainter(true);
    return;
  }
  activateFormatPainter(false);
}

function applyFormatPainterAtCurrentTarget() {
  if (!formatPainterState) return false;
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return false;
  flushPendingEditorCompositionUpgrade();

  const fp = formatPainterState;
  const doc = extractEditorRichDoc();
  const offs = getEditorSelectionOffsets();
  const tblCtx = getActiveTableContext(doc);

  editorHistory.flush(() => captureEditorState());
  let nextDoc = null;
  let toastMsg = "Format applied";

  if (tblCtx && tblCtx.selectedEntries.length) {
    // Target is inside a table (single tapped cell, selected text inside cell, or multi-cell range)
    const isRangeInSingleCell = tblCtx.selectedEntries.length === 1 && offs.inEditor && offs.end > offs.start;
    if (fp.sourceKind === "text" && isRangeInSingleCell) {
      nextDoc = applyRunMutationToRange(doc, offs.start, offs.end, () => ({ ...fp.inline }));
      toastMsg = "Text format painted";
    } else {
      tblCtx.selectedEntries.forEach(en => {
        if (fp.sourceKind === "cell" && fp.cell) {
          en.cell.align = fp.cell.align;
          en.cell.valign = fp.cell.valign;
          en.cell.wrap = fp.cell.wrap;
        } else if (fp.block) {
          en.cell.align = fp.block.align;
        }
        const paintedCs = normalizeRunStyle(fp.inline);
        if (!isDefaultRunStyle(paintedCs)) en.cell.cellStyle = paintedCs;
        else delete en.cell.cellStyle;
        if (en.cell.text.length > 0) {
          en.cell.runs = mutateLocalRunsInRange(en.cell.text.length, en.cell.runs, 0, en.cell.text.length, () => ({ ...fp.inline }));
        }
      });
      nextDoc = itemsToDoc(tblCtx.items, doc.margins);
      toastMsg = tblCtx.selectedEntries.length > 1
        ? `Painted ${tblCtx.selectedEntries.length} cells`
        : "Cell format painted";
    }
  } else {
    // Target is text / paragraph outside tables
    const hasRange = offs.inEditor && offs.end > offs.start;
    if (hasRange) {
      nextDoc = applyRunMutationToRange(doc, offs.start, offs.end, () => ({ ...fp.inline }));
      toastMsg = "Text format painted";
    } else {
      // Collapsed tap on a paragraph -> paint paragraph formatting + inline style across the tapped paragraph
      const items = docToItems(doc);
      const map = computeItemsOffsetMap(items);
      let painted = false;
      for (let ii = 0; ii < map.pRanges.length; ii++) {
        const pr = map.pRanges[ii];
        if (pr.type !== "p") continue;
        if (offs.start >= pr.start && offs.start <= pr.end) {
          if (fp.sourceKind === "text" && fp.block) {
            Object.assign(pr.item, normalizeBlockMeta(fp.block));
          } else if (fp.cell) {
            pr.item.align = fp.cell.align;
          }
          if (pr.item.text.length > 0) {
            pr.item.runs = mutateLocalRunsInRange(pr.item.text.length, pr.item.runs, 0, pr.item.text.length, () => ({ ...fp.inline }));
          }
          painted = true;
          break;
        }
      }
      if (painted) {
        nextDoc = itemsToDoc(items, doc.margins);
        editorTypingFormat = { ...fp.inline, offset: offs.start };
        toastMsg = "Paragraph format painted";
      }
    }
  }

  if (nextDoc) {
    const scroller = getEditorScroller();
    const savedScroll = scroller ? scroller.scrollTop : 0;
    isProgrammaticEdit = true;
    try {
      renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
      if (scroller) scroller.scrollTop = savedScroll;
      if (offs.inEditor && !selectedTableRange) {
        setEditorSelectionOffsets(offs.start, offs.end);
      }
      syncKnownEditorState();
      editorCount();
      if (isEditorFindOpen()) updateEditorFindMatches(false);
    } finally {
      isProgrammaticEdit = false;
    }
    commitEditorSnapshot();
  }

  if (fp.mode === "once") {
    formatPainterState = null;
    syncFormatPainterUI();
  }
  syncFormatToolbarState();
  flash(toastMsg);
  return true;
}


function isSafeScriptSplitBoundary(text, idx, fromField) {
  if (idx <= 0 || idx >= text.length) return true;
  const prev = text[idx - 1];
  const next = text[idx];
  if (/\s/.test(prev) || /\s/.test(next)) return true;
  if (fromField === "unicode_text") {
    // Safe whenever either side is ASCII/Devanagari punctuation or digit (never splitting inside a Devanagari akshara)
    if (/[.,;:!?()\[\]{}"'\/\\\-–—।॥%0-9०-९]/.test(prev) || /[.,;:!?()\[\]{}"'\/\\\-–—।॥%0-9०-९]/.test(next)) {
      return true;
    }
    return false;
  }
  // DevLys uses many ASCII punctuation chars as letters; only split on whitespace, newlines, digits, dashes, or Devanagari danda
  return /[0-9–—।॥]/.test(prev) || /[0-9–—।॥]/.test(next);
}

function convertTextChunkWithRuns(text, runs, fromField, localLatin) {
  if (!text) return { text: "", runs: [], latin: [] };
  const cleanRuns = normalizeRichRuns(runs, text.length);
  const srcLat = fromField === "legacy_text" ? normalizeLatinSpans(localLatin, text.length) : [];
  const outRuns = [];
  const outLat = [];

  if (!cleanRuns.length) {
    if (fromField === "legacy_text") {
      return { text: convertDevlysToUnicodeWithSpans(text, srcLat), runs: [], latin: [] };
    }
    const res = convertUnicodeToDevlysWithSpans(text);
    return { text: res.text, runs: [], latin: normalizeLatinSpans(res.spans, res.text.length) };
  }

  // Partition text into safe word/delimiter chunks so whole-word & punctuation-adjacent runs convert 100% cleanly,
  // and any mid-word partial styling stays locked to that exact single word rather than drifting across the line.
  const safePts = new Set([0, text.length]);
  for (let i = 0; i < cleanRuns.length; i++) {
    const r = cleanRuns[i];
    if (isSafeScriptSplitBoundary(text, r.start, fromField)) {
      safePts.add(r.start);
    } else {
      let s = r.start;
      while (s > 0 && !isSafeScriptSplitBoundary(text, s, fromField)) s--;
      safePts.add(s);
    }
    if (isSafeScriptSplitBoundary(text, r.end, fromField)) {
      safePts.add(r.end);
    } else {
      let e = r.end;
      while (e < text.length && !isSafeScriptSplitBoundary(text, e, fromField)) e++;
      safePts.add(e);
    }
  }
  const sortedPts = Array.from(safePts).sort((a, b) => a - b);
  const segParts = [];
  let segOutCursor = 0;

  for (let i = 0; i < sortedPts.length - 1; i++) {
    const segS = sortedPts[i];
    const segE = sortedPts[i + 1];
    if (segE <= segS) continue;
    const segText = text.slice(segS, segE);

    let convSeg = "";
    if (/^[ \t\n]+$/.test(segText)) {
      convSeg = segText;
    } else if (fromField === "legacy_text") {
      const segLat = [];
      for (let j = 0; j < srcLat.length; j++) {
        if (srcLat[j][1] <= segS) continue;
        if (srcLat[j][0] >= segE) break;
        segLat.push([Math.max(0, srcLat[j][0] - segS), Math.min(segText.length, srcLat[j][1] - segS)]);
      }
      convSeg = convertDevlysToUnicodeWithSpans(segText, segLat);
    } else {
      const res = convertUnicodeToDevlysWithSpans(segText);
      convSeg = res.text;
      for (let j = 0; j < res.spans.length; j++) {
        outLat.push([segOutCursor + res.spans[j][0], segOutCursor + res.spans[j][1]]);
      }
    }

    if (convSeg.length > 0) {
      const overlapping = [];
      for (let j = 0; j < cleanRuns.length; j++) {
        const r = cleanRuns[j];
        if (r.end <= segS) continue;
        if (r.start >= segE) break;
        overlapping.push({
          start: Math.max(segS, r.start) - segS,
          end: Math.min(segE, r.end) - segS,
          bold: r.bold,
          italic: r.italic,
          underline: r.underline,
          size: r.size
        });
      }
      if (overlapping.length === 1 && overlapping[0].start === 0 && overlapping[0].end === segText.length) {
        const r = overlapping[0];
        outRuns.push({
          start: segOutCursor,
          end: segOutCursor + convSeg.length,
          bold: r.bold,
          italic: r.italic,
          underline: r.underline,
          size: r.size
        });
      } else if (overlapping.length > 0) {
        const ratio = convSeg.length / Math.max(1, segText.length);
        for (let j = 0; j < overlapping.length; j++) {
          const r = overlapping[j];
          const ms = Math.max(0, Math.min(convSeg.length, Math.round(r.start * ratio)));
          const me = Math.max(ms, Math.min(convSeg.length, Math.round(r.end * ratio)));
          if (me > ms) {
            outRuns.push({
              start: segOutCursor + ms,
              end: segOutCursor + me,
              bold: r.bold,
              italic: r.italic,
              underline: r.underline,
              size: r.size
            });
          }
        }
      }
    }
    segParts.push(convSeg);
    segOutCursor += convSeg.length;
  }

  const outText = segParts.join("");
  return { text: outText, runs: normalizeRichRuns(outRuns, outText.length), latin: normalizeLatinSpans(outLat, outText.length) };
}

// Upgrade mixed DevLys+Unicode rich doc to pure Unicode while preserving ALL tables, merges, sizes, pagebreaks & inline runs
function upgradeMixedDevlysDocToUnicode(doc, latinSpans) {
  const norm = normalizeRichDoc(doc);
  const srcLatin = normalizeLatinSpans(latinSpans, norm.text.length);
  const extractLocLat = (gStart, gEnd) => {
    const loc = [];
    for (let i = 0; i < srcLatin.length; i++) {
      if (srcLatin[i][1] <= gStart) continue;
      if (srcLatin[i][0] >= gEnd) break;
      loc.push([Math.max(0, srcLatin[i][0] - gStart), Math.min(gEnd - gStart, srcLatin[i][1] - gStart)]);
    }
    return loc;
  };
  const upgradeChunk = (txt, runs, locLat) => {
    if (!txt) return { text: "", runs: [] };
    if (!HAS_DEVANAGARI_RE.test(txt)) {
      const c = convertTextChunkWithRuns(txt, runs, "legacy_text", locLat);
      return { text: c.text, runs: c.runs };
    }
    const nextTxt = convertDevlysSegmentsToUnicode(txt, locLat);
    const cleanRuns = normalizeRichRuns(runs, txt.length);
    if (!cleanRuns.length || !nextTxt.length) return { text: nextTxt, runs: [] };
    if (cleanRuns.length === 1 && cleanRuns[0].start === 0 && cleanRuns[0].end === txt.length) {
      return { text: nextTxt, runs: [{ ...cleanRuns[0], start: 0, end: nextTxt.length }] };
    }
    const ratio = nextTxt.length / Math.max(1, txt.length);
    const mapped = [];
    for (let i = 0; i < cleanRuns.length; i++) {
      const r = cleanRuns[i];
      const ms = Math.max(0, Math.min(nextTxt.length, Math.round(r.start * ratio)));
      const me = Math.max(ms, Math.min(nextTxt.length, Math.round(r.end * ratio)));
      if (me > ms) mapped.push({ ...r, start: ms, end: me });
    }
    return { text: nextTxt, runs: normalizeRichRuns(mapped, nextTxt.length) };
  };

  const items = docToItems(norm);
  const map = computeItemsOffsetMap(items);
  let cellCursor = 0;
  const outItems = [];
  for (let ii = 0; ii < items.length; ii++) {
    const it = items[ii];
    if (it.type === "pagebreak") {
      outItems.push({ type: "pagebreak" });
    } else if (it.type === "table") {
      const outRows = it.rows.map(row => row.map(cell => {
        const cMap = map.cellRanges[cellCursor++];
        const locLat = cMap ? extractLocLat(cMap.start, cMap.end) : [];
        const up = upgradeChunk(cell.text, cell.runs, locLat);
        return { ...cell, text: up.text, runs: up.runs };
      }));
      outItems.push({
        type: "table",
        wrap: it.wrap,
        colWidths: it.colWidths ? it.colWidths.slice() : null,
        rowHeights: it.rowHeights ? it.rowHeights.slice() : null,
        rows: outRows
      });
    } else {
      const pr = map.pRanges[ii];
      const locLat = pr ? extractLocLat(pr.start, pr.end) : [];
      const up = upgradeChunk(it.text, it.runs, locLat);
      outItems.push({ ...it, text: up.text, runs: up.runs });
    }
  }
  return itemsToDoc(outItems, norm.margins);
}

function convertRichDocScript(doc, fromField, latinSpans) {
  const norm = normalizeRichDoc(doc);
  const srcLatin = fromField === "legacy_text" ? normalizeLatinSpans(latinSpans, norm.text.length) : [];

  if (docHasStructuredItems(norm)) {
    const items = docToItems(norm);
    const map = computeItemsOffsetMap(items);
    const outItems = [];
    const outLatinSpans = [];
    let outOffset = 0;
    let cellMapCursor = 0;

    const extractLocalLatin = (gStart, gEnd) => {
      const loc = [];
      for (let i = 0; i < srcLatin.length; i++) {
        if (srcLatin[i][1] <= gStart) continue;
        if (srcLatin[i][0] >= gEnd) break;
        loc.push([Math.max(0, srcLatin[i][0] - gStart), Math.min(gEnd - gStart, srcLatin[i][1] - gStart)]);
      }
      return loc;
    };

    for (let ii = 0; ii < items.length; ii++) {
      if (ii > 0) outOffset += 1;
      const it = items[ii];
      if (it.type === "pagebreak") {
        outItems.push({ type: "pagebreak" });
      } else if (it.type === "table") {
        const outRows = [];
        for (let ri = 0; ri < it.rows.length; ri++) {
          if (ri > 0) outOffset += 1;
          const row = it.rows[ri];
          const outRow = [];
          for (let ci = 0; ci < row.length; ci++) {
            if (ci > 0) outOffset += 1;
            const cell = row[ci];
            const cMap = map.cellRanges[cellMapCursor++];
            const locLat = cMap ? extractLocalLatin(cMap.start, cMap.end) : [];
            const conv = convertTextChunkWithRuns(cell.text, cell.runs, fromField, locLat);
            for (let k = 0; k < conv.latin.length; k++) {
              outLatinSpans.push([outOffset + conv.latin[k][0], outOffset + conv.latin[k][1]]);
            }
            outRow.push({
              ...cell,
              text: conv.text,
              runs: conv.runs
            });
            outOffset += conv.text.length;
          }
          outRows.push(outRow);
        }
        outItems.push({
          type: "table",
          wrap: it.wrap,
          colWidths: it.colWidths ? it.colWidths.slice() : null,
          rowHeights: it.rowHeights ? it.rowHeights.slice() : null,
          rows: outRows
        });
      } else {
        const pr = map.pRanges[ii];
        const locLat = pr ? extractLocalLatin(pr.start, pr.end) : [];
        const conv = convertTextChunkWithRuns(it.text, it.runs, fromField, locLat);
        for (let k = 0; k < conv.latin.length; k++) {
          outLatinSpans.push([outOffset + conv.latin[k][0], outOffset + conv.latin[k][1]]);
        }
        outItems.push({ ...it, text: conv.text, runs: conv.runs });
        outOffset += conv.text.length;
      }
    }

    const outDoc = itemsToDoc(outItems, norm.margins);
    return {
      doc: outDoc,
      latinSpans: normalizeLatinSpans(outLatinSpans, outDoc.text.length)
    };
  }

  const paraRanges = getParagraphRanges(norm.text);
  const outParas = [];
  const outBlocks = [];
  const outRuns = [];
  const outLatinSpans = [];
  let outOffset = 0;

  for (let p = 0; p < paraRanges.length; p++) {
    const pr = paraRanges[p];
    outBlocks.push(normalizeBlockMeta(norm.blocks[p]));

    if (!pr.text) {
      outParas.push("");
      outOffset += 1;
      continue;
    }

    const paraRuns = [];
    for (let i = 0; i < norm.runs.length; i++) {
      const r = norm.runs[i];
      if (r.end <= pr.start) continue;
      if (r.start >= pr.end) break;
      paraRuns.push({
        start: Math.max(0, r.start - pr.start),
        end: Math.min(pr.text.length, r.end - pr.start),
        bold: r.bold,
        italic: r.italic,
        underline: r.underline,
        size: r.size
      });
    }

    const paraLatin = [];
    for (let i = 0; i < srcLatin.length; i++) {
      const s = srcLatin[i][0];
      const e = srcLatin[i][1];
      if (e <= pr.start) continue;
      if (s >= pr.end) break;
      paraLatin.push([Math.max(0, s - pr.start), Math.min(pr.text.length, e - pr.start)]);
    }

    const conv = convertTextChunkWithRuns(pr.text, paraRuns, fromField, paraLatin);
    for (let i = 0; i < conv.latin.length; i++) {
      outLatinSpans.push([outOffset + conv.latin[i][0], outOffset + conv.latin[i][1]]);
    }
    for (let i = 0; i < conv.runs.length; i++) {
      const r = conv.runs[i];
      outRuns.push({
        start: outOffset + r.start,
        end: outOffset + r.end,
        bold: r.bold,
        italic: r.italic,
        underline: r.underline,
        size: r.size
      });
    }
    outParas.push(conv.text);
    outOffset += conv.text.length + 1;
  }

  const outText = outParas.join("\n");
  return {
    doc: normalizeRichDoc({ text: outText, blocks: outBlocks, runs: outRuns, margins: norm.margins }, outText),
    latinSpans: normalizeLatinSpans(outLatinSpans, outText.length)
  };
}

function serializeRunsForPdf(text, globalStart, runs, cleanLatin) {
  const segs = splitParagraphIntoStyledRuns(text, globalStart, runs, cleanLatin);
  const out = [];
  for (let k = 0; k < segs.length; k++) {
    const seg = segs[k];
    const st = seg.style;
    if (isDefaultRunStyle(st) && !seg.isLatin) continue;
    const item = { s: seg.start, e: seg.end };
    if (st.bold) item.b = true;
    if (st.italic) item.i = true;
    if (st.underline) item.u = st.underline;
    if (st.size != null) item.sz = st.size;
    if (seg.isLatin) item.lat = true;
    out.push(item);
  }
  return out;
}

function buildPdfBlocksPayload(text, isLegacy, latinSpans, richDoc) {
  const doc = (richDoc && richDoc.text === text)
    ? normalizeRichDoc(richDoc, text)
    : createPlainRichDoc(text);
  const cleanLatin = isLegacy ? normalizeLatinSpans(latinSpans, doc.text.length) : [];
  const paraRanges = getParagraphRanges(doc.text);
  const blocks = new Array(paraRanges.length);

  for (let p = 0; p < paraRanges.length; p++) {
    const pr = paraRanges[p];
    const blk = normalizeBlockMeta(doc.blocks[p]);
    const runs = serializeRunsForPdf(pr.text, pr.start, doc.runs, cleanLatin);
    const obj = { text: pr.text, align: blk.align, runs };
    if (blk.rule) obj.rule = blk.rule;
    if (blk.indentLeft) obj.il = blk.indentLeft;
    if (blk.firstIndent) obj.fi = blk.firstIndent;
    if (blk.indentRight) obj.ir = blk.indentRight;
    if (blk.spaceBefore) obj.sb = blk.spaceBefore;
    blocks[p] = obj;
  }

  const payload = {
    baseSizePt: DEFAULT_DOC_SIZE_PT,
    devlysOptical: devlysOpticalScale,
    margins: normalizeDocMargins(doc.margins),
    blocks
  };

  if (docHasStructuredItems(doc)) {
    const items = docToItems(doc);
    const map = computeItemsOffsetMap(items);
    const pdfItems = [];
    let cellIdx = 0;
    for (let ii = 0; ii < items.length; ii++) {
      const it = items[ii];
      if (it.type === "pagebreak") {
        pdfItems.push({ type: "pagebreak" });
      } else if (it.type === "table") {
        const rows = [];
        for (let ri = 0; ri < it.rows.length; ri++) {
          const row = it.rows[ri];
          const pdfRow = [];
          for (let ci = 0; ci < row.length; ci++) {
            const cell = row[ci];
            const cMap = map.cellRanges[cellIdx++];
            const cGlobalStart = cMap ? cMap.start : 0;
            pdfRow.push({
              text: cell.text,
              align: cell.align,
              valign: cell.valign,
              wrap: cell.wrap,
              colspan: cell.colspan,
              rowspan: cell.rowspan,
              runs: serializeRunsForPdf(cell.text, cGlobalStart, map.runs, cleanLatin)
            });
          }
          rows.push(pdfRow);
        }
        pdfItems.push({
          type: "table",
          wrap: it.wrap,
          hasNowrap: tableHasNoWrapCell(it),
          colWidths: it.colWidths ? it.colWidths.slice() : null,
          rowHeights: it.rowHeights ? it.rowHeights.slice() : null,
          rows
        });
      } else {
        const pr = map.pRanges[ii];
        const blk = normalizeBlockMeta(it);
        const obj = {
          type: "p",
          text: it.text,
          align: blk.align,
          runs: serializeRunsForPdf(it.text, pr ? pr.start : 0, map.runs, cleanLatin)
        };
        if (blk.rule) obj.rule = blk.rule;
        if (blk.indentLeft) obj.il = blk.indentLeft;
        if (blk.firstIndent) obj.fi = blk.firstIndent;
        if (blk.indentRight) obj.ir = blk.indentRight;
        if (blk.spaceBefore) obj.sb = blk.spaceBefore;
        pdfItems.push(obj);
      }
    }
    payload.items = pdfItems;
  }

  return payload;
}

function sliceRichDoc(doc, start, end, latinSpans = []) {
  const norm = normalizeRichDoc(doc);
  const s = Math.max(0, Math.min(norm.text.length, start));
  const e = Math.max(s, Math.min(norm.text.length, end));

  if (docHasStructuredItems(norm)) {
    const cleanLat = normalizeLatinSpans(latinSpans, norm.text.length);
    const sliceLat = (a, b) => {
      const out = [];
      for (let i = 0; i < cleanLat.length; i++) {
        if (cleanLat[i][1] <= a) continue;
        if (cleanLat[i][0] >= b) break;
        const cs = Math.max(a, cleanLat[i][0]) - a;
        const ce = Math.min(b, cleanLat[i][1]) - a;
        if (ce > cs) out.push([cs, ce]);
      }
      return out;
    };

    if (s === 0 && e === norm.text.length) {
      return { doc: cloneRichDoc(norm), latinSpans: cleanLat, isInlineFragment: false };
    }

    const items = docToItems(norm);
    const map = computeItemsOffsetMap(items);

    // Selection cleanly inside a single table cell -> inline fragment
    for (let k = 0; k < map.cellRanges.length; k++) {
      const cr = map.cellRanges[k];
      if (s >= cr.start && e <= cr.end) {
        const locS = s - cr.start;
        const locE = e - cr.start;
        const txt = cr.cell.text.slice(locS, locE);
        const runs = [];
        for (let r = 0; r < cr.cell.runs.length; r++) {
          const rn = cr.cell.runs[r];
          if (rn.end <= locS || rn.start >= locE) continue;
          const rs = Math.max(locS, rn.start) - locS;
          const reIdx = Math.min(locE, rn.end) - locS;
          if (reIdx > rs) runs.push({ start: rs, end: reIdx, bold: rn.bold, italic: rn.italic, underline: rn.underline, size: rn.size });
        }
        const cellDoc = normalizeRichDoc({
          text: txt,
          blocks: txt.split("\n").map(() => normalizeBlockMeta({ align: cr.cell.align })),
          runs,
          margins: norm.margins
        }, txt);
        return { doc: cellDoc, latinSpans: sliceLat(s, e), isInlineFragment: !txt.includes("\n") };
      }
    }

    // Selection spanning part of a single table (e.g. cell + trailing separator or 2+ cells) -> slice ONLY overlapping cells, never the entire table
    for (let ii = 0; ii < map.pRanges.length; ii++) {
      const pr = map.pRanges[ii];
      if (pr.type !== "table") continue;
      if (s >= pr.start && e <= pr.end) {
        const tblCells = map.cellRanges.filter(cr =>
          cr.itemIdx === ii &&
          cr.end >= s && cr.start <= e &&
          !(e > s && cr.end === s && cr.start < cr.end) &&
          !(e > s && cr.start === e && cr.start < cr.end)
        );
        if (tblCells.length === 1) {
          const cr = tblCells[0];
          const locS = Math.max(0, s - cr.start);
          const locE = Math.min(cr.cell.text.length, e - cr.start);
          const txt = cr.cell.text.slice(locS, locE);
          const runs = [];
          for (let r = 0; r < cr.cell.runs.length; r++) {
            const rn = cr.cell.runs[r];
            if (rn.end <= locS || rn.start >= locE) continue;
            const rs = Math.max(locS, rn.start) - locS;
            const reIdx = Math.min(locE, rn.end) - locS;
            if (reIdx > rs) runs.push({ start: rs, end: reIdx, bold: rn.bold, italic: rn.italic, underline: rn.underline, size: rn.size });
          }
          const cellDoc = normalizeRichDoc({
            text: txt,
            blocks: txt.split("\n").map(() => normalizeBlockMeta({ align: cr.cell.align })),
            runs,
            margins: norm.margins
          }, txt);
          return { doc: cellDoc, latinSpans: sliceLat(Math.max(s, cr.start), Math.min(e, cr.end)), isInlineFragment: !txt.includes("\n") };
        }
        if (tblCells.length > 1) {
          const g = buildTableGrid(pr.item);
          let r1 = Infinity, c1 = Infinity, r2 = -1, c2 = -1;
          for (let t = 0; t < tblCells.length; t++) {
            const en = g.entries.find(x => x.rowIdx === tblCells[t].rowIdx && x.cellIdx === tblCells[t].cellIdx);
            if (!en) continue;
            if (en.r0 < r1) r1 = en.r0;
            if (en.c0 < c1) c1 = en.c0;
            if (en.r1 > r2) r2 = en.r1;
            if (en.c1 > c2) c2 = en.c1;
          }
          if (r2 >= r1 && c2 >= c1) {
            const rect = expandTableSelectionRect(g, r1, c1, r2, c2);
            const subRows = [];
            for (let r = rect.r1; r <= rect.r2; r++) {
              const subRow = [];
              let c = rect.c1;
              while (c <= rect.c2) {
                const en = g.grid[r] && g.grid[r][c];
                if (!en) { subRow.push(createEmptyTableCell(pr.item.wrap)); c += 1; continue; }
                if (en.r0 === r && en.c0 === c) {
                  subRow.push(normalizeTableCell({
                    ...en.cell,
                    colspan: Math.min(en.cell.colspan, rect.c2 - c + 1),
                    rowspan: Math.min(en.cell.rowspan, rect.r2 - r + 1)
                  }));
                }
                c = en.c1 + 1;
              }
              if (subRow.length) subRows.push(subRow);
            }
            if (subRows.length) {
              const subDoc = itemsToDoc([normalizeTableItem({ type: "table", wrap: pr.item.wrap, rows: subRows })], norm.margins);
              return { doc: subDoc, latinSpans: [], isInlineFragment: false };
            }
          }
        }
      }
    }

    // Selection cleanly inside a single paragraph item
    for (let ii = 0; ii < map.pRanges.length; ii++) {
      const pr = map.pRanges[ii];
      if (pr.type !== "p") continue;
      if (s >= pr.start && e <= pr.end) {
        const locS = s - pr.start;
        const locE = e - pr.start;
        const txt = pr.item.text.slice(locS, locE);
        const runs = [];
        for (let r = 0; r < pr.item.runs.length; r++) {
          const rn = pr.item.runs[r];
          if (rn.end <= locS || rn.start >= locE) continue;
          const rs = Math.max(locS, rn.start) - locS;
          const reIdx = Math.min(locE, rn.end) - locS;
          if (reIdx > rs) runs.push({ start: rs, end: reIdx, bold: rn.bold, italic: rn.italic, underline: rn.underline, size: rn.size });
        }
        const meta = normalizeBlockMeta(pr.item);
        const isInline = (locS > 0 || locE < pr.item.text.length) && !hasCustomBlockMeta(meta);
        const pDoc = normalizeRichDoc({ text: txt, blocks: [meta], runs, margins: norm.margins }, txt);
        return { doc: pDoc, latinSpans: sliceLat(s, e), isInlineFragment: isInline };
      }
    }

    // Multi-item selection spanning paragraphs, tables, and/or pagebreaks -> preserve ALL structured items!
    const pickedItems = [];
    for (let ii = 0; ii < map.pRanges.length; ii++) {
      const pr = map.pRanges[ii];
      if (pr.end < s || pr.start > e) continue;
      if (pr.type === "p" && pr.end === s && pr.end < e) continue;
      if (pr.type === "p" && pr.start === e && pr.start > s) continue;
      if (pr.type === "pagebreak") {
        if (pr.start > s && pr.start < e) pickedItems.push({ type: "pagebreak" });
      } else if (pr.type === "table") {
        if (pr.end > s && pr.start < e) pickedItems.push(cloneTableItem(pr.item));
      } else {
        const locS = Math.max(0, s - pr.start);
        const locE = Math.min(pr.item.text.length, e - pr.start);
        const txt = pr.item.text.slice(locS, locE);
        const runs = [];
        for (let r = 0; r < pr.item.runs.length; r++) {
          const rn = pr.item.runs[r];
          if (rn.end <= locS || rn.start >= locE) continue;
          const rs = Math.max(locS, rn.start) - locS;
          const reIdx = Math.min(locE, rn.end) - locS;
          if (reIdx > rs) runs.push({ start: rs, end: reIdx, bold: rn.bold, italic: rn.italic, underline: rn.underline, size: rn.size });
        }
        pickedItems.push({ type: "p", text: txt, ...normalizeBlockMeta(pr.item), runs: normalizeRichRuns(runs, txt.length) });
      }
    }
    if (pickedItems.length) {
      const outDoc = itemsToDoc(pickedItems, norm.margins);
      return { doc: outDoc, latinSpans: sliceLat(s, e), isInlineFragment: false };
    }
  }

  const slicedText = norm.text.slice(s, e);
  const paraRanges = getParagraphRanges(norm.text);
  const outBlocks = [];
  let startParaIdx = 0;
  let endParaIdx = 0;

  for (let p = 0; p < paraRanges.length; p++) {
    const pr = paraRanges[p];
    if (s >= pr.start && s <= pr.end) startParaIdx = p;
    if (e >= pr.start && e <= pr.end) endParaIdx = p;
  }
  for (let p = startParaIdx; p <= endParaIdx; p++) {
    outBlocks.push(normalizeBlockMeta(norm.blocks[p]));
  }

  const outRuns = [];
  for (let i = 0; i < norm.runs.length; i++) {
    const r = norm.runs[i];
    if (r.end <= s) continue;
    if (r.start >= e) break;
    const rs = Math.max(s, r.start) - s;
    const reIdx = Math.min(e, r.end) - s;
    if (reIdx > rs) {
      outRuns.push({
        start: rs,
        end: reIdx,
        bold: r.bold,
        italic: r.italic,
        underline: r.underline,
        size: r.size
      });
    }
  }

  const cleanLat = normalizeLatinSpans(latinSpans, norm.text.length);
  const outLatin = [];
  for (let i = 0; i < cleanLat.length; i++) {
    const ls = cleanLat[i][0];
    const le = cleanLat[i][1];
    if (le <= s) continue;
    if (ls >= e) break;
    const cs = Math.max(s, ls) - s;
    const ce = Math.min(e, le) - s;
    if (ce > cs) outLatin.push([cs, ce]);
  }

  const singlePara = startParaIdx === endParaIdx;
  const pr0 = paraRanges[startParaIdx];
  const isInlineFragment = Boolean(singlePara && pr0 && (s > pr0.start || e < pr0.end) && !hasCustomBlockMeta(outBlocks[0]));

  return {
    doc: normalizeRichDoc({ text: slicedText, blocks: outBlocks, runs: outRuns, margins: norm.margins }, slicedText),
    latinSpans: outLatin,
    isInlineFragment
  };
}

function buildRichHtmlForEditorDoc(doc, isLegacy, latinSpans, options = {}) {
  const norm = normalizeRichDoc(doc);
  if (!norm.text && !docHasStructuredItems(norm)) return null;
  const cleanLatin = isLegacy ? normalizeLatinSpans(latinSpans, norm.text.length) : [];
  const forceRich = Boolean(options && options.forceRich);
  if (!forceRich && !hasRichFormatting(norm) && !cleanLatin.length) return null;

  const renderRunHtml = (seg, isLineStart) => {
    const styles = [];
    if (isLegacy) {
      styles.push(seg.isLatin ? "font-family:Calibri,sans-serif" : "font-family:'DevLys 010',sans-serif");
    } else {
      styles.push("font-family:Mangal,'Noto Sans Devanagari',Calibri,sans-serif");
    }
    const pt = seg.style.size ?? DEFAULT_DOC_SIZE_PT;
    const effPt = (isLegacy && !seg.isLatin) ? Math.round(pt * devlysOpticalScale * 10) / 10 : pt;
    styles.push(`font-size:${effPt}pt`);
    if (seg.style.bold) styles.push("font-weight:700");
    if (seg.style.italic) styles.push("font-style:italic");
    if (seg.style.underline === "single") styles.push("text-decoration:underline");
    else if (seg.style.underline === "double") styles.push("text-decoration:underline double;border-bottom:1.5pt double currentColor");

    let chunk = formatRichHtmlChunk(seg.text, isLineStart);
    if (seg.style.underline === "single" || seg.style.underline === "double") {
      chunk = `<u${seg.style.underline === "double" ? ' style="text-decoration:underline double;"' : ""}>${chunk}</u>`;
    }
    if (seg.style.italic) chunk = `<i>${chunk}</i>`;
    if (seg.style.bold) chunk = `<b>${chunk}</b>`;
    return `<span style="${styles.join(";")};" data-sz="${pt}"${seg.style.underline ? ` data-u="${seg.style.underline}"` : ""}>${chunk}</span>`;
  };

  if (docHasStructuredItems(norm)) {
    const items = docToItems(norm);
    const map = computeItemsOffsetMap(items);
    const htmlParts = [];
    let cellIdx = 0;

    for (let ii = 0; ii < items.length; ii++) {
      const it = items[ii];
      if (it.type === "pagebreak") {
        htmlParts.push('<div data-pb="1" style="page-break-before:always;break-before:page;"></div>');
        continue;
      }
      if (it.type === "table") {
        const hasNoWrap = tableHasNoWrapCell(it);
        const tLayout = hasNoWrap ? "auto" : "fixed";
        const cgHtml = Array.isArray(it.colWidths)
          ? `<colgroup>${it.colWidths.map(w => `<col style="width:${w}%;">`).join("")}</colgroup>`
          : "";
        const cwAttr = Array.isArray(it.colWidths) ? ` data-col-widths="${it.colWidths.join(",")}"` : "";
        const rowHtmls = [];
        for (let ri = 0; ri < it.rows.length; ri++) {
          const row = it.rows[ri];
          const tdHtmls = [];
          for (let ci = 0; ci < row.length; ci++) {
            const cell = row[ci];
            const cMap = map.cellRanges[cellIdx++];
            const cGlobalStart = cMap ? cMap.start : 0;
            const cLines = cell.text.split("\n");
            let locOff = 0;
            const lineHtmls = [];
            for (let li = 0; li < cLines.length; li++) {
              const lt = cLines[li];
              let inner = "";
              if (lt.length > 0) {
                const segs = splitParagraphIntoStyledRuns(lt, cGlobalStart + locOff, map.runs, cleanLatin);
                for (let k = 0; k < segs.length; k++) inner += renderRunHtml(segs[k], k === 0);
              }
              lineHtmls.push(inner || "&nbsp;");
              locOff += lt.length + 1;
            }
            const tdStyles = [
              "border:0.75pt solid #000000",
              "padding:3.5pt 5pt",
              `text-align:${cell.align}`,
              `vertical-align:${cell.valign}`,
              `white-space:${cell.wrap ? "pre-wrap" : "pre"}`,
              cell.wrap ? "overflow-wrap:break-word" : "overflow-wrap:normal"
            ];
            const tdAttrs = [
              `style="${tdStyles.join(";")};"`,
              `data-align="${cell.align}"`,
              `data-valign="${cell.valign}"`,
              `data-wrap="${cell.wrap ? "1" : "0"}"`
            ];
            if (cell.colspan > 1) tdAttrs.push(`colspan="${cell.colspan}"`);
            if (cell.rowspan > 1) tdAttrs.push(`rowspan="${cell.rowspan}"`);
            tdHtmls.push(`<td ${tdAttrs.join(" ")}>${lineHtmls.join("<br>")}</td>`);
          }
          const rh = (Array.isArray(it.rowHeights) && it.rowHeights[ri]) ? it.rowHeights[ri] : null;
          const trAttr = rh ? ` data-row-h="${rh}" style="height:${rh}pt;"` : "";
          rowHtmls.push(`<tr${trAttr}>${tdHtmls.join("")}</tr>`);
        }
        htmlParts.push(`<table style="width:100%;border-collapse:collapse;table-layout:${tLayout};margin:4pt 0;" data-wrap="${it.wrap ? "1" : "0"}"${cwAttr}>${cgHtml}<tbody>${rowHtmls.join("")}</tbody></table>`);
        continue;
      }

      const pr = map.pRanges[ii];
      const pStart = pr ? pr.start : 0;
      const blk = normalizeBlockMeta(it);
      const segs = splitParagraphIntoStyledRuns(it.text, pStart, map.runs, cleanLatin);
      let inner = "";
      for (let k = 0; k < segs.length; k++) inner += renderRunHtml(segs[k], k === 0);
      const mTop = blk.spaceBefore ? `${blk.spaceBefore}pt` : "0";
      const mRight = blk.indentRight ? `${blk.indentRight}pt` : "0";
      const mBottom = blk.rule ? "3.2pt" : "0";
      const mLeft = blk.indentLeft ? `${blk.indentLeft}pt` : "0";
      const pStyles = [`margin:${mTop} ${mRight} ${mBottom} ${mLeft}`, `text-align:${blk.align}`];
      if (blk.firstIndent) pStyles.push(`text-indent:${blk.firstIndent}pt`);
      if (blk.rule === "double") pStyles.push("line-height:1.22", "padding-bottom:0.5pt", "border-bottom:2.6pt double #000000");
      else if (blk.rule === "single") pStyles.push("line-height:1.22", "padding-bottom:0.5pt", "border-bottom:0.85pt solid #000000");
      else pStyles.push(`line-height:${isLegacy ? +(UNICODE_EDITOR_LINE_HEIGHT / devlysOpticalScale).toFixed(3) : UNICODE_EDITOR_LINE_HEIGHT}`);
      const attrs = [`style="${pStyles.join(";")};"`, `data-align="${blk.align}"`];
      if (blk.rule) attrs.push(`data-rule="${blk.rule}"`);
      if (blk.indentLeft) attrs.push(`data-il="${blk.indentLeft}"`);
      if (blk.firstIndent) attrs.push(`data-fi="${blk.firstIndent}"`);
      if (blk.indentRight) attrs.push(`data-ir="${blk.indentRight}"`);
      if (blk.spaceBefore) attrs.push(`data-sb="${blk.spaceBefore}"`);
      htmlParts.push(`<p ${attrs.join(" ")}>${inner || "&nbsp;"}</p>`);
    }
    return `<!--StartFragment-->${htmlParts.join("")}<!--EndFragment-->`;
  }

  const paraRanges = getParagraphRanges(norm.text);
  const isInlineFrag = Boolean(options && options.inlineFragment && paraRanges.length === 1);

  if (isInlineFrag) {
    const pr = paraRanges[0];
    const segs = splitParagraphIntoStyledRuns(pr.text, pr.start, norm.runs, cleanLatin);
    let inner = "";
    for (let k = 0; k < segs.length; k++) {
      inner += renderRunHtml(segs[k], false);
    }
    return `<!--StartFragment--><span>${inner}</span><!--EndFragment-->`;
  }

  const htmlParas = [];
  for (let p = 0; p < paraRanges.length; p++) {
    const pr = paraRanges[p];
    const blk = normalizeBlockMeta(norm.blocks[p]);
    const segs = splitParagraphIntoStyledRuns(pr.text, pr.start, norm.runs, cleanLatin);
    let inner = "";
    for (let k = 0; k < segs.length; k++) {
      inner += renderRunHtml(segs[k], k === 0);
    }
    const mTop = blk.spaceBefore ? `${blk.spaceBefore}pt` : "0";
    const mRight = blk.indentRight ? `${blk.indentRight}pt` : "0";
    const mBottom = blk.rule ? "3.2pt" : "0";
    const mLeft = blk.indentLeft ? `${blk.indentLeft}pt` : "0";
    const pStyles = [
      `margin:${mTop} ${mRight} ${mBottom} ${mLeft}`,
      `text-align:${blk.align}`
    ];
    if (blk.firstIndent) pStyles.push(`text-indent:${blk.firstIndent}pt`);
    if (blk.rule === "double") {
      pStyles.push("line-height:1.22", "padding-bottom:0.5pt", "border-bottom:2.6pt double #000000");
    } else if (blk.rule === "single") {
      pStyles.push("line-height:1.22", "padding-bottom:0.5pt", "border-bottom:0.85pt solid #000000");
    } else {
      pStyles.push(`line-height:${isLegacy ? +(UNICODE_EDITOR_LINE_HEIGHT / devlysOpticalScale).toFixed(3) : UNICODE_EDITOR_LINE_HEIGHT}`);
    }
    const attrs = [
      `style="${pStyles.join(";")};"`,
      `data-align="${blk.align}"`
    ];
    if (blk.rule) attrs.push(`data-rule="${blk.rule}"`);
    if (blk.indentLeft) attrs.push(`data-il="${blk.indentLeft}"`);
    if (blk.firstIndent) attrs.push(`data-fi="${blk.firstIndent}"`);
    if (blk.indentRight) attrs.push(`data-ir="${blk.indentRight}"`);
    if (blk.spaceBefore) attrs.push(`data-sb="${blk.spaceBefore}"`);
    htmlParas.push(`<p ${attrs.join(" ")}>${inner || "&nbsp;"}</p>`);
  }
  return `<!--StartFragment-->${htmlParas.join("")}<!--EndFragment-->`;
}

function parseCssPtValue(valStr) {
  if (!valStr) return 0;
  const s = String(valStr).trim().toLowerCase();
  const m = s.match(/^(-?\d+(?:\.\d+)?)\s*(pt|px|cm|mm|in)?$/);
  if (!m) return 0;
  const n = Number(m[1]);
  if (!Number.isFinite(n)) return 0;
  const unit = m[2] || "pt";
  if (unit === "pt") return Math.round(n * 10) / 10;
  if (unit === "px") return Math.round((n * 0.75) * 10) / 10;
  if (unit === "cm") return Math.round((n * PT_PER_CM) * 10) / 10;
  if (unit === "mm") return Math.round((n * (PT_PER_CM / 10)) * 10) / 10;
  if (unit === "in") return Math.round((n * 72) * 10) / 10;
  return 0;
}

function parseRichHtmlToDoc(htmlStr, isLegacy = false) {
  if (!htmlStr || !/<[a-z][\s\S]*>/i.test(htmlStr)) return null;
  let cleaned = String(htmlStr);
  const fragMatch = cleaned.match(/<!--StartFragment-->([\s\S]*?)<!--EndFragment-->/i);
  if (fragMatch) cleaned = fragMatch[1];

  const tpl = document.createElement("template");
  tpl.innerHTML = cleaned;
  const root = tpl.content;
  const BLOCK_TAGS = new Set(["DIV", "P", "H1", "H2", "H3", "H4", "H5", "H6", "LI", "BLOCKQUOTE", "PRE"]);
  const SKIP_TAGS = new Set(["STYLE", "SCRIPT", "META", "LINK", "TITLE", "HEAD", "NOSCRIPT"]);

  const readHtmlBlockMeta = el => {
    const align = readBlockAlign(el);
    let rule = readBlockRule(el);
    if (!rule && el.style) {
      const bb = (el.style.borderBottom || "") + " " + (el.style.borderBottomStyle || "");
      if (bb.includes("double")) rule = "double";
      else if (bb.includes("solid")) rule = "single";
    }
    const pos = readBlockPosMeta(el);
    if (el.style) {
      if (!pos.indentLeft && el.style.marginLeft) pos.indentLeft = Math.max(0, parseCssPtValue(el.style.marginLeft));
      if (!pos.indentRight && el.style.marginRight) pos.indentRight = Math.max(0, parseCssPtValue(el.style.marginRight));
      if (!pos.firstIndent && el.style.textIndent) pos.firstIndent = parseCssPtValue(el.style.textIndent);
      if (!pos.spaceBefore && el.style.marginTop) pos.spaceBefore = Math.max(0, parseCssPtValue(el.style.marginTop));
    }
    return { align, rule, ...pos };
  };

  const readHtmlInlineStyle = (el, inh) => {
    const st = readElementInlineStyle(el, inh);
    if (el.style && el.style.fontSize && !(el.dataset && el.dataset.sz)) {
      let pt = parseCssPtValue(el.style.fontSize);
      if (isLegacy && pt > 0 && el.style.fontFamily && el.style.fontFamily.toLowerCase().includes("devlys")) {
        pt = Math.round(pt / devlysOpticalScale);
      }
      if (pt >= 8 && pt <= 72) {
        st.size = Math.round(pt) === DEFAULT_DOC_SIZE_PT ? null : Math.round(pt);
      }
    }
    return st;
  };

  const parseHtmlTableNode = tableEl => {
    let colWidths = null;
    if (tableEl.dataset && tableEl.dataset.colWidths) {
      colWidths = tableEl.dataset.colWidths.split(",").map(Number);
    } else {
      const colEls = tableEl.querySelectorAll(":scope > colgroup > col");
      if (colEls.length) {
        const ws = Array.from(colEls).map(c => parseFloat(c.style && c.style.width) || 0);
        if (ws.every(v => v > 0)) colWidths = ws;
      }
    }
    const trs = tableEl.querySelectorAll(":scope > tbody > tr, :scope > thead > tr, :scope > tfoot > tr, :scope > tr");
    const rows = [];
    const rowHeights = [];
    let anyNoWrap = false;
    for (let ri = 0; ri < trs.length; ri++) {
      const tr = trs[ri];
      const rhRaw = (tr.dataset && tr.dataset.rowH) ? Number(tr.dataset.rowH) : (tr.style && tr.style.height ? parseCssPtValue(tr.style.height) : null);
      const tds = tr.querySelectorAll(":scope > td, :scope > th");
      if (!tds.length) {
        rows.push([]);
        rowHeights.push(rhRaw && rhRaw >= 14 ? rhRaw : null);
        continue;
      }
      const rowCells = [];
      for (let ci = 0; ci < tds.length; ci++) {
        const td = tds[ci];
        const align = readBlockAlign(td);
        const valign = readCellValign(td);
        const wrap = readCellWrap(td);
        if (!wrap) anyNoWrap = true;
        const colspan = Math.max(1, Math.min(12, parseInt(td.getAttribute("colspan") || "1", 10) || 1));
        const rowspan = Math.max(1, Math.min(30, parseInt(td.getAttribute("rowspan") || "1", 10) || 1));
        const cellLines = [];
        let curL = null;
        const startL = () => { curL = []; cellLines.push(curL); };
        const walkCell = (n, inh) => {
          if (n.nodeType === 3) {
            const t = (n.nodeValue || "").replace(/\r\n?/g, "\n").replace(/\u200B/g, "").replace(/\u00A0/g, " ").replace(/\t/g, "    ");
            if (!t) return;
            if (!curL) startL();
            curL.push({ text: t, style: { ...inh } });
            return;
          }
          if (n.nodeType !== 1) return;
          const tg = n.tagName.toUpperCase();
          if (SKIP_TAGS.has(tg)) return;
          if (tg === "BR") { startL(); return; }
          const nSt = readHtmlInlineStyle(n, inh);
          if (BLOCK_TAGS.has(tg)) {
            startL();
            for (let c = n.firstChild; c; c = c.nextSibling) walkCell(c, nSt);
            curL = null;
            return;
          }
          for (let c = n.firstChild; c; c = c.nextSibling) walkCell(c, nSt);
        };
        const tdBase = readHtmlInlineStyle(td, { bold: td.tagName.toUpperCase() === "TH", italic: false, underline: null, size: null });
        for (let c = td.firstChild; c; c = c.nextSibling) walkCell(c, tdBase);
        const lTexts = [];
        const cRuns = [];
        let cOff = 0;
        for (let li = 0; li < cellLines.length; li++) {
          let lt = "";
          const segs = cellLines[li];
          for (let s = 0; s < segs.length; s++) {
            const st = cOff;
            lt += segs[s].text;
            cOff += segs[s].text.length;
            if (!isDefaultRunStyle(segs[s].style)) {
              cRuns.push({ start: st, end: cOff, bold: segs[s].style.bold, italic: segs[s].style.italic, underline: segs[s].style.underline, size: segs[s].style.size });
            }
          }
          if (lt === " " && segs.length === 1 && !cRuns.length) { lt = ""; cOff -= 1; }
          lTexts.push(lt);
          if (li < cellLines.length - 1) cOff += 1;
        }
        const cellText = lTexts.join("\n");
        rowCells.push(normalizeTableCell({ text: cellText, align, valign, wrap, colspan, rowspan, runs: cRuns }));
      }
      if (rowCells.length) {
        rows.push(rowCells);
        rowHeights.push(rhRaw && rhRaw >= 14 ? rhRaw : null);
      }
    }
    if (!rows.length) return null;
    return normalizeTableItem({ type: "table", wrap: !anyNoWrap, rows, colWidths, rowHeights });
  };

  const outItems = [];
  let curBlock = null;
  let hasExplicitBlocks = false;

  const flushCurBlock = () => {
    if (!curBlock) return;
    let pTxt = "";
    const pRuns = [];
    let off = 0;
    for (let j = 0; j < curBlock.segments.length; j++) {
      const seg = curBlock.segments[j];
      const segStart = off;
      pTxt += seg.text;
      off += seg.text.length;
      if (!isDefaultRunStyle(seg.style)) {
        pRuns.push({ start: segStart, end: off, bold: seg.style.bold, italic: seg.style.italic, underline: seg.style.underline, size: seg.style.size });
      }
    }
    if (pTxt === " " && curBlock.segments.length === 1 && !pRuns.length) pTxt = "";
    outItems.push({ type: "p", text: pTxt, ...curBlock.meta, runs: normalizeRichRuns(pRuns, pTxt.length) });
    curBlock = null;
  };

  const startBlk = meta => {
    flushCurBlock();
    curBlock = { meta: normalizeBlockMeta(meta), segments: [] };
  };

  const walk = (node, inhStyle) => {
    if (node.nodeType === 3) {
      const txt = (node.nodeValue || "").replace(/\r\n?/g, "\n").replace(/\u200B/g, "").replace(/\u00A0/g, " ");
      if (!txt) return;
      if (!curBlock) startBlk(null);
      curBlock.segments.push({ text: txt, style: { ...inhStyle } });
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toUpperCase();
    if (SKIP_TAGS.has(tag)) return;
    if (node.classList && (
      node.classList.contains("ed-tbl-handles") ||
      node.classList.contains("ed-tbl-resize-tip") ||
      node.classList.contains("ed-tbl-sel-handle") ||
      node.classList.contains("ed-pb-del") ||
      node.classList.contains("ed-pb-ruler") ||
      node.classList.contains("ed-pb-bar")
    )) return;
    if (node.classList && node.classList.contains("ed-page")) {
      flushCurBlock();
      for (let c = node.firstChild; c; c = c.nextSibling) walk(c, inhStyle);
      flushCurBlock();
      return;
    }
    if (node.classList && node.classList.contains("ed-table-wrap")) {
      const innerTbl = node.querySelector("table");
      if (innerTbl) {
        flushCurBlock();
        hasExplicitBlocks = true;
        const tbl = parseHtmlTableNode(innerTbl);
        if (tbl) outItems.push(tbl);
        return;
      }
    }
    if (
      (node.classList && node.classList.contains("ed-pagebreak")) ||
      (node.dataset && node.dataset.pb === "1") ||
      (node.style && (node.style.pageBreakBefore === "always" || node.style.breakBefore === "page"))
    ) {
      flushCurBlock();
      hasExplicitBlocks = true;
      outItems.push({ type: "pagebreak" });
      if ((node.classList && node.classList.contains("ed-pagebreak")) || !node.textContent || !node.textContent.trim()) return;
    }
    if (tag === "TABLE") {
      flushCurBlock();
      hasExplicitBlocks = true;
      const tbl = parseHtmlTableNode(node);
      if (tbl) outItems.push(tbl);
      return;
    }
    if (tag === "BR") {
      startBlk(curBlock ? curBlock.meta : null);
      return;
    }
    if (BLOCK_TAGS.has(tag)) {
      hasExplicitBlocks = true;
      const meta = readHtmlBlockMeta(node);
      const nextSt = readHtmlInlineStyle(node, inhStyle);
      startBlk(meta);
      for (let c = node.firstChild; c; c = c.nextSibling) walk(c, nextSt);
      flushCurBlock();
      return;
    }
    const nextSt = readHtmlInlineStyle(node, inhStyle);
    for (let c = node.firstChild; c; c = c.nextSibling) walk(c, nextSt);
  };

  const baseSt = { bold: false, italic: false, underline: null, size: null };
  for (let c = root.firstChild; c; c = c.nextSibling) walk(c, baseSt);
  flushCurBlock();
  if (!outItems.length) return null;

  const doc = itemsToDoc(outItems);
  if (!doc.text && !docHasStructuredItems(doc)) return null;
  if (!hasRichFormatting(doc)) return null;
  return { doc, hasExplicitBlocks };
}

function insertRichDocIntoEditor(baseDoc, start, end, pastedDoc, applyBlockMeta = true) {
  const normBase = normalizeRichDoc(baseDoc);
  const normIns = normalizeRichDoc(pastedDoc);
  const s = Math.max(0, Math.min(normBase.text.length, start));
  const e = Math.max(s, Math.min(normBase.text.length, end));

  // If either base or pasted doc contains tables, splice at the structured items level
  if (docHasStructuredItems(normBase) || docHasStructuredItems(normIns)) {
    const baseItems = docToItems(normBase);
    const insItems = docToItems(normIns);
    const map = computeItemsOffsetMap(baseItems);

    // Pasting plain/inline rich text inside a single table cell OR a single paragraph
    if (!docHasStructuredItems(normIns)) {
      for (let k = 0; k < map.cellRanges.length; k++) {
        const cr = map.cellRanges[k];
        if (s >= cr.start && e <= cr.end) {
          const repTxt = normIns.text.replace(/\t/g, "    ");
          let fallbackCellSt = null;
          if (!normIns.runs.length && (cr.cell.text.length === 0 || (s === cr.start && e === cr.end))) {
            const baseSt = getCellBaseInlineStyle(cr.cell);
            if (!isDefaultRunStyle(baseSt)) fallbackCellSt = baseSt;
          }
          const spliced = spliceLocalTextAndRuns(cr.cell.text, cr.cell.runs, s - cr.start, e - cr.start, repTxt, fallbackCellSt);
          const mergedRuns = spliced.runs.slice();
          for (let r = 0; r < normIns.runs.length; r++) {
            const rn = normIns.runs[r];
            mergedRuns.push({ start: (s - cr.start) + rn.start, end: (s - cr.start) + rn.end, bold: rn.bold, italic: rn.italic, underline: rn.underline, size: rn.size });
          }
          cr.cell.text = spliced.text;
          cr.cell.runs = normalizeRichRuns(mergedRuns, spliced.text.length);
          return itemsToDoc(baseItems, normBase.margins);
        }
      }
      for (let ii = 0; ii < map.pRanges.length; ii++) {
        const pr = map.pRanges[ii];
        if (pr.type !== "p") continue;
        if (s >= pr.start && e <= pr.end) {
          const locS = s - pr.start;
          const locE = e - pr.start;
          const spliced = spliceLocalTextAndRuns(pr.item.text, pr.item.runs, locS, locE, normIns.text);
          const combinedRuns = spliced.runs.slice();
          for (let r = 0; r < normIns.runs.length; r++) {
            const rn = normIns.runs[r];
            combinedRuns.push({ start: locS + rn.start, end: locS + rn.end, bold: rn.bold, italic: rn.italic, underline: rn.underline, size: rn.size });
          }
          const finalRuns = normalizeRichRuns(combinedRuns, spliced.text.length);
          const lines = spliced.text.split("\n");
          if (lines.length === 1) {
            pr.item.text = spliced.text;
            pr.item.runs = finalRuns;
            if (applyBlockMeta && locS === 0 && hasCustomBlockMeta(normIns.blocks[0])) {
              Object.assign(pr.item, normalizeBlockMeta(normIns.blocks[0]));
            }
          } else {
            const baseMeta = normalizeBlockMeta(pr.item);
            const newPs = [];
            let lOff = 0;
            for (let li = 0; li < lines.length; li++) {
              const lt = lines[li];
              const lRuns = [];
              for (let r = 0; r < finalRuns.length; r++) {
                const rn = finalRuns[r];
                const rs = Math.max(lOff, rn.start) - lOff;
                const reIdx = Math.min(lOff + lt.length, rn.end) - lOff;
                if (reIdx > rs) lRuns.push({ start: rs, end: reIdx, bold: rn.bold, italic: rn.italic, underline: rn.underline, size: rn.size });
              }
              const insBlk = normIns.blocks[Math.min(li, normIns.blocks.length - 1)];
              const useMeta = (li === 0 && locS > 0 && !applyBlockMeta)
                ? baseMeta
                : (applyBlockMeta && insBlk ? normalizeBlockMeta(insBlk) : normalizeBlockMeta({
                    align: baseMeta.align,
                    rule: li === 0 ? baseMeta.rule : null,
                    indentLeft: baseMeta.indentLeft,
                    firstIndent: baseMeta.firstIndent,
                    indentRight: baseMeta.indentRight,
                    spaceBefore: li === 0 ? baseMeta.spaceBefore : 0
                  }));
              newPs.push({ type: "p", text: lt, ...useMeta, runs: normalizeRichRuns(lRuns, lt.length) });
              lOff += lt.length + 1;
            }
            baseItems.splice(ii, 1, ...newPs);
          }
          return itemsToDoc(baseItems, normBase.margins);
        }
      }
    }

    // Full-document replacement when entire base document is selected
    if (s === 0 && e === normBase.text.length && e > 0) {
      const repItems = insItems.slice();
      if (repItems.length && (repItems[repItems.length - 1].type === "table" || repItems[repItems.length - 1].type === "pagebreak")) {
        repItems.push({ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] });
      }
      return itemsToDoc(repItems, normBase.margins);
    }

    // Splice structured items (tables + paragraphs + pagebreaks) cleanly at [s, e]
    let startIdx = map.pRanges.length - 1;
    let endIdx = map.pRanges.length - 1;
    for (let ii = 0; ii < map.pRanges.length; ii++) {
      const pr = map.pRanges[ii];
      if (s >= pr.start && s <= pr.end) {
        startIdx = ii;
        break;
      }
    }
    for (let ii = startIdx; ii < map.pRanges.length; ii++) {
      const pr = map.pRanges[ii];
      if (e >= pr.start && e <= pr.end) {
        endIdx = ii;
        break;
      }
    }

    const startPr = map.pRanges[startIdx];
    const endPr = map.pRanges[endIdx];
    const replacementSlice = [];

    if (startPr && startPr.type === "p") {
      const locS = Math.max(0, s - startPr.start);
      if (locS > 0) {
        const beforeTxt = startPr.item.text.slice(0, locS);
        const beforeRuns = [];
        for (let r = 0; r < startPr.item.runs.length; r++) {
          const rn = startPr.item.runs[r];
          if (rn.start < locS) beforeRuns.push({ ...rn, end: Math.min(locS, rn.end) });
        }
        replacementSlice.push({
          type: "p",
          text: beforeTxt,
          ...normalizeBlockMeta(startPr.item),
          runs: normalizeRichRuns(beforeRuns, beforeTxt.length)
        });
      }
    } else if (startPr && e === s) {
      // Collapsed caret inside a table or pagebreak: keep the existing table intact and insert AFTER it!
      replacementSlice.push(baseItems[startIdx]);
    }

    for (let k = 0; k < insItems.length; k++) {
      replacementSlice.push(insItems[k]);
    }

    if (endPr && endPr.type === "p") {
      const locE = Math.min(endPr.item.text.length, Math.max(0, e - endPr.start));
      if (locE < endPr.item.text.length) {
        const afterTxt = endPr.item.text.slice(locE);
        const afterRuns = [];
        for (let r = 0; r < endPr.item.runs.length; r++) {
          const rn = endPr.item.runs[r];
          if (rn.end > locE) afterRuns.push({ ...rn, start: Math.max(0, rn.start - locE), end: rn.end - locE });
        }
        replacementSlice.push({
          type: "p",
          text: afterTxt,
          ...normalizeBlockMeta(endPr.item),
          runs: normalizeRichRuns(afterRuns, afterTxt.length)
        });
      }
    }

    baseItems.splice(startIdx, endIdx - startIdx + 1, ...replacementSlice);

    // Never leave two tables directly adjacent without an editable paragraph between them
    const normalizedItems = [];
    for (let ii = 0; ii < baseItems.length; ii++) {
      const cur = baseItems[ii];
      const prev = normalizedItems.length ? normalizedItems[normalizedItems.length - 1] : null;
      if (prev && prev.type === "table" && cur && cur.type === "table") {
        normalizedItems.push({ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] });
      }
      normalizedItems.push(cur);
    }
    // Always guarantee a trailing editable paragraph after a final table/pagebreak
    if (normalizedItems.length && (normalizedItems[normalizedItems.length - 1].type === "table" || normalizedItems[normalizedItems.length - 1].type === "pagebreak")) {
      normalizedItems.push({ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] });
    }
    return itemsToDoc(normalizedItems, normBase.margins);
  }

  const nextText = normBase.text.slice(0, s) + normIns.text + normBase.text.slice(e);
  const delta = normIns.text.length - (e - s);

  const startParaIdx = normBase.text.slice(0, s).split("\n").length - 1;
  const endParaIdx = normBase.text.slice(0, e).split("\n").length - 1;
  const nextBlocks = normBase.blocks.slice(0, startParaIdx).map(b => normalizeBlockMeta(b));

  const baseStartBlk = normalizeBlockMeta(normBase.blocks[startParaIdx]);
  const insParaCount = normIns.blocks.length;
  const baseParas = getParagraphRanges(normBase.text);
  const replacingFromParaStart = baseParas[startParaIdx] && s === baseParas[startParaIdx].start;

  if (insParaCount === 1) {
    if (applyBlockMeta && replacingFromParaStart && hasCustomBlockMeta(normIns.blocks[0])) {
      nextBlocks.push(normalizeBlockMeta(normIns.blocks[0]));
    } else {
      nextBlocks.push(baseStartBlk);
    }
  } else {
    for (let i = 0; i < insParaCount; i++) {
      if (i === 0 && !replacingFromParaStart && !applyBlockMeta) {
        nextBlocks.push(baseStartBlk);
      } else {
        nextBlocks.push(normalizeBlockMeta(normIns.blocks[i]));
      }
    }
  }
  for (let i = endParaIdx + 1; i < normBase.blocks.length; i++) {
    nextBlocks.push(normalizeBlockMeta(normBase.blocks[i]));
  }

  const nextRuns = [];
  for (let i = 0; i < normBase.runs.length; i++) {
    const r = normBase.runs[i];
    if (r.end <= s) nextRuns.push({ ...r });
    else if (r.start >= e) nextRuns.push({ ...r, start: r.start + delta, end: r.end + delta });
    else {
      if (r.start < s) nextRuns.push({ ...r, start: r.start, end: s });
      if (r.end > e) nextRuns.push({ ...r, start: e + delta, end: r.end + delta });
    }
  }
  for (let i = 0; i < normIns.runs.length; i++) {
    const r = normIns.runs[i];
    nextRuns.push({ ...r, start: r.start + s, end: r.end + s });
  }

  return normalizeRichDoc({ text: nextText, blocks: nextBlocks, runs: nextRuns, margins: normBase.margins }, nextText);
}


function computePostPasteCaret(nextDoc, origStart, pastedDoc) {
  const rawEnd = Math.max(0, Math.min(nextDoc.text.length, origStart + (pastedDoc ? pastedDoc.text.length : 0)));
  if (!docHasStructuredItems(nextDoc)) return rawEnd;
  const items = docToItems(nextDoc);
  const map = computeItemsOffsetMap(items);
  // If rawEnd falls inside a table, advance caret to the editable paragraph right after that table
  for (let ii = 0; ii < map.pRanges.length; ii++) {
    const pr = map.pRanges[ii];
    if (pr.type === "table" && rawEnd >= pr.start && rawEnd <= pr.end) {
      if (ii + 1 < map.pRanges.length && map.pRanges[ii + 1].type === "p") {
        return map.pRanges[ii + 1].start;
      }
      return nextDoc.text.length;
    }
  }
  return rawEnd;
}

const editorHistory = createHistoryManager(
  (a, b) => a.field === b.field &&
    a.value === b.value &&
    a.headerKind === b.headerKind &&
    serializeLatinSpansKey(a.latinSpans) === serializeLatinSpansKey(b.latinSpans) &&
    serializeRichDocKey(a.richDoc) === serializeRichDocKey(b.richDoc)
);

function captureEditorState() {
  const doc = extractEditorRichDoc();
  const offs = getEditorSelectionOffsets();
  return {
    field: activeField,
    headerKind: editorHeaderKind,
    value: doc.text,
    richDoc: cloneRichDoc(doc),
    latinSpans: activeField === "legacy_text" ? normalizeLatinSpans(editorLatinSpans, doc.text.length) : [],
    selStart: offs.start,
    selEnd: offs.end
  };
}

function updateUndoButtons() {
  $("undo").disabled = !mainHistory.canUndo();
  $("redo").disabled = !mainHistory.canRedo();
  if ($("editorQatUndo")) $("editorQatUndo").disabled = !editorHistory.canUndo();
  if ($("editorQatRedo")) $("editorQatRedo").disabled = !editorHistory.canRedo();
}

function snapshotSavedRichDocsPair() {
  const legVal = $("legacy_text") ? $("legacy_text").value : "";
  const uniVal = $("unicode_text") ? $("unicode_text").value : "";
  return {
    legacy_text: (savedFieldRichDocs.legacy_text && savedFieldRichDocs.legacy_text.text === legVal && hasRichFormatting(savedFieldRichDocs.legacy_text))
      ? cloneRichDoc(savedFieldRichDocs.legacy_text)
      : null,
    unicode_text: (savedFieldRichDocs.unicode_text && savedFieldRichDocs.unicode_text.text === uniVal && hasRichFormatting(savedFieldRichDocs.unicode_text))
      ? cloneRichDoc(savedFieldRichDocs.unicode_text)
      : null
  };
}

function commitFieldEdit(fieldId, beforeSnap, afterSnap) {
  mainHistory.commitEntry({
    kind: "field",
    field: fieldId,
    before: beforeSnap.value,
    after: afterSnap.value,
    beforeLatinSpans: beforeSnap.latinSpans || null,
    afterLatinSpans: afterSnap.latinSpans || null,
    beforeRichDoc: beforeSnap.richDoc ? cloneRichDoc(beforeSnap.richDoc) : null,
    afterRichDoc: afterSnap.richDoc ? cloneRichDoc(afterSnap.richDoc) : null,
    beforeSelStart: beforeSnap.selStart,
    beforeSelEnd: beforeSnap.selEnd,
    afterSelStart: afterSnap.selStart,
    afterSelEnd: afterSnap.selEnd
  });
  updateUndoButtons();
}

function commitBothEdit(beforeLegacy, beforeUnicode, afterLegacy, afterUnicode, activeId, beforeLatinSpans, afterLatinSpans, beforeRichDocs = null, afterRichDocs = null) {
  const el = activeId ? $(activeId) : null;
  mainHistory.commitEntry({
    kind: "both",
    beforeLegacy,
    beforeUnicode,
    afterLegacy,
    afterUnicode,
    beforeLatinSpans: Array.isArray(beforeLatinSpans) ? normalizeLatinSpans(beforeLatinSpans, beforeLegacy.length) : null,
    afterLatinSpans: Array.isArray(afterLatinSpans) ? normalizeLatinSpans(afterLatinSpans, afterLegacy.length) : null,
    beforeRichDocs: beforeRichDocs
      ? {
        legacy_text: beforeRichDocs.legacy_text ? cloneRichDoc(beforeRichDocs.legacy_text) : null,
        unicode_text: beforeRichDocs.unicode_text ? cloneRichDoc(beforeRichDocs.unicode_text) : null
      }
      : null,
    afterRichDocs: afterRichDocs
      ? {
        legacy_text: afterRichDocs.legacy_text ? cloneRichDoc(afterRichDocs.legacy_text) : null,
        unicode_text: afterRichDocs.unicode_text ? cloneRichDoc(afterRichDocs.unicode_text) : null
      }
      : snapshotSavedRichDocsPair(),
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
  scheduleEditorAutoSave();
}

function shouldRestoreFocusOnUndo(isEditor, fromKeyboard = false) {
  if (fromKeyboard) return true;
  if (!isTouchDevice() && window.innerWidth >= 900) return true;
  // On touch/mobile, Undo/Redo button taps NEVER pop open a closed keyboard
  const vh = Math.round(window.visualViewport ? window.visualViewport.height : window.innerHeight);
  if (!isVirtualKeyboardOpen(vh)) return false;
  if (isEditor) {
    return isEditorFocused();
  }
  const active = document.activeElement;
  return Boolean(active && (active.id === "legacy_text" || active.id === "unicode_text"));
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
      const savedBothRich = isUndo ? entry.beforeRichDocs : entry.afterRichDocs;
      savedFieldRichDocs = {
        legacy_text: (savedBothRich && savedBothRich.legacy_text && savedBothRich.legacy_text.text === nextLegacy)
          ? cloneRichDoc(savedBothRich.legacy_text)
          : null,
        unicode_text: (savedBothRich && savedBothRich.unicode_text && savedBothRich.unicode_text.text === nextUnicode)
          ? cloneRichDoc(savedBothRich.unicode_text)
          : null
      };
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
      if (shouldFocus && focusId && $(focusId) && !paneHasStructuredDoc(focusId)) {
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
        const savedRich = isUndo ? entry.beforeRichDoc : entry.afterRichDoc;
        savedFieldRichDocs[fieldId] = (savedRich && savedRich.text === nextVal) ? cloneRichDoc(savedRich) : null;
        if (fieldId === "legacy_text") {
          const savedSpans = isUndo ? entry.beforeLatinSpans : entry.afterLatinSpans;
          legacyLatinSpans = Array.isArray(savedSpans)
            ? normalizeLatinSpans(savedSpans, nextVal.length)
            : shiftLatinSpansForEdit(legacyLatinSpans, prevVal, nextVal, null, null);
        }
        if (shouldFocus && !paneHasStructuredDoc(fieldId)) {
          try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); }
          if (typeof s === "number" && typeof e === "number") {
            const maxLen = nextVal.length;
            el.setSelectionRange(Math.min(s, maxLen), Math.min(e, maxLen));
          }
        }
      }
      // Keep opposite pane / QuickView synced when Auto: On; leave converted text untouched when Auto: Off
      if (autoConvertEnabled) {
        convertMainPaneWithRichPreservation(fieldId);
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

function getEditorScroller() {
  return $("editorStage") || $("fullEditor");
}

let editorCaretScrollRaf = null;
let editorCaretTimers = [];

function getEditorCaretViewportRect() {
  const ed = $("fullEditor");
  if (!ed) return null;
  const sel = window.getSelection ? window.getSelection() : null;
  if (!sel || sel.rangeCount === 0) return null;
  const rawRange = sel.getRangeAt(0);
  if (!ed.contains(rawRange.startContainer) || !ed.contains(rawRange.endContainer)) return null;

  const r = rawRange.cloneRange();
  r.collapse(false);

  // 1. Direct collapsed caret rect (works on most non-empty text positions)
  const rects = r.getClientRects ? r.getClientRects() : null;
  if (rects && rects.length > 0 && rects[0].height > 0) {
    return { top: rects[0].top, bottom: rects[0].bottom, height: rects[0].height };
  }

  // 2. Fallback for text node where collapsed getClientRects() returns empty
  const node = r.startContainer;
  const off = r.startOffset;
  if (node && node.nodeType === 3) {
    const len = node.nodeValue ? node.nodeValue.length : 0;
    if (len > 0) {
      try {
        const probe = document.createRange();
        const s = off > 0 ? off - 1 : 0;
        const e = Math.min(len, s + 1);
        probe.setStart(node, s);
        probe.setEnd(node, e);
        const pRects = probe.getClientRects();
        const pr = (pRects && pRects.length > 0) ? pRects[pRects.length - 1] : probe.getBoundingClientRect();
        if (pr && pr.height > 0) {
          return { top: pr.top, bottom: pr.bottom, height: pr.height };
        }
      } catch (e) {}
    }
  }

  // 3. Fallback for empty line (<div class="ed-p"><br></div>) or element caret
  let targetEl = null;
  if (node && node.nodeType === 1) {
    if (node === ed && ed.childNodes.length > 0) {
      targetEl = ed.childNodes[Math.min(off, ed.childNodes.length - 1)];
    } else if (node.childNodes && off < node.childNodes.length && node.childNodes[off].nodeType === 1) {
      targetEl = node.childNodes[off];
    } else {
      targetEl = node;
    }
  } else if (node && node.parentElement) {
    targetEl = node.parentElement;
  }
  while (targetEl && targetEl !== ed && !(targetEl.classList && targetEl.classList.contains("ed-p"))) {
    const box = targetEl.getBoundingClientRect();
    if (box && box.height > 0 && box.height < 120) {
      return { top: box.top, bottom: box.bottom, height: box.height };
    }
    targetEl = targetEl.parentElement;
  }
  if (targetEl && targetEl !== ed && targetEl.getBoundingClientRect) {
    const box = targetEl.getBoundingClientRect();
    if (box && box.height > 0) {
      return { top: box.top, bottom: box.bottom, height: box.height };
    }
  }
  return null;
}

function ensureEditorCaretVisible(options = {}) {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  if (!isEditorFocused()) return;
  const scroller = getEditorScroller();
  if (!scroller) return;

  const caret = getEditorCaretViewportRect();
  if (!caret) return;

  const scRect = scroller.getBoundingClientRect();
  if (scRect.height <= 40) return;

  const rulerEl = editorShowRuler ? $("editorRulerH") : null;
  const rulerH = (rulerEl && rulerEl.offsetHeight) ? rulerEl.offsetHeight : 0;
  const topSafe = scRect.top + rulerH + 14;
  const bottomPad = 42;
  const bottomSafe = scRect.bottom - bottomPad;

  if (caret.top >= topSafe && caret.bottom <= bottomSafe) return;

  const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
  if (maxScroll <= 0) return;

  const caretYInScroll = (caret.top - scRect.top) + scroller.scrollTop;
  const caretH = Math.max(18, Math.min(80, caret.height));
  const usableH = Math.max(40, scroller.clientHeight - rulerH);
  let targetTop;

  if (options.center || (caret.bottom - bottomSafe) > usableH * 0.45) {
    // Keyboard popped up or caret jumped far below -> position comfortably in upper-middle safe area
    targetTop = caretYInScroll - rulerH - Math.max(16, (usableH - caretH) * 0.42);
  } else if (caret.bottom > bottomSafe) {
    targetTop = caretYInScroll + caretH - scroller.clientHeight + bottomPad + 6;
  } else {
    targetTop = caretYInScroll - rulerH - 18;
  }

  const clamped = Math.max(0, Math.min(maxScroll, Math.round(targetTop)));
  if (Math.abs(clamped - scroller.scrollTop) >= 2) {
    animateElementScroll(scroller, clamped, { instant: Boolean(options.instant), follow: false });
  }
}

function scheduleEditorCaretVisible(options = {}) {
  for (let i = 0; i < editorCaretTimers.length; i++) {
    clearTimeout(editorCaretTimers[i]);
  }
  editorCaretTimers = [];

  if (typeof requestAnimationFrame === "function") {
    if (editorCaretScrollRaf !== null) cancelAnimationFrame(editorCaretScrollRaf);
    editorCaretScrollRaf = requestAnimationFrame(() => {
      editorCaretScrollRaf = null;
      ensureEditorCaretVisible(options);
    });
  } else {
    ensureEditorCaretVisible(options);
  }

  if (options.delayed) {
    const delayedCenter = Boolean(options.center);
    // Re-check as mobile virtual keyboard finishes sliding up (iOS Safari / Android Chrome)
    editorCaretTimers.push(setTimeout(() => ensureEditorCaretVisible({ center: delayedCenter }), 140));
    editorCaretTimers.push(setTimeout(() => ensureEditorCaretVisible({ center: delayedCenter }), 320));
  }
}

let editorRulerState = { paperW: 0, totalH: 0, ptScale: 1, rulerSize: 22, marginsKey: "", pagesLayoutSig: "" };
let editorPageResizeObserver = null;
let editorRulerRaf = null;

function positionRibbonDropdown(tabEl, panelEl) {
  const bar = $("editorFormatBar");
  if (!bar || !tabEl || !panelEl || panelEl.hidden) return;
  const barRect = bar.getBoundingClientRect();
  const tabRect = tabEl.getBoundingClientRect();
  const panelW = panelEl.offsetWidth || (panelEl.classList.contains("ribbon-dropdown-wide") ? 272 : 236);
  const rawLeft = tabRect.left - barRect.left;
  const maxLeft = Math.max(8, barRect.width - panelW - 8);
  const clampedLeft = Math.max(8, Math.min(maxLeft, Math.round(rawLeft)));
  panelEl.style.setProperty("--menu-left", clampedLeft + "px");
}

function setRibbonTab(tabName) {
  const tabMap = {
    file:      { tab: $("ribbonTabFile"),      panel: $("ribbonPanelFile") },
    home:      { tab: $("ribbonTabHome"),      panel: $("ribbonPanelHome") },
    insert:    { tab: $("ribbonTabInsert"),    panel: $("ribbonPanelInsert") },
    table:     { tab: $("ribbonTabTable"),     panel: $("ribbonPanelTable") },
    layout:    { tab: $("ribbonTabLayout"),    panel: $("ribbonPanelLayout") },
    view:      { tab: $("ribbonTabView"),      panel: $("ribbonPanelView") },
    templates: { tab: $("ribbonTabTemplates"), panel: $("ribbonPanelTemplates") }
  };
  const next = (tabName && tabMap[tabName]) ? tabName : null;
  if (next) {
    const curSel = getEffectiveFormatSelection();
    if (curSel.end > curSel.start) {
      pendingFormatSel = { start: curSel.start, end: curSel.end, ts: Date.now() };
      dismissNativeSelectionForMenu();
      if (isTouchDevice()) {
        renderEditorGhostSelection(curSel.start, curSel.end);
      }
    }
  } else {
    if (pendingFormatSel.ts > 0) {
      pendingFormatSel.ts = Date.now();
    }
    clearEditorGhostSelection();
  }
  activeRibbonTab = next;
  Object.keys(tabMap).forEach(key => {
    const entry = tabMap[key];
    const isActive = key === next;
    if (entry.tab) {
      entry.tab.classList.toggle("active", isActive);
      entry.tab.setAttribute("aria-expanded", String(isActive));
    }
    if (entry.panel) {
      entry.panel.hidden = !isActive;
    }
  });
  if (next) {
    const activeEntry = tabMap[next];
    if (next === "file") {
      syncEditorAutoSaveUI();
    }
    if (next === "home" || next === "table") {
      syncFormatToolbarState();
    }
    if (next === "insert") {
      renderPagesMenuPanel();
    }
    if (next === "layout" || next === "view") {
      syncMarginControlsUI();
      syncActiveRulerMarkers();
    }
    if (next === "templates") {
      renderCustomTemplatesMenu();
    }
    if (activeEntry && activeEntry.tab && activeEntry.panel) {
      positionRibbonDropdown(activeEntry.tab, activeEntry.panel);
    }
  }
}

function closeRibbonDropdown() {
  if (activeRibbonTab !== null) {
    setRibbonTab(null);
  }
}

function setEditorRulerVisible(show, save = true) {
  editorShowRuler = Boolean(show);
  const frame = $("editorRulerFrame");
  const btn = $("fmtRulerToggle");
  if (frame) frame.classList.toggle("rulers-hidden", !editorShowRuler);
  if (btn) {
    btn.classList.toggle("active", editorShowRuler);
    btn.setAttribute("aria-pressed", String(editorShowRuler));
  }
  if (save) {
    try { localStorage.setItem(RULER_PREF_KEY, editorShowRuler ? "1" : "0"); } catch (e) {}
  }
  if ($("editorOverlay") && $("editorOverlay").classList.contains("open")) {
    applyEditorFontSize(null, false);
  }
}

function setEditorViewMode(mode, save = true) {
  const next = mode === "mobile" ? "mobile" : "print";
  editorViewMode = next;
  const isMobile = next === "mobile";
  const stage = $("editorStage");
  if (stage) stage.classList.toggle("mobile-view", isMobile);
  const vmMob = $("viewModeMobile");
  const vmPrt = $("viewModePrint");
  if (vmMob) {
    vmMob.classList.toggle("active", isMobile);
    vmMob.setAttribute("aria-pressed", String(isMobile));
  }
  if (vmPrt) {
    vmPrt.classList.toggle("active", !isMobile);
    vmPrt.setAttribute("aria-pressed", String(!isMobile));
  }
  if (save) {
    try { localStorage.setItem(EDITOR_VIEW_MODE_KEY, next); } catch (e) {}
  }
  if ($("editorOverlay") && $("editorOverlay").classList.contains("open")) {
    applyEditorFontSize(null, false);
    if (!isMobile) renderEditorRulers(true);
  }
}

function syncMarginControlsUI() {
  const m = normalizeDocMargins(editorMargins);
  const setVal = (id, pt) => {
    const el = $(id);
    if (el && document.activeElement !== el) {
      el.value = ptToCmDisplay(pt);
    }
  };
  setVal("marginInputLeft", m.left);
  setVal("marginInputRight", m.right);
  setVal("marginInputTop", m.top);
  setVal("marginInputBottom", m.bottom);

  let matchedPreset = null;
  const keys = Object.keys(MARGIN_PRESETS_PT);
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    const p = MARGIN_PRESETS_PT[k];
    if (
      Math.abs(m.top - p.top) < 1.5 &&
      Math.abs(m.right - p.right) < 1.5 &&
      Math.abs(m.bottom - p.bottom) < 1.5 &&
      Math.abs(m.left - p.left) < 1.5
    ) {
      matchedPreset = k;
      break;
    }
  }
  document.querySelectorAll("[data-margin-preset]").forEach(btn => {
    const on = btn.dataset.marginPreset === matchedPreset;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", String(on));
  });

  const badge = $("ribbonMarginBadge");
  if (badge) {
    const allEqual = Math.abs(m.top - m.left) < 1 && Math.abs(m.right - m.left) < 1 && Math.abs(m.bottom - m.left) < 1;
    badge.textContent = allEqual
      ? `A4 · ${ptToCmDisplay(m.left)} cm`
      : `A4 · ${ptToCmDisplay(m.left)}/${ptToCmDisplay(m.right)} cm`;
  }
}

function applyEditorMargins(nextMargins, commitHistory = true) {
  const norm = normalizeDocMargins(nextMargins);
  const prevKey = serializeMarginsKey(editorMargins);
  const nextKey = serializeMarginsKey(norm);
  if (prevKey === nextKey) {
    syncMarginControlsUI();
    return;
  }
  if (commitHistory) {
    editorHistory.flush(() => captureEditorState());
  }
  editorMargins = norm;
  applyEditorFontSize(null, false);
  syncMarginControlsUI();
  if (commitHistory) {
    commitEditorSnapshot();
  }
}

function getElementTopInPaper(el) {
  const paper = $("editorPaper");
  if (!el || !paper) return 0;
  const pRect = paper.getBoundingClientRect();
  const eRect = el.getBoundingClientRect();
  return Math.max(0, eRect.top - pRect.top);
}

function getEditorPageBoxes() {
  const paper = $("editorPaper");
  const ed = $("fullEditor");
  if (!paper || !ed) return [];
  const pRect = paper.getBoundingClientRect();
  const pageEls = Array.from(ed.querySelectorAll(":scope > .ed-page"));
  if (!pageEls.length) {
    const paperW = parseFloat(paper.style.getPropertyValue("--a4-paper-w")) || paper.clientWidth || A4_WIDTH_96DPI_PX;
    const fallbackH = Math.max(Math.round(A4_HEIGHT_PT * (paperW / A4_WIDTH_PT)), paper.offsetHeight || 0);
    return [{ idx: 0, pageNum: 1, el: ed, top: 0, height: fallbackH, rulerTop: null, rulerHeight: 0, rulerEl: null }];
  }
  return pageEls.map((el, idx) => {
    const r = el.getBoundingClientRect();
    const top = Math.max(0, r.top - pRect.top);
    const height = Math.max(40, r.height);
    const prev = el.previousElementSibling;
    const pbRuler = (prev && prev.classList && prev.classList.contains("ed-pagebreak"))
      ? prev.querySelector(".ed-pb-ruler")
      : null;
    let rulerTop = null;
    let rulerHeight = 0;
    if (pbRuler) {
      const rr = pbRuler.getBoundingClientRect();
      if (rr.height > 0) {
        rulerTop = Math.max(0, rr.top - pRect.top);
        rulerHeight = rr.height;
      }
    }
    return { idx, pageNum: idx + 1, el, top, height, rulerTop, rulerHeight, rulerEl: pbRuler };
  });
}

function findActiveParagraphElement(selStart) {
  const entries = collectEditorBlockEntries();
  let best = null;
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    if (e.kind !== "p") continue;
    if (selStart >= e.start && selStart <= e.end) return e.el;
    if (e.start <= selStart) best = e.el;
  }
  return best || ($("fullEditor") ? $("fullEditor").querySelector(".ed-p") : null);
}

function renderEditorRulers(force = false) {
  const rulerHSvg = $("editorRulerHSvg");
  const rulerVSvg = $("editorRulerVSvg");
  const rulerV = $("editorRulerV");
  const paper = $("editorPaper");
  const frame = $("editorRulerFrame");
  if (!rulerHSvg || !rulerVSvg || !rulerV || !paper || !frame) return;
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  if (!editorShowRuler || editorViewMode === "mobile") return;

  const m = normalizeDocMargins(editorMargins);
  const mKey = serializeMarginsKey(m);
  const paperW = parseFloat(paper.style.getPropertyValue("--a4-paper-w")) || paper.clientWidth || A4_WIDTH_96DPI_PX;
  const ptScale = paperW / A4_WIDTH_PT;
  const pageH = Math.round(A4_HEIGHT_PT * ptScale);
  const pageBoxes = getEditorPageBoxes();
  const lastBox = pageBoxes.length ? pageBoxes[pageBoxes.length - 1] : null;
  const totalH = Math.max(pageH, paper.offsetHeight || pageH, lastBox ? Math.ceil(lastBox.top + lastBox.height) : pageH);
  const rulerSize = window.innerWidth <= 580 ? 22 : 24;
  const pagesLayoutSig = pageBoxes
    .map(b => `${b.pageNum}:${Math.round(b.top)}:${Math.round(b.height)}:${b.rulerTop !== null ? Math.round(b.rulerTop) : -1}`)
    .join("|");

  if (
    !force &&
    Math.abs(editorRulerState.paperW - paperW) < 0.5 &&
    Math.abs(editorRulerState.totalH - totalH) < 2 &&
    editorRulerState.rulerSize === rulerSize &&
    editorRulerState.marginsKey === mKey &&
    editorRulerState.pagesLayoutSig === pagesLayoutSig
  ) {
    return;
  }
  editorRulerState = { paperW, totalH, ptScale, rulerSize, marginsKey: mKey, pagesLayoutSig };

  const pxPerCm = paperW / A4_WIDTH_CM;
  const leftPx = m.left * ptScale;
  const rightPx = m.right * ptScale;
  const topPx = m.top * ptScale;
  const bottomPx = m.bottom * ptScale;
  const rightEdgeX = paperW - rightPx;
  const labelStep = pxPerCm < 20 ? 2 : 1;
  const showQuarter = pxPerCm >= 28;
  const fontSz = rulerSize <= 20 ? 7.5 : 8.5;

  // Build reusable Horizontal Ruler SVG (0..21 cm across A4 width) for Page 1 AND every subsequent page
  const hParts = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${paperW}" height="${rulerSize}" viewBox="0 0 ${paperW} ${rulerSize}">`,
    `<rect x="0" y="0" width="${leftPx.toFixed(2)}" height="${rulerSize}" fill="var(--ruler-margin-bg)"/>`,
    `<rect x="${rightEdgeX.toFixed(2)}" y="0" width="${rightPx.toFixed(2)}" height="${rulerSize}" fill="var(--ruler-margin-bg)"/>`,
    `<line x1="${leftPx.toFixed(2)}" y1="0" x2="${leftPx.toFixed(2)}" y2="${rulerSize}" stroke="var(--ruler-accent)" stroke-width="1.2"/>`,
    `<line x1="${rightEdgeX.toFixed(2)}" y1="0" x2="${rightEdgeX.toFixed(2)}" y2="${rulerSize}" stroke="var(--ruler-accent)" stroke-width="1.2"/>`
  ];
  for (let cm = 1; cm < 21; cm++) {
    const x = (cm * pxPerCm).toFixed(2);
    hParts.push(`<line x1="${x}" y1="${rulerSize - 6}" x2="${x}" y2="${rulerSize}" stroke="var(--ruler-tick)" stroke-width="0.85" opacity="0.75"/>`);
    if (cm % labelStep === 0 && Math.abs(cm * pxPerCm - leftPx) > 13 && Math.abs(cm * pxPerCm - rightEdgeX) > 13) {
      hParts.push(`<text x="${x}" y="${rulerSize - 9}" text-anchor="middle" fill="var(--ruler-tick)" font-size="${fontSz}" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-weight="600">${cm}</text>`);
    }
  }
  for (let cm = 0; cm < 21; cm++) {
    const hx = ((cm + 0.5) * pxPerCm).toFixed(2);
    hParts.push(`<line x1="${hx}" y1="${rulerSize - 4}" x2="${hx}" y2="${rulerSize}" stroke="var(--ruler-tick)" stroke-width="0.7" opacity="0.5"/>`);
    if (showQuarter) {
      const q1 = ((cm + 0.25) * pxPerCm).toFixed(2);
      const q3 = ((cm + 0.75) * pxPerCm).toFixed(2);
      hParts.push(`<line x1="${q1}" y1="${rulerSize - 2.5}" x2="${q1}" y2="${rulerSize}" stroke="var(--ruler-tick)" stroke-width="0.6" opacity="0.35"/>`);
      hParts.push(`<line x1="${q3}" y1="${rulerSize - 2.5}" x2="${q3}" y2="${rulerSize}" stroke="var(--ruler-tick)" stroke-width="0.6" opacity="0.35"/>`);
    }
  }
  hParts.push("</svg>");
  const hSvgMarkup = hParts.join("");
  rulerHSvg.innerHTML = hSvgMarkup;

  // Position Page 1 interactive horizontal margin handles
  const hLeft = $("rulerHandleLeft");
  const hRight = $("rulerHandleRight");
  if (hLeft) {
    hLeft.style.left = leftPx.toFixed(2) + "px";
    hLeft.setAttribute("aria-valuenow", ptToCmDisplay(m.left));
  }
  if (hRight) {
    hRight.style.left = rightEdgeX.toFixed(2) + "px";
    hRight.setAttribute("aria-valuenow", ptToCmDisplay(m.right));
  }

  // Sync per-page horizontal rulers & handles on Page 2, Page 3, ...
  for (let i = 1; i < pageBoxes.length; i++) {
    const rEl = pageBoxes[i].rulerEl;
    if (!rEl) continue;
    const svgWrap = rEl.querySelector(".ed-pb-ruler-svg");
    if (svgWrap) svgWrap.innerHTML = hSvgMarkup;
    const pLeft = rEl.querySelector('[data-margin-side="left"]');
    const pRight = rEl.querySelector('[data-margin-side="right"]');
    if (pLeft) {
      pLeft.style.left = leftPx.toFixed(2) + "px";
      pLeft.setAttribute("aria-valuenow", ptToCmDisplay(m.left));
      bindMarginRulerHandle(pLeft);
    }
    if (pRight) {
      pRight.style.left = rightEdgeX.toFixed(2) + "px";
      pRight.setAttribute("aria-valuenow", ptToCmDisplay(m.right));
      bindMarginRulerHandle(pRight);
    }
  }

  // Separate Vertical Ruler SVG for EACH page (restarts at 0 cm per page with clean gaps between sheets)
  const vLabelStep = pxPerCm < 20 ? 2 : 1;
  const vParts = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${rulerSize}" height="${totalH}" viewBox="0 0 ${rulerSize} ${totalH}">`
  ];

  // Remove old dynamic vertical handles for Page 2+ before re-syncing
  rulerV.querySelectorAll(".ed-page-v-handle").forEach(el => el.remove());

  for (let pi = 0; pi < pageBoxes.length; pi++) {
    const box = pageBoxes[pi];
    const pTop = box.top;
    const pBottom = pTop + box.height;
    const pTopMarginY = pTop + topPx;
    const pBottomMarginY = Math.max(pTopMarginY + 40, pBottom - bottomPx);
    const actualBottomBandH = Math.max(0, pBottom - pBottomMarginY);

    // Corner cap beside Page 2+ horizontal ruler (e.g. "P2", "P3")
    if (pi > 0 && box.rulerTop !== null && box.rulerHeight > 0) {
      const rTop = box.rulerTop;
      const rH = box.rulerHeight;
      const capFont = Math.max(7, fontSz - 0.8);
      vParts.push(
        `<rect x="0" y="${rTop.toFixed(2)}" width="${rulerSize}" height="${rH.toFixed(2)}" fill="var(--ruler-margin-bg)"/>`,
        `<line x1="0" y1="${rTop.toFixed(2)}" x2="${rulerSize}" y2="${rTop.toFixed(2)}" stroke="var(--ruler-border)" stroke-width="1"/>`,
        `<line x1="0" y1="${(rTop + rH).toFixed(2)}" x2="${rulerSize}" y2="${(rTop + rH).toFixed(2)}" stroke="var(--ruler-border)" stroke-width="1"/>`,
        `<line x1="${(rulerSize - 0.5).toFixed(1)}" y1="${rTop.toFixed(2)}" x2="${(rulerSize - 0.5).toFixed(1)}" y2="${(rTop + rH).toFixed(2)}" stroke="var(--ruler-border)" stroke-width="1"/>`,
        `<text x="${(rulerSize / 2).toFixed(1)}" y="${(rTop + rH / 2 + 2.8).toFixed(1)}" text-anchor="middle" fill="var(--ruler-tick)" font-size="${capFont}" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-weight="700">P${box.pageNum}</text>`
      );
    }

    // Separate vertical ruler strip for this page
    vParts.push(
      `<rect x="0" y="${pTop.toFixed(2)}" width="${rulerSize}" height="${box.height.toFixed(2)}" fill="var(--ruler-bg)"/>`,
      `<rect x="0" y="${pTop.toFixed(2)}" width="${rulerSize}" height="${topPx.toFixed(2)}" fill="var(--ruler-margin-bg)"/>`,
      `<line x1="0" y1="${pTopMarginY.toFixed(2)}" x2="${rulerSize}" y2="${pTopMarginY.toFixed(2)}" stroke="var(--ruler-accent)" stroke-width="1.2"/>`,
      `<rect x="0" y="${pBottomMarginY.toFixed(2)}" width="${rulerSize}" height="${actualBottomBandH.toFixed(2)}" fill="var(--ruler-margin-bg)"/>`,
      `<line x1="0" y1="${pBottomMarginY.toFixed(2)}" x2="${rulerSize}" y2="${pBottomMarginY.toFixed(2)}" stroke="var(--ruler-accent)" stroke-width="1.2"/>`,
      `<line x1="${(rulerSize - 0.5).toFixed(1)}" y1="${pTop.toFixed(2)}" x2="${(rulerSize - 0.5).toFixed(1)}" y2="${pBottom.toFixed(2)}" stroke="var(--ruler-border)" stroke-width="1"/>`,
      `<line x1="0" y1="${(pBottom - 0.5).toFixed(2)}" x2="${rulerSize}" y2="${(pBottom - 0.5).toFixed(2)}" stroke="var(--ruler-border)" stroke-width="1"/>`
    );

    // Page-local 0..29.7 cm ticks & numbers
    const pageCmCount = Math.floor(box.height / pxPerCm);
    for (let cm = 1; cm <= pageCmCount; cm++) {
      const y = pTop + cm * pxPerCm;
      if (y >= pBottom - 2) break;
      const ys = y.toFixed(2);
      vParts.push(`<line x1="${rulerSize - 6}" y1="${ys}" x2="${rulerSize}" y2="${ys}" stroke="var(--ruler-tick)" stroke-width="0.85" opacity="0.75"/>`);
      if (cm % vLabelStep === 0 && Math.abs(y - pTopMarginY) > 13 && Math.abs(y - pBottomMarginY) > 13) {
        vParts.push(`<text x="${(rulerSize - 7).toFixed(1)}" y="${(y + 2.5).toFixed(1)}" text-anchor="end" fill="var(--ruler-tick)" font-size="${fontSz}" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-weight="600">${cm}</text>`);
      }
    }
    for (let cm = 0; cm <= pageCmCount; cm++) {
      const hy = pTop + (cm + 0.5) * pxPerCm;
      if (hy >= pBottom - 2) break;
      vParts.push(`<line x1="${rulerSize - 4}" y1="${hy.toFixed(2)}" x2="${rulerSize}" y2="${hy.toFixed(2)}" stroke="var(--ruler-tick)" stroke-width="0.7" opacity="0.5"/>`);
    }

    // Position top & bottom interactive handles for this page
    if (pi === 0) {
      const hTop = $("rulerHandleTop");
      const hBottom = $("rulerHandleBottom");
      if (hTop) {
        hTop.style.top = pTopMarginY.toFixed(2) + "px";
        hTop.dataset.pageIdx = "0";
        hTop.setAttribute("aria-valuenow", ptToCmDisplay(m.top));
      }
      if (hBottom) {
        hBottom.style.top = pBottomMarginY.toFixed(2) + "px";
        hBottom.dataset.pageIdx = "0";
        hBottom.setAttribute("aria-valuenow", ptToCmDisplay(m.bottom));
      }
    } else {
      const mkVHandle = (side, yPx, ariaLabel, titleText) => {
        const h = document.createElement("div");
        h.className = `ruler-handle ruler-handle-v ruler-handle-margin ruler-handle-${side} ed-page-v-handle`;
        h.dataset.marginSide = side;
        h.dataset.pageIdx = String(pi);
        h.style.top = yPx.toFixed(2) + "px";
        h.setAttribute("role", "slider");
        h.setAttribute("tabindex", "0");
        h.setAttribute("aria-label", ariaLabel);
        h.setAttribute("aria-valuemin", "0.5");
        h.setAttribute("aria-valuemax", "7.0");
        h.setAttribute("aria-valuenow", ptToCmDisplay(m[side]));
        h.title = titleText;
        const barEl = document.createElement("span");
        barEl.className = "ruler-margin-bar";
        barEl.setAttribute("aria-hidden", "true");
        h.appendChild(barEl);
        bindMarginRulerHandle(h);
        return h;
      };
      rulerV.appendChild(mkVHandle("top", pTopMarginY, `Page ${box.pageNum} top margin`, "Drag to adjust top page margin"));
      rulerV.appendChild(mkVHandle("bottom", pBottomMarginY, `Page ${box.pageNum} bottom margin`, "Drag to adjust bottom page margin"));
    }
  }

  vParts.push("</svg>");
  rulerVSvg.innerHTML = vParts.join("");
  syncActiveRulerMarkers();
}

function getSelectedParagraphIndices(doc, sel) {
  const paraRanges = getParagraphRanges(doc.text);
  const indices = [];
  for (let p = 0; p < paraRanges.length; p++) {
    const pr = paraRanges[p];
    const intersects = (sel.end === sel.start)
      ? (sel.start >= pr.start && sel.start <= pr.end)
      : (pr.end >= sel.start && pr.start <= sel.end && !(pr.end === sel.start && pr.end < doc.text.length) && !(pr.start === sel.end));
    if (intersects) indices.push(p);
  }
  return indices.length ? indices : [0];
}

function syncActiveRulerMarkers() {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  const paper = $("editorPaper");
  const ed = $("fullEditor");
  if (!paper || !ed) return;

  const m = normalizeDocMargins(editorMargins);
  const paperW = parseFloat(paper.style.getPropertyValue("--a4-paper-w")) || paper.clientWidth || A4_WIDTH_96DPI_PX;
  const ptScale = paperW / A4_WIDTH_PT;
  const leftPx = m.left * ptScale;
  const rightPx = m.right * ptScale;
  const topPx = m.top * ptScale;
  const rightEdgeX = paperW - rightPx;

  const doc = extractEditorRichDoc();
  const sel = getEffectiveFormatSelection();
  const pIndices = getSelectedParagraphIndices(doc, sel);
  const firstP = pIndices[0] || 0;
  const blk = normalizeBlockMeta(doc.blocks[firstP]);

  const firstX = Math.max(leftPx, Math.min(rightEdgeX - 8, leftPx + (blk.indentLeft + blk.firstIndent) * ptScale));
  const leftX = Math.max(leftPx, Math.min(rightEdgeX - 8, leftPx + blk.indentLeft * ptScale));
  const rightX = Math.max(leftX + 16, Math.min(rightEdgeX, rightEdgeX - blk.indentRight * ptScale));

  const hFirst = $("rulerIndentFirst");
  const hLeft = $("rulerIndentLeft");
  const hRight = $("rulerIndentRight");
  const hParaY = $("rulerParaY");

  if (hFirst) {
    hFirst.style.left = firstX.toFixed(2) + "px";
    hFirst.setAttribute("aria-valuenow", ptToCmDisplay(blk.indentLeft + blk.firstIndent));
  }
  if (hLeft) {
    hLeft.style.left = leftX.toFixed(2) + "px";
    hLeft.setAttribute("aria-valuenow", ptToCmDisplay(blk.indentLeft));
  }
  if (hRight) {
    hRight.style.left = rightX.toFixed(2) + "px";
    hRight.setAttribute("aria-valuenow", ptToCmDisplay(blk.indentRight));
  }

  // Position vertical active-line marker directly beside the active paragraph's top edge on its page
  let paraTopPx = topPx;
  const activeDiv = findActiveParagraphElement(sel.start);
  if (activeDiv) {
    paraTopPx = getElementTopInPaper(activeDiv);
  }
  if (hParaY) {
    hParaY.style.top = Math.max(8, paraTopPx).toFixed(2) + "px";
    hParaY.setAttribute("aria-valuenow", ptToCmDisplay(blk.spaceBefore));
  }

  // Sync Layout ribbon Active Position X / Y inputs & Reset button
  const xInp = $("paraIndentLeftInput");
  const yInp = $("paraSpaceBeforeInput");
  const rstBtn = $("paraResetPosBtn");
  if (xInp && document.activeElement !== xInp) {
    xInp.value = ptToCmDisplay(blk.indentLeft);
  }
  if (yInp && document.activeElement !== yInp) {
    yInp.value = ptToCmDisplay(blk.spaceBefore);
  }
  if (rstBtn) {
    const anyOffset = pIndices.some(idx => {
      const b = normalizeBlockMeta(doc.blocks[idx]);
      return b.indentLeft > 0.4 || Math.abs(b.firstIndent) > 0.4 || b.indentRight > 0.4 || b.spaceBefore > 0.4;
    });
    rstBtn.disabled = !anyOffset;
  }
}

function applyParagraphPositionMutation(mutator, commitHistory = true, explicitSel = null) {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return false;
  const ed = $("fullEditor");
  if (!ed) return false;
  const sel = explicitSel || getEffectiveFormatSelection();
  const doc = extractEditorRichDoc();
  const beforeKey = serializeRichDocKey(doc);
  let nextDoc = doc;

  if (docHasStructuredItems(doc)) {
    const items = docToItems(doc);
    const map = computeItemsOffsetMap(items);
    const touchedParaItems = [];
    for (let ii = 0; ii < map.pRanges.length; ii++) {
      const pr = map.pRanges[ii];
      if (pr.type !== "p") continue;
      const intersects = (sel.end === sel.start)
        ? (sel.start >= pr.start && sel.start <= pr.end)
        : (pr.end >= sel.start && pr.start <= sel.end && !(pr.end === sel.start && pr.end < doc.text.length) && !(pr.start === sel.end));
      if (intersects) touchedParaItems.push(pr.item);
    }
    if (!touchedParaItems.length) return false;
    const proxyDoc = { blocks: touchedParaItems };
    const proxyIdxs = touchedParaItems.map((_, idx) => idx);
    mutator(proxyDoc, proxyIdxs);
    for (let i = 0; i < touchedParaItems.length; i++) {
      Object.assign(touchedParaItems[i], normalizeBlockMeta(touchedParaItems[i]));
    }
    nextDoc = itemsToDoc(items, doc.margins);
  } else {
    const pIndices = getSelectedParagraphIndices(doc, sel);
    mutator(doc, pIndices);
    for (let i = 0; i < pIndices.length; i++) {
      doc.blocks[pIndices[i]] = normalizeBlockMeta(doc.blocks[pIndices[i]]);
    }
  }

  if (serializeRichDocKey(nextDoc) === beforeKey) return false;

  if (commitHistory) {
    editorHistory.flush(() => captureEditorState());
  }
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;
  isProgrammaticEdit = true;
  try {
    renderEditorRichDoc(nextDoc);
    if (scroller) scroller.scrollTop = savedScroll;
    if (commitHistory) {
      setEditorSelectionOffsets(sel.start, sel.end);
    }
    syncKnownEditorState();
    editorCount();
  } finally {
    isProgrammaticEdit = false;
  }
  syncActiveRulerMarkers();
  if (commitHistory) {
    commitEditorSnapshot();
  }
  return true;
}

function scheduleEditorRulerSync(force = false) {
  if (typeof requestAnimationFrame !== "function") {
    renderEditorRulers(force);
    return;
  }
  if (editorRulerRaf !== null) cancelAnimationFrame(editorRulerRaf);
  editorRulerRaf = requestAnimationFrame(() => {
    editorRulerRaf = null;
    renderEditorRulers(force);
  });
}

function bindMarginRulerHandle(handle) {
  if (!handle || handle.dataset.marginBound === "1") return;
  handle.dataset.marginBound = "1";
  const side = handle.dataset.marginSide;
  const isHoriz = side === "left" || side === "right";
  const sideLabels = { left: "Left", right: "Right", top: "Top", bottom: "Bottom" };
  let dragState = null;

  const showFeedback = (posPx, cmStr, tipTopPx = 6) => {
    const paper = $("editorPaper");
    const guide = $("editorMarginGuide");
    const tip = $("editorRulerTooltip");
    if (!paper) return;
    const paperW = paper.clientWidth || A4_WIDTH_96DPI_PX;
    if (guide) {
      guide.hidden = false;
      guide.className = isHoriz ? "editor-margin-guide vertical" : "editor-margin-guide horizontal";
      if (isHoriz) {
        guide.style.left = posPx.toFixed(1) + "px";
        guide.style.top = "0";
      } else {
        guide.style.top = posPx.toFixed(1) + "px";
        guide.style.left = "0";
      }
    }
    if (tip) {
      tip.hidden = false;
      tip.textContent = `${sideLabels[side]}: ${cmStr} cm`;
      if (isHoriz) {
        const clampedX = Math.max(8, Math.min(paperW - 96, posPx - 40));
        tip.style.left = clampedX.toFixed(1) + "px";
        tip.style.top = Math.max(6, tipTopPx).toFixed(1) + "px";
      } else {
        tip.style.left = "10px";
        tip.style.top = Math.max(6, posPx - 26).toFixed(1) + "px";
      }
    }
  };

  const hideFeedback = () => {
    const guide = $("editorMarginGuide");
    const tip = $("editorRulerTooltip");
    if (guide) guide.hidden = true;
    if (tip) tip.hidden = true;
    handle.classList.remove("dragging");
  };

  handle.addEventListener("pointerdown", e => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const paper = $("editorPaper");
    if (!paper) return;
    e.preventDefault();
    e.stopPropagation();
    try { handle.setPointerCapture(e.pointerId); } catch (err) {}
    const rect = paper.getBoundingClientRect();
    const paperW = rect.width || A4_WIDTH_96DPI_PX;
    const ptScale = paperW / A4_WIDTH_PT;
    const pageH = A4_HEIGHT_PT * ptScale;
    const pageIdx = Math.max(0, parseInt(handle.dataset.pageIdx || "0", 10) || 0);
    const boxes = getEditorPageBoxes();
    const box = boxes[pageIdx] || boxes[0] || { top: 0, height: pageH };
    editorHistory.flush(() => captureEditorState());
    dragState = {
      pointerId: e.pointerId,
      rect,
      paperW,
      ptScale,
      pageH,
      pageTop: box.top,
      pageBoxH: Math.max(pageH, box.height),
      startKey: serializeMarginsKey(editorMargins)
    };
    handle.classList.add("dragging");
    const m = normalizeDocMargins(editorMargins);
    const initPos = side === "left"
      ? m.left * ptScale
      : (side === "right"
        ? paperW - m.right * ptScale
        : (side === "top" ? box.top + m.top * ptScale : box.top + dragState.pageBoxH - m.bottom * ptScale));
    showFeedback(initPos, ptToCmDisplay(m[side]), box.top + 6);
  });

  handle.addEventListener("pointermove", e => {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    e.preventDefault();
    const { rect, paperW, ptScale, pageTop, pageBoxH } = dragState;
    const m = { ...normalizeDocMargins(editorMargins) };
    let rawPt;
    if (side === "left") {
      rawPt = (e.clientX - rect.left) / ptScale;
      const maxLeft = Math.min(MARGIN_MAX_PT, A4_WIDTH_PT - MARGIN_MIN_CONTENT_W_PT - m.right);
      rawPt = Math.max(MARGIN_MIN_PT, Math.min(maxLeft, rawPt));
    } else if (side === "right") {
      rawPt = (rect.right - e.clientX) / ptScale;
      const maxRight = Math.min(MARGIN_MAX_PT, A4_WIDTH_PT - MARGIN_MIN_CONTENT_W_PT - m.left);
      rawPt = Math.max(MARGIN_MIN_PT, Math.min(maxRight, rawPt));
    } else if (side === "top") {
      rawPt = (e.clientY - (rect.top + pageTop)) / ptScale;
      const maxTop = Math.min(MARGIN_MAX_PT, A4_HEIGHT_PT - MARGIN_MIN_CONTENT_H_PT - m.bottom);
      rawPt = Math.max(MARGIN_MIN_PT, Math.min(maxTop, rawPt));
    } else {
      rawPt = (rect.top + pageTop + pageBoxH - e.clientY) / ptScale;
      const maxBottom = Math.min(MARGIN_MAX_PT, A4_HEIGHT_PT - MARGIN_MIN_CONTENT_H_PT - m.top);
      rawPt = Math.max(MARGIN_MIN_PT, Math.min(maxBottom, rawPt));
    }

    // Snap cleanly to 0.1 cm increments (2.835 pt)
    const snappedCm = Math.round((rawPt / PT_PER_CM) * 10) / 10;
    const snappedPt = Math.round(snappedCm * PT_PER_CM * 10) / 10;
    m[side] = snappedPt;
    editorMargins = normalizeDocMargins(m);
    applyEditorFontSize(null, false);
    renderEditorRulers(true);
    syncMarginControlsUI();

    const livePos = side === "left"
      ? editorMargins.left * ptScale
      : (side === "right"
        ? paperW - editorMargins.right * ptScale
        : (side === "top" ? pageTop + editorMargins.top * ptScale : pageTop + pageBoxH - editorMargins.bottom * ptScale));
    showFeedback(livePos, ptToCmDisplay(editorMargins[side]), pageTop + 6);
  });

  const finishDrag = e => {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    const startKey = dragState.startKey;
    dragState = null;
    try { handle.releasePointerCapture(e.pointerId); } catch (err) {}
    hideFeedback();
    if (serializeMarginsKey(editorMargins) !== startKey) {
      commitEditorSnapshot();
    }
  };
  handle.addEventListener("pointerup", finishDrag);
  handle.addEventListener("pointercancel", finishDrag);

  // Keyboard accessibility (Arrow keys adjust margin by 0.1 cm)
  handle.addEventListener("keydown", e => {
    let deltaCm = 0;
    if (isHoriz && e.key === "ArrowRight") deltaCm = side === "left" ? 0.1 : -0.1;
    else if (isHoriz && e.key === "ArrowLeft") deltaCm = side === "left" ? -0.1 : 0.1;
    else if (!isHoriz && e.key === "ArrowDown") deltaCm = side === "top" ? 0.1 : -0.1;
    else if (!isHoriz && e.key === "ArrowUp") deltaCm = side === "top" ? -0.1 : 0.1;
    else return;
    e.preventDefault();
    const next = { ...normalizeDocMargins(editorMargins) };
    next[side] = Math.round((next[side] + deltaCm * PT_PER_CM) * 10) / 10;
    applyEditorMargins(next, true);
  });
}

function setupEditableRulerHandles() {
  const handles = document.querySelectorAll("#editorRulerFrame .ruler-handle[data-margin-side]");
  const guide = $("editorMarginGuide");
  const tip = $("editorRulerTooltip");
  handles.forEach(handle => bindMarginRulerHandle(handle));

  if (typeof ResizeObserver === "function" && $("fullEditor") && !editorPageResizeObserver) {
    editorPageResizeObserver = new ResizeObserver(() => {
      if ($("editorOverlay") && $("editorOverlay").classList.contains("open")) {
        scheduleEditorRulerSync(false);
        if (isEditorFindOpen() && editorFindMatches.length > 0) {
          renderEditorFindHighlights();
        }
      }
    });
    editorPageResizeObserver.observe($("fullEditor"));
  }

  // Active Paragraph Position Handles (MS Word First-Line, Left Horizontal, Right Indent, and Vertical Y)
  const indentHandles = document.querySelectorAll("#editorRulerFrame .ruler-handle[data-indent-kind]");
  const kindLabels = {
    first: "First Line",
    left: "Left Pos",
    right: "Right Edge",
    vertical: "Vertical Y"
  };

  indentHandles.forEach(handle => {
    const kind = handle.dataset.indentKind;
    const isVert = kind === "vertical";
    let drag = null;

    const showPosFeedback = (posPx, cmStr) => {
      const paper = $("editorPaper");
      if (!paper) return;
      const paperW = paper.clientWidth || A4_WIDTH_96DPI_PX;
      if (guide) {
        guide.hidden = false;
        guide.className = isVert
          ? "editor-margin-guide active-pos horizontal"
          : "editor-margin-guide active-pos vertical";
        if (isVert) {
          guide.style.top = posPx.toFixed(1) + "px";
          guide.style.left = "0";
        } else {
          guide.style.left = posPx.toFixed(1) + "px";
          guide.style.top = "0";
        }
      }
      if (tip) {
        tip.hidden = false;
        tip.textContent = `${kindLabels[kind]}: ${isVert ? "+" : ""}${cmStr} cm`;
        if (isVert) {
          tip.style.left = "10px";
          tip.style.top = Math.max(6, posPx - 26).toFixed(1) + "px";
        } else {
          const clampedX = Math.max(8, Math.min(paperW - 110, posPx - 48));
          tip.style.left = clampedX.toFixed(1) + "px";
          tip.style.top = "6px";
        }
      }
    };

    const hidePosFeedback = () => {
      if (guide) guide.hidden = true;
      if (tip) tip.hidden = true;
      handle.classList.remove("dragging");
    };

    handle.addEventListener("pointerdown", e => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const paper = $("editorPaper");
      const ed = $("fullEditor");
      if (!paper || !ed) return;
      e.preventDefault();
      e.stopPropagation();
      try { handle.setPointerCapture(e.pointerId); } catch (err) {}

      const sel = getEffectiveFormatSelection();
      const doc = extractEditorRichDoc();
      const pIndices = getSelectedParagraphIndices(doc, sel);
      const firstP = pIndices[0] || 0;
      const startBlk = normalizeBlockMeta(doc.blocks[firstP]);
      const rect = paper.getBoundingClientRect();
      const paperW = rect.width || A4_WIDTH_96DPI_PX;
      const ptScale = paperW / A4_WIDTH_PT;
      const m = normalizeDocMargins(editorMargins);
      const contentW = Math.max(120, A4_WIDTH_PT - m.left - m.right);
      const activeEl = findActiveParagraphElement(sel.start);
      const startDivTopPx = activeEl ? getElementTopInPaper(activeEl) : (m.top * ptScale);

      editorHistory.flush(() => captureEditorState());
      drag = {
        pointerId: e.pointerId,
        sel,
        pIndices,
        firstP,
        startBlk,
        startClientY: e.clientY,
        startDivTopPx,
        rect,
        paperW,
        ptScale,
        margins: m,
        contentW,
        startKey: serializeRichDocKey(doc)
      };
      handle.classList.add("dragging");

      if (isVert) {
        showPosFeedback(startDivTopPx, ptToCmDisplay(startBlk.spaceBefore));
      } else {
        const initX = kind === "first"
          ? (m.left + startBlk.indentLeft + startBlk.firstIndent) * ptScale
          : (kind === "left"
            ? (m.left + startBlk.indentLeft) * ptScale
            : paperW - (m.right + startBlk.indentRight) * ptScale);
        const initPt = kind === "first"
          ? (startBlk.indentLeft + startBlk.firstIndent)
          : (kind === "left" ? startBlk.indentLeft : startBlk.indentRight);
        showPosFeedback(initX, ptToCmDisplay(initPt));
      }
    });

    handle.addEventListener("pointermove", e => {
      if (!drag || e.pointerId !== drag.pointerId) return;
      e.preventDefault();
      const { sel, pIndices, firstP, startBlk, rect, paperW, ptScale, margins: m, contentW } = drag;

      let guidePx = 0;
      let valPt = 0;

      if (isVert) {
        const deltaPt = (e.clientY - drag.startClientY) / ptScale;
        const rawSb = Math.max(0, Math.min(620, startBlk.spaceBefore + deltaPt));
        const snappedCm = Math.round((rawSb / PT_PER_CM) * 10) / 10;
        const snappedPt = Math.round(snappedCm * PT_PER_CM * 10) / 10;
        valPt = snappedPt;
        applyParagraphPositionMutation((doc, idxs) => {
          doc.blocks[idxs[0]].spaceBefore = snappedPt;
        }, false, sel);
        const curActiveEl = findActiveParagraphElement(sel.start);
        guidePx = curActiveEl ? getElementTopInPaper(curActiveEl) : (drag.startDivTopPx + (snappedPt - startBlk.spaceBefore) * ptScale);
      } else if (kind === "left") {
        const rawPt = (e.clientX - rect.left) / ptScale - m.left;
        const maxLeft = Math.max(0, contentW - startBlk.indentRight - 56);
        const clamped = Math.max(0, Math.min(maxLeft, rawPt));
        const snappedCm = Math.round((clamped / PT_PER_CM) * 10) / 10;
        const snappedPt = Math.round(snappedCm * PT_PER_CM * 10) / 10;
        valPt = snappedPt;
        applyParagraphPositionMutation((doc, idxs) => {
          for (let i = 0; i < idxs.length; i++) {
            const b = doc.blocks[idxs[i]];
            b.indentLeft = snappedPt;
            if (b.indentLeft + b.firstIndent < 0) b.firstIndent = -b.indentLeft;
          }
        }, false, sel);
        guidePx = (m.left + snappedPt) * ptScale;
      } else if (kind === "first") {
        const rawAbsPt = (e.clientX - rect.left) / ptScale - m.left;
        const maxFirstAbs = Math.max(0, contentW - startBlk.indentRight - 36);
        const clampedAbs = Math.max(0, Math.min(maxFirstAbs, rawAbsPt));
        const snappedCm = Math.round((clampedAbs / PT_PER_CM) * 10) / 10;
        const snappedAbsPt = Math.round(snappedCm * PT_PER_CM * 10) / 10;
        const newFirst = Math.round((snappedAbsPt - startBlk.indentLeft) * 10) / 10;
        valPt = snappedAbsPt;
        applyParagraphPositionMutation((doc, idxs) => {
          for (let i = 0; i < idxs.length; i++) {
            doc.blocks[idxs[i]].firstIndent = newFirst;
          }
        }, false, sel);
        guidePx = (m.left + snappedAbsPt) * ptScale;
      } else if (kind === "right") {
        const rawPt = (rect.right - e.clientX) / ptScale - m.right;
        const maxRight = Math.max(0, contentW - startBlk.indentLeft - 56);
        const clamped = Math.max(0, Math.min(maxRight, rawPt));
        const snappedCm = Math.round((clamped / PT_PER_CM) * 10) / 10;
        const snappedPt = Math.round(snappedCm * PT_PER_CM * 10) / 10;
        valPt = snappedPt;
        applyParagraphPositionMutation((doc, idxs) => {
          for (let i = 0; i < idxs.length; i++) {
            doc.blocks[idxs[i]].indentRight = snappedPt;
          }
        }, false, sel);
        guidePx = paperW - (m.right + snappedPt) * ptScale;
      }

      showPosFeedback(guidePx, ptToCmDisplay(valPt));
    });

    const finishPosDrag = e => {
      if (!drag || e.pointerId !== drag.pointerId) return;
      const { startKey, sel } = drag;
      drag = null;
      try { handle.releasePointerCapture(e.pointerId); } catch (err) {}
      hidePosFeedback();
      const ed = $("fullEditor");
      if (ed && safeFocusElement(ed)) {
        setEditorSelectionOffsets(sel.start, sel.end);
      }
      if (serializeRichDocKey(extractEditorRichDoc()) !== startKey) {
        commitEditorSnapshot();
      }
      syncActiveRulerMarkers();
    };
    handle.addEventListener("pointerup", finishPosDrag);
    handle.addEventListener("pointercancel", finishPosDrag);

    // Keyboard accessibility (Arrow keys adjust active paragraph position by 0.1 cm)
    handle.addEventListener("keydown", e => {
      let deltaCm = 0;
      if (!isVert && e.key === "ArrowRight") deltaCm = kind === "right" ? -0.1 : 0.1;
      else if (!isVert && e.key === "ArrowLeft") deltaCm = kind === "right" ? 0.1 : -0.1;
      else if (isVert && e.key === "ArrowDown") deltaCm = 0.1;
      else if (isVert && e.key === "ArrowUp") deltaCm = -0.1;
      else return;
      e.preventDefault();
      const dPt = Math.round(deltaCm * PT_PER_CM * 10) / 10;
      applyParagraphPositionMutation((doc, idxs) => {
        if (isVert) {
          doc.blocks[idxs[0]].spaceBefore = Math.max(0, Math.min(620, Math.round((doc.blocks[idxs[0]].spaceBefore + dPt) * 10) / 10));
        } else {
          for (let i = 0; i < idxs.length; i++) {
            const b = doc.blocks[idxs[i]];
            if (kind === "left") b.indentLeft = Math.max(0, Math.round((b.indentLeft + dPt) * 10) / 10);
            else if (kind === "first") b.firstIndent = Math.round((b.firstIndent + dPt) * 10) / 10;
            else if (kind === "right") b.indentRight = Math.max(0, Math.round((b.indentRight + dPt) * 10) / 10);
          }
        }
      }, true);
    });
  });
}

function applyEditorFontSize(sizeKey, save = true) {
  let nextKey = sizeKey;
  if (nextKey && LEGACY_EDITOR_SIZE_MAP[nextKey]) {
    nextKey = LEGACY_EDITOR_SIZE_MAP[nextKey];
  }
  if (nextKey && EDITOR_FONT_SIZES[nextKey]) {
    currentEditorSize = nextKey;
    if (save) {
      try { localStorage.setItem(EDITOR_SIZE_KEY, currentEditorSize); } catch (e) {}
    }
  }
  const preset = EDITOR_FONT_SIZES[currentEditorSize] || EDITOR_FONT_SIZES.Fit;
  const isLegacy = activeField === "legacy_text";
  const stage = $("editorStage");
  const frame = $("editorRulerFrame");
  const paper = $("editorPaper");
  const fullEditor = $("fullEditor");

  const rulerSize = editorShowRuler ? (window.innerWidth <= 580 ? 22 : 24) : 0;
  const stagePadRight = window.innerWidth >= 900 ? 20 : 6;
  const stageW = (stage && stage.clientWidth > 0) ? stage.clientWidth : window.innerWidth;
  const availW = Math.max(240, stageW - rulerSize - stagePadRight);

  let paperW;
  if (preset.factor == null) {
    // Fit: show full A4 page + left ruler cleanly inside viewport with zero horizontal scroll
    paperW = window.innerWidth >= 900 ? Math.min(availW, 900) : availW;
  } else {
    paperW = Math.round(A4_WIDTH_96DPI_PX * preset.factor);
  }

  const isMobileView = editorViewMode === "mobile";
  const m = normalizeDocMargins(editorMargins);
  const ptScale = isMobileView ? (16 / DEFAULT_DOC_SIZE_PT) : (paperW / A4_WIDTH_PT);
  const paperH = Math.round(A4_HEIGHT_PT * (paperW / A4_WIDTH_PT));
  const padLeft = isMobileView ? "16px" : ((m.left * ptScale).toFixed(2) + "px");
  const padRight = isMobileView ? "16px" : ((m.right * ptScale).toFixed(2) + "px");
  const padTop = isMobileView ? "14px" : ((m.top * ptScale).toFixed(2) + "px");
  const padBottom = isMobileView ? "64px" : ((m.bottom * ptScale).toFixed(2) + "px");
  const contentH = (Math.max(80, A4_HEIGHT_PT - m.top - m.bottom) * (paperW / A4_WIDTH_PT)).toFixed(2) + "px";

  if (frame) {
    frame.style.setProperty("--a4-paper-w", paperW + "px");
    frame.style.setProperty("--a4-paper-h", paperH + "px");
  }
  if (paper) {
    paper.style.setProperty("--a4-paper-w", paperW + "px");
    paper.style.setProperty("--a4-paper-h", paperH + "px");
    paper.style.setProperty("--a4-pad-left", padLeft);
    paper.style.setProperty("--a4-pad-right", padRight);
    paper.style.setProperty("--a4-pad-top", padTop);
    paper.style.setProperty("--a4-pad-bottom", padBottom);
  }
  if (fullEditor) {
    fullEditor.style.setProperty("--a4-paper-h", paperH + "px");
    fullEditor.style.setProperty("--a4-pad-left", padLeft);
    fullEditor.style.setProperty("--a4-pad-right", padRight);
    fullEditor.style.setProperty("--a4-pad-top", padTop);
    fullEditor.style.setProperty("--a4-pad-bottom", padBottom);
    fullEditor.style.setProperty("--a4-content-h", contentH);
    const devMetrics = calibrateEditorDevlysMetrics(false, ptScale * DEFAULT_DOC_SIZE_PT);
    fullEditor.style.setProperty("--ed-pt-scale", ptScale.toFixed(5) + "px");
    fullEditor.style.setProperty("--ed-font-optical", isLegacy ? String(devMetrics.optical) : "1");
    fullEditor.style.lineHeight = isLegacy ? String(devMetrics.lineHeight) : String(UNICODE_EDITOR_LINE_HEIGHT);
    fullEditor.style.wordSpacing = isLegacy ? `${devMetrics.wordSpacingEm}em` : "";
  }

  document.querySelectorAll("[data-size]").forEach(btn =>
    btn.classList.toggle("active", btn.dataset.size === currentEditorSize)
  );
  syncMarginControlsUI();
  scheduleEditorRulerSync(true);
  scheduleTableHandlesSync();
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
    fullEditor.dataset.placeholder = isLegacy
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
  const val = getEditorText();
  const offs = getEditorSelectionOffsets();
  lastKnownEditorState = {
    value: val,
    selStart: offs.start,
    selEnd: offs.end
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
  const curDoc = extractEditorRichDoc();
  const curVal = curDoc.text;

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
      const upgradedDoc = upgradeMixedDevlysDocToUnicode(curDoc, editorLatinSpans);
      const convPrefix = convertDevlysSegmentsToUnicode(diff.prefix, prefixSpans);
      const nextCaret = Math.min(upgradedDoc.text.length, convPrefix.length + inserted.length);
      const scroller = getEditorScroller();
      const savedScroll = scroller ? scroller.scrollTop : 0;

      isProgrammaticEdit = true;
      try {
        editorLatinSpans = [];
        applyEditorFieldUI("unicode_text", nextKind);
        renderEditorRichDoc(upgradedDoc, false, []);
        if (scroller) scroller.scrollTop = savedScroll;
        setEditorSelectionOffsets(nextCaret, nextCaret);
      } finally {
        isProgrammaticEdit = false;
      }
      editorCount();
      flash("Converted existing DevLys to Unicode");
      return true;
    }

    editorLatinSpans = [];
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
      // Keep existing Unicode document clean by converting only DevLys chunks to Unicode (preserving ALL tables!)
      if (detectPastedScript(inserted) === "legacy" && typeof devlysToUnicode === "function") {
        const scroller = getEditorScroller();
        const savedScroll = scroller ? scroller.scrollTop : 0;
        isProgrammaticEdit = true;
        try {
          if (docHasStructuredItems(curDoc)) {
            const upgradedDoc = upgradeMixedDevlysDocToUnicode(curDoc, []);
            renderEditorRichDoc(upgradedDoc, false, []);
            if (scroller) scroller.scrollTop = savedScroll;
            const nextCaret = Math.min(upgradedDoc.text.length, diff.prefix.length + devlysToUnicode(inserted).length);
            setEditorSelectionOffsets(nextCaret, nextCaret);
          } else {
            const convInserted = devlysToUnicode(inserted);
            const start = diff.prefix.length;
            const end = start + inserted.length;
            replaceEditorRange(start, end, convInserted, "end");
            if (scroller) scroller.scrollTop = savedScroll;
          }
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
  const curVal = getEditorText();
  const hasDeva = HAS_DEVANAGARI_RE.test(curVal);
  if (!preComposeEditorState && !hasDeva) return false;
  const baseSnap = preComposeEditorState || { ...lastKnownEditorState };
  preComposeEditorState = null;
  let changed = false;
  if (editorLatinSpans.length && baseSnap.value !== curVal) {
    editorLatinSpans = shiftLatinSpansForEdit(
      editorLatinSpans,
      baseSnap.value,
      curVal,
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
  return changed || baseSnap.value !== getEditorText();
}

function syncEditorScriptOnOpen() {
  if (!activeField || !$("editorOverlay").classList.contains("open")) return false;
  const doc = extractEditorRichDoc();
  const val = doc.text;
  if (!val.trim()) return false;

  if (activeField === "legacy_text" && HAS_DEVANAGARI_RE.test(val)) {
    if (detectPastedScript(val) !== "unicode" && typeof devlysToUnicode === "function") {
      isProgrammaticEdit = true;
      try {
        const upgradedDoc = upgradeMixedDevlysDocToUnicode(doc, editorLatinSpans);
        editorLatinSpans = [];
        applyEditorFieldUI("unicode_text", "detected");
        renderEditorRichDoc(upgradedDoc, false, []);
      } finally {
        isProgrammaticEdit = false;
      }
    } else {
      editorLatinSpans = [];
      applyEditorFieldUI("unicode_text", "detected");
    }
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
  editorTypingFormat = null;
  activeTableCellRef = null;
  editingTableCellRef = null;
  selectedTableRange = null;
  tableDragAnchor = null;
  isProgrammaticEdit = true;
  try {
    const fullEditor = $("fullEditor");
    const scroller = getEditorScroller();
    const savedScroll = scroller ? scroller.scrollTop : 0;
    editorLatinSpans = snap.field === "legacy_text" ? normalizeLatinSpans(snap.latinSpans, snap.value.length) : [];
    applyEditorFieldUI(snap.field, snap.headerKind || "editor");
    const doc = snap.richDoc ? normalizeRichDoc(snap.richDoc, snap.value) : createPlainRichDoc(snap.value);
    editorMargins = normalizeDocMargins(doc.margins);
    applyEditorFontSize(null, false);
    renderEditorRichDoc(doc, snap.field === "legacy_text", editorLatinSpans);
    if (scroller) scroller.scrollTop = savedScroll;
    if (shouldFocus) {
      try { fullEditor.focus({ preventScroll: true }); } catch (err) { fullEditor.focus(); }
      if (typeof snap.selStart === "number" && typeof snap.selEnd === "number") {
        setEditorSelectionOffsets(snap.selStart, snap.selEnd);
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
  scheduleEditorAutoSave();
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
    safeFocusElement(rightEl);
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
  if (!sourceId) return;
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

function convertMainPaneWithRichPreservation(sourceId) {
  const targetId = otherPaneId(sourceId);
  const srcVal = $(sourceId).value;
  const cachedSrc = savedFieldRichDocs[sourceId];
  if (cachedSrc && cachedSrc.text === srcVal && hasRichFormatting(cachedSrc)) {
    const srcSpans = sourceId === "legacy_text" ? normalizeLatinSpans(legacyLatinSpans, srcVal.length) : [];
    const conv = convertRichDocScript(cachedSrc, sourceId, srcSpans);
    $(targetId).value = conv.doc.text;
    savedFieldRichDocs[targetId] = hasRichFormatting(conv.doc) ? conv.doc : null;
    if (targetId === "legacy_text") {
      legacyLatinSpans = normalizeLatinSpans(conv.latinSpans, conv.doc.text.length);
    }
    return;
  }
  savedFieldRichDocs[targetId] = null;
  if (sourceId === "legacy_text") {
    runDevlysToUnicodePane();
  } else {
    runUnicodeToDevlysPane();
  }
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
    convertMainPaneWithRichPreservation(sourceId);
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
  if (!sourceEl.value.trim() && !paneHasStructuredDoc(sourceId)) {
    flash("Nothing to convert");
    return;
  }
  cancelPendingConversions();
  mainHistory.flush();
  convertMainPaneWithRichPreservation(sourceId);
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
      await navigator.share({ title: "राज्यकार्य हिंदी", text: clean });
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

function saveRecentDraft(legacyVal, unicodeVal, latinSpansVal, richDocsVal, entryId = null) {
  const legacy = (legacyVal !== undefined ? legacyVal : $("legacy_text").value) || "";
  const unicode = (unicodeVal !== undefined ? unicodeVal : $("unicode_text").value) || "";
  let richDocs = null;
  const srcRich = richDocsVal !== undefined ? richDocsVal : (legacyVal === undefined ? savedFieldRichDocs : null);
  if (srcRich && typeof srcRich === "object") {
    const legR = (srcRich.legacy_text && srcRich.legacy_text.text === legacy && hasRichFormatting(srcRich.legacy_text))
      ? cloneRichDoc(srcRich.legacy_text) : null;
    const uniR = (srcRich.unicode_text && srcRich.unicode_text.text === unicode && hasRichFormatting(srcRich.unicode_text))
      ? cloneRichDoc(srcRich.unicode_text) : null;
    if (legR || uniR) richDocs = { legacy_text: legR, unicode_text: uniR };
  }
  const hasStruct = Boolean(richDocs && ((richDocs.legacy_text && docHasStructuredItems(richDocs.legacy_text)) || (richDocs.unicode_text && docHasStructuredItems(richDocs.unicode_text))));
  if (!legacy.trim() && !unicode.trim() && !hasStruct) return;
  const rawSpans = latinSpansVal !== undefined
    ? latinSpansVal
    : (legacyVal === undefined ? legacyLatinSpans : []);
  const latinSpans = normalizeLatinSpans(rawSpans, legacy.length);
  try {
    const entry = { legacy, unicode, latinSpans, ts: Date.now() };
    if (entryId) entry.autoId = entryId;
    if (richDocs) entry.richDocs = richDocs;
    let list = loadRecentDrafts().filter(item => {
      if (entryId && item.autoId && item.autoId === entryId) return false;
      return !(item.legacy === legacy && item.unicode === unicode);
    });
    list.unshift(entry);
    if (list.length > MAX_RECENT) list = list.slice(0, MAX_RECENT);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(list));
    } catch (quotaErr) {
      delete entry.richDocs;
      localStorage.setItem(RECENT_KEY, JSON.stringify(list));
    }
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
  if (!fullEditor || !getEditorText().trim()) {
    flash("Nothing to save");
    return;
  }
  flushPendingEditorCompositionUpgrade();
  let val = getEditorText();
  let mixedUpgraded = false;
  if (activeField === "legacy_text" && HAS_DEVANAGARI_RE.test(val) && detectPastedScript(val) !== "unicode") {
    val = convertDevlysSegmentsToUnicode(val, editorLatinSpans);
    mixedUpgraded = true;
  }
  const detected = mixedUpgraded ? "unicode" : detectPastedScript(val);
  const resolvedField = detected === "unicode"
    ? "unicode_text"
    : (detected === "legacy" ? "legacy_text" : activeField);

  const curDoc = extractEditorRichDoc();
  if (resolvedField === "legacy_text") {
    const spans = normalizeLatinSpans(editorLatinSpans, val.length);
    const legDoc = (curDoc.text === val && hasRichFormatting(curDoc)) ? cloneRichDoc(curDoc) : null;
    if (legDoc) {
      const conv = convertRichDocScript(legDoc, "legacy_text", spans);
      saveRecentDraft(val, conv.doc.text, spans, { legacy_text: legDoc, unicode_text: conv.doc });
    } else {
      const pairedUnicode = convertDevlysToUnicodeWithSpans(val, spans);
      saveRecentDraft(val, pairedUnicode, spans);
    }
  } else {
    const uniDoc = (curDoc.text === val && hasRichFormatting(curDoc)) ? cloneRichDoc(curDoc) : null;
    if (uniDoc) {
      const conv = convertRichDocScript(uniDoc, "unicode_text", []);
      saveRecentDraft(conv.doc.text, val, conv.latinSpans, { legacy_text: conv.doc, unicode_text: uniDoc });
    } else {
      const res = convertUnicodeToDevlysWithSpans(val);
      saveRecentDraft(res.text, val, res.spans);
    }
  }

  flash("Saved to Recent drafts", {
    actionLabel: "Open",
    onAction: () => {
      hideToast();
      openRecentModal();
    },
    duration: 3600
  });
  const btn = $("editorQuickSaveRecent");
  if (btn) {
    btn.classList.add("copied");
    const lbl = btn.querySelector("span");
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
    const previewTxt = (hasUnicode ? item.unicode : item.legacy).trim();
    preview.textContent = previewTxt || "[Formatted Table Draft]";

    const meta = document.createElement("div");
    meta.className = "recent-meta";

    const leftMeta = document.createElement("span");
    leftMeta.className = "recent-meta-left";

    const itemHasTbl = Boolean(item.richDocs && (
      (item.richDocs.legacy_text && docHasTables(item.richDocs.legacy_text)) ||
      (item.richDocs.unicode_text && docHasTables(item.richDocs.unicode_text))
    ));
    const badge = document.createElement("span");
    badge.className = "recent-badge";
    const baseLbl = (hasUnicode && hasLegacy) ? "Both" : (hasUnicode ? "Unicode" : "DevLys");
    badge.textContent = itemHasTbl ? `${baseLbl} · Table` : baseLbl;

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
      const beforeRichDocs = snapshotSavedRichDocsPair();
      const afterLegacy = item.legacy || "";
      const afterUnicode = item.unicode || "";
      isProgrammaticEdit = true;
      try {
        $("legacy_text").value = afterLegacy;
        $("unicode_text").value = afterUnicode;
        legacyLatinSpans = normalizeLatinSpans(item.latinSpans, afterLegacy.length);
        savedFieldRichDocs = { legacy_text: null, unicode_text: null };
        if (item.richDocs && typeof item.richDocs === "object") {
          if (item.richDocs.legacy_text && item.richDocs.legacy_text.text === afterLegacy) {
            savedFieldRichDocs.legacy_text = normalizeRichDoc(item.richDocs.legacy_text, afterLegacy);
          }
          if (item.richDocs.unicode_text && item.richDocs.unicode_text.text === afterUnicode) {
            savedFieldRichDocs.unicode_text = normalizeRichDoc(item.richDocs.unicode_text, afterUnicode);
          }
        }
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
      commitBothEdit(beforeLegacy, beforeUnicode, afterLegacy, afterUnicode, lastMasterPane, beforeLatinSpans, legacyLatinSpans, beforeRichDocs, snapshotSavedRichDocsPair());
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
  if (restoreFocus && lastFocusedBeforeRecent) {
    safeFocusElement(lastFocusedBeforeRecent);
  }
  lastFocusedBeforeRecent = null;
}

function setAboutTab(tabName) {
  const tabs = document.querySelectorAll("#aboutOverlay .about-tab");
  const panels = {
    overview: $("aboutPanelOverview"),
    privacy: $("aboutPanelPrivacy"),
    license: $("aboutPanelLicense")
  };
  const activeKey = panels[tabName] ? tabName : "overview";
  tabs.forEach(btn => {
    const isActive = btn.dataset.aboutTab === activeKey;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
    btn.tabIndex = isActive ? 0 : -1;
  });
  Object.keys(panels).forEach(key => {
    if (panels[key]) panels[key].hidden = key !== activeKey;
  });
  if ($("aboutBody")) $("aboutBody").scrollTop = 0;
}

function openAboutModal(initialTab = "overview") {
  const overlay = $("aboutOverlay");
  if (!overlay) return;
  lastFocusedBeforeAbout = document.activeElement;
  setAboutTab(initialTab);
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  syncInertState();
  if ($("aboutClose")) $("aboutClose").focus();
}

function closeAboutModal(restoreFocus = true) {
  const overlay = $("aboutOverlay");
  if (!overlay) return;
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  syncInertState();
  if (restoreFocus && lastFocusedBeforeAbout) {
    safeFocusElement(lastFocusedBeforeAbout);
  }
  lastFocusedBeforeAbout = null;
}

function buildDefaultSaveBaseName() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `RajyaKaryaHindi-${y}-${m}-${day}`;
}

// =========================================================================
// Offline Word (.docx) OOXML Exporter & Importer (Zero External Libraries)
// =========================================================================
const DOCX_MIME = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

const CRC32_TABLE = (() => {
  const tbl = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    tbl[i] = c >>> 0;
  }
  return tbl;
})();

function crc32Bytes(bytes) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function escapeXmlText(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "");
}

function buildZipUint8Array(entries) {
  const enc = new TextEncoder();
  const prepared = entries.map(e => {
    const nameBytes = enc.encode(e.name);
    const dataBytes = (e.bytes instanceof Uint8Array) ? e.bytes : enc.encode(String(e.text || ""));
    return { nameBytes, dataBytes, crc: crc32Bytes(dataBytes), offset: 0 };
  });

  let localTotal = 0;
  let cdTotal = 0;
  for (let i = 0; i < prepared.length; i++) {
    const p = prepared[i];
    p.offset = localTotal;
    localTotal += 30 + p.nameBytes.length + p.dataBytes.length;
    cdTotal += 46 + p.nameBytes.length;
  }

  const out = new Uint8Array(localTotal + cdTotal + 22);
  const dv = new DataView(out.buffer);
  let pos = 0;

  for (let i = 0; i < prepared.length; i++) {
    const p = prepared[i];
    dv.setUint32(pos, 0x04034B50, true);
    dv.setUint16(pos + 4, 20, true);
    dv.setUint16(pos + 6, 0x0800, true);
    dv.setUint16(pos + 8, 0, true);
    dv.setUint16(pos + 10, 0, true);
    dv.setUint16(pos + 12, 0x5421, true);
    dv.setUint32(pos + 14, p.crc, true);
    dv.setUint32(pos + 18, p.dataBytes.length, true);
    dv.setUint32(pos + 22, p.dataBytes.length, true);
    dv.setUint16(pos + 26, p.nameBytes.length, true);
    dv.setUint16(pos + 28, 0, true);
    out.set(p.nameBytes, pos + 30);
    out.set(p.dataBytes, pos + 30 + p.nameBytes.length);
    pos += 30 + p.nameBytes.length + p.dataBytes.length;
  }

  const cdStart = pos;
  for (let i = 0; i < prepared.length; i++) {
    const p = prepared[i];
    dv.setUint32(pos, 0x02014B50, true);
    dv.setUint16(pos + 4, 20, true);
    dv.setUint16(pos + 6, 20, true);
    dv.setUint16(pos + 8, 0x0800, true);
    dv.setUint16(pos + 10, 0, true);
    dv.setUint16(pos + 12, 0, true);
    dv.setUint16(pos + 14, 0x5421, true);
    dv.setUint32(pos + 16, p.crc, true);
    dv.setUint32(pos + 20, p.dataBytes.length, true);
    dv.setUint32(pos + 24, p.dataBytes.length, true);
    dv.setUint16(pos + 28, p.nameBytes.length, true);
    dv.setUint16(pos + 30, 0, true);
    dv.setUint16(pos + 32, 0, true);
    dv.setUint16(pos + 34, 0, true);
    dv.setUint16(pos + 36, 0, true);
    dv.setUint32(pos + 38, 0, true);
    dv.setUint32(pos + 42, p.offset, true);
    out.set(p.nameBytes, pos + 46);
    pos += 46 + p.nameBytes.length;
  }

  dv.setUint32(pos, 0x06054B50, true);
  dv.setUint16(pos + 4, 0, true);
  dv.setUint16(pos + 6, 0, true);
  dv.setUint16(pos + 8, prepared.length, true);
  dv.setUint16(pos + 10, prepared.length, true);
  dv.setUint32(pos + 12, cdTotal, true);
  dv.setUint32(pos + 16, cdStart, true);
  dv.setUint16(pos + 20, 0, true);
  return out;
}

// Pure-JS RFC 1951 raw DEFLATE inflater fallback for older WebViews lacking DecompressionStream
function inflateRawFallback(src) {
  let pos = 0, bitBuf = 0, bitCnt = 0;
  const need = n => {
    while (bitCnt < n) {
      if (pos >= src.length) throw new Error("Unexpected EOF in deflate stream");
      bitBuf |= src[pos++] << bitCnt;
      bitCnt += 8;
    }
  };
  const bits = n => { need(n); const v = bitBuf & ((1 << n) - 1); bitBuf >>>= n; bitCnt -= n; return v; };
  const buildTree = lengths => {
    let maxLen = 0;
    for (let i = 0; i < lengths.length; i++) if (lengths[i] > maxLen) maxLen = lengths[i];
    const blCount = new Uint16Array(maxLen + 1);
    for (let i = 0; i < lengths.length; i++) if (lengths[i]) blCount[lengths[i]]++;
    const nextCode = new Uint16Array(maxLen + 1);
    let code = 0;
    for (let b = 1; b <= maxLen; b++) { code = (code + blCount[b - 1]) << 1; nextCode[b] = code; }
    const map = new Map();
    for (let sym = 0; sym < lengths.length; sym++) {
      const len = lengths[sym];
      if (!len) continue;
      map.set((len << 16) | nextCode[len]++, sym);
    }
    return { map, maxLen };
  };
  const decodeSym = tree => {
    let code = 0;
    for (let len = 1; len <= tree.maxLen; len++) {
      code = (code << 1) | bits(1);
      const sym = tree.map.get((len << 16) | code);
      if (sym !== undefined) return sym;
    }
    throw new Error("Invalid Huffman code");
  };
  const fixedLit = (() => {
    const l = new Uint8Array(288);
    for (let i = 0; i <= 143; i++) l[i] = 8;
    for (let i = 144; i <= 255; i++) l[i] = 9;
    for (let i = 256; i <= 279; i++) l[i] = 7;
    for (let i = 280; i <= 287; i++) l[i] = 8;
    return buildTree(l);
  })();
  const fixedDist = buildTree(new Uint8Array(32).fill(5));
  const lenBase = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258];
  const lenExt  = [0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
  const dstBase = [1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];
  const dstExt  = [0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
  const clOrder = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
  const out = [];
  let final = 0;
  while (!final) {
    final = bits(1);
    const btype = bits(2);
    if (btype === 0) {
      bitBuf = 0; bitCnt = 0;
      const len = src[pos] | (src[pos + 1] << 8);
      pos += 4;
      for (let i = 0; i < len; i++) out.push(src[pos++]);
    } else if (btype === 1 || btype === 2) {
      let litTree = fixedLit, distTree = fixedDist;
      if (btype === 2) {
        const hlit = bits(5) + 257;
        const hdist = bits(5) + 1;
        const hclen = bits(4) + 4;
        const clLens = new Uint8Array(19);
        for (let i = 0; i < hclen; i++) clLens[clOrder[i]] = bits(3);
        const clTree = buildTree(clLens);
        const allLens = new Uint8Array(hlit + hdist);
        let idx = 0;
        while (idx < allLens.length) {
          const sym = decodeSym(clTree);
          if (sym < 16) allLens[idx++] = sym;
          else if (sym === 16) {
            const rep = bits(2) + 3, prev = allLens[idx - 1] || 0;
            for (let k = 0; k < rep; k++) allLens[idx++] = prev;
          } else if (sym === 17) {
            const rep = bits(3) + 3;
            for (let k = 0; k < rep; k++) allLens[idx++] = 0;
          } else {
            const rep = bits(7) + 11;
            for (let k = 0; k < rep; k++) allLens[idx++] = 0;
          }
        }
        litTree = buildTree(allLens.slice(0, hlit));
        distTree = buildTree(allLens.slice(hlit));
      }
      for (;;) {
        const sym = decodeSym(litTree);
        if (sym < 256) out.push(sym);
        else if (sym === 256) break;
        else {
          const li = sym - 257;
          const length = lenBase[li] + (lenExt[li] ? bits(lenExt[li]) : 0);
          const di = decodeSym(distTree);
          const dist = dstBase[di] + (dstExt[di] ? bits(dstExt[di]) : 0);
          const start = out.length - dist;
          for (let k = 0; k < length; k++) out.push(out[start + k]);
        }
      }
    } else {
      throw new Error("Invalid deflate block");
    }
  }
  return new Uint8Array(out);
}

async function decompressRawDeflate(compressedBytes) {
  if (typeof DecompressionStream === "function") {
    try {
      const ds = new DecompressionStream("deflate-raw");
      const stream = new Blob([compressedBytes]).stream().pipeThrough(ds);
      const ab = await new Response(stream).arrayBuffer();
      return new Uint8Array(ab);
    } catch (e) {}
  }
  return inflateRawFallback(compressedBytes);
}

async function unzipDocxEntries(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  const dv = new DataView(arrayBuffer);
  let eocdPos = -1;
  const minPos = Math.max(0, bytes.length - 65558);
  for (let i = bytes.length - 22; i >= minPos; i--) {
    if (dv.getUint32(i, true) === 0x06054B50) {
      eocdPos = i;
      break;
    }
  }
  if (eocdPos === -1) throw new Error("Not a valid DOCX/ZIP file");

  const entryCount = dv.getUint16(eocdPos + 10, true);
  const cdOffset = dv.getUint32(eocdPos + 16, true);
  const dec = new TextDecoder("utf-8");
  const files = new Map();
  let pos = cdOffset;

  for (let i = 0; i < entryCount && pos + 46 <= bytes.length; i++) {
    if (dv.getUint32(pos, true) !== 0x02014B50) break;
    const method = dv.getUint16(pos + 10, true);
    const compSize = dv.getUint32(pos + 20, true);
    const nameLen = dv.getUint16(pos + 28, true);
    const extraLen = dv.getUint16(pos + 30, true);
    const commentLen = dv.getUint16(pos + 32, true);
    const localOffset = dv.getUint32(pos + 42, true);
    const name = dec.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
    pos += 46 + nameLen + extraLen + commentLen;

    if (localOffset + 30 > bytes.length || dv.getUint32(localOffset, true) !== 0x04034B50) continue;
    const lNameLen = dv.getUint16(localOffset + 26, true);
    const lExtraLen = dv.getUint16(localOffset + 28, true);
    const dataStart = localOffset + 30 + lNameLen + lExtraLen;
    const rawSlice = bytes.subarray(dataStart, dataStart + compSize);

    if (name === "word/document.xml" || name === "word/styles.xml") {
      let plain;
      if (method === 0) plain = rawSlice;
      else if (method === 8) plain = await decompressRawDeflate(rawSlice);
      else continue;
      files.set(name, dec.decode(plain));
    }
  }
  return files;
}

function buildDocxRunXml(seg, isLegacy) {
  const fontName = isLegacy
    ? (seg.isLatin ? "Calibri" : "DevLys 010")
    : "Mangal";
  const pt = seg.style.size ?? DEFAULT_DOC_SIZE_PT;
  const effPt = (isLegacy && !seg.isLatin) ? Math.round(pt * devlysOpticalScale * 2) / 2 : pt;
  const halfPts = Math.max(16, Math.min(144, Math.round(effPt * 2)));

  let rPr = `<w:rFonts w:ascii="${fontName}" w:hAnsi="${fontName}" w:cs="${fontName}" w:eastAsia="${fontName}"/>`;
  if (seg.style.bold) rPr += "<w:b/><w:bCs/>";
  if (seg.style.italic) rPr += "<w:i/><w:iCs/>";
  if (seg.style.underline === "single") rPr += '<w:u w:val="single"/>';
  else if (seg.style.underline === "double") rPr += '<w:u w:val="double"/>';
  rPr += `<w:sz w:val="${halfPts}"/><w:szCs w:val="${halfPts}"/>`;

  const parts = String(seg.text || "").split("\t");
  let content = "";
  for (let i = 0; i < parts.length; i++) {
    if (i > 0) content += "<w:tab/>";
    if (parts[i].length > 0) {
      content += `<w:t xml:space="preserve">${escapeXmlText(parts[i])}</w:t>`;
    }
  }
  if (!content) return "";
  return `<w:r><w:rPr>${rPr}</w:rPr>${content}</w:r>`;
}

function buildDocxParagraphXml(text, globalStart, runs, cleanLatin, blk, isLegacy) {
  const jcMap = { left: "left", center: "center", right: "right", justify: "both" };
  const jc = jcMap[blk.align] || "left";
  // Strict ISO/IEC 29500-1 CT_PPr order: pBdr -> spacing -> ind -> jc
  const pPrParts = [];
  if (blk.rule === "single" || blk.rule === "double") {
    pPrParts.push(`<w:pBdr><w:bottom w:val="${blk.rule}" w:sz="6" w:space="2" w:color="000000"/></w:pBdr>`);
  }
  const beforeTwips = blk.spaceBefore ? Math.round(blk.spaceBefore * 20) : 0;
  const lineMult = Math.round((isLegacy ? (UNICODE_EDITOR_LINE_HEIGHT / devlysOpticalScale) : UNICODE_EDITOR_LINE_HEIGHT) * 240);
  pPrParts.push(`<w:spacing w:before="${beforeTwips}" w:after="0" w:line="${lineMult}" w:lineRule="auto"/>`);

  const indAttrs = [];
  if (blk.indentLeft) indAttrs.push(`w:left="${Math.round(blk.indentLeft * 20)}"`);
  if (blk.indentRight) indAttrs.push(`w:right="${Math.round(blk.indentRight * 20)}"`);
  if (blk.firstIndent > 0) indAttrs.push(`w:firstLine="${Math.round(blk.firstIndent * 20)}"`);
  else if (blk.firstIndent < 0) indAttrs.push(`w:hanging="${Math.round(-blk.firstIndent * 20)}"`);
  if (indAttrs.length) pPrParts.push(`<w:ind ${indAttrs.join(" ")}/>`);
  if (jc !== "left") pPrParts.push(`<w:jc w:val="${jc}"/>`);

  const segs = splitParagraphIntoStyledRuns(text, globalStart, runs, cleanLatin);
  let runsXml = "";
  for (let k = 0; k < segs.length; k++) {
    runsXml += buildDocxRunXml(segs[k], isLegacy);
  }
  const pPrXml = pPrParts.length ? `<w:pPr>${pPrParts.join("")}</w:pPr>` : "";
  return `<w:p>${pPrXml}${runsXml}</w:p>`;
}

function buildDocxTableXml(tableItem, cellRanges, startCellIdx, globalRuns, cleanLatin, isLegacy, contentWidthTwips) {
  const g = buildTableGrid(tableItem);
  const effPcts = getEffectiveColWidths(tableItem, g.colCount);
  const safeTotalTwips = Math.max(1800, Math.floor(contentWidthTwips));
  const minColTwips = Math.max(180, Math.min(360, Math.floor(safeTotalTwips / g.colCount)));

  // Normalize column twips so their sum equals safeTotalTwips EXACTLY (never overflowing page margins!)
  const rawTwips = effPcts.map(p => Math.max(minColTwips, (p / 100) * safeTotalTwips));
  const rawSum = rawTwips.reduce((a, b) => a + b, 0) || safeTotalTwips;
  const colTwips = new Array(g.colCount);
  let accTwips = 0;
  for (let c = 0; c < g.colCount; c++) {
    if (c === g.colCount - 1) {
      colTwips[c] = Math.max(minColTwips, safeTotalTwips - accTwips);
    } else {
      const remainingMin = minColTwips * (g.colCount - 1 - c);
      const maxHere = Math.max(minColTwips, safeTotalTwips - accTwips - remainingMin);
      const w = Math.max(minColTwips, Math.min(maxHere, Math.round((rawTwips[c] / rawSum) * safeTotalTwips)));
      colTwips[c] = w;
      accTwips += w;
    }
  }
  const actualTblTwips = colTwips.reduce((a, b) => a + b, 0);
  const minActualCol = Math.min(...colTwips);
  const cellPadX = Math.min(90, Math.max(36, Math.floor(minActualCol * 0.12)));

  let gridColsXml = "";
  for (let c = 0; c < g.colCount; c++) {
    gridColsXml += `<w:gridCol w:w="${colTwips[c]}"/>`;
  }

  const cellOffsetMap = new Map();
  let curCell = startCellIdx;
  for (let ri = 0; ri < tableItem.rows.length; ri++) {
    for (let ci = 0; ci < tableItem.rows[ri].length; ci++) {
      const cMap = cellRanges[curCell++];
      cellOffsetMap.set(`${ri}:${ci}`, cMap ? cMap.start : 0);
    }
  }

  const jcMap = { left: "left", center: "center", right: "right", justify: "both" };
  const vaMap = { top: "top", middle: "center", bottom: "bottom" };

  let rowsXml = "";
  for (let r = 0; r < g.rowCount; r++) {
    let cellsXml = "";
    let c = 0;
    while (c < g.colCount) {
      const en = g.grid[r][c];
      if (!en) {
        const gapW = colTwips[c] || minColTwips;
        cellsXml += `<w:tc><w:tcPr><w:tcW w:w="${gapW}" w:type="dxa"/></w:tcPr><w:p/></w:tc>`;
        c += 1;
        continue;
      }
      const spanCols = Math.max(1, en.c1 - en.c0 + 1);
      let cellW = 0;
      for (let sc = en.c0; sc <= en.c1 && sc < colTwips.length; sc++) cellW += colTwips[sc];
      if (cellW <= 0) cellW = minColTwips * spanCols;
      const isTopRow = en.r0 === r;
      const isMergedVert = en.r1 > en.r0;

      // Strict ISO/IEC 29500-1 CT_TcPr order: tcW -> gridSpan -> vMerge -> noWrap -> vAlign
      const tcPr = [`<w:tcW w:w="${cellW}" w:type="dxa"/>`];
      if (spanCols > 1) tcPr.push(`<w:gridSpan w:val="${spanCols}"/>`);
      if (isMergedVert) tcPr.push(isTopRow ? '<w:vMerge w:val="restart"/>' : "<w:vMerge/>");
      if (en.cell.wrap === false) tcPr.push("<w:noWrap/>");
      tcPr.push(`<w:vAlign w:val="${vaMap[en.cell.valign] || "top"}"/>`);

      let tcBody = "";
      if (isTopRow) {
        const cGlobalStart = cellOffsetMap.get(`${en.rowIdx}:${en.cellIdx}`) || 0;
        const cLines = String(en.cell.text || "").split("\n");
        let locOff = 0;
        const cellBlk = normalizeBlockMeta({ align: en.cell.align });
        for (let li = 0; li < cLines.length; li++) {
          const lt = cLines[li];
          const jc = jcMap[cellBlk.align] || "left";
          const pPr = `<w:pPr><w:spacing w:before="0" w:after="0"/>${jc !== "left" ? `<w:jc w:val="${jc}"/>` : ""}</w:pPr>`;
          let rXml = "";
          if (lt.length > 0) {
            const segs = splitParagraphIntoStyledRuns(lt, cGlobalStart + locOff, globalRuns, cleanLatin);
            for (let k = 0; k < segs.length; k++) rXml += buildDocxRunXml(segs[k], isLegacy);
          }
          tcBody += `<w:p>${pPr}${rXml}</w:p>`;
          locOff += lt.length + 1;
        }
      } else {
        tcBody = "<w:p/>";
      }

      cellsXml += `<w:tc><w:tcPr>${tcPr.join("")}</w:tcPr>${tcBody}</w:tc>`;
      c = en.c1 + 1;
    }
    const rhPt = (Array.isArray(tableItem.rowHeights) && tableItem.rowHeights[r]) ? tableItem.rowHeights[r] : null;
    const trPrXml = rhPt ? `<w:trPr><w:trHeight w:val="${Math.round(rhPt * 20)}" w:hRule="atLeast"/></w:trPr>` : "";
    rowsXml += `<w:tr>${trPrXml}${cellsXml}</w:tr>`;
  }

  // Strict ISO/IEC 29500-1 CT_TblPr order: tblW -> jc -> tblInd -> tblBorders -> tblLayout -> tblCellMar
  const tblPr =
    `<w:tblPr>` +
    `<w:tblW w:w="${actualTblTwips}" w:type="dxa"/>` +
    `<w:jc w:val="left"/>` +
    `<w:tblInd w:w="0" w:type="dxa"/>` +
    `<w:tblBorders>` +
    `<w:top w:val="single" w:sz="6" w:space="0" w:color="000000"/>` +
    `<w:left w:val="single" w:sz="6" w:space="0" w:color="000000"/>` +
    `<w:bottom w:val="single" w:sz="6" w:space="0" w:color="000000"/>` +
    `<w:right w:val="single" w:sz="6" w:space="0" w:color="000000"/>` +
    `<w:insideH w:val="single" w:sz="6" w:space="0" w:color="000000"/>` +
    `<w:insideV w:val="single" w:sz="6" w:space="0" w:color="000000"/>` +
    `</w:tblBorders>` +
    `<w:tblLayout w:type="fixed"/>` +
    `<w:tblCellMar><w:top w:w="64" w:type="dxa"/><w:left w:w="${cellPadX}" w:type="dxa"/><w:bottom w:w="64" w:type="dxa"/><w:right w:w="${cellPadX}" w:type="dxa"/></w:tblCellMar>` +
    `</w:tblPr>`;

  return {
    xml: `<w:tbl>${tblPr}<w:tblGrid>${gridColsXml}</w:tblGrid>${rowsXml}</w:tbl>`,
    cellsConsumed: curCell - startCellIdx
  };
}

function buildDocxDocumentXml(doc, isLegacy, latinSpans) {
  const norm = normalizeRichDoc(doc);
  const cleanLatin = isLegacy ? normalizeLatinSpans(latinSpans, norm.text.length) : [];
  const m = normalizeDocMargins(norm.margins);
  const mTop = Math.round(m.top * 20);
  const mRight = Math.round(m.right * 20);
  const mBottom = Math.round(m.bottom * 20);
  const mLeft = Math.round(m.left * 20);
  const contentWidthTwips = Math.max(2400, 11906 - mLeft - mRight);

  const items = docToItems(norm);
  const map = computeItemsOffsetMap(items);
  const bodyParts = [];
  let cellCursor = 0;

  for (let ii = 0; ii < items.length; ii++) {
    const it = items[ii];
    if (it.type === "pagebreak") {
      bodyParts.push('<w:p><w:r><w:br w:type="page"/></w:r></w:p>');
    } else if (it.type === "table") {
      const built = buildDocxTableXml(it, map.cellRanges, cellCursor, map.runs, cleanLatin, isLegacy, contentWidthTwips);
      bodyParts.push(built.xml);
      cellCursor += built.cellsConsumed;
    } else {
      const pr = map.pRanges[ii];
      const blk = normalizeBlockMeta(it);
      bodyParts.push(buildDocxParagraphXml(it.text, pr ? pr.start : 0, map.runs, cleanLatin, blk, isLegacy));
    }
  }

  if (items.length && items[items.length - 1].type === "table") {
    bodyParts.push("<w:p/>");
  }

  const sectPr =
    `<w:sectPr>` +
    `<w:pgSz w:w="11906" w:h="16838"/>` +
    `<w:pgMar w:top="${mTop}" w:right="${mRight}" w:bottom="${mBottom}" w:left="${mLeft}" w:header="720" w:footer="720" w:gutter="0"/>` +
    `</w:sectPr>`;

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">` +
    `<w:body>${bodyParts.join("")}${sectPr}</w:body></w:document>`;
}

function buildDocxBlob(doc, isLegacy, latinSpans) {
  const defaultFont = isLegacy ? "DevLys 010" : "Mangal";
  const defaultHalfPt = Math.round((isLegacy ? DEFAULT_DOC_SIZE_PT * devlysOpticalScale : DEFAULT_DOC_SIZE_PT) * 2);

  const contentTypesXml =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
    `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
    `<Default Extension="xml" ContentType="application/xml"/>` +
    `<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>` +
    `<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>` +
    `</Types>`;

  const relsXml =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
    `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>` +
    `</Relationships>`;

  const docRelsXml =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
    `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
    `</Relationships>`;

  const stylesXml =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">` +
    `<w:docDefaults><w:rPrDefault><w:rPr>` +
    `<w:rFonts w:ascii="${defaultFont}" w:hAnsi="${defaultFont}" w:cs="${defaultFont}" w:eastAsia="${defaultFont}"/>` +
    `<w:sz w:val="${defaultHalfPt}"/><w:szCs w:val="${defaultHalfPt}"/>` +
    `</w:rPr></w:rPrDefault></w:docDefaults>` +
    `<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>` +
    `</w:styles>`;

  const documentXml = buildDocxDocumentXml(doc, isLegacy, latinSpans);
  const zipBytes = buildZipUint8Array([
    { name: "[Content_Types].xml", text: contentTypesXml },
    { name: "_rels/.rels", text: relsXml },
    { name: "word/_rels/document.xml.rels", text: docRelsXml },
    { name: "word/styles.xml", text: stylesXml },
    { name: "word/document.xml", text: documentXml }
  ]);
  return new Blob([zipBytes], { type: DOCX_MIME });
}

async function saveDocxInBrowser(filename, doc, isLegacy, latinSpans) {
  const blob = buildDocxBlob(doc, isLegacy, latinSpans);
  if (typeof window.showSaveFilePicker === "function") {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: filename,
        types: [{
          description: "Word Document",
          accept: { [DOCX_MIME]: [".docx"] }
        }]
      });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      return { ok: true, filename: handle.name || filename, handle };
    } catch (err) {
      if (err && err.name === "AbortError") {
        return { ok: false, cancelled: true };
      }
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return { ok: true, filename };
}

function parseDocxXmlToRichDoc(documentXml) {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(documentXml, "application/xml");
  if (!xmlDoc || xmlDoc.getElementsByTagName("parsererror").length) {
    throw new Error("Malformed Word document XML");
  }

  const getAttr = (el, local) => {
    if (!el || !el.attributes) return null;
    for (let i = 0; i < el.attributes.length; i++) {
      const a = el.attributes[i];
      if (a.localName === local || a.name === "w:" + local || a.name === local) return a.value;
    }
    return null;
  };
  const directChildren = (el, local) => {
    const res = [];
    if (!el) return res;
    for (let c = el.firstChild; c; c = c.nextSibling) {
      if (c.nodeType === 1 && (!local || c.localName === local)) res.push(c);
    }
    return res;
  };
  const firstChild = (el, local) => {
    if (!el) return null;
    for (let c = el.firstChild; c; c = c.nextSibling) {
      if (c.nodeType === 1 && c.localName === local) return c;
    }
    return null;
  };

  const body = xmlDoc.getElementsByTagNameNS("*", "body")[0] || xmlDoc.getElementsByTagName("w:body")[0];
  if (!body) throw new Error("Missing document body");

  let margins = { ...DEFAULT_MARGINS_PT };
  const sectPr = firstChild(body, "sectPr");
  const pgMar = firstChild(sectPr, "pgMar");
  if (pgMar) {
    const tw = k => {
      const v = parseInt(getAttr(pgMar, k) || "", 10);
      return Number.isFinite(v) ? Math.round((v / 20) * 10) / 10 : null;
    };
    margins = normalizeDocMargins({
      top: tw("top") ?? DEFAULT_MARGINS_PT.top,
      right: tw("right") ?? DEFAULT_MARGINS_PT.right,
      bottom: tw("bottom") ?? DEFAULT_MARGINS_PT.bottom,
      left: tw("left") ?? DEFAULT_MARGINS_PT.left
    });
  }

  let devlysFontHits = 0;
  let totalFontRuns = 0;

  const parseRunStyle = rPr => {
    const st = { bold: false, italic: false, underline: null, size: null, isDevlysFont: false, isLatinFont: false };
    if (!rPr) return st;
    const bEl = firstChild(rPr, "b");
    if (bEl && getAttr(bEl, "val") !== "0" && getAttr(bEl, "val") !== "false") st.bold = true;
    const iEl = firstChild(rPr, "i");
    if (iEl && getAttr(iEl, "val") !== "0" && getAttr(iEl, "val") !== "false") st.italic = true;
    const uEl = firstChild(rPr, "u");
    if (uEl) {
      const uv = (getAttr(uEl, "val") || "single").toLowerCase();
      if (uv === "double") st.underline = "double";
      else if (uv !== "none") st.underline = "single";
    }
    const szEl = firstChild(rPr, "sz") || firstChild(rPr, "szCs");
    if (szEl) {
      const hp = parseInt(getAttr(szEl, "val") || "", 10);
      if (Number.isFinite(hp) && hp >= 16 && hp <= 144) {
        const pt = Math.round(hp / 2);
        st.size = pt === DEFAULT_DOC_SIZE_PT ? null : pt;
      }
    }
    const rfEl = firstChild(rPr, "rFonts");
    if (rfEl) {
      const fname = (getAttr(rfEl, "ascii") || getAttr(rfEl, "hAnsi") || getAttr(rfEl, "cs") || "").toLowerCase();
      if (fname) {
        totalFontRuns++;
        if (fname.includes("devlys") || fname.includes("kruti")) {
          devlysFontHits++;
          st.isDevlysFont = true;
        } else if (fname.includes("calibri") || fname.includes("arial") || fname.includes("times")) {
          st.isLatinFont = true;
        }
      }
    }
    return st;
  };

  const parseParagraph = pEl => {
    const pPr = firstChild(pEl, "pPr");
    let align = "left", rule = null, indentLeft = 0, firstIndent = 0, indentRight = 0, spaceBefore = 0;
    let hasPageBreakBefore = false;

    if (pPr) {
      const jcEl = firstChild(pPr, "jc");
      const jv = jcEl ? (getAttr(jcEl, "val") || "").toLowerCase() : "";
      if (jv === "center" || jv === "right" || jv === "left") align = jv;
      else if (jv === "both" || jv === "distribute") align = "justify";

      const pBdr = firstChild(pPr, "pBdr");
      const btm = firstChild(pBdr, "bottom");
      if (btm) {
        const bv = (getAttr(btm, "val") || "").toLowerCase();
        if (bv === "double") rule = "double";
        else if (bv && bv !== "none" && bv !== "nil") rule = "single";
      }

      const ind = firstChild(pPr, "ind");
      if (ind) {
        const lTw = parseInt(getAttr(ind, "left") || getAttr(ind, "start") || "0", 10);
        const rTw = parseInt(getAttr(ind, "right") || getAttr(ind, "end") || "0", 10);
        const fTw = parseInt(getAttr(ind, "firstLine") || "0", 10);
        const hTw = parseInt(getAttr(ind, "hanging") || "0", 10);
        if (Number.isFinite(lTw) && lTw > 0) indentLeft = Math.round((lTw / 20) * 10) / 10;
        if (Number.isFinite(rTw) && rTw > 0) indentRight = Math.round((rTw / 20) * 10) / 10;
        if (Number.isFinite(fTw) && fTw > 0) firstIndent = Math.round((fTw / 20) * 10) / 10;
        else if (Number.isFinite(hTw) && hTw > 0) firstIndent = -Math.round((hTw / 20) * 10) / 10;
      }

      const sp = firstChild(pPr, "spacing");
      if (sp) {
        const bTw = parseInt(getAttr(sp, "before") || "0", 10);
        if (Number.isFinite(bTw) && bTw > 0) spaceBefore = Math.round((bTw / 20) * 10) / 10;
      }

      const pbb = firstChild(pPr, "pageBreakBefore");
      if (pbb && getAttr(pbb, "val") !== "0" && getAttr(pbb, "val") !== "false") {
        hasPageBreakBefore = true;
      }
    }

    const parts = [];
    let curChunk = { text: "", runs: [], latin: [] };
    let off = 0;

    const pushChunk = () => {
      parts.push(curChunk);
      curChunk = { text: "", runs: [], latin: [] };
      off = 0;
    };

    const walkRuns = parent => {
      for (let c = parent.firstChild; c; c = c.nextSibling) {
        if (c.nodeType !== 1) continue;
        if (c.localName === "hyperlink" || c.localName === "ins" || c.localName === "smartTag") {
          walkRuns(c);
          continue;
        }
        if (c.localName !== "r") continue;
        const st = parseRunStyle(firstChild(c, "rPr"));
        for (let rc = c.firstChild; rc; rc = rc.nextSibling) {
          if (rc.nodeType !== 1) continue;
          if (rc.localName === "br") {
            const bt = (getAttr(rc, "type") || "").toLowerCase();
            if (bt === "page") {
              pushChunk();
              parts.push({ isBreak: true });
            } else {
              curChunk.text += " ";
              off += 1;
            }
          } else if (rc.localName === "tab") {
            curChunk.text += "\t";
            off += 1;
          } else if (rc.localName === "t") {
            const t = rc.textContent || "";
            if (!t) continue;
            const s = off;
            curChunk.text += t;
            off += t.length;
            if (!isDefaultRunStyle(st)) {
              curChunk.runs.push({ start: s, end: off, bold: st.bold, italic: st.italic, underline: st.underline, size: st.size });
            }
            if (st.isLatinFont) {
              curChunk.latin.push([s, off]);
            }
          }
        }
      }
    };
    walkRuns(pEl);
    parts.push(curChunk);

    const out = [];
    if (hasPageBreakBefore) out.push({ type: "pagebreak" });
    const meta = normalizeBlockMeta({ align, rule, indentLeft, firstIndent, indentRight, spaceBefore });
    const onlyPageBreak = parts.length === 3 && parts[1].isBreak && !parts[0].text && !parts[2].text;
    if (onlyPageBreak) {
      out.push({ type: "pagebreak" });
      return out;
    }

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (part.isBreak) {
        out.push({ type: "pagebreak" });
      } else {
        if (parts.length > 1 && !part.text && (i === 0 || i === parts.length - 1)) continue;
        out.push({
          type: "p",
          text: part.text,
          ...meta,
          runs: normalizeRichRuns(part.runs, part.text.length),
          _latin: part.latin
        });
      }
    }
    if (!out.length) out.push({ type: "p", text: "", ...meta, runs: [], _latin: [] });
    return out;
  };

  const parseTable = tblEl => {
    let colWidths = null;
    const tblGrid = firstChild(tblEl, "tblGrid");
    if (tblGrid) {
      const gCols = directChildren(tblGrid, "gridCol");
      const tws = gCols.map(gc => parseInt(getAttr(gc, "w") || "0", 10));
      if (tws.length && tws.every(v => Number.isFinite(v) && v > 0)) {
        colWidths = normalizeColWidths(tws, tws.length);
      }
    }
    const trEls = directChildren(tblEl, "tr");
    const gridTrack = [];
    const rows = [];
    const rowHeights = [];
    let anyNoWrap = false;

    for (let ri = 0; ri < trEls.length; ri++) {
      const trPr = firstChild(trEls[ri], "trPr");
      const trH = firstChild(trPr, "trHeight");
      let rhPt = null;
      if (trH) {
        const hv = parseInt(getAttr(trH, "val") || "0", 10);
        if (Number.isFinite(hv) && hv >= 280) rhPt = Math.round((hv / 20) * 10) / 10;
      }
      const tcEls = directChildren(trEls[ri], "tc");
      const rowCells = [];
      let colPos = 0;

      for (let ci = 0; ci < tcEls.length; ci++) {
        const tc = tcEls[ci];
        const tcPr = firstChild(tc, "tcPr");
        let colspan = 1;
        let vMergeState = null;
        let valign = "top";
        let wrap = true;

        if (tcPr) {
          const gs = firstChild(tcPr, "gridSpan");
          if (gs) {
            const gv = parseInt(getAttr(gs, "val") || "1", 10);
            if (Number.isFinite(gv) && gv > 1) colspan = Math.min(12, gv);
          }
          const vm = firstChild(tcPr, "vMerge");
          if (vm) {
            const vv = (getAttr(vm, "val") || "").toLowerCase();
            vMergeState = vv === "restart" ? "restart" : "continue";
          }
          const va = firstChild(tcPr, "vAlign");
          if (va) {
            const vv = (getAttr(va, "val") || "").toLowerCase();
            if (vv === "center") valign = "middle";
            else if (vv === "bottom") valign = "bottom";
          }
          if (firstChild(tcPr, "noWrap")) {
            wrap = false;
            anyNoWrap = true;
          }
        }

        if (vMergeState === "continue" && gridTrack[colPos]) {
          gridTrack[colPos].rowspan = Math.min(30, gridTrack[colPos].rowspan + 1);
          colPos += colspan;
          continue;
        }

        const pEls = directChildren(tc, "p");
        const cLines = [];
        const cRuns = [];
        let cOff = 0;
        let cellAlign = "left";

        for (let pi = 0; pi < pEls.length; pi++) {
          const parsedPs = parseParagraph(pEls[pi]).filter(x => x.type === "p");
          for (let pk = 0; pk < parsedPs.length; pk++) {
            const pp = parsedPs[pk];
            if (pi === 0 && pk === 0) cellAlign = pp.align;
            if (cLines.length > 0) cOff += 1;
            cLines.push(pp.text);
            for (let rk = 0; rk < pp.runs.length; rk++) {
              const r = pp.runs[rk];
              cRuns.push({ start: cOff + r.start, end: cOff + r.end, bold: r.bold, italic: r.italic, underline: r.underline, size: r.size });
            }
            cOff += pp.text.length;
          }
        }
        const cellObj = normalizeTableCell({
          text: cLines.join("\n"),
          align: cellAlign,
          valign,
          wrap,
          colspan,
          rowspan: 1,
          runs: cRuns
        });
        rowCells.push(cellObj);
        for (let k = 0; k < colspan; k++) {
          gridTrack[colPos + k] = (vMergeState === "restart") ? cellObj : null;
        }
        colPos += colspan;
      }
      if (tcEls.length) {
        rows.push(rowCells);
        rowHeights.push(rhPt);
      }
    }

    if (!rows.length) return null;
    return normalizeTableItem({ type: "table", wrap: !anyNoWrap, rows, colWidths, rowHeights });
  };

  const items = [];
  for (let c = body.firstChild; c; c = c.nextSibling) {
    if (c.nodeType !== 1) continue;
    if (c.localName === "p") {
      const ps = parseParagraph(c);
      for (let i = 0; i < ps.length; i++) items.push(ps[i]);
    } else if (c.localName === "tbl") {
      const tbl = parseTable(c);
      if (tbl) items.push(tbl);
    }
  }
  if (!items.length) {
    items.push({ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] });
  }

  const lastIt = items[items.length - 1];
  if (lastIt && (lastIt.type === "pagebreak" || lastIt.type === "table")) {
    items.push({ type: "p", text: "", ...normalizeBlockMeta(null), runs: [] });
  }

  const doc = itemsToDoc(items, margins);
  let detectedField = "unicode_text";
  if (HAS_DEVANAGARI_RE.test(doc.text)) {
    detectedField = "unicode_text";
  } else if ((totalFontRuns > 0 && devlysFontHits >= totalFontRuns * 0.5) || detectPastedScript(doc.text) === "legacy") {
    detectedField = "legacy_text";
  }

  const latinSpans = [];
  if (detectedField === "legacy_text") {
    const map = computeItemsOffsetMap(items);
    for (let ii = 0; ii < items.length; ii++) {
      const it = items[ii];
      if (it.type === "p" && Array.isArray(it._latin) && it._latin.length && map.pRanges[ii]) {
        const base = map.pRanges[ii].start;
        for (let k = 0; k < it._latin.length; k++) {
          latinSpans.push([base + it._latin[k][0], base + it._latin[k][1]]);
        }
      }
    }
  }

  for (let ii = 0; ii < items.length; ii++) {
    if (items[ii] && items[ii]._latin) delete items[ii]._latin;
  }

  return {
    doc: itemsToDoc(items, margins),
    field: detectedField,
    latinSpans: normalizeLatinSpans(latinSpans, doc.text.length)
  };
}

async function exportCurrentEditorAsDocx() {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  const doc = extractEditorRichDoc();
  if (!doc.text.trim() && !docHasStructuredItems(doc)) {
    flash("Nothing to export");
    return;
  }
  const isLegacy = activeField === "legacy_text";
  const spans = isLegacy ? normalizeLatinSpans(editorLatinSpans, doc.text.length) : [];
  const baseName = sanitizeSaveBaseName(buildDefaultSaveBaseName(), "docx");
  const fullFilename = `${baseName}.docx`;

  try {
    const res = await saveDocxInBrowser(fullFilename, doc, isLegacy, spans);
    if (res && res.ok) {
      if (editorAutoSave.enabled) {
        linkEditorAutoSaveSession({
          kind: res.handle ? "file" : "draft",
          ext: "docx",
          label: res.filename || fullFilename,
          fileHandle: res.handle || null
        });
      }
      flash(`Exported ${res.filename || fullFilename}`);
    } else if (!res || !res.cancelled) {
      flash("Could not export Word (.docx) file");
    }
  } catch (err) {
    flash("Could not export Word (.docx) file");
  }
}

async function importDocxFileIntoEditor(file) {
  if (!file) return;
  try {
    const ab = await file.arrayBuffer();
    const entries = await unzipDocxEntries(ab);
    const docXml = entries.get("word/document.xml");
    if (!docXml) {
      flash("Invalid Word (.docx) file");
      return;
    }
    const imported = parseDocxXmlToRichDoc(docXml);
    const prevText = getEditorText();
    const hadContent = Boolean(prevText.trim());
    if (hadContent) saveEditorDraftSnapshot();
    editorHistory.flush(() => captureEditorState());

    const scroller = getEditorScroller();
    preComposeEditorState = null;
    editorTypingFormat = null;
    activeTableCellRef = null;
    editingTableCellRef = null;
    selectedTableRange = null;
    tableDragAnchor = null;
    clearPendingFormatSel();

    isProgrammaticEdit = true;
    try {
      editorLatinSpans = imported.field === "legacy_text" ? imported.latinSpans : [];
      editorMargins = normalizeDocMargins(imported.doc.margins);
      applyEditorFieldUI(imported.field, "editor");
      renderEditorRichDoc(imported.doc, imported.field === "legacy_text", editorLatinSpans);
      if (scroller) {
        scroller.scrollTop = 0;
        scroller.scrollLeft = 0;
      }
      lastEditorSel = { start: 0, end: 0 };
      if (!isTouchDevice() && window.innerWidth >= 900) {
        const ed = $("fullEditor");
        if (safeFocusElement(ed)) setEditorSelectionOffsets(0, 0);
      }
      syncKnownEditorState();
      editorCount();
      syncFormatToolbarState();
      renderEditorRulers(true);
      if (isEditorFindOpen()) updateEditorFindMatches(false);
    } finally {
      isProgrammaticEdit = false;
    }

    commitEditorSnapshot();
    const pgCount = getDocPageSlices(imported.doc).pages.length;
    const pgNote = pgCount > 1 ? ` (${pgCount} pages)` : "";
    flash(`Imported ${file.name}${pgNote}`, hadContent ? {
      actionLabel: "Undo",
      onAction: () => { hideToast(); performEditorUndo(false); },
      duration: 4200
    } : undefined);
  } catch (err) {
    flash("Could not read Word (.docx) file");
  }
}

function sanitizeSaveBaseName(raw, ext) {
  let name = String(raw || "").trim();
  const lower = name.toLowerCase();
  const suffix = "." + ext;
  if (lower.endsWith(".rktemplate.json")) {
    name = name.slice(0, -16);
  } else if (lower.endsWith(suffix)) {
    name = name.slice(0, -suffix.length);
  } else if (lower.endsWith(".docx") || lower.endsWith(".json")) {
    name = name.slice(0, -5);
  } else if (lower.endsWith(".txt") || lower.endsWith(".pdf")) {
    name = name.slice(0, -4);
  }
  name = name
    .replace(/[\\/:*?"<>|\x00-\x1F]/g, "-")
    .replace(/\s+/g, " ")
    .replace(/^[.\s-]+|[.\s-]+$/g, "")
    .slice(0, 72);
  return name || buildDefaultSaveBaseName();
}

function getSavePayload() {
  if (saveModalContext === "editor" && $("editorOverlay") && $("editorOverlay").classList.contains("open")) {
    flushPendingEditorCompositionUpgrade();
    const doc = extractEditorRichDoc();
    const isLegacy = activeField === "legacy_text";
    const spans = isLegacy ? normalizeLatinSpans(editorLatinSpans, doc.text.length) : [];
    return { text: doc.text, isLegacy, latinSpans: spans, richDoc: doc };
  }
  const isLegacy = saveSelectedSource === "legacy_text";
  const fieldId = isLegacy ? "legacy_text" : "unicode_text";
  const val = $(fieldId).value || "";
  const spans = isLegacy ? normalizeLatinSpans(legacyLatinSpans, val.length) : [];
  const cached = savedFieldRichDocs[fieldId];
  const richDoc = (cached && cached.text === val) ? cached : null;
  return { text: val, isLegacy, latinSpans: spans, richDoc };
}

// =========================================================================
// Large Editor AutoSave Engine (First-Time Save -> Continuous AutoSave)
// =========================================================================
function formatShortSaveTime(ts) {
  if (!ts) return "";
  try {
    return new Date(ts).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  } catch (e) {
    return "";
  }
}

function buildEditorAutoSaveSnapshot() {
  const ed = $("fullEditor");
  if (!ed) return null;
  const doc = extractEditorRichDoc();
  const isLegacy = activeField === "legacy_text";
  const spans = isLegacy ? normalizeLatinSpans(editorLatinSpans, doc.text.length) : [];
  const hasContent = Boolean(doc.text.trim() || docHasStructuredItems(doc));
  const key = [
    isLegacy ? "L" : "U",
    doc.text,
    serializeRichDocKey(doc),
    serializeLatinSpansKey(spans)
  ].join("\u0001");
  return { doc, isLegacy, spans, hasContent, key };
}

function persistEditorAutoSaveToLocalStorage(snap, recentId) {
  if (!snap || !snap.hasContent) return;
  const { doc, isLegacy, spans } = snap;
  const hasRich = hasRichFormatting(doc);
  let legacyTxt = "";
  let unicodeTxt = "";
  let latinSpans = [];
  let richDocs = null;

  if (isLegacy) {
    legacyTxt = doc.text;
    latinSpans = spans;
    if (hasRich) {
      const conv = convertRichDocScript(doc, "legacy_text", spans);
      unicodeTxt = conv.doc.text;
      richDocs = { legacy_text: cloneRichDoc(doc), unicode_text: conv.doc };
    } else {
      unicodeTxt = convertDevlysToUnicodeWithSpans(doc.text, spans);
    }
  } else {
    unicodeTxt = doc.text;
    if (hasRich) {
      const conv = convertRichDocScript(doc, "unicode_text", []);
      legacyTxt = conv.doc.text;
      latinSpans = conv.latinSpans;
      richDocs = { legacy_text: conv.doc, unicode_text: cloneRichDoc(doc) };
    } else {
      const res = convertUnicodeToDevlysWithSpans(doc.text);
      legacyTxt = res.text;
      latinSpans = res.spans;
    }
  }

  saveRecentDraft(legacyTxt, unicodeTxt, latinSpans, richDocs, recentId || null);
  try {
    const draftPayload = { legacy: legacyTxt, unicode: unicodeTxt, latinSpans };
    if (richDocs) draftPayload.richDocs = richDocs;
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draftPayload));
  } catch (e) {}
}

async function writeToFileHandle(handle, content) {
  const writable = await handle.createWritable();
  await writable.write(content);
  await writable.close();
}

function syncEditorAutoSaveUI() {
  const pill = $("editorAutoSavePill");
  const pillText = $("editorAutoSaveText");
  const menuBtn = $("editorMenuAutoSave");
  const menuHint = $("editorMenuAutoSaveHint");
  const targetMeta = $("editorAutoSaveTargetMeta");
  const editorOpen = Boolean($("editorOverlay") && $("editorOverlay").classList.contains("open"));
  const st = editorAutoSave;
  const isNarrow = window.innerWidth <= 460;
  const timeStr = st.lastSavedAt ? formatShortSaveTime(st.lastSavedAt) : "";

  let shortLabel = isNarrow ? "AutoSave" : "AutoSave: Off";
  let hintLabel = "Off";
  let titleText = "Turn on AutoSave (first-time save, then auto-saves edits)";

  if (st.enabled && st.linked) {
    if (st.saving) {
      shortLabel = "Saving…";
      hintLabel = "Saving…";
      titleText = `Auto-saving to ${st.label}…`;
    } else if (st.dirty) {
      shortLabel = isNarrow ? "AutoSave" : "AutoSave: On";
      hintLabel = "Pending…";
      titleText = `AutoSave On · Changes pending for ${st.label} (Click to pause)`;
    } else {
      shortLabel = isNarrow ? "Saved" : "AutoSaved";
      hintLabel = timeStr ? `Saved ${timeStr}` : "On";
      titleText = `AutoSave On · Saved${timeStr ? " " + timeStr : ""} to ${st.label} (Click to pause)`;
    }
  } else if (st.linked && !st.enabled) {
    shortLabel = isNarrow ? "AutoSave" : "AutoSave: Off";
    hintLabel = "Paused";
    titleText = `AutoSave Paused · Target: ${st.label} (Click to resume)`;
  }

  if (pill) {
    pill.hidden = !editorOpen;
    pill.classList.toggle("is-on", Boolean(st.enabled && st.linked));
    pill.classList.toggle("is-saving", Boolean(st.enabled && st.linked && st.saving));
    pill.classList.toggle("is-dirty", Boolean(st.enabled && st.linked && st.dirty && !st.saving));
    pill.setAttribute("aria-pressed", String(Boolean(st.enabled && st.linked)));
    pill.title = titleText;
  }
  if (pillText) pillText.textContent = shortLabel;

  if (menuBtn) {
    menuBtn.setAttribute("aria-checked", String(Boolean(st.enabled && st.linked)));
    menuBtn.classList.toggle("is-saving", Boolean(st.enabled && st.linked && st.saving));
    menuBtn.classList.toggle("is-dirty", Boolean(st.enabled && st.linked && st.dirty && !st.saving));
    menuBtn.title = titleText;
  }
  if (menuHint) menuHint.textContent = hintLabel;

  if (targetMeta) {
    if (st.linked && st.label) {
      targetMeta.hidden = false;
      const prefix = st.enabled ? "Auto-saving to: " : "Paused target: ";
      targetMeta.textContent = prefix + st.label;
      targetMeta.title = targetMeta.textContent;
    } else {
      targetMeta.hidden = true;
      targetMeta.textContent = "";
    }
  }
}

function resetEditorAutoSaveSession() {
  clearTimeout(editorAutoSave.timer);
  editorAutoSave = createEmptyEditorAutoSaveState();
  saveModalPromptedForAutoSave = false;
  syncEditorAutoSaveUI();
}

function linkEditorAutoSaveSession(config) {
  if (!config) return;
  clearTimeout(editorAutoSave.timer);
  const snap = buildEditorAutoSaveSnapshot();
  const recentId = editorAutoSave.recentEntryId || ("auto_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6));
  editorAutoSave = {
    enabled: true,
    linked: true,
    kind: config.kind || "draft",
    ext: config.ext || "draft",
    label: config.label || "Draft",
    fileHandle: config.fileHandle || null,
    templateId: config.templateId || null,
    templateName: config.templateName || null,
    templateExportHandle: config.templateExportHandle || null,
    recentEntryId: recentId,
    lastSavedKey: snap ? snap.key : "",
    lastSavedAt: Date.now(),
    dirty: false,
    saving: false,
    rerunAfterSave: false,
    timer: null
  };
  if (snap && snap.hasContent) {
    persistEditorAutoSaveToLocalStorage(snap, recentId);
  }
  syncEditorAutoSaveUI();
}

function toggleEditorAutoSave() {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  closeRibbonDropdown();
  if (editorAutoSave.enabled && editorAutoSave.linked) {
    clearTimeout(editorAutoSave.timer);
    editorAutoSave.timer = null;
    editorAutoSave.enabled = false;
    editorAutoSavePreferred = false;
    try { localStorage.setItem(EDITOR_AUTOSAVE_PREF_KEY, "0"); } catch (e) {}
    syncEditorAutoSaveUI();
    flash("AutoSave turned off");
    return;
  }

  // Already saved once during this editor session -> resume immediately!
  if (editorAutoSave.linked) {
    editorAutoSave.enabled = true;
    editorAutoSavePreferred = true;
    try { localStorage.setItem(EDITOR_AUTOSAVE_PREF_KEY, "1"); } catch (e) {}
    syncEditorAutoSaveUI();
    runEditorAutoSaveNow({ showToast: false, force: false });
    flash(`AutoSave resumed (${editorAutoSave.label})`);
    return;
  }

  // First-time save required before auto-saving later
  flushPendingEditorCompositionUpgrade();
  const snap = buildEditorAutoSaveSnapshot();
  if (!snap || !snap.hasContent) {
    flash("Add content first, then save once to enable AutoSave");
    return;
  }
  saveModalPromptedForAutoSave = true;
  openSaveModal("editor");
}

function scheduleEditorAutoSave() {
  if (!editorAutoSave.enabled || !editorAutoSave.linked) return;
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  editorAutoSave.dirty = true;
  syncEditorAutoSaveUI();
  clearTimeout(editorAutoSave.timer);
  editorAutoSave.timer = setTimeout(() => {
    editorAutoSave.timer = null;
    runEditorAutoSaveNow({ showToast: false, force: false });
  }, EDITOR_AUTOSAVE_DEBOUNCE_MS);
}

async function runEditorAutoSaveNow(options = {}) {
  const showToast = Boolean(options && options.showToast);
  const force = Boolean(options && options.force);
  const syncOnly = Boolean(options && options.syncOnly);
  if (!editorAutoSave.enabled || !editorAutoSave.linked) return false;
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return false;
  if (preComposeEditorState || activeTableResizeDrag) {
    if (!syncOnly) scheduleEditorAutoSave();
    return false;
  }
  if (editorAutoSave.saving) {
    editorAutoSave.rerunAfterSave = true;
    return false;
  }

  const snap = buildEditorAutoSaveSnapshot();
  if (!snap || !snap.hasContent) {
    editorAutoSave.dirty = false;
    syncEditorAutoSaveUI();
    return false;
  }
  if (!force && snap.key === editorAutoSave.lastSavedKey) {
    editorAutoSave.dirty = false;
    syncEditorAutoSaveUI();
    if (showToast) flash(`Saved (${editorAutoSave.label})`);
    return true;
  }

  // Always update in-app localStorage backup & linked Recent draft synchronously first
  persistEditorAutoSaveToLocalStorage(snap, editorAutoSave.recentEntryId);

  // Update linked Custom Template synchronously when target is a template
  let templateJsonForHandle = null;
  if (editorAutoSave.kind === "template" && editorAutoSave.templateName) {
    const updatedRec = {
      format: "rajyakaryahindi-template",
      version: 1,
      id: editorAutoSave.templateId || ("tpl_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7)),
      name: editorAutoSave.templateName,
      field: snap.isLegacy ? "legacy_text" : "unicode_text",
      richDoc: cloneRichDoc(snap.doc),
      latinSpans: snap.isLegacy ? snap.spans : [],
      ts: Date.now()
    };
    editorAutoSave.templateId = updatedRec.id;
    let list = loadCustomTemplates().filter(t =>
      t.id !== updatedRec.id && t.name.toLowerCase() !== updatedRec.name.toLowerCase()
    );
    list.unshift(updatedRec);
    if (list.length > MAX_CUSTOM_TEMPLATES) list = list.slice(0, MAX_CUSTOM_TEMPLATES);
    persistCustomTemplates(list);
    renderCustomTemplatesMenu();
    if (editorAutoSave.templateExportHandle) {
      templateJsonForHandle = JSON.stringify({
        format: "rajyakaryahindi-template",
        version: 1,
        name: updatedRec.name,
        field: updatedRec.field,
        richDoc: normalizeRichDoc(updatedRec.richDoc),
        latinSpans: updatedRec.latinSpans,
        ts: updatedRec.ts
      }, null, 2);
    }
  }

  if (syncOnly) {
    editorAutoSave.lastSavedKey = snap.key;
    editorAutoSave.lastSavedAt = Date.now();
    editorAutoSave.dirty = false;
    syncEditorAutoSaveUI();
    return true;
  }

  const targetHandle = editorAutoSave.kind === "file"
    ? editorAutoSave.fileHandle
    : (editorAutoSave.kind === "template" ? editorAutoSave.templateExportHandle : null);

  if (!targetHandle) {
    editorAutoSave.lastSavedKey = snap.key;
    editorAutoSave.lastSavedAt = Date.now();
    editorAutoSave.dirty = false;
    syncEditorAutoSaveUI();
    if (showToast) flash(`Saved (${editorAutoSave.label})`);
    return true;
  }

  editorAutoSave.saving = true;
  syncEditorAutoSaveUI();
  try {
    if (editorAutoSave.kind === "file") {
      if (editorAutoSave.ext === "docx") {
        const blob = buildDocxBlob(snap.doc, snap.isLegacy, snap.spans);
        await writeToFileHandle(targetHandle, blob);
      } else if (editorAutoSave.ext === "pdf") {
        const blob = await buildPdfBlob(snap.doc.text, snap.isLegacy, snap.spans, snap.doc);
        await writeToFileHandle(targetHandle, blob);
      } else {
        const exportTxt = "\uFEFF" + buildPlainTextForExport(snap.doc.text, snap.doc);
        await writeToFileHandle(targetHandle, exportTxt);
      }
    } else if (editorAutoSave.kind === "template" && templateJsonForHandle) {
      await writeToFileHandle(targetHandle, templateJsonForHandle);
    }
    editorAutoSave.lastSavedKey = snap.key;
    editorAutoSave.lastSavedAt = Date.now();
    editorAutoSave.dirty = false;
    if (showToast) flash(`Saved ${editorAutoSave.label}`);
    return true;
  } catch (err) {
    // Gracefully fall back to in-app Draft / Template AutoSave if file permission was revoked or file moved
    if (editorAutoSave.kind === "file") {
      editorAutoSave.fileHandle = null;
      editorAutoSave.kind = "draft";
      editorAutoSave.label = `${editorAutoSave.label} (Draft)`;
      flash("File write access lost — auto-saving to Draft instead", {
        actionLabel: "Relink",
        onAction: () => {
          hideToast();
          saveModalPromptedForAutoSave = true;
          openSaveModal("editor");
        },
        duration: 4500
      });
    } else {
      editorAutoSave.templateExportHandle = null;
    }
    editorAutoSave.lastSavedKey = snap.key;
    editorAutoSave.lastSavedAt = Date.now();
    editorAutoSave.dirty = false;
    return false;
  } finally {
    editorAutoSave.saving = false;
    syncEditorAutoSaveUI();
    if (editorAutoSave.rerunAfterSave) {
      editorAutoSave.rerunAfterSave = false;
      scheduleEditorAutoSave();
    }
  }
}

function flushEditorAutoSave(syncOnly = false) {
  if (!editorAutoSave.enabled || !editorAutoSave.linked) return;
  clearTimeout(editorAutoSave.timer);
  editorAutoSave.timer = null;
  runEditorAutoSaveNow({ showToast: false, force: false, syncOnly });
}

function syncSaveModalUI() {
  const isEditorCtx = saveModalContext === "editor";
  const sourceField = $("saveSourceField");
  const uniBtn = $("saveSourceUnicode");
  const legBtn = $("saveSourceLegacy");
  const metaEl = $("saveSourceMeta");

  if (sourceField) {
    sourceField.hidden = isEditorCtx;
  }

  if (!isEditorCtx && uniBtn && legBtn) {
    const hasUni = Boolean($("unicode_text").value.trim() || paneHasStructuredDoc("unicode_text"));
    const hasLeg = Boolean($("legacy_text").value.trim() || paneHasStructuredDoc("legacy_text"));
    uniBtn.disabled = !hasUni;
    legBtn.disabled = !hasLeg;
    if (saveSelectedSource === "unicode_text" && !hasUni && hasLeg) {
      saveSelectedSource = "legacy_text";
    } else if (saveSelectedSource === "legacy_text" && !hasLeg && hasUni) {
      saveSelectedSource = "unicode_text";
    }
    const uniActive = saveSelectedSource === "unicode_text";
    uniBtn.classList.toggle("active", uniActive);
    uniBtn.setAttribute("aria-checked", String(uniActive));
    legBtn.classList.toggle("active", !uniActive);
    legBtn.setAttribute("aria-checked", String(!uniActive));
  }

  const payload = getSavePayload();
  const hasStructured = Boolean(payload.richDoc && docHasStructuredItems(payload.richDoc));
  if (metaEl) {
    const words = countWordsForText(payload.text, payload.isLegacy);
    const chars = payload.text.length;
    const pgN = payload.richDoc ? getDocPageSlices(payload.richDoc).pages.length : 1;
    const pgTxt = pgN > 1 ? ` · ${pgN} pages` : "";
    metaEl.textContent = `${words} ${words === 1 ? "word" : "words"} · ${chars} ${chars === 1 ? "char" : "chars"}${pgTxt}`;
  }

  const fmt = (saveSelectedFormat === "pdf" || saveSelectedFormat === "docx" || saveSelectedFormat === "template")
    ? saveSelectedFormat
    : "txt";
  const isTpl = fmt === "template";
  const txtCard = $("saveFormatTxt");
  const docxCard = $("saveFormatDocx");
  const pdfCard = $("saveFormatPdf");
  const tplCard = $("saveFormatTemplate");
  if (txtCard) {
    txtCard.classList.toggle("active", fmt === "txt");
    txtCard.setAttribute("aria-checked", String(fmt === "txt"));
  }
  if (docxCard) {
    docxCard.classList.toggle("active", fmt === "docx");
    docxCard.setAttribute("aria-checked", String(fmt === "docx"));
  }
  if (pdfCard) {
    pdfCard.classList.toggle("active", fmt === "pdf");
    pdfCard.setAttribute("aria-checked", String(fmt === "pdf"));
  }
  if (tplCard) {
    tplCard.classList.toggle("active", isTpl);
    tplCard.setAttribute("aria-checked", String(isTpl));
  }
  if ($("saveFileNameLabel")) {
    $("saveFileNameLabel").textContent = isTpl ? "Template name" : "File name";
  }
  if ($("saveFileName")) {
    $("saveFileName").placeholder = isTpl ? "e.g. School Order Format" : "RajyaKaryaHindi-draft";
  }
  if ($("saveFileExt")) {
    $("saveFileExt").textContent = isTpl ? ".json" : ("." + fmt);
  }
  if ($("saveTemplateExportWrap")) {
    $("saveTemplateExportWrap").hidden = !isTpl;
  }
  const autoWrap = $("saveAutoSaveWrap");
  const autoDesc = $("saveAutoSaveDesc");
  if (autoWrap) {
    autoWrap.hidden = !isEditorCtx;
  }
  if (autoDesc && isEditorCtx) {
    const canDirectFile = typeof window.showSaveFilePicker === "function" && !window.AndroidFileSaver;
    if (isTpl) {
      autoDesc.textContent = "After this first save, edits automatically update this saved template.";
    } else if ((fmt === "txt" || fmt === "docx" || fmt === "pdf") && canDirectFile) {
      autoDesc.textContent = "After this first save, edits automatically overwrite this file while editor is open.";
    } else {
      autoDesc.textContent = "First save exports your file; later edits auto-save continuously to your draft.";
    }
  }
  if ($("saveModalTitle")) {
    $("saveModalTitle").textContent = (isEditorCtx && saveModalPromptedForAutoSave)
      ? "First-Time Save (AutoSave)"
      : "Save File";
  }
  const confirmBtn = $("saveFileConfirm");
  if (confirmBtn) {
    confirmBtn.disabled = isSavingFile || (!Boolean(payload.text.trim()) && !hasStructured);
    confirmBtn.textContent = isSavingFile ? "Saving…" : (isTpl ? "Save Template" : `Save .${fmt}`);
  }
}

function getDefaultSaveModalName(fmt = saveSelectedFormat) {
  if (fmt === "template") {
    const payload = getSavePayload();
    return suggestTemplateNameFromDoc(payload.text, payload.isLegacy);
  }
  return buildDefaultSaveBaseName();
}

function setSaveFormat(fmt, savePref = true) {
  const prevFmt = saveSelectedFormat;
  saveSelectedFormat = (fmt === "pdf" || fmt === "docx" || fmt === "template") ? fmt : "txt";
  if (savePref) {
    try { localStorage.setItem(SAVE_FORMAT_KEY, saveSelectedFormat); } catch (e) {}
  }
  const overlay = $("saveOverlay");
  const nameInput = $("saveFileName");
  if (overlay && overlay.classList.contains("open") && nameInput && !saveNameTouched) {
    const wasTpl = prevFmt === "template";
    const isTpl = saveSelectedFormat === "template";
    if (wasTpl !== isTpl) {
      nameInput.value = getDefaultSaveModalName(saveSelectedFormat);
    }
  }
  syncSaveModalUI();
}

function openSaveModal(context = "main") {
  const overlay = $("saveOverlay");
  if (!overlay) return;
  if (context === "editor") {
    flushPendingEditorCompositionUpgrade();
    if (!$("fullEditor") || (!getEditorText().trim() && !$("fullEditor").querySelector(".ed-table, .ed-pagebreak"))) {
      flash("Nothing to save");
      return;
    }
    saveModalContext = "editor";
    saveSelectedSource = activeField === "legacy_text" ? "legacy_text" : "unicode_text";
  } else {
    if (autoConvertEnabled) flushAutoConvert();
    const hasUni = Boolean($("unicode_text").value.trim() || paneHasStructuredDoc("unicode_text"));
    const hasLeg = Boolean($("legacy_text").value.trim() || paneHasStructuredDoc("legacy_text"));
    if (!hasUni && !hasLeg) {
      flash("Nothing to save");
      return;
    }
    saveModalContext = "main";
    if (hasUni && hasLeg) {
      saveSelectedSource = lastMasterPane === "legacy_text" ? "legacy_text" : "unicode_text";
    } else {
      saveSelectedSource = hasUni ? "unicode_text" : "legacy_text";
    }
  }

  saveNameTouched = false;
  if (saveModalContext !== "editor") {
    saveModalPromptedForAutoSave = false;
  }
  const autoChk = $("saveAutoSaveCheck");
  if (autoChk) {
    autoChk.checked = Boolean(
      saveModalContext === "editor" &&
      (saveModalPromptedForAutoSave || editorAutoSave.enabled || editorAutoSavePreferred)
    );
  }
  lastFocusedBeforeSave = document.activeElement;
  const nameInput = $("saveFileName");
  if (nameInput) {
    nameInput.value = getDefaultSaveModalName(saveSelectedFormat);
  }
  syncSaveModalUI();
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  syncInertState();
  if (!isTouchDevice() && window.innerWidth >= 900 && nameInput) {
    nameInput.focus();
    nameInput.select();
  } else {
    if (document.activeElement && typeof document.activeElement.blur === "function" && document.activeElement !== document.body) {
      document.activeElement.blur();
    }
    if ($("saveFileConfirm")) $("saveFileConfirm").focus();
  }
}

function closeSaveModal(restoreFocus = true) {
  saveModalPromptedForAutoSave = false;
  const overlay = $("saveOverlay");
  if (!overlay) return;
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  syncInertState();
  if (restoreFocus && lastFocusedBeforeSave) {
    safeFocusElement(lastFocusedBeforeSave);
  }
  lastFocusedBeforeSave = null;
}

async function saveTxtInBrowser(filename, text) {
  const bomText = "\uFEFF" + text;
  if (typeof window.showSaveFilePicker === "function") {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: filename,
        types: [{
          description: "Text File",
          accept: { "text/plain": [".txt"] }
        }]
      });
      const writable = await handle.createWritable();
      await writable.write(bomText);
      await writable.close();
      return { ok: true, filename: handle.name || filename, handle };
    } catch (err) {
      if (err && err.name === "AbortError") {
        return { ok: false, cancelled: true };
      }
    }
  }
  const blob = new Blob([bomText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return { ok: true, filename };
}

function applyDynamicPrintMarginsCSS(marginsPt) {
  const styleEl = $("dynamicPrintStyle");
  if (!styleEl) return;
  const m = normalizeDocMargins(marginsPt);
  const tMm = (m.top * MM_PER_PT).toFixed(2);
  const rMm = (m.right * MM_PER_PT).toFixed(2);
  const bMm = (m.bottom * MM_PER_PT).toFixed(2);
  const lMm = (m.left * MM_PER_PT).toFixed(2);
  const contentWmm = Math.max(60, 210 - (m.left + m.right) * MM_PER_PT).toFixed(2);
  // iOS Safari ignores @page margin and uses ~11.8mm built-in margin -> pad remaining inside at 1.00x scale
  const iosT = Math.max(0, m.top * MM_PER_PT - 11.8).toFixed(2);
  const iosR = Math.max(0, m.right * MM_PER_PT - 11.8).toFixed(2);
  const iosL = Math.max(0, m.left * MM_PER_PT - 11.8).toFixed(2);
  const iosBodyW = (Number(contentWmm) + Number(iosL) + Number(iosR)).toFixed(2);
  const devM = calibrateEditorDevlysMetrics(false);
  const devPt = (DEFAULT_DOC_SIZE_PT * devM.optical).toFixed(2);
  styleEl.textContent =
    `@page { size: A4; margin: ${tMm}mm ${rMm}mm ${bMm}mm ${lMm}mm; }` +
    ` html.printing-pdf #printSurface.legacy-font { font-size: ${devPt}pt !important; line-height: ${devM.lineHeight} !important; word-spacing: ${devM.wordSpacingEm}em !important; }` +
    ` @media print { #printSurface.legacy-font { font-size: ${devPt}pt !important; line-height: ${devM.lineHeight} !important; word-spacing: ${devM.wordSpacingEm}em !important; } }` +
    ` html.printing-pdf #printSurface { width: ${contentWmm}mm !important; }` +
    ` @media print { #printSurface { width: ${contentWmm}mm !important; }` +
    ` @supports (-webkit-touch-callout: none) { html, body { width: ${iosBodyW}mm !important; }` +
    ` #printSurface { width: ${contentWmm}mm !important; padding: ${iosT}mm ${iosR}mm 0 ${iosL}mm !important; } } }` +
    ` @supports (-webkit-touch-callout: none) { html.printing-pdf, html.printing-pdf body { width: ${iosBodyW}mm !important; }` +
    ` html.printing-pdf #printSurface { width: ${contentWmm}mm !important; padding: ${iosT}mm ${iosR}mm 0 ${iosL}mm !important; } }`;
}

function appendPdfStyledText(container, text, runs, isLegacy) {
  if (!text) {
    container.appendChild(document.createTextNode("\u00A0"));
    return;
  }
  const runList = runs || [];
  let cursor = 0;
  for (let i = 0; i < runList.length; i++) {
    const r = runList[i];
    if (r.s > cursor) {
      container.appendChild(document.createTextNode(text.slice(cursor, r.s)));
    }
    const span = document.createElement("span");
    span.className = r.lat ? "pdf-run latin-run" : "pdf-run";
    if (r.b) span.dataset.b = "1";
    if (r.i) span.dataset.i = "1";
    if (r.u === "single" || r.u === "double") span.dataset.u = r.u;
    const pt = r.sz != null ? r.sz : DEFAULT_DOC_SIZE_PT;
    if (r.sz != null || r.lat) {
      const effPt = (isLegacy && !r.lat)
        ? (Math.round(pt * devlysOpticalScale * 10) / 10)
        : pt;
      span.style.fontSize = `${effPt}pt`;
    }
    span.textContent = text.slice(r.s, r.e);
    container.appendChild(span);
    cursor = r.e;
  }
  if (cursor < text.length) {
    container.appendChild(document.createTextNode(text.slice(cursor)));
  }
}

function populatePrintSurface(text, isLegacy, latinSpans, richDoc) {
  const surface = $("printSurface");
  if (!surface) return false;
  const payload = buildPdfBlocksPayload(text, isLegacy, latinSpans, richDoc);
  applyDynamicPrintMarginsCSS(payload.margins);
  surface.classList.toggle("legacy-font", Boolean(isLegacy));
  surface.lang = isLegacy ? "" : "hi";

  const frag = document.createDocumentFragment();

  if (Array.isArray(payload.items) && payload.items.length) {
    for (let ii = 0; ii < payload.items.length; ii++) {
      const it = payload.items[ii];
      if (it.type === "pagebreak") {
        const pb = document.createElement("div");
        pb.className = "pdf-pagebreak";
        pb.setAttribute("aria-hidden", "true");
        frag.appendChild(pb);
        continue;
      }
      if (it.type === "table") {
        const tbl = document.createElement("table");
        tbl.className = "pdf-table";
        if (it.hasNowrap) tbl.dataset.hasNowrap = "1";
        if (Array.isArray(it.colWidths) && it.colWidths.length) {
          const cg = document.createElement("colgroup");
          for (let c = 0; c < it.colWidths.length; c++) {
            const col = document.createElement("col");
            col.style.width = `${it.colWidths[c]}%`;
            cg.appendChild(col);
          }
          tbl.appendChild(cg);
        }
        const tbody = document.createElement("tbody");
        for (let ri = 0; ri < it.rows.length; ri++) {
          const tr = document.createElement("tr");
          if (Array.isArray(it.rowHeights) && it.rowHeights[ri]) {
            tr.style.height = `${it.rowHeights[ri]}pt`;
          }
          const row = it.rows[ri];
          for (let ci = 0; ci < row.length; ci++) {
            const cell = row[ci];
            const td = document.createElement("td");
            td.className = "pdf-td";
            td.dataset.align = VALID_ALIGNS.has(cell.align) ? cell.align : "left";
            td.dataset.valign = VALID_VALIGNS.has(cell.valign) ? cell.valign : "top";
            td.dataset.wrap = cell.wrap === false ? "0" : "1";
            if (cell.colspan > 1) td.setAttribute("colspan", String(cell.colspan));
            if (cell.rowspan > 1) td.setAttribute("rowspan", String(cell.rowspan));

            const cLines = String(cell.text || "").split("\n");
            let off = 0;
            for (let li = 0; li < cLines.length; li++) {
              const lt = cLines[li];
              const lineDiv = document.createElement("div");
              lineDiv.className = "pdf-cell-line";
              const lineRuns = [];
              const cRuns = cell.runs || [];
              for (let k = 0; k < cRuns.length; k++) {
                const r = cRuns[k];
                if (r.e <= off || r.s >= off + lt.length) continue;
                lineRuns.push({
                  ...r,
                  s: Math.max(0, r.s - off),
                  e: Math.min(lt.length, r.e - off)
                });
              }
              appendPdfStyledText(lineDiv, lt, lineRuns, isLegacy);
              td.appendChild(lineDiv);
              off += lt.length + 1;
            }
            tr.appendChild(td);
          }
          tbody.appendChild(tr);
        }
        tbl.appendChild(tbody);
        frag.appendChild(tbl);
        continue;
      }

      const pDiv = document.createElement("div");
      pDiv.className = "pdf-p";
      pDiv.dataset.align = VALID_ALIGNS.has(it.align) ? it.align : "left";
      if (VALID_RULES.has(it.rule)) pDiv.dataset.rule = it.rule;
      if (it.il) pDiv.style.marginLeft = `${it.il}pt`;
      if (it.fi) pDiv.style.textIndent = `${it.fi}pt`;
      if (it.ir) pDiv.style.marginRight = `${it.ir}pt`;
      if (it.sb) pDiv.style.marginTop = `${it.sb}pt`;
      appendPdfStyledText(pDiv, it.text || "", it.runs, isLegacy);
      frag.appendChild(pDiv);
    }
    surface.textContent = "";
    surface.appendChild(frag);
    return true;
  }

  for (let p = 0; p < payload.blocks.length; p++) {
    const blk = payload.blocks[p];
    const align = VALID_ALIGNS.has(blk.align) ? blk.align : "left";
    const pDiv = document.createElement("div");
    pDiv.className = "pdf-p";
    pDiv.dataset.align = align;
    if (VALID_RULES.has(blk.rule)) pDiv.dataset.rule = blk.rule;
    if (blk.il) pDiv.style.marginLeft = `${blk.il}pt`;
    if (blk.fi) pDiv.style.textIndent = `${blk.fi}pt`;
    if (blk.ir) pDiv.style.marginRight = `${blk.ir}pt`;
    if (blk.sb) pDiv.style.marginTop = `${blk.sb}pt`;
    appendPdfStyledText(pDiv, blk.text || "", blk.runs, isLegacy);
    frag.appendChild(pDiv);
  }

  surface.textContent = "";
  surface.appendChild(frag);
  return true;
}

function clearPrintSurface() {
  const surface = $("printSurface");
  if (surface) {
    surface.textContent = "";
    surface.classList.remove("legacy-font");
    surface.lang = "";
  }
  const styleEl = $("dynamicPrintStyle");
  if (styleEl) styleEl.textContent = "";
}

let activePrintRestore = null;

function beginLightPrintMode(baseTitle) {
  const rootEl = document.documentElement;
  if (activePrintRestore) return activePrintRestore;
  const prevTheme = rootEl.dataset.theme || "";
  const prevColorScheme = rootEl.style.colorScheme || "";
  const prevDocTitle = document.title;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const prevMetaColor = themeMeta ? themeMeta.content : "";

  rootEl.dataset.theme = "light";
  rootEl.style.colorScheme = "light";
  rootEl.classList.add("printing-pdf");
  if (themeMeta) themeMeta.content = "#ffffff";
  if (baseTitle) document.title = baseTitle;

  const restore = () => {
    if (activePrintRestore !== restore) return;
    activePrintRestore = null;
    rootEl.classList.remove("printing-pdf");
    if (prevTheme) rootEl.dataset.theme = prevTheme;
    else delete rootEl.dataset.theme;
    rootEl.style.colorScheme = prevColorScheme;
    if (themeMeta && prevMetaColor) themeMeta.content = prevMetaColor;
    document.title = prevDocTitle;
    clearPrintSurface();
  };
  activePrintRestore = restore;
  return restore;
}

const PDF_MIME = "application/pdf";
const PDF_A4_W_PT = 595.28;
const PDF_A4_H_PT = 841.89;
const PDF_RENDER_SCALE = 3; // 216 DPI crisp vector-like text & borders
const PDF_UNI_FONT_STACK = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Nirmala UI", "Mangal", "Noto Sans Devanagari", "Kohinoor Devanagari", sans-serif';
const PDF_LEG_FONT_STACK = '"DevLys 010", sans-serif';
const PDF_LATIN_FONT_STACK = 'Calibri, "Carlito", "Segoe UI", Roboto, sans-serif';
const PDF_COMBINING_MARK_RE = /[\u0300-\u036F\u0900-\u0903\u093A-\u094F\u0951-\u0957\u0962-\u0963\u200C\u200D\uFE00-\uFE0F]/;

function getPdfRunSpec(run, isLegacy, scale) {
  const pt = (run && run.sz != null) ? run.sz : DEFAULT_DOC_SIZE_PT;
  const isLat = Boolean(run && run.lat);
  const effPt = (isLegacy && !isLat) ? (pt * devlysOpticalScale) : pt;
  const family = isLegacy ? (isLat ? PDF_LATIN_FONT_STACK : PDF_LEG_FONT_STACK) : PDF_UNI_FONT_STACK;
  const weight = (run && run.b) ? "700" : "400";
  const style = (run && run.i) ? "italic" : "normal";
  const fontCss = `${style} ${weight} ${(effPt * scale).toFixed(2)}px ${family}`;
  const extraSpacePt = (isLegacy && !isLat) ? (devlysWordSpacingEm * effPt) : 0;
  return {
    pt,
    effPt,
    fontCss,
    extraSpacePt,
    b: Boolean(run && run.b),
    i: Boolean(run && run.i),
    u: (run && (run.u === "single" || run.u === "double")) ? run.u : null,
    lat: isLat
  };
}

function measurePdfAtomPt(ctx, text, spec, scale) {
  if (!text) return 0;
  ctx.font = spec.fontCss;
  let wPt = ctx.measureText(text).width / scale;
  if (spec.extraSpacePt !== 0) {
    let sp = 0;
    for (let i = 0; i < text.length; i++) {
      if (text.charCodeAt(i) === 32) sp++;
    }
    if (sp > 0) wPt = Math.max(0.5 * sp, wPt + sp * spec.extraSpacePt);
  }
  return wPt;
}

function drawPdfAtomText(ctx, text, xPt, baselineYPt, spec, scale) {
  if (!text) return;
  ctx.font = spec.fontCss;
  ctx.fillStyle = "#000000";
  if (spec.extraSpacePt === 0 || text.indexOf(" ") === -1) {
    ctx.fillText(text, xPt * scale, baselineYPt * scale);
    return;
  }
  const baseSpPt = ctx.measureText(" ").width / scale;
  const adjSpPt = Math.max(0.5, baseSpPt + spec.extraSpacePt);
  let curX = xPt;
  const parts = text.split(/( +)/);
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;
    if (part.charCodeAt(0) === 32) {
      curX += part.length * adjSpPt;
    } else {
      ctx.fillText(part, curX * scale, baselineYPt * scale);
      curX += ctx.measureText(part).width / scale;
    }
  }
}

function splitStringToGraphemeClusters(str) {
  const clusters = [];
  let i = 0;
  while (i < str.length) {
    let end = i + 1;
    const code = str.charCodeAt(i);
    if (code >= 0xD800 && code <= 0xDBFF && end < str.length) {
      end += 1;
    }
    while (end < str.length) {
      const ch = str[end];
      if (PDF_COMBINING_MARK_RE.test(ch)) {
        end += 1;
        // Keep halant (\u094D) + following consonant together when possible? Break safely after combining marks
      } else {
        break;
      }
    }
    clusters.push(str.slice(i, end));
    i = end;
  }
  return clusters;
}

function buildStyledSegmentsForPdfLine(text, runs, isLegacy, scale) {
  const src = String(text || "");
  if (!src) return [];
  const runList = Array.isArray(runs) ? runs : [];
  const segs = [];
  let cursor = 0;
  for (let i = 0; i < runList.length; i++) {
    const r = runList[i];
    if (r.s > cursor) {
      segs.push({
        text: src.slice(cursor, r.s).replace(/\t/g, "    "),
        spec: getPdfRunSpec(null, isLegacy, scale)
      });
    }
    segs.push({
      text: src.slice(r.s, r.e).replace(/\t/g, "    "),
      spec: getPdfRunSpec(r, isLegacy, scale)
    });
    cursor = r.e;
  }
  if (cursor < src.length) {
    segs.push({
      text: src.slice(cursor).replace(/\t/g, "    "),
      spec: getPdfRunSpec(null, isLegacy, scale)
    });
  }
  return segs;
}

function layoutPdfStyledLines(ctx, text, runs, isLegacy, scale, firstLineMaxW, contLineMaxW, allowWrap = true, lineMult = UNICODE_EDITOR_LINE_HEIGHT) {
  const segs = buildStyledSegmentsForPdfLine(text, runs, isLegacy, scale);
  if (!segs.length) {
    const defPt = DEFAULT_DOC_SIZE_PT;
    return [{
      atoms: [],
      widthPt: 0,
      maxPt: defPt,
      heightPt: defPt * lineMult,
      isLast: true
    }];
  }

  // Group into tokens: each space is its own { isSpace: true }, adjacent non-space runs form an unbreakable word group
  const tokens = [];
  let curWord = null;
  const flushWord = () => {
    if (curWord && curWord.atoms.length) {
      tokens.push(curWord);
    }
    curWord = null;
  };

  for (let i = 0; i < segs.length; i++) {
    const seg = segs[i];
    const parts = seg.text.split(/( +)/);
    for (let j = 0; j < parts.length; j++) {
      const p = parts[j];
      if (!p) continue;
      if (p.charCodeAt(0) === 32) {
        flushWord();
        const oneSpW = measurePdfAtomPt(ctx, " ", seg.spec, scale);
        for (let s = 0; s < p.length; s++) {
          tokens.push({
            isSpace: true,
            widthPt: oneSpW,
            atoms: [{ text: " ", spec: seg.spec, widthPt: oneSpW, isSpace: true }]
          });
        }
      } else {
        const wPt = measurePdfAtomPt(ctx, p, seg.spec, scale);
        if (!curWord) curWord = { isSpace: false, widthPt: 0, atoms: [] };
        curWord.atoms.push({ text: p, spec: seg.spec, widthPt: wPt, isSpace: false });
        curWord.widthPt += wPt;
      }
    }
  }
  flushWord();

  const finalizeLine = (atoms, isLast) => {
    const list = atoms.slice();
    if (!isLast) {
      while (list.length > 0 && list[list.length - 1].isSpace) {
        list.pop();
      }
    }
    let w = 0;
    let maxPt = DEFAULT_DOC_SIZE_PT;
    for (let i = 0; i < list.length; i++) {
      w += list[i].widthPt;
      if (list[i].spec.pt > maxPt) maxPt = list[i].spec.pt;
    }
    return {
      atoms: list,
      widthPt: w,
      maxPt,
      heightPt: maxPt * lineMult,
      isLast
    };
  };

  if (!allowWrap) {
    const allAtoms = [];
    for (let i = 0; i < tokens.length; i++) {
      for (let k = 0; k < tokens[i].atoms.length; k++) allAtoms.push(tokens[i].atoms[k]);
    }
    return [finalizeLine(allAtoms, true)];
  }

  const lines = [];
  let curAtoms = [];
  let curW = 0;
  const getMaxW = () => Math.max(24, lines.length === 0 ? firstLineMaxW : contLineMaxW);

  const pushAtomListWithCharBreak = (wordAtoms) => {
    for (let a = 0; a < wordAtoms.length; a++) {
      const atom = wordAtoms[a];
      const clusters = splitStringToGraphemeClusters(atom.text);
      let chunk = "";
      let chunkW = 0;
      for (let c = 0; c < clusters.length; c++) {
        const nextStr = chunk + clusters[c];
        const nextW = measurePdfAtomPt(ctx, nextStr, atom.spec, scale);
        const limit = getMaxW();
        if (curW + nextW > limit && (curAtoms.length > 0 || chunk.length > 0)) {
          if (chunk.length > 0) {
            curAtoms.push({ text: chunk, spec: atom.spec, widthPt: chunkW, isSpace: false });
            curW += chunkW;
          }
          lines.push(finalizeLine(curAtoms, false));
          curAtoms = [];
          curW = 0;
          chunk = clusters[c];
          chunkW = measurePdfAtomPt(ctx, chunk, atom.spec, scale);
        } else {
          chunk = nextStr;
          chunkW = nextW;
        }
      }
      if (chunk.length > 0) {
        curAtoms.push({ text: chunk, spec: atom.spec, widthPt: chunkW, isSpace: false });
        curW += chunkW;
      }
    }
  };

  for (let t = 0; t < tokens.length; t++) {
    const tok = tokens[t];
    const limit = getMaxW();

    if (tok.isSpace) {
      if (curW + tok.widthPt > limit && curAtoms.length > 0) {
        // Consume line-wrap boundary space cleanly if next token is non-space
        lines.push(finalizeLine(curAtoms, false));
        curAtoms = [];
        curW = 0;
        continue;
      }
      curAtoms.push(tok.atoms[0]);
      curW += tok.widthPt;
      continue;
    }

    if (curW + tok.widthPt <= limit + 0.25) {
      for (let k = 0; k < tok.atoms.length; k++) curAtoms.push(tok.atoms[k]);
      curW += tok.widthPt;
    } else if (tok.widthPt <= Math.max(24, contLineMaxW) + 0.25 && curAtoms.length > 0) {
      lines.push(finalizeLine(curAtoms, false));
      curAtoms = tok.atoms.slice();
      curW = tok.widthPt;
    } else {
      if (curAtoms.length > 0 && curW > limit * 0.85) {
        lines.push(finalizeLine(curAtoms, false));
        curAtoms = [];
        curW = 0;
      }
      pushAtomListWithCharBreak(tok.atoms);
    }
  }

  lines.push(finalizeLine(curAtoms, true));
  return lines;
}

function drawPdfStyledLine(ctx, line, leftPt, availWPt, topYPt, align, scale) {
  if (!line || !line.atoms.length) return;
  const baselineY = topYPt + line.maxPt * 1.08;
  let x = leftPt;
  let extraPerSpace = 0;

  if (align === "center") {
    x = leftPt + Math.max(0, (availWPt - line.widthPt) / 2);
  } else if (align === "right") {
    x = leftPt + Math.max(0, availWPt - line.widthPt);
  } else if (align === "justify" && !line.isLast) {
    // Count internal inter-word spaces (skip leading indentation spaces)
    let firstNonSp = 0;
    while (firstNonSp < line.atoms.length && line.atoms[firstNonSp].isSpace) firstNonSp++;
    let spaceCount = 0;
    for (let i = firstNonSp; i < line.atoms.length; i++) {
      if (line.atoms[i].isSpace) spaceCount++;
    }
    const gap = availWPt - line.widthPt;
    if (spaceCount > 0 && gap > 0.2 && gap < availWPt * 0.45) {
      extraPerSpace = gap / spaceCount;
    }
  }

  let sawNonSpace = false;
  for (let i = 0; i < line.atoms.length; i++) {
    const atom = line.atoms[i];
    if (!atom.isSpace) sawNonSpace = true;
    const drawW = atom.widthPt + ((atom.isSpace && sawNonSpace) ? extraPerSpace : 0);

    if (!atom.isSpace) {
      drawPdfAtomText(ctx, atom.text, x, baselineY, atom.spec, scale);
    }

    if (atom.spec.u === "single" || atom.spec.u === "double") {
      const lw = Math.max(0.65, atom.spec.pt * 0.06);
      ctx.fillStyle = "#000000";
      const y1 = baselineY + atom.spec.pt * 0.16;
      ctx.fillRect(x * scale, y1 * scale, Math.max(0.5, drawW) * scale, lw * scale);
      if (atom.spec.u === "double") {
        const y2 = y1 + Math.max(1.35, lw * 2.1);
        ctx.fillRect(x * scale, y2 * scale, Math.max(0.5, drawW) * scale, lw * scale);
      }
    }
    x += drawW;
  }
}

function buildPdfBytesFromJpegPages(pageImages) {
  const chunks = [];
  let byteLen = 0;
  const pushAscii = str => {
    const arr = new Uint8Array(str.length);
    for (let i = 0; i < str.length; i++) arr[i] = str.charCodeAt(i) & 0xFF;
    chunks.push(arr);
    byteLen += arr.length;
  };
  const pushBytes = u8 => {
    chunks.push(u8);
    byteLen += u8.length;
  };

  const count = pageImages.length;
  const totalObjs = 2 + count * 3;
  const offsets = new Array(totalObjs + 1).fill(0);

  pushAscii("%PDF-1.4\n");
  pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

  offsets[1] = byteLen;
  pushAscii("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  const kids = [];
  for (let i = 0; i < count; i++) kids.push(`${3 + i * 3} 0 R`);
  offsets[2] = byteLen;
  pushAscii(`2 0 obj\n<< /Type /Pages /Kids [${kids.join(" ")}] /Count ${count} >>\nendobj\n`);

  for (let i = 0; i < count; i++) {
    const pg = pageImages[i];
    const pageId = 3 + i * 3;
    const imgId = 4 + i * 3;
    const cntId = 5 + i * 3;
    const wPtS = pg.widthPt.toFixed(2);
    const hPtS = pg.heightPt.toFixed(2);

    offsets[pageId] = byteLen;
    pushAscii(
      `${pageId} 0 obj\n` +
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${wPtS} ${hPtS}] ` +
      `/Resources << /XObject << /Im0 ${imgId} 0 R >> >> /Contents ${cntId} 0 R >>\n` +
      `endobj\n`
    );

    offsets[imgId] = byteLen;
    pushAscii(
      `${imgId} 0 obj\n` +
      `<< /Type /XObject /Subtype /Image /Width ${pg.widthPx} /Height ${pg.heightPx} ` +
      `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pg.jpegBytes.length} >>\n` +
      `stream\n`
    );
    pushBytes(pg.jpegBytes);
    pushAscii("\nendstream\nendobj\n");

    const streamTxt = `q\n${wPtS} 0 0 ${hPtS} 0 0 cm\n/Im0 Do\nQ\n`;
    offsets[cntId] = byteLen;
    pushAscii(
      `${cntId} 0 obj\n` +
      `<< /Length ${streamTxt.length} >>\n` +
      `stream\n${streamTxt}endstream\nendobj\n`
    );
  }

  const xrefOff = byteLen;
  pushAscii(`xref\n0 ${totalObjs + 1}\n`);
  pushAscii("0000000000 65535 f \n");
  for (let i = 1; i <= totalObjs; i++) {
    pushAscii(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
  }
  pushAscii(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOff}\n%%EOF\n`);

  const out = new Uint8Array(byteLen);
  let pos = 0;
  for (let i = 0; i < chunks.length; i++) {
    out.set(chunks[i], pos);
    pos += chunks[i].length;
  }
  return out;
}

function canvasToJpegUint8Array(canvas, quality = 0.94) {
  const dataUrl = canvas.toDataURL("image/jpeg", quality);
  const commaIdx = dataUrl.indexOf(",");
  const b64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
  const binStr = atob(b64);
  const u8 = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) {
    u8[i] = binStr.charCodeAt(i) & 0xFF;
  }
  return u8;
}

async function buildPdfBlob(text, isLegacy, latinSpans, richDoc) {
  if (document.fonts && document.fonts.status !== "loaded" && document.fonts.ready) {
    try {
      await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]);
    } catch (e) {}
  }
  calibrateEditorDevlysMetrics(false);

  const payload = buildPdfBlocksPayload(text, isLegacy, latinSpans, richDoc);
  const margins = normalizeDocMargins(payload.margins);
  const scale = PDF_RENDER_SCALE;
  const pageWPx = Math.round(PDF_A4_W_PT * scale);
  const pageHPx = Math.round(PDF_A4_H_PT * scale);
  const contentLeft = margins.left;
  const contentRight = PDF_A4_W_PT - margins.right;
  const contentW = Math.max(60, contentRight - contentLeft);
  const pageTopY = margins.top;
  const pageBottomY = PDF_A4_H_PT - margins.bottom;

  const pageImages = [];
  let canvas = null;
  let ctx = null;
  let curY = pageTopY;

  const startNewPage = () => {
    if (canvas) {
      pageImages.push({
        jpegBytes: canvasToJpegUint8Array(canvas, 0.94),
        widthPx: pageWPx,
        heightPx: pageHPx,
        widthPt: PDF_A4_W_PT,
        heightPt: PDF_A4_H_PT
      });
      // Release GPU/RAM backing store immediately before allocating next page
      canvas.width = 0;
      canvas.height = 0;
    }
    canvas = document.createElement("canvas");
    canvas.width = pageWPx;
    canvas.height = pageHPx;
    ctx = canvas.getContext("2d", { alpha: false });
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, pageWPx, pageHPx);
    ctx.fillStyle = "#000000";
    ctx.textBaseline = "alphabetic";
    curY = pageTopY;
  };

  startNewPage();

  const items = (Array.isArray(payload.items) && payload.items.length)
    ? payload.items
    : (payload.blocks || []).map(b => ({ type: "p", ...b }));

  const drawParagraphItem = (it) => {
    const sb = Number(it.sb) || 0;
    if (sb > 0) {
      if (curY > pageTopY + 0.5 && curY + sb > pageBottomY - 12) {
        startNewPage();
      } else {
        curY += sb;
      }
    }
    const il = Math.max(0, Number(it.il) || 0);
    const ir = Math.max(0, Number(it.ir) || 0);
    const fi = Number(it.fi) || 0;
    const pLeft = Math.min(contentRight - 24, contentLeft + il);
    const pRight = Math.max(pLeft + 24, contentRight - ir);
    const firstLeft = Math.max(contentLeft, Math.min(pRight - 24, pLeft + fi));
    const firstAvailW = Math.max(24, pRight - firstLeft);
    const contAvailW = Math.max(24, pRight - pLeft);
    const hasRule = VALID_RULES.has(it.rule);
    const lineMult = hasRule ? 1.22 : UNICODE_EDITOR_LINE_HEIGHT;
    const align = VALID_ALIGNS.has(it.align) ? it.align : "left";

    const lines = layoutPdfStyledLines(ctx, it.text || "", it.runs, isLegacy, scale, firstAvailW, contAvailW, true, lineMult);
    for (let li = 0; li < lines.length; li++) {
      const ln = lines[li];
      const ruleExtra = (hasRule && li === lines.length - 1) ? 4.0 : 0;
      if (curY + ln.heightPt + ruleExtra > pageBottomY && curY > pageTopY + 0.5) {
        startNewPage();
      }
      const lineX = li === 0 ? firstLeft : pLeft;
      const lineW = li === 0 ? firstAvailW : contAvailW;
      drawPdfStyledLine(ctx, ln, lineX, lineW, curY, align, scale);
      curY += ln.heightPt;
    }

    if (hasRule) {
      ctx.fillStyle = "#000000";
      const ruleY = curY + 0.4;
      if (it.rule === "single") {
        ctx.fillRect(pLeft * scale, ruleY * scale, Math.max(10, pRight - pLeft) * scale, 0.85 * scale);
      } else if (it.rule === "double") {
        ctx.fillRect(pLeft * scale, ruleY * scale, Math.max(10, pRight - pLeft) * scale, 0.85 * scale);
        ctx.fillRect(pLeft * scale, (ruleY + 1.9) * scale, Math.max(10, pRight - pLeft) * scale, 0.85 * scale);
      }
      curY += 3.6;
    }
  };

  const drawTableItem = (tbl) => {
    const gInfo = buildTableGrid(tbl);
    const colCount = gInfo.colCount;
    const rowCount = gInfo.rowCount;
    if (colCount <= 0 || rowCount <= 0) return;

    // 1. Compute column widths in pt
    let colWidthsPt;
    if (Array.isArray(tbl.colWidths) && tbl.colWidths.length === colCount) {
      const normPcts = normalizeColWidths(tbl.colWidths, colCount) || getEffectiveColWidths(null, colCount);
      colWidthsPt = normPcts.map(p => (p / 100) * contentW);
    } else if (tbl.hasNowrap) {
      const maxColNeed = new Array(colCount).fill(28);
      for (let i = 0; i < gInfo.entries.length; i++) {
        const en = gInfo.entries[i];
        if (en.cell.colspan > 1) continue;
        const cLines = String(en.cell.text || "").split("\n");
        let off = 0;
        for (let li = 0; li < cLines.length; li++) {
          const lt = cLines[li];
          const lRuns = [];
          const cRuns = en.cell.runs || [];
          for (let k = 0; k < cRuns.length; k++) {
            if (cRuns[k].e <= off || cRuns[k].s >= off + lt.length) continue;
            lRuns.push({ ...cRuns[k], s: Math.max(0, cRuns[k].s - off), e: Math.min(lt.length, cRuns[k].e - off) });
          }
          const laid = layoutPdfStyledLines(ctx, lt, lRuns, isLegacy, scale, 9999, 9999, false, UNICODE_EDITOR_LINE_HEIGHT);
          if (laid[0] && laid[0].widthPt + 12 > maxColNeed[en.c0]) {
            maxColNeed[en.c0] = laid[0].widthPt + 12;
          }
          off += lt.length + 1;
        }
      }
      const totalNeed = maxColNeed.reduce((a, b) => a + b, 0) || contentW;
      colWidthsPt = maxColNeed.map(w => (w / totalNeed) * contentW);
    } else {
      colWidthsPt = new Array(colCount).fill(contentW / colCount);
    }

    const colX = new Array(colCount + 1);
    colX[0] = contentLeft;
    for (let c = 0; c < colCount; c++) {
      colX[c + 1] = colX[c] + colWidthsPt[c];
    }

    const padX = 5.0;
    const padY = 3.5;

    // 2. Lay out every cell & compute row heights in pt
    const cellLayouts = new Map();
    const rowHeightsPt = new Array(rowCount).fill(18);
    for (let r = 0; r < rowCount; r++) {
      if (Array.isArray(tbl.rowHeights) && Number(tbl.rowHeights[r]) >= 14) {
        rowHeightsPt[r] = Math.max(18, Number(tbl.rowHeights[r]));
      }
    }

    for (let i = 0; i < gInfo.entries.length; i++) {
      const en = gInfo.entries[i];
      const cellW = colX[en.c1 + 1] - colX[en.c0];
      const innerW = Math.max(12, cellW - padX * 2);
      const allowWrap = en.cell.wrap !== false;
      const cLines = String(en.cell.text || "").split("\n");
      const allLaid = [];
      let totalTextH = 0;
      let off = 0;
      for (let li = 0; li < cLines.length; li++) {
        const lt = cLines[li];
        const lRuns = [];
        const cRuns = en.cell.runs || [];
        for (let k = 0; k < cRuns.length; k++) {
          const rn = cRuns[k];
          if (rn.e <= off || rn.s >= off + lt.length) continue;
          lRuns.push({ ...rn, s: Math.max(0, rn.s - off), e: Math.min(lt.length, rn.e - off) });
        }
        const laid = layoutPdfStyledLines(ctx, lt, lRuns, isLegacy, scale, innerW, innerW, allowWrap, UNICODE_EDITOR_LINE_HEIGHT);
        for (let m = 0; m < laid.length; m++) {
          allLaid.push(laid[m]);
          totalTextH += laid[m].heightPt;
        }
        off += lt.length + 1;
      }
      const needH = Math.max(18, totalTextH + padY * 2);
      cellLayouts.set(en, { lines: allLaid, textH: totalTextH, needH, cellW, innerW });
      if (en.r0 === en.r1) {
        if (needH > rowHeightsPt[en.r0]) rowHeightsPt[en.r0] = needH;
      }
    }

    // Distribute extra height needed by multi-row rowspan cells onto their final row
    for (let i = 0; i < gInfo.entries.length; i++) {
      const en = gInfo.entries[i];
      if (en.r1 > en.r0) {
        const info = cellLayouts.get(en);
        let spanSum = 0;
        for (let r = en.r0; r <= en.r1; r++) spanSum += rowHeightsPt[r];
        if (info && info.needH > spanSum) {
          rowHeightsPt[en.r1] += (info.needH - spanSum);
        }
      }
    }

    // 3. Paginate table rows into contiguous page slices so rowspans & borders stay crisp
    curY += 4.0;
    let rStart = 0;
    while (rStart < rowCount) {
      const availOnPage = pageBottomY - curY;
      // Find how many rows fit on current page
      let rEnd = rStart;
      let accH = 0;
      while (rEnd < rowCount) {
        const nextH = rowHeightsPt[rEnd];
        if (rEnd > rStart && accH + nextH > availOnPage) break;
        if (rEnd === rStart && nextH > availOnPage && curY > pageTopY + 0.5) {
          break;
        }
        accH += nextH;
        rEnd++;
      }

      if (rEnd === rStart) {
        startNewPage();
        continue;
      }

      // Compute Y positions for rows [rStart .. rEnd - 1]
      const rowY = {};
      let yCursor = curY;
      for (let r = rStart; r < rEnd; r++) {
        rowY[r] = yCursor;
        yCursor += rowHeightsPt[r];
      }
      rowY[rEnd] = yCursor;

      // Draw all cells intersecting [rStart .. rEnd - 1]
      ctx.lineWidth = 0.75 * scale;
      ctx.strokeStyle = "#000000";

      for (let i = 0; i < gInfo.entries.length; i++) {
        const en = gInfo.entries[i];
        if (en.r1 < rStart || en.r0 >= rEnd) continue;
        const visR0 = Math.max(en.r0, rStart);
        const visR1 = Math.min(en.r1, rEnd - 1);
        const cx = colX[en.c0];
        const cy = rowY[visR0];
        const cw = colX[en.c1 + 1] - cx;
        const ch = rowY[visR1 + 1] - cy;

        // Draw cell text on the slice where the cell originates (en.r0 === visR0)
        if (en.r0 === visR0) {
          const info = cellLayouts.get(en);
          if (info && info.lines.length) {
            const align = VALID_ALIGNS.has(en.cell.align) ? en.cell.align : "left";
            const valign = VALID_VALIGNS.has(en.cell.valign) ? en.cell.valign : "top";
            let textY = cy + padY;
            if (valign === "middle") {
              textY = cy + Math.max(padY, (ch - info.textH) / 2);
            } else if (valign === "bottom") {
              textY = cy + Math.max(padY, ch - padY - info.textH);
            }
            ctx.save();
            ctx.beginPath();
            ctx.rect((cx + 0.5) * scale, (cy + 0.5) * scale, Math.max(1, cw - 1) * scale, Math.max(1, ch - 1) * scale);
            ctx.clip();
            for (let li = 0; li < info.lines.length; li++) {
              const ln = info.lines[li];
              drawPdfStyledLine(ctx, ln, cx + padX, info.innerW, textY, align, scale);
              textY += ln.heightPt;
            }
            ctx.restore();
          }
        }

        // Draw crisp 0.75pt cell border around exact merged rectangle
        ctx.strokeRect(
          Math.round(cx * scale) + 0.5,
          Math.round(cy * scale) + 0.5,
          Math.max(1, Math.round(cw * scale)),
          Math.max(1, Math.round(ch * scale))
        );
      }

      curY = yCursor;
      rStart = rEnd;
      if (rStart < rowCount) {
        startNewPage();
      }
    }
    curY += 4.0;
  };

  for (let ii = 0; ii < items.length; ii++) {
    const it = items[ii];
    if (it.type === "pagebreak") {
      startNewPage();
    } else if (it.type === "table") {
      drawTableItem(it);
    } else {
      drawParagraphItem(it);
    }
  }

  // Finalize the last page
  if (canvas) {
    pageImages.push({
      jpegBytes: canvasToJpegUint8Array(canvas, 0.94),
      widthPx: pageWPx,
      heightPx: pageHPx,
      widthPt: PDF_A4_W_PT,
      heightPt: PDF_A4_H_PT
    });
    canvas.width = 0;
    canvas.height = 0;
    canvas = null;
    ctx = null;
  }

  const pdfBytes = buildPdfBytesFromJpegPages(pageImages);
  return new Blob([pdfBytes], { type: PDF_MIME });
}

async function savePdfInBrowser(filename, text, isLegacy, latinSpans, richDoc) {
  const blob = await buildPdfBlob(text, isLegacy, latinSpans, richDoc);
  if (typeof window.showSaveFilePicker === "function") {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: filename,
        types: [{
          description: "PDF Document",
          accept: { [PDF_MIME]: [".pdf"] }
        }]
      });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      return { ok: true, filename: handle.name || filename, handle };
    } catch (err) {
      if (err && err.name === "AbortError") {
        return { ok: false, cancelled: true };
      }
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return { ok: true, filename };
}

async function confirmSaveFile() {
  if (isSavingFile) return;
  const payload = getSavePayload();
  const hasStruct = Boolean(payload.richDoc && docHasStructuredItems(payload.richDoc));
  if (!payload.text.trim() && !hasStruct) {
    flash("Nothing to save");
    return;
  }

  const fmt = (saveSelectedFormat === "pdf" || saveSelectedFormat === "docx" || saveSelectedFormat === "template")
    ? saveSelectedFormat
    : "txt";
  const rawName = $("saveFileName") ? $("saveFileName").value : "";

  // Silently keep Recent drafts backed up too
  if (saveModalContext === "editor") {
    const val = payload.text;
    if (val.trim()) {
      if (payload.isLegacy) {
        saveRecentDraft(val, convertDevlysToUnicodeWithSpans(val, payload.latinSpans), payload.latinSpans);
      } else {
        const res = convertUnicodeToDevlysWithSpans(val);
        saveRecentDraft(res.text, val, res.spans);
      }
    }
  } else {
    saveDraft();
    saveRecentDraft();
  }

  const wantAutoSave = Boolean(
    saveModalContext === "editor" &&
    $("saveAutoSaveCheck") &&
    $("saveAutoSaveCheck").checked
  );

  // Save as Template option directly inside Quick Save modal
  if (fmt === "template") {
    const record = buildCustomTemplateRecord(rawName, payload);
    let list = loadCustomTemplates().filter(t => t.name.toLowerCase() !== record.name.toLowerCase());
    list.unshift(record);
    if (list.length > MAX_CUSTOM_TEMPLATES) list = list.slice(0, MAX_CUSTOM_TEMPLATES);
    persistCustomTemplates(list);
    renderCustomTemplatesMenu();

    const exportChk = $("saveTemplateExportFile");
    const shouldExportFile = Boolean(exportChk && exportChk.checked);
    if (!shouldExportFile) {
      if (wantAutoSave) {
        linkEditorAutoSaveSession({
          kind: "template",
          ext: "template",
          label: `Template "${record.name}"`,
          templateId: record.id,
          templateName: record.name,
          templateExportHandle: null
        });
      }
      closeSaveModal(true);
      flash(wantAutoSave ? `Saved template "${record.name}" · AutoSave On` : `Saved template "${record.name}"`);
      return;
    }

    isSavingFile = true;
    syncSaveModalUI();
    try {
      const res = await exportTemplateFileToStorage(record);
      if (wantAutoSave) {
        linkEditorAutoSaveSession({
          kind: "template",
          ext: "template",
          label: `Template "${record.name}"`,
          templateId: record.id,
          templateName: record.name,
          templateExportHandle: (res && res.handle) ? res.handle : null
        });
      }
      closeSaveModal(true);
      if (res && res.ok) {
        flash(wantAutoSave
          ? `Saved template & file · AutoSave On`
          : `Saved template & file (${res.filename || (record.name + ".rktemplate.json")})`);
      } else {
        flash(wantAutoSave
          ? `Saved "${record.name}" · AutoSave On`
          : `Saved "${record.name}" in Templates menu`);
      }
    } catch (err) {
      if (wantAutoSave) {
        linkEditorAutoSaveSession({
          kind: "template",
          ext: "template",
          label: `Template "${record.name}"`,
          templateId: record.id,
          templateName: record.name,
          templateExportHandle: null
        });
      }
      closeSaveModal(true);
      flash(wantAutoSave
        ? `Saved "${record.name}" · AutoSave On`
        : `Saved "${record.name}" in Templates menu`);
    } finally {
      isSavingFile = false;
      syncSaveModalUI();
    }
    return;
  }

  const ext = fmt;
  const baseName = sanitizeSaveBaseName(rawName, ext);
  const fullFilename = `${baseName}.${ext}`;
  const exportTxt = buildPlainTextForExport(payload.text, payload.richDoc);

  isSavingFile = true;
  syncSaveModalUI();
  try {
    let result;
    const exportDoc = (payload.richDoc && payload.richDoc.text === payload.text)
      ? payload.richDoc
      : createPlainRichDoc(payload.text);
    if (ext === "docx") {
      result = await saveDocxInBrowser(fullFilename, exportDoc, payload.isLegacy, payload.latinSpans);
    } else if (window.AndroidFileSaver) {
      if (ext === "pdf") {
        const pdfPayload = buildPdfBlocksPayload(payload.text, payload.isLegacy, payload.latinSpans, payload.richDoc);
        result = await window.AndroidFileSaver.savePdf(fullFilename, payload.text, payload.isLegacy, payload.latinSpans, pdfPayload);
      } else {
        result = await window.AndroidFileSaver.saveTxt(fullFilename, exportTxt);
      }
    } else if (ext === "pdf") {
      result = await savePdfInBrowser(fullFilename, payload.text, payload.isLegacy, payload.latinSpans, payload.richDoc);
    } else {
      result = await saveTxtInBrowser(fullFilename, exportTxt);
    }

    if (result && result.ok) {
      const savedLabel = result.filename || fullFilename;
      if (wantAutoSave) {
        const hasDirectHandle = Boolean(result.handle && (ext === "txt" || ext === "docx" || ext === "pdf"));
        linkEditorAutoSaveSession({
          kind: hasDirectHandle ? "file" : "draft",
          ext,
          label: hasDirectHandle ? savedLabel : `${baseName} (Draft)`,
          fileHandle: hasDirectHandle ? result.handle : null
        });
      }
      closeSaveModal(true);
      if (wantAutoSave) {
        const modeTxt = (result.handle && (ext === "txt" || ext === "docx" || ext === "pdf"))
          ? `Saved ${savedLabel} · AutoSave On`
          : `Saved ${savedLabel} · AutoSave On (Draft)`;
        flash(modeTxt);
      } else {
        flash(`Saved ${savedLabel}`);
      }
    } else if (result && result.cancelled) {
      // User cancelled system file picker — keep Save modal open so they can retry or switch format
    } else {
      flash((result && result.error) ? `Save failed: ${result.error}` : "Could not save file");
    }
  } catch (err) {
    flash("Could not save file");
  } finally {
    isSavingFile = false;
    syncSaveModalUI();
  }
}

function buildStandardTemplatePayload(templateId, targetField) {
  const tpl = STANDARD_TEMPLATES[templateId] || STANDARD_TEMPLATES.official_order;
  const srcField = tpl.field === "unicode_text" ? "unicode_text" : "legacy_text";
  const baseDoc = normalizeRichDoc(cloneRichDoc(tpl.richDoc));

  if (targetField !== srcField) {
    const conv = convertRichDocScript(baseDoc, srcField, []);
    const firstNl = conv.doc.text.indexOf("\n");
    return {
      doc: conv.doc,
      latinSpans: targetField === "legacy_text" ? conv.latinSpans : [],
      caretPos: firstNl === -1 ? conv.doc.text.length : firstNl
    };
  }
  const firstNl = baseDoc.text.indexOf("\n");
  return {
    doc: baseDoc,
    latinSpans: [],
    caretPos: firstNl === -1 ? baseDoc.text.length : firstNl
  };
}

function applyStandardTemplateInEditor(templateId = "official_order", options = {}) {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  const fullEditor = $("fullEditor");
  if (!fullEditor) return;

  const prevText = getEditorText();
  const hadContent = Boolean(prevText.trim());
  if (hadContent && !options.fromWorkspace) {
    saveEditorDraftSnapshot();
  }
  editorHistory.flush(() => captureEditorState());

  const targetField = activeField === "unicode_text" ? "unicode_text" : "legacy_text";
  const payload = buildStandardTemplatePayload(templateId, targetField);
  const scroller = getEditorScroller();

  preComposeEditorState = null;
  editorTypingFormat = null;
  activeTableCellRef = null;
  editingTableCellRef = null;
  selectedTableRange = null;
  tableDragAnchor = null;
  clearPendingFormatSel();
  isProgrammaticEdit = true;
  try {
    editorLatinSpans = targetField === "legacy_text" ? payload.latinSpans : [];
    editorMargins = normalizeDocMargins(payload.doc.margins);
    applyEditorFieldUI(targetField, "editor");
    renderEditorRichDoc(payload.doc, targetField === "legacy_text", editorLatinSpans);
    if (scroller) {
      scroller.scrollTop = 0;
      scroller.scrollLeft = 0;
    }
    lastEditorSel = { start: payload.caretPos, end: payload.caretPos };
    if (!isTouchDevice() && window.innerWidth >= 900) {
      if (safeFocusElement(fullEditor)) setEditorSelectionOffsets(payload.caretPos, payload.caretPos);
    }
    syncKnownEditorState();
    editorCount();
    syncFormatToolbarState();
    renderEditorRulers(true);
    if (isEditorFindOpen()) updateEditorFindMatches(false);
  } finally {
    isProgrammaticEdit = false;
  }

  commitEditorSnapshot();
  if (hadContent && !options.fromWorkspace) {
    flash("Standard template loaded", {
      actionLabel: "Undo",
      onAction: () => {
        hideToast();
        performEditorUndo(false);
      },
      duration: 4200
    });
  } else {
    flash("Standard template loaded");
  }
}

function openStandardTemplateFromWorkspace(templateId = "official_order") {
  const activeId = (document.activeElement && (document.activeElement.id === "legacy_text" || document.activeElement.id === "unicode_text"))
    ? document.activeElement.id
    : (lastMasterPane || "legacy_text");
  openEditor(activeId);
  applyStandardTemplateInEditor(templateId, { fromWorkspace: true });
}

function loadCustomTemplates() {
  try {
    const raw = localStorage.getItem(CUSTOM_TEMPLATES_KEY);
    const list = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(list)) return [];
    return list.filter(t => t && typeof t === "object" && typeof t.name === "string" && t.richDoc && typeof t.richDoc.text === "string");
  } catch (e) {
    return [];
  }
}

function persistCustomTemplates(list) {
  try {
    if (!Array.isArray(list) || list.length === 0) {
      localStorage.removeItem(CUSTOM_TEMPLATES_KEY);
    } else {
      localStorage.setItem(CUSTOM_TEMPLATES_KEY, JSON.stringify(list.slice(0, MAX_CUSTOM_TEMPLATES)));
    }
  } catch (e) {}
}

function sanitizeTemplateName(raw) {
  const clean = String(raw || "").replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 64);
  if (clean) return clean;
  const d = new Date();
  const pad = n => String(n).padStart(2, "0");
  return `Template ${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function suggestTemplateNameFromDoc(text, isLegacyOverride = null) {
  const lines = String(text || "").split(/\r?\n/);
  const isLeg = isLegacyOverride !== null ? Boolean(isLegacyOverride) : (activeField === "legacy_text");
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t) continue;
    const display = (isLeg && typeof devlysToUnicode === "function" && !HAS_DEVANAGARI_RE.test(t))
      ? devlysToUnicode(t).trim()
      : t;
    const clean = display.replace(/[:%\-–—.]+$/g, "").trim().slice(0, 44);
    if (clean) return clean;
  }
  return sanitizeTemplateName("");
}

function buildCustomTemplateRecord(name, payloadOverride = null) {
  let doc;
  let field;
  let latinSpans;
  if (payloadOverride && typeof payloadOverride === "object") {
    field = payloadOverride.isLegacy ? "legacy_text" : "unicode_text";
    doc = (payloadOverride.richDoc && payloadOverride.richDoc.text === payloadOverride.text)
      ? payloadOverride.richDoc
      : createPlainRichDoc(payloadOverride.text);
    latinSpans = field === "legacy_text" ? normalizeLatinSpans(payloadOverride.latinSpans, doc.text.length) : [];
  } else {
    flushPendingEditorCompositionUpgrade();
    doc = extractEditorRichDoc();
    field = activeField === "legacy_text" ? "legacy_text" : "unicode_text";
    latinSpans = field === "legacy_text" ? normalizeLatinSpans(editorLatinSpans, doc.text.length) : [];
  }
  return {
    format: "rajyakaryahindi-template",
    version: 1,
    id: "tpl_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
    name: sanitizeTemplateName(name),
    field,
    richDoc: cloneRichDoc(doc),
    latinSpans,
    ts: Date.now()
  };
}

async function exportTemplateFileToStorage(record) {
  if (!record || !record.richDoc) return { ok: false, error: "Invalid template" };
  const baseName = sanitizeSaveBaseName(record.name, "json").replace(/\.rktemplate$/i, "");
  const filename = `${baseName}.rktemplate.json`;
  const jsonContent = JSON.stringify({
    format: "rajyakaryahindi-template",
    version: 1,
    name: record.name,
    field: record.field === "legacy_text" ? "legacy_text" : "unicode_text",
    richDoc: normalizeRichDoc(record.richDoc),
    latinSpans: record.field === "legacy_text" ? normalizeLatinSpans(record.latinSpans, record.richDoc.text.length) : [],
    ts: record.ts || Date.now()
  }, null, 2);

  if (window.AndroidFileSaver && typeof window.AndroidFileSaver.saveTxt === "function") {
    return window.AndroidFileSaver.saveTxt(filename, jsonContent);
  }
  if (typeof window.showSaveFilePicker === "function") {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: filename,
        types: [{
          description: "RajyaKarya Template File",
          accept: { "application/json": [".json"] }
        }]
      });
      const writable = await handle.createWritable();
      await writable.write(jsonContent);
      await writable.close();
      return { ok: true, filename: handle.name || filename, handle };
    } catch (err) {
      if (err && err.name === "AbortError") {
        return { ok: false, cancelled: true };
      }
    }
  }
  const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return { ok: true, filename };
}

function applyCustomTemplateInEditor(tpl) {
  if (!tpl || !tpl.richDoc || !$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
  flushPendingEditorCompositionUpgrade();
  const fullEditor = $("fullEditor");
  if (!fullEditor) return;

  const prevText = getEditorText();
  const hadContent = Boolean(prevText.trim());
  if (hadContent) {
    saveEditorDraftSnapshot();
  }
  editorHistory.flush(() => captureEditorState());

  const srcField = tpl.field === "unicode_text" ? "unicode_text" : "legacy_text";
  const targetField = activeField === "unicode_text" ? "unicode_text" : "legacy_text";
  const srcDoc = normalizeRichDoc(tpl.richDoc);
  const srcSpans = srcField === "legacy_text" ? normalizeLatinSpans(tpl.latinSpans, srcDoc.text.length) : [];

  let finalDoc = srcDoc;
  let finalSpans = srcSpans;
  if (srcField !== targetField) {
    const conv = convertRichDocScript(srcDoc, srcField, srcSpans);
    finalDoc = conv.doc;
    finalSpans = targetField === "legacy_text" ? conv.latinSpans : [];
  }

  const firstNl = finalDoc.text.indexOf("\n");
  const caretPos = firstNl === -1 ? finalDoc.text.length : firstNl;
  const scroller = getEditorScroller();

  preComposeEditorState = null;
  editorTypingFormat = null;
  activeTableCellRef = null;
  editingTableCellRef = null;
  selectedTableRange = null;
  tableDragAnchor = null;
  clearPendingFormatSel();
  isProgrammaticEdit = true;
  try {
    editorLatinSpans = targetField === "legacy_text" ? finalSpans : [];
    editorMargins = normalizeDocMargins(finalDoc.margins);
    applyEditorFieldUI(targetField, "editor");
    renderEditorRichDoc(finalDoc, targetField === "legacy_text", editorLatinSpans);
    if (scroller) {
      scroller.scrollTop = 0;
      scroller.scrollLeft = 0;
    }
    lastEditorSel = { start: caretPos, end: caretPos };
    if (!isTouchDevice() && window.innerWidth >= 900) {
      if (safeFocusElement(fullEditor)) setEditorSelectionOffsets(caretPos, caretPos);
    }
    syncKnownEditorState();
    editorCount();
    syncFormatToolbarState();
    renderEditorRulers(true);
    if (isEditorFindOpen()) updateEditorFindMatches(false);
  } finally {
    isProgrammaticEdit = false;
  }

  commitEditorSnapshot();
  if (hadContent) {
    flash(`Loaded "${tpl.name}"`, {
      actionLabel: "Undo",
      onAction: () => {
        hideToast();
        performEditorUndo(false);
      },
      duration: 4200
    });
  } else {
    flash(`Loaded "${tpl.name}"`);
  }
}

function deleteCustomTemplate(tplId) {
  const backup = loadCustomTemplates();
  const next = backup.filter(t => t.id !== tplId);
  if (next.length === backup.length) return;
  persistCustomTemplates(next);
  renderCustomTemplatesMenu();
  flash("Template deleted", {
    actionLabel: "Undo",
    onAction: () => {
      hideToast();
      persistCustomTemplates(backup);
      renderCustomTemplatesMenu();
      flash("Template restored");
    },
    duration: 4800
  });
}

function renderCustomTemplatesMenu() {
  const listEl = $("editorCustomTemplatesList");
  if (!listEl) return;
  const items = loadCustomTemplates();
  listEl.textContent = "";
  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "tpl-custom-empty";
    empty.textContent = "No saved templates yet.";
    listEl.appendChild(empty);
    return;
  }

  items.forEach(tpl => {
    const row = document.createElement("div");
    row.className = "tpl-custom-row";

    const loadBtn = document.createElement("button");
    loadBtn.type = "button";
    loadBtn.className = "tpl-custom-load";
    loadBtn.title = `Load template: ${tpl.name}`;

    const nameSpan = document.createElement("span");
    nameSpan.className = "tpl-custom-name";
    nameSpan.textContent = tpl.name;

    const tagSpan = document.createElement("span");
    tagSpan.className = "tpl-custom-tag";
    tagSpan.textContent = tpl.field === "legacy_text" ? "DevLys" : "Unicode";

    loadBtn.appendChild(nameSpan);
    loadBtn.appendChild(tagSpan);
    loadBtn.addEventListener("click", () => {
      closeRibbonDropdown();
      applyCustomTemplateInEditor(tpl);
    });

    const exportBtn = document.createElement("button");
    exportBtn.type = "button";
    exportBtn.className = "tpl-custom-act";
    exportBtn.setAttribute("aria-label", `Save ${tpl.name} file to storage`);
    exportBtn.title = "Save template file to storage (.json)";
    exportBtn.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';
    exportBtn.addEventListener("click", async e => {
      e.stopPropagation();
      closeRibbonDropdown();
      try {
        const res = await exportTemplateFileToStorage(tpl);
        if (res && res.ok) {
          flash(`Saved ${res.filename || (tpl.name + ".rktemplate.json")}`);
        } else if (!res || !res.cancelled) {
          flash("Could not save template file");
        }
      } catch (err) {
        flash("Could not save template file");
      }
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "tpl-custom-act danger";
    delBtn.setAttribute("aria-label", `Delete ${tpl.name}`);
    delBtn.title = "Delete saved template";
    delBtn.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
    delBtn.addEventListener("click", e => {
      e.stopPropagation();
      deleteCustomTemplate(tpl.id);
    });

    row.appendChild(loadBtn);
    row.appendChild(exportBtn);
    row.appendChild(delBtn);
    listEl.appendChild(row);
  });
}

function openTemplateSaveModal() {
  const overlay = $("templateSaveOverlay");
  if (!overlay) return;
  flushPendingEditorCompositionUpgrade();
  const text = getEditorText();
  const hasTbl = Boolean($("fullEditor") && $("fullEditor").querySelector(".ed-table, .ed-pagebreak"));
  if (!text.trim() && !hasTbl) {
    flash("Nothing to save as template");
    return;
  }
  closeRibbonDropdown();
  lastFocusedBeforeTemplateSave = document.activeElement;
  const nameInp = $("templateSaveName");
  const metaEl = $("templateSaveMeta");
  const isLeg = activeField === "legacy_text";
  const words = countWordsForText(text, isLeg);
  if (nameInp) {
    nameInp.value = suggestTemplateNameFromDoc(text);
  }
  if (metaEl) {
    metaEl.textContent = `${isLeg ? "DevLys 010" : "Unicode / Mangal"} · ${words} ${words === 1 ? "word" : "words"} · Saves formatting & margins`;
  }
  const confirmBtn = $("templateSaveConfirm");
  if (confirmBtn) {
    confirmBtn.disabled = false;
    confirmBtn.textContent = "Save Template";
  }
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  syncInertState();
  if (!isTouchDevice() && window.innerWidth >= 900 && nameInp) {
    nameInp.focus();
    nameInp.select();
  } else {
    if (document.activeElement && typeof document.activeElement.blur === "function" && document.activeElement !== document.body) {
      document.activeElement.blur();
    }
    if (confirmBtn) confirmBtn.focus();
  }
}

function closeTemplateSaveModal(restoreFocus = true) {
  const overlay = $("templateSaveOverlay");
  if (!overlay) return;
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  syncInertState();
  if (restoreFocus && lastFocusedBeforeTemplateSave) {
    safeFocusElement(lastFocusedBeforeTemplateSave);
  }
  lastFocusedBeforeTemplateSave = null;
}

async function confirmSaveCustomTemplate() {
  if (isSavingTemplate) return;
  const text = getEditorText();
  const hasTbl = Boolean($("fullEditor") && $("fullEditor").querySelector(".ed-table, .ed-pagebreak"));
  if (!text.trim() && !hasTbl) {
    flash("Nothing to save as template");
    return;
  }
  const nameInp = $("templateSaveName");
  const exportChk = $("templateSaveExportFile");
  const confirmBtn = $("templateSaveConfirm");
  const record = buildCustomTemplateRecord(nameInp ? nameInp.value : "");

  // Save in app localStorage (replace same-named template if it already exists, newest first)
  let list = loadCustomTemplates().filter(t => t.name.toLowerCase() !== record.name.toLowerCase());
  list.unshift(record);
  if (list.length > MAX_CUSTOM_TEMPLATES) list = list.slice(0, MAX_CUSTOM_TEMPLATES);
  persistCustomTemplates(list);
  renderCustomTemplatesMenu();

  const shouldExportFile = Boolean(exportChk && exportChk.checked);
  if (!shouldExportFile) {
    closeTemplateSaveModal(true);
    flash(`Saved template "${record.name}"`);
    return;
  }

  isSavingTemplate = true;
  if (confirmBtn) {
    confirmBtn.disabled = true;
    confirmBtn.textContent = "Saving…";
  }
  try {
    const res = await exportTemplateFileToStorage(record);
    if (res && res.ok) {
      closeTemplateSaveModal(true);
      flash(`Saved template & file (${res.filename || (record.name + ".rktemplate.json")})`);
    } else if (res && res.cancelled) {
      closeTemplateSaveModal(true);
      flash(`Saved "${record.name}" in Templates menu`);
    } else {
      closeTemplateSaveModal(true);
      flash(`Saved "${record.name}" in Templates menu`);
    }
  } catch (err) {
    closeTemplateSaveModal(true);
    flash(`Saved "${record.name}" in Templates menu`);
  } finally {
    isSavingTemplate = false;
    if (confirmBtn) {
      confirmBtn.disabled = false;
      confirmBtn.textContent = "Save Template";
    }
  }
}

async function importTemplateFromFile(file) {
  if (!file) return;
  try {
    const rawText = await file.text();
    const clean = rawText.replace(/^\uFEFF/, "").trim();
    const parsed = JSON.parse(clean);
    if (!parsed || typeof parsed !== "object" || !parsed.richDoc || typeof parsed.richDoc.text !== "string") {
      flash("Invalid template file");
      return;
    }
    const fallbackName = String(file.name || "Imported Template").replace(/(\.rktemplate)?\.(json|txt)$/i, "");
    const record = {
      format: "rajyakaryahindi-template",
      version: 1,
      id: "tpl_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
      name: sanitizeTemplateName(parsed.name || fallbackName),
      field: parsed.field === "unicode_text" ? "unicode_text" : "legacy_text",
      richDoc: normalizeRichDoc(parsed.richDoc),
      latinSpans: parsed.field === "legacy_text" ? normalizeLatinSpans(parsed.latinSpans, parsed.richDoc.text.length) : [],
      ts: Date.now()
    };
    let list = loadCustomTemplates().filter(t => t.name.toLowerCase() !== record.name.toLowerCase());
    list.unshift(record);
    if (list.length > MAX_CUSTOM_TEMPLATES) list = list.slice(0, MAX_CUSTOM_TEMPLATES);
    persistCustomTemplates(list);
    renderCustomTemplatesMenu();
    applyCustomTemplateInEditor(record);
    flash(`Imported template "${record.name}"`);
  } catch (err) {
    flash("Could not read template file");
  }
}

// Fullscreen editor (Cancel discards cleanly + backs up to Recent if changed; Done saves & smart-routes)
function openEditor(id, focusOpts = null) {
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
  editorLatinSpans = id === "legacy_text" ? normalizeLatinSpans(legacyLatinSpans, initialValue.length) : [];
  const cachedRich = savedFieldRichDocs[id];
  const initDoc = (cachedRich && cachedRich.text === initialValue)
    ? cloneRichDoc(cachedRich)
    : createPlainRichDoc(initialValue);
  editorMargins = normalizeDocMargins(initDoc.margins);
  editorSnapshotBeforeOpen.richDocKey = serializeRichDocKey(initDoc);
  editorTypingFormat = null;
  clearLastNonEmptyEditorSel();
  clearPendingFormatSel();
  resetEditorAutoSaveSession();
  releaseEditorKeyboardSuppression();
  activeTableCellRef = null;
  editingTableCellRef = null;
  selectedTableRange = null;
  tableDragAnchor = null;
  touchCellTapCandidate = null;
  lastTableCellTap = { ref: null, ts: 0 };
  document.body.classList.add("editor-open");
  $("editorOverlay").classList.add("open");
  $("editorOverlay").setAttribute("aria-hidden", "false");
  preComposeEditorState = null;
  setRibbonTab(null);
  applyEditorFieldUI(id, "editor");
  renderEditorRichDoc(initDoc, id === "legacy_text", editorLatinSpans);
  syncEditorScriptOnOpen();
  lastEditorSel = { start: initDoc.text.length, end: initDoc.text.length };
  syncKnownEditorState();
  editorHistory.init(captureEditorState());
  updateUndoButtons();
  syncInertState();
  setAppHeight();
  applyEditorFontSize(null, false);
  const scroller = getEditorScroller();
  if (scroller) {
    scroller.scrollTop = 0;
    scroller.scrollLeft = 0;
  }
  editorCount();
  syncEditorAutoSaveUI();
  setTimeout(() => {
    applyEditorFontSize(null, false);
    renderEditorRulers(true);
    const allowAutoFocus = !isTouchDevice() && window.innerWidth >= 900;
    if (focusOpts && focusOpts.cellRef) {
      const cr = focusOpts.cellRef;
      focusTableCell(cr.itemIdx, cr.rowIdx, cr.cellIdx, true, allowAutoFocus);
      if (allowAutoFocus) scheduleEditorCaretVisible({ center: false });
    } else if (focusOpts && typeof focusOpts.caretOffset === "number") {
      const clampedOff = Math.max(0, Math.min(initDoc.text.length, focusOpts.caretOffset));
      lastEditorSel = { start: clampedOff, end: clampedOff };
      if (allowAutoFocus && safeFocusElement(fullEditor)) {
        setEditorSelectionOffsets(clampedOff, clampedOff);
        scheduleEditorCaretVisible({ center: false });
      }
    } else if (allowAutoFocus) {
      if (safeFocusElement(fullEditor)) {
        setEditorSelectionOffsets(initDoc.text.length, initDoc.text.length);
      }
    }
    syncFormatToolbarState();
  }, 60);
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

function clearEditorFindMirror() {
  if (editorFindMirror) {
    if (editorFindMirror.el) editorFindMirror.el.textContent = "";
    editorFindMirror.key = "";
  }
}

function clearEditorFindHighlights() {
  const ov = $("editorFindOverlay");
  if (ov) {
    ov.textContent = "";
    ov.hidden = true;
  }
  try {
    if (typeof CSS !== "undefined" && CSS.highlights) {
      CSS.highlights.delete("rk-find");
      CSS.highlights.delete("rk-find-active");
    }
  } catch (e) {}
}

function renderEditorFindHighlights() {
  const fullEditor = $("fullEditor");
  const paper = $("editorPaper");
  const ov = $("editorFindOverlay");
  if (!fullEditor || !paper || !ov) return;
  // Clear CSS.highlights entries so #editorFindOverlay is the single universal highlight layer across all desktop & mobile browsers
  try {
    if (typeof CSS !== "undefined" && CSS.highlights) {
      CSS.highlights.delete("rk-find");
      CSS.highlights.delete("rk-find-active");
    }
  } catch (e) {}

  if (!isEditorFindOpen() || editorFindMatches.length === 0) {
    ov.textContent = "";
    ov.hidden = true;
    return;
  }

  const paperRect = paper.getBoundingClientRect();
  if (paperRect.width <= 0 || paperRect.height <= 0) return;
  const originLeft = paperRect.left + (paper.clientLeft || 0);
  const originTop = paperRect.top + (paper.clientTop || 0);

  const entries = collectEditorBlockEntries();
  if (!entries.length) {
    ov.textContent = "";
    ov.hidden = true;
    return;
  }

  const frag = document.createDocumentFragment();
  const maxRendered = 1500;
  let renderedCount = 0;

  const appendMatchRects = (m, isActive) => {
    const r = buildEditorDomRange(m.start, m.end, entries);
    if (!r) return;
    let rawRects = null;
    try {
      rawRects = r.getClientRects();
    } catch (e) {
      rawRects = null;
    }
    const rectList = (rawRects && rawRects.length > 0) ? Array.from(rawRects) : [r.getBoundingClientRect()];

    // Clip cleanly if the match sits inside a horizontally scrollable nowrap table
    let clipRect = null;
    const startEl = r.startContainer && r.startContainer.nodeType === 3
      ? r.startContainer.parentElement
      : r.startContainer;
    const nowrapWrap = (startEl && startEl.closest) ? startEl.closest(".ed-table-wrap.has-nowrap") : null;
    if (nowrapWrap) clipRect = nowrapWrap.getBoundingClientRect();

    for (let k = 0; k < rectList.length; k++) {
      const rc = rectList[k];
      if (!rc || rc.width < 0.5 || rc.height < 0.5) continue;
      let left = rc.left;
      let right = rc.right;
      let top = rc.top;
      let bottom = rc.bottom;
      if (clipRect) {
        left = Math.max(left, clipRect.left);
        right = Math.min(right, clipRect.right);
        top = Math.max(top, clipRect.top);
        bottom = Math.min(bottom, clipRect.bottom);
        if (right - left < 1 || bottom - top < 1) continue;
      }
      const box = document.createElement("span");
      box.className = isActive ? "ed-find-hl is-active" : "ed-find-hl";
      box.style.left = `${(left - originLeft - 1).toFixed(1)}px`;
      box.style.top = `${(top - originTop).toFixed(1)}px`;
      box.style.width = `${Math.max(4, (right - left) + 2).toFixed(1)}px`;
      box.style.height = `${Math.max(12, bottom - top).toFixed(1)}px`;
      frag.appendChild(box);
      renderedCount++;
    }
  };

  for (let i = 0; i < editorFindMatches.length; i++) {
    if (i === editorFindIndex) continue;
    if (renderedCount >= maxRendered) break;
    appendMatchRects(editorFindMatches[i], false);
  }
  if (editorFindIndex >= 0 && editorFindIndex < editorFindMatches.length) {
    appendMatchRects(editorFindMatches[editorFindIndex], true);
  }

  ov.textContent = "";
  if (frag.childNodes.length > 0) {
    ov.appendChild(frag);
    ov.hidden = false;
  } else {
    ov.hidden = true;
  }
}

function scrollEditorToRange(start, end) {
  const fullEditor = $("fullEditor");
  if (!fullEditor) return;
  const range = buildEditorDomRange(start, end);
  if (!range) return;

  // Keep Find input focus if user is actively typing in Find bar; otherwise select match directly
  const activeId = document.activeElement ? document.activeElement.id : "";
  if (activeId !== "editorFindInput" && activeId !== "editorReplaceInput") {
    setEditorSelectionOffsets(start, end);
  } else {
    lastEditorSel = { start, end };
  }

  const scroller = getEditorScroller();
  if (!scroller) return;
  const maxScroll = scroller.scrollHeight - scroller.clientHeight;
  if (maxScroll <= 0) return;

  const rects = range.getClientRects();
  const rect = (rects && rects.length > 0) ? rects[0] : range.getBoundingClientRect();
  if (!rect || (rect.width === 0 && rect.height === 0)) return;
  const scRect = scroller.getBoundingClientRect();
  const matchTop = (rect.top - scRect.top) + scroller.scrollTop;
  const matchHeight = rect.height || 24;
  const findBarEl = isEditorFindOpen() ? $("editorFindBar") : null;
  const findBarH = findBarEl ? (findBarEl.offsetHeight || 0) : 0;
  const pad = 24 + findBarH;

  if (matchTop < scroller.scrollTop + pad || (matchTop + matchHeight) > (scroller.scrollTop + scroller.clientHeight - pad)) {
    const targetTop = Math.round(matchTop - Math.max(0, scroller.clientHeight - matchHeight) * 0.42);
    animateElementScroll(scroller, targetTop, { follow: false });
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
  const haystack = getEditorText();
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

  const anchorPos = preferPos !== null ? preferPos : getEditorSelectionOffsets().start;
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

  const prevVal = getEditorText();
  isProgrammaticEdit = true;
  try {
    const nextVal = replaceEditorRange(m.start, m.end, replacement, "end");
    if (activeField === "legacy_text" && (editorLatinSpans.length || repData.spans.length)) {
      const shifted = shiftLatinSpansForEdit(editorLatinSpans, prevVal, nextVal, m.start, m.end);
      for (let i = 0; i < repData.spans.length; i++) {
        shifted.push([m.start + repData.spans[i][0], m.start + repData.spans[i][1]]);
      }
      editorLatinSpans = normalizeLatinSpans(shifted, nextVal.length);
      renderEditorRichDoc(extractEditorRichDoc(), true, editorLatinSpans);
      setEditorSelectionOffsets(m.start + replacement.length, m.start + replacement.length);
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
  let workingDoc = extractEditorRichDoc();
  const matchesDesc = editorFindMatches.slice();

  editorHistory.flush(() => captureEditorState());
  const scroller = getEditorScroller();
    const savedScroll = scroller ? scroller.scrollTop : 0;
  isProgrammaticEdit = true;
  try {
    const newMatchStarts = new Array(count);
    let cumulativeDelta = 0;
    for (let i = 0; i < count; i++) {
      newMatchStarts[i] = matchesDesc[i].start + cumulativeDelta;
      cumulativeDelta += replacement.length - (matchesDesc[i].end - matchesDesc[i].start);
    }
    for (let i = count - 1; i >= 0; i--) {
      workingDoc = replaceEditorRangeInDoc(workingDoc, matchesDesc[i].start, matchesDesc[i].end, replacement);
    }
    const out = workingDoc.text;
    if (activeField === "legacy_text" && (editorLatinSpans.length || repData.spans.length)) {
      const nextSpans = [];
      for (let i = 0; i < editorLatinSpans.length; i++) {
        const s = editorLatinSpans[i][0];
        const e = editorLatinSpans[i][1];
        let delta = 0;
        let overlapped = false;
        for (let j = 0; j < count; j++) {
          const m = matchesDesc[j];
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
    renderEditorRichDoc(workingDoc, activeField === "legacy_text", editorLatinSpans);
    if (scroller) scroller.scrollTop = savedScroll;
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
  const findInput = $("editorFindInput");
  const fullEditor = $("fullEditor");
  if (!bar || !findInput || !fullEditor) return;

  closeRibbonDropdown();
  const wasOpen = !bar.hidden;
  bar.hidden = false;
  if ($("editorQatFind")) $("editorQatFind").setAttribute("aria-expanded", "true");
  if (showReplace) {
    setEditorReplaceOpen(true);
  }

  // Pre-fill Find from single-line selection in #fullEditor when newly opening
  const offs = getEditorSelectionOffsets();
  const selStart = offs.start;
  const selEnd = offs.end;
  if (!wasOpen && selEnd > selStart && (selEnd - selStart) <= 120) {
    const selText = getEditorText().slice(selStart, selEnd);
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
  if (typeof requestAnimationFrame === "function") {
    requestAnimationFrame(() => {
      if (isEditorFindOpen() && editorFindMatches.length > 0) renderEditorFindHighlights();
    });
  }

  const focusEl = (showReplace && findInput.value) ? $("editorReplaceInput") : findInput;
  if (focusEl && !isTouchDevice() && window.innerWidth >= 900) {
    focusEl.focus();
    focusEl.select();
  }
}

function closeEditorFind(restoreEditorFocus = true) {
  const bar = $("editorFindBar");
  if (!bar) return;
  const wasOpen = !bar.hidden;
  bar.hidden = true;
  setEditorReplaceOpen(false);
  if ($("editorQatFind")) $("editorQatFind").setAttribute("aria-expanded", "false");
  editorFindMatches = [];
  editorFindIndex = -1;
  renderEditorFindUI();
  clearEditorFindMirror();
  clearEditorFindHighlights();
  if (wasOpen && restoreEditorFocus && $("fullEditor") && $("editorOverlay").classList.contains("open")) {
    safeFocusElement($("fullEditor"));
    editorCount();
  }
}

function hideEditorOverlay(restoreFocus = true) {
  resetEditorAutoSaveSession();
  cancelFormatPainter(false);
  closeRibbonDropdown();
  closeEditorFind(false);
  if ($("editorSaveDraftBtn")) $("editorSaveDraftBtn").disabled = true;
  if ($("editorSaveAsTemplateBtn")) $("editorSaveAsTemplateBtn").disabled = true;
  if ($("editorClearSelBtn")) $("editorClearSelBtn").disabled = true;
  if ($("editorQatClear")) $("editorQatClear").disabled = true;
  if ($("editorQatCopy")) $("editorQatCopy").disabled = true;
  if ($("editorQatPaste")) $("editorQatPaste").disabled = true;
  if ($("editorMenuCopy")) $("editorMenuCopy").disabled = true;
  if ($("editorQatSave")) $("editorQatSave").disabled = true;
  if ($("editorQuickSaveRecent")) $("editorQuickSaveRecent").disabled = true;
  if ($("editorFindInput")) $("editorFindInput").value = "";
  if ($("editorReplaceInput")) $("editorReplaceInput").value = "";
  findInputStates.editorFindInput = { lastSnap: { value: "", selStart: 0, selEnd: 0 }, preCompose: null, script: null };
  findInputStates.editorReplaceInput = { lastSnap: { value: "", selStart: 0, selEnd: 0 }, preCompose: null, script: null };
  $("editorOverlay").classList.remove("open");
  releaseEditorKeyboardSuppression();
  editingTableCellRef = null;
  touchCellTapCandidate = null;
  if ($("editorTblSelHandle")) $("editorTblSelHandle").hidden = true;
  $("editorOverlay").setAttribute("aria-hidden", "true");
  document.body.classList.remove("editor-open");
  activeField = null;
  editorLatinSpans = [];
  editorTypingFormat = null;
  activeTableCellRef = null;
  editingTableCellRef = null;
  selectedTableRange = null;
  tableDragAnchor = null;
  editorAutoSwitched = false;
  editorHeaderKind = "editor";
  editorSnapshotBeforeOpen = null;
  preComposeEditorState = null;
  lastKnownEditorState = { value: "", selStart: 0, selEnd: 0 };
  const badgeEl = $("editorDetectBadge");
  if (badgeEl) badgeEl.hidden = true;
  editorHistory.init({ field: null, headerKind: "editor", value: "", richDoc: null, latinSpans: [], selStart: 0, selEnd: 0 });
  editorHistory.stack = [];
  editorHistory.index = -1;
  updateUndoButtons();
  syncInertState();
  setAppHeight();
  if (restoreFocus && lastFocusedBeforeEditor) {
    const lfId = lastFocusedBeforeEditor.id;
    if ((lfId === "legacy_text" || lfId === "unicode_text") && paneHasStructuredDoc(lfId)) {
      if (!isTouchDevice()) {
        const rv = $(richViewIdForPane(lfId));
        if (rv) {
          try { rv.focus({ preventScroll: true }); } catch (e) {}
        }
      }
    } else {
      safeFocusElement(lastFocusedBeforeEditor);
    }
  }
  lastFocusedBeforeEditor = null;
}

function saveAndCloseEditor() {
  let routedToastMsg = null;
  if (activeField) {
    // Final safety check in case user tapped Done mid-IME composition before compositionend fired
    flushPendingEditorCompositionUpgrade();
    if (editorAutoSave.enabled && editorAutoSave.linked) {
      flushEditorAutoSave(false);
    }
    const snap = editorSnapshotBeforeOpen;
    const origField = snap ? snap.field : activeField;
    const curRichDoc = extractEditorRichDoc();
    let resolvedRichDoc = curRichDoc;
    let nextValue = curRichDoc.text;
    let mixedUpgraded = false;
    if (activeField === "legacy_text" && HAS_DEVANAGARI_RE.test(nextValue)) {
      resolvedRichDoc = upgradeMixedDevlysDocToUnicode(curRichDoc, editorLatinSpans);
      nextValue = resolvedRichDoc.text;
      mixedUpgraded = true;
    }
    const detected = mixedUpgraded ? "unicode" : detectPastedScript(nextValue);
    const detectedField = detected === "unicode"
      ? "unicode_text"
      : (detected === "legacy" ? "legacy_text" : null);
    const targetField = (activeField === "unicode_text" && HAS_DEVANAGARI_RE.test(nextValue))
      ? "unicode_text"
      : (detectedField || activeField);
    const autoRouted = Boolean(
      nextValue.trim() &&
      (mixedUpgraded || (targetField !== activeField) || (editorAutoSwitched && targetField !== origField))
    );

    const finalRichDoc = (resolvedRichDoc.text === nextValue && hasRichFormatting(resolvedRichDoc))
      ? cloneRichDoc(resolvedRichDoc)
      : null;

    const beforeLegacy = $("legacy_text").value;
    const beforeUnicode = $("unicode_text").value;
    const beforeLatinSpans = normalizeLatinSpans(legacyLatinSpans, beforeLegacy.length);
    const beforeRichDocs = snapshotSavedRichDocsPair();
    const prevValue = $(targetField).value;
    const prevSelStart = (snap && snap.field === targetField) ? snap.selStart : prevValue.length;
    const prevSelEnd = (snap && snap.field === targetField) ? snap.selEnd : prevValue.length;
    const prevRichKey = serializeRichDocKey(beforeRichDocs[targetField]);
    const nextRichKey = serializeRichDocKey(finalRichDoc);
    const richChanged = prevRichKey !== nextRichKey;
    const changed = prevValue !== nextValue || richChanged || !snap || targetField !== snap.field;

    isProgrammaticEdit = true;
    try {
      if (targetField === "legacy_text") {
        legacyLatinSpans = normalizeLatinSpans(editorLatinSpans, nextValue.length);
      }
      $(targetField).value = nextValue;
      savedFieldRichDocs[targetField] = finalRichDoc;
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
      commitBothEdit(beforeLegacy, beforeUnicode, $("legacy_text").value, $("unicode_text").value, targetField, beforeLatinSpans, legacyLatinSpans, beforeRichDocs, snapshotSavedRichDocsPair());
      saveRecentDraft();
      const targetLabel = targetField === "unicode_text" ? "Unicode" : "DevLys 010";
      const otherLabel = targetField === "unicode_text" ? "DevLys 010" : "Unicode";
      routedToastMsg = autoConvertEnabled
        ? `Detected ${targetLabel} — moved & converted to ${otherLabel}`
        : `Detected ${targetLabel} — placed in ${targetLabel} box`;
    } else if (changed && (prevValue !== nextValue || richChanged)) {
      commitFieldEdit(
        targetField,
        {
          value: prevValue,
          latinSpans: targetField === "legacy_text" ? beforeLatinSpans : null,
          richDoc: beforeRichDocs[targetField],
          selStart: prevSelStart,
          selEnd: prevSelEnd
        },
        {
          value: nextValue,
          latinSpans: targetField === "legacy_text" ? normalizeLatinSpans(legacyLatinSpans, nextValue.length) : null,
          richDoc: finalRichDoc,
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
  let currentValue = getEditorText();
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
  const curRichDoc = extractEditorRichDoc();
  const richChanged = Boolean(snap && serializeRichDocKey(curRichDoc) !== snap.richDocKey);
  const changed = Boolean(snap && (resolvedField !== snap.field || currentValue !== snap.value || richChanged));
  const hasContent = Boolean((currentValue && currentValue.trim()) || docHasStructuredItems(curRichDoc));

  const alreadyAutoSaved = Boolean(editorAutoSave.linked && editorAutoSave.lastSavedAt > 0);
  if (editorAutoSave.enabled && editorAutoSave.linked && editorAutoSave.dirty) {
    flushEditorAutoSave(true);
  }
  if (changed && hasContent && !alreadyAutoSaved) {
    const richBackup = (curRichDoc.text === currentValue && hasRichFormatting(curRichDoc)) ? cloneRichDoc(curRichDoc) : null;
    if (resolvedField === "legacy_text") {
      const spans = normalizeLatinSpans(effectiveSpans, currentValue.length);
      if (richBackup && autoConvertEnabled) {
        const conv = convertRichDocScript(richBackup, "legacy_text", spans);
        saveRecentDraft(currentValue, conv.doc.text, spans, { legacy_text: richBackup, unicode_text: conv.doc });
      } else {
        const pairedUnicode = autoConvertEnabled
          ? convertDevlysToUnicodeWithSpans(currentValue, spans)
          : "";
        saveRecentDraft(currentValue, pairedUnicode, spans, richBackup ? { legacy_text: richBackup, unicode_text: null } : null);
      }
    } else {
      if (richBackup && autoConvertEnabled) {
        const conv = convertRichDocScript(richBackup, "unicode_text", []);
        saveRecentDraft(conv.doc.text, currentValue, conv.latinSpans, { legacy_text: conv.doc, unicode_text: richBackup });
      } else {
        const res = autoConvertEnabled
          ? convertUnicodeToDevlysWithSpans(currentValue)
          : { text: "", spans: [] };
        saveRecentDraft(res.text, currentValue, res.spans, richBackup ? { legacy_text: null, unicode_text: richBackup } : null);
      }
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
  if (!fullEditor || !getEditorText().trim()) {
    flash("Nothing to convert");
    return;
  }
  cancelFormatPainter(false);
  flushPendingEditorCompositionUpgrade();
  let curDoc = extractEditorRichDoc();
  let currentVal = curDoc.text;
  let mixedUpgraded = false;
  if (activeField === "legacy_text" && HAS_DEVANAGARI_RE.test(currentVal) && detectPastedScript(currentVal) !== "unicode") {
    curDoc = upgradeMixedDevlysDocToUnicode(curDoc, editorLatinSpans);
    currentVal = curDoc.text;
    mixedUpgraded = true;
  }
  const detected = mixedUpgraded ? "unicode" : detectPastedScript(currentVal);
  // Respect explicit Unicode editor when any Devanagari exists (don't let English table headers flip direction)
  let sourceField = activeField;
  if (mixedUpgraded || detected === "unicode") {
    sourceField = "unicode_text";
  } else if (detected === "legacy" && !(activeField === "unicode_text" && HAS_DEVANAGARI_RE.test(currentVal))) {
    sourceField = "legacy_text";
  }
  const wasAutoDetected = Boolean(mixedUpgraded || (detected && (sourceField !== activeField || editorAutoSwitched)));
  editorTypingFormat = null;
  activeTableCellRef = null;
  editingTableCellRef = null;
  selectedTableRange = null;
  tableDragAnchor = null;

  const dismissKeyboardAfterConvert = () => {
    try {
      const sel = window.getSelection ? window.getSelection() : null;
      if (sel && sel.rangeCount > 0 && fullEditor.contains(sel.getRangeAt(0).startContainer)) {
        sel.removeAllRanges();
      }
    } catch (e) {}
    if (isEditorFocused() && typeof fullEditor.blur === "function") {
      fullEditor.blur();
    }
  };

  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;

  if (sourceField === "legacy_text") {
    const conv = convertRichDocScript(curDoc, "legacy_text", editorLatinSpans);
    isProgrammaticEdit = true;
    try {
      editorLatinSpans = [];
      applyEditorFieldUI("unicode_text", "result");
      renderEditorRichDoc(conv.doc, false, []);
      if (scroller) scroller.scrollTop = savedScroll;
      lastEditorSel = { start: conv.doc.text.length, end: conv.doc.text.length };
      dismissKeyboardAfterConvert();
      syncKnownEditorState();
      editorCount();
    } finally {
      isProgrammaticEdit = false;
    }
    commitEditorSnapshot();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
    const edCopyBtn = $("editorBottomCopy") || document.querySelector('[data-copy="fullEditor"]');
    if (edCopyBtn && !edCopyBtn.disabled) {
      edCopyBtn.classList.remove("copy-ready-pulse");
      void edCopyBtn.offsetWidth;
      edCopyBtn.classList.add("copy-ready-pulse");
      setTimeout(() => edCopyBtn.classList.remove("copy-ready-pulse"), 1800);
    }
    flash(wasAutoDetected ? "Detected DevLys — converted to Unicode" : "Converted to Unicode");
  } else {
    const conv = convertRichDocScript(curDoc, "unicode_text", []);
    isProgrammaticEdit = true;
    try {
      editorLatinSpans = conv.latinSpans;
      applyEditorFieldUI("legacy_text", "result");
      renderEditorRichDoc(conv.doc, true, editorLatinSpans);
      if (scroller) scroller.scrollTop = savedScroll;
      lastEditorSel = { start: conv.doc.text.length, end: conv.doc.text.length };
      dismissKeyboardAfterConvert();
      syncKnownEditorState();
      editorCount();
    } finally {
      isProgrammaticEdit = false;
    }
    commitEditorSnapshot();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
    const edCopyBtn = $("editorBottomCopy") || document.querySelector('[data-copy="fullEditor"]');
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
  const richHtml = options && options.richHtml ? options.richHtml : null;
  if (!value && !richHtml) {
    flash("Nothing to copy");
    return false;
  }
  const plainStr = String(value == null ? "" : value);
  if (!(options && options.skipInAppCache)) {
    inAppClipboard = {
      plain: plainStr,
      html: richHtml,
      richDoc: (options && options.richDoc) ? cloneRichDoc(options.richDoc) : null,
      isInlineFragment: Boolean(options && options.isInlineFragment),
      isLegacy: Boolean(options && options.isLegacy),
      ts: Date.now()
    };
  }

  const execFallbackCopy = () => {
    const prevActive = document.activeElement;
    const wasInFullEditor = Boolean(prevActive && $("fullEditor") && (prevActive === $("fullEditor") || $("fullEditor").contains(prevActive)));
    const prevEditorOffs = wasInFullEditor ? getEditorSelectionOffsets() : null;
    const isTextInput = Boolean(prevActive && (prevActive.tagName === "TEXTAREA" || prevActive.tagName === "INPUT"));
    const prevSelStart = isTextInput ? prevActive.selectionStart : null;
    const prevSelEnd = isTextInput ? prevActive.selectionEnd : null;

    const restoreFocusAfter = () => {
      if (wasInFullEditor && $("fullEditor")) {
        if (safeFocusElement($("fullEditor")) && prevEditorOffs) {
          setEditorSelectionOffsets(prevEditorOffs.start, prevEditorOffs.end);
        }
      } else if (prevActive && prevActive !== document.body && typeof prevActive.focus === "function") {
        if (safeFocusElement(prevActive) && isTextInput && typeof prevSelStart === "number" && typeof prevSelEnd === "number") {
          try { prevActive.setSelectionRange(prevSelStart, prevSelEnd); } catch (e) {}
        }
      }
    };

    const onCopy = e => {
      if (!e.clipboardData) return;
      e.preventDefault();
      if (richHtml) e.clipboardData.setData("text/html", richHtml);
      e.clipboardData.setData("text/plain", plainStr);
    };

    const prevProg = isProgrammaticEdit;
    isProgrammaticEdit = true;
    let copied = false;
    try {
    // Path A: Rich HTML contentEditable node with Range selection (works on iOS Safari & desktop)
    if (richHtml) {
      const box = document.createElement("div");
      box.contentEditable = "true";
      box.setAttribute("inputmode", "none");
      box.setAttribute("aria-hidden", "true");
      box.style.position = "fixed";
      box.style.top = "0";
      box.style.left = "0";
      box.style.width = "2px";
      box.style.height = "2px";
      box.style.opacity = "0.01";
      box.style.overflow = "hidden";
      box.style.fontSize = "16px";
      box.innerHTML = richHtml;
      document.body.appendChild(box);
      document.addEventListener("copy", onCopy, true);
      try {
        const range = document.createRange();
        range.selectNodeContents(box);
        const sel = window.getSelection ? window.getSelection() : null;
        if (sel) {
          sel.removeAllRanges();
          sel.addRange(range);
        }
        copied = document.execCommand("copy");
      } catch (e) {
        copied = false;
      } finally {
        document.removeEventListener("copy", onCopy, true);
        if (box.parentNode) box.parentNode.removeChild(box);
      }
    }

    // Path B: Plain textarea selection fallback (compatible with iOS Safari & legacy WebViews)
    if (!copied) {
      const temp = document.createElement("textarea");
      temp.value = plainStr;
      temp.setAttribute("aria-hidden", "true");
      temp.style.position = "fixed";
      temp.style.top = "0";
      temp.style.left = "0";
      temp.style.width = "2px";
      temp.style.height = "2px";
      temp.style.opacity = "0.01";
      temp.style.fontSize = "16px";
      temp.style.border = "0";
      temp.style.padding = "0";
      temp.setAttribute("inputmode", "none");
      temp.readOnly = true;
      document.body.appendChild(temp);
      if (!isTouchDevice()) {
        try { temp.focus({ preventScroll: true }); } catch (e) { temp.focus(); }
      }
      temp.select();
      try { temp.setSelectionRange(0, temp.value.length); } catch (e) {}
      document.addEventListener("copy", onCopy, true);
      try {
        copied = document.execCommand("copy");
      } catch (e) {
        copied = false;
      } finally {
        document.removeEventListener("copy", onCopy, true);
        if (temp.parentNode) temp.parentNode.removeChild(temp);
      }
    }

    restoreFocusAfter();
    return copied;
    } finally {
      isProgrammaticEdit = prevProg;
    }
  };

  let ok = false;
  const hasNativeBridge = Boolean(window.AndroidBridge);
  if (hasNativeBridge) {
    try {
      if (richHtml && typeof window.AndroidBridge.copyHtml === "function") {
        ok = Boolean(window.AndroidBridge.copyHtml(plainStr, richHtml));
      } else if (typeof window.AndroidBridge.copyPlain === "function") {
        ok = Boolean(window.AndroidBridge.copyPlain(plainStr));
      }
    } catch (e) {
      ok = false;
    }
  }
  const isSecure = window.isSecureContext !== false || hasNativeBridge;
  const canUseAsyncRich = Boolean(
    !ok &&
    isSecure &&
    navigator.clipboard &&
    typeof navigator.clipboard.write === "function" &&
    typeof ClipboardItem === "function"
  );
  const canUseAsyncPlain = Boolean(
    !ok &&
    isSecure &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === "function"
  );

  // On non-secure contexts (e.g. HTTP LAN testing), run execFallbackCopy synchronously inside user gesture
  if (!ok && !canUseAsyncRich && !canUseAsyncPlain) {
    ok = execFallbackCopy();
  } else if (!ok && richHtml) {
    if (canUseAsyncRich) {
      try {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/html": new Blob([richHtml], { type: "text/html" }),
            "text/plain": new Blob([plainStr], { type: "text/plain" })
          })
        ]);
        ok = true;
      } catch (e) {
        ok = false;
      }
    }
    if (!ok && canUseAsyncPlain) {
      try {
        await navigator.clipboard.writeText(plainStr);
        ok = true;
      } catch (e) {
        ok = false;
      }
    }
    if (!ok) {
      ok = execFallbackCopy();
    }
  } else if (!ok) {
    if (canUseAsyncPlain) {
      try {
        await navigator.clipboard.writeText(plainStr);
        ok = true;
      } catch (e) {
        ok = false;
      }
    }
    if (!ok) {
      ok = execFallbackCopy();
    }
  }

  if (ok || (options && options.allowInAppFallback && inAppClipboard)) {
    markButtonCopied(triggerBtn);
    const label = ok
      ? ((options && options.label) || "Copied")
      : "Copied (ready to paste in editor)";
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

// Front-page rich paste handler (preserves tables, merges, colWidths, rules & auto-converts both panes)
function applyRichDocToMainPane(textarea, richDoc) {
  if (!textarea || !richDoc) return;
  const norm = normalizeRichDoc(richDoc);
  const origId = textarea.id;
  const detected = detectPastedScript(norm.text);
  let targetId = origId;
  let routed = false;
  if (origId === "legacy_text" && detected === "unicode") {
    targetId = "unicode_text";
    routed = true;
  } else if (origId === "unicode_text" && detected === "legacy") {
    targetId = "legacy_text";
    routed = true;
  }

  const targetEl = $(targetId);
  if (!targetEl) return;

  draftNeedsFreshStart = false;
  mainHistory.flush();
  lastQuickViewInputTs = Date.now();
  lastManualScrollTs = 0;

  if ($("legacy_text").value.trim() || $("unicode_text").value.trim() || paneHasStructuredDoc("legacy_text") || paneHasStructuredDoc("unicode_text")) {
    saveRecentDraft();
  }

  const beforeLegacy = $("legacy_text").value;
  const beforeUnicode = $("unicode_text").value;
  const beforeLatinSpans = normalizeLatinSpans(legacyLatinSpans, beforeLegacy.length);
  const beforeRichDocs = snapshotSavedRichDocsPair();

  isProgrammaticEdit = true;
  try {
    targetEl.value = norm.text;
    savedFieldRichDocs[targetId] = cloneRichDoc(norm);
    if (targetId === "legacy_text") legacyLatinSpans = [];
    lastMasterPane = targetId;
    if (autoConvertEnabled) {
      scheduleAutoConvert(targetId, true);
    } else {
      panesInSync = inferPanesInSync();
      unsyncedSourceField = panesInSync ? null : targetId;
      syncAllKnownFieldStates();
      updateCount();
      saveDraft();
    }
  } finally {
    isProgrammaticEdit = false;
  }

  commitBothEdit(beforeLegacy, beforeUnicode, $("legacy_text").value, $("unicode_text").value, targetId, beforeLatinSpans, legacyLatinSpans, beforeRichDocs, snapshotSavedRichDocsPair());
  saveRecentDraft();
  refreshMainPaneMirror(targetId, true);

  const otherLabel = otherPaneId(targetId) === "unicode_text" ? "Unicode" : "DevLys 010";
  const targetLabel = targetId === "unicode_text" ? "Unicode" : "DevLys 010";
  if (autoConvertEnabled) {
    flash(routed ? `Detected ${targetLabel} — converted with table to ${otherLabel}` : "Pasted & converted with table");
  } else {
    flash(routed ? `Detected ${targetLabel} — pasted with table` : "Pasted with table");
  }
}

// Unified paste handler: wrong-box routing, smart stale-draft replacement, instant conversion & 1-tap Copy toast
function applyPastedTextToField(textarea, text, explicitSel = null) {
  if (!textarea || !text) return;

  if (textarea.id === "fullEditor") {
    if (pasteIntoSelectedTableCells({ plainText: text })) {
      return;
    }
    editorHistory.flush(() => captureEditorState());
    const offs = explicitSel || getEffectiveFormatSelection();
    clearPendingFormatSel();
    const start = offs.start;
    const end = offs.end;
    const prevVal = getEditorText();
    const prevSnap = { value: prevVal, selStart: start, selEnd: end };
    let switched = false;
    isProgrammaticEdit = true;
    try {
      const explicitSt = (editorTypingFormat && editorTypingFormat.offset === start) ? editorTypingFormat : null;
      editorTypingFormat = null;
      const nextVal = replaceEditorRange(start, end, text, "end", explicitSt);
      if (activeField === "legacy_text" && editorLatinSpans.length) {
        editorLatinSpans = shiftLatinSpansForEdit(editorLatinSpans, prevVal, nextVal, start, end);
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
    safeFocusElement(textarea);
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
    const beforeRichDocs = snapshotSavedRichDocsPair();
    isProgrammaticEdit = true;
    try {
      $("legacy_text").value = "";
      $("unicode_text").value = "";
      legacyLatinSpans = [];
      savedFieldRichDocs = { legacy_text: null, unicode_text: null };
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
    commitBothEdit(beforeLegacy, beforeUnicode, $("legacy_text").value, $("unicode_text").value, targetId, beforeLatinSpans, legacyLatinSpans, beforeRichDocs, snapshotSavedRichDocsPair());
  } else {
    const start = routed ? targetEl.value.length : origStart;
    const end = routed ? targetEl.value.length : origEnd;
    const shouldReplaceRouted = routed && (!textarea.value.trim() || origSelectedAll) && autoConvertEnabled;
    const beforeSnap = {
      value: targetEl.value,
      latinSpans: targetId === "legacy_text" ? normalizeLatinSpans(legacyLatinSpans, targetEl.value.length) : null,
      richDoc: (savedFieldRichDocs[targetId] && savedFieldRichDocs[targetId].text === targetEl.value)
        ? cloneRichDoc(savedFieldRichDocs[targetId]) : null,
      selStart: shouldReplaceRouted ? 0 : start,
      selEnd: shouldReplaceRouted ? targetEl.value.length : end
    };
    isProgrammaticEdit = true;
    try {
      if (shouldReplaceRouted) {
        if (targetEl.value.trim()) saveRecentDraft();
        if (targetId === "legacy_text") legacyLatinSpans = [];
        savedFieldRichDocs[targetId] = null;
        targetEl.value = text;
        try { targetEl.setSelectionRange(text.length, text.length); } catch (e) {}
      } else {
        const prefix = (routed && targetEl.value && !/\s$/.test(targetEl.value)) ? "\n" : "";
        targetEl.setRangeText(prefix + text, start, end, "end");
        savedFieldRichDocs[targetId] = null;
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
  safeFocusElement(targetEl);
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

function extractTableSelectionSubDoc(tblCtx) {
  if (!tblCtx || !tblCtx.table || !tblCtx.gridInfo || !tblCtx.selectedEntries || !tblCtx.selectedEntries.length) {
    return null;
  }
  const { rect, gridInfo, table, doc } = tblCtx;
  const subRows = [];
  for (let r = rect.r1; r <= rect.r2; r++) {
    const subRow = [];
    let c = rect.c1;
    while (c <= rect.c2) {
      const en = gridInfo.grid[r] && gridInfo.grid[r][c];
      if (!en) {
        subRow.push(createEmptyTableCell(table.wrap));
        c += 1;
        continue;
      }
      if (en.r0 === r && en.c0 === c) {
        subRow.push(normalizeTableCell({
          ...en.cell,
          colspan: Math.min(en.cell.colspan, rect.c2 - c + 1),
          rowspan: Math.min(en.cell.rowspan, rect.r2 - r + 1)
        }));
      }
      c = en.c1 + 1;
    }
    if (subRow.length) subRows.push(subRow);
  }
  if (!subRows.length) return null;
  return itemsToDoc([normalizeTableItem({ type: "table", wrap: table.wrap, rows: subRows })], doc.margins);
}

function copyActiveTableCells(triggerBtn = null) {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return false;
  flushPendingEditorCompositionUpgrade();
  const doc = extractEditorRichDoc();
  const tblCtx = getActiveTableContext(doc);
  if (!tblCtx || !tblCtx.selectedEntries.length) {
    flash("Tap inside a table cell first");
    return false;
  }
  const isLeg = activeField === "legacy_text";
  const subDoc = extractTableSelectionSubDoc(tblCtx);
  if (!subDoc) return false;
  const richHtml = buildRichHtmlForEditorDoc(subDoc, isLeg, [], { forceRich: true });
  const cellCount = tblCtx.selectedEntries.length;
  copyValue(subDoc.text, triggerBtn, {
    label: cellCount > 1 ? `Copied ${cellCount} cells` : "Copied cell",
    richHtml,
    richDoc: subDoc,
    isInlineFragment: false,
    isLegacy: isLeg,
    allowInAppFallback: true,
    clearTarget: null
  });
  return true;
}

function shiftLatinSpansForDeletedRanges(spans, deletedRanges, newMaxLen) {
  if (!Array.isArray(spans) || !spans.length || !Array.isArray(deletedRanges) || !deletedRanges.length) {
    return normalizeLatinSpans(spans, newMaxLen);
  }
  const sortedDel = deletedRanges
    .filter(r => r && r[1] > r[0])
    .sort((a, b) => a[0] - b[0]);
  if (!sortedDel.length) return normalizeLatinSpans(spans, newMaxLen);

  const out = [];
  for (let i = 0; i < spans.length; i++) {
    let s = spans[i][0];
    let e = spans[i][1];
    let shiftS = 0;
    let shiftE = 0;
    let dropped = false;
    for (let d = 0; d < sortedDel.length; d++) {
      const ds = sortedDel[d][0];
      const de = sortedDel[d][1];
      const dLen = de - ds;
      if (de <= s) {
        shiftS += dLen;
        shiftE += dLen;
      } else if (ds >= e) {
        break;
      } else {
        // Overlap with deleted cell text -> drop span inside cleared cell
        dropped = true;
        break;
      }
    }
    if (!dropped) {
      const ns = s - shiftS;
      const ne = e - shiftE;
      if (ne > ns) out.push([ns, ne]);
    }
  }
  return normalizeLatinSpans(out, newMaxLen);
}

function clearSelectedTableCells(showToast = true) {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return false;
  flushPendingEditorCompositionUpgrade();
  const doc = extractEditorRichDoc();
  const tblCtx = getActiveTableContext(doc);
  if (!tblCtx || !tblCtx.selectedEntries.length) return false;
  const anyNonEmpty = tblCtx.selectedEntries.some(en => Boolean(en.cell.text));
  if (!anyNonEmpty) {
    if (showToast) {
      flash(tblCtx.selectedEntries.length > 1 ? "Selected cells are already empty" : "Cell is already empty");
    }
    return false;
  }

  editorHistory.flush(() => captureEditorState());
  const savedRange = selectedTableRange ? { ...selectedTableRange } : null;
  const savedActive = activeTableCellRef ? { ...activeTableCellRef } : null;
  const wasEditingActiveCell = Boolean(
    savedActive &&
    !savedRange &&
    (sameTableCellRef(editingTableCellRef, savedActive) || (!isTouchCellSelectMode() && isEditorFocused()))
  );

  // Compute exact deleted character ranges so DevLys Latin spans elsewhere stay aligned
  const deletedRanges = [];
  if (activeField === "legacy_text" && editorLatinSpans.length) {
    const beforeMap = computeItemsOffsetMap(tblCtx.items);
    const clearedKeys = new Set(tblCtx.selectedEntries.map(en => `${tblCtx.itemIdx}:${en.rowIdx}:${en.cellIdx}`));
    for (let i = 0; i < beforeMap.cellRanges.length; i++) {
      const cr = beforeMap.cellRanges[i];
      if (clearedKeys.has(`${cr.itemIdx}:${cr.rowIdx}:${cr.cellIdx}`) && cr.end > cr.start) {
        deletedRanges.push([cr.start, cr.end]);
      }
    }
  }

  tblCtx.selectedEntries.forEach(en => {
    const prevBase = getCellBaseInlineStyle(en.cell);
    if (!isDefaultRunStyle(prevBase)) en.cell.cellStyle = normalizeRunStyle(prevBase);
    en.cell.text = "";
    en.cell.runs = [];
  });
  const nextDoc = itemsToDoc(tblCtx.items, doc.margins);
  if (activeField === "legacy_text" && editorLatinSpans.length && deletedRanges.length) {
    editorLatinSpans = shiftLatinSpansForDeletedRanges(editorLatinSpans, deletedRanges, nextDoc.text.length);
  }
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;

  if (!wasEditingActiveCell && isTouchCellSelectMode()) {
    suppressEditorKeyboardForTableTouch(450);
  }

  isProgrammaticEdit = true;
  try {
    editorTypingFormat = null;
    activeTableCellRef = savedActive;
    selectedTableRange = savedRange;
    renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
    if (scroller) scroller.scrollTop = savedScroll;
    if (wasEditingActiveCell && savedActive) {
      focusTableCell(savedActive.itemIdx, savedActive.rowIdx, savedActive.cellIdx, false, true);
    }
    syncKnownEditorState();
    editorCount();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  syncFormatToolbarState();
  if (showToast) {
    const n = tblCtx.selectedEntries.length;
    flash(n > 1 ? `Cleared ${n} cells` : "Cell cleared", {
      actionLabel: "Undo",
      onAction: () => { hideToast(); performEditorUndo(false); },
      duration: 4200
    });
  }
  return true;
}

function removeSelectedTextOrClearCells(showToast = true) {
  if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return false;
  flushPendingEditorCompositionUpgrade();
  const doc = extractEditorRichDoc();
  const tblCtx = getActiveTableContext(doc);
  const isMultiCell = Boolean(tblCtx && tblCtx.selectedEntries && tblCtx.selectedEntries.length > 1);

  // 1. Multi-cell table selection -> clear contents of all selected cells
  if (isMultiCell) {
    clearPendingFormatSel();
    return clearSelectedTableCells(showToast);
  }

  // 2. Non-empty text selection anywhere (paragraph, across paragraphs, or inside a cell) -> remove selected text
  const sel = getEffectiveFormatSelection();
  if (sel && sel.end > sel.start) {
    const ed = $("fullEditor");
    if (!ed) return false;
    editorHistory.flush(() => captureEditorState());
    clearPendingFormatSel();
    clearLastNonEmptyEditorSel();

    const s = Math.max(0, Math.min(doc.text.length, sel.start));
    const e = Math.max(s, Math.min(doc.text.length, sel.end));
    if (e <= s) return false;

    const nextDoc = replaceEditorRangeInDoc(doc, s, e, "", null);
    if (activeField === "legacy_text" && editorLatinSpans.length) {
      editorLatinSpans = shiftLatinSpansForDeletedRanges(editorLatinSpans, [[s, e]], nextDoc.text.length);
    }

    const scroller = getEditorScroller();
    const savedScroll = scroller ? scroller.scrollTop : 0;
    const caretPos = Math.max(0, Math.min(nextDoc.text.length, s));
    const keepEditCell = activeTableCellRef && sameTableCellRef(editingTableCellRef, activeTableCellRef)
      ? { ...activeTableCellRef }
      : null;

    isProgrammaticEdit = true;
    try {
      editorTypingFormat = null;
      if (!docHasTables(nextDoc)) {
        activeTableCellRef = null;
        editingTableCellRef = null;
        selectedTableRange = null;
      }
      renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
      if (scroller) scroller.scrollTop = savedScroll;
      if (keepEditCell && findTdElementByRef(keepEditCell.itemIdx, keepEditCell.rowIdx, keepEditCell.cellIdx)) {
        activeTableCellRef = keepEditCell;
        editingTableCellRef = keepEditCell;
        applyActiveTableCellVisuals();
      }
      const focusTarget = (keepEditCell && isTouchCellSelectMode())
        ? (findTdElementByRef(keepEditCell.itemIdx, keepEditCell.rowIdx, keepEditCell.cellIdx) || ed)
        : ed;
      if (safeFocusElement(focusTarget)) {
        setEditorSelectionOffsets(caretPos, caretPos);
      } else {
        lastEditorSel = { start: caretPos, end: caretPos };
      }
      syncActiveTableCellFromSelection();
      syncKnownEditorState();
      editorCount();
      if (isEditorFindOpen()) updateEditorFindMatches(false);
    } finally {
      isProgrammaticEdit = false;
    }
    commitEditorSnapshot();
    syncFormatToolbarState();
    if (showToast) {
      flash("Removed selected text", {
        actionLabel: "Undo",
        onAction: () => { hideToast(); performEditorUndo(false); },
        duration: 4200
      });
    }
    return true;
  }

  // 3. Single active cell (no text range highlighted) -> clear active cell contents
  if (tblCtx && tblCtx.activeEntry) {
    clearPendingFormatSel();
    return clearSelectedTableCells(showToast);
  }

  syncQatClearButtonState(doc, tblCtx);
  return false;
}

function extractSingleTableItemFromDoc(doc) {
  if (!doc || !docHasTables(doc)) return null;
  const items = docToItems(doc);
  let foundTable = null;
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (it.type === "table") {
      if (foundTable) return null; // multiple tables -> fall back to plain text broadcast
      foundTable = it;
    } else if (it.type === "p" && it.text.trim()) {
      return null; // non-empty text outside table -> fall back to combined broadcast
    } else if (it.type === "pagebreak") {
      return null;
    }
  }
  return foundTable;
}

function cloneCellRunsNormalized(runs, maxLen) {
  return normalizeRichRuns(
    (runs || []).map(r => ({
      start: r.start,
      end: r.end,
      bold: Boolean(r.bold),
      italic: Boolean(r.italic),
      underline: r.underline || null,
      size: r.size ?? null
    })),
    maxLen
  );
}

function pasteTableDocIntoSingleActiveCell(pastedDoc, explicitSel = null) {
  const ed = $("fullEditor");
  if (!ed || !pastedDoc) return false;
  const srcTable = extractSingleTableItemFromDoc(pastedDoc);
  if (!srcTable) return false;

  let prevDoc = extractEditorRichDoc();
  let tblCtx = getActiveTableContext(prevDoc);
  if (!tblCtx || tblCtx.selectedEntries.length !== 1 || !tblCtx.activeEntry) return false;

  const srcGrid = buildTableGrid(srcTable);
  if (!srcGrid.entries.length) return false;

  const offs = explicitSel || getEffectiveFormatSelection();
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;
  let docToUse = cloneRichDoc(pastedDoc);
  let scriptNote = "";

  const insText = docToUse.text || "";
  const insDetected = detectPastedScript(insText);
  if (activeField === "unicode_text" && insDetected === "legacy" && !HAS_DEVANAGARI_RE.test(insText)) {
    docToUse = convertRichDocScript(docToUse, "legacy_text", []).doc;
    scriptNote = " (converted to Unicode)";
  } else if (activeField === "legacy_text" && HAS_DEVANAGARI_RE.test(insText)) {
    const origField = editorSnapshotBeforeOpen ? editorSnapshotBeforeOpen.field : null;
    const nextKind = origField === "unicode_text" ? "editor" : "detected";
    prevDoc = upgradeMixedDevlysDocToUnicode(prevDoc, editorLatinSpans);
    editorLatinSpans = [];
    applyEditorFieldUI("unicode_text", nextKind);
    tblCtx = getActiveTableContext(prevDoc);
    if (!tblCtx || !tblCtx.activeEntry) return false;
    scriptNote = " (switched to Unicode)";
  }

  const convTable = extractSingleTableItemFromDoc(docToUse);
  if (!convTable) return false;
  const convGrid = buildTableGrid(convTable);
  if (!convGrid.entries.length) return false;

  editorHistory.flush(() => captureEditorState());
  const { items, gridInfo, activeEntry, itemIdx } = tblCtx;

  // 1x1 copied cell -> paste directly inside the active cell (preserving cursor splice or full cell replace)
  if (convGrid.rowCount === 1 && convGrid.colCount === 1) {
    const srcCell = convGrid.entries[0].cell;
    const cleanTxt = String(srcCell.text || "").replace(/\r\n?/g, "\n").replace(/\t/g, "    ");
    const map = computeItemsOffsetMap(items);
    const cellMap = map.cellRanges.find(cr => cr.itemIdx === itemIdx && cr.rowIdx === activeEntry.rowIdx && cr.cellIdx === activeEntry.cellIdx);
    const targetCell = activeEntry.cell;
    const cellWasEmpty = !targetCell.text;
    const isSelectOnlyCell = isSingleSelectedTableCellNotEditing(tblCtx);
    let nextCaretOffset = cellMap ? cellMap.start + cleanTxt.length : offs.start + cleanTxt.length;

    if (!isSelectOnlyCell && cellMap && !cellWasEmpty && offs.start >= cellMap.start && offs.end <= cellMap.end) {
      const locS = offs.start - cellMap.start;
      const locE = offs.end - cellMap.start;
      const spliced = spliceLocalTextAndRuns(targetCell.text, targetCell.runs, locS, locE, cleanTxt);
      const mergedRuns = spliced.runs.slice();
      for (let k = 0; k < srcCell.runs.length; k++) {
        const rn = srcCell.runs[k];
        mergedRuns.push({ start: locS + rn.start, end: locS + rn.end, bold: rn.bold, italic: rn.italic, underline: rn.underline, size: rn.size });
      }
      targetCell.text = spliced.text;
      targetCell.runs = normalizeRichRuns(mergedRuns, spliced.text.length);
      if (locS === 0 && locE === cellMap.end - cellMap.start) {
        targetCell.align = srcCell.align;
        targetCell.valign = srcCell.valign;
        targetCell.wrap = srcCell.wrap;
      }
      nextCaretOffset = cellMap.start + locS + cleanTxt.length;
    } else {
      targetCell.text = cleanTxt;
      targetCell.runs = cloneCellRunsNormalized(srcCell.runs, cleanTxt.length);
      const srcCs = getCellBaseInlineStyle(srcCell);
      if (!isDefaultRunStyle(srcCs)) targetCell.cellStyle = normalizeRunStyle(srcCs);
      else delete targetCell.cellStyle;
      targetCell.align = srcCell.align;
      targetCell.valign = srcCell.valign;
      targetCell.wrap = srcCell.wrap;
    }

    const nextDoc = itemsToDoc(items, prevDoc.margins);
    isProgrammaticEdit = true;
    try {
      editorTypingFormat = null;
      activeTableCellRef = { itemIdx, rowIdx: activeEntry.rowIdx, cellIdx: activeEntry.cellIdx };
      selectedTableRange = null;
      if (activeField !== "legacy_text") editorLatinSpans = [];
      renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
      if (scroller) scroller.scrollTop = savedScroll;
      if (!isSelectOnlyCell) {
        setEditorSelectionOffsets(nextCaretOffset, nextCaretOffset);
      }
      syncKnownEditorState();
      editorCount();
      if (isEditorFindOpen()) updateEditorFindMatches(false);
    } finally {
      isProgrammaticEdit = false;
    }
    commitEditorSnapshot();
    if (!isSelectOnlyCell) {
      const fTarget = (isTouchCellSelectMode() && editingTableCellRef)
        ? (findTdElementByRef(editingTableCellRef.itemIdx, editingTableCellRef.rowIdx, editingTableCellRef.cellIdx) || ed)
        : ed;
      safeFocusElement(fTarget);
    }
    syncFormatToolbarState();
    flash(`Pasted into cell${scriptNote}`);
    return true;
  }

  // Multi-cell copied sub-table pasted at a single active cell -> fill cells starting from (r0, c0) within table bounds
  const startR = activeEntry.r0;
  const startC = activeEntry.c0;
  const touched = new Set();
  let maxR = startR;
  let maxC = startC;
  for (let sr = 0; sr < convGrid.rowCount; sr++) {
    const tr = startR + sr;
    if (tr >= gridInfo.rowCount) break;
    for (let sc = 0; sc < convGrid.colCount; sc++) {
      const tc = startC + sc;
      if (tc >= gridInfo.colCount) break;
      const srcEn = convGrid.grid[sr] && convGrid.grid[sr][sc];
      const dstEn = gridInfo.grid[tr] && gridInfo.grid[tr][tc];
      if (!srcEn || !dstEn || touched.has(dstEn.cell)) continue;
      touched.add(dstEn.cell);
      const cleanTxt = String(srcEn.cell.text || "").replace(/\r\n?/g, "\n").replace(/\t/g, "    ");
      dstEn.cell.text = cleanTxt;
      dstEn.cell.runs = cloneCellRunsNormalized(srcEn.cell.runs, cleanTxt.length);
      dstEn.cell.align = srcEn.cell.align;
      dstEn.cell.valign = srcEn.cell.valign;
      dstEn.cell.wrap = srcEn.cell.wrap;
      if (dstEn.r1 > maxR) maxR = dstEn.r1;
      if (dstEn.c1 > maxC) maxC = dstEn.c1;
    }
  }
  if (!touched.size) return false;

  const nextDoc = itemsToDoc(items, prevDoc.margins);
  isProgrammaticEdit = true;
  try {
    editorTypingFormat = null;
    activeTableCellRef = { itemIdx, rowIdx: activeEntry.rowIdx, cellIdx: activeEntry.cellIdx };
    selectedTableRange = touched.size > 1 ? { itemIdx, r1: startR, c1: startC, r2: maxR, c2: maxC } : null;
    if (activeField !== "legacy_text") editorLatinSpans = [];
    renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
    if (scroller) scroller.scrollTop = savedScroll;
    syncKnownEditorState();
    editorCount();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  syncFormatToolbarState();
  flash(`Pasted into ${touched.size} ${touched.size === 1 ? "cell" : "cells"}${scriptNote}`);
  return true;
}

function pasteIntoSelectedTableCells(payload) {
  const ed = $("fullEditor");
  if (!ed || !payload) return false;
  let prevDoc = extractEditorRichDoc();
  let tblCtx = getActiveTableContext(prevDoc);
  const singleSelectedMode = Boolean(tblCtx && isSingleSelectedTableCellNotEditing(tblCtx));
  if (!tblCtx || (tblCtx.selectedEntries.length <= 1 && !singleSelectedMode)) return false;
  // If a single cell is selected and clipboard holds a multi-cell table, delegate to pasteTableDocIntoSingleActiveCell to fill grid!
  if (singleSelectedMode && payload.richDoc) {
    const srcTblCheck = extractSingleTableItemFromDoc(payload.richDoc);
    if (srcTblCheck) {
      const gCheck = buildTableGrid(srcTblCheck);
      if (gCheck.rowCount > 1 || gCheck.colCount > 1) return false;
    }
  }

  const isRich = Boolean(payload.richDoc);
  let docToInsert = isRich ? cloneRichDoc(payload.richDoc) : null;
  let plainText = isRich ? (docToInsert.text || "") : String(payload.plainText || "").replace(/\r\n?/g, "\n");
  const applyMeta = Boolean(payload.applyBlockMeta);
  const savedRange = selectedTableRange ? { ...selectedTableRange } : null;
  const savedActive = activeTableCellRef ? { ...activeTableCellRef } : null;
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;

  editorHistory.flush(() => captureEditorState());

  // Cross-script handling so pasting DevLys into Unicode (or Unicode into DevLys) stays script-consistent
  let scriptNote = "";
  const insDetected = detectPastedScript(plainText);
  if (activeField === "unicode_text" && insDetected === "legacy" && !HAS_DEVANAGARI_RE.test(plainText)) {
    if (docToInsert) {
      docToInsert = convertRichDocScript(docToInsert, "legacy_text", []).doc;
      plainText = docToInsert.text || "";
    } else {
      plainText = convertDevlysToUnicodeWithSpans(plainText, []);
    }
    scriptNote = " (converted to Unicode)";
  } else if (activeField === "legacy_text" && HAS_DEVANAGARI_RE.test(plainText)) {
    const origField = editorSnapshotBeforeOpen ? editorSnapshotBeforeOpen.field : null;
    const nextKind = origField === "unicode_text" ? "editor" : "detected";
    prevDoc = upgradeMixedDevlysDocToUnicode(prevDoc, editorLatinSpans);
    editorLatinSpans = [];
    applyEditorFieldUI("unicode_text", nextKind);
    tblCtx = getActiveTableContext(prevDoc);
    if (!tblCtx || tblCtx.selectedEntries.length <= 1) return false;
    scriptNote = " (switched to Unicode)";
  }

  const { items, rect, selectedEntries } = tblCtx;
  const cellCount = selectedEntries.length;

  const applySingleCellDataToTarget = (targetCell, srcData, applyCellStyle) => {
    const cleanTxt = String(srcData.text || "").replace(/\r\n?/g, "\n").replace(/\t/g, "    ");
    targetCell.text = cleanTxt;
    targetCell.runs = cloneCellRunsNormalized(srcData.runs, cleanTxt.length);
    const srcCs = getCellBaseInlineStyle(srcData);
    if (!isDefaultRunStyle(srcCs)) targetCell.cellStyle = normalizeRunStyle(srcCs);
    else delete targetCell.cellStyle;
    if (applyCellStyle) {
      if (VALID_ALIGNS.has(srcData.align)) targetCell.align = srcData.align;
      if (VALID_VALIGNS.has(srcData.valign)) targetCell.valign = srcData.valign;
      if (typeof srcData.wrap === "boolean") targetCell.wrap = srcData.wrap;
    }
  };

  if (docToInsert) {
    const srcTable = extractSingleTableItemFromDoc(docToInsert);
    if (srcTable) {
      const srcGrid = buildTableGrid(srcTable);
      const srcR = Math.max(1, srcGrid.rowCount);
      const srcC = Math.max(1, srcGrid.colCount);
      if (srcR === 1 && srcC === 1 && srcGrid.entries[0]) {
        // Single copied cell -> broadcast text, runs & cell formatting into ALL selected cells
        const srcCell = srcGrid.entries[0].cell;
        selectedEntries.forEach(en => applySingleCellDataToTarget(en.cell, srcCell, true));
      } else {
        // Multi-cell copied sub-table -> tile/map across the selected rectangle
        selectedEntries.forEach(en => {
          const sr = ((en.r0 - rect.r1) % srcR + srcR) % srcR;
          const sc = ((en.c0 - rect.c1) % srcC + srcC) % srcC;
          const srcEn = (srcGrid.grid[sr] && srcGrid.grid[sr][sc]) || srcGrid.entries[0];
          if (srcEn && srcEn.cell) {
            applySingleCellDataToTarget(en.cell, srcEn.cell, true);
          }
        });
      }
    } else {
      // Non-table richDoc (e.g. text selected & copied from a cell or paragraph) -> fill ALL selected cells
      const rawTxt = String(docToInsert.text || "").replace(/\r\n?/g, "\n");
      let cleanTxt = rawTxt;
      let mappedRuns = docToInsert.runs || [];
      if (rawTxt.includes("\t")) {
        // Remap run offsets cleanly if any tab expands to 4 spaces
        const parts = [];
        const offMap = new Array(rawTxt.length + 1);
        let outLen = 0;
        for (let i = 0; i < rawTxt.length; i++) {
          offMap[i] = outLen;
          if (rawTxt[i] === "\t") { parts.push("    "); outLen += 4; }
          else { parts.push(rawTxt[i]); outLen += 1; }
        }
        offMap[rawTxt.length] = outLen;
        cleanTxt = parts.join("");
        mappedRuns = mappedRuns.map(r => ({ ...r, start: offMap[r.start] ?? r.start, end: offMap[r.end] ?? r.end }));
      }
      const blk0 = (docToInsert.blocks && docToInsert.blocks[0]) ? docToInsert.blocks[0] : null;
      const singleAlign = (applyMeta && blk0 && VALID_ALIGNS.has(blk0.align) && blk0.align !== "left") ? blk0.align : null;
      const normRuns = cloneCellRunsNormalized(mappedRuns, cleanTxt.length);
      if (normRuns.length === 0 && !singleAlign) {
        // Unformatted copied fragment -> keep each target cell's own formatting
        selectedEntries.forEach(en => applyPlainTextKeepingCellFormat(en.cell, cleanTxt));
      } else {
        selectedEntries.forEach(en => {
          en.cell.text = cleanTxt;
          en.cell.runs = cloneCellRunsNormalized(normRuns, cleanTxt.length);
          const nextCs = getCellBaseInlineStyle(en.cell);
          if (!isDefaultRunStyle(nextCs)) en.cell.cellStyle = normalizeRunStyle(nextCs);
          else delete en.cell.cellStyle;
          if (singleAlign) en.cell.align = singleAlign;
        });
      }
    }
  } else {
    // Plain text paste: keep each target cell's own formatting (bold/italic/underline/size/align/valign/wrap)
    if (plainText.includes("\t")) {
      const tsvRows = plainText.split("\n").map(line => line.split("\t"));
      const srcR = Math.max(1, tsvRows.length);
      selectedEntries.forEach(en => {
        const sr = ((en.r0 - rect.r1) % srcR + srcR) % srcR;
        const rowArr = tsvRows[sr] || [""];
        const srcC = Math.max(1, rowArr.length);
        const sc = ((en.c0 - rect.c1) % srcC + srcC) % srcC;
        applyPlainTextKeepingCellFormat(en.cell, rowArr[sc] || "");
      });
    } else {
      selectedEntries.forEach(en => applyPlainTextKeepingCellFormat(en.cell, plainText));
    }
  }

  const nextDoc = itemsToDoc(items, prevDoc.margins);
  isProgrammaticEdit = true;
  try {
    editorTypingFormat = null;
    activeTableCellRef = savedActive;
    selectedTableRange = savedRange;
    if (activeField !== "legacy_text") editorLatinSpans = [];
    renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
    if (scroller) scroller.scrollTop = savedScroll;
    syncKnownEditorState();
    editorCount();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  syncFormatToolbarState();
  flash(cellCount === 1 ? `Pasted into cell${scriptNote}` : `Pasted into ${cellCount} cells${scriptNote}`);
  return true;
}

function pasteRichDocIntoFullEditor(pastedDoc, applyBlockMeta = true, toastLabel = "Pasted with formatting", explicitSel = null) {
  const ed = $("fullEditor");
  if (!ed || !pastedDoc) return false;
  if (pasteIntoSelectedTableCells({ richDoc: pastedDoc, applyBlockMeta })) {
    return true;
  }
  if (pasteTableDocIntoSingleActiveCell(pastedDoc, explicitSel)) {
    return true;
  }
  editorHistory.flush(() => captureEditorState());
  const offs = explicitSel || getEffectiveFormatSelection();
  clearPendingFormatSel();
  let prevDoc = extractEditorRichDoc();
  let docToInsert = cloneRichDoc(pastedDoc);
  const pastedHasStruct = docHasStructuredItems(docToInsert);
  const scroller = getEditorScroller();
  const savedScroll = scroller ? scroller.scrollTop : 0;
  let switched = false;
  let customToast = toastLabel;

  // Handle cross-script rich/table paste cleanly BEFORE splicing so tables & formatting are 100% preserved
  const insText = docToInsert.text || "";
  const insDetected = detectPastedScript(insText);
  if (activeField === "unicode_text" && insDetected === "legacy" && !HAS_DEVANAGARI_RE.test(insText)) {
    const hasExistingUni = HAS_DEVANAGARI_RE.test(prevDoc.text);
    if (hasExistingUni) {
      docToInsert = convertRichDocScript(docToInsert, "legacy_text", []).doc;
      customToast = "Detected DevLys — pasted & converted to Unicode";
    } else if (!prevDoc.text.trim()) {
      const origField = editorSnapshotBeforeOpen ? editorSnapshotBeforeOpen.field : null;
      applyEditorFieldUI("legacy_text", origField === "legacy_text" ? "editor" : "detected");
      switched = true;
      customToast = "Detected DevLys 010 — switched to DevLys 010 editor";
    }
  } else if (activeField === "legacy_text" && HAS_DEVANAGARI_RE.test(insText)) {
    const origField = editorSnapshotBeforeOpen ? editorSnapshotBeforeOpen.field : null;
    const nextKind = origField === "unicode_text" ? "editor" : "detected";
    if (prevDoc.text.trim()) {
      prevDoc = upgradeMixedDevlysDocToUnicode(prevDoc, editorLatinSpans);
      customToast = "Converted existing DevLys to Unicode & pasted";
    } else {
      customToast = "Detected Unicode — switched to Unicode editor";
    }
    editorLatinSpans = [];
    applyEditorFieldUI("unicode_text", nextKind);
    switched = true;
  }

  const prevSnap = { value: prevDoc.text, selStart: offs.start, selEnd: offs.end };
  if (pastedHasStruct) {
    activeTableCellRef = null;
    editingTableCellRef = null;
    selectedTableRange = null;
    tableDragAnchor = null;
  }

  isProgrammaticEdit = true;
  try {
    editorTypingFormat = null;
    const nextDoc = insertRichDocIntoEditor(prevDoc, offs.start, offs.end, docToInsert, applyBlockMeta);
    if (activeField === "legacy_text" && editorLatinSpans.length) {
      editorLatinSpans = shiftLatinSpansForEdit(editorLatinSpans, prevDoc.text, nextDoc.text, offs.start, offs.end);
    }
    renderEditorRichDoc(nextDoc, activeField === "legacy_text", editorLatinSpans);
    if (scroller) scroller.scrollTop = savedScroll;
    const caretEnd = computePostPasteCaret(nextDoc, offs.start, docToInsert);
    setEditorSelectionOffsets(caretEnd, caretEnd);
    if (!switched) {
      switched = handleEditorScriptSync(prevSnap, true);
    }
    if (activeField !== "legacy_text") editorLatinSpans = [];
    syncActiveTableCellFromSelection();
    syncKnownEditorState();
    editorCount();
    if (isEditorFindOpen()) updateEditorFindMatches(false);
  } finally {
    isProgrammaticEdit = false;
  }
  commitEditorSnapshot();
  safeFocusElement(ed);
  if (customToast) flash(customToast);
  return true;
}

function copyEditorContent(triggerBtn, mode = "auto") {
  flushPendingEditorCompositionUpgrade();
  const doc = extractEditorRichDoc();
  const isLeg = activeField === "legacy_text";

  // Dedicated Full-Document Copy (Bottom "Copy All" button & Ctrl+Shift+C)
  if (mode === "full") {
    clearPendingFormatSel();
    const val = doc.text;
    const richHtml = buildRichHtmlForEditorDoc(doc, isLeg, isLeg ? editorLatinSpans : [], { forceRich: true });
    if (!val && !richHtml) {
      flash("Nothing to copy");
      return;
    }
    copyValue(val, triggerBtn, {
      label: "Copied full document",
      richHtml,
      richDoc: doc,
      isInlineFragment: false,
      isLegacy: isLeg,
      allowInAppFallback: true,
      clearTarget: "fullEditor"
    });
    return;
  }

  const sel = getEffectiveFormatSelection();
  clearPendingFormatSel();
  const tblCtx = getActiveTableContext(doc);
  let val = "";
  let richHtml = null;
  let copiedDoc = doc;
  let copiedSelection = false;
  let copiedInline = false;
  let copyToastLabel = "Copied full document";

  const hasTextSel = sel.end > sel.start;
  const isStrictSubSel = hasTextSel && (sel.end - sel.start < doc.text.length);

  if (tblCtx && tblCtx.selectedEntries.length > 1) {
    const subDoc = extractTableSelectionSubDoc(tblCtx);
    if (subDoc) {
      copiedDoc = subDoc;
      val = subDoc.text;
      richHtml = buildRichHtmlForEditorDoc(subDoc, isLeg, [], { forceRich: true });
      copiedSelection = true;
      copyToastLabel = `Copied ${tblCtx.selectedEntries.length} cells`;
    }
  } else if ((mode === "selection" && hasTextSel) || isStrictSubSel) {
    const sliced = sliceRichDoc(doc, sel.start, sel.end, isLeg ? editorLatinSpans : []);
    val = sliced.doc.text;
    copiedDoc = sliced.doc;
    copiedInline = !docHasStructuredItems(doc) ? sliced.isInlineFragment : !val.includes("\n");
    richHtml = buildRichHtmlForEditorDoc(copiedDoc, isLeg, sliced.latinSpans, {
      forceRich: true,
      inlineFragment: copiedInline
    });
    copiedSelection = true;
    copyToastLabel = "Copied selection";
  } else if (tblCtx && tblCtx.activeEntry) {
    // Active single table cell (no text substring highlighted) -> copy that cell with formatting
    const cell = tblCtx.activeEntry.cell;
    const hasCellStyle = Boolean(cell.cellStyle && !isDefaultRunStyle(cell.cellStyle));
    if (!cell.text && !hasCellStyle) {
      flash("Cell is empty");
      return;
    }
    const subDoc = extractTableSelectionSubDoc(tblCtx);
    if (subDoc) {
      copiedDoc = subDoc;
      val = subDoc.text;
      richHtml = buildRichHtmlForEditorDoc(subDoc, isLeg, [], { forceRich: true });
      copiedSelection = true;
      copyToastLabel = "Copied cell";
    }
  } else if (mode === "selection") {
    flash("Select text or tap a table cell to copy");
    return;
  } else {
    val = doc.text;
    copiedDoc = doc;
    richHtml = buildRichHtmlForEditorDoc(doc, isLeg, isLeg ? editorLatinSpans : [], { forceRich: true });
  }

  copyValue(val, triggerBtn, {
    label: copyToastLabel,
    richHtml,
    richDoc: copiedDoc,
    isInlineFragment: copiedInline,
    isLegacy: isLeg,
    allowInAppFallback: true,
    clearTarget: copiedSelection ? null : "fullEditor"
  });
}

async function pasteIntoTextarea(textarea) {
  if (!textarea) return;
  const isFullEd = textarea.id === "fullEditor";

  if (isFullEd) {
    // Capture caret/selection & multi-cell table range SYNCHRONOUSLY before any async clipboard prompt!
    const targetSel = getEffectiveFormatSelection();
    const savedTblRange = selectedTableRange ? { ...selectedTableRange } : null;
    const savedTblCell = activeTableCellRef ? { ...activeTableCellRef } : null;
    const restoreTblSel = () => {
      if (savedTblCell && !activeTableCellRef) activeTableCellRef = { ...savedTblCell };
      if (savedTblRange && !selectedTableRange) selectedTableRange = { ...savedTblRange };
    };
    clearPendingFormatSel();
    const normNl = s => String(s || "").replace(/\r\n?/g, "\n");

    let htmlText = "";
    let plainText = "";
    let systemReadSucceeded = false;

    // 1. Native Android APK clipboard bridge first (synchronous, zero prompt, never fails on WebView)
    if (window.AndroidBridge && typeof window.AndroidBridge.readClipboard === "function") {
      try {
        plainText = String(window.AndroidBridge.readClipboard() || "");
        systemReadSucceeded = true;
      } catch (e) {
        systemReadSucceeded = false;
      }
    }

    // 2. Browser async clipboard: read() gets both HTML + plain text in one gesture; fallback to readText()
    if (!systemReadSucceeded && window.isSecureContext !== false && navigator.clipboard) {
      if (typeof navigator.clipboard.read === "function") {
        try {
          const items = await navigator.clipboard.read();
          systemReadSucceeded = true;
          for (let i = 0; i < items.length; i++) {
            const types = items[i].types || [];
            if (!htmlText && types.includes("text/html")) {
              const b = await items[i].getType("text/html");
              htmlText = await b.text();
            }
            if (!plainText && types.includes("text/plain")) {
              const b = await items[i].getType("text/plain");
              plainText = await b.text();
            }
          }
        } catch (e) {
          systemReadSucceeded = false;
        }
      }
      if (!systemReadSucceeded && typeof navigator.clipboard.readText === "function") {
        try {
          plainText = await navigator.clipboard.readText();
          systemReadSucceeded = true;
        } catch (e) {
          systemReadSucceeded = false;
        }
      }
    }

    const cleanPlain = normNl(plainText);

    restoreTblSel();

    // 3. Exact match against our lossless in-app richDoc FIRST (preserves tables, merges, colWidths, rowHeights, pagebreaks, indents)
    if (
      cleanPlain &&
      inAppClipboard &&
      inAppClipboard.richDoc &&
      normNl(inAppClipboard.plain) === cleanPlain &&
      (hasRichFormatting(inAppClipboard.richDoc) || docHasStructuredItems(inAppClipboard.richDoc))
    ) {
      pasteRichDocIntoFullEditor(inAppClipboard.richDoc, !inAppClipboard.isInlineFragment, "Pasted with formatting", targetSel);
      return;
    }

    // 4. Parse external rich HTML (MS Word, Google Docs, web pages, tables)
    if (htmlText) {
      const parsed = parseRichHtmlToDoc(htmlText, activeField === "legacy_text");
      if (parsed && parsed.doc && (parsed.doc.text || docHasStructuredItems(parsed.doc))) {
        pasteRichDocIntoFullEditor(parsed.doc, parsed.hasExplicitBlocks, "Pasted with formatting", targetSel);
        return;
      }
    }

    // 5. External plain text
    if (cleanPlain) {
      applyPastedTextToField(textarea, cleanPlain, targetSel);
      return;
    }

    // 6. In-app clipboard fallback ONLY when OS clipboard read was blocked/unavailable (HTTP LAN / iOS Safari / Firefox)
    if (!systemReadSucceeded && inAppClipboard && (inAppClipboard.richDoc || inAppClipboard.plain)) {
      if (inAppClipboard.richDoc && (hasRichFormatting(inAppClipboard.richDoc) || docHasStructuredItems(inAppClipboard.richDoc))) {
        pasteRichDocIntoFullEditor(inAppClipboard.richDoc, !inAppClipboard.isInlineFragment, "Pasted with formatting", targetSel);
        return;
      }
      if (inAppClipboard.plain) {
        applyPastedTextToField(textarea, inAppClipboard.plain, targetSel);
        return;
      }
    }

    // 7. Legacy execCommand("paste") fallback (desktop only — never pop mobile keyboard)
    if (!isTouchDevice() && !systemReadSucceeded && document.execCommand) {
      try {
        textarea.focus({ preventScroll: true });
        setEditorSelectionOffsets(targetSel.start, targetSel.end);
        if (document.execCommand("paste")) {
          return;
        }
      } catch (e) {}
    }

    if (systemReadSucceeded) {
      flash("Clipboard is empty");
    } else {
      flash("Use Ctrl+V / long-press Paste, or allow clipboard access");
    }
    return;
  }

  // Main workspace textareas (preserve tables & page breaks on Paste button too)
  try {
    const normNl = s => String(s || "").replace(/\r\n?/g, "\n");
    let text = "";
    let htmlText = "";
    let sysReadOk = false;
    if (window.AndroidBridge && typeof window.AndroidBridge.readClipboard === "function") {
      text = String(window.AndroidBridge.readClipboard() || "");
      sysReadOk = true;
    } else if (window.isSecureContext !== false && navigator.clipboard) {
      if (typeof navigator.clipboard.read === "function") {
        try {
          const items = await navigator.clipboard.read();
          sysReadOk = true;
          for (let i = 0; i < items.length; i++) {
            const types = items[i].types || [];
            if (!htmlText && types.includes("text/html")) {
              const b = await items[i].getType("text/html");
              htmlText = await b.text();
            }
            if (!text && types.includes("text/plain")) {
              const b = await items[i].getType("text/plain");
              text = await b.text();
            }
          }
        } catch (e) {
          sysReadOk = false;
        }
      }
      if (!sysReadOk && typeof navigator.clipboard.readText === "function") {
        text = await navigator.clipboard.readText();
        sysReadOk = true;
      }
    }

    const cleanPlain = normNl(text);
    if (
      cleanPlain &&
      inAppClipboard &&
      inAppClipboard.richDoc &&
      normNl(inAppClipboard.plain) === cleanPlain &&
      docHasStructuredItems(inAppClipboard.richDoc)
    ) {
      applyRichDocToMainPane(textarea, inAppClipboard.richDoc);
      return;
    }
    if (htmlText) {
      const parsed = parseRichHtmlToDoc(htmlText, textarea.id === "legacy_text");
      if (parsed && parsed.doc && docHasStructuredItems(parsed.doc)) {
        applyRichDocToMainPane(textarea, parsed.doc);
        return;
      }
    }
    if (!text) {
      if (inAppClipboard && inAppClipboard.richDoc && docHasStructuredItems(inAppClipboard.richDoc)) {
        applyRichDocToMainPane(textarea, inAppClipboard.richDoc);
        return;
      }
      if (inAppClipboard && inAppClipboard.plain) {
        applyPastedTextToField(textarea, inAppClipboard.plain);
        return;
      }
      flash("Clipboard is empty");
      return;
    }
    applyPastedTextToField(textarea, text);
  } catch (error) {
    if (inAppClipboard && inAppClipboard.richDoc && docHasStructuredItems(inAppClipboard.richDoc)) {
      applyRichDocToMainPane(textarea, inAppClipboard.richDoc);
      return;
    }
    if (inAppClipboard && inAppClipboard.plain) {
      applyPastedTextToField(textarea, inAppClipboard.plain);
      return;
    }
    flash("Allow clipboard access, then try Paste again");
    safeFocusElement(textarea);
  }
}

function clearAllTextareas() {
  draftNeedsFreshStart = false;
  lastMismatchToast = { field: null, value: "" };
  if (autoConvertEnabled) flushAutoConvert();
  cancelPendingConversions();
  if (!$("legacy_text").value && !$("unicode_text").value && !paneHasStructuredDoc("legacy_text") && !paneHasStructuredDoc("unicode_text")) return;
  saveRecentDraft();
  mainHistory.flush();
  const activeId = (document.activeElement && (document.activeElement.id === "legacy_text" || document.activeElement.id === "unicode_text"))
    ? document.activeElement.id
    : lastMasterPane;
  const beforeLegacy = $("legacy_text").value;
  const beforeUnicode = $("unicode_text").value;
  const beforeLatinSpans = normalizeLatinSpans(legacyLatinSpans, beforeLegacy.length);
  const beforeRichDocs = snapshotSavedRichDocsPair();
  isProgrammaticEdit = true;
  try {
    $("legacy_text").value = "";
    $("unicode_text").value = "";
    legacyLatinSpans = [];
    savedFieldRichDocs = { legacy_text: null, unicode_text: null };
    panesInSync = true;
    unsyncedSourceField = null;
    syncAllKnownFieldStates();
    clearAllPaneLineMirrors(true);
    updateCount();
    saveDraft();
  } finally {
    isProgrammaticEdit = false;
  }
  commitBothEdit(beforeLegacy, beforeUnicode, "", "", activeId, beforeLatinSpans, [], beforeRichDocs, { legacy_text: null, unicode_text: null });
  restoreMobileFocusIfNeeded();
  flash("Cleared — tap Undo to restore");
}

function clearTextarea(textarea) {
  if (!textarea) return;
  const isFullEd = textarea.id === "fullEditor";
  if (!isFullEd && autoConvertEnabled) {
    clearAllTextareas();
    return;
  }
  const curVal = isFullEd ? getEditorText() : textarea.value;
  const hasEdTbl = isFullEd
    ? Boolean(textarea.querySelector(".ed-table, .ed-pagebreak"))
    : paneHasStructuredDoc(textarea.id);
  if (!curVal && !hasEdTbl) return;

  const beforeSnap = isFullEd
    ? null
    : {
      value: textarea.value,
      latinSpans: textarea.id === "legacy_text" ? normalizeLatinSpans(legacyLatinSpans, textarea.value.length) : null,
      richDoc: (savedFieldRichDocs[textarea.id] && savedFieldRichDocs[textarea.id].text === textarea.value)
        ? cloneRichDoc(savedFieldRichDocs[textarea.id]) : null,
      selStart: textarea.selectionStart ?? textarea.value.length,
      selEnd: textarea.selectionEnd ?? textarea.value.length
    };
  if (isFullEd) {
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
    if (isFullEd) {
      clearLastNonEmptyEditorSel();
      clearPendingFormatSel();
      editorLatinSpans = [];
      editorTypingFormat = null;
      preComposeEditorState = null;
      activeTableCellRef = null;
      editingTableCellRef = null;
      selectedTableRange = null;
      tableDragAnchor = null;
      renderEditorRichDoc(createPlainRichDoc(""), activeField === "legacy_text", []);
      setEditorSelectionOffsets(0, 0);
      handleEditorScriptSync(lastKnownEditorState, false);
      syncKnownEditorState();
      editorCount();
      if (isEditorFindOpen()) updateEditorFindMatches(false);
    } else {
      textarea.value = "";
      savedFieldRichDocs[textarea.id] = null;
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
  if (isFullEd) {
    commitEditorSnapshot();
  } else {
    commitFieldEdit(textarea.id, beforeSnap, { value: "", latinSpans: textarea.id === "legacy_text" ? [] : null, selStart: 0, selEnd: 0 });
    restoreMobileFocusIfNeeded(textarea.id);
  }
  flash("Cleared — tap Undo to restore");
}

function enableTabAsSpaces(textarea) {
  textarea.addEventListener("keydown", function (event) {
    if (this.id === "fullEditor" && handleTableKeydown(event)) return;
    // Allow Shift+Tab to move focus normally for keyboard accessibility (WCAG 2.1.2)
    if (event.key !== "Tab" || event.shiftKey) return;
    event.preventDefault();
    const isFullEd = this.id === "fullEditor";
    if (isFullEd) {
      editorHistory.flush(() => captureEditorState());
    } else {
      mainHistory.flush();
    }
    const offs = isFullEd ? getEditorSelectionOffsets() : null;
    const beforeVal = isFullEd ? getEditorText() : this.value;
    const beforeSnap = {
      value: beforeVal,
      latinSpans: this.id === "legacy_text" ? normalizeLatinSpans(legacyLatinSpans, beforeVal.length) : null,
      selStart: isFullEd ? offs.start : (this.selectionStart ?? beforeVal.length),
      selEnd: isFullEd ? offs.end : (this.selectionEnd ?? beforeVal.length)
    };
    isProgrammaticEdit = true;
    try {
      if (isFullEd) {
        const nextVal = replaceEditorRange(beforeSnap.selStart, beforeSnap.selEnd, "    ", "end");
        if (activeField === "legacy_text" && editorLatinSpans.length) {
          editorLatinSpans = shiftLatinSpansForEdit(editorLatinSpans, beforeSnap.value, nextVal, beforeSnap.selStart, beforeSnap.selEnd);
        }
        syncKnownEditorState();
        editorCount();
        if (isEditorFindOpen()) updateEditorFindMatches(false);
      } else {
        this.setRangeText("    ", this.selectionStart, this.selectionEnd, "end");
        savedFieldRichDocs[this.id] = null;
        if (this.id === "legacy_text") {
          legacyLatinSpans = shiftLatinSpansForEdit(
            legacyLatinSpans,
            beforeSnap.value,
            this.value,
            beforeSnap.selStart,
            beforeSnap.selEnd
          );
        }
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
    if (isFullEd) {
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

// Desktop Mode: Fast double-spacebar hit inserts Hindi full stop "।" (Unicode) or "A" (DevLys 010)
const DESKTOP_DOUBLE_SPACE_MS = 550;
const DESKTOP_MODIFIER_KEYS = new Set(["Shift", "CapsLock", "NumLock", "ScrollLock"]);
const desktopDoubleSpaceState = {
  targetId: null,
  ts: 0,
  spaceOffset: -1,
  lastSpaceKeyTs: 0,
  lastSpaceKeyTargetId: null
};

function isDesktopDoubleSpaceAllowed() {
  if (!window.matchMedia) return true;
  const primaryCoarse = window.matchMedia("(pointer: coarse)").matches;
  const hasFinePointer = window.matchMedia("(any-pointer: fine)").matches;
  // Disable on touch-only mobile/tablet devices; allow desktops and touchscreen laptops with mouse/trackpad
  if (primaryCoarse && !hasFinePointer) return false;
  return true;
}

function resetDesktopDoubleSpace(clearKeyTrack = false) {
  desktopDoubleSpaceState.targetId = null;
  desktopDoubleSpaceState.ts = 0;
  desktopDoubleSpaceState.spaceOffset = -1;
  if (clearKeyTrack) {
    desktopDoubleSpaceState.lastSpaceKeyTs = 0;
    desktopDoubleSpaceState.lastSpaceKeyTargetId = null;
  }
}

function isSpaceChar(ch) {
  return ch === " " || ch === "\u00A0";
}

function canInsertHindiFullStopAfter(ch, isLegacy) {
  if (!ch || ch.length !== 1) return false;
  if (/[\s\u00A0\u200B]/.test(ch)) return false;
  if (isLegacy && !HAS_DEVANAGARI_RE.test(ch)) {
    // In DevLys 010, A is '।', % is ':', '-' is dot/hyphen; most other ASCII symbols are Hindi letters/matras
    if (ch === "A" || ch === "।" || ch === "॥" || ch === "%" || ch === "-" || ch === "–" || ch === "—" || ch === "(") {
      return false;
    }
    return true;
  }
  if (/[।॥.,;:!?…\-–—\/\(\[\{'"“‘]/.test(ch)) {
    return false;
  }
  return true;
}

function readTargetTextAndCaret(el) {
  const isFullEd = el.id === "fullEditor";
  const isLegacy = isFullEd ? (activeField === "legacy_text") : (el.id === "legacy_text");
  if (isFullEd) {
    const offs = getEditorSelectionOffsets();
    if (!offs.inEditor) return null;
    return { isFullEd: true, isLegacy, text: getEditorText(), selStart: offs.start, selEnd: offs.end };
  }
  const text = el.value;
  return {
    isFullEd: false,
    isLegacy,
    text,
    selStart: el.selectionStart ?? text.length,
    selEnd: el.selectionEnd ?? text.length
  };
}

function applyDesktopDoubleSpaceFullStop(el, replaceStart, replaceEnd, prevWordChar) {
  const isFullEd = el.id === "fullEditor";
  const isLegacy = isFullEd ? (activeField === "legacy_text") : (el.id === "legacy_text");
  const useLegacyDanda = isLegacy && !HAS_DEVANAGARI_RE.test(prevWordChar || "");
  const replacement = useLegacyDanda ? "A " : "। ";

  resetDesktopDoubleSpace(true);

  if (isFullEd) {
    editorHistory.flush(() => captureEditorState());
    const prevVal = getEditorText();
    const predictedNextVal = prevVal.slice(0, replaceStart) + replacement + prevVal.slice(replaceEnd);
    isProgrammaticEdit = true;
    try {
      if (activeField === "legacy_text" && editorLatinSpans.length) {
        editorLatinSpans = shiftLatinSpansForEdit(editorLatinSpans, prevVal, predictedNextVal, replaceStart, replaceEnd);
      }
      replaceEditorRange(replaceStart, replaceEnd, replacement, "end");
      syncKnownEditorState();
      editorCount();
      if (activeTableCellRef) scheduleTableHandlesSync();
      scheduleEditorRulerSync(false);
      scheduleEditorCaretVisible({ center: false });
      if (isEditorFindOpen()) updateEditorFindMatches(false);
    } finally {
      isProgrammaticEdit = false;
    }
    commitEditorSnapshot();
    scheduleEditorAutoSave();
    return;
  }

  mainHistory.flush();
  const prevVal = el.value;
  const beforeSnap = {
    value: prevVal,
    latinSpans: isLegacy ? normalizeLatinSpans(legacyLatinSpans, prevVal.length) : null,
    selStart: el.selectionStart ?? prevVal.length,
    selEnd: el.selectionEnd ?? prevVal.length
  };
  isProgrammaticEdit = true;
  try {
    el.setRangeText(replacement, replaceStart, replaceEnd, "end");
    draftNeedsFreshStart = false;
    savedFieldRichDocs[el.id] = null;
    if (autoConvertEnabled) savedFieldRichDocs[otherPaneId(el.id)] = null;
    if (isLegacy) {
      legacyLatinSpans = shiftLatinSpansForEdit(legacyLatinSpans, beforeSnap.value, el.value, replaceStart, replaceEnd);
    }
    lastQuickViewInputTs = Date.now();
    lastManualScrollTs = 0;
    syncKnownFieldState(el.id);
    updateCount({ syncQuickView: false });
    scheduleSaveDraft();
    if (autoConvertEnabled) {
      scheduleAutoConvert(el.id);
    } else {
      markPanesUnsynced(el.id);
    }
  } finally {
    isProgrammaticEdit = false;
  }
  commitFieldEdit(el.id, beforeSnap, {
    value: el.value,
    latinSpans: isLegacy ? normalizeLatinSpans(legacyLatinSpans, el.value.length) : null,
    selStart: el.selectionStart ?? el.value.length,
    selEnd: el.selectionEnd ?? el.value.length
  });
}

function enableDesktopDoubleSpaceFullStop(el) {
  if (!el) return;
  el.addEventListener("blur", () => resetDesktopDoubleSpace(true));
  el.addEventListener("mousedown", () => resetDesktopDoubleSpace(true));

  // Layer 1: Direct non-IME Spacebar interception (instant, zero flicker)
  el.addEventListener("keydown", function (event) {
    if (!isDesktopDoubleSpaceAllowed()) return;
    if (event.defaultPrevented) return;
    if (DESKTOP_MODIFIER_KEYS.has(event.key)) return;
    if (event.ctrlKey || event.metaKey || event.altKey) {
      resetDesktopDoubleSpace(true);
      return;
    }

    const isSpaceKey = event.key === " " || event.key === "Spacebar" || event.code === "Space" || event.keyCode === 32;
    const isImeProcess = event.key === "Process" || event.keyCode === 229;
    const isImeSpace = isImeProcess && (event.code === "Space" || !event.code);

    if (event.repeat) {
      resetDesktopDoubleSpace(true);
      return;
    }

    const now = Date.now();
    if (isSpaceKey || isImeSpace) {
      desktopDoubleSpaceState.lastSpaceKeyTs = now;
      desktopDoubleSpaceState.lastSpaceKeyTargetId = this.id;
    }

    // Let Windows Hindi IME / Phonetic / Google Input Tools finish composition in compositionend/input
    if (event.isComposing || isImeProcess) {
      return;
    }

    if (!isSpaceKey) {
      resetDesktopDoubleSpace(true);
      return;
    }

    const snap = readTargetTextAndCaret(this);
    if (!snap || snap.selStart !== snap.selEnd) {
      resetDesktopDoubleSpace(false);
      return;
    }

    const { text, selStart, isLegacy } = snap;
    const isFastSecondSpace =
      desktopDoubleSpaceState.targetId === this.id &&
      desktopDoubleSpaceState.spaceOffset === selStart - 1 &&
      (now - desktopDoubleSpaceState.ts) <= DESKTOP_DOUBLE_SPACE_MS &&
      selStart >= 2 &&
      isSpaceChar(text[selStart - 1]) &&
      canInsertHindiFullStopAfter(text[selStart - 2], isLegacy);

    if (isFastSecondSpace) {
      event.preventDefault();
      applyDesktopDoubleSpaceFullStop(this, selStart - 1, selStart, text[selStart - 2]);
      return;
    }

    if (selStart >= 1 && canInsertHindiFullStopAfter(text[selStart - 1], isLegacy)) {
      desktopDoubleSpaceState.targetId = this.id;
      desktopDoubleSpaceState.ts = now;
      desktopDoubleSpaceState.spaceOffset = selStart;
    } else {
      resetDesktopDoubleSpace(false);
    }
  });

  // Layer 2: IME / compositionend / fallback input handler (handles Windows Indic IME, Phonetic, Google Input Tools)
  const handlePostSpaceInput = function (event) {
    if (isProgrammaticEdit || !isDesktopDoubleSpaceAllowed()) return;
    if (event.type === "input") {
      if (event.isComposing) return;
      const itype = event.inputType || "";
      if (
        itype.startsWith("delete") ||
        itype.startsWith("history") ||
        itype === "insertFromPaste" ||
        itype === "insertFromDrop" ||
        itype === "insertParagraph" ||
        itype === "insertLineBreak"
      ) {
        resetDesktopDoubleSpace(true);
        return;
      }
    }

    const snap = readTargetTextAndCaret(this);
    if (!snap || snap.selStart !== snap.selEnd) {
      resetDesktopDoubleSpace(false);
      return;
    }

    const { text, selStart, isLegacy } = snap;
    const now = Date.now();
    const recentSpaceKey =
      desktopDoubleSpaceState.lastSpaceKeyTargetId === this.id &&
      (now - desktopDoubleSpaceState.lastSpaceKeyTs) <= DESKTOP_DOUBLE_SPACE_MS;
    const insertedEndsWithSpace = typeof event.data === "string" && /[ \u00A0]$/.test(event.data);

    // Case A: 2nd fast space was just inserted by an IME (bypassing keydown preventDefault)
    if (
      selStart >= 3 &&
      isSpaceChar(text[selStart - 1]) &&
      isSpaceChar(text[selStart - 2]) &&
      canInsertHindiFullStopAfter(text[selStart - 3], isLegacy) &&
      desktopDoubleSpaceState.targetId === this.id &&
      desktopDoubleSpaceState.spaceOffset === selStart - 2 &&
      (now - desktopDoubleSpaceState.ts) <= DESKTOP_DOUBLE_SPACE_MS
    ) {
      applyDesktopDoubleSpaceFullStop(this, selStart - 2, selStart, text[selStart - 3]);
      return;
    }

    // Case B: 1st space was inserted (e.g., Spacebar committed a Windows Hindi IME word with trailing space)
    if (
      selStart >= 2 &&
      isSpaceChar(text[selStart - 1]) &&
      canInsertHindiFullStopAfter(text[selStart - 2], isLegacy) &&
      (event.type === "compositionend" || insertedEndsWithSpace || recentSpaceKey)
    ) {
      const alreadyArmedHere =
        desktopDoubleSpaceState.targetId === this.id &&
        desktopDoubleSpaceState.spaceOffset === selStart - 1 &&
        (now - desktopDoubleSpaceState.ts) <= DESKTOP_DOUBLE_SPACE_MS;
      if (!alreadyArmedHere) {
        desktopDoubleSpaceState.targetId = this.id;
        desktopDoubleSpaceState.ts = now;
        desktopDoubleSpaceState.spaceOffset = selStart - 1;
      }
      return;
    }

    if (event.type === "input") {
      resetDesktopDoubleSpace(false);
    }
  };

  el.addEventListener("input", handlePostSpaceInput);
  el.addEventListener("compositionend", handlePostSpaceInput);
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

  try {
    const rawSize = localStorage.getItem(EDITOR_SIZE_KEY);
    const mappedSize = rawSize && LEGACY_EDITOR_SIZE_MAP[rawSize] ? LEGACY_EDITOR_SIZE_MAP[rawSize] : rawSize;
    if (mappedSize && EDITOR_FONT_SIZES[mappedSize]) {
      currentEditorSize = mappedSize;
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

  try {
    const savedFmt = localStorage.getItem(SAVE_FORMAT_KEY);
    if (savedFmt === "pdf" || savedFmt === "txt" || savedFmt === "docx" || savedFmt === "template") {
      saveSelectedFormat = savedFmt;
    }
  } catch (e) {}
  try {
    editorAutoSavePreferred = localStorage.getItem(EDITOR_AUTOSAVE_PREF_KEY) === "1";
  } catch (e) {
    editorAutoSavePreferred = false;
  }
  try {
    const savedRuler = localStorage.getItem(RULER_PREF_KEY);
    setEditorRulerVisible(savedRuler === null ? true : savedRuler === "1", false);
  } catch (e) {
    setEditorRulerVisible(true, false);
  }
  try {
    const savedVM = localStorage.getItem(EDITOR_VIEW_MODE_KEY);
    const defaultVM = window.innerWidth < 768 ? "mobile" : "print";
    setEditorViewMode((savedVM === "mobile" || savedVM === "print") ? savedVM : defaultVM, false);
  } catch (e) {
    setEditorViewMode(window.innerWidth < 768 ? "mobile" : "print", false);
  }
  bindKeepMobileFocus($("autoConvert"));
  $("autoConvert").addEventListener("click", () => {
    applyAutoConvert(!autoConvertEnabled);
    restoreMobileFocusIfNeeded();
    flash(autoConvertEnabled ? "Auto-convert On" : "Auto-convert Off");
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
    savedFieldRichDocs.legacy_text = null;
    if (autoConvertEnabled) savedFieldRichDocs.unicode_text = null;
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
    savedFieldRichDocs.unicode_text = null;
    if (autoConvertEnabled) savedFieldRichDocs.legacy_text = null;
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
  const handleEditorNativePaste = e => {
    if (isProgrammaticEdit || e.defaultPrevented) return;
    const htmlData = e.clipboardData && e.clipboardData.getData("text/html");
    const rawText = e.clipboardData && e.clipboardData.getData("text/plain");
    const cleanText = String(rawText || "").replace(/\r\n?/g, "\n");
    const offs = getEditorSelectionOffsets();

    // 1. Exact lossless match against in-app copy (preserves tables, merges, colWidths, rowHeights, pagebreaks)
    if (
      cleanText &&
      inAppClipboard &&
      inAppClipboard.richDoc &&
      String(inAppClipboard.plain || "").replace(/\r\n?/g, "\n") === cleanText &&
      (hasRichFormatting(inAppClipboard.richDoc) || docHasStructuredItems(inAppClipboard.richDoc))
    ) {
      e.preventDefault();
      pasteRichDocIntoFullEditor(inAppClipboard.richDoc, !inAppClipboard.isInlineFragment, "Pasted with formatting", offs);
      return;
    }

    // 2. External rich HTML (supports tables including empty tables, bold/italic/underline/sizes)
    if (htmlData) {
      const parsed = parseRichHtmlToDoc(htmlData, activeField === "legacy_text");
      if (parsed && parsed.doc && (parsed.doc.text || docHasStructuredItems(parsed.doc))) {
        e.preventDefault();
        pasteRichDocIntoFullEditor(parsed.doc, parsed.hasExplicitBlocks, "Pasted with formatting", offs);
        return;
      }
    }

    if (!cleanText) return;
    e.preventDefault();
    applyPastedTextToField($("fullEditor"), cleanText, offs);
  };
  $("fullEditor").addEventListener("paste", handleEditorNativePaste);

  const handleEditorNativeCopyOrCut = (e, isCut) => {
    if (isProgrammaticEdit || e.defaultPrevented || !e.clipboardData) return;
    flushPendingEditorCompositionUpgrade();
    const doc = extractEditorRichDoc();
    const isLeg = activeField === "legacy_text";

    // Multi-cell dragged/Shift-selected table range (works with Ctrl+C / Ctrl+X even when DOM selection was cleared)
    const tblCtx = getActiveTableContext(doc);
    if (tblCtx && tblCtx.selectedEntries.length > 1) {
      const subDoc = extractTableSelectionSubDoc(tblCtx);
      if (!subDoc) return;
      const richHtml = buildRichHtmlForEditorDoc(subDoc, isLeg, [], { forceRich: true });
      e.preventDefault();
      e.clipboardData.setData("text/plain", subDoc.text);
      if (richHtml) e.clipboardData.setData("text/html", richHtml);
      inAppClipboard = {
        plain: subDoc.text,
        html: richHtml,
        richDoc: cloneRichDoc(subDoc),
        isInlineFragment: false,
        isLegacy: isLeg,
        ts: Date.now()
      };
      if (window.AndroidBridge && typeof window.AndroidBridge.copyHtml === "function" && richHtml) {
        try { window.AndroidBridge.copyHtml(subDoc.text, richHtml); } catch (err) {}
      }
      const n = tblCtx.selectedEntries.length;
      if (isCut) {
        clearSelectedTableCells(false);
        flash(`Cut ${n} cells`);
      } else {
        flash(`Copied ${n} cells`);
      }
      return;
    }

    const offs = getEditorSelectionOffsets();
    if (!offs.inEditor || offs.end <= offs.start) {
      // Collapsed caret inside a single active table cell -> Ctrl+C / Ctrl+X copies/cuts that single cell!
      if (tblCtx && tblCtx.activeEntry) {
        const cell = tblCtx.activeEntry.cell;
        const hasCellStyle = Boolean(cell.cellStyle && !isDefaultRunStyle(cell.cellStyle));
        if (!cell.text && !hasCellStyle) return;
        const subDoc = extractTableSelectionSubDoc(tblCtx);
        if (!subDoc) return;
        const richHtml = buildRichHtmlForEditorDoc(subDoc, isLeg, [], { forceRich: true });
        e.preventDefault();
        e.clipboardData.setData("text/plain", subDoc.text);
        if (richHtml) e.clipboardData.setData("text/html", richHtml);
        inAppClipboard = {
          plain: subDoc.text,
          html: richHtml,
          richDoc: cloneRichDoc(subDoc),
          isInlineFragment: false,
          isLegacy: isLeg,
          ts: Date.now()
        };
        if (window.AndroidBridge && typeof window.AndroidBridge.copyHtml === "function" && richHtml) {
          try { window.AndroidBridge.copyHtml(subDoc.text, richHtml); } catch (err) {}
        }
        if (isCut) {
          clearSelectedTableCells(false);
          flash("Cut cell");
        } else {
          flash("Copied cell");
        }
      }
      return;
    }
    const sliced = sliceRichDoc(doc, offs.start, offs.end, isLeg ? editorLatinSpans : []);
    if (!sliced.doc.text) return;
    const richHtml = buildRichHtmlForEditorDoc(sliced.doc, isLeg, sliced.latinSpans, {
      forceRich: true,
      inlineFragment: sliced.isInlineFragment
    });
    e.preventDefault();
    e.clipboardData.setData("text/plain", sliced.doc.text);
    if (richHtml) {
      e.clipboardData.setData("text/html", richHtml);
    }
    inAppClipboard = {
      plain: sliced.doc.text,
      html: richHtml,
      richDoc: cloneRichDoc(sliced.doc),
      isInlineFragment: Boolean(sliced.isInlineFragment),
      isLegacy: isLeg,
      ts: Date.now()
    };
    if (window.AndroidBridge && typeof window.AndroidBridge.copyHtml === "function" && richHtml) {
      try { window.AndroidBridge.copyHtml(sliced.doc.text, richHtml); } catch (err) {}
    }
    if (isCut) {
      editorHistory.flush(() => captureEditorState());
      const prevVal = doc.text;
      isProgrammaticEdit = true;
      try {
        const nextVal = replaceEditorRange(offs.start, offs.end, "", "end");
        if (isLeg && editorLatinSpans.length) {
          editorLatinSpans = shiftLatinSpansForEdit(editorLatinSpans, prevVal, nextVal, offs.start, offs.end);
          renderEditorRichDoc(extractEditorRichDoc(), true, editorLatinSpans);
          setEditorSelectionOffsets(offs.start, offs.start);
        }
        syncKnownEditorState();
        editorCount();
        if (isEditorFindOpen()) updateEditorFindMatches(false);
      } finally {
        isProgrammaticEdit = false;
      }
      commitEditorSnapshot();
    }
  };
  $("fullEditor").addEventListener("copy", e => handleEditorNativeCopyOrCut(e, false));
  $("fullEditor").addEventListener("cut", e => handleEditorNativeCopyOrCut(e, true));

  // Document-level clipboard routing when multi-cell table selection is active (DOM selection is cleared during cell drag)
  const canRouteMultiCellClipboard = () => {
    if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return false;
    if (
      ($("saveOverlay") && $("saveOverlay").classList.contains("open")) ||
      ($("templateSaveOverlay") && $("templateSaveOverlay").classList.contains("open")) ||
      ($("recentOverlay") && $("recentOverlay").classList.contains("open")) ||
      ($("aboutOverlay") && $("aboutOverlay").classList.contains("open"))
    ) return false;
    const ae = document.activeElement;
    if (ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA" || ae.tagName === "SELECT")) return false;
    const ctx = getActiveTableContext();
    return Boolean(ctx && ctx.selectedEntries.length >= 1);
  };
  document.addEventListener("paste", e => {
    if (!e.defaultPrevented && canRouteMultiCellClipboard()) {
      handleEditorNativePaste(e);
    }
  });
  document.addEventListener("copy", e => {
    if (!e.defaultPrevented && canRouteMultiCellClipboard()) {
      handleEditorNativeCopyOrCut(e, false);
    }
  });
  document.addEventListener("cut", e => {
    if (!e.defaultPrevented && canRouteMultiCellClipboard()) {
      handleEditorNativeCopyOrCut(e, true);
    }
  });
  $("fullEditor").addEventListener("compositionstart", () => {
    preComposeEditorState = { ...lastKnownEditorState };
  });
  $("fullEditor").addEventListener("focusout", () => {
    setTimeout(() => {
      if ($("editorOverlay") && $("editorOverlay").classList.contains("open") && !isEditorFocused()) {
        syncQatClearButtonState();
      }
    }, 0);
  });
  $("fullEditor").addEventListener("focusin", () => {
    if (isDismissOnlyEditorTapActive() || (Date.now() < suppressEditorFocusUntil && !editingTableCellRef)) {
      blurEditorWithoutSelection();
      return;
    }
  });

  $("fullEditor").addEventListener("mousedown", e => {
    if (isDismissOnlyEditorTapActive()) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const t = e.target;
    if (t && t.closest && t.closest(".ed-tbl-handles, .ed-col-resizer, .ed-row-resizer, .ed-tbl-resize-tip, .ed-tbl-sel-handle, .ed-pagebreak")) {
      e.preventDefault();
      e.stopPropagation();
      suppressEditorKeyboardForTableTouch(600);
      return;
    }
    if (isTouchCellSelectMode() && t && t.closest && t.closest(".ed-table-wrap")) {
      const td = findTdElementFromNode(t);
      const ref = td ? readTdRef(td) : null;
      if (!ref || !sameTableCellRef(editingTableCellRef, ref)) {
        // Prevent synthetic mouse focus on #fullEditor when tapping cell borders or non-editing cells
        e.preventDefault();
        suppressEditorKeyboardForTableTouch(500);
      }
    }
  });

  $("fullEditor").addEventListener("pointerdown", e => {
    if (isDismissOnlyEditorTapActive()) {
      return;
    }
    if (e.target && e.target.closest && e.target.closest(".ed-tbl-handles, .ed-col-resizer, .ed-row-resizer, .ed-tbl-resize-tip, .ed-tbl-sel-handle, .ed-pagebreak")) {
      suppressEditorKeyboardForTableTouch(700);
      return;
    }
    clearLastNonEmptyEditorSel();
    const wrapHit = e.target && e.target.closest ? e.target.closest(".ed-table-wrap") : null;
    const td = findTdElementFromNode(e.target);
    if (!td) {
      if (wrapHit && (e.pointerType === "touch" || isTouchCellSelectMode())) {
        // Tapped outer border or gap of a table on touch -> NEVER focus editor or open keyboard!
        suppressEditorKeyboardForTableTouch(650);
        suppressNextTableClick = true;
        exitTableCellEditMode(true);
        tableDragAnchor = null;
        touchCellTapCandidate = null;
        return;
      }
      releaseEditorKeyboardSuppression();
      if (activeTableCellRef || selectedTableRange || editingTableCellRef) clearTableSelection(true);
      tableDragAnchor = null;
      touchCellTapCandidate = null;
      return;
    }
    const ref = readTdRef(td);
    if (!ref) return;

    // Phone / Touch devices: single tap selects cell (no keyboard/caret); second tap or double tap enters edit mode!
    if (e.pointerType === "touch" || isTouchCellSelectMode()) {
      tableDragAnchor = null;
      if (sameTableCellRef(editingTableCellRef, ref)) {
        // Already editing this exact cell -> allow native caret placement & text selection inside it
        releaseEditorKeyboardSuppression();
        touchCellTapCandidate = null;
        return;
      }
      const wasSameSelected = sameTableCellRef(activeTableCellRef, ref) && !selectedTableRange;
      const now = Date.now();
      const willEnterEdit = wasSameSelected || Boolean(sameTableCellRef(lastTableCellTap.ref, ref) && (now - lastTableCellTap.ts) < 450);
      if (!willEnterEdit) {
        suppressEditorKeyboardForTableTouch(600);
      } else {
        releaseEditorKeyboardSuppression();
      }
      touchCellTapCandidate = {
        ref,
        td,
        wasSameSelected,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
        ts: now
      };
      return;
    }

    const doc = extractEditorRichDoc();
    const tbl = docHasTables(doc) ? doc.items[ref.itemIdx] : null;
    if (!tbl || tbl.type !== "table") return;
    const g = buildTableGrid(tbl);
    const curEn = g.entries.find(en => en.rowIdx === ref.rowIdx && en.cellIdx === ref.cellIdx);
    if (!curEn) return;

    if (e.shiftKey && activeTableCellRef && activeTableCellRef.itemIdx === ref.itemIdx) {
      const prevEn = g.entries.find(en => en.rowIdx === activeTableCellRef.rowIdx && en.cellIdx === activeTableCellRef.cellIdx);
      if (prevEn) {
        e.preventDefault();
        suppressNextTableClick = true;
        selectedTableRange = {
          itemIdx: ref.itemIdx,
          r1: Math.min(prevEn.r0, curEn.r0),
          c1: Math.min(prevEn.c0, curEn.c0),
          r2: Math.max(prevEn.r1, curEn.r1),
          c2: Math.max(prevEn.c1, curEn.c1)
        };
        applyActiveTableCellVisuals();
        syncFormatToolbarState();
        return;
      }
    }

    const tableEl = td.closest("table.ed-table");
    const wrapEl = td.closest(".ed-table-wrap");
    activeTableCellRef = ref;
    selectedTableRange = null;
    tableDragAnchor = {
      itemIdx: ref.itemIdx,
      r0: curEn.r0,
      c0: curEn.c0,
      r1: curEn.r1,
      c1: curEn.c1,
      pointerId: e.pointerId,
      tableEl,
      wrapEl,
      handleEl: null,
      fromHandle: false,
      lockScroll: true,
      hasMovedCells: false,
      startX: e.clientX,
      startY: e.clientY
    };
    applyActiveTableCellVisuals();
  });

  document.addEventListener("touchmove", e => {
    if (e.touches && e.touches.length && touchCellTapCandidate && !touchCellTapCandidate.moved) {
      const t0 = e.touches[0];
      if (Math.hypot(t0.clientX - touchCellTapCandidate.startX, t0.clientY - touchCellTapCandidate.startY) > 10) {
        touchCellTapCandidate.moved = true;
      }
    }
    if (!tableDragAnchor || !e.touches || !e.touches.length) return;
    const t = e.touches[0];
    if (tableDragAnchor.fromHandle || tableDragAnchor.lockScroll || tableDragAnchor.hasMovedCells) {
      e.preventDefault();
      updateTableDragSelectionToPoint(t.clientX, t.clientY);
    }
  }, { passive: false });

  document.addEventListener("touchend", () => {
    if (tableDragAnchor && tableDragAnchor.fromHandle) {
      finishTableDragSelection();
    }
  });

  document.addEventListener("touchcancel", () => {
    if (tableDragAnchor && tableDragAnchor.fromHandle) {
      finishTableDragSelection();
    }
  });

  document.addEventListener("pointermove", e => {
    if (!tableDragAnchor || (e.pointerType === "mouse" && e.buttons !== 1)) return;
    if (tableDragAnchor.pointerId !== undefined && e.pointerId !== tableDragAnchor.pointerId) return;
    if (tableDragAnchor.fromHandle) {
      e.preventDefault();
      updateTableDragSelectionToPoint(e.clientX, e.clientY);
      return;
    }
    const moved = updateTableDragSelectionToPoint(e.clientX, e.clientY);
    if (moved || tableDragAnchor.hasMovedCells) {
      e.preventDefault();
    }
  });

  const finishTableDragSelection = () => {
    if (!tableDragAnchor) return false;
    const anchor = tableDragAnchor;
    tableDragAnchor = null;
    if (anchor.wrapEl) anchor.wrapEl.classList.remove("tbl-selecting");
    if (anchor.handleEl) {
      anchor.handleEl.classList.remove("dragging");
      try { anchor.handleEl.releasePointerCapture(anchor.pointerId); } catch (err) {}
    }
    if (selectedTableRange) {
      if (formatPainterState) {
        applyFormatPainterAtCurrentTarget();
        return true;
      }
      syncFormatToolbarState();
    }
    return true;
  };

  document.addEventListener("pointercancel", () => {
    finishTableDragSelection();
  });

  document.addEventListener("pointerup", e => {
    const hadTableDrag = finishTableDragSelection();
    if (!hadTableDrag && formatPainterState && $("fullEditor") && e.target && $("fullEditor").contains(e.target)) {
      const offs = getEditorSelectionOffsets();
      if (offs.inEditor && offs.end > offs.start) {
        suppressNextTableClick = true;
        applyFormatPainterAtCurrentTarget();
      }
    }
  });

  $("fullEditor").addEventListener("click", e => {
    if (isDismissOnlyEditorTapActive()) {
      e.preventDefault();
      e.stopPropagation();
      dismissOnlyEditorTap = false;
      dismissOnlyEditorTapUntil = 0;
      suppressNextTableClick = false;
      blurEditorWithoutSelection();
      return;
    }
    if (e.target && e.target.closest && e.target.closest(".ed-tbl-handles, .ed-col-resizer, .ed-row-resizer, .ed-tbl-resize-tip, .ed-tbl-sel-handle")) {
      e.preventDefault();
      e.stopPropagation();
      suppressEditorKeyboardForTableTouch(400);
      return;
    }
    const pbDelBtn = e.target && e.target.closest ? e.target.closest(".ed-pb-del") : null;
    if (pbDelBtn && pbDelBtn.dataset.pbDel !== undefined) {
      e.preventDefault();
      e.stopPropagation();
      const idx = parseInt(pbDelBtn.dataset.pbDel, 10);
      if (Number.isFinite(idx)) removePageBreakAtItemIndex(idx);
      return;
    }
    if (e.target && e.target.closest && e.target.closest(".ed-pagebreak")) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    clearPendingFormatSel();
    const clickOffs = getEditorSelectionOffsets();
    if (clickOffs.end <= clickOffs.start) {
      clearLastNonEmptyEditorSel();
    }
    if (suppressNextTableClick) {
      suppressNextTableClick = false;
      touchCellTapCandidate = null;
      syncFormatToolbarState();
      return;
    }

    // Touch / Phone cell tap routing: 1st tap selects cell (no keyboard); 2nd tap or double tap enters edit mode!
    const clickedTd = findTdElementFromNode(e.target);
    if (clickedTd && (isTouchCellSelectMode() || touchCellTapCandidate)) {
      const cand = touchCellTapCandidate;
      touchCellTapCandidate = null;
      if (cand && cand.moved) return;
      const ref = readTdRef(clickedTd);
      if (ref && !sameTableCellRef(editingTableCellRef, ref)) {
        if (formatPainterState) {
          activeTableCellRef = ref;
          selectedTableRange = null;
          editingTableCellRef = null;
          applyActiveTableCellVisuals();
          applyFormatPainterAtCurrentTarget();
          return;
        }
        const now = Date.now();
        const isDoubleTap = Boolean(sameTableCellRef(lastTableCellTap.ref, ref) && (now - lastTableCellTap.ts) < 450);
        const isSecondTapOnSameCell = Boolean(
          (cand && cand.wasSameSelected) ||
          (sameTableCellRef(activeTableCellRef, ref) && !selectedTableRange)
        );
        if (isSecondTapOnSameCell || isDoubleTap) {
          lastTableCellTap = { ref: null, ts: 0 };
          enterTableCellEditMode(ref, e.clientX, e.clientY);
          return;
        }
        // First tap on cell -> select ONLY (do not focus editor or open virtual keyboard)
        activeTableCellRef = ref;
        selectedTableRange = null;
        lastTableCellTap = { ref: { ...ref }, ts: now };
        exitTableCellEditMode(true);
        applyActiveTableCellVisuals();
        syncFormatToolbarState();
        editorCount();
        return;
      }
    } else if (!clickedTd) {
      touchCellTapCandidate = null;
      if (isTouchCellSelectMode() && e.target && e.target.closest && e.target.closest(".ed-table-wrap")) {
        e.preventDefault();
        suppressEditorKeyboardForTableTouch(500);
        exitTableCellEditMode(true);
        return;
      }
      releaseEditorKeyboardSuppression();
    }

    if (!preComposeEditorState) {
      if (!selectedTableRange) {
        syncActiveTableCellFromSelection();
      }
      syncKnownEditorState();
      if (editorTypingFormat && editorTypingFormat.offset !== lastKnownEditorState.selStart) {
        editorTypingFormat = null;
      }
      if (formatPainterState) {
        applyFormatPainterAtCurrentTarget();
        return;
      }
      syncFormatToolbarState();
    }
  });
  $("fullEditor").addEventListener("keyup", e => {
    if (NAV_KEYS.has(e.key) && !preComposeEditorState) {
      clearPendingFormatSel();
      const navOffs = getEditorSelectionOffsets();
      if (navOffs.end <= navOffs.start) clearLastNonEmptyEditorSel();
      selectedTableRange = null;
      syncActiveTableCellFromSelection();
      syncKnownEditorState();
      if (editorTypingFormat && editorTypingFormat.offset !== lastKnownEditorState.selStart) {
        editorTypingFormat = null;
      }
      syncFormatToolbarState();
      scheduleEditorCaretVisible({ center: false });
    } else if (e.key === "Enter" || e.key === "Backspace") {
      syncActiveTableCellFromSelection();
      scheduleEditorCaretVisible({ center: false });
    }
  });
  $("fullEditor").addEventListener("input", e => {
    if (isProgrammaticEdit) {
      editorCount();
      return;
    }
    clearLastNonEmptyEditorSel();
    const curVal = getEditorText();
    if (e.isComposing) {
      editorCount();
      const holdForCompositionEnd = activeField === "legacy_text" &&
        (HAS_DEVANAGARI_RE.test(curVal) || editorLatinSpans.length > 0);
      if (!holdForCompositionEnd && !editorTypingFormat) {
        editorHistory.recordTyping(() => captureEditorState(), e, "fullEditor", updateUndoButtons, activeField === "legacy_text");
        updateUndoButtons();
      }
      return;
    }
    const prevSnap = { ...lastKnownEditorState };
    // Apply pending collapsed-caret typing format to newly inserted characters (first typed run)
    if (editorTypingFormat) {
      const diff = extractEditDiff(prevSnap.value, curVal, prevSnap.selStart, prevSnap.selEnd);
      if (diff.inserted && diff.prefix.length === editorTypingFormat.offset) {
        const stToApply = { ...editorTypingFormat };
        const insStart = diff.prefix.length;
        const insEnd = insStart + diff.inserted.length;
        editorTypingFormat = null;
        const curDoc = extractEditorRichDoc();
        const styledDoc = applyRunMutationToRange(curDoc, insStart, insEnd, () => stToApply);
        const scroller = getEditorScroller();
        const savedScroll = scroller ? scroller.scrollTop : 0;
        isProgrammaticEdit = true;
        try {
          renderEditorRichDoc(styledDoc, activeField === "legacy_text", editorLatinSpans);
          if (scroller) scroller.scrollTop = savedScroll;
          setEditorSelectionOffsets(insEnd, insEnd);
        } finally {
          isProgrammaticEdit = false;
        }
      } else {
        editorTypingFormat = null;
      }
    }
    const latestVal = getEditorText();
    if (activeField === "legacy_text" && editorLatinSpans.length) {
      editorLatinSpans = shiftLatinSpansForEdit(editorLatinSpans, prevSnap.value, latestVal, prevSnap.selStart, prevSnap.selEnd);
    }
    handleEditorScriptSync(prevSnap, e.inputType === "insertFromPaste");
    if (activeField !== "legacy_text") editorLatinSpans = [];
    // Do not carry full-line underline/double-underline onto a freshly created empty paragraph after pressing Enter
    if (e.inputType === "insertParagraph" || e.inputType === "insertLineBreak") {
      const selObj = window.getSelection ? window.getSelection() : null;
      if (selObj && selObj.rangeCount > 0) {
        let node = selObj.getRangeAt(0).startContainer;
        while (node && node !== $("fullEditor") && !(node.nodeType === 1 && node.classList && node.classList.contains("ed-p"))) {
          node = node.parentNode;
        }
        if (node && node.nodeType === 1 && node.dataset && !(node.textContent || "").replace(/\u200B/g, "")) {
          if (node.dataset.rule) delete node.dataset.rule;
          if (node.dataset.sb) {
            delete node.dataset.sb;
            node.style.marginTop = "";
          }
        }
      }
    }
    if (!$("fullEditor").querySelector(":scope > .ed-page")) {
      const recoveredOffs = getEditorSelectionOffsets();
      const recoveredDoc = extractEditorRichDoc();
      const scroller = getEditorScroller();
      const savedScroll = scroller ? scroller.scrollTop : 0;
      isProgrammaticEdit = true;
      try {
        renderEditorRichDoc(recoveredDoc, activeField === "legacy_text", editorLatinSpans);
        if (scroller) scroller.scrollTop = savedScroll;
        setEditorSelectionOffsets(recoveredOffs.start, recoveredOffs.end);
      } finally {
        isProgrammaticEdit = false;
      }
    }
    syncKnownEditorState();
    editorCount();
    if (activeTableCellRef) scheduleTableHandlesSync();
    scheduleEditorRulerSync(false);
    scheduleEditorCaretVisible({ center: false });
    if (isEditorFindOpen()) updateEditorFindMatches(false);
    editorHistory.recordTyping(() => captureEditorState(), e, "fullEditor", updateUndoButtons, activeField === "legacy_text", prevSnap);
    updateUndoButtons();
    scheduleEditorAutoSave();
  });
  $("fullEditor").addEventListener("compositionend", () => {
    if (isProgrammaticEdit) return;
    const baseSnap = preComposeEditorState || { ...lastKnownEditorState };
    preComposeEditorState = null;
    let curVal = getEditorText();
    let appliedTypingFmt = false;
    if (editorTypingFormat) {
      const diff = extractEditDiff(baseSnap.value, curVal, baseSnap.selStart, baseSnap.selEnd);
      if (diff.inserted && diff.prefix.length === editorTypingFormat.offset) {
        const stToApply = { ...editorTypingFormat };
        const insStart = diff.prefix.length;
        const insEnd = insStart + diff.inserted.length;
        editorTypingFormat = null;
        const curDoc = extractEditorRichDoc();
        const styledDoc = applyRunMutationToRange(curDoc, insStart, insEnd, () => stToApply);
        const scroller = getEditorScroller();
        const savedScroll = scroller ? scroller.scrollTop : 0;
        isProgrammaticEdit = true;
        try {
          renderEditorRichDoc(styledDoc, activeField === "legacy_text", editorLatinSpans);
          if (scroller) scroller.scrollTop = savedScroll;
          setEditorSelectionOffsets(insEnd, insEnd);
          appliedTypingFmt = true;
        } finally {
          isProgrammaticEdit = false;
        }
        curVal = getEditorText();
      } else {
        editorTypingFormat = null;
      }
    }
    let spansShifted = false;
    if (activeField === "legacy_text" && editorLatinSpans.length) {
      editorLatinSpans = shiftLatinSpansForEdit(
        editorLatinSpans,
        baseSnap.value,
        curVal,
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
    if (activeTableCellRef) scheduleTableHandlesSync();
    if (upgraded || spansShifted || appliedTypingFmt) {
      editorHistory.commit(captureEditorState());
      updateUndoButtons();
    } else if (!editorHistory.pending) {
      editorHistory.replaceCurrent(captureEditorState());
    }
    scheduleEditorAutoSave();
  });

  // Rich Formatting Toolbar listeners (preserve selection across desktop mousedown & mobile touchstart)
  let lastTouchSelSnapTs = 0;
  const snapshotSelForFormat = ev => {
    const now = Date.now();
    const isTouch = Boolean(ev && ev.type === "touchstart");
    const isMouse = Boolean(ev && ev.type === "mousedown");
    const isPointer = Boolean(ev && ev.type === "pointerdown");
    const offs = getEditorSelectionOffsets();

    // 1. Active non-collapsed selection inside editor always takes priority
    if (offs.inEditor && offs.end > offs.start) {
      pendingFormatSel = { start: offs.start, end: offs.end, ts: now };
      if (isTouch) lastTouchSelSnapTs = now;
      return;
    }

    // 2. Never let a collapsed emulated mousedown or post-dismiss dropdown tap clobber a preserved non-collapsed selection!
    const hasPendingRange = pendingFormatSel.end > pendingFormatSel.start &&
      (activeRibbonTab !== null || (now - lastTouchSelSnapTs) < 1200 || (now - pendingFormatSel.ts) < 1200);
    if (hasPendingRange) {
      pendingFormatSel.ts = now;
      return;
    }

    // 3. Recover non-collapsed selection if iOS/Android collapsed it right as focus left #fullEditor for this tap
    if (
      lastNonEmptyEditorSel.end > lastNonEmptyEditorSel.start &&
      (lastNonEmptyEditorSel.collapsedAt === 0 || (now - lastNonEmptyEditorSel.collapsedAt) < 900)
    ) {
      pendingFormatSel = { start: lastNonEmptyEditorSel.start, end: lastNonEmptyEditorSel.end, ts: now };
      if (isTouch) lastTouchSelSnapTs = now;
      return;
    }

    // 4. Otherwise capture collapsed caret offset (e.g. Paste at cursor)
    if (offs.inEditor || isTouch || isMouse || isPointer) {
      pendingFormatSel = { start: offs.start, end: offs.end, ts: now };
      if (isTouch) lastTouchSelSnapTs = now;
    }
  };
  document.querySelectorAll("#editorFormatBar .fmt-btn, #editorFormatBar .menu-item-btn").forEach(btn => {
    btn.addEventListener("mousedown", e => {
      e.preventDefault();
      snapshotSelForFormat(e);
    });
    btn.addEventListener("touchstart", snapshotSelForFormat, { passive: true });
  });
  if ($("fmtSizeSelect")) {
    $("fmtSizeSelect").addEventListener("pointerdown", snapshotSelForFormat);
    $("fmtSizeSelect").addEventListener("touchstart", snapshotSelForFormat, { passive: true });
    $("fmtSizeSelect").addEventListener("focus", snapshotSelForFormat);
    $("fmtSizeSelect").addEventListener("change", () => {
      const raw = $("fmtSizeSelect").value;
      if (!raw) return;
      const pt = Number(raw);
      if (Number.isFinite(pt) && pt >= 8 && pt <= 72) {
        applyEditorInlineFormat("size", pt);
      }
    });
  }
  if ($("fmtBold")) $("fmtBold").addEventListener("click", () => applyEditorInlineFormat("bold"));
  if ($("fmtItalic")) $("fmtItalic").addEventListener("click", () => applyEditorInlineFormat("italic"));
  if ($("fmtUnderline")) $("fmtUnderline").addEventListener("click", () => applyEditorInlineFormat("underline", "single"));
  if ($("fmtDoubleUnderline")) $("fmtDoubleUnderline").addEventListener("click", () => applyEditorInlineFormat("underline", "double"));
  if ($("fmtLineUnderline")) $("fmtLineUnderline").addEventListener("click", () => applyEditorLineRule("single"));
  if ($("fmtLineDoubleUnderline")) $("fmtLineDoubleUnderline").addEventListener("click", () => applyEditorLineRule("double"));
  if ($("fmtSizeDec")) $("fmtSizeDec").addEventListener("click", () => stepEditorSelectionSize(-1));
  if ($("fmtSizeInc")) $("fmtSizeInc").addEventListener("click", () => stepEditorSelectionSize(1));
  if ($("fmtClear")) $("fmtClear").addEventListener("click", clearEditorSelectionFormat);
  document.querySelectorAll("#editorFormatBar [data-align]").forEach(btn => {
    btn.addEventListener("click", () => applyEditorAlignment(btn.dataset.align));
  });

  // Multi-Page menu controls (Add Page, Page Break, Duplicate, Move Up/Down, Delete Page)
  if ($("pageAddEndBtn")) $("pageAddEndBtn").addEventListener("click", addPageAtEnd);
  if ($("pageBreakHereBtn")) $("pageBreakHereBtn").addEventListener("click", insertPageBreakAtCursor);
  if ($("pageDuplicateBtn")) $("pageDuplicateBtn").addEventListener("click", duplicateCurrentPage);
  if ($("pageMoveUpBtn")) $("pageMoveUpBtn").addEventListener("click", () => moveCurrentPage(-1));
  if ($("pageMoveDownBtn")) $("pageMoveDownBtn").addEventListener("click", () => moveCurrentPage(1));
  if ($("pageDeleteBtn")) $("pageDeleteBtn").addEventListener("click", deleteCurrentPage);

  // Table menu controls (Insert, Rows/Cols, Merge/Split, Cell Align, Cell VAlign, Text Wrap, Delete)
  const triggerInsertTable = () => {
    const r = $("tblRowsInput") ? $("tblRowsInput").value : 3;
    const c = $("tblColsInput") ? $("tblColsInput").value : 3;
    insertTableInEditor(r, c);
  };
  if ($("tblInsertBtn")) $("tblInsertBtn").addEventListener("click", triggerInsertTable);
  [$("tblRowsInput"), $("tblColsInput")].forEach(inp => {
    if (!inp) return;
    inp.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        e.preventDefault();
        closeRibbonDropdown();
        triggerInsertTable();
      }
    });
  });
  if ($("tblRowAbove")) $("tblRowAbove").addEventListener("click", () => modifyTableStructure("rowAbove"));
  if ($("tblRowBelow")) $("tblRowBelow").addEventListener("click", () => modifyTableStructure("rowBelow"));
  if ($("tblRowDel")) $("tblRowDel").addEventListener("click", () => modifyTableStructure("rowDel"));
  if ($("tblColLeft")) $("tblColLeft").addEventListener("click", () => modifyTableStructure("colLeft"));
  if ($("tblColRight")) $("tblColRight").addEventListener("click", () => modifyTableStructure("colRight"));
  if ($("tblColDel")) $("tblColDel").addEventListener("click", () => modifyTableStructure("colDel"));
  if ($("tblMergeRight")) $("tblMergeRight").addEventListener("click", () => modifyTableStructure("mergeRight"));
  if ($("tblMergeDown")) $("tblMergeDown").addEventListener("click", () => modifyTableStructure("mergeDown"));
  if ($("tblMergeSel")) $("tblMergeSel").addEventListener("click", () => modifyTableStructure("mergeSel"));
  if ($("tblSplitCell")) $("tblSplitCell").addEventListener("click", () => modifyTableStructure("splitCell"));
  if ($("tblCopyCell")) $("tblCopyCell").addEventListener("click", () => copyActiveTableCells($("tblCopyCell")));
  if ($("tblPasteCells")) $("tblPasteCells").addEventListener("click", () => pasteIntoTextarea($("fullEditor")));
  if ($("tblClearCells")) $("tblClearCells").addEventListener("click", () => clearSelectedTableCells(true));
  if ($("tblDelete")) $("tblDelete").addEventListener("click", () => modifyTableStructure("deleteTable"));
  document.querySelectorAll("#ribbonPanelTable [data-tbl-align]").forEach(btn => {
    btn.addEventListener("click", () => applyTableCellAlignment(btn.dataset.tblAlign));
  });
  document.querySelectorAll("#ribbonPanelTable [data-tbl-valign]").forEach(btn => {
    btn.addEventListener("click", () => applyTableCellValign(btn.dataset.tblValign));
  });
  if ($("tblWrapCell")) $("tblWrapCell").addEventListener("click", () => toggleTableTextWrap("cell"));
  if ($("tblWrapAll")) $("tblWrapAll").addEventListener("click", () => toggleTableTextWrap("table"));
  if ($("tblColWidthInput")) {
    const applyColW = () => {
      const v = parseFloat($("tblColWidthInput").value);
      if (Number.isFinite(v)) applyActiveTableColWidthPercent(v);
    };
    $("tblColWidthInput").addEventListener("change", applyColW);
    $("tblColWidthInput").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); applyColW(); } });
  }
  if ($("tblRowHeightInput")) {
    const applyRowH = () => applyActiveTableRowHeightCm($("tblRowHeightInput").value.trim());
    $("tblRowHeightInput").addEventListener("change", applyRowH);
    $("tblRowHeightInput").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); applyRowH(); } });
  }
  if ($("tblResetSizeBtn")) $("tblResetSizeBtn").addEventListener("click", resetActiveTableSizes);

  // Compact Dropdown Menu Bar tabs, outside-tap dismiss, auto-close action items & Editable Ruler handles
  const ribbonTabs = Array.from(document.querySelectorAll("#editorFormatBar .ribbon-tab"));
  ribbonTabs.forEach((btn, idx) => {
    btn.addEventListener("mousedown", e => {
      e.preventDefault();
      snapshotSelForFormat(e);
    });
    btn.addEventListener("touchstart", snapshotSelForFormat, { passive: true });
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const tabKey = btn.dataset.ribbonTab;
      setRibbonTab(activeRibbonTab === tabKey ? null : tabKey);
    });
    btn.addEventListener("keydown", e => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + ribbonTabs.length) % ribbonTabs.length;
      setRibbonTab(ribbonTabs[nextIdx].dataset.ribbonTab);
      ribbonTabs[nextIdx].focus();
    });
  });
  document.querySelectorAll('#editorFormatBar [data-menu-close="1"]').forEach(btn => {
    btn.addEventListener("click", () => closeRibbonDropdown());
  });
  const isTargetInEditorTextArea = target => {
    const stage = $("editorStage");
    const ed = $("fullEditor");
    if (!target) return false;
    return Boolean((ed && ed.contains(target)) || (stage && stage.contains(target)));
  };

  const isTargetOnRulerControl = target => {
    if (!target || !target.closest) return false;
    return Boolean(target.closest(".editor-ruler, .editor-ruler-corner, .ruler-handle, .ed-pb-ruler"));
  };

  const isTargetOnTableOrPageControl = target => {
    if (!target || !target.closest) return false;
    return Boolean(target.closest(
      ".ed-tbl-sel-handle, .ed-tbl-handles, .ed-col-resizer, .ed-row-resizer, .ed-tbl-resize-tip, .ed-pb-del"
    ));
  };

  // Pre-arm inputmode="none" on touchstart capture in case a WebView fires touchstart before pointerdown
  document.addEventListener("touchstart", e => {
    if (!$("editorOverlay") || !$("editorOverlay").classList.contains("open")) return;
    if (!isTargetInEditorTextArea(e.target) || isTargetOnRulerControl(e.target)) return;
    if (activeRibbonTab) {
      suppressEditorKeyboardForTableTouch(700);
      return;
    }
    const hasActiveCell = Boolean(activeTableCellRef || selectedTableRange || editingTableCellRef);
    if (hasActiveCell && !formatPainterState && !isTargetOnTableOrPageControl(e.target)) {
      const inTable = Boolean((e.target && e.target.closest && e.target.closest(".ed-table-wrap")) || findTdElementFromNode(e.target));
      if (!inTable) {
        suppressEditorKeyboardForTableTouch(700);
      }
    }
  }, { capture: true, passive: true });

  document.addEventListener("pointerdown", e => {
    if (e.isPrimary === false) return;
    dismissOnlyEditorTap = false;
    dismissOnlyEditorTapUntil = 0;

    const editorOpen = Boolean($("editorOverlay") && $("editorOverlay").classList.contains("open"));
    if (!editorOpen) return;

    const bar = $("editorFormatBar");
    const inBar = Boolean(bar && bar.contains(e.target));
    const inTextArea = isTargetInEditorTextArea(e.target);
    const onRuler = isTargetOnRulerControl(e.target);

    // 1. If any ribbon tab is open with options, tapping outside closes the tab;
    //    tapping in the text area ONLY closes the tab and never focuses/edits there.
    if (activeRibbonTab) {
      if (!inBar) {
        const ae = document.activeElement;
        if (ae && bar && bar.contains(ae) && typeof ae.blur === "function") {
          try { ae.blur(); } catch (err) {}
        }
        closeRibbonDropdown();
        if (inTextArea && !onRuler) {
          clearPendingFormatSel();
          clearLastNonEmptyEditorSel();
          armDismissOnlyEditorTap(700);
          syncFormatToolbarState();
          editorCount();
        }
      }
      return;
    }

    // 2. If any table cell is active (single active, editing, or multi-cell selected),
    //    tapping in the text area outside the table ONLY un-actives the cell(s) and never edits there.
    const hasActiveCell = Boolean(activeTableCellRef || selectedTableRange || editingTableCellRef);
    if (hasActiveCell && !formatPainterState && inTextArea && !onRuler && !isTargetOnTableOrPageControl(e.target)) {
      const inTable = Boolean((e.target && e.target.closest && e.target.closest(".ed-table-wrap")) || findTdElementFromNode(e.target));
      if (!inTable) {
        armDismissOnlyEditorTap(700);
        exitTableCellEditMode(true);
        clearTableSelection(true);
        clearPendingFormatSel();
        clearLastNonEmptyEditorSel();
        blurEditorWithoutSelection();
        syncFormatToolbarState();
        editorCount();
      }
      return;
    }

    // 3. Otherwise, normal tap in text area outside tables releases any prior keyboard suppression immediately
    if (inTextArea && !onRuler && !isTargetOnTableOrPageControl(e.target)) {
      const inTable = Boolean((e.target && e.target.closest && e.target.closest(".ed-table-wrap")) || findTdElementFromNode(e.target));
      if (!inTable) {
        releaseEditorKeyboardSuppression();
      }
    }
  }, true);

  document.addEventListener("click", e => {
    if (!dismissOnlyEditorTap) return;
    dismissOnlyEditorTap = false;
    dismissOnlyEditorTapUntil = Date.now() + 80;
    if (isTargetInEditorTextArea(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      suppressNextTableClick = false;
      blurEditorWithoutSelection();
    }
    setTimeout(() => {
      if (!dismissOnlyEditorTap && Date.now() >= dismissOnlyEditorTapUntil && !activeTableCellRef && !selectedTableRange && !editingTableCellRef) {
        releaseEditorKeyboardSuppression();
      }
    }, 100);
  }, true);
  if ($("fmtRulerToggle")) {
    $("fmtRulerToggle").addEventListener("mousedown", e => e.preventDefault());
    $("fmtRulerToggle").addEventListener("click", () => setEditorRulerVisible(!editorShowRuler, true));
  }
  document.querySelectorAll("[data-margin-preset]").forEach(btn => {
    btn.addEventListener("mousedown", e => e.preventDefault());
    btn.addEventListener("click", () => {
      const p = MARGIN_PRESETS_PT[btn.dataset.marginPreset];
      if (p) {
        applyEditorMargins(p, true);
        flash(`Margins: ${btn.textContent.trim()}`);
      }
    });
  });
  [
    ["marginInputLeft", "left"],
    ["marginInputRight", "right"],
    ["marginInputTop", "top"],
    ["marginInputBottom", "bottom"]
  ].forEach(([id, side]) => {
    const inp = $(id);
    if (!inp) return;
    const applyFromInput = () => {
      const cm = parseFloat(inp.value);
      if (!Number.isFinite(cm)) {
        syncMarginControlsUI();
        return;
      }
      const next = { ...normalizeDocMargins(editorMargins) };
      next[side] = Math.round(cm * PT_PER_CM * 10) / 10;
      applyEditorMargins(next, true);
    };
    inp.addEventListener("change", applyFromInput);
    inp.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyFromInput();
        inp.blur();
      }
    });
  });
  setupEditableRulerHandles();

  // Layout tab Active Paragraph Position X / Y / Reset controls
  if ($("paraIndentLeftInput")) {
    const inp = $("paraIndentLeftInput");
    const applyX = () => {
      const cm = parseFloat(inp.value);
      if (!Number.isFinite(cm)) { syncActiveRulerMarkers(); return; }
      const pt = Math.max(0, Math.min(340, Math.round(cm * PT_PER_CM * 10) / 10));
      applyParagraphPositionMutation((doc, idxs) => {
        for (let i = 0; i < idxs.length; i++) {
          doc.blocks[idxs[i]].indentLeft = pt;
          if (doc.blocks[idxs[i]].indentLeft + doc.blocks[idxs[i]].firstIndent < 0) {
            doc.blocks[idxs[i]].firstIndent = -doc.blocks[idxs[i]].indentLeft;
          }
        }
      }, true);
    };
    inp.addEventListener("pointerdown", snapshotSelForFormat);
    inp.addEventListener("focus", snapshotSelForFormat);
    inp.addEventListener("change", applyX);
    inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); applyX(); inp.blur(); } });
  }
  if ($("paraSpaceBeforeInput")) {
    const inp = $("paraSpaceBeforeInput");
    const applyY = () => {
      const cm = parseFloat(inp.value);
      if (!Number.isFinite(cm)) { syncActiveRulerMarkers(); return; }
      const pt = Math.max(0, Math.min(620, Math.round(cm * PT_PER_CM * 10) / 10));
      applyParagraphPositionMutation((doc, idxs) => {
        doc.blocks[idxs[0]].spaceBefore = pt;
      }, true);
    };
    inp.addEventListener("pointerdown", snapshotSelForFormat);
    inp.addEventListener("focus", snapshotSelForFormat);
    inp.addEventListener("change", applyY);
    inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); applyY(); inp.blur(); } });
  }
  if ($("paraResetPosBtn")) {
    $("paraResetPosBtn").addEventListener("mousedown", e => { e.preventDefault(); snapshotSelForFormat(e); });
    $("paraResetPosBtn").addEventListener("touchstart", snapshotSelForFormat, { passive: true });
    $("paraResetPosBtn").addEventListener("click", () => {
      const changed = applyParagraphPositionMutation((doc, idxs) => {
        for (let i = 0; i < idxs.length; i++) {
          doc.blocks[idxs[i]].indentLeft = 0;
          doc.blocks[idxs[i]].firstIndent = 0;
          doc.blocks[idxs[i]].indentRight = 0;
          doc.blocks[idxs[i]].spaceBefore = 0;
        }
      }, true);
      if (changed) flash("Active line position reset");
    });
  }

  bindKeepMobileFocus($("toUnicode"));
  bindKeepMobileFocus($("toLegacy"));
  bindKeepMobileFocus($("clear"));
  $("toUnicode").addEventListener("click", () => runManualConvert("legacy_text"));
  $("toLegacy").addEventListener("click", () => runManualConvert("unicode_text"));
  $("clear").addEventListener("click", clearAllTextareas);

  $("recentBtn").addEventListener("click", openRecentModal);
  if ($("saveDraftBtn")) {
    $("saveDraftBtn").addEventListener("click", () => openSaveModal("main"));
  }
  if ($("templateBtn")) {
    $("templateBtn").addEventListener("click", () => openStandardTemplateFromWorkspace("official_order"));
  }
  if ($("saveClose")) {
    $("saveClose").addEventListener("click", () => {
      if (!isSavingFile) closeSaveModal();
    });
  }
  if ($("saveOverlay")) {
    $("saveOverlay").addEventListener("click", e => {
      if (e.target === $("saveOverlay") && !isSavingFile) closeSaveModal();
    });
  }
  if ($("saveSourceUnicode")) {
    $("saveSourceUnicode").addEventListener("click", () => {
      if ($("saveSourceUnicode").disabled) return;
      saveSelectedSource = "unicode_text";
      if (saveSelectedFormat === "template" && !saveNameTouched && $("saveFileName")) {
        $("saveFileName").value = getDefaultSaveModalName("template");
      }
      syncSaveModalUI();
    });
  }
  if ($("saveSourceLegacy")) {
    $("saveSourceLegacy").addEventListener("click", () => {
      if ($("saveSourceLegacy").disabled) return;
      saveSelectedSource = "legacy_text";
      if (saveSelectedFormat === "template" && !saveNameTouched && $("saveFileName")) {
        $("saveFileName").value = getDefaultSaveModalName("template");
      }
      syncSaveModalUI();
    });
  }
  if ($("saveFormatTxt")) {
    $("saveFormatTxt").addEventListener("click", () => setSaveFormat("txt"));
  }
  if ($("saveFormatDocx")) {
    $("saveFormatDocx").addEventListener("click", () => setSaveFormat("docx"));
  }
  if ($("saveFormatPdf")) {
    $("saveFormatPdf").addEventListener("click", () => setSaveFormat("pdf"));
  }
  if ($("saveFormatTemplate")) {
    $("saveFormatTemplate").addEventListener("click", () => setSaveFormat("template"));
  }
  if ($("saveFileName")) {
    $("saveFileName").addEventListener("input", () => {
      saveNameTouched = true;
    });
    $("saveFileName").addEventListener("keydown", e => {
      if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        confirmSaveFile();
      }
    });
  }
  if ($("saveToRecentBtn")) {
    $("saveToRecentBtn").addEventListener("click", () => {
      const ctx = saveModalContext;
      const wantAuto = Boolean(ctx === "editor" && $("saveAutoSaveCheck") && $("saveAutoSaveCheck").checked);
      const rawName = $("saveFileName") ? $("saveFileName").value.trim() : "";
      closeSaveModal(true);
      if (ctx === "editor") {
        if (wantAuto) {
          const base = sanitizeSaveBaseName(rawName, "txt");
          linkEditorAutoSaveSession({
            kind: "draft",
            ext: "draft",
            label: `${base} (Draft)`,
            fileHandle: null
          });
          flash("Saved to Recent · AutoSave On");
        } else {
          saveEditorDraftSnapshot();
        }
      } else {
        saveMainDraftSnapshot();
      }
    });
  }
  if ($("saveFileConfirm")) {
    $("saveFileConfirm").addEventListener("click", confirmSaveFile);
  }
  $("recentClose").addEventListener("click", () => closeRecentModal());
  $("recentOverlay").addEventListener("click", e => {
    if (e.target === $("recentOverlay")) closeRecentModal();
  });
  if ($("aboutBtn")) {
    $("aboutBtn").addEventListener("click", () => openAboutModal("overview"));
  }
  if ($("aboutClose")) {
    $("aboutClose").addEventListener("click", () => closeAboutModal());
  }
  if ($("aboutOverlay")) {
    $("aboutOverlay").addEventListener("click", e => {
      if (e.target === $("aboutOverlay")) closeAboutModal();
    });
    const aboutTabs = Array.from(document.querySelectorAll("#aboutOverlay .about-tab"));
    aboutTabs.forEach((btn, idx) => {
      btn.addEventListener("click", () => setAboutTab(btn.dataset.aboutTab));
      btn.addEventListener("keydown", e => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        const nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + aboutTabs.length) % aboutTabs.length;
        setAboutTab(aboutTabs[nextIdx].dataset.aboutTab);
        aboutTabs[nextIdx].focus();
      });
    });
  }
  if ($("aboutCopyEmail")) {
    $("aboutCopyEmail").addEventListener("click", () => {
      copyValue("priyanka.meena.200394@gmail.com", $("aboutCopyEmail"), { label: "Support email copied" });
    });
  }
  if ($("aboutJumpPrivacy")) {
    $("aboutJumpPrivacy").addEventListener("click", () => setAboutTab("privacy"));
  }
  if ($("aboutJumpLicense")) {
    $("aboutJumpLicense").addEventListener("click", () => setAboutTab("license"));
  }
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
    if (b.dataset.paste === "fullEditor") {
      // Avoid duplicate listeners for buttons already bound inside #editorFormatBar
      if (!b.closest("#editorFormatBar")) {
        b.addEventListener("mousedown", e => {
          e.preventDefault();
          snapshotSelForFormat(e);
        });
        b.addEventListener("touchstart", snapshotSelForFormat, { passive: true });
      }
    } else {
      bindKeepMobileFocus(b);
    }
    b.addEventListener("click", () => pasteIntoTextarea($(b.dataset.paste)));
  });
  const mainCopySelSnap = { field: null, start: 0, end: 0, ts: 0 };
  document.querySelectorAll("[data-copy]").forEach(b => {
    if (b.dataset.copy === "fullEditor") {
      // Avoid duplicate listeners for buttons already bound inside #editorFormatBar
      if (!b.closest("#editorFormatBar")) {
        b.addEventListener("mousedown", e => {
          e.preventDefault();
          snapshotSelForFormat(e);
        });
        b.addEventListener("touchstart", snapshotSelForFormat, { passive: true });
      }
    } else {
      const snapMainSel = () => {
        const el = $(b.dataset.copy);
        if (!el) return;
        const s = el.selectionStart ?? 0;
        const e = el.selectionEnd ?? 0;
        if (e > s && (e - s) < el.value.length) {
          mainCopySelSnap.field = b.dataset.copy;
          mainCopySelSnap.start = s;
          mainCopySelSnap.end = e;
          mainCopySelSnap.ts = Date.now();
        }
      };
      b.addEventListener("mousedown", snapMainSel);
      b.addEventListener("touchstart", snapMainSel, { passive: true });
      bindKeepMobileFocus(b);
    }
    b.addEventListener("click", () => {
      const targetId = b.dataset.copy;
      if (targetId === "fullEditor") {
        copyEditorContent(b, b.dataset.copyMode || "auto");
        return;
      }
      flushAutoConvert();
      const targetEl = $(targetId);
      const val = targetEl.value;
      const isLeg = targetId === "legacy_text";
      const cachedDoc = savedFieldRichDocs[targetId];

      // If the user highlighted a substring inside this box, copy ONLY the selected text!
      let selS = targetEl.selectionStart ?? 0;
      let selE = targetEl.selectionEnd ?? 0;
      if (selE <= selS && mainCopySelSnap.field === targetId && (Date.now() - mainCopySelSnap.ts) < 1200) {
        selS = Math.max(0, Math.min(val.length, mainCopySelSnap.start));
        selE = Math.max(selS, Math.min(val.length, mainCopySelSnap.end));
      }
      mainCopySelSnap.ts = 0;
      if (!paneHasStructuredDoc(targetId) && selE > selS && (selE - selS) < val.length) {
        const baseDoc = (cachedDoc && cachedDoc.text === val) ? cachedDoc : createPlainRichDoc(val);
        const sliced = sliceRichDoc(baseDoc, selS, selE, isLeg ? legacyLatinSpans : []);
        const richHtml = buildRichHtmlForEditorDoc(sliced.doc, isLeg, sliced.latinSpans, {
          forceRich: true,
          inlineFragment: sliced.isInlineFragment
        });
        copyValue(sliced.doc.text, b, {
          label: "Copied selection",
          richHtml,
          richDoc: sliced.doc,
          isInlineFragment: sliced.isInlineFragment,
          isLegacy: isLeg,
          clearTarget: null
        });
        return;
      }

      let richHtml = null;
      if (cachedDoc && cachedDoc.text === val && hasRichFormatting(cachedDoc)) {
        richHtml = buildRichHtmlForEditorDoc(cachedDoc, isLeg, isLeg ? legacyLatinSpans : [], { forceRich: true });
      } else if (isLeg) {
        richHtml = buildRichHtmlForEditorDoc(createPlainRichDoc(val), true, legacyLatinSpans, { forceRich: true });
      }
      const label = targetId === "unicode_text" ? "Copied Unicode" : "Copied DevLys 010";
      copyValue(val, b, { label, richHtml, clearTarget: "main" });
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
    const cachedDoc = savedFieldRichDocs[targetId];
    let richHtml = null;
    if (cachedDoc && cachedDoc.text === val && hasRichFormatting(cachedDoc)) {
      richHtml = buildRichHtmlForEditorDoc(cachedDoc, targetId === "legacy_text", targetId === "legacy_text" ? legacyLatinSpans : [], { forceRich: true });
    } else if (targetId === "legacy_text") {
      richHtml = buildRichHtmlForEditorDoc(createPlainRichDoc(val), true, legacyLatinSpans, { forceRich: true });
    }
    copyValue(val, $("quickViewCopy"), { label, richHtml, clearTarget: "main" });
  });
  // Cancel any in-flight scroll glide if user manually touches/scrolls inside QuickView
  $("quickViewContent").addEventListener("touchstart", cancelQuickViewScrollAnim, { passive: true });
  $("quickViewContent").addEventListener("wheel", cancelQuickViewScrollAnim, { passive: true });

  $("editorBack").addEventListener("mousedown", e => e.preventDefault());
  $("editorBack").addEventListener("click", discardAndCloseEditor);
  $("editorDone").addEventListener("mousedown", e => e.preventDefault());
  $("editorDone").addEventListener("click", saveAndCloseEditor);
  $("editorConvert").addEventListener("mousedown", e => e.preventDefault());
  $("editorConvert").addEventListener("click", convertFromEditor);
  if ($("editorQatUndo")) {
    $("editorQatUndo").addEventListener("mousedown", e => e.preventDefault());
    $("editorQatUndo").addEventListener("click", () => performEditorUndo(false));
  }
  if ($("editorQatRedo")) {
    $("editorQatRedo").addEventListener("mousedown", e => e.preventDefault());
    $("editorQatRedo").addEventListener("click", () => performEditorRedo(false));
  }
  const bindQatSelectionPreserver = btn => {
    if (!btn) return;
    btn.addEventListener("mousedown", e => {
      e.preventDefault();
      snapshotSelForFormat(e);
    });
    btn.addEventListener("touchstart", e => {
      snapshotSelForFormat(e);
      const offs = getEditorSelectionOffsets();
      const hasSel = (offs.inEditor && offs.end > offs.start) || (pendingFormatSel.end > pendingFormatSel.start);
      if (!hasSel && activeTableCellRef && !editingTableCellRef) {
        suppressEditorKeyboardForTableTouch(500);
      }
    }, { passive: true });
  };
  if ($("editorQatCopy")) {
    bindQatSelectionPreserver($("editorQatCopy"));
    $("editorQatCopy").addEventListener("click", () => copyEditorContent($("editorQatCopy"), "selection"));
  }
  if ($("editorQatPaste")) {
    bindQatSelectionPreserver($("editorQatPaste"));
    $("editorQatPaste").addEventListener("click", () => pasteIntoTextarea($("fullEditor")));
  }
  if ($("editorQatClear")) {
    bindQatSelectionPreserver($("editorQatClear"));
    $("editorQatClear").addEventListener("click", () => removeSelectedTextOrClearCells(true));
  }
  if ($("editorMenuFormatPainter")) {
    $("editorMenuFormatPainter").addEventListener("mousedown", e => {
      e.preventDefault();
      snapshotSelForFormat(e);
    });
    $("editorMenuFormatPainter").addEventListener("touchstart", snapshotSelForFormat, { passive: true });
    $("editorMenuFormatPainter").addEventListener("click", () => toggleFormatPainter(false));
  }
  if ($("editorClearSelBtn")) {
    $("editorClearSelBtn").addEventListener("mousedown", e => {
      e.preventDefault();
      snapshotSelForFormat(e);
    });
    $("editorClearSelBtn").addEventListener("touchstart", e => {
      snapshotSelForFormat(e);
      const offs = getEditorSelectionOffsets();
      const hasSel = (offs.inEditor && offs.end > offs.start) || (pendingFormatSel.end > pendingFormatSel.start);
      if (!hasSel && activeTableCellRef && !editingTableCellRef) {
        suppressEditorKeyboardForTableTouch(500);
      }
    }, { passive: true });
    $("editorClearSelBtn").addEventListener("click", () => removeSelectedTextOrClearCells(true));
  }
  if ($("editorQatFind")) {
    $("editorQatFind").addEventListener("mousedown", e => e.preventDefault());
    $("editorQatFind").addEventListener("click", () => {
      if (isEditorFindOpen()) closeEditorFind(true);
      else openEditorFind(false);
    });
  }
  if ($("editorQatSave")) {
    $("editorQatSave").addEventListener("mousedown", e => e.preventDefault());
    $("editorQatSave").addEventListener("click", () => openSaveModal("editor"));
  }
  if ($("editorAutoSavePill")) {
    $("editorAutoSavePill").addEventListener("mousedown", e => e.preventDefault());
    $("editorAutoSavePill").addEventListener("click", toggleEditorAutoSave);
  }
  if ($("editorMenuAutoSave")) {
    $("editorMenuAutoSave").addEventListener("mousedown", e => e.preventDefault());
    $("editorMenuAutoSave").addEventListener("click", toggleEditorAutoSave);
  }
  if ($("saveAutoSaveCheck")) {
    $("saveAutoSaveCheck").addEventListener("change", () => {
      editorAutoSavePreferred = Boolean($("saveAutoSaveCheck").checked);
      try { localStorage.setItem(EDITOR_AUTOSAVE_PREF_KEY, editorAutoSavePreferred ? "1" : "0"); } catch (e) {}
    });
  }
  document.querySelectorAll("[data-view-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      setEditorViewMode(btn.dataset.viewMode, true);
      flash(btn.dataset.viewMode === "mobile" ? "Mobile View" : "PDF Preview");
    });
  });
  if ($("editorTemplateOrder")) $("editorTemplateOrder").addEventListener("click", () => applyStandardTemplateInEditor("official_order"));
  if ($("editorSaveAsTemplateBtn")) $("editorSaveAsTemplateBtn").addEventListener("click", openTemplateSaveModal);
  if ($("editorImportTemplateBtn")) {
    $("editorImportTemplateBtn").addEventListener("click", () => {
      const inp = $("templateFileInput");
      if (inp) {
        inp.value = "";
        inp.click();
      }
    });
  }
  if ($("templateFileInput")) {
    $("templateFileInput").addEventListener("change", () => {
      const inp = $("templateFileInput");
      if (inp && inp.files && inp.files[0]) {
        importTemplateFromFile(inp.files[0]);
      }
    });
  }
  if ($("templateSaveClose")) {
    $("templateSaveClose").addEventListener("click", () => {
      if (!isSavingTemplate) closeTemplateSaveModal();
    });
  }
  if ($("templateSaveCancel")) {
    $("templateSaveCancel").addEventListener("click", () => {
      if (!isSavingTemplate) closeTemplateSaveModal();
    });
  }
  if ($("templateSaveOverlay")) {
    $("templateSaveOverlay").addEventListener("click", e => {
      if (e.target === $("templateSaveOverlay") && !isSavingTemplate) closeTemplateSaveModal();
    });
  }
  if ($("templateSaveName")) {
    $("templateSaveName").addEventListener("keydown", e => {
      if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        confirmSaveCustomTemplate();
      }
    });
  }
  if ($("templateSaveConfirm")) {
    $("templateSaveConfirm").addEventListener("click", confirmSaveCustomTemplate);
  }
  if ($("editorSaveDraftBtn")) $("editorSaveDraftBtn").addEventListener("click", () => openSaveModal("editor"));
  if ($("editorExportDocxBtn")) $("editorExportDocxBtn").addEventListener("click", exportCurrentEditorAsDocx);
  if ($("editorImportDocxBtn")) {
    $("editorImportDocxBtn").addEventListener("click", () => {
      const inp = $("docxFileInput");
      if (inp) {
        inp.value = "";
        inp.click();
      }
    });
  }
  if ($("docxFileInput")) {
    $("docxFileInput").addEventListener("change", () => {
      const inp = $("docxFileInput");
      if (inp && inp.files && inp.files[0]) {
        importDocxFileIntoEditor(inp.files[0]);
      }
    });
  }
  if ($("editorQuickSaveRecent")) $("editorQuickSaveRecent").addEventListener("click", saveEditorDraftSnapshot);
  $("editorShare").addEventListener("click", () => shareText(getEditorText()));
  $("editorFindClose").addEventListener("click", () => closeEditorFind(true));
  $("editorReplaceToggle").addEventListener("mousedown", e => e.preventDefault());
  $("editorReplaceToggle").addEventListener("click", () => {
    const isOpen = !$("editorReplaceRow").hidden;
    setEditorReplaceOpen(!isOpen);
    if (!isOpen && $("editorReplaceInput")) {
      safeFocusElement($("editorReplaceInput"));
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

  document.addEventListener("keydown", e => {
    const tplSaveOpen = Boolean($("templateSaveOverlay") && $("templateSaveOverlay").classList.contains("open"));
    const saveOpen = Boolean($("saveOverlay") && $("saveOverlay").classList.contains("open"));
    const aboutOpen = Boolean($("aboutOverlay") && $("aboutOverlay").classList.contains("open"));
    const recentOpen = $("recentOverlay").classList.contains("open");
    const editorOpen = $("editorOverlay").classList.contains("open");
    if (e.key === "Escape") {
      if (tplSaveOpen) {
        if (!isSavingTemplate) closeTemplateSaveModal();
        return;
      }
      if (saveOpen) {
        if (!isSavingFile) closeSaveModal();
        return;
      }
      if (aboutOpen) {
        closeAboutModal();
        return;
      }
      if (recentOpen) {
        closeRecentModal();
        return;
      }
      if (editorOpen) {
        if (formatPainterState) {
          cancelFormatPainter(true);
        } else if (activeRibbonTab) {
          closeRibbonDropdown();
        } else if (isEditorFindOpen()) {
          closeEditorFind(true);
        } else if (activeTableCellRef || selectedTableRange || editingTableCellRef) {
          exitTableCellEditMode(true);
          clearTableSelection(true);
          syncFormatToolbarState();
          editorCount();
        } else {
          discardAndCloseEditor();
        }
        return;
      }
    }
    if (tplSaveOpen || saveOpen || aboutOpen || recentOpen) return;
    if (editorOpen && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key === "Delete" || e.key === "Backspace")) {
      const ae = document.activeElement;
      const inInput = Boolean(ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA" || ae.tagName === "SELECT"));
      if (!inInput && selectedTableRange) {
        const tblCtx = getActiveTableContext();
        if (tblCtx && tblCtx.selectedEntries.length > 1) {
          e.preventDefault();
          clearSelectedTableCells(true);
          return;
        }
      }
    }
    const mod = e.ctrlKey || e.metaKey;
    if (!mod || e.altKey) return;
    const key = e.key.toLowerCase();
    const focusedId = document.activeElement ? document.activeElement.id : "";
    const inFindInput = focusedId === "editorFindInput" || focusedId === "editorReplaceInput";
    if (key === "s" && e.shiftKey && editorOpen) {
      e.preventDefault();
      openSaveModal("editor");
      return;
    }
    if (key === "s" && !e.shiftKey) {
      e.preventDefault();
      if (editorOpen && editorAutoSave.enabled && editorAutoSave.linked) {
        runEditorAutoSaveNow({ showToast: true, force: true });
      } else {
        openSaveModal(editorOpen ? "editor" : "main");
      }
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
    if (editorOpen && !inFindInput) {
      if (key === "b" && !e.shiftKey) {
        e.preventDefault();
        applyEditorInlineFormat("bold");
        return;
      }
      if (key === "i" && !e.shiftKey) {
        e.preventDefault();
        applyEditorInlineFormat("italic");
        return;
      }
      if (key === "u" && !e.shiftKey) {
        e.preventDefault();
        applyEditorInlineFormat("underline", "single");
        return;
      }
      if (key === "d" && e.shiftKey) {
        e.preventDefault();
        applyEditorInlineFormat("underline", "double");
        return;
      }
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
      if (editorOpen && e.shiftKey) {
        insertPageBreakAtCursor();
      } else if (editorOpen) {
        convertFromEditor();
      } else if (document.activeElement && document.activeElement.id === "unicode_text") {
        $("toLegacy").click();
      } else {
        $("toUnicode").click();
      }
    } else if (key === "c" && e.shiftKey) {
      e.preventDefault();
      if (editorOpen) {
        const edBtn = $("editorBottomCopy") || document.querySelector('[data-copy="fullEditor"]');
        copyEditorContent(edBtn, "full");
      } else {
        flushAutoConvert();
        const activeId = (document.activeElement && (document.activeElement.id === "legacy_text" || document.activeElement.id === "unicode_text"))
          ? document.activeElement.id
          : lastMasterPane;
        const outputId = otherPaneId(activeId || "legacy_text");
        const outLabel = outputId === "unicode_text" ? "Unicode" : "DevLys 010";
        const outBtn = document.querySelector(`[data-copy="${outputId}"]`);
        const val = $(outputId).value;
        const cachedDoc = savedFieldRichDocs[outputId];
        let richHtml = null;
        if (cachedDoc && cachedDoc.text === val && hasRichFormatting(cachedDoc)) {
          richHtml = buildRichHtmlForEditorDoc(cachedDoc, outputId === "legacy_text", outputId === "legacy_text" ? legacyLatinSpans : [], { forceRich: true });
        } else if (outputId === "legacy_text") {
          richHtml = buildRichHtmlForEditorDoc(createPlainRichDoc(val), true, legacyLatinSpans, { forceRich: true });
        }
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
    b.addEventListener("click", () => {
      if (editorViewMode === "mobile") setEditorViewMode("print", true);
      applyEditorFontSize(b.dataset.size);
    })
  );

  ["legacy_text", "unicode_text", "fullEditor"].forEach(id => {
    enableTabAsSpaces($(id));
    enableDesktopDoubleSpaceFullStop($(id));
  });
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
      const htmlData = e.clipboardData && e.clipboardData.getData("text/html");
      const rawText = e.clipboardData && e.clipboardData.getData("text/plain");
      const cleanText = String(rawText || "").replace(/\r\n?/g, "\n");
      if (
        cleanText &&
        inAppClipboard &&
        inAppClipboard.richDoc &&
        String(inAppClipboard.plain || "").replace(/\r\n?/g, "\n") === cleanText &&
        docHasStructuredItems(inAppClipboard.richDoc)
      ) {
        e.preventDefault();
        applyRichDocToMainPane(el, inAppClipboard.richDoc);
        return;
      }
      if (htmlData) {
        const parsed = parseRichHtmlToDoc(htmlData, id === "legacy_text");
        if (parsed && parsed.doc && docHasStructuredItems(parsed.doc)) {
          e.preventDefault();
          applyRichDocToMainPane(el, parsed.doc);
          return;
        }
      }
      if (!rawText) return;
      e.preventDefault();
      applyPastedTextToField(el, rawText);
    });

    // Front-page Rich Table Preview interactions (tap cell/line to edit in fullscreen, synced scrolling, drag to select)
    const richViewEl = $(richViewIdForPane(id));
    if (richViewEl) {
      let rvDownX = 0;
      let rvDownY = 0;
      let rvMoved = false;
      const markRichScroll = () => {
        const now = Date.now();
        cancelElementScrollAnim(richViewEl);
        programmaticScrollMeta.delete(richViewEl);
        paneScrollMaster = { id: richViewEl.id, ts: now };
      };
      richViewEl.addEventListener("wheel", markRichScroll, { passive: true });
      richViewEl.addEventListener("pointerdown", e => {
        rvDownX = e.clientX;
        rvDownY = e.clientY;
        rvMoved = false;
        markRichScroll();
      }, { passive: true });
      richViewEl.addEventListener("pointermove", e => {
        if (Math.abs(e.clientX - rvDownX) > 7 || Math.abs(e.clientY - rvDownY) > 7) {
          rvMoved = true;
        }
      }, { passive: true });
      richViewEl.addEventListener("scroll", () => {
        if (isProgrammaticScrollEvent(richViewEl)) return;
        const now = Date.now();
        const otherRichId = richViewIdForPane(otherPaneId(id));
        if (paneScrollMaster.id === otherRichId && (now - paneScrollMaster.ts) < 220) {
          return;
        }
        paneScrollMaster = { id: richViewEl.id, ts: now };
        syncRichViewScroll(id);
      }, { passive: true });
      richViewEl.addEventListener("click", e => {
        if (rvMoved) {
          rvMoved = false;
          return;
        }
        const selObj = window.getSelection ? window.getSelection() : null;
        if (selObj && selObj.toString().length > 0) return;
        const td = e.target && e.target.closest ? e.target.closest(".pv-td") : null;
        if (td && td.dataset) {
          const ii = parseInt(td.dataset.ii, 10);
          const ri = parseInt(td.dataset.ri, 10);
          const ci = parseInt(td.dataset.ci, 10);
          if (Number.isFinite(ii) && Number.isFinite(ri) && Number.isFinite(ci)) {
            openEditor(id, { cellRef: { itemIdx: ii, rowIdx: ri, cellIdx: ci } });
            return;
          }
        }
        const pEl = e.target && e.target.closest ? e.target.closest(".pv-p") : null;
        if (pEl && pEl.dataset && pEl.dataset.end !== undefined) {
          const caretOffset = parseInt(pEl.dataset.end, 10);
          if (Number.isFinite(caretOffset)) {
            openEditor(id, { caretOffset });
            return;
          }
        }
        openEditor(id);
      });
      richViewEl.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openEditor(id);
        }
      });
      richViewEl.addEventListener("paste", e => {
        if (isProgrammaticEdit) return;
        const htmlData = e.clipboardData && e.clipboardData.getData("text/html");
        const rawText = e.clipboardData && e.clipboardData.getData("text/plain");
        const cleanText = String(rawText || "").replace(/\r\n?/g, "\n");
        if (
          cleanText &&
          inAppClipboard &&
          inAppClipboard.richDoc &&
          String(inAppClipboard.plain || "").replace(/\r\n?/g, "\n") === cleanText &&
          docHasStructuredItems(inAppClipboard.richDoc)
        ) {
          e.preventDefault();
          applyRichDocToMainPane(el, inAppClipboard.richDoc);
          return;
        }
        if (htmlData) {
          const parsed = parseRichHtmlToDoc(htmlData, id === "legacy_text");
          if (parsed && parsed.doc && docHasStructuredItems(parsed.doc)) {
            e.preventDefault();
            applyRichDocToMainPane(el, parsed.doc);
            return;
          }
        }
        if (rawText) {
          e.preventDefault();
          applyPastedTextToField(el, rawText);
        }
      });
    }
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
    if (isEditorFocused()) {
      if (!preComposeEditorState && !isProgrammaticEdit && !tableDragAnchor) {
        syncActiveTableCellFromSelection();
        syncKnownEditorState();
        if (editorTypingFormat && editorTypingFormat.offset !== lastKnownEditorState.selStart) {
          editorTypingFormat = null;
        }
        editorCount();
      }
      return;
    }
    if ($("editorOverlay") && $("editorOverlay").classList.contains("open") && !isProgrammaticEdit && !tableDragAnchor) {
      syncQatClearButtonState();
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
  window.addEventListener("orientationchange", setAppHeight);
  if (window.screen && window.screen.orientation && typeof window.screen.orientation.addEventListener === "function") {
    window.screen.orientation.addEventListener("change", setAppHeight);
  }

  initializeWorkspace();

  window.addEventListener("beforeprint", () => {
    const surface = $("printSurface");
    if (!surface || surface.childNodes.length > 0) return;
    if ($("editorOverlay") && $("editorOverlay").classList.contains("open")) {
      const doc = extractEditorRichDoc();
      if (doc.text.trim()) {
        populatePrintSurface(doc.text, activeField === "legacy_text", editorLatinSpans, doc);
        beginLightPrintMode("");
      }
      return;
    }
    const useLegacy = lastMasterPane === "legacy_text" && Boolean($("legacy_text").value.trim());
    const fieldId = useLegacy ? "legacy_text" : ($("unicode_text").value.trim() ? "unicode_text" : "legacy_text");
    const val = $(fieldId).value || "";
    if (!val.trim()) return;
    const isLeg = fieldId === "legacy_text";
    const cached = savedFieldRichDocs[fieldId];
    const rDoc = (cached && cached.text === val) ? cached : null;
    populatePrintSurface(val, isLeg, isLeg ? legacyLatinSpans : [], rDoc);
    beginLightPrintMode("");
  });

  window.addEventListener("afterprint", () => {
    if (activePrintRestore) {
      activePrintRestore();
    } else {
      clearPrintSurface();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && $("editorOverlay") && $("editorOverlay").classList.contains("open")) {
      if (editorAutoSave.enabled && editorAutoSave.linked) {
        flushEditorAutoSave(false);
      }
    }
  });

  window.addEventListener("pagehide", () => {
    if ($("editorOverlay") && $("editorOverlay").classList.contains("open") && editorAutoSave.enabled && editorAutoSave.linked) {
      flushEditorAutoSave(true);
      return;
    }
    flushAutoConvert();
    saveDraft();
    saveRecentDraft();
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      qvFontCalibrationCache = {};
      lastCalibratedPaneKey = "";
      invalidatePaneMirrors();
      qvLineRenderState.key = "";
      calibrateMainPanesTypography(true);
      calibrateEditorDevlysMetrics(true);
      if ($("editorOverlay") && $("editorOverlay").classList.contains("open")) {
        applyEditorFontSize(null, false);
      }
      if (quickViewOpen && activeMobileField) {
        updateQuickView(true, true);
      } else {
        refreshMainPaneMirror(lastMasterPane, true);
      }
    }).catch(() => {});
  }

  syncAllKnownFieldStates();
  calibrateMainPanesTypography(true);
  calibrateEditorDevlysMetrics(true);
  setAppHeight();
  updateCount();
  updateUndoButtons();
});

function showAppUpdatedToast() {
  flash("App updated — reload for latest version", {
    actionLabel: "Reload",
    onAction: () => {
      flushAutoConvert();
      saveDraft();
      saveRecentDraft();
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
      flushAutoConvert();
      saveDraft();
      showAppUpdatedToast();
    };

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (hadController) {
        handleServiceWorkerUpdate();
      }
    });

    navigator.serviceWorker.register("service-worker.js", { updateViaCache: "none" })
      .then(reg => {
        if (reg && typeof reg.update === "function") {
          reg.update().catch(() => {});
        }
        if (reg && reg.waiting && hadController) {
          handleServiceWorkerUpdate();
        }
      })
      .catch(() => {});
  });
}

// v126
