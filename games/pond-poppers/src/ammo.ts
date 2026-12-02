export const weapons = {
  seed: {
    name: 'Seed', icon: '🌰', unlock: 0, radius: 9, speed: .34, lift: .34, arc: .065, gravity: 1,
    blast: 87, crater: 63, direct: 2, push: 2.8, kick: 7, rise: 1,
  },
  balloon: {
    name: 'Water balloon', icon: '💧', unlock: 1, radius: 12, speed: .31, lift: .35, arc: .075, gravity: 1.15,
    blast: 108, crater: 0, direct: 1, push: 5.5, kick: 11, rise: .84,
  },
  firework: {
    name: 'Firework', icon: '🎆', unlock: 3, radius: 8, speed: .47, lift: .20, arc: .024, gravity: .36,
    blast: 77, crater: 42, direct: 2, push: 7.5, kick: 15, rise: 1.20,
  },
} as const;

export type Ammo = keyof typeof weapons;
export const ammoTypes: readonly Ammo[] = ['seed', 'balloon', 'firework'];
