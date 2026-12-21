// The eight Earth characters added in src/model/roster-earth.js: valid, unique across the whole roster.
describe("The Earth roster batch", function () {
  const ids = ROSTER_EARTH_DEFS.map((d) => d.id);

  it("has eight locked Earth characters, melee and staff, each with lore", function () {
    expect(ROSTER_EARTH_DEFS.length).toBe(8);
    for (const def of ROSTER_EARTH_DEFS) {
      expect(def.element).toBe("Earth");
      expect(def.unlock).toBe("gacha");
      expect(["melee", "staff"]).toContain(def.weaponType);
      expect(def.lore.length).toBeGreaterThan(20);
      expect(/^#[0-9a-f]{6}$/.test(def.color)).toBe(true, def.id);
      expect(def.base.hp).toBeGreaterThan(0);
    }
    expect(ROSTER_EARTH_DEFS.some((d) => d.weaponType === "melee")).toBe(true);
    expect(ROSTER_EARTH_DEFS.some((d) => d.weaponType === "staff")).toBe(true);
  });

  it("is part of CHARACTER_DEFS with ids, names and colors unique across the whole roster", function () {
    for (const id of ids) {
      expect(CHARACTER_DEFS.some((d) => d.id === id)).toBe(true, id);
    }
    expect(new Set(CHARACTER_DEFS.map((d) => d.id)).size).toBe(CHARACTER_DEFS.length);
    expect(new Set(CHARACTER_DEFS.map((d) => d.name)).size).toBe(CHARACTER_DEFS.length);
    expect(new Set(ROSTER_EARTH_DEFS.map((d) => d.color)).size).toBe(ROSTER_EARTH_DEFS.length);
  });

  it("gives each a weapon they can hold, real abilities, a look and sheets", function () {
    for (const def of ROSTER_EARTH_DEFS) {
      const weapon = createWeapon(def.weapon);
      expect(weapon instanceof (def.weaponType === "melee" ? MeleeWeapon : ProjectileWeapon)).toBe(true, def.id);
      const { skill, burst } = CHARACTER_ABILITIES[def.id];
      expect(burst.cost).toBe(def.maxEnergy, def.id);
      expect(skill.cooldown).toBeGreaterThan(0);
      expect(SFX[skill.sound]).toBeDefined(def.id);
      expect(SFX[burst.sound]).toBeDefined(def.id);
      expect(typeof skill.cast).toBe("function");
      expect(typeof burst.cast).toBe("function");
      expect(CHARACTER_LOOKS[def.id]).toBe(ROSTER_EARTH_LOOKS[def.id]);
      for (const size of ["tall", "short"]) {
        const model = size === "tall" ? "Tall" : "Short";
        expect(PLAYER_ART[model].partySheets[def.id]).toBe("assets/player/party/" + def.id + "-" + size + ".png");
      }
    }
  });

  it("names every skill and burst differently across the whole roster", function () {
    const names = Object.values(CHARACTER_ABILITIES).flatMap((a) => [a.skill.name, a.burst.name]);
    expect(new Set(names).size).toBe(names.length);
  });
});
