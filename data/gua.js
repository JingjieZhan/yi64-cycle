/**
 * 卦象数据 - 包含符号、名称、爻辞
 */

export const bagua = [
  { id: 1, symbol: '☰', name: '乾', pinyin: 'qián', meaning: '天', tip: '乾三连', explanation: '天行健，君子以自强不息。象征刚健、进取、创造之力。' },
  { id: 2, symbol: '☷', name: '坤', pinyin: 'kūn', meaning: '地', tip: '坤六断', explanation: '地势坤，君子以厚德载物。象征柔顺、包容、承载之德。' },
  { id: 3, symbol: '☳', name: '震', pinyin: 'zhèn', meaning: '雷', tip: '震仰盂', explanation: '洊雷，震。君子以恐惧修省。象征震动、奋起、警醒。' },
  { id: 4, symbol: '☴', name: '巽', pinyin: 'xùn', meaning: '风', tip: '巽下断', explanation: '随风，巽。君子以申命行事。象征顺从、渗透、谦逊。' },
  { id: 5, symbol: '☵', name: '坎', pinyin: 'kǎn', meaning: '水', tip: '坎中满', explanation: '水洊至，习坎。君子以常德行，习教事。象征险陷、流动、智慧。' },
  { id: 6, symbol: '☲', name: '离', pinyin: 'lí', meaning: '火', tip: '离中虚', explanation: '明两作，离。大人以继明照于四方。象征光明、附丽、文明。' },
  { id: 7, symbol: '☶', name: '艮', pinyin: 'gèn', meaning: '山', tip: '艮扣碗', explanation: '兼山，艮。君子以思不出其位。象征静止、稳重、知止。' },
  { id: 8, symbol: '☱', name: '兑', pinyin: 'duì', meaning: '泽', tip: '兑上缺', explanation: '丽泽，兑。君子以朋友讲习。象征喜悦、沟通、和悦。' }
];

export const liushisi = [
  { id: 1, symbol: '䷀', name: '乾为天', pinyin: 'qián wéi tiān', tip: '元亨利贞', upper: '乾', lower: '乾', meaning: '刚健中正', explanation: '《彖传》：大哉乾元，万物资始，乃统天。云行雨施，品物流形。\n《象传》：天行健，君子以自强不息。\n乾卦纯阳刚健，象征天道运行不息。君子效法天道，刚毅坚卓，自强不息。' },
  { id: 2, symbol: '䷁', name: '坤为地', pinyin: 'kūn wéi dì', tip: '元亨，利牝马之贞', upper: '坤', lower: '坤', meaning: '柔顺承载', explanation: '《彖传》：至哉坤元，万物资生，乃顺承天。坤厚载物，德合无疆。\n《象传》：地势坤，君子以厚德载物。\n坤卦纯阴柔顺，象征大地包容万物。君子效法地道，厚德载物。' },
  { id: 3, symbol: '䷂', name: '水雷屯', pinyin: 'shuǐ léi zhūn', tip: '元亨利贞', upper: '坎', lower: '震', meaning: '万物始生', explanation: '《彖传》：屯，刚柔始交而难生。雷雨之动满盈，天造草昧。\n《象传》：云雷屯，君子以经纶。\n屯卦象征草木初生，创业艰难。君子应整治经纶，建立秩序。' },
  { id: 4, symbol: '䷃', name: '山水蒙', pinyin: 'shān shuǐ méng', tip: '亨', upper: '艮', lower: '坎', meaning: '启蒙教育', explanation: '《彖传》：蒙，山下有险，险而止，蒙。蒙亨，以亨行时中也。\n《象传》：山下出泉，蒙。君子以果行育德。\n蒙卦象征蒙昧待启。君子果敢行动，培育德行。' },
  { id: 5, symbol: '䷄', name: '水天需', pinyin: 'shuǐ tiān xū', tip: '有孚，光亨', upper: '坎', lower: '乾', meaning: '等待时机', explanation: '《彖传》：需，须也，险在前也。刚健而不陷，其义不困穷矣。\n《象传》：云上于天，需。君子以饮食宴乐。\n需卦象征等待。君子在等待中修养，饮食宴乐。' },
  { id: 6, symbol: '䷅', name: '天水讼', pinyin: 'tiān shuǐ sòng', tip: '有孚，窒惕', upper: '乾', lower: '坎', meaning: '争讼之象', explanation: '《彖传》：讼，上刚下险，险而健，讼。\n《象传》：天与水违行，讼。君子以作事谋始。\n讼卦象征争端。君子应慎于开端，避免争讼。' },
  { id: 7, symbol: '䷆', name: '地水师', pinyin: 'dì shuǐ shī', tip: '贞，丈人吉', upper: '坤', lower: '坎', meaning: '统率军众', explanation: '《彖传》：师，众也。贞，正也。能以众正，可以王矣。\n《象传》：地中有水，师。君子以容民畜众。\n师卦象征军队。君子包容民众，蓄养人才。' },
  { id: 8, symbol: '䷇', name: '水地比', pinyin: 'shuǐ dì bǐ', tip: '吉', upper: '坎', lower: '坤', meaning: '亲近辅佐', explanation: '《彖传》：比，吉也。比，辅也，下顺从也。\n《象传》：地上有水，比。先王以建万国，亲诸侯。\n比卦象征亲附。先王效法建国亲贤。' },
  { id: 9, symbol: '䷈', name: '风天小畜', pinyin: 'fēng tiān xiǎo xù', tip: '亨', upper: '巽', lower: '乾', meaning: '小有积蓄', explanation: '《彖传》：小畜，柔得位而上下应之。健而巽，刚中而志行，乃亨。\n《象传》：风行天上，小畜。君子以懿文德。\n小畜卦象征小的蓄积。君子修养文德，积小成大。' },
  { id: 10, symbol: '䷉', name: '天泽履', pinyin: 'tiān zé lǚ', tip: '履虎尾', upper: '乾', lower: '兑', meaning: '谨慎行事', explanation: '《彖传》：履，柔履刚也。说而应乎乾，是以履虎尾，不咥人，亨。\n《象传》：上天下泽，履。君子以辨上下，定民志。\n履卦象征行为准则。君子明辨上下尊卑，安定民心。' },
  { id: 11, symbol: '䷊', name: '地天泰', pinyin: 'dì tiān tài', tip: '小往大来', upper: '坤', lower: '乾', meaning: '天地交泰', explanation: '《彖传》：泰，小往大来，吉亨。则是天地交而万物通也。\n《象传》：天地交，泰。后以财成天地之道，辅相天地之宜。\n泰卦天地交感，万事亨通。君子裁成天地之道。' },
  { id: 12, symbol: '䷋', name: '天地否', pinyin: 'tiān dì pǐ', tip: '否之匪人', upper: '乾', lower: '坤', meaning: '闭塞不通', explanation: '《彖传》：否之匪人，不利君子贞。则是天地不交而万物不通也。\n《象传》：天地不交，否。君子以俭德辟难，不可荣以禄。\n否卦天地不交。君子应节俭修德，避开灾难。' },
  { id: 13, symbol: '䷌', name: '天火同人', pinyin: 'tiān huǒ tóng rén', tip: '同人于野', upper: '乾', lower: '离', meaning: '志同道合', explanation: '《彖传》：同人，柔得位得中，而应乎乾。文明以健，中正而应。\n《象传》：天与火，同人。君子以类族辨物。\n同人卦象征与人和同。君子分辨族类，团结志同道合者。' },
  { id: 14, symbol: '䷍', name: '火天大有', pinyin: 'huǒ tiān dà yǒu', tip: '元亨', upper: '离', lower: '乾', meaning: '大有收获', explanation: '《彖传》：大有，柔得尊位，大中而上下应之。其德刚健而文明。\n《象传》：火在天上，大有。君子以遏恶扬善，顺天休命。\n大有卦火照天空。君子遏止恶行，发扬善德。' },
  { id: 15, symbol: '䷎', name: '地山谦', pinyin: 'dì shān qiān', tip: '亨', upper: '坤', lower: '艮', meaning: '谦虚受益', explanation: '《彖传》：谦，亨。天道下济而光明，地道卑而上行。天道亏盈而益谦。\n《象传》：地中有山，谦。君子以裒多益寡，称物平施。\n谦卦高山隐于地中。君子减损有余，补益不足。' },
  { id: 16, symbol: '䷏', name: '雷地豫', pinyin: 'léi dì yù', tip: '利建侯', upper: '震', lower: '坤', meaning: '和乐顺畅', explanation: '《彖传》：豫，刚应而志行，顺以动，豫。\n《象传》：雷出地奋，豫。先王以作乐崇德，殷荐之上帝。\n豫卦雷出地奋，万物喜悦。先王制作音乐，崇尚道德。' },
  { id: 17, symbol: '䷐', name: '泽雷随', pinyin: 'zé léi suí', tip: '元亨利贞', upper: '兑', lower: '震', meaning: '随时而动', explanation: '《彖传》：随，刚来而下柔，动而说，随。大亨贞，无咎，而天下随时。\n《象传》：泽中有雷，随。君子以向晦入宴息。\n随卦雷藏泽中。君子顺应时势，日落而息。' },
  { id: 18, symbol: '䷑', name: '山风蛊', pinyin: 'shān fēng gǔ', tip: '元亨', upper: '艮', lower: '巽', meaning: '整治腐败', explanation: '《彖传》：蛊，刚上而柔下，巽而止，蛊。蛊元亨，而天下治也。\n《象传》：山下有风，蛊。君子以振民育德。\n蛊卦事物腐败。君子振作民心，培育德行。' },
  { id: 19, symbol: '䷒', name: '地泽临', pinyin: 'dì zé lín', tip: '元亨利贞', upper: '坤', lower: '兑', meaning: '临近督导', explanation: '《彖传》：临，刚浸而长，说而顺，刚中而应，大亨以正。\n《象传》：泽上有地，临。君子以教思无穷，容保民无疆。\n临卦以上临下。君子教化思虑无穷，包容保护民众。' },
  { id: 20, symbol: '䷓', name: '风地观', pinyin: 'fēng dì guān', tip: '盥而不荐', upper: '巽', lower: '坤', meaning: '观察示范', explanation: '《彖传》：大观在上，顺而巽，中正以观天下。\n《象传》：风行地上，观。先王以省方观民设教。\n观卦风行地上。先王观察四方民情，设立教化。' },
  { id: 21, symbol: '䷔', name: '火雷噬嗑', pinyin: 'huǒ léi shì kè', tip: '亨，利用狱', upper: '离', lower: '震', meaning: '咬合决断', explanation: '《彖传》：颐中有物，曰噬嗑。刚柔分，动而明，雷电合而章。\n《象传》：雷电噬嗑，先王以明罚敕法。\n噬嗑卦如口中有物。先王效法雷电，明确刑罚。' },
  { id: 22, symbol: '䷕', name: '山火贲', pinyin: 'shān huǒ bì', tip: '亨，小利有攸往', upper: '艮', lower: '离', meaning: '文饰之美', explanation: '《彖传》：贲，亨。柔来而文刚，故亨。分刚上而文柔。\n《象传》：山下有火，贲。君子以明庶政，无敢折狱。\n贲卦山下有火，光彩文饰。君子明察政事，慎重断狱。' },
  { id: 23, symbol: '䷖', name: '山地剥', pinyin: 'shān dì bō', tip: '不利有攸往', upper: '艮', lower: '坤', meaning: '剥落消损', explanation: '《彖传》：剥，剥也。柔变刚也。不利有攸往，小人长也。\n《象传》：山附于地，剥。上以厚下安宅。\n剥卦山附于地，阴盛阳衰。君子应厚待下民，安固根基。' },
  { id: 24, symbol: '䷗', name: '地雷复', pinyin: 'dì léi fù', tip: '亨', upper: '坤', lower: '震', meaning: '复归反本', explanation: '《彖传》：复，亨。刚反，动而以顺行。反复其道，七日来复。\n《象传》：雷在地中，复。先王以至日闭关，商旅不行。\n复卦一阳复生。先王在冬至闭关，休养生息。' },
  { id: 25, symbol: '䷘', name: '天雷无妄', pinyin: 'tiān léi wú wàng', tip: '元亨利贞', upper: '乾', lower: '震', meaning: '纯真无妄', explanation: '《彖传》：无妄，刚自外来而为主于内。动而健，大亨以正，天之命也。\n《象传》：天下雷行，物与无妄。先王以茂对时育万物。\n无妄卦天下雷行，纯真自然。先王顺应天时，培育万物。' },
  { id: 26, symbol: '䷙', name: '山天大畜', pinyin: 'shān tiān dà xù', tip: '利贞', upper: '艮', lower: '乾', meaning: '大力蓄积', explanation: '《彖传》：大畜，刚健笃实，辉光日新。其德刚上而尚贤。\n《象传》：天在山中，大畜。君子以多识前言往行，以畜其德。\n大畜卦天藏山中。君子广学前贤言行，积累德行。' },
  { id: 27, symbol: '䷚', name: '山雷颐', pinyin: 'shān léi yí', tip: '贞吉', upper: '艮', lower: '震', meaning: '颐养之道', explanation: '《彖传》：颐，贞吉，养正则吉也。观颐，观其所养也。\n《象传》：山下有雷，颐。君子以慎言语，节饮食。\n颐卦如口颐养身。君子谨慎言语，节制饮食。' },
  { id: 28, symbol: '䷛', name: '泽风大过', pinyin: 'zé fēng dà guò', tip: '栋桡，利有攸往', upper: '兑', lower: '巽', meaning: '大大超过', explanation: '《彖传》：大过，大者过也。栋桡，本末弱也。刚过而中，巽而说行。\n《象传》：泽灭木，大过。君子以独立不惧，遁世无闷。\n大过卦泽水淹木，承重过度。君子应独立不惧，隐居不忧。' },
  { id: 29, symbol: '䷜', name: '坎为水', pinyin: 'kǎn wéi shuǐ', tip: '有孚，维心亨', upper: '坎', lower: '坎', meaning: '重重险陷', explanation: '《彖传》：习坎，重险也。水流而不盈，行险而不失其信。\n《象传》：水洊至，习坎。君子以常德行，习教事。\n坎卦重重险难。君子应保持德行，反复学习。' },
  { id: 30, symbol: '䷝', name: '离为火', pinyin: 'lí wéi huǒ', tip: '利贞，亨', upper: '离', lower: '离', meaning: '附丽光明', explanation: '《彖传》：离，丽也。日月丽乎天，百谷草木丽乎土。\n《象传》：明两作，离。大人以继明照于四方。\n离卦重明附丽。大人承续光明，照耀四方。' },
  { id: 31, symbol: '䷞', name: '泽山咸', pinyin: 'zé shān xián', tip: '亨，利贞', upper: '兑', lower: '艮', meaning: '感应相通', explanation: '《彖传》：咸，感也。柔上而刚下，二气感应以相与。\n《象传》：山上有泽，咸。君子以虚受人。\n咸卦泽润山石，感应相通。君子虚怀若谷，接纳他人。' },
  { id: 32, symbol: '䷟', name: '雷风恒', pinyin: 'léi fēng héng', tip: '亨，无咎', upper: '震', lower: '巽', meaning: '恒久不变', explanation: '《彖传》：恒，久也。刚上而柔下，雷风相与，巽而动，恒。\n《象传》：雷风恒，君子以立不易方。\n恒卦雷风相应，持久不变。君子确立方向，坚持不移。' },
  { id: 33, symbol: '䷠', name: '天山遁', pinyin: 'tiān shān dùn', tip: '亨，小利贞', upper: '乾', lower: '艮', meaning: '退避隐遁', explanation: '《彖传》：遁，亨。遁而亨也，刚当位而应，与时行也。\n《象传》：天下有山，遁。君子以远小人，不恶而严。\n遁卦阴长阳消。君子应远离小人，不显憎恶但态度严正。' },
  { id: 34, symbol: '䷡', name: '雷天大壮', pinyin: 'léi tiān dà zhuàng', tip: '利贞', upper: '震', lower: '乾', meaning: '盛大强壮', explanation: '《彖传》：大壮，大者壮也。刚以动，故壮。\n《象传》：雷在天上，大壮。君子以非礼弗履。\n大壮卦雷震天上，阳气强盛。君子应守礼自持。' },
  { id: 35, symbol: '䷢', name: '火地晋', pinyin: 'huǒ dì jìn', tip: '康侯用锡马蕃庶', upper: '离', lower: '坤', meaning: '晋升进取', explanation: '《彖传》：晋，进也。明出地上，顺而丽乎大明，柔进而上行。\n《象传》：明出地上，晋。君子以自昭明德。\n晋卦日出地面，光明上进。君子应自我彰显美德。' },
  { id: 36, symbol: '䷣', name: '地火明夷', pinyin: 'dì huǒ míng yí', tip: '利艰贞', upper: '坤', lower: '离', meaning: '光明受伤', explanation: '《彖传》：明入地中，明夷。内文明而外柔顺，以蒙大难。\n《象传》：明入地中，明夷。君子以莅众，用晦而明。\n明夷卦光明入地，明而遭难。君子应内藏光明，外示柔顺。' },
  { id: 37, symbol: '䷤', name: '风火家人', pinyin: 'fēng huǒ jiā rén', tip: '利女贞', upper: '巽', lower: '离', meaning: '治理家庭', explanation: '《彖传》：家人，女正位乎内，男正位乎外。男女正，天地之大义也。\n《象传》：风自火出，家人。君子以言有物而行有恒。\n家人卦风火相济。君子言之有物，行之有恒。' },
  { id: 38, symbol: '䷥', name: '火泽睽', pinyin: 'huǒ zé kuí', tip: '小事吉', upper: '离', lower: '兑', meaning: '乖离违背', explanation: '《彖传》：睽，火动而上，泽动而下，二女同居，其志不同行。\n《象传》：上火下泽，睽。君子以同而异。\n睽卦火泽相违。君子应求同存异，和而不同。' },
  { id: 39, symbol: '䷦', name: '水山蹇', pinyin: 'shuǐ shān jiǎn', tip: '利西南', upper: '坎', lower: '艮', meaning: '艰难险阻', explanation: '《彖传》：蹇，难也，险在前也。见险而能止，知矣哉。\n《象传》：山上有水，蹇。君子以反身修德。\n蹇卦山上有水，进退维艰。君子应反省自身，修养德行。' },
  { id: 40, symbol: '䷧', name: '雷水解', pinyin: 'léi shuǐ xiè', tip: '利西南', upper: '震', lower: '坎', meaning: '解除困难', explanation: '《彖传》：解，险以动，动而免乎险，解。\n《象传》：雷雨作，解。君子以赦过宥罪。\n解卦雷雨并作，化解险难。君子应赦免过失，宽宥罪行。' },
  { id: 41, symbol: '䷨', name: '山泽损', pinyin: 'shān zé sǔn', tip: '有孚，元吉', upper: '艮', lower: '兑', meaning: '减损抑制', explanation: '《彖传》：损，损下益上，其道上行。\n《象传》：山下有泽，损。君子以惩忿窒欲。\n损卦山下有泽，损下益上。君子应抑制愤怒，节制欲望。' },
  { id: 42, symbol: '䷩', name: '风雷益', pinyin: 'fēng léi yì', tip: '利有攸往', upper: '巽', lower: '震', meaning: '增益助长', explanation: '《彖传》：益，损上益下，民说无疆。自上下下，其道大光。\n《象传》：风雷益，君子以见善则迁，有过则改。\n益卦风雷相益，损上益下。君子见善就学，有过就改。' },
  { id: 43, symbol: '䷪', name: '泽天夬', pinyin: 'zé tiān guài', tip: '扬于王庭', upper: '兑', lower: '乾', meaning: '决断果决', explanation: '《彖传》：夬，决也。刚决柔也。健而说，决而和。\n《象传》：泽上于天，夬。君子以施禄及下，居德则忌。\n夬卦刚决柔弱，当机立断。君子应施恩于下，但不可恃德骄傲。' },
  { id: 44, symbol: '䷫', name: '天风姤', pinyin: 'tiān fēng gòu', tip: '女壮，勿用取女', upper: '乾', lower: '巽', meaning: '不期而遇', explanation: '《彖传》：姤，遇也。柔遇刚也。天地相遇，品物咸章也。\n《象传》：天下有风，姤。后以施命诰四方。\n姤卦天下有风，不期而遇。君子应颁布政令，通告四方。' },
  { id: 45, symbol: '䷬', name: '泽地萃', pinyin: 'zé dì cuì', tip: '亨，王假有庙', upper: '兑', lower: '坤', meaning: '聚集荟萃', explanation: '《彖传》：萃，聚也。顺以说，刚中而应，故聚也。\n《象传》：泽上于地，萃。君子以除戎器，戒不虞。\n萃卦泽水聚于地，万物荟萃。君子应修缮兵器，防备意外。' },
  { id: 46, symbol: '䷭', name: '地风升', pinyin: 'dì fēng shēng', tip: '元亨', upper: '坤', lower: '巽', meaning: '上升晋升', explanation: '《彖传》：柔以时升，巽而顺，刚中而应，是以大亨。\n《象传》：地中生木，升。君子以顺德，积小以高大。\n升卦地中生木，向上生长。君子应顺应美德，积累小善成就大德。' },
  { id: 47, symbol: '䷮', name: '泽水困', pinyin: 'zé shuǐ kùn', tip: '亨，贞，大人吉', upper: '兑', lower: '坎', meaning: '困顿穷厄', explanation: '《彖传》：困，刚掩也。险以说，困而不失其所亨，其唯君子乎。\n《象传》：泽无水，困。君子以致命遂志。\n困卦泽中无水，处境困厄。君子应坚持志向，困而弥坚。' },
  { id: 48, symbol: '䷯', name: '水风井', pinyin: 'shuǐ fēng jǐng', tip: '改邑不改井', upper: '坎', lower: '巽', meaning: '水井养人', explanation: '《彖传》：巽乎水而上水，井。井养而不穷也。\n《象传》：木上有水，井。君子以劳民劝相。\n井卦汲水养人，恒久不变。君子应慰劳民众，劝勉互助。' },
  { id: 49, symbol: '䷰', name: '泽火革', pinyin: 'zé huǒ gé', tip: '巳日乃孚', upper: '兑', lower: '离', meaning: '变革更新', explanation: '《彖传》：革，水火相息，二女同居，其志不相得，曰革。\n《象传》：泽中有火，革。君子以治历明时。\n革卦水火相克，变革之象。君子应修治历法，明辨时序。' },
  { id: 50, symbol: '䷱', name: '火风鼎', pinyin: 'huǒ fēng dǐng', tip: '元吉，亨', upper: '离', lower: '巽', meaning: '鼎新革故', explanation: '《彖传》：鼎，象也。以木巽火，亨饪也。圣人亨以享上帝。\n《象传》：木上有火，鼎。君子以正位凝命。\n鼎卦木火烹饪，新旧交替。君子应端正地位，凝聚天命。' },
  { id: 51, symbol: '䷲', name: '震为雷', pinyin: 'zhèn wéi léi', tip: '亨', upper: '震', lower: '震', meaning: '震动警惕', explanation: '《彖传》：震，亨。震来虩虩，恐致福也。笑言哑哑，后有则也。\n《象传》：洊雷震，君子以恐惧修省。\n震卦重雷震动，警醒反省。君子应恐惧戒慎，修身省察。' },
  { id: 52, symbol: '䷳', name: '艮为山', pinyin: 'gèn wéi shān', tip: '艮其背', upper: '艮', lower: '艮', meaning: '静止不动', explanation: '《彖传》：艮，止也。时止则止，时行则行，动静不失其时。\n《象传》：兼山艮，君子以思不出其位。\n艮卦重山静止，当止则止。君子应思虑不越本分，知止有定。' },
  { id: 53, symbol: '䷴', name: '风山渐', pinyin: 'fēng shān jiàn', tip: '女归吉', upper: '巽', lower: '艮', meaning: '循序渐进', explanation: '《彖传》：渐，进也。渐之进也，女归吉也。进得位，往有功也。\n《象传》：山上有木，渐。君子以居贤德善俗。\n渐卦树木渐长，循序渐进。君子应安居修德，改善风俗。' },
  { id: 54, symbol: '䷵', name: '雷泽归妹', pinyin: 'léi zé guī mèi', tip: '征凶，无攸利', upper: '震', lower: '兑', meaning: '少女出嫁', explanation: '《彖传》：归妹，天地之大义也。天地不交而万物不兴。\n《象传》：泽上有雷，归妹。君子以永终知敝。\n归妹卦少女归嫁，终始之义。君子应深思长远，知晓弊端。' },
  { id: 55, symbol: '䷶', name: '雷火丰', pinyin: 'léi huǒ fēng', tip: '亨，王假之', upper: '震', lower: '离', meaning: '丰盛盛大', explanation: '《彖传》：丰，大也。明以动，故丰。王假之，尚大也。\n《象传》：雷电皆至，丰。君子以折狱致刑。\n丰卦雷电交作，光明盛大。君子应明断讼案，施行刑罚。' },
  { id: 56, symbol: '䷷', name: '火山旅', pinyin: 'huǒ shān lǚ', tip: '小亨', upper: '离', lower: '艮', meaning: '旅居在外', explanation: '《彖传》：旅，小亨。柔得中乎外而顺乎刚，止而丽乎明。\n《象传》：山上有火，旅。君子以明慎用刑而不留狱。\n旅卦火烧山林，旅居不定。君子应明慎用刑，不积压案件。' },
  { id: 57, symbol: '䷸', name: '巽为风', pinyin: 'xùn wéi fēng', tip: '小亨', upper: '巽', lower: '巽', meaning: '顺从渗透', explanation: '《彖传》：重巽以申命，刚巽乎中正而志行。\n《象传》：随风巽，君子以申命行事。\n巽卦重风相随，柔顺谦逊。君子应反复申明命令，贯彻执行。' },
  { id: 58, symbol: '䷹', name: '兑为泽', pinyin: 'duì wéi zé', tip: '亨，利贞', upper: '兑', lower: '兑', meaning: '喜悦和悦', explanation: '《彖传》：兑，说也。刚中而柔外，说以利贞，是以顺乎天而应乎人。\n《象传》：丽泽兑，君子以朋友讲习。\n兑卦重泽相连，喜悦交流。君子应与朋友讲论学习，共同进步。' },
  { id: 59, symbol: '䷺', name: '风水涣', pinyin: 'fēng shuǐ huàn', tip: '亨，王假有庙', upper: '巽', lower: '坎', meaning: '涣散离散', explanation: '《彖传》：涣，亨。刚来而不穷，柔得位乎外而上同。\n《象传》：风行水上，涣。先王以享于帝立庙。\n涣卦风行水上，涣散离析。先王祭祀上帝，建立宗庙，凝聚人心。' },
  { id: 60, symbol: '䷻', name: '水泽节', pinyin: 'shuǐ zé jié', tip: '亨', upper: '坎', lower: '兑', meaning: '节制有度', explanation: '《彖传》：节，亨。刚柔分而刚得中。苦节不可贞，其道穷也。\n《象传》：泽上有水，节。君子以制数度，议德行。\n节卦泽水有限，节制有度。君子应制定法度，评议德行。' },
  { id: 61, symbol: '䷼', name: '风泽中孚', pinyin: 'fēng zé zhōng fú', tip: '豚鱼吉', upper: '巽', lower: '兑', meaning: '诚信为本', explanation: '《彖传》：中孚，柔在内而刚得中，说而巽，孚乃化邦也。\n《象传》：泽上有风，中孚。君子以议狱缓死。\n中孚卦虚中有信，诚信感人。君子应审慎议狱，宽缓死刑。' },
  { id: 62, symbol: '䷽', name: '雷山小过', pinyin: 'léi shān xiǎo guò', tip: '亨，利贞', upper: '震', lower: '艮', meaning: '小有过越', explanation: '《彖传》：小过，小者过而亨也。过以利贞，与时行也。\n《象传》：山上有雷，小过。君子以行过乎恭，丧过乎哀，用过乎俭。\n小过卦小有过度，宁过勿缺。君子应行为过于恭敬，丧事过于哀伤。' },
  { id: 63, symbol: '䷾', name: '水火既济', pinyin: 'shuǐ huǒ jì jì', tip: '亨小，利贞', upper: '坎', lower: '离', meaning: '事已完成', explanation: '《彖传》：既济，亨。小者亨也。利贞，刚柔正而位当也。\n《象传》：水在火上，既济。君子以思患而豫防之。\n既济卦水火既济，大功告成。君子应居安思危，预防祸患。' },
  { id: 64, symbol: '䷿', name: '火水未济', pinyin: 'huǒ shuǐ wèi jì', tip: '亨', upper: '离', lower: '坎', meaning: '事未完成', explanation: '《彖传》：未济，亨。柔得中也。小狐汔济，未出中也。\n《象传》：火在水上，未济。君子以慎辨物居方。\n未济卦火水未济，事未成功。君子应谨慎辨别事物，各安其位，继续努力。六十四卦至此，循环往复，周而复始。' }
];

// 根据 ID 获取卦象
export function getGua(type, id) {
  const data = type === 'bagua' ? bagua : liushisi;
  return data.find(g => g.id === id);
}

// 获取所有卦象
export function getAllGua(type) {
  return type === 'bagua' ? bagua : liushisi;
}