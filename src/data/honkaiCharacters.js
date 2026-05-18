const characters = [
  // 5★ Characters
  { id: 'the_herta', name: 'The Herta', rarity: 5, path: 'erudition', element: 'ice', desc: 'The true self of Herta, the genius who leads the Simulated Universe.' },
  { id: 'aglaea', name: 'Aglaea', rarity: 5, path: 'remembrance', element: 'lightning', desc: 'A member of the Chrysos Heir, wielding the power of remembrance.' },
  { id: 'anaxa', name: 'Anaxa', rarity: 5, path: 'erudition', element: 'wind', desc: '' },
  { id: 'castorice', name: 'Castorice', rarity: 5, path: 'remembrance', element: 'quantum', desc: '' },
  { id: 'mydei', name: 'Mydei', rarity: 5, path: 'destruction', element: 'imaginary', desc: '' },
  { id: 'tribbie', name: 'Tribbie', rarity: 5, path: 'harmony', element: 'quantum', desc: '' },
  { id: 'phainon', name: 'Phainon', rarity: 5, path: 'destruction', element: 'physical', desc: '' },
  { id: 'cyrene', name: 'Cyrene', rarity: 5, path: 'harmony', element: 'physical', desc: '' },
  { id: 'cipher', name: 'Cipher', rarity: 5, path: 'nihility', element: 'wind', desc: '' },
  { id: 'hyacine', name: 'Hyacine', rarity: 5, path: 'abundance', element: 'wind', desc: '' },
  { id: 'cipher', name: 'Cipher', rarity: 5, path: 'nihility', element: 'wind', desc: '' },
  { id: 'hysilens', name: 'Hysilens', rarity: 5, path: 'nihility', element: 'physical', desc: '' },
  { id: 'cerydra', name: 'Cerydra', rarity: 5, path: 'nihility', element: 'quantum', desc: '' },
  { id: 'saber', name: 'Saber', rarity: 5, path: 'destruction', element: 'quantum', desc: 'The King of Knights from a distant world, bound by a sacred oath.' },
  { id: 'archer', name: 'Archer', rarity: 5, path: 'hunt', element: 'fire', desc: 'The Counter Guardian from a distant world, a bow beyond compare.' },
  { id: 'dahlia', name: 'The Dahlia', rarity: 5, path: 'nihility', element: 'lightning', desc: '' },
  { id: 'cyrene', name: 'Cyrene', rarity: 5, path: 'harmony', element: 'physical', desc: '' },
  { id: 'sparxie', name: 'Sparxie', rarity: 5, path: 'erudition', element: 'lightning', desc: '' },
  { id: 'yaoguang', name: 'Yaoguang', rarity: 5, path: 'abundance', element: 'quantum', desc: '' },
  { id: 'fugue', name: 'Fugue', rarity: 5, path: 'nihility', element: 'fire', desc: 'A mysterious foxian traveler traversing the cosmos in search of purpose.' },
  { id: 'sunday', name: 'Sunday', rarity: 5, path: 'harmony', element: 'imaginary', desc: 'The former head of the Oak Family, now walking a path of redemption.' },
  { id: 'rappa', name: 'Rappa', rarity: 5, path: 'erudition', element: 'imaginary', desc: 'A cosmic ninja from the Slothnami Mercenary Group, fighting for justice.' },
  { id: 'lingsha', name: 'Lingsha', rarity: 5, path: 'abundance', element: 'fire', desc: 'A cauldron master of the Alchemy Commission, skilled in healing arts.' },
  { id: 'feixiao', name: 'Feixiao', rarity: 5, path: 'hunt', element: 'wind', desc: 'The Merlin of the Xianzhou Yaoqing, a general of unmatched speed.' },
  { id: 'jiaoqiu', name: 'Jiaoqiu', rarity: 5, path: 'nihility', element: 'fire', desc: 'A healer from the Xianzhou Luofu, master of the culinary arts.' },
  { id: 'yunli', name: 'Yunli', rarity: 5, path: 'destruction', element: 'physical', desc: 'A prodigy swordsmith of the Xianzhou, heir to the Huakai Tianxiang.' },
  { id: 'jade', name: 'Jade', rarity: 5, path: 'erudition', element: 'quantum', desc: 'A senior manager of the Strategic Investment Department, cold and calculating.' },
  { id: 'firefly', name: 'Firefly', rarity: 5, path: 'destruction', element: 'fire', desc: 'A soldier of the Glamoth Empire, piloting the SAM mechanical suit.' },
  { id: 'boothill', name: 'Boothill', rarity: 5, path: 'hunt', element: 'physical', desc: 'A cyborg cowboy from the Outworld, seeking revenge.' },
  { id: 'robin', name: 'Robin', rarity: 5, path: 'harmony', element: 'physical', desc: 'A galactic superstar from Penacony, her voice brings hope to all.' },
  { id: 'aventurine', name: 'Aventurine', rarity: 5, path: 'preservation', element: 'imaginary', desc: 'A senior manager of the Strategic Investment Department, a gambler at heart.' },
  { id: 'acheron', name: 'Acheron', rarity: 5, path: 'nihility', element: 'lightning', desc: 'A Galaxy Ranger wandering the cosmos, her blade cuts through fate itself.' },
  { id: 'black_swan', name: 'Black Swan', rarity: 5, path: 'nihility', element: 'wind', desc: 'A memokeeper from the Garden of Recollection, collector of memories.' },
  { id: 'sparkle', name: 'Sparkle', rarity: 5, path: 'harmony', element: 'quantum', desc: 'An elusive masked fool from Penacony, mistress of mischief.' },
  { id: 'dr_ratio', name: 'Dr. Ratio', rarity: 5, path: 'hunt', element: 'imaginary', desc: 'A scholar from the Intelligentsia Guild, pursuing the truth.' },
  { id: 'ruan_mei', name: 'Ruan Mei', rarity: 5, path: 'harmony', element: 'ice', desc: 'A member of the Genius Society, master of bio-engineering.' },
  { id: 'argenti', name: 'Argenti', rarity: 5, path: 'erudition', element: 'physical', desc: 'A knight of the Knights of Beauty, dedicated to Idrila.' },
  { id: 'huohuo', name: 'Huohuo', rarity: 5, path: 'abundance', element: 'wind', desc: 'A timid foxian judge of the Ten-Lords Commission, possessed by a heliobus.' },
  { id: 'topaz', name: 'Topaz & Numby', rarity: 5, path: 'hunt', element: 'fire', desc: 'A senior manager of the Strategic Investment Department, accompanied by Numby.' },
  { id: 'jingliu', name: 'Jingliu', rarity: 5, path: 'destruction', element: 'ice', desc: 'The legendary Sword Champion of the Xianzhou, now a wandering Mara-struck.' },
  { id: 'fu_xuan', name: 'Fu Xuan', rarity: 5, path: 'preservation', element: 'quantum', desc: 'The Master Diviner of the Xianzhou Luofu, who calculates all possibilities.' },
  { id: 'dan_heng_il', name: 'Dan Heng • IL', rarity: 5, path: 'destruction', element: 'imaginary', desc: 'The reincarnation of the High Elder of the Vidyadhara, bearing his former self.' },
  { id: 'kafka', name: 'Kafka', rarity: 5, path: 'nihility', element: 'lightning', desc: 'A member of the Stellaron Hunters, elegant and deadly.' },
  { id: 'blade', name: 'Blade', rarity: 5, path: 'destruction', element: 'wind', desc: 'A member of the Stellaron Hunters, cursed with immortality.' },
  { id: 'luocha', name: 'Luocha', rarity: 5, path: 'abundance', element: 'imaginary', desc: 'A mysterious merchant traveling the stars, carrying a coffin.' },
  { id: 'silver_wolf', name: 'Silver Wolf', rarity: 5, path: 'nihility', element: 'quantum', desc: 'A member of the Stellaron Hunters, an elite hacker.' },
  { id: 'jing_yuan', name: 'Jing Yuan', rarity: 5, path: 'erudition', element: 'lightning', desc: 'The Divine Foresight, general of the Xianzhou Luofu.' },
  { id: 'seele', name: 'Seele', rarity: 5, path: 'hunt', element: 'quantum', desc: 'A fiery member of Wildfire from the Underworld of Belobog.' },
  { id: 'bronya', name: 'Bronya', rarity: 5, path: 'harmony', element: 'wind', desc: 'The Supreme Guardian of Belobog, leading her people with resolve.' },
  { id: 'gepard', name: 'Gepard', rarity: 5, path: 'preservation', element: 'ice', desc: 'The captain of the Silvermane Guards, defender of Belobog.' },
  { id: 'yanqing', name: 'Yanqing', rarity: 5, path: 'hunt', element: 'ice', desc: 'A prodigy swordsman of the Xianzhou Luofu, lieutenant of the Cloud Knights.' },
  { id: 'bailu', name: 'Bailu', rarity: 5, path: 'abundance', element: 'lightning', desc: 'A young Vidyadhara healer of the Alchemy Commission.' },
  { id: 'welt', name: 'Welt', rarity: 5, path: 'nihility', element: 'imaginary', desc: 'A member of the Astral Express crew, a veteran from another world.' },
  { id: 'himeko', name: 'Himeko', rarity: 5, path: 'erudition', element: 'fire', desc: 'The navigator of the Astral Express, a brilliant engineer.' },
  { id: 'clara', name: 'Clara', rarity: 5, path: 'destruction', element: 'physical', desc: 'A kind girl living in Belobog accompanied by the robot Svarog.' },
  { id: 'bailu', name: 'Bailu', rarity: 5, path: 'abundance', element: 'lightning', desc: '' },
  { id: 'dmc', name: 'Trailblazer (Destruction)', rarity: 5, path: 'destruction', element: 'physical', desc: 'The Trailblazer who walks the path of Destruction.' },
  { id: 'fmc', name: 'Trailblazer (Fire)', rarity: 5, path: 'preservation', element: 'fire', desc: 'The Trailblazer who walks the path of Preservation.' },
  { id: 'imc', name: 'Trailblazer (Imaginary)', rarity: 5, path: 'harmony', element: 'imaginary', desc: 'The Trailblazer who walks the path of Harmony.' },
  { id: 'emc', name: 'Trailblazer (Erudition)', rarity: 5, path: 'erudition', element: 'imaginary', desc: 'The Trailblazer who walks the path of Erudition.' },
  { id: 'rmc', name: 'Trailblazer (Remembrance)', rarity: 5, path: 'remembrance', element: 'ice', desc: 'The Trailblazer who walks the path of Remembrance.' },

  // 4★ Characters
  { id: 'moze', name: 'Moze', rarity: 4, path: 'hunt', element: 'lightning', desc: 'A shadowguard of the Yaoqing, silent and deadly.' },
  { id: 'gallagher', name: 'Gallagher', rarity: 4, path: 'abundance', element: 'fire', desc: 'A bartender from Penacony with a mysterious past.' },
  { id: 'misha', name: 'Misha', rarity: 4, path: 'destruction', element: 'ice', desc: 'A young bellboy of the Reverie Hotel, kind-hearted and hardworking.' },
  { id: 'hanya', name: 'Hanya', rarity: 4, path: 'harmony', element: 'physical', desc: 'A judge of the Ten-Lords Commission, wielding a writing brush of judgment.' },
  { id: 'xueyi', name: 'Xueyi', rarity: 4, path: 'destruction', element: 'quantum', desc: 'A puppet judge of the Ten-Lords Commission seeking the truth.' },
  { id: 'guinaifen', name: 'Guinaifen', rarity: 4, path: 'nihility', element: 'fire', desc: 'A lively girl from the Xianzhou who became a food streamer.' },
  { id: 'lynx', name: 'Lynx', rarity: 4, path: 'abundance', element: 'quantum', desc: 'A young explorer and member of the Landau family.' },
  { id: 'luka', name: 'Luka', rarity: 4, path: 'nihility', element: 'physical', desc: 'A fighter from the Underworld, champion of the Fighting Festival.' },
  { id: 'yukong', name: 'Yukong', rarity: 4, path: 'harmony', element: 'imaginary', desc: 'The Helm Master of the Xianzhou Luofu\'s Sky-Faring Commission.' },
  { id: 'pela', name: 'Pela', rarity: 4, path: 'nihility', element: 'ice', desc: 'An intelligence officer of the Silvermane Guards, sharp and analytical.' },
  { id: 'tingyun', name: 'Tingyun', rarity: 4, path: 'harmony', element: 'lightning', desc: 'A charming amicassador of the Xianzhou Luofu.' },
  { id: 'qingque', name: 'Qingque', rarity: 4, path: 'erudition', element: 'quantum', desc: 'A librarian of the Xianzhou Luofu who prefers games over work.' },
  { id: 'sushang', name: 'Sushang', rarity: 4, path: 'hunt', element: 'physical', desc: 'A rising star of the Xianzhou Luofu\'s Cloud Knights.' },
  { id: 'hook', name: 'Hook', rarity: 4, path: 'destruction', element: 'fire', desc: 'The leader of the Underworld\'s Moles, a spirited little girl.' },
  { id: 'sampo', name: 'Sampo', rarity: 4, path: 'nihility', element: 'wind', desc: 'A merchant from the Underworld of Belobog, always up to something.' },
  { id: 'arlan', name: 'Arlan', rarity: 4, path: 'destruction', element: 'lightning', desc: 'The head of Herta Space Station\'s Security Department.' },
  { id: 'serval', name: 'Serval', rarity: 4, path: 'erudition', element: 'lightning', desc: 'A mechanic and musician of Belobog, owner of Nevermore.' },
  { id: 'natasha', name: 'Natasha', rarity: 4, path: 'abundance', element: 'physical', desc: 'A doctor of the Underworld, trusted by all of Belobog.' },
  { id: 'herta', name: 'Herta', rarity: 4, path: 'erudition', element: 'ice', desc: 'A puppet of the genius Herta, managing her Simulated Universe.' },
  { id: 'asta', name: 'Asta', rarity: 4, path: 'harmony', element: 'fire', desc: 'The lead researcher of Herta Space Station, from a wealthy family.' },
  { id: 'dan_heng', name: 'Dan Heng', rarity: 4, path: 'hunt', element: 'wind', desc: 'The reserved archivist of the Astral Express, carrying a hidden past.' },
  { id: 'march_7th', name: 'March 7th', rarity: 4, path: 'preservation', element: 'ice', desc: 'A lively girl aboard the Astral Express, fascinated by everything.' },
  { id: 'march_7th_img', name: 'March 7th (Imaginary)', rarity: 4, path: 'harmony', element: 'imaginary', desc: 'March 7th in a new role, supporting her companions.' },
  { id: 'ashveil', name: 'Ashveil', rarity: 5, path: 'hunt', element: 'lightning', desc: 'A detective of the Ashen Detective Agency, solving cases with instinct and wit.' },
  { id: 'evernight', name: 'Evernight', rarity: 5, path: 'remembrance', element: 'ice', desc: 'A child of Remembrance, Chrysos Heir who conceals the Coreflame of Time.' },
  { id: 'dan_heng_terrae', name: 'Dan Heng \u2022 Permansor Terrae', rarity: 5, path: 'preservation', element: 'physical', desc: 'The Chrysos Heir who guards the Earth\'s Coreflame, a guardian of Permanence.' },
];

const pathColors = {
  hunt: { bg: 'bg-green-500/20', text: 'text-green-300', border: 'border-green-500/30' },
  destruction: { bg: 'bg-red-500/20', text: 'text-red-300', border: 'border-red-500/30' },
  erudition: { bg: 'bg-blue-500/20', text: 'text-blue-300', border: 'border-blue-500/30' },
  harmony: { bg: 'bg-yellow-500/20', text: 'text-yellow-300', border: 'border-yellow-500/30' },
  nihility: { bg: 'bg-purple-500/20', text: 'text-purple-300', border: 'border-purple-500/30' },
  preservation: { bg: 'bg-cyan-500/20', text: 'text-cyan-300', border: 'border-cyan-500/30' },
  abundance: { bg: 'bg-emerald-500/20', text: 'text-emerald-300', border: 'border-emerald-500/30' },
  remembrance: { bg: 'bg-indigo-500/20', text: 'text-indigo-300', border: 'border-indigo-500/30' },
};

const elementColors = {
  fire: '#ef4444',
  ice: '#a5f3fc',
  lightning: '#a855f7',
  wind: '#4ade80',
  quantum: '#3b82f6',
  imaginary: '#eab308',
  physical: '#e2e8f0',
};

const pathIcons = {
  hunt: '🎯',
  destruction: '💥',
  erudition: '📚',
  harmony: '🎵',
  nihility: '🌑',
  preservation: '🛡️',
  abundance: '💚',
  remembrance: '💜',
};

const charImageModules = import.meta.glob('/src/assets/images/hsr/characters/**/*.png', { eager: true, query: '?url', import: 'default' });

export function getCharacterImageUrl(id) {
  return charImageModules[`/src/assets/images/hsr/characters/${id}.png`] || '';
}

const pathNames = {
  hunt: 'The Hunt',
  destruction: 'Destruction',
  erudition: 'Erudition',
  harmony: 'Harmony',
  nihility: 'Nihility',
  preservation: 'Preservation',
  abundance: 'Abundance',
  remembrance: 'Remembrance',
};

export function getCharacterById(id) {
  return characters.find(c => c.id === id) || null;
}

export function getAllCharacters() {
  return characters;
}

export function getPathColors(path) {
  return pathColors[path] || { bg: 'bg-gray-500/20', text: 'text-gray-300', border: 'border-gray-500/30' };
}

export function getElementColor(element) {
  return elementColors[element] || '#6b7280';
}

export function getPathIcon(path) {
  return pathIcons[path] || '❓';
}

export function getPathName(path) {
  return pathNames[path] || path;
}

export { characters };
