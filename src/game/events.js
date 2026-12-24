/**
 * Automatic Monthly (12) + Seasonal (4) Live Global Events Controller
 * - Automatically activates the real calendar's current Monthly Holiday (Jan..Dec) AND Season (Winter/Spring/Summer/Fall)!
 * - Admin Controls acts as a MONTH-SCOPED GLOBAL OVERRIDE:
 *     * Any event you turn ON or OFF overrides the auto calendar for the ENTIRE current month
 *       (unless you change it back or click "Reset to Auto Calendar").
 *     * When the next calendar month begins, old overrides expire automatically so the new month's update comes on!
 * - Clicking ONE button ("SAVE & PUBLISH FOR EVERYONE") syncs live to EVERY player within 8 seconds!
 */

export const ADMIN_PASSWORD = 'admin-control-access';
export const LIVE_EVENTS_ENDPOINT = 'https://textdb.dev/api/data/hp3d_cdubbs67_events_v3';

export const MONTHLY_EVENT_DEFS = [
  {
    id: 'newyear',
    kind: 'monthly',
    month: 0,
    monthLabel: 'Jan',
    name: "New Year's Update",
    icon: '🎆',
    tier: 'New Year',
    carId: 'midnight_gold_gt',
    desc: 'Gold fireworks wreaths, countdown disco plaza towers & Midnight Gold GT (5,000 coins)',
    accent: '#ffd24d'
  },
  {
    id: 'valentines',
    kind: 'monthly',
    month: 1,
    monthLabel: 'Feb',
    name: "Valentine's Update",
    icon: '💘',
    tier: "Valentine's",
    carId: 'cupid_rose_gt',
    desc: 'Rose heart wreaths, giant glowing 3D hearts & Cupid Rose GT (5,000 coins)',
    accent: '#ff3b78'
  },
  {
    id: 'stpatricks',
    kind: 'monthly',
    month: 2,
    monthLabel: 'Mar',
    name: "St. Patrick's Update",
    icon: '☘️',
    tier: "St. Patrick's",
    carId: 'emerald_clover_gt',
    desc: 'Shamrock wreaths, rainbow arches & pots of gold & Emerald Clover GT (5,000 coins)',
    accent: '#22d866'
  },
  {
    id: 'easter',
    kind: 'monthly',
    month: 3,
    monthLabel: 'Apr',
    name: 'Easter Update',
    icon: '🐣',
    tier: 'Easter',
    carId: 'easter_bunny_gt',
    desc: 'Spring flower wreaths, giant painted eggs & bunnies & Easter Bunny GT (5,000 coins)',
    accent: '#5ad8ff'
  },
  {
    id: 'blossom',
    kind: 'monthly',
    month: 4,
    monthLabel: 'May',
    name: 'Spring Blossom Update',
    icon: '🌸',
    tier: 'Blossom',
    carId: 'sakura_blossom_gt',
    desc: 'Cherry blossom wreaths, blooming pink sakura trees & Sakura Blossom GT (5,000 coins)',
    accent: '#ff8ec8'
  },
  {
    id: 'solstice',
    kind: 'monthly',
    month: 5,
    monthLabel: 'Jun',
    name: 'Summer Kickoff Update',
    icon: '☀️',
    tier: 'Solstice',
    carId: 'solar_flare_gt',
    desc: 'Sunflower wreaths, glowing golden sun totems & Solar Flare GT (5,000 coins)',
    accent: '#ffbe2e'
  },
  {
    id: 'july4th',
    kind: 'monthly',
    month: 6,
    monthLabel: 'Jul',
    name: '4th of July Update',
    icon: '🎇',
    tier: 'July 4th',
    carId: 'liberty_star_gt',
    desc: 'Patriotic star wreaths, glowing firework towers & Liberty Star GT (5,000 coins)',
    accent: '#2e88ff'
  },
  {
    id: 'beachbash',
    kind: 'monthly',
    month: 7,
    monthLabel: 'Aug',
    name: 'Beach Bash Update',
    icon: '🏖️',
    tier: 'Beach Bash',
    carId: 'tidal_wave_gt',
    desc: 'Tropical hibiscus wreaths, giant plaza sandcastles & Tidal Wave GT (5,000 coins)',
    accent: '#00e5d4'
  },
  {
    id: 'harvestfair',
    kind: 'monthly',
    month: 8,
    monthLabel: 'Sep',
    name: 'Autumn Fair Update',
    icon: '🍎',
    tier: 'Autumn Fair',
    carId: 'crimson_apple_gt',
    desc: 'Harvest apple wreaths, festive fairground balloon towers & Crimson Apple GT (5,000 coins)',
    accent: '#e63946'
  },
  {
    id: 'halloween',
    kind: 'monthly',
    month: 9,
    monthLabel: 'Oct',
    name: 'Halloween Update',
    icon: '🎃',
    tier: 'Halloween',
    carId: 'phantom_pumpkin_gt',
    desc: 'Spooky bramble wreaths, glowing jack-o\'-lanterns & Phantom Pumpkin GT (5,000 coins)',
    accent: '#ff6b14'
  },
  {
    id: 'thanksgiving',
    kind: 'monthly',
    month: 10,
    monthLabel: 'Nov',
    name: 'Thanksgiving Update',
    icon: '🦃',
    tier: 'Thanksgiving',
    carId: 'autumn_harvest_gt',
    desc: 'Autumn maple wreaths, hay bales & heirloom pumpkins & Autumn Harvest GT (5,000 coins)',
    accent: '#e87a14'
  },
  {
    id: 'christmas',
    kind: 'monthly',
    month: 11,
    monthLabel: 'Dec',
    name: 'Christmas Update',
    icon: '🎄',
    tier: 'Christmas',
    carId: 'santa_sleigh_gt',
    desc: 'Pine door wreaths, 4 Norway Spruce plaza trees & Santa\'s Sleigh GT (5,000 coins)',
    accent: '#e61c34'
  }
];

export const SEASONAL_EVENT_DEFS = [
  {
    id: 'winter',
    kind: 'seasonal',
    months: [11, 0, 1],
    monthsLabel: 'Dec–Feb',
    name: 'Winter Season',
    icon: '❄️',
    tier: 'Winter',
    carId: 'frostbite_gt',
    desc: 'Falling snow, snow-frosted city parks & Frostbite GT (5,000 coins)',
    accent: '#7cd8ff'
  },
  {
    id: 'spring',
    kind: 'seasonal',
    months: [2, 3, 4],
    monthsLabel: 'Mar–May',
    name: 'Spring Season',
    icon: '🌷',
    tier: 'Spring',
    carId: 'meadow_breeze_gt',
    desc: 'Drifting blossom petals, lush spring grass & Meadow Breeze GT (5,000 coins)',
    accent: '#6ef29e'
  },
  {
    id: 'summer',
    kind: 'seasonal',
    months: [5, 6, 7],
    monthsLabel: 'Jun–Aug',
    name: 'Summer Season',
    icon: '🌞',
    tier: 'Summer',
    carId: 'sunburst_gt',
    desc: 'Glowing sunlit fireflies, bright emerald parks & Sunburst GT (5,000 coins)',
    accent: '#ffd84d'
  },
  {
    id: 'fall',
    kind: 'seasonal',
    months: [8, 9, 10],
    monthsLabel: 'Sep–Nov',
    name: 'Fall Season',
    icon: '🍂',
    tier: 'Fall',
    carId: 'amber_leaf_gt',
    desc: 'Falling autumn maple leaves, golden trees & Amber Leaf GT (5,000 coins)',
    accent: '#ff8a24'
  }
];

export const HOLIDAY_DEFS = [...MONTHLY_EVENT_DEFS, ...SEASONAL_EVENT_DEFS];
const ALL_EVENT_IDS = HOLIDAY_DEFS.map((d) => d.id);

const LS_OVERRIDE_KEY = 'hp3d_event_overrides_v3';
const bcChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('hp3d_global_events_v3') : null;

export function getCurrentMonthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

/**
 * Computes the automatic real-world calendar events for any date:
 * - Current month's holiday (Jan=New Year .. Oct=Halloween, Nov=Thanksgiving, Dec=Christmas)
 * - Current season (Dec-Feb=Winter, Mar-May=Spring, Jun-Aug=Summer, Sep-Nov=Fall)
 */
export function getCalendarAutoEvents(date = new Date()) {
  const m = date.getMonth(); // 0..11
  const auto = {};
  for (const d of MONTHLY_EVENT_DEFS) {
    auto[d.id] = d.month === m;
  }
  for (const s of SEASONAL_EVENT_DEFS) {
    auto[s.id] = s.months.includes(m);
  }
  return auto;
}

// Month-scoped admin overrides: { overrideMonth: 'YYYY-MM' | null, overrides: { [eventId]: boolean }, updatedAt: number }
let overrideStore = {
  overrideMonth: null,
  overrides: {},
  updatedAt: 0
};

let urlForcedEvents = null;
const listeners = new Set();
let pollTimerId = null;
let hasUnsavedDraft = false;

function sanitizeOverrides(raw) {
  const clean = {};
  if (raw && typeof raw === 'object') {
    for (const id of ALL_EVENT_IDS) {
      if (typeof raw[id] === 'boolean') {
        clean[id] = raw[id];
      }
    }
  }
  return clean;
}

function getEffectiveOverrides(date = new Date()) {
  const curMonth = getCurrentMonthKey(date);
  if (overrideStore.overrideMonth !== curMonth) return {};
  return overrideStore.overrides || {};
}

function computeResolvedEvents(date = new Date()) {
  if (urlForcedEvents) return { ...urlForcedEvents };
  const auto = getCalendarAutoEvents(date);
  const ov = getEffectiveOverrides(date);
  const out = {};
  for (const id of ALL_EVENT_IDS) {
    out[id] = id in ov ? !!ov[id] : !!auto[id];
  }
  return out;
}

let cachedResolved = computeResolvedEvents();

function eventsEqual(a, b) {
  for (const id of ALL_EVENT_IDS) {
    if (!!a[id] !== !!b[id]) return false;
  }
  return true;
}

function loadOverridePayload(rawPayload, forceApply = false) {
  if (!rawPayload || typeof rawPayload !== 'object') return false;
  const curMonth = getCurrentMonthKey();

  // New v3 month-scoped override format
  if ('overrideMonth' in rawPayload && rawPayload.overrides && typeof rawPayload.overrides === 'object') {
    const incomingTs = Number(rawPayload.updatedAt) || 0;
    const currentTs = Number(overrideStore.updatedAt) || 0;
    // NEVER allow an older/static events.json (updatedAt = 0) to overwrite a newer published admin override!
    if (!forceApply && currentTs > 0 && incomingTs < currentTs) {
      return false;
    }
    if (rawPayload.overrideMonth === curMonth) {
      overrideStore = {
        overrideMonth: curMonth,
        overrides: sanitizeOverrides(rawPayload.overrides),
        updatedAt: incomingTs
      };
    } else {
      // Previous month's override automatically expired -> back to auto calendar!
      overrideStore = { overrideMonth: null, overrides: {}, updatedAt: incomingTs };
    }
    return true;
  }

  return false;
}

// Initialize synchronously from localStorage + optional URL ?events=... param
(function initSyncState() {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(LS_OVERRIDE_KEY);
      if (saved) {
        loadOverridePayload(JSON.parse(saved));
      }
    }
    if (typeof window !== 'undefined' && window.location && window.location.search) {
      const params = new URLSearchParams(window.location.search);
      if (params.has('events')) {
        const raw = (params.get('events') || '').toLowerCase().trim();
        const set = new Set(raw ? raw.split(',').map((s) => s.trim()) : []);
        const forced = {};
        for (const id of ALL_EVENT_IDS) forced[id] = set.has(id);
        urlForcedEvents = forced;
      }
    }
    cachedResolved = computeResolvedEvents();

    if (bcChannel) {
      bcChannel.onmessage = (e) => {
        if (e && e.data && loadOverridePayload(e.data)) {
          const next = computeResolvedEvents();
          if (!eventsEqual(cachedResolved, next)) {
            cachedResolved = next;
            emitEventsChange();
          }
        }
      };
    }

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('storage', (e) => {
        if (e.key === LS_OVERRIDE_KEY && e.newValue) {
          try {
            loadOverridePayload(JSON.parse(e.newValue));
            const next = computeResolvedEvents();
            if (!eventsEqual(cachedResolved, next)) {
              cachedResolved = next;
              emitEventsChange();
            }
          } catch {
            // Ignore
          }
        }
      });
    }
  } catch {
    // Ignore in headless Node
  }
})();

export function getActiveEvents() {
  return { ...cachedResolved };
}

/**
 * Returns status metadata for Admin Controls UI:
 * { autoEvents, effectiveOverrides, activeEvents, currentMonthKey, hasActiveOverrides }
 */
export function getEventAdminMeta() {
  const now = new Date();
  const autoEvents = getCalendarAutoEvents(now);
  const effectiveOverrides = { ...getEffectiveOverrides(now) };
  const activeEvents = getActiveEvents();
  return {
    autoEvents,
    effectiveOverrides,
    activeEvents,
    currentMonthKey: getCurrentMonthKey(now),
    monthName: now.toLocaleString('en-US', { month: 'long' }),
    hasActiveOverrides: Object.keys(effectiveOverrides).length > 0
  };
}

export function onEventsChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function emitEventsChange(preferredTheme = null) {
  const snap = getActiveEvents();
  for (const fn of listeners) {
    try {
      fn(snap, preferredTheme);
    } catch {
      // Isolate listener errors
    }
  }
}

/**
 * Admin Override: sets a single event ON or OFF for the entire current month!
 */
export function setEventActive(id, enabled) {
  if (!ALL_EVENT_IDS.includes(id)) return getActiveEvents();
  const curMonth = getCurrentMonthKey();
  const auto = getCalendarAutoEvents();
  const nextOv = { ...getEffectiveOverrides() };
  const val = !!enabled;
  if (val === !!auto[id]) {
    // Turning an auto-calendar event back to its natural state removes the override cleanly
    delete nextOv[id];
  } else {
    nextOv[id] = val;
  }
  overrideStore = {
    overrideMonth: Object.keys(nextOv).length > 0 ? curMonth : null,
    overrides: nextOv,
    updatedAt: overrideStore.updatedAt || 0
  };
  hasUnsavedDraft = true;
  cachedResolved = computeResolvedEvents();
  emitEventsChange(val ? id : null);
  return getActiveEvents();
}

/**
 * Admin Override: sets multiple/all events explicitly for the entire current month.
 */
export function setAllEvents(nextObj) {
  const curMonth = getCurrentMonthKey();
  const auto = getCalendarAutoEvents();
  const nextOv = {};
  for (const id of ALL_EVENT_IDS) {
    if (nextObj && id in nextObj) {
      const val = !!nextObj[id];
      if (val !== !!auto[id]) {
        nextOv[id] = val;
      }
    }
  }
  overrideStore = {
    overrideMonth: Object.keys(nextOv).length > 0 ? curMonth : null,
    overrides: nextOv,
    updatedAt: overrideStore.updatedAt || 0
  };
  hasUnsavedDraft = true;
  cachedResolved = computeResolvedEvents();
  emitEventsChange();
  return getActiveEvents();
}

/**
 * Clears all overrides for the current month and immediately returns to the automatic real-world calendar!
 */
export function resetEventsToAutoCalendar() {
  overrideStore = { overrideMonth: null, overrides: {}, updatedAt: overrideStore.updatedAt || 0 };
  hasUnsavedDraft = true;
  cachedResolved = computeResolvedEvents();
  emitEventsChange();
  return getActiveEvents();
}

function isLocalDevHost() {
  try {
    if (typeof window === 'undefined' || !window.location) return false;
    const h = window.location.hostname;
    return h === 'localhost' || h === '127.0.0.1';
  } catch {
    return false;
  }
}

/**
 * ONE-CLICK SAVE & PUBLISH FOR EVERYONE!
 * 1) Stamps updatedAt so stale static files can NEVER overwrite your published changes!
 * 2) Publishes directly to textdb.dev (zero preflight, CORS *, works on posted GitHub Pages & localhost!)
 * 3) Also writes local /api/events when running on Vite dev server, and broadcasts to all open tabs!
 */
export async function publishGlobalEvents() {
  const curMonth = getCurrentMonthKey();
  const effOv = getEffectiveOverrides();
  const nowTs = Date.now();
  const payload = {
    overrideMonth: Object.keys(effOv).length > 0 ? curMonth : null,
    overrides: effOv,
    updatedAt: nowTs
  };
  overrideStore = {
    overrideMonth: payload.overrideMonth,
    overrides: { ...payload.overrides },
    updatedAt: nowTs
  };

  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(LS_OVERRIDE_KEY, JSON.stringify(payload));
    }
    if (bcChannel) {
      bcChannel.postMessage(payload);
    }
  } catch {
    // Ignore
  }

  if (typeof fetch !== 'function') {
    hasUnsavedDraft = false;
    return { ok: true, localOnly: true, events: getActiveEvents(), payload };
  }

  let cloudSaved = false;
  let localSaved = false;

  // 1. Push live to textdb.dev (simple text/plain POST -> zero preflight, works on GitHub Pages & every browser!)
  try {
    const rCloud = await fetch(LIVE_EVENTS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(payload)
    });
    if (rCloud.ok) cloudSaved = true;
  } catch {
    // Offline fallback
  }

  // 2. Also update local events.json when running on localhost Vite dev server
  if (isLocalDevHost()) {
    try {
      const rLocal = await fetch('./api/events', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (rLocal.ok) localSaved = true;
    } catch {
      // Ignore
    }
  }

  hasUnsavedDraft = false;
  return {
    ok: cloudSaved || localSaved,
    cloudSaved,
    localSaved,
    events: getActiveEvents(),
    payload
  };
}

/**
 * Fetches live global month-scoped overrides for EVERY player (runs on startup & every 15 seconds!).
 * Always prefers live cloud textdb.dev over static ./events.json, and NEVER lets an older timestamp
 * revert a newer published admin change!
 */
export async function syncGlobalEventsFromServer(forceApply = false) {
  if (typeof fetch !== 'function') return getActiveEvents();
  if (hasUnsavedDraft && !forceApply) return getActiveEvents();
  if (urlForcedEvents && !forceApply) return getActiveEvents();

  const ts = Date.now();
  const urls = isLocalDevHost()
    ? [`${LIVE_EVENTS_ENDPOINT}?t=${ts}`, `./api/events?t=${ts}`, `./events.json?t=${ts}`]
    : [`${LIVE_EVENTS_ENDPOINT}?t=${ts}`, `./events.json?t=${ts}`];

  for (const url of urls) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) continue;
      const text = await res.text();
      if (!text || !text.trim()) continue;
      const raw = JSON.parse(text);
      const payload = raw && raw.data && typeof raw.data === 'object' ? raw.data : raw;
      if (loadOverridePayload(payload, forceApply)) {
        hasUnsavedDraft = false;
        try {
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem(LS_OVERRIDE_KEY, JSON.stringify({
              overrideMonth: overrideStore.overrideMonth,
              overrides: overrideStore.overrides,
              updatedAt: overrideStore.updatedAt
            }));
          }
        } catch {
          // Ignore
        }
        const next = computeResolvedEvents();
        if (!eventsEqual(cachedResolved, next)) {
          cachedResolved = next;
          emitEventsChange();
        }
        return getActiveEvents();
      }
      // If we got a valid response from the live cloud server (even if already up-to-date), stop here!
      if (url.startsWith(LIVE_EVENTS_ENDPOINT)) {
        return getActiveEvents();
      }
    } catch {
      // Fall back to next URL
    }
  }

  // Even offline, re-evaluate auto calendar in case the month rolled over!
  const next = computeResolvedEvents();
  if (!eventsEqual(cachedResolved, next)) {
    cachedResolved = next;
    emitEventsChange();
  }
  return getActiveEvents();
}

export function startGlobalEventsPolling(intervalMs = 15000) {
  if (pollTimerId !== null || typeof setInterval !== 'function') return;
  pollTimerId = setInterval(() => {
    syncGlobalEventsFromServer(false);
  }, intervalMs);
}
