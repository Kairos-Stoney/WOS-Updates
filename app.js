'use strict';

/* =========================================================================
   2. GITHUB PORTRAIT & ICON LOADER (Kairos-Stoney/WOS-Images)
   ========================================================================= */
const GITHUB_OWNER = 'Kairos-Stoney';
const GITHUB_REPO = 'WOS-Images';
const PORTRAIT_CACHE_KEY = 'wos_heroes_portraits_v20';
let portraitMap = {};
let portraitCandidates = {};
let heroAssetIconMap = {};
let heroAssetIconCandidates = {};
let petPortraitMap = {};
let petPortraitCandidates = {};
let petSkillIconMap = {};
let petSkillIconCandidates = {};
let expertPortraitMap = {};
let expertPortraitCandidates = {};
let expertSkillIconMap = {};
let expertSkillIconCandidates = {};
let fcBuildingIconMap = {};
let fcBuildingIconCandidates = {};
let fcMaterialIconMap = {};
let fcMaterialIconCandidates = {};
let heroGearIconMap = {};
let heroGearIconCandidates = {};
let chiefGearIconMap = {};
let chiefGearIconCandidates = {};
let chiefCharmIconMap = {};
let chiefCharmIconCandidates = {};
let charmMaterialIconMap = {};
let charmMaterialIconCandidates = {};
let gearMaterialIconMap = {};
let gearMaterialIconCandidates = {};
let itemIconMap = {};
let itemIconCandidates = {};
let waIconMap = {};
let waIconCandidates = {};

function normalizeHeroKey(str) {
  return String(str || '')
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function setPortraitStatus(text) {
  const el = document.getElementById('portrait-status-badge');
  if (el) el.textContent = text;
}

window.handlePortraitError = function(img) {
  try {
    const heroId = img.dataset.heroId;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = portraitCandidates[heroId] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

window.handleHeroAssetIconError = function(img) {
  try {
    const key = img.dataset.heroAssetKey;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = heroAssetIconCandidates[key] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      const wrap = img.closest('.hero-asset-icon-wrap');
      if (wrap) wrap.style.display = 'none';
      else img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

window.handlePetPortraitError = function(img) {
  try {
    const petId = img.dataset.petId;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = petPortraitCandidates[petId] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

window.handlePetSkillIconError = function(img) {
  try {
    const petId = img.dataset.petSkillId;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = petSkillIconCandidates[petId] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      const wrap = img.closest('.pet-skill-icon-wrap');
      if (wrap) wrap.style.display = 'none';
      else img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

window.handleExpertPortraitError = function(img) {
  try {
    const expId = img.dataset.expId;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = expertPortraitCandidates[expId] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

window.handleExpertSkillIconError = function(img) {
  try {
    const expSkillKey = img.dataset.expSkillKey;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = expertSkillIconCandidates[expSkillKey] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      const wrap = img.closest('.exp-icon-wrap');
      if (wrap) wrap.style.display = 'none';
      else img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

window.handleFcBuildingIconError = function(img) {
  try {
    const fcKey = img.dataset.fcKey;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = fcBuildingIconCandidates[fcKey] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      const wrap = img.closest('.fc-icon-wrap');
      if (wrap) wrap.style.display = 'none';
      else img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

window.handleHeroGearIconError = function(img) {
  try {
    const hgKey = img.dataset.hgKey;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = heroGearIconCandidates[hgKey] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      const wrap = img.closest('.hg-icon-wrap');
      if (wrap) wrap.style.display = 'none';
      else img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

window.handleChiefGearIconError = function(img) {
  try {
    const cgKey = img.dataset.cgKey;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = chiefGearIconCandidates[cgKey] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      const wrap = img.closest('.cg-icon-wrap');
      if (wrap) wrap.style.display = 'none';
      else img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

window.handleChiefCharmIconError = function(img) {
  try {
    const ccKey = img.dataset.ccKey;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = chiefCharmIconCandidates[ccKey] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      const wrap = img.closest('.cc-icon-wrap');
      if (wrap) wrap.style.display = 'none';
      else img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

window.handleCharmMaterialIconError = function(img) {
  try {
    const cmKey = img.dataset.cmKey;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = charmMaterialIconCandidates[cmKey] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      const wrap = img.closest('.cm-icon-wrap');
      if (wrap) wrap.style.display = 'none';
      else img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

window.handleGearMaterialIconError = function(img) {
  try {
    const gmKey = img.dataset.gmKey;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = gearMaterialIconCandidates[gmKey] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      const wrap = img.closest('.gm-icon-wrap');
      if (wrap) wrap.style.display = 'none';
      else img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

window.handleItemIconError = function(img) {
  try {
    const itemKey = img.dataset.itemKey;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = itemIconCandidates[itemKey] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      const wrap = img.closest('.item-icon-wrap');
      if (wrap) wrap.style.display = 'none';
      else img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

window.handleFcMaterialIconError = function(img) {
  try {
    const fcmKey = img.dataset.fcmKey;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = fcMaterialIconCandidates[fcmKey] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      const wrap = img.closest('.fcm-icon-wrap');
      if (wrap) wrap.style.display = 'none';
      else img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

window.handleWaIconError = function(img) {
  try {
    const waKey = img.dataset.waKey;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = waIconCandidates[waKey] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      const wrap = img.closest('.wa-icon-wrap');
      if (wrap) wrap.style.display = 'none';
      else img.style.display = 'none';
    }
  } catch (e) {
    img.onerror = null;
    img.style.display = 'none';
  }
};

function buildHeroNormLookup() {
  const normToId = {};
  for (const h of HEROES) {
    normToId[normalizeHeroKey(h.name)] = h.id;
  }
  normToId.ahmos = 'ahmose';
  normToId.rene = 'renee';
  normToId.siegel = 'seigel';
  normToId.seoyoon = 'seo_yoon';
  normToId.lumakbokan = 'lumak_bokan';
  normToId.lingxue = 'ling_xue';
  normToId.wuming = 'wu_ming';
  return normToId;
}

function buildHeroAssetLookup() {
  const byHero = {};
  const detailsMap = (typeof HERO_DETAILS !== 'undefined' && HERO_DETAILS) || {};
  for (const h of HEROES) {
    const hd = detailsMap[h.id];
    const exact = {};
    const list = [];
    const add = (rawName, key, aliases = []) => {
      const n = normalizeHeroKey(rawName);
      if (n && !exact[n]) {
        exact[n] = key;
        list.push({ norm: n, key });
      }
      for (const al of aliases) {
        if (al && !exact[al]) exact[al] = key;
      }
    };
    if (hd) {
      if (hd.talent && hd.talent.name) {
        add(hd.talent.name, `${h.id}:talent`, ['talent', 'passive', 'viptalent']);
      }
      if (Array.isArray(hd.expl)) {
        hd.expl.forEach((sk, idx) => {
          if (sk && sk.name) add(sk.name, `${h.id}:expl:${idx}`, [`expl${idx + 1}`, `exploration${idx + 1}`]);
        });
      }
      if (Array.isArray(hd.expd)) {
        hd.expd.forEach((sk, idx) => {
          if (sk && sk.name) add(sk.name, `${h.id}:expd:${idx}`, [`expd${idx + 1}`, `expedition${idx + 1}`]);
        });
      }
      if (hd.widget) {
        if (hd.widget.name) add(hd.widget.name, `${h.id}:widget`, ['widget', 'weapon', 'exclusivegear', 'heroweapon']);
        if (hd.widget.explSkill && hd.widget.explSkill.name) {
          add(hd.widget.explSkill.name, `${h.id}:widget:expl`, ['widgetexpl', 'exclusiveskill1']);
        }
        if (hd.widget.expdSkill && hd.widget.expdSkill.name) {
          add(hd.widget.expdSkill.name, `${h.id}:widget:expd`, ['widgetexpd', 'exclusiveskill2']);
        }
      }
    } else {
      exact.talent = `${h.id}:talent`;
      exact.widget = `${h.id}:widget`;
      exact.weapon = `${h.id}:widget`;
    }
    list.sort((a, b) => b.norm.length - a.norm.length);
    byHero[h.id] = { exact, list, nameNorm: normalizeHeroKey(h.name) };
  }
  return byHero;
}

function buildPetNormLookup() {
  const normToId = {};
  for (const p of PETS) {
    normToId[normalizeHeroKey(p.name)] = p.id;
  }
  // Common shorthand / alternate spelling aliases
  normToId.hyena = 'cave_hyena';
  normToId.wolf = 'arctic_wolf';
  normToId.ox = 'musk_ox';
  normToId.tapir = 'giant_tapir';
  normToId.roc = 'titan_roc';
  normToId.elk = 'giant_elk';
  normToId.leopard = 'snow_leopard';
  normToId.lion = 'cave_lion';
  normToId.ape = 'snow_ape';
  normToId.rhino = 'iron_rhino';
  normToId.sabertooth = 'saber_tooth';
  normToId.sabretooth = 'saber_tooth';
  normToId.sabretoothtiger = 'saber_tooth';
  normToId.tiger = 'saber_tooth';
  normToId.woollymammoth = 'mammoth';
  normToId.gorilla = 'frost_gorilla';
  normToId.chameleon = 'frostscale_chameleon';
  normToId.frostscale = 'frostscale_chameleon';
  return normToId;
}

function buildPetSkillLookup() {
  const exact = {};
  const list = [];
  for (const p of PETS) {
    const sNorm = normalizeHeroKey(p.skill);
    if (sNorm) {
      exact[sNorm] = p.id;
      list.push({ norm: sNorm, id: p.id });
    }
    const nNorm = normalizeHeroKey(p.name);
    if (nNorm && !exact[nNorm]) {
      exact[nNorm] = p.id;
      list.push({ norm: nNorm, id: p.id });
    }
  }
  // Helpful aliases for apostrophe/shorthand skill filenames
  exact.buildersaide = 'cave_hyena';
  exact.builderaide = 'cave_hyena';
  exact.arcticembrace = 'arctic_wolf';
  exact.burdenbearer = 'musk_ox';
  exact.naturalintuition = 'giant_tapir';
  exact.razorbeak = 'titan_roc';
  exact.mysticalfinding = 'giant_elk';
  exact.lightningraid = 'snow_leopard';
  exact.feralanthem = 'cave_lion';
  exact.tumblingpower = 'snow_ape';
  exact.rallyingbeasts = 'iron_rhino';
  exact.apexassault = 'saber_tooth';
  exact.hardenedskin = 'mammoth';
  exact.earthboundvigor = 'frost_gorilla';
  exact.fogbreath = 'frostscale_chameleon';
  list.sort((a, b) => b.norm.length - a.norm.length);
  return { exact, list };
}

function buildExpertNormLookup() {
  const normToId = {};
  for (const e of EXPERTS) {
    normToId[normalizeHeroKey(e.name)] = e.id;
  }
  return normToId;
}

function buildExpertSkillLookup() {
  const byExpert = {};
  const globalExact = {};
  for (const e of EXPERTS) {
    const exact = {};
    const list = [];
    if (e.talent && e.talent.name) {
      const tNorm = normalizeHeroKey(e.talent.name);
      const tKey = `${e.id}:talent`;
      exact[tNorm] = tKey;
      exact.talent = tKey;
      exact.passive = tKey;
      if (!globalExact[tNorm]) globalExact[tNorm] = tKey;
      list.push({ norm: tNorm, key: tKey });
    }
    e.skills.forEach((sk, idx) => {
      const sNorm = normalizeHeroKey(sk.name);
      const sKey = `${e.id}:skill:${idx}`;
      exact[sNorm] = sKey;
      exact[`skill${idx + 1}`] = sKey;
      exact[`s${idx + 1}`] = sKey;
      exact[`${idx + 1}`] = sKey;
      if (!globalExact[sNorm]) globalExact[sNorm] = sKey;
      list.push({ norm: sNorm, key: sKey });
    });
    list.sort((a, b) => b.norm.length - a.norm.length);
    byExpert[e.id] = { exact, list, nameNorm: normalizeHeroKey(e.name) };
  }
  return { byExpert, globalExact };
}

function buildFcBuildingLookup() {
  const normToId = {};
  for (const b of FC_BUILDINGS) {
    normToId[normalizeHeroKey(b.name)] = b.id;
    normToId[normalizeHeroKey(b.id)] = b.id;
  }
  normToId.command = 'command_center';
  normToId.commandcenter = 'command_center';
  normToId.hospital = 'infirmary';
  normToId.infantry = 'infantry_camp';
  normToId.infantrycamp = 'infantry_camp';
  normToId.lancer = 'lancer_camp';
  normToId.lancercamp = 'lancer_camp';
  normToId.marksman = 'marksman_camp';
  normToId.marksmancamp = 'marksman_camp';
  normToId.waracademy = 'war_academy';
  return normToId;
}

const HERO_GEAR_PREFIX = Object.freeze({
  Infantry: 'Guardian',
  Lancer: 'Saboteur',
  Marksman: 'Sniper'
});

function getHeroGearPieceName(troop, slot) {
  const prefix = HERO_GEAR_PREFIX[troop];
  return prefix ? `${prefix} ${slot.name}` : slot.name;
}

function buildHeroGearSlotLookup() {
  return {
    goggles: 'goggles',
    goggle: 'goggles',
    visor: 'goggles',
    glasses: 'goggles',
    helmet: 'goggles',
    helm: 'goggles',
    gauntlets: 'gauntlets',
    gauntlet: 'gauntlets',
    gloves: 'gauntlets',
    glove: 'gauntlets',
    bracers: 'gauntlets',
    bracer: 'gauntlets',
    belt: 'belt',
    sash: 'belt',
    waist: 'belt',
    girdle: 'belt',
    buckle: 'belt',
    boots: 'boots',
    boot: 'boots',
    greaves: 'boots',
    greave: 'boots',
    shoes: 'boots',
    shoe: 'boots'
  };
}

function buildChiefGearLookup() {
  return {
    cap: 'cap',
    hat: 'cap',
    helmet: 'cap',
    watch: 'watch',
    clock: 'watch',
    pocketwatch: 'watch',
    coat: 'coat',
    jacket: 'coat',
    armor: 'coat',
    pants: 'pants',
    trousers: 'pants',
    leggings: 'pants',
    ring: 'belt',
    belt: 'belt',
    band: 'belt',
    staff: 'weapon',
    weapon: 'weapon',
    cane: 'weapon',
    scepter: 'weapon',
    cudgel: 'weapon'
  };
}

function detectTroopFromPath(cleanPath) {
  const withoutExt = String(cleanPath || '').replace(/\.[^.]+$/, '').toLowerCase();
  const tokens = withoutExt.split(/[^a-z0-9]+/).filter(Boolean);
  for (const tk of tokens) {
    if (tk === 'infantry' || tk === 'inf') return 'Infantry';
    if (tk === 'lancer' || tk === 'lancers' || tk === 'lan') return 'Lancer';
    if (tk === 'marksman' || tk === 'marksmen' || tk === 'mrk' || tk === 'mark') return 'Marksman';
  }
  return null;
}

function stripWaDecorators(filename) {
  const withoutExt = String(filename || '').replace(/\.[^.]+$/, '').toLowerCase();
  const tokens = withoutExt.split(/[^a-z0-9]+/).filter(Boolean);
  const drop = new Set([
    'infantry', 'inf', 'lancer', 'lancers', 'lan', 'marksman', 'marksmen', 'mrk', 'mark',
    't11', 't12', 'wa', 'waracademy', 'research', 'tech', 'icon', 'img', 'image', 'upgrade'
  ]);
  return tokens.filter(t => !drop.has(t)).join('');
}

function buildWaNodeLookup() {
  // Maps normalized name -> array of { branch, nodeId }
  const exactMap = {};
  const strippedMap = {};
  const addEntry = (map, key, val) => {
    if (!key) return;
    if (!map[key]) map[key] = [];
    if (!map[key].some(x => x.branch === val.branch && x.nodeId === val.nodeId)) {
      map[key].push(val);
    }
  };

  for (const node of WA_NODE_TEMPLATES) {
    for (const br of WA_BRANCHES) {
      const name = node.names && node.names[br];
      if (!name) continue;
      const entry = { branch: br, nodeId: node.id };
      const normName = normalizeHeroKey(name);
      const normNoTroop = stripWaDecorators(name);
      addEntry(exactMap, normName, entry);
      addEntry(exactMap, normalizeHeroKey(`${name} ${br}`), entry);
      addEntry(exactMap, normalizeHeroKey(`${br} ${name}`), entry);
      addEntry(strippedMap, normNoTroop, entry);
      // Helpful aliases for Helios sub-techs (e.g., "Training", "Healing", "First Aid", "Helios")
      if (node.id === 'helios') addEntry(strippedMap, 'helios', entry);
      if (node.id === 'training') addEntry(strippedMap, 'training', entry);
      if (node.id === 'healing') addEntry(strippedMap, 'healing', entry);
      if (node.id === 'firstaid') addEntry(strippedMap, 'firstaid', entry);
    }
  }
  return { exactMap, strippedMap };
}

function matchBackpackItemKey(filename, norm) {
  const lower = String(filename || '').replace(/\.[^.]+$/, '').toLowerCase();

  // 1. Chests first (so chest filenames don't collide with raw materials)
  if (/warchant/i.test(norm)) return 'warChantChest';
  if (/petadv|petmaterial|petchest|petadvancement/i.test(norm)) return 'petAdvChest';
  if (/chiefgear.*chest|gearmaterial.*chest/i.test(norm)) return 'cgMatChest';
  if (/widget.*chest|chest.*widget|exclusivegear.*chest/i.test(norm)) {
    const sm = /(?:^|[^a-z0-9])(?:s|gen|season)[\s_-]*([1-9]|1[0-8])(?:$|[^0-9])/i.exec(lower);
    if (sm) return 'widgetChestS' + Number(sm[1]);
    return 'widgetChest';
  }

  // 2. Fire Crystals & War Academy Shards
  if (/refined.*fire|refined.*crystal|\brfc\b/i.test(lower)) return 'rfc';
  if (/fire.*crystal.*shard|fc.*shard/i.test(lower)) return 'fcShards';
  if (/fire.*crystal|\bfc\b/i.test(lower) && !/shard|refined/i.test(lower)) return 'fc';

  // 3. Hero XP (general single photo -> header only)
  if (/hero.*xp|hero.*exp|\bheroxp\b|^xp$|^exp$|xpbottle|expbottle/i.test(norm)) return 'heroXp';

  // 4. Hero Gear Upgrade Materials
  if (/essencestone|essence/i.test(norm)) return 'essenceStone';
  if (/mithril/i.test(norm)) return 'mithril';
  if (/(?:100.*xp|xp.*100|comp.*100|100.*comp)/i.test(norm) && /gear|enhanc|comp/i.test(norm)) return 'comp100';
  if (/(?:10.*xp|xp.*10|comp.*10|10.*comp)/i.test(norm) && /gear|enhanc|comp/i.test(norm)) return 'comp10';
  if (/enhanc.*xp|gear.*xp|gear.*exp|enhanc.*comp/i.test(norm)) return 'gearXp';

  // 5. Unequipped Hero Gear by rarity (or general)
  if (/herogear|sparegear|equipment/i.test(norm) || (/gear/i.test(norm) && !/chief/i.test(norm))) {
    if (/grey|gray|common/i.test(norm)) return 'gearGrey';
    if (/green|uncommon/i.test(norm)) return 'gearGreen';
    if (/blue|rare/i.test(norm)) return 'gearBlue';
    if (/purple|epic/i.test(norm)) return 'gearPurple';
    if (/gold|orange|mythic/i.test(norm)) return 'gearGold';
    return 'heroGear';
  }

  // 6. General Hero Shards
  if (/shard/i.test(norm) && !/crystal|fc/i.test(norm)) {
    if (/rare|blue/i.test(norm)) return 'shardRare';
    if (/epic|purple/i.test(norm)) return 'shardEpic';
    if (/mythic|gold|orange/i.test(norm)) return 'shardMythic';
    return 'genShard';
  }

  // 7. Pet Materials (before generic manual checks so Taming Manual matches here)
  if (/taming|petmanual/i.test(norm)) return 'tamingManual';
  if (/petfood|food/i.test(norm)) return 'petFood';
  if (/energizing|potion/i.test(norm)) return 'energizingPotion';
  if (/strengthening|serum/i.test(norm)) return 'strengtheningSerum';

  // 8. Hero Skill Manuals (Exploration / Expedition)
  if (/explor/i.test(norm) && /manual|book|skill/i.test(norm)) {
    if (/rare|blue/i.test(norm)) return 'explRare';
    if (/epic|purple/i.test(norm)) return 'explEpic';
    if (/mythic|gold|orange/i.test(norm)) return 'explMythic';
    return 'explManual';
  }
  if (/exped/i.test(norm) && /manual|book|skill/i.test(norm)) {
    if (/rare|blue/i.test(norm)) return 'expdRare';
    if (/epic|purple/i.test(norm)) return 'expdEpic';
    if (/mythic|gold|orange/i.test(norm)) return 'expdMythic';
    return 'expdManual';
  }
  if (/skillmanual|heromanual|manual/i.test(norm) && !/taming/i.test(norm)) return 'skillManual';

  // 9. Chief Gear Materials
  if (/alloy|hardened/i.test(norm)) return 'alloy';
  if (/solution|polish/i.test(norm)) return 'solution';
  if (/designplan|plans|plan/i.test(norm) && !/charm/i.test(norm)) return 'plans';
  if (/amber|lunar/i.test(norm)) return 'amber';

  // 10. Chief Charm Materials
  if (/charmguide|guide/i.test(norm)) return 'charmGuides';
  if (/charmdesign|design/i.test(norm)) return 'charmDesigns';
  if (/charmsecret|secret/i.test(norm)) return 'charmSecrets';

  // 11. Dawn Academy Expert Materials
  if (/compass/i.test(norm)) return 'compass';
  if (/fieryheart|heart/i.test(norm)) return 'fieryHeart';
  if (/sailofconquest|conquest|sail/i.test(norm)) return 'sailOfConquest';
  if (/commonsigil|expertsigil|sigil/i.test(norm)) return 'commonSigil';
  if (/bookofknowledge|knowledge/i.test(norm)) return 'bookOfKnowledge';

  // 12. War Academy Steel
  if (/steel/i.test(norm)) return 'steel';

  return null;
}

function mapPathsToPortraits(paths, baseUrl) {
  const heroLookup = buildHeroNormLookup();
  const petLookup = buildPetNormLookup();
  const { exact: petSkillExact, list: petSkillList } = buildPetSkillLookup();
  const expertLookup = buildExpertNormLookup();
  const fcBuildingLookup = buildFcBuildingLookup();
  const heroGearLookup = buildHeroGearSlotLookup();
  const chiefGearLookup = buildChiefGearLookup();
  const heroAssetByHero = buildHeroAssetLookup();
  const { byExpert: expSkillByExpert, globalExact: expSkillGlobal } = buildExpertSkillLookup();
  const { exactMap: waExactMap, strippedMap: waStrippedMap } = buildWaNodeLookup();
  const heroes = {};
  const heroAssets = {};
  const pets = {};
  const petSkills = {};
  const experts = {};
  const expertSkills = {};
  const fcBuildings = {};
  const fcMaterials = {};
  const heroGear = {};
  const chiefGear = {};
  const chiefCharms = {};
  const charmMaterials = {};
  const gearMaterials = {};
  const items = {};
  const waTech = {};
  const waGenericFallback = {};
  const imgExt = /\.(png|jpe?g|webp|gif)$/i;
  const entries = [];

  for (const rawPath of paths) {
    const cleanPath = String(rawPath || '').replace(/^\/+/, '');
    if (!imgExt.test(cleanPath)) continue;
    const pathParts = cleanPath.split('/');
    const filename = pathParts[pathParts.length - 1];
    const dirParts = pathParts.slice(0, -1);
    const norm = normalizeHeroKey(filename);
    const stripped = norm
      .replace(/^(pet|pets|expert|experts|wos)/, '')
      .replace(/(pet|pets|expert|experts|avatar|icon|headshot|portrait|img|image)$/, '');
    const waStripped = stripWaDecorators(filename);
    const detectedBranch = detectTroopFromPath(cleanPath);
    const hasExpertsDir = /(^|\/)experts?\//i.test(cleanPath);
    const inFcUpgradeMaterialsFolder = /(^|\/)fc[\s_-]*buildings?\/upgrade[\s_-]*materials?\//i.test(cleanPath)
      || /(^|\/)upgrade[\s_-]*materials?\//i.test(cleanPath);
    const inFcBuildingsFolder = !inFcUpgradeMaterialsFolder && /(^|\/)fc[\s_-]*buildings?\//i.test(cleanPath);
    const inPetSkillsFolder = /(^|\/)pets?\/pet[\s_-]*skills?\//i.test(cleanPath) || /(^|\/)pet[\s_-]*skills?\//i.test(cleanPath);
    const inCharmMaterialsFolder = /(^|\/)charm[\s_-]*materials?\//i.test(cleanPath);
    const inGearMaterialsFolder = /(^|\/)gear[\s_-]*materials?\//i.test(cleanPath);
    const inItemsFolder = /(^|\/)items?\//i.test(cleanPath);
    const inHeroGearFolder = /(^|\/)heroes?\/hero[\s_-]*gear\//i.test(cleanPath) || /(^|\/)hero[\s_-]*gear\//i.test(cleanPath);
    const hasHeroesDir = !inHeroGearFolder && /(^|\/)heroes?\//i.test(cleanPath);
    let folderHeroId = null;
    if (hasHeroesDir) {
      for (const seg of dirParts) {
        const segNorm = normalizeHeroKey(seg);
        if (heroLookup[segNorm]) {
          folderHeroId = heroLookup[segNorm];
          break;
        }
      }
    }
    const inChiefGearCharmsFolder = !inCharmMaterialsFolder && !inGearMaterialsFolder && (
      /(^|\/)chief[\s_-]*gear[\s_-]*(?:and|&)?[\s_-]*charms?\//i.test(cleanPath)
      || /(^|\/)chief[\s_-]*(?:gear|charms?)\//i.test(cleanPath)
    );
    let folderExpId = null;
    if (hasExpertsDir) {
      for (const seg of dirParts) {
        const segNorm = normalizeHeroKey(seg);
        if (expertLookup[segNorm]) {
          folderExpId = expertLookup[segNorm];
          break;
        }
      }
    }
    let folderFcId = null;
    if (inFcBuildingsFolder) {
      for (const seg of dirParts) {
        const segNorm = normalizeHeroKey(seg);
        if (fcBuildingLookup[segNorm]) {
          folderFcId = fcBuildingLookup[segNorm];
          break;
        }
      }
    }
    const inExpertsFolder = hasExpertsDir || !!folderExpId;
    const encodedPath = pathParts.map(encodeURIComponent).join('/');
    const fullUrl = `${baseUrl}/${encodedPath}`;
    entries.push({
      cleanPath, filename, norm, stripped, waStripped, detectedBranch,
      hasHeroesDir, folderHeroId, inExpertsFolder, folderExpId, inFcUpgradeMaterialsFolder, inFcBuildingsFolder, folderFcId, inPetSkillsFolder, inCharmMaterialsFolder, inGearMaterialsFolder, inItemsFolder, inHeroGearFolder, inChiefGearCharmsFolder, fullUrl,
      usedByHero: false, usedByHeroAsset: false, usedByPet: false, usedByPetSkill: false, usedByExpert: false, usedByExpSkill: false, usedByFc: false, usedByFcMat: false, usedByHg: false, usedByCg: false, usedByCm: false, usedByGm: false, usedByItem: false, usedByWa: false
    });
  }

  // Pass 1: Exact normalized matches
  const fcKeysSorted = Object.entries(fcBuildingLookup).sort((a, b) => b[0].length - a[0].length);
  for (const item of entries) {
    // 1A0. FC Upgrade Materials folder (FC Buildings/Upgrade Materials/)
    if (item.inFcUpgradeMaterialsFolder) {
      const lowerNoExt = item.filename.replace(/\.[^.]+$/, '').toLowerCase();
      let matKey = null;
      if (/refined|\brfc\b/i.test(lowerNoExt)) matKey = 'rfc';
      else if (/shard/i.test(lowerNoExt)) matKey = 'fcShards';
      else if (/steel/i.test(lowerNoExt)) matKey = 'steel';
      else if (/fire.*crystal|crystal|\bfc\b/i.test(lowerNoExt)) matKey = 'fc';
      else if (/meat/i.test(lowerNoExt)) matKey = 'meat';
      else if (/wood/i.test(lowerNoExt)) matKey = 'wood';
      else if (/coal/i.test(lowerNoExt)) matKey = 'coal';
      else if (/iron/i.test(lowerNoExt)) matKey = 'iron';
      if (matKey && !fcMaterials[matKey]) {
        fcMaterials[matKey] = item.fullUrl;
        item.usedByFcMat = true;
      }
      continue;
    }

        // 1A. Fire Crystal Buildings folder (FC Buildings/)
    if (item.inFcBuildingsFolder) {
      const tierMatch = /(?:^|[^a-z0-9])fc[\s_-]*([1-9]|10)(?:$|[^0-9])/i.exec(item.filename.replace(/\.[^.]+$/, ''));
      const tierNum = tierMatch ? Number(tierMatch[1]) : null;
      const fcClean = item.norm
        .replace(/fc(10|[1-9])/g, '')
        .replace(/lv30/g, '')
        .replace(/(building|icon|img|image)$/g, '');
      let fcId = item.folderFcId || fcBuildingLookup[item.norm] || fcBuildingLookup[fcClean] || null;
      if (!fcId) {
        for (const [k, id] of fcKeysSorted) {
          if (k.length >= 4 && (item.norm.includes(k) || fcClean.includes(k))) {
            fcId = id;
            break;
          }
        }
      }
      if (fcId) {
        if (tierNum !== null) {
          const tKey = `${fcId}:fc${tierNum}`;
          if (!fcBuildings[tKey]) fcBuildings[tKey] = item.fullUrl;
          if (!fcBuildings[fcId]) fcBuildings[fcId] = item.fullUrl;
        } else {
          fcBuildings[fcId] = item.fullUrl;
        }
        item.usedByFc = true;
      }
      continue;
    }

    // 1A2. Pet Skills folder (Pets/Pet Skills/)
    if (item.inPetSkillsFolder) {
      const psClean = item.norm
        .replace(/^(pet|pets|skill|petskill)/, '')
        .replace(/(skill|icon|img|image)$/, '');
      let psPetId = petSkillExact[item.norm] || petSkillExact[item.stripped] || petSkillExact[psClean] || petLookup[item.norm] || petLookup[psClean] || null;
      if (!psPetId) {
        for (const sk of petSkillList) {
          if (sk.norm.length >= 4 && (item.norm.includes(sk.norm) || sk.norm.includes(item.norm))) {
            psPetId = sk.id;
            break;
          }
        }
      }
      if (psPetId && !petSkills[psPetId]) {
        petSkills[psPetId] = item.fullUrl;
        item.usedByPetSkill = true;
      }
      continue;
    }

    // 1A2y. Hero Gear folder (Heroes/Hero Gear/)
    if (item.inHeroGearFolder) {
      const relPath = item.cleanPath.replace(/^.*?hero[\s_-]*gear\//i, '');
      const relLower = relPath.replace(/\.[^.]+$/, '').toLowerCase();
      let rarityTag = null;
      if (/legendary|\bred\b/i.test(relLower)) rarityTag = 'Legendary';
      else if (/mythic|\bgold\b|\borange\b/i.test(relLower)) rarityTag = 'Mythic';
      else if (/epic|\bpurple\b/i.test(relLower)) rarityTag = 'Epic';
      else if (/rare|\bblue\b/i.test(relLower)) rarityTag = 'Rare';
      else if (/uncommon|\bgreen\b/i.test(relLower)) rarityTag = 'Uncommon';
      else if (/common|\bgrey\b|\bgray\b/i.test(relLower)) rarityTag = 'Common';

      const hgClean = item.norm
        .replace(/(herogear|hero|gear|guardian|saboteur|sniper|infantry|lancer|lancers|marksman|marksmen|inf|lan|mrk|legendary|mythic|epic|rare|uncommon|common|red|gold|orange|purple|blue|green|grey|gray|icon|img|image)/g, '');
      let slotId = heroGearLookup[item.norm] || heroGearLookup[hgClean] || null;
      if (!slotId) {
        for (const [k, id] of Object.entries(heroGearLookup)) {
          if (k.length >= 4 && (item.norm.includes(k) || hgClean.includes(k))) {
            slotId = id;
            break;
          }
        }
      }
      if (slotId) {
        let tr = item.detectedBranch;
        if (!tr) {
          if (/guardian/i.test(relLower)) tr = 'Infantry';
          else if (/saboteur/i.test(relLower)) tr = 'Lancer';
          else if (/sniper/i.test(relLower)) tr = 'Marksman';
        }
        if (tr && rarityTag) {
          const k = `${tr}:${slotId}:${rarityTag}`;
          if (!heroGear[k]) heroGear[k] = item.fullUrl;
          if (!heroGear[`${tr}:${slotId}:_any`]) heroGear[`${tr}:${slotId}:_any`] = item.fullUrl;
        } else if (tr) {
          heroGear[`${tr}:${slotId}`] = item.fullUrl;
        } else if (rarityTag) {
          const k = `${slotId}:${rarityTag}`;
          if (!heroGear[k]) heroGear[k] = item.fullUrl;
          if (!heroGear[`${slotId}:_any`]) heroGear[`${slotId}:_any`] = item.fullUrl;
        } else {
          heroGear[slotId] = item.fullUrl;
        }
        if (!heroGear[`${slotId}:_any`]) heroGear[`${slotId}:_any`] = item.fullUrl;
        item.usedByHg = true;
      }
      continue;
    }

        // 1A2z. Backpack Items folder (Items/)
    if (item.inItemsFolder) {
      const itemKey = matchBackpackItemKey(item.filename, item.norm);
      if (itemKey && !items[itemKey]) {
        items[itemKey] = item.fullUrl;
        item.usedByItem = true;
      }
      continue;
    }

        // 1A2a. Gear Materials folder (Chief Gear and Charms/Gear Materials/)
    if (item.inGearMaterialsFolder) {
      let matKey = null;
      if (/alloy|hardened/i.test(item.norm)) matKey = 'alloy';
      else if (/solution|polish/i.test(item.norm)) matKey = 'solution';
      else if (/plan|design/i.test(item.norm)) matKey = 'plans';
      else if (/amber|lunar/i.test(item.norm)) matKey = 'amber';
      if (matKey && !gearMaterials[matKey]) {
        gearMaterials[matKey] = item.fullUrl;
        item.usedByGm = true;
      }
      continue;
    }

        // 1A2b. Charm Materials folder (Chief Gear and Charms/Charm Materials/)
    if (item.inCharmMaterialsFolder) {
      let matKey = null;
      if (/guide/i.test(item.norm)) matKey = 'guides';
      else if (/design/i.test(item.norm)) matKey = 'designs';
      else if (/secret/i.test(item.norm)) matKey = 'secrets';
      if (matKey && !charmMaterials[matKey]) {
        charmMaterials[matKey] = item.fullUrl;
        item.usedByCm = true;
      }
      continue;
    }

        // 1A3. Chief Gear and Charms folder (Chief Gear and Charms/)
    if (item.inChiefGearCharmsFolder) {
      const baseNoExt = item.filename.replace(/\.[^.]+$/, '');
      const lowerNoExt = baseNoExt.toLowerCase();
      let rarityTag = null;
      if (/legendary|\bred\b/i.test(lowerNoExt)) rarityTag = 'Legendary';
      else if (/mythic|\bgold\b|\borange\b/i.test(lowerNoExt)) rarityTag = 'Mythic';
      else if (/epic|\bpurple\b/i.test(lowerNoExt)) rarityTag = 'Epic';
      else if (/rare|\bblue\b/i.test(lowerNoExt)) rarityTag = 'Rare';
      else if (/common|\bgreen\b/i.test(lowerNoExt)) rarityTag = 'Common';

      const cgClean = item.norm
        .replace(/(chiefgear|chief|gear|charm|charms|legendary|mythic|epic|rare|common|red|gold|orange|purple|blue|green|t[1-6]|icon|img|image)/g, '');
      let slotId = chiefGearLookup[item.norm] || chiefGearLookup[cgClean] || null;
      if (!slotId) {
        for (const [k, id] of Object.entries(chiefGearLookup)) {
          if (k.length >= 3 && (item.norm.includes(k) || cgClean.includes(k))) {
            slotId = id;
            break;
          }
        }
      }
      if (slotId) {
        if (rarityTag) {
          const rKey = `${slotId}:${rarityTag}`;
          if (!chiefGear[rKey]) chiefGear[rKey] = item.fullUrl;
          if (!chiefGear[slotId]) chiefGear[slotId] = item.fullUrl;
        } else {
          chiefGear[slotId] = item.fullUrl;
        }
        item.usedByCg = true;
      }

      // Also support optional Charm level / troop icons inside Chief Gear and Charms/
      const isCharmFile = /charm|keenness|protection|vision/i.test(lowerNoExt)
        || /^(?:lv|level)?[\s_-]*([1-9]|1[0-8])$/i.test(lowerNoExt.trim());
      if (isCharmFile || !slotId) {
        let charmTroop = item.detectedBranch;
        if (!charmTroop) {
          if (/keenness/i.test(lowerNoExt)) charmTroop = 'Lancer';
          else if (/protection/i.test(lowerNoExt)) charmTroop = 'Infantry';
          else if (/vision/i.test(lowerNoExt)) charmTroop = 'Marksman';
        }
        const lvMatch = /(?:^|[^a-z0-9])(?:lv|level|charm)?[\s_-]*([1-9]|1[0-8])(?:$|[^0-9])/i.exec(lowerNoExt);
        const lvNum = lvMatch ? Number(lvMatch[1]) : null;
        if (lvNum !== null && lvNum >= 1 && lvNum <= 18) {
          if (charmTroop) {
            const tk = `${charmTroop}:lv${lvNum}`;
            if (!chiefCharms[tk]) chiefCharms[tk] = item.fullUrl;
          }
          if (!chiefCharms[`lv${lvNum}`]) chiefCharms[`lv${lvNum}`] = item.fullUrl;
          item.usedByCg = true;
        } else if (charmTroop) {
          if (!chiefCharms[charmTroop]) chiefCharms[charmTroop] = item.fullUrl;
          item.usedByCg = true;
        }
      }
      continue;
    }

        // 1B. Experts & Expert Skill/Talent icons
    const expId = expertLookup[item.norm] || expertLookup[item.stripped];
    if (expId && (!experts[expId] || item.inExpertsFolder)) {
      experts[expId] = item.fullUrl;
      item.usedByExpert = true;
    } else if (item.folderExpId && !experts[item.folderExpId] && /^(portrait|avatar|headshot|icon|profile|hero)$/.test(item.norm)) {
      experts[item.folderExpId] = item.fullUrl;
      item.usedByExpert = true;
    }

    if (item.inExpertsFolder && !item.usedByExpert) {
      if (item.folderExpId && expSkillByExpert[item.folderExpId]) {
        const info = expSkillByExpert[item.folderExpId];
        const withoutExpName = item.norm
          .replace(new RegExp('^' + info.nameNorm), '')
          .replace(new RegExp(info.nameNorm + '$'), '');
        const cleanSkillNorm = withoutExpName
          .replace(/^(skill|talent)/, '')
          .replace(/(icon|img|image)$/, '');
        const matchedKey = info.exact[item.norm]
          || info.exact[item.stripped]
          || info.exact[withoutExpName]
          || info.exact[cleanSkillNorm];
        if (matchedKey && !expertSkills[matchedKey]) {
          expertSkills[matchedKey] = item.fullUrl;
          item.usedByExpSkill = true;
        }
      } else {
        const globalKey = expSkillGlobal[item.norm] || expSkillGlobal[item.stripped];
        if (globalKey && !expertSkills[globalKey]) {
          expertSkills[globalKey] = item.fullUrl;
          item.usedByExpSkill = true;
        }
      }
    }

    if (!item.inExpertsFolder) {
      const heroId = heroLookup[item.norm] || heroLookup[item.stripped];
      if (heroId && (!heroes[heroId] || item.folderHeroId === heroId)) {
        heroes[heroId] = item.fullUrl;
        item.usedByHero = true;
      } else if (item.folderHeroId && !heroes[item.folderHeroId] && /^(portrait|avatar|headshot|icon|profile|hero)$/.test(item.norm)) {
        heroes[item.folderHeroId] = item.fullUrl;
        item.usedByHero = true;
      }

      if (item.folderHeroId && !item.usedByHero && heroAssetByHero[item.folderHeroId]) {
        const info = heroAssetByHero[item.folderHeroId];
        const withoutHeroName = item.norm
          .replace(new RegExp('^' + info.nameNorm), '')
          .replace(new RegExp(info.nameNorm + '$'), '');
        const cleanAssetNorm = withoutHeroName
          .replace(/^(skill|talent|widget|weapon)/, '')
          .replace(/(icon|img|image|widget|skill)$/, '');
        const matchedKey = info.exact[item.norm]
          || info.exact[item.stripped]
          || info.exact[withoutHeroName]
          || info.exact[cleanAssetNorm];
        if (matchedKey && !heroAssets[matchedKey]) {
          heroAssets[matchedKey] = item.fullUrl;
          item.usedByHeroAsset = true;
        }
      }

      if (!item.folderHeroId) {
        const petId = petLookup[item.norm] || petLookup[item.stripped];
        if (petId && !pets[petId]) {
          pets[petId] = item.fullUrl;
          item.usedByPet = true;
        }
      }
    }

    if (!item.usedByHero && !item.usedByHeroAsset && !item.usedByPet && !item.usedByExpert && !item.usedByExpSkill) {
      const waCandidates = waExactMap[item.norm] || waStrippedMap[item.waStripped] || null;
      if (waCandidates && waCandidates.length > 0) {
        if (item.detectedBranch) {
          const branchMatch = waCandidates.find(c => c.branch === item.detectedBranch);
          if (branchMatch) {
            const k = `${branchMatch.branch}:${branchMatch.nodeId}`;
            if (!waTech[k]) waTech[k] = item.fullUrl;
            item.usedByWa = true;
          }
        } else if (waCandidates.length === 1) {
          const only = waCandidates[0];
          const k = `${only.branch}:${only.nodeId}`;
          if (!waTech[k]) waTech[k] = item.fullUrl;
          item.usedByWa = true;
        } else {
          // Shared node name across branches (e.g., Flame Squad.png, Flame Legion.png)
          for (const c of waCandidates) {
            const k = `${c.branch}:${c.nodeId}`;
            if (!waGenericFallback[k]) waGenericFallback[k] = item.fullUrl;
          }
          item.usedByWa = true;
        }
      }
    }
  }

  // Fill any branch-specific gaps with generic shared War Academy icons
  for (const [k, url] of Object.entries(waGenericFallback)) {
    if (!waTech[k]) waTech[k] = url;
  }

  // Pass 2A: Flexible substring match for Hero skill/talent/widget icons inside each Hero subfolder
  for (const item of entries) {
    if (!item.folderHeroId || item.usedByHero || item.usedByHeroAsset) continue;
    const info = heroAssetByHero[item.folderHeroId];
    if (!info) continue;
    for (const ast of info.list) {
      if (heroAssets[ast.key]) continue;
      if (ast.norm.length >= 4 && (item.norm.includes(ast.norm) || ast.norm.includes(item.norm))) {
        heroAssets[ast.key] = item.fullUrl;
        item.usedByHeroAsset = true;
        break;
      }
    }
  }

  // Pass 2: Flexible substring match for Expert skill/talent icons inside each Expert subfolder
  for (const item of entries) {
    if (!item.folderExpId || item.usedByExpert || item.usedByExpSkill) continue;
    const info = expSkillByExpert[item.folderExpId];
    if (!info) continue;
    for (const sk of info.list) {
      if (expertSkills[sk.key]) continue;
      if (sk.norm.length >= 4 && (item.norm.includes(sk.norm) || sk.norm.includes(item.norm))) {
        expertSkills[sk.key] = item.fullUrl;
        item.usedByExpSkill = true;
        break;
      }
    }
  }

  // Pass 3: Flexible substring match for any remaining unmatched pets & expert portraits
  const petKeysSorted = Object.entries(petLookup).sort((a, b) => b[0].length - a[0].length);
  const expKeysSorted = Object.entries(expertLookup).sort((a, b) => b[0].length - a[0].length);
  for (const item of entries) {
    if (item.usedByHero || item.usedByHeroAsset || item.folderHeroId || item.usedByWa || item.usedByExpSkill || item.usedByFc || item.usedByFcMat || item.usedByHg || item.usedByPetSkill || item.usedByCg || item.usedByCm || item.usedByGm || item.usedByItem) continue;
    if (item.inExpertsFolder) {
      for (const [key, expId] of expKeysSorted) {
        if (experts[expId]) continue;
        if (key.length >= 4 && (item.norm.includes(key) || item.stripped.includes(key))) {
          experts[expId] = item.fullUrl;
          item.usedByExpert = true;
          break;
        }
      }
      continue;
    }
    if (item.usedByExpert) continue;
    for (const [key, petId] of petKeysSorted) {
      if (pets[petId]) continue;
      if (key.length >= 4 && (item.norm.includes(key) || item.stripped.includes(key))) {
        pets[petId] = item.fullUrl;
        item.usedByPet = true;
        break;
      }
    }
  }

  return { heroes, heroAssets, pets, petSkills, experts, expertSkills, fcBuildings, fcMaterials, heroGear, chiefGear, chiefCharms, charmMaterials, gearMaterials, items, waTech };
}

function updatePortraitStatusBadge() {
  const hCount = Object.keys(portraitMap).length;
  const haCount = Object.keys(heroAssetIconMap).length;
  const pCount = Object.keys(petPortraitMap).length;
  const psCount = Object.keys(petSkillIconMap).length;
  const eCount = Object.keys(expertPortraitMap).length;
  const esCount = Object.keys(expertSkillIconMap).length;
  const fcCount = FC_BUILDINGS.filter(b => !!fcBuildingIconMap[b.id]).length;
  const fcmCount = Object.keys(fcMaterialIconMap).length;
  const hgCount = Object.keys(heroGearIconMap).filter(k => !k.endsWith(':_any')).length;
  const cgSlots = CHIEF_GEAR_GROUPS.flatMap(g => g.slots);
  const cgCount = cgSlots.filter(s => !!chiefGearIconMap[s.id]).length;
  const ccCount = Object.keys(chiefCharmIconMap).length + Object.keys(charmMaterialIconMap).length + Object.keys(gearMaterialIconMap).length;
  const itemCount = Object.keys(itemIconMap).length;
  const waCount = Object.keys(waIconMap).length;
  const parts = [`Portraits: ${hCount}/${HEROES.length}${haCount > 0 ? ` (+${haCount})` : ''}`, `Pets: ${pCount}/${PETS.length}${psCount > 0 ? ` (+${psCount})` : ''}`];
  if (eCount > 0 || esCount > 0) parts.push(`Exp: ${eCount}/${EXPERTS.length}${esCount > 0 ? ` (+${esCount})` : ''}`);
  if (fcCount > 0 || fcmCount > 0) parts.push(`FC: ${fcCount}/${FC_BUILDINGS.length}${fcmCount > 0 ? ` (+${fcmCount})` : ''}`);
  if (hgCount > 0) parts.push(`HG: ${hgCount}`);
  if (cgCount > 0 || ccCount > 0) parts.push(`CG: ${cgCount}/${cgSlots.length}${ccCount > 0 ? ` (+${ccCount})` : ''}`);
  if (itemCount > 0) parts.push(`Items: ${itemCount}`);
  if (waCount > 0) parts.push(`WA: ${waCount}`);
  setPortraitStatus(parts.join(' • '));
}

async function loadGitHubPortraits(forceRefresh = false) {
  if (!forceRefresh) {
    try {
      const cached = window.sessionStorage.getItem(PORTRAIT_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (
          parsed && typeof parsed === 'object' &&
          parsed.heroes && Object.keys(parsed.heroes).length > 0 &&
          parsed.pets && Object.keys(parsed.pets).length > 0
        ) {
          portraitMap = parsed.heroes || {};
          heroAssetIconMap = parsed.heroAssets || {};
          petPortraitMap = parsed.pets || {};
          petSkillIconMap = parsed.petSkills || {};
          expertPortraitMap = parsed.experts || {};
          expertSkillIconMap = parsed.expertSkills || {};
          fcBuildingIconMap = parsed.fcBuildings || {};
          fcMaterialIconMap = parsed.fcMaterials || {};
          heroGearIconMap = parsed.heroGear || {};
          chiefGearIconMap = parsed.chiefGear || {};
          chiefCharmIconMap = parsed.chiefCharms || {};
          charmMaterialIconMap = parsed.charmMaterials || {};
          gearMaterialIconMap = parsed.gearMaterials || {};
          itemIconMap = parsed.items || {};
          waIconMap = parsed.waTech || {};
          updatePortraitStatusBadge();
          renderActiveTab();
          return;
        }
      }
    } catch (e) {}
  }

  let mapped = { heroes: {}, heroAssets: {}, pets: {}, petSkills: {}, experts: {}, expertSkills: {}, fcBuildings: {}, fcMaterials: {}, heroGear: {}, chiefGear: {}, chiefCharms: {}, charmMaterials: {}, gearMaterials: {}, items: {}, waTech: {} };
  const branches = ['main', 'master'];

  const hasAnyMapped = m => (
    Object.keys(m.heroes).length > 0 ||
    Object.keys(m.pets).length > 0 ||
    Object.keys(m.petSkills).length > 0 ||
    Object.keys(m.experts).length > 0 ||
    Object.keys(m.expertSkills).length > 0 ||
    Object.keys(m.fcBuildings).length > 0 ||
    Object.keys(m.fcMaterials).length > 0 ||
    Object.keys(m.heroGear).length > 0 ||
    Object.keys(m.chiefGear).length > 0 ||
    Object.keys(m.chiefCharms).length > 0 ||
    Object.keys(m.charmMaterials).length > 0 ||
    Object.keys(m.gearMaterials).length > 0 ||
    Object.keys(m.items).length > 0 ||
    Object.keys(m.waTech).length > 0
  );

  // 1. Check live GitHub Trees API first so newly uploaded portraits/icons appear immediately
  for (const branch of branches) {
    try {
      const treeRes = await fetch(`https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/git/trees/${branch}?recursive=1`);
      if (!treeRes.ok) continue;
      const treeData = await treeRes.json();
      if (treeData && Array.isArray(treeData.tree)) {
        const paths = treeData.tree.filter(i => i.type === 'blob').map(i => i.path);
        mapped = mapPathsToPortraits(paths, `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/${branch}`);
        if (hasAnyMapped(mapped)) break;
      }
    } catch (e) {}
  }

  // 2. Fallback to jsDelivr CDN if GitHub API is rate-limited or unreachable
  if (!hasAnyMapped(mapped)) {
    for (const branch of branches) {
      try {
        const res = await fetch(`https://data.jsdelivr.com/v1/packages/gh/${GITHUB_OWNER}/${GITHUB_REPO}@${branch}?structure=flat`);
        if (!res.ok) continue;
        const data = await res.json();
        if (data && Array.isArray(data.files) && data.files.length > 0) {
          const paths = data.files.map(f => f.name);
          mapped = mapPathsToPortraits(paths, `https://cdn.jsdelivr.net/gh/${GITHUB_OWNER}/${GITHUB_REPO}@${branch}`);
          if (hasAnyMapped(mapped)) break;
        }
      } catch (e) {}
    }
  }

  // 3. Final direct-URL fallback if both listing APIs are blocked
  if (!hasAnyMapped(mapped)) {
    const base = `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/main`;
    for (const h of HEROES) {
      const rawName = h.name;
      const lowerName = rawName.toLowerCase();
      const cands = [
        `${base}/Heroes/${encodeURIComponent(rawName)}.png`,
        `${base}/Heroes/${encodeURIComponent(lowerName)}.png`,
        `${base}/Heroes/${encodeURIComponent(rawName)}.jpg`,
        `${base}/${encodeURIComponent(rawName)}.png`,
        `${base}/${encodeURIComponent(lowerName)}.png`
      ];
      portraitCandidates[h.id] = cands;
      mapped.heroes[h.id] = cands[0];
    }
    for (const pet of PETS) {
      const rawName = pet.name;
      const lowerName = rawName.toLowerCase();
      const cands = [
        `${base}/Pets/${encodeURIComponent(rawName)}.png`,
        `${base}/Pets/${encodeURIComponent(rawName)}.jpg`,
        `${base}/Pet/${encodeURIComponent(rawName)}.png`,
        `${base}/${encodeURIComponent(rawName)}.png`,
        `${base}/${encodeURIComponent(lowerName)}.png`,
        `${base}/${encodeURIComponent(rawName)}.jpg`
      ];
      petPortraitCandidates[pet.id] = cands;
      mapped.pets[pet.id] = cands[0];

      const skRaw = pet.skill;
      const skNoApos = skRaw.replace(/'/g, '');
      const psCands = [
        `${base}/Pets/Pet%20Skills/${encodeURIComponent(skRaw)}.png`,
        `${base}/Pets/Pet%20Skills/${encodeURIComponent(skNoApos)}.png`,
        `${base}/Pets/Pet%20Skills/${encodeURIComponent(rawName)}.png`,
        `${base}/Pets/Pet%20Skills/${encodeURIComponent(skRaw)}.jpg`,
        `${base}/Pets/Pet%20Skills/${encodeURIComponent(rawName)}.jpg`
      ];
      petSkillIconCandidates[pet.id] = psCands;
      mapped.petSkills[pet.id] = psCands[0];
    }
    for (const exp of EXPERTS) {
      const rawName = exp.name;
      const lowerName = rawName.toLowerCase();
      const cands = [
        `${base}/Experts/${encodeURIComponent(rawName)}/${encodeURIComponent(rawName)}.png`,
        `${base}/Experts/${encodeURIComponent(rawName)}.png`,
        `${base}/Experts/${encodeURIComponent(rawName)}/${encodeURIComponent(rawName)}.jpg`,
        `${base}/Experts/${encodeURIComponent(lowerName)}.png`,
        `${base}/Experts/${encodeURIComponent(rawName)}.jpg`
      ];
      expertPortraitCandidates[exp.id] = cands;
      mapped.experts[exp.id] = cands[0];

      if (exp.talent && exp.talent.name) {
        const tKey = `${exp.id}:talent`;
        const tName = exp.talent.name;
        const tNoApos = tName.replace(/'/g, '');
        const tCands = [
          `${base}/Experts/${encodeURIComponent(rawName)}/${encodeURIComponent(tName)}.png`,
          `${base}/Experts/${encodeURIComponent(rawName)}/${encodeURIComponent(tNoApos)}.png`,
          `${base}/Experts/${encodeURIComponent(rawName)}/${encodeURIComponent(tName)}.jpg`,
          `${base}/Experts/${encodeURIComponent(rawName)}/Talent.png`
        ];
        expertSkillIconCandidates[tKey] = tCands;
        mapped.expertSkills[tKey] = tCands[0];
      }
      exp.skills.forEach((sk, idx) => {
        const sKey = `${exp.id}:skill:${idx}`;
        const sName = sk.name;
        const sNoApos = sName.replace(/'/g, '');
        const sCands = [
          `${base}/Experts/${encodeURIComponent(rawName)}/${encodeURIComponent(sName)}.png`,
          `${base}/Experts/${encodeURIComponent(rawName)}/${encodeURIComponent(sNoApos)}.png`,
          `${base}/Experts/${encodeURIComponent(rawName)}/${encodeURIComponent(sName)}.jpg`
        ];
        expertSkillIconCandidates[sKey] = sCands;
        mapped.expertSkills[sKey] = sCands[0];
      });
    }
    for (const b of FC_BUILDINGS) {
      const rawName = b.name;
      const lowerName = rawName.toLowerCase();
      const cands = [
        `${base}/FC%20Buildings/${encodeURIComponent(rawName)}.png`,
        `${base}/FC%20Buildings/${encodeURIComponent(lowerName)}.png`,
        `${base}/FC%20Buildings/${encodeURIComponent(rawName)}.jpg`,
        `${base}/FC%20Buildings/${encodeURIComponent(rawName)}.webp`
      ];
      fcBuildingIconCandidates[b.id] = cands;
      mapped.fcBuildings[b.id] = cands[0];
    }
    const fcMatDefs = [
      ['fc', ['Fire Crystal', 'Fire Crystals', 'FC']],
      ['rfc', ['Refined Fire Crystal', 'Refined Fire Crystals', 'RFC']],
      ['fcShards', ['Fire Crystal Shard', 'Fire Crystal Shards', 'FC Shard', 'FC Shards']],
      ['steel', ['Steel']]
    ];
    for (const [mKey, names] of fcMatDefs) {
      const cands = [];
      for (const nm of names) {
        cands.push(`${base}/FC%20Buildings/Upgrade%20Materials/${encodeURIComponent(nm)}.png`);
        cands.push(`${base}/FC%20Buildings/Upgrade%20Materials/${encodeURIComponent(nm)}.jpg`);
        cands.push(`${base}/FC%20Buildings/Upgrade%20Materials/${encodeURIComponent(nm)}.webp`);
      }
      fcMaterialIconCandidates[mKey] = cands;
      mapped.fcMaterials[mKey] = cands[0];
    }
    for (const troop of GEAR_TROOPS) {
      for (const slot of GEAR_SLOTS) {
        const k = `${troop}:${slot.id}`;
        const pieceName = getHeroGearPieceName(troop, slot);
        const cands = [
          `${base}/Heroes/Hero%20Gear/${encodeURIComponent(pieceName)}.png`,
          `${base}/Heroes/Hero%20Gear/${encodeURIComponent(troop)}/${encodeURIComponent(pieceName)}.png`,
          `${base}/Heroes/Hero%20Gear/${encodeURIComponent(troop)}%20${encodeURIComponent(slot.name)}.png`,
          `${base}/Heroes/Hero%20Gear/${encodeURIComponent(troop)}/${encodeURIComponent(slot.name)}.png`,
          `${base}/Heroes/Hero%20Gear/${encodeURIComponent(slot.name)}.png`,
          `${base}/Heroes/Hero%20Gear/${encodeURIComponent(pieceName)}.jpg`,
          `${base}/Heroes/Hero%20Gear/${encodeURIComponent(troop)}%20${encodeURIComponent(slot.name)}.jpg`,
          `${base}/Heroes/Hero%20Gear/${encodeURIComponent(slot.name)}.jpg`
        ];
        heroGearIconCandidates[k] = cands;
        mapped.heroGear[k] = cands[0];
      }
    }
        for (const grp of CHIEF_GEAR_GROUPS) {
      for (const s of grp.slots) {
        const rawName = s.name;
        const lowerName = rawName.toLowerCase();
        const cands = [
          `${base}/Chief%20Gear%20and%20Charms/${encodeURIComponent(rawName)}.png`,
          `${base}/Chief%20Gear%20and%20Charms/${encodeURIComponent(lowerName)}.png`,
          `${base}/Chief%20Gear%20and%20Charms/${encodeURIComponent(rawName)}.jpg`,
          `${base}/Chief%20Gear%20and%20Charms/${encodeURIComponent(rawName)}.webp`
        ];
        chiefGearIconCandidates[s.id] = cands;
        mapped.chiefGear[s.id] = cands[0];
      }
    }
    const charmMatDefs = [
      ['guides', ['Charm Guide', 'Charm Guides', 'Guide', 'Guides']],
      ['designs', ['Charm Design', 'Charm Designs', 'Design', 'Designs']],
      ['secrets', ['Charm Secret', 'Charm Secrets', 'Secret', 'Secrets']]
    ];
    for (const [mKey, names] of charmMatDefs) {
      const cands = [];
      for (const nm of names) {
        cands.push(`${base}/Chief%20Gear%20and%20Charms/Charm%20Materials/${encodeURIComponent(nm)}.png`);
        cands.push(`${base}/Chief%20Gear%20and%20Charms/Charm%20Materials/${encodeURIComponent(nm)}.jpg`);
        cands.push(`${base}/Chief%20Gear%20and%20Charms/Charm%20Materials/${encodeURIComponent(nm)}.webp`);
      }
      charmMaterialIconCandidates[mKey] = cands;
      mapped.charmMaterials[mKey] = cands[0];
    }
    const gearMatDefs = [
      ['alloy', ['Hardened Alloy', 'Alloy']],
      ['solution', ['Polishing Solution', 'Polishing Solutions', 'Solution']],
      ['plans', ['Design Plans', 'Design Plan', 'Plans', 'Plan']],
      ['amber', ['Lunar Amber', 'Amber']]
    ];
    for (const [mKey, names] of gearMatDefs) {
      const cands = [];
      for (const nm of names) {
        cands.push(`${base}/Chief%20Gear%20and%20Charms/Gear%20Materials/${encodeURIComponent(nm)}.png`);
        cands.push(`${base}/Chief%20Gear%20and%20Charms/Gear%20Materials/${encodeURIComponent(nm)}.jpg`);
        cands.push(`${base}/Chief%20Gear%20and%20Charms/Gear%20Materials/${encodeURIComponent(nm)}.webp`);
      }
      gearMaterialIconCandidates[mKey] = cands;
      mapped.gearMaterials[mKey] = cands[0];
    }
    const itemDefs = [
      ['fc', ['Fire Crystal', 'Fire Crystals']],
      ['fcShards', ['Fire Crystal Shard', 'Fire Crystal Shards']],
      ['rfc', ['Refined Fire Crystal', 'Refined Fire Crystals']],
      ['heroXp', ['Hero XP', 'Hero EXP']],
      ['shardRare', ['Rare General Hero Shard', 'Rare General Shard', 'Rare Shard']],
      ['shardEpic', ['Epic General Hero Shard', 'Epic General Shard', 'Epic Shard']],
      ['shardMythic', ['Mythic General Hero Shard', 'Mythic General Shard', 'Mythic Shard']],
      ['explManual', ['Exploration Manual', 'Exploration Manuals']],
      ['expdManual', ['Expedition Manual', 'Expedition Manuals']],
      ['warChantChest', ['War Chant Custom Chest', 'War Chant Chest']],
      ['petAdvChest', ['Pet Advancement Materials Custom Chest', 'Pet Advancement Chest']],
      ['cgMatChest', ['Chief Gear Materials Chest', 'Chief Gear Chest']],
      ['gearXp', ['Enhancement XP Component', 'Enhancement XP']],
      ['essenceStone', ['Essence Stone', 'Essence Stones']],
      ['mithril', ['Mithril']],
      ['petFood', ['Pet Food']],
      ['tamingManual', ['Taming Manual', 'Taming Manuals']],
      ['energizingPotion', ['Energizing Potion', 'Energizing Potions']],
      ['strengtheningSerum', ['Strengthening Serum', 'Strengthening Serums']],
      ['compass', ['Compass']],
      ['fieryHeart', ['Fiery Heart']],
      ['sailOfConquest', ['Sail of Conquest']],
      ['commonSigil', ['Common Sigil', 'Common Sigils']],
      ['bookOfKnowledge', ['Book of Knowledge', 'Books of Knowledge']],
      ['steel', ['Steel']],
      ['widgetChest', ['Widget Chest', 'Generation Widget Chest']]
    ];
    for (const [iKey, names] of itemDefs) {
      const cands = [];
      for (const nm of names) {
        cands.push(`${base}/Items/${encodeURIComponent(nm)}.png`);
        cands.push(`${base}/Items/${encodeURIComponent(nm)}.jpg`);
        cands.push(`${base}/Items/${encodeURIComponent(nm)}.webp`);
      }
      itemIconCandidates[iKey] = cands;
      mapped.items[iKey] = cands[0];
    }
    for (const node of WA_NODE_TEMPLATES) {
      if (node.tier !== 't11') continue;
      for (const br of WA_BRANCHES) {
        const name = node.names[br];
        const waKey = `${br}:${node.id}`;
        const cands = [
          `${base}/War-Academy/${encodeURIComponent(br)}/${encodeURIComponent(name)}.png`,
          `${base}/War-Academy/${encodeURIComponent(br)}/${encodeURIComponent(name)}.jpg`,
          `${base}/War-Academy/${encodeURIComponent(name)}.png`,
          `${base}/WarAcademy/${encodeURIComponent(br)}/${encodeURIComponent(name)}.png`,
          `${base}/${encodeURIComponent(name)}.png`
        ];
        waIconCandidates[waKey] = cands;
        mapped.waTech[waKey] = cands[0];
      }
    }
    portraitMap = mapped.heroes;
    heroAssetIconMap = mapped.heroAssets || {};
    petPortraitMap = mapped.pets;
    petSkillIconMap = mapped.petSkills;
    expertPortraitMap = mapped.experts;
    expertSkillIconMap = mapped.expertSkills;
    fcBuildingIconMap = mapped.fcBuildings;
    fcMaterialIconMap = mapped.fcMaterials;
    heroGearIconMap = mapped.heroGear;
    chiefGearIconMap = mapped.chiefGear;
    chiefCharmIconMap = mapped.chiefCharms;
    charmMaterialIconMap = mapped.charmMaterials;
    gearMaterialIconMap = mapped.gearMaterials;
    itemIconMap = mapped.items;
    waIconMap = mapped.waTech;
    setPortraitStatus('Portraits: Direct');
    renderActiveTab();
    return;
  }

  portraitMap = mapped.heroes;
  heroAssetIconMap = mapped.heroAssets || {};
  petPortraitMap = mapped.pets;
  petSkillIconMap = mapped.petSkills;
  expertPortraitMap = mapped.experts;
  expertSkillIconMap = mapped.expertSkills;
  fcBuildingIconMap = mapped.fcBuildings;
  fcMaterialIconMap = mapped.fcMaterials;
  heroGearIconMap = mapped.heroGear;
  chiefGearIconMap = mapped.chiefGear;
  chiefCharmIconMap = mapped.chiefCharms;
  charmMaterialIconMap = mapped.charmMaterials;
  gearMaterialIconMap = mapped.gearMaterials;
  itemIconMap = mapped.items;
  waIconMap = mapped.waTech;
  updatePortraitStatusBadge();
  if (Object.keys(portraitMap).length > 0 && Object.keys(petPortraitMap).length > 0) {
    try {
      window.sessionStorage.setItem(PORTRAIT_CACHE_KEY, JSON.stringify({
        heroes: portraitMap,
        heroAssets: heroAssetIconMap,
        pets: petPortraitMap,
        petSkills: petSkillIconMap,
        experts: expertPortraitMap,
        expertSkills: expertSkillIconMap,
        fcBuildings: fcBuildingIconMap,
        fcMaterials: fcMaterialIconMap,
        heroGear: heroGearIconMap,
        chiefGear: chiefGearIconMap,
        chiefCharms: chiefCharmIconMap,
        charmMaterials: charmMaterialIconMap,
        gearMaterials: gearMaterialIconMap,
        items: itemIconMap,
        waTech: waIconMap
      }));
    } catch (e) {}
  }
  renderActiveTab();
}

function renderHeroAvatar(hero, size) {
  const px = size === 'lg' ? 72 : 40;
  const sizeCls = size === 'lg' ? 'hero-emblem-lg' : 'hero-emblem-sm';
  const borderColor = hero.rarity === 'Rare' ? '#1d4ed8' : (hero.rarity === 'Epic' ? '#6d28d9' : '#d97706');
  const bgFill = hero.rarity === 'Rare' ? '#1e3a8a' : (hero.rarity === 'Epic' ? '#4c1d95' : '#78350f');
  const initials = hero.name.split(/[\s-]+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const url = portraitMap[hero.id] || '';

  return `
    <div class="relative shrink-0 overflow-hidden ${sizeCls}" style="width:${px}px;height:${px}px;border:2px solid ${borderColor};background:${bgFill};">
      <svg viewBox="0 0 64 64" class="w-full h-full block" aria-hidden="true">
        <rect width="64" height="64" fill="${bgFill}" />
        <text x="32" y="39" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="22">${initials}</text>
      </svg>
      ${url ? `<img src="${url}" alt="${escapeHtml(hero.name)}" loading="lazy" data-hero-id="${hero.id}" data-cand-idx="0" onerror="window.handlePortraitError(this)" class="absolute inset-0 w-full h-full object-cover" />` : ''}
    </div>
  `;
}

function renderHeroAssetIcon(assetKey, altText, size = 24, borderColor = '#d97706') {
  const url = heroAssetIconMap[assetKey] || '';
  if (!url) return '';
  return `
    <span class="hero-asset-icon-wrap relative inline-block shrink-0 overflow-hidden t-panel align-middle" style="width:${size}px;height:${size}px;border:1px solid ${borderColor};">
      <img src="${url}" alt="${escapeHtml(altText)}" loading="lazy" data-hero-asset-key="${assetKey}" data-cand-idx="0" onerror="window.handleHeroAssetIconError(this)" class="w-full h-full object-cover block" />
    </span>
  `;
}

function renderPetAvatar(pet) {
  const palette = {
    Common: { border: '#475569', bg: '#334155' },
    Uncommon: { border: '#0f766e', bg: '#115e59' },
    Rare: { border: '#1d4ed8', bg: '#1e3a8a' },
    Epic: { border: '#6d28d9', bg: '#4c1d95' },
    Mythic: { border: '#d97706', bg: '#78350f' }
  }[pet.rarity] || { border: '#475569', bg: '#334155' };
  const initials = pet.name.split(/[\s-]+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const url = petPortraitMap[pet.id] || '';

  return `
    <div class="relative shrink-0 overflow-hidden" style="width:52px;height:52px;border:2px solid ${palette.border};background:${palette.bg};">
      <svg viewBox="0 0 64 64" class="w-full h-full block" aria-hidden="true">
        <rect width="64" height="64" fill="${palette.bg}" />
        <text x="32" y="39" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="22">${initials}</text>
      </svg>
      ${url ? `<img src="${url}" alt="${escapeHtml(pet.name)}" loading="lazy" data-pet-id="${pet.id}" data-cand-idx="0" onerror="window.handlePetPortraitError(this)" class="absolute inset-0 w-full h-full object-cover" />` : ''}
    </div>
  `;
}

function renderPetSkillIcon(pet, size = 36) {
  const url = petSkillIconMap[pet.id] || '';
  if (!url) return '';
  const palette = {
    Common: { border: '#475569', bg: '#334155' },
    Uncommon: { border: '#0f766e', bg: '#115e59' },
    Rare: { border: '#1d4ed8', bg: '#1e3a8a' },
    Epic: { border: '#6d28d9', bg: '#4c1d95' },
    Mythic: { border: '#d97706', bg: '#78350f' }
  }[pet.rarity] || { border: '#475569', bg: '#334155' };
  return `
    <div class="pet-skill-icon-wrap relative shrink-0 overflow-hidden" style="width:${size}px;height:${size}px;border:1.5px solid ${palette.border};background:${palette.bg};">
      <img src="${url}" alt="${escapeHtml(pet.skill)}" loading="lazy" data-pet-skill-id="${pet.id}" data-cand-idx="0" onerror="window.handlePetSkillIconError(this)" class="w-full h-full object-cover block" />
    </div>
  `;
}

function renderExpertAvatar(exp, size = 52) {
  const initials = exp.name.split(/[\s-]+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const url = expertPortraitMap[exp.id] || '';
  const borderPx = size <= 36 ? 1.5 : 2;
  return `
    <div class="relative shrink-0 overflow-hidden" style="width:${size}px;height:${size}px;border:${borderPx}px solid #d97706;background:#78350f;">
      <svg viewBox="0 0 64 64" class="w-full h-full block" aria-hidden="true">
        <rect width="64" height="64" fill="#78350f" />
        <text x="32" y="39" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="22">${initials}</text>
      </svg>
      ${url ? `<img src="${url}" alt="${escapeHtml(exp.name)}" loading="lazy" data-exp-id="${exp.id}" data-cand-idx="0" onerror="window.handleExpertPortraitError(this)" class="absolute inset-0 w-full h-full object-cover" />` : ''}
    </div>
  `;
}

function renderExpertSkillIcon(iconKey, altText, size = 32) {
  const url = expertSkillIconMap[iconKey] || '';
  if (!url) return '';
  return `
    <div class="exp-icon-wrap relative shrink-0 overflow-hidden" style="width:${size}px;height:${size}px;border:1px solid #d97706;background:#78350f;">
      <img src="${url}" alt="${escapeHtml(altText)}" loading="lazy" data-exp-skill-key="${iconKey}" data-cand-idx="0" onerror="window.handleExpertSkillIconError(this)" class="w-full h-full object-cover block" />
    </div>
  `;
}

function renderFcBuildingIcon(building, curTier) {
  const tierKey = curTier > 0 ? `${building.id}:fc${curTier}` : null;
  const fcKey = (tierKey && fcBuildingIconMap[tierKey]) ? tierKey : building.id;
  const url = fcBuildingIconMap[fcKey] || '';
  if (!url) return '';
  return `
    <div class="fc-icon-wrap relative shrink-0 overflow-hidden t-panel" style="width:48px;height:48px;border:1px solid var(--border-strong);">
      <img src="${url}" alt="${escapeHtml(building.name)}" loading="lazy" data-fc-key="${fcKey}" data-cand-idx="0" onerror="window.handleFcBuildingIconError(this)" class="w-full h-full object-contain block" />
    </div>
  `;
}

function renderHeroGearIcon(troop, slot, rarity, isLegendary, size = 38) {
  const effRarity = isLegendary ? 'Legendary' : rarity;
  const keyOrder = [
    `${troop}:${slot.id}:${effRarity}`,
    `${slot.id}:${effRarity}`,
    `${troop}:${slot.id}`,
    slot.id
  ];
  if (isLegendary) {
    keyOrder.push(`${troop}:${slot.id}:Mythic`, `${slot.id}:Mythic`);
  }
  keyOrder.push(`${troop}:${slot.id}:_any`, `${slot.id}:_any`);

  let hgKey = null;
  for (const k of keyOrder) {
    if (heroGearIconMap[k]) {
      hgKey = k;
      break;
    }
  }
  if (!hgKey) return '';
  const url = heroGearIconMap[hgKey];
  const borderColors = {
    Uncommon: '#15803d',
    Rare: '#1d4ed8',
    Epic: '#6d28d9',
    Mythic: '#b45309',
    Legendary: '#b91c1c'
  };
  const borderColor = borderColors[effRarity] || 'var(--border-strong)';
  return `
    <div class="hg-icon-wrap relative shrink-0 overflow-hidden t-panel" style="width:${size}px;height:${size}px;border:1.5px solid ${borderColor};">
      <img src="${url}" alt="${escapeHtml(getHeroGearPieceName(troop, slot))}" loading="lazy" data-hg-key="${hgKey}" data-cand-idx="0" onerror="window.handleHeroGearIconError(this)" class="w-full h-full object-contain block" />
    </div>
  `;
}

function renderChiefGearIcon(slot, rarity = null, size = 40) {
  const rKey = rarity && rarity !== 'None' ? `${slot.id}:${rarity}` : null;
  const cgKey = (rKey && chiefGearIconMap[rKey]) ? rKey : slot.id;
  const url = chiefGearIconMap[cgKey] || '';
  if (!url) return '';
  const borderColors = {
    Common: '#15803d',
    Rare: '#1d4ed8',
    Epic: '#6d28d9',
    Mythic: '#b45309',
    Legendary: '#b91c1c'
  };
  const borderColor = (rarity && borderColors[rarity]) || 'var(--border-strong)';
  return `
    <div class="cg-icon-wrap relative shrink-0 overflow-hidden t-panel" style="width:${size}px;height:${size}px;border:1.5px solid ${borderColor};">
      <img src="${url}" alt="${escapeHtml(slot.name)}" loading="lazy" data-cg-key="${cgKey}" data-cand-idx="0" onerror="window.handleChiefGearIconError(this)" class="w-full h-full object-contain block" />
    </div>
  `;
}

function renderChiefCharmIcon(troop, step, size = 22) {
  const lvMatch = step && step.label ? /^Lv\.\s*(\d+)/i.exec(step.label) : null;
  const lv = lvMatch ? Number(lvMatch[1]) : 0;
  let ccKey = null;
  if (lv > 0 && chiefCharmIconMap[`${troop}:lv${lv}`]) ccKey = `${troop}:lv${lv}`;
  else if (lv > 0 && chiefCharmIconMap[`lv${lv}`]) ccKey = `lv${lv}`;
  else if (chiefCharmIconMap[troop]) ccKey = troop;
  if (!ccKey) return '';
  const url = chiefCharmIconMap[ccKey] || '';
  if (!url) return '';
  return `
    <div class="cc-icon-wrap relative shrink-0 overflow-hidden t-panel" style="width:${size}px;height:${size}px;border:1px solid var(--border-strong);">
      <img src="${url}" alt="${escapeHtml(troop)} Charm" loading="lazy" data-cc-key="${ccKey}" data-cand-idx="0" onerror="window.handleChiefCharmIconError(this)" class="w-full h-full object-contain block" />
    </div>
  `;
}

function renderCharmMaterialIcon(matKey, label, size = 20) {
  const url = charmMaterialIconMap[matKey] || '';
  if (!url) return '';
  return `
    <span class="cm-icon-wrap relative inline-block shrink-0 overflow-hidden t-panel align-middle" style="width:${size}px;height:${size}px;border:1px solid var(--border-strong);">
      <img src="${url}" alt="${escapeHtml(label)}" loading="lazy" data-cm-key="${matKey}" data-cand-idx="0" onerror="window.handleCharmMaterialIconError(this)" class="w-full h-full object-contain block" />
    </span>
  `;
}

function renderGearMaterialIcon(matKey, label, size = 20) {
  const url = gearMaterialIconMap[matKey] || '';
  if (!url) return '';
  return `
    <span class="gm-icon-wrap relative inline-block shrink-0 overflow-hidden t-panel align-middle" style="width:${size}px;height:${size}px;border:1px solid var(--border-strong);">
      <img src="${url}" alt="${escapeHtml(label)}" loading="lazy" data-gm-key="${matKey}" data-cand-idx="0" onerror="window.handleGearMaterialIconError(this)" class="w-full h-full object-contain block" />
    </span>
  `;
}

function getFcMaterialIconUrl(matKey) {
  return fcMaterialIconMap[matKey] || itemIconMap[matKey] || '';
}

function renderFcMaterialIcon(matKey, label, size = 20) {
  const url = getFcMaterialIconUrl(matKey);
  if (!url) return '';
  return `
    <span class="fcm-icon-wrap relative inline-block shrink-0 overflow-hidden t-panel align-middle" style="width:${size}px;height:${size}px;border:1px solid var(--border-strong);">
      <img src="${url}" alt="${escapeHtml(label)}" loading="lazy" data-fcm-key="${matKey}" data-cand-idx="0" onerror="window.handleFcMaterialIconError(this)" class="w-full h-full object-contain block" />
    </span>
  `;
}

function getItemIconUrl(itemKey) {
  if (itemIconMap[itemKey]) return itemIconMap[itemKey];
  if (itemKey === 'fc' || itemKey === 'rfc' || itemKey === 'fcShards' || itemKey === 'steel') {
    return fcMaterialIconMap[itemKey] || '';
  }
  if (itemKey === 'alloy' || itemKey === 'solution' || itemKey === 'plans' || itemKey === 'amber') {
    return gearMaterialIconMap[itemKey] || '';
  }
  if (itemKey === 'charmGuides') return charmMaterialIconMap.guides || '';
  if (itemKey === 'charmDesigns') return charmMaterialIconMap.designs || '';
  if (itemKey === 'charmSecrets') return charmMaterialIconMap.secrets || '';
  return '';
}

function renderItemIcon(itemKey, label, size = 22) {
  const url = getItemIconUrl(itemKey);
  if (!url) return '';
  return `
    <span class="item-icon-wrap relative inline-block shrink-0 overflow-hidden t-panel align-middle" style="width:${size}px;height:${size}px;border:1px solid var(--border-strong);">
      <img src="${url}" alt="${escapeHtml(label)}" loading="lazy" data-item-key="${itemKey}" data-cand-idx="0" onerror="window.handleItemIconError(this)" class="w-full h-full object-contain block" />
    </span>
  `;
}

function renderWaNodeIcon(branch, node) {
  const waKey = `${branch}:${node.id}`;
  const url = waIconMap[waKey] || '';
  if (!url) return '';
  const name = (node.names && node.names[branch]) || node.id;
  return `
    <div class="wa-icon-wrap relative shrink-0 overflow-hidden t-panel" style="width:42px;height:42px;border:1px solid var(--border-strong);">
      <img src="${url}" alt="${escapeHtml(name)}" loading="lazy" data-wa-key="${waKey}" data-cand-idx="0" onerror="window.handleWaIconError(this)" class="w-full h-full object-cover block" />
    </div>
  `;
}

/* =========================================================================
   3. PRIVATE LOCAL STATE & STORAGE
   ========================================================================= */
const STORAGE_KEY = 'wos_heroes_planner_v3';

function createEmptyGearSet(id, name) {
  const pieces = {};
  for (const troop of GEAR_TROOPS) {
    pieces[troop] = {};
    for (const slot of GEAR_SLOTS) {
      pieces[troop][slot.id] = { rarity: 'Mythic', isLegendary: false, curLvl: 1, tgtLvl: 1, curMastery: 0, curMasterySub: 0, tgtMastery: 0, tgtMasterySub: 0 };
    }
  }
  return { id, name, pieces };
}

function createEmptyChiefGear() {
  return {
    coat: { cur: 0, tgt: 0 },
    pants: { cur: 0, tgt: 0 },
    cap: { cur: 0, tgt: 0 },
    watch: { cur: 0, tgt: 0 },
    belt: { cur: 0, tgt: 0 },
    weapon: { cur: 0, tgt: 0 }
  };
}

function createEmptyChiefGearExchange() {
  return {
    open: false,
    syncNeeded: true,
    p2a: 0,
    p2s: 0,
    p2al: 0,
    s2p: 0,
    s2al: 0,
    al2p: 0,
    al2s: 0
  };
}

function createEmptyChiefCharms() {
  const out = {};
  for (const grp of CHIEF_GEAR_GROUPS) {
    for (const s of grp.slots) {
      out[s.id] = [{ cur: 0, tgt: 0 }, { cur: 0, tgt: 0 }, { cur: 0, tgt: 0 }];
    }
  }
  return out;
}

function createEmptyChiefCharmExchange() {
  return {
    open: false,
    syncNeeded: true,
    g2d: 0,
    d2g: 0,
    g2s: 0,
    d2s: 0
  };
}

function createEmptyPets() {
  const out = {};
  for (const pet of PETS) {
    out[pet.id] = { cur: 0, tgt: 0, curSkill: 0, tgtSkill: 0 };
  }
  return out;
}

function createEmptyFcBuildings() {
  const buildings = {};
  for (const b of FC_BUILDINGS) {
    buildings[b.id] = { cur: 0, tgt: 0 };
  }
  return {
    speedBonusPct: 0,
    rfcOpen: false,
    rfcPlanner: {
      syncNeeded: true,
      desiredRfc: 0,
      days: 28
    },
    buildings
  };
}

function createEmptyExperts() {
  const items = {};
  for (const e of EXPERTS) {
    items[e.id] = {
      curRel: 0,
      tgtRel: 0,
      curAff: 0,
      tgtAff: 0,
      skills: e.skills.map(() => ({ cur: 0, tgt: 0 }))
    };
  }
  return { items };
}

function createEmptyWarAcademy() {
  const branches = {};
  for (const br of WA_BRANCHES) {
    branches[br] = {};
    for (const node of WA_NODE_TEMPLATES) {
      branches[br][node.id] = { cur: 0, tgt: 0 };
    }
  }
  return {
    tier: 't11',
    activeBranch: 'Infantry',
    scope: 'active',
    speedBonusPct: 0,
    converterOpen: false,
    converter: {
      steelAmt: 0,
      fcAmt: 0,
      syncNeeded: true,
      desiredShards: 0,
      steelPerDay: 100,
      fcBudget: 0
    },
    branches
  };
}

function createEmptyInventory() {
  const genWidgets = {};
  for (let s = 1; s <= 18; s++) genWidgets['S' + s] = 0;
  return {
    xp: 0,
    xp1k: 0,
    xp5k: 0,
    xp10k: 0,
    xp50k: 0,
    genShards: { Rare: 0, Epic: 0, Mythic: 0 },
    explBooks: { Rare: 0, Epic: 0, Mythic: 0 },
    expdBooks: { Rare: 0, Epic: 0, Mythic: 0 },
    genWidgets,
    heroShards: {},
    heroWidgets: {},
    gear: { xp: 0, comp10: 0, comp100: 0, grey: 0, green: 0, blue: 0, purple: 0, stones: 0, mithril: 0, mythicGear: 0 },
    chiefGear: { alloy: 0, solution: 0, plans: 0, amber: 0, matChests: 0 },
    chiefCharms: { guides: 0, designs: 0, secrets: 0 },
    pets: { food: 0, manuals: 0, potions: 0, serums: 0 },
    fc: { fc: 0, rfc: 0 },
    experts: { compass: 0, heart: 0, sail: 0, commonSigils: 0, books: 0, specificSigils: {} },
    warAcademy: { fcShards: 0, steel: 0 },
    chests: { warChant: 0, warChantChoice: 'charmGuides', petAdv: 0, petAdvChoice: 'manuals' }
  };
}

function createDefaultHeroProgress(hero) {
  return {
    level: 1,
    levelTgt: null,
    stars: null,
    tier: 'T0',
    shardTgt: null,
    expl: Array(hero.explSlots).fill(1),
    explTgt: null,
    expd: Array(hero.expdSlots).fill(1),
    expdTgt: null,
    widget: hero.hasWidget ? 0 : null,
    widgetTgt: null
  };
}

function createDefaultState() {
  return {
    theme: 'light',
    seasonCap: 18,
    heroes: {},
    inventory: createEmptyInventory(),
    gearSets: [createEmptyGearSet('set_1', 'Main March Set')],
    activeGearSetId: 'set_1',
    gearScope: 'active',
    chiefGear: createEmptyChiefGear(),
    chiefGearExchange: createEmptyChiefGearExchange(),
    chiefCharms: createEmptyChiefCharms(),
    chiefCharmExchange: createEmptyChiefCharmExchange(),
    pets: createEmptyPets(),
    fcBuildings: createEmptyFcBuildings(),
    experts: createEmptyExperts(),
    warAcademy: createEmptyWarAcademy(),
    ui: {
      activeTab: 'roster',
      selectedHeroId: HEROES[0].id,
      selectedExpertId: EXPERTS[0].id,
      rosterSearch: '',
      rosterGen: 'All',
      rosterRarity: 'All',
      rosterTroop: 'All',
      rosterStatus: 'All',
      rosterSort: 'gen_asc',
      upgMode: 'planned',
      upgSearch: '',
      upgGen: 'All',
      upgTroop: 'All',
      upgOnlyPlanned: false,
      invSubTab: 'resources',
      invSearch: '',
      invGen: 'All',
      invOnlyOwned: false,
      invWidgetSearch: '',
      invWidgetGen: 'All',
      invWidgetOnlyOwned: false
    }
  };
}

function normalizeInventory(raw) {
  const base = createEmptyInventory();
  if (!raw || typeof raw !== 'object') return base;
  base.xp = Math.max(0, Number(raw.xp) || 0);
  base.xp1k = Math.max(0, Number(raw.xp1k) || 0);
  base.xp5k = Math.max(0, Number(raw.xp5k) || 0);
  base.xp10k = Math.max(0, Number(raw.xp10k) || 0);
  base.xp50k = Math.max(0, Number(raw.xp50k) || 0);
  for (const r of ['Rare', 'Epic', 'Mythic']) {
    base.genShards[r] = Math.max(0, Number(raw.genShards && raw.genShards[r]) || 0);
    base.explBooks[r] = Math.max(0, Number(raw.explBooks && raw.explBooks[r]) || 0);
    base.expdBooks[r] = Math.max(0, Number(raw.expdBooks && raw.expdBooks[r]) || 0);
  }
  for (let s = 1; s <= 18; s++) {
    const k = 'S' + s;
    base.genWidgets[k] = Math.max(0, Number(raw.genWidgets && raw.genWidgets[k]) || 0);
  }
  if (raw.heroShards && typeof raw.heroShards === 'object') {
    for (const [k, v] of Object.entries(raw.heroShards)) {
      const n = Math.max(0, Number(v) || 0);
      if (n > 0) base.heroShards[k] = n;
    }
  }
  if (raw.heroWidgets && typeof raw.heroWidgets === 'object') {
    for (const [k, v] of Object.entries(raw.heroWidgets)) {
      const n = Math.max(0, Number(v) || 0);
      if (n > 0) base.heroWidgets[k] = n;
    }
  }
  if (raw.gear && typeof raw.gear === 'object') {
    base.gear.xp = Math.max(0, Number(raw.gear.xp) || 0);
    base.gear.comp10 = Math.max(0, Number(raw.gear.comp10) || 0);
    base.gear.comp100 = Math.max(0, Number(raw.gear.comp100) || 0);
    base.gear.grey = Math.max(0, Number(raw.gear.grey) || 0);
    base.gear.green = Math.max(0, Number(raw.gear.green) || 0);
    base.gear.blue = Math.max(0, Number(raw.gear.blue) || 0);
    base.gear.purple = Math.max(0, Number(raw.gear.purple) || 0);
    base.gear.stones = Math.max(0, Number(raw.gear.stones) || 0);
    base.gear.mithril = Math.max(0, Number(raw.gear.mithril) || 0);
    base.gear.mythicGear = Math.max(0, Number(raw.gear.mythicGear) || 0);
  }
  if (raw.chiefGear && typeof raw.chiefGear === 'object') {
    base.chiefGear.alloy = Math.max(0, Number(raw.chiefGear.alloy) || 0);
    base.chiefGear.solution = Math.max(0, Number(raw.chiefGear.solution) || 0);
    base.chiefGear.plans = Math.max(0, Number(raw.chiefGear.plans) || 0);
    base.chiefGear.amber = Math.max(0, Number(raw.chiefGear.amber) || 0);
    base.chiefGear.matChests = Math.max(0, Number(raw.chiefGear.matChests) || 0);
  }
  if (raw.chiefCharms && typeof raw.chiefCharms === 'object') {
    base.chiefCharms.guides = Math.max(0, Number(raw.chiefCharms.guides) || 0);
    base.chiefCharms.designs = Math.max(0, Number(raw.chiefCharms.designs) || 0);
    base.chiefCharms.secrets = Math.max(0, Number(raw.chiefCharms.secrets) || 0);
  }
  if (raw.pets && typeof raw.pets === 'object') {
    base.pets.food = Math.max(0, Number(raw.pets.food) || 0);
    base.pets.manuals = Math.max(0, Number(raw.pets.manuals) || 0);
    base.pets.potions = Math.max(0, Number(raw.pets.potions) || 0);
    base.pets.serums = Math.max(0, Number(raw.pets.serums) || 0);
  }
  if (raw.fc && typeof raw.fc === 'object') {
    base.fc.fc = Math.max(0, Number(raw.fc.fc) || 0);
    base.fc.rfc = Math.max(0, Number(raw.fc.rfc) || 0);
  }
  if (raw.experts && typeof raw.experts === 'object') {
    base.experts.compass = Math.max(0, Number(raw.experts.compass) || 0);
    base.experts.heart = Math.max(0, Number(raw.experts.heart) || 0);
    base.experts.sail = Math.max(0, Number(raw.experts.sail) || 0);
    base.experts.commonSigils = Math.max(0, Number(raw.experts.commonSigils) || 0);
    base.experts.books = Math.max(0, Number(raw.experts.books) || 0);
    if (raw.experts.specificSigils && typeof raw.experts.specificSigils === 'object') {
      for (const [k, v] of Object.entries(raw.experts.specificSigils)) {
        const n = Math.max(0, Number(v) || 0);
        if (n > 0) base.experts.specificSigils[k] = n;
      }
    }
  }
  if (raw.warAcademy && typeof raw.warAcademy === 'object') {
    base.warAcademy.fcShards = Math.max(0, Number(raw.warAcademy.fcShards) || 0);
    base.warAcademy.steel = Math.max(0, Number(raw.warAcademy.steel) || 0);
  }
  if (raw.chests && typeof raw.chests === 'object') {
    const validWc = ['charmGuides', 'charmDesigns', 'designPlans', 'stones', 'gearXp', 'mythicShards'];
    const validPa = ['manuals', 'potions', 'serums'];
    base.chests.warChant = Math.max(0, Number(raw.chests.warChant) || 0);
    base.chests.warChantChoice = validWc.includes(raw.chests.warChantChoice) ? raw.chests.warChantChoice : 'charmGuides';
    base.chests.petAdv = Math.max(0, Number(raw.chests.petAdv) || 0);
    base.chests.petAdvChoice = validPa.includes(raw.chests.petAdvChoice) ? raw.chests.petAdvChoice : 'manuals';
  }
  return base;
}

function normalizeChiefGear(raw) {
  const base = createEmptyChiefGear();
  if (!raw || typeof raw !== 'object') return base;
  for (const k of Object.keys(base)) {
    const item = raw[k];
    if (item && typeof item === 'object') {
      const cur = Math.min(CG_MAX_IDX, Math.max(0, Number(item.cur) || 0));
      const tgt = Math.min(CG_MAX_IDX, Math.max(cur, Number(item.tgt) || 0));
      base[k] = { cur, tgt };
    }
  }
  return base;
}

function normalizeChiefGearExchange(raw) {
  const base = createEmptyChiefGearExchange();
  if (!raw || typeof raw !== 'object') return base;
  base.open = raw.open === true;
  base.syncNeeded = raw.syncNeeded !== false;
  for (const k of ['p2a', 'p2s', 'p2al', 's2p', 's2al', 'al2p', 'al2s']) {
    base[k] = Math.max(0, Number(raw[k]) || 0);
  }
  return base;
}

function normalizeChiefCharms(raw) {
  const base = createEmptyChiefCharms();
  if (!raw || typeof raw !== 'object') return base;
  for (const k of Object.keys(base)) {
    if (Array.isArray(raw[k])) {
      base[k] = [0, 1, 2].map(i => {
        const item = raw[k][i];
        if (!item || typeof item !== 'object') return { cur: 0, tgt: 0 };
        const cur = Math.min(CC_MAX_IDX, Math.max(0, Number(item.cur) || 0));
        const tgt = Math.min(CC_MAX_IDX, Math.max(cur, Number(item.tgt) || 0));
        return { cur, tgt };
      });
    }
  }
  return base;
}

function normalizeChiefCharmExchange(raw) {
  const base = createEmptyChiefCharmExchange();
  if (!raw || typeof raw !== 'object') return base;
  base.open = raw.open === true;
  base.syncNeeded = raw.syncNeeded !== false;
  base.g2d = Math.max(0, Number(raw.g2d) || 0);
  base.d2g = Math.max(0, Number(raw.d2g) || 0);
  base.g2s = Math.max(0, Number(raw.g2s) || 0);
  base.d2s = Math.max(0, Number(raw.d2s) || 0);
  return base;
}

function getPetLevelRange(skillLv, maxLv) {
  const maxAdv = Math.floor(maxLv / 10);
  const s = Math.min(maxAdv, Math.max(0, Number(skillLv) || 0));
  if (s === 0) return { min: 0, max: 10 };
  if (s >= maxAdv) return { min: maxLv, max: maxLv };
  return { min: s * 10, max: (s + 1) * 10 };
}

function normalizePets(raw) {
  const base = createEmptyPets();
  if (!raw || typeof raw !== 'object') return base;
  for (const pet of PETS) {
    const maxLv = PET_RARITY_DATA[pet.rarity].maxLv;
    const maxAdv = Math.floor(maxLv / 10);
    const item = raw[pet.id];
    if (item && typeof item === 'object') {
      const rawCur = Math.min(maxLv, Math.max(0, Number(item.cur) || 0));
      const rawTgt = Math.min(maxLv, Math.max(rawCur, Number(item.tgt) || 0));

      const inferredCurSkill = rawCur === 0 ? 0 : Math.min(maxAdv - 1, Math.floor((rawCur - 1) / 10));
      const curSkill = item.curSkill !== undefined
        ? Math.min(maxAdv, Math.max(0, Number(item.curSkill) || 0))
        : inferredCurSkill;
      const curRange = getPetLevelRange(curSkill, maxLv);
      const cur = Math.min(curRange.max, Math.max(curRange.min, rawCur));

      const inferredTgtSkill = rawTgt === 0 ? curSkill : Math.max(curSkill, Math.min(maxAdv - 1, Math.floor((rawTgt - 1) / 10)));
      const tgtSkill = item.tgtSkill !== undefined
        ? Math.min(maxAdv, Math.max(curSkill, Number(item.tgtSkill) || 0))
        : inferredTgtSkill;
      const tgtRange = getPetLevelRange(tgtSkill, maxLv);
      const tgt = Math.min(tgtRange.max, Math.max(Math.max(cur, tgtRange.min), rawTgt));

      base[pet.id] = { cur, tgt, curSkill, tgtSkill };
    }
  }
  return base;
}

function clampSpeedPct(val) {
  const n = Number(val);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.round(Math.min(1000, n) * 100) / 100;
}

function normalizeFcBuildings(raw) {
  const base = createEmptyFcBuildings();
  if (!raw || typeof raw !== 'object') return base;
  base.speedBonusPct = clampSpeedPct(raw.speedBonusPct);
  base.rfcOpen = raw.rfcOpen === true;
  if (raw.rfcPlanner && typeof raw.rfcPlanner === 'object') {
    base.rfcPlanner.syncNeeded = raw.rfcPlanner.syncNeeded !== false;
    base.rfcPlanner.desiredRfc = Math.max(0, Number(raw.rfcPlanner.desiredRfc) || 0);
    base.rfcPlanner.days = Math.min(365, Math.max(1, Math.round(Number(raw.rfcPlanner.days) || 28)));
  }
  const src = raw.buildings && typeof raw.buildings === 'object' ? raw.buildings : {};
  for (const b of FC_BUILDINGS) {
    const item = src[b.id];
    if (item && typeof item === 'object') {
      const cur = Math.min(b.maxIdx, Math.max(0, Number(item.cur) || 0));
      const tgt = Math.min(b.maxIdx, Math.max(cur, Number(item.tgt) || 0));
      base.buildings[b.id] = { cur, tgt };
    }
  }
  return base;
}

function getExpertAffinityRange(relIdx) {
  const r = Math.min(10, Math.max(0, Number(relIdx) || 0));
  const cfg = EXP_RELATIONSHIP_LEVELS[r];
  return { min: cfg.minLv, max: cfg.maxLv };
}

function normalizeExperts(raw) {
  const base = createEmptyExperts();
  if (!raw || typeof raw !== 'object') return base;
  const src = raw.items && typeof raw.items === 'object' ? raw.items : {};
  for (const e of EXPERTS) {
    const it = src[e.id];
    if (it && typeof it === 'object') {
      const rawCurAff = Math.min(100, Math.max(0, Number(it.curAff) || 0));
      const rawTgtAff = Math.min(100, Math.max(rawCurAff, Number(it.tgtAff) || 0));

      const inferredCurRel = rawCurAff === 0 ? 0 : (rawCurAff >= 100 ? 10 : Math.floor(rawCurAff / 10));
      const curRel = it.curRel !== undefined
        ? Math.min(10, Math.max(0, Number(it.curRel) || 0))
        : inferredCurRel;
      const curRange = getExpertAffinityRange(curRel);
      const curAff = Math.min(curRange.max, Math.max(curRange.min, rawCurAff));

      const inferredTgtRel = Math.max(curRel, rawTgtAff === 0 ? 0 : (rawTgtAff >= 100 ? 10 : Math.floor(rawTgtAff / 10)));
      const tgtRel = it.tgtRel !== undefined
        ? Math.min(10, Math.max(curRel, Number(it.tgtRel) || 0))
        : inferredTgtRel;
      const tgtRange = getExpertAffinityRange(tgtRel);
      const tgtAff = Math.min(tgtRange.max, Math.max(Math.max(curAff, tgtRange.min), rawTgtAff));

      const skills = e.skills.map((sk, idx) => {
        if (Array.isArray(it.skills) && it.skills[idx] && typeof it.skills[idx] === 'object') {
          const cur = Math.min(sk.maxLv, Math.max(0, Number(it.skills[idx].cur) || 0));
          const tgt = Math.min(sk.maxLv, Math.max(cur, Number(it.skills[idx].tgt) || 0));
          return { cur, tgt };
        }
        // Migrate legacy single curSkill/tgtSkill smoothly
        const legCur = Math.min(sk.maxLv, Math.max(0, Number(it.curSkill) || 0));
        const legTgt = Math.min(sk.maxLv, Math.max(legCur, Number(it.tgtSkill) || 0));
        return { cur: legCur, tgt: legTgt };
      });
      base.items[e.id] = { curRel, tgtRel, curAff, tgtAff, skills };
    }
  }
  return base;
}

function normalizeWarAcademy(raw) {
  const base = createEmptyWarAcademy();
  if (!raw || typeof raw !== 'object') return base;
  base.tier = raw.tier === 't12' ? 't12' : 't11';
  base.activeBranch = WA_BRANCHES.includes(raw.activeBranch) ? raw.activeBranch : 'Infantry';
  base.scope = raw.scope === 'all' ? 'all' : 'active';
  base.speedBonusPct = clampSpeedPct(raw.speedBonusPct);
  base.converterOpen = raw.converterOpen === true;
  if (raw.converter && typeof raw.converter === 'object') {
    base.converter.steelAmt = Math.max(0, Number(raw.converter.steelAmt) || 0);
    base.converter.fcAmt = Math.max(0, Number(raw.converter.fcAmt) || 0);
    base.converter.syncNeeded = raw.converter.syncNeeded !== false;
    base.converter.desiredShards = Math.max(0, Number(raw.converter.desiredShards) || 0);
    base.converter.steelPerDay = raw.converter.steelPerDay !== undefined
      ? Math.min(100, Math.max(0, Number(raw.converter.steelPerDay) || 0))
      : 100;
    base.converter.fcBudget = Math.max(0, Number(raw.converter.fcBudget) || 0);
  }
  const src = raw.branches && typeof raw.branches === 'object' ? raw.branches : {};
  for (const br of WA_BRANCHES) {
    const brSrc = src[br] && typeof src[br] === 'object' ? src[br] : {};
    for (const node of WA_NODE_TEMPLATES) {
      const it = brSrc[node.id];
      if (it && typeof it === 'object') {
        const cur = Math.min(node.maxLv, Math.max(0, Number(it.cur) || 0));
        const tgt = Math.min(node.maxLv, Math.max(cur, Number(it.tgt) || 0));
        base.branches[br][node.id] = { cur, tgt };
      }
    }
  }
  return base;
}

function loadState() {
  const def = createDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem('wos_heroes_planner_v2');
    if (!raw) return def;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return def;

    const merged = {
      ...def,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      seasonCap: Math.min(18, Math.max(1, Number(parsed.seasonCap) || 18)),
      heroes: (parsed.heroes && typeof parsed.heroes === 'object') ? parsed.heroes : {},
      inventory: normalizeInventory(parsed.inventory),
      gearSets: (Array.isArray(parsed.gearSets) && parsed.gearSets.length > 0) ? parsed.gearSets : def.gearSets,
      activeGearSetId: parsed.activeGearSetId || def.activeGearSetId,
      gearScope: parsed.gearScope === 'all' ? 'all' : 'active',
      chiefGear: normalizeChiefGear(parsed.chiefGear),
      chiefGearExchange: normalizeChiefGearExchange(parsed.chiefGearExchange),
      chiefCharms: normalizeChiefCharms(parsed.chiefCharms),
      chiefCharmExchange: normalizeChiefCharmExchange(parsed.chiefCharmExchange),
      pets: normalizePets(parsed.pets),
      fcBuildings: normalizeFcBuildings(parsed.fcBuildings),
      experts: normalizeExperts(parsed.experts),
      warAcademy: normalizeWarAcademy(parsed.warAcademy),
      ui: { ...def.ui, ...(parsed.ui && typeof parsed.ui === 'object' ? parsed.ui : {}) }
    };
    if (!merged.gearSets.some(s => s.id === merged.activeGearSetId)) {
      merged.activeGearSetId = merged.gearSets[0].id;
    }
    return merged;
  } catch (e) {
    return def;
  }
}

let state = loadState();

function saveState() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function getHeroSkillUnlockInfo(hero, stars) {
  const explSlots = hero.explSlots ?? hero.skillSlots;
  const expdSlots = hero.expdSlots ?? hero.skillSlots;
  const totalSlots = explSlots + expdSlots;
  const s = (stars === null || stars === undefined || stars === '') ? -1 : Math.min(5, Math.max(0, Number(stars)));
  if (s < 1) {
    return { unlockedSlots: 0, totalSlots, unlockedExpl: 0, unlockedExpd: 0, maxSkillLv: 0 };
  }
  const unlockedExpl = Math.min(explSlots, s + 1);
  const unlockedExpd = Math.min(expdSlots, s + 1);
  return {
    unlockedSlots: unlockedExpl + unlockedExpd,
    totalSlots,
    unlockedExpl,
    unlockedExpd,
    maxSkillLv: Math.min(5, s + 1)
  };
}

function getHeroTargetStars(p) {
  const curS = (p.stars === null || p.stars === undefined || p.stars === '') ? -1 : Math.min(5, Math.max(0, Number(p.stars)));
  let tgtS = curS;
  if (p.shardTgt && SHARD_INDEX[p.shardTgt] !== undefined) {
    const step = SHARD_STEPS[SHARD_INDEX[p.shardTgt]];
    if (step && step[1] > tgtS) tgtS = step[1];
  }
  return tgtS;
}

function getSkillUnlockReqStar(slotIdx) {
  return slotIdx <= 1 ? 1 : slotIdx;
}

function getHeroProgress(heroId) {
  const hero = HERO_MAP[heroId];
  const base = createDefaultHeroProgress(hero);
  const saved = state.heroes[heroId];
  if (!saved) return base;

  const stars = (saved.stars === null || saved.stars === undefined || saved.stars === '')
    ? null
    : Math.min(5, Math.max(0, Number(saved.stars)));
  const shardTgt = saved.shardTgt && SHARD_INDEX[saved.shardTgt] !== undefined ? saved.shardTgt : null;

  const curUnlock = getHeroSkillUnlockInfo(hero, stars);
  const tgtStars = getHeroTargetStars({ stars, shardTgt });
  const tgtUnlock = getHeroSkillUnlockInfo(hero, tgtStars < 0 ? null : tgtStars);

  const expl = Array.isArray(saved.expl) ? saved.expl.slice(0, hero.explSlots) : base.expl.slice();
  while (expl.length < hero.explSlots) expl.push(1);
  const expd = Array.isArray(saved.expd) ? saved.expd.slice(0, hero.expdSlots) : base.expd.slice();
  while (expd.length < hero.expdSlots) expd.push(1);

  const clampSkillArr = (arr, unlockedCount) => arr.map((v, idx) => {
    if (idx >= unlockedCount || curUnlock.maxSkillLv < 1) return 1;
    return Math.min(curUnlock.maxSkillLv, Math.max(1, Number(v) || 1));
  });

  const clampSkillTgt = raw => {
    if (!raw || tgtUnlock.maxSkillLv < 1) return null;
    return Math.min(tgtUnlock.maxSkillLv, Math.max(1, Number(raw)));
  };

  return {
    level: Math.min(80, Math.max(1, Number(saved.level) || 1)),
    levelTgt: saved.levelTgt ? Math.min(80, Math.max(1, Number(saved.levelTgt))) : null,
    stars,
    tier: saved.tier && /^T[0-5]$/.test(saved.tier) ? saved.tier : 'T0',
    shardTgt,
    expl: clampSkillArr(expl, curUnlock.unlockedExpl),
    explTgt: clampSkillTgt(saved.explTgt),
    expd: clampSkillArr(expd, curUnlock.unlockedExpd),
    expdTgt: clampSkillTgt(saved.expdTgt),
    widget: hero.hasWidget
      ? ((stars !== null && stars >= 1) ? Math.min(10, Math.max(0, Number(saved.widget) || 0)) : 0)
      : null,
    widgetTgt: (hero.hasWidget && tgtStars >= 1 && saved.widgetTgt !== null && saved.widgetTgt !== undefined && saved.widgetTgt !== '')
      ? Math.min(10, Math.max(0, Number(saved.widgetTgt)))
      : null
  };
}

function updateHeroProgress(heroId, updater) {
  const cur = getHeroProgress(heroId);
  const next = updater(cur);
  if (next.stars === 5) next.tier = 'T0';
  state.heroes[heroId] = next;
  saveState();
  renderActiveTab();
}

/* =========================================================================
   4. CALCULATIONS & FORMATTING HELPERS
   ========================================================================= */
function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function fmtNum(n) {
  return Math.round(Number(n) || 0).toLocaleString('en-US');
}

function fmtCompact(n) {
  const v = Number(n) || 0;
  if (v >= 1000000) return (v / 1000000).toFixed(2).replace(/\.00$/, '') + 'M';
  if (v >= 10000) return (v / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return fmtNum(v);
}

function fmtDuration(sec) {
  const raw = Number(sec) || 0;
  if (raw <= 0) return '0m';
  const totalMin = Math.max(1, Math.ceil((raw / 60) - 1e-9));
  const d = Math.floor(totalMin / 1440);
  const h = Math.floor((totalMin % 1440) / 60);
  const m = totalMin % 60;
  if (d > 0) return `${d}d ${h}h ${m}m`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2400);
}

function getTotalOwnedHeroXp(inv) {
  if (!inv) return 0;
  return (Number(inv.xp) || 0)
    + (Number(inv.xp1k) || 0) * 1000
    + (Number(inv.xp5k) || 0) * 5000
    + (Number(inv.xp10k) || 0) * 10000
    + (Number(inv.xp50k) || 0) * 50000;
}

function getSpareGearFodderXp(inv) {
  const g = inv && inv.gear;
  if (!g) return 0;
  return (Number(g.grey) || 0) * 10
    + (Number(g.green) || 0) * 30
    + (Number(g.blue) || 0) * 60
    + (Number(g.purple) || 0) * 150;
}

function getTotalOwnedGearXp(inv) {
  const g = inv && inv.gear;
  if (!g) return 0;
  const wc = getWarChantYield(inv);
  return (Number(g.xp) || 0)
    + (Number(g.comp10) || 0) * 10
    + (Number(g.comp100) || 0) * 100
    + getSpareGearFodderXp(inv)
    + wc.gearXp;
}

function getTotalOwnedPetFood(inv) {
  const p = inv && inv.pets;
  if (!p) return 0;
  return Number(p.food) || 0;
}

function getTotalOwnedExpertAffinity(inv) {
  const e = inv && inv.experts;
  if (!e) return 0;
  return (Number(e.compass) || 0) * 10
    + (Number(e.heart) || 0) * 100
    + (Number(e.sail) || 0) * 1000;
}

function getEffectiveChiefGearOwned(inv) {
  const cg = (inv && inv.chiefGear) || {};
  const chests = Math.max(0, Number(cg.matChests) || 0);
  const wc = getWarChantYield(inv);
  return {
    alloy: (Number(cg.alloy) || 0) + chests * 400,
    solution: (Number(cg.solution) || 0) + chests * 4,
    plans: (Number(cg.plans) || 0) + chests * 1 + wc.designPlans,
    amber: Number(cg.amber) || 0,
    matChests: chests,
    wcPlans: wc.designPlans
  };
}

function getWarChantYield(inv) {
  const ch = (inv && inv.chests) || {};
  const qty = Math.max(0, Number(ch.warChant) || 0);
  const choice = ch.warChantChoice || 'charmGuides';
  return {
    qty,
    choice,
    charmGuides: choice === 'charmGuides' ? qty * 4 : 0,
    charmDesigns: choice === 'charmDesigns' ? qty * 4 : 0,
    designPlans: choice === 'designPlans' ? qty * 6 : 0,
    stones: choice === 'stones' ? qty * 3 : 0,
    gearXp: choice === 'gearXp' ? qty * 500 : 0,
    mythicShards: choice === 'mythicShards' ? qty * 2 : 0
  };
}

function getPetAdvChestYield(inv) {
  const ch = (inv && inv.chests) || {};
  const qty = Math.max(0, Number(ch.petAdv) || 0);
  const choice = ch.petAdvChoice || 'manuals';
  return {
    qty,
    choice,
    manuals: choice === 'manuals' ? qty * 7 : 0,
    potions: choice === 'potions' ? qty * 2 : 0,
    serums: choice === 'serums' ? qty * 1 : 0
  };
}

function getVisibleSections() {
  return SECTIONS.filter(s => s.minSeason <= state.seasonCap);
}

function getAvailableHeroes() {
  return HEROES.filter(h => h.seasonNum === 0 || h.seasonNum <= state.seasonCap);
}

function getAvailableGenerations() {
  const gens = ['Rare', 'Epic', 'VIP'];
  for (let s = 1; s <= state.seasonCap; s++) gens.push('S' + s);
  return gens;
}

function getAvailablePets() {
  return PETS.filter(p => p.minSeason <= state.seasonCap);
}

function getAvailableExperts() {
  return EXPERTS.filter(e => e.minSeason <= state.seasonCap);
}

function formatStarsSummary(stars, tier) {
  if (stars === null || stars === undefined) return '○○○○○ (Locked)';
  const filled = '★'.repeat(stars);
  const empty = '☆'.repeat(5 - stars);
  return stars === 5 ? `${filled} (Max)` : `${filled}${empty} ${tier}`;
}

function renderStarsAndTiersVisual(stars, tier) {
  const isLocked = stars === null || stars === undefined;
  const filledStars = isLocked ? 0 : Math.min(5, Math.max(0, Number(stars) || 0));
  const tierNum = isLocked ? 0 : (filledStars === 5 ? 5 : Math.min(5, Math.max(0, parseInt(String(tier || 'T0').replace(/^T/i, ''), 10) || 0)));

  const starIcons = Array.from({ length: 5 }, (_, i) => {
    const filled = i < filledStars;
    return `<svg width="14" height="14" class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="${filled ? '#eab308' : 'none'}" stroke="${filled ? '#ca8a04' : 'var(--border-strong)'}" stroke-width="2" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
  }).join('');

  const tierCircles = Array.from({ length: 5 }, (_, i) => {
    const filled = !isLocked && i < tierNum;
    return `<svg width="10" height="10" class="w-2.5 h-2.5 shrink-0" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.5" fill="${filled ? '#eab308' : 'transparent'}" stroke="${filled ? '#ca8a04' : 'var(--border-strong)'}" stroke-width="1.6"></circle></svg>`;
  }).join('');

  const statusLabel = isLocked ? 'Locked' : (filledStars === 5 ? '5★ Max' : `${filledStars}★ ${tier}`);
  return `
    <div class="inline-flex items-center gap-2">
      <div class="inline-flex flex-col items-center gap-1" title="${statusLabel}">
        <div class="inline-flex items-center gap-0.5">${starIcons}</div>
        <div class="inline-flex items-center gap-1">${tierCircles}</div>
      </div>
      <span class="text-[10px] sm:text-[11px] font-bold t-muted">${statusLabel}</span>
    </div>
  `;
}

function calcHeroStats(hero, p) {
  const curXp = HERO_XP_CUM[p.level - 1];
  const maxXpRem = MAX_HERO_XP - curXp;
  const planXp = (p.levelTgt && p.levelTgt > p.level) ? (HERO_XP_CUM[p.levelTgt - 1] - curXp) : 0;

  const curShardIdx = p.stars === null ? -1 : (SHARD_INDEX[`${p.stars}${p.tier}`] ?? -1);
  const curShards = curShardIdx < 0 ? 0 : SHARD_CUMULATIVE[curShardIdx];
  const maxShardsRem = MAX_SHARDS - curShards;
  const tgtShardIdx = p.shardTgt ? (SHARD_INDEX[p.shardTgt] ?? -1) : -1;
  const planShards = tgtShardIdx > curShardIdx ? (SHARD_CUMULATIVE[tgtShardIdx] - curShards) : 0;

  const tgtStars = getHeroTargetStars(p);
  const tgtUnlock = getHeroSkillUnlockInfo(hero, tgtStars < 0 ? null : tgtStars);
  const effExplTgt = (p.explTgt && tgtUnlock.maxSkillLv > 0) ? Math.min(tgtUnlock.maxSkillLv, p.explTgt) : null;
  const effExpdTgt = (p.expdTgt && tgtUnlock.maxSkillLv > 0) ? Math.min(tgtUnlock.maxSkillLv, p.expdTgt) : null;

  const maxExplTotal = hero.explSlots * 165;
  let curExpl = 0, planExpl = 0;
  for (let i = 0; i < p.expl.length; i++) {
    const lv = p.expl[i];
    curExpl += SKILL_BOOKS_CUM[lv - 1];
    if (i < tgtUnlock.unlockedExpl && effExplTgt && effExplTgt > lv) {
      planExpl += SKILL_BOOKS_CUM[effExplTgt - 1] - SKILL_BOOKS_CUM[lv - 1];
    }
  }
  const maxExplRem = maxExplTotal - curExpl;

  const maxExpdTotal = hero.expdSlots * 165;
  let curExpd = 0, planExpd = 0;
  for (let i = 0; i < p.expd.length; i++) {
    const lv = p.expd[i];
    curExpd += SKILL_BOOKS_CUM[lv - 1];
    if (i < tgtUnlock.unlockedExpd && effExpdTgt && effExpdTgt > lv) {
      planExpd += SKILL_BOOKS_CUM[effExpdTgt - 1] - SKILL_BOOKS_CUM[lv - 1];
    }
  }
  const maxExpdRem = maxExpdTotal - curExpd;

  let curWid = 0, maxWidRem = 0, planWid = 0;
  if (hero.hasWidget) {
    const effCurWid = (p.stars !== null && p.stars >= 1) ? (p.widget || 0) : 0;
    curWid = WIDGET_CUM[effCurWid];
    maxWidRem = MAX_WIDGETS - curWid;
    if (tgtStars >= 1 && p.widgetTgt !== null && p.widgetTgt > effCurWid) {
      planWid = WIDGET_CUM[p.widgetTgt] - curWid;
    }
  }

  const parts = [
    curXp / MAX_HERO_XP,
    curShards / MAX_SHARDS,
    curExpl / maxExplTotal,
    curExpd / maxExpdTotal
  ];
  if (hero.hasWidget) parts.push(curWid / MAX_WIDGETS);
  const progressPct = Math.round((parts.reduce((a, b) => a + b, 0) / parts.length) * 100);
  const hasPlan = (planXp + planShards + planExpl + planExpd + planWid) > 0;

  return {
    curXp, maxXpRem, planXp,
    curShards, maxShardsRem, planShards,
    curExpl, maxExplRem, planExpl,
    curExpd, maxExpdRem, planExpd,
    curWid, maxWidRem, planWid,
    progressPct,
    hasPlan,
    isLocked: p.stars === null
  };
}

function getMasteryMaxSub(mainLv, maxMain) {
  if (mainLv < 4 || mainLv >= maxMain) return 0;
  return 4;
}

function getMasteryStepIdx(mainLv, subLv, maxMain = 20) {
  const m = Math.min(maxMain, Math.max(0, Number(mainLv) || 0));
  const s = Math.min(getMasteryMaxSub(m, maxMain), Math.max(0, Number(subLv) || 0));
  return MASTERY_STEP_INDEX[`${m}-${s}`] ?? 0;
}

function formatMasteryLabel(mainLv, subLv) {
  const m = Math.max(0, Number(mainLv) || 0);
  const s = Math.max(0, Number(subLv) || 0);
  if (m < 4) return `M${m}`;
  return `M${m}-${s}`;
}

function normalizeGearPiece(piece, redAllowed) {
  const validRarities = ['Uncommon', 'Rare', 'Epic', 'Mythic'];
  const rarity = validRarities.includes(piece && piece.rarity) ? piece.rarity : 'Mythic';
  const isMythic = rarity === 'Mythic';
  const inferredRed = piece && piece.isLegendary !== undefined
    ? !!piece.isLegendary
    : ((Number(piece && piece.curLvl) || 0) > 100 || (Number(piece && piece.tgtLvl) || 0) > 100);
  const isLegendary = isMythic && redAllowed && inferredRed;

  const minLvl = isLegendary ? 101 : 1;
  const maxLvl = isLegendary ? 200 : 100;
  const maxMast = isLegendary ? 20 : 10;
  const curLvl = Math.min(maxLvl, Math.max(minLvl, Number(piece && piece.curLvl) || minLvl));
  const tgtLvl = Math.min(maxLvl, Math.max(curLvl, Number(piece && piece.tgtLvl) || curLvl));

  const canCurMast = isMythic && curLvl >= 20;
  const canTgtMast = isMythic && tgtLvl >= 20;
  const curMastery = canCurMast ? Math.min(maxMast, Math.max(0, Number(piece && piece.curMastery) || 0)) : 0;
  const curMasterySub = canCurMast ? Math.min(getMasteryMaxSub(curMastery, maxMast), Math.max(0, Number(piece && piece.curMasterySub) || 0)) : 0;
  const curMastIdx = getMasteryStepIdx(curMastery, curMasterySub, maxMast);

  let tgtMastery = canTgtMast ? Math.min(maxMast, Math.max(curMastery, Number(piece && piece.tgtMastery) || 0)) : 0;
  let tgtMasterySub = canTgtMast ? Math.min(getMasteryMaxSub(tgtMastery, maxMast), Math.max(0, Number(piece && piece.tgtMasterySub) || 0)) : 0;
  if (canTgtMast && tgtMastery === curMastery && tgtMasterySub < curMasterySub) {
    tgtMasterySub = curMasterySub;
  }
  const tgtMastIdx = Math.max(curMastIdx, getMasteryStepIdx(tgtMastery, tgtMasterySub, maxMast));

  return {
    rarity, isMythic, isLegendary, minLvl, maxLvl, maxMast, curLvl, tgtLvl,
    canCurMast, canTgtMast,
    curMastery, curMasterySub, curMastIdx,
    tgtMastery, tgtMasterySub, tgtMastIdx
  };
}

function calcGearPieceCost(piece, redAllowed) {
  const n = normalizeGearPiece(piece, redAllowed);
  const xp = GEAR_XP_CUM[n.tgtLvl] - GEAR_XP_CUM[n.curLvl];
  const stones = n.isMythic ? (MASTERY_STEPS_CUM[n.tgtMastIdx].stones - MASTERY_STEPS_CUM[n.curMastIdx].stones) : 0;
  let mythicGear = n.isMythic ? (MASTERY_STEPS_CUM[n.tgtMastIdx].mythicGear - MASTERY_STEPS_CUM[n.curMastIdx].mythicGear) : 0;
  let mithril = 0;

  if (n.isLegendary) {
    if (n.curLvl <= 100 && n.tgtLvl > 100) mythicGear += 2;
    for (const g of RED_GATES) {
      if (n.curLvl < g.level && n.tgtLvl >= g.level) {
        mithril += g.mithril;
        mythicGear += g.mythicGear;
      }
    }
  }
  return { xp, stones, mithril, mythicGear };
}

function calcGearPieceStats(slotId, rarity, isLegendary, lvl, masteryMain, masterySub = 0) {
  const safeLv = Math.min(200, Math.max(0, Number(lvl) || 0));
  const maxMain = isLegendary ? 20 : 10;
  const safeStepIdx = (rarity === 'Mythic') ? getMasteryStepIdx(masteryMain, masterySub, maxMain) : 0;
  const mastStep = MASTERY_STEPS[safeStepIdx] || MASTERY_STEPS[0];
  const rMult = HERO_GEAR_RARITY_STAT_MULT[rarity] ?? 1.0;
  const basePct = Math.round(((HERO_GEAR_BASE_STATS[safeLv] || 0) * rMult) * 100) / 100;
  const masteryBonusPct = mastStep.bonusPct;
  const masteryMult = 1 + masteryBonusPct / 100;
  const totalPrimaryPct = Math.round((basePct * masteryMult) * 100) / 100;

  let expAtk = 0, expDef = 0, explHp = 0, explAtk = 0, explDef = 0;
  if (isLegendary && safeLv >= 120) {
    const gates = HERO_GEAR_EMPOWERMENT_BUFFS[slotId] || [];
    for (const g of gates) {
      if (safeLv >= g.level) {
        expAtk += g.expAtk;
        expDef += g.expDef;
        explHp += g.explHp;
        explAtk += g.explAtk;
        explDef += g.explDef;
      }
    }
  }
  return {
    basePct,
    mastery: mastStep.main,
    masterySub: mastStep.sub,
    masteryLabel: mastStep.label,
    masteryBonusPct,
    masteryMult,
    totalPrimaryPct,
    expAtk,
    expDef,
    explHp,
    explAtk,
    explDef
  };
}

function calcPetCost(pet, curLv, tgtLv, curSkill, tgtSkill) {
  const cfg = PET_RARITY_DATA[pet.rarity];
  const maxAdv = Math.floor(cfg.maxLv / 10);
  const c = Math.min(cfg.maxLv, Math.max(0, Number(curLv) || 0));
  const t = Math.min(cfg.maxLv, Math.max(c, Number(tgtLv) || 0));
  const cS = Math.min(maxAdv, Math.max(0, Number(curSkill) || 0));
  const tS = Math.min(maxAdv, Math.max(cS, Number(tgtSkill) || 0));

  let food = 0, manuals = 0, potions = 0, serums = 0, advScore = 0;

  // 1. Pet Food depends strictly on level range (c -> t)
  if (t > c) {
    for (const [bStart, bEnd, bFood] of cfg.brackets) {
      const effStart = bStart === 1 ? 0 : bStart;
      if (t <= effStart || c >= bEnd) continue;
      const lo = Math.max(c, effStart);
      const hi = Math.min(t, bEnd);
      const span = bEnd - effStart;
      food += Math.round(bFood * ((hi - lo) / span));
    }
  }

  // 2. Advancement materials depend strictly on Skill / Advancement steps (cS -> tS)
  for (let i = cS; i < tS; i++) {
    const bracket = cfg.brackets[i];
    if (!bracket) continue;
    manuals += bracket[3];
    potions += bracket[4];
    serums += bracket[5];
    advScore += bracket[6];
  }

  return { food, manuals, potions, serums, advScore };
}

function calcExpertCost(exp, prog) {
  const cR = Math.min(10, Math.max(0, Number(prog.curRel) || 0));
  const tR = Math.min(10, Math.max(cR, Number(prog.tgtRel) || 0));
  const cRange = getExpertAffinityRange(cR);
  const tRange = getExpertAffinityRange(tR);
  const cA = Math.min(cRange.max, Math.max(cRange.min, Number(prog.curAff) || 0));
  const tA = Math.min(tRange.max, Math.max(Math.max(cA, tRange.min), Number(prog.tgtAff) || 0));

  const wSum = EXP_AFFINITY_WEIGHTS.reduce((a, b) => a + b, 0);
  let affinity = 0, sigils = 0;
  for (let i = 0; i < 10; i++) {
    const bStart = i * 10;
    const bEnd = (i + 1) * 10;
    if (tA > bStart && cA < bEnd) {
      const lo = Math.max(cA, bStart);
      const hi = Math.min(tA, bEnd);
      affinity += Math.round((exp.totalAffinity * (EXP_AFFINITY_WEIGHTS[i] / wSum)) * ((hi - lo) / 10));
    }
  }
  for (let i = cR; i < tR; i++) {
    sigils += exp.sigilSteps[i];
  }

  let books = 0, baseSec = 0;
  const skillCosts = exp.skills.map((sk, idx) => {
    const sProg = (prog.skills && prog.skills[idx]) || { cur: 0, tgt: 0 };
    const c = Math.min(sk.maxLv, Math.max(0, Number(sProg.cur) || 0));
    const t = Math.min(sk.maxLv, Math.max(c, Number(sProg.tgt) || 0));
    const b = sk.booksCum[t] - sk.booksCum[c];
    const sec = sk.timeCum[t] - sk.timeCum[c];
    books += b;
    baseSec += sec;
    return { cur: c, tgt: t, books: b, sec };
  });

  return { affinity, sigils, books, baseSec, skillCosts };
}

function formatGearLevelLabel(lv) {
  if (lv <= 0) return 'Lv. 0';
  if (lv <= 100) return `Lv. ${lv}`;
  return `Red +${lv - 100}`;
}

/* =========================================================================
   5. THEME, NAVIGATION & HEADER CONTROLS
   ========================================================================= */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const isDark = state.theme === 'dark';
  const lightBtn = document.getElementById('theme-light-btn');
  const darkBtn = document.getElementById('theme-dark-btn');
  if (lightBtn) {
    lightBtn.setAttribute('aria-pressed', String(!isDark));
    lightBtn.style.backgroundColor = !isDark ? 'var(--accent)' : 'var(--bg-sub)';
    lightBtn.style.color = !isDark ? 'var(--accent-text)' : 'var(--text-muted)';
  }
  if (darkBtn) {
    darkBtn.setAttribute('aria-pressed', String(isDark));
    darkBtn.style.backgroundColor = isDark ? 'var(--accent)' : 'var(--bg-sub)';
    darkBtn.style.color = isDark ? 'var(--accent-text)' : 'var(--text-muted)';
  }
}

function renderSectionDropdown() {
  const sel = document.getElementById('tab-select');
  if (!sel) return;
  const visible = getVisibleSections();
  if (!visible.some(s => s.id === state.ui.activeTab)) {
    state.ui.activeTab = visible[0].id;
  }
  sel.innerHTML = visible.map((s, i) => `<option value="${s.id}" ${state.ui.activeTab === s.id ? 'selected' : ''}>${i + 1}. ${s.label}</option>`).join('');
}

function switchTab(tabId) {
  const visible = getVisibleSections();
  if (!visible.some(s => s.id === tabId)) tabId = 'roster';
  state.ui.activeTab = tabId;
  saveState();

  for (const sec of SECTIONS) {
    const el = document.getElementById(`view-${sec.id}`);
    if (el) el.classList.toggle('hidden', sec.id !== tabId);
  }
  renderSectionDropdown();
  renderActiveTab();
}

function renderActiveTab() {
  const tab = state.ui.activeTab;
  if (tab === 'roster') renderRosterTab();
  else if (tab === 'upgrades') renderUpgradesTab();
  else if (tab === 'gear') renderGearTab();
  else if (tab === 'chief-gear') renderChiefGearTab();
  else if (tab === 'chief-charms') renderChiefCharmsTab();
  else if (tab === 'pets') renderPetsTab();
  else if (tab === 'fc-buildings') renderFcBuildingsTab();
  else if (tab === 'experts') renderExpertsTab();
  else if (tab === 'war-academy') renderWarAcademyTab();
  else if (tab === 'inventory') renderInventoryTab();
}

function initHeaderControls() {
  // Season Cap Selector
  const seasonSel = document.getElementById('season-cap-select');
  seasonSel.innerHTML = Array.from({ length: 18 }, (_, i) => {
    const s = i + 1;
    return `<option value="${s}" ${state.seasonCap === s ? 'selected' : ''}>S${s}</option>`;
  }).join('');
  seasonSel.addEventListener('change', e => {
    state.seasonCap = Math.min(18, Math.max(1, Number(e.target.value) || 18));
    const avail = getAvailableHeroes();
    if (!avail.some(h => h.id === state.ui.selectedHeroId) && avail.length > 0) {
      state.ui.selectedHeroId = avail[0].id;
    }
    saveState();
    switchTab(state.ui.activeTab);
  });

  // Theme Toggle (Sun = Light Mode, Moon = Dark Mode)
  const lightThemeBtn = document.getElementById('theme-light-btn');
  const darkThemeBtn = document.getElementById('theme-dark-btn');
  if (lightThemeBtn) {
    lightThemeBtn.addEventListener('click', () => {
      if (state.theme === 'light') return;
      state.theme = 'light';
      saveState();
      applyTheme();
    });
  }
  if (darkThemeBtn) {
    darkThemeBtn.addEventListener('click', () => {
      if (state.theme === 'dark') return;
      state.theme = 'dark';
      saveState();
      applyTheme();
    });
  }

  // Section Dropdown
  document.getElementById('tab-select').addEventListener('change', e => {
    switchTab(e.target.value);
  });

  // Clickable Portrait Status Badge (forces fresh GitHub scan)
  const portraitBadge = document.getElementById('portrait-status-badge');
  if (portraitBadge) {
    portraitBadge.addEventListener('click', () => {
      try { window.sessionStorage.removeItem(PORTRAIT_CACHE_KEY); } catch (e) {}
      setPortraitStatus('Portraits: Refreshing...');
      loadGitHubPortraits(true);
    });
  }

  // Export JSON
  document.getElementById('export-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wos_upgrades_backup_S${state.seasonCap}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Backup JSON exported');
  });

  // Import JSON
  const importInput = document.getElementById('import-file-input');
  document.getElementById('import-btn').addEventListener('click', () => importInput.click());
  importInput.addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON');
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        state = loadState();
        seasonSel.value = String(state.seasonCap);
        applyTheme();
        switchTab(state.ui.activeTab);
        showToast('Backup JSON imported');
      } catch (err) {
        showToast('Import failed: invalid JSON');
      }
      importInput.value = '';
    };
    reader.readAsText(file);
  });

  // Clear All Data Modal
  const clearModal = document.getElementById('clear-modal');
  document.getElementById('clear-all-btn').addEventListener('click', () => {
    clearModal.classList.remove('hidden');
    clearModal.classList.add('flex');
  });
  document.getElementById('clear-cancel-btn').addEventListener('click', () => {
    clearModal.classList.add('hidden');
    clearModal.classList.remove('flex');
  });
  document.getElementById('clear-confirm-btn').addEventListener('click', () => {
    const keepTheme = state.theme;
    const keepSeason = state.seasonCap;
    state = createDefaultState();
    state.theme = keepTheme;
    state.seasonCap = keepSeason;
    saveState();
    clearModal.classList.add('hidden');
    clearModal.classList.remove('flex');
    switchTab('roster');
    showToast('All user data cleared');
  });

  // Rename Gear Set Modal
  const renameModal = document.getElementById('rename-modal');
  const renameInput = document.getElementById('rename-input');
  document.getElementById('gear-rename-set').addEventListener('click', () => {
    const active = state.gearSets.find(s => s.id === state.activeGearSetId);
    if (!active) return;
    renameInput.value = active.name;
    renameModal.classList.remove('hidden');
    renameModal.classList.add('flex');
    renameInput.focus();
  });
  document.getElementById('rename-cancel-btn').addEventListener('click', () => {
    renameModal.classList.add('hidden');
    renameModal.classList.remove('flex');
  });
  document.getElementById('rename-save-btn').addEventListener('click', () => {
    const active = state.gearSets.find(s => s.id === state.activeGearSetId);
    const val = renameInput.value.trim();
    if (active && val) {
      active.name = val;
      saveState();
      renderGearTab();
    }
    renameModal.classList.add('hidden');
    renameModal.classList.remove('flex');
  });

  // Roster Filter & Picker Events
  const onRosterFilterChange = () => {
    saveState();
    renderRosterListOnly(true);
  };
  document.getElementById('roster-search').addEventListener('input', e => {
    state.ui.rosterSearch = e.target.value;
    onRosterFilterChange();
  });
  document.getElementById('roster-gen-filter').addEventListener('change', e => {
    state.ui.rosterGen = e.target.value;
    onRosterFilterChange();
  });
  document.getElementById('roster-rarity-filter').addEventListener('change', e => {
    state.ui.rosterRarity = e.target.value;
    onRosterFilterChange();
  });
  document.getElementById('roster-troop-filter').addEventListener('change', e => {
    state.ui.rosterTroop = e.target.value;
    onRosterFilterChange();
  });
  document.getElementById('roster-status-filter').addEventListener('change', e => {
    state.ui.rosterStatus = e.target.value;
    onRosterFilterChange();
  });
  document.getElementById('roster-sort').addEventListener('change', e => {
    state.ui.rosterSort = e.target.value;
    onRosterFilterChange();
  });
  document.getElementById('roster-clear-filters').addEventListener('click', () => {
    state.ui.rosterSearch = '';
    state.ui.rosterGen = 'All';
    state.ui.rosterRarity = 'All';
    state.ui.rosterTroop = 'All';
    state.ui.rosterStatus = 'All';
    saveState();
    renderRosterTab();
  });
  document.getElementById('hero-picker-btn').addEventListener('click', e => {
    e.stopPropagation();
    const menu = document.getElementById('hero-picker-menu');
    const btn = document.getElementById('hero-picker-btn');
    if (!menu || !btn) return;
    const isHidden = menu.classList.toggle('hidden');
    btn.setAttribute('aria-expanded', String(!isHidden));
  });
  document.getElementById('hero-prev-btn').addEventListener('click', () => {
    const filtered = getFilteredRosterHeroes();
    if (filtered.length === 0) return;
    const curIdx = filtered.findIndex(h => h.id === state.ui.selectedHeroId);
    const prevIdx = curIdx >= 0 ? (curIdx - 1 + filtered.length) % filtered.length : filtered.length - 1;
    state.ui.selectedHeroId = filtered[prevIdx].id;
    saveState();
    renderRosterListOnly();
    renderHeroStudio();
  });
  document.getElementById('hero-next-btn').addEventListener('click', () => {
    const filtered = getFilteredRosterHeroes();
    if (filtered.length === 0) return;
    const curIdx = filtered.findIndex(h => h.id === state.ui.selectedHeroId);
    const nextIdx = curIdx >= 0 ? (curIdx + 1) % filtered.length : 0;
    state.ui.selectedHeroId = filtered[nextIdx].id;
    saveState();
    renderRosterListOnly();
    renderHeroStudio();
  });

  // Upgrades Tab Controls
  document.getElementById('upg-mode-planned').addEventListener('click', () => {
    state.ui.upgMode = 'planned';
    saveState();
    renderUpgradesTab();
  });
  document.getElementById('upg-mode-max').addEventListener('click', () => {
    state.ui.upgMode = 'max';
    saveState();
    renderUpgradesTab();
  });
  document.getElementById('clear-wanted-btn').addEventListener('click', () => {
    for (const h of HEROES) {
      if (state.heroes[h.id]) {
        state.heroes[h.id].levelTgt = null;
        state.heroes[h.id].shardTgt = null;
        state.heroes[h.id].explTgt = null;
        state.heroes[h.id].expdTgt = null;
        state.heroes[h.id].widgetTgt = null;
      }
    }
    saveState();
    renderUpgradesTab();
    showToast('All wanted targets cleared');
  });
  document.getElementById('upg-search').addEventListener('input', e => {
    state.ui.upgSearch = e.target.value;
    renderUpgradesTab();
  });
  document.getElementById('upg-gen-filter').addEventListener('change', e => {
    state.ui.upgGen = e.target.value;
    renderUpgradesTab();
  });
  document.getElementById('upg-troop-filter').addEventListener('change', e => {
    state.ui.upgTroop = e.target.value;
    renderUpgradesTab();
  });
  document.getElementById('upg-only-planned').addEventListener('change', e => {
    state.ui.upgOnlyPlanned = e.target.checked;
    renderUpgradesTab();
  });

  // Hero Gear Controls
  document.getElementById('gear-set-select').addEventListener('change', e => {
    state.activeGearSetId = e.target.value;
    saveState();
    renderGearTab();
  });
  document.getElementById('gear-add-set').addEventListener('click', () => {
    const id = 'set_' + Date.now();
    state.gearSets.push(createEmptyGearSet(id, `Gear Set ${state.gearSets.length + 1}`));
    state.activeGearSetId = id;
    saveState();
    renderGearTab();
  });
  document.getElementById('gear-dup-set').addEventListener('click', () => {
    const active = state.gearSets.find(s => s.id === state.activeGearSetId);
    if (!active) return;
    const copy = JSON.parse(JSON.stringify(active));
    copy.id = 'set_' + Date.now();
    copy.name = active.name + ' (Copy)';
    state.gearSets.push(copy);
    state.activeGearSetId = copy.id;
    saveState();
    renderGearTab();
  });
  document.getElementById('gear-del-set').addEventListener('click', () => {
    if (state.gearSets.length <= 1) {
      showToast('At least one gear set is required');
      return;
    }
    state.gearSets = state.gearSets.filter(s => s.id !== state.activeGearSetId);
    state.activeGearSetId = state.gearSets[0].id;
    saveState();
    renderGearTab();
  });
  document.getElementById('gear-scope-active').addEventListener('click', () => {
    state.gearScope = 'active';
    saveState();
    renderGearTab();
  });
  document.getElementById('gear-scope-all').addEventListener('click', () => {
    state.gearScope = 'all';
    saveState();
    renderGearTab();
  });
  document.getElementById('gear-max-set').addEventListener('click', () => {
    const active = state.gearSets.find(s => s.id === state.activeGearSetId);
    if (!active) return;
    const redAllowed = state.seasonCap >= 2;
    const maxL = redAllowed ? 200 : 100;
    const maxM = redAllowed ? 20 : 10;
    for (const troop of GEAR_TROOPS) {
      for (const slot of GEAR_SLOTS) {
        const p = active.pieces[troop][slot.id];
        p.rarity = 'Mythic';
        p.isLegendary = redAllowed;
        p.tgtLvl = maxL;
        p.tgtMastery = maxM;
        p.tgtMasterySub = 0;
      }
    }
    saveState();
    renderGearTab();
  });
  document.getElementById('gear-reset-set').addEventListener('click', () => {
    const idx = state.gearSets.findIndex(s => s.id === state.activeGearSetId);
    if (idx < 0) return;
    const name = state.gearSets[idx].name;
    state.gearSets[idx] = createEmptyGearSet(state.activeGearSetId, name);
    saveState();
    renderGearTab();
  });

  // Chief Gear Controls
  document.getElementById('cg-max-all').addEventListener('click', () => {
    const capIdx = getChiefGearMaxIdxForSeason(state.seasonCap);
    for (const k of Object.keys(state.chiefGear)) {
      state.chiefGear[k].tgt = capIdx;
    }
    saveState();
    renderChiefGearTab();
  });
  document.getElementById('cg-reset-all').addEventListener('click', () => {
    state.chiefGear = createEmptyChiefGear();
    saveState();
    renderChiefGearTab();
  });

  // Chief Gear Material Exchanges Controls
  document.getElementById('cg-ex-toggle').addEventListener('click', () => {
    state.chiefGearExchange.open = !state.chiefGearExchange.open;
    saveState();
    updateChiefGearExchangeUI();
  });
  document.getElementById('cg-ex-sync').addEventListener('change', e => {
    const ex = state.chiefGearExchange;
    ex.syncNeeded = !!e.target.checked;
    if (!ex.syncNeeded && ex.p2a === 0 && ex.p2s === 0 && ex.p2al === 0 && ex.s2p === 0 && ex.s2al === 0 && ex.al2p === 0 && ex.al2s === 0) {
      ex.p2a = (lastCgNeeds.amber || 0) * 10;
      ex.p2s = Math.ceil((lastCgNeeds.solution || 0) / 3);
      ex.p2al = Math.ceil((lastCgNeeds.alloy || 0) / 300);
      ex.s2p = (lastCgNeeds.plans || 0) * 10;
      ex.s2al = Math.ceil((lastCgNeeds.alloy || 0) / 50);
      ex.al2p = (lastCgNeeds.plans || 0) * 1000;
      ex.al2s = (lastCgNeeds.solution || 0) * 200;
    }
    saveState();
    updateChiefGearExchangeUI(true);
  });

  const bindCgExchange = (key, inputId, maxWkBtnId, maxWkVal, ownedBtnId, getOwnedFn) => {
    const inp = document.getElementById(inputId);
    inp.addEventListener('input', e => {
      state.chiefGearExchange.syncNeeded = false;
      state.chiefGearExchange[key] = Math.max(0, Number(e.target.value) || 0);
      document.getElementById('cg-ex-sync').checked = false;
      saveState();
      updateChiefGearExchangeUI();
    });
    document.getElementById(maxWkBtnId).addEventListener('click', () => {
      state.chiefGearExchange.syncNeeded = false;
      state.chiefGearExchange[key] = maxWkVal;
      document.getElementById('cg-ex-sync').checked = false;
      saveState();
      updateChiefGearExchangeUI(true);
    });
    document.getElementById(ownedBtnId).addEventListener('click', () => {
      const owned = Math.max(0, Number(getOwnedFn()) || 0);
      state.chiefGearExchange.syncNeeded = false;
      state.chiefGearExchange[key] = owned;
      document.getElementById('cg-ex-sync').checked = false;
      saveState();
      updateChiefGearExchangeUI(true);
    });
  };
  bindCgExchange('p2a', 'cg-ex-p2a-in', 'cg-ex-p2a-maxwk', 5000, 'cg-ex-p2a-owned', () => getEffectiveChiefGearOwned(state.inventory).plans);
  bindCgExchange('p2s', 'cg-ex-p2s-in', 'cg-ex-p2s-maxwk', 500, 'cg-ex-p2s-owned', () => getEffectiveChiefGearOwned(state.inventory).plans);
  bindCgExchange('p2al', 'cg-ex-p2al-in', 'cg-ex-p2al-maxwk', 500, 'cg-ex-p2al-owned', () => getEffectiveChiefGearOwned(state.inventory).plans);
  bindCgExchange('s2p', 'cg-ex-s2p-in', 'cg-ex-s2p-maxwk', 500, 'cg-ex-s2p-owned', () => getEffectiveChiefGearOwned(state.inventory).solution);
  bindCgExchange('s2al', 'cg-ex-s2al-in', 'cg-ex-s2al-maxwk', 1000, 'cg-ex-s2al-owned', () => getEffectiveChiefGearOwned(state.inventory).solution);
  bindCgExchange('al2p', 'cg-ex-al2p-in', 'cg-ex-al2p-maxwk', 50000, 'cg-ex-al2p-owned', () => getEffectiveChiefGearOwned(state.inventory).alloy);
  bindCgExchange('al2s', 'cg-ex-al2s-in', 'cg-ex-al2s-maxwk', 100000, 'cg-ex-al2s-owned', () => getEffectiveChiefGearOwned(state.inventory).alloy);

  // Chief Charms Controls
  document.getElementById('cc-max-all').addEventListener('click', () => {
    for (const k of Object.keys(state.chiefCharms)) {
      for (const slot of state.chiefCharms[k]) slot.tgt = CC_MAX_IDX;
    }
    saveState();
    renderChiefCharmsTab();
  });
  document.getElementById('cc-reset-all').addEventListener('click', () => {
    state.chiefCharms = createEmptyChiefCharms();
    saveState();
    renderChiefCharmsTab();
  });

  // Chief Charm Material Exchanges Controls
  document.getElementById('cc-ex-toggle').addEventListener('click', () => {
    state.chiefCharmExchange.open = !state.chiefCharmExchange.open;
    saveState();
    updateChiefCharmExchangeUI();
  });
  document.getElementById('cc-ex-sync').addEventListener('change', e => {
    const ex = state.chiefCharmExchange;
    ex.syncNeeded = !!e.target.checked;
    if (!ex.syncNeeded && ex.g2d === 0 && ex.d2g === 0 && ex.g2s === 0 && ex.d2s === 0) {
      ex.g2d = (lastCcNeeds.designs || 0) * 2;
      ex.d2g = (lastCcNeeds.guides || 0) * 2;
      ex.g2s = (lastCcNeeds.secrets || 0) * 40;
      ex.d2s = (lastCcNeeds.secrets || 0) * 40;
    }
    saveState();
    updateChiefCharmExchangeUI(true);
  });

  const bindCcExchange = (key, inputId, maxWkBtnId, maxWkVal, ownedBtnId, getOwnedFn) => {
    const inp = document.getElementById(inputId);
    inp.addEventListener('input', e => {
      state.chiefCharmExchange.syncNeeded = false;
      state.chiefCharmExchange[key] = Math.max(0, Number(e.target.value) || 0);
      document.getElementById('cc-ex-sync').checked = false;
      saveState();
      updateChiefCharmExchangeUI();
    });
    document.getElementById(maxWkBtnId).addEventListener('click', () => {
      state.chiefCharmExchange.syncNeeded = false;
      state.chiefCharmExchange[key] = maxWkVal;
      document.getElementById('cc-ex-sync').checked = false;
      saveState();
      updateChiefCharmExchangeUI(true);
    });
    document.getElementById(ownedBtnId).addEventListener('click', () => {
      const owned = Math.max(0, Number(getOwnedFn()) || 0);
      state.chiefCharmExchange.syncNeeded = false;
      state.chiefCharmExchange[key] = owned;
      document.getElementById('cc-ex-sync').checked = false;
      saveState();
      updateChiefCharmExchangeUI(true);
    });
  };
  bindCcExchange('g2d', 'cc-ex-g2d-in', 'cc-ex-g2d-maxwk', 1000, 'cc-ex-g2d-owned', () => (state.inventory.chiefCharms.guides || 0) + getWarChantYield(state.inventory).charmGuides);
  bindCcExchange('d2g', 'cc-ex-d2g-in', 'cc-ex-d2g-maxwk', 1000, 'cc-ex-d2g-owned', () => (state.inventory.chiefCharms.designs || 0) + getWarChantYield(state.inventory).charmDesigns);
  bindCcExchange('g2s', 'cc-ex-g2s-in', 'cc-ex-g2s-maxwk', 2000, 'cc-ex-g2s-owned', () => (state.inventory.chiefCharms.guides || 0) + getWarChantYield(state.inventory).charmGuides);
  bindCcExchange('d2s', 'cc-ex-d2s-in', 'cc-ex-d2s-maxwk', 2000, 'cc-ex-d2s-owned', () => (state.inventory.chiefCharms.designs || 0) + getWarChantYield(state.inventory).charmDesigns);

  // Pets Controls
  document.getElementById('pets-max-all').addEventListener('click', () => {
    for (const pet of getAvailablePets()) {
      const maxLv = PET_RARITY_DATA[pet.rarity].maxLv;
      const maxAdv = Math.floor(maxLv / 10);
      state.pets[pet.id].tgt = maxLv;
      state.pets[pet.id].tgtSkill = maxAdv;
    }
    saveState();
    renderPetsTab();
  });
  document.getElementById('pets-reset-all').addEventListener('click', () => {
    state.pets = createEmptyPets();
    saveState();
    renderPetsTab();
  });

  // Fire Crystal Buildings Controls
  const fcSpeedInput = document.getElementById('fc-speed-input');
  fcSpeedInput.addEventListener('input', e => {
    state.fcBuildings.speedBonusPct = clampSpeedPct(e.target.value);
    saveState();
    renderFcBuildingsTab();
  });
  fcSpeedInput.addEventListener('change', e => {
    state.fcBuildings.speedBonusPct = clampSpeedPct(e.target.value);
    e.target.value = String(state.fcBuildings.speedBonusPct);
    saveState();
    renderFcBuildingsTab();
  });
  document.getElementById('fc-max-all').addEventListener('click', () => {
    for (const b of FC_BUILDINGS) {
      if (b.minSeason <= state.seasonCap) {
        state.fcBuildings.buildings[b.id].tgt = getMaxStepIdxForBuilding(b, state.seasonCap);
      }
    }
    saveState();
    renderFcBuildingsTab();
  });
  document.getElementById('fc-reset-all').addEventListener('click', () => {
    state.fcBuildings = createEmptyFcBuildings();
    saveState();
    renderFcBuildingsTab();
  });

  // Fire Crystal Buildings — RFC Conversion & Strategy Planner Controls
  document.getElementById('fc-rfc-toggle').addEventListener('click', () => {
    state.fcBuildings.rfcOpen = !state.fcBuildings.rfcOpen;
    saveState();
    updateFcRfcPlannerUI();
  });
  document.getElementById('fc-rfc-sync').addEventListener('change', e => {
    const rp = state.fcBuildings.rfcPlanner;
    rp.syncNeeded = !!e.target.checked;
    if (!rp.syncNeeded && rp.desiredRfc === 0) {
      rp.desiredRfc = lastFcNetRfc;
    }
    saveState();
    updateFcRfcPlannerUI(true);
  });
  document.getElementById('fc-rfc-target').addEventListener('input', e => {
    const rp = state.fcBuildings.rfcPlanner;
    rp.syncNeeded = false;
    rp.desiredRfc = Math.max(0, Number(e.target.value) || 0);
    document.getElementById('fc-rfc-sync').checked = false;
    saveState();
    updateFcRfcPlannerUI();
  });
  document.getElementById('fc-rfc-days').addEventListener('input', e => {
    const rp = state.fcBuildings.rfcPlanner;
    rp.days = Math.min(365, Math.max(1, Math.round(Number(e.target.value) || 1)));
    saveState();
    updateFcRfcPlannerUI();
  });
  document.querySelectorAll('#fc-rfc-panel [data-rfc-days]').forEach(btn => {
    btn.addEventListener('click', () => {
      const d = Number(btn.dataset.rfcDays) || 28;
      state.fcBuildings.rfcPlanner.days = d;
      document.getElementById('fc-rfc-days').value = String(d);
      saveState();
      updateFcRfcPlannerUI();
    });
  });

  // Experts Controls
  document.getElementById('exp-max-all').addEventListener('click', () => {
    for (const exp of getAvailableExperts()) {
      const it = state.experts.items[exp.id];
      it.tgtRel = 10;
      it.tgtAff = 100;
      it.skills = exp.skills.map((sk, idx) => ({
        cur: (it.skills && it.skills[idx] ? it.skills[idx].cur : 0),
        tgt: sk.maxLv
      }));
    }
    saveState();
    renderExpertsTab();
  });
  document.getElementById('exp-reset-all').addEventListener('click', () => {
    state.experts = createEmptyExperts();
    saveState();
    renderExpertsTab();
  });

  document.addEventListener('click', e => {
    for (const [wId, mId, bId] of [
      ['exp-picker-wrap', 'exp-picker-menu', 'exp-picker-btn'],
      ['hero-picker-wrap', 'hero-picker-menu', 'hero-picker-btn']
    ]) {
      const wrap = document.getElementById(wId);
      const menu = document.getElementById(mId);
      const btn = document.getElementById(bId);
      if (wrap && menu && !menu.classList.contains('hidden') && !wrap.contains(e.target)) {
        menu.classList.add('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    for (const [mId, bId] of [
      ['exp-picker-menu', 'exp-picker-btn'],
      ['hero-picker-menu', 'hero-picker-btn']
    ]) {
      const menu = document.getElementById(mId);
      const btn = document.getElementById(bId);
      if (menu && !menu.classList.contains('hidden')) {
        menu.classList.add('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // War Academy Controls
  const waSpeedInput = document.getElementById('wa-speed-input');
  waSpeedInput.addEventListener('input', e => {
    state.warAcademy.speedBonusPct = clampSpeedPct(e.target.value);
    saveState();
    renderWarAcademyTab();
  });
  waSpeedInput.addEventListener('change', e => {
    state.warAcademy.speedBonusPct = clampSpeedPct(e.target.value);
    e.target.value = String(state.warAcademy.speedBonusPct);
    saveState();
    renderWarAcademyTab();
  });
  document.getElementById('wa-tier-t11').addEventListener('click', () => {
    state.warAcademy.tier = 't11';
    saveState();
    renderWarAcademyTab();
  });
  document.getElementById('wa-tier-t12').addEventListener('click', () => {
    if (state.seasonCap < 10) return;
    state.warAcademy.tier = 't12';
    saveState();
    renderWarAcademyTab();
  });
  for (const br of WA_BRANCHES) {
    document.getElementById(`wa-branch-${br.toLowerCase()}`).addEventListener('click', () => {
      state.warAcademy.activeBranch = br;
      saveState();
      renderWarAcademyTab();
    });
  }
  document.getElementById('wa-scope-active').addEventListener('click', () => {
    state.warAcademy.scope = 'active';
    saveState();
    renderWarAcademyTab();
  });
  document.getElementById('wa-scope-all').addEventListener('click', () => {
    state.warAcademy.scope = 'all';
    saveState();
    renderWarAcademyTab();
  });
  document.getElementById('wa-max-branch').addEventListener('click', () => {
    const tier = state.seasonCap >= 10 ? state.warAcademy.tier : 't11';
    const br = state.warAcademy.activeBranch;
    for (const node of WA_NODE_TEMPLATES) {
      if (node.tier === tier) {
        state.warAcademy.branches[br][node.id] = { cur: node.maxLv, tgt: node.maxLv };
      }
    }
    saveState();
    renderWarAcademyTab();
    showToast(`${br} ${tier.toUpperCase()} maxed`);
  });
  document.getElementById('wa-target-unlock').addEventListener('click', () => {
    const tier = state.seasonCap >= 10 ? state.warAcademy.tier : 't11';
    const br = state.warAcademy.activeBranch;
    for (const node of WA_NODE_TEMPLATES) {
      if (node.tier === tier && node.isUnlockPath) {
        state.warAcademy.branches[br][node.id].tgt = node.maxLv;
      }
    }
    saveState();
    renderWarAcademyTab();
  });
  document.getElementById('wa-target-full').addEventListener('click', () => {
    const tier = state.seasonCap >= 10 ? state.warAcademy.tier : 't11';
    const br = state.warAcademy.activeBranch;
    for (const node of WA_NODE_TEMPLATES) {
      if (node.tier === tier) {
        state.warAcademy.branches[br][node.id].tgt = node.maxLv;
      }
    }
    saveState();
    renderWarAcademyTab();
  });
  document.getElementById('wa-reset-branch').addEventListener('click', () => {
    const tier = state.seasonCap >= 10 ? state.warAcademy.tier : 't11';
    const br = state.warAcademy.activeBranch;
    for (const node of WA_NODE_TEMPLATES) {
      if (node.tier === tier) {
        state.warAcademy.branches[br][node.id] = { cur: 0, tgt: 0 };
      }
    }
    saveState();
    renderWarAcademyTab();
  });

  // War Academy FC Shard Converter & Accumulation Planner Controls
  document.getElementById('wa-conv-toggle').addEventListener('click', () => {
    state.warAcademy.converterOpen = !state.warAcademy.converterOpen;
    saveState();
    updateWaConverterUI();
  });
  document.getElementById('wa-conv-steel-in').addEventListener('input', e => {
    state.warAcademy.converter.steelAmt = Math.max(0, Number(e.target.value) || 0);
    saveState();
    updateWaConverterUI();
  });
  document.getElementById('wa-conv-steel-maxday').addEventListener('click', () => {
    state.warAcademy.converter.steelAmt = 500000;
    document.getElementById('wa-conv-steel-in').value = '500000';
    saveState();
    updateWaConverterUI();
  });
  document.getElementById('wa-conv-steel-owned').addEventListener('click', () => {
    const owned = Math.max(0, Number(state.inventory.warAcademy.steel) || 0);
    state.warAcademy.converter.steelAmt = owned;
    document.getElementById('wa-conv-steel-in').value = String(owned);
    saveState();
    updateWaConverterUI();
  });
  document.getElementById('wa-conv-fc-in').addEventListener('input', e => {
    state.warAcademy.converter.fcAmt = Math.max(0, Number(e.target.value) || 0);
    saveState();
    updateWaConverterUI();
  });
  document.getElementById('wa-conv-fc-maxday').addEventListener('click', () => {
    state.warAcademy.converter.fcAmt = 5000;
    document.getElementById('wa-conv-fc-in').value = '5000';
    saveState();
    updateWaConverterUI();
  });
  document.getElementById('wa-conv-fc-owned').addEventListener('click', () => {
    const owned = Math.max(0, Number(state.inventory.fc.fc) || 0);
    state.warAcademy.converter.fcAmt = owned;
    document.getElementById('wa-conv-fc-in').value = String(owned);
    saveState();
    updateWaConverterUI();
  });
  document.getElementById('wa-acc-sync').addEventListener('change', e => {
    state.warAcademy.converter.syncNeeded = !!e.target.checked;
    if (!state.warAcademy.converter.syncNeeded && state.warAcademy.converter.desiredShards === 0) {
      state.warAcademy.converter.desiredShards = lastWaNetShards;
    }
    saveState();
    updateWaConverterUI(true);
  });
  document.getElementById('wa-acc-target').addEventListener('input', e => {
    state.warAcademy.converter.syncNeeded = false;
    state.warAcademy.converter.desiredShards = Math.max(0, Number(e.target.value) || 0);
    document.getElementById('wa-acc-sync').checked = false;
    saveState();
    updateWaConverterUI();
  });
  document.getElementById('wa-acc-steel-day').addEventListener('input', e => {
    state.warAcademy.converter.steelPerDay = Math.min(100, Math.max(0, Number(e.target.value) || 0));
    saveState();
    updateWaConverterUI();
  });
  document.getElementById('wa-acc-fc-budget').addEventListener('input', e => {
    state.warAcademy.converter.fcBudget = Math.max(0, Number(e.target.value) || 0);
    saveState();
    updateWaConverterUI();
  });
  document.getElementById('wa-acc-fc-zero').addEventListener('click', () => {
    state.warAcademy.converter.fcBudget = 0;
    document.getElementById('wa-acc-fc-budget').value = '0';
    saveState();
    updateWaConverterUI();
  });
  document.getElementById('wa-acc-fc-owned').addEventListener('click', () => {
    const owned = Math.max(0, Number(state.inventory.fc.fc) || 0);
    state.warAcademy.converter.fcBudget = owned;
    document.getElementById('wa-acc-fc-budget').value = String(owned);
    saveState();
    updateWaConverterUI();
  });
  document.getElementById('wa-acc-fc-full').addEventListener('click', () => {
    const conv = state.warAcademy.converter;
    const goal = conv.syncNeeded ? lastWaNetShards : (Number(conv.desiredShards) || 0);
    const neededFc = goal > 0 ? Math.ceil(goal / 13) * 10 : 0;
    conv.fcBudget = neededFc;
    document.getElementById('wa-acc-fc-budget').value = String(neededFc);
    saveState();
    updateWaConverterUI();
  });

  // Backpack (Inventory) Controls
  document.getElementById('inv-clear-btn').addEventListener('click', () => {
    state.inventory = createEmptyInventory();
    saveState();
    renderInventoryTab();
    showToast('Backpack cleared');
  });
  document.querySelectorAll('#inv-subtab-bar [data-inv-subtab]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.ui.invSubTab = btn.dataset.invSubtab;
      saveState();
      applyInventorySubTab();
    });
  });
  document.getElementById('inv-hero-search').addEventListener('input', e => {
    state.ui.invSearch = e.target.value;
    renderInventoryHeroesOnly();
  });
  document.getElementById('inv-hero-gen').addEventListener('change', e => {
    state.ui.invGen = e.target.value;
    renderInventoryHeroesOnly();
  });
  document.getElementById('inv-only-owned').addEventListener('change', e => {
    state.ui.invOnlyOwned = e.target.checked;
    renderInventoryHeroesOnly();
  });
  document.getElementById('inv-widget-search').addEventListener('input', e => {
    state.ui.invWidgetSearch = e.target.value;
    renderInventoryWidgetsOnly();
  });
  document.getElementById('inv-widget-gen').addEventListener('change', e => {
    state.ui.invWidgetGen = e.target.value;
    renderInventoryWidgetsOnly();
  });
  document.getElementById('inv-widget-only-owned').addEventListener('change', e => {
    state.ui.invWidgetOnlyOwned = e.target.checked;
    renderInventoryWidgetsOnly();
  });
}

/* =========================================================================
   6. TAB 1: HERO ROSTER & STUDIO
   ========================================================================= */
function getFilteredRosterHeroes() {
  const avail = getAvailableHeroes();
  const q = (state.ui.rosterSearch || '').trim().toLowerCase();
  const genF = state.ui.rosterGen || 'All';
  const rarF = state.ui.rosterRarity || 'All';
  const trpF = state.ui.rosterTroop || 'All';
  const stF = state.ui.rosterStatus || 'All';

  const filtered = avail.filter(h => {
    if (genF !== 'All' && h.gen !== genF) return false;
    if (rarF !== 'All' && h.rarity !== rarF) return false;
    if (trpF !== 'All' && h.type !== trpF) return false;
    if (q && !h.name.toLowerCase().includes(q) && !h.gen.toLowerCase().includes(q) && !h.type.toLowerCase().includes(q)) return false;
    if (stF !== 'All') {
      const p = getHeroProgress(h.id);
      const st = calcHeroStats(h, p);
      if (stF === 'Unlocked' && st.isLocked) return false;
      if (stF === 'Locked' && !st.isLocked) return false;
      if (stF === 'Planned' && !st.hasPlan) return false;
      if (stF === 'Maxed' && st.progressPct < 100) return false;
      if (stF === 'InProgress' && (st.isLocked || st.progressPct >= 100)) return false;
    }
    return true;
  });

  const sortMode = state.ui.rosterSort || 'gen_asc';
  filtered.sort((a, b) => {
    if (sortMode === 'gen_asc') return a.genOrder - b.genOrder || TROOP_ORDER[a.type] - TROOP_ORDER[b.type];
    if (sortMode === 'gen_desc') return b.genOrder - a.genOrder || TROOP_ORDER[a.type] - TROOP_ORDER[b.type];
    if (sortMode === 'name_asc') return a.name.localeCompare(b.name);
    if (sortMode === 'progress_desc') {
      const pa = calcHeroStats(a, getHeroProgress(a.id)).progressPct;
      const pb = calcHeroStats(b, getHeroProgress(b.id)).progressPct;
      return pb - pa || a.genOrder - b.genOrder;
    }
    if (sortMode === 'progress_asc') {
      const pa = calcHeroStats(a, getHeroProgress(a.id)).progressPct;
      const pb = calcHeroStats(b, getHeroProgress(b.id)).progressPct;
      return pa - pb || a.genOrder - b.genOrder;
    }
    return 0;
  });
  return filtered;
}

function renderRosterTab() {
  const searchEl = document.getElementById('roster-search');
  const genEl = document.getElementById('roster-gen-filter');
  const rarEl = document.getElementById('roster-rarity-filter');
  const trpEl = document.getElementById('roster-troop-filter');
  const stEl = document.getElementById('roster-status-filter');
  const sortEl = document.getElementById('roster-sort');

  const gens = ['All', ...getAvailableGenerations()];
  if (!gens.includes(state.ui.rosterGen)) state.ui.rosterGen = 'All';
  if (genEl) {
    genEl.innerHTML = gens.map(g =>
      `<option value="${g}" ${state.ui.rosterGen === g ? 'selected' : ''}>${g === 'All' ? 'All Gens' : g}</option>`
    ).join('');
  }
  if (searchEl && searchEl.value !== (state.ui.rosterSearch || '')) searchEl.value = state.ui.rosterSearch || '';
  if (rarEl) rarEl.value = state.ui.rosterRarity || 'All';
  if (trpEl) trpEl.value = state.ui.rosterTroop || 'All';
  if (stEl) stEl.value = state.ui.rosterStatus || 'All';
  if (sortEl) sortEl.value = state.ui.rosterSort || 'gen_asc';

  renderRosterListOnly(false);
  renderHeroStudio();
}

function renderRosterListOnly(autoSelectOnFilter = false) {
  const avail = getAvailableHeroes();
  const filtered = getFilteredRosterHeroes();
  const hasFilters = !!(
    (state.ui.rosterSearch || '').trim() ||
    (state.ui.rosterGen && state.ui.rosterGen !== 'All') ||
    (state.ui.rosterRarity && state.ui.rosterRarity !== 'All') ||
    (state.ui.rosterTroop && state.ui.rosterTroop !== 'All') ||
    (state.ui.rosterStatus && state.ui.rosterStatus !== 'All')
  );

  const clearBtn = document.getElementById('roster-clear-filters');
  if (clearBtn) clearBtn.classList.toggle('hidden', !hasFilters);

  let selectedHeroChanged = false;
  if (autoSelectOnFilter && filtered.length > 0 && !filtered.some(h => h.id === state.ui.selectedHeroId)) {
    state.ui.selectedHeroId = filtered[0].id;
    saveState();
    selectedHeroChanged = true;
  }

  const selectedHero = HERO_MAP[state.ui.selectedHeroId] || filtered[0] || avail[0];
  const selIdx = filtered.findIndex(h => h.id === (selectedHero && selectedHero.id));

  // Count badge (matches Expert Select format: "pos / total" or "0 / total")
  const countBadge = document.getElementById('roster-count-badge');
  if (countBadge) {
    if (filtered.length === 0) {
      countBadge.textContent = `0 / ${avail.length}`;
    } else if (selIdx >= 0) {
      countBadge.textContent = hasFilters
        ? `${selIdx + 1} / ${filtered.length} (${avail.length} total)`
        : `${selIdx + 1} / ${filtered.length}`;
    } else {
      countBadge.textContent = `${filtered.length} / ${avail.length}`;
    }
  }

  const prevBtn = document.getElementById('hero-prev-btn');
  const nextBtn = document.getElementById('hero-next-btn');
  const navDisabled = filtered.length <= 1;
  if (prevBtn) { prevBtn.disabled = navDisabled; prevBtn.classList.toggle('opacity-50', navDisabled); }
  if (nextBtn) { nextBtn.disabled = navDisabled; nextBtn.classList.toggle('opacity-50', navDisabled); }

  // Render Hero Picker Button (selected hero summary)
  const pickerBtn = document.getElementById('hero-picker-btn');
  if (pickerBtn && selectedHero) {
    const p = getHeroProgress(selectedHero.id);
    const st = calcHeroStats(selectedHero, p);
    const badgeCls = selectedHero.rarity === 'Rare' ? 'badge-rare' : (selectedHero.rarity === 'Epic' ? 'badge-epic' : 'badge-mythic');
    const borderCol = selectedHero.rarity === 'Rare' ? '#1d4ed8' : (selectedHero.rarity === 'Epic' ? '#6d28d9' : '#d97706');
    pickerBtn.style.borderLeftColor = borderCol;
    pickerBtn.innerHTML = `
      <div class="flex items-center gap-2.5 min-w-0">
        ${renderHeroAvatar(selectedHero, 'sm')}
        <div class="min-w-0">
          <div class="flex items-center gap-1.5">
            <span class="text-xs sm:text-sm font-extrabold t-text truncate">${escapeHtml(selectedHero.name)}</span>
            <span class="px-1.5 py-0.5 text-[8px] font-extrabold uppercase ${badgeCls} shrink-0">${selectedHero.gen}</span>
            <span class="text-[10px] font-bold t-muted hidden sm:inline shrink-0">• ${selectedHero.type}</span>
          </div>
          <div class="text-[10px] font-semibold t-muted truncate">
            Lv.${p.level} • ${p.stars === null ? 'Locked' : `${p.stars}★ ${p.tier}`} • <strong class="t-text">${st.progressPct}%</strong>${st.hasPlan ? ' • Planned' : ''}
          </div>
        </div>
      </div>
      <span class="text-xs font-extrabold t-muted shrink-0" aria-hidden="true">&#9662;</span>
    `;
  }

  // Render Hero Picker Dropdown Menu
  const menuEl = document.getElementById('hero-picker-menu');
  if (menuEl) {
    if (filtered.length === 0) {
      menuEl.innerHTML = `<div class="p-4 text-center text-xs font-semibold t-muted">No heroes match your current filters.</div>`;
    } else {
      const sortMode = state.ui.rosterSort || 'gen_asc';
      const groups = new Map();
      for (const h of filtered) {
        const key = (sortMode === 'gen_asc' || sortMode === 'gen_desc') ? h.gen : `Matching Heroes (${filtered.length})`;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(h);
      }

      let menuHtml = '';
      for (const [grpName, heroes] of groups.entries()) {
        menuHtml += `<div class="px-3 py-1.5 t-sub text-[10px] font-extrabold uppercase tracking-wider t-muted border-b t-border flex items-center justify-between"><span>${grpName}</span><span>${heroes.length}</span></div>`;
        menuHtml += heroes.map(h => {
          const p = getHeroProgress(h.id);
          const st = calcHeroStats(h, p);
          const isAct = selectedHero && selectedHero.id === h.id;
          const badgeCls = h.rarity === 'Rare' ? 'badge-rare' : (h.rarity === 'Epic' ? 'badge-epic' : 'badge-mythic');
          return `
            <button type="button" role="option" aria-selected="${isAct}" data-select-hero="${h.id}" class="w-full text-left px-3 py-2 flex items-center justify-between gap-2.5 border-b t-border t-row cursor-pointer ${isAct ? 't-row-active' : ''}">
              <div class="flex items-center gap-2.5 min-w-0 flex-1">
                ${renderHeroAvatar(h, 'sm')}
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs sm:text-sm font-extrabold t-text truncate">${escapeHtml(h.name)}</span>
                    <span class="px-1.5 py-0.5 text-[8px] font-extrabold uppercase ${badgeCls} shrink-0">${h.gen}</span>
                    ${st.hasPlan ? '<span class="px-1 py-0.5 text-[8px] font-extrabold uppercase t-sub t-text shrink-0">Plan</span>' : ''}
                  </div>
                  <div class="text-[10px] font-semibold t-muted truncate">${h.type} • Lv.${p.level} • ${p.stars === null ? 'Locked' : `${p.stars}★ ${p.tier}`}</div>
                  <div class="w-full h-1 mt-1" style="background:var(--bar-track)">
                    <div class="h-full" style="width:${st.progressPct}%;background:var(--accent)"></div>
                  </div>
                </div>
              </div>
              <span class="text-[10px] font-extrabold t-text shrink-0">${st.progressPct}%</span>
            </button>
          `;
        }).join('');
      }
      menuEl.innerHTML = menuHtml;

      menuEl.querySelectorAll('[data-select-hero]').forEach(opt => {
        opt.addEventListener('click', () => {
          state.ui.selectedHeroId = opt.dataset.selectHero;
          saveState();
          menuEl.classList.add('hidden');
          if (pickerBtn) pickerBtn.setAttribute('aria-expanded', 'false');
          renderRosterListOnly();
          renderHeroStudio();
        });
      });
    }
  }

  if (selectedHeroChanged) {
    renderHeroStudio();
  }
}

function renderHeroStudio() {
  const studio = document.getElementById('hero-studio');
  const hero = HERO_MAP[state.ui.selectedHeroId] || getAvailableHeroes()[0];
  if (!hero) return;
  const p = getHeroProgress(hero.id);
  const st = calcHeroStats(hero, p);
  const hd = (typeof HERO_DETAILS !== 'undefined' && HERO_DETAILS[hero.id]) || null;
  const badgeCls = hero.rarity === 'Rare' ? 'badge-rare' : (hero.rarity === 'Epic' ? 'badge-epic' : 'badge-mythic');

  const lvlOpts = ['<option value="">— None —</option>']
    .concat(Array.from({ length: 80 }, (_, i) => {
      const lv = i + 1;
      return `<option value="${lv}" ${p.levelTgt === lv ? 'selected' : ''}>Lv. ${lv}</option>`;
    })).join('');

  const starOpts = `<option value="" ${p.stars === null ? 'selected' : ''}>Locked</option>` +
    [0,1,2,3,4,5].map(s => `<option value="${s}" ${p.stars === s ? 'selected' : ''}>${s} Star${s === 1 ? '' : 's'}</option>`).join('');

  const tierOpts = ['T0','T1','T2','T3','T4','T5'].map(t =>
    `<option value="${t}" ${p.tier === t ? 'selected' : ''}>${t}</option>`
  ).join('');

  const shardTgtOpts = ['<option value="">—</option>']
    .concat(SHARD_STEPS.map(s => `<option value="${s[0]}" ${p.shardTgt === s[0] ? 'selected' : ''}>${s[1]}★ ${s[2]}</option>`)).join('');

  const curUnlock = getHeroSkillUnlockInfo(hero, p.stars);
  const tgtStars = getHeroTargetStars(p);
  const tgtUnlock = getHeroSkillUnlockInfo(hero, tgtStars < 0 ? null : tgtStars);

  const skillLvOpts = (cur, maxLv) => Array.from({ length: maxLv }, (_, i) => {
    const v = i + 1;
    return `<option value="${v}" ${cur === v ? 'selected' : ''}>Lv. ${v}</option>`;
  }).join('');
  const skillTgtOpts = (cur, maxLv) => {
    if (maxLv < 1) return '<option value="" selected>Locked (Req. 1★)</option>';
    return ['<option value="">—</option>']
      .concat(Array.from({ length: maxLv }, (_, i) => {
        const v = i + 1;
        return `<option value="${v}" ${cur === v ? 'selected' : ''}>Lv. ${v}</option>`;
      })).join('');
  };

  const curWidgetUnlocked = p.stars !== null && p.stars >= 1;
  const tgtWidgetUnlocked = tgtStars >= 1;
  const widOpts = cur => curWidgetUnlocked
    ? Array.from({ length: 11 }, (_, v) => `<option value="${v}" ${cur === v ? 'selected' : ''}>Lv. ${v}</option>`).join('')
    : '<option value="0" selected>Locked (Req. 1★)</option>';
  const widTgtOpts = cur => tgtWidgetUnlocked
    ? ['<option value="">— None —</option>']
        .concat(Array.from({ length: 11 }, (_, v) => `<option value="${v}" ${cur === v ? 'selected' : ''}>Lv. ${v}</option>`)).join('')
    : '<option value="" selected>Locked (Req. 1★)</option>';

  const allUnlockedSkillsMax = curUnlock.unlockedSlots > 0 &&
    p.expl.slice(0, curUnlock.unlockedExpl).every(v => v === curUnlock.maxSkillLv) &&
    p.expd.slice(0, curUnlock.unlockedExpd).every(v => v === curUnlock.maxSkillLv);
  const maxSkillsLabel = curUnlock.unlockedSlots === 0
    ? 'Locked (Req. 1★)'
    : (curUnlock.maxSkillLv < 5 ? `Max Unlocked (Lv. ${curUnlock.maxSkillLv})` : 'Max All Skills');

  studio.innerHTML = `
    <div class="t-panel p-3.5 sm:p-5 space-y-4">
      <!-- Hero View Banner -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b t-border">
        <div class="flex items-center gap-3 min-w-0">
          ${renderHeroAvatar(hero, 'lg')}
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <h2 class="text-lg sm:text-2xl font-extrabold t-text leading-tight">${escapeHtml(hero.name)}</h2>
              <span class="px-2 py-0.5 text-[10px] font-extrabold uppercase ${badgeCls}">${hero.gen}</span>
              <span class="px-2 py-0.5 text-[10px] font-extrabold uppercase t-sub t-text">${hero.type}</span>
            </div>
            <div class="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              ${renderStarsAndTiersVisual(p.stars, p.tier)}
              <span class="text-[11px] sm:text-xs font-semibold t-muted">• Lv.${p.level}/80</span>
            </div>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button id="studio-max-hero" type="button" class="flex-1 sm:flex-none px-3 py-1.5 text-xs font-bold uppercase t-btn-primary">Max Hero</button>
          <button id="studio-reset-hero" type="button" class="flex-1 sm:flex-none px-3 py-1.5 text-xs font-bold uppercase t-btn-danger">Reset</button>
        </div>
      </div>

      <!-- Max Progress Bar -->
      <div class="t-sub p-3 space-y-1.5">
        <div class="flex items-center justify-between text-xs font-extrabold uppercase">
          <span class="t-muted">Max Progress</span>
          <span class="t-text">${st.progressPct}%</span>
        </div>
        <div class="w-full h-2" style="background:var(--bar-track)">
          <div class="h-full" style="width:${st.progressPct}%;background:var(--accent)"></div>
        </div>
      </div>

      ${hd && hd.maxStats ? `
        <!-- Hero Max Level & Star-Level Reference Stats -->
        <div class="t-sub p-3 grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
          <div>
            <div class="text-[9px] font-extrabold uppercase t-muted">Max Hero ATK</div>
            <div class="text-xs font-extrabold t-text">${fmtNum(hd.maxStats.attack)}</div>
          </div>
          <div>
            <div class="text-[9px] font-extrabold uppercase t-muted">Max Hero DEF</div>
            <div class="text-xs font-extrabold t-text">${fmtNum(hd.maxStats.defense)}</div>
          </div>
          <div>
            <div class="text-[9px] font-extrabold uppercase t-muted">Max Hero HP</div>
            <div class="text-xs font-extrabold t-text">${fmtNum(hd.maxStats.health)}</div>
          </div>
          <div>
            <div class="text-[9px] font-extrabold uppercase t-muted">${hero.type} ATK</div>
            <div class="text-xs font-extrabold t-text">+${hd.maxStats.troopAtkPct.toFixed(2)}%</div>
          </div>
          <div class="col-span-2 sm:col-span-1">
            <div class="text-[9px] font-extrabold uppercase t-muted">${hero.type} DEF</div>
            <div class="text-xs font-extrabold t-text">+${hd.maxStats.troopDefPct.toFixed(2)}%</div>
          </div>
        </div>
      ` : ''}

      ${hd && hd.talent ? (() => {
        const curTalLv = (p.stars !== null && p.stars >= 1) ? Math.min(5, p.stars) : 0;
        const tgtTalLv = tgtStars >= 1 ? Math.min(5, tgtStars) : 0;
        const talCurTxt = curTalLv > 0 ? hd.talent.levels[curTalLv - 1] : 'Locked (Req. 1★)';
        const talMaxTxt = hd.talent.levels[4];
        const talTgtTxt = tgtTalLv > curTalLv ? hd.talent.levels[tgtTalLv - 1] : '';
        return `
          <!-- VIP Passive Talent (Always Active, Auto-scales 1★–5★) -->
          <div class="t-sub p-3 flex items-start gap-2.5" style="border-left:3px solid #d97706">
            ${renderHeroAssetIcon(`${hero.id}:talent`, hd.talent.name, 38, '#d97706')}
            <div class="min-w-0 flex-1 space-y-1">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-1.5 min-w-0">
                  <span class="px-1.5 py-0.5 text-[8px] font-extrabold uppercase badge-mythic shrink-0">VIP Talent</span>
                  <span class="text-xs font-extrabold t-text truncate">${escapeHtml(hd.talent.name)}</span>
                </div>
                <span class="text-[10px] font-bold t-muted shrink-0">${curTalLv > 0 ? `Lv.${curTalLv}/5` : 'Locked'} • Always Active</span>
              </div>
              <div class="text-[10px] t-muted leading-snug space-y-0.5">
                <div>Max (5★): <strong class="t-text">${escapeHtml(talMaxTxt)}</strong></div>
                <div>Cur (${curTalLv === 0 ? 'Locked' : `${curTalLv}★`}): <strong class="t-text">${escapeHtml(talCurTxt)}</strong>${talTgtTxt ? ` → Tgt (${tgtTalLv}★): <strong class="t-text">${escapeHtml(talTgtTxt)}</strong>` : ''}</div>
              </div>
            </div>
          </div>
        `;
      })() : ''}

      <!-- Spreadsheet-Style Stacked Hero View: Level + Stars & Tier -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <!-- Hero Level -->
        <div class="t-sub p-3.5 space-y-2.5 flex flex-col justify-between">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between pb-2 border-b t-border">
              <span class="text-xs font-extrabold uppercase t-text">Hero Level</span>
              <label class="inline-flex items-center gap-1.5 text-[11px] font-semibold t-muted cursor-pointer">
                <input id="studio-max-lvl" type="checkbox" ${p.level === 80 ? 'checked' : ''} class="accent-current" /> Max Lvl
              </label>
            </div>
            <div class="space-y-2">
              <div class="grid grid-cols-12 items-center gap-2">
                <label for="studio-lvl" class="col-span-5 text-[10px] font-extrabold uppercase t-muted">Current (1–80)</label>
                <input id="studio-lvl" type="number" min="1" max="80" value="${p.level}" class="col-span-7 w-full px-2.5 py-1.5 text-xs sm:text-sm font-bold t-input" />
              </div>
              <div class="grid grid-cols-12 items-center gap-2">
                <label for="studio-lvl-tgt" class="col-span-5 text-[10px] font-extrabold uppercase t-muted">Target Level</label>
                <select id="studio-lvl-tgt" class="col-span-7 w-full px-2 py-1.5 text-xs sm:text-sm font-bold t-select">${lvlOpts}</select>
              </div>
            </div>
          </div>
          <div class="pt-2 border-t t-border flex items-center justify-between text-[11px] font-semibold t-muted">
            <span>XP Needed: <strong class="t-text">${fmtCompact(st.planXp)}</strong></span>
            <span>To Max: <strong class="t-text">${fmtCompact(st.maxXpRem)}</strong></span>
          </div>
        </div>

        <!-- Stars & Tier (Stacked Rows + Visual Tier Circles) -->
        <div class="t-sub p-3.5 space-y-2.5 flex flex-col justify-between">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between pb-2 border-b t-border">
              <span class="text-xs font-extrabold uppercase t-text">Stars & Tier</span>
              <label class="inline-flex items-center gap-1.5 text-[11px] font-semibold t-muted cursor-pointer">
                <input id="studio-max-stars" type="checkbox" ${p.stars === 5 ? 'checked' : ''} class="accent-current" /> Max Stars
              </label>
            </div>
            <div class="px-2.5 py-2 border t-border flex items-center justify-between" style="background:var(--bg-panel)">
              ${renderStarsAndTiersVisual(p.stars, p.tier)}
              <span class="text-[10px] font-extrabold uppercase t-muted">${p.stars === null ? '0 / 1,075' : `${fmtNum(st.curShards)} / 1,075`}</span>
            </div>
            <div class="space-y-2">
              <div class="grid grid-cols-12 items-center gap-2">
                <label for="studio-stars" class="col-span-5 text-[10px] font-extrabold uppercase t-muted">Stars</label>
                <select id="studio-stars" class="col-span-7 w-full px-2 py-1.5 text-xs sm:text-sm font-bold t-select">${starOpts}</select>
              </div>
              <div class="grid grid-cols-12 items-center gap-2">
                <label for="studio-tier" class="col-span-5 text-[10px] font-extrabold uppercase t-muted">Tier</label>
                <select id="studio-tier" ${p.stars === null || p.stars === 5 ? 'disabled' : ''} class="col-span-7 w-full px-2 py-1.5 text-xs sm:text-sm font-bold t-select ${p.stars === null || p.stars === 5 ? 'opacity-50' : ''}">${tierOpts}</select>
              </div>
              <div class="grid grid-cols-12 items-center gap-2">
                <label for="studio-shard-tgt" class="col-span-5 text-[10px] font-extrabold uppercase t-muted">Target</label>
                <select id="studio-shard-tgt" class="col-span-7 w-full px-2 py-1.5 text-xs sm:text-sm font-bold t-select">${shardTgtOpts}</select>
              </div>
            </div>
          </div>
          <div class="pt-2 border-t t-border flex items-center justify-between text-[11px] font-semibold t-muted">
            <span>Shards Needed: <strong class="t-text">${fmtNum(st.planShards)}</strong></span>
            <span>To Max: <strong class="t-text">${fmtNum(st.maxShardsRem)}</strong></span>
          </div>
        </div>
      </div>

      <!-- Skills (Spreadsheet-Style Exploration & Expedition Columns, Star-Gated) -->
      <div class="t-sub p-3.5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b t-border">
          <div>
            <span class="text-xs font-extrabold uppercase t-text">Skills (${curUnlock.unlockedSlots}/${curUnlock.totalSlots} Unlocked • Cap Lv. ${curUnlock.maxSkillLv})</span>
            <div class="text-[10px] font-semibold t-muted">1★ unlocks Skills 1–2 (Lv. 2) • 2★ unlocks Skill 3 (Lv. 3) • 3★ Lv. 4 • 4★+ Lv. 5</div>
          </div>
          <label class="inline-flex items-center gap-1.5 text-[11px] font-semibold t-muted ${curUnlock.unlockedSlots > 0 ? 'cursor-pointer' : 'opacity-50'}">
            <input id="studio-max-skills" type="checkbox" ${allUnlockedSkillsMax ? 'checked' : ''} ${curUnlock.unlockedSlots > 0 ? '' : 'disabled'} class="accent-current" /> ${maxSkillsLabel}
          </label>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Exploration -->
          <div class="space-y-2">
            <div class="flex items-center justify-between text-[10px] font-extrabold uppercase t-muted">
              <span>Exploration</span>
              <span>Plan: <strong class="t-text">${fmtNum(st.planExpl)}</strong> / Max: ${fmtNum(st.maxExplRem)}</span>
            </div>
            ${Array.from({ length: hero.explSlots }, (_, idx) => {
              const isLocked = idx >= curUnlock.unlockedExpl;
              const reqStar = getSkillUnlockReqStar(idx);
              const skMeta = hd && hd.expl && hd.expl[idx];
              const skLabel = skMeta ? skMeta.name : `Skill ${idx + 1}`;
              const skTitle = skMeta ? `${skMeta.name}: ${skMeta.desc}` : skLabel;
              return `
              <div class="grid grid-cols-12 items-center gap-2" title="${escapeHtml(skTitle)}">
                <label class="col-span-5 flex items-center gap-1.5 text-[10px] font-bold t-text min-w-0">${renderHeroAssetIcon(`${hero.id}:expl:${idx}`, skLabel, 24, hero.rarity === 'Rare' ? '#1d4ed8' : (hero.rarity === 'Epic' ? '#6d28d9' : '#d97706'))}<span class="truncate">${escapeHtml(skLabel)}</span></label>
                ${isLocked
                  ? `<select disabled class="col-span-7 w-full px-2 py-1 text-xs font-bold t-select opacity-50"><option selected>Locked (Req. ${reqStar}★)</option></select>`
                  : `<select data-skill-type="expl" data-skill-idx="${idx}" class="col-span-7 w-full px-2 py-1 text-xs font-bold t-select">${skillLvOpts(p.expl[idx], curUnlock.maxSkillLv)}</select>`}
              </div>
              `;
            }).join('')}
            <div class="grid grid-cols-12 items-center gap-2 pt-1 border-t t-border">
              <label for="studio-expl-tgt" class="col-span-5 text-[10px] font-extrabold uppercase t-muted">Target All</label>
              <select id="studio-expl-tgt" ${tgtUnlock.maxSkillLv < 1 ? 'disabled' : ''} class="col-span-7 w-full px-2 py-1 text-xs font-bold t-select ${tgtUnlock.maxSkillLv < 1 ? 'opacity-50' : ''}">${skillTgtOpts(p.explTgt, tgtUnlock.maxSkillLv)}</select>
            </div>
          </div>

          <!-- Expedition -->
          <div class="space-y-2">
            <div class="flex items-center justify-between text-[10px] font-extrabold uppercase t-muted">
              <span>Expedition</span>
              <span>Plan: <strong class="t-text">${fmtNum(st.planExpd)}</strong> / Max: ${fmtNum(st.maxExpdRem)}</span>
            </div>
            ${Array.from({ length: hero.expdSlots }, (_, idx) => {
              const isLocked = idx >= curUnlock.unlockedExpd;
              const reqStar = getSkillUnlockReqStar(idx);
              const skMeta = hd && hd.expd && hd.expd[idx];
              const skLabel = skMeta ? skMeta.name : `Skill ${idx + 1}`;
              const skTitle = skMeta ? `${skMeta.name}: ${skMeta.desc}` : skLabel;
              return `
              <div class="grid grid-cols-12 items-center gap-2" title="${escapeHtml(skTitle)}">
                <label class="col-span-5 flex items-center gap-1.5 text-[10px] font-bold t-text min-w-0">${renderHeroAssetIcon(`${hero.id}:expd:${idx}`, skLabel, 24, hero.rarity === 'Rare' ? '#1d4ed8' : (hero.rarity === 'Epic' ? '#6d28d9' : '#d97706'))}<span class="truncate">${escapeHtml(skLabel)}</span></label>
                ${isLocked
                  ? `<select disabled class="col-span-7 w-full px-2 py-1 text-xs font-bold t-select opacity-50"><option selected>Locked (Req. ${reqStar}★)</option></select>`
                  : `<select data-skill-type="expd" data-skill-idx="${idx}" class="col-span-7 w-full px-2 py-1 text-xs font-bold t-select">${skillLvOpts(p.expd[idx], curUnlock.maxSkillLv)}</select>`}
              </div>
              `;
            }).join('')}
            <div class="grid grid-cols-12 items-center gap-2 pt-1 border-t t-border">
              <label for="studio-expd-tgt" class="col-span-5 text-[10px] font-extrabold uppercase t-muted">Target All</label>
              <select id="studio-expd-tgt" ${tgtUnlock.maxSkillLv < 1 ? 'disabled' : ''} class="col-span-7 w-full px-2 py-1 text-xs font-bold t-select ${tgtUnlock.maxSkillLv < 1 ? 'opacity-50' : ''}">${skillTgtOpts(p.expdTgt, tgtUnlock.maxSkillLv)}</select>
            </div>
          </div>
        </div>
      </div>

      ${hero.hasWidget ? `
        <!-- Exclusive Gear Widget (Stacked Rows, 1★ Gated) -->
        <div class="t-sub p-3.5 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b t-border">
            <div class="flex items-center gap-2.5 min-w-0">
              ${renderHeroAssetIcon(`${hero.id}:widget`, (hd && hd.widget ? hd.widget.name : `${hero.name} Widget`), 36, '#d97706')}
              <div class="min-w-0">
                <span class="text-xs font-extrabold uppercase t-text">${hd && hd.widget ? `${escapeHtml(hd.widget.name)} — Exclusive Gear (Lv. 0–10)` : 'Exclusive Gear Widget (Lv. 0–10)'}</span>
                ${!curWidgetUnlocked ? '<div class="text-[10px] font-semibold t-muted">Unlocks at 1★ ascension (full Lv. 0–10 available once unlocked)</div>' : ''}
              </div>
            </div>
            <label class="inline-flex items-center gap-1.5 text-[11px] font-semibold t-muted ${curWidgetUnlocked ? 'cursor-pointer' : 'opacity-50'}">
              <input id="studio-max-wid" type="checkbox" ${curWidgetUnlocked && p.widget === 10 ? 'checked' : ''} ${curWidgetUnlocked ? '' : 'disabled'} class="accent-current" /> ${curWidgetUnlocked ? 'Max Widget' : 'Locked (Req. 1★)'}
            </label>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div class="grid grid-cols-12 items-center gap-2">
              <label for="studio-wid" class="col-span-5 text-[10px] font-extrabold uppercase t-muted">Current</label>
              <select id="studio-wid" ${curWidgetUnlocked ? '' : 'disabled'} class="col-span-7 w-full px-2 py-1.5 text-xs sm:text-sm font-bold t-select ${curWidgetUnlocked ? '' : 'opacity-50'}">${widOpts(p.widget || 0)}</select>
            </div>
            <div class="grid grid-cols-12 items-center gap-2">
              <label for="studio-wid-tgt" class="col-span-5 text-[10px] font-extrabold uppercase t-muted">Target</label>
              <select id="studio-wid-tgt" ${tgtWidgetUnlocked ? '' : 'disabled'} class="col-span-7 w-full px-2 py-1.5 text-xs sm:text-sm font-bold t-select ${tgtWidgetUnlocked ? '' : 'opacity-50'}">${widTgtOpts(p.widgetTgt)}</select>
            </div>
          </div>
          ${hd && hd.widget ? (() => {
            const curWidLv = curWidgetUnlocked ? (p.widget || 0) : 0;
            const tgtWidLv = (tgtWidgetUnlocked && p.widgetTgt !== null && p.widgetTgt > curWidLv) ? p.widgetTgt : curWidLv;
            const curExplLv = curWidLv <= 0 ? 0 : Math.min(5, Math.ceil(curWidLv / 2));
            const tgtExplLv = tgtWidLv <= 0 ? 0 : Math.min(5, Math.ceil(tgtWidLv / 2));
            const curExpdLv = curWidLv < 2 ? 0 : Math.min(5, Math.floor(curWidLv / 2));
            const tgtExpdLv = tgtWidLv < 2 ? 0 : Math.min(5, Math.floor(tgtWidLv / 2));
            const renderWidSkillRow = (assetKey, typeLbl, sk, curLv, tgtLv, unlockReqLv) => {
              const lvArr = Array.isArray(sk.levels) ? sk.levels : [];
              if (lvArr.length === 0) {
                return `<div class="flex items-start gap-2">${renderHeroAssetIcon(assetKey, sk.name, 26, '#d97706')}<div class="min-w-0"><strong class="t-text">${escapeHtml(sk.name)} (${typeLbl}):</strong> ${escapeHtml(sk.desc)}</div></div>`;
              }
              const curTxt = curLv > 0 ? lvArr[curLv - 1] : `Locked (Req. Widget Lv.${unlockReqLv})`;
              const tgtTxt = tgtLv > curLv ? lvArr[tgtLv - 1] : '';
              const maxTxt = lvArr[lvArr.length - 1];
              return `
                <div class="flex items-start gap-2" title="${escapeHtml(`${sk.name}: ${sk.desc}`)}">
                  ${renderHeroAssetIcon(assetKey, sk.name, 28, '#d97706')}
                  <div class="min-w-0 flex-1 space-y-0.5">
                    <div class="flex flex-wrap items-center justify-between gap-1">
                      <span class="font-extrabold t-text">${escapeHtml(sk.name)} <span class="font-semibold t-muted">(${typeLbl})</span></span>
                      <span class="text-[9px] font-bold t-muted">${curLv > 0 ? `Lv.${curLv}/5` : 'Locked'}</span>
                    </div>
                    <div class="leading-snug">
                      <span>Cur: <strong class="t-text">${escapeHtml(curTxt)}</strong></span>
                      ${tgtTxt ? `<span> → Tgt (Lv.${tgtLv}): <strong class="t-text">${escapeHtml(tgtTxt)}</strong></span>` : ''}
                      <span class="opacity-75"> • Max: ${escapeHtml(maxTxt)}</span>
                    </div>
                  </div>
                </div>
              `;
            };
            return `
            <div class="t-panel p-2.5 text-[10px] t-muted space-y-1.5">
              <div class="flex flex-wrap gap-x-3 gap-y-0.5 font-semibold">
                <span>Max Power: <strong class="t-text">${fmtNum(hd.widget.power)}</strong></span>
                <span>ATK/DEF/HP: <strong class="t-text">${fmtNum(hd.widget.attack)}/${fmtNum(hd.widget.defense)}/${fmtNum(hd.widget.health)}</strong></span>
                <span>${hero.type} Leth/HP: <strong class="t-text">+${hd.widget.lethalityPct.toFixed(2)}%</strong></span>
              </div>
              <div class="pt-1.5 border-t t-border space-y-2">
                ${renderWidSkillRow(`${hero.id}:widget:expl`, 'Expl', hd.widget.explSkill, curExplLv, tgtExplLv, 1)}
                ${renderWidSkillRow(`${hero.id}:widget:expd`, 'Expd', hd.widget.expdSkill, curExpdLv, tgtExpdLv, 2)}
              </div>
            </div>
            `;
          })() : ''}
          <div class="pt-2 border-t t-border flex items-center justify-between text-[11px] font-semibold t-muted">
            <span>Widgets Needed: <strong class="t-text">${fmtNum(st.planWid)}</strong></span>
            <span>To Max: <strong class="t-text">${fmtNum(st.maxWidRem)}</strong></span>
          </div>
        </div>
      ` : ''}

      <!-- Compact Hero View Upgrade Summary Strip -->
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-center">
        <div class="t-sub p-2">
          <div class="text-[9px] font-extrabold uppercase t-muted">Plan XP</div>
          <div class="text-xs font-extrabold t-text">${fmtCompact(st.planXp)}</div>
        </div>
        <div class="t-sub p-2">
          <div class="text-[9px] font-extrabold uppercase t-muted">Plan Shards</div>
          <div class="text-xs font-extrabold t-text">${fmtNum(st.planShards)}</div>
        </div>
        <div class="t-sub p-2">
          <div class="text-[9px] font-extrabold uppercase t-muted">Plan Expl</div>
          <div class="text-xs font-extrabold t-text">${fmtNum(st.planExpl)}</div>
        </div>
        <div class="t-sub p-2">
          <div class="text-[9px] font-extrabold uppercase t-muted">Plan Expd</div>
          <div class="text-xs font-extrabold t-text">${fmtNum(st.planExpd)}</div>
        </div>
        <div class="t-sub p-2 col-span-2 sm:col-span-1">
          <div class="text-[9px] font-extrabold uppercase t-muted">Plan Widget</div>
          <div class="text-xs font-extrabold t-text">${hero.hasWidget ? fmtNum(st.planWid) : '—'}</div>
        </div>
      </div>
    </div>
  `;

  // Bind Studio Events
  document.getElementById('studio-max-hero').addEventListener('click', () => {
    updateHeroProgress(hero.id, cur => ({
      ...cur,
      level: 80, levelTgt: null,
      stars: 5, tier: 'T0', shardTgt: null,
      expl: Array(hero.explSlots).fill(5), explTgt: null,
      expd: Array(hero.expdSlots).fill(5), expdTgt: null,
      widget: hero.hasWidget ? 10 : null, widgetTgt: null
    }));
  });
  document.getElementById('studio-reset-hero').addEventListener('click', () => {
    delete state.heroes[hero.id];
    saveState();
    renderActiveTab();
  });
  document.getElementById('studio-max-lvl').addEventListener('change', e => {
    updateHeroProgress(hero.id, cur => ({ ...cur, level: e.target.checked ? 80 : 1 }));
  });
  document.getElementById('studio-lvl').addEventListener('change', e => {
    const v = Math.min(80, Math.max(1, Number(e.target.value) || 1));
    updateHeroProgress(hero.id, cur => ({ ...cur, level: v }));
  });
  document.getElementById('studio-lvl-tgt').addEventListener('change', e => {
    updateHeroProgress(hero.id, cur => ({ ...cur, levelTgt: e.target.value ? Number(e.target.value) : null }));
  });
  document.getElementById('studio-max-stars').addEventListener('change', e => {
    updateHeroProgress(hero.id, cur => ({ ...cur, stars: e.target.checked ? 5 : null, tier: 'T0' }));
  });
  document.getElementById('studio-stars').addEventListener('change', e => {
    const val = e.target.value === '' ? null : Number(e.target.value);
    updateHeroProgress(hero.id, cur => ({ ...cur, stars: val, tier: val === 5 ? 'T0' : cur.tier }));
  });
  document.getElementById('studio-tier').addEventListener('change', e => {
    updateHeroProgress(hero.id, cur => ({ ...cur, tier: e.target.value }));
  });
  document.getElementById('studio-shard-tgt').addEventListener('change', e => {
    updateHeroProgress(hero.id, cur => ({ ...cur, shardTgt: e.target.value || null }));
  });
  document.getElementById('studio-max-skills').addEventListener('change', e => {
    updateHeroProgress(hero.id, cur => {
      const u = getHeroSkillUnlockInfo(hero, cur.stars);
      if (u.unlockedSlots === 0) return cur;
      const lv = e.target.checked ? u.maxSkillLv : 1;
      const nextExpl = Array.from({ length: hero.explSlots }, (_, idx) => (idx < u.unlockedExpl ? lv : 1));
      const nextExpd = Array.from({ length: hero.expdSlots }, (_, idx) => (idx < u.unlockedExpd ? lv : 1));
      return { ...cur, expl: nextExpl, expd: nextExpd };
    });
  });
  studio.querySelectorAll('[data-skill-type]').forEach(sel => {
    sel.addEventListener('change', e => {
      const t = sel.dataset.skillType;
      const idx = Number(sel.dataset.skillIdx);
      updateHeroProgress(hero.id, cur => {
        const arr = cur[t].slice();
        arr[idx] = Number(e.target.value) || 1;
        return { ...cur, [t]: arr };
      });
    });
  });
  document.getElementById('studio-expl-tgt').addEventListener('change', e => {
    updateHeroProgress(hero.id, cur => ({ ...cur, explTgt: e.target.value ? Number(e.target.value) : null }));
  });
  document.getElementById('studio-expd-tgt').addEventListener('change', e => {
    updateHeroProgress(hero.id, cur => ({ ...cur, expdTgt: e.target.value ? Number(e.target.value) : null }));
  });
  if (hero.hasWidget) {
    document.getElementById('studio-max-wid').addEventListener('change', e => {
      updateHeroProgress(hero.id, cur => {
        if (cur.stars === null || cur.stars < 1) return cur;
        return { ...cur, widget: e.target.checked ? 10 : 0 };
      });
    });
    document.getElementById('studio-wid').addEventListener('change', e => {
      updateHeroProgress(hero.id, cur => ({ ...cur, widget: Number(e.target.value) || 0 }));
    });
    document.getElementById('studio-wid-tgt').addEventListener('change', e => {
      updateHeroProgress(hero.id, cur => ({ ...cur, widgetTgt: e.target.value === '' ? null : Number(e.target.value) }));
    });
  }
}

/* =========================================================================
   7. TAB 2: HERO UPGRADES (WITH INVENTORY DEDUCTIONS)
   ========================================================================= */
function renderUpgradesTab() {
  const mode = state.ui.upgMode;
  document.getElementById('upg-mode-planned').className = `px-3 py-1.5 text-xs font-bold uppercase ${mode === 'planned' ? 't-btn-primary' : 't-btn'}`;
  document.getElementById('upg-mode-max').className = `px-3 py-1.5 text-xs font-bold uppercase ${mode === 'max' ? 't-btn-primary' : 't-btn'}`;

  const genSel = document.getElementById('upg-gen-filter');
  const gens = ['All', ...getAvailableGenerations()];
  if (!gens.includes(state.ui.upgGen)) state.ui.upgGen = 'All';
  genSel.innerHTML = gens.map(g => `<option value="${g}" ${state.ui.upgGen === g ? 'selected' : ''}>${g === 'All' ? 'All Gens' : g}</option>`).join('');

  document.getElementById('upg-troop-filter').value = state.ui.upgTroop;
  document.getElementById('upg-only-planned').checked = state.ui.upgOnlyPlanned;

  const avail = getAvailableHeroes();
  const q = (state.ui.upgSearch || '').trim().toLowerCase();
  const filtered = avail.filter(h => {
    if (state.ui.upgGen !== 'All' && h.gen !== state.ui.upgGen) return false;
    if (state.ui.upgTroop !== 'All' && h.type !== state.ui.upgTroop) return false;
    if (q && !h.name.toLowerCase().includes(q) && !h.gen.toLowerCase().includes(q)) return false;
    if (state.ui.upgOnlyPlanned) {
      const st = calcHeroStats(h, getHeroProgress(h.id));
      if (!st.hasPlan) return false;
    }
    return true;
  });

  document.getElementById('upg-count-label').textContent = `${filtered.length} Heroes`;

  // Aggregate Gross & Net Needs with Inventory Rules
  const inv = state.inventory;
  let grossXp = 0;
  const grossExpl = { Rare: 0, Epic: 0, Mythic: 0 };
  const grossExpd = { Rare: 0, Epic: 0, Mythic: 0 };
  const shardPoolNeed = { Rare: 0, Epic: 0, Mythic: 0 };
  let lockedExclShardNeed = 0;
  let vipShardNeed = 0;
  let grossShardsTotal = 0;
  let grossWidgetsTotal = 0;
  const widgetGenNeed = {};
  let vipWidgetNeed = 0;

  const heroRows = filtered.map(h => {
    const p = getHeroProgress(h.id);
    const st = calcHeroStats(h, p);
    const xp = mode === 'planned' ? st.planXp : st.maxXpRem;
    const shards = mode === 'planned' ? st.planShards : st.maxShardsRem;
    const expl = mode === 'planned' ? st.planExpl : st.maxExplRem;
    const expd = mode === 'planned' ? st.planExpd : st.maxExpdRem;
    const wid = mode === 'planned' ? st.planWid : st.maxWidRem;

    grossXp += xp;
    grossExpl[h.rarity] += expl;
    grossExpd[h.rarity] += expd;
    grossShardsTotal += shards;
    grossWidgetsTotal += wid;

    // Exclusive shards apply first; locked heroes need 10 exclusive shards to unlock before General Shards apply. VIP excluded from General Shards.
    const ownExclShards = Number(inv.heroShards[h.id]) || 0;
    let remShards = Math.max(0, shards - ownExclShards);
    let heroLockedRem = 0;
    if (st.isLocked && shards > 0) {
      const unlockNeed = Math.min(10, shards);
      const unlockCovered = Math.min(unlockNeed, ownExclShards);
      heroLockedRem = unlockNeed - unlockCovered;
      lockedExclShardNeed += heroLockedRem;
      remShards = Math.max(0, remShards - heroLockedRem);
    }
    if (h.gen === 'VIP') {
      vipShardNeed += remShards;
    } else {
      shardPoolNeed[h.rarity] += remShards;
    }

    // Exclusive widgets apply first; Generation Widget Chests apply to matching S1–S18 generation (VIP excluded).
    if (h.hasWidget && wid > 0) {
      const ownWid = Number(inv.heroWidgets[h.id]) || 0;
      const remWid = Math.max(0, wid - ownWid);
      if (h.gen === 'VIP') {
        vipWidgetNeed += remWid;
      } else {
        widgetGenNeed[h.gen] = (widgetGenNeed[h.gen] || 0) + remWid;
      }
    }

    return { hero: h, p, st, xp, shards, expl, expd, wid, ownExclShards };
  });

  const ownedXpTotal = getTotalOwnedHeroXp(inv);
  const netXp = Math.max(0, grossXp - ownedXpTotal);
  const wc = getWarChantYield(inv);

  const netShardsByRarity = {
    Rare: Math.max(0, shardPoolNeed.Rare - (inv.genShards.Rare || 0)),
    Epic: Math.max(0, shardPoolNeed.Epic - (inv.genShards.Epic || 0)),
    Mythic: Math.max(0, shardPoolNeed.Mythic - ((inv.genShards.Mythic || 0) + wc.mythicShards))
  };
  const netShardsTotal = lockedExclShardNeed + vipShardNeed + netShardsByRarity.Rare + netShardsByRarity.Epic + netShardsByRarity.Mythic;

  const netExplByRarity = {
    Rare: Math.max(0, grossExpl.Rare - (inv.explBooks.Rare || 0)),
    Epic: Math.max(0, grossExpl.Epic - (inv.explBooks.Epic || 0)),
    Mythic: Math.max(0, grossExpl.Mythic - (inv.explBooks.Mythic || 0))
  };
  const netExplTotal = netExplByRarity.Rare + netExplByRarity.Epic + netExplByRarity.Mythic;

  const netExpdByRarity = {
    Rare: Math.max(0, grossExpd.Rare - (inv.expdBooks.Rare || 0)),
    Epic: Math.max(0, grossExpd.Epic - (inv.expdBooks.Epic || 0)),
    Mythic: Math.max(0, grossExpd.Mythic - (inv.expdBooks.Mythic || 0))
  };
  const netExpdTotal = netExpdByRarity.Rare + netExpdByRarity.Epic + netExpdByRarity.Mythic;

  let netWidgetsTotal = vipWidgetNeed;
  for (const [gen, need] of Object.entries(widgetGenNeed)) {
    const ownGenWid = Number(inv.genWidgets[gen]) || 0;
    netWidgetsTotal += Math.max(0, need - ownGenWid);
  }

  const grossExplTotal = grossExpl.Rare + grossExpl.Epic + grossExpl.Mythic;
  const grossExpdTotal = grossExpd.Rare + grossExpd.Epic + grossExpd.Mythic;

  document.getElementById('upgrades-kpi-cards').innerHTML = [
    renderKpiCard(
      'Hero XP Needed',
      fmtCompact(netXp),
      `Gross: ${fmtCompact(grossXp)} • Own: ${fmtCompact(ownedXpTotal)}`
    ),
    renderKpiCard(
      'Shards Needed',
      fmtNum(netShardsTotal),
      `R:${fmtNum(netShardsByRarity.Rare)} E:${fmtNum(netShardsByRarity.Epic)} M:${fmtNum(netShardsByRarity.Mythic)}${lockedExclShardNeed ? ` • Lock:${fmtNum(lockedExclShardNeed)}` : ''}${vipShardNeed ? ` • VIP:${fmtNum(vipShardNeed)}` : ''}${wc.mythicShards ? ' (incl. War Chant)' : ''}`
    ),
    renderKpiCard(
      'Expl. Manuals',
      fmtNum(netExplTotal),
      `Gross: ${fmtNum(grossExplTotal)} • R:${fmtNum(netExplByRarity.Rare)} E:${fmtNum(netExplByRarity.Epic)} M:${fmtNum(netExplByRarity.Mythic)}`
    ),
    renderKpiCard(
      'Expd. Manuals',
      fmtNum(netExpdTotal),
      `Gross: ${fmtNum(grossExpdTotal)} • R:${fmtNum(netExpdByRarity.Rare)} E:${fmtNum(netExpdByRarity.Epic)} M:${fmtNum(netExpdByRarity.Mythic)}`
    ),
    renderKpiCard(
      'Widgets Needed',
      fmtNum(netWidgetsTotal),
      `Gross: ${fmtNum(grossWidgetsTotal)}${vipWidgetNeed ? ` • VIP:${fmtNum(vipWidgetNeed)}` : ''}`
    )
  ].join('');

  const listEl = document.getElementById('upgrades-list');
  if (heroRows.length === 0) {
    listEl.innerHTML = `<div class="t-panel p-8 text-center text-xs font-semibold t-muted">No heroes match your current filters.</div>`;
    return;
  }

  const groups = new Map();
  for (const row of heroRows) {
    if (!groups.has(row.hero.gen)) groups.set(row.hero.gen, []);
    groups.get(row.hero.gen).push(row);
  }

  let html = '';
  for (const [genName, rows] of groups.entries()) {
    html += `<div class="space-y-2.5">
      <div class="flex items-center justify-between px-3 py-1.5 t-sub text-xs font-extrabold uppercase tracking-wider t-muted">
        <span>${genName}</span>
        <span>${rows.length} Hero${rows.length === 1 ? '' : 'es'}</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${rows.map(({ hero: h, p, st, xp, shards, expl, expd, wid }) => {
          const badgeCls = h.rarity === 'Rare' ? 'badge-rare' : (h.rarity === 'Epic' ? 'badge-epic' : 'badge-mythic');
          return `
            <div class="t-panel p-3.5 space-y-2.5">
              <div class="flex items-center justify-between gap-2.5">
                <div class="flex items-center gap-2.5 min-w-0">
                  ${renderHeroAvatar(h, 'sm')}
                  <div class="min-w-0">
                    <div class="flex items-center gap-1.5">
                      <span class="text-sm font-extrabold t-text truncate">${escapeHtml(h.name)}</span>
                      <span class="px-1.5 py-0.5 text-[9px] font-extrabold uppercase ${badgeCls}">${h.gen}</span>
                    </div>
                    <div class="text-[11px] t-muted truncate">${h.type} • Lv.${p.level} • ${formatStarsSummary(p.stars, p.tier)}</div>
                  </div>
                </div>
                <button type="button" data-edit-hero="${h.id}" class="px-2.5 py-1 text-[10px] font-extrabold uppercase t-btn shrink-0">Edit</button>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-center">
                <div class="t-sub p-1.5">
                  <div class="text-[9px] font-bold uppercase t-muted">XP</div>
                  <div class="text-xs font-extrabold t-text">${fmtCompact(xp)}</div>
                </div>
                <div class="t-sub p-1.5">
                  <div class="text-[9px] font-bold uppercase t-muted">Shards</div>
                  <div class="text-xs font-extrabold t-text">${fmtNum(shards)}</div>
                </div>
                <div class="t-sub p-1.5">
                  <div class="text-[9px] font-bold uppercase t-muted">Expl</div>
                  <div class="text-xs font-extrabold t-text">${fmtNum(expl)}</div>
                </div>
                <div class="t-sub p-1.5">
                  <div class="text-[9px] font-bold uppercase t-muted">Expd</div>
                  <div class="text-xs font-extrabold t-text">${fmtNum(expd)}</div>
                </div>
                <div class="t-sub p-1.5 col-span-2 sm:col-span-1">
                  <div class="text-[9px] font-bold uppercase t-muted">Widget</div>
                  <div class="text-xs font-extrabold t-text">${h.hasWidget ? fmtNum(wid) : '—'}</div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>`;
  }
  listEl.innerHTML = html;

  listEl.querySelectorAll('[data-edit-hero]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.ui.selectedHeroId = btn.dataset.editHero;
      switchTab('roster');
    });
  });
}

function renderKpiCard(label, value, sub) {
  return `
    <div class="t-sub p-3 space-y-1">
      <div class="text-[10px] font-extrabold uppercase tracking-wider t-muted">${escapeHtml(label)}</div>
      <div class="text-lg sm:text-xl font-extrabold t-text leading-tight">${escapeHtml(value)}</div>
      <div class="text-[10px] font-semibold t-muted leading-snug">${escapeHtml(sub)}</div>
    </div>
  `;
}

/* =========================================================================
   8. TAB 3: HERO GEAR CALCULATOR (MULTI-SET + RARITY & LEGENDARY TOGGLES)
   ========================================================================= */
function renderGearTab() {
  const activeSet = state.gearSets.find(s => s.id === state.activeGearSetId) || state.gearSets[0];
  if (!activeSet) return;
  state.activeGearSetId = activeSet.id;

  const redAllowed = state.seasonCap >= 2;
  const setSel = document.getElementById('gear-set-select');
  setSel.innerHTML = state.gearSets.map(s =>
    `<option value="${s.id}" ${s.id === activeSet.id ? 'selected' : ''}>${escapeHtml(s.name)}</option>`
  ).join('');

  document.getElementById('gear-scope-active').className =
    `px-3 py-1.5 text-xs font-bold uppercase ${state.gearScope === 'active' ? 't-btn-primary' : 't-btn'}`;
  document.getElementById('gear-scope-all').className =
    `px-3 py-1.5 text-xs font-bold uppercase ${state.gearScope === 'all' ? 't-btn-primary' : 't-btn'}`;
  document.getElementById('gear-max-set').textContent =
    redAllowed ? 'Target All Red +100 / M20' : 'Target All Mythic 100 / M10';

  const setsToSum = state.gearScope === 'all' ? state.gearSets : [activeSet];
  let totXp = 0, totStones = 0, totMithril = 0, totMythicGear = 0;
  for (const setObj of setsToSum) {
    for (const troop of GEAR_TROOPS) {
      for (const slot of GEAR_SLOTS) {
        const c = calcGearPieceCost(setObj.pieces[troop][slot.id], redAllowed);
        totXp += c.xp;
        totStones += c.stones;
        totMithril += c.mithril;
        totMythicGear += c.mythicGear;
      }
    }
  }

  const invGear = state.inventory.gear || {};
  const wc = getWarChantYield(state.inventory);
  const ownXp = getTotalOwnedGearXp(state.inventory);
  const ownStones = (invGear.stones || 0) + wc.stones;
  const ownMithril = invGear.mithril || 0;
  const ownMythicGear = invGear.mythicGear || 0;

  document.getElementById('gear-kpi-cards').innerHTML = [
    renderKpiCard(
      'Enhancement XP',
      fmtCompact(Math.max(0, totXp - ownXp)),
      `Gross: ${fmtCompact(totXp)} • Own: ${fmtCompact(ownXp)}${wc.gearXp ? ' (incl. War Chant)' : ''}`
    ),
    renderKpiCard(
      'Essence Stones',
      fmtNum(Math.max(0, totStones - ownStones)),
      `Gross: ${fmtNum(totStones)} • Own: ${fmtNum(ownStones)}${wc.stones ? ' (incl. War Chant)' : ''}`
    ),
    redAllowed
      ? renderKpiCard('Mithril', fmtNum(Math.max(0, totMithril - ownMithril)), `Gross: ${fmtNum(totMithril)} • Own: ${fmtNum(ownMithril)}`)
      : renderKpiCard('Mithril', 'Unlocks S2', 'Legendary Red Hero Gear unlocks Day 40 (S2)'),
    redAllowed
      ? renderKpiCard('Mythic Gear Pieces', fmtNum(Math.max(0, totMythicGear - ownMythicGear)), `Gross: ${fmtNum(totMythicGear)} • Own: ${fmtNum(ownMythicGear)}`)
      : renderKpiCard('Mythic Gear Pieces', 'Unlocks S2', 'Required for Red Empowerment & M11–M20')
  ].join('');

  const lvlOpts = (cur, minLvl, maxLvl) => {
    let out = '';
    for (let lv = minLvl; lv <= maxLvl; lv++) {
      out += `<option value="${lv}" ${cur === lv ? 'selected' : ''}>${formatGearLevelLabel(lv)}</option>`;
    }
    return out;
  };
  const mastMainOpts = (selected, minMain, maxMast) => {
    let out = '';
    for (let m = minMain; m <= maxMast; m++) {
      out += `<option value="${m}" ${selected === m ? 'selected' : ''}>M${m}</option>`;
    }
    return out;
  };
  const mastSubOpts = (mainLv, selectedSub, minSub, maxMast) => {
    const maxS = getMasteryMaxSub(mainLv, maxMast);
    if (mainLv < 4) return `<option value="0" selected>—</option>`;
    let out = '';
    for (let s = minSub; s <= maxS; s++) {
      out += `<option value="${s}" ${selectedSub === s ? 'selected' : ''}>-${s}</option>`;
    }
    return out;
  };

  const RARITY_BTNS = [
    { id: 'Uncommon', label: 'Grn', title: 'Uncommon (Green)', color: '#15803d' },
    { id: 'Rare', label: 'Blu', title: 'Rare (Blue)', color: '#1d4ed8' },
    { id: 'Epic', label: 'Pur', title: 'Epic (Purple)', color: '#6d28d9' },
    { id: 'Mythic', label: 'Org', title: 'Mythic (Orange)', color: '#b45309' }
  ];

  // Aggregate Current, Target & Max Expedition Buffs per Troop for Active Set
  const troopBuffs = {};
  for (const troop of GEAR_TROOPS) {
    const agg = {
      curLeth: 0, tgtLeth: 0, maxLeth: 0,
      curHp: 0, tgtHp: 0, maxHp: 0,
      curAtk: 0, tgtAtk: 0, maxAtk: 0,
      curDef: 0, tgtDef: 0, maxDef: 0,
      hasRed: false
    };
    for (const slot of GEAR_SLOTS) {
      const n = normalizeGearPiece(activeSet.pieces[troop][slot.id], redAllowed);
      const curSt = calcGearPieceStats(slot.id, n.rarity, n.isLegendary, n.curLvl, n.curMastery, n.curMasterySub);
      const tgtSt = calcGearPieceStats(slot.id, n.rarity, n.isLegendary, n.tgtLvl, n.tgtMastery, n.tgtMasterySub);
      const maxSt = calcGearPieceStats(slot.id, n.rarity, n.isLegendary, n.maxLvl, n.isMythic ? n.maxMast : 0, 0);
      if (slot.stat === 'Lethality') {
        agg.curLeth += curSt.totalPrimaryPct;
        agg.tgtLeth += tgtSt.totalPrimaryPct;
        agg.maxLeth += maxSt.totalPrimaryPct;
      } else {
        agg.curHp += curSt.totalPrimaryPct;
        agg.tgtHp += tgtSt.totalPrimaryPct;
        agg.maxHp += maxSt.totalPrimaryPct;
      }
      if (n.isLegendary) agg.hasRed = true;
      agg.curAtk += curSt.expAtk;
      agg.tgtAtk += tgtSt.expAtk;
      agg.maxAtk += maxSt.expAtk;
      agg.curDef += curSt.expDef;
      agg.tgtDef += tgtSt.expDef;
      agg.maxDef += maxSt.expDef;
    }
    troopBuffs[troop] = agg;
  }

  const fmtStatPair = (cur, tgt) => {
    const cStr = `+${cur.toFixed(2)}%`;
    return tgt > cur + 0.001 ? `${cStr} → +${tgt.toFixed(2)}%` : cStr;
  };
  const fmtIntPair = (cur, tgt) => {
    const cStr = `+${cur}%`;
    return tgt > cur ? `${cStr} → +${tgt}%` : cStr;
  };

  const gearStatsBar = document.getElementById('gear-stats-bar');
  if (gearStatsBar) {
    gearStatsBar.innerHTML = GEAR_TROOPS.map(troop => {
      const a = troopBuffs[troop];
      return `
        <div class="t-panel p-2 space-y-0.5">
          <div class="text-[10px] font-extrabold uppercase t-text">${troop} Buffs <span class="font-semibold t-muted">(${escapeHtml(activeSet.name)})</span></div>
          <div class="text-[10px] font-semibold t-muted">Leth: <strong class="t-text">${fmtStatPair(a.curLeth, a.tgtLeth)}</strong> <span class="opacity-75">(Max +${a.maxLeth.toFixed(0)}%)</span></div>
          <div class="text-[10px] font-semibold t-muted">Health: <strong class="t-text">${fmtStatPair(a.curHp, a.tgtHp)}</strong> <span class="opacity-75">(Max +${a.maxHp.toFixed(0)}%)</span></div>
          ${a.hasRed ? `<div class="text-[10px] font-semibold t-muted">Emp ATK: <strong class="t-text">${fmtIntPair(a.curAtk, a.tgtAtk)}</strong> • DEF: <strong class="t-text">${fmtIntPair(a.curDef, a.tgtDef)}</strong> <span class="opacity-75">(Max +${a.maxAtk}%/+${a.maxDef}%)</span></div>` : ''}
        </div>
      `;
    }).join('');
  }

  const container = document.getElementById('gear-troop-sections');
  container.innerHTML = GEAR_TROOPS.map(troop => {
    const a = troopBuffs[troop];
    return `
    <div class="t-panel p-4 space-y-3">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2 border-b t-border">
        <div class="flex items-center gap-2">
          <h3 class="text-xs sm:text-sm font-extrabold uppercase tracking-wide t-text">${troop} Hero Gear</h3>
          <span class="text-[11px] font-bold t-muted">• ${escapeHtml(activeSet.name)}</span>
        </div>
        <div class="text-[10px] font-semibold t-muted flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
          <span>Lethality: <strong class="t-text">${fmtStatPair(a.curLeth, a.tgtLeth)}</strong></span>
          <span>Health: <strong class="t-text">${fmtStatPair(a.curHp, a.tgtHp)}</strong></span>
          ${a.hasRed ? `<span>ATK/DEF: <strong class="t-text">${fmtIntPair(a.curAtk, a.tgtAtk)}</strong> / <strong class="t-text">${fmtIntPair(a.curDef, a.tgtDef)}</strong></span>` : ''}
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        ${GEAR_SLOTS.map(slot => {
          const p = activeSet.pieces[troop][slot.id];
          const n = normalizeGearPiece(p, redAllowed);
          const cost = calcGearPieceCost(p, redAllowed);
          const curSt = calcGearPieceStats(slot.id, n.rarity, n.isLegendary, n.curLvl, n.curMastery, n.curMasterySub);
          const tgtSt = calcGearPieceStats(slot.id, n.rarity, n.isLegendary, n.tgtLvl, n.tgtMastery, n.tgtMasterySub);
          const maxSt = calcGearPieceStats(slot.id, n.rarity, n.isLegendary, n.maxLvl, n.isMythic ? n.maxMast : 0, 0);
          const maxTierLbl = n.isLegendary
            ? 'Red +100 / M20-0'
            : (n.isMythic ? 'Lv.100 / M10-0' : `${n.rarity} Lv.100`);
          const curTierLbl = `${formatGearLevelLabel(n.curLvl)}${n.isMythic ? ` / ${formatMasteryLabel(n.curMastery, n.curMasterySub)}` : ''}`;
          const tgtTierLbl = `${formatGearLevelLabel(n.tgtLvl)}${n.isMythic ? ` / ${formatMasteryLabel(n.tgtMastery, n.tgtMasterySub)}` : ''}`;
          const hasUpgrade = (n.tgtLvl > n.curLvl) || (n.tgtMastIdx > n.curMastIdx);
          const curMaxSub = getMasteryMaxSub(n.curMastery, n.maxMast);
          const tgtMaxSub = getMasteryMaxSub(n.tgtMastery, n.maxMast);
          const tgtMinSub = (n.tgtMastery === n.curMastery) ? n.curMasterySub : 0;
          const matchedRarity = RARITY_BTNS.find(r => r.id === n.rarity);
          const borderHex = n.isLegendary
            ? '#b91c1c'
            : (matchedRarity ? matchedRarity.color : '#b45309');
          return `
            <div class="t-sub p-3 space-y-2.5" style="border-top:3px solid ${borderHex}">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                  ${renderHeroGearIcon(troop, slot, n.rarity, n.isLegendary, 38)}
                  <div class="min-w-0">
                    <div class="text-xs font-extrabold uppercase t-text leading-tight truncate">${escapeHtml(getHeroGearPieceName(troop, slot))}</div>
                    <div class="text-[10px] font-bold t-muted">${slot.stat}</div>
                  </div>
                </div>
                <span class="text-[9px] font-extrabold uppercase px-1.5 py-0.5 shrink-0" style="background:${borderHex};color:#ffffff">${n.isLegendary ? 'Red' : n.rarity}</span>
              </div>

              <!-- Rarity Toggle (Uncommon / Rare / Epic / Mythic) -->
              <div class="grid grid-cols-4 gap-1">
                ${RARITY_BTNS.map(r => {
                  const active = n.rarity === r.id;
                  return `<button type="button" title="${r.title}" data-g-troop="${troop}" data-g-slot="${slot.id}" data-g-rarity="${r.id}" class="py-1 text-[10px] font-extrabold uppercase border cursor-pointer" style="${active ? `background:${r.color};color:#ffffff;border-color:${r.color}` : 'background:var(--bg-panel);color:var(--text-muted);border-color:var(--border-strong)'}">${r.label}</button>`;
                }).join('')}
              </div>

              <!-- Exclusive Legendary (Red) Toggle on Mythic Gear -->
              ${n.isMythic ? `
                <div class="flex items-center justify-between gap-2 px-2 py-1 border t-border" style="background:var(--bg-panel)">
                  <label class="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase ${redAllowed ? 'cursor-pointer' : 'opacity-50'}" style="color:${n.isLegendary ? '#b91c1c' : 'var(--text-muted)'}">
                    <input type="checkbox" data-g-troop="${troop}" data-g-slot="${slot.id}" data-g-leg="1" ${n.isLegendary ? 'checked' : ''} ${redAllowed ? '' : 'disabled'} class="accent-red-700" />
                    Legendary (Red)
                  </label>
                  <span class="text-[9px] font-bold t-muted">${redAllowed ? (n.isLegendary ? 'Red +100 / M20' : 'Mythic 100 / M10') : 'Unlocks S2'}</span>
                </div>
              ` : `
                <div class="px-2 py-1 border t-border text-[9px] font-bold uppercase t-muted" style="background:var(--bg-panel)">
                  ${n.rarity} Gear • Enhance Lv. 1–100 Only
                </div>
              `}

              <!-- Max & Current Buffs (Based on Level & Mastery) -->
              <div class="t-panel p-2 text-[10px] leading-snug t-muted space-y-0.5">
                <div>Max (${maxTierLbl}): <strong class="t-text">+${maxSt.totalPrimaryPct.toFixed(2)}%</strong> ${slot.stat}</div>
                <div>Cur (${curTierLbl}): <strong class="t-text">+${curSt.totalPrimaryPct.toFixed(2)}%</strong>${n.isMythic && curSt.masteryBonusPct > 0 ? ` <span class="text-[9px] opacity-80">(${curSt.basePct.toFixed(2)}% × ${curSt.masteryMult.toFixed(2).replace(/0$/, '')}×)</span>` : ''}</div>
                ${hasUpgrade ? `<div>Tgt (${tgtTierLbl}): <strong class="t-text">+${tgtSt.totalPrimaryPct.toFixed(2)}%</strong> <span class="text-[9px]">(+${(tgtSt.totalPrimaryPct - curSt.totalPrimaryPct).toFixed(2)}%)</span></div>` : ''}
                ${n.isLegendary ? `<div class="pt-0.5 border-t t-border text-[9px]">Emp: ATK <strong class="t-text">${fmtIntPair(curSt.expAtk, tgtSt.expAtk)}</strong> • DEF <strong class="t-text">${fmtIntPair(curSt.expDef, tgtSt.expDef)}</strong> <span class="opacity-75">(Max +${maxSt.expAtk}%/+${maxSt.expDef}%)</span></div>` : ''}
              </div>

              <div class="grid grid-cols-2 gap-1.5">
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Cur Level</label>
                  <select data-g-troop="${troop}" data-g-slot="${slot.id}" data-g-field="curLvl" class="w-full px-1.5 py-1 text-xs font-bold t-select">${lvlOpts(n.curLvl, n.minLvl, n.maxLvl)}</select>
                </div>
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Tgt Level</label>
                  <select data-g-troop="${troop}" data-g-slot="${slot.id}" data-g-field="tgtLvl" class="w-full px-1.5 py-1 text-xs font-bold t-select">${lvlOpts(n.tgtLvl, n.minLvl, n.maxLvl)}</select>
                </div>
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Cur Mastery / Stage</label>
                  <div class="grid grid-cols-12 gap-1">
                    <select data-g-troop="${troop}" data-g-slot="${slot.id}" data-g-field="curMastery" ${n.canCurMast ? '' : 'disabled'} class="col-span-7 w-full px-1 py-1 text-xs font-bold t-select ${n.canCurMast ? '' : 'opacity-50'}">${mastMainOpts(n.curMastery, 0, n.maxMast)}</select>
                    <select data-g-troop="${troop}" data-g-slot="${slot.id}" data-g-field="curMasterySub" ${n.canCurMast && curMaxSub > 0 ? '' : 'disabled'} class="col-span-5 w-full px-1 py-1 text-xs font-bold t-select ${n.canCurMast && curMaxSub > 0 ? '' : 'opacity-50'}">${mastSubOpts(n.curMastery, n.curMasterySub, 0, n.maxMast)}</select>
                  </div>
                </div>
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Tgt Mastery / Stage</label>
                  <div class="grid grid-cols-12 gap-1">
                    <select data-g-troop="${troop}" data-g-slot="${slot.id}" data-g-field="tgtMastery" ${n.canTgtMast ? '' : 'disabled'} class="col-span-7 w-full px-1 py-1 text-xs font-bold t-select ${n.canTgtMast ? '' : 'opacity-50'}">${mastMainOpts(n.tgtMastery, n.curMastery, n.maxMast)}</select>
                    <select data-g-troop="${troop}" data-g-slot="${slot.id}" data-g-field="tgtMasterySub" ${n.canTgtMast && tgtMaxSub > 0 ? '' : 'disabled'} class="col-span-5 w-full px-1 py-1 text-xs font-bold t-select ${n.canTgtMast && tgtMaxSub > 0 ? '' : 'opacity-50'}">${mastSubOpts(n.tgtMastery, n.tgtMasterySub, tgtMinSub, n.maxMast)}</select>
                  </div>
                </div>
              </div>
              ${n.isMythic && !n.canTgtMast ? `<div class="text-[9px] font-semibold t-muted">Mastery Forging unlocks at Lv. 20.</div>` : ''}
              <div class="text-[10px] font-semibold t-muted pt-1 border-t t-border space-y-0.5">
                <div>XP: <strong class="t-text">${fmtCompact(cost.xp)}</strong>${n.isMythic ? ` • Stones: <strong class="t-text">${fmtNum(cost.stones)}</strong>` : ''}</div>
                ${n.isLegendary ? `<div>Mithril: <strong class="t-text">${fmtNum(cost.mithril)}</strong> • Mythic: <strong class="t-text">${fmtNum(cost.mythicGear)}</strong></div>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
  }).join('');

  container.querySelectorAll('button[data-g-rarity]').forEach(btn => {
    btn.addEventListener('click', () => {
      const { gTroop, gSlot, gRarity } = btn.dataset;
      const piece = activeSet.pieces[gTroop][gSlot];
      piece.rarity = gRarity;
      if (gRarity !== 'Mythic') {
        piece.isLegendary = false;
        piece.curLvl = Math.min(100, Math.max(1, piece.curLvl > 100 ? 100 : (piece.curLvl || 1)));
        piece.tgtLvl = Math.min(100, Math.max(piece.curLvl, piece.tgtLvl > 100 ? 100 : (piece.tgtLvl || 1)));
        piece.curMastery = 0;
        piece.curMasterySub = 0;
        piece.tgtMastery = 0;
        piece.tgtMasterySub = 0;
      }
      saveState();
      renderGearTab();
    });
  });

  container.querySelectorAll('input[data-g-leg]').forEach(chk => {
    chk.addEventListener('change', e => {
      const { gTroop, gSlot } = chk.dataset;
      const piece = activeSet.pieces[gTroop][gSlot];
      piece.isLegendary = !!e.target.checked;
      if (piece.isLegendary) {
        piece.curLvl = Math.min(200, Math.max(101, piece.curLvl || 101));
        piece.tgtLvl = Math.min(200, Math.max(piece.curLvl, piece.tgtLvl || 101));
      } else {
        piece.curLvl = Math.min(100, Math.max(1, piece.curLvl > 100 ? 100 : (piece.curLvl || 1)));
        piece.tgtLvl = Math.min(100, Math.max(piece.curLvl, piece.tgtLvl > 100 ? 100 : (piece.tgtLvl || 1)));
        piece.curMastery = Math.min(10, piece.curMastery || 0);
        piece.curMasterySub = Math.min(getMasteryMaxSub(piece.curMastery, 10), piece.curMasterySub || 0);
        piece.tgtMastery = Math.min(10, Math.max(piece.curMastery, piece.tgtMastery || 0));
        piece.tgtMasterySub = Math.min(getMasteryMaxSub(piece.tgtMastery, 10), piece.tgtMasterySub || 0);
        if (piece.tgtMastery === piece.curMastery && piece.tgtMasterySub < piece.curMasterySub) {
          piece.tgtMasterySub = piece.curMasterySub;
        }
      }
      saveState();
      renderGearTab();
    });
  });

  container.querySelectorAll('select[data-g-field]').forEach(sel => {
    sel.addEventListener('change', e => {
      const { gTroop, gSlot, gField } = sel.dataset;
      const val = Number(e.target.value) || 0;
      const piece = activeSet.pieces[gTroop][gSlot];
      const maxM = piece.isLegendary && redAllowed ? 20 : 10;
      piece[gField] = val;
      if (gField === 'curLvl') {
        if (piece.tgtLvl < val) piece.tgtLvl = val;
        if (val < 20) { piece.curMastery = 0; piece.curMasterySub = 0; }
      }
      if (gField === 'tgtLvl' && val < 20) {
        piece.tgtMastery = 0;
        piece.tgtMasterySub = 0;
      }
      if (gField === 'curMastery') {
        piece.curMasterySub = 0;
        if (piece.tgtMastery < val) {
          piece.tgtMastery = val;
          piece.tgtMasterySub = 0;
        }
      }
      if (gField === 'curMasterySub') {
        piece.curMasterySub = Math.min(getMasteryMaxSub(piece.curMastery || 0, maxM), val);
        if ((piece.tgtMastery || 0) === (piece.curMastery || 0) && (piece.tgtMasterySub || 0) < piece.curMasterySub) {
          piece.tgtMasterySub = piece.curMasterySub;
        }
      }
      if (gField === 'tgtMastery') {
        piece.tgtMasterySub = (val === (piece.curMastery || 0)) ? (piece.curMasterySub || 0) : 0;
      }
      if (gField === 'tgtMasterySub') {
        const minS = (piece.tgtMastery || 0) === (piece.curMastery || 0) ? (piece.curMasterySub || 0) : 0;
        piece.tgtMasterySub = Math.min(getMasteryMaxSub(piece.tgtMastery || 0, maxM), Math.max(minS, val));
      }
      saveState();
      renderGearTab();
    });
  });
}

/* =========================================================================
   9. TAB 4: CHIEF GEAR CALCULATOR
   ========================================================================= */
const CG_T5_MAX_IDX = (() => {
  const idx = CHIEF_GEAR_STEPS.findIndex(s => s.label === 'Legendary T5 3★');
  return idx >= 0 ? idx : CG_MAX_IDX;
})();

function getChiefGearMaxIdxForSeason(seasonCap) {
  if (seasonCap < 3) return CG_MYTHIC_MAX_IDX;
  if (seasonCap < 6) return CG_T5_MAX_IDX;
  return CG_MAX_IDX;
}

function getChiefGearGroups(maxIdx) {
  const groups = [];
  const seen = new Set();
  for (let i = 0; i <= maxIdx; i++) {
    const g = CHIEF_GEAR_STEPS[i].group;
    if (!seen.has(g)) {
      seen.add(g);
      groups.push(g);
    }
  }
  return groups;
}

function getChiefGearStepsForGroup(groupName, maxIdx) {
  const out = [];
  for (let i = 0; i <= maxIdx; i++) {
    const s = CHIEF_GEAR_STEPS[i];
    if (s.group === groupName) out.push(s);
  }
  return out;
}

function buildChiefGearGroupOptions(selectedGroup, minGroupIdx, maxIdx) {
  const groups = getChiefGearGroups(maxIdx);
  return groups
    .filter((_, idx) => idx >= minGroupIdx)
    .map(g => `<option value="${escapeHtml(g)}" ${g === selectedGroup ? 'selected' : ''}>${escapeHtml(g)}</option>`)
    .join('');
}

function buildChiefGearStepOptions(groupName, selectedIdx, minIdx, maxIdx) {
  const steps = getChiefGearStepsForGroup(groupName, maxIdx).filter(s => s.idx >= minIdx);
  return steps
    .map(s => `<option value="${s.idx}" ${s.idx === selectedIdx ? 'selected' : ''}>${escapeHtml(s.label)}</option>`)
    .join('');
}

let lastCgNeeds = { alloy: 0, solution: 0, plans: 0, amber: 0 };

function updateChiefGearExchangeUI(syncInputs = false) {
  const ex = state.chiefGearExchange || createEmptyChiefGearExchange();
  state.chiefGearExchange = ex;

  const isOpen = ex.open === true;
  const bodyEl = document.getElementById('cg-ex-body');
  const toggleBtn = document.getElementById('cg-ex-toggle');
  const toggleLbl = document.getElementById('cg-ex-toggle-label');
  const chevronEl = document.getElementById('cg-ex-chevron');
  if (bodyEl) bodyEl.classList.toggle('hidden', !isOpen);
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(isOpen));
  if (toggleLbl) toggleLbl.textContent = isOpen ? 'Collapse' : 'Expand';
  if (chevronEl) chevronEl.style.transform = isOpen ? 'rotate(90deg)' : 'rotate(0deg)';

  const isSync = ex.syncNeeded !== false;
  const nAl = lastCgNeeds.alloy || 0;
  const nSol = lastCgNeeds.solution || 0;
  const nPl = lastCgNeeds.plans || 0;
  const nAmb = lastCgNeeds.amber || 0;

  const effP2a = isSync ? nAmb * 10 : Math.max(0, Number(ex.p2a) || 0);
  const effP2s = isSync ? Math.ceil(nSol / 3) : Math.max(0, Number(ex.p2s) || 0);
  const effP2al = isSync ? Math.ceil(nAl / 300) : Math.max(0, Number(ex.p2al) || 0);
  const effS2p = isSync ? nPl * 10 : Math.max(0, Number(ex.s2p) || 0);
  const effS2al = isSync ? Math.ceil(nAl / 50) : Math.max(0, Number(ex.s2al) || 0);
  const effAl2p = isSync ? nPl * 1000 : Math.max(0, Number(ex.al2p) || 0);
  const effAl2s = isSync ? nSol * 200 : Math.max(0, Number(ex.al2s) || 0);

  const syncChk = document.getElementById('cg-ex-sync');
  if (syncChk && syncInputs) syncChk.checked = isSync;

  const syncField = (id, val) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (isSync || syncInputs) el.value = String(val || 0);
    el.disabled = isSync;
    el.classList.toggle('opacity-60', isSync);
  };
  syncField('cg-ex-p2a-in', effP2a);
  syncField('cg-ex-p2s-in', effP2s);
  syncField('cg-ex-p2al-in', effP2al);
  syncField('cg-ex-s2p-in', effS2p);
  syncField('cg-ex-s2al-in', effS2al);
  syncField('cg-ex-al2p-in', effAl2p);
  syncField('cg-ex-al2s-in', effAl2s);

  const sumEl = document.getElementById('cg-ex-plan-summary');
  if (sumEl) {
    if (nAl + nSol + nPl + nAmb === 0) {
      sumEl.innerHTML = `<span>Current Plan Net Needs: <strong class="t-text">0</strong> — Set gear targets below or uncheck <strong>Use Materials Needed</strong> to enter custom amounts.</span>`;
    } else {
      const parts = [];
      if (nAmb > 0) parts.push(`Need ${fmtNum(nAmb)} Amber → <strong class="t-text">${fmtNum(nAmb * 10)} Plans</strong> (${Math.ceil(nAmb / 500)} wk${Math.ceil(nAmb / 500) === 1 ? '' : 's'})`);
      if (nPl > 0) parts.push(`Need ${fmtNum(nPl)} Plans → <strong class="t-text">${fmtNum(nPl * 10)} Sol</strong> or <strong class="t-text">${fmtCompact(nPl * 1000)} Alloy</strong> (${Math.ceil(nPl / 50)} wk${Math.ceil(nPl / 50) === 1 ? '' : 's'})`);
      if (nSol > 0) parts.push(`Need ${fmtNum(nSol)} Sol → <strong class="t-text">${fmtNum(Math.ceil(nSol / 3))} Plans</strong> or <strong class="t-text">${fmtCompact(nSol * 200)} Alloy</strong>`);
      if (nAl > 0) parts.push(`Need ${fmtCompact(nAl)} Alloy → <strong class="t-text">${fmtNum(Math.ceil(nAl / 300))} Plans</strong> or <strong class="t-text">${fmtNum(Math.ceil(nAl / 50))} Sol</strong>`);
      sumEl.innerHTML = parts.map(p => `<span>${p}</span>`).join('');
    }
  }

  const setExTitle = (elId, fromKey, fromLbl, toKey, toLbl) => {
    const el = document.getElementById(elId);
    if (!el) return;
    el.innerHTML = `${renderGearMaterialIcon(fromKey, fromLbl, 20)}<span>${fromLbl}</span><span class="t-muted">→</span>${renderGearMaterialIcon(toKey, toLbl, 20)}<span>${toLbl}</span>`;
  };
  setExTitle('cg-ex-p2a-title', 'plans', 'Design Plans', 'amber', 'Lunar Amber');
  setExTitle('cg-ex-p2s-title', 'plans', 'Design Plans', 'solution', 'Polishing Solution');
  setExTitle('cg-ex-p2al-title', 'plans', 'Design Plans', 'alloy', 'Hardened Alloy');
  setExTitle('cg-ex-s2p-title', 'solution', 'Polishing Solution', 'plans', 'Design Plans');
  setExTitle('cg-ex-s2al-title', 'solution', 'Polishing Solution', 'alloy', 'Hardened Alloy');
  setExTitle('cg-ex-al2p-title', 'alloy', 'Hardened Alloy', 'plans', 'Design Plans');
  setExTitle('cg-ex-al2s-title', 'alloy', 'Hardened Alloy', 'solution', 'Polishing Solution');

  const renderExOut = (elId, inputAmt, inPerEx, outPerEx, weeklyExCap, outKey, outName, inName, useCompactOut = false) => {
    const el = document.getElementById(elId);
    if (!el) return;
    const amt = Math.max(0, Number(inputAmt) || 0);
    const exchanges = Math.floor(amt / inPerEx);
    const gained = exchanges * outPerEx;
    const leftover = amt % inPerEx;
    const weeks = exchanges > 0 ? Math.ceil(exchanges / weeklyExCap) : 0;
    const outIcon = renderGearMaterialIcon(outKey, outName, 16);
    const fmtOut = useCompactOut ? fmtCompact : fmtNum;
    const maxOutWk = weeklyExCap * outPerEx;
    el.innerHTML = `
      <div class="flex items-center gap-1.5 flex-wrap">${outIcon}<span>${outName} Gained: <strong class="t-text">${fmtOut(gained)}</strong>${leftover ? ` <span class="text-[10px]">(${fmtNum(leftover)} leftover ${inName})</span>` : ''}</span></div>
      <div>Exchange Time (${fmtNum(weeklyExCap)}/wk cap): <strong class="t-text">${weeks} ${weeks === 1 ? 'Week' : 'Weeks'}</strong>${exchanges > weeklyExCap ? ` <span class="text-[10px]">(max ${fmtOut(maxOutWk)}/wk)</span>` : ''}</div>
    `;
  };

  renderExOut('cg-ex-p2a-out', effP2a, 10, 1, 500, 'amber', 'Lunar Amber', 'Plans', false);
  renderExOut('cg-ex-p2s-out', effP2s, 1, 3, 500, 'solution', 'Polishing Solution', 'Plans', false);
  renderExOut('cg-ex-p2al-out', effP2al, 1, 300, 500, 'alloy', 'Hardened Alloy', 'Plans', true);
  renderExOut('cg-ex-s2p-out', effS2p, 10, 1, 50, 'plans', 'Design Plans', 'Sol', false);
  renderExOut('cg-ex-s2al-out', effS2al, 1, 50, 1000, 'alloy', 'Hardened Alloy', 'Sol', true);
  renderExOut('cg-ex-al2p-out', effAl2p, 1000, 1, 50, 'plans', 'Design Plans', 'Alloy', false);
  renderExOut('cg-ex-al2s-out', effAl2s, 200, 1, 500, 'solution', 'Polishing Solution', 'Alloy', false);
}

function renderChiefGearTab() {
  const redUnlocked = state.seasonCap >= 3;
  const t6Unlocked = state.seasonCap >= 6;
  const maxIdx = getChiefGearMaxIdxForSeason(state.seasonCap);
  document.getElementById('cg-max-all').textContent = !redUnlocked
    ? 'Target All Mythic T2 3★'
    : (t6Unlocked ? 'Target All Red T6 3★' : 'Target All Red T5 3★');
  const cgSubEl = document.getElementById('cg-subtitle');
  if (cgSubEl) {
    cgSubEl.textContent = !redUnlocked
      ? `Current State Season S${state.seasonCap} cap: Mythic T2 3★ (Legendary Red unlocks in S3).`
      : (t6Unlocked
          ? 'Track all 6 Chief Gear pieces from Common 0★ through Legendary T6 3★ (including Red sub-stages).'
          : `Current State Season S${state.seasonCap} cap: Legendary T5 3★ (Legendary T6 unlocks in S6).`);
  }

  let totAlloy = 0, totSol = 0, totPlans = 0, totAmber = 0;
  let curPower = 0, tgtPower = 0, curCap = 0, tgtCap = 0;

  for (const grp of CHIEF_GEAR_GROUPS) {
    for (const s of grp.slots) {
      const item = state.chiefGear[s.id];
      const c = Math.min(maxIdx, item.cur || 0);
      const t = Math.min(maxIdx, Math.max(c, item.tgt || 0));
      totAlloy += CG_CUM[t].alloy - CG_CUM[c].alloy;
      totSol += CG_CUM[t].solution - CG_CUM[c].solution;
      totPlans += CG_CUM[t].plans - CG_CUM[c].plans;
      totAmber += CG_CUM[t].amber - CG_CUM[c].amber;
      curPower += CHIEF_GEAR_STEPS[c].power;
      tgtPower += CHIEF_GEAR_STEPS[t].power;
      curCap += CHIEF_GEAR_STEPS[c].deployCap;
      tgtCap += CHIEF_GEAR_STEPS[t].deployCap;
    }
  }
  const own = getEffectiveChiefGearOwned(state.inventory);
  const netAlloy = Math.max(0, totAlloy - own.alloy);
  const netSol = Math.max(0, totSol - own.solution);
  const netPlans = Math.max(0, totPlans - own.plans);
  const netAmber = Math.max(0, totAmber - own.amber);
  const chestNote = own.matChests > 0 ? ` (incl. ${fmtNum(own.matChests)} chests)` : '';

  const kpis = [
    renderKpiCard('Hardened Alloy', fmtCompact(netAlloy), `Gross: ${fmtCompact(totAlloy)} • Own: ${fmtCompact(own.alloy)}${chestNote}`),
    renderKpiCard('Polishing Solution', fmtNum(netSol), `Gross: ${fmtNum(totSol)} • Own: ${fmtNum(own.solution)}${chestNote}`),
    renderKpiCard('Design Plans', fmtNum(netPlans), `Gross: ${fmtNum(totPlans)} • Own: ${fmtNum(own.plans)}${chestNote}`),
    redUnlocked
      ? renderKpiCard('Lunar Amber', fmtNum(netAmber), `Gross: ${fmtNum(totAmber)} • Own: ${fmtNum(own.amber)}`)
      : renderKpiCard('Lunar Amber', 'Unlocks S3', 'Legendary Red Chief Gear unlocks Day 180 (S3)')
  ];
  document.getElementById('cg-kpi-cards').innerHTML = kpis.join('');

  document.getElementById('cg-stats-bar').innerHTML = `
    <span>Power Gain: <strong class="t-text">+${fmtCompact(tgtPower - curPower)}</strong> <span class="t-muted">(${fmtCompact(curPower)} → ${fmtCompact(tgtPower)})</span></span>
    <span>Troop Deploy Cap Gain: <strong class="t-text">+${fmtNum(tgtCap - curCap)}</strong> <span class="t-muted">(${fmtNum(curCap)} → ${fmtNum(tgtCap)})</span></span>
  `;

  lastCgNeeds = { alloy: netAlloy, solution: netSol, plans: netPlans, amber: redUnlocked ? netAmber : 0 };
  updateChiefGearExchangeUI(true);

  const container = document.getElementById('cg-troop-sections');
  container.innerHTML = CHIEF_GEAR_GROUPS.map(grp => `
    <div class="t-panel p-4 space-y-3">
      <div class="flex items-center justify-between pb-2 border-b t-border">
        <h3 class="text-xs sm:text-sm font-extrabold uppercase tracking-wide t-text">${grp.troop} Chief Gear</h3>
        <span class="text-[11px] font-bold t-muted">${grp.stat}</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${grp.slots.map(s => {
          const item = state.chiefGear[s.id];
          const c = Math.min(maxIdx, item.cur || 0);
          const t = Math.min(maxIdx, Math.max(c, item.tgt || 0));
          const cStep = CHIEF_GEAR_STEPS[c];
          const tStep = CHIEF_GEAR_STEPS[t];
          const allGroups = getChiefGearGroups(maxIdx);
          const cGrpIdx = Math.max(0, allGroups.indexOf(cStep.group));
          const cGroupSteps = getChiefGearStepsForGroup(cStep.group, maxIdx);
          const tGroupSteps = getChiefGearStepsForGroup(tStep.group, maxIdx).filter(st => st.idx >= c);
          const al = CG_CUM[t].alloy - CG_CUM[c].alloy;
          const so = CG_CUM[t].solution - CG_CUM[c].solution;
          const pl = CG_CUM[t].plans - CG_CUM[c].plans;
          const am = CG_CUM[t].amber - CG_CUM[c].amber;
          return `
            <div class="t-sub p-3.5 space-y-2.5">
              <div class="flex items-center justify-between gap-2.5">
                <div class="flex items-center gap-2.5 min-w-0">
                  ${renderChiefGearIcon(s, cStep.rarity, 40)}
                  <div class="min-w-0">
                    <div class="text-sm font-extrabold uppercase t-text leading-tight truncate">${s.name}</div>
                    <div class="text-[10px] font-semibold t-muted mt-0.5 truncate">${escapeHtml(cStep.label)}${t > c ? ` → ${escapeHtml(tStep.label)}` : ''}</div>
                  </div>
                </div>
                <span class="text-[11px] font-bold t-muted shrink-0">+${cStep.bonusPct.toFixed(2)}% → +${tStep.bonusPct.toFixed(2)}%</span>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Cur Rarity / Tier</label>
                  <select data-cg-slot="${s.id}" data-cg-field="curGroup" class="w-full px-2 py-1.5 text-xs font-bold t-select">${buildChiefGearGroupOptions(cStep.group, 0, maxIdx)}</select>
                </div>
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Cur Star / Stage</label>
                  <select data-cg-slot="${s.id}" data-cg-field="cur" ${cGroupSteps.length <= 1 ? 'disabled' : ''} class="w-full px-2 py-1.5 text-xs font-bold t-select ${cGroupSteps.length <= 1 ? 'opacity-50' : ''}">${buildChiefGearStepOptions(cStep.group, c, 0, maxIdx)}</select>
                </div>
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Tgt Rarity / Tier</label>
                  <select data-cg-slot="${s.id}" data-cg-field="tgtGroup" class="w-full px-2 py-1.5 text-xs font-bold t-select">${buildChiefGearGroupOptions(tStep.group, cGrpIdx, maxIdx)}</select>
                </div>
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Tgt Star / Stage</label>
                  <select data-cg-slot="${s.id}" data-cg-field="tgt" ${tGroupSteps.length <= 1 ? 'disabled' : ''} class="w-full px-2 py-1.5 text-xs font-bold t-select ${tGroupSteps.length <= 1 ? 'opacity-50' : ''}">${buildChiefGearStepOptions(tStep.group, t, c, maxIdx)}</select>
                </div>
              </div>
              <div class="text-[10px] font-semibold t-muted pt-1 border-t t-border flex flex-wrap gap-x-3 gap-y-0.5">
                <span>Alloy: <strong class="t-text">${fmtCompact(al)}</strong></span>
                <span>Sol: <strong class="t-text">${fmtNum(so)}</strong></span>
                <span>Plans: <strong class="t-text">${fmtNum(pl)}</strong></span>
                ${redUnlocked ? `<span>Amber: <strong class="t-text">${fmtNum(am)}</strong></span>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');

  container.querySelectorAll('select[data-cg-slot]').forEach(sel => {
    sel.addEventListener('change', e => {
      const { cgSlot, cgField } = sel.dataset;
      const item = state.chiefGear[cgSlot];

      if (cgField === 'curGroup') {
        const steps = getChiefGearStepsForGroup(e.target.value, maxIdx);
        if (steps.length > 0) {
          item.cur = steps[0].idx;
          if (item.tgt < item.cur) item.tgt = item.cur;
        }
      } else if (cgField === 'tgtGroup') {
        const steps = getChiefGearStepsForGroup(e.target.value, maxIdx).filter(st => st.idx >= (item.cur || 0));
        if (steps.length > 0) {
          item.tgt = steps[0].idx;
        }
      } else {
        const val = Math.min(maxIdx, Math.max(0, Number(e.target.value) || 0));
        item[cgField] = val;
        if (cgField === 'cur' && item.tgt < val) item.tgt = val;
      }

      saveState();
      renderChiefGearTab();
    });
  });
}

/* =========================================================================
   10. TAB 5: CHIEF CHARMS CALCULATOR
   ========================================================================= */
function getCharmStepLevel(step) {
  if (!step || step.idx === 0) return 0;
  const m = /^Lv\.\s*(\d+)/i.exec(step.label);
  return m ? Number(m[1]) : 0;
}

function getCharmStepsForLevel(lv) {
  const out = [];
  for (const s of CHIEF_CHARM_STEPS) {
    if (getCharmStepLevel(s) === lv) out.push(s);
  }
  return out;
}

function buildCharmLevelOptions(selectedLv, minLv) {
  let out = '';
  for (let lv = minLv; lv <= 18; lv++) {
    const lbl = lv === 0 ? 'Not Equipped' : `Lv. ${lv}`;
    out += `<option value="${lv}" ${lv === selectedLv ? 'selected' : ''}>${lbl}</option>`;
  }
  return out;
}

function buildCharmSubstageOptions(lv, selectedIdx, minIdx) {
  const steps = getCharmStepsForLevel(lv).filter(s => s.idx >= minIdx);
  return steps.map(s => {
    const m = /\((S\d+)\)/.exec(s.label);
    const shortLbl = m ? m[1] : (lv === 0 ? '—' : 'Base');
    return `<option value="${s.idx}" ${s.idx === selectedIdx ? 'selected' : ''}>${shortLbl}</option>`;
  }).join('');
}

let lastCcNeeds = { guides: 0, designs: 0, secrets: 0 };

function updateChiefCharmExchangeUI(syncInputs = false) {
  const ex = state.chiefCharmExchange || createEmptyChiefCharmExchange();
  state.chiefCharmExchange = ex;

  const isOpen = ex.open === true;
  const bodyEl = document.getElementById('cc-ex-body');
  const toggleBtn = document.getElementById('cc-ex-toggle');
  const toggleLbl = document.getElementById('cc-ex-toggle-label');
  const chevronEl = document.getElementById('cc-ex-chevron');
  if (bodyEl) bodyEl.classList.toggle('hidden', !isOpen);
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(isOpen));
  if (toggleLbl) toggleLbl.textContent = isOpen ? 'Collapse' : 'Expand';
  if (chevronEl) chevronEl.style.transform = isOpen ? 'rotate(90deg)' : 'rotate(0deg)';

  const isSync = ex.syncNeeded !== false;
  const nG = lastCcNeeds.guides || 0;
  const nD = lastCcNeeds.designs || 0;
  const nS = lastCcNeeds.secrets || 0;

  const effG2d = isSync ? nD * 2 : Math.max(0, Number(ex.g2d) || 0);
  const effD2g = isSync ? nG * 2 : Math.max(0, Number(ex.d2g) || 0);
  const effG2s = isSync ? nS * 40 : Math.max(0, Number(ex.g2s) || 0);
  const effD2s = isSync ? nS * 40 : Math.max(0, Number(ex.d2s) || 0);

  const syncChk = document.getElementById('cc-ex-sync');
  if (syncChk && syncInputs) syncChk.checked = isSync;

  const syncField = (id, val) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (isSync || syncInputs) el.value = String(val || 0);
    el.disabled = isSync;
    el.classList.toggle('opacity-60', isSync);
  };
  syncField('cc-ex-g2d-in', effG2d);
  syncField('cc-ex-d2g-in', effD2g);
  syncField('cc-ex-g2s-in', effG2s);
  syncField('cc-ex-d2s-in', effD2s);

  // Summary strip showing how many exchanges/weeks cover current net charm needs
  const sumEl = document.getElementById('cc-ex-plan-summary');
  if (sumEl) {
    if (nG + nD + nS === 0) {
      sumEl.innerHTML = `<span>Current Plan Net Needs: <strong class="t-text">0</strong> — Set charm targets below or uncheck <strong>Use Materials Needed</strong> to enter custom amounts.</span>`;
    } else {
      const parts = [];
      if (nD > 0) parts.push(`Need ${fmtNum(nD)} Designs → <strong class="t-text">${fmtNum(nD * 2)} Guides</strong> (${Math.ceil(nD / 500)} wk${Math.ceil(nD / 500) === 1 ? '' : 's'})`);
      if (nG > 0) parts.push(`Need ${fmtNum(nG)} Guides → <strong class="t-text">${fmtNum(nG * 2)} Designs</strong> (${Math.ceil(nG / 500)} wk${Math.ceil(nG / 500) === 1 ? '' : 's'})`);
      if (nS > 0) parts.push(`Need ${fmtNum(nS)} Secrets → <strong class="t-text">${fmtNum(nS * 40)} Guides/Designs</strong> (${Math.ceil(nS / 50)} wk${Math.ceil(nS / 50) === 1 ? '' : 's'} single / ${Math.ceil(nS / 100)} wk${Math.ceil(nS / 100) === 1 ? '' : 's'} both)`);
      sumEl.innerHTML = parts.map(p => `<span>${p}</span>`).join('');
    }
  }

  const setExTitle = (elId, fromKey, fromLbl, toKey, toLbl) => {
    const el = document.getElementById(elId);
    if (!el) return;
    el.innerHTML = `${renderCharmMaterialIcon(fromKey, fromLbl, 20)}<span>${fromLbl}</span><span class="t-muted">→</span>${renderCharmMaterialIcon(toKey, toLbl, 20)}<span>${toLbl}</span>`;
  };
  setExTitle('cc-ex-g2d-title', 'guides', 'Charm Guides', 'designs', 'Charm Designs');
  setExTitle('cc-ex-d2g-title', 'designs', 'Charm Designs', 'guides', 'Charm Guides');
  setExTitle('cc-ex-g2s-title', 'guides', 'Charm Guides', 'secrets', 'Charm Secrets');
  setExTitle('cc-ex-d2s-title', 'designs', 'Charm Designs', 'secrets', 'Charm Secrets');

  const renderExOut = (elId, inputAmt, ratio, weeklyCap, outKey, outName, inName) => {
    const el = document.getElementById(elId);
    if (!el) return;
    const amt = Math.max(0, Number(inputAmt) || 0);
    const gained = Math.floor(amt / ratio);
    const leftover = amt % ratio;
    const weeks = gained > 0 ? Math.ceil(gained / weeklyCap) : 0;
    const outIcon = renderCharmMaterialIcon(outKey, outName, 16);
    el.innerHTML = `
      <div class="flex items-center gap-1.5 flex-wrap">${outIcon}<span>${outName} Gained: <strong class="t-text">${fmtNum(gained)}</strong>${leftover ? ` <span class="text-[10px]">(${fmtNum(leftover)} leftover ${inName})</span>` : ''}</span></div>
      <div>Exchange Time (${fmtNum(weeklyCap)}/wk cap): <strong class="t-text">${weeks} ${weeks === 1 ? 'Week' : 'Weeks'}</strong>${gained > weeklyCap ? ` <span class="text-[10px]">(max ${fmtNum(weeklyCap)}/wk)</span>` : ''}</div>
    `;
  };

  renderExOut('cc-ex-g2d-out', effG2d, 2, 500, 'designs', 'Charm Designs', 'Guides');
  renderExOut('cc-ex-d2g-out', effD2g, 2, 500, 'guides', 'Charm Guides', 'Designs');
  renderExOut('cc-ex-g2s-out', effG2s, 40, 50, 'secrets', 'Charm Secrets', 'Guides');
  renderExOut('cc-ex-d2s-out', effD2s, 40, 50, 'secrets', 'Charm Secrets', 'Designs');
}

function renderChiefCharmsTab() {
  let totGuides = 0, totDesigns = 0, totSecrets = 0;
  let curPower = 0, tgtPower = 0;
  const troopBonusCur = { Infantry: 0, Lancer: 0, Marksman: 0 };
  const troopBonusTgt = { Infantry: 0, Lancer: 0, Marksman: 0 };

  for (const grp of CHIEF_GEAR_GROUPS) {
    for (const s of grp.slots) {
      for (const slot of state.chiefCharms[s.id]) {
        const c = Math.min(CC_MAX_IDX, slot.cur || 0);
        const t = Math.min(CC_MAX_IDX, Math.max(c, slot.tgt || 0));
        totGuides += CC_CUM[t].guides - CC_CUM[c].guides;
        totDesigns += CC_CUM[t].designs - CC_CUM[c].designs;
        totSecrets += CC_CUM[t].secrets - CC_CUM[c].secrets;
        curPower += CHIEF_CHARM_STEPS[c].power;
        tgtPower += CHIEF_CHARM_STEPS[t].power;
        troopBonusCur[grp.troop] += CHIEF_CHARM_STEPS[c].bonusPct;
        troopBonusTgt[grp.troop] += CHIEF_CHARM_STEPS[t].bonusPct;
      }
    }
  }

  const inv = state.inventory.chiefCharms;
  const wc = getWarChantYield(state.inventory);
  const ownGuides = (inv.guides || 0) + wc.charmGuides;
  const ownDesigns = (inv.designs || 0) + wc.charmDesigns;
  const ownSecrets = inv.secrets || 0;
  const netGuides = Math.max(0, totGuides - ownGuides);
  const netDesigns = Math.max(0, totDesigns - ownDesigns);
  const netSecrets = Math.max(0, totSecrets - ownSecrets);

  lastCcNeeds = { guides: netGuides, designs: netDesigns, secrets: netSecrets };

  document.getElementById('cc-kpi-cards').innerHTML = [
    renderKpiCard('Charm Guides', fmtNum(netGuides), `Gross: ${fmtNum(totGuides)} • Own: ${fmtNum(ownGuides)}${wc.charmGuides ? ' (incl. War Chant)' : ''}`),
    renderKpiCard('Charm Designs', fmtNum(netDesigns), `Gross: ${fmtNum(totDesigns)} • Own: ${fmtNum(ownDesigns)}${wc.charmDesigns ? ' (incl. War Chant)' : ''}`),
    renderKpiCard('Charm Secrets', fmtNum(netSecrets), `Gross: ${fmtNum(totSecrets)} • Own: ${fmtNum(ownSecrets)}`)
  ].join('');

  document.getElementById('cc-stats-bar').innerHTML = `
    <span>Charm Power Gain: <strong class="t-text">+${fmtCompact(tgtPower - curPower)}</strong></span>
    <span>Inf: <strong class="t-text">+${troopBonusTgt.Infantry.toFixed(1)}%</strong> • Lan: <strong class="t-text">+${troopBonusTgt.Lancer.toFixed(1)}%</strong> • Mrk: <strong class="t-text">+${troopBonusTgt.Marksman.toFixed(1)}%</strong> <span class="t-muted">(Lethality & Health)</span></span>
  `;

  updateChiefCharmExchangeUI(true);

  const container = document.getElementById('cc-troop-sections');
  container.innerHTML = CHIEF_GEAR_GROUPS.map(grp => `
    <div class="t-panel p-4 space-y-3">
      <div class="flex items-center justify-between pb-2 border-b t-border">
        <h3 class="text-xs sm:text-sm font-extrabold uppercase tracking-wide t-text">${grp.troop} Chief Charms</h3>
        <span class="text-[11px] font-bold t-muted">Lethality & Health</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${grp.slots.map(s => {
          const cgState = state.chiefGear[s.id] || { cur: 0 };
          const cgRarity = (CHIEF_GEAR_STEPS[Math.min(CG_MAX_IDX, cgState.cur || 0)] || {}).rarity || null;
          return `
          <div class="t-sub p-3.5 space-y-2.5">
            <div class="flex items-center gap-2.5">
              ${renderChiefGearIcon(s, cgRarity, 34)}
              <div class="text-xs font-extrabold uppercase t-text">${s.name} (3 Charm Slots)</div>
            </div>
            <div class="space-y-2">
              ${state.chiefCharms[s.id].map((slot, idx) => {
                const c = Math.min(CC_MAX_IDX, slot.cur || 0);
                const t = Math.min(CC_MAX_IDX, Math.max(c, slot.tgt || 0));
                const cStep = CHIEF_CHARM_STEPS[c];
                const tStep = CHIEF_CHARM_STEPS[t];
                const cLv = getCharmStepLevel(cStep);
                const tLv = getCharmStepLevel(tStep);
                const cSteps = getCharmStepsForLevel(cLv);
                const tSteps = getCharmStepsForLevel(tLv).filter(st => st.idx >= c);
                const g = CC_CUM[t].guides - CC_CUM[c].guides;
                const d = CC_CUM[t].designs - CC_CUM[c].designs;
                const sec = CC_CUM[t].secrets - CC_CUM[c].secrets;
                return `
                  <div class="border t-border p-2 space-y-1.5" style="background:var(--bg-panel)">
                    <div class="flex items-center justify-between text-[10px] font-bold">
                      <div class="flex items-center gap-1.5">
                        ${renderChiefCharmIcon(grp.troop, cStep, 20)}
                        <span class="uppercase t-text">${['Top', 'Left', 'Right'][idx] || `Slot ${idx + 1}`}</span>
                      </div>
                      <span class="t-muted">G:${fmtNum(g)} • D:${fmtNum(d)}${sec ? ` • S:${fmtNum(sec)}` : ''}</span>
                    </div>
                    <div class="grid grid-cols-2 gap-1.5">
                      <div>
                        <label class="block text-[8px] font-bold uppercase t-muted mb-0.5">Cur Level / Stage</label>
                        <div class="grid grid-cols-12 gap-1">
                          <select data-cc-piece="${s.id}" data-cc-idx="${idx}" data-cc-field="curLv" class="col-span-7 w-full px-1 py-1 text-[11px] font-bold t-select">${buildCharmLevelOptions(cLv, 0)}</select>
                          <select data-cc-piece="${s.id}" data-cc-idx="${idx}" data-cc-field="cur" ${cSteps.length <= 1 ? 'disabled' : ''} class="col-span-5 w-full px-1 py-1 text-[11px] font-bold t-select ${cSteps.length <= 1 ? 'opacity-50' : ''}">${buildCharmSubstageOptions(cLv, c, 0)}</select>
                        </div>
                      </div>
                      <div>
                        <label class="block text-[8px] font-bold uppercase t-muted mb-0.5">Tgt Level / Stage</label>
                        <div class="grid grid-cols-12 gap-1">
                          <select data-cc-piece="${s.id}" data-cc-idx="${idx}" data-cc-field="tgtLv" class="col-span-7 w-full px-1 py-1 text-[11px] font-bold t-select">${buildCharmLevelOptions(tLv, cLv)}</select>
                          <select data-cc-piece="${s.id}" data-cc-idx="${idx}" data-cc-field="tgt" ${tSteps.length <= 1 ? 'disabled' : ''} class="col-span-5 w-full px-1 py-1 text-[11px] font-bold t-select ${tSteps.length <= 1 ? 'opacity-50' : ''}">${buildCharmSubstageOptions(tLv, t, c)}</select>
                        </div>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
        }).join('')}
      </div>
    </div>
  `).join('');

  container.querySelectorAll('select[data-cc-piece]').forEach(sel => {
    sel.addEventListener('change', e => {
      const { ccPiece, ccIdx, ccField } = sel.dataset;
      const val = Number(e.target.value) || 0;
      const item = state.chiefCharms[ccPiece][Number(ccIdx)];

      if (ccField === 'curLv') {
        const steps = getCharmStepsForLevel(val);
        if (steps.length > 0) {
          item.cur = steps[0].idx;
          if (item.tgt < item.cur) item.tgt = item.cur;
        }
      } else if (ccField === 'tgtLv') {
        const steps = getCharmStepsForLevel(val).filter(st => st.idx >= (item.cur || 0));
        if (steps.length > 0) {
          item.tgt = steps[0].idx;
        }
      } else {
        item[ccField] = Math.min(CC_MAX_IDX, Math.max(0, val));
        if (ccField === 'cur' && item.tgt < item.cur) item.tgt = item.cur;
      }

      saveState();
      renderChiefCharmsTab();
    });
  });
}

/* =========================================================================
   11. TAB 6: PETS CALCULATOR (S2+)
   ========================================================================= */
function updatePetProgressField(petId, petField, rawVal) {
  const pet = PETS.find(x => x.id === petId);
  if (!pet) return;
  const maxLv = PET_RARITY_DATA[pet.rarity].maxLv;
  const maxAdv = Math.floor(maxLv / 10);
  const val = Number(rawVal) || 0;
  const st = state.pets[petId];
  st[petField] = val;

  // Keep curSkill, cur, tgtSkill, and tgt synchronized within valid advancement caps
  st.curSkill = Math.min(maxAdv, Math.max(0, Number(st.curSkill) || 0));
  const cR = getPetLevelRange(st.curSkill, maxLv);
  st.cur = Math.min(cR.max, Math.max(cR.min, Number(st.cur) || 0));

  st.tgtSkill = Math.min(maxAdv, Math.max(st.curSkill, Number(st.tgtSkill) || 0));
  const tR = getPetLevelRange(st.tgtSkill, maxLv);
  st.tgt = Math.min(tR.max, Math.max(Math.max(st.cur, tR.min), Number(st.tgt) || 0));

  saveState();
  renderPetsTab();
}

function renderPetsTab() {
  const availPets = getAvailablePets();
  let totFood = 0, totMan = 0, totPot = 0, totSer = 0, totAdvScore = 0;
  let curStatPct = 0, tgtStatPct = 0;

  for (const pet of availPets) {
    const cfg = PET_RARITY_DATA[pet.rarity];
    const maxAdv = Math.floor(cfg.maxLv / 10);
    const p = state.pets[pet.id];
    const cS = Math.min(maxAdv, Math.max(0, Number(p.curSkill) || 0));
    const tS = Math.min(maxAdv, Math.max(cS, Number(p.tgtSkill) || 0));
    const cRange = getPetLevelRange(cS, cfg.maxLv);
    const tRange = getPetLevelRange(tS, cfg.maxLv);
    const c = Math.min(cRange.max, Math.max(cRange.min, Number(p.cur) || 0));
    const t = Math.min(tRange.max, Math.max(Math.max(c, tRange.min), Number(p.tgt) || 0));


    const cost = calcPetCost(pet, c, t, cS, tS);
    totFood += cost.food;
    totMan += cost.manuals;
    totPot += cost.potions;
    totSer += cost.serums;
    totAdvScore += cost.advScore;

    const maxUnits = cfg.maxLv + maxAdv * 5;
    curStatPct += cfg.maxStatPct * ((c + cS * 5) / maxUnits);
    tgtStatPct += cfg.maxStatPct * ((t + tS * 5) / maxUnits);
  }
  const pa = getPetAdvChestYield(state.inventory);
  const ownFood = getTotalOwnedPetFood(state.inventory);
  const ownMan = (state.inventory.pets.manuals || 0) + pa.manuals;
  const ownPot = (state.inventory.pets.potions || 0) + pa.potions;
  const ownSer = (state.inventory.pets.serums || 0) + pa.serums;

  document.getElementById('pets-kpi-cards').innerHTML = [
    renderKpiCard('Pet Food', fmtCompact(Math.max(0, totFood - ownFood)), `Gross: ${fmtCompact(totFood)} • Own: ${fmtCompact(ownFood)}`),
    renderKpiCard('Taming Manuals', fmtNum(Math.max(0, totMan - ownMan)), `Gross: ${fmtNum(totMan)} • Own: ${fmtNum(ownMan)}${pa.manuals ? ' (incl. Pet Chests)' : ''}`),
    renderKpiCard('Energizing Potions', fmtNum(Math.max(0, totPot - ownPot)), `Gross: ${fmtNum(totPot)} • Own: ${fmtNum(ownPot)}${pa.potions ? ' (incl. Pet Chests)' : ''}`),
    renderKpiCard('Strengthening Serums', fmtNum(Math.max(0, totSer - ownSer)), `Gross: ${fmtNum(totSer)} • Own: ${fmtNum(ownSer)}${pa.serums ? ' (incl. Pet Chests)' : ''}`)
  ].join('');

  document.getElementById('pets-stats-bar').innerHTML = `
    <span>Troop Attack & Defense: <strong class="t-text">+${curStatPct.toFixed(2)}% → +${tgtStatPct.toFixed(2)}%</strong></span>
    <span>Advancement Score: <strong class="t-text">+${fmtNum(totAdvScore)}</strong> <span class="t-muted">(SvS Day 3/5 Points: ${fmtCompact(totAdvScore * 50)})</span></span>
  `;

  const getPetSkillBuff = (pet, lv) => {
    const arr = Array.isArray(pet.skillLevels) ? pet.skillLevels : [];
    if (lv <= 0) return 'Locked';
    return arr[Math.min(arr.length, lv) - 1] || pet.effect;
  };
  const getPetMaxSkillBuff = pet => {
    const arr = Array.isArray(pet.skillLevels) ? pet.skillLevels : [];
    return arr.length > 0 ? arr[arr.length - 1] : pet.effect;
  };

  const byGen = new Map();
  for (const pet of availPets) {
    const key = `Pet Gen ${pet.petGen} (Unlocks S${pet.minSeason} • Day ${pet.day}+)`;
    if (!byGen.has(key)) byGen.set(key, []);
    byGen.get(key).push(pet);
  }

  const container = document.getElementById('pets-gen-sections');
  let html = '';
  for (const [genLabel, pets] of byGen.entries()) {
    html += `<div class="t-panel p-4 space-y-3">
      <div class="pb-2 border-b t-border flex items-center justify-between">
        <h3 class="text-xs sm:text-sm font-extrabold uppercase tracking-wide t-text">${genLabel}</h3>
        <span class="text-[11px] font-bold t-muted">${pets.length} Pet${pets.length === 1 ? '' : 's'}</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        ${pets.map(pet => {
          const cfg = PET_RARITY_DATA[pet.rarity];
          const maxAdv = Math.floor(cfg.maxLv / 10);
          const p = state.pets[pet.id];
          const cS = Math.min(maxAdv, Math.max(0, Number(p.curSkill) || 0));
          const tS = Math.min(maxAdv, Math.max(cS, Number(p.tgtSkill) || 0));
          const cRange = getPetLevelRange(cS, cfg.maxLv);
          const tRange = getPetLevelRange(tS, cfg.maxLv);
          const c = Math.min(cRange.max, Math.max(cRange.min, Number(p.cur) || 0));
          const t = Math.min(tRange.max, Math.max(Math.max(c, tRange.min), Number(p.tgt) || 0));
          const cost = calcPetCost(pet, c, t, cS, tS);

          const skillOpts = (selected, minS) => {
            let out = '';
            for (let s = minS; s <= maxAdv; s++) {
              const r = getPetLevelRange(s, cfg.maxLv);
              const rangeLabel = s === 0
                ? 'Lv. 0–10'
                : (s === maxAdv ? `Lv. ${cfg.maxLv} Max` : `Lv. ${r.min}–${r.max}`);
              out += `<option value="${s}" ${selected === s ? 'selected' : ''}>Skill Lv. ${s} (${rangeLabel})</option>`;
            }
            return out;
          };

          const lvOptsRange = (selected, minLv, maxLv) => {
            let out = '';
            for (let lv = minLv; lv <= maxLv; lv++) {
              out += `<option value="${lv}" ${selected === lv ? 'selected' : ''}>${lv === 0 ? 'Locked' : `Lv. ${lv}`}</option>`;
            }
            return out;
          };

          const maxUnits = cfg.maxLv + maxAdv * 5;
          const petCurStatPct = cfg.maxStatPct * ((c + cS * 5) / maxUnits);
          const petTgtStatPct = cfg.maxStatPct * ((t + tS * 5) / maxUnits);
          const maxSkBuff = getPetMaxSkillBuff(pet);
          const curSkBuff = getPetSkillBuff(pet, cS);
          const tgtSkBuff = (tS > cS && tS < maxAdv) ? getPetSkillBuff(pet, tS) : '';
          const isPetMaxed = c === cfg.maxLv && cS === maxAdv;

          return `
            <div class="t-sub p-3.5 space-y-2.5">
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-start gap-3 min-w-0">
                  ${renderPetAvatar(pet)}
                  <div class="min-w-0 flex-1">
                    <div class="flex flex-wrap items-center gap-1.5">
                      <span class="text-sm font-extrabold t-text leading-tight">${escapeHtml(pet.name)}</span>
                      <span class="px-1.5 py-0.5 text-[9px] font-extrabold uppercase ${cfg.badgeCls}">${pet.rarity}</span>
                    </div>
                    <div class="text-[9px] font-semibold t-muted mt-1 leading-snug">
                      <div>Troop ATK &amp; DEF • Max: <strong class="t-text">+${cfg.maxStatPct.toFixed(2)}%</strong></div>
                      <div>Cur: <strong class="t-text">+${petCurStatPct.toFixed(2)}%</strong>${petTgtStatPct > petCurStatPct ? ` → Tgt: <strong class="t-text">+${petTgtStatPct.toFixed(2)}%</strong>` : ''}</div>
                    </div>
                  </div>
                </div>
                <button type="button" data-pet-max="${pet.id}" aria-pressed="${isPetMaxed}" title="${isPetMaxed ? `Unmax ${pet.name} (reset to Locked)` : `Set ${pet.name} to Max (Lv. ${cfg.maxLv} / Skill Lv. ${maxAdv})`}" class="px-2 py-0.5 text-[9px] font-extrabold uppercase shrink-0 ${isPetMaxed ? 't-btn-primary' : 't-btn'}">${isPetMaxed ? 'Maxed' : 'Max'}</button>
              </div>
              <div class="t-panel p-2 flex items-start gap-2">
                ${renderPetSkillIcon(pet, 28)}
                <div class="min-w-0 flex-1 space-y-0.5">
                  <div class="text-[10px] font-extrabold t-text leading-tight truncate">${escapeHtml(pet.skill)} <span class="font-semibold t-muted">(${pet.skillType})</span></div>
                  <div class="text-[9px] t-muted leading-snug space-y-0.5">
                    <div>Max (Lv.${maxAdv}): <strong class="t-text">${escapeHtml(maxSkBuff)}</strong></div>
                    <div>Cur (${cS === 0 ? 'Locked' : `Lv.${cS}`}): <strong class="t-text">${escapeHtml(curSkBuff)}</strong>${tgtSkBuff ? ` → Tgt (Lv.${tS}): <strong class="t-text">${escapeHtml(tgtSkBuff)}</strong>` : ''}</div>
                  </div>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Cur Skill (Adv)</label>
                  <select data-pet-id="${pet.id}" data-pet-field="curSkill" class="w-full px-1.5 py-1 text-xs font-bold t-select">${skillOpts(cS, 0)}</select>
                </div>
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Cur Level</label>
                  <select data-pet-id="${pet.id}" data-pet-field="cur" class="w-full px-1.5 py-1 text-xs font-bold t-select">${lvOptsRange(c, cRange.min, cRange.max)}</select>
                </div>
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Tgt Skill (Adv)</label>
                  <select data-pet-id="${pet.id}" data-pet-field="tgtSkill" class="w-full px-1.5 py-1 text-xs font-bold t-select">${skillOpts(tS, cS)}</select>
                </div>
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Tgt Level</label>
                  <select data-pet-id="${pet.id}" data-pet-field="tgt" class="w-full px-1.5 py-1 text-xs font-bold t-select">${lvOptsRange(t, Math.max(c, tRange.min), tRange.max)}</select>
                </div>
              </div>
              <div class="text-[10px] font-semibold t-muted pt-1 border-t t-border flex flex-wrap gap-x-2.5 gap-y-0.5">
                <span>Food: <strong class="t-text">${fmtCompact(cost.food)}</strong></span>
                <span>Man: <strong class="t-text">${fmtNum(cost.manuals)}</strong></span>
                <span>Pot: <strong class="t-text">${fmtNum(cost.potions)}</strong></span>
                <span>Ser: <strong class="t-text">${fmtNum(cost.serums)}</strong></span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>`;
  }
  container.innerHTML = html;

  container.querySelectorAll('select[data-pet-id]').forEach(sel => {
    sel.addEventListener('change', e => {
      updatePetProgressField(sel.dataset.petId, sel.dataset.petField, e.target.value);
    });
  });

  container.querySelectorAll('button[data-pet-max]').forEach(btn => {
    btn.addEventListener('click', () => {
      const petId = btn.dataset.petMax;
      const pet = PETS.find(x => x.id === petId);
      if (!pet) return;
      const maxLv = PET_RARITY_DATA[pet.rarity].maxLv;
      const maxAdv = Math.floor(maxLv / 10);
      const st = state.pets[petId];
      const isAlreadyMax = st && st.cur === maxLv && st.curSkill === maxAdv;
      state.pets[petId] = isAlreadyMax
        ? { cur: 0, tgt: 0, curSkill: 0, tgtSkill: 0 }
        : { cur: maxLv, tgt: maxLv, curSkill: maxAdv, tgtSkill: maxAdv };
      saveState();
      renderPetsTab();
    });
  });
}

/* =========================================================================
   12. TAB 7: FIRE CRYSTAL BUILDINGS CALCULATOR (S2+)
   ========================================================================= */
function getFcStepDisplayTier(step) {
  if (!step || step.idx === 0 || /^30-/.test(step.label)) return 0;
  const m = /^FC\s*(\d+)/i.exec(step.label);
  return m ? Number(m[1]) : 0;
}

function getFcStepsForTier(building, tier, capIdx) {
  const out = [];
  for (let i = 0; i <= capIdx; i++) {
    const s = building.steps[i];
    if (getFcStepDisplayTier(s) === tier) out.push(s);
  }
  return out;
}

const RFC_TIERS = Object.freeze([
  { tier: 1, range: '1–20', cost: 20, half: 10, exp: 1.45, odds: '1 (65%), 2 (25%), 3 (10%)' },
  { tier: 2, range: '21–40', cost: 50, half: 25, exp: 2.15, odds: '2 (85%), 3 (15%)' },
  { tier: 3, range: '41–60', cost: 100, half: 50, exp: 3.18, odds: '3 (85%), 4 (12.5%), 5 (2%), 6 (0.5%)' },
  { tier: 4, range: '61–80', cost: 130, half: 65, exp: 3.44, odds: '3 (75%), 4 (15%), 5 (5%), 6+ (5%)' },
  { tier: 5, range: '81–100', cost: 160, half: 80, exp: 3.71, odds: '3 (70%), 4 (12%), 5 (9%), 6+ (9%)' }
]);

const RFC_STRAT_PRESETS = Object.freeze([
  { id: 'disc', name: 'One Refinement per Day', k: 7, note: '1, 50% discounted, Tier 1 conversion/day (cheapest possible)' },
  { id: 't1', name: 'Tier 1 Only', k: 20, note: '20 conv/wk, stop before Tier 2 (best balance)' },
  { id: 't2d', name: '20 Tier 1 + 6 Tier 2', k: 26, note: 'All Tier 1 conversions on Day 1 (20), then 1 50% Tier 2 per day until reset' },
  { id: 't2', name: 'All Tier 2', k: 40, note: 'Day 1 - clear Tier 1, Day 2 - 15 Tier 2, Days 3–7 - 1 Tier 2 at 50%' },
  { id: 't3', name: 'All Tier 3', k: 60, note: 'Day 1 - clear Tiers 1 & 2 (40), Day 2 - 15 Tier 3, Days 3–7 - 1 Tier 3 at 50%' },
  { id: 'max', name: 'Max (100) Refinements', k: 100, note: 'Day 1 - clear Tiers 1–4 (80), Day 2 - 15 Tier 5, Days 3–7 - 1 Tier 5 at 50%' }
]);

let lastFcNetRfc = 0;
let lastFcNetFc = 0;

function calcRfcWeekStats(days, k) {
  if (k <= 0 || days <= 0) return { fc: 0, rfc: 0 };
  const d = Math.min(7, Math.max(1, days));
  const n = Math.min(100, Math.max(0, k));
  let baseFc = 0;
  let expRfc = 0;
  for (let i = 0; i < n; i++) {
    const t = RFC_TIERS[Math.floor(i / 20)];
    baseFc += t.cost;
    expRfc += t.exp;
  }
  // Day 1's 1st conversion (index 0, Tier 1) is always 50% off; remaining daily discounts hit highest-cost tiers
  let savings = RFC_TIERS[0].half;
  const remDisc = Math.min(d - 1, n - 1);
  for (let i = n - remDisc; i < n; i++) {
    savings += RFC_TIERS[Math.floor(i / 20)].half;
  }
  return { fc: baseFc - savings, rfc: Math.round(expRfc * 10000) / 10000 };
}

function describeOptimalWeekPattern(days, k) {
  if (k <= 0) return 'No conversions needed.';
  const d = Math.min(7, Math.max(1, days));
  if (k <= d) {
    return `Do <strong>1 discounted Tier 1 conversion (10 FC)</strong> per day for ${k} day${k === 1 ? '' : 's'} (total ${k * 10} FC).`;
  }
  const remDisc = d - 1;
  const day1Count = k - remDisc;
  const day1Full = day1Count - 1;
  const discTiers = {};
  for (let i = k - remDisc; i < k; i++) {
    const tn = Math.floor(i / 20) + 1;
    discTiers[tn] = (discTiers[tn] || 0) + 1;
  }
  const discParts = Object.entries(discTiers)
    .map(([tn, cnt]) => `${cnt}× Tier ${tn} (${RFC_TIERS[Number(tn) - 1].half} FC)`)
    .join(' + ');

  if (k <= 20 && d === 7) {
    const perDay = Math.floor(k / 7);
    const extra = k % 7;
    return `All in <strong>Tier 1</strong> (7 daily 50% discounts at 10 FC + ${k - 7} full at 20 FC). Either spread evenly (${extra > 0 ? `${perDay + 1}/day for ${extra}d, ${perDay}/day for ${7 - extra}d` : `${perDay}/day`}) or front-load Day 1.`;
  }
  return `To place your ${remDisc} remaining daily 50% discounts on the highest tier${Object.keys(discTiers).length > 1 ? 's' : ''}: <strong>Day 1:</strong> 1× Tier 1 (10 FC) + ${day1Full} full conversion${day1Full === 1 ? '' : 's'} (reaching conv #${day1Count}), then <strong>Days 2–${d}:</strong> 1 discounted conversion/day (${discParts}).`;
}

function optimizeRfcPlan(targetRfc, days) {
  const goal = Math.max(0, Number(targetRfc) || 0);
  const dTotal = Math.min(365, Math.max(1, Math.round(Number(days) || 28)));
  const fullWeeks = Math.floor(dTotal / 7);
  const remDays = dTotal % 7;
  const weekDays = [];
  for (let i = 0; i < fullWeeks; i++) weekDays.push(7);
  if (remDays > 0) weekDays.push(remDays);
  const W = weekDays.length;

  const cache = {};
  for (const d of [7, remDays]) {
    if (d <= 0 || cache[d]) continue;
    cache[d] = Array.from({ length: 101 }, (_, k) => calcRfcWeekStats(d, k));
  }

  let maxRfc = 0;
  let maxFc = 0;
  for (const d of weekDays) {
    maxRfc += cache[d][100].rfc;
    maxFc += cache[d][100].fc;
  }

  if (goal <= 0) {
    return { empty: true, feasible: true, days: dTotal, weeks: W };
  }

  if (goal > maxRfc + 1e-6) {
    const fullWeekMax = calcRfcWeekStats(7, 100).rfc; // 278.6
    const weeksNeeded = Math.ceil(goal / fullWeekMax);
    const minDays = Math.max(1, (weeksNeeded - 1) * 7 + 1);
    return {
      empty: false,
      feasible: false,
      days: dTotal,
      weeks: W,
      maxRfc: Math.round(maxRfc * 10) / 10,
      maxFc,
      minDays
    };
  }

  const counts = new Array(W).fill(0);
  let curFc = 0;
  let curRfc = 0;

  while (curRfc + 1e-9 < goal) {
    let bestW = -1;
    let bestRatio = Infinity;
    for (let w = 0; w < W; w++) {
      const k = counts[w];
      if (k >= 100) continue;
      const d = weekDays[w];
      const s0 = cache[d][k];
      const s1 = cache[d][k + 1];
      const dfc = s1.fc - s0.fc;
      const drfc = s1.rfc - s0.rfc;
      const ratio = dfc / drfc;
      if (
        ratio < bestRatio - 1e-9 ||
        (Math.abs(ratio - bestRatio) <= 1e-9 &&
          (bestW < 0 || d > weekDays[bestW] || (d === weekDays[bestW] && k < counts[bestW])))
      ) {
        bestRatio = ratio;
        bestW = w;
      }
    }
    if (bestW < 0) break;
    const d = weekDays[bestW];
    const k = counts[bestW];
    curFc += cache[d][k + 1].fc - cache[d][k].fc;
    curRfc += cache[d][k + 1].rfc - cache[d][k].rfc;
    counts[bestW] = k + 1;
  }

  const maxK = Math.max(...counts);
  let strategy = 'Daily 50% Discount Only (Ultra-Saver)';
  if (maxK > 80) strategy = 'Tier 5 Max Speed Rush';
  else if (maxK > 60) strategy = 'Tier 4 Heavy Speed Push';
  else if (maxK > 40) strategy = 'Tier 3 Speed Push';
  else if (maxK > 26) strategy = 'Tier 1–2 Balanced Push';
  else if (maxK > 20) strategy = 'Tier 1 + Tier 2 Discounts';
  else if (maxK > 7) strategy = 'Golden Rule — Tier 1 Only';

  // Compute Max-Speed Rush baseline FC for the same RFC goal (to show FC saved)
  const full100 = calcRfcWeekStats(7, 100);
  const rushFullWks = Math.floor(goal / full100.rfc);
  const rushRemRfc = Math.max(0, goal - rushFullWks * full100.rfc);
  let rushLastFc = 0;
  if (rushRemRfc > 1e-9) {
    for (let k = 1; k <= 100; k++) {
      const s = calcRfcWeekStats(7, k);
      if (s.rfc + 1e-9 >= rushRemRfc) {
        rushLastFc = s.fc;
        break;
      }
    }
  }
  const rushFc = rushFullWks * full100.fc + rushLastFc;

  return {
    empty: false,
    feasible: true,
    days: dTotal,
    weeks: W,
    fullWeeks,
    remDays,
    weekDays,
    counts,
    maxK,
    strategy,
    totalFc: curFc,
    expectedRfc: Math.round(curRfc * 10) / 10,
    avgFcPerRfc: curRfc > 0 ? Math.round((curFc / curRfc) * 100) / 100 : 0,
    totalConvs: counts.reduce((a, b) => a + b, 0),
    rushFc,
    savedVsRush: Math.max(0, rushFc - curFc)
  };
}

function calcPresetForTarget(goalRfc, weeklyCap) {
  const wk = calcRfcWeekStats(7, weeklyCap);
  if (goalRfc <= 0) {
    return { wk, estDays: 0, estFc: 0 };
  }
  const fullWks = Math.floor(goalRfc / wk.rfc);
  const remRfc = Math.max(0, goalRfc - fullWks * wk.rfc);
  if (remRfc <= 1e-9) {
    return { wk, estDays: fullWks * 7, estFc: fullWks * wk.fc };
  }
  // Find minimum conversions k <= weeklyCap in the final week to cover remRfc
  let lastK = weeklyCap;
  for (let k = 1; k <= weeklyCap; k++) {
    if (calcRfcWeekStats(7, k).rfc + 1e-9 >= remRfc) {
      lastK = k;
      break;
    }
  }
  const lastDays = weeklyCap <= 7 ? lastK : Math.min(7, lastK);
  const lastStats = calcRfcWeekStats(lastDays, lastK);
  return {
    wk,
    estDays: fullWks * 7 + lastDays,
    estFc: fullWks * wk.fc + lastStats.fc
  };
}

function updateFcRfcPlannerUI(syncInputs = false) {
  const panel = document.getElementById('fc-rfc-panel');
  if (!panel) return;
  const rfcUnlocked = state.seasonCap >= 5;
  panel.classList.toggle('hidden', !rfcUnlocked);
  if (!rfcUnlocked) return;

  const rp = state.fcBuildings.rfcPlanner || { syncNeeded: true, desiredRfc: 0, days: 28 };
  state.fcBuildings.rfcPlanner = rp;

  const isOpen = state.fcBuildings.rfcOpen === true;
  const bodyEl = document.getElementById('fc-rfc-body');
  const toggleBtn = document.getElementById('fc-rfc-toggle');
  const toggleLbl = document.getElementById('fc-rfc-toggle-label');
  const chevronEl = document.getElementById('fc-rfc-chevron');
  if (bodyEl) bodyEl.classList.toggle('hidden', !isOpen);
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(isOpen));
  if (toggleLbl) toggleLbl.textContent = isOpen ? 'Collapse' : 'Expand';
  if (chevronEl) chevronEl.style.transform = isOpen ? 'rotate(90deg)' : 'rotate(0deg)';

  const targetEl = document.getElementById('fc-rfc-target');
  const syncEl = document.getElementById('fc-rfc-sync');
  const syncLbl = document.getElementById('fc-rfc-sync-label');
  const daysEl = document.getElementById('fc-rfc-days');
  const goalRfc = rp.syncNeeded ? lastFcNetRfc : Math.max(0, Number(rp.desiredRfc) || 0);

  if (syncLbl) syncLbl.textContent = `Use Needed Building RFC (${fmtNum(lastFcNetRfc)})`;
  if (syncEl && syncInputs) syncEl.checked = !!rp.syncNeeded;
  if (daysEl && syncInputs) daysEl.value = String(rp.days || 28);
  if (targetEl) {
    if (rp.syncNeeded || syncInputs) targetEl.value = String(goalRfc);
    targetEl.disabled = !!rp.syncNeeded;
    targetEl.classList.toggle('opacity-60', !!rp.syncNeeded);
  }

  // Render FC / RFC icons from FC Buildings/Upgrade Materials/
  const fcIconSm = renderFcMaterialIcon('fc', 'Fire Crystals', 18);
  const rfcIconSm = renderFcMaterialIcon('rfc', 'Refined Fire Crystals', 18);
  const rfcHeaderEl = document.getElementById('fc-rfc-header-title');
  if (rfcHeaderEl) {
    const pair = (fcIconSm || rfcIconSm) ? `<span class="inline-flex items-center gap-1">${fcIconSm}${fcIconSm && rfcIconSm ? '<span class="t-muted text-[10px]">→</span>' : ''}${rfcIconSm}</span>` : '';
    rfcHeaderEl.innerHTML = `${pair}<span>Refined Fire Crystal (RFC) Conversion &amp; Strategy Planner</span>`;
  }
  const rfcOptTitleEl = document.getElementById('fc-rfc-opt-title');
  if (rfcOptTitleEl) {
    rfcOptTitleEl.innerHTML = `${rfcIconSm}<span>Optimal Refining Strategy by Deadline</span>`;
  }
  const rfcTargetLbl = document.getElementById('fc-rfc-target-lbl');
  if (rfcTargetLbl) {
    rfcTargetLbl.innerHTML = `${renderFcMaterialIcon('rfc', 'Refined Fire Crystals', 14)}<span>Refined Fire Crystals Needed</span>`;
  }

  // Highlight active day preset button
  document.querySelectorAll('#fc-rfc-panel [data-rfc-days]').forEach(btn => {
    const isAct = Number(btn.dataset.rfcDays) === Number(rp.days);
    btn.className = `px-2 py-1.5 text-[9px] font-extrabold uppercase shrink-0 ${isAct ? 't-btn-primary' : 't-btn'}`;
  });

  // 1. Optimal Deadline Strategy Output
  const opt = optimizeRfcPlan(goalRfc, rp.days);
  const kpiEl = document.getElementById('fc-rfc-opt-kpis');
  const planEl = document.getElementById('fc-rfc-opt-plan');

  if (opt.empty) {
    kpiEl.innerHTML = [
      renderKpiCard('Recommended Strategy', 'No RFC Needed', 'Set FC 6–10 building targets or enter a custom RFC goal'),
      renderKpiCard('Estimated FC for RFC', '0 FC', '0 conversions'),
      renderKpiCard('Expected RFC Yield', '0 RFC', `Window: ${opt.days} day${opt.days === 1 ? '' : 's'}`),
      renderKpiCard('Combined Net FC', fmtNum(lastFcNetFc), 'Buildings FC + RFC refining FC')
    ].join('');
    planEl.innerHTML = `<div>Select FC 6–10 building upgrade targets below (or uncheck <strong>Use Needed Building RFC</strong> to test a custom RFC target) to generate an optimal low-FC refining schedule.</div>`;
  } else if (!opt.feasible) {
    kpiEl.innerHTML = [
      renderKpiCard('Deadline Status', 'Not Reachable', `Max possible in ${opt.days}d is ~${fmtNum(opt.maxRfc)} RFC`),
      renderKpiCard('Min Days Required', `${fmtNum(opt.minDays)} Days`, 'At 100 conversions/week max cap'),
      renderKpiCard('Max FC in Window', fmtNum(opt.maxFc), `${opt.weeks} week${opt.weeks === 1 ? '' : 's'} × 100 conv/wk`),
      renderKpiCard('RFC Shortfall', fmtNum(Math.ceil(goalRfc - opt.maxRfc)), 'Increase days or acquire RFC from events')
    ].join('');
    planEl.innerHTML = `<div><strong class="t-text">Weekly Cap Reached:</strong> Crystal Lab is capped at <strong>100 conversions/week</strong> (~278.6 expected RFC/week). In <strong>${opt.days} day${opt.days === 1 ? '' : 's'}</strong> (${opt.weeks} weekly cycle${opt.weeks === 1 ? '' : 's'}), you can refine at most <strong>~${opt.maxRfc} RFC</strong>. Increase your deadline to at least <strong>${opt.minDays} days</strong> (or use event/shop RFC) to hit <strong>${fmtNum(goalRfc)} RFC</strong>.</div>`;
  } else {
    const combinedFc = lastFcNetFc + opt.totalFc;
    kpiEl.innerHTML = [
      renderKpiCard('Recommended Strategy', opt.strategy, `Peak: ${opt.maxK} conv/wk • ${fmtNum(opt.totalConvs)} total convs`),
      renderKpiCard('Estimated FC for RFC', fmtNum(opt.totalFc), `Avg: ${opt.avgFcPerRfc.toFixed(2)} FC / RFC`),
      renderKpiCard('Expected RFC Yield', `~${opt.expectedRfc.toFixed(1)} RFC`, `Across ${opt.weeks} wk${opt.weeks === 1 ? '' : 's'} (${opt.days}d)`),
      renderKpiCard(
        'FC Saved vs. Max Rush',
        opt.savedVsRush > 0 ? fmtNum(opt.savedVsRush) : '0 FC',
        `Total FC w/ Buildings: ${fmtNum(combinedFc)}`
      )
    ].join('');

    // Group identical weekly counts for a clean summary
    const fullCounts = opt.counts.slice(0, opt.fullWeeks);
    const partCount = opt.remDays > 0 ? opt.counts[opt.counts.length - 1] : 0;
    const wkSummaryParts = [];
    if (fullCounts.length > 0) {
      const minF = Math.min(...fullCounts);
      const maxF = Math.max(...fullCounts);
      const pace = minF === maxF ? `${maxF} conv/wk` : `${minF}–${maxF} conv/wk`;
      wkSummaryParts.push(`<strong>${fullCounts.length} full week${fullCounts.length === 1 ? '' : 's'}</strong> at <strong>${pace}</strong>`);
    }
    if (opt.remDays > 0 && partCount > 0) {
      wkSummaryParts.push(`<strong>final ${opt.remDays}-day week</strong> at <strong>${partCount} conv${partCount === 1 ? '' : 's'}</strong>`);
    }
    const sampleWeekDays = fullCounts.length > 0 ? 7 : opt.remDays;
    const sampleWeekK = fullCounts.length > 0 ? Math.max(...fullCounts) : partCount;

    planEl.innerHTML = `
      <div><strong class="t-text">Optimal Schedule (${opt.days}d):</strong> ${wkSummaryParts.join(' + ')} → <strong>${fmtNum(opt.totalFc)} FC</strong> for <strong>~${opt.expectedRfc.toFixed(1)} RFC</strong> (${opt.avgFcPerRfc.toFixed(2)} FC/RFC).</div>
      <div><strong class="t-text">Cheapest Daily Pattern (typical ${sampleWeekDays}-day week, ${sampleWeekK} convs):</strong> ${describeOptimalWeekPattern(sampleWeekDays, sampleWeekK)}</div>
    `;
  }

  // 2. Strategy Comparison Table
  const stratEl = document.getElementById('fc-rfc-strat-table');
  stratEl.innerHTML = `
    <table class="w-full text-left border-collapse text-[11px]">
      <thead>
        <tr class="border-b t-border text-[9px] font-extrabold uppercase t-muted">
          <th class="py-1.5 pr-2">Strategy</th>
          <th class="py-1.5 px-2 text-right">Conv/Wk</th>
          <th class="py-1.5 px-2 text-right">FC/Wk</th>
          <th class="py-1.5 px-2 text-right">Exp RFC/Wk</th>
          <th class="py-1.5 px-2 text-right">FC / RFC</th>
          <th class="py-1.5 px-2 text-right">Est. Days</th>
          <th class="py-1.5 pl-2 text-right">Est. Total FC</th>
        </tr>
      </thead>
      <tbody>
        ${RFC_STRAT_PRESETS.map(s => {
          const res = calcPresetForTarget(goalRfc, s.k);
          const fcPerRfc = (res.wk.fc / res.wk.rfc).toFixed(2);
          const meets = goalRfc > 0 && res.estDays <= rp.days;
          return `
            <tr class="border-b t-border ${meets ? 't-row-active' : ''}">
              <td class="py-1.5 pr-2">
                <div class="font-extrabold t-text">${escapeHtml(s.name)}</div>
                <div class="text-[9px] t-muted">${escapeHtml(s.note)}</div>
              </td>
              <td class="py-1.5 px-2 text-right font-bold t-text whitespace-nowrap">${s.k}</td>
              <td class="py-1.5 px-2 text-right font-bold t-text whitespace-nowrap">${fmtNum(res.wk.fc)}</td>
              <td class="py-1.5 px-2 text-right font-bold t-text whitespace-nowrap">${res.wk.rfc.toFixed(2)}</td>
              <td class="py-1.5 px-2 text-right font-bold t-muted whitespace-nowrap">${fcPerRfc}</td>
              <td class="py-1.5 px-2 text-right font-extrabold whitespace-nowrap ${goalRfc > 0 ? (meets ? 't-text' : 't-muted') : 't-muted'}">${goalRfc > 0 ? `${fmtNum(res.estDays)}d` : '—'}</td>
              <td class="py-1.5 pl-2 text-right font-extrabold t-text whitespace-nowrap">${goalRfc > 0 ? fmtNum(res.estFc) : '—'}</td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;

  // 3. Crystal Lab Tier Odds Reference Table
  const tiersEl = document.getElementById('fc-rfc-tiers-table');
  tiersEl.innerHTML = `
    <table class="w-full text-left border-collapse text-[11px]">
      <thead>
        <tr class="border-b t-border text-[9px] font-extrabold uppercase t-muted">
          <th class="py-1.5 pr-2">Tier</th>
          <th class="py-1.5 px-2">Convs</th>
          <th class="py-1.5 px-2 text-right">FC (50% Off)</th>
          <th class="py-1.5 px-2">RFC Outcome Odds</th>
          <th class="py-1.5 px-2 text-right">Exp RFC</th>
          <th class="py-1.5 pl-2 text-right">FC / RFC (Full / 50%)</th>
        </tr>
      </thead>
      <tbody>
        ${RFC_TIERS.map(t => `
          <tr class="border-b t-border">
            <td class="py-1.5 pr-2 font-extrabold t-text whitespace-nowrap">Tier ${t.tier}</td>
            <td class="py-1.5 px-2 font-semibold t-muted whitespace-nowrap">${t.range}</td>
            <td class="py-1.5 px-2 text-right font-bold t-text whitespace-nowrap">${t.cost} <span class="t-muted font-semibold">(${t.half})</span></td>
            <td class="py-1.5 px-2 font-semibold t-muted">${t.odds}</td>
            <td class="py-1.5 px-2 text-right font-extrabold t-text whitespace-nowrap">${t.exp.toFixed(2)}</td>
            <td class="py-1.5 pl-2 text-right font-bold t-muted whitespace-nowrap">${(t.cost / t.exp).toFixed(2)} / ${(t.half / t.exp).toFixed(2)}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function renderFcBuildingsTab() {
  const maxTier = getMaxFcTierForSeason(state.seasonCap);
  const rfcUnlocked = state.seasonCap >= 5;
  const speedMult = 1 + (state.fcBuildings.speedBonusPct || 0) / 100;

  const fcSpeedEl = document.getElementById('fc-speed-input');
  if (fcSpeedEl && document.activeElement !== fcSpeedEl) fcSpeedEl.value = String(state.fcBuildings.speedBonusPct || 0);
  document.getElementById('fc-max-all').textContent = `Target All FC ${maxTier}`;
  document.getElementById('fc-subtitle').textContent = `Current State Season S${state.seasonCap} cap: FC ${maxTier}${state.seasonCap >= 4 ? ' • War Academy Unlocked' : ''}${rfcUnlocked ? ' • Refined Fire Crystals Active' : ''}.`;

  const availBuildings = FC_BUILDINGS.filter(b => b.minSeason <= state.seasonCap);
  let totFc = 0, totRfc = 0, totMeat = 0, totWood = 0, totCoal = 0, totIron = 0, totTimeSec = 0, powGain = 0;

  for (const b of availBuildings) {
    const capIdx = getMaxStepIdxForBuilding(b, state.seasonCap);
    const st = state.fcBuildings.buildings[b.id];
    const c = Math.min(capIdx, st.cur || 0);
    const t = Math.min(capIdx, Math.max(c, st.tgt || 0));
    totFc += b.cum[t].fc - b.cum[c].fc;
    totRfc += b.cum[t].rfc - b.cum[c].rfc;
    totMeat += b.cum[t].meat - b.cum[c].meat;
    totWood += b.cum[t].wood - b.cum[c].wood;
    totCoal += b.cum[t].coal - b.cum[c].coal;
    totIron += b.cum[t].iron - b.cum[c].iron;
    totTimeSec += b.cum[t].timeSec - b.cum[c].timeSec;
    powGain += b.steps[t].power - b.steps[c].power;
  }

  const ownFc = state.inventory.fc.fc || 0;
  const ownRfc = state.inventory.fc.rfc || 0;
  const effTimeSec = totTimeSec / speedMult;

  document.getElementById('fc-kpi-cards').innerHTML = [
    renderKpiCard('Fire Crystals', fmtNum(Math.max(0, totFc - ownFc)), `Gross: ${fmtNum(totFc)} • Own: ${fmtNum(ownFc)}`),
    rfcUnlocked
      ? renderKpiCard('Refined Fire Crystals', fmtNum(Math.max(0, totRfc - ownRfc)), `Gross: ${fmtNum(totRfc)} • Own: ${fmtNum(ownRfc)}`)
      : renderKpiCard('Refined Fire Crystals', 'Unlocks S5', 'Required starting at FC 6 (Day 315)'),
    renderKpiCard('Effective Construction Time', fmtDuration(effTimeSec), `Base: ${fmtDuration(totTimeSec)} (+${state.fcBuildings.speedBonusPct || 0}% speed)`),
    renderKpiCard('Building Power Gain', `+${fmtCompact(powGain)}`, `Across ${availBuildings.length} available buildings`)
  ].join('');

  document.getElementById('fc-res-bar').innerHTML = `
    <span>Meat: <strong class="t-text">${fmtCompact(totMeat)}</strong></span>
    <span>Wood: <strong class="t-text">${fmtCompact(totWood)}</strong></span>
    <span>Coal: <strong class="t-text">${fmtCompact(totCoal)}</strong></span>
    <span>Iron: <strong class="t-text">${fmtCompact(totIron)}</strong></span>
  `;

  lastFcNetFc = Math.max(0, totFc - ownFc);
  lastFcNetRfc = Math.max(0, totRfc - ownRfc);
  updateFcRfcPlannerUI(true);

  const groups = new Map();
  for (const b of availBuildings) {
    if (!groups.has(b.group)) groups.set(b.group, []);
    groups.get(b.group).push(b);
  }

  const buildTierOpts = (b, selTier, minTier, maxT) => {
    let out = '';
    for (let tr = minTier; tr <= maxT; tr++) {
      const lbl = tr === 0 ? b.baseLabel : `FC ${tr}`;
      out += `<option value="${tr}" ${tr === selTier ? 'selected' : ''}>${escapeHtml(lbl)}</option>`;
    }
    return out;
  };

  const buildStepOptsForTier = (b, tier, selIdx, minIdx, capIdx) => {
    const steps = getFcStepsForTier(b, tier, capIdx).filter(s => s.idx >= minIdx);
    return steps.map(s => `<option value="${s.idx}" ${s.idx === selIdx ? 'selected' : ''}>${escapeHtml(s.label)}</option>`).join('');
  };

  const container = document.getElementById('fc-building-groups');
  let html = '';
  for (const [grpName, bList] of groups.entries()) {
    html += `<div class="t-panel p-4 space-y-3">
      <div class="pb-2 border-b t-border flex items-center justify-between">
        <h3 class="text-xs sm:text-sm font-extrabold uppercase tracking-wide t-text">${grpName}</h3>
        <span class="text-[11px] font-bold t-muted">Cap: FC ${maxTier}</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${bList.map(b => {
          const capIdx = getMaxStepIdxForBuilding(b, state.seasonCap);
          const st = state.fcBuildings.buildings[b.id];
          const c = Math.min(capIdx, st.cur || 0);
          const t = Math.min(capIdx, Math.max(c, st.tgt || 0));
          const cTier = getFcStepDisplayTier(b.steps[c]);
          const tTier = getFcStepDisplayTier(b.steps[t]);
          const fc = b.cum[t].fc - b.cum[c].fc;
          const rfc = b.cum[t].rfc - b.cum[c].rfc;
          const sec = (b.cum[t].timeSec - b.cum[c].timeSec) / speedMult;
          return `
            <div class="t-sub p-3.5 space-y-2.5">
              <div class="flex items-center justify-between gap-2.5">
                <div class="flex items-center gap-2.5 min-w-0">
                  ${renderFcBuildingIcon(b, cTier)}
                  <div class="min-w-0">
                    <div class="text-sm font-extrabold t-text leading-tight truncate">${escapeHtml(b.name)}</div>
                    <div class="text-[10px] font-bold t-muted mt-0.5">${escapeHtml(b.steps[c].label)}${t > c ? ` → ${escapeHtml(b.steps[t].label)}` : ''}</div>
                  </div>
                </div>
                <span class="text-[11px] font-bold t-muted shrink-0">+${fmtCompact(b.steps[t].power - b.steps[c].power)} Power</span>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Cur FC Tier</label>
                  <select data-fc-id="${b.id}" data-fc-field="curTier" class="w-full px-2 py-1.5 text-xs font-bold t-select">${buildTierOpts(b, cTier, 0, maxTier)}</select>
                </div>
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Cur Level</label>
                  <select data-fc-id="${b.id}" data-fc-field="cur" class="w-full px-2 py-1.5 text-xs font-bold t-select">${buildStepOptsForTier(b, cTier, c, 0, capIdx)}</select>
                </div>
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Tgt FC Tier</label>
                  <select data-fc-id="${b.id}" data-fc-field="tgtTier" class="w-full px-2 py-1.5 text-xs font-bold t-select">${buildTierOpts(b, tTier, cTier, maxTier)}</select>
                </div>
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Tgt Level</label>
                  <select data-fc-id="${b.id}" data-fc-field="tgt" class="w-full px-2 py-1.5 text-xs font-bold t-select">${buildStepOptsForTier(b, tTier, t, c, capIdx)}</select>
                </div>
              </div>
              <div class="text-[10px] font-semibold t-muted pt-1 border-t t-border flex flex-wrap gap-x-3 gap-y-0.5">
                <span>FC: <strong class="t-text">${fmtNum(fc)}</strong></span>
                ${rfcUnlocked ? `<span>RFC: <strong class="t-text">${fmtNum(rfc)}</strong></span>` : ''}
                <span>Time: <strong class="t-text">${fmtDuration(sec)}</strong></span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>`;
  }
  container.innerHTML = html;

  container.querySelectorAll('select[data-fc-id]').forEach(sel => {
    sel.addEventListener('change', e => {
      const { fcId, fcField } = sel.dataset;
      const b = FC_BUILDINGS.find(x => x.id === fcId);
      if (!b) return;
      const capIdx = getMaxStepIdxForBuilding(b, state.seasonCap);
      const val = Number(e.target.value) || 0;
      const st = state.fcBuildings.buildings[fcId];

      if (fcField === 'curTier') {
        const steps = getFcStepsForTier(b, val, capIdx);
        if (steps.length > 0) {
          st.cur = steps[0].idx;
          if (st.tgt < st.cur) st.tgt = st.cur;
        }
      } else if (fcField === 'tgtTier') {
        const steps = getFcStepsForTier(b, val, capIdx).filter(s => s.idx >= (st.cur || 0));
        if (steps.length > 0) {
          st.tgt = steps[0].idx;
        }
      } else {
        st[fcField] = Math.min(capIdx, Math.max(0, val));
        if (fcField === 'cur' && st.tgt < st.cur) st.tgt = st.cur;
      }

      saveState();
      renderFcBuildingsTab();
    });
  });
}

/* =========================================================================
   13. TAB 8: DAWN ACADEMY EXPERTS CALCULATOR (S3+)
   ========================================================================= */
function getExpertAffinityStatPct(exp, lv, relIdx) {
  const lvl = Math.min(100, Math.max(0, Number(lv) || 0));
  if (lvl <= 0) return 0;
  const rel = relIdx !== undefined
    ? Math.min(10, Math.max(0, Number(relIdx) || 0))
    : Math.floor(lvl / 10);
  return Number((exp.affinityMaxPct * (0.10 + 0.005 * lvl + 0.04 * rel)).toFixed(2));
}

function renderExpertsTab() {
  const availExperts = getAvailableExperts();
  if (availExperts.length === 0) return;

  if (!availExperts.some(e => e.id === state.ui.selectedExpertId)) {
    state.ui.selectedExpertId = availExperts[0].id;
  }
  const selIdx = availExperts.findIndex(e => e.id === state.ui.selectedExpertId);
  const selectedExp = availExperts[selIdx >= 0 ? selIdx : 0];

  let totAffinity = 0, totSigilsGross = 0, remSigilsAfterSpecific = 0, totBooks = 0, totBaseSec = 0;
  const specSigilsInv = state.inventory.experts.specificSigils || {};

  for (const exp of availExperts) {
    const prog = state.experts.items[exp.id];
    const cost = calcExpertCost(exp, prog);
    totAffinity += cost.affinity;
    totSigilsGross += cost.sigils;
    remSigilsAfterSpecific += Math.max(0, cost.sigils - (Number(specSigilsInv[exp.id]) || 0));
    totBooks += cost.books;
    totBaseSec += cost.baseSec;
  }

  const ownAffinity = getTotalOwnedExpertAffinity(state.inventory);
  const ownCommonSigils = state.inventory.experts.commonSigils || 0;
  const ownBooks = state.inventory.experts.books || 0;

  const netAffinity = Math.max(0, totAffinity - ownAffinity);
  const netSigils = Math.max(0, remSigilsAfterSpecific - ownCommonSigils);
  const netBooks = Math.max(0, totBooks - ownBooks);
  const svsPts = totSigilsGross * 6000 + totBooks * 60 + Math.round((totBaseSec / 60) * 30);

  document.getElementById('exp-kpi-cards').innerHTML = [
    renderKpiCard('Affinity Needed', fmtCompact(netAffinity), `Gross: ${fmtCompact(totAffinity)} • Own Gifts: ${fmtCompact(ownAffinity)}`),
    renderKpiCard('Expert Sigils', fmtNum(netSigils), `Gross: ${fmtNum(totSigilsGross)} • Common Own: ${fmtNum(ownCommonSigils)}`),
    renderKpiCard('Books of Knowledge', fmtNum(netBooks), `Gross: ${fmtNum(totBooks)} • Own: ${fmtNum(ownBooks)}`),
    renderKpiCard('Learning Time', fmtDuration(totBaseSec), 'Base learning time across all planned skills')
  ].join('');

  document.getElementById('exp-stats-bar').innerHTML = `
    <span>Estimated SvS Prep Points (Gross Plan): <strong class="t-text">${fmtCompact(svsPts)}</strong> <span class="t-muted">(6,000/Sigil • 60/Book • 30/min)</span></span>
    <span>Available Experts in S${state.seasonCap}: <strong class="t-text">${availExperts.length} / ${EXPERTS.length}</strong></span>
  `;

  // Group available experts by Generation for the custom image+name dropdown
  const byGen = new Map();
  for (const exp of availExperts) {
    const key = `Generation ${exp.gen}`;
    if (!byGen.has(key)) byGen.set(key, []);
    byGen.get(key).push(exp);
  }

  const selProg = state.experts.items[selectedExp.id];
  const selCR = Math.min(10, Math.max(0, Number(selProg.curRel) || 0));
  const selCRange = getExpertAffinityRange(selCR);
  const selCA = Math.min(selCRange.max, Math.max(selCRange.min, Number(selProg.curAff) || 0));
  const selStatusTxt = selCA === 0 ? 'Locked' : `${EXP_RELATIONSHIP_LEVELS[selCR].name} • Lv.${selCA}`;

  let menuHtml = '';
  for (const [genLabel, list] of byGen.entries()) {
    menuHtml += `<div class="px-3 py-1.5 t-sub text-[10px] font-extrabold uppercase tracking-wider t-muted border-b t-border">${genLabel}</div>`;
    menuHtml += list.map(e => {
      const p = state.experts.items[e.id];
      const r = Math.min(10, Math.max(0, Number(p.curRel) || 0));
      const rng = getExpertAffinityRange(r);
      const a = Math.min(rng.max, Math.max(rng.min, Number(p.curAff) || 0));
      const stTxt = a === 0 ? 'Locked' : `${EXP_RELATIONSHIP_LEVELS[r].name} • Lv.${a}`;
      const isAct = e.id === selectedExp.id;
      return `
        <button type="button" role="option" aria-selected="${isAct}" data-exp-select="${e.id}" class="w-full text-left px-3 py-2 flex items-center justify-between gap-2.5 border-b t-border t-row cursor-pointer ${isAct ? 't-row-active' : ''}">
          <div class="flex items-center gap-2.5 min-w-0">
            ${renderExpertAvatar(e, 32)}
            <div class="min-w-0">
              <div class="flex items-center gap-1.5">
                <span class="text-xs sm:text-sm font-extrabold t-text truncate">${escapeHtml(e.name)}</span>
                <span class="px-1.5 py-0.5 text-[8px] font-extrabold uppercase badge-mythic shrink-0">${escapeHtml(e.role)}</span>
              </div>
              <div class="text-[10px] font-semibold t-muted truncate">Gen ${e.gen} • Day ${e.day}+</div>
            </div>
          </div>
          <span class="text-[10px] font-bold t-muted shrink-0">${escapeHtml(stTxt)}</span>
        </button>
      `;
    }).join('');
  }

  const selectorBar = document.getElementById('exp-selector-bar');
  selectorBar.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
      <div class="flex items-center gap-2 shrink-0">
        <span class="text-[11px] font-extrabold uppercase tracking-wider t-muted">Select Expert</span>
        <span class="px-1.5 py-0.5 text-[10px] font-bold t-sub t-text">${selIdx + 1} / ${availExperts.length}</span>
      </div>
      <div class="flex items-stretch gap-1.5 flex-1 sm:max-w-lg">
        <button id="exp-prev-btn" type="button" title="Previous Expert" aria-label="Previous Expert" class="px-2.5 py-1.5 text-xs font-extrabold t-btn shrink-0">&#9664;</button>
        <div id="exp-picker-wrap" class="relative flex-1 min-w-0">
          <button id="exp-picker-btn" type="button" aria-haspopup="listbox" aria-expanded="false" class="w-full px-2.5 py-1.5 flex items-center justify-between gap-2 t-select cursor-pointer text-left" style="border-left:4px solid #d97706">
            <div class="flex items-center gap-2.5 min-w-0">
              ${renderExpertAvatar(selectedExp, 32)}
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="text-xs sm:text-sm font-extrabold t-text truncate">${escapeHtml(selectedExp.name)}</span>
                  <span class="px-1.5 py-0.5 text-[8px] font-extrabold uppercase badge-mythic shrink-0">${escapeHtml(selectedExp.role)}</span>
                </div>
                <div class="text-[10px] font-semibold t-muted truncate">Gen ${selectedExp.gen} • ${escapeHtml(selStatusTxt)}</div>
              </div>
            </div>
            <span class="text-xs font-extrabold t-muted shrink-0" aria-hidden="true">&#9662;</span>
          </button>
          <div id="exp-picker-menu" role="listbox" aria-label="Select Dawn Academy Expert" class="hidden absolute left-0 right-0 top-full mt-1 z-30 t-panel shadow-xl max-h-80 overflow-y-auto custom-scroll">
            ${menuHtml}
          </div>
        </div>
        <button id="exp-next-btn" type="button" title="Next Expert" aria-label="Next Expert" class="px-2.5 py-1.5 text-xs font-extrabold t-btn shrink-0">&#9654;</button>
      </div>
    </div>
  `;

  // Bind selector dropdown + prev/next controls
  const pickerBtn = document.getElementById('exp-picker-btn');
  const pickerMenu = document.getElementById('exp-picker-menu');
  pickerBtn.addEventListener('click', e => {
    e.stopPropagation();
    const isHidden = pickerMenu.classList.toggle('hidden');
    pickerBtn.setAttribute('aria-expanded', String(!isHidden));
  });
  pickerMenu.querySelectorAll('button[data-exp-select]').forEach(opt => {
    opt.addEventListener('click', () => {
      state.ui.selectedExpertId = opt.dataset.expSelect;
      saveState();
      renderExpertsTab();
    });
  });
  document.getElementById('exp-prev-btn').addEventListener('click', () => {
    const prevIdx = (selIdx - 1 + availExperts.length) % availExperts.length;
    state.ui.selectedExpertId = availExperts[prevIdx].id;
    saveState();
    renderExpertsTab();
  });
  document.getElementById('exp-next-btn').addEventListener('click', () => {
    const nextIdx = (selIdx + 1) % availExperts.length;
    state.ui.selectedExpertId = availExperts[nextIdx].id;
    saveState();
    renderExpertsTab();
  });

  // Render the single selected Expert card
  const relOpts = (selected, minRel) => EXP_RELATIONSHIP_LEVELS
    .filter(r => r.idx >= minRel)
    .map(r => {
      const rangeLbl = r.idx === 0
        ? 'Lv. 0–10'
        : (r.idx === 10 ? 'Lv. 100 Max' : `Lv. ${r.minLv}–${r.maxLv}`);
      return `<option value="${r.idx}" ${selected === r.idx ? 'selected' : ''}>${escapeHtml(r.name)} (${rangeLbl})</option>`;
    }).join('');

  const affOptsRange = (selected, minLv, maxLv) => {
    let out = '';
    for (let lv = minLv; lv <= maxLv; lv++) {
      out += `<option value="${lv}" ${selected === lv ? 'selected' : ''}>${lv === 0 ? 'Locked' : `Lv. ${lv}`}</option>`;
    }
    return out;
  };

  const skOpts = (cur, maxLv) => Array.from({ length: maxLv + 1 }, (_, v) => `<option value="${v}" ${cur === v ? 'selected' : ''}>${v === 0 ? 'Locked' : `Lv. ${v}`}</option>`).join('');

  const exp = selectedExp;
  const prog = state.experts.items[exp.id];
  const cR = Math.min(10, Math.max(0, Number(prog.curRel) || 0));
  const tR = Math.min(10, Math.max(cR, Number(prog.tgtRel) || 0));
  const cRange = getExpertAffinityRange(cR);
  const tRange = getExpertAffinityRange(tR);
  const cA = Math.min(cRange.max, Math.max(cRange.min, Number(prog.curAff) || 0));
  const tA = Math.min(tRange.max, Math.max(Math.max(cA, tRange.min), Number(prog.tgtAff) || 0));

  const cost = calcExpertCost(exp, prog);
  const ownSpec = Number(specSigilsInv[exp.id]) || 0;
  const isMaxed = cR === 10 && cA === 100 && exp.skills.every((sk, i) => prog.skills[i] && prog.skills[i].cur === sk.maxLv);

  const curRelName = EXP_RELATIONSHIP_LEVELS[cR].name;
  const tgtRelName = EXP_RELATIONSHIP_LEVELS[tR].name;
  const curAffPct = getExpertAffinityStatPct(exp, cA, cR);
  const tgtAffPct = getExpertAffinityStatPct(exp, tA, tR);
  const curAffLbl = cA === 0 ? 'Locked' : `${curRelName} • Lv.${cA}`;
  const curAffVal = cA > 0 ? `+${curAffPct.toFixed(2)}%` : '0%';
  const hasAffTgt = (tR > cR) || (tA > cA);
  const tgtAffTxt = hasAffTgt
    ? ` → Tgt (${tgtRelName} • Lv.${tA}): <strong class="t-text">+${tgtAffPct.toFixed(2)}%</strong>`
    : '';

  const curTalLv = cA > 0 ? (cR + 1) : 0;
  const tgtTalLv = tA > 0 ? (tR + 1) : 0;
  const talMax = exp.talent.levels[10];
  const talCur = curTalLv > 0 ? exp.talent.levels[curTalLv - 1] : 'Locked';
  const talTgt = (tgtTalLv > curTalLv) ? exp.talent.levels[tgtTalLv - 1] : '';

  const container = document.getElementById('exp-gen-sections');
  container.innerHTML = `
    <div class="t-panel p-4 space-y-3">
      <div class="pb-2 border-b t-border flex items-center justify-between">
        <h3 class="text-xs sm:text-sm font-extrabold uppercase tracking-wide t-text">Generation ${exp.gen} Expert</h3>
        <span class="text-[11px] font-bold t-muted">Unlocks S${exp.minSeason} • Day ${exp.day}+</span>
      </div>

      <div class="t-sub p-3.5 space-y-3">
        <div class="flex items-start justify-between gap-2.5">
          <div class="flex items-start gap-3 min-w-0">
            ${renderExpertAvatar(exp)}
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-sm sm:text-base font-extrabold t-text leading-tight">${escapeHtml(exp.name)}</span>
                <span class="px-1.5 py-0.5 text-[9px] font-extrabold uppercase badge-mythic">${escapeHtml(exp.role)}</span>
                <span class="text-[10px] font-bold t-muted">Day ${exp.day}+</span>
              </div>
              <div class="text-[10px] font-semibold t-muted mt-1 leading-snug">
                <div>${escapeHtml(exp.affinityStat)} • Max (Intimate • Lv.100): <strong class="t-text">+${exp.affinityMaxPct.toFixed(2)}%</strong></div>
                <div>Cur (${escapeHtml(curAffLbl)}): <strong class="t-text">${curAffVal}</strong>${tgtAffTxt}</div>
              </div>
            </div>
          </div>
          <button type="button" data-exp-max="${exp.id}" title="Set Intimate Lv. 100 & all 4 skills to Max" class="px-2 py-1 text-[9px] font-extrabold uppercase shrink-0 ${isMaxed ? 't-btn-primary' : 't-btn'}">${isMaxed ? 'Maxed' : 'Max'}</button>
        </div>

        <!-- Relationship Status & Affinity Level (Gated Ranges) -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-2">
          <div>
            <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Cur Relationship Status</label>
            <select data-exp-id="${exp.id}" data-exp-field="curRel" class="w-full px-1.5 py-1 text-xs font-bold t-select">${relOpts(cR, 0)}</select>
          </div>
          <div>
            <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Cur Affinity Level</label>
            <select data-exp-id="${exp.id}" data-exp-field="curAff" class="w-full px-1.5 py-1 text-xs font-bold t-select">${affOptsRange(cA, cRange.min, cRange.max)}</select>
          </div>
          <div>
            <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Tgt Relationship Status</label>
            <select data-exp-id="${exp.id}" data-exp-field="tgtRel" class="w-full px-1.5 py-1 text-xs font-bold t-select">${relOpts(tR, cR)}</select>
          </div>
          <div>
            <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Tgt Affinity Level</label>
            <select data-exp-id="${exp.id}" data-exp-field="tgtAff" class="w-full px-1.5 py-1 text-xs font-bold t-select">${affOptsRange(tA, Math.max(cA, tRange.min), tRange.max)}</select>
          </div>
        </div>

        <!-- Passive Talent (Auto-scales Lv. 1–11 with Relationship Status) -->
        <div class="t-panel p-2.5 flex items-start gap-2.5" style="border-left:3px solid #d97706">
          ${renderExpertSkillIcon(`${exp.id}:talent`, exp.talent.name, 38)}
          <div class="min-w-0 flex-1 space-y-1">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-1.5 min-w-0">
                <span class="px-1.5 py-0.5 text-[8px] font-extrabold uppercase badge-mythic shrink-0">Talent</span>
                <span class="text-[11px] font-extrabold t-text truncate">${escapeHtml(exp.talent.name)}</span>
              </div>
              <span class="text-[9px] font-bold t-muted shrink-0">${curTalLv > 0 ? `Lv.${curTalLv}/11` : 'Locked'} • Auto (Rel.)</span>
            </div>
            <div class="text-[9px] t-muted leading-snug space-y-0.5">
              <div>Max (Lv.11): <strong class="t-text">${escapeHtml(talMax)}</strong></div>
              <div>Cur (${curTalLv === 0 ? 'Locked' : `Lv.${curTalLv}`}): <strong class="t-text">${escapeHtml(talCur)}</strong>${talTgt ? ` → Tgt (Lv.${tgtTalLv}): <strong class="t-text">${escapeHtml(talTgt)}</strong>` : ''}</div>
            </div>
          </div>
        </div>

        <!-- 4 Individual Upgradeable Skills (4-Across Row, Stacked Cur / Tgt) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          ${exp.skills.map((sk, sIdx) => {
            const sc = cost.skillCosts[sIdx];
            const isSkMax = sc.cur === sk.maxLv;
            const maxBuff = sk.levels[sk.maxLv - 1];
            const curBuff = sc.cur > 0 ? sk.levels[sc.cur - 1] : 'Locked';
            const tgtBuff = (sc.tgt > sc.cur && sc.tgt < sk.maxLv) ? sk.levels[sc.tgt - 1] : '';
            return `
              <div class="t-panel p-2.5 flex flex-col justify-between gap-2">
                <div class="space-y-1.5">
                  <div class="flex items-center justify-between gap-1.5">
                    <div class="flex items-center gap-1.5 min-w-0">
                      ${renderExpertSkillIcon(`${exp.id}:skill:${sIdx}`, sk.name, 28)}
                      <span class="text-[11px] font-extrabold t-text leading-tight truncate">${sIdx + 1}. ${escapeHtml(sk.name)}</span>
                    </div>
                    <button type="button" data-exp-skill-max="${exp.id}" data-exp-skill-idx="${sIdx}" aria-pressed="${isSkMax}" title="${isSkMax ? 'Unmax skill (reset to Locked)' : `Set skill to Max (Lv. ${sk.maxLv})`}" class="px-1.5 py-0.5 text-[9px] font-extrabold uppercase shrink-0 ${isSkMax ? 't-btn-primary' : 't-btn'}">${isSkMax ? 'Maxed' : 'Max'}</button>
                  </div>
                  <div class="text-[9px] t-muted leading-snug space-y-0.5">
                    <div>Max (Lv.${sk.maxLv}): <strong class="t-text">${escapeHtml(maxBuff)}</strong></div>
                    <div>Cur (${sc.cur === 0 ? 'Locked' : `Lv.${sc.cur}`}): <strong class="t-text">${escapeHtml(curBuff)}</strong>${tgtBuff ? ` → Tgt (Lv.${sc.tgt}): <strong class="t-text">${escapeHtml(tgtBuff)}</strong>` : ''}</div>
                  </div>
                </div>
                <div class="space-y-1.5">
                  <div>
                    <label class="block text-[8px] font-bold uppercase t-muted mb-0.5">Current</label>
                    <select data-exp-id="${exp.id}" data-exp-skill-idx="${sIdx}" data-exp-skill-field="cur" class="w-full px-1.5 py-1 text-[11px] font-bold t-select">${skOpts(sc.cur, sk.maxLv)}</select>
                  </div>
                  <div>
                    <label class="block text-[8px] font-bold uppercase t-muted mb-0.5">Target</label>
                    <select data-exp-id="${exp.id}" data-exp-skill-idx="${sIdx}" data-exp-skill-field="tgt" class="w-full px-1.5 py-1 text-[11px] font-bold t-select">${skOpts(sc.tgt, sk.maxLv)}</select>
                  </div>
                  <div class="text-[9px] font-semibold t-muted flex items-center justify-between gap-1 pt-1 border-t t-border">
                    <span>Books: <strong class="t-text">${fmtNum(sc.books)}</strong></span>
                    <span>Time: <strong class="t-text">${fmtDuration(sc.sec)}</strong></span>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Expert Totals Footer -->
        <div class="text-[10px] font-semibold t-muted pt-1.5 border-t t-border flex flex-wrap gap-x-3 gap-y-0.5">
          <span>${escapeHtml(exp.name)} Plan — Aff: <strong class="t-text">${fmtCompact(cost.affinity)}</strong></span>
          <span>Sigils: <strong class="t-text">${fmtNum(cost.sigils)}</strong>${ownSpec ? ` (Own ${fmtNum(ownSpec)})` : ''}</span>
          <span>Books: <strong class="t-text">${fmtNum(cost.books)}</strong></span>
          <span>Time: <strong class="t-text">${fmtDuration(cost.baseSec)}</strong></span>
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll('select[data-exp-field]').forEach(sel => {
    sel.addEventListener('change', e => {
      const { expId, expField } = sel.dataset;
      const val = Number(e.target.value) || 0;
      const p = state.experts.items[expId];
      p[expField] = val;

      // Synchronize curRel, curAff, tgtRel, tgtAff within valid Relationship Status ranges
      p.curRel = Math.min(10, Math.max(0, Number(p.curRel) || 0));
      const cRng = getExpertAffinityRange(p.curRel);
      p.curAff = Math.min(cRng.max, Math.max(cRng.min, Number(p.curAff) || 0));

      p.tgtRel = Math.min(10, Math.max(p.curRel, Number(p.tgtRel) || 0));
      const tRng = getExpertAffinityRange(p.tgtRel);
      p.tgtAff = Math.min(tRng.max, Math.max(Math.max(p.curAff, tRng.min), Number(p.tgtAff) || 0));

      saveState();
      renderExpertsTab();
    });
  });

  container.querySelectorAll('select[data-exp-skill-idx]').forEach(sel => {
    sel.addEventListener('change', e => {
      const { expId, expSkillIdx, expSkillField } = sel.dataset;
      const idx = Number(expSkillIdx);
      const val = Number(e.target.value) || 0;
      const p = state.experts.items[expId];
      if (!Array.isArray(p.skills)) p.skills = EXPERTS.find(x => x.id === expId).skills.map(() => ({ cur: 0, tgt: 0 }));
      p.skills[idx][expSkillField] = val;
      if (expSkillField === 'cur' && p.skills[idx].tgt < val) p.skills[idx].tgt = val;
      saveState();
      renderExpertsTab();
    });
  });

  container.querySelectorAll('button[data-exp-max]').forEach(btn => {
    btn.addEventListener('click', () => {
      const expId = btn.dataset.expMax;
      const ex = EXPERTS.find(x => x.id === expId);
      if (!ex) return;
      state.experts.items[expId] = {
        curRel: 10,
        tgtRel: 10,
        curAff: 100,
        tgtAff: 100,
        skills: ex.skills.map(sk => ({ cur: sk.maxLv, tgt: sk.maxLv }))
      };
      saveState();
      renderExpertsTab();
    });
  });

  container.querySelectorAll('button[data-exp-skill-max]').forEach(btn => {
    btn.addEventListener('click', () => {
      const expId = btn.dataset.expSkillMax;
      const idx = Number(btn.dataset.expSkillIdx);
      const ex = EXPERTS.find(x => x.id === expId);
      if (!ex || !ex.skills[idx]) return;
      const p = state.experts.items[expId];
      if (!Array.isArray(p.skills)) p.skills = ex.skills.map(() => ({ cur: 0, tgt: 0 }));
      const maxLv = ex.skills[idx].maxLv;
      const isAlreadyMax = p.skills[idx] && p.skills[idx].cur === maxLv;
      p.skills[idx] = isAlreadyMax ? { cur: 0, tgt: 0 } : { cur: maxLv, tgt: maxLv };
      saveState();
      renderExpertsTab();
    });
  });
}

/* =========================================================================
   14. TAB 9: WAR ACADEMY TECH CALCULATOR (S4+ T11, S10+ T12)
   ========================================================================= */
const WA_STEEL_PER_SHARD = 5000;
const WA_STEEL_DAILY_LIMIT = 100; // 100 exchanges/day = 100 shards (500K Steel)
const WA_FC_PER_EXCHANGE = 10;
const WA_SHARDS_PER_FC_EXCHANGE = 13;
const WA_FC_DAILY_LIMIT = 500; // 500 exchanges/day = 6,500 shards (5,000 FC)
let lastWaNetShards = 0;

function updateWaConverterUI(syncInputs = false) {
  const conv = state.warAcademy.converter || {
    steelAmt: 0, fcAmt: 0, syncNeeded: true, desiredShards: 0, steelPerDay: 100, fcBudget: 0
  };
  state.warAcademy.converter = conv;

  const isOpen = state.warAcademy.converterOpen === true;
  const bodyEl = document.getElementById('wa-conv-body');
  const toggleBtn = document.getElementById('wa-conv-toggle');
  const toggleLbl = document.getElementById('wa-conv-toggle-label');
  const chevronEl = document.getElementById('wa-conv-chevron');
  if (bodyEl) bodyEl.classList.toggle('hidden', !isOpen);
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(isOpen));
  if (toggleLbl) toggleLbl.textContent = isOpen ? 'Collapse' : 'Expand';
  if (chevronEl) chevronEl.style.transform = isOpen ? 'rotate(90deg)' : 'rotate(0deg)';

  if (syncInputs) {
    const steelEl = document.getElementById('wa-conv-steel-in');
    const fcEl = document.getElementById('wa-conv-fc-in');
    const syncEl = document.getElementById('wa-acc-sync');
    const steelDayEl = document.getElementById('wa-acc-steel-day');
    const fcBudEl = document.getElementById('wa-acc-fc-budget');
    if (steelEl) steelEl.value = String(conv.steelAmt || 0);
    if (fcEl) fcEl.value = String(conv.fcAmt || 0);
    if (syncEl) syncEl.checked = !!conv.syncNeeded;
    if (steelDayEl) steelDayEl.value = String(conv.steelPerDay);
    if (fcBudEl) fcBudEl.value = String(conv.fcBudget || 0);
  }

  // Sync Target label & input
  const targetEl = document.getElementById('wa-acc-target');
  const syncLbl = document.getElementById('wa-acc-sync-label');
  const goalShards = conv.syncNeeded ? lastWaNetShards : Math.max(0, Number(conv.desiredShards) || 0);
  if (syncLbl) syncLbl.textContent = `Use Needed Upgrade Shards (${fmtNum(lastWaNetShards)})`;
  if (targetEl) {
    if (conv.syncNeeded || syncInputs) targetEl.value = String(goalShards);
    targetEl.disabled = !!conv.syncNeeded;
    targetEl.classList.toggle('opacity-60', !!conv.syncNeeded);
  }

  // Render FC Upgrade Material icons in War Academy Converter & Accumulation Planner
  const waHeaderEl = document.getElementById('wa-conv-header-title');
  if (waHeaderEl) {
    waHeaderEl.innerHTML = `${renderFcMaterialIcon('fcShards', 'FC Shards', 18)}<span>FC Shard Conversions &amp; Accumulation Planner</span>`;
  }
  const setWaTitle = (elId, fromKey, fromLbl, toKey, toLbl) => {
    const el = document.getElementById(elId);
    if (!el) return;
    el.innerHTML = `${renderFcMaterialIcon(fromKey, fromLbl, 20)}<span>${fromLbl}</span><span class="t-muted">→</span>${renderFcMaterialIcon(toKey, toLbl, 20)}<span>${toLbl}</span>`;
  };
  setWaTitle('wa-conv-steel-title', 'steel', 'Steel', 'fcShards', 'FC Shards');
  setWaTitle('wa-conv-fc-title', 'fc', 'Fire Crystals', 'fcShards', 'FC Shards');

  const waAccTitleEl = document.getElementById('wa-acc-title');
  if (waAccTitleEl) waAccTitleEl.innerHTML = `${renderFcMaterialIcon('fcShards', 'FC Shards', 18)}<span>FC Shard Accumulation Time Calculator</span>`;
  const waAccTgtLbl = document.getElementById('wa-acc-target-lbl');
  if (waAccTgtLbl) waAccTgtLbl.innerHTML = `${renderFcMaterialIcon('fcShards', 'FC Shards', 14)}<span>Desired FC Shards</span>`;
  const waAccSteelLbl = document.getElementById('wa-acc-steel-lbl');
  if (waAccSteelLbl) waAccSteelLbl.innerHTML = `${renderFcMaterialIcon('steel', 'Steel', 14)}<span>Steel Exchanges / Day (0–100)</span>`;
  const waAccFcLbl = document.getElementById('wa-acc-fc-lbl');
  if (waAccFcLbl) waAccFcLbl.innerHTML = `${renderFcMaterialIcon('fc', 'Fire Crystals', 14)}<span>Total FC Willing to Use</span>`;

  const shardOutIcon = renderFcMaterialIcon('fcShards', 'FC Shards', 16);

  // 1A. Steel -> FC Shards conversion readout
  const steelAmt = Math.max(0, Number(conv.steelAmt) || 0);
  const steelEx = Math.floor(steelAmt / WA_STEEL_PER_SHARD);
  const steelRem = steelAmt % WA_STEEL_PER_SHARD;
  const steelDays = steelEx > 0 ? Math.ceil(steelEx / WA_STEEL_DAILY_LIMIT) : 0;
  const steelOut = document.getElementById('wa-conv-steel-out');
  if (steelOut) {
    steelOut.innerHTML = `
      <div class="flex items-center gap-1.5 flex-wrap">${shardOutIcon}<span>FC Shards Gained: <strong class="t-text">${fmtNum(steelEx)}</strong> <span class="text-[10px]">(${fmtNum(steelEx)} exchanges${steelRem ? `, ${fmtNum(steelRem)} leftover Steel` : ''})</span></span></div>
      <div>Exchange Time (100/day cap): <strong class="t-text">${steelDays} ${steelDays === 1 ? 'Day' : 'Days'}</strong>${steelEx > WA_STEEL_DAILY_LIMIT ? ` <span class="text-[10px]">(max 100 shards/day)</span>` : ''}</div>
    `;
  }

  // 1B. Fire Crystals -> FC Shards conversion readout
  const fcAmt = Math.max(0, Number(conv.fcAmt) || 0);
  const fcEx = Math.floor(fcAmt / WA_FC_PER_EXCHANGE);
  const fcShards = fcEx * WA_SHARDS_PER_FC_EXCHANGE;
  const fcRem = fcAmt % WA_FC_PER_EXCHANGE;
  const fcDays = fcEx > 0 ? Math.ceil(fcEx / WA_FC_DAILY_LIMIT) : 0;
  const fcOut = document.getElementById('wa-conv-fc-out');
  if (fcOut) {
    fcOut.innerHTML = `
      <div class="flex items-center gap-1.5 flex-wrap">${shardOutIcon}<span>FC Shards Gained: <strong class="t-text">${fmtNum(fcShards)}</strong> <span class="text-[10px]">(${fmtNum(fcEx)} exchanges${fcRem ? `, ${fmtNum(fcRem)} leftover FC` : ''})</span></span></div>
      <div>Exchange Time (500/day cap): <strong class="t-text">${fcDays} ${fcDays === 1 ? 'Day' : 'Days'}</strong>${fcEx > WA_FC_DAILY_LIMIT ? ` <span class="text-[10px]">(max 6,500 shards/day)</span>` : ''}</div>
    `;
  }

  // 2. Accumulation Days Calculator
  const steelPerDay = Math.min(WA_STEEL_DAILY_LIMIT, Math.max(0, Number(conv.steelPerDay) || 0));
  const fcBudget = Math.max(0, Number(conv.fcBudget) || 0);
  const maxFcEx = Math.floor(fcBudget / WA_FC_PER_EXCHANGE);
  const fcExUsed = goalShards > 0 ? Math.min(maxFcEx, Math.ceil(goalShards / WA_SHARDS_PER_FC_EXCHANGE)) : 0;
  const fcUsed = fcExUsed * WA_FC_PER_EXCHANGE;
  const shardsFromFc = fcExUsed * WA_SHARDS_PER_FC_EXCHANGE;
  const remFromSteel = Math.max(0, goalShards - shardsFromFc);
  const steelCostTotal = remFromSteel * WA_STEEL_PER_SHARD;

  const daysFc = fcExUsed > 0 ? Math.ceil(fcExUsed / WA_FC_DAILY_LIMIT) : 0;
  const daysSteel = remFromSteel === 0 ? 0 : (steelPerDay > 0 ? Math.ceil(remFromSteel / steelPerDay) : Infinity);
  const totalDays = Math.max(daysFc, daysSteel);

  const steelAloneDays = goalShards === 0 ? 0 : (steelPerDay > 0 ? Math.ceil(goalShards / steelPerDay) : Infinity);
  const daysSaved = (Number.isFinite(steelAloneDays) && Number.isFinite(totalDays))
    ? Math.max(0, steelAloneDays - totalDays)
    : 0;

  const daysMainTxt = !Number.isFinite(totalDays)
    ? 'Set Steel/day or FC'
    : `${fmtNum(totalDays)} ${totalDays === 1 ? 'Day' : 'Days'}`;
  const daysSubTxt = !Number.isFinite(steelAloneDays)
    ? (fcExUsed > 0 ? `FC exchange takes ${daysFc}d` : 'Enter Steel/day > 0 or FC budget')
    : (fcExUsed > 0
        ? `Steel alone: ${fmtNum(steelAloneDays)}d • Saves ${fmtNum(daysSaved)}d`
        : `At ${steelPerDay}/day (${fmtCompact(steelPerDay * WA_STEEL_PER_SHARD)} Steel/day)`);

  const extraShards = Math.max(0, (shardsFromFc + remFromSteel) - goalShards);

  const accRes = document.getElementById('wa-acc-results');
  if (accRes) {
    accRes.innerHTML = [
      renderKpiCard('Days to Accumulate', daysMainTxt, daysSubTxt),
      renderKpiCard(
        'From Steel',
        `${fmtNum(remFromSteel)} Shards`,
        `Total Steel: ${fmtCompact(steelCostTotal)}${Number.isFinite(daysSteel) ? ` (${fmtNum(daysSteel)}d)` : ''}`
      ),
      renderKpiCard(
        'From Fire Crystals',
        `${fmtNum(shardsFromFc)} Shards`,
        `Uses ${fmtNum(fcUsed)} FC (${fmtNum(fcExUsed)} ex • ${fmtNum(daysFc)}d)`
      ),
      renderKpiCard(
        'Steel-Only Baseline',
        Number.isFinite(steelAloneDays) ? `${fmtNum(steelAloneDays)} ${steelAloneDays === 1 ? 'Day' : 'Days'}` : '—',
        `Total Steel: ${fmtCompact(goalShards * WA_STEEL_PER_SHARD)}${extraShards ? ` • +${extraShards} FC extra` : ''}`
      )
    ].join('');
  }
}

function renderWarAcademyTab() {
  const t12Unlocked = state.seasonCap >= 10;
  if (!t12Unlocked && state.warAcademy.tier === 't12') {
    state.warAcademy.tier = 't11';
  }
  const tier = state.warAcademy.tier;
  const activeBranch = state.warAcademy.activeBranch;
  const scope = state.warAcademy.scope;
  const speedMult = 1 + (state.warAcademy.speedBonusPct || 0) / 100;

  const waSpeedEl = document.getElementById('wa-speed-input');
  if (waSpeedEl && document.activeElement !== waSpeedEl) waSpeedEl.value = String(state.warAcademy.speedBonusPct || 0);
  document.getElementById('wa-tier-toggle').classList.toggle('hidden', !t12Unlocked);
  document.getElementById('wa-tier-t11').className = `px-3 py-1.5 text-xs font-bold uppercase ${tier === 't11' ? 't-btn-primary' : 't-btn'}`;
  document.getElementById('wa-tier-t12').className = `px-3 py-1.5 text-xs font-bold uppercase ${tier === 't12' ? 't-btn-primary' : 't-btn'}`;
  document.getElementById('wa-max-branch').textContent = `Max ${activeBranch}`;
  document.getElementById('wa-target-unlock').textContent = tier === 't12' ? 'Target T12 Unlock' : 'Target T11 Unlock';

  document.getElementById('wa-title').textContent = t12Unlocked
    ? 'War Academy Tech (Helios T11 & Exalted T12)'
    : 'War Academy Tech (Helios T11)';
  document.getElementById('wa-subtitle').textContent = tier === 't12'
    ? 'Exalted T12 Flame Tech (Unlocks S10 / Day 680) across Infantry, Lancer & Marksman.'
    : 'Helios T11 Flame Tech (Unlocks S4 / Day 220) across Infantry, Lancer & Marksman.';

  for (const br of WA_BRANCHES) {
    document.getElementById(`wa-branch-${br.toLowerCase()}`).className =
      `px-3 py-1.5 text-xs font-bold uppercase ${activeBranch === br ? 't-btn-primary' : 't-btn'}`;
  }
  document.getElementById('wa-scope-active').className = `px-3 py-1.5 text-xs font-bold uppercase ${scope === 'active' ? 't-btn-primary' : 't-btn'}`;
  document.getElementById('wa-scope-all').className = `px-3 py-1.5 text-xs font-bold uppercase ${scope === 'all' ? 't-btn-primary' : 't-btn'}`;

  const tierNodes = WA_NODE_TEMPLATES.filter(n => n.tier === tier);
  const branchesToSum = scope === 'all' ? WA_BRANCHES : [activeBranch];

  let totShards = 0, totRfc = 0, totSteel = 0, totMeat = 0, totWood = 0, totCoal = 0, totIron = 0, totTimeSec = 0;
  for (const br of branchesToSum) {
    for (const node of tierNodes) {
      const st = state.warAcademy.branches[br][node.id];
      const c = Math.min(node.maxLv, st.cur || 0);
      const t = Math.min(node.maxLv, Math.max(c, st.tgt || 0));
      totShards += node.cum[t].shards - node.cum[c].shards;
      totRfc += node.cum[t].rfc - node.cum[c].rfc;
      totSteel += node.cum[t].steel - node.cum[c].steel;
      totMeat += node.cum[t].meat - node.cum[c].meat;
      totWood += node.cum[t].wood - node.cum[c].wood;
      totCoal += node.cum[t].coal - node.cum[c].coal;
      totIron += node.cum[t].iron - node.cum[c].iron;
      totTimeSec += node.cum[t].timeSec - node.cum[c].timeSec;
    }
  }

  const ownShards = state.inventory.warAcademy.fcShards || 0;
  const ownSteel = state.inventory.warAcademy.steel || 0;
  const ownRfc = state.inventory.fc.rfc || 0;
  const netShards = Math.max(0, totShards - ownShards);
  const netSteel = Math.max(0, totSteel - ownSteel);
  const netRfc = Math.max(0, totRfc - ownRfc);
  const fcEquiv = Math.ceil((netShards / 13) * 10);

  const kpis = [
    renderKpiCard('Fire Crystal Shards', fmtNum(netShards), `Gross: ${fmtNum(totShards)} • Own: ${fmtNum(ownShards)} (~${fmtNum(fcEquiv)} FC)`),
    renderKpiCard('Steel Needed', fmtCompact(netSteel), `Gross: ${fmtCompact(totSteel)} • Own: ${fmtCompact(ownSteel)}`),
    tier === 't12'
      ? renderKpiCard('Refined Fire Crystals', fmtNum(netRfc), `Gross: ${fmtNum(totRfc)} • Own: ${fmtNum(ownRfc)}`)
      : renderKpiCard('FC Exchange Equiv.', fmtNum(fcEquiv), 'At 10 Fire Crystals → 13 FC Shards'),
    renderKpiCard('Effective Research Time', fmtDuration(totTimeSec / speedMult), `Base: ${fmtDuration(totTimeSec)} (+${state.warAcademy.speedBonusPct || 0}% speed)`)
  ];
  document.getElementById('wa-kpi-cards').innerHTML = kpis.join('');

  document.getElementById('wa-res-bar').innerHTML = `
    <span>Meat: <strong class="t-text">${fmtCompact(totMeat)}</strong></span>
    <span>Wood: <strong class="t-text">${fmtCompact(totWood)}</strong></span>
    <span>Coal: <strong class="t-text">${fmtCompact(totCoal)}</strong></span>
    <span>Iron: <strong class="t-text">${fmtCompact(totIron)}</strong></span>
  `;

  lastWaNetShards = netShards;
  updateWaConverterUI(true);

  const groups = new Map();
  for (const node of tierNodes) {
    if (!groups.has(node.group)) groups.set(node.group, []);
    groups.get(node.group).push(node);
  }

  const isT12 = tier === 't12';
  const container = document.getElementById('wa-node-sections');
  let html = '';
  for (const [grpName, nodes] of groups.entries()) {
    const gridCls = isT12
      ? (nodes.length >= 5
          ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5'
          : (nodes.length === 4
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5'
              : 'grid grid-cols-1 md:grid-cols-3 gap-2.5'))
      : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3';

    html += `<div class="t-panel p-4 space-y-3">
      <div class="pb-2 border-b t-border flex items-center justify-between">
        <h3 class="text-xs sm:text-sm font-extrabold uppercase tracking-wide t-text">${grpName}</h3>
        <span class="text-[11px] font-bold t-muted">${activeBranch} Branch</span>
      </div>
      <div class="${gridCls}">
        ${nodes.map(node => {
          const st = state.warAcademy.branches[activeBranch][node.id];
          const c = Math.min(node.maxLv, st.cur || 0);
          const t = Math.min(node.maxLv, Math.max(c, st.tgt || 0));
          const sh = node.cum[t].shards - node.cum[c].shards;
          const rfc = node.cum[t].rfc - node.cum[c].rfc;
          const stl = node.cum[t].steel - node.cum[c].steel;
          const sec = (node.cum[t].timeSec - node.cum[c].timeSec) / speedMult;
          const lvOpts = cur => Array.from({ length: node.maxLv + 1 }, (_, v) => `<option value="${v}" ${cur === v ? 'selected' : ''}>Lv. ${v}</option>`).join('');

          if (isT12) {
            return `
              <div class="t-sub p-2.5 flex flex-col justify-between gap-2">
                <div class="space-y-1.5">
                  <div class="flex items-center justify-between gap-1">
                    <span class="px-1.5 py-0.5 text-[9px] font-extrabold uppercase t-panel t-muted">WA ${node.reqWa}</span>
                    <button type="button" data-wa-max-node="${node.id}" title="Set Current & Target to Lv. ${node.maxLv}" class="px-2 py-0.5 text-[9px] font-extrabold uppercase ${c === node.maxLv ? 't-btn-primary' : 't-btn'}">${c === node.maxLv ? 'Maxed' : 'Max'}</button>
                  </div>
                  <div class="flex items-center gap-2 min-w-0">
                    ${renderWaNodeIcon(activeBranch, node)}
                    <div class="min-w-0">
                      <div class="text-xs font-extrabold t-text leading-tight">${escapeHtml(node.names[activeBranch])}</div>
                      <div class="text-[10px] t-muted leading-snug mt-0.5">${escapeHtml(node.bonus)}</div>
                    </div>
                  </div>
                </div>
                <div class="space-y-1.5">
                  <div>
                    <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Cur (0–${node.maxLv})</label>
                    <select data-wa-node="${node.id}" data-wa-field="cur" class="w-full px-1.5 py-1 text-xs font-bold t-select">${lvOpts(c)}</select>
                  </div>
                  <div>
                    <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Tgt (0–${node.maxLv})</label>
                    <select data-wa-node="${node.id}" data-wa-field="tgt" class="w-full px-1.5 py-1 text-xs font-bold t-select">${lvOpts(t)}</select>
                  </div>
                  <div class="text-[10px] font-semibold t-muted pt-1.5 border-t t-border flex flex-wrap gap-x-2 gap-y-0.5">
                    <span>Shards: <strong class="t-text">${fmtNum(sh)}</strong></span>
                    <span>RFC: <strong class="t-text">${fmtNum(rfc)}</strong></span>
                    <span>Steel: <strong class="t-text">${fmtCompact(stl)}</strong></span>
                    ${sec > 0 ? `<span>Time: <strong class="t-text">${fmtDuration(sec)}</strong></span>` : ''}
                  </div>
                </div>
              </div>
            `;
          }

          return `
            <div class="t-sub p-3 space-y-2">
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-center gap-2.5 min-w-0">
                  ${renderWaNodeIcon(activeBranch, node)}
                  <div class="min-w-0">
                    <div class="text-xs font-extrabold t-text truncate">${escapeHtml(node.names[activeBranch])}</div>
                    <div class="text-[10px] t-muted leading-snug">${escapeHtml(node.bonus)}</div>
                  </div>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  <span class="px-1.5 py-0.5 text-[9px] font-extrabold uppercase t-panel t-muted">WA ${node.reqWa}</span>
                  <button type="button" data-wa-max-node="${node.id}" title="Set Current & Target to Lv. ${node.maxLv}" class="px-2 py-0.5 text-[9px] font-extrabold uppercase ${c === node.maxLv ? 't-btn-primary' : 't-btn'}">${c === node.maxLv ? 'Maxed' : 'Max'}</button>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-1.5">
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Cur (0–${node.maxLv})</label>
                  <select data-wa-node="${node.id}" data-wa-field="cur" class="w-full px-1.5 py-1 text-xs font-bold t-select">${lvOpts(c)}</select>
                </div>
                <div>
                  <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Tgt (0–${node.maxLv})</label>
                  <select data-wa-node="${node.id}" data-wa-field="tgt" class="w-full px-1.5 py-1 text-xs font-bold t-select">${lvOpts(t)}</select>
                </div>
              </div>
              <div class="text-[10px] font-semibold t-muted pt-1 border-t t-border flex flex-wrap gap-x-2.5 gap-y-0.5">
                <span>Shards: <strong class="t-text">${fmtNum(sh)}</strong></span>
                <span>Steel: <strong class="t-text">${fmtCompact(stl)}</strong></span>
                ${sec > 0 ? `<span>Time: <strong class="t-text">${fmtDuration(sec)}</strong></span>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>`;
  }
  container.innerHTML = html;

  container.querySelectorAll('select[data-wa-node]').forEach(sel => {
    sel.addEventListener('change', e => {
      const { waNode, waField } = sel.dataset;
      const val = Number(e.target.value) || 0;
      const st = state.warAcademy.branches[activeBranch][waNode];
      st[waField] = val;
      if (waField === 'cur' && st.tgt < val) st.tgt = val;
      saveState();
      renderWarAcademyTab();
    });
  });

  container.querySelectorAll('button[data-wa-max-node]').forEach(btn => {
    btn.addEventListener('click', () => {
      const nodeId = btn.dataset.waMaxNode;
      const node = WA_NODE_TEMPLATES.find(n => n.id === nodeId);
      if (!node) return;
      state.warAcademy.branches[activeBranch][nodeId] = { cur: node.maxLv, tgt: node.maxLv };
      saveState();
      renderWarAcademyTab();
    });
  });
}

/* =========================================================================
   15. TAB 10: BACKPACK (PLAYER INVENTORY WITH IN-GAME SUB-TABS)
   ========================================================================= */
const INV_SUBTABS = Object.freeze(['resources', 'speedup', 'bonus', 'gear', 'other']);

function formatOwnedWithBonusHtml(directVal, bonusVal, openLabel, useCompact = false) {
  const fmt = useCompact ? fmtCompact : fmtNum;
  const d = Math.max(0, Number(directVal) || 0);
  const b = Math.max(0, Number(bonusVal) || 0);
  const total = d + b;
  if (b > 0) {
    return `
      <div>Owned: <strong class="t-text">${fmt(d)}</strong></div>
      <div>${openLabel} (+${fmt(b)}): <strong class="t-text">${fmt(total)}</strong></div>
    `;
  }
  return `
    <div>Owned: <strong class="t-text">${fmt(d)}</strong></div>
    <div class="opacity-75">${openLabel}: ${fmt(total)}</div>
  `;
}

function getWarChantYieldText(y) {
  if (y.qty <= 0) return 'Yield: 0';
  const labels = {
    charmGuides: `+${fmtNum(y.charmGuides)} Charm Guides`,
    charmDesigns: `+${fmtNum(y.charmDesigns)} Charm Designs`,
    designPlans: `+${fmtNum(y.designPlans)} Design Plans`,
    stones: `+${fmtNum(y.stones)} Essence Stones`,
    gearXp: `+${fmtCompact(y.gearXp)} Hero Gear XP`,
    mythicShards: `+${fmtNum(y.mythicShards)} Mythic General Shards`
  };
  return `Yield: ${labels[y.choice] || '0'}`;
}

function getPetAdvYieldText(y) {
  if (y.qty <= 0) return 'Yield: 0';
  const labels = {
    manuals: `+${fmtNum(y.manuals)} Taming Manuals`,
    potions: `+${fmtNum(y.potions)} Energizing Potions`,
    serums: `+${fmtNum(y.serums)} Strengthening Serums`
  };
  return `Yield: ${labels[y.choice] || '0'}`;
}

function updateBackpackTotalsUI() {
  const inv = state.inventory;
  const wc = getWarChantYield(inv);
  const pa = getPetAdvChestYield(inv);
  const cgOwn = getEffectiveChiefGearOwned(inv);
  const setHtml = (id, htmlStr) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = htmlStr;
  };
  const setText = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };

  // 1. Hero XP (Pool + Bottles)
  const heroXpDirect = Number(inv.xp) || 0;
  const heroXpTotal = getTotalOwnedHeroXp(inv);
  const heroXpBottles = heroXpTotal - heroXpDirect;
  setText('inv-xp-total-badge', `Total: ${fmtCompact(heroXpTotal)}`);
  setHtml('inv-xp-breakdown', formatOwnedWithBonusHtml(heroXpDirect, heroXpBottles, 'With XP bottles', true));

  // 2. General Mythic Shards (Direct + War Chant Chest)
  setHtml('inv-mythic-shards-breakdown', formatOwnedWithBonusHtml(inv.genShards.Mythic || 0, wc.mythicShards, 'If chests opened'));

  // 3. Custom Choice Chests yield badges
  setText('inv-wc-yield-badge', getWarChantYieldText(wc));
  setText('inv-pa-yield-badge', getPetAdvYieldText(pa));

  // 4. Spare Gear (Gear tab) & Hero Gear Enhancement XP / Stones (Other tab)
  const g = inv.gear || {};
  const compXp = (Number(g.comp10) || 0) * 10 + (Number(g.comp100) || 0) * 100;
  const fodderXp = getSpareGearFodderXp(inv);
  const directGearXp = Number(g.xp) || 0;
  const totalGearXp = getTotalOwnedGearXp(inv);
  const extraGearXp = totalGearXp - directGearXp;

  setText('inv-gear-fodder-badge', `Fodder XP: ${fmtCompact(fodderXp)}`);
  setText('inv-spare-grey-xp', `= ${fmtNum((Number(g.grey) || 0) * 10)} XP`);
  setText('inv-spare-green-xp', `= ${fmtNum((Number(g.green) || 0) * 30)} XP`);
  setText('inv-spare-blue-xp', `= ${fmtNum((Number(g.blue) || 0) * 60)} XP`);
  setText('inv-spare-purple-xp', `= ${fmtNum((Number(g.purple) || 0) * 150)} XP`);
  setHtml('inv-gear-cross-summary', `
    <span>Spare Gear Fodder XP: <strong class="t-text">${fmtCompact(fodderXp)}</strong></span>
    <span>Combined Hero Gear XP (incl. Direct XP, Components &amp; Chests): <strong class="t-text">${fmtCompact(totalGearXp)}</strong></span>
  `);

  setText('inv-gear-xp-total-badge', `Total: ${fmtCompact(totalGearXp)}`);
  const gearSources = [];
  if (compXp > 0) gearSources.push(`Comp. +${fmtCompact(compXp)}`);
  if (fodderXp > 0) gearSources.push(`Spare Gear +${fmtCompact(fodderXp)}`);
  if (wc.gearXp > 0) gearSources.push(`Chests +${fmtCompact(wc.gearXp)}`);
  setHtml('inv-gear-xp-breakdown', extraGearXp > 0
    ? `<div>Direct XP: <strong class="t-text">${fmtCompact(directGearXp)}</strong></div>
       <div>With ${gearSources.join(', ')}: <strong class="t-text">${fmtCompact(totalGearXp)}</strong></div>`
    : `<div>Direct XP: <strong class="t-text">${fmtCompact(directGearXp)}</strong></div>
       <div class="opacity-75">With Components, Spare Gear &amp; Chests: ${fmtCompact(totalGearXp)}</div>`
  );
  setHtml('inv-gear-stones-breakdown', formatOwnedWithBonusHtml(g.stones || 0, wc.stones, 'If chests opened'));

  // 5. Chief Gear Materials (Direct + Chief Gear Materials Chests + War Chant Plans)
  const cgDirect = inv.chiefGear || {};
  const cgChestCount = cgOwn.matChests;
  setHtml('inv-cg-alloy-breakdown', formatOwnedWithBonusHtml(cgDirect.alloy || 0, cgChestCount * 400, 'If chests opened', true));
  setHtml('inv-cg-solution-breakdown', formatOwnedWithBonusHtml(cgDirect.solution || 0, cgChestCount * 4, 'If chests opened'));
  setHtml('inv-cg-plans-breakdown', formatOwnedWithBonusHtml(cgDirect.plans || 0, cgChestCount * 1 + wc.designPlans, 'If chests opened'));
  setText('inv-cg-chest-yield', `Yield: +${fmtCompact(cgChestCount * 400)} Alloy • +${fmtNum(cgChestCount * 4)} Solution • +${fmtNum(cgChestCount)} Plans`);

  // 6. Chief Charm Materials (Direct + War Chant Chest)
  const ccDirect = inv.chiefCharms || {};
  setHtml('inv-cc-guides-breakdown', formatOwnedWithBonusHtml(ccDirect.guides || 0, wc.charmGuides, 'If chests opened'));
  setHtml('inv-cc-designs-breakdown', formatOwnedWithBonusHtml(ccDirect.designs || 0, wc.charmDesigns, 'If chests opened'));

  // 7. Pet Materials (Manuals/Potions/Serums + Pet Adv. Custom Chest)
  const petDirect = inv.pets || {};
  setHtml('inv-pet-manuals-breakdown', formatOwnedWithBonusHtml(petDirect.manuals || 0, pa.manuals, 'If chests opened'));
  setHtml('inv-pet-potions-breakdown', formatOwnedWithBonusHtml(petDirect.potions || 0, pa.potions, 'If chests opened'));
  setHtml('inv-pet-serums-breakdown', formatOwnedWithBonusHtml(petDirect.serums || 0, pa.serums, 'If chests opened'));

  // 8. Dawn Academy Expert Affinity Gifts
  const expDirect = inv.experts || {};
  setText('inv-exp-compass-yield', `= ${fmtCompact((Number(expDirect.compass) || 0) * 10)} Aff`);
  setText('inv-exp-heart-yield', `= ${fmtCompact((Number(expDirect.heart) || 0) * 100)} Aff`);
  setText('inv-exp-sail-yield', `= ${fmtCompact((Number(expDirect.sail) || 0) * 1000)} Aff`);
  setText('inv-exp-aff-badge', `Total Gift Aff: ${fmtCompact(getTotalOwnedExpertAffinity(inv))}`);

  // 9. Generation Widget Chests Total
  let gwSum = 0;
  for (let s = 1; s <= state.seasonCap; s++) gwSum += (inv.genWidgets && inv.genWidgets['S' + s]) || 0;
  setText('inv-gen-widget-total', `Total: ${fmtNum(gwSum)}`);
}

function applyInventorySubTab() {
  const active = INV_SUBTABS.includes(state.ui.invSubTab) ? state.ui.invSubTab : 'resources';
  state.ui.invSubTab = active;

  document.querySelectorAll('#inv-subtab-bar [data-inv-subtab]').forEach(btn => {
    const isAct = btn.dataset.invSubtab === active;
    btn.setAttribute('aria-selected', String(isAct));
    btn.className = `px-2.5 py-2 text-xs font-extrabold uppercase tracking-wide ${btn.dataset.invSubtab === 'other' ? 'col-span-2 sm:col-span-1 ' : ''}${isAct ? 't-btn-primary' : 't-btn'}`;
  });

  for (const tabKey of INV_SUBTABS) {
    const pane = document.getElementById(`inv-pane-${tabKey}`);
    if (pane) pane.classList.toggle('hidden', tabKey !== active);
  }
}

function renderInventoryTab() {
  const inv = state.inventory;
  const redHeroGearUnlocked = state.seasonCap >= 2;
  const redChiefGearUnlocked = state.seasonCap >= 3;
  const petsUnlocked = state.seasonCap >= 2;
  const fcUnlocked = state.seasonCap >= 2;
  const rfcUnlocked = state.seasonCap >= 5;
  const expertsUnlocked = state.seasonCap >= 3;
  const waUnlocked = state.seasonCap >= 4;

  applyInventorySubTab();

  // Helper for optional general icons on static Backpack section headers
  const setHeaderWithIcon = (elId, itemKey, titleText, showIcon = true) => {
    const el = document.getElementById(elId);
    if (!el) return;
    const icon = showIcon ? renderItemIcon(itemKey, titleText, 22) : '';
    el.innerHTML = `${icon}<span>${titleText}</span>`;
  };

  // ---- SUB-TAB 1: RESOURCES (FC, RFC, Fire Crystal Shards, Hero XP) ----
  document.getElementById('inv-res-core-grid').innerHTML = `
    <!-- Fire Crystals, Refined Fire Crystals & Fire Crystal Shards -->
    <div class="t-panel p-4 space-y-2.5">
      <div class="pb-2 border-b t-border">
        <span class="text-xs font-extrabold uppercase t-text">Fire Crystals &amp; FC Shards</span>
        <p class="text-[10px] t-muted">Subtracted automatically from Fire Crystal Buildings &amp; War Academy Tech.</p>
      </div>
      ${fcUnlocked ? `
        <div class="space-y-2">
          <div>
            <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted mb-0.5">${renderItemIcon('fc', 'Fire Crystals', 20)}<span>Fire Crystals (FC)</span></label>
            <input data-inv-path="fc.fc" type="number" min="0" value="${inv.fc.fc || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
          </div>
          ${waUnlocked ? `
            <div>
              <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted mb-0.5">${renderItemIcon('fcShards', 'Fire Crystal Shards', 20)}<span>Fire Crystal Shards (War Academy)</span></label>
              <input data-inv-path="warAcademy.fcShards" type="number" min="0" value="${inv.warAcademy.fcShards || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
            </div>
          ` : `<div class="t-sub p-2 text-[10px] font-semibold t-muted">Fire Crystal Shards unlock in S4 (War Academy).</div>`}
          ${rfcUnlocked ? `
            <div>
              <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted mb-0.5">${renderItemIcon('rfc', 'Refined Fire Crystals', 20)}<span>Refined Fire Crystals (RFC)</span></label>
              <input data-inv-path="fc.rfc" type="number" min="0" value="${inv.fc.rfc || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
            </div>
          ` : `<div class="t-sub p-2 text-[10px] font-semibold t-muted">Refined Fire Crystals unlock in S5 (FC 6).</div>`}
        </div>
      ` : `<div class="t-sub p-3 text-[11px] font-semibold t-muted">Fire Crystals unlock in S2 (Day 60) • FC Shards unlock in S4.</div>`}
    </div>

    <!-- Universal Hero XP (General icon in section header only) -->
    <div class="t-panel p-4 space-y-2.5">
      <div class="flex items-center justify-between gap-2 pb-2 border-b t-border">
        <span class="flex items-center gap-2 text-xs font-extrabold uppercase t-text">${renderItemIcon('heroXp', 'Hero XP', 24)}<span>Hero XP</span></span>
        <span id="inv-xp-total-badge" class="text-[11px] font-extrabold t-text"></span>
      </div>
      <div>
        <label class="block text-[10px] font-bold uppercase t-muted mb-0.5">Usable XP Pool</label>
        <input data-inv-path="xp" type="number" min="0" value="${inv.xp || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
      </div>
      <div class="grid grid-cols-2 gap-1.5">
        <div>
          <label class="block text-[9px] font-extrabold uppercase mb-0.5" style="color:#15803d">1K Bottles</label>
          <input data-inv-path="xp1k" type="number" min="0" value="${inv.xp1k || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        </div>
        <div>
          <label class="block text-[9px] font-extrabold uppercase mb-0.5" style="color:#1d4ed8">5K Bottles</label>
          <input data-inv-path="xp5k" type="number" min="0" value="${inv.xp5k || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        </div>
        <div>
          <label class="block text-[9px] font-extrabold uppercase mb-0.5" style="color:#6d28d9">10K Bottles</label>
          <input data-inv-path="xp10k" type="number" min="0" value="${inv.xp10k || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        </div>
        <div>
          <label class="block text-[9px] font-extrabold uppercase mb-0.5" style="color:#b45309">50K Bottles</label>
          <input data-inv-path="xp50k" type="number" min="0" value="${inv.xp50k || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        </div>
      </div>
      <div id="inv-xp-breakdown" class="pt-1.5 border-t t-border text-[10px] font-semibold t-muted leading-snug space-y-0.5"></div>
    </div>
  `;

  // ---- SUB-TAB 4: GEAR (UNEQUIPPED SPARE HERO GEAR BY RARITY) ----
  const hasSpecificSpareGear = !!(getItemIconUrl('gearGrey') || getItemIconUrl('gearGreen') || getItemIconUrl('gearBlue') || getItemIconUrl('gearPurple') || getItemIconUrl('gearGold'));
  setHeaderWithIcon('inv-spare-gear-title', 'heroGear', 'Unequipped Hero Gear', !hasSpecificSpareGear);
  document.getElementById('inv-spare-gear-grid').innerHTML = `
    <div class="t-sub p-3 space-y-1.5" style="border-top:3px solid #64748b">
      <div class="flex items-center justify-between gap-1.5">
        <span class="flex items-center gap-1.5 text-xs font-extrabold uppercase t-text">${renderItemIcon('gearGrey', 'Grey Hero Gear', 20)}<span>Grey</span></span>
        <span class="text-[10px] font-bold t-muted">10 XP ea</span>
      </div>
      <div class="text-[10px] t-muted">Common Hero Gear</div>
      <input data-inv-path="gear.grey" type="number" min="0" value="${inv.gear.grey || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      <div id="inv-spare-grey-xp" class="text-[10px] font-bold t-muted"></div>
    </div>
    <div class="t-sub p-3 space-y-1.5" style="border-top:3px solid #15803d">
      <div class="flex items-center justify-between gap-1.5">
        <span class="flex items-center gap-1.5 text-xs font-extrabold uppercase" style="color:#15803d">${renderItemIcon('gearGreen', 'Green Hero Gear', 20)}<span>Green</span></span>
        <span class="text-[10px] font-bold t-muted">30 XP ea</span>
      </div>
      <div class="text-[10px] t-muted">Uncommon Hero Gear</div>
      <input data-inv-path="gear.green" type="number" min="0" value="${inv.gear.green || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      <div id="inv-spare-green-xp" class="text-[10px] font-bold t-muted"></div>
    </div>
    <div class="t-sub p-3 space-y-1.5" style="border-top:3px solid #1d4ed8">
      <div class="flex items-center justify-between gap-1.5">
        <span class="flex items-center gap-1.5 text-xs font-extrabold uppercase" style="color:#1d4ed8">${renderItemIcon('gearBlue', 'Blue Hero Gear', 20)}<span>Blue</span></span>
        <span class="text-[10px] font-bold t-muted">60 XP ea</span>
      </div>
      <div class="text-[10px] t-muted">Rare Hero Gear</div>
      <input data-inv-path="gear.blue" type="number" min="0" value="${inv.gear.blue || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      <div id="inv-spare-blue-xp" class="text-[10px] font-bold t-muted"></div>
    </div>
    <div class="t-sub p-3 space-y-1.5" style="border-top:3px solid #6d28d9">
      <div class="flex items-center justify-between gap-1.5">
        <span class="flex items-center gap-1.5 text-xs font-extrabold uppercase" style="color:#6d28d9">${renderItemIcon('gearPurple', 'Purple Hero Gear', 20)}<span>Purple</span></span>
        <span class="text-[10px] font-bold t-muted">150 XP ea</span>
      </div>
      <div class="text-[10px] t-muted">Epic Hero Gear</div>
      <input data-inv-path="gear.purple" type="number" min="0" value="${inv.gear.purple || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      <div id="inv-spare-purple-xp" class="text-[10px] font-bold t-muted"></div>
    </div>
    <div class="t-sub p-3 space-y-1.5" style="border-top:3px solid #b45309">
      <div class="flex items-center justify-between gap-1.5">
        <span class="flex items-center gap-1.5 text-xs font-extrabold uppercase" style="color:#b45309">${renderItemIcon('gearGold', 'Gold Hero Gear', 20)}<span>Gold</span></span>
        <span class="text-[10px] font-bold t-muted">M11+ / Red</span>
      </div>
      <div class="text-[10px] t-muted">Mythic Hero Gear</div>
      <input data-inv-path="gear.mythicGear" type="number" min="0" value="${inv.gear.mythicGear || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      <div class="text-[10px] font-semibold t-muted">Used for Mastery &amp; Red</div>
    </div>
  `;

  // ---- SUB-TAB 5: OTHER (General Shards, Manuals, Chests, Gear Mats, Chief, Pets, Experts, WA, Widgets) ----
  const hasSpecificShards = !!(getItemIconUrl('shardRare') || getItemIconUrl('shardEpic') || getItemIconUrl('shardMythic'));
  setHeaderWithIcon('inv-gen-shards-title', 'genShard', 'General Hero Shards', !hasSpecificShards);
  document.getElementById('inv-gen-shards-grid').innerHTML = `
    <div class="t-sub p-3 space-y-1">
      <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase" style="color:#1d4ed8">${renderItemIcon('shardRare', 'Rare General Shards', 20)}<span>Rare General Shards</span></label>
      <input data-inv-path="genShards.Rare" type="number" min="0" value="${inv.genShards.Rare || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
    </div>
    <div class="t-sub p-3 space-y-1">
      <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase" style="color:#6d28d9">${renderItemIcon('shardEpic', 'Epic General Shards', 20)}<span>Epic General Shards</span></label>
      <input data-inv-path="genShards.Epic" type="number" min="0" value="${inv.genShards.Epic || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
    </div>
    <div class="t-sub p-3 space-y-1.5">
      <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase" style="color:#b45309">${renderItemIcon('shardMythic', 'Mythic General Shards', 20)}<span>Mythic General Shards</span></label>
      <input data-inv-path="genShards.Mythic" type="number" min="0" value="${inv.genShards.Mythic || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      <div id="inv-mythic-shards-breakdown" class="text-[10px] font-semibold t-muted leading-snug space-y-0.5"></div>
    </div>
  `;

  const hasSpecificExpl = !!(getItemIconUrl('explRare') || getItemIconUrl('explEpic') || getItemIconUrl('explMythic'));
  const hasSpecificExpd = !!(getItemIconUrl('expdRare') || getItemIconUrl('expdEpic') || getItemIconUrl('expdMythic'));
  const hasAnyManualSubIcon = hasSpecificExpl || hasSpecificExpd || !!getItemIconUrl('explManual') || !!getItemIconUrl('expdManual');
  setHeaderWithIcon('inv-manuals-title', 'skillManual', 'Hero Skill Manuals', !hasAnyManualSubIcon);
  document.getElementById('inv-manuals-grid').innerHTML = `
    <div class="t-sub p-3.5 space-y-2.5">
      <div class="flex items-center gap-2">
        ${!hasSpecificExpl ? renderItemIcon('explManual', 'Exploration Manuals', 24) : ''}
        <div>
          <span class="text-xs font-extrabold uppercase t-text">Exploration Manuals</span>
          <p class="text-[10px] t-muted">Scoped by hero rarity.</p>
        </div>
      </div>
      <div class="grid grid-cols-3 gap-2">
        <div>
          <label class="flex items-center gap-1 text-[9px] font-extrabold uppercase mb-0.5" style="color:#1d4ed8">${renderItemIcon('explRare', 'Rare Exploration Manual', 16)}<span>Rare</span></label>
          <input data-inv-path="explBooks.Rare" type="number" min="0" value="${inv.explBooks.Rare || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        </div>
        <div>
          <label class="flex items-center gap-1 text-[9px] font-extrabold uppercase mb-0.5" style="color:#6d28d9">${renderItemIcon('explEpic', 'Epic Exploration Manual', 16)}<span>Epic</span></label>
          <input data-inv-path="explBooks.Epic" type="number" min="0" value="${inv.explBooks.Epic || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        </div>
        <div>
          <label class="flex items-center gap-1 text-[9px] font-extrabold uppercase mb-0.5" style="color:#b45309">${renderItemIcon('explMythic', 'Mythic Exploration Manual', 16)}<span>Mythic</span></label>
          <input data-inv-path="explBooks.Mythic" type="number" min="0" value="${inv.explBooks.Mythic || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        </div>
      </div>
    </div>

    <div class="t-sub p-3.5 space-y-2.5">
      <div class="flex items-center gap-2">
        ${!hasSpecificExpd ? renderItemIcon('expdManual', 'Expedition Manuals', 24) : ''}
        <div>
          <span class="text-xs font-extrabold uppercase t-text">Expedition Manuals</span>
          <p class="text-[10px] t-muted">Scoped by hero rarity.</p>
        </div>
      </div>
      <div class="grid grid-cols-3 gap-2">
        <div>
          <label class="flex items-center gap-1 text-[9px] font-extrabold uppercase mb-0.5" style="color:#1d4ed8">${renderItemIcon('expdRare', 'Rare Expedition Manual', 16)}<span>Rare</span></label>
          <input data-inv-path="expdBooks.Rare" type="number" min="0" value="${inv.expdBooks.Rare || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        </div>
        <div>
          <label class="flex items-center gap-1 text-[9px] font-extrabold uppercase mb-0.5" style="color:#6d28d9">${renderItemIcon('expdEpic', 'Epic Expedition Manual', 16)}<span>Epic</span></label>
          <input data-inv-path="expdBooks.Epic" type="number" min="0" value="${inv.expdBooks.Epic || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        </div>
        <div>
          <label class="flex items-center gap-1 text-[9px] font-extrabold uppercase mb-0.5" style="color:#b45309">${renderItemIcon('expdMythic', 'Mythic Expedition Manual', 16)}<span>Mythic</span></label>
          <input data-inv-path="expdBooks.Mythic" type="number" min="0" value="${inv.expdBooks.Mythic || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        </div>
      </div>
    </div>
  `;

  // Custom Choice Upgrade Chests
  const wc = getWarChantYield(inv);
  const pa = getPetAdvChestYield(inv);

  document.getElementById('inv-custom-chests-grid').innerHTML = `
    <div class="t-sub p-3.5 space-y-2.5">
      <div class="flex items-start justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          ${renderItemIcon('warChantChest', 'War Chant Custom Chest', 28)}
          <div class="min-w-0">
            <div class="text-xs font-extrabold uppercase t-text">War Chant Custom Chest</div>
            <div class="text-[10px] t-muted">Choose 1 reward per chest (excludes random/speedup picks).</div>
          </div>
        </div>
        <span id="inv-wc-yield-badge" class="text-[10px] font-extrabold t-text shrink-0"></span>
      </div>
      <div class="grid grid-cols-12 gap-2">
        <div class="col-span-4">
          <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Chests Owned</label>
          <input data-inv-path="chests.warChant" type="number" min="0" value="${wc.qty}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
        </div>
        <div class="col-span-8">
          <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Apply Choice To</label>
          <select id="inv-wc-choice" class="w-full px-2 py-1.5 text-xs font-bold t-select">
            <option value="charmGuides" ${wc.choice === 'charmGuides' ? 'selected' : ''}>4× Charm Guides (Chief Charms)</option>
            <option value="charmDesigns" ${wc.choice === 'charmDesigns' ? 'selected' : ''}>4× Charm Designs (Chief Charms)</option>
            <option value="designPlans" ${wc.choice === 'designPlans' ? 'selected' : ''}>6× Design Plans (Chief Gear)</option>
            <option value="stones" ${wc.choice === 'stones' ? 'selected' : ''}>3× Essence Stones (Hero Gear)</option>
            <option value="gearXp" ${wc.choice === 'gearXp' ? 'selected' : ''}>500 Enhancement XP (Hero Gear)</option>
            <option value="mythicShards" ${wc.choice === 'mythicShards' ? 'selected' : ''}>2× Mythic General Shards (Heroes)</option>
          </select>
        </div>
      </div>
    </div>
    ${petsUnlocked ? `
      <div class="t-sub p-3.5 space-y-2.5">
        <div class="flex items-start justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            ${renderItemIcon('petAdvChest', 'Pet Advancement Materials Custom Chest', 28)}
            <div class="min-w-0">
              <div class="text-xs font-extrabold uppercase t-text">Pet Advancement Materials Custom Chest</div>
              <div class="text-[10px] t-muted">Choose 1 pet advancement material per chest (Unlocks S2).</div>
            </div>
          </div>
          <span id="inv-pa-yield-badge" class="text-[10px] font-extrabold t-text shrink-0"></span>
        </div>
        <div class="grid grid-cols-12 gap-2">
          <div class="col-span-4">
            <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Chests Owned</label>
            <input data-inv-path="chests.petAdv" type="number" min="0" value="${pa.qty}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
          </div>
          <div class="col-span-8">
            <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Apply Choice To</label>
            <select id="inv-pa-choice" class="w-full px-2 py-1.5 text-xs font-bold t-select">
              <option value="manuals" ${pa.choice === 'manuals' ? 'selected' : ''}>7× Taming Manuals (Pets)</option>
              <option value="potions" ${pa.choice === 'potions' ? 'selected' : ''}>2× Energizing Potions (Pets)</option>
              <option value="serums" ${pa.choice === 'serums' ? 'selected' : ''}>1× Strengthening Serum (Pets)</option>
            </select>
          </div>
        </div>
      </div>
    ` : ''}
  `;

  const wcSelect = document.getElementById('inv-wc-choice');
  if (wcSelect) {
    wcSelect.addEventListener('change', e => {
      state.inventory.chests.warChantChoice = e.target.value;
      saveState();
      updateBackpackTotalsUI();
    });
  }
  const paSelect = document.getElementById('inv-pa-choice');
  if (paSelect) {
    paSelect.addEventListener('change', e => {
      state.inventory.chests.petAdvChoice = e.target.value;
      saveState();
      updateBackpackTotalsUI();
    });
  }

  // Hero Gear Upgrade Materials (General Enhancement XP icon in header; specific comp10/comp100 if present)
  document.getElementById('inv-gear-grid').innerHTML = `
    <div class="t-sub p-3 space-y-2 col-span-2">
      <div class="flex items-center justify-between gap-2">
        <span class="flex items-center gap-1.5 text-xs font-extrabold uppercase t-text">${renderItemIcon('gearXp', 'Enhancement XP', 22)}<span>Enhancement XP</span></span>
        <span id="inv-gear-xp-total-badge" class="text-[11px] font-extrabold t-text"></span>
      </div>
      <div class="grid grid-cols-3 gap-2">
        <div>
          <label class="block text-[9px] font-bold uppercase t-muted mb-0.5">Direct XP</label>
          <input data-inv-path="gear.xp" type="number" min="0" value="${inv.gear.xp || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        </div>
        <div>
          <label class="flex items-center gap-1 text-[9px] font-bold uppercase t-muted mb-0.5">${renderItemIcon('comp10', '10 XP Component', 15)}<span>10 XP Comp.</span></label>
          <input data-inv-path="gear.comp10" type="number" min="0" value="${inv.gear.comp10 || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        </div>
        <div>
          <label class="flex items-center gap-1 text-[9px] font-bold uppercase t-muted mb-0.5">${renderItemIcon('comp100', '100 XP Component', 15)}<span>100 XP Comp.</span></label>
          <input data-inv-path="gear.comp100" type="number" min="0" value="${inv.gear.comp100 || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        </div>
      </div>
      <div id="inv-gear-xp-breakdown" class="pt-1 border-t t-border text-[10px] font-semibold t-muted leading-snug space-y-0.5"></div>
    </div>
    <div class="t-sub p-3 space-y-1.5">
      <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('essenceStone', 'Essence Stones', 20)}<span>Essence Stones</span></label>
      <input data-inv-path="gear.stones" type="number" min="0" value="${inv.gear.stones || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      <div id="inv-gear-stones-breakdown" class="text-[10px] font-semibold t-muted leading-snug space-y-0.5"></div>
    </div>
    ${redHeroGearUnlocked ? `
      <div class="t-sub p-3 space-y-1">
        <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('mithril', 'Mithril', 20)}<span>Mithril</span></label>
        <input data-inv-path="gear.mithril" type="number" min="0" value="${inv.gear.mithril || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      </div>
    ` : `<div class="t-sub p-3 flex items-center text-[11px] font-semibold t-muted">Mithril unlocks in S2</div>`}
  `;

  // Chief Gear Materials
  const cgChests = inv.chiefGear.matChests || 0;
  document.getElementById('inv-chief-gear-grid').innerHTML = `
    <div class="t-sub p-3 space-y-1.5">
      <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('alloy', 'Hardened Alloy', 20)}<span>Hardened Alloy</span></label>
      <input data-inv-path="chiefGear.alloy" type="number" min="0" value="${inv.chiefGear.alloy || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      <div id="inv-cg-alloy-breakdown" class="text-[10px] font-semibold t-muted leading-snug space-y-0.5"></div>
    </div>
    <div class="t-sub p-3 space-y-1.5">
      <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('solution', 'Polishing Solution', 20)}<span>Polishing Solution</span></label>
      <input data-inv-path="chiefGear.solution" type="number" min="0" value="${inv.chiefGear.solution || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      <div id="inv-cg-solution-breakdown" class="text-[10px] font-semibold t-muted leading-snug space-y-0.5"></div>
    </div>
    <div class="t-sub p-3 space-y-1.5">
      <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('plans', 'Design Plans', 20)}<span>Design Plans</span></label>
      <input data-inv-path="chiefGear.plans" type="number" min="0" value="${inv.chiefGear.plans || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      <div id="inv-cg-plans-breakdown" class="text-[10px] font-semibold t-muted leading-snug space-y-0.5"></div>
    </div>
    ${redChiefGearUnlocked ? `
      <div class="t-sub p-3 space-y-1">
        <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('amber', 'Lunar Amber', 20)}<span>Lunar Amber</span></label>
        <input data-inv-path="chiefGear.amber" type="number" min="0" value="${inv.chiefGear.amber || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      </div>
    ` : `<div class="t-sub p-3 flex items-center text-[11px] font-semibold t-muted">Lunar Amber unlocks in S3</div>`}
    <div class="t-sub p-3 col-span-2 lg:col-span-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
      <div class="flex items-center gap-2.5 min-w-0">
        ${renderItemIcon('cgMatChest', 'Chief Gear Materials Chest', 28)}
        <div class="space-y-0.5 min-w-0">
          <div class="text-xs font-extrabold uppercase t-text">Chief Gear Materials Chest <span class="text-[10px] font-bold t-muted">(Fixed Yield)</span></div>
          <div class="text-[10px] t-muted">Each chest grants 400 Hardened Alloy, 4 Polishing Solution &amp; 1 Design Plan.</div>
          <div id="inv-cg-chest-yield" class="text-[10px] font-bold t-text"></div>
        </div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <label class="text-[10px] font-extrabold uppercase t-muted">Chests</label>
        <input data-inv-path="chiefGear.matChests" type="number" min="0" value="${cgChests}" class="w-24 px-2 py-1.5 text-xs font-bold t-input text-right" />
      </div>
    </div>
  `;

  // Chief Charm Materials
  document.getElementById('inv-chief-charms-grid').innerHTML = `
    <div class="t-sub p-3 space-y-1.5">
      <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('charmGuides', 'Charm Guides', 20)}<span>Charm Guides</span></label>
      <input data-inv-path="chiefCharms.guides" type="number" min="0" value="${inv.chiefCharms.guides || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      <div id="inv-cc-guides-breakdown" class="text-[10px] font-semibold t-muted leading-snug space-y-0.5"></div>
    </div>
    <div class="t-sub p-3 space-y-1.5">
      <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('charmDesigns', 'Charm Designs', 20)}<span>Charm Designs</span></label>
      <input data-inv-path="chiefCharms.designs" type="number" min="0" value="${inv.chiefCharms.designs || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      <div id="inv-cc-designs-breakdown" class="text-[10px] font-semibold t-muted leading-snug space-y-0.5"></div>
    </div>
    <div class="t-sub p-3 space-y-1">
      <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('charmSecrets', 'Charm Secrets', 20)}<span>Charm Secrets</span></label>
      <input data-inv-path="chiefCharms.secrets" type="number" min="0" value="${inv.chiefCharms.secrets || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
    </div>
  `;

  // Pet Materials (S2+ — Pet Food icon in header only)
  document.getElementById('inv-pets-panel').classList.toggle('hidden', !petsUnlocked);
  if (petsUnlocked) {
    document.getElementById('inv-pets-grid').innerHTML = `
      <div class="t-sub p-3 space-y-1">
        <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('petFood', 'Pet Food', 20)}<span>Pet Food</span></label>
        <input data-inv-path="pets.food" type="number" min="0" value="${inv.pets.food || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      </div>
      <div class="t-sub p-3 space-y-1.5">
        <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('tamingManual', 'Taming Manuals', 20)}<span>Taming Manuals</span></label>
        <input data-inv-path="pets.manuals" type="number" min="0" value="${inv.pets.manuals || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
        <div id="inv-pet-manuals-breakdown" class="text-[10px] font-semibold t-muted leading-snug space-y-0.5"></div>
      </div>
      <div class="t-sub p-3 space-y-1.5">
        <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('energizingPotion', 'Energizing Potions', 20)}<span>Energizing Potions</span></label>
        <input data-inv-path="pets.potions" type="number" min="0" value="${inv.pets.potions || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
        <div id="inv-pet-potions-breakdown" class="text-[10px] font-semibold t-muted leading-snug space-y-0.5"></div>
      </div>
      <div class="t-sub p-3 space-y-1.5">
        <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('strengtheningSerum', 'Strengthening Serums', 20)}<span>Strengthening Serums</span></label>
        <input data-inv-path="pets.serums" type="number" min="0" value="${inv.pets.serums || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
        <div id="inv-pet-serums-breakdown" class="text-[10px] font-semibold t-muted leading-snug space-y-0.5"></div>
      </div>
    `;
  }

  // Dawn Academy Expert Materials (S3+)
  document.getElementById('inv-experts-panel').classList.toggle('hidden', !expertsUnlocked);
  if (expertsUnlocked) {
    document.getElementById('inv-exp-general-grid').innerHTML = `
      <div class="t-sub p-2.5 space-y-1">
        <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('compass', 'Compass', 20)}<span>Compass (10 Aff)</span></label>
        <input data-inv-path="experts.compass" type="number" min="0" value="${inv.experts.compass || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        <div id="inv-exp-compass-yield" class="text-[10px] font-bold t-muted"></div>
      </div>
      <div class="t-sub p-2.5 space-y-1">
        <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('fieryHeart', 'Fiery Heart', 20)}<span>Fiery Heart (100)</span></label>
        <input data-inv-path="experts.heart" type="number" min="0" value="${inv.experts.heart || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        <div id="inv-exp-heart-yield" class="text-[10px] font-bold t-muted"></div>
      </div>
      <div class="t-sub p-2.5 space-y-1">
        <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('sailOfConquest', 'Sail of Conquest', 20)}<span>Sail of Conq. (1K)</span></label>
        <input data-inv-path="experts.sail" type="number" min="0" value="${inv.experts.sail || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        <div id="inv-exp-sail-yield" class="text-[10px] font-bold t-muted"></div>
      </div>
      <div class="t-sub p-2.5 space-y-1">
        <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('commonSigil', 'Common Sigils', 20)}<span>Common Sigils</span></label>
        <input data-inv-path="experts.commonSigils" type="number" min="0" value="${inv.experts.commonSigils || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
      </div>
      <div class="t-sub p-2.5 space-y-1">
        <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('bookOfKnowledge', 'Books of Knowledge', 20)}<span>Books of Know.</span></label>
        <input data-inv-path="experts.books" type="number" min="0" value="${inv.experts.books || 0}" class="w-full px-2 py-1 text-xs font-bold t-input" />
        <div id="inv-exp-aff-badge" class="text-[10px] font-bold t-text"></div>
      </div>
    `;

    document.getElementById('inv-exp-sigils-grid').innerHTML = getAvailableExperts().map(exp => `
      <div class="t-sub p-2 space-y-1">
        <label class="flex items-center gap-1.5 text-[10px] font-extrabold t-text truncate">${renderExpertAvatar(exp, 20)}<span class="truncate">${escapeHtml(exp.name)} Sigils</span></label>
        <input data-inv-path="experts.specificSigils.${exp.id}" type="number" min="0" value="${(inv.experts.specificSigils && inv.experts.specificSigils[exp.id]) || 0}" class="w-full px-1.5 py-1 text-xs font-bold t-input" />
      </div>
    `).join('');
  }

  // War Academy Materials (S4+ — Steel only; FC Shards moved to Resources tab)
  document.getElementById('inv-wa-panel').classList.toggle('hidden', !waUnlocked);
  if (waUnlocked) {
    document.getElementById('inv-wa-grid').innerHTML = `
      <div class="t-sub p-3 space-y-1">
        <label class="flex items-center gap-1.5 text-[10px] font-extrabold uppercase t-muted">${renderItemIcon('steel', 'Steel', 20)}<span>Steel</span></label>
        <input data-inv-path="warAcademy.steel" type="number" min="0" value="${inv.warAcademy.steel || 0}" class="w-full px-2 py-1.5 text-xs font-bold t-input" />
      </div>
    `;
  }

  // Generation Widget Chests (General icon in header unless per-season chest images exist)
  let hasPerSeasonWidgetChests = false;
  for (let s = 1; s <= state.seasonCap; s++) {
    if (getItemIconUrl('widgetChestS' + s)) {
      hasPerSeasonWidgetChests = true;
      break;
    }
  }
  setHeaderWithIcon('inv-gen-widgets-title', 'widgetChest', 'Generation Widget Chests', !hasPerSeasonWidgetChests);
  const genWidGrid = document.getElementById('inv-gen-widgets-grid');
  let genWidHtml = '';
  for (let s = 1; s <= state.seasonCap; s++) {
    const k = 'S' + s;
    const val = inv.genWidgets[k] || 0;
    const seasonIcon = hasPerSeasonWidgetChests ? renderItemIcon('widgetChestS' + s, `${k} Widget Chest`, 16) : '';
    genWidHtml += `
      <div class="t-sub p-2 space-y-1">
        <label class="flex items-center gap-1 text-[10px] font-extrabold uppercase t-muted">${seasonIcon}<span>${k} Chests</span></label>
        <input data-inv-path="genWidgets.${k}" type="number" min="0" value="${val}" class="w-full px-1.5 py-1 text-xs font-bold t-input" />
      </div>
    `;
  }
  genWidGrid.innerHTML = genWidHtml;

  // Populate all live owned / with-chest breakdowns
  updateBackpackTotalsUI();

  // Bind all non-hero Backpack inputs across all sub-tabs
  document.querySelectorAll('#view-inventory input[data-inv-path]').forEach(inp => {
    inp.addEventListener('input', e => {
      const val = Math.max(0, Number(e.target.value) || 0);
      const parts = inp.dataset.invPath.split('.');
      let obj = state.inventory;
      for (let i = 0; i < parts.length - 1; i++) {
        if (!obj[parts[i]] || typeof obj[parts[i]] !== 'object') obj[parts[i]] = {};
        obj = obj[parts[i]];
      }
      obj[parts[parts.length - 1]] = val;
      saveState();
      updateBackpackTotalsUI();
    });
  });

  // Setup Hero-Exclusive Shards filters (Other tab)
  const gens = ['All', ...getAvailableGenerations()];
  const genSel = document.getElementById('inv-hero-gen');
  if (!gens.includes(state.ui.invGen)) state.ui.invGen = 'All';
  genSel.innerHTML = gens.map(g => `<option value="${g}" ${state.ui.invGen === g ? 'selected' : ''}>${g === 'All' ? 'All Gens' : g}</option>`).join('');
  document.getElementById('inv-hero-search').value = state.ui.invSearch || '';
  document.getElementById('inv-only-owned').checked = !!state.ui.invOnlyOwned;

  // Setup Hero-Exclusive Widgets filters (Other tab — Mythic gens only)
  const widGens = ['All', 'VIP', ...Array.from({ length: state.seasonCap }, (_, i) => 'S' + (i + 1))];
  const widGenSel = document.getElementById('inv-widget-gen');
  if (!widGens.includes(state.ui.invWidgetGen)) state.ui.invWidgetGen = 'All';
  widGenSel.innerHTML = widGens.map(g => `<option value="${g}" ${state.ui.invWidgetGen === g ? 'selected' : ''}>${g === 'All' ? 'All Gens' : g}</option>`).join('');
  document.getElementById('inv-widget-search').value = state.ui.invWidgetSearch || '';
  document.getElementById('inv-widget-only-owned').checked = !!state.ui.invWidgetOnlyOwned;

  renderInventoryHeroesOnly();
  renderInventoryWidgetsOnly();
}

function renderInventoryHeroesOnly() {
  const inv = state.inventory;
  const q = (state.ui.invSearch || '').trim().toLowerCase();
  const filtered = getAvailableHeroes().filter(h => {
    if (state.ui.invGen !== 'All' && h.gen !== state.ui.invGen) return false;
    if (q && !h.name.toLowerCase().includes(q) && !h.gen.toLowerCase().includes(q)) return false;
    if (state.ui.invOnlyOwned && (inv.heroShards[h.id] || 0) <= 0) return false;
    return true;
  });

  const listEl = document.getElementById('inv-heroes-list');
  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="p-6 text-center text-xs font-semibold t-muted t-sub">No heroes match your current shard filter.</div>`;
    return;
  }

  const groups = new Map();
  for (const h of filtered) {
    if (!groups.has(h.gen)) groups.set(h.gen, []);
    groups.get(h.gen).push(h);
  }

  let html = '';
  for (const [genName, heroes] of groups.entries()) {
    html += `<div class="space-y-2">
      <div class="px-2.5 py-1 t-sub text-[10px] font-extrabold uppercase tracking-wider t-muted">${genName}</div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        ${heroes.map(h => `
          <div class="t-sub p-2.5 flex items-center gap-2.5">
            ${renderHeroAvatar(h, 'sm')}
            <div class="min-w-0 flex-1 space-y-1">
              <div class="text-xs font-extrabold t-text truncate">${escapeHtml(h.name)}</div>
              <div>
                <label class="block text-[9px] font-bold uppercase t-muted">Shards</label>
                <input data-inv-hero-shard="${h.id}" type="number" min="0" value="${inv.heroShards[h.id] || 0}" class="w-full px-1.5 py-0.5 text-xs font-bold t-input" />
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>`;
  }
  listEl.innerHTML = html;

  listEl.querySelectorAll('input[data-inv-hero-shard]').forEach(inp => {
    inp.addEventListener('input', e => {
      const val = Math.max(0, Number(e.target.value) || 0);
      if (val > 0) state.inventory.heroShards[inp.dataset.invHeroShard] = val;
      else delete state.inventory.heroShards[inp.dataset.invHeroShard];
      saveState();
    });
  });
}

function renderInventoryWidgetsOnly() {
  const inv = state.inventory;
  const q = (state.ui.invWidgetSearch || '').trim().toLowerCase();
  const filtered = getAvailableHeroes().filter(h => {
    if (!h.hasWidget) return false;
    if (state.ui.invWidgetGen !== 'All' && h.gen !== state.ui.invWidgetGen) return false;
    if (q && !h.name.toLowerCase().includes(q) && !h.gen.toLowerCase().includes(q)) return false;
    if (state.ui.invWidgetOnlyOwned && (inv.heroWidgets[h.id] || 0) <= 0) return false;
    return true;
  });

  const listEl = document.getElementById('inv-widgets-list');
  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="p-6 text-center text-xs font-semibold t-muted t-sub">No Mythic heroes match your current widget filter.</div>`;
    return;
  }

  const groups = new Map();
  for (const h of filtered) {
    if (!groups.has(h.gen)) groups.set(h.gen, []);
    groups.get(h.gen).push(h);
  }

  let html = '';
  for (const [genName, heroes] of groups.entries()) {
    html += `<div class="space-y-2">
      <div class="px-2.5 py-1 t-sub text-[10px] font-extrabold uppercase tracking-wider t-muted">${genName}</div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        ${heroes.map(h => `
          <div class="t-sub p-2.5 flex items-center gap-2.5">
            ${renderHeroAvatar(h, 'sm')}
            <div class="min-w-0 flex-1 space-y-1">
              <div class="flex items-center gap-1.5 text-xs font-extrabold t-text min-w-0">${renderHeroAssetIcon(`${h.id}:widget`, (typeof HERO_DETAILS !== 'undefined' && HERO_DETAILS[h.id] && HERO_DETAILS[h.id].widget ? HERO_DETAILS[h.id].widget.name : `${h.name} Widget`), 20, '#d97706')}<span class="truncate">${escapeHtml(h.name)}${(typeof HERO_DETAILS !== 'undefined' && HERO_DETAILS[h.id] && HERO_DETAILS[h.id].widget) ? ` <span class="font-semibold t-muted">• ${escapeHtml(HERO_DETAILS[h.id].widget.name)}</span>` : ''}</span></div>
              <div>
                <label class="block text-[9px] font-bold uppercase t-muted">Widgets</label>
                <input data-inv-hero-widget="${h.id}" type="number" min="0" value="${inv.heroWidgets[h.id] || 0}" class="w-full px-1.5 py-0.5 text-xs font-bold t-input" />
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>`;
  }
  listEl.innerHTML = html;

  listEl.querySelectorAll('input[data-inv-hero-widget]').forEach(inp => {
    inp.addEventListener('input', e => {
      const val = Math.max(0, Number(e.target.value) || 0);
      if (val > 0) state.inventory.heroWidgets[inp.dataset.invHeroWidget] = val;
      else delete state.inventory.heroWidgets[inp.dataset.invHeroWidget];
      saveState();
    });
  });
}

/* =========================================================================
   16. INITIALIZE APPLICATION
   ========================================================================= */
function initApp() {
  try {
    applyTheme();
    initHeaderControls();
    switchTab(state.ui.activeTab);
    loadGitHubPortraits();
  } catch (err) {
    console.error('WOS Upgrades initialization error:', err);
    showToast('Initialization error — check console');
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
