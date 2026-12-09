export type Target = [name: string, x: number, y: number, width: number, height: number];

function scene(id: string, title: string, color: string, targets: Target[]) {
  return {
    id, title, color, targets,
    art: new URL(`../assets/${id}.webp`, import.meta.url).href,
    preview: new URL(`../assets/${id}-preview.webp`, import.meta.url).href,
  };
}

// Bounds measured on each 1536 × 1024 illustration.
export const scenes = [
  scene('kitchen', 'Busy Kitchen', '#9c6550', [
    ['ukulele', 145, 123, 71, 205],
    ['candyCane', 1452, 128, 38, 101],
    ['car', 1397, 771, 117, 59],
    ['banana', 470, 546, 126, 91],
    ['sock', 155, 744, 137, 141],
  ]),
  scene('forest', 'Forest Picnic', '#7c6638', [
    ['kite', 1167, 15, 126, 184],
    ['snail', 156, 799, 154, 94],
    ['key', 1267, 395, 87, 43],
    ['teacup', 290, 632, 115, 77],
    ['paintbrush', 1170, 719, 181, 143],
  ]),
  scene('sea', 'Under the Sea', '#267582', [
    ['seahorse', 152, 62, 77, 134],
    ['crown', 702, 755, 116, 87],
    ['duck', 1283, 380, 79, 78],
    ['teapot', 116, 709, 207, 135],
    ['pearl', 1350, 798, 56, 54],
  ]),
  scene('room', 'Toy Room', '#815079', [
    ['rocket', 139, 146, 79, 132],
    ['dinosaur', 332, 599, 201, 177],
    ['xylophone', 1177, 791, 263, 115],
    ['umbrella', 1356, 55, 66, 236],
    ['ladybug', 1084, 417, 40, 27],
  ]),
  scene('village', 'Snowy Village', '#566f86', [
    ['mitten', 182, 770, 186, 144],
    ['bell', 622, 230, 82, 94],
    ['owl', 166, 56, 122, 128],
    ['gingerbread', 1303, 391, 69, 78],
    ['penguin', 1276, 727, 148, 201],
  ]),
];
