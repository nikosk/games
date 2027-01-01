export const games = [
  { id: 'fruit-drop', title: 'Fruit Drop', category: 'Puzzles', icon: '🍎', color: '#ed9151', description: 'Swap fruity neighbors, match three, and fill the picnic basket.' },
  { id: 'rocket-lab', title: 'Rocket Lab', category: 'Build & Play', icon: '🚀', color: '#8b6fd6', description: 'Build a rocket from parts and fly it to the Moon or Mars.' },
  { id: 'wobble-worlds', title: 'Wobble Worlds', category: 'Puzzles', icon: '🐉', color: '#78dfcf', description: 'Topple castles, flick frogs, chase monsters and build flying machines.' },
  { id: 'crocodile-hat-lake', title: 'Crocodile Hat Lake', category: 'Adventures', icon: '🐊', color: '#91d6bb', description: 'Swim around a huge lake, collect floating hats, and go home for a nap.' },
  { id: 'ant-express', title: 'Ant Express', category: 'Jump & Run', icon: '🐜', color: '#f3a86b', description: 'Tilt to drive a leaf-cart home through a giant garden.' },
  { id: 'brick-room', title: 'Brick Room', category: 'Build & Play', icon: '🧱', color: '#ecc18c', description: 'Snap colorful bricks together in an endless toy bedroom.' },
  { id: 'rooftop-raccoons', title: 'Rooftop Raccoons', category: 'Build & Play', icon: '🦝', color: '#c4b8ea', description: 'Take turns stacking stolen junk. Who will make it tumble?' },
  { id: 'doodle-pad', title: 'Doodle Pad', category: 'Build & Play', icon: '🖍️', color: '#bba7e5', description: 'Draw, add felt stamps, and make mirror pictures.' },
  { id: 'pond-poppers', title: 'Pond Poppers', category: 'Build & Play', icon: '🐸', color: '#abd391', description: 'Take turns lobbing seeds and reshaping the pond bank.' },
  { id: 'sandcastle-smash', title: 'Sandcastle Smash!', category: 'Build & Play', icon: '🏖️', color: '#f1bb70', description: 'Pull back a beach ball and topple the sandcastle.', path: 'sandcastle-smash.html' },
  { id: 'little-lost-things', title: 'Little Lost Things', category: 'Puzzles', icon: '🧦', color: '#f0b36a', description: 'Find five hidden things in each busy picture.' },
  { id: 'peek-and-find', title: 'Peek & Find', category: 'Puzzles', icon: '🔎', color: '#8fcbe6', description: 'Spot the little row of animals or shapes hiding in the grid.' },
  { id: 'wild-pairs', title: 'Wild Pairs', category: 'Puzzles', icon: '🦊', color: '#6b9f70', description: 'Find matching meadow friends.' },
  { id: 'sparky-assembly', title: 'Sparky’s Assembly Line', category: 'Puzzles', icon: '🤖', color: '#7192c4', description: 'Help Sparky move the crate home.' },
  { id: 'cheese-heist', title: 'The Enchanted Toyshop', category: 'Adventures', icon: '🧸', color: '#ae7fb6', description: 'Find the stars in a magical toyshop.' },
  { id: 'bunnys-picnic', title: 'Bunny’s Picnic', category: 'Adventures', icon: '🐰', color: '#d99787', description: 'Help woodland friends get ready for a picnic.' },
  { id: 'bunny-3d', title: 'Pip & the Lost Colors', category: 'Adventures', icon: '🌈', color: '#86a2d8', description: 'Bring the colors back to the meadow.', path: 'bunny-3d/adventure.html' },
  { id: 'bee-express', title: 'Bee Express', category: 'Jump & Run', icon: '🐝', color: '#f5cc65', description: 'Weave through giant grass, land on flowers, and shake to fly again.' },
  { id: 'fonouses', title: 'Φωνούλες', category: 'Build & Play', icon: '🔡', color: '#e9b949', description: 'Swipe letter creatures into battle and clean Μουτζούρης’s smudged signs.' },
  { id: 'fonouses-letters', title: 'Γραμματούλια · Letters Lab', category: 'Build & Play', icon: '🔤', color: '#3e7cb1', description: 'Nano Banana art for Αα and Ωω: hear each sound and swipe the letter creatures into battle.' },
  { id: 'fonouses-compare', title: 'Φωνούλες Art Test', category: 'Build & Play', icon: '🎨', color: '#e9b949', description: 'Compare three AI asset sets for the letter creatures and battle arena.', path: 'fonouses-compare.html' },
];

/** @param {{ id: string, path?: string }} game */
export function gamePath(game) {
  return game.path ?? game.id + '/';
}
