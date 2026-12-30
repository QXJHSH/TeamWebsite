export type GlobalConnectCategory =
  | 'going-global'
  | 'welcoming'
  | 'online'
  | 'taiwan';

export interface GlobalConnectEntry {
  id: string;
  date: string;
  category: GlobalConnectCategory;
  titleZh: string;
  titleEn: string;
  photo: string | null;
  featured?: boolean;
}

export const GLOBAL_CONNECT_HERO_PHOTO = '01_Impact/05_交流參訪/照片/hero.jpg';

export const GLOBAL_CONNECT_INTRO = {
  zh: '從錦和出發，我們走出去、請進來，也在國內持續與各校交流，讓一個巢的經驗連結更多團隊。',
  en: "From Jinhe, we go out, welcome teams in, and keep exchanging with schools across Taiwan—connecting one nest's experience to many more teams.",
};

export const GLOBAL_CONNECT_FILTERS: Array<{
  id: 'all' | GlobalConnectCategory;
  zh: string;
  en: string;
}> = [
  { id: 'all', zh: '全部', en: 'All' },
  { id: 'going-global', zh: '走出去', en: 'Going Global' },
  { id: 'welcoming', zh: '請進來', en: 'Welcoming the World' },
  { id: 'online', zh: '線上交流', en: 'Online Exchanges' },
  { id: 'taiwan', zh: '國內交流', en: 'Across Taiwan' },
];

export const GLOBAL_CONNECT_GROUPS: Array<{
  id: GlobalConnectCategory;
  eyebrow: string;
  zh: string;
  en: string;
}> = [
  { id: 'going-global', eyebrow: 'GOING GLOBAL', zh: '走出去', en: 'Going Global' },
  { id: 'welcoming', eyebrow: 'WELCOMING THE WORLD', zh: '請進來', en: 'Welcoming the World' },
  { id: 'online', eyebrow: 'ONLINE EXCHANGES', zh: '線上交流', en: 'Online Exchanges' },
  { id: 'taiwan', eyebrow: 'ACROSS TAIWAN', zh: '國內交流', en: 'Across Taiwan' },
];

export const GLOBAL_CONNECT_FEATURED: GlobalConnectEntry = {
  id: '20261103_naniwa',
  date: '2026/11/03',
  category: 'welcoming',
  titleZh: '日本浪速高校｜姐妹校簽約與到校參訪',
  titleEn: 'Sister-school signing and campus visit with Naniwa High School, Japan.',
  photo: '01_Impact/05_交流參訪/照片/20261103_naniwa.jpg',
  featured: true,
};

export const GLOBAL_CONNECT_ENTRIES: GlobalConnectEntry[] = [
  // Going Global (7)
  {
    id: '20260609_westlake',
    date: '2026/06/09',
    category: 'going-global',
    titleZh: '美國｜西湖高中參訪',
    titleEn: 'Visit to Westlake High School.',
    photo: '01_Impact/05_交流參訪/照片/20260609_westlake.jpg',
  },
  {
    id: '20260504_nasa118',
    date: '2026/05/04',
    category: 'going-global',
    titleZh: '美國｜NASA 與 FRC 118 參訪',
    titleEn: 'Visit to NASA and FRC 118.',
    photo: '01_Impact/05_交流參訪/照片/20260504_nasa118.jpg',
  },
  {
    id: '20260429_frc127',
    date: '2026/04/29',
    category: 'going-global',
    titleZh: '美國｜FRC 127 場地借用與測試',
    titleEn: 'Field access and robot testing with FRC 127.',
    photo: '01_Impact/05_交流參訪/照片/20260429_frc127.jpg',
  },
  {
    id: '20260306_frc2996',
    date: '2026/03/06',
    category: 'going-global',
    titleZh: '美國｜FRC 2996 Coronado High School 交流參訪',
    titleEn: 'Exchange visit with FRC 2996, Coronado High School.',
    photo: '01_Impact/05_交流參訪/照片/20260306_frc2996.jpg',
  },
  {
    id: '20260305_frc1339',
    date: '2026/03/05',
    category: 'going-global',
    titleZh: '美國丹佛｜FRC 1339 Denver East High School 交流參訪（先線上、後實地）',
    titleEn: 'Exchange visit with FRC 1339, Denver East High School (met online first, then in person).',
    photo: '01_Impact/05_交流參訪/照片/20260305_frc1339.jpg',
  },
  {
    id: '20251218_okinawa',
    date: '2025/12/18',
    category: 'going-global',
    titleZh: '日本沖繩｜向陽高校參訪交流',
    titleEn: 'Exchange visit with Koyo High School, Okinawa.',
    photo: '01_Impact/05_交流參訪/照片/20251218_okinawa.jpg',
  },
  {
    id: '20250320_us_tour',
    date: '2025/03/20',
    category: 'going-global',
    titleZh: '美國｜FRC 賽後見學旅行',
    titleEn: 'Post-competition study tour in the U.S.',
    photo: '01_Impact/05_交流參訪/照片/20250320_us_tour.jpg',
  },

  // Welcoming the World (6)
  {
    id: '20260906_tas',
    date: '2026/09/06',
    category: 'welcoming',
    titleZh: '台北美國學校交流研討會',
    titleEn: 'Exchange seminar with Taipei American School.',
    photo: '01_Impact/05_交流參訪/照片/20260906_tas.jpg',
  },
  {
    id: '20260822_vietnam',
    date: '2026/08/22',
    category: 'welcoming',
    titleZh: '越南台灣學校來校參訪交流',
    titleEn: 'Visit from the Taiwanese School in Vietnam.',
    photo: '01_Impact/05_交流參訪/照片/20260822_vietnam.jpg',
  },
  {
    id: '20260528_us_visit',
    date: '2026/05/28–29',
    category: 'welcoming',
    titleZh: '美國機器人隊伍來校練習與交流',
    titleEn: 'U.S. robotics team practiced and exchanged ideas on our campus.',
    photo: '01_Impact/05_交流參訪/照片/20260528_us_visit.jpg',
  },
  {
    id: '20251126_ph_workshop',
    date: '2025/11/26',
    category: 'welcoming',
    titleZh: '菲律賓隊伍交流工作坊',
    titleEn: 'Exchange workshop with a team from the Philippines.',
    photo: '01_Impact/05_交流參訪/照片/20251126_ph_workshop.jpg',
  },
  {
    id: '20251114_th_ph',
    date: '2025/11/14',
    category: 'welcoming',
    titleZh: '泰國與菲律賓團隊參訪',
    titleEn: 'Visit from teams from Thailand and the Philippines.',
    photo: '01_Impact/05_交流參訪/照片/20251114_th_ph.jpg',
  },
  {
    id: '20250612_ph_school',
    date: '2025/06/12',
    category: 'welcoming',
    titleZh: '菲律賓學校來訪',
    titleEn: 'Visit from a school in the Philippines.',
    photo: '01_Impact/05_交流參訪/照片/20250612_ph_school.jpg',
  },

  // Online Exchanges (3)
  {
    id: '20260222_frc9501',
    date: '2026/02/22',
    category: 'online',
    titleZh: 'FRC 9501 簡報練習交流',
    titleEn: 'Presentation practice exchange with FRC 9501.',
    photo: '01_Impact/05_交流參訪/照片/20260222_frc9501.jpg',
  },
  {
    id: '20260208_frc_online',
    date: '2026/02/06–08、02/28',
    category: 'online',
    titleZh: '線上會議｜FRC 11479、1339、4550、2486',
    titleEn: 'Online meetings with FRC 11479, 1339, 4550, and 2486.',
    photo: '01_Impact/05_交流參訪/照片/20260208_frc_online.jpg',
  },
  {
    id: '20250213_frc9085',
    date: '2025/02/13',
    category: 'online',
    titleZh: '線上交流｜FRC 9085',
    titleEn: 'Online exchange with FRC 9085.',
    photo: '01_Impact/05_交流參訪/照片/20250213_frc9085.jpg',
  },

  // Across Taiwan (10)
  {
    id: '20261208_taan',
    date: '2026/12/08',
    category: 'taiwan',
    titleZh: '大安高工交流',
    titleEn: 'Exchange with Ta-An Vocational High School.',
    photo: '01_Impact/05_交流參訪/照片/20261208_taan.jpg',
  },
  {
    id: '20261207_xinzhuang',
    date: '2026/12/07',
    category: 'taiwan',
    titleZh: '新莊高中 FRC 11177 交流',
    titleEn: 'Exchange with FRC 11177, Xinzhuang High School.',
    photo: '01_Impact/05_交流參訪/照片/20261207_xinzhuang.jpg',
  },
  {
    id: '20261018_tfg',
    date: '2026/10/18',
    category: 'taiwan',
    titleZh: '北一女交流',
    titleEn: "Exchange with Taipei First Girls' High School.",
    photo: '01_Impact/05_交流參訪/照片/20261018_tfg.jpg',
  },
  {
    id: '20260724_hsnu',
    date: '2026/07/24',
    category: 'taiwan',
    titleZh: '師大附中機研社參訪',
    titleEn: 'Visit from the HSNU robotics club.',
    photo: '01_Impact/05_交流參訪/照片/20260724_hsnu.jpg',
  },
  {
    id: '20260606_pancolour',
    date: '2026/06/06',
    category: 'taiwan',
    titleZh: '磐采 Pancolour 參訪',
    titleEn: 'Industry visit to Pancolour, a Taiwanese 3D-printing and UV-curable materials maker.',
    photo: '01_Impact/05_交流參訪/照片/20260606_pancolour.jpg',
  },
  {
    id: '20250920_chiayi',
    date: '2025/09/20–21',
    category: 'taiwan',
    titleZh: '嘉義交流',
    titleEn: 'Exchange trip to Chiayi.',
    photo: '01_Impact/05_交流參訪/照片/20250920_chiayi.jpg',
  },
  {
    id: '20250803_mingdao',
    date: '2025/08/03',
    category: 'taiwan',
    titleZh: '明道中學交流',
    titleEn: 'Exchange with Mingdao High School.',
    photo: '01_Impact/05_交流參訪/照片/20250803_mingdao.jpg',
  },
  {
    id: '20250614_nanshan',
    date: '2025/06/14',
    category: 'taiwan',
    titleZh: '南山高中交流',
    titleEn: 'Exchange with Nanshan High School.',
    photo: '01_Impact/05_交流參訪/照片/20250614_nanshan.jpg',
  },
  {
    id: '20241221_shulin',
    date: '2024/12/21',
    category: 'taiwan',
    titleZh: '樹林高中交流',
    titleEn: 'Exchange with Shulin High School.',
    photo: '01_Impact/05_交流參訪/照片/20241221_shulin.jpg',
  },
  {
    id: '20241208_yangming',
    date: '2024/12/08',
    category: 'taiwan',
    titleZh: '陽明高中交流',
    titleEn: 'Exchange with Yangming High School.',
    photo: '01_Impact/05_交流參訪/照片/20241208_yangming.jpg',
  },
];
