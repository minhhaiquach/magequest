describe("The Wind roster (batch 2)", function () {
  const WIND_IDS = WIND_ROSTER_DEFS.map((def) => def.id);

  it("adds eight locked Wind characters, four melee and four staff", function () {
    expect(WIND_ROSTER_DEFS.length).toBe(8);
    for (const def of WIND_ROSTER_DEFS) {
      expect(def.element).toBe("Wind");
      expect(def.unlock).toBe("gacha");
      expect(typeof def.lore).toBe("string");
      expect(CHARACTER_DEFS).toContain(def);
    }
    expect(WIND_ROSTER_DEFS.filter((d) => d.weaponType === "melee").length).toBe(4);
    expect(WIND_ROSTER_DEFS.filter((d) => d.weaponType === "staff").length).toBe(4);
  });

  it("keeps every id and name unique across the whole roster", function () {
    expect(new Set(CHARACTER_DEFS.map((d) => d.id)).size).toBe(CHARACTER_DEFS.length);
    expect(new Set(CHARACTER_DEFS.map((d) => d.name.toLowerCase())).size).toBe(CHARACTER_DEFS.length);
  });

  it("keeps stats near the existing base stats", function () {
    for (const def of WIND_ROSTER_DEFS) {
      expect(def.base.hp).toBeGreaterThanOrEqual(8);
      expect(def.base.hp).toBeLessThanOrEqual(11);
      expect(def.base.atk).toBeGreaterThanOrEqual(9);
      expect(def.base.atk).toBeLessThanOrEqual(11);
      expect(def.base.def).toBeGreaterThanOrEqual(4);
      expect(def.base.def).toBeLessThanOrEqual(7);
      expect([60, 70, 80]).toContain(def.maxEnergy);
    }
  });

  it("gives each a weapon they can hold, abilities with real sounds, a look and both sheets", function () {
    for (const id of WIND_IDS) {
      const def = CHARACTER_DEFS.find((d) => d.id === id);
      const weapon = createWeapon(def.weapon);
      expect(weapon instanceof (def.weaponType === "melee" ? MeleeWeapon : ProjectileWeapon)).toBe(true, id);
      const { skill, burst } = CHARACTER_ABILITIES[id];
      expect(burst.cost).toBe(def.maxEnergy, id);
      for (const sound of [skill.sound, burst.sound]) {
        expect(SFX[sound]).toBeDefined(id + " " + sound);
      }
      expect(typeof skill.cast).toBe("function");
      expect(typeof burst.cast).toBe("function");
      expect(CHARACTER_LOOKS[id]).toBeDefined();
      for (const model of ["Tall", "Short"]) {
        expect(PLAYER_ART[model].partySheets[id]).toBe(
          "assets/player/party/" + id + "-" + model.toLowerCase() + ".png");
      }
    }
  });

  it("gives each a look and skill name of their own", function () {
    const looks = WIND_IDS.map((id) => JSON.stringify(CHARACTER_LOOKS[id]));
    expect(new Set(looks).size).toBe(WIND_IDS.length);
    const names = WIND_IDS.flatMap((id) => [CHARACTER_ABILITIES[id].skill.name,
      CHARACTER_ABILITIES[id].burst.name]);
    expect(new Set(names).size).toBe(names.length);
  });

  it("has a sheet file on disk for each (checked by node tools/check-assets.mjs and the art tool)", function () {
    for (const id of WIND_IDS) {
      expect(WIND_ROSTER_SHEETS.tall[id]).toContain(id);
      expect(WIND_ROSTER_SHEETS.short[id]).toContain(id);
    }
  });
});
