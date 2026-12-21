// The roster uses real Genshin Impact character names. ids (saves, asset paths) never change;
// this table pins id -> display name. Characters not listed here keep their original names.
describe("Genshin roster names", function () {
  const NAMES = {
    // Fire
    cindrel: "Amber", magmara: "Thoma", embrix: "Klee", pyrrhok: "Yoimiya", slagan: "Diluc",
    kilnara: "Yanfei", tuyere: "Xiangling", forgeth: "Bennett", ashka: "Hu Tao",
    // Ice
    rimewyn: "Qiqi", borrin: "Chongyun", sleetha: "Ayaka", hiemis: "Shenhe", glacira: "Ganyu",
    tundrel: "Eula", hailen: "Rosaria", wintra: "Diona", nivara: "Aloy",
    // Electric
    zaprin: "Fischl", corvane: "Keqing", thunrik: "Beidou", galvaya: "Sara", ohmara: "Lisa",
    fulgar: "Razor", nimbra: "Yae Miko", kestrix: "Raiden", brontel: "Shinobu",
    // Water
    merrow: "Barbara", estra: "Mona", kelpa: "Kokomi", lagune: "Yelan", drizel: "Xingqiu",
    wavren: "Ayato", brinar: "Tartaglia",
    // Wind
    cirrel: "Venti", quillon: "Sucrose", breezlin: "Sayu", galewyn: "Jean", thermia: "Xiao",
    aerin: "Kazuha", skyvane: "Heizou",
    // Earth
    gemmara: "Ningguang", basalda: "Itto", schistel: "Noelle", terrak: "Zhongli",
    geodrin: "Albedo", quarrik: "Gorou", claymar: "Yun Jin"
  };
  const KEPT = {
    rilla: "Rilla", skerrin: "Skerrin", zephra: "Zephra", pinnet: "Pinnet", haleth: "Haleth",
    cairnel: "Cairnel", flintra: "Flintra", onyxa: "Onyxa"
  };
  const STARTERS = { pyra: "Pyra", frost: "Frost", volt: "Volt", marin: "Marin" };
  const nameOf = (id) => CHARACTER_DEFS.find((d) => d.id === id).name;

  it("maps every renamed id to its Genshin name", function () {
    expect(Object.keys(NAMES).length).toBe(48);
    for (const id of Object.keys(NAMES)) expect(nameOf(id)).toBe(NAMES[id]);
  });

  it("leaves the starters and the eight least-matching characters on their names", function () {
    for (const id of Object.keys(STARTERS)) expect(nameOf(id)).toBe(STARTERS[id]);
    for (const id of Object.keys(KEPT)) expect(nameOf(id)).toBe(KEPT[id]);
  });

  it("covers every roster character exactly once, with unique names and lore", function () {
    const all = Object.assign({}, NAMES, KEPT, STARTERS);
    expect(Object.keys(all).sort()).toEqual(CHARACTER_DEFS.map((d) => d.id).sort());
    expect(new Set(CHARACTER_DEFS.map((d) => d.name)).size).toBe(CHARACTER_DEFS.length);
    for (const d of CHARACTER_DEFS.filter((c) => c.unlock === "gacha")) expect(d.lore.length).toBeGreaterThan(0);
  });
});
