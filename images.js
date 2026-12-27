'use strict';

/* =========================================================================
   2. GITHUB PORTRAIT & ICON LOADER (Kairos-Stoney/WOS-Images)
   ========================================================================= */
const GITHUB_OWNER = 'Kairos-Stoney';
const GITHUB_REPO = 'WOS-Images';
const PORTRAIT_CACHE_KEY = 'wos_heroes_portraits_v22';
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
let expertSigilIconMap = {};
let expertSigilIconCandidates = {};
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

window.handleExpertSigilIconError = function(img) {
  try {
    const expId = img.dataset.expSigilId;
    const idx = Number(img.dataset.candIdx || 0) + 1;
    const cands = expertSigilIconCandidates[expId] || [];
    if (idx < cands.length) {
      img.dataset.candIdx = String(idx);
      img.src = cands[idx];
    } else {
      img.onerror = null;
      const wrap = img.closest('.exp-sigil-wrap');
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
  if (/commonsigil/i.test(norm) || norm === 'sigil' || norm === 'sigils') return 'commonSigil';
  if (/bookofknowledge|knowledge/i.test(norm)) return 'bookOfKnowledge';

  // 12. War Academy Steel
  if (/steel/i.test(norm)) return 'steel';

  return null;
}

function matchScopedItemKey(scope, filename, norm) {
  const lower = String(filename || '').replace(/\.[^.]+$/, '').toLowerCase();

  if (scope === 'expertMaterials') {
    if (/compass/i.test(norm)) return 'compass';
    if (/fieryheart|heart/i.test(norm)) return 'fieryHeart';
    if (/sailofconquest|conquest|sail/i.test(norm)) return 'sailOfConquest';
    if (/commonsigil|sigil/i.test(norm)) return 'commonSigil';
    if (/bookofknowledge|knowledge|book/i.test(norm)) return 'bookOfKnowledge';
    return null;
  }

  if (scope === 'fcMaterials') {
    if (/refined|\brfc\b/i.test(lower)) return 'rfc';
    if (/shard/i.test(lower)) return 'fcShards';
    if (/steel/i.test(lower)) return 'steel';
    if (/fire.*crystal|crystal|\bfc\b/i.test(lower)) return 'fc';
    return null;
  }

  if (scope === 'petMaterials') {
    if (/chest|custom/i.test(norm)) return 'petAdvChest';
    if (/taming|manual/i.test(norm)) return 'tamingManual';
    if (/food/i.test(norm)) return 'petFood';
    if (/energizing|potion/i.test(norm)) return 'energizingPotion';
    if (/strengthening|serum/i.test(norm)) return 'strengtheningSerum';
    return null;
  }

  if (scope === 'heroManuals') {
    if (/explor/i.test(norm)) {
      if (/rare|blue/i.test(norm)) return 'explRare';
      if (/epic|purple/i.test(norm)) return 'explEpic';
      if (/mythic|gold|orange/i.test(norm)) return 'explMythic';
      return 'explManual';
    }
    if (/exped/i.test(norm)) {
      if (/rare|blue/i.test(norm)) return 'expdRare';
      if (/epic|purple/i.test(norm)) return 'expdEpic';
      if (/mythic|gold|orange/i.test(norm)) return 'expdMythic';
      return 'expdManual';
    }
    return 'skillManual';
  }

  if (scope === 'heroShards') {
    if (/rare|blue/i.test(norm)) return 'shardRare';
    if (/epic|purple/i.test(norm)) return 'shardEpic';
    if (/mythic|gold|orange/i.test(norm)) return 'shardMythic';
    return 'genShard';
  }

  if (scope === 'heroGearMaterials') {
    if (/essencestone|essence/i.test(norm)) return 'essenceStone';
    if (/mithril/i.test(norm)) return 'mithril';
    if (/(?:100.*xp|xp.*100|comp.*100|100.*comp|^100$)/i.test(norm)) return 'comp100';
    if (/(?:10.*xp|xp.*10|comp.*10|10.*comp|^10$)/i.test(norm)) return 'comp10';
    if (/enhanc|xp|exp|comp/i.test(norm)) return 'gearXp';
    if (/grey|gray|common/i.test(norm)) return 'gearGrey';
    if (/green|uncommon/i.test(norm)) return 'gearGreen';
    if (/blue|rare/i.test(norm)) return 'gearBlue';
    if (/purple|epic/i.test(norm)) return 'gearPurple';
    if (/gold|orange|mythic/i.test(norm)) return 'gearGold';
    if (/gear/i.test(norm)) return 'heroGear';
    return null;
  }

  return matchBackpackItemKey(filename, norm);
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
  const expertSigils = {};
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
    const inFcUpgradeMaterialsFolder = /(^|\/)fc[\s_-]*buildin(?:g|gs|s)?\/upgrade[\s_-]*materials?\//i.test(cleanPath)
      || /(^|\/)war[\s_-]*academy\/upgrade[\s_-]*materials?\//i.test(cleanPath)
      || /(^|\/)upgrade[\s_-]*materials?\//i.test(cleanPath);
    const inFcBuildingsFolder = !inFcUpgradeMaterialsFolder && /(^|\/)fc[\s_-]*buildin(?:g|gs|s)?\//i.test(cleanPath);
    const inWarAcademyFolder = !inFcUpgradeMaterialsFolder && /(^|\/)war[\s_-]*academy\//i.test(cleanPath);
    const inPetSkillsFolder = /(^|\/)pets?\/pet[\s_-]*skills?\//i.test(cleanPath) || /(^|\/)pet[\s_-]*skills?\//i.test(cleanPath);
    const inPetMaterialsFolder = /(^|\/)pets?\/pet[\s_-]*materials?\//i.test(cleanPath) || /(^|\/)pet[\s_-]*materials?\//i.test(cleanPath);
    const inCharmMaterialsFolder = /(^|\/)charm[\s_-]*materials?\//i.test(cleanPath);
    const inGearMaterialsFolder = /(^|\/)gear[\s_-]*materials?\//i.test(cleanPath);
    const inItemsFolder = /(^|\/)items?\//i.test(cleanPath);
    const itemScope = !inItemsFolder ? null
      : (/(^|\/)items?\/expert[\s_-]*materials?\//i.test(cleanPath) ? 'expertMaterials'
      : (/(^|\/)items?\/fc[\s_-]*materials?\//i.test(cleanPath) ? 'fcMaterials'
      : (/(^|\/)items?\/hero[\s_-]*materials?\/manuals?\//i.test(cleanPath) ? 'heroManuals'
      : (/(^|\/)items?\/hero[\s_-]*materials?\/shards?\//i.test(cleanPath) ? 'heroShards'
      : (/(^|\/)items?\/hero[\s_-]*materials?\/gear\//i.test(cleanPath) ? 'heroGearMaterials'
      : 'general')))));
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
      hasHeroesDir, folderHeroId, inExpertsFolder, folderExpId, inFcUpgradeMaterialsFolder, inFcBuildingsFolder, folderFcId, inWarAcademyFolder, inPetSkillsFolder, inPetMaterialsFolder, inCharmMaterialsFolder, inGearMaterialsFolder, inItemsFolder, itemScope, inHeroGearFolder, inChiefGearCharmsFolder, fullUrl,
      usedByHero: false, usedByHeroAsset: false, usedByPet: false, usedByPetSkill: false, usedByPetMat: false, usedByExpert: false, usedByExpSkill: false, usedByExpSigil: false, usedByFc: false, usedByFcMat: false, usedByHg: false, usedByCg: false, usedByCm: false, usedByGm: false, usedByItem: false, usedByWa: false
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

    // 1A2b. Pet Materials folder (Pets/Pet Materials/)
    if (item.inPetMaterialsFolder) {
      const pmKey = matchScopedItemKey('petMaterials', item.filename, item.norm);
      if (pmKey && !items[pmKey]) {
        items[pmKey] = item.fullUrl;
        item.usedByPetMat = true;
        item.usedByItem = true;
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

        // 1A2z. Backpack Items folder (Items/ & dedicated subfolders)
    if (item.inItemsFolder) {
      // If a Hero Gear slot icon (Goggles/Gauntlets/Belt/Boots) is inside Items/Hero Materials/Gear/, map it to heroGear too
      if (item.itemScope === 'heroGearMaterials') {
        const relPath = item.cleanPath.replace(/^.*?hero[\s_-]*materials?\/gear\//i, '');
        const relLower = relPath.replace(/\.[^.]+$/, '').toLowerCase();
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
          let rarityTag = null;
          if (/legendary|\bred\b/i.test(relLower)) rarityTag = 'Legendary';
          else if (/mythic|\bgold\b|\borange\b/i.test(relLower)) rarityTag = 'Mythic';
          else if (/epic|\bpurple\b/i.test(relLower)) rarityTag = 'Epic';
          else if (/rare|\bblue\b/i.test(relLower)) rarityTag = 'Rare';
          else if (/uncommon|\bgreen\b/i.test(relLower)) rarityTag = 'Uncommon';
          else if (/common|\bgrey\b|\bgray\b/i.test(relLower)) rarityTag = 'Common';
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
            if (!heroGear[`${tr}:${slotId}`]) heroGear[`${tr}:${slotId}`] = item.fullUrl;
          } else if (rarityTag) {
            const k = `${slotId}:${rarityTag}`;
            if (!heroGear[k]) heroGear[k] = item.fullUrl;
            if (!heroGear[`${slotId}:_any`]) heroGear[`${slotId}:_any`] = item.fullUrl;
          } else {
            if (!heroGear[slotId]) heroGear[slotId] = item.fullUrl;
          }
          if (!heroGear[`${slotId}:_any`]) heroGear[`${slotId}:_any`] = item.fullUrl;
          item.usedByHg = true;
          continue;
        }
      }

      const itemKey = matchScopedItemKey(item.itemScope, item.filename, item.norm);
      if (itemKey && !items[itemKey]) {
        items[itemKey] = item.fullUrl;
        item.usedByItem = true;
        if (item.itemScope === 'fcMaterials' && !fcMaterials[itemKey]) {
          fcMaterials[itemKey] = item.fullUrl;
        }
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

        // 1A4. War Academy folder (War Academy/Infantry|Lancer|Marksman/)
    if (item.inWarAcademyFolder) {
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
          for (const c of waCandidates) {
            const k = `${c.branch}:${c.nodeId}`;
            if (!waGenericFallback[k]) waGenericFallback[k] = item.fullUrl;
          }
          item.usedByWa = true;
        }
      }
      continue;
    }

        // 1B. Experts, Expert Sigils & Expert Skill/Talent icons
    if (item.inExpertsFolder && item.folderExpId && /sigil/i.test(item.norm)) {
      if (!expertSigils[item.folderExpId]) {
        expertSigils[item.folderExpId] = item.fullUrl;
      }
      item.usedByExpSigil = true;
      continue;
    }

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
    if (!item.folderExpId || item.usedByExpert || item.usedByExpSkill || item.usedByExpSigil) continue;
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
    if (item.usedByHero || item.usedByHeroAsset || item.folderHeroId || item.usedByWa || item.inWarAcademyFolder || item.usedByExpSkill || item.usedByExpSigil || item.usedByFc || item.usedByFcMat || item.usedByHg || item.usedByPetSkill || item.usedByPetMat || item.usedByCg || item.usedByCm || item.usedByGm || item.usedByItem) continue;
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

  return { heroes, heroAssets, pets, petSkills, experts, expertSkills, expertSigils, fcBuildings, fcMaterials, heroGear, chiefGear, chiefCharms, charmMaterials, gearMaterials, items, waTech };
}

function updatePortraitStatusBadge() {
  const hCount = Object.keys(portraitMap).length;
  const haCount = Object.keys(heroAssetIconMap).length;
  const pCount = Object.keys(petPortraitMap).length;
  const psCount = Object.keys(petSkillIconMap).length;
  const eCount = Object.keys(expertPortraitMap).length;
  const esCount = Object.keys(expertSkillIconMap).length + Object.keys(expertSigilIconMap).length;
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
          expertSigilIconMap = parsed.expertSigils || {};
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

  let mapped = { heroes: {}, heroAssets: {}, pets: {}, petSkills: {}, experts: {}, expertSkills: {}, expertSigils: {}, fcBuildings: {}, fcMaterials: {}, heroGear: {}, chiefGear: {}, chiefCharms: {}, charmMaterials: {}, gearMaterials: {}, items: {}, waTech: {} };
  const branches = ['main', 'master'];

  const hasAnyMapped = m => (
    Object.keys(m.heroes).length > 0 ||
    Object.keys(m.pets).length > 0 ||
    Object.keys(m.petSkills).length > 0 ||
    Object.keys(m.experts).length > 0 ||
    Object.keys(m.expertSkills).length > 0 ||
    Object.keys(m.expertSigils).length > 0 ||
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

  // 0. Check static manifest.json first (no GitHub API rate limits, instant updates)
  if (!hasAnyMapped(mapped)) {
    for (const branch of branches) {
      try {
        const manRes = await fetch(`https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/${branch}/manifest.json`, { cache: 'no-cache' });
        if (!manRes.ok) continue;
        const manData = await manRes.json();
        const paths = Array.isArray(manData) ? manData : (manData && Array.isArray(manData.files) ? manData.files : []);
        if (paths.length > 0) {
          mapped = mapPathsToPortraits(paths, `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/${branch}`);
          if (hasAnyMapped(mapped)) break;
        }
      } catch (e) {}
    }
  }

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

      const sigCands = [
        `${base}/Experts/${encodeURIComponent(rawName)}/${encodeURIComponent(rawName)}%20Sigil.png`,
        `${base}/Experts/${encodeURIComponent(rawName)}/${encodeURIComponent(rawName)}%20Sigils.png`,
        `${base}/Experts/${encodeURIComponent(rawName)}/Sigil.png`,
        `${base}/Experts/${encodeURIComponent(rawName)}/${encodeURIComponent(rawName)}%20Sigil.jpg`
      ];
      expertSigilIconCandidates[exp.id] = sigCands;
      mapped.expertSigils[exp.id] = sigCands[0];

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
    expertSigilIconMap = mapped.expertSigils || {};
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
  expertSigilIconMap = mapped.expertSigils || {};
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
        expertSigils: expertSigilIconMap,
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

function renderExpertSigilIcon(exp, size = 20) {
  const url = expertSigilIconMap[exp.id] || '';
  if (!url) return renderExpertAvatar(exp, size);
  return `
    <span class="exp-sigil-wrap relative inline-block shrink-0 overflow-hidden t-panel align-middle" style="width:${size}px;height:${size}px;border:1px solid var(--border-strong);">
      <img src="${url}" alt="${escapeHtml(exp.name)} Sigil" loading="lazy" data-exp-sigil-id="${exp.id}" data-cand-idx="0" onerror="window.handleExpertSigilIconError(this)" class="w-full h-full object-contain block" />
    </span>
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
