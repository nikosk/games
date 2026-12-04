export interface Theme {
  id: string;
  title: string;
  icon: string;
  color: string;
  symbols: readonly string[];
  render(symbol: string): string;
}

const animals: Theme = {
  id: 'animals',
  title: 'Animals',
  icon: '🐶',
  color: '#ffc98b',
  symbols: ['🐶', '🐱', '🐰', '🐸', '🐷', '🐻', '🐥', '🐵', '🦊', '🐼'],
  render: (s) => `<span class="emoji">${s}</span>`,
};

const shapePaths: Record<string, { color: string; svg: string }> = {
  circle: { color: '#f05a5a', svg: '<circle cx="50" cy="50" r="40"/>' },
  square: { color: '#3e8ef0', svg: '<rect x="13" y="13" width="74" height="74" rx="10"/>' },
  triangle: { color: '#3dbb6a', svg: '<path d="M50 9 L92 86 Q93 90 88 90 L12 90 Q7 90 8 86 Z"/>' },
  star: { color: '#f5c01e', svg: '<path d="M50 6 L62 37 L95 38 L69 58 L79 91 L50 72 L21 91 L31 58 L5 38 L38 37 Z"/>' },
  heart: { color: '#e868b8', svg: '<path d="M50 88 C20 66 6 50 6 32 C6 18 17 9 29 9 C38 9 46 14 50 22 C54 14 62 9 71 9 C83 9 94 18 94 32 C94 50 80 66 50 88 Z"/>' },
  diamond: { color: '#9a63e0', svg: '<path d="M50 5 L90 50 L50 95 L10 50 Z"/>' },
  moon: { color: '#ff9533', svg: '<path d="M62 8 A42 42 0 1 0 92 66 A34 34 0 1 1 62 8 Z"/>' },
};

const shapes: Theme = {
  id: 'shapes',
  title: 'Shapes',
  icon: '⭐',
  color: '#a9d8ff',
  symbols: Object.keys(shapePaths),
  render: (s) => {
    const shape = shapePaths[s];
    if (!shape) return '';
    return `<svg class="shape" viewBox="0 0 100 100" aria-label="${s}"><g fill="${shape.color}" stroke="rgba(0,0,0,.18)" stroke-width="3" stroke-linejoin="round">${shape.svg}</g></svg>`;
  },
};

export const themes: readonly Theme[] = [animals, shapes];
