export type CategoryId = 'all' | 'coffee' | 'cold' | 'other' | 'food' | 'beans' | 'favorites'

export interface MenuItem {
  id: string
  name: string
  shortName: string
  description: string
  categories: Exclude<CategoryId, 'all' | 'favorites'>[]
  price: number
  image: string
  cutout?: boolean
  badge?: string
  notes: string[]
  roast?: number
  volume: string
  calories?: number
  popular?: boolean
  containsCoffee?: boolean
  cardTone?: 'lime' | 'forest' | 'cream' | 'rust'
  imageClass?: string
}

export interface LocationItem {
  id: string
  name: string
  address: string
  metro: string
  phone: string
  hoursLabel: string
  openMinutes: number
  closeMinutes: number
  lat: number
  lng: number
  features: string[]
  mapX: number
  mapY: number
}

const image = (name: string) => `${import.meta.env.BASE_URL}images/${name}`

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'war1k-ice',
    name: 'Айс Латте WAR1K',
    shortName: 'Айс WAR1K',
    description: 'Двойной эспрессо на Бразилии, холодное молоко и плотная сливочная пенка с щепоткой карамели.',
    categories: ['coffee', 'cold'],
    price: 390,
    image: image('hero-cup.webp'),
    cutout: true,
    badge: 'Фирменный',
    notes: ['молочный шоколад', 'карамель', 'орех'],
    roast: 3,
    volume: '350 мл',
    calories: 185,
    popular: true,
    containsCoffee: true,
    cardTone: 'lime',
  },
  {
    id: 'cappuccino',
    name: 'Капучино',
    shortName: 'Капучино',
    description: 'Классика без скуки: сладкий эспрессо, плотное молоко и идеально тонкая микропенка.',
    categories: ['coffee'],
    price: 320,
    image: image('signature-latte.webp'),
    badge: 'Выбор гостей',
    notes: ['орех', 'молочный шоколад', 'сливки'],
    roast: 4,
    volume: '250 / 350 мл',
    calories: 120,
    popular: true,
    containsCoffee: true,
  },
  {
    id: 'flat-white',
    name: 'Флэт Уайт',
    shortName: 'Флэт Уайт',
    description: 'Двойной ристретто и минимум молока — максимум кофейного вкуса и плотного тела.',
    categories: ['coffee'],
    price: 350,
    image: image('signature-latte.webp'),
    imageClass: 'scale-[1.2] origin-[58%_45%] sepia-[0.22] contrast-[1.06]',
    notes: ['тёмный шоколад', 'фундук', 'сливочная нуга'],
    roast: 4,
    volume: '200 мл',
    calories: 115,
    popular: true,
    containsCoffee: true,
  },
  {
    id: 'esp-tonic',
    name: 'Эспрессо-тоник Юдзу',
    shortName: 'Эспрессо-тоник',
    description: 'Освежающий тоник, цитрусовый юдзу и эспрессо, который медленно смешивается со льдом.',
    categories: ['coffee', 'cold'],
    price: 420,
    image: image('espresso-tonic.webp'),
    badge: 'Хит сезона',
    notes: ['юдзу', 'грейпфрут', 'можжевельник'],
    roast: 2,
    volume: '400 мл',
    calories: 95,
    popular: true,
    containsCoffee: true,
  },
  {
    id: 'cold-brew',
    name: 'Колд Брю Грейпфрут',
    shortName: 'Колд Брю',
    description: '18 часов холодного экстракта и сок грейпфрута. Чистый, ягодный, без горечи.',
    categories: ['coffee', 'cold'],
    price: 380,
    image: image('cold-brew.webp'),
    notes: ['грейпфрут', 'красное яблоко', 'какао'],
    roast: 2,
    volume: '350 мл',
    calories: 40,
    containsCoffee: true,
  },
  {
    id: 'pistachio-raf',
    name: 'Фисташковый раф',
    shortName: 'Фисташковый раф',
    description: 'Горячий эспрессо со сливками, натуральной фисташковой пастой и щепоткой соли.',
    categories: ['coffee'],
    price: 450,
    image: image('pistachio-raf.webp'),
    badge: 'Новинка',
    notes: ['фисташка', 'ваниль', 'солёная карамель'],
    roast: 3,
    volume: '350 мл',
    calories: 310,
    popular: true,
    containsCoffee: true,
  },
  {
    id: 'cherry-spritz',
    name: 'Вишнёвый эспрессо',
    shortName: 'Вишнёвый эспрессо',
    description: 'Яркий ягодный сироп собственного варения, содовая и двойной шот эспрессо.',
    categories: ['cold', 'coffee'],
    price: 430,
    image: image('cherry-espresso.webp'),
    badge: 'New',
    notes: ['вишня', 'тёмный шоколад', 'пряные травы'],
    roast: 3,
    volume: '350 мл',
    calories: 130,
    containsCoffee: true,
  },
  {
    id: 'matcha-yuzu',
    name: 'Матча-юдзу латте',
    shortName: 'Матча-юдзу',
    description: 'Церемониальная матча Удзи, цитрусовый юдзу и холодное молоко на выбор.',
    categories: ['other', 'cold'],
    price: 440,
    image: image('matcha-tonic.webp'),
    badge: 'Без кофеина',
    notes: ['зелёный чай', 'цитрус', 'сливки'],
    volume: '350 мл',
    calories: 165,
    popular: true,
  },
  {
    id: 'croissant',
    name: 'Миндальный круассан',
    shortName: 'Круассан',
    description: '72 часа холодной ферментации теста, французское масло и домашний франжипан.',
    categories: ['food'],
    price: 340,
    image: image('croissant.webp'),
    badge: 'Печём сами',
    notes: ['тостовый миндаль', 'сливочное масло', 'ваниль'],
    volume: '115 г',
    calories: 410,
    popular: true,
  },
  {
    id: 'basque',
    name: 'Чизкейк Сан-Себастьян',
    shortName: 'Баскский чизкейк',
    description: 'Кремовая середина и карамелизированная корочка. Готовим маленькими партиями.',
    categories: ['food'],
    price: 390,
    image: image('basque-cake.webp'),
    notes: ['сливочный сыр', 'ваниль', 'жжёный сахар'],
    volume: '140 г',
    calories: 365,
  },
  {
    id: 'beans-brazil',
    name: 'Зерно «Бразилия Серрадо»',
    shortName: 'Бразилия Серрадо',
    description: 'Плотный кофе для эспрессо и молочных напитков. Обжариваем каждую неделю.',
    categories: ['beans'],
    price: 950,
    image: image('bag-beans.webp'),
    cutout: true,
    badge: 'Свежая обжарка',
    notes: ['молочный шоколад', 'фундук', 'плотный карамельный финиш'],
    roast: 4,
    volume: '250 г',
    cardTone: 'forest',
  },
  {
    id: 'beans-ethiopia',
    name: 'Зерно «Эфиопия Иргачефф»',
    shortName: 'Эфиопия Иргачефф',
    description: 'Яркая арабика мытым способом для фильтра и воронки: чайное тело, жасмин и персик.',
    categories: ['beans'],
    price: 1150,
    image: image('bag-beans.webp'),
    cutout: true,
    badge: '86+ SCA',
    notes: ['белый персик', 'жасмин', 'бергамот'],
    roast: 2,
    volume: '250 г',
    cardTone: 'lime',
  },
]

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'Всё меню' },
  { id: 'coffee', label: 'Кофе' },
  { id: 'cold', label: 'Холодное' },
  { id: 'other', label: 'Не кофе' },
  { id: 'food', label: 'Еда и выпечка' },
  { id: 'beans', label: 'Зерно домой' },
  { id: 'favorites', label: 'Избранное' },
]

export const LOCATIONS: LocationItem[] = [
  {
    id: 'tverskaya',
    name: 'WAR1K на Тверской',
    address: 'ул. Тверская, 12, стр. 1',
    metro: 'Охотный Ряд · Тверская',
    phone: '+7 (495) 100-19-01',
    hoursLabel: '08:00 — 23:00',
    openMinutes: 480,
    closeMinutes: 1380,
    lat: 55.7617,
    lng: 37.6068,
    features: ['Терраса во дворе', 'Завтраки весь день', 'Wi-Fi и рабочие места'],
    mapX: 65,
    mapY: 31,
  },
  {
    id: 'patriarshie',
    name: 'WAR1K на Патриарших',
    address: 'Спиридоньевский пер., 9, стр. 2',
    metro: 'Пушкинская · Маяковская',
    phone: '+7 (495) 100-19-02',
    hoursLabel: '08:30 — 23:00',
    openMinutes: 510,
    closeMinutes: 1380,
    lat: 55.7705,
    lng: 37.5927,
    features: ['Кофейный бар и обжарочная', 'Столы для компаний', 'Курсы бариста по выходным'],
    mapX: 39,
    mapY: 26,
  },
]

export const ORIGINS = [
  {
    id: 'brazil',
    country: 'Бразилия',
    region: 'Серрадо · Fazenda Santa Luzia',
    altitude: '1 150 м',
    process: 'Натуральная обработка',
    roast: 'Средняя под эспрессо',
    profile: [86, 92, 72, 44],
    notes: ['молочный шоколад', 'фундук', 'сливочная карамель'],
    text: 'Наш базовый кофе для молочных напитков. Плотный, сладкий и понятный с первого глотка — на нём строится наш капучино.',
    image: image('roastery.webp'),
    itemId: 'beans-brazil',
  },
  {
    id: 'ethiopia',
    country: 'Эфиопия',
    region: 'Иргачефф · Кооператив Koke',
    altitude: '2 100 м',
    process: 'Мытая обработка',
    roast: 'Светлая под фильтр',
    profile: [48, 74, 58, 96],
    notes: ['белый персик', 'жасмин', 'бергамот'],
    text: 'Высокогорная арабика с цветочным ароматом и звенящей цитрусовой кислотностью. Раскрывается в фильтре и воронке.',
    image: image('cold-brew.webp'),
    itemId: 'beans-ethiopia',
  },
  {
    id: 'colombia',
    country: 'Колумбия',
    region: 'Уила · Группа малых фермеров',
    altitude: '1 780 м',
    process: 'Анаэробная ферментация',
    roast: 'Средне-лёгкая',
    profile: [66, 84, 88, 82],
    notes: ['спелая вишня', 'красный апельсин', 'тростниковый сахар'],
    text: 'Экспериментальный микролот для сезонных напитков. На его основе мы делаем вишнёвый эспрессо и фильтр дня.',
    image: image('cherry-espresso.webp'),
    itemId: 'beans-ethiopia',
  },
]

export const formatPrice = (value: number) => `${Math.round(value).toLocaleString('ru-RU')} ₽`

export function getOpenStatus(location: LocationItem) {
  try {
    const parts = new Intl.DateTimeFormat('ru-RU', {
      timeZone: 'Europe/Moscow',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date())
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12)
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
    const now = hour * 60 + minute
    if (now >= location.openMinutes && now < location.closeMinutes) {
      return { isOpen: true, label: `Открыто сейчас · до 23:00` }
    }
    return { isOpen: false, label: `Сейчас закрыто · откроемся в ${location.hoursLabel.split(' — ')[0]}` }
  } catch {
    return { isOpen: true, label: `Ежедневно ${location.hoursLabel}` }
  }
}

export const todayISO = () => {
  const now = new Date()
  const tzOffset = now.getTimezoneOffset() * 60000
  return new Date(now.getTime() - tzOffset).toISOString().split('T')[0]
}
