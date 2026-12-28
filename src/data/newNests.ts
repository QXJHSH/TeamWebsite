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
  caption: BilingualCopy;
  widths: number[];
  sizes: string;
}

export type BeatLayout =
  | 'text-left-media-right'
  | 'media-left-text-right'
  | 'wide-then-split'
  | 'text-quote-left-stack-right';

export interface NewNestSection {
  indexLabel: string;
  subhead: BilingualCopy;
  body: BilingualCopy;
  photos: NewNestPhoto[];
  beatLayout: BeatLayout;
  includePullQuote?: boolean;
}

export interface NewNestStory {
  id: string;
  indexLabel: string;
  school: BilingualCopy;
  modeTag: BilingualCopy;
  eyebrow: string;
  title: BilingualCopy;
  pullQuote: BilingualCopy;
  coverPhoto: NewNestPhoto;
  sections: NewNestSection[];
  /** Flat list of all photos across beats (derived automatically for lightbox) */
  photos: NewNestPhoto[];
}

export const NEW_NESTS_INTRO: BilingualCopy = {
  zh: '當一堂課被帶回自己的教室、一個社團開始串聯鄰近學校，影響力就不再只停留在錦和——這就是「從一個巢出發，遍及整片森林」。',
  en: 'When a lesson returns to a new classroom and a single club rallies neighboring schools, impact grows far beyond Jinhe—that is what From One Nest to Many looks like in action.',
};

const xinyi0938Photo: NewNestPhoto = {
  id: 'xinyi-0938',
  src: xinyi0938,
  aspect: '16 / 10',
  objectPosition: '42% 38%',
  caption: {
    zh: '教室螢幕開啟 FRC 10114 教材圖解，帶領學生動手組裝 MATRIX。',
    en: 'Guiding students through hands-on MATRIX assembly with FRC 10114’s online build guide.',
  },
  widths: [480, 760, 1120],
  sizes: '(max-width: 768px) 100vw, 56vw',
};

const xinyi0910Photo: NewNestPhoto = {
  id: 'xinyi-0910',
  src: xinyi0910,
  aspect: '4 / 5',
  objectPosition: '40% 35%',
  caption: {
    zh: '桌邊分組討論機構零件，陪伴孩子跨出第一步。',
    en: 'Hands-on table mentoring as students work through their first mechanisms.',
  },
  widths: [360, 600, 880],
  sizes: '(max-width: 768px) 100vw, 28vw',
};

const xinyi0899Photo: NewNestPhoto = {
  id: 'xinyi-0899',
  src: xinyi0899,
  aspect: '1 / 1',
  objectPosition: '44% 48%',
  caption: {
    zh: '兩台 MATRIX 機器人在藍墊場地實測對陣，為比賽暖身。',
    en: 'Two MATRIX robots testing head-to-head on the practice mat ahead of competition.',
  },
  widths: [360, 600, 880],
  sizes: '(max-width: 768px) 100vw, 30vw',
};

const xinyi0917Photo: NewNestPhoto = {
  id: 'xinyi-0917',
  src: xinyi0917,
  aspect: '16 / 9',
  objectPosition: '50% 68%',
  caption: {
    zh: '多組團隊同步投入實作，展現串聯周邊國小的共學量能。',
    en: 'Multiple teams building side by side, expanding robotics learning across nearby schools.',
  },
  widths: [640, 1024, 1440, 1920],
  sizes: '(max-width: 768px) 100vw, 92vw',
};

const xindian0394Photo: NewNestPhoto = {
  id: 'xindian-0394',
  src: xindian0394,
  aspect: '3 / 4',
  objectPosition: '34% 55%',
  caption: {
    zh: '教室裡的雷切創客作品展示櫃，見證長期的自造底蘊。',
    en: 'A classroom showcase of laser-cut maker builds reflecting years of hands-on culture.',
  },
  widths: [360, 600, 880],
  sizes: '(max-width: 768px) 100vw, 26vw',
};

const xindian0399Photo: NewNestPhoto = {
  id: 'xindian-0399',
  src: xindian0399,
  aspect: '16 / 7',
  objectPosition: '50% 34%',
  caption: {
    zh: '課堂上從電路通路與斷路講起，帶領全班完成翻轉燈實作。',
    en: 'Walking the class through circuit fundamentals before building their Flip Lamps.',
  },
  widths: [480, 760, 1120],
  sizes: '(max-width: 768px) 100vw, 40vw',
};

const xindian0454Photo: NewNestPhoto = {
  id: 'xindian-0454',
  src: xindian0454,
  aspect: '4 / 3',
  objectPosition: '46% 45%',
  caption: {
    zh: '小組在切割墊上組裝不同花樣的改款翻轉燈木片。',
    en: 'Students assembling varied, customized laser-cut lamp panels at their desks.',
  },
  widths: [480, 760, 1120],
  sizes: '(max-width: 768px) 100vw, 56vw',
};

const xindian0464Photo: NewNestPhoto = {
  id: 'xindian-0464',
  src: xindian0464,
  aspect: '16 / 10',
  objectPosition: '52% 62%',
  caption: {
    zh: '全班與老師高舉點亮的窗花翻轉燈，記錄新巢落地的一刻。',
    en: 'The class holds up their lit custom Flip Lamps, celebrating a new nest taking root.',
  },
  widths: [480, 760, 1120],
  sizes: '(max-width: 768px) 100vw, 56vw',
};

const xindian0459Photo: NewNestPhoto = {
  id: 'xindian-0459',
  src: xindian0459,
  aspect: '4 / 3',
  objectPosition: '50% 42%',
  caption: {
    zh: '看著親手組好的客製翻轉燈成形，成就感寫在臉上。',
    en: 'Smiles as a customized Flip Lamp comes together on the classroom workbench.',
  },
  widths: [420, 680, 960],
  sizes: '(max-width: 768px) 100vw, 42vw',
};

const xinyiSections: NewNestSection[] = [
  {
    indexLabel: '01',
    beatLayout: 'text-left-media-right',
    subhead: {
      zh: '01｜從校內社團出發的科技種子',
      en: '01 · A Tech Spark Growing Inside a School Club',
    },
    body: {
      zh: '信義國小原本就以校內社團的方式，長期陪伴學生接觸科技與動手實作。對孩子來說，熱情一直都在，只是還缺少一套能銜接進階挑戰的系統化課程與明確的實戰目標。',
      en: 'Xinyi Elementary had already built a steady rhythm of hands-on tech learning through its own school club. The students’ curiosity was always there—what they needed next was a structured curriculum and a clear challenge to grow toward.',
    },
    photos: [xinyi0938Photo],
  },
  {
    indexLabel: '02',
    beatLayout: 'media-left-text-right',
    subhead: {
      zh: '02｜導入 MATRIX，找到機器人競賽方向',
      en: '02 · Adopting MATRIX to Find a Path into Competition',
    },
    body: {
      zh: '透過 FRC 10114 推動 MATRIX 機器人課程與線上組裝教材，社團順利找到屬於自己的機器人競賽方向。從螢幕上的零件圖解、桌邊分組討論機構，到把機器人放上藍色場地墊反覆測試，學生一步步累積出上賽場的實力。',
      en: 'By adopting the MATRIX robotics curriculum and build guides shared by FRC 10114, the club found a concrete pathway into robotics competition. From following step-by-step diagrams on screen to mentoring around the workbench and testing head-to-head on the practice mat, students steadily built real competition readiness.',
    },
    photos: [xinyi0910Photo, xinyi0899Photo],
  },
  {
    indexLabel: '03',
    beatLayout: 'wide-then-split',
    subhead: {
      zh: '03｜不只自己上場，更串起周邊國小一起加入',
      en: '03 · Stepping Beyond One Campus to Rally Neighboring Schools',
    },
    body: {
      zh: '最符合新巢精神的，是他們沒有只把資源留在自己校內。社團進一步主動帶動附近更多國小隊伍一起投入練習，並實際組隊參與我們主辦的比賽，讓原本單點的校內社團，長成跨校共學、彼此激盪的機器人社群。',
      en: 'What truly defines a new nest is that the momentum did not stop at one campus. They went on to invite and mentor neighboring elementary teams to join in, bringing multiple schools together to compete at events we host and turning a single club into a neighborhood robotics network.',
    },
    photos: [xinyi0917Photo],
    includePullQuote: true,
  },
];

const xindianSections: NewNestSection[] = [
  {
    indexLabel: '01',
    beatLayout: 'media-left-text-right',
    subhead: {
      zh: '01｜長期深耕校園的創客土壤',
      en: '01 · Deep Maker Roots Already Alive on Campus',
    },
    body: {
      zh: '新店國小的老師長期在校內推動創客與自造活動，教室裡早有滿滿的雷射切割作品與動手做氛圍。這份原本就深厚的教學熱情，讓外部的 STEM 課程資源一進來就能迅速生根。',
      en: 'Long before connecting with our team, the teacher at Xindian Elementary had been cultivating a vibrant maker culture on campus—filling the classroom with laser-cut builds and hands-on exploration. That strong foundation meant new STEM resources could take root right away.',
    },
    photos: [xindian0394Photo, xindian0399Photo],
  },
  {
    indexLabel: '02',
    beatLayout: 'text-left-media-right',
    subhead: {
      zh: '02｜把翻轉燈帶回自己的教室開課',
      en: '02 · Bringing the Flip Lamp Straight Back to the Classroom',
    },
    body: {
      zh: '與 FRC 10114 接觸交流後，老師將「翻轉燈」這類實作課程直接帶回自己的教室授課。從最基礎的電路通路與斷路原理講起，陪著全班學生在切割墊上一步步接線、組裝木片，讓每位孩子都能親手點亮作品。',
      en: 'After connecting with FRC 10114, the teacher brought workshops like the Flip Lamp straight back into everyday classroom lessons. Starting from circuit fundamentals, the entire class worked across their desks wiring LEDs and assembling laser-cut wood panels to light up builds of their own.',
    },
    photos: [xindian0454Photo],
  },
  {
    indexLabel: '03',
    beatLayout: 'text-quote-left-stack-right',
    subhead: {
      zh: '03｜自主改版延伸款式，長出自己的新巢',
      en: '03 · Reimagining the Design to Grow a Nest of Their Own',
    },
    body: {
      zh: '更動人的是，老師沒有只是照本宣科，而是進一步修改課程內容與結構設計，帶著學生變化出更多不同的花樣與款式。當一堂課能依照各校特色繼續演化，這所學校就真正發展出了屬於自己的新巢。',
      en: 'Even more inspiring, the teacher did not simply replicate the original lesson—adapting the curriculum and laser-cut designs so students could create fresh styles and variations. When a workshop evolves to fit a school’s own voice, a new nest has truly come alive.',
    },
    photos: [xindian0464Photo, xindian0459Photo],
    includePullQuote: true,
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
    pullQuote: {
      zh: '「當一個社團開始帶著鄰近學校一起上賽場，一顆種子就長成了一座新巢。」',
      en: '"When one club brings neighboring schools onto the field together, a single spark becomes a new nest."',
    },
    coverPhoto: xinyi0938Photo,
    sections: xinyiSections,
    photos: xinyiSections.flatMap((s) => s.photos),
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
    pullQuote: {
      zh: '「最好的推廣不是照本宣科，而是讓老師把課程帶回教室，改出屬於自己的模樣。」',
      en: '"The strongest outreach isn’t replication—it’s empowering teachers to bring a lesson home and make it their own."',
    },
    coverPhoto: xindian0464Photo,
    sections: xindianSections,
    photos: xindianSections.flatMap((s) => s.photos),
  },
];

export const NEW_NESTS_HERO_IMAGE = xindian0464;
