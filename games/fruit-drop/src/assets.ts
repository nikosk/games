import appleUrl from '../assets/fruits/apple.svg';
import bananaUrl from '../assets/fruits/banana.svg';
import orangeUrl from '../assets/fruits/orange.svg';
import grapeUrl from '../assets/fruits/grape.svg';
import strawberryUrl from '../assets/fruits/strawberry.svg';
import type { Fruit } from './game/rules';

export const FRUIT_ASSETS: Record<Fruit, string> = {
  apple: appleUrl,
  banana: bananaUrl,
  orange: orangeUrl,
  grape: grapeUrl,
  strawberry: strawberryUrl,
};

export function fruitTexture(fruit: Fruit): string {
  return `fruit-${fruit}`;
}
