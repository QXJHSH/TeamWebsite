export type SchoolCategory = 'origin' | 'on-site' | 'kits';

export interface ImpactSchool {
  zhName: string;
  enShortName: string;
  countyZh: string;
  districtZh: string;
  districtEn: string;
  lat: number;
  lng: number;
  category: SchoolCategory;
  isOrigin?: boolean;
  /** Prioritize this school's label during the all-Taiwan zoomed-out stage (4.5s–9.5s). */
  featuredWide?: boolean;
}

/**
 * 101 documented schools (1 origin + 43 on-site + 57 kits).
 * De-identified: school name, county/district, and verified school WGS84 coordinates only.
 * Zero teacher names, phone numbers, street addresses, or tax IDs.
 */
export const IMPACT_SCHOOLS: ImpactSchool[] = [
  // =========================================================================
  // ORIGIN (1)
  // =========================================================================
  {
    zhName: '錦和高中',
    enShortName: 'Jinhe High School',
    countyZh: '新北市',
    districtZh: '中和區',
    districtEn: 'Zhonghe',
    lat: 24.9925,
    lng: 121.4908,
    category: 'origin',
    isOrigin: true,
  },

  // =========================================================================
  // ON-SITE: Camps & Rural Service (43)
  // =========================================================================
  // Cross-county / East Coast / North Coast (4)
  {
    zhName: '花蓮高中',
    enShortName: 'Hualien High',
    countyZh: '花蓮縣',
    districtZh: '花蓮市',
    districtEn: 'Hualien',
    lat: 23.9863,
    lng: 121.6256,
    category: 'on-site',
    featuredWide: true,
  },
  {
    zhName: '土坂國小',
    enShortName: 'Tuban Elem.',
    countyZh: '臺東縣',
    districtZh: '達仁鄉',
    districtEn: 'Daren, Taitung',
    lat: 22.4536,
    lng: 120.9038,
    category: 'on-site',
    featuredWide: true,
  },
  {
    zhName: '西定國小',
    enShortName: 'Xiding Elem.',
    countyZh: '基隆市',
    districtZh: '中山區',
    districtEn: 'Keelung',
    lat: 25.1367,
    lng: 121.7318,
    category: 'on-site',
    featuredWide: true,
  },
  {
    zhName: '桃園建國國中',
    enShortName: 'Jianguo Jr. High',
    countyZh: '桃園市',
    districtZh: '桃園區',
    districtEn: 'Taoyuan',
    lat: 24.9782,
    lng: 121.3064,
    category: 'on-site',
    featuredWide: true,
  },

  // Ruifang / Jiufen / Shuangxi Northeast Coast Cluster (11)
  {
    zhName: '欽賢國中',
    enShortName: 'Qinxian Jr. High',
    countyZh: '新北市',
    districtZh: '瑞芳區',
    districtEn: 'Ruifang',
    lat: 25.1075,
    lng: 121.8442,
    category: 'on-site',
    featuredWide: true,
  },
  {
    zhName: '瑞芳國中',
    enShortName: 'Ruifang Jr. High',
    countyZh: '新北市',
    districtZh: '瑞芳區',
    districtEn: 'Ruifang',
    lat: 25.1065,
    lng: 121.8138,
    category: 'on-site',
  },
  {
    zhName: '瑞芳國小',
    enShortName: 'Ruifang Elem.',
    countyZh: '新北市',
    districtZh: '瑞芳區',
    districtEn: 'Ruifang',
    lat: 25.1089,
    lng: 121.8098,
    category: 'on-site',
  },
  {
    zhName: '九份國小',
    enShortName: 'Jiufen Elem.',
    countyZh: '新北市',
    districtZh: '瑞芳區',
    districtEn: 'Jiufen',
    lat: 25.1072,
    lng: 121.8434,
    category: 'on-site',
  },
  {
    zhName: '瑞柑國小',
    enShortName: 'Ruigan Elem.',
    countyZh: '新北市',
    districtZh: '瑞芳區',
    districtEn: 'Ruifang',
    lat: 25.1098,
    lng: 121.823,
    category: 'on-site',
  },
  {
    zhName: '猴硐國小',
    enShortName: 'Houtong Elem.',
    countyZh: '新北市',
    districtZh: '瑞芳區',
    districtEn: 'Houtong',
    lat: 25.0927,
    lng: 121.8332,
    category: 'on-site',
  },
  {
    zhName: '鼻頭國小',
    enShortName: 'Bitou Elem.',
    countyZh: '新北市',
    districtZh: '瑞芳區',
    districtEn: 'Ruifang',
    lat: 25.1272,
    lng: 121.9186,
    category: 'on-site',
    featuredWide: true,
  },
  {
    zhName: '濂洞國小',
    enShortName: 'Liandong Elem.',
    countyZh: '新北市',
    districtZh: '瑞芳區',
    districtEn: 'Ruifang',
    lat: 25.1223,
    lng: 121.8601,
    category: 'on-site',
  },
  {
    zhName: '瓜山國小',
    enShortName: 'Guashan Elem.',
    countyZh: '新北市',
    districtZh: '瑞芳區',
    districtEn: 'Ruifang',
    lat: 25.111,
    lng: 121.8569,
    category: 'on-site',
  },
  {
    zhName: '瑞濱國小',
    enShortName: 'Ruibin Elem.',
    countyZh: '新北市',
    districtZh: '瑞芳區',
    districtEn: 'Ruifang',
    lat: 25.1203,
    lng: 121.82,
    category: 'on-site',
  },
  {
    zhName: '雙溪高中',
    enShortName: 'Shuangxi High',
    countyZh: '新北市',
    districtZh: '雙溪區',
    districtEn: 'Shuangxi',
    lat: 25.0368,
    lng: 121.8617,
    category: 'on-site',
    featuredWide: true,
  },

  // New Taipei Camps & Rural (23)
  {
    zhName: '達觀國中小',
    enShortName: 'Daguan Sch.',
    countyZh: '新北市',
    districtZh: '新店區',
    districtEn: 'Xindian',
    lat: 24.9566,
    lng: 121.5008,
    category: 'on-site',
  },
  {
    zhName: '安坑國小',
    enShortName: 'Ankeng Elem.',
    countyZh: '新北市',
    districtZh: '新店區',
    districtEn: 'Xindian',
    lat: 24.9609,
    lng: 121.5094,
    category: 'on-site',
  },
  {
    zhName: '中和國小',
    enShortName: 'Zhonghe Elem.',
    countyZh: '新北市',
    districtZh: '中和區',
    districtEn: 'Zhonghe',
    lat: 24.9997,
    lng: 121.5007,
    category: 'on-site',
  },
  {
    zhName: '光復國小',
    enShortName: 'Guangfu Elem.',
    countyZh: '新北市',
    districtZh: '中和區',
    districtEn: 'Zhonghe',
    lat: 25.0154,
    lng: 121.4824,
    category: 'on-site',
  },
  {
    zhName: '錦和國小',
    enShortName: 'Jinhe Elem.',
    countyZh: '新北市',
    districtZh: '中和區',
    districtEn: 'Zhonghe',
    lat: 24.988,
    lng: 121.492,
    category: 'on-site',
  },
  {
    zhName: '景新國小',
    enShortName: 'Jingxin Elem.',
    countyZh: '新北市',
    districtZh: '中和區',
    districtEn: 'Zhonghe',
    lat: 24.9873,
    lng: 121.5091,
    category: 'on-site',
  },
  {
    zhName: '海山國小',
    enShortName: 'Haishan Elem.',
    countyZh: '新北市',
    districtZh: '板橋區',
    districtEn: 'Banqiao',
    lat: 25.0094,
    lng: 121.4709,
    category: 'on-site',
  },
  {
    zhName: '重慶國小',
    enShortName: 'Chongqing Elem.',
    countyZh: '新北市',
    districtZh: '板橋區',
    districtEn: 'Banqiao',
    lat: 24.9985,
    lng: 121.4648,
    category: 'on-site',
  },
  {
    zhName: '埔墘國小',
    enShortName: 'Puqian Elem.',
    countyZh: '新北市',
    districtZh: '板橋區',
    districtEn: 'Banqiao',
    lat: 25.0195,
    lng: 121.4785,
    category: 'on-site',
  },
  {
    zhName: '後埔國小',
    enShortName: 'Houpu Elem.',
    countyZh: '新北市',
    districtZh: '板橋區',
    districtEn: 'Banqiao',
    lat: 25.0032,
    lng: 121.4629,
    category: 'on-site',
  },
  {
    zhName: '信義國小',
    enShortName: 'Xinyi Elem.',
    countyZh: '新北市',
    districtZh: '板橋區',
    districtEn: 'Banqiao',
    lat: 24.9913,
    lng: 121.453,
    category: 'on-site',
  },
  {
    zhName: '中山國小',
    enShortName: 'Zhongshan Elem.',
    countyZh: '新北市',
    districtZh: '板橋區',
    districtEn: 'Banqiao',
    lat: 25.0124,
    lng: 121.4531,
    category: 'on-site',
  },
  {
    zhName: '清水國小',
    enShortName: 'Qingshui Elem.',
    countyZh: '新北市',
    districtZh: '土城區',
    districtEn: 'Tucheng',
    lat: 24.9803,
    lng: 121.4557,
    category: 'on-site',
  },
  {
    zhName: '中正國中',
    enShortName: 'Zhongzheng Jr. High',
    countyZh: '新北市',
    districtZh: '土城區',
    districtEn: 'Tucheng',
    lat: 24.9859,
    lng: 121.4525,
    category: 'on-site',
  },
  {
    zhName: '金城國中',
    enShortName: 'Jincheng Jr. High',
    countyZh: '新北市',
    districtZh: '土城區',
    districtEn: 'Tucheng',
    lat: 24.976,
    lng: 121.4685,
    category: 'on-site',
  },
  {
    zhName: '三光國小',
    enShortName: 'Sanguang Elem.',
    countyZh: '新北市',
    districtZh: '三重區',
    districtEn: 'Sanchong',
    lat: 25.0598,
    lng: 121.494,
    category: 'on-site',
  },
  {
    zhName: '正義國小',
    enShortName: 'Zhengyi Elem.',
    countyZh: '新北市',
    districtZh: '三重區',
    districtEn: 'Sanchong',
    lat: 25.0631,
    lng: 121.5033,
    category: 'on-site',
  },
  {
    zhName: '重陽國小',
    enShortName: 'Chongyang Elem.',
    countyZh: '新北市',
    districtZh: '三重區',
    districtEn: 'Sanchong',
    lat: 25.0718,
    lng: 121.4932,
    category: 'on-site',
  },
  {
    zhName: '集美國小',
    enShortName: 'Jimei Elem.',
    countyZh: '新北市',
    districtZh: '三重區',
    districtEn: 'Sanchong',
    lat: 25.0537,
    lng: 121.4869,
    category: 'on-site',
  },
  {
    zhName: '二重國中',
    enShortName: 'Erchong Jr. High',
    countyZh: '新北市',
    districtZh: '三重區',
    districtEn: 'Sanchong',
    lat: 25.0628,
    lng: 121.478,
    category: 'on-site',
  },
  {
    zhName: '民安國小',
    enShortName: "Min'an Elem.",
    countyZh: '新北市',
    districtZh: '新莊區',
    districtEn: 'Xinzhuang',
    lat: 25.0222,
    lng: 121.4275,
    category: 'on-site',
  },
  {
    zhName: '天生國小',
    enShortName: 'Tiansheng Elem.',
    countyZh: '新北市',
    districtZh: '淡水區',
    districtEn: 'Tamsui',
    lat: 25.1812,
    lng: 121.4326,
    category: 'on-site',
  },
  {
    zhName: '汐止高中',
    enShortName: 'Xizhi High',
    countyZh: '新北市',
    districtZh: '汐止區',
    districtEn: 'Xizhi',
    lat: 25.0706,
    lng: 121.6531,
    category: 'on-site',
  },

  // Taipei Camps (5)
  {
    zhName: '劍潭國小',
    enShortName: 'Jiantan Elem.',
    countyZh: '臺北市',
    districtZh: '士林區',
    districtEn: 'Shilin',
    lat: 25.0803,
    lng: 121.523,
    category: 'on-site',
  },
  {
    zhName: '龍安國小',
    enShortName: "Long'an Elem.",
    countyZh: '臺北市',
    districtZh: '大安區',
    districtEn: "Da'an",
    lat: 25.0238,
    lng: 121.535,
    category: 'on-site',
  },
  {
    zhName: '國北教大實小',
    enShortName: 'NTUE Exp. Elem.',
    countyZh: '臺北市',
    districtZh: '大安區',
    districtEn: "Da'an",
    lat: 25.0258,
    lng: 121.5439,
    category: 'on-site',
  },
  {
    zhName: '石牌國中',
    enShortName: 'Shipai Jr. High',
    countyZh: '臺北市',
    districtZh: '北投區',
    districtEn: 'Beitou',
    lat: 25.1157,
    lng: 121.515,
    category: 'on-site',
  },
  {
    zhName: '南門國中',
    enShortName: 'Nanmen Jr. High',
    countyZh: '臺北市',
    districtZh: '中正區',
    districtEn: 'Zhongzheng',
    lat: 25.0357,
    lng: 121.5091,
    category: 'on-site',
  },

  // =========================================================================
  // KITS: Education Kits (57 unique schools, excluding origin & on-site)
  // =========================================================================
  // New Taipei - Banqiao (6)
  { zhName: '板橋國小', enShortName: 'Banqiao Elem.', countyZh: '新北市', districtZh: '板橋區', districtEn: 'Banqiao', lat: 25.0129, lng: 121.4596, category: 'kits' },
  { zhName: '海山高中', enShortName: 'Haishan High', countyZh: '新北市', districtZh: '板橋區', districtEn: 'Banqiao', lat: 25.0085, lng: 121.4728, category: 'kits' },
  { zhName: '莒光國小', enShortName: 'Juguang Elem.', countyZh: '新北市', districtZh: '板橋區', districtEn: 'Banqiao', lat: 25.0221, lng: 121.4666, category: 'kits' },
  { zhName: '江翠國小', enShortName: 'Jiangcui Elem.', countyZh: '新北市', districtZh: '板橋區', districtEn: 'Banqiao', lat: 25.0258, lng: 121.4694, category: 'kits' },
  { zhName: '文德國小', enShortName: 'Wende Elem.', countyZh: '新北市', districtZh: '板橋區', districtEn: 'Banqiao', lat: 25.0222, lng: 121.4594, category: 'kits' },
  { zhName: '重慶國中', enShortName: 'Chongqing Jr. High', countyZh: '新北市', districtZh: '板橋區', districtEn: 'Banqiao', lat: 24.9981, lng: 121.4628, category: 'kits' },

  // New Taipei - Xinzhuang (6)
  { zhName: '新莊國中', enShortName: 'Xinzhuang Jr. High', countyZh: '新北市', districtZh: '新莊區', districtEn: 'Xinzhuang', lat: 25.0365, lng: 121.4485, category: 'kits' },
  { zhName: '新莊高中', enShortName: 'Xinzhuang High', countyZh: '新北市', districtZh: '新莊區', districtEn: 'Xinzhuang', lat: 25.0439, lng: 121.4465, category: 'kits' },
  { zhName: '中港國小', enShortName: 'Zhonggang Elem.', countyZh: '新北市', districtZh: '新莊區', districtEn: 'Xinzhuang', lat: 25.0457, lng: 121.4517, category: 'kits' },
  { zhName: '新莊國小', enShortName: 'Xinzhuang Elem.', countyZh: '新北市', districtZh: '新莊區', districtEn: 'Xinzhuang', lat: 25.0347, lng: 121.4508, category: 'kits' },
  { zhName: '榮富國小', enShortName: 'Rongfu Elem.', countyZh: '新北市', districtZh: '新莊區', districtEn: 'Xinzhuang', lat: 25.0493, lng: 121.4494, category: 'kits' },
  { zhName: '丹鳳高中', enShortName: 'Danfeng High', countyZh: '新北市', districtZh: '新莊區', districtEn: 'Xinzhuang', lat: 25.0211, lng: 121.4165, category: 'kits' },

  // New Taipei - Yonghe (5)
  { zhName: '永平國小', enShortName: 'Yongping Elem.', countyZh: '新北市', districtZh: '永和區', districtEn: 'Yonghe', lat: 25.0135, lng: 121.5099, category: 'kits' },
  { zhName: '永平高中', enShortName: 'Yongping High', countyZh: '新北市', districtZh: '永和區', districtEn: 'Yonghe', lat: 25.0108, lng: 121.5122, category: 'kits' },
  { zhName: '永和國小', enShortName: 'Yonghe Elem.', countyZh: '新北市', districtZh: '永和區', districtEn: 'Yonghe', lat: 25.0029, lng: 121.5166, category: 'kits' },
  { zhName: '永和國中', enShortName: 'Yonghe Jr. High', countyZh: '新北市', districtZh: '永和區', districtEn: 'Yonghe', lat: 25.0022, lng: 121.5222, category: 'kits' },
  { zhName: '秀朗國小', enShortName: 'Xiulang Elem.', countyZh: '新北市', districtZh: '永和區', districtEn: 'Yonghe', lat: 24.9961, lng: 121.5218, category: 'kits' },

  // New Taipei - Zhonghe (4)
  { zhName: '秀山國小', enShortName: 'Xiushan Elem.', countyZh: '新北市', districtZh: '中和區', districtEn: 'Zhonghe', lat: 24.9935, lng: 121.5177, category: 'kits' },
  { zhName: '中和國中', enShortName: 'Zhonghe Jr. High', countyZh: '新北市', districtZh: '中和區', districtEn: 'Zhonghe', lat: 24.9854, lng: 121.5048, category: 'kits' },
  { zhName: '積穗國小', enShortName: 'Jisui Elem.', countyZh: '新北市', districtZh: '中和區', districtEn: 'Zhonghe', lat: 24.9989, lng: 121.4821, category: 'kits' },
  { zhName: '積穗國中', enShortName: 'Jisui Jr. High', countyZh: '新北市', districtZh: '中和區', districtEn: 'Zhonghe', lat: 25.0055, lng: 121.4837, category: 'kits' },

  // New Taipei - Xindian (10)
  { zhName: '新店國小', enShortName: 'Xindian Elem.', countyZh: '新北市', districtZh: '新店區', districtEn: 'Xindian', lat: 24.9598, lng: 121.5396, category: 'kits' },
  { zhName: '北新國小', enShortName: 'Beixin Elem.', countyZh: '新北市', districtZh: '新店區', districtEn: 'Xindian', lat: 24.9742, lng: 121.545, category: 'kits' },
  { zhName: '新店高中', enShortName: 'Xindian High', countyZh: '新北市', districtZh: '新店區', districtEn: 'Xindian', lat: 24.9748, lng: 121.5364, category: 'kits' },
  { zhName: '安康高中', enShortName: 'Ankang High', countyZh: '新北市', districtZh: '新店區', districtEn: 'Xindian', lat: 24.9607, lng: 121.5117, category: 'kits' },
  { zhName: '安康國小', enShortName: 'Ankang Elem.', countyZh: '新北市', districtZh: '新店區', districtEn: 'Xindian', lat: 24.9628, lng: 121.5162, category: 'kits' },
  { zhName: '雙城國小', enShortName: 'Shuangcheng Elem.', countyZh: '新北市', districtZh: '新店區', districtEn: 'Xindian', lat: 24.9525, lng: 121.4868, category: 'kits' },
  { zhName: '崇光中學', enShortName: 'Chongguang High', countyZh: '新北市', districtZh: '新店區', districtEn: 'Xindian', lat: 24.9688, lng: 121.5399, category: 'kits' },
  { zhName: '五峰國中', enShortName: 'Wufeng Jr. High', countyZh: '新北市', districtZh: '新店區', districtEn: 'Xindian', lat: 24.9665, lng: 121.5456, category: 'kits' },
  { zhName: '文山國中', enShortName: 'Wenshan Jr. High', countyZh: '新北市', districtZh: '新店區', districtEn: 'Xindian', lat: 24.9613, lng: 121.5378, category: 'kits' },
  { zhName: '及人中學', enShortName: 'Jiren High', countyZh: '新北市', districtZh: '新店區', districtEn: 'Xindian', lat: 24.9658, lng: 121.515, category: 'kits' },

  // New Taipei - Shulin (8)
  { zhName: '三多國小', enShortName: 'Sanduo Elem.', countyZh: '新北市', districtZh: '樹林區', districtEn: 'Shulin', lat: 25.0085, lng: 121.4178, category: 'kits' },
  { zhName: '三多國中', enShortName: 'Sanduo Jr. High', countyZh: '新北市', districtZh: '樹林區', districtEn: 'Shulin', lat: 25.0064, lng: 121.4147, category: 'kits' },
  { zhName: '育林國中', enShortName: 'Yulin Jr. High', countyZh: '新北市', districtZh: '樹林區', districtEn: 'Shulin', lat: 24.9862, lng: 121.4155, category: 'kits' },
  { zhName: '育德國小', enShortName: 'Yude Elem.', countyZh: '新北市', districtZh: '樹林區', districtEn: 'Shulin', lat: 24.9829, lng: 121.4193, category: 'kits' },
  { zhName: '樹林國小', enShortName: 'Shulin Elem.', countyZh: '新北市', districtZh: '樹林區', districtEn: 'Shulin', lat: 24.9912, lng: 121.4252, category: 'kits' },
  { zhName: '樹林高中', enShortName: 'Shulin High', countyZh: '新北市', districtZh: '樹林區', districtEn: 'Shulin', lat: 24.983, lng: 121.4275, category: 'kits' },
  { zhName: '柑園國中', enShortName: 'Ganyuan Jr. High', countyZh: '新北市', districtZh: '樹林區', districtEn: 'Shulin', lat: 24.9562, lng: 121.3917, category: 'kits' },
  { zhName: '桃子腳國中小', enShortName: 'Taozijiao Sch.', countyZh: '新北市', districtZh: '樹林區', districtEn: 'Shulin', lat: 24.9469, lng: 121.3766, category: 'kits' },

  // New Taipei - Sanxia (4)
  { zhName: '三峽國小', enShortName: 'Sanxia Elem.', countyZh: '新北市', districtZh: '三峽區', districtEn: 'Sanxia', lat: 24.9333, lng: 121.3709, category: 'kits' },
  { zhName: '三峽國中', enShortName: 'Sanxia Jr. High', countyZh: '新北市', districtZh: '三峽區', districtEn: 'Sanxia', lat: 24.9369, lng: 121.3679, category: 'kits' },
  { zhName: '安溪國中', enShortName: 'Anxi Jr. High', countyZh: '新北市', districtZh: '三峽區', districtEn: 'Sanxia', lat: 24.9293, lng: 121.3762, category: 'kits' },
  { zhName: '北大國小', enShortName: 'Beida Elem.', countyZh: '新北市', districtZh: '三峽區', districtEn: 'Sanxia', lat: 24.9393, lng: 121.3732, category: 'kits' },

  // New Taipei - Luzhou (2)
  { zhName: '鷺江國中', enShortName: 'Lujiang Jr. High', countyZh: '新北市', districtZh: '蘆洲區', districtEn: 'Luzhou', lat: 25.0867, lng: 121.4666, category: 'kits' },
  { zhName: '忠義國小', enShortName: 'Zhongyi Elem.', countyZh: '新北市', districtZh: '蘆洲區', districtEn: 'Luzhou', lat: 25.086, lng: 121.4614, category: 'kits' },

  // New Taipei - Sanchong, Taishan, Xizhi, Tucheng, Yingge, Tamsui (7)
  { zhName: '金陵女中', enShortName: 'Ginling Girls High', countyZh: '新北市', districtZh: '三重區', districtEn: 'Sanchong', lat: 25.0528, lng: 121.4728, category: 'kits' },
  { zhName: '義學國中', enShortName: 'Yixue Jr. High', countyZh: '新北市', districtZh: '泰山區', districtEn: 'Taishan', lat: 25.0518, lng: 121.4322, category: 'kits' },
  { zhName: '汐止國小', enShortName: 'Xizhi Elem.', countyZh: '新北市', districtZh: '汐止區', districtEn: 'Xizhi', lat: 25.0684, lng: 121.6626, category: 'kits' },
  { zhName: '土城國小', enShortName: 'Tucheng Elem.', countyZh: '新北市', districtZh: '土城區', districtEn: 'Tucheng', lat: 24.9718, lng: 121.4415, category: 'kits' },
  { zhName: '廣福國小', enShortName: 'Guangfu Elem. (TC)', countyZh: '新北市', districtZh: '土城區', districtEn: 'Tucheng', lat: 24.9896, lng: 121.4545, category: 'kits' },
  { zhName: '鶯歌國小', enShortName: 'Yingge Elem.', countyZh: '新北市', districtZh: '鶯歌區', districtEn: 'Yingge', lat: 24.9562, lng: 121.3519, category: 'kits' },
  { zhName: '文化國小', enShortName: 'Wenhua Elem.', countyZh: '新北市', districtZh: '淡水區', districtEn: 'Tamsui', lat: 25.1738, lng: 121.4375, category: 'kits' },

  // Taipei (5)
  { zhName: '介壽國中', enShortName: 'Jieshou Jr. High', countyZh: '臺北市', districtZh: '松山區', districtEn: 'Songshan', lat: 25.0558, lng: 121.5588, category: 'kits' },
  { zhName: '成淵高中', enShortName: 'Chengyuan High', countyZh: '臺北市', districtZh: '大同區', districtEn: 'Datong', lat: 25.0626, lng: 121.5194, category: 'kits' },
  { zhName: '靜修高中', enShortName: 'Bishop Francis High', countyZh: '臺北市', districtZh: '大同區', districtEn: 'Datong', lat: 25.0562, lng: 121.5162, category: 'kits' },
  { zhName: '弘道國中', enShortName: 'Hongdao Jr. High', countyZh: '臺北市', districtZh: '中正區', districtEn: 'Zhongzheng', lat: 25.0382, lng: 121.5156, category: 'kits' },
  { zhName: '大安國小', enShortName: "Da'an Elem.", countyZh: '臺北市', districtZh: '大安區', districtEn: "Da'an", lat: 25.0282, lng: 121.5476, category: 'kits' },
];

// Build-time integrity assertions
if (IMPACT_SCHOOLS.length !== 101) {
  throw new Error(`Expected 101 schools, got ${IMPACT_SCHOOLS.length}`);
}
const counts = IMPACT_SCHOOLS.reduce(
  (acc, s) => {
    acc[s.category]++;
    return acc;
  },
  { origin: 0, 'on-site': 0, kits: 0 }
);
if (counts.origin !== 1 || counts['on-site'] !== 43 || counts.kits !== 57) {
  throw new Error(`Unexpected school category counts: ${JSON.stringify(counts)}`);
}
const seenNames = new Set<string>();
for (const s of IMPACT_SCHOOLS) {
  if (seenNames.has(s.zhName)) {
    throw new Error(`Duplicate school name: ${s.zhName}`);
  }
  seenNames.add(s.zhName);
}
