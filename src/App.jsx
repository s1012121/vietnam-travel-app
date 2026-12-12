import {
  BookOpen,
  ExternalLink,
  Plane,
  Plus,
  RotateCcw,
  Search,
  Star,
  Trash2,
  Volume2,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

const CATEGORIES = [
  { id: 'all', label: '全部單字', emoji: '📚' },
  { id: 'basic', label: '基本救急', emoji: '👋' },
  { id: 'airport', label: '機場通關', emoji: '✈️' },
  { id: 'transport', label: '叫車移動', emoji: '🚕' },
  { id: 'food', label: '餐廳點餐', emoji: '🍜' },
  { id: 'cafe', label: '咖啡手搖', emoji: '☕' },
  { id: 'shop', label: '購物飯店', emoji: '🛍️' },
]

const INITIAL_WORDS = [
  {
    id: 'w1',
    category: 'basic',
    zh: '你好',
    vi: 'Xin chào',
    kk: '/sin tʃɑːo/',
    homophone: '欣 兆',
    toneTip: '兩字都平聲，見面萬用打招呼',
  },
  {
    id: 'w2',
    category: 'basic',
    zh: '謝謝',
    vi: 'Cảm ơn',
    kk: '/kɑːm ɤːn/',
    homophone: '感 恩',
    toneTip: '「感」像三聲下沉再上勾，「恩」平聲',
  },
  {
    id: 'w3',
    category: 'basic',
    zh: '不好意思 / 對不起',
    vi: 'Xin lỗi',
    kk: '/sin loɪ/',
    homophone: '欣 壘',
    toneTip: '「壘」音調明顯往上揚起',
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
    toneTip: '「曉」音調轉折上揚，搭配擺手很好用',
  },
  {
    id: 'w6',
    category: 'basic',
    zh: '廁所在哪裡？',
    vi: 'Nhà vệ sinh ở đâu?',
    kk: '/ɲɑː ve sɪn ɤː dʌʊ/',
    homophone: '娘 維 欣 額 兜',
    toneTip: '講「Nhà vệ sinh（娘維欣）」當地人就懂',
  },
  {
    id: 'w7',
    category: 'airport',
    zh: '我是來旅遊的',
    vi: 'Tôi đi du lịch',
    kk: '/toɪ diː zuː lɪk/',
    homophone: '多伊 滴 租 利',
    toneTip: '過海關被問目的時直接說這句',
  },
  {
    id: 'w8',
    category: 'airport',
    zh: '我待五天',
    vi: 'Tôi ở năm ngày',
    kk: '/toɪ ɤː nɑm ŋɑɪ/',
    homophone: '多伊 額 南 唉',
    toneTip: 'năm（五）在南越念起來接近「南」',
  },
  {
    id: 'w9',
    category: 'airport',
    zh: '我想換越南盾',
    vi: 'Tôi muốn đổi tiền',
    kk: '/toɪ muːən doɪ tiːən/',
    homophone: '多伊 悶 朵伊 田',
    toneTip: '在銀樓或機場換匯櫃檯使用',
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
  {
    id: 'w13',
    category: 'food',
    zh: '請給我菜單',
    vi: 'Cho tôi xem thực đơn',
    kk: '/tʃɔː toɪ sem tʰɯk dɤːn/',
    homophone: '揪 多伊 セン（Sen） 特 登',
    toneTip: '直接說「Menu（咩妞）」也通',
  },
  {
    id: 'w14',
    category: 'food',
    zh: '不要香菜（南越道地說法）',
    vi: 'Không ngò rí',
    kk: '/xoŋ ŋɔː ziː/',
    homophone: '空 哦 李',
    toneTip: '胡志明市香菜叫 ngò rí；北越叫 rau mùi',
  },
  {
    id: 'w15',
    category: 'food',
    zh: '不要辣',
    vi: 'Không cay',
    kk: '/xoŋ kɑɪ/',
    homophone: '空 該',
    toneTip: '怕辣必背，加在菜名後面即可',
  },
  {
    id: 'w16',
    category: 'food',
    zh: '買單（結帳）',
    vi: 'Tính tiền',
    kk: '/tɪŋ tiːən/',
    homophone: '定 田',
    toneTip: '招手對店員喊「Tính tiền!」',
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
    id: 'w18',
    category: 'cafe',
    zh: '越南冰奶咖啡',
    vi: 'Cà phê sữa đá',
    kk: '/kɑː fe sɯə dɑː/',
    homophone: '咖 啡 史阿 達',
    toneTip: '越南必喝國民飲料，sữa 是煉乳、đá 是冰',
  },
  {
    id: 'w19',
    category: 'cafe',
    zh: '椰子咖啡冰沙',
    vi: 'Cà phê cốt dừa',
    kk: '/kɑː fe kot zɯə/',
    homophone: '咖 啡 夠 椰',
    toneTip: 'Cong Caphe 招牌必點',
  },
  {
    id: 'w20',
    category: 'cafe',
    zh: '少糖、少冰',
    vi: 'Ít đường, ít đá',
    kk: '/iːt dɯəŋ iːt dɑː/',
    homophone: '一 登，一 達',
    toneTip: '越南飲料偏甜，這句必學',
  },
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
]

const STORAGE_WORDS = 'vietgo_words_v2'
const STORAGE_STARS = 'vietgo_stars_v1'

export default function App() {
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
      return Array.isArray(parsed) ? parsed : ['w4', 'w14', 'w18']
    } catch {
      return ['w4', 'w14', 'w18']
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
    category: 'food',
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
      // ignore storage errors
    }
  }, [words])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_STARS, JSON.stringify(starredIds))
    } catch {
      // ignore storage errors
    }
  }, [starredIds])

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
    const cleanText = item.vi.replace(/\//g, '，')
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
    const cleanText = viText.replace(/\//g, ' ')
    return `https://translate.google.com/?sl=vi&tl=zh-TW&text=${encodeURIComponent(cleanText)}&op=translate`
  }

  function toggleStar(id) {
    setStarredIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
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
    setDraft({ category: 'food', zh: '', vi: '', kk: '', homophone: '', toneTip: '' })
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
    setStarredIds(['w4', 'w14', 'w18'])
    notify('已恢復預設旅遊單字庫')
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
    <div className="mx-auto min-h-screen max-w-md bg-[#FAF7F2] pb-20 shadow-sm">
      <header className="sticky top-0 z-20 border-b border-[#EAE2D6] bg-[#FAF7F2]/95 px-4 pt-4 pb-3 backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#1F4D3A] text-white shadow-sm">
              <Plane size={19} />
            </span>
            <div>
              <h1 className="text-base font-bold tracking-tight text-[#1E2933]">VietGo 越南旅遊單字</h1>
              <p className="text-xs text-[#6B645C]">1/28 出發隨身卡 · Google真人發音</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowAdd((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-full bg-[#1F4D3A] px-3 py-1.5 text-xs font-semibold text-white shadow-sm active:scale-95"
            >
              <Plus size={14} />
              新增
            </button>
          </div>
        </div>

        <div className="mt-3 flex gap-2">
          <div className="relative flex-1">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8A8178]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜中文、越南文或諧音..."
              className="w-full rounded-xl border border-[#E2D9CC] bg-white py-2 pr-3 pl-8 text-sm outline-none focus:border-[#1F4D3A]"
            />
          </div>
          <button
            type="button"
            onClick={() => setOnlyStarred((prev) => !prev)}
            className={`inline-flex shrink-0 items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              onlyStarred
                ? 'border-[#D97706] bg-[#FEF3C7] text-[#B45309]'
                : 'border-[#E2D9CC] bg-white text-[#5C564F]'
            }`}
          >
            <Star size={14} className={onlyStarred ? 'fill-[#D97706] text-[#D97706]' : ''} />
            必背 ({starredIds.length})
          </button>
        </div>

        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  active ? 'bg-[#1F4D3A] text-white' : 'bg-white text-[#4A5550] ring-1 ring-[#E6DFD4]'
                }`}
              >
                {cat.emoji} {cat.label}
              </button>
            )
          })}
        </div>
      </header>

      {showAdd ? (
        <form onSubmit={handleAddWord} className="m-4 space-y-2.5 rounded-2xl border border-[#D8CFC2] bg-white p-4 shadow-md">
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
            placeholder="越南文（必填，如：Cảm ơn）"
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

      <main className="space-y-3 px-4 pt-4">
        <div className="flex items-center justify-between text-xs text-[#6B645C]">
          <span>共 {filteredWords.length} 張單字卡</span>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 text-[#8A8178] hover:text-[#1E2933]"
          >
            <RotateCcw size={12} />
            重置預設
          </button>
        </div>

        {filteredWords.length === 0 ? (
          <div className="rounded-2xl border border-[#EAE2D6] bg-white px-5 py-12 text-center">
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
                className="rounded-2xl border border-[#E6DFD4] bg-white p-4 shadow-xs transition"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-md bg-[#F3EFE8] px-2 py-0.5 text-[11px] font-medium text-[#5C564F]">
                      {catMeta?.emoji} {catMeta?.label}
                    </span>
                    <h2 className="mt-1.5 text-lg font-bold text-[#1E2933]">{item.zh}</h2>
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
                        className={isStarred ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-[#C4BCB0]'}
                      />
                    </button>
                  </div>
                </div>

                <div className="mt-2 rounded-xl bg-[#F7F4EF] px-3.5 py-2.5">
                  <p className="text-xl font-bold tracking-wide text-[#1F4D3A]">{item.vi}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded bg-white px-2 py-0.5 font-mono text-[#4A5550] ring-1 ring-[#E2D9CC]">
                      KK {item.kk}
                    </span>
                    <span className="rounded bg-[#E7F2EB] px-2 py-0.5 font-semibold text-[#1F4D3A]">
                      諧音：{item.homophone}
                    </span>
                  </div>
                  {item.toneTip ? <p className="mt-1.5 text-xs text-[#6B645C]">💡 {item.toneTip}</p> : null}
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => speakVietnamese(item)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold transition active:scale-95 ${
                      isSpeaking
                        ? 'bg-[#2C6E53] text-white'
                        : 'bg-[#1F4D3A] text-white hover:bg-[#173B2C]'
                    }`}
                  >
                    <Volume2 size={15} />
                    {isSpeaking ? '發音中...' : '直接聽發音'}
                  </button>

                  <a
                    href={googleTranslateUrl(item.vi)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D8CFC2] bg-white py-2.5 text-xs font-semibold text-[#1E2933] transition hover:bg-[#F7F4EF] active:scale-95"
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

      {toast ? (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#1E2933] px-4 py-2 text-xs text-white shadow-lg">
          {toast}
        </div>
      ) : null}
    </div>
  )
}
