import type { ImageMetadata } from 'astro';

import xinyi0938 from '../assets/new-nests/xinyi/IMG_0938.JPG';
import xinyi0917 from '../assets/new-nests/xinyi/IMG_0917.JPG';
import xinyi0910 from '../assets/new-nests/xinyi/IMG_0910.JPG';
import xinyi0899 from '../assets/new-nests/xinyi/IMG_0899.JPG';

import xindian0464 from '../assets/new-nests/xindian/IMG_0464.JPG';
import xindian0394 from '../assets/new-nests/xindian/IMG_0394.JPG';
import xindian0399 from '../assets/new-nests/xindian/IMG_0399.JPG';
import xindian0454 from '../assets/new-nests/xindian/IMG_0454.JPG';
import xindian0459 from '../assets/new-nests/xindian/IMG_0459.JPG';

export interface BilingualCopy {
  zh: string;
  en: string;
}

export interface NewNestPhoto {
  id: string;
  src: ImageMetadata;
  aspect: string;
  objectPosition: string;
  slot: string;
  caption: BilingualCopy;
  widths: number[];
  sizes: string;
}

export type NewNestLayoutVariant = 'standard' | 'mirrored';

export interface NewNestStory {
  id: string;
  indexLabel: string;
  school: BilingualCopy;
  modeTag: BilingualCopy;
  eyebrow: string;
  title: BilingualCopy;
  body: BilingualCopy;
  pullQuote: BilingualCopy;
  layoutVariant: NewNestLayoutVariant;
  coverPhoto: NewNestPhoto;
  photos: NewNestPhoto[];
}

export const NEW_NESTS_INTRO: BilingualCopy = {
  zh: '當一堂課被帶回自己的教室、一個社團開始串聯鄰近學校，影響力就不再只停留在錦和——這就是「從一個巢出發，遍及整片森林」。',
  en: 'When a lesson returns to a new classroom and a single club rallies neighboring schools, impact grows far beyond Jinhe—that is what From One Nest to Many looks like in action.',
};

const xinyiPhotos: NewNestPhoto[] = [
  {
    id: 'xinyi-0938',
    src: xinyi0938,
    aspect: '16 / 10',
    objectPosition: '42% 38%',
    slot: 'xinyi-hero',
    caption: {
      zh: '教室螢幕開啟 FRC 10114 教材圖解，帶領學生動手組裝 MATRIX。',
      en: 'Guiding students through hands-on MATRIX assembly with FRC 10114’s online build guide.',
    },
    widths: [480, 760, 1120],
    sizes: '(max-width: 768px) 100vw, 42vw',
  },
  {
    id: 'xinyi-0910',
    src: xinyi0910,
    aspect: '4 / 5',
    objectPosition: '40% 35%',
    slot: 'xinyi-tall',
    caption: {
      zh: '桌邊分組討論機構零件，陪伴孩子跨出第一步。',
      en: 'Hands-on table mentoring as students work through their first mechanisms.',
    },
    widths: [360, 600, 880],
    sizes: '(max-width: 768px) 100vw, 22vw',
  },
  {
    id: 'xinyi-0917',
    src: xinyi0917,
    aspect: '16 / 9',
    objectPosition: '50% 68%',
    slot: 'xinyi-wide',
    caption: {
      zh: '多組團隊同步投入實作，展現串聯周邊國小的共學量能。',
      en: 'Multiple teams building side by side, expanding robotics learning across nearby schools.',
    },
    widths: [480, 760, 1120],
    sizes: '(max-width: 768px) 100vw, 40vw',
  },
  {
    id: 'xinyi-0899',
    src: xinyi0899,
    aspect: '1 / 1',
    objectPosition: '44% 48%',
    slot: 'xinyi-square',
    caption: {
      zh: '兩台 MATRIX 機器人在藍墊場地實測對陣，為比賽暖身。',
      en: 'Two MATRIX robots testing head-to-head on the practice mat ahead of competition.',
    },
    widths: [360, 600, 880],
    sizes: '(max-width: 768px) 100vw, 24vw',
  },
];

const xindianPhotos: NewNestPhoto[] = [
  {
    id: 'xindian-0464',
    src: xindian0464,
    aspect: '16 / 10',
    objectPosition: '52% 62%',
    slot: 'xindian-hero',
    caption: {
      zh: '全班與老師高舉點亮的窗花翻轉燈，記錄新巢落地的一刻。',
      en: 'The class holds up their lit custom Flip Lamps, celebrating a new nest taking root.',
    },
    widths: [480, 760, 1120],
    sizes: '(max-width: 768px) 100vw, 44vw',
  },
  {
    id: 'xindian-0394',
    src: xindian0394,
    aspect: '3 / 4',
    objectPosition: '34% 55%',
    slot: 'xindian-tall',
    caption: {
      zh: '教室裡的雷切創客作品展示櫃，見證長期的自造底蘊。',
      en: 'A classroom showcase of laser-cut maker builds reflecting years of hands-on culture.',
    },
    widths: [360, 600, 880],
    sizes: '(max-width: 768px) 100vw, 22vw',
  },
  {
    id: 'xindian-0399',
    src: xindian0399,
    aspect: '16 / 7',
    objectPosition: '50% 34%',
    slot: 'xindian-pano',
    caption: {
      zh: '課堂上從電路通路與斷路講起，帶領全班完成翻轉燈實作。',
      en: 'Walking the class through circuit fundamentals before building their Flip Lamps.',
    },
    widths: [640, 960, 1440],
    sizes: '(max-width: 768px) 100vw, 60vw',
  },
  {
    id: 'xindian-0454',
    src: xindian0454,
    aspect: '4 / 3',
    objectPosition: '46% 45%',
    slot: 'xindian-mid-a',
    caption: {
      zh: '小組在切割墊上組裝不同花樣的改款翻轉燈木片。',
      en: 'Students assembling varied, customized laser-cut lamp panels at their desks.',
    },
    widths: [420, 680, 960],
    sizes: '(max-width: 768px) 100vw, 30vw',
  },
  {
    id: 'xindian-0459',
    src: xindian0459,
    aspect: '4 / 3',
    objectPosition: '50% 42%',
    slot: 'xindian-mid-b',
    caption: {
      zh: '看著親手組好的客製翻轉燈成形，成就感寫在臉上。',
      en: 'Smiles as a customized Flip Lamp comes together on the classroom workbench.',
    },
    widths: [420, 680, 960],
    sizes: '(max-width: 768px) 100vw, 30vw',
  },
];

export const NEW_NESTS: NewNestStory[] = [
  {
    id: 'xinyi',
    indexLabel: '01',
    school: { zh: '信義國小', en: 'Xinyi Elementary' },
    modeTag: { zh: 'MATRIX 競賽串聯', en: 'MATRIX Competition Network' },
    eyebrow: 'FIELD REPORT 01 · XINYI ELEMENTARY',
    title: {
      zh: '從校內社團出發，串起周邊國小的機器人賽場',
      en: 'From One School Club to a Neighborhood Robotics Network',
    },
    body: {
      zh: '信義國小長期以校內社團自主經營科技活動。透過 FRC 10114 推動 MATRIX 機器人課程與教材，社團不只找到明確的機器人競賽方向，更主動串聯附近多所國小隊伍一起投入練習，並實際組隊參與我們主辦的賽事，讓原本單點的校內社團，長成跨校共學的新巢。',
      en: 'Xinyi Elementary had long sustained its own after-school tech club. Through FRC 10114’s MATRIX robotics curriculum and resources, the club gained a clear pathway into robotics competition—going on to rally neighboring elementary teams to join in and compete at events we host, turning one school club into a cross-campus nest.',
    },
    pullQuote: {
      zh: '「當一個社團開始帶著鄰近學校一起上賽場，一顆種子就長成了一座新巢。」',
      en: '"When one club brings neighboring schools onto the field together, a single spark becomes a new nest."',
    },
    layoutVariant: 'standard',
    coverPhoto: xinyiPhotos[0],
    photos: xinyiPhotos,
  },
  {
    id: 'xindian',
    indexLabel: '02',
    school: { zh: '新店國小', en: 'Xindian Elementary' },
    modeTag: { zh: '創客課程改版', en: 'Maker Curriculum Adaptation' },
    eyebrow: 'FIELD REPORT 02 · XINDIAN ELEMENTARY',
    title: {
      zh: '把翻轉燈帶回教室，延伸出屬於自己的創客新巢',
      en: 'Bringing the Flip Lamp Home—and Reimagining It as Their Own',
    },
    body: {
      zh: '新店國小的創客老師原本就長期深耕校園自造課程。與 FRC 10114 交流後，老師不只將「翻轉燈」課程直接帶回自己的教室授課，更進一步修改結構與雷切圖樣，帶著學生變化出多元款式，讓同一套教案在原校落地生根，發展出獨具特色的自主新巢。',
      en: 'Already deeply committed to school maker education, the teacher at Xindian Elementary took our Flip Lamp workshop straight back to the classroom after connecting with FRC 10114—adapting the curriculum and laser-cut designs into fresh variations so students could build a self-sustaining nest of their own.',
    },
    pullQuote: {
      zh: '「最好的推廣不是照本宣科，而是讓老師把課程帶回教室，改出屬於自己的模樣。」',
      en: '"The strongest outreach isn’t replication—it’s empowering teachers to bring a lesson home and make it their own."',
    },
    layoutVariant: 'mirrored',
    coverPhoto: xindianPhotos[0],
    photos: xindianPhotos,
  },
];

export const NEW_NESTS_HERO_IMAGE = xindian0464;
