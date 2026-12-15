// Stable component ID ranges. Keep these shared between build and browser checks.
export const COLLECTIONS = Object.freeze({ 1: 200, 2: 200, 3: 80 });
export const EXPECTED = Object.values(COLLECTIONS).reduce((total, size) => total + size, 0);
export const setOf = (id) => (+id > COLLECTIONS[1] + COLLECTIONS[2] ? 3 : +id > COLLECTIONS[1] ? 2 : 1);
