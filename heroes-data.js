'use strict';

/* =========================================================================
   HERO DETAILS (MAX STATS, TALENTS, SKILLS & EXCLUSIVE WIDGETS)
   ========================================================================= */
const HERO_DETAILS = Object.freeze({
  cloris: {
    subClass: 'Growth',
    maxStats: { attack: 1752, defense: 2220, health: 10822, troopAtkPct: 90.07, troopDefPct: 90.07 },
    expl: [
      { name: 'Rain of Arrows', desc: 'Launches a hail of arrows, dealing Attack × 180%/198%/216%/234%/252% AoE damage around the target.' },
      { name: "Hunter's Mark", desc: 'Paints a bullseye on a target, raising damage inflicted on the target by 10%/15%/20%/25%/30% for this attack.' }
    ],
    expd: [
      { name: 'Top Hunter', desc: "Raises City Hunter's Hut Output by 5%/10%/15%/20%/25%." },
      { name: 'Predator', desc: '+5%/10%/15%/20%/25% Meat Gathering Speed on the map.' }
    ]
  },
  charlie: {
    subClass: 'Growth',
    maxStats: { attack: 1442, defense: 2220, health: 14430, troopAtkPct: 90.07, troopDefPct: 90.07 },
    expl: [
      { name: 'Shrapnel Load', desc: 'Throws a homemade explosive, dealing Attack × 140%/154%/168%/182%/196% AoE damage to the target and nearby enemies.' },
      { name: 'Grenadier', desc: 'Grenades have a 10%/15%/15%/20%/20% chance of stunning targets for 0.5/0.5/1/1/1.5s.' }
    ],
    expd: [
      { name: 'Demolitions Expert', desc: 'Raises City Coal Mine Output by 5%/10%/15%/20%/25%.' },
      { name: 'Coal Extraction', desc: '+5%/10%/15%/20%/25% Coal Gathering Speed on the map.' }
    ]
  },
  smith: {
    subClass: 'Growth',
    maxStats: { attack: 1106, defense: 2220, health: 21644, troopAtkPct: 90.07, troopDefPct: 90.07 },
    expl: [
      { name: 'Hammer Burn', desc: 'Swings his hammer forward in a devastating arc, dealing Attack × 200%/220%/240%/260%/280% damage.' },
      { name: 'Armor Enhancement', desc: 'Upgrades his armor to reduce damage taken by 10%/15%/20%/25%/30%.' }
    ],
    expd: [
      { name: 'Burnished Iron', desc: 'Raises City Iron Mine Output by 5%/10%/15%/20%/25%.' },
      { name: 'Craftsmanship', desc: '+5%/10%/15%/20%/25% Iron Gathering Speed on the map.' }
    ]
  },
  eugene: {
    subClass: 'Growth',
    maxStats: { attack: 1106, defense: 2220, health: 21644, troopAtkPct: 90.07, troopDefPct: 90.07 },
    expl: [
      { name: 'Axe Whirl', desc: "Eugene's axe pirouette deals Attack × 80%/88%/96%/104%/110% damage every 0.5s to nearby enemies for 3s." },
      { name: 'Razor Sharp', desc: "Eugene's sharpened axe deals 10%/15%/20%/25%/30% more damage per second." }
    ],
    expd: [
      { name: 'Woodland Inheritor', desc: 'Raises City Sawmill Output by 5%/10%/15%/20%/25%.' },
      { name: 'Master Woodcutter', desc: '+5%/10%/15%/20%/25% Wood Gathering Speed on the map.' }
    ]
  },
  gina: {
    subClass: 'Combat',
    maxStats: { attack: 2157, defense: 2220, health: 13320, troopAtkPct: 110.08, troopDefPct: 110.08 },
    expl: [
      { name: 'Incendiary Arrow', desc: "Gina's Incendiary Shot deals Attack × 210%/230%/250%/270%/290% damage to an enemy target as well as Attack × 70%/77%/84%/91%/98% damage to others nearby." },
      { name: 'Windtalker', desc: 'Improves the design of her crossbow, increasing Attack Speed by 10%/15%/20%/25%/30%.' },
      { name: 'Eagle Eyes', desc: "Quickly latches onto an enemy's weakness, increasing Crit Rate by 7%/10%/13%/16%/20%." }
    ],
    expd: [
      { name: 'Endurance Training', desc: 'Reduces Stamina cost by 10%/12%/15%/18%/20%.' },
      { name: 'Quick Paced', desc: 'Boosts Wilderness March Speed by 20%/40%/60%/80%/100%.' }
    ]
  },
  jessie: {
    subClass: 'Combat',
    maxStats: { attack: 1776, defense: 2220, health: 17760, troopAtkPct: 140.11, troopDefPct: 140.11 },
    expl: [
      { name: 'Burst Fire', desc: 'Sprays enemies in a forward arc with her machine gun, dealing Attack × 55%/60%/65%/70%/75% damage every 0.5s for 2s.' },
      { name: 'Defense Upgrade', desc: 'Upgrades her armor, increasing Defense by 25%/37.5%/50%/62.5%/70%.' },
      { name: 'Weapon Upgrade', desc: 'Upgraded weapon boosts Attack by 8%/12%/16%/20%/24%.' }
    ],
    expd: [
      { name: 'Stand of Arms', desc: 'Increases damage dealt by 5%/10%/15%/20%/25% for all troops.' },
      { name: 'Bulwarks', desc: 'Reduces damage taken by 4%/8%/12%/16%/20% for all troops.' }
    ]
  },
  jeronimo: {
    subClass: 'Combat',
    maxStats: { attack: 2128, defense: 2220, health: 41624, troopAtkPct: 260.20, troopDefPct: 260.20 },
    talent: {
      name: 'Natural Leader',
      desc: "Inspires all troops at all times even when not deployed, boosting all troops' Lethality and Health by 3%/6%/9%/12%/15%.",
      levels: [
        'All Troops Lethality & Health +3%',
        'All Troops Lethality & Health +6%',
        'All Troops Lethality & Health +9%',
        'All Troops Lethality & Health +12%',
        'All Troops Lethality & Health +15%'
      ]
    },
    expl: [
      { name: 'Combo Slash', desc: 'Launches enemies in the target area into the air, following up with 3 slashes, each dealing Attack × 160%/176%/192%/208%/224% damage.' },
      { name: 'Sword Art', desc: 'Each attack releases sword energy, dealing Attack × 15%/17%/19%/21%/23% damage to enemies in a rectangular area straight ahead.' },
      { name: 'Lone Wolf', desc: 'Gains a +16%/24%/32%/40%/48% Attack boost while over 50% Health.' }
    ],
    expd: [
      { name: 'Battle Manifesto', desc: 'Increases Damage Dealt by 5%/10%/15%/20%/25% for all troops.' },
      { name: 'Swordmentor', desc: 'Increases Attack by 5%/10%/15%/20%/25% for all troops.' },
      { name: 'Expert Swordsmanship', desc: "Grants all troops' attacks a 4%/8%/12%/16%/20% chance of stunning the target for 1 turn." }
    ],
    widget: {
      name: 'Dawnbreak',
      power: 281250, attack: 431, defense: 562, health: 8437, lethalityPct: 62.50, healthPct: 62.50,
      explSkill: {
        name: 'Shield of Swords',
        desc: 'When attacking, sword energy forms a shield reducing damage received by 10%/15%/20%/25%/30%.',
        levels: ['Damage Received -10%', 'Damage Received -15%', 'Damage Received -20%', 'Damage Received -25%', 'Damage Received -30%']
      },
      expdSkill: {
        name: 'Discernment',
        desc: "Increases Rally Troops' Attack by 5%/7.5%/10%/12.5%/15%.",
        levels: ['Rally Troops Attack +5%', 'Rally Troops Attack +7.5%', 'Rally Troops Attack +10%', 'Rally Troops Attack +12.5%', 'Rally Troops Attack +15%']
      }
    }
  },
  natalia: {
    subClass: 'Combat',
    maxStats: { attack: 1873, defense: 2220, health: 36630, troopAtkPct: 200.16, troopDefPct: 200.16 },
    talent: {
      name: 'Ursus Strength',
      desc: "Inspires friendlies at all times even in her absence, increasing all troops' Attack and Defense by 2%/4%/6%/8%/10%.",
      levels: [
        'All Troops Attack & Defense +2%',
        'All Troops Attack & Defense +4%',
        'All Troops Attack & Defense +6%',
        'All Troops Attack & Defense +8%',
        'All Troops Attack & Defense +10%'
      ]
    },
    expl: [
      { name: 'Beast Charge', desc: 'Polar bear smashes the ground, knocking back and stunning enemies for 1s while dealing Attack × 160%/176%/192%/208%/224% AoE damage.' },
      { name: 'Whip', desc: 'Wields her whip against a target for Attack × 150%/165%/180%/195%/210% damage.' },
      { name: 'Rage Response', desc: '10% chance of gaining +4%/6%/8%/10%/12% Attack for 3s upon taking damage (max 5 stacks).' }
    ],
    expd: [
      { name: 'Feral Protection', desc: "40% chance of reducing all troops' Damage Taken by 10%/20%/30%/40%/50%." },
      { name: 'Queen of the Wild', desc: 'Increases Attack by 5%/10%/15%/20%/25% for all troops.' },
      { name: 'Call of the Wild', desc: 'Increases Damage Dealt by 5%/10%/15%/20%/25% for all troops.' }
    ],
    widget: {
      name: 'Gale Force',
      power: 247500, attack: 379, defense: 495, health: 7425, lethalityPct: 55.50, healthPct: 55.50,
      explSkill: {
        name: 'Unity',
        desc: 'Natalia and her Polar Bear are in perfect synchrony, increasing damage dealt by 10%/15%/20%/25%/30%.',
        levels: ['Damage Dealt +10%', 'Damage Dealt +15%', 'Damage Dealt +20%', 'Damage Dealt +25%', 'Damage Dealt +30%']
      },
      expdSkill: {
        name: 'Invincibles',
        desc: "Increases Rally Troops' Lethality by 5%/7.5%/10%/12.5%/15%.",
        levels: ['Rally Troops Lethality +5%', 'Rally Troops Lethality +7.5%', 'Rally Troops Lethality +10%', 'Rally Troops Lethality +12.5%', 'Rally Troops Lethality +15%']
      }
    }
  }
});
