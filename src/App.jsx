import {
  BookOpen,
  Check,
  Compass,
  ExternalLink,
  Luggage,
  Maximize2,
  Plane,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  Star,
  Trash2,
  Volume2,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

const CATEGORIES = [
  { id: 'all', label: '全部 90 詞', emoji: '📚' },
  { id: 'dishes', label: '必吃美食(有圖)', emoji: '🍲' },
  { id: 'cafe', label: '咖啡手搖(有圖)', emoji: '☕' },
  { id: 'pronouns', label: '稱謂口語', emoji: '🙋' },
  { id: 'numbers', label: '數字金額', emoji: '🔢' },
  { id: 'basic', label: '基本救急', emoji: '👋' },
  { id: 'places', label: '入門地點', emoji: '🏠' },
  { id: 'spices', label: '辛香料', emoji: '🌿' },
  { id: 'food', label: '點餐句型', emoji: '🍜' },
  { id: 'spa', label: '按摩美甲', emoji: '💆' },
  { id: 'transport', label: '機場叫車', emoji: '🚕' },
  { id: 'shop', label: '購物飯店', emoji: '🛍️' },
]

const INITIAL_WORDS = [
  // 🍲 必吃美食（含實拍圖片）
  {
    id: 'd1',
    category: 'dishes',
    zh: '牛肉河粉',
    vi: 'Phở bò',
    kk: '/fɤː bɔː/',
    homophone: '佛 婆',
    toneTip: '半生熟牛肉河粉叫 Phở tái（佛 帶）',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ph%E1%BB%9F_b%C3%B2.JPG?width=600',
  },
  {
    id: 'd2',
    category: 'dishes',
    zh: '雞肉河粉',
    vi: 'Phở gà',
    kk: '/fɤː gɑː/',
    homophone: '佛 咖',
    toneTip: '湯頭清爽甘甜，不敢吃生牛肉首選',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pho-ga-ha-noi.jpg?width=600',
  },
  {
    id: 'd3',
    category: 'dishes',
    zh: '越式法國麵包',
    vi: 'Bánh mì',
    kk: '/bɑɪŋ miː/',
    homophone: '邦 米',
    toneTip: '綜合口味叫 Bánh mì thập cẩm',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Banh_mi_sandwich.jpg?width=600',
  },
  {
    id: 'd4',
    category: 'dishes',
    zh: '生春捲（透明米紙捲蝦肉）',
    vi: 'Gỏi cuốn',
    kk: '/gɔɪ kuːən/',
    homophone: '軌 滾',
    toneTip: '清爽不油膩，沾花生醬或魚露',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/East-asian-food-spring-rolls-1.jpg?width=600',
  },
  {
    id: 'd5',
    category: 'dishes',
    zh: '炸春捲（南越叫法）',
    vi: 'Chả giò',
    kk: '/tʃɑː jɔː/',
    homophone: '雜 搖',
    toneTip: '胡志明市叫 Chả giò；北越菜單寫 Nem rán',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cha_gio.jpg?width=600',
  },
  {
    id: 'd6',
    category: 'dishes',
    zh: '越式碎米飯（烤排骨飯）',
    vi: 'Cơm tấm',
    kk: '/kɤːm tʌm/',
    homophone: '根 單',
    toneTip: '胡志明市第一名招牌飯！配炭烤豬排與荷包蛋',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/C%C6%A1m_T%E1%BA%A5m,_Da_Nang,_Vietnam.jpg?width=600',
  },
  {
    id: 'd7',
    category: 'dishes',
    zh: '越南煎餅（脆皮蛋餅）',
    vi: 'Bánh xèo',
    kk: '/bɑɪŋ sɛo/',
    homophone: '邦 曉',
    toneTip: '用生菜包著脆餅皮與蝦仁沾魚露吃',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/B%C3%A1nh_x%C3%A8o.jpg?width=600',
  },
  {
    id: 'd8',
    category: 'dishes',
    zh: '順化牛肉粉（微辣粗米粉）',
    vi: 'Bún bò Huế',
    kk: '/bun bɔː hwe/',
    homophone: '蹦 婆 惠',
    toneTip: '香茅湯頭濃郁，愛吃重口味必點',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/B%C3%BAn_b%C3%B2_Hu%E1%BA%BF.jpg?width=600',
  },
  {
    id: 'd9',
    category: 'dishes',
    zh: '炭烤豬肉乾拌米線',
    vi: 'Bún thịt nướng',
    kk: '/bun tʰɪt nɯəŋ/',
    homophone: '蹦 踢 娘',
    toneTip: '烤肉＋炸春捲＋米線淋魚露，夏天超開胃',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bun_thit_nuong.jpg?width=600',
  },
  {
    id: 'd10',
    category: 'dishes',
    zh: '越式腸粉（現蒸米皮捲肉末）',
    vi: 'Bánh cuốn',
    kk: '/bɑɪŋ kuːən/',
    homophone: '邦 滾',
    toneTip: '早餐名物，撒上油蔥酥與越式火腿',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Banh_cuon.jpg?width=600',
  },
  {
    id: 'd11',
    category: 'dishes',
    zh: '越式甜品 / 摩摩喳喳',
    vi: 'Chè',
    kk: '/tʃɛ/',
    homophone: '姐',
    toneTip: '飯後必吃椰奶綠豆、芋頭或三色冰甜湯',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/A_cup,_spoon_and_pot_of_Vietnamese_dessert-_banana,_tapioca_pudding.jpg?width=600',
  },
  {
    id: 'd12',
    category: 'dishes',
    zh: '越式涼拌米紙（國民街頭零食）',
    vi: 'Bánh tráng trộn',
    kk: '/bɑɪŋ tʃɑːŋ tʃon/',
    homophone: '邦 摘 仲',
    toneTip: '胡志明市傍晚街邊超人氣零食，酸甜微辣超涮嘴',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/B%C3%A1nh_tr%C3%A1ng_tr%E1%BB%99n_foodstand.jpg?width=600',
  },

  // ☕ 咖啡手搖
  {
    id: 'w18',
    category: 'cafe',
    zh: '越南冰奶咖啡',
    vi: 'Cà phê sữa đá',
    kk: '/kɑː fe sɯə dɑː/',
    homophone: '咖 啡 史阿 達',
    toneTip: '國民飲料，sữa 是煉乳、đá 是冰',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ca_Phe_Sua_Da.jpg?width=600',
  },
  {
    id: 'w28',
    category: 'cafe',
    zh: '雞蛋咖啡',
    vi: 'Cà phê trứng',
    kk: '/kɑː fe tʃɯŋ/',
    homophone: '咖 啡 整',
    toneTip: '綿密蛋黃奶霜配濃縮咖啡，喝起來像提拉米蘇',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/C%C3%A0_ph%C3%AA_tr%E1%BB%A9ng.jpg?width=600',
  },
  {
    id: 'w19',
    category: 'cafe',
    zh: '椰子咖啡冰沙',
    vi: 'Cà phê cốt dừa',
    kk: '/kɑː fe kot zɯə/',
    homophone: '咖 啡 夠 椰',
    toneTip: '越共咖啡（Cộng Cà Phê）招牌必點',
  },
  {
    id: 'w29',
    category: 'cafe',
    zh: '水蜜桃香茅柳橙茶',
    vi: 'Trà đào cam sả',
    kk: '/tʃɑː dɑːo kɑːm sɑː/',
    homophone: '茶 桃 甘 灑',
    toneTip: '不喝咖啡時的越南咖啡廳第一名國民果茶！',
  },
  {
    id: 'w20',
    category: 'cafe',
    zh: '少糖、少冰',
    vi: 'Ít đường, ít đá',
    kk: '/iːt dɯəŋ iːt dɑː/',
    homophone: '一 登，一 達',
    toneTip: '越南飲料普遍偏甜、冰塊超多，這句必學',
  },

  // 🙋 稱謂與道地口語
  {
    id: 'pr1',
    category: 'pronouns',
    zh: '店員 / 弟弟妹妹（呼叫比自己年輕者）',
    vi: 'Em ơi',
    kk: '/ɛm ɤːɪ/',
    homophone: 'M 欸',
    toneTip: '呼叫服務生萬用第一名！語氣輕快親切',
  },
  {
    id: 'pr2',
    category: 'pronouns',
    zh: '哥哥 / 先生（呼叫略年長男性或司機）',
    vi: 'Anh ơi',
    kk: '/ɑɪŋ ɤːɪ/',
    homophone: '安 欸',
    toneTip: '叫 Grab 司機或男店員時用，禮貌又道地',
  },
  {
    id: 'pr3',
    category: 'pronouns',
    zh: '姐姐 / 小姐（呼叫略年長女性）',
    vi: 'Chị ơi',
    kk: '/tʃiː ɤːɪ/',
    homophone: '止 欸',
    toneTip: '叫女店員、按摩師或老闆娘超好用',
  },
  {
    id: 'pr4',
    category: 'pronouns',
    zh: '阿姨 / 叔叔（呼叫長輩或攤販老闆）',
    vi: 'Cô ơi / Chú ơi',
    kk: '/ko ɤːɪ / tʃuː ɤːɪ/',
    homophone: '姑 欸 / 揪 欸',
    toneTip: '看到年紀像爸媽輩的小吃攤老闆，叫 Cô / Chú 超加分',
  },
  {
    id: 'pr5',
    category: 'pronouns',
    zh: '好的 / 是的（南越超禮貌應答）',
    vi: 'Dạ / Dạ vâng',
    kk: '/jɑː / jɑː vʌŋ/',
    homophone: '亞 / 亞 溫',
    toneTip: '南越人說話前習慣加「Dạ（亞）」，瞬間變溫柔有禮貌',
  },
  {
    id: 'pr6',
    category: 'pronouns',
    zh: '天啊！我的媽呀！（道地感嘆詞）',
    vi: 'Trời ơi!',
    kk: '/tʃɤːɪ ɤːɪ/',
    homophone: '哲 欸',
    toneTip: '看到美食、塞車或驚訝時越南人最愛講的口頭禪',
  },
  {
    id: 'pr7',
    category: 'pronouns',
    zh: '沒關係 / 不要緊',
    vi: 'Không sao đâu',
    kk: '/xoŋ sɑːo dʌʊ/',
    homophone: '空 稍 兜',
    toneTip: '別人跟你說不好意思時，微笑回這句超道地',
  },
  {
    id: 'pr8',
    category: 'pronouns',
    zh: '慢慢來 / 不急',
    vi: 'Từ từ thôi',
    kk: '/tɯː tɯː tʰoɪ/',
    homophone: '特 特 托伊',
    toneTip: '找錢或溝通不用急時使用，語氣很柔和',
  },
  {
    id: 'pr9',
    category: 'pronouns',
    zh: '請給我一個……（點餐萬用起手式）',
    vi: 'Cho một...',
    kk: '/tʃɔː mot/',
    homophone: '揪 莫……',
    toneTip: '後面直接接菜名！例如「Cho một phở bò（揪莫佛婆）」',
  },
  {
    id: 'pr10',
    category: 'pronouns',
    zh: '有……嗎？（詢問店家）',
    vi: 'Có ... không?',
    kk: '/kɔː ... xoŋ/',
    homophone: '狗 …… 空？',
    toneTip: '例如 Có Wi-Fi không?（有 Wi-Fi 嗎？）',
  },
  {
    id: 'pr11',
    category: 'pronouns',
    zh: '賣完了 / 沒有了（聽懂老闆說這句）',
    vi: 'Hết rồi',
    kk: '/het zoɪ/',
    homophone: '黑 柔伊',
    toneTip: '熱門小吃下午去常聽到老闆說「Hết rồi」就是賣光啦',
  },
  {
    id: 'pr12',
    category: 'pronouns',
    zh: '好喔 / 沒問題（年輕人潮語）',
    vi: 'Okela',
    kk: '/o ke lɑː/',
    homophone: '歐 批 啦',
    toneTip: '胡志明市年輕店員超愛講的可愛版 OK',
  },

  // 🔢 數字與金額
  {
    id: 'n1',
    category: 'numbers',
    zh: '1（一）',
    vi: 'Một',
    kk: '/mot/',
    homophone: '莫',
    toneTip: '點一份說「Một cái（莫 蓋）」或「Một phần（莫 分）」',
  },
  {
    id: 'n2',
    category: 'numbers',
    zh: '2（二）',
    vi: 'Hai',
    kk: '/hɑɪ/',
    homophone: '嗨',
    toneTip: '平聲，跟英文 Hi 幾乎一樣',
  },
  {
    id: 'n3',
    category: 'numbers',
    zh: '3（三）',
    vi: 'Ba',
    kk: '/bɑː/',
    homophone: '巴',
    toneTip: '平聲，念「巴」即可',
  },
  {
    id: 'n4',
    category: 'numbers',
    zh: '4（四）',
    vi: 'Bốn',
    kk: '/bon/',
    homophone: '蹦',
    toneTip: '音調往上揚（銳聲）',
  },
  {
    id: 'n5',
    category: 'numbers',
    zh: '5（五）',
    vi: 'Năm',
    kk: '/nɑm/',
    homophone: '南',
    toneTip: '南越念起來就像中文的「南」',
  },
  {
    id: 'n6',
    category: 'numbers',
    zh: '6（六）',
    vi: 'Sáu',
    kk: '/sɑʊ/',
    homophone: '稍',
    toneTip: '音調往上揚',
  },
  {
    id: 'n7',
    category: 'numbers',
    zh: '7（七）',
    vi: 'Bảy',
    kk: '/bɑɪ/',
    homophone: '擺',
    toneTip: '音調先往下壓再微微上勾',
  },
  {
    id: 'n8',
    category: 'numbers',
    zh: '8（八）',
    vi: 'Tám',
    kk: '/tɑːm/',
    homophone: '單（閉唇）',
    toneTip: '音調上揚，結尾雙唇閉起來發 m 音',
  },
  {
    id: 'n9',
    category: 'numbers',
    zh: '9（九）',
    vi: 'Chín',
    kk: '/tʃɪn/',
    homophone: '進',
    toneTip: '音調往上揚起',
  },
  {
    id: 'n10',
    category: 'numbers',
    zh: '10（十）',
    vi: 'Mười',
    kk: '/mɯəɪ/',
    homophone: '梅 / 姆伊',
    toneTip: '音調往下降（玄聲）',
  },
  {
    id: 'n11',
    category: 'numbers',
    zh: '百（100 = Một trăm）',
    vi: 'Trăm',
    kk: '/tʃɑm/',
    homophone: '摘（閉唇）',
    toneTip: '十萬盾就是 Một trăm ngàn（100k，約台幣 130 元）',
  },
  {
    id: 'n12',
    category: 'numbers',
    zh: '千（菜單寫 k 的單位）',
    vi: 'Ngàn',
    kk: '/ŋɑːn/',
    homophone: '岸',
    toneTip: '菜單寫 50k 就是 50 ngàn（五萬盾，約台幣 65 元）',
  },
  {
    id: 'n13',
    category: 'numbers',
    zh: '百萬（換匯看大鈔必備）',
    vi: 'Triệu',
    kk: '/tʃiːu/',
    homophone: '酒（低沉）',
    toneTip: '1 triệu（一百萬盾）約等於台幣 1,300 元',
  },
  {
    id: 'n14',
    category: 'numbers',
    zh: '一半 / 半份',
    vi: 'Một nửa',
    kk: '/mot nɯə/',
    homophone: '莫 呢阿',
    toneTip: '買水果或切盤想買一半時超實用',
  },

  // 👋 基本救急
  {
    id: 'w1',
    category: 'basic',
    zh: '你好',
    vi: 'Xin chào',
    kk: '/sin tʃɑːo/',
    homophone: '欣 兆',
    toneTip: '見面萬用打招呼',
  },
  {
    id: 'w2',
    category: 'basic',
    zh: '謝謝',
    vi: 'Cảm ơn',
    kk: '/kɑːm ɤːn/',
    homophone: '感 恩',
    toneTip: '「感」三聲下沉再上勾，「恩」平聲',
  },
  {
    id: 'w3',
    category: 'basic',
    zh: '不好意思 / 對不起',
    vi: 'Xin lỗi',
    kk: '/sin loɪ/',
    homophone: '欣 壘',
    toneTip: '借過、撞到人或道歉都用這句',
  },
  {
    id: 'w4',
    category: 'basic',
    zh: '多少錢？',
    vi: 'Bao nhiêu tiền?',
    kk: '/bɑːo ɲiːu tiːən/',
    homophone: '包 妞 田',
    toneTip: '「田」音調往下降（玄聲）',
  },
  {
    id: 'w5',
    category: 'basic',
    zh: '我聽不懂',
    vi: 'Tôi không hiểu',
    kk: '/toɪ xoŋ hiːu/',
    homophone: '多伊 空 曉',
    toneTip: '搭配擺手微笑很好用',
  },
  {
    id: 'w6',
    category: 'basic',
    zh: '廁所在哪裡？',
    vi: 'Nhà vệ sinh ở đâu?',
    kk: '/ɲɑː ve sɪn ɤː dʌʊ/',
    homophone: '娘 維 欣 額 兜',
    toneTip: '直接講「Nhà vệ sinh（娘維欣）」當地人就懂',
  },
  {
    id: 'w25',
    category: 'basic',
    zh: '不用了，謝謝（婉拒推銷）',
    vi: 'Không cần đâu, cảm ơn',
    kk: '/xoŋ kʌn dʌʊ kɑːm ɤːn/',
    homophone: '空 根 兜，感 恩',
    toneTip: '遇到路邊擦鞋或兜售彩券時，笑著擺手說這句',
  },
  {
    id: 'w26',
    category: 'basic',
    zh: '可以幫我拍照嗎？',
    vi: 'Chụp hình giúp tôi được không?',
    kk: '/tʃup hɪŋ jup toɪ dɯək xoŋ/',
    homophone: '啾 行 育 多伊 德 空',
    toneTip: '在粉紅教堂或咖啡廳請店員幫忙拍照超實用',
  },

  // 🏠 入門地點
  {
    id: 'p1',
    category: 'places',
    zh: '餐廳',
    vi: 'Nhà hàng',
    kk: '/ɲɑː hɑːŋ/',
    homophone: '娘 行',
    toneTip: '較正式的餐廳；街邊小吃店叫 Quán ăn',
  },
  {
    id: 'p2',
    category: 'places',
    zh: '小吃店 / 路邊攤',
    vi: 'Quán ăn',
    kk: '/kwɑːn ɑn/',
    homophone: '官 安',
    toneTip: '道地河粉、碎米飯店招牌常寫 Quán',
  },
  {
    id: 'p3',
    category: 'places',
    zh: '咖啡廳',
    vi: 'Quán cà phê',
    kk: '/kwɑːn kɑː fe/',
    homophone: '官 咖 啡',
    toneTip: '看到 cà phê 就是咖啡店',
  },
  {
    id: 'p4',
    category: 'places',
    zh: '飯店 / 旅館',
    vi: 'Khách sạn',
    kk: '/xɑk sɑːn/',
    homophone: '客 尚',
    toneTip: '跟司機說回飯店：Về khách sạn（維 客 尚）',
  },
  {
    id: 'p5',
    category: 'places',
    zh: '市場 / 夜市',
    vi: 'Chợ / Chợ đêm',
    kk: '/tʃɤː / tʃɤː dem/',
    homophone: '遮 / 遮 顛',
    toneTip: '濱城市場叫 Chợ Bến Thành（遮 笨 城）',
  },
  {
    id: 'p6',
    category: 'places',
    zh: '便利商店',
    vi: 'Cửa hàng tiện lợi',
    kk: '/kɯə hɑːŋ tiːən lɤɪ/',
    homophone: '哥 行 典 勒伊',
    toneTip: '胡志明市常見 Circle K、GS25、FamilyMart',
  },
  {
    id: 'p7',
    category: 'places',
    zh: '機場',
    vi: 'Sân bay',
    kk: '/sʌn bɑɪ/',
    homophone: '森 擺',
    toneTip: '新山一機場叫 Sân bay Tân Sơn Nhất',
  },
  {
    id: 'p8',
    category: 'places',
    zh: '藥局',
    vi: 'Nhà thuốc',
    kk: '/ɲɑː tʰuːək/',
    homophone: '娘 托',
    toneTip: '胡志明市連鎖綠色招牌 Pharmacity 到處都有',
  },

  // 🌿 辛香料調味
  {
    id: 's1',
    category: 'spices',
    zh: '香菜（南越說法）',
    vi: 'Ngò rí',
    kk: '/ŋɔː ziː/',
    homophone: '哦 李',
    toneTip: '胡志明市香菜叫 ngò rí；北越才叫 rau mùi',
  },
  {
    id: 's2',
    category: 'spices',
    zh: '九層塔 / 羅勒',
    vi: 'Rau quế',
    kk: '/zɑʊ kwe/',
    homophone: '柔 桂',
    toneTip: '河粉香草盤必附的靈魂香草',
  },
  {
    id: 's3',
    category: 'spices',
    zh: '辣椒',
    vi: 'Ớt',
    kk: '/ɤːt/',
    homophone: '額',
    toneTip: '越南小辣椒超辣！不要辣說「Không ớt（空 額）」',
  },
  {
    id: 's4',
    category: 'spices',
    zh: '大蒜 / 蒜頭',
    vi: 'Tỏi',
    kk: '/tɔɪ/',
    homophone: '朵伊',
    toneTip: '不要蒜說 Không tỏi（空 朵伊）',
  },
  {
    id: 's5',
    category: 'spices',
    zh: '青蔥',
    vi: 'Hành lá',
    kk: '/hɑɪŋ lɑː/',
    homophone: '行 啦',
    toneTip: '不吃蔥必說「Không hành（空 行）」',
  },
  {
    id: 's6',
    category: 'spices',
    zh: '檸檬 / 金桔',
    vi: 'Chanh / Tắc',
    kk: '/tʃɑɪŋ / tɑk/',
    homophone: '摘 / 達',
    toneTip: '南越小吃常附小顆綠金桔（Tắc），擠進湯裡超提味',
  },
  {
    id: 's7',
    category: 'spices',
    zh: '魚露',
    vi: 'Nước mắm',
    kk: '/nɯək mɑm/',
    homophone: '呢 媽',
    toneTip: '春捲與碎米飯必沾醬汁',
  },
  {
    id: 's8',
    category: 'spices',
    zh: '胡椒 / 鹽',
    vi: 'Tiêu / Muối',
    kk: '/tiːu / muːəɪ/',
    homophone: '丟 / 慕伊',
    toneTip: '鹽胡椒檸檬汁（Muối tiêu chanh）是海鮮神醬',
  },
  {
    id: 's9',
    category: 'spices',
    zh: '薑',
    vi: 'Gừng',
    kk: '/gɯŋ/',
    homophone: '耿',
    toneTip: '點雞肉河粉常搭配薑絲魚露',
  },
  {
    id: 's10',
    category: 'spices',
    zh: '香茅',
    vi: 'Sả',
    kk: '/sɑː/',
    homophone: '灑',
    toneTip: '越式烤肉與果茶裡超常見的香氣來源',
  },

  // 🍜 點餐實用句
  {
    id: 'w13',
    category: 'food',
    zh: '請給我菜單',
    vi: 'Cho tôi xem thực đơn',
    kk: '/tʃɔː toɪ sem tʰɯk dɤːn/',
    homophone: '揪 多伊 Sen 特 登',
    toneTip: '直接說「Menu（咩妞）」也完全通',
  },
  {
    id: 'w14',
    category: 'food',
    zh: '不要香菜（南越道地說法）',
    vi: 'Không ngò rí',
    kk: '/xoŋ ŋɔː ziː/',
    homophone: '空 哦 李',
    toneTip: '辛香料避雷第一名，不吃香菜必按星號！',
  },
  {
    id: 'w15',
    category: 'food',
    zh: '不要辣',
    vi: 'Không cay',
    kk: '/xoŋ kɑɪ/',
    homophone: '空 該',
    toneTip: '加在菜名後面即可',
  },
  {
    id: 'w16',
    category: 'food',
    zh: '買單（結帳）！',
    vi: 'Tính tiền ơi!',
    kk: '/tɪŋ tiːən ɤːɪ/',
    homophone: '定 田 欸',
    toneTip: '加上「ơi（欸）」就像台灣喊「老闆買單！」超自然',
  },
  {
    id: 'w17',
    category: 'food',
    zh: '非常好吃！',
    vi: 'Ngon quá!',
    kk: '/ŋɔːn kwɑː/',
    homophone: '翁 瓜',
    toneTip: '稱讚老闆料理好吃，對方會超開心',
  },
  {
    id: 'w27',
    category: 'food',
    zh: '外帶 / 內用',
    vi: 'Mang về / Ăn ở đây',
    kk: '/mɑːŋ ve / ɑn ɤː dʌɪ/',
    homophone: '忙 維 / 安 額 呆',
    toneTip: '買法國麵包或飲料時店員常會問這兩句',
  },

  // 💆 按摩與美甲
  {
    id: 'sp1',
    category: 'spa',
    zh: '力道重一點',
    vi: 'Mạnh một chút',
    kk: '/mɑɪŋ mot tʃut/',
    homophone: '慢 莫 啾',
    toneTip: '覺得按摩太輕時跟按摩師說這句',
  },
  {
    id: 'sp2',
    category: 'spa',
    zh: '力道輕一點',
    vi: 'Nhẹ một chút',
    kk: '/ɲɛ mot tʃut/',
    homophone: '捏 莫 啾',
    toneTip: '按太大力時趕快說這句',
  },
  {
    id: 'sp3',
    category: 'spa',
    zh: '好痛！',
    vi: 'Đau quá!',
    kk: '/dɑʊ kwɑː/',
    homophone: '刀 瓜',
    toneTip: '做臉清粉刺或按摩按到痛點時直接喊',
  },
  {
    id: 'sp4',
    category: 'spa',
    zh: '越式洗頭（草本舒壓洗髮）',
    vi: 'Gội đầu dưỡng sinh',
    kk: '/goɪ dʌʊ zɯəŋ sɪn/',
    homophone: '軌 兜 養 欣',
    toneTip: '胡志明市必體驗！含肩頸按摩與草本洗髮超舒服',
  },
  {
    id: 'sp5',
    category: 'spa',
    zh: '做美甲（手／腳）',
    vi: 'Làm móng tay / móng chân',
    kk: '/lɑːm mɔŋ tɑɪ / mɔŋ tʃʌn/',
    homophone: '藍 夢 帶 / 夢 珍',
    toneTip: '胡志明市美甲價格超甜，tay 是手、chân 是腳',
  },

  // 🚕 機場與叫車
  {
    id: 'w7',
    category: 'transport',
    zh: '我是來旅遊的（海關用）',
    vi: 'Tôi đi du lịch',
    kk: '/toɪ diː zuː lɪk/',
    homophone: '多伊 滴 租 利',
    toneTip: '過海關被問目的時直接說這句',
  },
  {
    id: 'w10',
    category: 'transport',
    zh: '請載我到這個地址',
    vi: 'Cho tôi đến địa chỉ này',
    kk: '/tʃɔː toɪ den diːə tʃiː nɑɪ/',
    homophone: '揪 多伊 等 迪亞 止 乃',
    toneTip: '搭配手機地圖指給司機看',
  },
  {
    id: 'w11',
    category: 'transport',
    zh: '停在這裡就可以了',
    vi: 'Dừng ở đây được rồi',
    kk: '/zɯŋ ɤː dʌɪ dɯək zoɪ/',
    homophone: '曾 額 呆 德 柔伊',
    toneTip: '快到目的地想提早下車時說',
  },
  {
    id: 'w12',
    category: 'transport',
    zh: '直走 / 左轉 / 右轉',
    vi: 'Đi thẳng / Quẹo trái / Quẹo phải',
    kk: '/diː tʰɑŋ / kwɛo tʃɑɪ / kwɛo fɑɪ/',
    homophone: '滴 躺 / 乖 摘 / 乖 派',
    toneTip: '南越口語左右轉常說 Quẹo（北越說 Rẽ）',
  },

  // 🛍️ 購物飯店
  {
    id: 'w21',
    category: 'shop',
    zh: '太貴了，算便宜一點吧（南越）',
    vi: 'Mắc quá, giảm giá đi',
    kk: '/mɑk kwɑː jɑːm zɑː diː/',
    homophone: '媽 瓜，減 雜 滴',
    toneTip: '胡志明市說 Mắc quá（北越說 Đắt quá），笑笑講更好殺價',
  },
  {
    id: 'w22',
    category: 'shop',
    zh: '可以刷卡嗎？',
    vi: 'Có quẹt thẻ được không?',
    kk: '/kɔː kwɛt tʰɛ dɯək xoŋ/',
    homophone: '狗 刮 鐵 德 空',
    toneTip: '問店家能不能刷信用卡',
  },
  {
    id: 'w23',
    category: 'shop',
    zh: '我要辦理入住（Check-in）',
    vi: 'Tôi muốn nhận phòng',
    kk: '/toɪ muːən ɲʌn fɔŋ/',
    homophone: '多伊 悶 娘 房',
    toneTip: '到飯店櫃檯出示護照時使用',
  },
  {
    id: 'w24',
    category: 'shop',
    zh: '可以寄放行李嗎？',
    vi: 'Tôi gửi hành lý được không?',
    kk: '/toɪ gɯɪ hɑɪŋ liː dɯək xoŋ/',
    homophone: '多伊 軌 行 李 德 空',
    toneTip: '退房後想去逛街時寄放行李',
  },
  {
    id: 'w30',
    category: 'shop',
    zh: '新年快樂（1/28 前往年前超應景！）',
    vi: 'Chúc mừng năm mới',
    kk: '/tʃuk mɯŋ nɑm mɤːɪ/',
    homophone: '啾 蒙 南 梅',
    toneTip: '2027 年 2/6 是越南春節，1 月底街上已充滿年味，講這句店員會超開心！',
  },
]

const PACKING_ITEMS = [
  { id: 'pk1', icon: '🛂', title: '護照與電子簽證', note: '效期 6 個月以上，e-Visa 印出紙本備用' },
  { id: 'pk2', icon: '💵', title: '換匯現鈔', note: '帶台幣或美金到濱城市場旁銀樓換越南盾匯率最好' },
  { id: 'pk3', icon: '📱', title: '手機綁定 Grab 付款', note: '出發前先綁好海外回饋信用卡，叫車免掏零錢' },
  { id: 'pk4', icon: '📶', title: '越南 eSIM 或網卡', note: '建議選 Viettel 電信，市區與郊區訊號最穩' },
  { id: 'pk5', icon: '💊', title: '腸胃藥與益生菌', note: '適應路邊攤生菜與冰塊的必備救命包' },
  { id: 'pk6', icon: '🦟', title: '防蚊液與隨身濕紙巾', note: '傍晚坐戶外咖啡座防蚊；部分餐廳濕紙巾需收費' },
  { id: 'pk7', icon: '🕶️', title: '高係數防曬與薄外套', note: '1 月底乾季白天約 32°C，商場與咖啡廳冷氣強' },
  { id: 'pk8', icon: '🎒', title: '胸前拉鍊斜背包', note: '重要財物背在胸前防飛車搶劫，搭配手機掛繩' },
]

function BotanicalCorner() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -top-2 -right-2 h-24 w-24 text-[#C6B69C]/30"
    >
      <path
        d="M110 10C78 24 54 52 42 88M86 16C74 34 68 50 66 68M104 38C86 44 72 54 60 68M72 32C56 34 44 42 36 54"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M84 18C92 14 102 14 108 18C104 26 96 32 86 32C82 28 82 22 84 18Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M64 38C72 34 80 36 86 40C80 46 72 50 64 48C62 44 62 40 64 38Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  )
}

function CultureIllustration({ type }) {
  if (type === 'pronoun') {
    return (
      <svg viewBox="0 0 80 64" fill="none" className="mx-auto h-14 w-16">
        <circle cx="28" cy="24" r="9" fill="#E8D8BE" stroke="#183A2B" strokeWidth="2" />
        <path d="M14 50C14 41 20 36 28 36C36 36 42 41 42 50" fill="#D99B52" stroke="#183A2B" strokeWidth="2" />
        <circle cx="54" cy="27" r="7.5" fill="#F2E6D3" stroke="#183A2B" strokeWidth="2" />
        <path d="M43 50C43 43 48 38 54 38C60 38 65 43 65 50" fill="#2E6B50" stroke="#183A2B" strokeWidth="2" />
        <rect x="33" y="8" width="24" height="11" rx="5.5" fill="#FFFDF8" stroke="#183A2B" strokeWidth="1.6" />
        <circle cx="41" cy="13.5" r="1.2" fill="#183A2B" />
        <circle cx="45" cy="13.5" r="1.2" fill="#183A2B" />
        <circle cx="49" cy="13.5" r="1.2" fill="#183A2B" />
      </svg>
    )
  }
  if (type === 'crossing') {
    return (
      <svg viewBox="0 0 80 64" fill="none" className="mx-auto h-14 w-16">
        <path d="M10 54L24 38H56L70 54" stroke="#8C7E6D" strokeWidth="2" strokeLinecap="round" />
        <path d="M26 43H54M22 48H58M18 53H62" stroke="#C7B9A5" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="40" cy="14" r="5" fill="#E8D8BE" stroke="#183A2B" strokeWidth="2" />
        <path
          d="M40 20V33M40 24L31 29M40 23L49 18M40 33L33 44M40 33L47 43"
          stroke="#183A2B"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 80 64" fill="none" className="mx-auto h-14 w-16">
      <rect x="24" y="18" width="34" height="20" rx="4" fill="#E6EFEA" stroke="#183A2B" strokeWidth="2" />
      <circle cx="41" cy="28" r="5" fill="#D99B52" stroke="#183A2B" strokeWidth="1.6" />
      <path d="M16 32C22 32 25 38 32 38H46" stroke="#183A2B" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M52 12L62 22M62 12L52 22" stroke="#B94A3E" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

const STORAGE_WORDS = 'vietgo_words_v6'
const STORAGE_STARS = 'vietgo_stars_v3'
const STORAGE_PACKING = 'vietgo_packing_v2'

export default function App() {
  const [activeTab, setActiveTab] = useState('words')

  const [words, setWords] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_WORDS)
      const parsed = saved ? JSON.parse(saved) : null
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_WORDS
    } catch {
      return INITIAL_WORDS
    }
  })

  const [starredIds, setStarredIds] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_STARS)
      const parsed = saved ? JSON.parse(saved) : null
      return Array.isArray(parsed) ? parsed : ['pr1', 'pr5', 'w14', 'w16', 'w18', 'd1', 'd6']
    } catch {
      return ['pr1', 'pr5', 'w14', 'w16', 'w18', 'd1', 'd6']
    }
  })

  const [checkedPacking, setCheckedPacking] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_PACKING)
      const parsed = saved ? JSON.parse(saved) : null
      return Array.isArray(parsed) ? parsed : ['pk1', 'pk2', 'pk3', 'pk5']
    } catch {
      return ['pk1', 'pk2', 'pk3', 'pk5']
    }
  })

  const [category, setCategory] = useState('all')
  const [onlyStarred, setOnlyStarred] = useState(false)
  const [query, setQuery] = useState('')
  const [speakingId, setSpeakingId] = useState(null)
  const [showAdd, setShowAdd] = useState(false)
  const [previewItem, setPreviewItem] = useState(null)
  const [failedImages, setFailedImages] = useState({})
  const [toast, setToast] = useState('')
  const audioRef = useRef(null)

  const [draft, setDraft] = useState({
    category: 'dishes',
    zh: '',
    vi: '',
    kk: '',
    homophone: '',
    toneTip: '',
    image: '',
  })

  const daysUntilTrip = useMemo(() => {
    const tripDate = new Date('2027-01-28T00:00:00')
    const now = new Date()
    const diff = Math.ceil((tripDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return diff > 0 ? diff : 0
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_WORDS, JSON.stringify(words))
    } catch {
      // ignore
    }
  }, [words])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_STARS, JSON.stringify(starredIds))
    } catch {
      // ignore
    }
  }, [starredIds])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PACKING, JSON.stringify(checkedPacking))
    } catch {
      // ignore
    }
  }, [checkedPacking])

  function notify(msg) {
    setToast(msg)
    window.setTimeout(() => setToast(''), 2500)
  }

  function fallbackDeviceVietnamese(cleanText, itemId) {
    if (!('speechSynthesis' in window)) {
      setSpeakingId(null)
      notify('連線忙碌，請點卡片左下「Google 翻譯」聽發音')
      return
    }
    const voices = window.speechSynthesis.getVoices()
    const viVoice = voices.find((v) => v.lang.toLowerCase().includes('vi'))
    if (!viVoice) {
      setSpeakingId(null)
      notify('網路語音暫時忙碌，請點「Google 翻譯」聽發音')
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(cleanText)
    utterance.voice = viVoice
    utterance.lang = 'vi-VN'
    utterance.rate = 0.85
    utterance.onend = () => setSpeakingId(null)
    utterance.onerror = () => setSpeakingId(null)
    setSpeakingId(itemId)
    window.speechSynthesis.speak(utterance)
  }

  function speakVietnamese(item) {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    const cleanText = item.vi.replace(/\.\.\./g, '').replace(/\//g, '，')
    const audio = new Audio(`/api/tts?text=${encodeURIComponent(cleanText)}`)
    audioRef.current = audio
    setSpeakingId(item.id)

    audio.onended = () => setSpeakingId(null)
    audio.onerror = () => fallbackDeviceVietnamese(cleanText, item.id)

    audio.play().catch(() => {
      fallbackDeviceVietnamese(cleanText, item.id)
    })
  }

  function googleTranslateUrl(viText) {
    const cleanText = viText.replace(/\.\.\./g, '').replace(/\//g, ' ')
    return `https://translate.google.com/?sl=vi&tl=zh-TW&text=${encodeURIComponent(cleanText)}&op=translate`
  }

  function toggleStar(id) {
    setStarredIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  function togglePacking(id) {
    setCheckedPacking((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  function handleAddWord(e) {
    e.preventDefault()
    if (!draft.zh.trim() || !draft.vi.trim()) return
    const newItem = {
      id: `custom-${crypto.randomUUID().slice(0, 8)}`,
      category: draft.category,
      zh: draft.zh.trim(),
      vi: draft.vi.trim(),
      kk: draft.kk.trim() || '/自訂發音/',
      homophone: draft.homophone.trim() || '點擊右側聽發音',
      toneTip: draft.toneTip.trim() || '自訂筆記單字',
      image: draft.image.trim() || undefined,
      isCustom: true,
    }
    setWords((prev) => [newItem, ...prev])
    setStarredIds((prev) => [newItem.id, ...prev])
    setDraft({ category: 'dishes', zh: '', vi: '', kk: '', homophone: '', toneTip: '', image: '' })
    setShowAdd(false)
    notify(`已新增並加入必背：${newItem.zh}`)
  }

  function deleteWord(id) {
    setWords((prev) => prev.filter((w) => w.id !== id))
    setStarredIds((prev) => prev.filter((s) => s !== id))
    notify('已刪除該筆自訂單字')
  }

  function resetAll() {
    setWords(INITIAL_WORDS)
    setFailedImages({})
    setStarredIds(['pr1', 'pr5', 'w14', 'w16', 'w18', 'd1', 'd6'])
    notify('已恢復預設 90 個旅遊單字庫')
  }

  const filteredWords = useMemo(() => {
    const q = query.trim().toLowerCase()
    return words.filter((item) => {
      if (onlyStarred && !starredIds.includes(item.id)) return false
      if (category !== 'all' && item.category !== category) return false
      if (!q) return true
      return (
        item.zh.toLowerCase().includes(q) ||
        item.vi.toLowerCase().includes(q) ||
        item.homophone.toLowerCase().includes(q)
      )
    })
  }, [words, category, onlyStarred, starredIds, query])

  return (
    <div className="relative mx-auto min-h-screen max-w-md bg-[#F6F1E7] pb-24 text-[#1E2933] shadow-2xl">
      {/* 頂部深祖母綠西貢畫報看板 */}
      <header className="sticky top-0 z-30 shadow-md">
        <div className="bg-gradient-to-r from-[#122E22] via-[#183D2D] to-[#1F4A37] px-4 pt-4 pb-3.5 text-white">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="font-serif text-xl font-bold tracking-wide text-[#DFBA74]">VietGo</span>
              <h1 className="mt-0.5 text-lg font-bold tracking-tight text-[#FAF6EE]">
                {activeTab === 'words' ? '越南旅遊隨身卡' : '1/28 隨身指南・避雷與行前'}
              </h1>
            </div>

            <div className="flex flex-col items-end gap-1.5">
              <div className="flex items-center gap-1.5">
                {activeTab === 'words' ? (
                  <button
                    type="button"
                    onClick={() => setShowAdd((prev) => !prev)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DFBA74]/50 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#F6DFB0] transition active:scale-95"
                  >
                    <Plus size={12} />
                    新增單字
                  </button>
                ) : null}
                <Plane size={19} className="text-[#DFBA74]" />
              </div>
              <span className="rounded-full bg-gradient-to-r from-[#DFBA74] to-[#C89B4B] px-2.5 py-0.5 text-[11px] font-bold text-[#143326] shadow-sm">
                1/28 自由行必備
              </span>
            </div>
          </div>
        </div>

        {/* 暖杏色倒數計時資訊列 */}
        <div className="flex items-center justify-between border-b border-[#E3D9C7] bg-[#EFE8DA] px-4 py-2 text-xs font-semibold text-[#4E463D]">
          <span>
            🎯 {words.length} 個高頻詞彙｜已背 {starredIds.length} 詞
          </span>
          <span className="rounded-full bg-[#FCF9F3] px-2.5 py-0.5 text-[11px] font-bold text-[#183D2D] ring-1 ring-[#DDD2BE]">
            距離出發 {daysUntilTrip} 天
          </span>
        </div>

        {/* 單字分頁專用搜尋與分類條 */}
        {activeTab === 'words' ? (
          <div className="border-b border-[#E5DCCD] bg-[#F6F1E7]/95 px-4 pt-2.5 pb-2.5 backdrop-blur-md">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8173]" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜尋：牛肉河粉、法國麵包、Em ơi..."
                  className="w-full rounded-xl border border-[#DDD2C0] bg-[#FCF9F3] py-2 pr-3 pl-8 text-xs text-[#1E2933] placeholder-[#8C8173] shadow-sm outline-none focus:border-[#C89B4B]"
                />
              </div>
              <button
                type="button"
                onClick={() => setOnlyStarred((prev) => !prev)}
                className={`inline-flex shrink-0 items-center gap-1 rounded-xl border px-3 py-2 text-xs font-bold shadow-sm transition ${
                  onlyStarred
                    ? 'border-[#C89B4B] bg-[#DFBA74] text-[#143326]'
                    : 'border-[#DDD2C0] bg-[#FCF9F3] text-[#5C5349]'
                }`}
              >
                <Star size={13} className={onlyStarred ? 'fill-[#143326] text-[#143326]' : 'text-[#C89B4B]'} />
                必背
              </button>
            </div>

            <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-0.5">
              {CATEGORIES.map((cat) => {
                const active = category === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
                      active
                        ? 'bg-gradient-to-r from-[#C87E4B] to-[#D69B56] text-white shadow-sm'
                        : 'border border-[#E2D8C7] bg-[#FCF9F3] text-[#4F473E] hover:bg-[#EFE8DA]'
                    }`}
                  >
                    {cat.emoji} {cat.label}
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}
      </header>

      {/* 分頁一：單字卡片列表 */}
      {activeTab === 'words' ? (
        <>
          {showAdd ? (
            <form
              onSubmit={handleAddWord}
              className="m-4 space-y-2.5 rounded-2xl border border-[#DFD3C1] bg-[#FCF9F3] p-4 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-[#183D2D]">新增上課學到的單字</p>
                <button type="button" onClick={() => setShowAdd(false)} className="text-[#8A8178]">
                  <X size={16} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                  className="rounded-xl border border-[#DDD2C0] bg-white px-2.5 py-2 text-xs outline-none"
                >
                  {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.emoji} {c.label}
                    </option>
                  ))}
                </select>
                <input
                  required
                  value={draft.zh}
                  onChange={(e) => setDraft({ ...draft, zh: e.target.value })}
                  placeholder="中文意思（必填）"
                  className="rounded-xl border border-[#DDD2C0] bg-white px-2.5 py-2 text-xs outline-none focus:border-[#183D2D]"
                />
              </div>
              <input
                required
                value={draft.vi}
                onChange={(e) => setDraft({ ...draft, vi: e.target.value })}
                placeholder="越南文（必填，如：Bánh xèo）"
                className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3 py-2 text-sm outline-none focus:border-[#183D2D]"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={draft.kk}
                  onChange={(e) => setDraft({ ...draft, kk: e.target.value })}
                  placeholder="KK 音標（選填）"
                  className="rounded-xl border border-[#DDD2C0] bg-white px-2.5 py-2 text-xs outline-none focus:border-[#183D2D]"
                />
                <input
                  value={draft.homophone}
                  onChange={(e) => setDraft({ ...draft, homophone: e.target.value })}
                  placeholder="中文諧音（選填）"
                  className="rounded-xl border border-[#DDD2C0] bg-white px-2.5 py-2 text-xs outline-none focus:border-[#183D2D]"
                />
              </div>
              <input
                value={draft.image}
                onChange={(e) => setDraft({ ...draft, image: e.target.value })}
                placeholder="食物圖片網址（選填，可貼公開圖片連結）"
                className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3 py-2 text-xs outline-none focus:border-[#183D2D]"
              />
              <input
                value={draft.toneTip}
                onChange={(e) => setDraft({ ...draft, toneTip: e.target.value })}
                placeholder="使用場景提醒（選填）"
                className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3 py-2 text-xs outline-none focus:border-[#183D2D]"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#183D2D] py-2.5 text-xs font-bold text-[#F6DFB0] hover:bg-[#122E22]"
              >
                儲存並加入必背
              </button>
            </form>
          ) : null}

          <main className="space-y-3.5 px-4 pt-3.5">
            <div className="flex items-center justify-between text-[11px] text-[#756B5E]">
              <span>目前顯示 {filteredWords.length} 張單字卡（美食圖可點擊放大）</span>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 rounded-full bg-[#FCF9F3] px-2.5 py-0.5 text-[#6B6256] ring-1 ring-[#E2D8C7]"
              >
                <RotateCcw size={10} />
                重置詞庫
              </button>
            </div>

            {filteredWords.length === 0 ? (
              <div className="rounded-2xl border border-[#E5DCCD] bg-[#FCF9F3] px-5 py-12 text-center shadow-sm">
                <BookOpen size={24} className="mx-auto text-[#8C8173]" />
                <p className="mt-2 text-sm text-[#5C5349]">沒有符合條件的單字卡</p>
              </div>
            ) : (
              filteredWords.map((item) => {
                const isStarred = starredIds.includes(item.id)
                const isSpeaking = speakingId === item.id
                const catMeta = CATEGORIES.find((c) => c.id === item.category)
                const hasImage = Boolean(item.image) && !failedImages[item.id]

                return (
                  <article
                    key={item.id}
                    className="relative overflow-hidden rounded-2xl border border-[#E4DAC9] bg-[#FCF9F3] p-4 shadow-[0_6px_18px_rgba(24,61,45,0.06)] transition"
                  >
                    <BotanicalCorner />

                    <div className="relative flex items-center justify-between gap-3">
                      {/* 食物實拍縮圖（可點擊放大給老闆看） */}
                      {hasImage ? (
                        <button
                          type="button"
                          onClick={() => setPreviewItem(item)}
                          aria-label={`放大查看 ${item.zh} 照片`}
                          className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#DFD3C1] bg-[#EFE8DA] shadow-sm transition active:scale-95"
                        >
                          <img
                            src={item.image}
                            alt={item.zh}
                            loading="lazy"
                            onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                          <span className="absolute right-1 bottom-1 grid h-5 w-5 place-items-center rounded-full bg-[#143326]/80 text-white backdrop-blur-xs">
                            <Maximize2 size={10} />
                          </span>
                        </button>
                      ) : null}

                      {/* 中間主要文字資訊區 */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="rounded-md bg-[#EFE8DA] px-2 py-0.5 text-[10px] font-bold text-[#5C5349]">
                            {catMeta?.emoji} {catMeta?.label}
                          </span>
                          {item.isCustom ? (
                            <button
                              type="button"
                              onClick={() => deleteWord(item.id)}
                              className="rounded p-0.5 text-[#A63A3A] hover:bg-[#FDECEC]"
                              aria-label="刪除自訂單字"
                            >
                              <Trash2 size={12} />
                            </button>
                          ) : null}
                        </div>

                        <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#143326]">{item.vi}</h2>

                        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="font-mono text-[11px] text-[#73685B]">{item.kk}</span>
                          <span className="rounded bg-[#E5EFE9] px-1.5 py-0.5 text-[11px] font-bold text-[#183D2D]">
                            {item.homophone}
                          </span>
                        </div>

                        <p className="mt-1 text-sm font-bold text-[#1E2933]">{item.zh}</p>
                      </div>

                      {/* 右側金色音波發音圓鈕 ＋ 必背標籤 */}
                      <div className="flex shrink-0 flex-col items-center gap-2">
                        <div className="flex items-center gap-1">
                          {!hasImage ? (
                            <div className="flex h-6 items-center gap-0.5" aria-hidden="true">
                              <span
                                className={`w-0.5 rounded-full bg-[#C89B4B] transition-all ${
                                  isSpeaking ? 'h-4 animate-pulse' : 'h-2 opacity-60'
                                }`}
                              />
                              <span
                                className={`w-0.5 rounded-full bg-[#C89B4B] transition-all ${
                                  isSpeaking ? 'h-6 animate-pulse' : 'h-3.5 opacity-80'
                                }`}
                              />
                              <span
                                className={`w-0.5 rounded-full bg-[#C89B4B] transition-all ${
                                  isSpeaking ? 'h-3 animate-pulse' : 'h-2 opacity-60'
                                }`}
                              />
                            </div>
                          ) : null}

                          <button
                            type="button"
                            onClick={() => speakVietnamese(item)}
                            aria-label={`播放 ${item.vi} 發音`}
                            className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#DFBA74] to-[#C69343] text-white shadow-md ring-4 ring-[#F3E9D6] transition active:scale-90 ${
                              isSpeaking ? 'scale-105 ring-[#DFBA74]/50' : ''
                            }`}
                          >
                            <Volume2 size={20} strokeWidth={2.3} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleStar(item.id)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition ${
                            isStarred
                              ? 'bg-[#F3E6CE] text-[#9A6B21] ring-1 ring-[#DFBA74]'
                              : 'bg-[#F1ECE2] text-[#8C8173]'
                          }`}
                        >
                          <Star
                            size={11}
                            className={isStarred ? 'fill-[#D49635] text-[#D49635]' : 'text-[#B3A899]'}
                          />
                          必背
                        </button>
                      </div>
                    </div>

                    {/* 底部小撇步與 Google 翻譯直連 */}
                    <div className="relative mt-3 flex items-center justify-between gap-2 border-t border-[#EDE5D7] pt-2.5 text-[11px]">
                      <span className="line-clamp-1 rounded-full bg-[#F3EDE2] px-2.5 py-0.5 text-[#5E5448]">
                        💡 {item.toneTip}
                      </span>
                      <a
                        href={googleTranslateUrl(item.vi)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 font-bold text-[#183D2D] hover:underline"
                      >
                        Google 翻譯
                        <ExternalLink size={11} />
                      </a>
                    </div>
                  </article>
                )
              })
            )}
          </main>
        </>
      ) : (
        /* 分頁二：插畫文化禁忌與打包清單 */
        <main className="space-y-5 px-4 pt-4">
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <ShieldAlert size={18} className="text-[#C87E4B]" />
              <h2 className="text-base font-bold text-[#143326]">越南文化避雷須知</h2>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl border border-[#E4DAC9] bg-[#FCF9F3] p-2.5 text-center shadow-sm">
                <CultureIllustration type="pronoun" />
                <p className="mt-1.5 text-[11px] leading-4 font-bold text-[#1E2933]">
                  稱謂禮儀：叫 Em ơi 超親切
                </p>
              </div>
              <div className="rounded-2xl border border-[#E4DAC9] bg-[#FCF9F3] p-2.5 text-center shadow-sm">
                <CultureIllustration type="crossing" />
                <p className="mt-1.5 text-[11px] leading-4 font-bold text-[#1E2933]">
                  過馬路：保持等速前進不倒退
                </p>
              </div>
              <div className="rounded-2xl border border-[#E4DAC9] bg-[#FCF9F3] p-2.5 text-center shadow-sm">
                <CultureIllustration type="taboo" />
                <p className="mt-1.5 text-[11px] leading-4 font-bold text-[#1E2933]">
                  不摸小孩頭、單手不遞錢
                </p>
              </div>
            </div>

            <div className="space-y-2 rounded-2xl border border-[#E4DAC9] bg-[#FCF9F3] p-4 text-xs leading-6 text-[#4F473E] shadow-sm">
              <p>
                <strong className="text-[#143326]">• 寺廟與教堂服裝：</strong>
                參觀粉紅教堂或寺廟需穿著過膝下著、不可露肩無袖。
              </p>
              <p>
                <strong className="text-[#143326]">• 防搶與看清零位：</strong>
                路邊滑手機請靠內側；越南盾 10 萬與 1 萬顏色接近，付錢先數清後面三個零。
              </p>
              <p>
                <strong className="text-[#143326]">• 1/28 年前採買週：</strong>
                2027 年越南春節初一為 2/6，1 月底街上充滿年花超好拍，市區移動優先用 Grab 叫車。
              </p>
            </div>
          </section>

          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Luggage size={18} className="text-[#C87E4B]" />
                <h2 className="text-base font-bold text-[#143326]">
                  行前打包清單（已完成 {checkedPacking.length}/{PACKING_ITEMS.length}）
                </h2>
              </div>
            </div>

            <div className="space-y-2">
              {PACKING_ITEMS.map((item) => {
                const checked = checkedPacking.includes(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => togglePacking(item.id)}
                    className="flex w-full items-center gap-3 rounded-2xl border border-[#E4DAC9] bg-[#FCF9F3] px-3.5 py-3 text-left shadow-sm transition active:scale-[0.99]"
                  >
                    <span
                      className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${
                        checked
                          ? 'border-[#183D2D] bg-[#183D2D] text-white'
                          : 'border-[#C7B9A5] bg-white text-transparent'
                      }`}
                    >
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-xs font-bold ${
                          checked ? 'text-[#8C8173] line-through' : 'text-[#1E2933]'
                        }`}
                      >
                        {item.icon} {item.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#756B5E]">{item.note}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>
        </main>
      )}

      {/* 美食大圖點餐彈窗（在越南路邊攤直接秀給老闆看） */}
      {previewItem ? (
        <div
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm overflow-hidden rounded-3xl border border-[#DFD3C1] bg-[#FCF9F3] shadow-2xl"
          >
            <div className="relative h-64 w-full bg-[#EFE8DA]">
              <img src={previewItem.image} alt={previewItem.zh} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="關閉大圖"
                className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-5 text-center">
              <p className="text-xs font-semibold text-[#756B5E]">{previewItem.zh}</p>
              <h3 className="mt-1 text-3xl font-extrabold text-[#143326]">{previewItem.vi}</h3>
              <p className="mt-1 text-sm font-bold text-[#C87E4B]">諧音：{previewItem.homophone}</p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => speakVietnamese(previewItem)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#183D2D] py-3 text-xs font-bold text-[#F6DFB0] active:scale-95"
                >
                  <Volume2 size={16} />
                  播放給老闆聽
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="rounded-xl border border-[#DDD2C0] bg-white py-3 text-xs font-bold text-[#1E2933]"
                >
                  關閉視窗
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* 底部原生 App 感導覽列 */}
      <nav className="fixed right-0 bottom-0 left-0 z-30 mx-auto max-w-md border-t border-[#E2D8C7] bg-[#FCF9F3]/95 px-6 py-2.5 backdrop-blur-md">
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('words')}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1 text-[11px] font-bold transition ${
              activeTab === 'words' ? 'text-[#143326]' : 'text-[#8C8173]'
            }`}
          >
            <BookOpen size={18} className={activeTab === 'words' ? 'text-[#183D2D]' : 'text-[#A69B8D]'} />
            <span>旅遊單字卡</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('guide')}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1 text-[11px] font-bold transition ${
              activeTab === 'guide' ? 'text-[#143326]' : 'text-[#8C8173]'
            }`}
          >
            <Compass size={18} className={activeTab === 'guide' ? 'text-[#C89B4B]' : 'text-[#A69B8D]'} />
            <span>禁忌與行前</span>
          </button>
        </div>
      </nav>

      {toast ? (
        <div className="fixed bottom-18 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#143326] px-4 py-2 text-xs font-medium text-[#F6DFB0] shadow-lg">
          {toast}
        </div>
      ) : null}
    </div>
  )
}
