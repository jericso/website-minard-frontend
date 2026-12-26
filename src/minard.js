// Geometry for the map. Each point is [longitude, latitude, men].
// The army sizes at named cities come from a published table of Minard's chart (main army only).
// The longitudes and latitudes are approximate and typed by hand: replace these arrays with
// the HistData `Minard.troops` and `Minard.cities` tables before treating the routes as exact.

export const MAX_MEN = 422000;

export const ADVANCE = [
  [24.0, 54.9, 422000], [25.3, 54.7, 340000], [26.6, 54.9, 310000], [27.7, 55.2, 280000],
  [28.9, 55.2, 245000], [30.2, 55.2, 210000], [31.2, 55.0, 175000], [32.0, 54.8, 145000],
  [33.2, 54.9, 140000], [34.4, 55.5, 127100], [35.5, 55.4, 110000], [36.6, 55.5, 100000],
  [37.6, 55.8, 100000],
];

export const RETREAT = [
  [37.7, 55.7, 100000], [37.0, 55.1, 99000], [36.5, 55.0, 98000], [36.6, 55.5, 87000],
  [35.4, 55.3, 70000], [34.3, 55.2, 55000], [33.3, 54.9, 37000], [32.0, 54.8, 24000],
  [30.4, 54.5, 20000], [29.2, 54.4, 50000], [28.5, 54.2, 28000], [27.5, 54.4, 20000],
  [26.8, 54.3, 12000], [26.4, 54.4, 14000], [25.0, 54.4, 8000], [24.1, 54.4, 4000],
];

// [name, lon, lat, label above or below the band]
export const CITIES = [
  ["Kovno", 24.0, 54.9, "above"], ["Vilna", 25.3, 54.7, "above"], ["Glubokoe", 27.7, 55.2, "above"],
  ["Vitebsk", 30.2, 55.2, "above"], ["Smolensk", 32.0, 54.8, "below"], ["Vyazma", 34.3, 55.2, "below"],
  ["Mozhaysk", 36.6, 55.5, "above"], ["Moscow", 37.6, 55.8, "above"],
  ["Malo-Yaroslavets", 36.5, 55.0, "below"], ["Orsha", 30.4, 54.5, "below"], ["Berezina", 28.5, 54.2, "below"],
];

// [point, label offset in px] for the size labels drawn beside the bands
export const ADVANCE_LABELS = [[0, 30], [3, 32], [7, -16], [12, 28]];
export const RETREAT_LABELS = [[5, 18], [7, 16], [11, 20], [15, 18]];

// Faint river hints as [from lon, from lat, control lon, control lat, to lon, to lat]
export const RIVERS = [
  [24.3, 55.45, 24.0, 55.1, 23.4, 54.8],
  [30.1, 55.6, 30.9, 54.5, 31.4, 53.7],
  [28.2, 54.9, 28.6, 54.4, 28.4, 53.9],
];
