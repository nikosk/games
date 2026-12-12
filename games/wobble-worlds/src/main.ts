import { playMonsters, savedYard } from "./monsters";
import { yards } from "./chase";
import { playFrogs, savedPond } from "./frogs";
import { ponds } from "./pond";
import { playDragon } from "./dragon";
import * as T from "three";
import { playSpace, savedTrip } from "./space";

let island: ReturnType<typeof playDragon> | undefined;
const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
const canvas = renderer.domElement;
document.body.prepend(canvas);
function resize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
}
resize();
window.onresize = resize;

const header = document.querySelector("header")!,
  nav = document.querySelector("nav")!,
  footer = document.querySelector("footer")!;
// Leave space for the shelf’s Games button when embedded.
if (window.self !== window.top) nav.style.left = "108px";
let audio: AudioContext | undefined;
function tone(f: number, end: number, delay = 0) {
  if (!audio) return;
  const o = audio.createOscillator(),
    g = audio.createGain(),
    t = audio.currentTime + delay;
  o.type = "triangle";
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(end, t + 0.19);
  g.gain.setValueAtTime(0.14, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.31);
  o.connect(g).connect(audio.destination);
  o.start(t);
  o.stop(t + 0.32);
}
let world = -1,
  stage = 0,
  locked = false;
let animation: ((t: number) => void) | undefined;
function open(
  w: number,
  l = w === 1 ? savedPond() : w === 2 ? savedYard() : w === 3 ? savedTrip() : 0,
) {
  island?.stop();
  island = undefined;
  canvas.style.visibility = w >= 0 && w !== 2 ? "hidden" : "visible";
  world = w;
  stage = l;
  locked = false;
  animation = undefined;
  header.hidden = w >= 0;
  nav.hidden = w < 0;
  footer.replaceChildren();
  footer.classList.toggle("top", w < 3);
  if (w < 0) {
    document.body.style.background = "";
    header.style.transform = "";
    return;
  }
  if (w === 3) {
    island = playSpace(l, tone, open);
    return;
  }
  const count = [5, ponds.length, yards.length][w]!;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("i");
    if (i <= l) dot.style.background = "#ffce31";
    footer.append(dot);
  }
  if (w === 0 || w === 1) {
    island = (w === 0 ? playDragon : playFrogs)(l, tone, open);
    return;
  }
  if (w === 2) {
    island = playMonsters(l, tone, open, renderer);
    return;
  }
}
nav.children[0]!.addEventListener("click", () => open(-1));
nav.children[1]!.addEventListener("click", () => open(world, stage));
canvas.onpointerdown = (e) => {
  if (island || locked || !e.isPrimary) return;
  audio ??= new AudioContext();
  void audio.resume();
  if (world < 0) {
    const rect = header.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width,
      y = (e.clientY - rect.top) / rect.height;
    if (y < 0.15 || y > 1 || x < 0.06 || x > 0.94) return;
    const index = (x > 0.5 ? 1 : 0) + (y > 0.53 ? 2 : 0);
    header.style.transformOrigin = x * 100 + "% " + y * 100 + "%";
    locked = true;
    tone(250, 780);
    const now = performance.now();
    animation = (t) => {
      const f = Math.min(1, (t - now) / 400) ** 2;
      header.style.transform = "scale(" + (1 + f * 1.25) + ")";
      if (f === 1) open(index);
    };
  }
};
open(-1);
renderer.setAnimationLoop(() => {
  const t = performance.now();
  if (island) island.frame(t);
  else {
    renderer.clear();
    animation?.(t);
  }
});
