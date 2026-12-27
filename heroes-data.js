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
  bahiti: {
    subClass: 'Combat',
    maxStats: { attack: 2157, defense: 2220, health: 13320, troopAtkPct: 140.11, troopDefPct: 140.11 },
    expl: [
      { name: 'Precise Shot', desc: 'Bahiti targets enemy weak points with devastating precision, dealing Attack × 400%/440%/480%/520%/560% damage.' },
      { name: 'Quick Shot', desc: 'Bahiti gains +10%/15%/20%/25%/30% Attack Speed as he is very experienced in wilderness survival.' },
      { name: 'Pathfinder Vision', desc: 'Bahiti deals 10%/15%/20%/25%/30% extra damage.' }
    ],
    expd: [
      { name: 'Sixth Sense', desc: "Bahiti's senses for dangers ahead reduce damage taken by 4%/8%/12%/16%/20% for all troops." },
      { name: 'Fluorescence', desc: "Bahiti's battlefield instinct grants all troops' attacks a 50% chance of increasing damage dealt by 10%/20%/30%/40%/50%." }
    ]
  },
  jasser: {
    subClass: 'Growth',
    maxStats: { attack: 2157, defense: 2220, health: 13320, troopAtkPct: 140.11, troopDefPct: 140.11 },
    expl: [
      { name: 'Triple Volley', desc: 'Jasser precisely aims and fires three consecutive bullets, dealing Attack × 100%, Attack × 125%/137.5%/150%/162.5%/175%, and Attack × 150%/165%/180%/195%/210% damage respectively, with the third being area of effect damage.' },
      { name: 'Suppressive Fire', desc: "Jasser relies on masterful marksmanship and overwhelming firepower to suppress the enemy, dealing Attack × 100%/110%/120%/130%/140% damage and reducing the target's Attack Speed by 30%/35%/40%/45%/50% for 2s." },
      { name: 'Natural Precision', desc: "Jasser's impeccable marksmanship has become second nature, increasing Attack by 8%/12%/16%/20%/24%." }
    ],
    expd: [
      { name: 'Tactical Genius', desc: "Jasser's combination of courage and wisdom enriches the army, increasing damage dealt by 5%/10%/15%/20%/25% for all troops." },
      { name: 'Enlightened Warfare', desc: "Jasser's profound knowledge increases the city's Research Speed by 3%/6%/9%/12%/15%." }
    ]
  },
  seo_yoon: {
    subClass: 'Growth',
    maxStats: { attack: 2157, defense: 2220, health: 13320, troopAtkPct: 140.11, troopDefPct: 140.11 },
    expl: [
      { name: 'Heartbeat of Valor', desc: "Seo-yoon lifts the army's spirits with invigorating drum beats, increasing all troops' Attack by 1.5%/2%/2.5%/3%/3.5% and Attack Speed by 2.5%/3%/3.5%/4%/4.5% for 4s." },
      { name: 'Bullseye Bash', desc: "Seo-yoon aims for the enemy's weak spot and hurls the drumstick with full force, dealing Attack × 150%/165%/180%/195%/210% damage." },
      { name: "Gale's Pulse", desc: 'Seo-yoon dances to the rhythm, sharpening her assault. For every 3 basic attacks, increases Attack Speed by 1%/2%/3%/4%/5% until the end of the battle.' }
    ],
    expd: [
      { name: 'Rallying Beat', desc: 'Seo-yoon beats the war drum to boost morale, increasing Troops Attack by 5%/10%/15%/20%/25%.' },
      { name: 'Soothing Dance', desc: 'Seo-yoon treats wounded troops with traditional medicine, increasing Healing Speed in the infirmary by 10%/20%/30%/40%/50%.' }
    ]
  },
  patrick: {
    subClass: 'Combat',
    maxStats: { attack: 1776, defense: 2220, health: 17760, troopAtkPct: 140.11, troopDefPct: 140.11 },
    expl: [
      { name: 'BBQ Feast', desc: 'Patrick prepares a lavish feast, restoring Health by Attack × 200%/220%/240%/260%/280% to all troops and increasing Attack by 5%/5.5%/6%/6.5%/7% for all troops for 4s.' },
      { name: 'Thick Belly', desc: "Patrick's protective blubber reduces damage taken by 10%/15%/20%/25%/30%." },
      { name: 'Emergency Snack', desc: "Patrick's regular snacking restores Health equal to Attack × 50%/55%/60%/65%/70% every 5s." }
    ],
    expd: [
      { name: 'Super Nutrients', desc: "Patrick's culinary masterpieces invigorate our troops, increasing Health by 5%/10%/15%/20%/25% for all troops." },
      { name: 'Caloric Booster', desc: "Patrick's gourmet meals motivate and unleash the potential of our soldiers, increasing Attack by 5%/10%/15%/20%/25% for all troops." }
    ]
  },
  lumak_bokan: {
    subClass: 'Combat',
    maxStats: { attack: 1776, defense: 2220, health: 17760, troopAtkPct: 140.11, troopDefPct: 140.11 },
    expl: [
      { name: 'Earthshake', desc: 'Lumak Bokan lets out an intimidating war cry, reducing Attack by 1%/2%/3%/4%/5% for all enemy troops for 2s.' },
      { name: 'Echoing Boost', desc: "Beyond intimidating enemies, Lumak Bokan's war cry invigorates allies. Upon casting Earthshake, increases his and nearby friendly troops' Attack by 15%/20%/25%/30%/35% for 2s." },
      { name: 'Jungle-Born Agility', desc: 'Years of fighting in the jungles and mountains grant Lumak Bokan swift agility, increasing Attack Speed by 10%/15%/20%/25%/30%.' }
    ],
    expd: [
      { name: 'Tactical Deception', desc: "With Lumak Bokan's expert guerrilla tactics, all enemy troops' damage dealt is reduced by 4%/8%/12%/16%/20%." },
      { name: 'Emerald Warrior', desc: "Lumak Bokan passes his people's traditional techniques to the soldiers, increasing Hunting March Speed by 20%/40%/60%/80%/100%." }
    ]
  },
  ling_xue: {
    subClass: 'Growth',
    maxStats: { attack: 1776, defense: 2220, health: 17760, troopAtkPct: 140.11, troopDefPct: 140.11 },
    expl: [
      { name: 'Hurricane Whirl', desc: 'Ling Xue slashes the area ahead with stormlike fury, dealing Attack × 300%/330%/360%/390%/420% damage.' },
      { name: 'Galeforce', desc: 'Ling Xue commands the Iron Eagles with strength and honor, increasing Attack by 16%/24%/32%/40%/48% when over 50% Health.' },
      { name: 'Desperate Measures', desc: 'Ling Xue is at her most cunning when cornered, gaining 50%/75%/100%/125%/150% Defense when under 50% Health.' }
    ],
    expd: [
      { name: 'Fearsome Aura', desc: "Ling Xue's withering assault disturbs enemies' formation, reducing all enemy Troops' Attack by 4%/8%/12%/16%/20%." },
      { name: 'Total Control', desc: "Ling Xue's hands-on, disciplined instruction increases Training Speed by 4%/8%/12%/16%/20%." }
    ]
  },
  sergey: {
    subClass: 'Combat',
    maxStats: { attack: 1361, defense: 2220, health: 26640, troopAtkPct: 140.11, troopDefPct: 140.11 },
    expl: [
      { name: 'Shielded Strike', desc: 'Sergey gives an enemy a solid whack with his heavy shield, knocking the target back while dealing Attack × 200%/220%/240%/260%/280% Area of Effect damage.' },
      { name: 'Joint Defense', desc: 'Sergey can organize strong perimeters, increasing all friendly hero Defense by 5%/7.5%/10%/12.5%/15%.' },
      { name: 'Shield Block', desc: 'Sergey trades in his shield for an upgraded model, reducing damage taken by 10%/15%/20%/25%/30%.' }
    ],
    expd: [
      { name: "Defenders' Edge", desc: 'Sergey guards our troops with his shield, reducing damage taken by 4%/8%/12%/16%/20% for all troops.' },
      { name: 'Weaken', desc: "Sergey's intimidating presence reduces Attack by 4%/8%/12%/16%/20% for all enemy troops." }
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
  },
  zinman: {
    subClass: 'Growth',
    maxStats: { attack: 2697, defense: 2220, health: 16650, troopAtkPct: 200.16, troopDefPct: 200.16 },
    expl: [
      { name: 'Nail Scatter', desc: 'Zinman covers the target in a stream of nails, each dealing Attack × 55%/60%/65%/70%/75% damage and a 2-second Stun.' },
      { name: 'Quick Defense', desc: 'Zinman works well under pressure, fortifying his position under 50% Health with a +50%/75%/100%/125%/150% boost to his Defense.' },
      { name: 'Robust', desc: "Zinman's energetic poise provides a +10%/15%/20%/25%/30% Attack Speed boost." }
    ],
    expd: [
      { name: 'Implacable', desc: "Zinman the master builder understands what is required of a strong defensive line, increasing all troops' Defense by 2%/4%/6%/8%/10% and Health by 2%/4%/6%/8%/10%." },
      { name: 'Bastionist', desc: "Zinman's skillful control of the construction workflow reduces basic resource consumption (Meat, Wood, Coal, Iron) by 3%/6%/9%/12%/15% and increases Building Upgrade Speed by 3%/6%/9%/12%/15%." },
      { name: 'Positional Battler', desc: 'Zinman masterfully manipulates the battlefield, increasing Lethality by 5%/10%/15%/20%/25% for all troops.' }
    ],
    widget: {
      name: 'Woodpecker',
      power: 225000, attack: 546, defense: 450, health: 3375, lethalityPct: 50.00, healthPct: 50.00,
      explSkill: {
        name: 'Overclocked Nail Gun',
        desc: "Zinman's Nail Gun enters Overcharged Mode, increasing his Attack by 8%/12%/16%/20%/24%.",
        levels: ['Attack +8%', 'Attack +12%', 'Attack +16%', 'Attack +20%', 'Attack +24%']
      },
      expdSkill: {
        name: 'Defend to Attack',
        desc: "Zinman constructs an Archer Tower, increasing Defender Troops' Attack by 5%/7.5%/10%/12.5%/15%.",
        levels: ['Defender Troops Attack +5%', 'Defender Troops Attack +7.5%', 'Defender Troops Attack +10%', 'Defender Troops Attack +12.5%', 'Defender Troops Attack +15%']
      }
    }
  },
  molly: {
    subClass: 'Combat',
    maxStats: { attack: 2220, defense: 2220, health: 22200, troopAtkPct: 200.16, troopDefPct: 200.16 },
    expl: [
      { name: 'Super Snowball', desc: 'Molly launches a Super Snowball which plops down to deal Attack × 180%/198%/216%/234%/252% Area of Effect damage and freezes targets for 1.5s.' },
      { name: 'Frost Ambush', desc: 'Molly ambushes the enemy with her great camouflage skills, dealing Attack × 150%/165%/180%/195%/210% damage.' },
      { name: 'Youthful Persistence', desc: 'Molly loves a challenge, gaining +20%/30%/40%/50%/60% Attack Speed under 50% Health.' }
    ],
    expd: [
      { name: "Snow's Grace", desc: "Molly creates an avalanche that clouds enemy sights, granting a 40% chance of reducing all troops' Damage Taken by 10%/20%/30%/40%/50%." },
      { name: 'Ice Dominion', desc: "Molly excels in snowy terrains, granting all troops' attacks a 50% chance of increasing damage dealt by 10%/20%/30%/40%/50%." },
      { name: 'Youthful Rage', desc: 'Hell hath no fury like an angry Molly, increasing damage dealt by 5%/10%/15%/20%/25% for all troops.' }
    ],
    widget: {
      name: 'Yeti Spirit',
      power: 225000, attack: 450, defense: 450, health: 4500, lethalityPct: 50.00, healthPct: 50.00,
      explSkill: {
        name: 'Modified Launcher',
        desc: 'Molly wields a modified version of the launcher, boosting damage dealt by 10%/15%/20%/25%/30%.',
        levels: ['Damage Dealt +10%', 'Damage Dealt +15%', 'Damage Dealt +20%', 'Damage Dealt +25%', 'Damage Dealt +30%']
      },
      expdSkill: {
        name: 'Snowy Blessing',
        desc: "With the blessing of the snow, Defender Troops' Lethality is increased by 5%/7.5%/10%/12.5%/15%.",
        levels: ['Defender Troops Lethality +5%', 'Defender Troops Lethality +7.5%', 'Defender Troops Lethality +10%', 'Defender Troops Lethality +12.5%', 'Defender Troops Lethality +15%']
      }
    }
  },
  alonso: {
    subClass: 'Combat',
    maxStats: { attack: 3235, defense: 2220, health: 19980, troopAtkPct: 240.19, troopDefPct: 240.19 },
    expl: [
      { name: 'Trapnet', desc: 'Alonso casts a wide net over the target area, dealing Attack × 200%/220%/240%/260%/280% Area of Effect damage and immobilizing enemies for 1.5s.' },
      { name: 'Tidal Force', desc: 'Alonso shoots a harpoon with tsunami-like force at a target, dealing Attack × 50%/55%/60%/65%/70% Area of Effect damage.' },
      { name: 'Harpoon Blast', desc: "Alonso's heavy harpoon can really do some damage, stunning targets for 0.2/0.2/0.4/0.4/0.5s after every 8/7/7/6/5 strikes." }
    ],
    expd: [
      { name: 'Onslaught', desc: "Alonso attacks like the waves, granting a 40% chance of increasing all troops' Lethality by 10%/20%/30%/40%/50%." },
      { name: 'Iron Strength', desc: "Alonso's indomitable will grants all troops' attacks a 20% chance of reducing damage dealt by 10%/20%/30%/40%/50% for all enemy troops for 2 turns." },
      { name: 'Poison Harpoon', desc: "Alonso coats weapons with lethal toxins, granting all troops' attacks a 50% chance of dealing +10%/20%/30%/40%/50% more damage." }
    ],
    widget: {
      name: 'Captain Ahab',
      power: 270000, attack: 655, defense: 540, health: 4050, lethalityPct: 60.00, healthPct: 60.00,
      explSkill: {
        name: "Ocean's Bounty",
        desc: 'Alonso knows how to share the spoils of success, with his fresh fish meals healing your weakest hero by 5%/7.5%/10%/12.5%/15% with each basic attack.',
        levels: ['Heal Weakest Hero +5%', 'Heal Weakest Hero +7.5%', 'Heal Weakest Hero +10%', 'Heal Weakest Hero +12.5%', 'Heal Weakest Hero +15%']
      },
      expdSkill: {
        name: 'Harpoon Enhancement',
        desc: "Alonso has made some modifications to your troops' weapons, boosting Rally Squad Lethality by 5%/7.5%/10%/12.5%/15%.",
        levels: ['Rally Squad Lethality +5%', 'Rally Squad Lethality +7.5%', 'Rally Squad Lethality +10%', 'Rally Squad Lethality +12.5%', 'Rally Squad Lethality +15%']
      }
    }
  },
  philly: {
    subClass: 'Combat',
    maxStats: { attack: 2664, defense: 2220, health: 26640, troopAtkPct: 240.19, troopDefPct: 240.19 },
    expl: [
      { name: 'First Aid', desc: "Philly's advanced medical training immediately restores Health equal to her Attack × 200%/220%/240%/260%/280% to all friendly heroes." },
      { name: 'Restorative Hands', desc: 'A master of first aid on the point of death, Philly immediately restores Health equal to her Attack × 100%/110%/120%/130%/140% to the weakest friendly hero.' },
      { name: 'Paralytic Lotion', desc: 'Philly poisons the target, disabling the enemy for 1s while dealing Attack × 140%/154%/168%/182%/196% damage.' }
    ],
    expd: [
      { name: 'Vigor Tactics', desc: "Philly's secret remedy strengthens the soldiers, increasing Attack by 3%/6%/9%/12%/15% and Defense by 2%/4%/6%/8%/10% for all troops." },
      { name: 'Dosage Boost', desc: "Philly uses her secret tonic to enhance the warriors' strength, granting all troops' attacks a 25% chance of dealing +120%/140%/160%/180%/200% damage." },
      { name: 'Energizing Shot', desc: "Philly's special shot improves troops' focus, granting a 40% chance of reducing all troops' Damage Taken by 10%/20%/30%/40%/50%." }
    ],
    widget: {
      name: 'Pharmacologica',
      power: 270000, attack: 540, defense: 540, health: 5400, lethalityPct: 60.00, healthPct: 60.00,
      explSkill: {
        name: 'Extraction',
        desc: 'Philly has done much to raise the strength of her herbal skills, increasing their healing effects by 30%/40%/50%/60%/70%.',
        levels: ['Healing Effects +30%', 'Healing Effects +40%', 'Healing Effects +50%', 'Healing Effects +60%', 'Healing Effects +70%']
      },
      expdSkill: {
        name: 'First Aid Training',
        desc: "Philly imparts her basic first-aid and care techniques, increasing Defender Troops' Health by 5%/7.5%/10%/12.5%/15%.",
        levels: ['Defender Troops Health +5%', 'Defender Troops Health +7.5%', 'Defender Troops Health +10%', 'Defender Troops Health +12.5%', 'Defender Troops Health +15%']
      }
    }
  },
  flint: {
    subClass: 'Combat',
    maxStats: { attack: 2043, defense: 2664, health: 39960, troopAtkPct: 240.19, troopDefPct: 240.19 },
    expl: [
      { name: 'Fires of Vengeance', desc: "Flint's fire-breathing attack deals Attack × 60%/66%/72%/78%/84% damage every 0.5s and amplifies damage taken by the target by 10%/15%/20%/25%/30% for 2s." },
      { name: 'Incinerator', desc: "Pain only boosts Flint's potential. Flint immediately regains 20%/25%/30%/35%/40% of his max Health when Health is below 50%. Can only activate once per battle." },
      { name: 'Heat Diffusion', desc: "The warmth of Flint's fire represents hope in troubling times, boosting your heroes' Attack Speed by 3%/4%/5%/6%/7%." }
    ],
    expd: [
      { name: 'Pyromaniac', desc: "Every flame, no matter how small, can ignite a roaring fire. Flint increases his Infantry's Damage Dealt by 20%/40%/60%/80%/100%." },
      { name: 'Burning Resolve', desc: "Flint's fire not only dispels the cold but also ignites the passion for battle, increasing Attack by 5%/10%/15%/20%/25% for all troops." },
      { name: 'Immolation', desc: "Flint's flame of anger devours everything, increasing all troops' Lethality by 5%/10%/15%/20%/25%." }
    ],
    widget: {
      name: 'Dragonbane',
      power: 270000, attack: 414, defense: 540, health: 8100, lethalityPct: 60.00, healthPct: 60.00,
      explSkill: {
        name: 'Vengeful Task',
        desc: 'Once released, the fires of Flint\'s vengeance cannot be quenched, boosting Attack by 8%/12%/16%/20%/24% until the end of battle once "Incinerator" is triggered.',
        levels: ['Attack +8% (after Incinerator)', 'Attack +12% (after Incinerator)', 'Attack +16% (after Incinerator)', 'Attack +20% (after Incinerator)', 'Attack +24% (after Incinerator)']
      },
      expdSkill: {
        name: 'Dragonbreath',
        desc: "Flint fortifies his flamethrower for city defense, increasing Defender Troops' Attack by 5%/7.5%/10%/12.5%/15%.",
        levels: ['Defender Troops Attack +5%', 'Defender Troops Attack +7.5%', 'Defender Troops Attack +10%', 'Defender Troops Attack +12.5%', 'Defender Troops Attack +15%']
      }
    }
  },
  greg: {
    subClass: 'Combat',
    maxStats: { attack: 4045, defense: 3330, health: 24974, troopAtkPct: 290.23, troopDefPct: 290.23 },
    expl: [
      { name: 'Righteous Wind', desc: 'Summons a cage from the sky, dealing Attack × 160%/176%/192%/208%/224% damage to enemies within range and stunning them for 2s.' },
      { name: 'Poetic Justice', desc: "Puts an enemy target on trial and imposes punishment or gives commendation. Punishment deals damage equal to Greg's Attack × 220%/240%/260%/280%/300% to the target, whereas commendation restores Health equal to Greg's Attack × 50% for the target." },
      { name: 'Fair Judgment', desc: 'Let the enemies be severely punished for the crimes they have committed, increasing their damage taken by 10%/15%/20%/25%/30% for 3s.' }
    ],
    expd: [
      { name: 'Sword of Justice', desc: 'Greg transforms our troops into a relentless sword of justice, granting a 20% chance of increasing damage dealt by 8%/16%/24%/32%/40% for all troops for 3 turns.' },
      { name: 'Deterrence of Law', desc: "Greg uses the authority of the law to intimidate enemies, granting all troops' attacks a 20% chance of reducing damage dealt by 10%/20%/30%/40%/50% for all enemy troops for 2 turns." },
      { name: 'Law and Order', desc: "Greg's faith in law and order uplifts everyone, increasing Health by 5%/10%/15%/20%/25% for all troops." }
    ],
    widget: {
      name: 'State Edict',
      power: 315000, attack: 764, defense: 630, health: 4725, lethalityPct: 70.00, healthPct: 70.00,
      explSkill: {
        name: 'Courtroom Order',
        desc: 'Greg silences and prevents the target from using skills for 3s/3.5s/4s/4.5s/5s (skills already cast are not affected), dealing Attack × 220%/240%/260%/280%/300% damage.',
        levels: ['Silence 3s & Attack × 220%', 'Silence 3.5s & Attack × 240%', 'Silence 4s & Attack × 260%', 'Silence 4.5s & Attack × 280%', 'Silence 5s & Attack × 300%']
      },
      expdSkill: {
        name: 'Trumpet of Justice',
        desc: 'Greg mobilizes the army under the banner of justice and belief, increasing Rally Troop Health by 5%/7.5%/10%/12.5%/15%.',
        levels: ['Rally Troop Health +5%', 'Rally Troop Health +7.5%', 'Rally Troop Health +10%', 'Rally Troop Health +12.5%', 'Rally Troop Health +15%']
      }
    }
  },
  mia: {
    subClass: 'Combat',
    maxStats: { attack: 3330, defense: 3330, health: 33300, troopAtkPct: 290.23, troopDefPct: 290.23 },
    expl: [
      { name: "Fate's Finale", desc: "Mia throws a tarot card at enemies, dealing Attack × 270%/297%/324%/351%/378% damage, and can either reduce the target's Attack by 20% for 2s or stun the target for 1.5s." },
      { name: 'Bad Omen', desc: 'Mia curses an enemy target, dealing fluctuating damage based on a "base value" of Mia\'s Attack × 50%/55%/60%/65%/70%. The final damage dealt is a random figure ranging from 5% to 600% of the "base value".' },
      { name: 'Guardian of Destiny', desc: 'Mia protects the hero with the lowest remaining Health and restores Health based on a "base value" of Mia\'s Attack × 100%/110%/120%/130%/140%. The final Health restored is a random figure ranging from 5% to 400% of the "base value".' }
    ],
    expd: [
      { name: 'Bad Luck Streak', desc: "Grants all troops' attacks a 50% chance of cursing the target, increasing their damage taken by 10%/20%/30%/40%/50%." },
      { name: 'Lucky Charm', desc: "Mia brings good luck to our troops, granting all troops' attacks a 50% chance of dealing 10%/20%/30%/40%/50% more damage." },
      { name: 'Ritual Deciphering', desc: 'Mia foresees potential dangers before battle, granting a 40% chance of reducing damage taken by 10%/20%/30%/40%/50% for all troops.' }
    ],
    widget: {
      name: 'Fate Crystal',
      power: 315000, attack: 630, defense: 630, health: 6300, lethalityPct: 70.00, healthPct: 70.00,
      explSkill: {
        name: 'Vision of Truth',
        desc: 'Figures out the secret of fate through the crystal ball, increasing the upper limit and lower limit of all "fluctuating" skills of Mia by 30%/60%/90%/120%/150%.',
        levels: ['Fluctuating Limits +30%', 'Fluctuating Limits +60%', 'Fluctuating Limits +90%', 'Fluctuating Limits +120%', 'Fluctuating Limits +150%']
      },
      expdSkill: {
        name: 'Rally of Fate',
        desc: 'Mia divines the most advantageous moments for an assault, increasing Rally Troop Attack by 5%/7.5%/10%/12.5%/15%.',
        levels: ['Rally Troop Attack +5%', 'Rally Troop Attack +7.5%', 'Rally Troop Attack +10%', 'Rally Troop Attack +12.5%', 'Rally Troop Attack +15%']
      }
    }
  },
  logan: {
    subClass: 'Combat',
    maxStats: { attack: 2554, defense: 3330, health: 49950, troopAtkPct: 290.23, troopDefPct: 290.23 },
    expl: [
      { name: 'Fists of Destruction', desc: 'Smashes Fists of Steel on the ground, releasing a powerful blast that deals Attack × 120%/132%/144%/156%/168% damage to the target and reduces the Attack Speed of the target by 50% for 4s.' },
      { name: 'Power Suit', desc: "Logan's Power Suit provides extraordinary protection and has an 8%/10%/12%/14%/16% chance of increasing Defense by 8%/11%/14%/17%/20% when attacked for 2s up to 5 stacks." },
      { name: 'Blustery Strike', desc: 'Performs a powerful punch that comes with a freezing and blustery wind, dealing Attack × 80%/88%/96%/104%/112% damage to targets in a cone-shaped area with a 30% chance of stunning targets for 1s.' }
    ],
    expd: [
      { name: "Lion's Might", desc: "Logan overwhelms his enemies with a fierce presence, reducing all enemy troops' Attack by 4%/8%/12%/16%/20%." },
      { name: 'Lion Intimidation', desc: 'Logan intimidates his opponents with the ferocity of a lion, reducing damage taken by 4%/8%/12%/16%/20% for all troops.' },
      { name: 'Leader Inspiration', desc: 'Logan inspires everyone with his inherent leadership qualities, increasing Health by 5%/10%/15%/20%/25% for all troops.' }
    ],
    widget: {
      name: 'Fists of Steel',
      power: 315000, attack: 482, defense: 630, health: 9450, lethalityPct: 70.00, healthPct: 70.00,
      explSkill: {
        name: 'Enhanced Fists of Steel',
        desc: 'Modifies and upgrades Fists of Steel to make them more powerful and deal 10%/15%/20%/25%/30% more damage.',
        levels: ['Damage Dealt +10%', 'Damage Dealt +15%', 'Damage Dealt +20%', 'Damage Dealt +25%', 'Damage Dealt +30%']
      },
      expdSkill: {
        name: 'Strong Protection',
        desc: 'Logan defends the city with his mighty fists, increasing Defender Troop Defense by 5%/7.5%/10%/12.5%/15%.',
        levels: ['Defender Troop Defense +5%', 'Defender Troop Defense +7.5%', 'Defender Troop Defense +10%', 'Defender Troop Defense +12.5%', 'Defender Troop Defense +15%']
      }
    }
  },
  lynn: {
    subClass: 'Combat',
    maxStats: { attack: 4989, defense: 4106, health: 30802, troopAtkPct: 370.29, troopDefPct: 370.29 },
    expl: [
      { name: 'Hymn of Sidrak', desc: 'Lynn strikes a rousing battle hymn to uplift the troops, clearing all debuffs (Freeze, Stun, etc.) for all troops and increasing their Attack by 3%/4%/5%/6%/7% for 3s/3.5s/4s/4.5s/5s, during which they remain immune to all debuffs.' },
      { name: 'Lethal Finale', desc: 'Seizes the opportunity to fire a bullet with strong penetrating power, dealing Attack × 220%/240%/260%/280%/300% damage to enemies along the way.' },
      { name: 'Discordant Tune', desc: 'Lynn bewilders the enemies with a mysterious and strange tune, reducing Attack Speed by 1%/1.5%/2%/2.5%/3% and Healing effects by 40%/45%/50%/55%/60% for all enemy troops.' }
    ],
    expd: [
      { name: 'Song of Lion', desc: 'Lynn uplifts our troops with an enthusiastic rhythm, granting a 40% chance of increasing damage dealt by 10%/20%/30%/40%/50% for all troops.' },
      { name: 'Melancholic Ballad', desc: 'Lynn demoralizes the enemies with a somber tune, reducing damage dealt by 4%/8%/12%/16%/20% for all enemy troops.' },
      { name: 'Oonai Cadenza', desc: "Lynn harnesses the power of music to elevate troops' morale, increasing her Marksmen's Attack by 1%/2%/3%/4%/5% for every 3 attacks. Stackable and lasts until the end of the battle." }
    ],
    widget: {
      name: "Ella's Tear",
      power: 416250, attack: 1010, defense: 832, health: 6243, lethalityPct: 92.50, healthPct: 92.50,
      explSkill: {
        name: "Aira's Elegy",
        desc: 'Lynn increases Attack by 5%/7.5%/10%/12.5%/15% until the end of the battle after casting "Hymn of Sidrak".',
        levels: ['Attack +5% (after Hymn of Sidrak)', 'Attack +7.5% (after Hymn of Sidrak)', 'Attack +10% (after Hymn of Sidrak)', 'Attack +12.5% (after Hymn of Sidrak)', 'Attack +15% (after Hymn of Sidrak)']
      },
      expdSkill: {
        name: "Iranon's Determination",
        desc: "Lynn stirs the defenders with a nostalgic poem, increasing Defender Troops' Lethality by 5%/7.5%/10%/12.5%/15%.",
        levels: ['Defender Troops Lethality +5%', 'Defender Troops Lethality +7.5%', 'Defender Troops Lethality +10%', 'Defender Troops Lethality +12.5%', 'Defender Troops Lethality +15%']
      }
    }
  },
  reina: {
    subClass: 'Combat',
    maxStats: { attack: 4106, defense: 4106, health: 41070, troopAtkPct: 370.29, troopDefPct: 370.29 },
    expl: [
      { name: 'Phantom Assault', desc: 'Reina conjures an illusion to ambush enemy forces from behind, dealing Attack × 300%/330%/360%/390%/420% Area of Effect damage.' },
      { name: 'Vanishing Technique', desc: 'Reina has a 5%/10%/15%/20%/25% chance of confusing the opponent with Illusion and dodging the damage when receiving a Normal Attack.' },
      { name: 'Poison of Demon', desc: 'Reina inflicts Illusion on enemy targets (hero first), dealing damage equal to Attack × 100%/110%/120%/130%/140% and immobilizing them for 1.5s.' }
    ],
    expd: [
      { name: "Assassin's Instinct", desc: 'Reina targets enemy weak spots, increasing normal attack damage by 10%/15%/20%/25%/30% for all troops.' },
      { name: 'Swift Jive', desc: "Reina's adept leadership grants all troops a 4%/8%/12%/16%/20% chance of dodging normal attacks." },
      { name: 'Shadow Blade', desc: "With Reina's clever tactics, her Lancers have a 25% chance of performing an extra attack, dealing 120%/140%/160%/180%/200% damage." }
    ],
    widget: {
      name: 'Ninjaken - Raikiri',
      power: 416250, attack: 832, defense: 832, health: 8325, lethalityPct: 92.50, healthPct: 92.50,
      explSkill: {
        name: 'Silhouette Strike',
        desc: 'Reina has a 40% chance of throwing an extra kunai, dealing Attack × 25%/30%/35%/40%/45% damage with Normal Attack.',
        levels: ['40% Extra Kunai (Attack × 25%)', '40% Extra Kunai (Attack × 30%)', '40% Extra Kunai (Attack × 35%)', '40% Extra Kunai (Attack × 40%)', '40% Extra Kunai (Attack × 45%)']
      },
      expdSkill: {
        name: 'Fiery Invasion',
        desc: "Reina's unmatched precision increases Rally Troops' Lethality by 5%/7.5%/10%/12.5%/15%.",
        levels: ['Rally Troops Lethality +5%', 'Rally Troops Lethality +7.5%', 'Rally Troops Lethality +10%', 'Rally Troops Lethality +12.5%', 'Rally Troops Lethality +15%']
      }
    }
  },
  ahmose: {
    subClass: 'Combat',
    maxStats: { attack: 3150, defense: 4106, health: 61604, troopAtkPct: 370.29, troopDefPct: 370.29 },
    expl: [
      { name: "Cthugha's Protection", desc: 'Ahmose wields his robust shield, entering an invulnerable state (unable to move or cast skills, immune to control effects) and reducing damage taken by 30%/40%/50%/60%/70% for nearby friendly troops for 2s.' },
      { name: 'Daybreak Knife', desc: "Ahmose pierces the enemies at the front with a sharp spear, dealing Attack × 70%/77%/84%/91%/98% damage, tearing apart the enemy's defense, and making enemies take 20% more damage for the next 2s." },
      { name: 'Ancestral Blessing', desc: 'The energy of Fire Crystal, which is akin to the blessing of ancestors, heals Ahmose\'s wounds. After casting "Cthugha\'s Protection", Ahmose recovers Attack × 30%/33%/36%/39%/42% Health for 5s.' }
    ],
    expd: [
      { name: 'Viper Formation', desc: 'Ahmose revives the lost art of ancient guardians. His Infantry pauses the attack once every four times, reducing damage taken by Lancers and Marksmen by 10%/15%/20%/25%/30% and Infantry by 10%/25%/40%/55%/70% for 2 turns.' },
      { name: 'Prayer of Flame', desc: 'Ahmose amplifies the combat spirit of friendly Infantry with the power of the Fire Crystal, increasing their damage dealt by 20%/40%/60%/80%/100%.' },
      { name: 'Blade of Light', desc: "Ahmose infuses friendly Infantry's weapons with the essence of Fire Crystals, increasing his Infantry's damage per attack by 12%/24%/36%/48%/60% and the target's damage taken by 5%/10%/15%/20%/25% for 1 turn." }
    ],
    widget: {
      name: "Guardian's Relic",
      power: 416250, attack: 638, defense: 832, health: 12487, lethalityPct: 92.50, healthPct: 92.50,
      explSkill: {
        name: 'Unyielding Determination',
        desc: "Ahmose imbues allies with steadfast conviction, increasing Attack by 30%/33%/36%/39%/42% for friendly troops under Cthugha's Protection for 2.5s.",
        levels: ["Attack +30% (under Cthugha's Protection)", "Attack +33% (under Cthugha's Protection)", "Attack +36% (under Cthugha's Protection)", "Attack +39% (under Cthugha's Protection)", "Attack +42% (under Cthugha's Protection)"]
      },
      expdSkill: {
        name: 'Oath of Guardian',
        desc: "Ahmose fortifies the city with the resolve of a guardian, increasing Defender Troops' Health by 5%/7.5%/10%/12.5%/15%.",
        levels: ['Defender Troops Health +5%', 'Defender Troops Health +7.5%', 'Defender Troops Health +10%', 'Defender Troops Health +12.5%', 'Defender Troops Health +15%']
      }
    }
  },
  gwen: {
    subClass: 'Combat',
    maxStats: { attack: 5987, defense: 4928, health: 36962, troopAtkPct: 444.35, troopDefPct: 444.35 },
    expl: [
      { name: 'Salvo', desc: "Gwen unleashes a devastating salvo against enemies at the rear (heroes first), dealing Attack × 180%/198%/216%/234%/252% Area of Effect damage. Shockwaves also decrease the target's Attack Speed by 50% for 2s." },
      { name: 'Sky Sniper', desc: 'Gwen unleashes a devastating air-assisted precision strike against the target (heroes first), dealing Attack × 100%/110%/120%/130%/140% damage with a 50% chance of dealing double damage.' },
      { name: 'Hellfire', desc: 'Gwen launches an incendiary grenade to burn all enemy targets in the area, dealing Attack × 35%/38.5%/42%/45.5%/49% damage per second for 3s.' }
    ],
    expd: [
      { name: 'Eagle Vision', desc: "Gwen provides unfettered vision of enemy weakpoints during flights, increasing the target's Damage Taken by 5%/10%/15%/20%/25%." },
      { name: 'Air Dominance', desc: 'Gwen dominates the skies, dealing 20%/40%/60%/80%/100% extra damage once every 5 attacks and granting 5%/7.5%/10%/12.5%/15% extra damage to the next attack from any source.' },
      { name: 'Blastmaster', desc: 'Gwen equips her troops with grenades, dealing 10%/20%/30%/40%/50% extra damage to all enemies once every 4 attacks.' }
    ],
    widget: {
      name: 'Wings of Hope',
      power: 499500, attack: 1212, defense: 999, health: 7492, lethalityPct: 111.00, healthPct: 111.00,
      explSkill: {
        name: 'Fire Support Unit',
        desc: "Gwen's automated secondary weapon attacks a random target on skill cast (heroes first), dealing Attack × 50%/55%/60%/65%/70% damage.",
        levels: ['Attack × 50% on Skill Cast', 'Attack × 55% on Skill Cast', 'Attack × 60% on Skill Cast', 'Attack × 65% on Skill Cast', 'Attack × 70% on Skill Cast']
      },
      expdSkill: {
        name: 'Marauder',
        desc: "Gwen uses her expertise in offensive tactics, boosting Rally Troops' Lethality by 5%/7.5%/10%/12.5%/15%.",
        levels: ['Rally Troops Lethality +5%', 'Rally Troops Lethality +7.5%', 'Rally Troops Lethality +10%', 'Rally Troops Lethality +12.5%', 'Rally Troops Lethality +15%']
      }
    }
  },
  norah: {
    subClass: 'Combat',
    maxStats: { attack: 4928, defense: 4928, health: 49284, troopAtkPct: 444.35, troopDefPct: 444.35 },
    expl: [
      { name: 'Barrage', desc: 'Norah unleashes a 5-grenade cascade against random targets (heroes first), dealing Attack × 60%/66%/72%/78%/84% Area of Effect damage.' },
      { name: 'Flashbang', desc: 'Norah throws a flashbang, dealing Attack × 50%/55%/60%/65%/70% damage and stunning the target for 1.5s.' },
      { name: 'Valkyrie Cry', desc: 'Norah blitzes the enemy, boosting all Troops Attack by 3%/3.5%/4%/4.5%/5%.' }
    ],
    expd: [
      { name: 'Combined Arms', desc: 'Norah is well trained in combined arms tactics, decreasing Damage Taken by 3%/6%/9%/12%/15% and boosting Damage Dealt by 3%/6%/9%/12%/15% for Infantry and Marksmen.' },
      { name: 'Sneak Strike', desc: 'Norah has an eye for weaknesses, granting her Lancers a 20% chance of dealing 20%/40%/60%/80%/100% extra damage to all enemies on attack.' },
      { name: 'Momentum', desc: "Norah motivates our troops, increasing all troops' Damage Dealt by 5%/10%/15%/20%/25% and reducing their Damage Taken by 5%/10%/15%/20%/25% every 5 attacks made by Lancers for 2 turns." }
    ],
    widget: {
      name: 'Snow Cruiser',
      power: 499500, attack: 999, defense: 999, health: 9990, lethalityPct: 111.00, healthPct: 111.00,
      explSkill: {
        name: 'Disruptor',
        desc: 'Norah improves her Barrage grenades, granting a 25%/27.5%/30%/32.5%/35% chance of stunning the target for 0.6s/0.7s/0.8s/0.9s/1s.',
        levels: ['25% Stun (0.6s)', '27.5% Stun (0.7s)', '30% Stun (0.8s)', '32.5% Stun (0.9s)', '35% Stun (1s)']
      },
      expdSkill: {
        name: 'True Grit',
        desc: "Norah inspires others with her courage under fire, boosting Defender Troops' Defense by 5%/7.5%/10%/12.5%/15%.",
        levels: ['Defender Troops Defense +5%', 'Defender Troops Defense +7.5%', 'Defender Troops Defense +10%', 'Defender Troops Defense +12.5%', 'Defender Troops Defense +15%']
      }
    }
  },
  hector: {
    subClass: 'Combat',
    maxStats: { attack: 3780, defense: 4928, health: 73926, troopAtkPct: 444.35, troopDefPct: 444.35 },
    expl: [
      { name: 'Sword Whirlwind', desc: 'Hector unleashes a whirlwind of swordplay, increasing Attack Speed by 80%/90%/100%/110%/120% and becoming immune to Freeze, Stun, and other control effects for 4s.' },
      { name: 'Desperado', desc: 'Hector thrives with danger, reducing Damage Taken by 20%/30%/40%/50%/60% under 50% Health.' },
      { name: 'Adrenaline Surge', desc: "Mortal peril is a powerful elixir to Hector's battle-hardened will. Hector gains +16%/24%/32%/40%/48% Attack under 50% Health." }
    ],
    expd: [
      { name: 'Survival Instincts', desc: "A seasoned warrior with an uncanny knack for reading the battlefield, Hector's presence has a 40% chance of reducing damage taken by 10%/20%/30%/40%/50% for all troops." },
      { name: 'Rampant', desc: "Hector excels at raiding fortified positions with well-coordinated Marksmen, increasing Infantry's Damage Dealt by 100%/125%/150%/175%/200% and Marksmen's Damage Dealt by 20%/40%/60%/80%/100%. Effective for 10 attacks, with each attack's damage boost being 85% of the previous one." },
      { name: 'Blitz', desc: 'Hector has mastered offensive strategy, granting a 25% chance of dealing 120%/140%/160%/180%/200% damage on attack.' }
    ],
    widget: {
      name: 'Steel Fangs',
      power: 499500, attack: 765, defense: 999, health: 14985, lethalityPct: 111.00, healthPct: 111.00,
      explSkill: {
        name: "Reaper's Embrace",
        desc: "The heat of battle reforges a warrior's spirit, extending Hector's Sword Whirlwind by 1.5s and restoring Hector's Health by 7%/9%/11%/13%/15% of damage dealt.",
        levels: ['+1.5s & Heal 7% of Damage', '+1.5s & Heal 9% of Damage', '+1.5s & Heal 11% of Damage', '+1.5s & Heal 13% of Damage', '+1.5s & Heal 15% of Damage']
      },
      expdSkill: {
        name: 'Goliath',
        desc: "Hector excels at using terrain against attackers, increasing Defender Troops' Attack by 5%/7.5%/10%/12.5%/15%.",
        levels: ['Defender Troops Attack +5%', 'Defender Troops Attack +7.5%', 'Defender Troops Attack +10%', 'Defender Troops Attack +12.5%', 'Defender Troops Attack +15%']
      }
    }
  }
});
