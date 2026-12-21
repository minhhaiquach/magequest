describe("The Electric roster batch", function () {
  const IDS = ROSTER_ELECTRIC.defs.map((d) => d.id);
  const defs = IDS.map((id) => CHARACTER_DEFS.find((d) => d.id === id));

  it("adds eight locked Electric characters, half melee and half staff", function () {
    expect(IDS.length).toBe(8);
    for (const def of defs) {
      expect(def).toBeDefined();
      expect(def.element).toBe("Electric");
      expect(def.unlock).toBe("gacha");
      expect(typeof def.lore).toBe("string");
      expect(def.base.speed).toBe(BASE_SPEED);
    }
    expect(defs.filter((d) => d.weaponType === "melee").length).toBe(4);
    expect(defs.filter((d) => d.weaponType === "staff").length).toBe(4);
  });

  it("keeps ids, names and colors unique across the whole roster", function () {
    for (const key of ["id", "name", "color"]) {
      const values = CHARACTER_DEFS.map((d) => d[key].toLowerCase());
      expect(new Set(values).size).toBe(values.length, key);
    }
  });

  it("keeps base stats near the existing characters", function () {
    for (const def of defs) {
      expect(def.base.hp).toBeGreaterThanOrEqual(8);
      expect(def.base.hp).toBeLessThanOrEqual(11);
      expect(def.base.atk).toBeGreaterThanOrEqual(9);
      expect(def.base.atk).toBeLessThanOrEqual(11);
      expect(def.base.def).toBeGreaterThanOrEqual(4);
      expect(def.base.def).toBeLessThanOrEqual(7);
    }
  });

  it("gives each a weapon they can hold, real abilities, a look and sheets", function () {
    const hats = ["none", "pointed", "hood", "band", "feather"];
    const hairs = ["short", "long", "spiky", "bun"];
    const outfits = ["none", "cape", "pauldrons", "scarf"];
    const combos = new Set();
    for (const def of defs) {
      const weapon = createWeapon(def.weapon);
      expect(weapon instanceof (def.weaponType === "melee" ? MeleeWeapon : ProjectileWeapon)).toBe(true, def.id);
      const { skill, burst } = CHARACTER_ABILITIES[def.id];
      expect(burst.cost).toBe(def.maxEnergy, def.id);
      expect(skill.cooldown).toBeGreaterThan(0);
      expect(typeof skill.name).toBe("string");
      for (const sound of [skill.sound, burst.sound]) {
        expect(SFX[sound]).toBeDefined(def.id + " " + sound);
      }
      const look = CHARACTER_LOOKS[def.id];
      expect(hairs).toContain(look.hair);
      expect(hats).toContain(look.hat);
      expect(outfits).toContain(look.outfit);
      combos.add(look.hair + look.hat + look.outfit);
      for (const model of ["Tall", "Short"]) {
        expect(PLAYER_ART[model].partySheets[def.id]).toBe(
          "assets/player/party/" + def.id + "-" + model.toLowerCase() + ".png");
      }
    }
    expect(combos.size).toBe(8);
  });

  it("casts every skill and burst, hurting a dummy", function () {
    for (const id of IDS) {
      const room = new NormalRoom(0, 0, 640, 400);
      room.getPlayerSpawn = () => ({ x: 208, y: 208 });
      const run = new Run({ start: room, rooms: [room] }, PLAYER_MODEL_NAMES[0], makeAppearance());
      run.player.profile.grantCharacter(id);
      expect(run.player.party.replace(0, id)).toBe(true);
      run.player.party.activeIndex = 0;
      run.player.facing = "right";
      const enemy = new Enemy(240, 200);
      enemy.type = { ...enemy.type, weakTo: [], resists: [], contactDamage: 0 };
      enemy.health = enemy.maxHealth = 300;
      enemy.speed = 0;
      enemy.update = () => {};
      room.enemies.push(enemy);
      expect(castSkill(run)).toBe(true, id);
      for (let i = 0; i < 60; i++) {
        run.update({ move: new p5.Vector(0, 0), fire: new p5.Vector(0, 0) });
      }
      expect(enemy.health).toBeLessThan(300, id + " skill");
      const member = run.player.active;
      member.energy = member.maxEnergy;
      expect(castBurst(run)).toBe(true, id);
    }
  });
});
