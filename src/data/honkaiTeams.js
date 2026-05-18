const nameToId = {
  'The Herta': 'the_herta',
  'Herta': 'herta',
  'Archer': 'archer',
  'Aglaea': 'aglaea',
  'Anaxa': 'anaxa',
  'Castorice': 'castorice',
  'Mydei': 'mydei',
  'Phainon': 'phainon',
  'Tribbie': 'tribbie',
  'Cyrene': 'cyrene',
  'Cipher': 'cipher',
  'Hyacine': 'hyacine',
  'Hysilens': 'hysilens',
  'Cerydra': 'cerydra',
  'Saber': 'saber',
  'The Dahlia': 'dahlia',
  'Sparxie': 'sparxie',
  'Yao Guang': 'yaoguang',
  'Fugue': 'fugue',
  'Sunday': 'sunday',
  'Rappa': 'rappa',
  'Lingsha': 'lingsha',
  'Feixiao': 'feixiao',
  'Jiaoqiu': 'jiaoqiu',
  'Yunli': 'yunli',
  'Jade': 'jade',
  'Firefly': 'firefly',
  'Boothill': 'boothill',
  'Robin': 'robin',
  'Aventurine': 'aventurine',
  'Acheron': 'acheron',
  'Black Swan': 'black_swan',
  'Sparkle': 'sparkle',
  'Dr. Ratio': 'dr_ratio',
  'Ruan Mei': 'ruan_mei',
  'Argenti': 'argenti',
  'Huohuo': 'huohuo',
  'Topaz': 'topaz',
  'Jingliu': 'jingliu',
  'Fu Xuan': 'fu_xuan',
  'Imbibitor Lunae': 'dan_heng_il',
  'Kafka': 'kafka',
  'Blade': 'blade',
  'Luocha': 'luocha',
  'Silver Wolf': 'silver_wolf',
  'Jing Yuan': 'jing_yuan',
  'Seele': 'seele',
  'Bronya': 'bronya',
  'Gepard': 'gepard',
  'Yanqing': 'yanqing',
  'Bailu': 'bailu',
  'Welt': 'welt',
  'Himeko': 'himeko',
  'Clara': 'clara',
  'Moze': 'moze',
  'Gallagher': 'gallagher',
  'Misha': 'misha',
  'Hanya': 'hanya',
  'Xueyi': 'xueyi',
  'Guinaifen': 'guinaifen',
  'Lynx': 'lynx',
  'Luka': 'luka',
  'Yukong': 'yukong',
  'Pela': 'pela',
  'Tingyun': 'tingyun',
  'Qingque': 'qingque',
  'Sushang': 'sushang',
  'Hook': 'hook',
  'Sampo': 'sampo',
  'Arlan': 'arlan',
  'Serval': 'serval',
  'Natasha': 'natasha',
  'Asta': 'asta',
  'Dan Heng': 'dan_heng',
  'March 7th': 'march_7th',
  'March 7th (Imaginary)': 'march_7th_img',
  'Trailblazer': 'dmc',
  'Trailblazer (Ice)': 'rmc',
  'Trailblazer (Fire)': 'fmc',
  'Trailblazer (Imaginary)': 'imc',
  'Trailblazer (Remembrance)': 'rmc',
  'Trailblazer (Lightning)': 'emc',
  'Topaz & Numby': 'topaz',
  'Dan Heng - Imbibitor Lunae': 'dan_heng_il',
  'Ashveil': 'ashveil',
  'Evernight': 'evernight',
  'Permansor Terrae': 'dan_heng_terrae',
};

const teams = [
  {
    element: 'Quantum',
    characterName: 'Archer',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Archer' },
      { role: 'Support', character: 'Trailblazer (Ice)' },
      { role: 'Support', character: 'Hanya' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Archer',
    variantName: 'Hypercarry Team',
    roles: [
      { role: 'DPS', character: 'Archer' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Support', character: 'Yao Guang' },
      { role: 'Sustain', character: 'Permansor Terrae' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Castorice',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Castorice' },
      { role: 'Support', character: 'Trailblazer (Ice)' },
      { role: 'Support', character: 'Pela' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Castorice',
    variantName: 'Hypercarry Team',
    roles: [
      { role: 'DPS', character: 'Castorice' },
      { role: 'Support', character: 'Evernight' },
      { role: 'Support', character: 'Cyrene' },
      { role: 'Sustain', character: 'Hyacine' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Castorice',
    variantName: 'Dual DPS Team',
    roles: [
      { role: 'DPS', character: 'Castorice' },
      { role: 'DPS', character: 'Mydei' },
      { role: 'Support', character: 'Tribbie' },
      { role: 'Sustain', character: 'Gallagher' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Jade',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Jade' },
      { role: 'DPS', character: 'Herta' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Jade',
    variantName: 'Erudition Team',
    roles: [
      { role: 'DPS', character: 'Jade' },
      { role: 'DPS', character: 'The Herta' },
      { role: 'Support', character: 'Robin' },
      { role: 'Sustain', character: 'Lingsha' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Jade',
    variantName: 'AoE Attack Team',
    roles: [
      { role: 'DPS', character: 'Jade' },
      { role: 'DPS', character: 'Blade' },
      { role: 'Support', character: 'Sunday' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Xueyi',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Xueyi' },
      { role: 'Support', character: 'Asta' },
      { role: 'Support', character: 'Trailblazer (Imaginary)' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Xueyi',
    variantName: 'Mono-Quantum',
    roles: [
      { role: 'DPS', character: 'Xueyi' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Support', character: 'Silver Wolf' },
      { role: 'Sustain', character: 'Fu Xuan' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Xueyi',
    variantName: 'Break Effect',
    roles: [
      { role: 'DPS', character: 'Xueyi' },
      { role: 'Support', character: 'Trailblazer (Imaginary)' },
      { role: 'Support', character: 'Ruan Mei' },
      { role: 'Sustain', character: 'Lingsha' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Silver Wolf',
    variantName: 'F2P',
    roles: [
      { role: 'Support', character: 'Silver Wolf' },
      { role: 'DPS', character: 'Qingque' },
      { role: 'DPS', character: 'Xueyi' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Silver Wolf',
    variantName: 'Premium',
    roles: [
      { role: 'Support', character: 'Silver Wolf' },
      { role: 'DPS', character: 'Qingque' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Utility', character: 'Fu Xuan' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Seele',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Seele' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Trailblazer (Fire)' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Seele',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Seele' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Support', character: 'Cerydra' },
      { role: 'Sustain', character: 'Permansor Terrae' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Qingque',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Qingque' },
      { role: 'DPS', character: 'Dan Heng' },
      { role: 'Sustain', character: 'March 7th' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Qingque',
    variantName: 'Mono-Quantum',
    roles: [
      { role: 'DPS', character: 'Qingque' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Support', character: 'Silver Wolf' },
      { role: 'Utility', character: 'Fu Xuan' }
    ]
  },
  {
    element: 'Quantum',
    characterName: 'Qingque',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Qingque' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Support', character: 'Tingyun' },
      { role: 'Utility', character: 'Fu Xuan' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Ashveil',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Ashveil' },
      { role: 'Support', character: 'Herta' },
      { role: 'Support', character: 'Trailblazer (Ice)' },
      { role: 'Sustain', character: 'Permansor Terrae' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Ashveil',
    variantName: 'Hypercarry',
    roles: [
      { role: 'DPS', character: 'Ashveil' },
      { role: 'Support', character: 'Sunday' },
      { role: 'Support', character: 'Tribbie' },
      { role: 'Sustain', character: 'Permansor Terrae' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Ashveil',
    variantName: 'Sub-DPS',
    roles: [
      { role: 'Sub-DPS', character: 'Ashveil' },
      { role: 'Main DPS', character: 'Feixiao' },
      { role: 'Support', character: 'Robin' },
      { role: 'Sustain', character: 'Permansor Terrae' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Aglaea',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Aglaea' },
      { role: 'Support', character: 'Trailblazer (Ice)' },
      { role: 'Sustain', character: 'Asta' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Aglaea',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Aglaea' },
      { role: 'Support', character: 'Sunday' },
      { role: 'Support', character: 'Cyrene' },
      { role: 'Sustain', character: 'Permansor Terrae' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Acheron',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Acheron' },
      { role: 'Support', character: 'Asta' },
      { role: 'Support', character: 'Trailblazer (Fire)' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Acheron',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Acheron' },
      { role: 'Support', character: 'Jiaoqiu' },
      { role: 'Support', character: 'Cipher' },
      { role: 'Sustain', character: 'Aventurine' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Acheron',
    variantName: 'E2 Acheron',
    roles: [
      { role: 'DPS', character: 'Acheron' },
      { role: 'Support', character: 'Jiaoqiu' },
      { role: 'Support', character: 'Sunday' },
      { role: 'Sustain', character: 'Aventurine' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Kafka',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Kafka' },
      { role: 'DPS', character: 'Dan Heng' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Kafka',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Hysilens' },
      { role: 'Support', character: 'Kafka' },
      { role: 'Support', character: 'Ruan Mei' },
      { role: 'Sustain', character: 'Permansor Terrae' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Kafka',
    variantName: 'Triple DoT',
    roles: [
      { role: 'DPS', character: 'Hysilens' },
      { role: 'Support', character: 'Kafka' },
      { role: 'Support', character: 'Black Swan' },
      { role: 'Sustain', character: 'Huohuo' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Jing Yuan',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Jing Yuan' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Trailblazer (Fire)' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Jing Yuan',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Jing Yuan' },
      { role: 'Support', character: 'Sunday' },
      { role: 'Support', character: 'Robin' },
      { role: 'Sustain', character: 'Aventurine' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Serval',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Serval' },
      { role: 'DPS', character: 'Dan Heng' },
      { role: 'Sustain', character: 'March 7th' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Serval',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Serval' },
      { role: 'DPS', character: 'The Herta' },
      { role: 'Support', character: 'Tribbie' },
      { role: 'Sustain', character: 'Lingsha' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Arlan',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Arlan' },
      { role: 'DPS', character: 'Dan Heng' },
      { role: 'Sustain', character: 'March 7th' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Lightning',
    characterName: 'Arlan',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Arlan' },
      { role: 'Support', character: 'Tingyun' },
      { role: 'Support', character: 'Bronya' },
      { role: 'Sustain', character: 'Aventurine' }
    ]
  },
  {
    element: 'Fire',
    characterName: 'Sparxie',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Sparxie' },
      { role: 'Support', character: 'Trailblazer (Lightning)' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Gallagher' }
    ]
  },
  {
    element: 'Fire',
    characterName: 'Sparxie',
    variantName: 'Elation',
    roles: [
      { role: 'DPS', character: 'Sparxie' },
      { role: 'Support', character: 'Silver Wolf Lv.999' },
      { role: 'Support', character: 'Yao Guang' },
      { role: 'Sustain', character: 'Huohuo' }
    ]
  },
  {
    element: 'Fire',
    characterName: 'Sparxie',
    variantName: 'Hypercarry',
    roles: [
      { role: 'DPS', character: 'Sparxie' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Support', character: 'Yao Guang' },
      { role: 'Sustain', character: 'Permansor Terrae' }
    ]
  },
  {
    element: 'Fire',
    characterName: 'Firefly',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Firefly' },
      { role: 'Support', character: 'Trailblazer (Imaginary)' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Fire',
    characterName: 'Firefly',
    variantName: 'Super Break',
    roles: [
      { role: 'DPS', character: 'Firefly' },
      { role: 'Support', character: 'Fugue' },
      { role: 'Support', character: 'The Dahlia' },
      { role: 'Sustain', character: 'Lingsha' }
    ]
  },
  {
    element: 'Fire',
    characterName: 'Topaz',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Topaz' },
      { role: 'DPS', character: 'March 7th (Imaginary)' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Fire',
    characterName: 'Topaz',
    variantName: 'Premium',
    roles: [
      { role: 'Sub-DPS', character: 'Topaz' },
      { role: 'DPS', character: 'Dr. Ratio' },
      { role: 'Support', character: 'Robin' },
      { role: 'Sustain', character: 'Aventurine' }
    ]
  },
  {
    element: 'Fire',
    characterName: 'Topaz',
    variantName: 'Mono-Fire',
    roles: [
      { role: 'Sub-DPS', character: 'Topaz' },
      { role: 'DPS', character: 'Himeko' },
      { role: 'Support', character: 'Silver Wolf' },
      { role: 'Utility', character: 'Fu Xuan' }
    ]
  },
  {
    element: 'Fire',
    characterName: 'Himeko',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Himeko' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Trailblazer (Fire)' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Fire',
    characterName: 'Himeko',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Himeko' },
      { role: 'Sub-DPS', character: 'Topaz' },
      { role: 'Support', character: 'Ruan Mei' },
      { role: 'Sustain', character: 'Aventurine' }
    ]
  },
  {
    element: 'Fire',
    characterName: 'Hook',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Hook' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Trailblazer (Fire)' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Fire',
    characterName: 'Hook',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Hook' },
      { role: 'Support', character: 'Tingyun' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Sustain', character: 'Aventurine' }
    ]
  },
  {
    element: 'Ice',
    characterName: 'The Herta',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'The Herta' },
      { role: 'Support', character: 'Herta' },
      { role: 'Support', character: 'Trailblazer (Ice)' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Ice',
    characterName: 'The Herta',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'The Herta' },
      { role: 'Support', character: 'Anaxa' },
      { role: 'Support', character: 'Tribbie' },
      { role: 'Sustain', character: 'Permansor Terrae' }
    ]
  },
  {
    element: 'Ice',
    characterName: 'Misha',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Misha' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Yukong' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Ice',
    characterName: 'Misha',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Misha' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Support', character: 'Tingyun' },
      { role: 'Sustain', character: 'Huohuo' }
    ]
  },
  {
    element: 'Ice',
    characterName: 'Misha',
    variantName: 'Remembrance',
    roles: [
      { role: 'DPS', character: 'Misha' },
      { role: 'Support', character: 'March 7th' },
      { role: 'Sustain', character: 'Gepard' },
      { role: 'Sustain', character: 'Luocha' }
    ]
  },
  {
    element: 'Ice',
    characterName: 'Jingliu',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Jingliu' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Trailblazer (Ice)' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Ice',
    characterName: 'Jingliu',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Jingliu' },
      { role: 'Support', character: 'Sunday' },
      { role: 'Support', character: 'Tribbie' },
      { role: 'Sustain', character: 'Hyacine' }
    ]
  },
  {
    element: 'Ice',
    characterName: 'Jingliu',
    variantName: 'Double DPS',
    roles: [
      { role: 'DPS', character: 'Jingliu' },
      { role: 'DPS', character: 'Blade' },
      { role: 'Support', character: 'Tribbie' },
      { role: 'Sustain', character: 'Hyacine' }
    ]
  },
  {
    element: 'Ice',
    characterName: 'Yanqing',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Yanqing' },
      { role: 'DPS', character: 'Yukong' },
      { role: 'Sustain', character: 'Trailblazer (Fire)' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Ice',
    characterName: 'Yanqing',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Yanqing' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Support', character: 'Tingyun' },
      { role: 'Sustain', character: 'Aventurine' }
    ]
  },
  {
    element: 'Ice',
    characterName: 'Yanqing',
    variantName: 'Mono-Ice',
    roles: [
      { role: 'DPS', character: 'Yanqing' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Support', character: 'Silver Wolf' },
      { role: 'Sustain', character: 'Gepard' }
    ]
  },
  {
    element: 'Ice',
    characterName: 'Herta',
    variantName: 'F2P',
    roles: [
      { role: 'Sub-DPS', character: 'Herta' },
      { role: 'DPS', character: 'Serval' },
      { role: 'Sustain', character: 'March 7th' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Ice',
    characterName: 'Herta',
    variantName: 'Premium',
    roles: [
      { role: 'Sub-DPS', character: 'Herta' },
      { role: 'DPS', character: 'The Herta' },
      { role: 'Support', character: 'Tribbie' },
      { role: 'Sustain', character: 'Lingsha' }
    ]
  },
  {
    element: 'Wind',
    characterName: 'Saber',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Saber' },
      { role: 'Support', character: 'Trailblazer (Ice)' },
      { role: 'Support', character: 'Tingyun' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Wind',
    characterName: 'Saber',
    variantName: 'Hypercarry',
    roles: [
      { role: 'DPS', character: 'Saber' },
      { role: 'Support', character: 'Sunday' },
      { role: 'Support', character: 'Robin' },
      { role: 'Sustain', character: 'Huohuo' }
    ]
  },
  {
    element: 'Wind',
    characterName: 'Anaxa',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Anaxa' },
      { role: 'Support', character: 'Trailblazer (Ice)' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Wind',
    characterName: 'Anaxa',
    variantName: 'Hypercarry',
    roles: [
      { role: 'DPS', character: 'Anaxa' },
      { role: 'Support', character: 'Cyrene' },
      { role: 'Support', character: 'Cerydra' },
      { role: 'Sustain', character: 'Permansor Terrae' }
    ]
  },
  {
    element: 'Wind',
    characterName: 'Anaxa',
    variantName: 'Dual DPS',
    roles: [
      { role: 'DPS', character: 'Anaxa' },
      { role: 'Support', character: 'The Herta' },
      { role: 'Support', character: 'Tribbie' },
      { role: 'Sustain', character: 'Permansor Terrae' }
    ]
  },
  {
    element: 'Wind',
    characterName: 'Feixiao',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Feixiao' },
      { role: 'DPS', character: 'March 7th (Imaginary)' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Wind',
    characterName: 'Feixiao',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Feixiao' },
      { role: 'Sub-DPS', character: 'Ashveil' },
      { role: 'Support', character: 'Robin' },
      { role: 'Sustain', character: 'Permansor Terrae' }
    ]
  },
  {
    element: 'Wind',
    characterName: 'Blade',
    variantName: 'F2P',
    roles: [
      { role: 'Sub-DPS', character: 'Blade' },
      { role: 'DPS', character: 'Dan Heng' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Wind',
    characterName: 'Blade',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Blade' },
      { role: 'Support', character: 'Sunday' },
      { role: 'Support', character: 'Tribbie' },
      { role: 'Sustain', character: 'Hyacine' }
    ]
  },
  {
    element: 'Wind',
    characterName: 'Blade',
    variantName: 'Double DPS',
    roles: [
      { role: 'DPS', character: 'Blade' },
      { role: 'DPS', character: 'Jingliu' },
      { role: 'Support', character: 'Tribbie' },
      { role: 'Sustain', character: 'Hyacine' }
    ]
  },
  {
    element: 'Wind',
    characterName: 'Dan Heng',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Dan Heng' },
      { role: 'DPS', character: 'Serval' },
      { role: 'Sustain', character: 'Trailblazer (Fire)' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Wind',
    characterName: 'Dan Heng',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Dan Heng' },
      { role: 'Support', character: 'Welt' },
      { role: 'Support', character: 'Sunday' },
      { role: 'Sustain', character: 'Huohuo' }
    ]
  },
  {
    element: 'Wind',
    characterName: 'Sampo',
    variantName: 'F2P',
    roles: [
      { role: 'Sub-DPS', character: 'Sampo' },
      { role: 'DPS', character: 'Serval' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Wind',
    characterName: 'Sampo',
    variantName: 'Premium',
    roles: [
      { role: 'Sub-DPS', character: 'Sampo' },
      { role: 'DPS', character: 'Kafka' },
      { role: 'Support', character: 'Ruan Mei' },
      { role: 'Sustain', character: 'Huohuo' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'Silver Wolf Lv.999',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Silver Wolf Lv.999' },
      { role: 'Support', character: 'Trailblazer (Lightning)' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'Silver Wolf Lv.999',
    variantName: 'Hypercarry',
    roles: [
      { role: 'DPS', character: 'Silver Wolf Lv.999' },
      { role: 'Sub-DPS', character: 'Sparxie' },
      { role: 'Support', character: 'Yao Guang' },
      { role: 'Sustain', character: 'Huohuo' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'Mydei',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Mydei' },
      { role: 'Support', character: 'Trailblazer (Ice)' },
      { role: 'Support', character: 'Pela' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'Mydei',
    variantName: 'Super Break',
    roles: [
      { role: 'DPS', character: 'Mydei' },
      { role: 'Support', character: 'Cyrene' },
      { role: 'Support', character: 'Cerydra' },
      { role: 'Sustain', character: 'Hyacine' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'Rappa',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Rappa' },
      { role: 'Support', character: 'Trailblazer (Imaginary)' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'Rappa',
    variantName: 'Super Break',
    roles: [
      { role: 'DPS', character: 'Rappa' },
      { role: 'Support', character: 'Fugue' },
      { role: 'Support', character: 'The Dahlia' },
      { role: 'Sustain', character: 'Lingsha' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'March 7th (The Hunt)',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'March 7th (Imaginary)' },
      { role: 'Support', character: 'Trailblazer (Imaginary)' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Gallagher' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'March 7th (The Hunt)',
    variantName: 'CRIT Team',
    roles: [
      { role: 'DPS', character: 'March 7th (Imaginary)' },
      { role: 'DPS', character: 'Feixiao' },
      { role: 'Support', character: 'Robin' },
      { role: 'Sustain', character: 'Aventurine' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'March 7th (The Hunt)',
    variantName: 'Break Team',
    roles: [
      { role: 'DPS', character: 'March 7th (Imaginary)' },
      { role: 'Support', character: 'Trailblazer (Imaginary)' },
      { role: 'Support', character: 'Ruan Mei' },
      { role: 'Sustain', character: 'Lingsha' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'Dr. Ratio',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Dr. Ratio' },
      { role: 'Support', character: 'March 7th (Imaginary)' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'Dr. Ratio',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Dr. Ratio' },
      { role: 'Support', character: 'Cipher' },
      { role: 'Support', character: 'Robin' },
      { role: 'Sustain', character: 'Aventurine' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'Dan Heng - Imbibitor Lunae',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Imbibitor Lunae' },
      { role: 'Support', character: 'Yukong' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'Dan Heng - Imbibitor Lunae',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Imbibitor Lunae' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Support', character: 'Tingyun' },
      { role: 'Sustain', character: 'Aventurine' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'Welt',
    variantName: 'F2P',
    roles: [
      { role: 'Sub-DPS', character: 'Welt' },
      { role: 'DPS', character: 'Dan Heng' },
      { role: 'Support', character: 'Trailblazer (Fire)' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Imaginary',
    characterName: 'Welt',
    variantName: 'Premium',
    roles: [
      { role: 'Sub-DPS', character: 'Welt' },
      { role: 'DPS', character: 'Acheron' },
      { role: 'Support', character: 'Pela' },
      { role: 'Sustain', character: 'Aventurine' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Phainon',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Phainon' },
      { role: 'Support', character: 'Trailblazer (Ice)' },
      { role: 'Support', character: 'Tingyun' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Phainon',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Phainon' },
      { role: 'Support', character: 'Sunday' },
      { role: 'Support', character: 'Cerydra' },
      { role: 'Sustain', character: 'Permansor Terrae' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Phainon',
    variantName: 'Sustainless',
    roles: [
      { role: 'DPS', character: 'Phainon' },
      { role: 'Support', character: 'Sunday' },
      { role: 'Support', character: 'Cerydra' },
      { role: 'Sustain', character: 'Tingyun' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Yunli',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Yunli' },
      { role: 'Support', character: 'March 7th (Imaginary)' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Yunli',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Yunli' },
      { role: 'Support', character: 'Robin' },
      { role: 'Support', character: 'Tingyun' },
      { role: 'Sustain', character: 'Huohuo' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Yunli',
    variantName: 'Follow-Up',
    roles: [
      { role: 'DPS', character: 'Yunli' },
      { role: 'Support', character: 'Robin' },
      { role: 'Support', character: 'Topaz' },
      { role: 'Sustain', character: 'Huohuo' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Boothill',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Boothill' },
      { role: 'Support', character: 'Asta' },
      { role: 'Support', character: 'Trailblazer (Imaginary)' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Boothill',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Boothill' },
      { role: 'Support', character: 'Sunday' },
      { role: 'Support', character: 'Ruan Mei' },
      { role: 'Sustain', character: 'Lingsha' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Boothill',
    variantName: 'Boothill Super Break',
    roles: [
      { role: 'DPS', character: 'Boothill' },
      { role: 'Support', character: 'Fugue' },
      { role: 'Support', character: 'The Dahlia' },
      { role: 'Sustain', character: 'Lingsha' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Argenti',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Argenti' },
      { role: 'Support', character: 'Yukong' },
      { role: 'Sustain', character: 'Trailblazer (Ice)' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Argenti',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Argenti' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Support', character: 'Tingyun' },
      { role: 'Sustain', character: 'Huohuo' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Clara',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Clara' },
      { role: 'DPS', character: 'Dan Heng' },
      { role: 'Support', character: 'March 7th' },
      { role: 'Sustain', character: 'Lynx' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Clara',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Clara' },
      { role: 'Support', character: 'Topaz' },
      { role: 'Support', character: 'Robin' },
      { role: 'Sustain', character: 'Huohuo' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Sushang',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Sushang' },
      { role: 'DPS', character: 'Serval' },
      { role: 'Support', character: 'Trailblazer (Imaginary)' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Sushang',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Sushang' },
      { role: 'Support', character: 'Tingyun' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Sustain', character: 'Aventurine' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Trailblazer',
    variantName: 'F2P',
    roles: [
      { role: 'DPS', character: 'Trailblazer' },
      { role: 'Support', character: 'Asta' },
      { role: 'Sustain', character: 'March 7th' },
      { role: 'Sustain', character: 'Natasha' }
    ]
  },
  {
    element: 'Physical',
    characterName: 'Trailblazer',
    variantName: 'Premium',
    roles: [
      { role: 'DPS', character: 'Trailblazer' },
      { role: 'Support', character: 'Sparkle' },
      { role: 'Support', character: 'Tingyun' },
      { role: 'Sustain', character: 'Aventurine' }
    ]
  }
];

export function getCharId(name) {
  if (nameToId[name]) return nameToId[name];
  for (const [key, id] of Object.entries(nameToId)) {
    if (name.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(name.toLowerCase())) return id;
  }
  return null;
}

export function getAllTeamElements() {
  return [...new Set(teams.map(t => t.element))];
}

export function getTeamCharacters() {
  return [...new Set(teams.map(t => t.characterName))];
}

export function getTeamsByCharacter(charName) {
  return teams.filter(t => t.characterName === charName);
}

export function getTeamsByElement(element) {
  return teams.filter(t => t.element === element);
}

export function getAllTeams() {
  return teams;
}

export { teams };
