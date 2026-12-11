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
  scene('harbor', 'Seaside Harbor', '#51868c', [
    ['compass', 93, 177, 91, 93],
    ['paperBoat', 210, 848, 96, 48],
    ['rainBoot', 1197, 764, 101, 116],
    ['conchShell', 352, 403, 97, 55],
    ['stripedBuoy', 1343, 425, 65, 72],
  ]),
  scene('greenhouse', 'Rainy Greenhouse', '#526d4c', [
    ['trowel', 151, 614, 152, 74],
    ['wateringCan', 1303, 93, 122, 85],
    ['ceramicFrog', 1390, 674, 81, 87],
    ['gardeningGlove', 237, 823, 130, 162],
    ['butterfly', 849, 393, 60, 42],
  ]),
  scene('station', 'Mountain Station', '#7c6750', [
    ['pocketWatch', 130, 401, 48, 52],
    ['plaidSuitcase', 1283, 750, 143, 175],
    ['trainTicket', 460, 533, 64, 30],
    ['scarf', 1440, 238, 68, 246],
    ['toyPlane', 217, 710, 151, 68],
  ]),
  scene('festival', 'Lantern Festival', '#624d79', [
    ['foldingFan', 97, 320, 171, 109],
    ['rabbitMask', 1392, 51, 68, 166],
    ['paperCrane', 136, 808, 98, 84],
    ['handDrum', 1303, 457, 76, 48],
    ['flowerHairpin', 1238, 797, 163, 50],
  ]),
  scene('observatory', 'Hilltop Observatory', '#41486f', [
    ['binoculars', 81, 484, 97, 45],
    ['flashlight', 1256, 728, 157, 73],
    ['starCookie', 269, 885, 88, 62],
    ['crescentBrooch', 1416, 257, 50, 44],
    ['rolledMap', 1349, 378, 139, 48],
  ]),
  scene('campout', 'Backyard Campout', '#78964e', [
    ['torch', 109, 249, 80, 38],
    ['toyDinosaur', 8, 797, 148, 127],
    ['stripedSock', 1422, 476, 54, 86],
    ['rubberDuck', 1347, 317, 50, 44],
    ['marshmallow', 944, 851, 51, 40],
  ]),
  scene('beach', 'Beach Treasure', '#7eb7c9', [
    ['divingGoggles', 100, 305, 171, 90],
    ['redSpade', 90, 673, 176, 274],
    ['orangeCrab', 1326, 304, 108, 65],
    ['pinwheel', 416, 558, 140, 153],
    ['icePop', 1132, 833, 163, 65],
  ]),
  scene('market', 'Weekend Market', '#ad7657', [
    ['jamJar', 107, 203, 77, 76],
    ['woodenTrain', 1212, 673, 135, 109],
    ['sunflower', 1404, 360, 123, 123],
    ['ovenMitt', 44, 308, 103, 133],
    ['coinPurse', 165, 788, 148, 108],
  ]),
  scene('rainy-games', 'Rainy Day Games', '#6993b9', [
    ['yoYo', 125, 155, 118, 59],
    ['puzzlePiece', 261, 846, 101, 72],
    ['toyRocket', 1386, 723, 113, 123],
    ['greenKettle', 1288, 191, 126, 109],
    ['pinkSlipper', 190, 623, 122, 59],
  ]),
  scene('parade', 'Park Parade', '#7a995f', [
    ['tambourine', 165, 227, 86, 51],
    ['paperCrown', 1309, 423, 105, 73],
    ['starWand', 82, 783, 67, 103],
    ['bowTie', 1372, 278, 86, 45],
    ['toyTrumpet', 1267, 748, 180, 78],
  ]),
];
