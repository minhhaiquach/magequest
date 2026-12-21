describe("The Fire roster batch", function () {
  const FIRE_IDS = ROSTER_FIRE_DEFS.map((def) => def.id);

  it("has eight locked Fire characters, about half melee and half staff", function () {
    expect(ROSTER_FIRE_DEFS.length).toBe(8);
    for (const def of ROSTER_FIRE_DEFS) {
      expect(def.element).toBe("Fire");
      expect(def.unlock).toBe("gacha");
      expect(typeof def.lore).toBe("string");
      expect(CHARACTER_DEFS.includes(def)).toBe(true, def.id);
    }
    const melee = ROSTER_FIRE_DEFS.filter((d) => d.weaponType === "melee").length;
    expect(melee).toBeGreaterThanOrEqual(3);
    expect(melee).toBeLessThanOrEqual(5);
  });

  it("keeps ids and names unique across the whole roster", function () {
    expect(new Set(CHARACTER_DEFS.map((d) => d.id)).size).toBe(CHARACTER_DEFS.length);
    expect(new Set(CHARACTER_DEFS.map((d) => d.name)).size).toBe(CHARACTER_DEFS.length);
    expect(new Set(FIRE_IDS).size).toBe(8);
  });

  it("keeps base stats near the existing roster", function () {
    for (const { id, base } of ROSTER_FIRE_DEFS) {
      expect(base.hp).toBeGreaterThanOrEqual(7, id);
      expect(base.hp).toBeLessThanOrEqual(11, id);
      expect(base.atk).toBeGreaterThanOrEqual(9, id);
      expect(base.atk).toBeLessThanOrEqual(12, id);
      expect(base.def).toBeGreaterThanOrEqual(3, id);
      expect(base.def).toBeLessThanOrEqual(7, id);
    }
  });

  it("gives each a weapon they can hold, real abilities and sounds, sheets and a look", function () {
    for (const def of ROSTER_FIRE_DEFS) {
      const weapon = createWeapon(def.weapon);
      expect(def.weaponType === "melee" ? weapon instanceof MeleeWeapon
        : weapon instanceof ProjectileWeapon).toBe(true, def.id);
      const { skill, burst } = CHARACTER_ABILITIES[def.id];
      expect(burst.cost).toBe(def.maxEnergy, def.id);
      expect(skill.cooldown).toBeGreaterThan(0);
      for (const sound of [skill.sound, burst.sound]) {
        expect(SFX[sound]).toBeDefined(def.id + " " + sound);
      }
      expect(typeof skill.cast).toBe("function");
      expect(typeof burst.cast).toBe("function");
      expect(CHARACTER_LOOKS[def.id]).toBeDefined();
      expect(validateLookSpecShape(CHARACTER_LOOKS[def.id])).toBe(true, def.id);
      for (const model of ["Tall", "Short"]) {
        expect(PLAYER_ART[model].partySheets[def.id]).toBe(
          "assets/player/party/" + def.id + "-" + model.toLowerCase() + ".png");
      }
    }
  });

  it("gives every character in the roster a different look and different skill names", function () {
    const looks = Object.values(CHARACTER_LOOKS).map((l) => JSON.stringify(l));
    expect(new Set(looks).size).toBe(looks.length);
    const names = [];
    for (const def of ROSTER_FIRE_DEFS) {
      names.push(CHARACTER_ABILITIES[def.id].skill.name, CHARACTER_ABILITIES[def.id].burst.name);
    }
    expect(new Set(names).size).toBe(names.length);
  });

  function validateLookSpecShape(spec) {
    return ["hair", "hat", "outfit"].every((k) => typeof spec[k] === "string")
      && ["hair", "hairLight", "accent", "accentDark", "cloth", "clothDark", "trim"]
        .every((k) => /^#[0-9a-f]{6}$/i.test(spec.palette[k]));
  }
});
