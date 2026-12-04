import type { Brick, PlacedBrick } from './blocks';

export type View = { x: number; y: number; zoom: number };
export type Build = {
  id: string;
  seed: number;
  index: number;
  turn: number;
  choice?: Pick<Brick, 'shape' | 'color'>;
  bricks: PlacedBrick[];
  view: View;
  updated: number;
};

export const HOME_VIEW: View = { x: 0, y: -4.1, zoom: 1 };
const STORE = 'builds';

export function newBuild(): Build {
  return {
    id: crypto.randomUUID(), seed: crypto.getRandomValues(new Uint32Array(1))[0]!,
    index: 0, turn: 0, bricks: [], view: { ...HOME_VIEW }, updated: Date.now(),
  };
}

export function openBuilds(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('playtime.brick-room', 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: 'id' });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function readBuilds(database: IDBDatabase): Promise<Build[]> {
  return new Promise((resolve, reject) => {
    const request = database.transaction(STORE).objectStore(STORE).getAll();
    request.onsuccess = () => resolve(request.result as Build[]);
    request.onerror = () => reject(request.error);
  });
}

export function writeBuild(database: IDBDatabase, build: Build): Promise<void> {
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE, 'readwrite');
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error);
    transaction.objectStore(STORE).put(build);
  });
}
