// Drawing code for the roster screen (model/roster-screen.js). Reads it, never changes it.
// Owned characters show their element icon and name; the others are dark silhouettes. Load after
// party-hud-view.js (drawElementIcon) and hotbar-view.js (drawWoodBox).

const ROSTER_VIEW = Object.freeze({ x: 190, y: 110, w: 140, h: 100, gap: 10 });

function drawRosterScreen(screen) {
  if (!screen || !screen.isActive()) {
    return;
  }
  const { x, y, w, h, gap } = ROSTER_VIEW;
  push();
  noStroke();
  fill(0, 0, 0, 215);
  rect(0, 0, width, height);
  fill(...PALETTE.highlight);
  textAlign(LEFT, TOP);
  textSize(28);
  text("Roster  " + screen.ownedCount() + "/" + screen.entries.length, x, 56);
  textSize(16);
  textAlign(RIGHT, TOP);
  text("Page " + (screen.page() + 1) + "/" + screen.pageCount(), x + ROSTER_SCREEN_COLS * (w + gap) - gap, 64);
  const first = screen.page() * ROSTER_SCREEN_PER_PAGE;
  screen.pageEntries().forEach((entry, cell) => {
    const bx = x + (cell % ROSTER_SCREEN_COLS) * (w + gap);
    const by = y + Math.floor(cell / ROSTER_SCREEN_COLS) * (h + gap);
    drawWoodBox({ x: bx, y: by, w, h }, first + cell === screen.cursor, PALETTE.wood);
    noStroke();
    if (entry.owned) {
      drawElementIcon(entry.element, bx + w / 2, by + 32, 32);
    } else {
      fill(10, 10, 16);
      circle(bx + w / 2, by + 26, 26);
      rect(bx + w / 2 - 20, by + 38, 40, 26, 10);
    }
    fill(...(entry.owned ? PALETTE.parchment : PALETTE.grey));
    textAlign(CENTER, TOP);
    textSize(18);
    text(entry.name, bx + 4, by + 68, w - 8);
  });
  const sel = screen.selected();
  const detailY = y + ROSTER_SCREEN_ROWS * (h + gap) + 10;
  fill(...PALETTE.parchment);
  textAlign(LEFT, TOP);
  if (sel !== null && sel.owned) {
    textSize(22);
    text(sel.name + "   " + sel.element + ", " + (sel.weaponType === "melee" ? "melee" : "staff"), x, detailY);
    textSize(16);
    text(sel.lore, x, detailY + 34, 860, 60);
  } else if (sel !== null) {
    textSize(18);
    text("Not found yet. Wish for them to learn more.", x, detailY);
  }
  fill(...PALETTE.grey);
  textSize(14);
  text("[Arrows] Move   [Q/E] Page   [Esc] Back", x, 690);
  pop();
}
