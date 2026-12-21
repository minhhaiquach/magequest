// Skills and bursts of the Fire batch, built from the helpers in character-abilities.js (passed in,
// since that file loads after this one and calls this from CHARACTER_ABILITIES). No new shapes: rings,
// waves, homing sparks, meteors and fields, with their own numbers. Sounds are the first four's.
function buildRosterFireAbilities({ ringSkill, waveSkill, sparkSkill, blastBurst, fieldBurst }) {
  return {
    // bow-like burst damage: a tight fan of darts, then a big falling blast
    cindrel: Object.freeze({
      skill: sparkSkill("Slag Darts", 360, "pyra_skill", { damage: 2, turns: [-0.2, -0.1, 0, 0.1, 0.2] }),
      burst: blastBurst("Caldera Fall", 70, "pyra_burst", { radius: 76, damage: 14 })
    }),
    // shielder-like: a wide shoving ring and a long, wide, gentle field to hold ground in
    magmara: Object.freeze({
      skill: ringSkill("Basalt Bulwark", 300, "frost_skill", { radius: 64, damage: 3, push: 4, frames: 30 }),
      burst: fieldBurst("Hearthstone Ward", 60, "pyra_burst",
        { kind: "domain", radius: 104, damage: 2, interval: 45, frames: 300 })
    }),
    // off-field sparker: quick, cheap sparks and a long light storm
    embrix: Object.freeze({
      skill: sparkSkill("Flicker Sparks", 210, "volt_skill", { damage: 1, turns: [-0.4, 0.4], range: 260 }),
      burst: fieldBurst("Spark Shower", 60, "volt_burst",
        { kind: "storm", radius: 72, damage: 2, interval: 30, frames: 360 })
    }),
    // sniper: one heavy long-range spark, then a small, hard meteor
    pyrrhok: Object.freeze({
      skill: sparkSkill("Ashline Shot", 330, "pyra_skill", { damage: 7, turns: [0], range: 520 }),
      burst: blastBurst("Pinpoint Eruption", 70, "pyra_burst", { radius: 52, damage: 18, push: 3 })
    }),
    // brawler: a tight hard ring and a heavy knockback blast
    slagan: Object.freeze({
      skill: ringSkill("Anvil Slam", 270, "widow_crush", { radius: 48, damage: 6, push: 2 }),
      burst: blastBurst("Foundry Quake", 60, "widow_crush", { radius: 78, damage: 16, push: 4 })
    }),
    // mage: a long piercing wave and a storm of embers
    kilnara: Object.freeze({
      skill: waveSkill("Kiln Surge", 330, "pyra_skill", { damage: 5, range: 190 }),
      burst: fieldBurst("Glaze Fire", 80, "pyra_burst",
        { kind: "storm", radius: 88, damage: 4, interval: 50, frames: 250 })
    }),
    // duelist: a fast narrow jet that finishes weakened foes, and a domain
    tuyere: Object.freeze({
      skill: waveSkill("White Jet", 240, "pyra_skill", { damage: 4, range: 150, finishes: true }),
      burst: fieldBurst("Blowpipe Gale", 70, "pyra_burst",
        { kind: "domain", radius: 90, damage: 3, interval: 40, frames: 240 })
    }),
    // support: a gentle wide ring on a short cooldown and a soft, lasting rain of embers
    forgeth: Object.freeze({
      skill: ringSkill("Banked Warmth", 240, "marin_skill", { radius: 70, damage: 2, push: 1, frames: 24 }),
      burst: fieldBurst("Ember Mist", 60, "marin_burst",
        { kind: "rain", radius: 100, damage: 2, interval: 30, frames: 300 })
    })
  };
}
