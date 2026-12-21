describe("The Water roster", function () {
  const WATER_IDS = ["rilla", "brinar", "kelpa", "wavren", "estra", "skerrin", "lagune", "drizel"];
  const defs = () => CHARACTER_DEFS.filter((def) => WATER_IDS.includes(def.id));

  it("adds eight locked Water characters, half melee and half staff", function () {
    expect(defs().length).toBe(8);
    for (const def of defs()) {
      expect(def.element).toBe("Water");
      expect(def.unlock).toBe("gacha");
      expect(typeof def.lore).toBe("string");
    }
    expect(defs().filter((d) => d.weaponType === "melee").length).toBe(4);
    expect(defs().filter((d) => d.weaponType === "staff").length).toBe(4);
  });

  it("keeps ids and names unique across the whole roster", function () {
    const ids = CHARACTER_DEFS.map((d) => d.id);
    const names = CHARACTER_DEFS.map((d) => d.name.toLowerCase());
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(names).size).toBe(names.length);
  });

  it("keeps base stats near the existing characters", function () {
    for (const def of defs()) {
      expect(def.base.hp).toBeGreaterThan(7);
      expect(def.base.hp).toBeLessThan(13);
      expect(def.base.atk + def.base.def).toBeLessThan(18);
      expect(def.base.atk).toBeLessThan(13);
      expect(def.base.speed).toBe(BASE_SPEED);
    }
  });

  it("gives each a holdable weapon, real abilities, a look and sheets", function () {
    for (const def of defs()) {
      const weapon = createWeapon(def.weapon);
      const holds = def.weaponType === "melee" ? weapon instanceof MeleeWeapon
        : weapon instanceof ProjectileWeapon;
      expect(holds).toBe(true, def.id);
      const { skill, burst } = CHARACTER_ABILITIES[def.id];
      expect(burst.cost).toBe(def.maxEnergy, def.id);
      expect(skill.name.length).toBeGreaterThan(0);
      for (const sound of [skill.sound, burst.sound]) {
        expect(SFX[sound]).toBeDefined(def.id + " " + sound);
      }
      expect(CHARACTER_LOOKS[def.id]).toBeDefined();
      for (const model of ["Tall", "Short"]) {
        expect(PLAYER_ART[model].partySheets[def.id]).toBe(
          "assets/player/party/" + def.id + "-" + model.toLowerCase() + ".png");
      }
    }
  });

  it("gives every ability and look a name no one else uses", function () {
    const names = Object.values(CHARACTER_ABILITIES).flatMap((a) => [a.skill.name, a.burst.name]);
    expect(new Set(names).size).toBe(names.length);
    const looks = WATER_IDS.map((id) => JSON.stringify(CHARACTER_LOOKS[id]));
    expect(new Set(looks).size).toBe(looks.length);
  });
});
