// The roster screen's model: entries from the roster, silhouettes for unowned, paging.
describe("RosterScreen", function () {
  it("lists every character, hiding name and lore of those not owned", function () {
    const profile = new Profile();
    const entries = rosterScreenEntries(profile);
    expect(entries.length).toBe(CHARACTER_DEFS.length);
    const gacha = CHARACTER_DEFS.find((d) => d.unlock === "gacha");
    const hidden = entries.find((e) => e.id === gacha.id);
    expect(hidden.owned).toBe(false);
    expect(hidden.name).toBe("???");
    expect(hidden.lore).toBe("");
    expect(hidden.element).toBe(gacha.element);
    profile.grantCharacter(gacha.id);
    const shown = rosterScreenEntries(profile).find((e) => e.id === gacha.id);
    expect(shown.owned).toBe(true);
    expect(shown.name).toBe(gacha.name);
    expect(shown.lore).toBe(gacha.lore);
    expect(shown.weaponType).toBe(gacha.weaponType);
  });

  it("pages a list", function () {
    const list = Array.from({ length: 40 }, (_, i) => i);
    expect(rosterScreenPageCount(0)).toBe(1);
    expect(rosterScreenPageCount(18)).toBe(1);
    expect(rosterScreenPageCount(19)).toBe(2);
    expect(rosterScreenPage(list, 0).length).toBe(18);
    expect(rosterScreenPage(list, 2)).toEqual([36, 37, 38, 39]);
    expect(rosterScreenPage(list, 9)).toEqual([36, 37, 38, 39]);
    expect(rosterScreenPage(list, -3)[0]).toBe(0);
  });

  it("moves the cursor, turns pages and closes", function () {
    const entries = Array.from({ length: 40 }, (_, i) => ({ id: "c" + i, owned: i % 2 === 0 }));
    const screen = new RosterScreen();
    expect(screen.open(entries)).toBe(true);
    screen.move(-1, 0);
    expect(screen.cursor).toBe(0);
    screen.move(1, 1);
    expect(screen.cursor).toBe(1 + ROSTER_SCREEN_COLS);
    screen.turnPage(1);
    expect(screen.page()).toBe(1);
    expect(screen.cursor).toBe(ROSTER_SCREEN_PER_PAGE + 1 + ROSTER_SCREEN_COLS);
    screen.turnPage(5);
    expect(screen.cursor).toBe(entries.length - 1);
    screen.turnPage(-9);
    expect(screen.page()).toBe(0);
    expect(screen.ownedCount()).toBe(20);
    expect(screen.perform(getRosterScreenAction("Escape", 27))).toBe(true);
    expect(screen.isActive()).toBe(false);
    expect(screen.perform(getRosterScreenAction("z", 90))).toBe(false);
  });

  it("does not open on an empty roster", function () {
    expect(new RosterScreen().open([])).toBe(false);
  });
});
