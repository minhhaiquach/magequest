// The roster screen: every character in CHARACTER_DEFS in a paged grid, the owned ones with their
// name, element, weapon type and lore, the rest as silhouettes with the lore hidden. Opened from the
// pause menu. No p5 drawing calls, so Jasmine can test it without a canvas.
// Load after party-manager.js (CHARACTER_DEFS) and profile.js.

const ROSTER_SCREEN_COLS = 6;
const ROSTER_SCREEN_ROWS = 3;
const ROSTER_SCREEN_PER_PAGE = ROSTER_SCREEN_COLS * ROSTER_SCREEN_ROWS;

// How many pages count entries take (at least 1).
function rosterScreenPageCount(count, perPage = ROSTER_SCREEN_PER_PAGE) {
  return Math.max(1, Math.ceil(count / perPage));
}

// The entries on one page (page counts from 0; a page out of range is held to the nearest one).
function rosterScreenPage(entries, page, perPage = ROSTER_SCREEN_PER_PAGE) {
  const last = rosterScreenPageCount(entries.length, perPage) - 1;
  const clamped = Math.max(0, Math.min(last, page));
  return entries.slice(clamped * perPage, (clamped + 1) * perPage);
}

// One entry per character in the roster: owned ones show everything, the others only that they
// exist. { id, name, element, weaponType, lore, owned }.
function rosterScreenEntries(profile, defs = CHARACTER_DEFS) {
  return defs.map((def) => {
    const owned = profile.owns(def.id);
    return {
      id: def.id,
      owned,
      name: owned ? def.name : "???",
      element: def.element,
      weaponType: def.weaponType,
      lore: owned ? (def.lore || "") : ""
    };
  });
}

// What a key does on the roster screen: { move: [dx, dy] } | { page: step } | { close: true } | null.
function getRosterScreenAction(key, keyCode) {
  const lower = typeof key === "string" ? key.toLowerCase() : "";
  if (keyCode === 37 || lower === "a") return { move: [-1, 0] };
  if (keyCode === 39 || lower === "d") return { move: [1, 0] };
  if (keyCode === 38 || lower === "w") return { move: [0, -1] };
  if (keyCode === 40 || lower === "s") return { move: [0, 1] };
  if (keyCode === 33 || lower === "q") return { page: -1 };
  if (keyCode === 34 || lower === "e") return { page: 1 };
  if (keyCode === 27 || keyCode === 8 || lower === "x") return { close: true };
  return null;
}

class RosterScreen {
  constructor() {
    this.active = false;
    this.entries = [];
    this.cursor = 0; // a place in entries
  }

  isActive() {
    return this.active;
  }

  open(entries) {
    this.entries = entries;
    this.cursor = 0;
    this.active = entries.length > 0;
    return this.active;
  }

  close() {
    this.active = false;
  }

  page() {
    return Math.floor(this.cursor / ROSTER_SCREEN_PER_PAGE);
  }

  pageCount() {
    return rosterScreenPageCount(this.entries.length);
  }

  pageEntries() {
    return rosterScreenPage(this.entries, this.page());
  }

  selected() {
    return this.entries[this.cursor] || null;
  }

  ownedCount() {
    return this.entries.filter((e) => e.owned).length;
  }

  // Moves the cursor by columns and rows, staying inside the list.
  move(dx, dy) {
    const next = this.cursor + dx + dy * ROSTER_SCREEN_COLS;
    this.cursor = Math.max(0, Math.min(this.entries.length - 1, next));
  }

  // Turns a page, keeping the cursor on the same cell where there is one.
  turnPage(step) {
    const page = Math.max(0, Math.min(this.pageCount() - 1, this.page() + step));
    const cell = this.cursor % ROSTER_SCREEN_PER_PAGE;
    this.cursor = Math.min(this.entries.length - 1, page * ROSTER_SCREEN_PER_PAGE + cell);
  }

  // Does an action from getRosterScreenAction. Returns true when it meant something.
  perform(action) {
    if (action === null) return false;
    if (action.move) this.move(action.move[0], action.move[1]);
    else if (action.page) this.turnPage(action.page);
    else this.close();
    return true;
  }
}
