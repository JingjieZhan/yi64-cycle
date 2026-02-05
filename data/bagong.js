/**
 * 八宫卦序 - 按纳甲筮法排列的64卦
 * 每宫8卦：本卦 → 初爻变 → 二爻变 → 三爻变 → 四爻变 → 五爻变 → 游魂卦 → 归魂卦
 */

export const bagongGuaXu = [
  // ========== 乾宫八卦 (属金) ==========
  {
    gong: '乾宫',
    guas: [
      { id: 1, symbol: '䷀', name: '乾为天', pinyin: 'qián wéi tiān', tip: '本宫卦', upper: '乾', lower: '乾', bianhao: '☰☰☰ ☰☰☰' },
      { id: 44, symbol: '䷫', name: '天风姤', pinyin: 'tiān fēng gòu', tip: '初爻变', upper: '乾', lower: '巽', bianhao: '☰☰☰ ☴☴☴' },
      { id: 33, symbol: '䷠', name: '天山遁', pinyin: 'tiān shān dùn', tip: '二爻变', upper: '乾', lower: '艮', bianhao: '☰☰☰ ☶☶☶' },
      { id: 12, symbol: '䷋', name: '天地否', pinyin: 'tiān dì pǐ', tip: '三爻变', upper: '乾', lower: '坤', bianhao: '☰☰☰ ☷☷☷' },
      { id: 20, symbol: '䷓', name: '风地观', pinyin: 'fēng dì guān', tip: '四爻变', upper: '巽', lower: '坤', bianhao: '☴☴☴ ☷☷☷' },
      { id: 23, symbol: '䷖', name: '山地剥', pinyin: 'shān dì bō', tip: '五爻变', upper: '艮', lower: '坤', bianhao: '☶☶☶ ☷☷☷' },
      { id: 35, symbol: '䷢', name: '火地晋', pinyin: 'huǒ dì jìn', tip: '游魂卦', upper: '离', lower: '坤', bianhao: '☲☲☲ ☷☷☷' },
      { id: 14, symbol: '䷍', name: '火天大有', pinyin: 'huǒ tiān dà yǒu', tip: '归魂卦', upper: '离', lower: '乾', bianhao: '☲☲☲ ☰☰☰' }
    ]
  },
  
  // ========== 坎宫八卦 (属水) ==========
  {
    gong: '坎宫',
    guas: [
      { id: 29, symbol: '䷜', name: '坎为水', pinyin: 'kǎn wéi shuǐ', tip: '本宫卦', upper: '坎', lower: '坎', bianhao: '☵☵☵ ☵☵☵' },
      { id: 60, symbol: '䷻', name: '水泽节', pinyin: 'shuǐ zé jié', tip: '初爻变', upper: '坎', lower: '兑', bianhao: '☵☵☵ ☱☱☱' },
      { id: 3, symbol: '䷂', name: '水雷屯', pinyin: 'shuǐ léi zhūn', tip: '二爻变', upper: '坎', lower: '震', bianhao: '☵☵☵ ☳☳☳' },
      { id: 63, symbol: '䷾', name: '水火既济', pinyin: 'shuǐ huǒ jì jì', tip: '三爻变', upper: '坎', lower: '离', bianhao: '☵☵☵ ☲☲☲' },
      { id: 49, symbol: '䷰', name: '泽火革', pinyin: 'zé huǒ gé', tip: '四爻变', upper: '兑', lower: '离', bianhao: '☱☱☱ ☲☲☲' },
      { id: 55, symbol: '䷶', name: '雷火丰', pinyin: 'léi huǒ fēng', tip: '五爻变', upper: '震', lower: '离', bianhao: '☳☳☳ ☲☲☲' },
      { id: 36, symbol: '䷣', name: '地火明夷', pinyin: 'dì huǒ míng yí', tip: '游魂卦', upper: '坤', lower: '离', bianhao: '☷☷☷ ☲☲☲' },
      { id: 7, symbol: '䷆', name: '地水师', pinyin: 'dì shuǐ shī', tip: '归魂卦', upper: '坤', lower: '坎', bianhao: '☷☷☷ ☵☵☵' }
    ]
  },
  
  // ========== 艮宫八卦 (属土) ==========
  {
    gong: '艮宫',
    guas: [
      { id: 52, symbol: '䷳', name: '艮为山', pinyin: 'gèn wéi shān', tip: '本宫卦', upper: '艮', lower: '艮', bianhao: '☶☶☶ ☶☶☶' },
      { id: 22, symbol: '䷕', name: '山火贲', pinyin: 'shān huǒ bì', tip: '初爻变', upper: '艮', lower: '离', bianhao: '☶☶☶ ☲☲☲' },
      { id: 26, symbol: '䷙', name: '山天大畜', pinyin: 'shān tiān dà xù', tip: '二爻变', upper: '艮', lower: '乾', bianhao: '☶☶☶ ☰☰☰' },
      { id: 18, symbol: '䷑', name: '山风蛊', pinyin: 'shān fēng gǔ', tip: '三爻变', upper: '艮', lower: '巽', bianhao: '☶☶☶ ☴☴☴' },
      { id: 46, symbol: '䷭', name: '地风升', pinyin: 'dì fēng shēng', tip: '四爻变', upper: '坤', lower: '巽', bianhao: '☷☷☷ ☴☴☴' },
      { id: 48, symbol: '䷯', name: '水风井', pinyin: 'shuǐ fēng jǐng', tip: '五爻变', upper: '坎', lower: '巽', bianhao: '☵☵☵ ☴☴☴' },
      { id: 57, symbol: '䷸', name: '巽为风', pinyin: 'xùn wéi fēng', tip: '游魂卦', upper: '巽', lower: '巽', bianhao: '☴☴☴ ☴☴☴' },
      { id: 53, symbol: '䷴', name: '风山渐', pinyin: 'fēng shān jiàn', tip: '归魂卦', upper: '巽', lower: '艮', bianhao: '☴☴☴ ☶☶☶' }
    ]
  },
  
  // ========== 震宫八卦 (属木) ==========
  {
    gong: '震宫',
    guas: [
      { id: 51, symbol: '䷲', name: '震为雷', pinyin: 'zhèn wéi léi', tip: '本宫卦', upper: '震', lower: '震', bianhao: '☳☳☳ ☳☳☳' },
      { id: 54, symbol: '䷵', name: '雷泽归妹', pinyin: 'léi zé guī mèi', tip: '初爻变', upper: '震', lower: '兑', bianhao: '☳☳☳ ☱☱☱' },
      { id: 34, symbol: '䷡', name: '雷天大壮', pinyin: 'léi tiān dà zhuàng', tip: '二爻变', upper: '震', lower: '乾', bianhao: '☳☳☳ ☰☰☰' },
      { id: 32, symbol: '䷟', name: '雷风恒', pinyin: 'léi fēng héng', tip: '三爻变', upper: '震', lower: '巽', bianhao: '☳☳☳ ☴☴☴' },
      { id: 62, symbol: '䷽', name: '雷山小过', pinyin: 'léi shān xiǎo guò', tip: '四爻变', upper: '震', lower: '艮', bianhao: '☳☳☳ ☶☶☶' },
      { id: 16, symbol: '䷏', name: '雷地豫', pinyin: 'léi dì yù', tip: '五爻变', upper: '震', lower: '坤', bianhao: '☳☳☳ ☷☷☷' },
      { id: 40, symbol: '䷧', name: '雷水解', pinyin: 'léi shuǐ xiè', tip: '游魂卦', upper: '震', lower: '坎', bianhao: '☳☳☳ ☵☵☵' },
      { id: 21, symbol: '䷔', name: '火雷噬嗑', pinyin: 'huǒ léi shì kè', tip: '归魂卦', upper: '离', lower: '震', bianhao: '☲☲☲ ☳☳☳' }
    ]
  },
  
  // ========== 巽宫八卦 (属木) ==========
  {
    gong: '巽宫',
    guas: [
      { id: 57, symbol: '䷸', name: '巽为风', pinyin: 'xùn wéi fēng', tip: '本宫卦', upper: '巽', lower: '巽', bianhao: '☴☴☴ ☴☴☴' },
      { id: 9, symbol: '䷈', name: '风天小畜', pinyin: 'fēng tiān xiǎo xù', tip: '初爻变', upper: '巽', lower: '乾', bianhao: '☴☴☴ ☰☰☰' },
      { id: 37, symbol: '䷤', name: '风火家人', pinyin: 'fēng huǒ jiā rén', tip: '二爻变', upper: '巽', lower: '离', bianhao: '☴☴☴ ☲☲☲' },
      { id: 61, symbol: '䷼', name: '风泽中孚', pinyin: 'fēng zé zhōng fú', tip: '三爻变', upper: '巽', lower: '兑', bianhao: '☴☴☴ ☱☱☱' },
      { id: 59, symbol: '䷺', name: '风水涣', pinyin: 'fēng shuǐ huàn', tip: '四爻变', upper: '巽', lower: '坎', bianhao: '☴☴☴ ☵☵☵' },
      { id: 53, symbol: '䷴', name: '风山渐', pinyin: 'fēng shān jiàn', tip: '五爻变', upper: '巽', lower: '艮', bianhao: '☴☴☴ ☶☶☶' },
      { id: 20, symbol: '䷓', name: '风地观', pinyin: 'fēng dì guān', tip: '游魂卦', upper: '巽', lower: '坤', bianhao: '☴☴☴ ☷☷☷' },
      { id: 42, symbol: '䷩', name: '风雷益', pinyin: 'fēng léi yì', tip: '归魂卦', upper: '巽', lower: '震', bianhao: '☴☴☴ ☳☳☳' }
    ]
  },
  
  // ========== 离宫八卦 (属火) ==========
  {
    gong: '离宫',
    guas: [
      { id: 30, symbol: '䷝', name: '离为火', pinyin: 'lí wéi huǒ', tip: '本宫卦', upper: '离', lower: '离', bianhao: '☲☲☲ ☲☲☲' },
      { id: 56, symbol: '䷷', name: '火山旅', pinyin: 'huǒ shān lǚ', tip: '初爻变', upper: '离', lower: '艮', bianhao: '☲☲☲ ☶☶☶' },
      { id: 50, symbol: '䷱', name: '火风鼎', pinyin: 'huǒ fēng dǐng', tip: '二爻变', upper: '离', lower: '巽', bianhao: '☲☲☲ ☴☴☴' },
      { id: 64, symbol: '䷿', name: '火水未济', pinyin: 'huǒ shuǐ wèi jì', tip: '三爻变', upper: '离', lower: '坎', bianhao: '☲☲☲ ☵☵☵' },
      { id: 4, symbol: '䷃', name: '山水蒙', pinyin: 'shān shuǐ méng', tip: '四爻变', upper: '艮', lower: '坎', bianhao: '☶☶☶ ☵☵☵' },
      { id: 59, symbol: '䷺', name: '风水涣', pinyin: 'fēng shuǐ huàn', tip: '五爻变', upper: '巽', lower: '坎', bianhao: '☴☴☴ ☵☵☵' },
      { id: 29, symbol: '䷜', name: '坎为水', pinyin: 'kǎn wéi shuǐ', tip: '游魂卦', upper: '坎', lower: '坎', bianhao: '☵☵☵ ☵☵☵' },
      { id: 63, symbol: '䷾', name: '水火既济', pinyin: 'shuǐ huǒ jì jì', tip: '归魂卦', upper: '坎', lower: '离', bianhao: '☵☵☵ ☲☲☲' }
    ]
  },
  
  // ========== 坤宫八卦 (属土) ==========
  {
    gong: '坤宫',
    guas: [
      { id: 2, symbol: '䷁', name: '坤为地', pinyin: 'kūn wéi dì', tip: '本宫卦', upper: '坤', lower: '坤', bianhao: '☷☷☷ ☷☷☷' },
      { id: 24, symbol: '䷗', name: '地雷复', pinyin: 'dì léi fù', tip: '初爻变', upper: '坤', lower: '震', bianhao: '☷☷☷ ☳☳☳' },
      { id: 19, symbol: '䷒', name: '地泽临', pinyin: 'dì zé lín', tip: '二爻变', upper: '坤', lower: '兑', bianhao: '☷☷☷ ☱☱☱' },
      { id: 11, symbol: '䷊', name: '地天泰', pinyin: 'dì tiān tài', tip: '三爻变', upper: '坤', lower: '乾', bianhao: '☷☷☷ ☰☰☰' },
      { id: 25, symbol: '䷘', name: '天雷无妄', pinyin: 'tiān léi wú wàng', tip: '四爻变', upper: '乾', lower: '震', bianhao: '☰☰☰ ☳☳☳' },
      { id: 43, symbol: '䷪', name: '泽天夬', pinyin: 'zé tiān guài', tip: '五爻变', upper: '兑', lower: '乾', bianhao: '☱☱☱ ☰☰☰' },
      { id: 1, symbol: '䷀', name: '乾为天', pinyin: 'qián wéi tiān', tip: '游魂卦', upper: '乾', lower: '乾', bianhao: '☰☰☰ ☰☰☰' },
      { id: 12, symbol: '䷋', name: '天地否', pinyin: 'tiān dì pǐ', tip: '归魂卦', upper: '乾', lower: '坤', bianhao: '☰☰☰ ☷☷☷' }
    ]
  },
  
  // ========== 兑宫八卦 (属金) ==========
  {
    gong: '兑宫',
    guas: [
      { id: 58, symbol: '䷹', name: '兑为泽', pinyin: 'duì wéi zé', tip: '本宫卦', upper: '兑', lower: '兑', bianhao: '☱☱☱ ☱☱☱' },
      { id: 47, symbol: '䷮', name: '泽水困', pinyin: 'zé shuǐ kùn', tip: '初爻变', upper: '兑', lower: '坎', bianhao: '☱☱☱ ☵☵☵' },
      { id: 45, symbol: '䷬', name: '泽地萃', pinyin: 'zé dì cuì', tip: '二爻变', upper: '兑', lower: '坤', bianhao: '☱☱☱ ☷☷☷' },
      { id: 31, symbol: '䷞', name: '泽山咸', pinyin: 'zé shān xián', tip: '三爻变', upper: '兑', lower: '艮', bianhao: '☱☱☱ ☶☶☶' },
      { id: 39, symbol: '䷦', name: '水山蹇', pinyin: 'shuǐ shān jiǎn', tip: '四爻变', upper: '坎', lower: '艮', bianhao: '☵☵☵ ☶☶☶' },
      { id: 8, symbol: '䷇', name: '水地比', pinyin: 'shuǐ dì bǐ', tip: '五爻变', upper: '坎', lower: '坤', bianhao: '☵☵☵ ☷☷☷' },
      { id: 2, symbol: '䷁', name: '坤为地', pinyin: 'kūn wéi dì', tip: '游魂卦', upper: '坤', lower: '坤', bianhao: '☷☷☷ ☷☷☷' },
      { id: 17, symbol: '䷐', name: '泽雷随', pinyin: 'zé léi suí', tip: '归魂卦', upper: '兑', lower: '震', bianhao: '☱☱☱ ☳☳☳' }
    ]
  }
];

// 获取所有八宫卦序数据（扁平化）
export function getAllBagongGuas() {
  const result = [];
  bagongGuaXu.forEach(gong => {
    gong.guas.forEach(gua => {
      result.push({
        ...gua,
        gongName: gong.gong
      });
    });
  });
  return result;
}

// 根据宫名获取该宫的8卦
export function getGuasByGong(gongName) {
  const gong = bagongGuaXu.find(g => g.gong === gongName);
  return gong ? gong.guas : [];
}

// 获取所有宫名
export function getAllGongNames() {
  return bagongGuaXu.map(g => g.gong);
}
