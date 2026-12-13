export const MOODS = [
  { id: 1, emoji: '😢', label: 'Juda yomon', color: '#f87171' },
  { id: 2, emoji: '😔', label: 'Yomon', color: '#fb923c' },
  { id: 3, emoji: '😐', label: 'Oddiy', color: '#fbbf24' },
  { id: 4, emoji: '🙂', label: 'Yaxshi', color: '#34d399' },
  { id: 5, emoji: '😄', label: 'Ajoyib', color: '#22d3ee' },
]

export const BREATHING_EXERCISES = [
  {
    id: 1,
    title: '4-7-8 Nafas',
    desc: 'Tinchlantirish uchun klassik usul',
    duration: 60,
    steps: [
      { text: 'Burun orqali 4 soniya nafas oling', seconds: 4 },
      { text: '7 soniya ushlab turing', seconds: 7 },
      { text: "Og'iz orqali 8 soniya chiqaring", seconds: 8 },
    ],
  },
  {
    id: 2,
    title: 'Quti nafas',
    desc: 'Diqqatni jamlash uchun',
    duration: 60,
    steps: [
      { text: '4 soniya nafas oling', seconds: 4 },
      { text: '4 soniya ushlab turing', seconds: 4 },
      { text: '4 soniya chiqaring', seconds: 4 },
      { text: '4 soniya kutib turing', seconds: 4 },
    ],
  },
  {
    id: 3,
    title: 'Oddiy tinchlanish',
    desc: 'Tez stressdan chiqish',
    duration: 45,
    steps: [
      { text: 'Chuqur nafas oling...', seconds: 5 },
      { text: 'Sekin chiqaring...', seconds: 5 },
      { text: 'Yana bir bor...', seconds: 5 },
      { text: "Tanangizni bo'shating", seconds: 5 },
    ],
  },
]

export const AI_RESPONSES = {
  greeting: [
    'Salom! Men sizning virtual yordamchingizman. Bugun qanday his qilyapsiz?',
  ],
  sad: [
    "Bu hislarni boshdan kechirayotganingizni tushunaman. Ba'zida og'ir kunlar bo'ladi. Nima sizni bezovta qilayotganini yozsangiz, birga ko'rib chiqamiz.",
    "Qayg'u his qilish normal. O'zingizni ayblamang — bu hislar vaqtinchalik.",
  ],
  anxious: [
    "Tashvish his qilayotganingizni bilaman. Hozir birga 4-7-8 nafas mashqini qilib ko'ring.",
    'Tashvish — bu tanangizning himoya reaksiyasi. Hozir xavfsizdasiz, sekin nafas oling.',
  ],
  happy: [
    'Ajoyib! Bu ijobiy energiyani saqlab qoling. Bugun nima sizni xursand qildi?',
  ],
  default: [
    'Sizni tinglayapman. Davom eting, men bu yerdaman.',
    "Rahmat, o'rtoqlashganingiz uchun. Yana nima qo'shmoqchisiz?",
    "Men sizni qo'llab-quvvatlash uchun shu yerdaman.",
  ],
}

export const PSYCHOLOGISTS = [
  {
    id: 1,
    name: 'Dilnoza Karimova',
    specialty: 'Yoshlar psixologiyasi',
    experience: '8 yil',
    online: true,
    slots: ['Bugun 19:00', 'Ertaga 11:00', 'Ertaga 16:30'],
  },
  {
    id: 2,
    name: 'Javlon Rahimov',
    specialty: 'Stress va tashvish',
    experience: '12 yil',
    online: true,
    slots: ['Bugun 20:00', 'Ertaga 14:00', 'Indinga 10:00'],
  },
  {
    id: 3,
    name: 'Malika Yusupova',
    specialty: 'Oilaviy maslahat',
    experience: '6 yil',
    online: false,
    slots: ['Ertaga 15:00', 'Indinga 12:00'],
  },
  {
    id: 4,
    name: 'Azizbek Toshmatov',
    specialty: 'Depressiya va motivatsiya',
    experience: '10 yil',
    online: true,
    slots: ['Bugun 21:00', 'Ertaga 18:00'],
  },
]
