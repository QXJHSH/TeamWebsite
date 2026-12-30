export type GlobalConnectCategory =
  | 'going-global'
  | 'welcoming'
  | 'online'
  | 'taiwan';

export interface GlobalConnectLink {
  id: string;
  zh: string;
  en: string;
}

export interface GlobalConnectEntry {
  id: string;
  date: string;
  category: GlobalConnectCategory;
  titleZh: string;
  titleEn: string;
  photo: string | null;
  album: string[];
  featured?: boolean;
  linkTo?: GlobalConnectLink;
}

export const GLOBAL_CONNECT_HERO_PHOTO = '01_Impact/05_交流參訪/照片/hero.jpg';

export const GLOBAL_CONNECT_INTRO = {
  zh: '從錦和高中出發，我們進行海外交流、接待外賓、線上交流與國內交流，累積 31 場與各校及機器人隊伍的互動。',
  en: 'From Jinhe High School, we visit teams abroad, host international visitors, connect through video calls, and exchange with schools across Taiwan—31 exchanges in total.',
};

export const GLOBAL_CONNECT_FILTERS: Array<{
  id: 'all' | GlobalConnectCategory;
  zh: string;
  en: string;
}> = [
  { id: 'all', zh: '全部', en: 'All' },
  { id: 'going-global', zh: '海外交流', en: 'Overseas Exchanges' },
  { id: 'welcoming', zh: '接待外賓', en: 'Hosting International Visitors' },
  { id: 'online', zh: '線上交流', en: 'Online Exchanges' },
  { id: 'taiwan', zh: '國內交流', en: 'Domestic Exchanges' },
];

export const GLOBAL_CONNECT_GROUPS: Array<{
  id: GlobalConnectCategory;
  eyebrow: string;
  zh: string;
  en: string;
  subtitleZh: string;
  subtitleEn: string;
}> = [
  {
    id: 'going-global',
    eyebrow: 'OVERSEAS EXCHANGES',
    zh: '海外交流',
    en: 'Overseas Exchanges',
    subtitleZh: '到海外拜訪 FRC 隊伍、學校與企業，交流機器人設計與團隊經營。',
    subtitleEn: 'Visiting FRC teams, schools and companies abroad to exchange ideas on robot design and team building.',
  },
  {
    id: 'welcoming',
    eyebrow: 'HOSTING INTERNATIONAL VISITORS',
    zh: '接待外賓',
    en: 'Hosting International Visitors',
    subtitleZh: '邀請海外師生到錦和高中參訪，一起交流與實作。',
    subtitleEn: 'Hosting students and teachers from abroad at Jinhe High School for exchange and hands-on activities.',
  },
  {
    id: 'online',
    eyebrow: 'ONLINE EXCHANGES',
    zh: '線上交流',
    en: 'Online Exchanges',
    subtitleZh: '透過視訊和海外隊伍分享經驗。',
    subtitleEn: 'Sharing experience with teams overseas through video calls.',
  },
  {
    id: 'taiwan',
    eyebrow: 'DOMESTIC EXCHANGES',
    zh: '國內交流',
    en: 'Domestic Exchanges',
    subtitleZh: '和台灣各地的學校、隊伍與企業互相學習。',
    subtitleEn: 'Learning together with schools, teams and companies across Taiwan.',
  },
];

export const GLOBAL_CONNECT_FEATURED: GlobalConnectEntry = {
  "id": "20261103_naniwa",
  "date": "2026/11/03",
  "category": "welcoming",
  "titleZh": "日本浪速高校｜姐妹校簽約與到校參訪",
  "titleEn": "Sister-school signing and campus visit with Naniwa High School, Japan.",
  "photo": "01_Impact/05_交流參訪/照片/20261103_naniwa/01.jpg",
  "album": [
    "01_Impact/05_交流參訪/照片/20261103_naniwa/01.jpg",
    "01_Impact/05_交流參訪/照片/20261103_naniwa/02.jpg",
    "01_Impact/05_交流參訪/照片/20261103_naniwa/03.jpg",
    "01_Impact/05_交流參訪/照片/20261103_naniwa/04.jpg",
    "01_Impact/05_交流參訪/照片/20261103_naniwa/05.jpg",
    "01_Impact/05_交流參訪/照片/20261103_naniwa/06.jpg",
    "01_Impact/05_交流參訪/照片/20261103_naniwa/07.jpg",
    "01_Impact/05_交流參訪/照片/20261103_naniwa/08.jpg"
  ],
  "featured": true
};

export const GLOBAL_CONNECT_ENTRIES: GlobalConnectEntry[] = [
  {
    "id": "20260609_westlake",
    "date": "2026/06/09",
    "category": "going-global",
    "titleZh": "美國｜西湖高中參訪",
    "titleEn": "Visit to Westlake High School.",
    "photo": "01_Impact/05_交流參訪/照片/20260609_westlake/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260609_westlake/01.jpg",
      "01_Impact/05_交流參訪/照片/20260609_westlake/03.jpg",
      "01_Impact/05_交流參訪/照片/20260609_westlake/04.jpg",
      "01_Impact/05_交流參訪/照片/20260609_westlake/05.jpg"
    ]
  },
  {
    "id": "20260504_nasa118",
    "date": "2026/05/04",
    "category": "going-global",
    "titleZh": "美國｜NASA 與 FRC 118 參訪",
    "titleEn": "Visit to NASA and FRC 118.",
    "photo": "01_Impact/05_交流參訪/照片/20260504_nasa118/03.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260504_nasa118/03.jpg",
      "01_Impact/05_交流參訪/照片/20260504_nasa118/01.jpg",
      "01_Impact/05_交流參訪/照片/20260504_nasa118/05.jpg",
      "01_Impact/05_交流參訪/照片/20260504_nasa118/07.jpg"
    ]
  },
  {
    "id": "20260429_frc127",
    "date": "2026/04/29",
    "category": "going-global",
    "titleZh": "美國｜FRC 127 場地借用與測試",
    "titleEn": "Field access and robot testing with FRC 127.",
    "photo": "01_Impact/05_交流參訪/照片/20260429_frc127/03.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260429_frc127/03.jpg",
      "01_Impact/05_交流參訪/照片/20260429_frc127/01.jpg",
      "01_Impact/05_交流參訪/照片/20260429_frc127/02.jpg",
      "01_Impact/05_交流參訪/照片/20260429_frc127/05.jpg",
      "01_Impact/05_交流參訪/照片/20260429_frc127/06.jpg",
      "01_Impact/05_交流參訪/照片/20260429_frc127/07.jpg"
    ]
  },
  {
    "id": "20260306_frc2996",
    "date": "2026/03/06",
    "category": "going-global",
    "titleZh": "美國｜FRC 2996 Coronado High School 交流參訪",
    "titleEn": "Exchange visit with FRC 2996, Coronado High School.",
    "photo": "01_Impact/05_交流參訪/照片/20260306_frc2996/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260306_frc2996/01.jpg",
      "01_Impact/05_交流參訪/照片/20260306_frc2996/03.jpg",
      "01_Impact/05_交流參訪/照片/20260306_frc2996/04.jpg",
      "01_Impact/05_交流參訪/照片/20260306_frc2996/05.jpg",
      "01_Impact/05_交流參訪/照片/20260306_frc2996/06.jpg",
      "01_Impact/05_交流參訪/照片/20260306_frc2996/07.jpg",
      "01_Impact/05_交流參訪/照片/20260306_frc2996/08.jpg"
    ]
  },
  {
    "id": "20260305_frc1339",
    "date": "2026/03/05",
    "category": "going-global",
    "titleZh": "美國丹佛｜FRC 1339 Denver East High School 交流參訪",
    "titleEn": "Exchange visit with FRC 1339, Denver East High School.",
    "linkTo": {
      "id": "20260207_frc1339_online",
      "zh": "先前：線上交流 →",
      "en": "Earlier: Online exchange →"
    },
    "photo": "01_Impact/05_交流參訪/照片/20260305_frc1339/03.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260305_frc1339/03.jpg",
      "01_Impact/05_交流參訪/照片/20260305_frc1339/01.jpg",
      "01_Impact/05_交流參訪/照片/20260305_frc1339/02.jpg",
      "01_Impact/05_交流參訪/照片/20260305_frc1339/04.jpg",
      "01_Impact/05_交流參訪/照片/20260305_frc1339/06.jpg",
      "01_Impact/05_交流參訪/照片/20260305_frc1339/08.jpg"
    ]
  },
  {
    "id": "20250320_us_tour",
    "date": "2025/03/20",
    "category": "going-global",
    "titleZh": "美國｜FRC 賽後見學旅行",
    "titleEn": "Post-competition study tour in the U.S.",
    "photo": "01_Impact/05_交流參訪/照片/20250320_us_tour/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20250320_us_tour/01.jpg",
      "01_Impact/05_交流參訪/照片/20250320_us_tour/02.jpg",
      "01_Impact/05_交流參訪/照片/20250320_us_tour/03.jpg",
      "01_Impact/05_交流參訪/照片/20250320_us_tour/04.jpg",
      "01_Impact/05_交流參訪/照片/20250320_us_tour/05.jpg",
      "01_Impact/05_交流參訪/照片/20250320_us_tour/06.jpg",
      "01_Impact/05_交流參訪/照片/20250320_us_tour/07.jpg",
      "01_Impact/05_交流參訪/照片/20250320_us_tour/08.jpg"
    ]
  },
  {
    "id": "20260906_tas",
    "date": "2026/09/06",
    "category": "taiwan",
    "titleZh": "參加台北美國學校交流研討會",
    "titleEn": "Joined an exchange seminar at Taipei American School.",
    "photo": "01_Impact/05_交流參訪/照片/20260906_tas/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260906_tas/01.jpg",
      "01_Impact/05_交流參訪/照片/20260906_tas/02.jpg",
      "01_Impact/05_交流參訪/照片/20260906_tas/03.jpg",
      "01_Impact/05_交流參訪/照片/20260906_tas/05.jpg",
      "01_Impact/05_交流參訪/照片/20260906_tas/06.jpg",
      "01_Impact/05_交流參訪/照片/20260906_tas/07.jpg"
    ]
  },
  {
    "id": "20261029_matrix_teaching",
    "date": "2026/10/29",
    "category": "welcoming",
    "titleZh": "向來訪的海外學校分享 MATRIX 機器人教學經驗",
    "titleEn": "Shared our MATRIX robotics teaching experience with visiting schools from abroad.",
    "photo": "01_Impact/05_交流參訪/照片/20261029_matrix_teaching/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20261029_matrix_teaching/01.jpg",
      "01_Impact/05_交流參訪/照片/20261029_matrix_teaching/02.jpg",
      "01_Impact/05_交流參訪/照片/20261029_matrix_teaching/03.jpg",
      "01_Impact/05_交流參訪/照片/20261029_matrix_teaching/04.jpg",
      "01_Impact/05_交流參訪/照片/20261029_matrix_teaching/05.jpg"
    ]
  },
  {
    "id": "20260822_vietnam",
    "date": "2026/08/22",
    "category": "welcoming",
    "titleZh": "越南台灣學校來校參訪交流",
    "titleEn": "Visit from the Taiwanese School in Vietnam.",
    "photo": "01_Impact/05_交流參訪/照片/20260822_vietnam/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260822_vietnam/01.jpg",
      "01_Impact/05_交流參訪/照片/20260822_vietnam/02.jpg",
      "01_Impact/05_交流參訪/照片/20260822_vietnam/03.jpg",
      "01_Impact/05_交流參訪/照片/20260822_vietnam/05.jpg",
      "01_Impact/05_交流參訪/照片/20260822_vietnam/06.jpg",
      "01_Impact/05_交流參訪/照片/20260822_vietnam/07.jpg",
      "01_Impact/05_交流參訪/照片/20260822_vietnam/08.jpg"
    ]
  },
  {
    "id": "20260528_us_visit",
    "date": "2026/05/28–29",
    "category": "welcoming",
    "titleZh": "美國機器人隊伍來校練習與交流",
    "titleEn": "U.S. robotics team practiced and exchanged ideas on our campus.",
    "photo": "01_Impact/05_交流參訪/照片/20260528_us_visit/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260528_us_visit/01.jpg",
      "01_Impact/05_交流參訪/照片/20260528_us_visit/02.jpg",
      "01_Impact/05_交流參訪/照片/20260528_us_visit/03.jpg",
      "01_Impact/05_交流參訪/照片/20260528_us_visit/04.jpg",
      "01_Impact/05_交流參訪/照片/20260528_us_visit/05.jpg",
      "01_Impact/05_交流參訪/照片/20260528_us_visit/06.jpg",
      "01_Impact/05_交流參訪/照片/20260528_us_visit/07.jpg",
      "01_Impact/05_交流參訪/照片/20260528_us_visit/08.jpg"
    ]
  },
  {
    "id": "20251218_okinawa",
    "date": "2025/12/18",
    "category": "welcoming",
    "titleZh": "沖繩向陽高校師生來校參訪交流",
    "titleEn": "Students and teachers from Koyo High School, Okinawa visited Jinhe High School for an exchange.",
    "photo": "01_Impact/05_交流參訪/照片/20251218_okinawa/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20251218_okinawa/01.jpg",
      "01_Impact/05_交流參訪/照片/20251218_okinawa/02.jpg",
      "01_Impact/05_交流參訪/照片/20251218_okinawa/03.jpg",
      "01_Impact/05_交流參訪/照片/20251218_okinawa/04.jpg",
      "01_Impact/05_交流參訪/照片/20251218_okinawa/05.jpg",
      "01_Impact/05_交流參訪/照片/20251218_okinawa/06.jpg",
      "01_Impact/05_交流參訪/照片/20251218_okinawa/07.jpg"
    ]
  },
  {
    "id": "20251126_ph_workshop",
    "date": "2025/11/26",
    "category": "welcoming",
    "titleZh": "菲律賓隊伍交流工作坊",
    "titleEn": "Exchange workshop with a team from the Philippines.",
    "photo": "01_Impact/05_交流參訪/照片/20251126_ph_workshop/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20251126_ph_workshop/01.jpg",
      "01_Impact/05_交流參訪/照片/20251126_ph_workshop/02.jpg",
      "01_Impact/05_交流參訪/照片/20251126_ph_workshop/03.jpg",
      "01_Impact/05_交流參訪/照片/20251126_ph_workshop/04.jpg",
      "01_Impact/05_交流參訪/照片/20251126_ph_workshop/05.jpg",
      "01_Impact/05_交流參訪/照片/20251126_ph_workshop/06.jpg",
      "01_Impact/05_交流參訪/照片/20251126_ph_workshop/07.jpg"
    ]
  },
  {
    "id": "20251114_th_ph",
    "date": "2025/11/14",
    "category": "welcoming",
    "titleZh": "泰國與菲律賓團隊參訪",
    "titleEn": "Visit from teams from Thailand and the Philippines.",
    "photo": "01_Impact/05_交流參訪/照片/20251114_th_ph/08.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20251114_th_ph/08.jpg",
      "01_Impact/05_交流參訪/照片/20251114_th_ph/02.jpg",
      "01_Impact/05_交流參訪/照片/20251114_th_ph/04.jpg",
      "01_Impact/05_交流參訪/照片/20251114_th_ph/05.jpg",
      "01_Impact/05_交流參訪/照片/20251114_th_ph/06.jpg",
      "01_Impact/05_交流參訪/照片/20251114_th_ph/07.jpg"
    ]
  },
  {
    "id": "20250612_ph_school",
    "date": "2025/06/12",
    "category": "welcoming",
    "titleZh": "菲律賓學校來訪",
    "titleEn": "Visit from a school in the Philippines.",
    "photo": "01_Impact/05_交流參訪/照片/20250612_ph_school/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20250612_ph_school/01.jpg",
      "01_Impact/05_交流參訪/照片/20250612_ph_school/02.jpg",
      "01_Impact/05_交流參訪/照片/20250612_ph_school/03.jpg",
      "01_Impact/05_交流參訪/照片/20250612_ph_school/04.jpg",
      "01_Impact/05_交流參訪/照片/20250612_ph_school/05.jpg",
      "01_Impact/05_交流參訪/照片/20250612_ph_school/06.jpg",
      "01_Impact/05_交流參訪/照片/20250612_ph_school/07.jpg",
      "01_Impact/05_交流參訪/照片/20250612_ph_school/08.jpg"
    ]
  },
  {
    "id": "20260228_frc2486",
    "date": "2026/02/28",
    "category": "online",
    "titleZh": "與 FRC 2486 線上交流",
    "titleEn": "Online exchange with FRC 2486.",
    "photo": "01_Impact/05_交流參訪/照片/20260228_frc2486/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260228_frc2486/01.jpg",
      "01_Impact/05_交流參訪/照片/20260228_frc2486/02.jpg",
      "01_Impact/05_交流參訪/照片/20260228_frc2486/03.jpg",
      "01_Impact/05_交流參訪/照片/20260228_frc2486/04.jpg",
      "01_Impact/05_交流參訪/照片/20260228_frc2486/05.jpg",
      "01_Impact/05_交流參訪/照片/20260228_frc2486/06.jpg",
      "01_Impact/05_交流參訪/照片/20260228_frc2486/07.jpg"
    ]
  },
  {
    "id": "20260208_frc4550",
    "date": "2026/02/08",
    "category": "online",
    "titleZh": "與 FRC 4550 線上交流",
    "titleEn": "Online exchange with FRC 4550.",
    "photo": "01_Impact/05_交流參訪/照片/20260208_frc4550/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260208_frc4550/01.jpg",
      "01_Impact/05_交流參訪/照片/20260208_frc4550/02.jpg",
      "01_Impact/05_交流參訪/照片/20260208_frc4550/04.jpg",
      "01_Impact/05_交流參訪/照片/20260208_frc4550/05.jpg",
      "01_Impact/05_交流參訪/照片/20260208_frc4550/06.jpg"
    ]
  },
  {
    "id": "20260207_frc1339_online",
    "date": "2026/02/07",
    "category": "online",
    "titleZh": "與 FRC 1339 線上交流",
    "titleEn": "Online exchange with FRC 1339.",
    "linkTo": {
      "id": "20260305_frc1339",
      "zh": "後續：實地來訪 →",
      "en": "Follow-up: In-person visit →"
    },
    "photo": "01_Impact/05_交流參訪/照片/20260207_frc1339_online/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260207_frc1339_online/01.jpg",
      "01_Impact/05_交流參訪/照片/20260207_frc1339_online/02.jpg",
      "01_Impact/05_交流參訪/照片/20260207_frc1339_online/03.jpg",
      "01_Impact/05_交流參訪/照片/20260207_frc1339_online/04.jpg",
      "01_Impact/05_交流參訪/照片/20260207_frc1339_online/05.jpg",
      "01_Impact/05_交流參訪/照片/20260207_frc1339_online/06.jpg"
    ]
  },
  {
    "id": "20260206_frc11479",
    "date": "2026/02/06",
    "category": "online",
    "titleZh": "與 FRC 11479 線上交流",
    "titleEn": "Online exchange with FRC 11479.",
    "photo": "01_Impact/05_交流參訪/照片/20260206_frc11479/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260206_frc11479/01.jpg",
      "01_Impact/05_交流參訪/照片/20260206_frc11479/02.jpg",
      "01_Impact/05_交流參訪/照片/20260206_frc11479/03.jpg",
      "01_Impact/05_交流參訪/照片/20260206_frc11479/04.jpg",
      "01_Impact/05_交流參訪/照片/20260206_frc11479/05.jpg"
    ]
  },
  {
    "id": "20250213_frc9085",
    "date": "2025/02/13",
    "category": "online",
    "titleZh": "與 FRC 9085 線上交流",
    "titleEn": "Online exchange with FRC 9085.",
    "photo": "01_Impact/05_交流參訪/照片/20250213_frc9085/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20250213_frc9085/01.jpg",
      "01_Impact/05_交流參訪/照片/20250213_frc9085/02.jpg",
      "01_Impact/05_交流參訪/照片/20250213_frc9085/03.jpg",
      "01_Impact/05_交流參訪/照片/20250213_frc9085/04.jpg",
      "01_Impact/05_交流參訪/照片/20250213_frc9085/05.jpg",
      "01_Impact/05_交流參訪/照片/20250213_frc9085/06.jpg"
    ]
  },
  {
    "id": "20261208_taan",
    "date": "2026/12/08",
    "category": "taiwan",
    "titleZh": "大安高工交流",
    "titleEn": "Exchange with Ta-An Vocational High School.",
    "photo": "01_Impact/05_交流參訪/照片/20261208_taan/02.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20261208_taan/02.jpg",
      "01_Impact/05_交流參訪/照片/20261208_taan/01.jpg",
      "01_Impact/05_交流參訪/照片/20261208_taan/03.jpg",
      "01_Impact/05_交流參訪/照片/20261208_taan/04.jpg",
      "01_Impact/05_交流參訪/照片/20261208_taan/05.jpg",
      "01_Impact/05_交流參訪/照片/20261208_taan/06.jpg",
      "01_Impact/05_交流參訪/照片/20261208_taan/07.jpg",
      "01_Impact/05_交流參訪/照片/20261208_taan/08.jpg"
    ]
  },
  {
    "id": "20261207_xinzhuang",
    "date": "2026/12/07",
    "category": "taiwan",
    "titleZh": "新莊高中 FRC 11177 交流",
    "titleEn": "Exchange with FRC 11177, Xinzhuang High School.",
    "photo": "01_Impact/05_交流參訪/照片/20261207_xinzhuang/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20261207_xinzhuang/01.jpg"
    ]
  },
  {
    "id": "20261018_tfg",
    "date": "2026/10/18",
    "category": "taiwan",
    "titleZh": "北一女交流",
    "titleEn": "Exchange with Taipei First Girls' High School.",
    "photo": "01_Impact/05_交流參訪/照片/20261018_tfg/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20261018_tfg/01.jpg",
      "01_Impact/05_交流參訪/照片/20261018_tfg/02.jpg",
      "01_Impact/05_交流參訪/照片/20261018_tfg/03.jpg",
      "01_Impact/05_交流參訪/照片/20261018_tfg/04.jpg",
      "01_Impact/05_交流參訪/照片/20261018_tfg/05.jpg",
      "01_Impact/05_交流參訪/照片/20261018_tfg/06.jpg",
      "01_Impact/05_交流參訪/照片/20261018_tfg/07.jpg",
      "01_Impact/05_交流參訪/照片/20261018_tfg/08.jpg"
    ]
  },
  {
    "id": "20260724_hsnu",
    "date": "2026/07/24",
    "category": "taiwan",
    "titleZh": "師大附中機研社參訪",
    "titleEn": "Visit from the HSNU robotics club.",
    "photo": "01_Impact/05_交流參訪/照片/20260724_hsnu/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260724_hsnu/01.jpg",
      "01_Impact/05_交流參訪/照片/20260724_hsnu/02.jpg",
      "01_Impact/05_交流參訪/照片/20260724_hsnu/03.jpg",
      "01_Impact/05_交流參訪/照片/20260724_hsnu/04.jpg",
      "01_Impact/05_交流參訪/照片/20260724_hsnu/05.jpg",
      "01_Impact/05_交流參訪/照片/20260724_hsnu/06.jpg",
      "01_Impact/05_交流參訪/照片/20260724_hsnu/07.jpg",
      "01_Impact/05_交流參訪/照片/20260724_hsnu/08.jpg"
    ]
  },
  {
    "id": "20260606_pancolour",
    "date": "2026/06/06",
    "category": "taiwan",
    "titleZh": "磐采 Pancolour 參訪",
    "titleEn": "Industry visit to Pancolour, a Taiwanese 3D-printing and UV-curable materials maker.",
    "photo": "01_Impact/05_交流參訪/照片/20260606_pancolour/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260606_pancolour/01.jpg",
      "01_Impact/05_交流參訪/照片/20260606_pancolour/03.jpg",
      "01_Impact/05_交流參訪/照片/20260606_pancolour/04.jpg",
      "01_Impact/05_交流參訪/照片/20260606_pancolour/05.jpg",
      "01_Impact/05_交流參訪/照片/20260606_pancolour/06.jpg",
      "01_Impact/05_交流參訪/照片/20260606_pancolour/07.jpg",
      "01_Impact/05_交流參訪/照片/20260606_pancolour/08.jpg"
    ]
  },
  {
    "id": "20260222_frc9501",
    "date": "2026/02/22",
    "category": "taiwan",
    "titleZh": "FRC 9501 簡報練習交流",
    "titleEn": "Presentation practice exchange with FRC 9501.",
    "photo": "01_Impact/05_交流參訪/照片/20260222_frc9501/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20260222_frc9501/01.jpg",
      "01_Impact/05_交流參訪/照片/20260222_frc9501/03.jpg",
      "01_Impact/05_交流參訪/照片/20260222_frc9501/04.jpg",
      "01_Impact/05_交流參訪/照片/20260222_frc9501/05.jpg",
      "01_Impact/05_交流參訪/照片/20260222_frc9501/06.jpg"
    ]
  },
  {
    "id": "20250920_chiayi",
    "date": "2025/09/20–21",
    "category": "taiwan",
    "titleZh": "嘉義交流",
    "titleEn": "Exchange trip to Chiayi.",
    "photo": "01_Impact/05_交流參訪/照片/20250920_chiayi/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20250920_chiayi/01.jpg",
      "01_Impact/05_交流參訪/照片/20250920_chiayi/02.jpg",
      "01_Impact/05_交流參訪/照片/20250920_chiayi/03.jpg",
      "01_Impact/05_交流參訪/照片/20250920_chiayi/04.jpg",
      "01_Impact/05_交流參訪/照片/20250920_chiayi/05.jpg",
      "01_Impact/05_交流參訪/照片/20250920_chiayi/06.jpg",
      "01_Impact/05_交流參訪/照片/20250920_chiayi/07.jpg"
    ]
  },
  {
    "id": "20250803_mingdao",
    "date": "2025/08/03",
    "category": "taiwan",
    "titleZh": "明道中學交流",
    "titleEn": "Exchange with Mingdao High School.",
    "photo": "01_Impact/05_交流參訪/照片/20250803_mingdao/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20250803_mingdao/01.jpg",
      "01_Impact/05_交流參訪/照片/20250803_mingdao/03.jpg",
      "01_Impact/05_交流參訪/照片/20250803_mingdao/04.jpg",
      "01_Impact/05_交流參訪/照片/20250803_mingdao/05.jpg",
      "01_Impact/05_交流參訪/照片/20250803_mingdao/06.jpg",
      "01_Impact/05_交流參訪/照片/20250803_mingdao/07.jpg",
      "01_Impact/05_交流參訪/照片/20250803_mingdao/08.jpg"
    ]
  },
  {
    "id": "20250614_nanshan",
    "date": "2025/06/14",
    "category": "taiwan",
    "titleZh": "南山高中交流",
    "titleEn": "Exchange with Nanshan High School.",
    "photo": "01_Impact/05_交流參訪/照片/20250614_nanshan/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20250614_nanshan/01.jpg",
      "01_Impact/05_交流參訪/照片/20250614_nanshan/02.jpg",
      "01_Impact/05_交流參訪/照片/20250614_nanshan/03.jpg",
      "01_Impact/05_交流參訪/照片/20250614_nanshan/05.jpg",
      "01_Impact/05_交流參訪/照片/20250614_nanshan/07.jpg",
      "01_Impact/05_交流參訪/照片/20250614_nanshan/08.jpg"
    ]
  },
  {
    "id": "20241221_shulin",
    "date": "2024/12/21",
    "category": "taiwan",
    "titleZh": "樹林高中交流",
    "titleEn": "Exchange with Shulin High School.",
    "photo": "01_Impact/05_交流參訪/照片/20241221_shulin/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20241221_shulin/01.jpg",
      "01_Impact/05_交流參訪/照片/20241221_shulin/02.jpg",
      "01_Impact/05_交流參訪/照片/20241221_shulin/03.jpg",
      "01_Impact/05_交流參訪/照片/20241221_shulin/05.jpg",
      "01_Impact/05_交流參訪/照片/20241221_shulin/06.jpg"
    ]
  },
  {
    "id": "20241208_yangming",
    "date": "2024/12/08",
    "category": "taiwan",
    "titleZh": "陽明高中交流",
    "titleEn": "Exchange with Yangming High School.",
    "photo": "01_Impact/05_交流參訪/照片/20241208_yangming/01.jpg",
    "album": [
      "01_Impact/05_交流參訪/照片/20241208_yangming/01.jpg",
      "01_Impact/05_交流參訪/照片/20241208_yangming/02.jpg",
      "01_Impact/05_交流參訪/照片/20241208_yangming/04.jpg",
      "01_Impact/05_交流參訪/照片/20241208_yangming/05.jpg",
      "01_Impact/05_交流參訪/照片/20241208_yangming/06.jpg",
      "01_Impact/05_交流參訪/照片/20241208_yangming/07.jpg"
    ]
  }
];
