const nameToId = {
  'Neuvillette': 'neuvillette',
  'Kazuha': 'kaedehara_kazuha',
  'Xilonen': 'xilonen',
  'Furina': 'furina',
  'Flins': 'flins',
  'Columbina': 'columbina',
  'Ineffa': 'ineffa',
  'Sucrose': 'sucrose',
  'Mavuika': 'mavuika',
  'Citlali': 'citlali',
  'Bennett': 'bennett',
  'Zibai': 'zibai',
  'Zhongli': 'zhongli',
  'Illuga': 'illuga',
  'Skirk': 'skirk',
  'Escoffier': 'escoffier',
  'Yelan': 'yelan',
  'Durin': 'durin',
  'Venti': 'venti',
  'Faruzan': 'faruzan',
  'Arlecchino': 'arlecchino',
  'Varka': 'varka',
  'Fischl': 'fischl',
  'Nefer': 'nefer',
  'Lauma': 'lauma',
  'Ayaka': 'kamisato_ayaka',
  'Shenhe': 'shenhe',
  'Wanderer': 'wanderer',
  'Navia': 'navia',
  'Raiden': 'raiden_shogun',
  'Varesa': 'varesa',
  'Iansan': 'iansan',
  'Hu Tao': 'hu_tao',
  'Wriothesley': 'wriothesley',
  'Childe': 'tartaglia',
  'Xiangling': 'xiangling',
  'Xiao': 'xiao',
  'Xianyun': 'xianyun',
  'Chasca': 'chasca',
  'Kinich': 'kinich',
  'Ganyu': 'ganyu',
  'Clorinde': 'clorinde',
  'Chevreuse': 'chevreuse',
  'Nilou': 'nilou',
  'Nahida': 'nahida',
  'Cyno': 'cyno',
  'Ayato': 'kamisato_ayato',
  'Kokomi': 'sangonomiya_kokomi',
  'Shinobu': 'kuki_shinobu',
  'Itto': 'arataki_itto',
  'Xingqiu': 'xingqiu',
  'Heizou': 'shikanoin_heizou',
  'Mizuki': 'yumemizuki_mizuki',
  'Mualani': 'mualani',
  'Sigewinne': 'sigewinne',
  'Chiori': 'chiori',
  'Albedo': 'albedo',
  'Baizhu': 'baizhu',
  'Dehya': 'dehya',
  'Alhaitham': 'alhaitham',
  'Tighnari': 'tighnari',
  'Yae Miko': 'yae_miko',
  'Yoimiya': 'yoimiya',
  'Eula': 'eula',
  'Klee': 'klee',
  'Keqing': 'keqing',
  'Mona': 'mona',
  'Qiqi': 'qiqi',
  'Diluc': 'diluc',
  'Jean': 'jean',
  'Lyney': 'lyney',
  'Gorou': 'gorou',
  'Yun Jin': 'yun_jin',
  'Sethos': 'sethos',
  'Kachina': 'kachina',
  'Gaming': 'gaming',
  'Charlotte': 'charlotte',
  'Freminet': 'freminet',
  'Lynette': 'lynette',
  'Kirara': 'kirara',
  'Kaveh': 'kaveh',
  'Yaoyao': 'yaoyao',
  'Layla': 'layla',
  'Candace': 'candace',
  'Collei': 'collei',
  'Sayu': 'sayu',
  'Yanfei': 'yanfei',
  'Rosaria': 'rosaria',
  'Xinyan': 'xinyan',
  'Noelle': 'noelle',
  'Ningguang': 'ningguang',
  'Beidou': 'beidou',
  'Razor': 'razor',
  'Chongyun': 'chongyun',
  'Diona': 'diona',
  'Dori': 'dori',
  'Amber': 'amber',
  'Barbara': 'barbara',
  'Kaeya': 'kaeya',
  'Lisa': 'lisa',
  'Mika': 'mika',
  'Ororon': 'ororon',
  'Aino': 'aino',
  'Jahoda': 'jahoda',
  'Dahlia': 'dahlia',
  'Ifa': 'ifa',
  'Thoma': 'thoma',
  'Emilie': 'emilie',
  'Xinyan': 'xinyan',
  'Sangonomiya Kokomi': 'sangonomiya_kokomi',
  'Arataki Itto': 'arataki_itto',
  'Kaedehara Kazuha': 'kaedehara_kazuha',
  'Kamisato Ayaka': 'kamisato_ayaka',
  'Kamisato Ayato': 'kamisato_ayato',
  'Kuki Shinobu': 'kuki_shinobu',
  'Raiden Shogun': 'raiden_shogun',
  'Shikanoin Heizou': 'shikanoin_heizou',
  'Tartaglia': 'tartaglia',
  'Yumemizuki Mizuki': 'yumemizuki_mizuki',
  'Linnea': 'linnea',
};

const teams = [
  // Popular Teams (from genshin.gg)
  { characterName: 'Neuvillette', variantName: 'Popular', roles: [
    { role: 'Main DPS', character: 'Neuvillette' }, { role: 'Support', character: 'Kazuha' }, { role: 'Support', character: 'Xilonen' }, { role: 'Support', character: 'Furina' }
  ] },
  { characterName: 'Flins', variantName: 'Popular', roles: [
    { role: 'Main DPS', character: 'Flins' }, { role: 'Support', character: 'Columbina' }, { role: 'Support', character: 'Ineffa' }, { role: 'Support', character: 'Sucrose' }
  ] },
  { characterName: 'Mavuika', variantName: 'Popular', roles: [
    { role: 'Main DPS', character: 'Mavuika' }, { role: 'Support', character: 'Xilonen' }, { role: 'Support', character: 'Citlali' }, { role: 'Support', character: 'Bennett' }
  ] },
  { characterName: 'Zibai', variantName: 'Popular', roles: [
    { role: 'Main DPS', character: 'Zibai' }, { role: 'Support', character: 'Columbina' }, { role: 'Support', character: 'Zhongli' }, { role: 'Support', character: 'Illuga' }
  ] },
  { characterName: 'Skirk', variantName: 'Popular', roles: [
    { role: 'Main DPS', character: 'Skirk' }, { role: 'Support', character: 'Escoffier' }, { role: 'Support', character: 'Yelan' }, { role: 'Support', character: 'Furina' }
  ] },
  { characterName: 'Durin', variantName: 'Popular', roles: [
    { role: 'Sub-DPS', character: 'Durin' }, { role: 'Support', character: 'Venti' }, { role: 'Support', character: 'Bennett' }, { role: 'Support', character: 'Faruzan' }
  ] },
  { characterName: 'Arlecchino', variantName: 'Popular', roles: [
    { role: 'Main DPS', character: 'Arlecchino' }, { role: 'Support', character: 'Kazuha' }, { role: 'Support', character: 'Xilonen' }, { role: 'Support', character: 'Bennett' }
  ] },
  { characterName: 'Varka', variantName: 'Popular', roles: [
    { role: 'Main DPS', character: 'Varka' }, { role: 'Support', character: 'Durin' }, { role: 'Support', character: 'Venti' }, { role: 'Support', character: 'Bennett' }
  ] },
  { characterName: 'Columbina', variantName: 'Popular', roles: [
    { role: 'Sub-DPS', character: 'Columbina' }, { role: 'Support', character: 'Ineffa' }, { role: 'Support', character: 'Sucrose' }, { role: 'Sub-DPS', character: 'Fischl' }
  ] },
  { characterName: 'Nefer', variantName: 'Popular', roles: [
    { role: 'Main DPS', character: 'Nefer' }, { role: 'Support', character: 'Columbina' }, { role: 'Support', character: 'Lauma' }, { role: 'Support', character: 'Zhongli' }
  ] },
  { characterName: 'Ayaka', variantName: 'Popular', roles: [
    { role: 'Main DPS', character: 'Ayaka' }, { role: 'Support', character: 'Escoffier' }, { role: 'Support', character: 'Shenhe' }, { role: 'Support', character: 'Furina' }
  ] },

  // Off-Meta Teams (from genshin.gg)
  { characterName: 'Wanderer', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Wanderer' }, { role: 'Support', character: 'Durin' }, { role: 'Support', character: 'Bennett' }, { role: 'Support', character: 'Faruzan' }
  ] },
  { characterName: 'Navia', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Navia' }, { role: 'Support', character: 'Columbina' }, { role: 'Support', character: 'Ineffa' }, { role: 'Support', character: 'Xilonen' }
  ] },
  { characterName: 'Raiden', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Raiden' }, { role: 'Support', character: 'Neuvillette' }, { role: 'Support', character: 'Kazuha' }, { role: 'Support', character: 'Furina' }
  ] },
  { characterName: 'Varesa', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Varesa' }, { role: 'Support', character: 'Mavuika' }, { role: 'Support', character: 'Chevreuse' }, { role: 'Support', character: 'Iansan' }
  ] },
  { characterName: 'Hu Tao', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Hu Tao' }, { role: 'Support', character: 'Citlali' }, { role: 'Support', character: 'Yelan' }, { role: 'Support', character: 'Furina' }
  ] },
  { characterName: 'Wriothesley', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Wriothesley' }, { role: 'Support', character: 'Escoffier' }, { role: 'Support', character: 'Yelan' }, { role: 'Support', character: 'Furina' }
  ] },
  { characterName: 'Childe', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Childe' }, { role: 'Support', character: 'Kazuha' }, { role: 'Support', character: 'Bennett' }, { role: 'Support', character: 'Xiangling' }
  ] },
  { characterName: 'Venti', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Venti' }, { role: 'Support', character: 'Bennett' }, { role: 'Support', character: 'Fischl' }, { role: 'Support', character: 'Faruzan' }
  ] },
  { characterName: 'Xiao', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Xiao' }, { role: 'Support', character: 'Durin' }, { role: 'Support', character: 'Xianyun' }, { role: 'Support', character: 'Faruzan' }
  ] },
  { characterName: 'Chasca', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Chasca' }, { role: 'Support', character: 'Citlali' }, { role: 'Support', character: 'Furina' }, { role: 'Support', character: 'Bennett' }
  ] },
  { characterName: 'Kinich', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Kinich' }, { role: 'Support', character: 'Durin' }, { role: 'Support', character: 'Bennett' }, { role: 'Support', character: 'Iansan' }
  ] },
  { characterName: 'Ganyu', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Ganyu' }, { role: 'Support', character: 'Escoffier' }, { role: 'Support', character: 'Shenhe' }, { role: 'Support', character: 'Furina' }
  ] },
  { characterName: 'Clorinde', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Clorinde' }, { role: 'Support', character: 'Durin' }, { role: 'Support', character: 'Chevreuse' }, { role: 'Support', character: 'Fischl' }
  ] },
  { characterName: 'Nilou', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Nilou' }, { role: 'Support', character: 'Columbina' }, { role: 'Support', character: 'Lauma' }, { role: 'Support', character: 'Nahida' }
  ] },
  { characterName: 'Cyno', variantName: 'Off-Meta', roles: [
    { role: 'Main DPS', character: 'Cyno' }, { role: 'Support', character: 'Columbina' }, { role: 'Support', character: 'Ineffa' }, { role: 'Support', character: 'Xilonen' }
  ] },
];

export function getCharId(name) {
  if (nameToId[name]) return nameToId[name];
  for (const [key, id] of Object.entries(nameToId)) {
    if (name.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(name.toLowerCase())) return id;
  }
  return null;
}

export function getTeamsByCharacter(charName) {
  return teams.filter(t => t.characterName === charName);
}

export function getAllTeams() {
  return teams;
}

export function getAllTeamCharacters() {
  return [...new Set(teams.map(t => t.characterName))];
}

export { teams };
