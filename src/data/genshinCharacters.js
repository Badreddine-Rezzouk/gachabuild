const characters = [
  { id: 'aino', name: 'Aino', rarity: 4, weapon: 'claymore', element: 'hydro', description: '' },
  { id: 'albedo', name: 'Albedo', rarity: 5, weapon: 'sword', element: 'geo', description: 'A mysterious alchemist and Chief Alchemist of the Knights of Favonius.' },
  { id: 'alhaitham', name: 'Alhaitham', rarity: 5, weapon: 'sword', element: 'dendro', description: 'The current Grand Scribe of the Sumeru Akademiya, a man of reason and logic.' },
  { id: 'aloy', name: 'Aloy', rarity: 5, weapon: 'bow', element: 'cryo', description: 'An outcast from the Nora tribe, a huntress from a distant world.' },
  { id: 'amber', name: 'Amber', rarity: 4, weapon: 'bow', element: 'pyro', description: 'The only Outrider of the Knights of Favonius, always ready to help.' },
  { id: 'arataki_itto', name: 'Arataki Itto', rarity: 5, weapon: 'claymore', element: 'geo', description: 'The energetic and boastful leader of the Arataki Gang.' },
  { id: 'arlecchino', name: 'Arlecchino', rarity: 5, weapon: 'polearm', element: 'pyro', description: 'The elegant and enigmatic Fourth of the Fatui Harbingers.' },
  { id: 'baizhu', name: 'Baizhu', rarity: 5, weapon: 'catalyst', element: 'dendro', description: 'The owner of Bubu Pharmacy, a doctor with mysterious motives.' },
  { id: 'barbara', name: 'Barbara', rarity: 4, weapon: 'catalyst', element: 'hydro', description: 'The deaconess of the Church of Favonius and a beloved idol.' },
  { id: 'beidou', name: 'Beidou', rarity: 4, weapon: 'claymore', element: 'electro', description: 'The fearless captain of the Crux, a fleet of ships based in Liyue.' },
  { id: 'bennett', name: 'Bennett', rarity: 4, weapon: 'sword', element: 'pyro', description: 'The unlucky yet optimistic leader of Bennett\'s Adventure Team.' },
  { id: 'candace', name: 'Candace', rarity: 4, weapon: 'polearm', element: 'hydro', description: 'The guardian of Aaru Village, protected by an ancient oath.' },
  { id: 'charlotte', name: 'Charlotte', rarity: 4, weapon: 'catalyst', element: 'cryo', description: 'An energetic journalist for The Steambird, always chasing the next story.' },
  { id: 'chasca', name: 'Chasca', rarity: 5, weapon: 'bow', element: 'anemo', description: 'A peacekeeper of the collective of plenty, riding the skies.' },
  { id: 'chevreuse', name: 'Chevreuse', rarity: 4, weapon: 'polearm', element: 'pyro', description: 'The captain of the Maison Gardiennage, dedicated to justice.' },
  { id: 'chiori', name: 'Chiori', rarity: 5, weapon: 'sword', element: 'geo', description: 'The renowned Inazuman fashion designer and owner of Chioriya Boutique.' },
  { id: 'chongyun', name: 'Chongyun', rarity: 4, weapon: 'claymore', element: 'cryo', description: 'An exorcist from a family of exorcists, who suffers from being a positive energy.' },
  { id: 'citlali', name: 'Citlali', rarity: 5, weapon: 'catalyst', element: 'cryo', description: 'A shaman from the Masters of the Night-Wind, keeper of ancient wisdom.' },
  { id: 'clorinde', name: 'Clorinde', rarity: 5, weapon: 'sword', element: 'electro', description: 'The champion duelist of Fontaine, unrivaled in the art of the blade.' },
  { id: 'collei', name: 'Collei', rarity: 4, weapon: 'bow', element: 'dendro', description: 'A trainee Forest Ranger who has overcome a dark past.' },
  { id: 'columbina', name: 'Columbina', rarity: 5, weapon: 'catalyst', element: 'hydro', description: 'The Third of the Fatui Harbingers, a mysterious and angelic figure.' },
  { id: 'cyno', name: 'Cyno', rarity: 5, weapon: 'polearm', element: 'electro', description: 'The General Mahamatra of the Sumeru Akademiya, upholder of the law.' },
  { id: 'dahlia', name: 'Dahlia', rarity: 4, weapon: 'sword', element: 'hydro', description: '' },
  { id: 'dehya', name: 'Dehya', rarity: 5, weapon: 'claymore', element: 'pyro', description: 'The fierce and honorable Eremite mercenary known as the Flame-Mane.' },
  { id: 'diluc', name: 'Diluc', rarity: 5, weapon: 'claymore', element: 'pyro', description: 'The wealthy young master of the Dawn Winery, a dark knight of justice.' },
  { id: 'diona', name: 'Diona', rarity: 4, weapon: 'bow', element: 'cryo', description: 'The talented but reluctant bartender of the Cat\'s Tail tavern.' },
  { id: 'dori', name: 'Dori', rarity: 4, weapon: 'claymore', element: 'electro', description: 'The exceedingly wealthy merchant of Sumeru, always chasing a profit.' },
  { id: 'durin', name: 'Durin', rarity: 5, weapon: 'sword', element: 'pyro', description: '' },
  { id: 'emilie', name: 'Emilie', rarity: 5, weapon: 'polearm', element: 'dendro', description: 'A renowned perfumer from Fontaine with a refined sense of smell.' },
  { id: 'escoffier', name: 'Escoffier', rarity: 5, weapon: 'polearm', element: 'cryo', description: '' },
  { id: 'eula', name: 'Eula', rarity: 5, weapon: 'claymore', element: 'cryo', description: 'The Spindrift Knight, descendant of the infamous Lawrence Clan.' },
  { id: 'faruzan', name: 'Faruzan', rarity: 4, weapon: 'bow', element: 'anemo', description: 'A researcher from Sumeru Akademiya who was trapped in ruins for a century.' },
  { id: 'fischl', name: 'Fischl', rarity: 4, weapon: 'bow', element: 'electro', description: 'The self-proclaimed Prinzessin der Verurteilung, accompanied by Oz.' },
  { id: 'flins', name: 'Flins', rarity: 5, weapon: 'polearm', element: 'electro', description: '' },
  { id: 'freminet', name: 'Freminet', rarity: 4, weapon: 'claymore', element: 'cryo', description: 'The shy and kind-hearted diver from Fontaine who explores the depths.' },
  { id: 'furina', name: 'Furina', rarity: 5, weapon: 'sword', element: 'hydro', description: 'The absolute focus of the stage of judgment, until the final applause sounds.' },
  { id: 'gaming', name: 'Gaming', rarity: 4, weapon: 'claymore', element: 'pyro', description: 'A performer of the Wushou dance from Liyue, full of passion.' },
  { id: 'ganyu', name: 'Ganyu', rarity: 5, weapon: 'bow', element: 'cryo', description: 'The secretary at Yuehai Pavilion. The blood of the qilin flows within her veins.' },
  { id: 'gorou', name: 'Gorou', rarity: 4, weapon: 'bow', element: 'geo', description: 'The valiant general of the Watatsumi Island forces.' },
  { id: 'hu_tao', name: 'Hu Tao', rarity: 5, weapon: 'polearm', element: 'pyro', description: 'The 77th Director of the Wangsheng Funeral Parlor, a poet of the macabre.' },
  { id: 'iansan', name: 'Iansan', rarity: 4, weapon: 'polearm', element: 'electro', description: '' },
  { id: 'ifa', name: 'Ifa', rarity: 4, weapon: 'catalyst', element: 'anemo', description: '' },
  { id: 'illuga', name: 'Illuga', rarity: 4, weapon: 'polearm', element: 'geo', description: '' },
  { id: 'ineffa', name: 'Ineffa', rarity: 5, weapon: 'polearm', element: 'electro', description: '' },
  { id: 'jahoda', name: 'Jahoda', rarity: 4, weapon: 'bow', element: 'anemo', description: '' },
  { id: 'jean', name: 'Jean', rarity: 5, weapon: 'sword', element: 'anemo', description: 'The acting Grand Master of the Knights of Favonius, dedicated to protecting Mondstadt.' },
  { id: 'kachina', name: 'Kachina', rarity: 4, weapon: 'polearm', element: 'geo', description: 'A young warrior from the Children of Echoes, brave at heart.' },
  { id: 'kaedehara_kazuha', name: 'Kaedehara Kazuha', rarity: 5, weapon: 'sword', element: 'anemo', description: 'A wandering samurai from Inazuma, his heart as free as the wind.' },
  { id: 'kaeya', name: 'Kaeya', rarity: 4, weapon: 'sword', element: 'cryo', description: 'The Cavalry Captain of the Knights of Favonius, a man with many secrets.' },
  { id: 'kamisato_ayaka', name: 'Kamisato Ayaka', rarity: 5, weapon: 'sword', element: 'cryo', description: 'The elegant and graceful eldest daughter of the Kamisato Clan.' },
  { id: 'kamisato_ayato', name: 'Kamisato Ayato', rarity: 5, weapon: 'sword', element: 'hydro', description: 'The head of the Kamisato Clan, a master strategist.' },
  { id: 'kaveh', name: 'Kaveh', rarity: 4, weapon: 'claymore', element: 'dendro', description: 'A renowned architect from Sumeru, with a heart full of ideals.' },
  { id: 'keqing', name: 'Keqing', rarity: 5, weapon: 'sword', element: 'electro', description: 'The Yuheng of the Liyue Qixing, who questions tradition and forges her own path.' },
  { id: 'kinich', name: 'Kinich', rarity: 5, weapon: 'claymore', element: 'dendro', description: 'A hunter from the Scions of the Canopy who moves through the jungle like a shadow.' },
  { id: 'kirara', name: 'Kirara', rarity: 4, weapon: 'sword', element: 'dendro', description: 'A courier from the Komaniya Express, delivering packages with a smile.' },
  { id: 'klee', name: 'Klee', rarity: 5, weapon: 'catalyst', element: 'pyro', description: 'The explosive-loving Knight of Favonius, a spark of endless joy.' },
  { id: 'kujou_sara', name: 'Kujou Sara', rarity: 4, weapon: 'bow', element: 'electro', description: 'A general of the Shogun\'s army, loyal to the Raiden Shogun.' },
  { id: 'kuki_shinobu', name: 'Kuki Shinobu', rarity: 4, weapon: 'sword', element: 'electro', description: 'The reliable deputy of the Arataki Gang, keeping Itto in check.' },
  { id: 'lan_yan', name: 'Lan Yan', rarity: 4, weapon: 'catalyst', element: 'anemo', description: '' },
  { id: 'lauma', name: 'Lauma', rarity: 5, weapon: 'catalyst', element: 'dendro', description: '' },
  { id: 'layla', name: 'Layla', rarity: 4, weapon: 'sword', element: 'cryo', description: 'A stressed student of Rtawahist who sleepwalks as her alter ego.' },
  { id: 'linnea', name: 'Linnea', rarity: 5, weapon: 'bow', element: 'geo', description: '' },
  { id: 'lisa', name: 'Lisa', rarity: 4, weapon: 'catalyst', element: 'electro', description: 'The librarian of the Knights of Favonius, powerful yet relaxed.' },
  { id: 'lynette', name: 'Lynette', rarity: 4, weapon: 'sword', element: 'anemo', description: 'A quiet and mysterious magician\'s assistant from Fontaine.' },
  { id: 'lyney', name: 'Lyney', rarity: 5, weapon: 'bow', element: 'pyro', description: 'The great magician of Fontaine, master of performance and trickery.' },
  { id: 'mavuika', name: 'Mavuika', rarity: 5, weapon: 'claymore', element: 'pyro', description: 'The flaming leader of the Collective of Plenty, burning with passion.' },
  { id: 'mika', name: 'Mika', rarity: 4, weapon: 'polearm', element: 'cryo', description: 'A young cartographer and front-line surveyor for the Knights of Favonius.' },
  { id: 'mona', name: 'Mona', rarity: 5, weapon: 'catalyst', element: 'hydro', description: 'A mysterious astrologer who speaks truth through hydromancy.' },
  { id: 'mualani', name: 'Mualani', rarity: 5, weapon: 'catalyst', element: 'hydro', description: 'A guide of the People of the Springs, riding the waves with joy.' },
  { id: 'nahida', name: 'Nahida', rarity: 5, weapon: 'catalyst', element: 'dendro', description: 'A caged bird secluded within the Sanctuary of Surasthana who can only see the world in her dreams.' },
  { id: 'navia', name: 'Navia', rarity: 5, weapon: 'claymore', element: 'geo', description: 'The president of the Spina di Rosula, a leader with style and compassion.' },
  { id: 'nefer', name: 'Nefer', rarity: 5, weapon: 'catalyst', element: 'dendro', description: '' },
  { id: 'neuvillette', name: 'Neuvillette', rarity: 5, weapon: 'catalyst', element: 'hydro', description: 'The Chief Justice of Fontaine, known as the Iudex, renowned for his unassailable impartiality.' },
  { id: 'nilou', name: 'Nilou', rarity: 5, weapon: 'sword', element: 'hydro', description: 'The dazzling star of the Zubayr Theater, a dancer of unparalleled grace.' },
  { id: 'ningguang', name: 'Ningguang', rarity: 4, weapon: 'catalyst', element: 'geo', description: 'The Tianquan of the Liyue Qixing, a woman of immense wealth and influence.' },
  { id: 'noelle', name: 'Noelle', rarity: 4, weapon: 'claymore', element: 'geo', description: 'The diligent maid of the Knights of Favonius, always eager to help.' },
  { id: 'ororon', name: 'Ororon', rarity: 4, weapon: 'bow', element: 'electro', description: '' },
  { id: 'qiqi', name: 'Qiqi', rarity: 5, weapon: 'sword', element: 'cryo', description: 'An adorable zombie and a herb gatherer for Bubu Pharmacy.' },
  { id: 'raiden_shogun', name: 'Raiden Shogun', rarity: 5, weapon: 'polearm', element: 'electro', description: 'Her Excellency, the Almighty Narukami Ogosho, who promised the people of Inazuma an unchanging Eternity.' },
  { id: 'razor', name: 'Razor', rarity: 4, weapon: 'claymore', element: 'electro', description: 'A wolf boy raised by wolves in Wolvendom, with a gentle soul.' },
  { id: 'rosaria', name: 'Rosaria', rarity: 4, weapon: 'polearm', element: 'cryo', description: 'A stern sister of the Church of Favonius who prefers the shadows.' },
  { id: 'sangonomiya_kokomi', name: 'Sangonomiya Kokomi', rarity: 5, weapon: 'catalyst', element: 'hydro', description: 'The divine priestess of Watatsumi Island, a brilliant strategist.' },
  { id: 'sayu', name: 'Sayu', rarity: 4, weapon: 'claymore', element: 'anemo', description: 'A diminutive ninja of the Shuumatsuban, always looking for a nap.' },
  { id: 'sethos', name: 'Sethos', rarity: 4, weapon: 'bow', element: 'electro', description: '' },
  { id: 'shenhe', name: 'Shenhe', rarity: 5, weapon: 'polearm', element: 'cryo', description: 'A disciple of the Cloud Retainer, bound by red ropes to suppress her nature.' },
  { id: 'shikanoin_heizou', name: 'Shikanoin Heizou', rarity: 4, weapon: 'catalyst', element: 'anemo', description: 'The sharp-witted detective of the Tenryou Commission.' },
  { id: 'sigewinne', name: 'Sigewinne', rarity: 5, weapon: 'bow', element: 'hydro', description: 'The head nurse of the Fortress of Meropide, caring for its inmates.' },
  { id: 'skirk', name: 'Skirk', rarity: 5, weapon: 'sword', element: 'cryo', description: '' },
  { id: 'sucrose', name: 'Sucrose', rarity: 4, weapon: 'catalyst', element: 'anemo', description: 'A shy and dedicated alchemist who experiments with bio-alchemy.' },
  { id: 'tartaglia', name: 'Tartaglia', rarity: 5, weapon: 'bow', element: 'hydro', description: 'The Eleventh of the Fatui Harbingers, a warrior who craves battle.' },
  { id: 'thoma', name: 'Thoma', rarity: 4, weapon: 'polearm', element: 'pyro', description: 'The helpful and warm-hearted housekeeper of the Kamisato Estate.' },
  { id: 'tighnari', name: 'Tighnari', rarity: 5, weapon: 'bow', element: 'dendro', description: 'The diligent Forest Ranger of the Avidya Forest, a keen botanist.' },
  { id: 'traveler_anemo', name: 'Traveler (Anemo)', rarity: 5, weapon: 'sword', element: 'anemo', description: 'A traveler from another world who wields the power of Anemo.' },
  { id: 'traveler_geo', name: 'Traveler (Geo)', rarity: 5, weapon: 'sword', element: 'geo', description: 'A traveler from another world who wields the power of Geo.' },
  { id: 'traveler_electro', name: 'Traveler (Electro)', rarity: 5, weapon: 'sword', element: 'electro', description: 'A traveler from another world who wields the power of Electro.' },
  { id: 'traveler_dendro', name: 'Traveler (Dendro)', rarity: 5, weapon: 'sword', element: 'dendro', description: 'A traveler from another world who wields the power of Dendro.' },
  { id: 'varesa', name: 'Varesa', rarity: 5, weapon: 'catalyst', element: 'electro', description: '' },
  { id: 'varka', name: 'Varka', rarity: 5, weapon: 'claymore', element: 'anemo', description: '' },
  { id: 'venti', name: 'Venti', rarity: 5, weapon: 'bow', element: 'anemo', description: 'One of the many bards of Mondstadt, who freely wanders the city\'s streets and alleys.' },
  { id: 'wanderer', name: 'Wanderer', rarity: 5, weapon: 'catalyst', element: 'anemo', description: 'A wanderer who walks the earth, carrying the weight of his past.' },
  { id: 'wriothesley', name: 'Wriothesley', rarity: 5, weapon: 'catalyst', element: 'cryo', description: 'The Administrator of the Fortress of Meropide, a man of justice and strength.' },
  { id: 'xiangling', name: 'Xiangling', rarity: 4, weapon: 'polearm', element: 'pyro', description: 'The head chef of the Wanmin Restaurant, always experimenting with new recipes.' },
  { id: 'xianyun', name: 'Xianyun', rarity: 5, weapon: 'catalyst', element: 'anemo', description: 'The Cloud Retainer, an adeptus who has taken human form.' },
  { id: 'xiao', name: 'Xiao', rarity: 5, weapon: 'polearm', element: 'anemo', description: 'The vigilant yaksha, protector of Liyue against ancient evils.' },
  { id: 'xilonen', name: 'Xilonen', rarity: 5, weapon: 'sword', element: 'geo', description: 'A renowned artisan from the Children of Echoes, forging with passion.' },
  { id: 'xingqiu', name: 'Xingqiu', rarity: 4, weapon: 'sword', element: 'hydro', description: 'The second son of the Feiyun Commerce Guild and a martial arts novelist.' },
  { id: 'xinyan', name: 'Xinyan', rarity: 4, weapon: 'claymore', element: 'pyro', description: 'A rock and roll musician from Liyue, who plays with fiery passion.' },
  { id: 'yae_miko', name: 'Yae Miko', rarity: 5, weapon: 'catalyst', element: 'electro', description: 'The cunning and elegant Guuji of the Grand Narukami Shrine.' },
  { id: 'yanfei', name: 'Yanfei', rarity: 4, weapon: 'catalyst', element: 'pyro', description: 'A half-xianyun legal advisor who serves as Liyue\'s best legal expert.' },
  { id: 'yaoyao', name: 'Yaoyao', rarity: 4, weapon: 'polearm', element: 'dendro', description: 'A kind-hearted disciple of the Cloud Retainer, always helping others.' },
  { id: 'yelan', name: 'Yelan', rarity: 5, weapon: 'bow', element: 'hydro', description: 'A mysterious operative who works in the shadows for Liyue.' },
  { id: 'yoimiya', name: 'Yoimiya', rarity: 5, weapon: 'bow', element: 'pyro', description: 'The energetic owner of Naganohara Fireworks, bringing joy with her creations.' },
  { id: 'yumemizuki_mizuki', name: 'Yumemizuki Mizuki', rarity: 5, weapon: 'catalyst', element: 'anemo', description: '' },
  { id: 'yun_jin', name: 'Yun Jin', rarity: 4, weapon: 'polearm', element: 'geo', description: 'A famous opera singer from Liyue who carries on traditional culture.' },
  { id: 'zhongli', name: 'Zhongli', rarity: 5, weapon: 'polearm', element: 'geo', description: 'A mysterious expert contracted by the Wangsheng Funeral Parlor. Extremely knowledgeable in all things.' },
  { id: 'zibai', name: 'Zibai', rarity: 5, weapon: 'sword', element: 'geo', description: '' },
];

const elementColors = {
  anemo: { bg: 'bg-emerald-500/20', text: 'text-emerald-300', border: 'border-emerald-500/30', glow: 'text-shadow-anemo', hex: '#4ade80' },
  geo: { bg: 'bg-amber-500/20', text: 'text-amber-300', border: 'border-amber-500/30', glow: 'text-shadow-geo', hex: '#eab308' },
  electro: { bg: 'bg-purple-500/20', text: 'text-purple-300', border: 'border-purple-500/30', glow: 'text-shadow-electro', hex: '#a855f7' },
  dendro: { bg: 'bg-green-500/20', text: 'text-green-300', border: 'border-green-500/30', glow: 'text-shadow-dendro', hex: '#22c55e' },
  hydro: { bg: 'bg-blue-500/20', text: 'text-blue-300', border: 'border-blue-500/30', glow: 'text-shadow-hydro', hex: '#3b82f6' },
  pyro: { bg: 'bg-red-500/20', text: 'text-red-300', border: 'border-red-500/30', glow: 'text-shadow-pyro', hex: '#ef4444' },
  cryo: { bg: 'bg-cyan-500/20', text: 'text-cyan-300', border: 'border-cyan-500/30', glow: 'text-shadow-cryo', hex: '#a5f3fc' },
};

const weaponIcons = {
  sword: '⚔️',
  claymore: '🪓',
  polearm: '🔱',
  bow: '🏹',
  catalyst: '🔮',
};

const weaponNames = {
  sword: 'Sword',
  claymore: 'Claymore',
  polearm: 'Polearm',
  bow: 'Bow',
  catalyst: 'Catalyst',
};

export function getCharacterById(id) {
  return characters.find(c => c.id === id) || null;
}

export function getAllCharacters() {
  return characters;
}

export function getElementColors(element) {
  return elementColors[element] || { bg: 'bg-gray-500/20', text: 'text-gray-300', border: 'border-gray-500/30', glow: '', hex: '#6b7280' };
}

export function getWeaponIcon(weapon) {
  return weaponIcons[weapon] || '❓';
}

export function getWeaponName(weapon) {
  return weaponNames[weapon] || weapon;
}

const charImageModules = import.meta.glob('/src/assets/images/genshin/characters/**/*.png', { eager: true, query: '?url', import: 'default' });

export function getCharacterImageUrl(id) {
  return charImageModules[`/src/assets/images/genshin/characters/${id}.png`] || '';
}

export function getElementIconUrl(element) {
  return `/images/genshin/characters/fallback.png`;
}

export { characters };
