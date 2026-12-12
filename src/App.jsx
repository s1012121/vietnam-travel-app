import {
  BookOpen,
  CheckCircle2,
  Circle,
  Compass,
  ExternalLink,
  Luggage,
  Plane,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  Star,
  Trash2,
  Volume2,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

const CATEGORIES = [
  { id: 'all', label: '全部 90 詞', emoji: '📚' },
  { id: 'pronouns', label: '稱謂與道地口語', emoji: '🙋' },
  { id: 'numbers', label: '數字與金額', emoji: '🔢' },
  { id: 'basic', label: '基本救急', emoji: '👋' },
  { id: 'places', label: '入門地點', emoji: '🏠' },
  { id: 'spices', label: '辛香料調味', emoji: '🌿' },
  { id: 'dishes', label: '必吃美食', emoji: '🍲' },
  { id: 'food', label: '點餐實用句', emoji: '🍜' },
  { id: 'cafe', label: '咖啡手搖', emoji: '☕' },
  { id: 'spa', label: '按摩與美甲', emoji: '💆' },
  { id: 'transport', label: '機場與叫車', emoji: '🚕' },
  { id: 'shop', label: '購物飯店', emoji: '🛍️' },
]

const INITIAL_WORDS = [
  // 🙋 稱謂與道地口語
  {
    id: 'pr1',
    category: 'pronouns',
    zh: '店員 / 弟弟妹妹（呼叫比自己年輕者）',
    vi: 'Em ơi',
    kk: '/ɛm ɤːɪ/',
    homophone: 'M 欸',
    toneTip: '越南餐廳叫服務生萬用第一名！語氣輕快親切',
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
    toneTip: '較正式的餐廳；一般街邊小吃店叫 Quán ăn',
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

  // 🍲 必吃美食
  {
    id: 'd1',
    category: 'dishes',
    zh: '牛肉河粉',
    vi: 'Phở bò',
    kk: '/fɤː bɔː/',
    homophone: '佛 婆',
    toneTip: '半生熟牛肉河粉叫 Phở tái（佛 帶）',
  },
  {
    id: 'd2',
    category: 'dishes',
    zh: '雞肉河粉',
    vi: 'Phở gà',
    kk: '/fɤː gɑː/',
    homophone: '佛 咖',
    toneTip: '湯頭清爽甘甜',
  },
  {
    id: 'd3',
    category: 'dishes',
    zh: '越式法國麵包',
    vi: 'Bánh mì',
    kk: '/bɑɪŋ miː/',
    homophone: '邦 米',
    toneTip: '綜合口味叫 Bánh mì thập cẩm',
  },
  {
    id: 'd4',
    category: 'dishes',
    zh: '生春捲（透明米紙捲蝦肉）',
    vi: 'Gỏi cuốn',
    kk: '/gɔɪ kuːən/',
    homophone: '軌 滾',
    toneTip: '清爽不油膩，沾花生醬或魚露',
  },
  {
    id: 'd5',
    category: 'dishes',
    zh: '炸春捲（南越叫法）',
    vi: 'Chả giò',
    kk: '/tʃɑː jɔː/',
    homophone: '雜 搖',
    toneTip: '胡志明市叫 Chả giò；北越菜單寫 Nem rán',
  },
  {
    id: 'd6',
    category: 'dishes',
    zh: '越式碎米飯（烤排骨飯）',
    vi: 'Cơm tấm',
    kk: '/kɤːm tʌm/',
    homophone: '根 單',
    toneTip: '胡志明市第一名招牌飯！配炭烤豬排與荷包蛋',
  },
  {
    id: 'd7',
    category: 'dishes',
    zh: '越南煎餅（脆皮蛋餅）',
    vi: 'Bánh xèo',
    kk: '/bɑɪŋ sɛo/',
    homophone: '邦 曉',
    toneTip: '用生菜包著脆餅皮與蝦仁沾魚露吃',
  },
  {
    id: 'd8',
    category: 'dishes',
    zh: '順化牛肉粉（微辣粗米粉）',
    vi: 'Bún bò Huế',
    kk: '/bun bɔː hwe/',
    homophone: '蹦 婆 惠',
    toneTip: '香茅湯頭濃郁，愛吃重口味必點',
  },
  {
    id: 'd9',
    category: 'dishes',
    zh: '炭烤豬肉乾拌米線',
    vi: 'Bún thịt nướng',
    kk: '/bun tʰɪt nɯəŋ/',
    homophone: '蹦 踢 娘',
    toneTip: '烤肉＋炸春捲＋米線淋魚露，夏天超開胃',
  },
  {
    id: 'd10',
    category: 'dishes',
    zh: '越式腸粉（現蒸米皮捲肉末）',
    vi: 'Bánh cuốn',
    kk: '/bɑɪŋ kuːən/',
    homophone: '邦 滾',
    toneTip: '早餐名物，撒上油蔥酥與越式火腿',
  },
  {
    id: 'd11',
    category: 'dishes',
    zh: '越式甜品 / 摩摩喳喳',
    vi: 'Chè',
    kk: '/tʃɛ/',
    homophone: '姐',
    toneTip: '飯後必吃椰奶綠豆、芋頭或三色冰甜湯',
  },
  {
    id: 'd12',
    category: 'dishes',
    zh: '越式涼拌米紙（國民街頭零食）',
    vi: 'Bánh tráng trộn',
    kk: '/bɑɪŋ tʃɑːŋ tʃon/',
    homophone: '邦 摘 仲',
    toneTip: '胡志明市傍晚街邊超人氣零食，酸甜微辣超涮嘴',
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
    toneTip: '不吃香菜必按星號收藏！',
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

  // ☕ 咖啡手搖
  {
    id: 'w18',
    category: 'cafe',
    zh: '越南冰奶咖啡',
    vi: 'Cà phê sữa đá',
    kk: '/kɑː fe sɯə dɑː/',
    homophone: '咖 啡 史阿 達',
    toneTip: '國民飲料，sữa 是煉乳、đá 是冰',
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
    id: 'w28',
    category: 'cafe',
    zh: '雞蛋咖啡',
    vi: 'Cà phê trứng',
    kk: '/kɑː fe tʃɯŋ/',
    homophone: '咖 啡 整',
    toneTip: '綿密蛋黃奶霜配濃縮咖啡，喝起來像提拉米蘇',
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

const PACKING_GROUPS = [
  {
    title: '🛂 證件與金融（出發前必確認）',
    items: [
      { id: 'pk1', text: '效期 6 個月以上護照 ＋ 越南電子簽證（e-Visa 建議印出紙本備用）' },
      { id: 'pk2', text: '台幣或美金現鈔（到胡志明市濱城市場旁銀樓換越南盾匯率最好）' },
      { id: 'pk3', text: '海外回饋信用卡 ＋ 手機事先綁定好 Grab 叫車與信用卡付款' },
      { id: 'pk4', text: '越南 eSIM 或實體網卡（建議選 Viettel 電信收訊最穩）' },
    ],
  },
  {
    title: '💊 腸胃與防護（越南自由行救命包）',
    items: [
      { id: 'pk5', text: '腸胃藥、止瀉藥、益生菌（適應生菜與路邊攤冰塊必備）' },
      { id: 'pk6', text: '防蚊液（傍晚逛公園、搭遊船或坐戶外咖啡座必噴）' },
      { id: 'pk7', text: '隨身酒精濕紙巾與面紙（部分小吃店濕紙巾需額外收費）' },
      { id: 'pk8', text: '高係數防曬乳、太陽眼鏡、遮陽帽（1 月底胡志明市乾季白天約 32°C）' },
    ],
  },
  {
    title: '👗 衣物與防搶配件',
    items: [
      { id: 'pk9', text: '透氣夏裝 ＋ 一件薄外套（商場、咖啡廳與飛機冷氣很強）' },
      { id: 'pk10', text: '好走的涼鞋或球鞋（胡志明市人行道常停滿機車，需靈活行走）' },
      { id: 'pk11', text: '可斜背在胸前的拉鍊隨身包（防飛車搶劫）＋ 手機掛繩' },
      { id: 'pk12', text: '折疊購物袋（去超市買腰果、咖啡伴手禮超好裝）' },
    ],
  },
]

const CULTURE_CARDS = [
  {
    badge: '稱謂禮儀',
    title: '不要只喊「你 / 我」，叫對稱謂立刻變親切',
    desc: '越南語沒有單一的「你」，必須依對方年紀稱呼：叫年輕店員用「Em ơi」、略長男性叫「Anh ơi」、略長女性叫「Chị ơi」，句首加個「Dạ（亞）」會讓當地人覺得你超有家教。',
  },
  {
    badge: '拍照與肢體禁忌',
    title: '不摸小孩頭、不單手遞錢、寺廟不穿短褲露肩',
    desc: '越南人認為頭部是靈魂所在，千萬別隨意摸當地小孩的頭；遞錢或收找零用雙手或右手較禮貌；參觀粉紅教堂、玉皇殿或寺廟時，服裝需過膝且遮住肩膀。',
  },
  {
    badge: '交通安全第一守則',
    title: '過馬路「保持等速往前走」，千萬別突然倒退或狂奔',
    desc: '胡志明市機車非常多，當地騎士習慣「預判你的走位從你身後繞過」。過馬路時舉起手示意、維持穩定慢速前進即可，突然停下或往回退反而危險。',
  },
  {
    badge: '防搶與小費習慣',
    title: '手機不靠馬路邊滑、鈔票看清後面的「三個零」',
    desc: '站路邊看地圖或等 Grab 時，手機請拿在靠建築物內側；越南盾面額大（10 萬盾與 1 萬盾顏色接近），付錢前先數清楚零的個數；按摩與美甲建議給 5 萬～10 萬盾小費。',
  },
]

const STORAGE_WORDS = 'vietgo_words_v4'
const STORAGE_STARS = 'vietgo_stars_v2'
const STORAGE_PACKING = 'vietgo_packing_v1'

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
      return Array.isArray(parsed) ? parsed : ['pr1', 'pr5', 'w4', 'w14', 'w18', 'd1', 'd6']
    } catch {
      return ['pr1', 'pr5', 'w4', 'w14', 'w18', 'd1', 'd6']
    }
  })

  const [checkedPacking, setCheckedPacking] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_PACKING)
      const parsed = saved ? JSON.parse(saved) : null
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })

  const [category, setCategory] = useState('all')
  const [onlyStarred, setOnlyStarred] = useState(false)
  const [query, setQuery] = useState('')
  const [speakingId, setSpeakingId] = useState(null)
  const [showAdd, setShowAdd] = useState(false)
  const [toast, setToast] = useState('')
  const audioRef = useRef(null)

  const [draft, setDraft] = useState({
    category: 'pronouns',
    zh: '',
    vi: '',
    kk: '',
    homophone: '',
    toneTip: '',
  })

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
      notify('連線不穩，請直接點右側「Google 怎麼念」')
      return
    }
    const voices = window.speechSynthesis.getVoices()
    const viVoice = voices.find((v) => v.lang.toLowerCase().includes('vi'))
    if (!viVoice) {
      setSpeakingId(null)
      notify('網路語音暫時忙碌，請點右側「Google 怎麼念」')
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
      homophone: draft.homophone.trim() || '點擊下方聽發音',
      toneTip: draft.toneTip.trim() || '自訂筆記單字',
      isCustom: true,
    }
    setWords((prev) => [newItem, ...prev])
    setStarredIds((prev) => [newItem.id, ...prev])
    setDraft({ category: 'pronouns', zh: '', vi: '', kk: '', homophone: '', toneTip: '' })
    setShowAdd(false)
    notify(`已新增並加入星號：${newItem.zh}`)
  }

  function deleteWord(id) {
    setWords((prev) => prev.filter((w) => w.id !== id))
    setStarredIds((prev) => prev.filter((s) => s !== id))
    notify('已刪除該筆自訂單字')
  }

  function resetAll() {
    setWords(INITIAL_WORDS)
    setStarredIds(['pr1', 'pr5', 'w4', 'w14', 'w18', 'd1', 'd6'])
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

  const totalPackingCount = PACKING_GROUPS.reduce((sum, g) => sum + g.items.length, 0)

  return (
    <div className="relative mx-auto min-h-screen max-w-md overflow-x-hidden bg-gradient-to-b from-[#EFE7D8] via-[#FAF6EE] to-[#EDE4D3] pb-24 text-[#1E2933] shadow-xl">
      {/* 裝飾性南洋柔光背景 */}
      <div className="pointer-events-none fixed inset-0 mx-auto max-w-md overflow-hidden">
        <div className="absolute -right-16 top-40 h-56 w-56 rounded-full bg-[#D9A760]/15 blur-3xl" />
        <div className="absolute -left-16 top-96 h-64 w-64 rounded-full bg-[#2A6F54]/10 blur-3xl" />
      </div>

      {/* 頂部西貢精品風 Hero Header */}
      <header className="relative z-20 overflow-hidden rounded-b-[28px] bg-gradient-to-br from-[#143527] via-[#1E4D3A] to-[#2B634B] px-4 pt-5 pb-4 text-white shadow-lg">
        <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-[#E8C589]/15 blur-xl" />
        <div className="pointer-events-none absolute -bottom-12 left-10 h-28 w-28 rounded-full bg-white/10 blur-lg" />

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#E8C589] to-[#C89648] text-[#143527] shadow-md">
              <Plane size={20} strokeWidth={2.3} />
            </span>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-base font-bold tracking-tight text-white">VietGo 西貢隨身助手</h1>
                <span className="rounded-full bg-[#E8C589]/20 px-2 py-0.5 text-[10px] font-semibold text-[#F6DFB0] ring-1 ring-[#E8C589]/40">
                  1/28 出發
                </span>
              </div>
              <p className="mt-0.5 text-xs text-white/75">
                {activeTab === 'words'
                  ? `精選 ${words.length} 句南越口語 · Google 真人發音`
                  : `文化禁忌指南 · 行李進度 ${checkedPacking.length}/${totalPackingCount}`}
              </p>
            </div>
          </div>

          {activeTab === 'words' ? (
            <button
              type="button"
              onClick={() => setShowAdd((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-full bg-[#E8C589] px-3 py-1.5 text-xs font-bold text-[#143527] shadow-sm transition active:scale-95"
            >
              <Plus size={14} strokeWidth={2.5} />
              新增
            </button>
          ) : null}
        </div>

        {activeTab === 'words' ? (
          <>
            {/* 玻璃擬態搜尋列 ＋ 必背篩選 */}
            <div className="relative mt-3.5 flex gap-2">
              <div className="relative flex-1">
                <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/60" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜稱謂、河粉、香菜、洗頭..."
                  className="w-full rounded-xl border border-white/20 bg-white/15 py-2 pr-3 pl-8 text-sm text-white placeholder-white/60 backdrop-blur-md outline-none focus:border-[#E8C589] focus:bg-white/20"
                />
              </div>
              <button
                type="button"
                onClick={() => setOnlyStarred((prev) => !prev)}
                className={`inline-flex shrink-0 items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold backdrop-blur-md transition ${
                  onlyStarred
                    ? 'border-[#F6DFB0] bg-[#E8C589] text-[#143527]'
                    : 'border-white/20 bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                <Star size={14} className={onlyStarred ? 'fill-[#143527] text-[#143527]' : 'text-[#F6DFB0]'} />
                必背 ({starredIds.length})
              </button>
            </div>

            {/* 情境分類橫向滑動條 */}
            <div className="relative mt-3 flex gap-1.5 overflow-x-auto pb-1">
              {CATEGORIES.map((cat) => {
                const active = category === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#E8C589] text-[#143527] shadow-sm'
                        : 'bg-white/12 text-white/90 hover:bg-white/20'
                    }`}
                  >
                    {cat.emoji} {cat.label}
                  </button>
                )
              })}
            </div>
          </>
        ) : null}
      </header>

      {/* 分頁一：旅遊單字卡 */}
      {activeTab === 'words' ? (
        <>
          {showAdd ? (
            <form
              onSubmit={handleAddWord}
              className="relative z-10 m-4 space-y-2.5 rounded-2xl border border-[#DFD3C1] bg-white/95 p-4 shadow-lg backdrop-blur"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-[#1F4D3A]">新增上課學到的單字</p>
                <button type="button" onClick={() => setShowAdd(false)} className="text-[#8A8178]">
                  <X size={16} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                  className="rounded-xl border border-[#E2D9CC] bg-[#FAF7F2] px-2.5 py-2 text-xs outline-none"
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
                  className="rounded-xl border border-[#E2D9CC] px-2.5 py-2 text-xs outline-none focus:border-[#1F4D3A]"
                />
              </div>
              <input
                required
                value={draft.vi}
                onChange={(e) => setDraft({ ...draft, vi: e.target.value })}
                placeholder="越南文（必填，如：Em ơi）"
                className="w-full rounded-xl border border-[#E2D9CC] px-3 py-2 text-sm outline-none focus:border-[#1F4D3A]"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={draft.kk}
                  onChange={(e) => setDraft({ ...draft, kk: e.target.value })}
                  placeholder="KK 音標（選填）"
                  className="rounded-xl border border-[#E2D9CC] px-2.5 py-2 text-xs outline-none focus:border-[#1F4D3A]"
                />
                <input
                  value={draft.homophone}
                  onChange={(e) => setDraft({ ...draft, homophone: e.target.value })}
                  placeholder="中文諧音（選填）"
                  className="rounded-xl border border-[#E2D9CC] px-2.5 py-2 text-xs outline-none focus:border-[#1F4D3A]"
                />
              </div>
              <input
                value={draft.toneTip}
                onChange={(e) => setDraft({ ...draft, toneTip: e.target.value })}
                placeholder="發音或使用提醒（選填）"
                className="w-full rounded-xl border border-[#E2D9CC] px-3 py-2 text-xs outline-none focus:border-[#1F4D3A]"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#1F4D3A] py-2.5 text-xs font-semibold text-white hover:bg-[#16382A]"
              >
                儲存單字卡
              </button>
            </form>
          ) : null}

          <main className="relative z-10 space-y-3.5 px-4 pt-4">
            <div className="flex items-center justify-between text-xs text-[#6B645C]">
              <span className="font-medium">顯示 {filteredWords.length} 張單字卡</span>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-[#6B645C] ring-1 ring-[#E2D8C8] hover:text-[#1E2933]"
              >
                <RotateCcw size={11} />
                重置 90 詞
              </button>
            </div>

            {filteredWords.length === 0 ? (
              <div className="rounded-2xl border border-[#E6DDD0] bg-white/90 px-5 py-12 text-center shadow-sm">
                <BookOpen size={24} className="mx-auto text-[#8A8178]" />
                <p className="mt-2 text-sm text-[#5C564F]">沒有符合條件的單字卡</p>
              </div>
            ) : (
              filteredWords.map((item) => {
                const isStarred = starredIds.includes(item.id)
                const isSpeaking = speakingId === item.id
                const catMeta = CATEGORIES.find((c) => c.id === item.category)

                return (
                  <article
                    key={item.id}
                    className="relative overflow-hidden rounded-2xl border border-[#E5DCCD] bg-white/95 p-4 shadow-[0_4px_16px_rgba(30,41,51,0.05)] backdrop-blur-sm transition"
                  >
                    <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-[#1F4D3A] to-[#C89648]" />

                    <div className="flex items-start justify-between gap-2 pl-1">
                      <div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F3EDE2] px-2.5 py-0.5 text-[11px] font-semibold text-[#5A5248]">
                          {catMeta?.emoji} {catMeta?.label}
                        </span>
                        <h2 className="mt-1.5 text-[17px] font-bold text-[#1E2933]">{item.zh}</h2>
                      </div>

                      <div className="flex items-center gap-1">
                        {item.isCustom ? (
                          <button
                            type="button"
                            onClick={() => deleteWord(item.id)}
                            className="rounded-full p-1.5 text-[#9E2A2B] hover:bg-[#FDF2F2]"
                            aria-label="刪除自訂單字"
                          >
                            <Trash2 size={15} />
                          </button>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => toggleStar(item.id)}
                          className="rounded-full p-1.5 transition active:scale-90"
                          aria-label="收藏必背單字"
                        >
                          <Star
                            size={20}
                            className={isStarred ? 'fill-[#E59A24] text-[#E59A24]' : 'text-[#CFC6B8]'}
                          />
                        </button>
                      </div>
                    </div>

                    <div className="mt-2.5 ml-1 rounded-xl border border-[#EDE5D8] bg-gradient-to-r from-[#F9F6F0] to-[#F3EDE2] px-3.5 py-3">
                      <p className="text-xl font-extrabold tracking-wide text-[#184231]">{item.vi}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[#4A5550] shadow-sm ring-1 ring-[#E2D9CC]">
                          KK {item.kk}
                        </span>
                        <span className="rounded-md bg-[#E3F1E8] px-2.5 py-0.5 font-bold text-[#184231]">
                          諧音：{item.homophone}
                        </span>
                      </div>
                      {item.toneTip ? (
                        <p className="mt-2 text-xs leading-relaxed text-[#5F584F]">💡 {item.toneTip}</p>
                      ) : null}
                    </div>

                    <div className="mt-3 ml-1 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => speakVietnamese(item)}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold shadow-sm transition active:scale-95 ${
                          isSpeaking
                            ? 'bg-[#C89648] text-[#143527]'
                            : 'bg-[#1F4D3A] text-white hover:bg-[#16382A]'
                        }`}
                      >
                        <Volume2 size={15} />
                        {isSpeaking ? '發音中...' : '直接聽發音'}
                      </button>

                      <a
                        href={googleTranslateUrl(item.vi)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D8CFC2] bg-white py-2.5 text-xs font-bold text-[#1E2933] transition hover:bg-[#F7F4EF] active:scale-95"
                      >
                        <ExternalLink size={14} className="text-[#1F4D3A]" />
                        Google 怎麼念
                      </a>
                    </div>
                  </article>
                )
              })
            )}
          </main>
        </>
      ) : (
        /* 分頁二：文化禁忌與行前清單 */
        <main className="relative z-10 space-y-5 px-4 pt-4">
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <ShieldAlert size={18} className="text-[#B45309]" />
              <h2 className="text-base font-bold text-[#1E2933]">越南文化與旅遊避雷須知</h2>
            </div>

            {CULTURE_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-[#E5DCCD] bg-white/95 p-4 shadow-[0_4px_16px_rgba(30,41,51,0.05)]"
              >
                <span className="inline-block rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400E]">
                  {card.badge}
                </span>
                <h3 className="mt-1.5 text-sm font-bold text-[#1E2933]">{card.title}</h3>
                <p className="mt-1.5 text-xs leading-6 text-[#554F47]">{card.desc}</p>
              </div>
            ))}
          </section>

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Luggage size={18} className="text-[#1F4D3A]" />
                <h2 className="text-base font-bold text-[#1E2933]">1/28 行前必帶打包清單</h2>
              </div>
              <span className="rounded-full bg-[#E3F1E8] px-2.5 py-0.5 text-xs font-bold text-[#184231]">
                已完成 {checkedPacking.length} / {totalPackingCount}
              </span>
            </div>

            {PACKING_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-[#E5DCCD] bg-white/95 p-4 shadow-[0_4px_16px_rgba(30,41,51,0.05)]"
              >
                <h3 className="text-xs font-bold text-[#1F4D3A]">{group.title}</h3>
                <ul className="mt-2.5 space-y-2">
                  {group.items.map((item) => {
                    const checked = checkedPacking.includes(item.id)
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => togglePacking(item.id)}
                          className="flex w-full items-start gap-2.5 text-left"
                        >
                          {checked ? (
                            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#1F4D3A]" />
                          ) : (
                            <Circle size={18} className="mt-0.5 shrink-0 text-[#C4BCB0]" />
                          )}
                          <span
                            className={`text-xs leading-5 ${
                              checked ? 'text-[#8A8178] line-through' : 'text-[#2C353D]'
                            }`}
                          >
                            {item.text}
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </section>
        </main>
      )}

      {/* 底部原生 App 感雙分頁導覽列 */}
      <nav className="fixed right-0 bottom-0 left-0 z-30 mx-auto max-w-md border-t border-[#E2D8C8] bg-white/95 px-6 py-2 backdrop-blur-md">
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('words')}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
              activeTab === 'words' ? 'bg-[#1F4D3A] text-white shadow-sm' : 'text-[#6B645C] hover:bg-[#F5EFE6]'
            }`}
          >
            <Sparkles size={15} />
            旅遊單字卡 ({words.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('guide')}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
              activeTab === 'guide' ? 'bg-[#1F4D3A] text-white shadow-sm' : 'text-[#6B645C] hover:bg-[#F5EFE6]'
            }`}
          >
            <Compass size={15} />
            禁忌與行前清單
          </button>
        </div>
      </nav>

      {toast ? (
        <div className="fixed bottom-16 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#143527] px-4 py-2 text-xs font-medium text-[#F6DFB0] shadow-lg">
          {toast}
        </div>
      ) : null}
    </div>
  )
}
