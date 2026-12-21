// Wishes and the roster: the pool is read from CHARACTER_DEFS (never a fixed list), a pull grants the
// character to the profile, a repeat turns into Starlight, and ownership survives a save.
describe("Wishing for characters", function () {
  // An rng that makes a 4 star, then a character, then the nth of the pool's `count`.
  function characterRng(index, count) {
    const values = [0.03, 0, (index + 0.5) / count];
    let i = 0;
    return () => (i < values.length ? values[i++] : 0.5);
  }

  function makeWallet(profile, stars = 100000) {
    const w = {
      stars, items: [],
      getStars: () => w.stars,
      spendStars: (n) => { if (w.stars < n) return false; w.stars -= n; return true; },
      addStars: (n) => { w.stars += n; },
      grantCharacter: (id) => profile.grantCharacter(id),
      giveItem: (item) => w.items.push(item)
    };
    return w;
  }

  it("takes its pool from every gacha entry of CHARACTER_DEFS, read when asked", function () {
    expect(wishableCharacters().map((d) => d.id))
      .toEqual(CHARACTER_DEFS.filter((d) => d.unlock === "gacha").map((d) => d.id));
    expect(wishableCharacters().every((d) => d.unlock === "gacha")).toBe(true);
  });

  it("can give each wishable character", function () {
    const pool = wishableCharacters();
    expect(pool.length).toBeGreaterThan(0);
    pool.forEach((def, i) => {
      const result = new WishState().wish("standard", characterRng(i, pool.length));
      expect(result.rarity).toBe(4);
      expect(result.reward.characterId).withContext(def.id).toBe(def.id);
      expect(result.reward.name).toBe(def.name);
      expect(result.rewardId).toBe("char-" + def.id);
    });
  });

  it("grants a new character to the profile, and shows it as owned in the party", function () {
    const profile = new Profile();
    const party = new PartyManager(profile);
    const def = wishableCharacters()[0];
    expect(party.owns(def.id)).toBe(false);
    const menu = new WishMenu(makeWallet(profile), new WishState(),
      { rng: characterRng(0, wishableCharacters().length) });
    menu.open();
    const results = menu.pull();
    expect(results[0].reward.name).toBe(def.name);
    expect(results[0].duplicate).toBe(false);
    expect(party.owns(def.id)).toBe(true);
    expect(party.bench().map((m) => m.id)).toContain(def.id);
  });

  it("turns a duplicate into Starlight and does not break", function () {
    const profile = new Profile();
    const wallet = makeWallet(profile, 1000);
    const pool = wishableCharacters();
    const menu = new WishMenu(wallet, new WishState(), { rng: characterRng(0, pool.length) });
    menu.open();
    menu.pull();
    menu.back();
    while (!menu.isBrowsing()) menu.advance();
    const before = wallet.stars;
    // the same pull again: a fresh rng sequence for the same character
    const again = new WishMenu(wallet, new WishState(), { rng: characterRng(0, pool.length) });
    again.open();
    const results = again.pull();
    expect(results[0].duplicate).toBe(true);
    expect(results[0].refund).toBe(WISH_DUPLICATE_STARLIGHT);
    expect(wallet.stars).toBe(before - WISH_COST + WISH_DUPLICATE_STARLIGHT);
    expect(profile.ownedCharacters.filter((id) => id === pool[0].id).length).toBe(1);
  });

  it("keeps every wishable character after a save and load", function () {
    const profile = new Profile();
    wishableCharacters().forEach((d) => profile.grantCharacter(d.id));
    const loaded = Profile.fromJSON(JSON.parse(JSON.stringify(profile.toJSON())));
    wishableCharacters().forEach((d) => expect(loaded.owns(d.id)).withContext(d.id).toBe(true));
    expect(new PartyManager(loaded).owned().length).toBe(CHARACTER_DEFS.length);
  });

  it("ten pulls of any rng never throw", function () {
    const state = new WishState();
    let seed = 7;
    const rng = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    expect(() => { for (let i = 0; i < 30; i++) state.wishTen("standard", rng); }).not.toThrow();
  });
});
