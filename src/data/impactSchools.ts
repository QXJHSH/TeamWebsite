export interface ImpactSchool {
  zhName: string;
  enShortName: string;
  districtZh: string;
  districtEn: string;
  lat: number;
  lng: number;
  isOrigin?: boolean;
  sourcePath: string;
}

/**
 * Real partner schools extracted strictly from `內容/01_Impact/`.
 * Privacy red line: school names and districts only (no teacher/student names or tax IDs).
 * Coordinates verified against official school addresses (WGS84).
 */
export const IMPACT_SCHOOLS: ImpactSchool[] = [
  // Origin: One Nest
  {
    zhName: '錦和高中',
    enShortName: 'Jinhe High School',
    districtZh: '中和區',
    districtEn: 'Zhonghe',
    lat: 24.9925,
    lng: 121.4908,
    isOrigin: true,
    sourcePath: '內容/01_Impact/01_學生營隊/活動/20260723_錦和高中校內Matrix營隊',
  },

  // Education Kits (15 schools)
  {
    zhName: '三多國中',
    enShortName: 'Sanduo Jr. High',
    districtZh: '樹林區',
    districtEn: 'Shulin',
    lat: 25.0064,
    lng: 121.4147,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_新北市三多國中',
  },
  {
    zhName: '丹鳳高中',
    enShortName: 'Danfeng High',
    districtZh: '新莊區',
    districtEn: 'Xinzhuang',
    lat: 25.0211,
    lng: 121.4165,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_新北市丹鳳高中',
  },
  {
    zhName: '北大國小',
    enShortName: 'Beida Elem.',
    districtZh: '三峽區',
    districtEn: 'Sanxia',
    lat: 24.9393,
    lng: 121.3732,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_新北市北大國小',
  },
  {
    zhName: '北新國小',
    enShortName: 'Beixin Elem.',
    districtZh: '新店區',
    districtEn: 'Xindian',
    lat: 24.9742,
    lng: 121.545,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_新北市北新國小',
  },
  {
    zhName: '天生國小',
    enShortName: 'Tiansheng Elem.',
    districtZh: '淡水區',
    districtEn: 'Tamsui',
    lat: 25.1812,
    lng: 121.4326,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_新北市天生國小',
  },
  {
    zhName: '文化國小',
    enShortName: 'Wenhua Elem.',
    districtZh: '淡水區',
    districtEn: 'Tamsui',
    lat: 25.1738,
    lng: 121.4375,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_新北市文化國小',
  },
  {
    zhName: '正義國小',
    enShortName: 'Zhengyi Elem.',
    districtZh: '三重區',
    districtEn: 'Sanchong',
    lat: 25.0631,
    lng: 121.5033,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_新北市正義國小',
  },
  {
    zhName: '永和國小',
    enShortName: 'Yonghe Elem.',
    districtZh: '永和區',
    districtEn: 'Yonghe',
    lat: 25.0029,
    lng: 121.5166,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_新北市永和國小',
  },
  {
    zhName: '海山國小',
    enShortName: 'Haishan Elem.',
    districtZh: '板橋區',
    districtEn: 'Banqiao',
    lat: 25.0094,
    lng: 121.4709,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_新北市海山國小',
  },
  {
    zhName: '積穗國中',
    enShortName: 'Jisui Jr. High',
    districtZh: '中和區',
    districtEn: 'Zhonghe',
    lat: 25.0055,
    lng: 121.4837,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_新北市積穗國中',
  },
  {
    zhName: '育林國中',
    enShortName: 'Yulin Jr. High',
    districtZh: '樹林區',
    districtEn: 'Shulin',
    lat: 24.9862,
    lng: 121.4155,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_新北市育林國中',
  },
  {
    zhName: '重陽國小',
    enShortName: 'Chongyang Elem.',
    districtZh: '三重區',
    districtEn: 'Sanchong',
    lat: 25.0718,
    lng: 121.4932,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_新北市重陽國小',
  },
  {
    zhName: '雙城國小',
    enShortName: 'Shuangcheng Elem.',
    districtZh: '新店區',
    districtEn: 'Xindian',
    lat: 24.9525,
    lng: 121.4868,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_新北市雙城國小',
  },
  {
    zhName: '國北教大實小',
    enShortName: 'NTUE Exp. Elem.',
    districtZh: '大安區',
    districtEn: "Da'an",
    lat: 25.0258,
    lng: 121.5439,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_臺北市國北教大實小',
  },
  {
    zhName: '弘道國中',
    enShortName: 'Hongdao Jr. High',
    districtZh: '中正區',
    districtEn: 'Zhongzheng',
    lat: 25.0382,
    lng: 121.5156,
    sourcePath: '內容/01_Impact/03_教育材料包/申請/2025_臺北市弘道國中進修部',
  },

  // Additional unique schools from Student Camps (6 schools)
  {
    zhName: '中和國小',
    enShortName: 'Zhonghe Elem.',
    districtZh: '中和區',
    districtEn: 'Zhonghe',
    lat: 24.9997,
    lng: 121.5007,
    sourcePath: '內容/01_Impact/01_學生營隊/活動/20241029_中和國小機器人營隊',
  },
  {
    zhName: '後埔國小',
    enShortName: 'Houpu Elem.',
    districtZh: '板橋區',
    districtEn: 'Banqiao',
    lat: 25.0032,
    lng: 121.4629,
    sourcePath: '內容/01_Impact/01_學生營隊/活動/20241228_後埔國小營隊',
  },
  {
    zhName: '劍潭國小',
    enShortName: 'Jiantan Elem.',
    districtZh: '士林區',
    districtEn: 'Shilin',
    lat: 25.0803,
    lng: 121.523,
    sourcePath: '內容/01_Impact/01_學生營隊/活動/20251108_劍潭國小STEAM親子營隊',
  },
  {
    zhName: '信義國小',
    enShortName: 'Xinyi Elem.',
    districtZh: '板橋區',
    districtEn: 'Banqiao',
    lat: 24.9913,
    lng: 121.453,
    sourcePath: '內容/01_Impact/01_學生營隊/活動/20251227_信義國小機器人營隊',
  },
  {
    zhName: '光復國小',
    enShortName: 'Guangfu Elem.',
    districtZh: '中和區',
    districtEn: 'Zhonghe',
    lat: 25.0154,
    lng: 121.4824,
    sourcePath: '內容/01_Impact/01_學生營隊/活動/20261012_光復國小Matrix機器人營隊',
  },
  {
    zhName: '錦和國小',
    enShortName: 'Jinhe Elem.',
    districtZh: '中和區',
    districtEn: 'Zhonghe',
    lat: 24.988,
    lng: 121.492,
    sourcePath: '內容/01_Impact/01_學生營隊/活動/20261014_錦和國小翻轉燈營隊',
  },

  // Additional unique schools from Teacher Workshops (2 schools)
  {
    zhName: '民安國小',
    enShortName: "Min'an Elem.",
    districtZh: '新莊區',
    districtEn: 'Xinzhuang',
    lat: 25.0222,
    lng: 121.4275,
    sourcePath: '內容/01_Impact/02_教師研習/活動/20240529_課程外送-民安國小',
  },
  {
    zhName: '積穗國小',
    enShortName: 'Jisui Elem.',
    districtZh: '中和區',
    districtEn: 'Zhonghe',
    lat: 24.9989,
    lng: 121.4821,
    sourcePath: '內容/01_Impact/02_教師研習/活動/20261118_積穗國小教師研習 Matrix機器人',
  },
];
