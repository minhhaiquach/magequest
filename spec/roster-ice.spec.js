// The Ice batch of the roster (src/model/roster-ice.js): valid defs, names that are unique across
// the whole roster, abilities and sheets that exist. No real-time waits.
describe("The Ice batch", function () {
  const defs = () => CHARACTER_DEFS.filter((def) => ICE_ROSTER_IDS.includes(def.id));

  it("adds eight locked Ice characters, half with swords and half with staves", function () {
    expect(defs().map((d) => d.id)).toEqual([...ICE_ROSTER_IDS]);
    expect(ICE_ROSTER_IDS.length).toBe(8);
    for (const def of defs()) {
      expect(def.element).toBe("Ice");
      expect(def.unlock).toBe("gacha");
      expect(DEFAULT_OWNED_CHARACTERS).not.toContain(def.id);
      expect(typeof def.lore).toBe("string");
      expect(def.lore.length).toBeGreaterThan(20);
    }
    expect(defs().filter((d) => d.weaponType === "melee").length).toBe(4);
    expect(defs().filter((d) => d.weaponType === "staff").length).toBe(4);
  });

  it("keeps ids, names, colors and looks unique across the whole roster", function () {
    expect(new Set(CHARACTER_DEFS.map((d) => d.id)).size).toBe(CHARACTER_DEFS.length);
    expect(new Set(CHARACTER_DEFS.map((d) => d.name.toLowerCase())).size).toBe(CHARACTER_DEFS.length);
    expect(new Set(defs().map((d) => d.color)).size).toBe(8);
    const looks = ICE_ROSTER_IDS.map((id) => JSON.stringify(CHARACTER_LOOKS[id]));
    expect(new Set(looks).size).toBe(8);
  });

  it("holds stats near the existing characters and a weapon each can hold", function () {
    for (const def of defs()) {
      expect(def.base.hp).toBeGreaterThanOrEqual(8);
      expect(def.base.hp).toBeLessThanOrEqual(11);
      expect(def.base.atk).toBeGreaterThanOrEqual(9);
      expect(def.base.atk).toBeLessThanOrEqual(11);
      expect(def.base.def).toBeGreaterThanOrEqual(4);
      expect(def.base.def).toBeLessThanOrEqual(7);
      expect(def.base.speed).toBe(BASE_SPEED);
      const weapon = createWeapon(def.weapon);
      expect(weapon instanceof (def.weaponType === "melee" ? MeleeWeapon : ProjectileWeapon)).toBe(true);
    }
  });

  it("has a skill and a burst each, with their own names and sounds that exist", function () {
    const names = [];
    for (const def of defs()) {
      const { skill, burst } = CHARACTER_ABILITIES[def.id];
      expect(skill.cooldown).toBeGreaterThan(0);
      expect(burst.cost).toBe(def.maxEnergy);
      expect(typeof skill.cast).toBe("function");
      expect(typeof burst.cast).toBe("function");
      for (const sound of [skill.sound, burst.sound]) {
        expect(SFX[sound]).toBeDefined();
      }
      names.push(skill.name, burst.name);
    }
    expect(new Set(names).size).toBe(16);
    const allNames = Object.values(CHARACTER_ABILITIES).flatMap((a) => [a.skill.name, a.burst.name]);
    expect(new Set(allNames).size).toBe(allNames.length);
  });

  it("has a tall and a short sheet each, that are on disk", function () {
    const fs = typeof require === "function" ? require("node:fs") : null;
    for (const def of defs()) {
      for (const model of ["Tall", "Short"]) {
        const path = PLAYER_ART[model].partySheets[def.id];
        expect(path).toBe("assets/player/party/" + def.id + "-" + model.toLowerCase() + ".png");
        if (fs) {
          expect(fs.existsSync(path)).toBe(true);
        }
      }
    }
  });
});
