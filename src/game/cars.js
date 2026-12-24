/**
 * 100 Unlockable 3D Getaway Cars — priced from FREE (0) up to 1,000 Coins,
 * with shared price tiers, 6 body styles, 5 wing styles, 4 paint finishes,
 * racing stripes, carbon roofs, underglow accents, and scaling performance stats.
 */

// Default initial Christmas event flag (live toggles managed via src/game/events.js & Admin Controls!)
export const CHRISTMAS_EVENT = true;

const RAW_CARS = [
  // ================= TIER 1: STREET (18 cars, 0 – 80 coins) =================
  ['crimson_gt', 'Crimson GT', 'Balanced street coupe', 'Street', 0, 0xc20f28, 0xdce4f0, 0xd91c2b, 0x00d9ff, 'coupe', 'gt', 'metallic', null, false, null],
  ['cobalt_sprint', 'Cobalt Sprint', 'Nimble alley runner', 'Street', 20, 0x1b4fb8, 0xd8e0ec, 0xffbe2e, 0x3b8dff, 'coupe', 'lip', 'metallic', null, false, null],
  ['ash_drifter', 'Ash Drifter', 'Matte grey street tuner', 'Street', 20, 0x4b5362, 0x1a1e26, 0xff2a4b, 0x00e5ff, 'coupe', 'lip', 'matte', null, false, null],
  ['citrus_pulse', 'Citrus Pulse', 'High-vis yellow coupe', 'Street', 25, 0xe8b914, 0x20242c, 0x181c24, 0xffe066, 'coupe', 'gt', 'metallic', 0x151820, false, null],
  ['mint_runner', 'Mint Runner', 'Fresh turquoise cruiser', 'Street', 25, 0x14a88b, 0xe8eef8, 0xff4260, 0x38ffc8, 'roadster', 'lip', 'metallic', null, false, null],
  ['copper_fox', 'Copper Fox', 'Burnished copper GT', 'Street', 35, 0xb85322, 0xd8d0c0, 0xff6b2b, 0xff9442, 'gt', 'none', 'metallic', null, false, null],
  ['plum_shadow', 'Plum Shadow', 'Deep violet midnight coupe', 'Street', 35, 0x561b7a, 0xd4dcf0, 0xe052ff, 0xb55cff, 'coupe', 'lip', 'metallic', null, false, 0x8c2eff],
  ['ivory_cruiser', 'Ivory Cruiser', 'Clean pearl street coupe', 'Street', 45, 0xe4e8f0, 0x2a303c, 0xd91c2b, 0x62d8ff, 'gt', 'lip', 'pearl', 0x1b202b, false, null],
  ['forest_dash', 'Forest Dash', 'British racing green coupe', 'Street', 45, 0x124d2c, 0xd4b056, 0xd4b056, 0x44ff99, 'gt', 'none', 'metallic', null, false, null],
  ['midnight_viper', 'Midnight Viper', 'Razor-sharp cornering', 'Street', 50, 0x1244b8, 0xe6be5c, 0xffb82e, 0x3b8dff, 'coupe', 'lip', 'metallic', null, false, 0x2277ff],
  ['scarlet_flash', 'Scarlet Flash', 'Twin-stripe street racer', 'Street', 50, 0xd91e36, 0xeef2f8, 0xffbe2e, 0xff5a36, 'coupe', 'gt', 'metallic', 0xf2f5fa, false, null],
  ['graphite_edge', 'Graphite Edge', 'Stealth charcoal tuner', 'Street', 60, 0x2a303b, 0xb8c4d8, 0x00e5ff, 0x00e5ff, 'coupe', 'gt', 'matte', null, true, 0x00d9ff],
  ['tangerine_rush', 'Tangerine Rush', 'Punchy orange hatchback GT', 'Street', 60, 0xf26419, 0x1c2028, 0xffbe2e, 0xff8c24, 'coupe', 'gt', 'metallic', 0x14171f, false, null],
  ['skyline_breeze', 'Skyline Breeze', 'Glacier blue street coupe', 'Street', 60, 0x2b95d6, 0xf0f4fc, 0xff2a4b, 0x66e0ff, 'roadster', 'lip', 'metallic', null, false, null],
  ['burgundy_velvet', 'Burgundy Velvet', 'Wine-red grand tourer', 'Street', 70, 0x6b1024, 0xd8c698, 0xff3850, 0xff5277, 'gt', 'lip', 'metallic', null, false, null],
  ['olive_tactical', 'Olive Tactical', 'Matte military street spec', 'Street', 70, 0x455233, 0x181c1a, 0xff9f1c, 0xb8ff4d, 'muscle', 'lip', 'matte', null, true, null],
  ['neon_lime_r', 'Neon Lime R', 'Electric green tuner', 'Street', 80, 0x6cd614, 0x191d24, 0x6cd614, 0x80ff38, 'coupe', 'tall', 'metallic', 0x15181f, true, 0x55ff22],
  ['rose_quartz', 'Rose Quartz', 'Metallic pink night drifter', 'Street', 80, 0xd6387c, 0xeaf0fa, 0xff66aa, 0xff5ca8, 'roadster', 'gt', 'pearl', null, false, 0xff3b9a],

  // ================= TIER 2: SPORT (18 cars, 100 – 200 coins) =================
  ['azure_blade', 'Azure Blade', 'Sharp blue track coupe', 'Sport', 100, 0x0e62c8, 0xe8eef8, 0x00e5ff, 0x00d9ff, 'coupe', 'gt', 'metallic', 0xf2f6fc, true, null],
  ['obsidian_s', 'Obsidian S', 'Gloss black street outlaw', 'Sport', 100, 0x10131a, 0xc8d2e2, 0xff1e3c, 0xff2a4b, 'coupe', 'gt', 'metallic', null, false, 0xff1e3c],
  ['solar_flare', 'Solar Flare', 'Blazing yellow-gold coupe', 'Sport', 100, 0xf2a614, 0x1c202a, 0xff3850, 0xffc83d, 'coupe', 'gt', 'metallic', 0x141720, true, null],
  ['sunset_stallion', 'Sunset Stallion', 'Widebody muscle powerhouse', 'Sport', 120, 0xe85814, 0x222630, 0xff5a00, 0xff8c24, 'muscle', 'tall', 'metallic', 0x161922, false, null],
  ['teal_vortex', 'Teal Vortex', 'Ocean-metallic sport GT', 'Sport', 120, 0x0d7a82, 0xe2eaf5, 0x00ffd0, 0x00f0d4, 'gt', 'gt', 'metallic', null, true, 0x00e5cc],
  ['ruby_gt_r', 'Ruby GT-R', 'Deep ruby aero coupe', 'Sport', 120, 0x9e0b22, 0xe6be5c, 0xffbe2e, 0xff4060, 'coupe', 'tall', 'metallic', null, true, null],
  ['silver_arrow', 'Silver Arrow', 'Brushed aluminum precision', 'Sport', 140, 0xb8c2d0, 0x222834, 0xff2a4b, 0x70d8ff, 'gt', 'lip', 'chrome', null, true, null],
  ['indigo_drift', 'Indigo Drift', 'Deep purple-blue canyon carver', 'Sport', 140, 0x2a1f8c, 0xdbe4f4, 0x55aaff, 0x6677ff, 'coupe', 'tall', 'metallic', 0x66aaff, false, 0x4466ff],
  ['desert_storm', 'Desert Storm', 'Matte sand desert runner', 'Sport', 140, 0xb89b6e, 0x1c1e24, 0xff6b2b, 0xffb84d, 'muscle', 'lip', 'matte', 0x181a20, true, null],
  ['frost_bite', 'Frost Bite', 'Icy white & cyan sport spec', 'Sport', 160, 0xdce8f8, 0x1e2838, 0x00e5ff, 0x44eeff, 'coupe', 'gt', 'pearl', 0x00c8ff, true, 0x00d9ff],
  ['crimson_fang', 'Crimson Fang', 'Matte red aggressive coupe', 'Sport', 160, 0xb51224, 0x151820, 0xffbe2e, 0xff3b3b, 'muscle', 'tall', 'matte', 0x12151c, true, null],
  ['emerald_spark', 'Emerald Spark', 'Bright green turbo roadster', 'Sport', 160, 0x169c4b, 0xeef2fa, 0xffbe2e, 0x38ff88, 'roadster', 'gt', 'metallic', null, false, 0x22ee66],
  ['bronze_titan', 'Bronze Titan', 'Heavyweight metallic GT', 'Sport', 180, 0x7a4e26, 0xd6b87c, 0xff9f1c, 0xffaa44, 'gt', 'lip', 'metallic', null, true, null],
  ['magenta_rush', 'Magenta Rush', 'Neon magenta street beast', 'Sport', 180, 0xb8146e, 0x1c202a, 0xff44aa, 0xff33bb, 'coupe', 'tall', 'metallic', null, true, 0xff2299],
  ['steel_falcon', 'Steel Falcon', 'Gunmetal twin-turbo coupe', 'Sport', 180, 0x465266, 0xdde5f2, 0xff3b4e, 0x55ccff, 'gt', 'gt', 'metallic', 0xdde5f2, false, null],
  ['cobalt_gt', 'Cobalt GT', 'Track-tuned sapphire coupe', 'Sport', 200, 0x0c44a6, 0xf0f4fc, 0xff2a4b, 0x2299ff, 'coupe', 'tall', 'metallic', 0xf0f4fc, true, 0x1177ff],
  ['amber_wasp', 'Amber Wasp', 'Black-striped yellow stinger', 'Sport', 200, 0xf2b705, 0x16181f, 0xf2b705, 0xffd24d, 'roadster', 'tall', 'metallic', 0x14161c, true, 0xffbb00],
  ['midnight_jade', 'Midnight Jade', 'Dark teal stealth cruiser', 'Sport', 200, 0x0b4a4a, 0xc8d4e0, 0x00ffaa, 0x00e5b8, 'gt', 'gt', 'metallic', null, true, 0x00ccaa],

  // ================= TIER 3: MUSCLE & WIDEBODY (18 cars, 225 – 350 coins) =================
  ['emerald_phantom', 'Emerald Phantom', 'Low-slung track hypercar', 'Muscle', 225, 0x0b7a48, 0xcbd4e0, 0x20ff88, 0x00ffaa, 'hyper', 'gt', 'metallic', null, true, 0x00e577],
  ['iron_bull', 'Iron Bull', 'Widebody gunmetal bruiser', 'Muscle', 225, 0x323844, 0x14171e, 0xff3838, 0xff6b2b, 'muscle', 'lip', 'matte', 0xd92030, false, null],
  ['inferno_v8', 'Inferno V8', 'Molten red-orange muscle car', 'Muscle', 225, 0xd93414, 0x1a1e26, 0xffbe2e, 0xff5a14, 'muscle', 'gt', 'metallic', 0x14161c, true, null],
  ['thunder_gt', 'Thunder GT', 'Electric blue widebody', 'Muscle', 250, 0x1452d6, 0xe8effa, 0x00e5ff, 0x33aaff, 'muscle', 'tall', 'metallic', 0xeef4ff, false, 0x2288ff],
  ['black_panther', 'Black Panther', 'Matte black gold-rim muscle', 'Muscle', 250, 0x11141b, 0xdcb242, 0xdcb242, 0xffbe2e, 'muscle', 'lip', 'matte', 0xdcb242, false, null],
  ['venom_green', 'Venom Green', 'Toxic green widebody monster', 'Muscle', 250, 0x36b818, 0x161a22, 0x55ff22, 0x66ff33, 'muscle', 'tall', 'metallic', 0x12151c, true, 0x33ee11],
  ['white_rhino', 'White Rhino', 'Glacier widebody charger', 'Muscle', 275, 0xe8eef6, 0x1a1e26, 0xff2238, 0x55d8ff, 'muscle', 'gt', 'pearl', 0x1a1e28, true, null],
  ['copper_viper', 'Copper Viper', 'Metallic bronze widebody', 'Muscle', 275, 0x9c481c, 0x1a1c22, 0xff8822, 0xff8c33, 'muscle', 'tall', 'metallic', 0x181a20, true, null],
  ['royal_amethyst', 'Royal Amethyst', 'Deep purple muscle king', 'Muscle', 275, 0x4b148c, 0xe6be5c, 0xc866ff, 0xaa44ff, 'muscle', 'gt', 'metallic', 0xe6be5c, false, 0x8833ff],
  ['chrome_bandit', 'Chrome Bandit', 'Mirror-chrome getaway muscle', 'Muscle', 300, 0xd0daea, 0x1c202a, 0xff1e3c, 0x88e8ff, 'muscle', 'lip', 'chrome', null, true, null],
  ['hellfire_rs', 'Hellfire RS', 'Crimson twin-wing muscle', 'Muscle', 300, 0xb80e20, 0x181b22, 0xffbe2e, 0xff4500, 'muscle', 'twin', 'metallic', 0x14161c, true, 0xff2200],
  ['glacial_wolf', 'Glacial Wolf', 'Silver-blue widebody GT', 'Muscle', 300, 0x7ea6d6, 0xf2f6fc, 0x2288ff, 0x66ccff, 'gt', 'gt', 'metallic', 0xf2f6fc, true, null],
  ['sunburst_v10', 'Sunburst V10', 'Bright golden-orange muscle', 'Muscle', 325, 0xf08c14, 0x1c2028, 0xff2a4b, 0xffaa22, 'muscle', 'tall', 'metallic', 0x14161c, true, null],
  ['shadow_reaper', 'Shadow Reaper', 'Stealth black crimson glow', 'Muscle', 325, 0x0d1016, 0x242a36, 0xff1133, 0xff1e3c, 'muscle', 'twin', 'matte', 0xb80e24, true, 0xff1133],
  ['mint_fury', 'Mint Fury', 'Seafoam widebody track spec', 'Muscle', 325, 0x1cc498, 0x181c24, 0x00ffcc, 0x22ffbb, 'muscle', 'tall', 'metallic', 0x141820, true, 0x00e5aa],
  ['pearl_interceptor', 'Pearl Ghost', 'Stealth carbon aero racer', 'Muscle', 350, 0xedf2fa, 0x1b202b, 0xff1e3c, 0xa65cff, 'hyper', 'tall', 'pearl', null, true, 0x8855ff],
  ['crimson_baron', 'Crimson Baron', 'Wine-red chrome-rim muscle', 'Muscle', 350, 0x7a0d22, 0xe8eef8, 0xff3355, 0xff4466, 'gt', 'tall', 'metallic', 0xe8eef8, false, null],
  ['cobalt_bruiser', 'Cobalt Bruiser', 'Heavy metallic blue muscle', 'Muscle', 350, 0x103896, 0xe6be5c, 0xffbe2e, 0x3399ff, 'muscle', 'twin', 'metallic', 0xe6be5c, true, 0x1166ff],

  // ================= TIER 4: SUPERCARS (18 cars, 400 – 575 coins) =================
  ['rosso_corsa', 'Rosso Corsa', 'Italian red mid-engine icon', 'Super', 400, 0xd41224, 0xdde5f2, 0xffbe2e, 0xff4422, 'hyper', 'gt', 'metallic', null, true, null],
  ['giallo_modena', 'Giallo Modena', 'Canary yellow exotic supercar', 'Super', 400, 0xf5c414, 0x1a1e26, 0xff2233, 0xffe055, 'hyper', 'gt', 'metallic', null, true, null],
  ['nero_diablo', 'Nero Diablo', 'Pitch black Italian devil', 'Super', 400, 0x0c0f15, 0xd8a832, 0xff2233, 0xff3311, 'hyper', 'tall', 'metallic', null, true, 0xff2200],
  ['cyan_mirage', 'Cyan Mirage', 'Electric cyan aerodynamic blade', 'Super', 425, 0x00a8d6, 0xf0f5fc, 0x00f0ff, 0x00e5ff, 'hyper', 'gt', 'metallic', null, true, 0x00d9ff],
  ['lime_huracan', 'Lime Huracan', 'Acid green wedge supercar', 'Super', 425, 0x74d914, 0x181c24, 0x74d914, 0x88ff22, 'hyper', 'tall', 'metallic', null, true, 0x66ff11],
  ['papaya_spark', 'Papaya Spark', 'McLaren-inspired orange exotic', 'Super', 425, 0xf56a14, 0x1b202a, 0xff7722, 0xff8822, 'hyper', 'gt', 'metallic', 0x161a22, true, null],
  ['violet_spectre', 'Violet Spectre', 'Ultraviolet supercar coupe', 'Super', 450, 0x6a14c8, 0xe4ecfa, 0xcc55ff, 0xbb44ff, 'hyper', 'tall', 'metallic', null, true, 0x9933ff],
  ['arctic_falcon', 'Arctic Falcon', 'Matte white stealth exotic', 'Super', 450, 0xe2eaf6, 0x161a24, 0x00c8ff, 0x44e0ff, 'hyper', 'twin', 'matte', 0x161a24, true, 0x00c8ff],
  ['cobalt_spyder', 'Cobalt Spyder', 'Open-top blue super-roadster', 'Super', 450, 0x124ed6, 0xe8effa, 0xffbe2e, 0x2299ff, 'roadster', 'gt', 'metallic', 0xe8effa, false, 0x2288ff],
  ['gold_apex', '24K Apex', 'Liquid gold getaway supercar', 'Super', 500, 0xe2af28, 0x161922, 0xff2a4b, 0xffe066, 'hyper', 'tall', 'metallic', null, true, 0xffc822],
  ['ruby_valkyrie', 'Ruby Valkyrie', 'Deep candy-red twin-wing exotic', 'Super', 500, 0xa60822, 0xdcb448, 0xff2a4b, 0xff3355, 'hyper', 'twin', 'metallic', 0xdcb448, true, 0xff1144],
  ['emerald_cobra', 'Emerald Cobra', 'Chrome-green track exotic', 'Super', 500, 0x0e8c54, 0x181c24, 0x22ff88, 0x22ff99, 'hyper', 'twin', 'chrome', null, true, 0x00ee77],
  ['titanium_gt', 'Titanium GT', 'Liquid titanium grand supercar', 'Super', 525, 0x8e9bb0, 0x1b202c, 0xff3b4e, 0x70d8ff, 'gt', 'tall', 'chrome', 0x161a22, true, null],
  ['sunset_spyder', 'Sunset Spyder', 'Pearl peach-orange roadster', 'Super', 525, 0xf27438, 0xf2f6fc, 0xffbe2e, 0xff9444, 'roadster', 'gt', 'pearl', null, false, 0xff6622],
  ['midnight_storm', 'Midnight Storm', 'Deep navy lightning supercar', 'Super', 525, 0x0d1f5c, 0x00d9ff, 0x00e5ff, 0x00d9ff, 'hyper', 'twin', 'metallic', 0x00d9ff, true, 0x00bbff],
  ['rose_gold_gt', 'Rose Gold GT', 'Metallic rose-gold exotic', 'Super', 575, 0xd4847a, 0x1c1e26, 0xff6688, 0xff99aa, 'hyper', 'gt', 'chrome', null, true, 0xff7788],
  ['stealth_carbon', 'Stealth Carbon', 'Full matte-carbon track weapon', 'Super', 575, 0x181c24, 0x2c3442, 0xff1e3c, 0xff3344, 'hyper', 'twin', 'matte', 0xd91c2b, true, 0xff1e3c],
  ['sapphire_crown', 'Sapphire Crown', 'Chrome-blue luxury supercar', 'Super', 575, 0x1866e0, 0xf4f8ff, 0xffbe2e, 0x44aaff, 'hyper', 'tall', 'chrome', null, true, 0x2288ff],

  // ================= TIER 5: TRACK HYPERCARS (18 cars, 600 – 850 coins) =================
  ['hyper_nova', 'Hyper Nova', 'Prototype Le Mans wedge', 'Hyper', 600, 0xd91e36, 0xf0f4fc, 0xffbe2e, 0xff5522, 'prototype', 'twin', 'metallic', 0xf0f4fc, true, 0xff3322],
  ['cyber_volt', 'Cyber Volt', 'Neon cyan prototype racer', 'Hyper', 600, 0x0c243b, 0x00f0ff, 0x00f0ff, 0x00f0ff, 'prototype', 'twin', 'metallic', 0x00f0ff, true, 0x00e5ff],
  ['acid_mantis', 'Acid Mantis', 'Radioactive green prototype', 'Hyper', 600, 0x52e014, 0x141820, 0x66ff22, 0x77ff33, 'prototype', 'twin', 'metallic', 0x141820, true, 0x44ff11],
  ['solar_eclipse', 'Solar Eclipse', 'Matte black & solar orange', 'Hyper', 650, 0x12151c, 0xff6b14, 0xff6b14, 0xff7722, 'prototype', 'twin', 'matte', 0xff6b14, true, 0xff5500],
  ['quicksilver_x', 'Quicksilver X', 'Mirror silver track prototype', 'Hyper', 650, 0xdce6f5, 0x1a202c, 0x00d9ff, 0x88e8ff, 'prototype', 'twin', 'chrome', 0x161a24, true, 0x44ccff],
  ['crimson_zenith', 'Crimson Zenith', 'Chrome crimson hypercar', 'Hyper', 650, 0xc80e28, 0x181c24, 0xffbe2e, 0xff3344, 'hyper', 'twin', 'chrome', null, true, 0xff1133],
  ['plasma_violet', 'Plasma Violet', 'Electric purple prototype', 'Hyper', 700, 0x5e14d6, 0xe8effa, 0xd455ff, 0xcc44ff, 'prototype', 'twin', 'chrome', 0xd455ff, true, 0xaa22ff],
  ['glacier_apex', 'Glacier Apex', 'Pearl ice track hypercar', 'Hyper', 700, 0xf0f6ff, 0x182030, 0x2288ff, 0x66eeff, 'prototype', 'twin', 'pearl', 0x2288ff, true, 0x33aaff],
  ['amber_phoenix', 'Amber Phoenix', 'Blazing bronze-gold prototype', 'Hyper', 700, 0xe87a14, 0xffe070, 0xffaa22, 0xffbb33, 'prototype', 'twin', 'chrome', 0x181c24, true, 0xff8800],
  ['venom_eclipse', 'Venom Eclipse', 'Dark emerald carbon prototype', 'Hyper', 750, 0x084a32, 0x22ff88, 0x22ff88, 0x00ffaa, 'prototype', 'twin', 'metallic', 0x22ff88, true, 0x00ff88],
  ['magenta_comet', 'Magenta Comet', 'Hot pink chrome hypercar', 'Hyper', 750, 0xe01880, 0xf4f8ff, 0xff55bb, 0xff44aa, 'prototype', 'twin', 'chrome', null, true, 0xff2299],
  ['cobalt_phantom', 'Cobalt Phantom', 'Deep blue twin-wing prototype', 'Hyper', 750, 0x0c34a6, 0x66ccff, 0x00e5ff, 0x22aaff, 'prototype', 'twin', 'chrome', 0x66ccff, true, 0x1188ff],
  ['golden_cobra', 'Golden Cobra', 'Matte gold & black prototype', 'Hyper', 800, 0xd4a020, 0x14171f, 0xff2238, 0xffd24d, 'prototype', 'twin', 'matte', 0x14171f, true, 0xffbb11],
  ['blood_moon', 'Blood Moon', 'Deep dark crimson prototype', 'Hyper', 800, 0x6e0614, 0xff2a4b, 0xff2a4b, 0xff1e3c, 'prototype', 'twin', 'metallic', 0xff2a4b, true, 0xff0022],
  ['titanium_wraith', 'Titanium Wraith', 'Stealth silver-grey prototype', 'Hyper', 800, 0x66748a, 0x00e5ff, 0x00e5ff, 0x44eeff, 'prototype', 'twin', 'matte', 0x00e5ff, true, 0x00d9ff],
  ['neon_ronin', 'Neon Ronin', 'Midnight cyber-pink prototype', 'Hyper', 850, 0x141226, 0xff2a85, 0x00f0ff, 0xff33aa, 'prototype', 'twin', 'metallic', 0xff2a85, true, 0xff2288],
  ['emerald_emperor', 'Emerald Emperor', 'Mirror jade gold-rim prototype', 'Hyper', 850, 0x0ca65e, 0xe6be5c, 0xffbe2e, 0x22ff99, 'prototype', 'twin', 'chrome', 0xe6be5c, true, 0x00ff77],
  ['white_lightning', 'White Lightning', 'Blinding pearl gold prototype', 'Hyper', 850, 0xf7faff, 0xe6be5c, 0xffbe2e, 0xffe478, 'prototype', 'twin', 'pearl', 0xe6be5c, true, 0xffdd55],

  // ================= TIER 6: MYTHIC LEGENDS (10 cars, 900 – 1,000 coins) =================
  ['astral_dragon', 'Astral Dragon', 'Cosmic violet-cyan legend', 'Legend', 900, 0x3b1296, 0x00f0ff, 0x00f0ff, 0x66e8ff, 'prototype', 'twin', 'chrome', 0x00f0ff, true, 0x5533ff],
  ['inferno_king', 'Inferno King', 'Molten chrome-red legend', 'Legend', 900, 0xe61c24, 0xffbe2e, 0xff6b00, 0xff6600, 'prototype', 'twin', 'chrome', 0xffbe2e, true, 0xff3300],
  ['frost_monarch', 'Frost Monarch', 'Liquid diamond blue legend', 'Legend', 900, 0x8cd8ff, 0xffffff, 0x00e5ff, 0x88f4ff, 'prototype', 'twin', 'chrome', 0xffffff, true, 0x44ddff],
  ['phantom_omega', 'Phantom Omega', 'Pitch matte-black cyan legend', 'Legend', 950, 0x080a0f, 0x00f0ff, 0x00f0ff, 0x00f0ff, 'prototype', 'twin', 'matte', 0x00f0ff, true, 0x00e5ff],
  ['crimson_emperor', 'Crimson Emperor', 'Imperial ruby & gold legend', 'Legend', 950, 0x9c061c, 0xf2c84b, 0xf2c84b, 0xff4455, 'prototype', 'twin', 'chrome', 0xf2c84b, true, 0xff1a33],
  ['emerald_god', 'Emerald Deity', 'Radiant neon-jade legend', 'Legend', 950, 0x068c4c, 0x44ffaa, 0x44ffaa, 0x33ff99, 'prototype', 'twin', 'chrome', 0x44ffaa, true, 0x00ff88],
  ['celestial_pearl', 'Celestial Pearl', 'Iridescent white & violet legend', 'Legend', 975, 0xf4f7ff, 0xaa55ff, 0xaa55ff, 0xcc77ff, 'prototype', 'twin', 'pearl', 0xaa55ff, true, 0x9944ff],
  ['solar_titan', 'Solar Titan', 'Sunfire chrome-orange legend', 'Legend', 975, 0xff7700, 0xffe470, 0xffe470, 0xffaa22, 'prototype', 'twin', 'chrome', 0xffe470, true, 0xff8800],
  ['obsidian_eclipse', 'Obsidian Eclipse', 'Ultimate shadow-gold hypercar', 'Legend', 1000, 0x0b0d14, 0xffd24d, 0xff2244, 0xffd24d, 'prototype', 'twin', 'chrome', 0xffd24d, true, 0xffc822],
  ['sovereign_apex', 'Sovereign 24K', 'Pinnacle pure-gold hypercar', 'Legend', 1000, 0xf5c428, 0xffffff, 0xff1e3c, 0xfff088, 'prototype', 'twin', 'chrome', 0xffffff, true, 0xffd700],

  // ================= 12 MONTHLY HOLIDAY + 4 SEASONAL EXCLUSIVES (5,000 COINS EACH!) =================
  ['midnight_gold_gt', 'Midnight Gold GT', 'Limited January New Year Hypercar', 'New Year', 5000, 0x101424, 0xffd24d, 0xffffff, 0xffdf70, 'hyper', 'twin', 'chrome', 0xffd24d, false, 0xffd24d],
  ['cupid_rose_gt', 'Cupid Rose GT', "Limited February Valentine's Hypercar", "Valentine's", 5000, 0xe81c5a, 0xffc8dc, 0xff4d88, 0xff80b4, 'hyper', 'gt', 'pearl', 0xffd8e8, false, 0xff3b78],
  ['emerald_clover_gt', 'Emerald Clover GT', "Limited March St. Patrick's Hypercar", "St. Patrick's", 5000, 0x0f9a44, 0xffd24d, 0x22ff78, 0x44ff88, 'hyper', 'twin', 'metallic', 0xffd24d, false, 0x22ee66],
  ['easter_bunny_gt', 'Easter Bunny GT', 'Limited April Easter Pastel Hypercar', 'Easter', 5000, 0x78d8ff, 0xffb8dc, 0xffe46b, 0xffa8e8, 'hyper', 'gt', 'pearl', 0xfff8fc, false, 0x78e8ff],
  ['sakura_blossom_gt', 'Sakura Blossom GT', 'Limited May Cherry Blossom Hypercar', 'Blossom', 5000, 0xffa8d2, 0xfff4f8, 0xff5a9c, 0xffb8dc, 'hyper', 'gt', 'pearl', 0xffffff, false, 0xff8ec8],
  ['solar_flare_gt', 'Solar Flare GT', 'Limited June Summer Solstice Hypercar', 'Solstice', 5000, 0xff8814, 0xffe048, 0xff2828, 0xffd838, 'hyper', 'twin', 'chrome', 0xffe858, false, 0xffbe2e],
  ['liberty_star_gt', 'Liberty Star GT', 'Limited July 4th Firework Hypercar', 'July 4th', 5000, 0x1244b8, 0xffffff, 0xe61c2e, 0x58a8ff, 'hyper', 'twin', 'chrome', 0xe61c2e, false, 0x3b82f6],
  ['tidal_wave_gt', 'Tidal Wave GT', 'Limited August Beach Bash Hypercar', 'Beach Bash', 5000, 0x08b8c8, 0xffe068, 0xff6b4a, 0x44fff0, 'hyper', 'gt', 'pearl', 0xffe680, false, 0x00e5d4],
  ['crimson_apple_gt', 'Crimson Apple GT', 'Limited September Autumn Fair Hypercar', 'Autumn Fair', 5000, 0xc81c28, 0xf4c442, 0x44c852, 0xff9438, 'hyper', 'twin', 'metallic', 0xf4c442, false, 0xe63946],
  ['phantom_pumpkin_gt', 'Phantom Pumpkin GT', 'Limited October Halloween Reaper Hypercar', 'Halloween', 5000, 0x10121a, 0xff6b14, 0x9c32ff, 0xff6b14, 'hyper', 'twin', 'chrome', 0xff6b14, false, 0xff5a00],
  ['autumn_harvest_gt', 'Autumn Harvest GT', 'Limited November Thanksgiving Hypercar', 'Thanksgiving', 5000, 0xc85414, 0xf4c442, 0x9c1814, 0xffaa38, 'hyper', 'twin', 'metallic', 0xf4c442, false, 0xff8814],
  ['santa_sleigh_gt', "Santa's Sleigh GT", 'Limited December Christmas Hyper-Sleigh', 'Christmas', 5000, 0xd40c24, 0xffd24d, 0x18c958, 0x7ceeff, 'hyper', 'twin', 'chrome', 0xffffff, false, 0x18ff66],

  ['frostbite_gt', 'Frostbite GT', 'Seasonal Winter Ice Hypercar', 'Winter', 5000, 0xa8e0ff, 0xffffff, 0x38b6ff, 0xb8f4ff, 'hyper', 'twin', 'chrome', 0xffffff, false, 0x7cd8ff],
  ['meadow_breeze_gt', 'Meadow Breeze GT', 'Seasonal Spring Bloom Hypercar', 'Spring', 5000, 0x4cd97b, 0xfff088, 0xff78b8, 0x88ffb0, 'hyper', 'gt', 'pearl', 0xffb8dc, false, 0x6ef29e],
  ['sunburst_gt', 'Sunburst GT', 'Seasonal Summer Heat Hypercar', 'Summer', 5000, 0xffc824, 0xffffff, 0xff4d1a, 0xfff066, 'hyper', 'twin', 'chrome', 0xff6b14, false, 0xffd84d],
  ['amber_leaf_gt', 'Amber Leaf GT', 'Seasonal Fall Foliage Hypercar', 'Fall', 5000, 0xd45814, 0xffc438, 0xa81c14, 0xff9428, 'hyper', 'twin', 'metallic', 0xffc438, false, 0xff8a24]
];

function hexToCss(hex) {
  return `#${hex.toString(16).padStart(6, '0')}`;
}

export const CAR_CATALOG = RAW_CARS.map((row, idx) => {
  const [
    id,
    name,
    tagline,
    tier,
    price,
    paintHex,
    rimHex,
    caliperHex,
    flameHex,
    bodyStyle,
    spoilerStyle,
    finish,
    stripeHex,
    carbonRoof,
    underglowHex
  ] = row;

  // Smooth progression from 0..1 across price 0..1000 coins
  const t = Math.min(1, price / 1000);
  // Subtle style bias so Muscle = higher speed, Roadster/Hyper = sharper handling, Prototype = peak everything
  const spdBias = bodyStyle === 'muscle' ? 4 : bodyStyle === 'prototype' ? 3 : 0;
  const hndBias = bodyStyle === 'roadster' || bodyStyle === 'hyper' ? 4 : bodyStyle === 'prototype' ? 3 : 0;
  const nitBias = spoilerStyle === 'twin' ? 3 : 0;

  const holidayEventMap = {
    midnight_gold_gt: 'newyear',
    cupid_rose_gt: 'valentines',
    emerald_clover_gt: 'stpatricks',
    easter_bunny_gt: 'easter',
    sakura_blossom_gt: 'blossom',
    solar_flare_gt: 'solstice',
    liberty_star_gt: 'july4th',
    tidal_wave_gt: 'beachbash',
    crimson_apple_gt: 'harvestfair',
    phantom_pumpkin_gt: 'halloween',
    autumn_harvest_gt: 'thanksgiving',
    santa_sleigh_gt: 'christmas',
    frostbite_gt: 'winter',
    meadow_breeze_gt: 'spring',
    sunburst_gt: 'summer',
    amber_leaf_gt: 'fall'
  };
  const holidayEvent = holidayEventMap[id] || null;
  const isHolidayCar = !!holidayEvent;
  const speedStat = isHolidayCar ? 100 : Math.min(100, Math.round(54 + t * 44 + spdBias));
  const handlingStat = isHolidayCar ? 100 : Math.min(100, Math.round(54 + t * 44 + hndBias));
  const nitroStat = isHolidayCar ? 100 : Math.min(100, Math.round(54 + t * 44 + nitBias));

  const c1 = hexToCss(paintHex);
  const c2 = stripeHex ? hexToCss(stripeHex) : hexToCss(rimHex);
  const customSwatches = {
    santa_sleigh_gt: 'linear-gradient(135deg, #d40c24 0%, #d40c24 44%, #ffffff 48%, #ffffff 54%, #148a3e 58%, #ffd24d 100%)',
    autumn_harvest_gt: 'linear-gradient(135deg, #b84210 0%, #e87a14 52%, #ffd24d 100%)',
    easter_bunny_gt: 'linear-gradient(135deg, #78d8ff 0%, #ffb8dc 52%, #fff088 100%)',
    phantom_pumpkin_gt: 'linear-gradient(135deg, #10121a 0%, #ff6b14 60%, #9c32ff 100%)',
    midnight_gold_gt: 'linear-gradient(135deg, #0d1224 0%, #243058 48%, #ffd24d 100%)',
    cupid_rose_gt: 'linear-gradient(135deg, #c81048 0%, #ff4d88 55%, #ffd8e8 100%)',
    emerald_clover_gt: 'linear-gradient(135deg, #0a7832 0%, #22d866 55%, #ffd24d 100%)',
    sakura_blossom_gt: 'linear-gradient(135deg, #ff7ab8 0%, #ffc4e2 55%, #ffffff 100%)',
    solar_flare_gt: 'linear-gradient(135deg, #ff4d14 0%, #ffaa18 55%, #fff066 100%)',
    liberty_star_gt: 'linear-gradient(135deg, #1244b8 0%, #ffffff 50%, #e61c2e 100%)',
    tidal_wave_gt: 'linear-gradient(135deg, #04789a 0%, #08d8d8 55%, #ffe680 100%)',
    crimson_apple_gt: 'linear-gradient(135deg, #9c1420 0%, #e63946 55%, #f4c442 100%)',
    frostbite_gt: 'linear-gradient(135deg, #52b8ff 0%, #c8f0ff 55%, #ffffff 100%)',
    meadow_breeze_gt: 'linear-gradient(135deg, #2cb866 0%, #82f0a8 55%, #ffb8dc 100%)',
    sunburst_gt: 'linear-gradient(135deg, #ff7a14 0%, #ffd228 55%, #fff89a 100%)',
    amber_leaf_gt: 'linear-gradient(135deg, #8c2410 0%, #e66b14 55%, #ffd24d 100%)'
  };
  const customSwatch = customSwatches[id] || `linear-gradient(135deg, ${c1} 0%, ${c1} 68%, ${c2} 100%)`;

  return {
    index: idx + 1,
    id,
    name,
    tagline,
    tier,
    holidayEvent,
    price,
    paintHex,
    rimHex,
    caliperHex,
    flameHex,
    bodyStyle,
    spoilerStyle,
    finish,
    stripeHex,
    carbonRoof,
    underglowHex,
    swatch: customSwatch,
    stats: {
      speed: speedStat,
      handling: handlingStat,
      nitro: nitroStat
    },
    perf: isHolidayCar
      ? { speedMult: 1.44, steerMult: 1.44, nitroMult: 1.85 }
      : {
          speedMult: 1.0 + t * 0.34 + spdBias * 0.004,
          steerMult: 1.0 + t * 0.36 + hndBias * 0.005,
          nitroMult: 1.0 + t * 0.65 + nitBias * 0.01
        }
  };
});

export function getCarSpec(id) {
  return CAR_CATALOG.find((c) => c.id === id) || CAR_CATALOG[0];
}
