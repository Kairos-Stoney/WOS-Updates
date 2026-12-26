'use strict';

/* =========================================================================
   1. LOCKED GAME REFERENCE DATA (READ-ONLY)
   ========================================================================= */
const SHARD_STEPS = Object.freeze([
  ["0T0",0,"T0",10],["0T1",0,"T1",1],["0T2",0,"T2",1],["0T3",0,"T3",2],["0T4",0,"T4",2],["0T5",0,"T5",2],
  ["1T0",1,"T0",2],["1T1",1,"T1",5],["1T2",1,"T2",5],["1T3",1,"T3",5],["1T4",1,"T4",5],["1T5",1,"T5",5],
  ["2T0",2,"T0",15],["2T1",2,"T1",15],["2T2",2,"T2",15],["2T3",2,"T3",15],["2T4",2,"T4",15],["2T5",2,"T5",15],
  ["3T0",3,"T0",40],["3T1",3,"T1",40],["3T2",3,"T2",40],["3T3",3,"T3",40],["3T4",3,"T4",40],["3T5",3,"T5",40],
  ["4T0",4,"T0",100],["4T1",4,"T1",100],["4T2",4,"T2",100],["4T3",4,"T3",100],["4T4",4,"T4",100],["4T5",4,"T5",100],
  ["5T0",5,"T0",100]
]);
const SHARD_INDEX = Object.freeze(Object.fromEntries(SHARD_STEPS.map((s, i) => [s[0], i])));
const SHARD_CUMULATIVE = Object.freeze(SHARD_STEPS.reduce((acc, s, i) => {
  acc.push((i === 0 ? 0 : acc[i - 1]) + s[3]);
  return acc;
}, []));
const MAX_SHARDS = 1075;

// Hero XP per level (Lv 1 to 80, total = 23,641,790)
const HERO_XP = Object.freeze([
  0,480,690,920,1200,1500,1800,2200,2600,3100,
  3800,4200,5100,5700,6800,7800,8900,10000,12000,13000,
  14000,15000,16000,17000,18000,19000,20000,21000,22000,24000,
  26000,28000,30000,32000,36000,40000,44000,48000,52000,58000,
  64000,70000,76000,82000,90000,98000,100000,110000,120000,130000,
  140000,150000,160000,170000,190000,210000,230000,250000,270000,300000,
  330000,360000,390000,420000,470000,520000,570000,620000,670000,770000,
  870000,970000,1000000,1100000,1300000,1500000,1700000,1900000,2100000,2400000
]);
const HERO_XP_CUM = Object.freeze(HERO_XP.reduce((acc, v, i) => {
  acc.push((i === 0 ? 0 : acc[i - 1]) + v);
  return acc;
}, []));
const MAX_HERO_XP = HERO_XP_CUM[79];

// Skill Manuals per skill (Lv 1 to 5, total = 165)
const SKILL_BOOKS_CUM = Object.freeze([0, 10, 40, 90, 165]);

// Widgets (Lv 0 to 10, total = 275)
const WIDGET_COSTS = Object.freeze([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50]);
const WIDGET_CUM = Object.freeze(WIDGET_COSTS.reduce((acc, v, i) => {
  acc.push((i === 0 ? 0 : acc[i - 1]) + v);
  return acc;
}, []));
const MAX_WIDGETS = 275;

// Hero Gear Enhancement XP: Mythic Lv 1–100 (73,320) + Red +1–+100 (501,050) = 574,370
const MYTHIC_GEAR_XP = Object.freeze([
  10,15,20,25,30,35,40,45,50,55,
  60,65,70,75,80,85,90,95,100,105,
  110,115,120,125,130,135,140,145,150,160,
  170,180,190,200,210,220,230,240,250,270,
  290,310,330,350,370,390,410,430,450,470,
  490,510,530,550,570,590,610,630,650,680,
  710,740,770,800,830,860,890,920,950,990,
  1030,1070,1110,1150,1190,1230,1270,1310,1350,1400,
  1450,1500,1550,1600,1650,1700,1750,1800,1850,1900,
  1950,2000,2050,2100,2150,2200,2250,2300,2350,2400
]);
const LEGENDARY_GEAR_XP = Object.freeze([
  2450,2510,2570,2630,2690,2750,2810,2870,2930,2990,
  3050,3110,3170,3230,3290,3350,3410,3470,3530,0,
  3590,3650,3710,3770,3830,3890,3950,4010,4070,4130,
  4190,4250,4310,4370,4430,4490,4550,4610,4670,0,
  4730,4790,4850,4910,4970,5030,5090,5150,5210,5270,
  5330,5390,5450,5510,5570,5630,5690,5760,5820,0,
  5880,5940,6000,6060,6120,6180,6240,6300,6360,6420,
  6480,6540,6600,6660,6720,6780,6840,6900,6960,0,
  7020,7080,7140,7200,7260,7320,7380,7440,7500,7560,
  7620,7680,7740,7800,7860,7920,7980,8040,8100,0
]);
const GEAR_XP_BY_LEVEL = Object.freeze([0, ...MYTHIC_GEAR_XP, ...LEGENDARY_GEAR_XP]);
const GEAR_XP_CUM = Object.freeze(GEAR_XP_BY_LEVEL.reduce((acc, v, i) => {
  acc.push((i === 0 ? 0 : acc[i - 1]) + v);
  return acc;
}, []));

// Hero Gear Mastery Lv 0..20 (2,100 Stones, 55 Mythic Gear)
const MASTERY_STONES = Object.freeze([0,10,20,30,40,50,60,70,80,90,100,110,120,130,140,150,160,170,180,190,200]);
const MASTERY_STONES_CUM = Object.freeze(MASTERY_STONES.reduce((acc, v, i) => {
  acc.push((i === 0 ? 0 : acc[i - 1]) + v);
  return acc;
}, []));
const MASTERY_GEAR = Object.freeze([0,0,0,0,0,0,0,0,0,0,0,1,2,3,4,5,6,7,8,9,10]);
const MASTERY_GEAR_CUM = Object.freeze(MASTERY_GEAR.reduce((acc, v, i) => {
  acc.push((i === 0 ? 0 : acc[i - 1]) + v);
  return acc;
}, []));

// Red Empowerment Gates
const RED_GATES = Object.freeze([
  { level: 120, label: 'Red +20', mithril: 10, mythicGear: 3, reqMastery: 11 },
  { level: 140, label: 'Red +40', mithril: 20, mythicGear: 5, reqMastery: 12 },
  { level: 160, label: 'Red +60', mithril: 30, mythicGear: 5, reqMastery: 13 },
  { level: 180, label: 'Red +80', mithril: 40, mythicGear: 10, reqMastery: 14 },
  { level: 200, label: 'Red +100', mithril: 50, mythicGear: 10, reqMastery: 15 }
]);

const TROOP_ORDER = Object.freeze({ Marksman: 1, Lancer: 2, Infantry: 3 });
const GEAR_TROOPS = Object.freeze(['Infantry', 'Lancer', 'Marksman']);
const GEAR_SLOTS = Object.freeze([
  { id: 'goggles', name: 'Goggles', stat: 'Lethality' },
  { id: 'gauntlets', name: 'Gauntlets', stat: 'Health' },
  { id: 'belt', name: 'Belt', stat: 'Health' },
  { id: 'boots', name: 'Boots', stat: 'Lethality' }
]);

// Chief Gear Slots (6 pieces, 2 per troop class — ordered top-to-bottom to match Chief Profile)
const CHIEF_GEAR_GROUPS = Object.freeze([
  { troop: 'Lancer', stat: 'Lancer Attack & Defense', slots: [
    { id: 'cap', name: 'Cap' },
    { id: 'watch', name: 'Watch' }
  ]},
  { troop: 'Infantry', stat: 'Infantry Attack & Defense', slots: [
    { id: 'coat', name: 'Coat' },
    { id: 'pants', name: 'Pants' }
  ]},
  { troop: 'Marksman', stat: 'Marksman Attack & Defense', slots: [
    { id: 'belt', name: 'Belt' },
    { id: 'weapon', name: 'Staff' }
  ]}
]);

// Chief Gear Complete Wiki Table (Not Crafted -> Legendary T6 3★, 151 steps)
const CHIEF_GEAR_STEPS = (function buildChiefGearSteps() {
  const steps = [
    ['Not Crafted', 'Unowned', 'None', 0, 0, 0, 0, 0, 0, 0],
    ['Common 0★', 'Common (Green)', 'Common', 1500, 15, 0, 0, 224400, 9.35, 0],
    ['Common 1★', 'Common (Green)', 'Common', 3800, 40, 0, 0, 306000, 12.75, 0],
    ['Rare 0★', 'Rare (Blue)', 'Rare', 7000, 70, 0, 0, 408000, 17.00, 0],
    ['Rare 1★', 'Rare (Blue)', 'Rare', 9700, 95, 0, 0, 510000, 21.25, 0],
    ['Rare 2★', 'Rare (Blue)', 'Rare', 0, 0, 45, 0, 612000, 25.50, 0],
    ['Rare 3★', 'Rare (Blue)', 'Rare', 0, 0, 50, 0, 714000, 29.75, 0],
    ['Epic 0★', 'Epic (Purple)', 'Epic', 0, 0, 60, 0, 816000, 34.00, 0],
    ['Epic 1★', 'Epic (Purple)', 'Epic', 0, 0, 70, 0, 885360, 36.89, 0],
    ['Epic 2★', 'Epic (Purple)', 'Epic', 6500, 65, 40, 0, 954720, 39.78, 0],
    ['Epic 3★', 'Epic (Purple)', 'Epic', 8000, 80, 50, 0, 1024080, 42.67, 0],
    ['Epic T1 0★', 'Epic T1 (Purple)', 'Epic', 10000, 95, 60, 0, 1093440, 45.56, 0],
    ['Epic T1 1★', 'Epic T1 (Purple)', 'Epic', 11000, 110, 70, 0, 1162800, 48.45, 0],
    ['Epic T1 2★', 'Epic T1 (Purple)', 'Epic', 13000, 130, 85, 0, 1232160, 51.34, 0],
    ['Epic T1 3★', 'Epic T1 (Purple)', 'Epic', 15000, 160, 100, 0, 1301520, 54.23, 0],
    ['Mythic 0★', 'Mythic (Gold)', 'Mythic', 22000, 220, 40, 0, 1362720, 56.78, 0],
    ['Mythic 1★', 'Mythic (Gold)', 'Mythic', 23000, 230, 40, 0, 1423920, 59.33, 0],
    ['Mythic 2★', 'Mythic (Gold)', 'Mythic', 25000, 250, 45, 0, 1485120, 61.88, 0],
    ['Mythic 3★', 'Mythic (Gold)', 'Mythic', 26000, 260, 45, 0, 1546320, 64.43, 0],
    ['Mythic T1 0★', 'Mythic T1 (Gold)', 'Mythic', 28000, 280, 45, 0, 1607520, 66.98, 0],
    ['Mythic T1 1★', 'Mythic T1 (Gold)', 'Mythic', 30000, 300, 55, 0, 1668720, 69.53, 0],
    ['Mythic T1 2★', 'Mythic T1 (Gold)', 'Mythic', 32000, 320, 55, 0, 1729920, 72.08, 0],
    ['Mythic T1 3★', 'Mythic T1 (Gold)', 'Mythic', 35000, 340, 55, 0, 1791120, 74.63, 0],
    ['Mythic T2 0★', 'Mythic T2 (Gold)', 'Mythic', 38000, 360, 55, 0, 1852320, 77.18, 0],
    ['Mythic T2 1★', 'Mythic T2 (Gold)', 'Mythic', 43000, 430, 75, 0, 1913520, 79.73, 0],
    ['Mythic T2 2★', 'Mythic T2 (Gold)', 'Mythic', 45000, 460, 80, 0, 1974720, 82.28, 0],
    ['Mythic T2 3★', 'Mythic T2 (Gold)', 'Mythic', 48000, 500, 85, 0, 2040000, 85.00, 0]
  ];

  const red4Blocks = [
    ['Mythic T2 3★', 'Legendary 0★', 'Legendary (Red)', 12500, 132, 21, 2, 134, 22, 4, 10, 86.06, 2064000, 24000, 2142000],
    ['Legendary 0★', 'Legendary 1★', 'Legendary (Red)', 13000, 140, 22, 2, 140, 24, 4, 50, 90.31, 2166000, 24000, 2244000],
    ['Legendary 1★', 'Legendary 2★', 'Legendary (Red)', 13500, 147, 23, 2, 149, 26, 4, 90, 94.56, 2268000, 24000, 2346000],
    ['Legendary 2★', 'Legendary 3★', 'Legendary (Red)', 14000, 155, 25, 2, 155, 25, 4, 130, 98.81, 2370000, 24000, 2448000],

    ['Legendary 3★', 'Legendary T1 0★', 'Legendary T1 (Red)', 14750, 167, 27, 3, 169, 29, 6, 260, 103.06, 2472000, 24000, 2550000],
    ['Legendary T1 0★', 'Legendary T1 1★', 'Legendary T1 (Red)', 15250, 175, 28, 3, 175, 31, 6, 300, 107.31, 2574000, 24000, 2652000],
    ['Legendary T1 1★', 'Legendary T1 2★', 'Legendary T1 (Red)', 15750, 182, 30, 3, 184, 30, 6, 340, 111.56, 2676000, 24000, 2754000],
    ['Legendary T1 2★', 'Legendary T1 3★', 'Legendary T1 (Red)', 16250, 190, 31, 3, 190, 32, 6, 380, 115.81, 2778000, 24000, 2856000],

    ['Legendary T1 3★', 'Legendary T2 0★', 'Legendary T2 (Red)', 17000, 202, 33, 5, 204, 36, 5, 510, 120.06, 2881000, 25000, 2958000],
    ['Legendary T2 0★', 'Legendary T2 1★', 'Legendary T2 (Red)', 17500, 210, 35, 5, 210, 35, 5, 550, 124.31, 2983000, 25000, 3060000],
    ['Legendary T2 1★', 'Legendary T2 2★', 'Legendary T2 (Red)', 18000, 217, 36, 5, 219, 37, 5, 590, 128.56, 3085000, 25000, 3162000],
    ['Legendary T2 2★', 'Legendary T2 3★', 'Legendary T2 (Red)', 18500, 225, 37, 5, 225, 39, 5, 630, 132.81, 3187000, 25000, 3264000],

    ['Legendary T2 3★', 'Legendary T3 0★', 'Legendary T3 (Red)', 19250, 237, 40, 6, 239, 40, 7, 760, 137.06, 3289000, 25000, 3366000],
    ['Legendary T3 0★', 'Legendary T3 1★', 'Legendary T3 (Red)', 20000, 247, 41, 6, 249, 42, 7, 800, 141.31, 3391000, 25000, 3468000],
    ['Legendary T3 1★', 'Legendary T3 2★', 'Legendary T3 (Red)', 20750, 257, 42, 6, 259, 44, 7, 840, 145.56, 3493000, 25000, 3570000],
    ['Legendary T3 2★', 'Legendary T3 3★', 'Legendary T3 (Red)', 21500, 267, 45, 6, 269, 45, 7, 880, 149.81, 3595000, 25000, 3672000]
  ];
  for (const b of red4Blocks) {
    const [prev, next, grp, al, so, pl, am, fSo, fPl, fAm, cap, pct, pow, pStep, fPow] = b;
    for (let st = 1; st <= 3; st++) {
      steps.push([`${prev} (S${st})`, grp, 'Legendary', al, so, pl, am, pow + (st - 1) * pStep, Number((pct + (st - 1) * 1.06).toFixed(2)), cap + (st - 1) * 10]);
    }
    steps.push([next, grp, 'Legendary', al, fSo, fPl, fAm, fPow, Number((pct + 3.19).toFixed(2)), cap + 30]);
  }

  const red5Blocks = [
    ['Legendary T3 3★', 'Legendary T4 0★', 'Legendary T4 (Red)', 24000, 300, 50, 8, 1010, 154.70, 3712000],
    ['Legendary T4 0★', 'Legendary T4 1★', 'Legendary T4 (Red)', 28000, 330, 55, 8, 1060, 163.20, 3916000],
    ['Legendary T4 1★', 'Legendary T4 2★', 'Legendary T4 (Red)', 32000, 360, 60, 8, 1110, 171.70, 4120000],
    ['Legendary T4 2★', 'Legendary T4 3★', 'Legendary T4 (Red)', 36000, 390, 65, 8, 1160, 180.20, 4324000],

    ['Legendary T4 3★', 'Legendary T5 0★', 'Legendary T5 (Red)', 40000, 420, 70, 12, 1300, 188.70, 4528000],
    ['Legendary T5 0★', 'Legendary T5 1★', 'Legendary T5 (Red)', 44000, 450, 75, 12, 1350, 197.20, 4732000],
    ['Legendary T5 1★', 'Legendary T5 2★', 'Legendary T5 (Red)', 48000, 480, 80, 12, 1400, 205.70, 4936000],
    ['Legendary T5 2★', 'Legendary T5 3★', 'Legendary T5 (Red)', 52000, 510, 85, 12, 1450, 214.20, 5140000],

    ['Legendary T5 3★', 'Legendary T6 0★', 'Legendary T6 (Red)', 56000, 540, 90, 16, 1590, 222.70, 5344000],
    ['Legendary T6 0★', 'Legendary T6 1★', 'Legendary T6 (Red)', 60000, 570, 95, 16, 1640, 231.20, 5548000],
    ['Legendary T6 1★', 'Legendary T6 2★', 'Legendary T6 (Red)', 64000, 600, 100, 16, 1690, 239.70, 5752000],
    ['Legendary T6 2★', 'Legendary T6 3★', 'Legendary T6 (Red)', 68000, 630, 105, 16, 1740, 248.20, 5956000]
  ];
  for (const b of red5Blocks) {
    const [prev, next, grp, al, so, pl, am, cap, pct, pow] = b;
    for (let st = 1; st <= 4; st++) {
      steps.push([`${prev} (S${st})`, grp, 'Legendary', al, so, pl, am, pow + (st - 1) * 41000, Number((pct + (st - 1) * 1.70).toFixed(2)), cap + (st - 1) * 10]);
    }
    steps.push([next, grp, 'Legendary', al, so, pl, am, pow + 164000, Number((pct + 6.80).toFixed(2)), cap + 40]);
  }

  return Object.freeze(steps.map(([label, group, rarity, alloy, solution, plans, amber, power, bonusPct, deployCap], idx) =>
    Object.freeze({ idx, label, group, rarity, alloy, solution, plans, amber, power, bonusPct, deployCap })
  ));
})();

const CG_MAX_IDX = CHIEF_GEAR_STEPS.length - 1;
const CG_MYTHIC_MAX_IDX = 26;
const CG_CUM = Object.freeze(CHIEF_GEAR_STEPS.reduce((acc, s, i) => {
  const prev = i === 0 ? { alloy: 0, solution: 0, plans: 0, amber: 0 } : acc[i - 1];
  acc.push({
    alloy: prev.alloy + s.alloy,
    solution: prev.solution + s.solution,
    plans: prev.plans + s.plans,
    amber: prev.amber + s.amber
  });
  return acc;
}, []));

// Chief Charms Complete Wiki Table (Not Equipped -> Lv. 18, 75 steps)
const CHIEF_CHARM_STEPS = (function buildChiefCharmSteps() {
  const steps = [
    ['Not Equipped', 'Unowned', 0, 0, 0, 0, 0],
    ['Lv. 1', 'Levels 1–3', 5, 5, 0, 9.00, 205700],
    ['Lv. 2', 'Levels 1–3', 40, 15, 0, 12.00, 288000],
    ['Lv. 3', 'Levels 1–3', 60, 40, 0, 16.00, 370000],
    ['Lv. 4', 'Levels 4–11 (4-Stage)', 80, 100, 0, 19.00, 452000]
  ];

  const stage4Blocks = [
    [4, 5, 25, 50, 1.50, 19.00, 452000],
    [5, 6, 30, 75, 1.25, 25.00, 576000],
    [6, 7, 35, 100, 1.25, 30.00, 700000],
    [7, 8, 50, 100, 1.25, 35.00, 824000],
    [8, 9, 75, 100, 1.25, 40.00, 948000],
    [9, 10, 105, 105, 1.25, 45.00, 1072000],
    [10, 11, 140, 105, 1.25, 50.00, 1196000]
  ];
  for (const [fLv, tLv, g, d, bStep, sBonus, sPow] of stage4Blocks) {
    for (let st = 1; st <= 4; st++) {
      const lbl = st < 4 ? `Lv. ${fLv} (S${st})` : `Lv. ${tLv}`;
      steps.push([lbl, 'Levels 4–11 (4-Stage)', g, d, 0, Number((sBonus + st * bStep).toFixed(2)), sPow + st * 31000]);
    }
  }

  const stage5Blocks = [
    [11, 12, 116, 90, 3, 55.00, 1320000],
    [12, 13, 116, 90, 6, 64.00, 1536000],
    [13, 14, 120, 100, 9, 73.00, 1752000],
    [14, 15, 120, 100, 14, 82.00, 1968000],
    [15, 16, 130, 110, 20, 91.00, 2184000]
  ];
  for (const [fLv, tLv, g, d, sec, sBonus, sPow] of stage5Blocks) {
    for (let st = 1; st <= 5; st++) {
      const lbl = st < 5 ? `Lv. ${fLv} (S${st})` : `Lv. ${tLv}`;
      steps.push([lbl, 'Levels 11–16 (5-Stage)', g, d, sec, Number((sBonus + st * 1.80).toFixed(2)), sPow + st * 43200]);
    }
  }

  for (let st = 1; st <= 9; st++) {
    const lbl = st < 9 ? `Lv. 16 (S${st})` : 'Lv. 17';
    steps.push([lbl, 'Levels 16–18 (9-Stage)', 85, 70, 15, Number((100.00 + st * 1.00).toFixed(2)), 2400000 + st * 24000]);
  }

  for (let st = 1; st <= 9; st++) {
    const lbl = st < 9 ? `Lv. 17 (S${st})` : 'Lv. 18';
    const g = st === 1 ? 100 : 150;
    const d = st === 1 ? 90 : 130;
    steps.push([lbl, 'Levels 16–18 (9-Stage)', g, d, 20, Number((109.00 + st * 1.00).toFixed(2)), 2616000 + st * 24000]);
  }

  return Object.freeze(steps.map(([label, group, guides, designs, secrets, bonusPct, power], idx) =>
    Object.freeze({ idx, label, group, guides, designs, secrets, bonusPct, power })
  ));
})();

const CC_MAX_IDX = CHIEF_CHARM_STEPS.length - 1;
const CC_CUM = Object.freeze(CHIEF_CHARM_STEPS.reduce((acc, s, i) => {
  const prev = i === 0 ? { guides: 0, designs: 0, secrets: 0 } : acc[i - 1];
  acc.push({
    guides: prev.guides + s.guides,
    designs: prev.designs + s.designs,
    secrets: prev.secrets + s.secrets
  });
  return acc;
}, []));

// Pets Complete Cost Brackets by Rarity
const PET_RARITY_DATA = Object.freeze({
  Common: {
    maxLv: 50, maxStatPct: 5.02, badgeCls: 'badge-pet-common',
    brackets: [
      [1, 10, 1715, 15, 0, 0, 500],
      [10, 20, 3180, 30, 0, 0, 1000],
      [20, 30, 5010, 45, 10, 0, 2000],
      [30, 40, 7660, 60, 20, 0, 3000],
      [40, 50, 11310, 90, 30, 10, 4500]
    ]
  },
  Uncommon: {
    maxLv: 60, maxStatPct: 10.06, badgeCls: 'badge-uncommon',
    brackets: [
      [1, 10, 2530, 20, 0, 0, 500],
      [10, 20, 5360, 40, 0, 0, 1000],
      [20, 30, 9020, 60, 10, 0, 2000],
      [30, 40, 14320, 90, 20, 0, 3000],
      [40, 50, 21620, 130, 30, 10, 4500],
      [50, 60, 30920, 175, 50, 20, 6750]
    ]
  },
  Rare: {
    maxLv: 70, maxStatPct: 15.08, badgeCls: 'badge-rare',
    brackets: [
      [1, 10, 3795, 25, 0, 0, 500],
      [10, 20, 8040, 50, 0, 0, 1000],
      [20, 30, 13530, 75, 10, 0, 2000],
      [30, 40, 21480, 100, 20, 0, 3000],
      [40, 50, 32430, 155, 30, 10, 4500],
      [50, 60, 46380, 200, 50, 20, 6750],
      [60, 70, 63300, 255, 80, 40, 10000]
    ]
  },
  Epic: {
    maxLv: 80, maxStatPct: 21.78, badgeCls: 'badge-epic',
    brackets: [
      [1, 10, 5060, 30, 0, 0, 500],
      [10, 20, 10720, 60, 0, 0, 1000],
      [20, 30, 18040, 95, 10, 0, 2000],
      [30, 40, 28640, 125, 20, 0, 3000],
      [40, 50, 43240, 190, 30, 10, 4500],
      [50, 60, 61840, 250, 50, 20, 6750],
      [60, 70, 84400, 310, 80, 40, 10000],
      [70, 80, 108480, 380, 100, 60, 12000]
    ]
  },
  Mythic: {
    maxLv: 100, maxStatPct: 33.52, badgeCls: 'badge-mythic',
    brackets: [
      [1, 10, 6325, 35, 0, 0, 500],
      [10, 20, 13400, 70, 0, 0, 1000],
      [20, 30, 22550, 110, 15, 0, 2000],
      [30, 40, 35800, 145, 35, 0, 3000],
      [40, 50, 54050, 220, 50, 10, 4500],
      [50, 60, 77300, 290, 65, 20, 6750],
      [60, 70, 105500, 365, 85, 40, 10000],
      [70, 80, 135600, 440, 100, 60, 12000],
      [80, 90, 172000, 585, 115, 80, 14500],
      [90, 100, 212100, 730, 135, 100, 17500]
    ]
  }
});

const PETS = Object.freeze([
  { id: 'cave_hyena', name: 'Cave Hyena', petGen: 1, minSeason: 2, day: 54, rarity: 'Common', skill: "Builder's Aide", skillType: 'Growth', effect: '+15% Construction Speed (5m)', maxRefine: 6.70 },
  { id: 'arctic_wolf', name: 'Arctic Wolf', petGen: 1, minSeason: 2, day: 54, rarity: 'Uncommon', skill: 'Arctic Embrace', skillType: 'Growth', effect: 'Restore 60 Chief Stamina', maxRefine: 13.41 },
  { id: 'musk_ox', name: 'Musk Ox', petGen: 1, minSeason: 2, day: 54, rarity: 'Uncommon', skill: 'Burden Bearer', skillType: 'Growth', effect: 'Instant Gather Resource Tile', maxRefine: 13.41 },
  { id: 'giant_tapir', name: 'Giant Tapir', petGen: 2, minSeason: 2, day: 90, rarity: 'Rare', skill: 'Natural Intuition', skillType: 'Growth', effect: 'Find 1,500 Pet Food', maxRefine: 20.11 },
  { id: 'titan_roc', name: 'Titan Roc', petGen: 2, minSeason: 2, day: 90, rarity: 'Rare', skill: 'Razorbeak', skillType: 'Battle', effect: '-5% Enemy Health (2h)', maxRefine: 20.11 },
  { id: 'giant_elk', name: 'Giant Elk', petGen: 3, minSeason: 3, day: 140, rarity: 'Epic', skill: 'Mystical Finding', skillType: 'Growth', effect: 'Find Random Tundra Item', maxRefine: 29.05 },
  { id: 'snow_leopard', name: 'Snow Leopard', petGen: 3, minSeason: 3, day: 140, rarity: 'Epic', skill: 'Lightning Raid', skillType: 'Battle', effect: '+30% March Speed, -5% Enemy Lethality', maxRefine: 29.05 },
  { id: 'cave_lion', name: 'Cave Lion', petGen: 4, minSeason: 4, day: 200, rarity: 'Mythic', skill: 'Feral Anthem', skillType: 'Battle', effect: '+10% All Troops Attack (2h)', maxRefine: 44.69 },
  { id: 'snow_ape', name: 'Snow Ape', petGen: 4, minSeason: 4, day: 200, rarity: 'Mythic', skill: 'Tumbling Power', skillType: 'Battle', effect: '+15,000 Squad Capacity (2h)', maxRefine: 44.69 },
  { id: 'iron_rhino', name: 'Iron Rhino', petGen: 5, minSeason: 5, day: 280, rarity: 'Mythic', skill: 'Rallying Beasts', skillType: 'Battle', effect: '+150,000 Rally Capacity (2h)', maxRefine: 49.16 },
  { id: 'saber_tooth', name: 'Saber-tooth Tiger', petGen: 5, minSeason: 5, day: 280, rarity: 'Mythic', skill: 'Apex Assault', skillType: 'Battle', effect: '+10% Troops Lethality (2h)', maxRefine: 49.16 },
  { id: 'mammoth', name: 'Mammoth', petGen: 6, minSeason: 6, day: 370, rarity: 'Mythic', skill: 'Hardened Skin', skillType: 'Battle', effect: '+10% Troops Defense (2h)', maxRefine: 49.16 },
  { id: 'frost_gorilla', name: 'Frost Gorilla', petGen: 6, minSeason: 6, day: 370, rarity: 'Mythic', skill: 'Earthbound Vigor', skillType: 'Battle', effect: '+10% Troops Health (2h)', maxRefine: 49.16 },
  { id: 'frostscale_chameleon', name: 'Frostscale Chameleon', petGen: 7, minSeason: 7, day: 450, rarity: 'Mythic', skill: 'Fogbreath', skillType: 'Battle', effect: '-10% Enemy Troops Defense (2h)', maxRefine: 58.10 }
]);

// Fire Crystal Buildings Complete Wiki Table
const FC_CAMP_TIERS = Object.freeze([
  [1, 23, 23, 4.7, 1.1, 59, 59, 0, 0, 90720, 11480],
  [2, 25, 25, 5.0, 1.2, 71, 71, 0, 0, 116640, 11480],
  [3, 27, 27, 5.5, 1.3, 107, 107, 0, 0, 142560, 11480],
  [4, 28, 28, 5.7, 1.4, 126, 126, 0, 0, 155520, 12640],
  [5, 29, 29, 5.9, 1.4, 150, 150, 0, 0, 181440, 12640],
  [6, 33, 33, 6.7, 1.6, 90, 45, 4, 9, 194400, 13520],
  [7, 38, 38, 7.6, 1.9, 108, 54, 6, 13, 233280, 13520],
  [8, 46, 46, 9.3, 2.3, 108, 54, 9, 18, 259200, 13520],
  [9, 50, 50, 10.0, 2.5, 126, 63, 13, 27, 168480, 14480],
  [10, 59, 59, 11.0, 2.9, 157, 78, 31, 63, 259200, 14480]
]);

const FC_BUILDING_DEFS = Object.freeze([
  {
    id: 'furnace', name: 'Furnace', group: 'Core City Buildings', minSeason: 2, baseLabel: 'Lv. 30', basePower: 1523500, isWarAcademy: false,
    tiers: [
      [1, 67, 67, 13, 3.3, 132, 132, 0, 0, 604800, 57400],
      [2, 72, 72, 14, 3.6, 158, 158, 0, 0, 777600, 57400],
      [3, 79, 79, 15, 3.9, 238, 238, 0, 0, 950400, 57400],
      [4, 82, 82, 16, 4.1, 280, 280, 0, 0, 1036800, 63200],
      [5, 84, 84, 16, 4.2, 335, 335, 0, 0, 1209600, 63200],
      [6, 96, 96, 19, 4.8, 200, 100, 10, 20, 1296000, 67600],
      [7, 100, 100, 21, 5.4, 240, 120, 15, 30, 1555200, 67600],
      [8, 130, 130, 26, 6.6, 240, 120, 20, 40, 1728000, 67600],
      [9, 140, 140, 29, 7.2, 280, 140, 30, 60, 1123200, 72400],
      [10, 160, 160, 33, 8.4, 350, 175, 70, 140, 1728000, 72400]
    ]
  },
  {
    id: 'embassy', name: 'Embassy', group: 'Core City Buildings', minSeason: 2, baseLabel: 'Lv. 30', basePower: 335170, isWarAcademy: false,
    tiers: [
      [1, 13, 13, 2.7, 0.67, 33, 33, 0, 0, 399120, 12628],
      [2, 14, 14, 2.9, 0.72, 39, 39, 0, 0, 513180, 12628],
      [3, 15, 15, 3.1, 0.79, 59, 59, 0, 0, 627240, 12628],
      [4, 16, 16, 3.2, 0.82, 70, 70, 0, 0, 684240, 13904],
      [5, 16, 16, 3.3, 0.84, 83, 83, 0, 0, 798300, 13904],
      [6, 19, 19, 3.8, 0.96, 50, 25, 2, 5, 855360, 14872],
      [7, 21, 21, 4.3, 1.0, 60, 30, 3, 7, 1026420, 14872],
      [8, 26, 26, 5.3, 1.3, 60, 30, 5, 10, 1140480, 14872],
      [9, 29, 29, 5.8, 1.4, 70, 35, 7, 15, 741300, 15928],
      [10, 33, 33, 6.7, 1.6, 87, 43, 17, 35, 1140480, 15928]
    ]
  },
  {
    id: 'command_center', name: 'Command Center', group: 'Core City Buildings', minSeason: 2, baseLabel: 'Lv. 30', basePower: 213290, isWarAcademy: false,
    tiers: [
      [1, 20, 20, 4.0, 1.0, 26, 26, 0, 0, 72570, 8036],
      [2, 21, 21, 4.3, 1.0, 31, 31, 0, 0, 93300, 8036],
      [3, 23, 23, 4.7, 1.1, 47, 47, 0, 0, 114000, 8036],
      [4, 24, 24, 4.9, 1.2, 56, 56, 0, 0, 124380, 8848],
      [5, 25, 25, 5.0, 1.2, 67, 67, 0, 0, 145140, 8848],
      [6, 29, 29, 5.8, 1.4, 40, 20, 2, 4, 155520, 9464],
      [7, 32, 32, 6.5, 1.6, 48, 24, 3, 6, 186600, 9464],
      [8, 39, 39, 7.9, 1.9, 48, 24, 4, 8, 207360, 9464],
      [9, 43, 43, 8.7, 2.1, 56, 28, 6, 12, 134760, 10136],
      [10, 50, 50, 10.0, 2.5, 70, 35, 14, 28, 207360, 10136]
    ]
  },
  {
    id: 'infirmary', name: 'Infirmary', group: 'Core City Buildings', minSeason: 2, baseLabel: 'Lv. 30', basePower: 228525, isWarAcademy: false,
    tiers: [
      [1, 16, 16, 3.3, 0.84, 26, 26, 0, 0, 84660, 8610],
      [2, 18, 18, 3.6, 0.90, 31, 31, 0, 0, 108840, 8610],
      [3, 19, 19, 3.9, 0.99, 47, 47, 0, 0, 133020, 8610],
      [4, 20, 20, 4.1, 1.0, 56, 56, 0, 0, 145140, 9480],
      [5, 21, 21, 4.2, 1.0, 67, 67, 0, 0, 169320, 9480],
      [6, 24, 24, 4.8, 1.2, 40, 20, 2, 4, 181440, 10140],
      [7, 27, 27, 5.4, 1.3, 48, 24, 3, 6, 217680, 10140],
      [8, 33, 33, 6.6, 1.6, 48, 24, 4, 8, 241920, 10140],
      [9, 36, 36, 7.2, 1.8, 56, 28, 6, 12, 157200, 10860],
      [10, 42, 42, 8.4, 2.1, 70, 35, 14, 28, 241920, 10860]
    ]
  },
  { id: 'infantry_camp', name: 'Infantry Camp', group: 'Troop Camps & War Academy', minSeason: 2, baseLabel: 'Lv. 30', basePower: 304700, isWarAcademy: false, tiers: FC_CAMP_TIERS },
  { id: 'lancer_camp', name: 'Lancer Camp', group: 'Troop Camps & War Academy', minSeason: 2, baseLabel: 'Lv. 30', basePower: 304700, isWarAcademy: false, tiers: FC_CAMP_TIERS },
  { id: 'marksman_camp', name: 'Marksman Camp', group: 'Troop Camps & War Academy', minSeason: 2, baseLabel: 'Lv. 30', basePower: 304700, isWarAcademy: false, tiers: FC_CAMP_TIERS },
  {
    id: 'war_academy', name: 'War Academy', group: 'Troop Camps & War Academy', minSeason: 4, baseLabel: 'Not Built', basePower: 0, isWarAcademy: true,
    tiers: [
      [2, 36, 36, 7.2, 1.8, 71, 71, 0, 0, 155520, 6888],
      [3, 39, 39, 7.9, 1.9, 107, 107, 0, 0, 190080, 6888],
      [4, 41, 41, 8.2, 2.0, 126, 126, 0, 0, 207360, 7584],
      [5, 42, 42, 8.4, 2.1, 150, 150, 0, 0, 241920, 7584],
      [6, 48, 48, 9.6, 2.4, 90, 45, 4, 9, 259200, 8112],
      [7, 54, 54, 10.0, 2.7, 108, 54, 6, 13, 311040, 8112],
      [8, 66, 66, 13.0, 3.3, 108, 54, 9, 18, 345600, 8112],
      [9, 72, 72, 14.0, 3.6, 126, 63, 13, 27, 224640, 8688],
      [10, 84, 84, 16.0, 4.2, 157, 78, 31, 63, 345600, 8688]
    ]
  }
]);

const FC_BUILDINGS = Object.freeze(FC_BUILDING_DEFS.map(def => {
  const steps = [{ idx: 0, label: def.baseLabel, group: 'Base', fcTier: 0, fc: 0, rfc: 0, meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 0, power: def.basePower }];
  let curPower = def.basePower;

  if (def.isWarAcademy) {
    curPower = 217260;
    steps.push({ idx: 1, label: 'FC 1', group: 'FC 1', fcTier: 1, fc: 0, rfc: 0, meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 2, power: curPower });
  }

  for (const [fcTier, meatM, woodM, coalM, ironM, fc1to4, fc5, rfc1to4, rfc5, timeSec, pStep] of def.tiers) {
    const prevPrefix = fcTier === 1 ? '30' : `FC ${fcTier - 1}`;
    const grp = `FC ${fcTier}`;
    for (let st = 1; st <= 5; st++) {
      curPower += pStep;
      const isFinal = st === 5;
      steps.push({
        idx: steps.length,
        label: isFinal ? `FC ${fcTier}` : `${prevPrefix}-${st}`,
        group: grp,
        fcTier,
        fc: isFinal ? fc5 : fc1to4,
        rfc: isFinal ? rfc5 : rfc1to4,
        meat: Math.round(meatM * 1000000),
        wood: Math.round(woodM * 1000000),
        coal: Math.round(coalM * 1000000),
        iron: Math.round(ironM * 1000000),
        timeSec,
        power: curPower
      });
    }
  }

  const cum = [];
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i];
    const prev = i === 0 ? { fc: 0, rfc: 0, meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 0 } : cum[i - 1];
    cum.push({
      fc: prev.fc + s.fc,
      rfc: prev.rfc + s.rfc,
      meat: prev.meat + s.meat,
      wood: prev.wood + s.wood,
      coal: prev.coal + s.coal,
      iron: prev.iron + s.iron,
      timeSec: prev.timeSec + s.timeSec
    });
  }

  return Object.freeze({ ...def, steps: Object.freeze(steps), cum: Object.freeze(cum), maxIdx: steps.length - 1 });
}));

function getMaxFcTierForSeason(seasonCap) {
  if (seasonCap >= 7) return 10;
  if (seasonCap >= 5) return 8;
  if (seasonCap >= 3) return 5;
  return 3;
}

function getMaxStepIdxForBuilding(building, seasonCap) {
  const maxTier = getMaxFcTierForSeason(seasonCap);
  let best = 0;
  for (const s of building.steps) {
    if (s.fcTier <= maxTier) best = s.idx;
  }
  return best;
}

function buildScaledLevelArray(maxLv, total, ratio) {
  if (maxLv <= 0 || total <= 0) return Array(Math.max(0, maxLv)).fill(0);
  if (maxLv === 1) return [total];
  const weights = Array.from({ length: maxLv }, (_, i) => Math.pow(ratio, i));
  const wSum = weights.reduce((a, b) => a + b, 0);
  const arr = weights.map(w => Math.round((w / wSum) * total));
  arr[arr.length - 1] += total - arr.reduce((a, b) => a + b, 0);
  return arr;
}

// Dawn Academy Experts (Unlocks S3 / Day 120)
const EXP_AFFINITY_WEIGHTS = Object.freeze([1, 2, 4, 6, 8, 10, 13, 16, 19, 21]);
const EXP_SKILL_WEIGHTS = Object.freeze([1, 2, 4, 6, 8, 10, 13, 16, 19, 21]);
const EXPERTS = Object.freeze([
  { id: 'cyrille', name: 'Cyrille', gen: 1, minSeason: 3, day: 114, role: 'Bear Hunt', summary: 'Bear Hunt rally damage & trap efficiency', totalSigils: 275, totalBooks: 21150, totalAffinity: 100000, totalDays: 24 },
  { id: 'agnes', name: 'Agnes', gen: 1, minSeason: 3, day: 114, role: 'City Economy', summary: '+8 Intel/day, +120 Mystery Badges, Stamina & build speed', totalSigils: 275, totalBooks: 21000, totalAffinity: 100000, totalDays: 24 },
  { id: 'holger', name: 'Holger', gen: 1, minSeason: 3, day: 114, role: 'Arena', summary: '+50% Arena Tokens & Arena combat stats', totalSigils: 440, totalBooks: 81000, totalAffinity: 160000, totalDays: 72 },
  { id: 'romulus', name: 'Romulus', gen: 1, minSeason: 3, day: 155, role: 'PvP / Military', summary: 'Heavy PvP combat attack, lethality & troop stats', totalSigils: 1820, totalBooks: 413500, totalAffinity: 450000, totalDays: 340 },
  { id: 'baldur', name: 'Baldur', gen: 2, minSeason: 4, day: 197, role: 'Alliance Events', summary: 'Alliance Showdown, Mobilization & event bonuses', totalSigils: 330, totalBooks: 63000, totalAffinity: 120000, totalDays: 58 },
  { id: 'fabian', name: 'Fabian', gen: 2, minSeason: 4, day: 197, role: 'Foundry Battle', summary: 'Foundry Battle combat stats & healing speed', totalSigils: 660, totalBooks: 156500, totalAffinity: 220000, totalDays: 135 },
  { id: 'valeria', name: 'Valeria', gen: 2, minSeason: 4, day: 197, role: 'SvS Battle Phase', summary: 'State vs. State castle battle lethality & defense', totalSigils: 1100, totalBooks: 345000, totalAffinity: 320000, totalDays: 285 },
  { id: 'ronne', name: 'Ronne', gen: 2, minSeason: 4, day: 225, role: 'Tundra Trade Route', summary: 'Tundra Trade Route rewards & convoy capacity', totalSigils: 440, totalBooks: 108000, totalAffinity: 160000, totalDays: 96 },
  { id: 'kathy', name: 'Kathy', gen: 3, minSeason: 4, day: 225, role: 'Mining Specialist', summary: 'Frostfire Mine gathering & vein combat boosts', totalSigils: 550, totalBooks: 126000, totalAffinity: 190000, totalDays: 112 },
  { id: 'gareth', name: 'Gareth', gen: 3, minSeason: 5, day: 281, role: 'Troop Survivability', summary: 'Always-on Troops Defense & Health bonuses', totalSigils: 2730, totalBooks: 1313500, totalAffinity: 650000, totalDays: 920 },
  { id: 'justus', name: 'Justus', gen: 3, minSeason: 6, day: 365, role: 'Expert Growth', summary: 'Dynasty Honor Chests & Dawn Academy growth', totalSigils: 440, totalBooks: 73500, totalAffinity: 160000, totalDays: 68 }
].map(e => Object.freeze({ ...e, sigilSteps: Object.freeze(buildScaledLevelArray(10, e.totalSigils, 1.32)) })));

// War Academy Tech (Helios T11 — Unlocks S4 / Day 220; Exalted T12 — Unlocks S10 / Day 680)
const WA_BRANCHES = Object.freeze(['Infantry', 'Lancer', 'Marksman']);
const WA_NODE_TEMPLATES = Object.freeze([
  // ---- T11 HELIOS (S4+) ----
  {
    id: 'squad', tier: 't11', group: 'T11 Unlock Path (Flame Tech)', reqWa: 'FC 1', maxLv: 5, isUnlockPath: true,
    names: { Infantry: 'Flame Squad', Lancer: 'Flame Squad', Marksman: 'Flame Squad' },
    bonus: '+1,000 Troop Deployment Capacity',
    shards: [16, 25, 41, 68, 108],
    steel: [5000, 8000, 13000, 21000, 33000],
    meat: 4760000, wood: 4760000, coal: 976000, iron: 242000, timeSec: 468000, ratio: 1.62
  },
  {
    id: 'offense1', tier: 't11', group: 'T11 Unlock Path (Flame Tech)', reqWa: 'FC 1', maxLv: 8, isUnlockPath: true,
    names: { Infantry: 'Flame Strike', Lancer: 'Blazing Charge', Marksman: 'Crystal Vision' },
    bonus: 'Troop Lethality Boost',
    shardsTotal: 1174, steelTotal: 292000,
    meat: 23100000, wood: 23100000, coal: 4630000, iron: 1150000, timeSec: 2116800, ratio: 1.38
  },
  {
    id: 'defense1', tier: 't11', group: 'T11 Unlock Path (Flame Tech)', reqWa: 'FC 2', maxLv: 8, isUnlockPath: true,
    names: { Infantry: 'Flame Shield', Lancer: 'Blazing Armor', Marksman: 'Crystal Armor' },
    bonus: 'Troop Health Boost',
    shardsTotal: 1174, steelTotal: 292000,
    meat: 23100000, wood: 23100000, coal: 4630000, iron: 1150000, timeSec: 2116800, ratio: 1.38
  },
  {
    id: 'offense2', tier: 't11', group: 'T11 Unlock Path (Flame Tech)', reqWa: 'FC 3', maxLv: 12, isUnlockPath: true,
    names: { Infantry: 'Flame Tomahawk', Lancer: 'Blazing Lance', Marksman: 'Crystal Arrow' },
    bonus: 'Troop Attack Boost',
    shardsTotal: 2417, steelTotal: 659000,
    meat: 31060000, wood: 31060000, coal: 6200000, iron: 1554000, timeSec: 3052800, ratio: 1.24
  },
  {
    id: 'defense2', tier: 't11', group: 'T11 Unlock Path (Flame Tech)', reqWa: 'FC 3', maxLv: 12, isUnlockPath: true,
    names: { Infantry: 'Flame Protection', Lancer: 'Blazing Guardian', Marksman: 'Crystal Protection' },
    bonus: 'Troop Defense Boost',
    shardsTotal: 2417, steelTotal: 659000,
    meat: 31060000, wood: 31060000, coal: 6200000, iron: 1554000, timeSec: 3052800, ratio: 1.24
  },
  {
    id: 'legion', tier: 't11', group: 'T11 Unlock Path (Flame Tech)', reqWa: 'FC 4', maxLv: 12, isUnlockPath: true,
    names: { Infantry: 'Flame Legion', Lancer: 'Flame Legion', Marksman: 'Flame Legion' },
    bonus: 'Rally & Squad Capacity + Combat Stats',
    shardsTotal: 3745, steelTotal: 998000,
    meat: 50400000, wood: 50400000, coal: 9940000, iron: 2508000, timeSec: 4910400, ratio: 1.24
  },
  {
    id: 'helios', tier: 't11', group: 'T11 Unlock Path (Flame Tech)', reqWa: 'FC 5', maxLv: 1, isUnlockPath: true,
    names: { Infantry: 'Helios Infantry', Lancer: 'Helios Lancer', Marksman: 'Helios Marksman' },
    bonus: 'Unlocks T11 Helios Troops',
    shards: [2236], steel: [1000000],
    meat: 85000000, wood: 85000000, coal: 17000000, iron: 4200000, timeSec: 4708800, ratio: 1.0
  },
  {
    id: 'training', tier: 't11', group: 'Post-Helios Sub-Tech (T11 Efficiency)', reqWa: 'FC 5', maxLv: 10, isUnlockPath: false,
    names: { Infantry: 'Helios Infantry Training', Lancer: 'Helios Lancer Training', Marksman: 'Helios Marksman Training' },
    bonus: 'T11 Training Cost Reduction & Defense',
    shardsTotal: 5582, steelTotal: 1630000,
    meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 9853200, ratio: 1.35
  },
  {
    id: 'healing', tier: 't11', group: 'Post-Helios Sub-Tech (T11 Efficiency)', reqWa: 'FC 5', maxLv: 10, isUnlockPath: false,
    names: { Infantry: 'Helios Infantry Healing', Lancer: 'Helios Lancer Healing', Marksman: 'Helios Marksman Healing' },
    bonus: 'T11 Healing Cost Reduction & Attack',
    shardsTotal: 5582, steelTotal: 1630000,
    meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 9853200, ratio: 1.35
  },
  {
    id: 'firstaid', tier: 't11', group: 'Post-Helios Sub-Tech (T11 Efficiency)', reqWa: 'FC 5', maxLv: 10, isUnlockPath: false,
    names: { Infantry: 'Helios Infantry First Aid', Lancer: 'Helios Lancer First Aid', Marksman: 'Helios Marksman First Aid' },
    bonus: 'T11 Healing Speed & Health',
    shardsTotal: 2791, steelTotal: 806000,
    meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 4924800, ratio: 1.35
  },

  // ---- T12 EXALTED (S10+ / DAY 680) ----
  {
    id: 'ex_cap', tier: 't12', group: 'T12 Exalted Unlock Layer (5 Nodes)', reqWa: 'FC 8', maxLv: 5, isUnlockPath: true,
    names: { Infantry: 'Exalted Helm', Lancer: 'Exalted Warcrown', Marksman: 'Exalted Veil' },
    bonus: '+600 Troop Deployment Capacity / lv (+3,000)',
    rfc: [10, 15, 20, 25, 30], shards: [70, 105, 140, 175, 210], steel: [40000, 60000, 80000, 100000, 120000],
    meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 0, ratio: 1.0
  },
  {
    id: 'ex_atk', tier: 't12', group: 'T12 Exalted Unlock Layer (5 Nodes)', reqWa: 'FC 8', maxLv: 5, isUnlockPath: true,
    names: { Infantry: 'Exalted Shoulderguard', Lancer: 'Exalted Pauldron', Marksman: 'Exalted Mantle' },
    bonus: '+3% Troop Attack / lv (+15%)',
    rfc: [10, 13, 17, 21, 24], shards: [70, 91, 119, 147, 168], steel: [36000, 48000, 61000, 74000, 87000],
    meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 0, ratio: 1.0
  },
  {
    id: 'ex_def', tier: 't12', group: 'T12 Exalted Unlock Layer (5 Nodes)', reqWa: 'FC 9', maxLv: 5, isUnlockPath: true,
    names: { Infantry: 'Exalted Bastion', Lancer: 'Exalted Platemail', Marksman: 'Exalted War Garb' },
    bonus: '+3% Troop Defense / lv (+15%)',
    rfc: [10, 13, 17, 21, 24], shards: [70, 91, 119, 147, 168], steel: [36000, 48000, 61000, 74000, 87000],
    meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 0, ratio: 1.0
  },
  {
    id: 'ex_leth', tier: 't12', group: 'T12 Exalted Unlock Layer (5 Nodes)', reqWa: 'FC 9', maxLv: 5, isUnlockPath: true,
    names: { Infantry: 'Exalted Trek', Lancer: 'Exalted Warpath', Marksman: 'Exalted Cadence' },
    bonus: '+3% Troop Lethality / lv (+15%)',
    rfc: [10, 13, 17, 21, 24], shards: [70, 91, 119, 147, 168], steel: [36000, 48000, 61000, 74000, 87000],
    meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 0, ratio: 1.0
  },
  {
    id: 'ex_hp', tier: 't12', group: 'T12 Exalted Unlock Layer (5 Nodes)', reqWa: 'FC 10', maxLv: 5, isUnlockPath: true,
    names: { Infantry: 'Exalted Armament', Lancer: 'Exalted Pike', Marksman: 'Exalted Blunderbuss' },
    bonus: '+3% Troop Health / lv (+15%) • Unlocks T12 Troops',
    rfc: [10, 13, 17, 21, 24], shards: [70, 91, 119, 147, 168], steel: [36000, 48000, 61000, 74000, 87000],
    meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 0, ratio: 1.0
  },
  {
    id: 'molten1_atk', tier: 't12', group: 'Molten I & Exclusive T12 Skill', reqWa: 'FC 10', maxLv: 20, isUnlockPath: false,
    names: { Infantry: 'Molten Blades I', Lancer: 'Molten Lance I', Marksman: 'Molten Shot I' },
    bonus: '+1% Troop Attack / lv (+20%)',
    rfcTotal: 77, shardsTotal: 545, steelTotal: 510750,
    meat: 16860000, wood: 16860000, coal: 3390000, iron: 845000, timeSec: 1224000, ratio: 1.05
  },
  {
    id: 'molten1_leth', tier: 't12', group: 'Molten I & Exclusive T12 Skill', reqWa: 'FC 10', maxLv: 20, isUnlockPath: false,
    names: { Infantry: 'Molten Guard I', Lancer: 'Molten Tactics I', Marksman: 'Molten Sharpshooting I' },
    bonus: '+1% Troop Lethality / lv (+20%)',
    rfcTotal: 77, shardsTotal: 545, steelTotal: 510750,
    meat: 16860000, wood: 16860000, coal: 3390000, iron: 845000, timeSec: 1224000, ratio: 1.05
  },
  {
    id: 'molten1_hp', tier: 't12', group: 'Molten I & Exclusive T12 Skill', reqWa: 'FC 10', maxLv: 20, isUnlockPath: false,
    names: { Infantry: 'Molten Plating I', Lancer: 'Molten Helmets I', Marksman: 'Molten Scales I' },
    bonus: '+1% Troop Health / lv (+20%)',
    rfcTotal: 77, shardsTotal: 545, steelTotal: 510750,
    meat: 16860000, wood: 16860000, coal: 3390000, iron: 845000, timeSec: 1224000, ratio: 1.05
  },
  {
    id: 'molten1_def', tier: 't12', group: 'Molten I & Exclusive T12 Skill', reqWa: 'FC 10', maxLv: 20, isUnlockPath: false,
    names: { Infantry: 'Molten Shields I', Lancer: 'Molten Vambrace I', Marksman: 'Molten Grips I' },
    bonus: '+1% Troop Defense / lv (+20%)',
    rfcTotal: 77, shardsTotal: 545, steelTotal: 510750,
    meat: 16860000, wood: 16860000, coal: 3390000, iron: 845000, timeSec: 1224000, ratio: 1.05
  },
  {
    id: 'ex_skill', tier: 't12', group: 'Molten I & Exclusive T12 Skill', reqWa: 'FC 10', maxLv: 3, isUnlockPath: false,
    names: { Infantry: 'Indomitable Wall', Lancer: 'Meridian Phalanx', Marksman: 'Starfire' },
    bonus: 'Exclusive T12 Combat Skill (Req Molten I Lv.5/10/15)',
    rfc: [50, 50, 50], shards: [325, 325, 325], steel: [200000, 200000, 200000],
    meat: 45000000, wood: 45000000, coal: 9000000, iron: 2250000, timeSec: 2592000, ratio: 1.0
  },
  {
    id: 'molten2_atk', tier: 't12', group: 'Molten II & Solar Supremacy', reqWa: 'FC 10', maxLv: 50, isUnlockPath: false,
    names: { Infantry: 'Molten Blades II', Lancer: 'Molten Lance II', Marksman: 'Molten Shot II' },
    bonus: '+1% Troop Attack / lv (+50%)',
    rfcTotal: 360, shardsTotal: 5610, steelTotal: 1350000,
    meat: 37400000, wood: 37400000, coal: 7480000, iron: 1870000, timeSec: 5616000, ratio: 1.03
  },
  {
    id: 'molten2_leth', tier: 't12', group: 'Molten II & Solar Supremacy', reqWa: 'FC 10', maxLv: 50, isUnlockPath: false,
    names: { Infantry: 'Molten Guard II', Lancer: 'Molten Tactics II', Marksman: 'Molten Sharpshooting II' },
    bonus: '+1% Troop Lethality / lv (+50%)',
    rfcTotal: 360, shardsTotal: 5610, steelTotal: 1350000,
    meat: 37400000, wood: 37400000, coal: 7480000, iron: 1870000, timeSec: 5616000, ratio: 1.03
  },
  {
    id: 'molten2_hp', tier: 't12', group: 'Molten II & Solar Supremacy', reqWa: 'FC 10', maxLv: 50, isUnlockPath: false,
    names: { Infantry: 'Molten Plating II', Lancer: 'Molten Helmets II', Marksman: 'Molten Scales II' },
    bonus: '+1% Troop Health / lv (+50%)',
    rfcTotal: 360, shardsTotal: 5610, steelTotal: 1350000,
    meat: 37400000, wood: 37400000, coal: 7480000, iron: 1870000, timeSec: 5616000, ratio: 1.03
  },
  {
    id: 'molten2_def', tier: 't12', group: 'Molten II & Solar Supremacy', reqWa: 'FC 10', maxLv: 50, isUnlockPath: false,
    names: { Infantry: 'Molten Shields II', Lancer: 'Molten Vambrace II', Marksman: 'Molten Grips II' },
    bonus: '+1% Troop Defense / lv (+50%)',
    rfcTotal: 360, shardsTotal: 5610, steelTotal: 1350000,
    meat: 37400000, wood: 37400000, coal: 7480000, iron: 1870000, timeSec: 5616000, ratio: 1.03
  },
  {
    id: 'solar_supremacy', tier: 't12', group: 'Molten II & Solar Supremacy', reqWa: 'FC 10', maxLv: 15, isUnlockPath: false,
    names: { Infantry: 'Solar Supremacy', Lancer: 'Solar Supremacy', Marksman: 'Solar Supremacy' },
    bonus: '+200 Troop Deployment Capacity / lv (+3,000)',
    rfcTotal: 123, shardsTotal: 1929, steelTotal: 750000,
    meat: 12070000, wood: 12070000, coal: 2410000, iron: 603000, timeSec: 3888000, ratio: 1.07
  },
  {
    id: 'molten3_atk', tier: 't12', group: 'Molten III (Endgame Ceiling)', reqWa: 'FC 10', maxLv: 50, isUnlockPath: false,
    names: { Infantry: 'Molten Blades III', Lancer: 'Molten Lance III', Marksman: 'Molten Shot III' },
    bonus: '+1% Troop Attack / lv (+50%)',
    rfcTotal: 359, shardsTotal: 9335, steelTotal: 1839688,
    meat: 74000000, wood: 74000000, coal: 13240000, iron: 3732000, timeSec: 10525680, ratio: 1.03
  },
  {
    id: 'molten3_leth', tier: 't12', group: 'Molten III (Endgame Ceiling)', reqWa: 'FC 10', maxLv: 50, isUnlockPath: false,
    names: { Infantry: 'Molten Guard III', Lancer: 'Molten Tactics III', Marksman: 'Molten Sharpshooting III' },
    bonus: '+1% Troop Lethality / lv (+50%)',
    rfcTotal: 359, shardsTotal: 9335, steelTotal: 1839688,
    meat: 74000000, wood: 74000000, coal: 13240000, iron: 3732000, timeSec: 10525680, ratio: 1.03
  },
  {
    id: 'molten3_hp', tier: 't12', group: 'Molten III (Endgame Ceiling)', reqWa: 'FC 10', maxLv: 50, isUnlockPath: false,
    names: { Infantry: 'Molten Plating III', Lancer: 'Molten Helmets III', Marksman: 'Molten Scales III' },
    bonus: '+1% Troop Health / lv (+50%)',
    rfcTotal: 359, shardsTotal: 9335, steelTotal: 1839687,
    meat: 74000000, wood: 74000000, coal: 13240000, iron: 3732000, timeSec: 10525680, ratio: 1.03
  },
  {
    id: 'molten3_def', tier: 't12', group: 'Molten III (Endgame Ceiling)', reqWa: 'FC 10', maxLv: 50, isUnlockPath: false,
    names: { Infantry: 'Molten Shields III', Lancer: 'Molten Vambrace III', Marksman: 'Molten Grips III' },
    bonus: '+1% Troop Defense / lv (+50%)',
    rfcTotal: 358, shardsTotal: 9335, steelTotal: 1839687,
    meat: 74000000, wood: 74000000, coal: 13240000, iron: 3732000, timeSec: 10525680, ratio: 1.03
  },
  {
    id: 'ex_training', tier: 't12', group: 'Exalted T12 Sub-Tech (Efficiency)', reqWa: 'FC 10', maxLv: 10, isUnlockPath: false,
    names: { Infantry: 'Exalted Infantry Training', Lancer: 'Exalted Lancer Training', Marksman: 'Exalted Marksman Training' },
    bonus: 'T12 Training Cost Reduction (-25% max)',
    rfc: [2,2,2,2,3,3,3,3,3,4], shards: [16,17,17,18,19,20,21,22,24,26], steel: [15000,15750,16500,17250,18000,18750,19500,21000,22500,24000],
    meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 451800, ratio: 1.05
  },
  {
    id: 'ex_healing', tier: 't12', group: 'Exalted T12 Sub-Tech (Efficiency)', reqWa: 'FC 10', maxLv: 10, isUnlockPath: false,
    names: { Infantry: 'Exalted Infantry Healing', Lancer: 'Exalted Lancer Healing', Marksman: 'Exalted Marksman Healing' },
    bonus: 'T12 Healing Cost Reduction (-25% max)',
    rfc: [2,2,2,2,3,3,3,3,3,4], shards: [16,17,17,18,19,20,21,22,24,26], steel: [15000,15750,16500,17250,18000,18750,19500,21000,22500,24000],
    meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 451800, ratio: 1.05
  },
  {
    id: 'ex_firstaid', tier: 't12', group: 'Exalted T12 Sub-Tech (Efficiency)', reqWa: 'FC 10', maxLv: 10, isUnlockPath: false,
    names: { Infantry: 'Exalted Infantry First Aid', Lancer: 'Exalted Lancer First Aid', Marksman: 'Exalted Marksman First Aid' },
    bonus: 'T12 Healing Speed Boost (+25% max)',
    rfc: [2,2,2,2,3,3,3,3,3,4], shards: [16,17,17,18,19,20,21,22,24,26], steel: [15000,15750,16500,17250,18000,18750,19500,21000,22500,24000],
    meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 451800, ratio: 1.05
  }
].map(n => {
  const rfcArr = n.rfc || buildScaledLevelArray(n.maxLv, n.rfcTotal || 0, n.ratio);
  const shardsArr = n.shards || buildScaledLevelArray(n.maxLv, n.shardsTotal || 0, n.ratio);
  const steelArr = n.steel || buildScaledLevelArray(n.maxLv, n.steelTotal || 0, n.ratio);
  const meatArr = buildScaledLevelArray(n.maxLv, n.meat, n.ratio);
  const woodArr = buildScaledLevelArray(n.maxLv, n.wood, n.ratio);
  const coalArr = buildScaledLevelArray(n.maxLv, n.coal, n.ratio);
  const ironArr = buildScaledLevelArray(n.maxLv, n.iron, n.ratio);
  const timeArr = buildScaledLevelArray(n.maxLv, n.timeSec, n.ratio);

  const cum = [{ rfc: 0, shards: 0, steel: 0, meat: 0, wood: 0, coal: 0, iron: 0, timeSec: 0 }];
  for (let i = 0; i < n.maxLv; i++) {
    const p = cum[i];
    cum.push({
      rfc: p.rfc + rfcArr[i],
      shards: p.shards + shardsArr[i],
      steel: p.steel + steelArr[i],
      meat: p.meat + meatArr[i],
      wood: p.wood + woodArr[i],
      coal: p.coal + coalArr[i],
      iron: p.iron + ironArr[i],
      timeSec: p.timeSec + timeArr[i]
    });
  }
  return Object.freeze({ ...n, cum: Object.freeze(cum) });
}));

// 68 Locked Heroes: [gen, genOrder, name, type]
const RAW_HEROES = Object.freeze([
  ["Rare",1,"Cloris","Marksman"],["Rare",1,"Charlie","Lancer"],["Rare",1,"Smith","Infantry"],["Rare",1,"Eugene","Infantry"],
  ["Epic",2,"Gina","Marksman"],["Epic",2,"Bahiti","Marksman"],["Epic",2,"Jasser","Marksman"],["Epic",2,"Seo-yoon","Marksman"],
  ["Epic",2,"Jessie","Lancer"],["Epic",2,"Patrick","Lancer"],["Epic",2,"Lumak Bokan","Lancer"],["Epic",2,"Ling Xue","Lancer"],["Epic",2,"Sergey","Infantry"],
  ["VIP",3,"Natalia","Infantry"],["VIP",3,"Jeronimo","Infantry"],
  ["S1",4,"Zinman","Marksman"],["S1",4,"Molly","Lancer"],
  ["S2",5,"Alonso","Marksman"],["S2",5,"Philly","Lancer"],["S2",5,"Flint","Infantry"],
  ["S3",6,"Greg","Marksman"],["S3",6,"Mia","Lancer"],["S3",6,"Logan","Infantry"],
  ["S4",7,"Lynn","Marksman"],["S4",7,"Reina","Lancer"],["S4",7,"Ahmose","Infantry"],
  ["S5",8,"Gwen","Marksman"],["S5",8,"Norah","Lancer"],["S5",8,"Hector","Infantry"],
  ["S6",9,"Wayne","Marksman"],["S6",9,"Renee","Lancer"],["S6",9,"Wu Ming","Infantry"],
  ["S7",10,"Bradley","Marksman"],["S7",10,"Gordon","Lancer"],["S7",10,"Edith","Infantry"],
  ["S8",11,"Hendrik","Marksman"],["S8",11,"Sonya","Lancer"],["S8",11,"Gatot","Infantry"],
  ["S9",12,"Xura","Marksman"],["S9",12,"Fred","Lancer"],["S9",12,"Magnus","Infantry"],
  ["S10",13,"Blanchette","Marksman"],["S10",13,"Freya","Lancer"],["S10",13,"Gregory","Infantry"],
  ["S11",14,"Rufus","Marksman"],["S11",14,"Lloyd","Lancer"],["S11",14,"Eleonora","Infantry"],
  ["S12",15,"Ligeia","Marksman"],["S12",15,"Karol","Lancer"],["S12",15,"Hervor","Infantry"],
  ["S13",16,"Vulcanus","Marksman"],["S13",16,"Flora","Lancer"],["S13",16,"Gisela","Infantry"],
  ["S14",17,"Cara","Marksman"],["S14",17,"Dominic","Lancer"],["S14",17,"Elif","Infantry"],
  ["S15",18,"Viveca","Marksman"],["S15",18,"Estrella","Lancer"],["S15",18,"Hank","Infantry"],
  ["S16",19,"Aisling","Marksman"],["S16",19,"Ursar","Lancer"],["S16",19,"Seigel","Infantry"],
  ["S17",20,"Eleanor","Marksman"],["S17",20,"Bertha","Lancer"],["S17",20,"Aiden","Infantry"],
  ["S18",21,"Aisha","Marksman"],["S18",21,"Nikola","Lancer"],["S18",21,"Jordan","Infantry"]
]);

const HEROES = Object.freeze(RAW_HEROES.map(([gen, genOrder, name, type]) => {
  const rarity = gen === 'Rare' ? 'Rare' : (gen === 'Epic' ? 'Epic' : 'Mythic');
  const seasonNum = gen.startsWith('S') ? parseInt(gen.slice(1), 10) : 0;
  const skillSlots = rarity === 'Rare' ? 2 : 3;
  const hasWidget = rarity === 'Mythic';
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  return Object.freeze({ id, gen, genOrder, seasonNum, name, type, rarity, skillSlots, hasWidget });
}));
const HERO_MAP = Object.freeze(Object.fromEntries(HEROES.map(h => [h.id, h])));

// Chronological Game Unlock Registry (controls Section dropdown order & Season gating)
const SECTIONS = Object.freeze([
  { id: 'roster', label: 'Hero Roster', minSeason: 1 },
  { id: 'upgrades', label: 'Hero Upgrades', minSeason: 1 },
  { id: 'gear', label: 'Hero Gear', minSeason: 1 },
  { id: 'chief-gear', label: 'Chief Gear', minSeason: 1 },
  { id: 'chief-charms', label: 'Chief Charms', minSeason: 1 },
  { id: 'pets', label: 'Pets', minSeason: 2 },
  { id: 'fc-buildings', label: 'Fire Crystal Buildings', minSeason: 2 },
  { id: 'experts', label: 'Experts', minSeason: 3 },
  { id: 'war-academy', label: 'War Academy Tech', minSeason: 4 },
  { id: 'inventory', label: 'Inventory', minSeason: 1 }
]);
