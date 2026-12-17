/**
 * Unlockable getaway car catalog with distinct visual styling, paint clearcoats,
 * aero packages, nitro flame colors, and real driving performance stats.
 */
export const CAR_CATALOG = [
  {
    id: 'crimson_gt',
    name: 'Crimson GT',
    tagline: 'Balanced street coupe',
    price: 0,
    paintHex: 0xc20f28,
    rimHex: 0xdce4f0,
    caliperHex: 0xd91c2b,
    flameHex: 0x00d9ff,
    spoilerStyle: 'gt',
    bodyStyle: 'coupe',
    swatch: 'linear-gradient(135deg, #e61c38, #7a0918)',
    stats: { speed: 60, handling: 62, nitro: 60 },
    perf: { speedMult: 1.0, steerMult: 1.0, nitroMult: 1.0 }
  },
  {
    id: 'midnight_viper',
    name: 'Midnight Viper',
    tagline: 'Razor-sharp cornering',
    price: 50,
    paintHex: 0x1244b8,
    rimHex: 0xe6be5c,
    caliperHex: 0xffb82e,
    flameHex: 0x3b8dff,
    spoilerStyle: 'lip',
    bodyStyle: 'coupe',
    swatch: 'linear-gradient(135deg, #2468ff, #0a1f5c)',
    stats: { speed: 68, handling: 78, nitro: 68 },
    perf: { speedMult: 1.05, steerMult: 1.12, nitroMult: 1.12 }
  },
  {
    id: 'sunset_stallion',
    name: 'Sunset Stallion',
    tagline: 'Widebody muscle powerhouse',
    price: 120,
    paintHex: 0xe85814,
    rimHex: 0x222630,
    caliperHex: 0xff5a00,
    flameHex: 0xff8c24,
    spoilerStyle: 'tall',
    bodyStyle: 'muscle',
    swatch: 'linear-gradient(135deg, #ff7828, #992c04)',
    stats: { speed: 80, handling: 72, nitro: 78 },
    perf: { speedMult: 1.11, steerMult: 1.08, nitroMult: 1.22 }
  },
  {
    id: 'emerald_phantom',
    name: 'Emerald Phantom',
    tagline: 'Low-slung track hypercar',
    price: 220,
    paintHex: 0x0b7a48,
    rimHex: 0xcbd4e0,
    caliperHex: 0x20ff88,
    flameHex: 0x00ffaa,
    spoilerStyle: 'gt',
    bodyStyle: 'hyper',
    swatch: 'linear-gradient(135deg, #16b86e, #054226)',
    stats: { speed: 86, handling: 88, nitro: 82 },
    perf: { speedMult: 1.15, steerMult: 1.18, nitroMult: 1.28 }
  },
  {
    id: 'pearl_interceptor',
    name: 'Pearl Ghost',
    tagline: 'Stealth carbon aero racer',
    price: 350,
    paintHex: 0xedf2fa,
    rimHex: 0x1b202b,
    caliperHex: 0xff1e3c,
    flameHex: 0xa65cff,
    spoilerStyle: 'tall',
    bodyStyle: 'hyper',
    swatch: 'linear-gradient(135deg, #ffffff, #a5b4cc)',
    stats: { speed: 94, handling: 92, nitro: 90 },
    perf: { speedMult: 1.20, steerMult: 1.24, nitroMult: 1.38 }
  },
  {
    id: 'gold_apex',
    name: '24K Apex',
    tagline: 'Ultimate getaway hypercar',
    price: 500,
    paintHex: 0xe2af28,
    rimHex: 0x161922,
    caliperHex: 0xff2a4b,
    flameHex: 0xffe066,
    spoilerStyle: 'tall',
    bodyStyle: 'hyper',
    swatch: 'linear-gradient(135deg, #ffe270, #a8760b)',
    stats: { speed: 100, handling: 100, nitro: 100 },
    perf: { speedMult: 1.26, steerMult: 1.30, nitroMult: 1.50 }
  }
];

export function getCarSpec(id) {
  return CAR_CATALOG.find((c) => c.id === id) || CAR_CATALOG[0];
}
