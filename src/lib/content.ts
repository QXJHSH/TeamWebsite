import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import type { ImageMetadata } from 'astro';

// Eagerly import all images under /內容 so Astro's <Image /> can optimize them to WebP
const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  '/內容/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true }
);

const CONTENT_ROOT = path.resolve(process.cwd(), '內容');
const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

export interface BilingualText {
  en: string;
  zh: string;
  hasZh: boolean;
}

export interface MetricItem {
  label: BilingualText;
  value: number | string;
  suffix: string;
}

export interface TimelineItem {
  year: string;
  title: BilingualText;
  description: BilingualText;
}

export interface ActivityItem {
  date: string;
  title: BilingualText;
  location: BilingualText;
  description: BilingualText;
}

export interface GalleryPhoto {
  filename: string;
  alt: string;
  image: ImageMetadata;
}

export interface PageContent {
  folderName: string;
  order: number;
  slug: string;
  title: BilingualText;
  subtitle: BilingualText;
  cardDescription: BilingualText;
  bodyHtml: BilingualText;
  heroImage: ImageMetadata | null;
  galleryImages: GalleryPhoto[];
  metrics: MetricItem[];
  highlights: MetricItem[];
  timeline: TimelineItem[];
  activities: ActivityItem[];
  ctaTitle: BilingualText;
  ctaDescription: BilingualText;
  ctaText: BilingualText;
  ctaLink: string;
  ctaPrimaryText: BilingualText;
  ctaPrimaryLink: string;
  ctaSecondaryText: BilingualText;
  ctaSecondaryLink: string;
  isTemplateOnly: boolean;
}

export interface TopicData {
  folderName: string;
  order: number;
  slug: string;
  title: BilingualText;
  subtitle: BilingualText;
  heroImage: ImageMetadata | null;
  isMultiPage: boolean;
  overview: PageContent;
  subpages: PageContent[];
}

function parseOrderPrefix(folderName: string): number {
  const match = folderName.match(/^(\d+)_/);
  return match ? parseInt(match[1], 10) : 999;
}

function stripOrderPrefix(folderName: string): string {
  return folderName.replace(/^\d+_/, '');
}

function toSlug(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/&/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function makeBilingual(enVal: unknown, zhVal: unknown): BilingualText {
  const en = typeof enVal === 'string' ? enVal.trim() : '';
  const zhRaw = typeof zhVal === 'string' ? zhVal.trim() : '';
  const hasZh = zhRaw.length > 0;
  return {
    en,
    zh: hasZh ? zhRaw : en,
    hasZh,
  };
}

function readMarkdownFile(filePath: string): { data: Record<string, any>; content: string } | null {
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf-8');
  const parsed = matter(raw);
  return {
    data: parsed.data ?? {},
    content: parsed.content.trim(),
  };
}

function resolveImage(relativeFolderPath: string, filename: string): ImageMetadata | null {
  if (!filename) return null;
  const targetKey = `/內容/${relativeFolderPath}/照片/${filename}`.replace(/\\/g, '/');
  const found = Object.entries(imageModules).find(
    ([key]) => key.toLowerCase() === targetKey.toLowerCase()
  );
  return found ? found[1].default : null;
}

function loadGalleryImages(relativeFolderPath: string, heroFilename: string): GalleryPhoto[] {
  const photosDir = path.join(CONTENT_ROOT, relativeFolderPath, '照片');
  if (!fs.existsSync(photosDir)) return [];

  const files = fs
    .readdirSync(photosDir)
    .filter((file) => {
      const ext = path.extname(file).toLowerCase();
      if (!IMAGE_EXTENSIONS.has(ext)) return false;
      if (heroFilename && file.toLowerCase() === heroFilename.toLowerCase()) return false;
      if (file.toLowerCase().startsWith('hero.')) return false;
      return true;
    })
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const photos: GalleryPhoto[] = [];
  for (const file of files) {
    const img = resolveImage(relativeFolderPath, file);
    if (img) {
      const base = path.basename(file, path.extname(file)).replace(/[-_]+/g, ' ');
      photos.push({
        filename: file,
        alt: base,
        image: img,
      });
    }
  }
  return photos;
}

function mapMetrics(enList: any[] = [], zhList: any[] = []): MetricItem[] {
  if (!Array.isArray(enList)) return [];
  return enList.map((item, idx) => {
    const zhItem = Array.isArray(zhList) ? zhList[idx] : undefined;
    return {
      label: makeBilingual(item?.label ?? '', zhItem?.label ?? ''),
      value: item?.value ?? 0,
      suffix: typeof item?.suffix === 'string' ? item.suffix : '',
    };
  });
}

function mapTimeline(enList: any[] = [], zhList: any[] = []): TimelineItem[] {
  if (!Array.isArray(enList)) return [];
  return enList.map((item, idx) => {
    const zhItem = Array.isArray(zhList) ? zhList[idx] : undefined;
    return {
      year: String(item?.year ?? ''),
      title: makeBilingual(item?.title ?? '', zhItem?.title ?? ''),
      description: makeBilingual(item?.description ?? '', zhItem?.description ?? ''),
    };
  });
}

function mapActivities(enList: any[] = [], zhList: any[] = []): ActivityItem[] {
  if (!Array.isArray(enList)) return [];
  return enList.map((item, idx) => {
    const zhItem = Array.isArray(zhList) ? zhList[idx] : undefined;
    return {
      date: String(item?.date ?? ''),
      title: makeBilingual(item?.title ?? '', zhItem?.title ?? ''),
      location: makeBilingual(item?.location ?? '', zhItem?.location ?? ''),
      description: makeBilingual(item?.description ?? '', zhItem?.description ?? ''),
    };
  });
}

function loadPageFolder(relativeFolderPath: string, folderName: string): PageContent {
  const fullPath = path.join(CONTENT_ROOT, relativeFolderPath);
  const enDoc = readMarkdownFile(path.join(fullPath, 'en.md')) ?? { data: {}, content: '' };
  const zhDoc = readMarkdownFile(path.join(fullPath, 'zh.md')) ?? { data: {}, content: '' };

  const enData = enDoc.data;
  const zhData = zhDoc.data;

  const order =
    typeof enData.order === 'number' ? enData.order : parseOrderPrefix(folderName);
  const fallbackSlug = toSlug(stripOrderPrefix(folderName)) || 'page';
  const slug =
    typeof enData.slug === 'string' && enData.slug.trim()
      ? enData.slug.trim()
      : fallbackSlug;

  const heroFilename =
    typeof enData.heroImage === 'string' ? enData.heroImage.trim() : 'hero.jpg';
  const heroImage = resolveImage(relativeFolderPath, heroFilename);
  const galleryImages = loadGalleryImages(relativeFolderPath, heroFilename);

  const enHtml = enDoc.content ? String(marked.parse(enDoc.content)) : '';
  const zhHtmlRaw = zhDoc.content ? String(marked.parse(zhDoc.content)) : '';

  const comingSoonZhMap: Record<string, { title: string; subtitle: string }> = {
    team: { title: '團隊', subtitle: '認識 FRC 10114 Phantom Talons 的學生、導師與團隊精神。' },
    sponsor: { title: '贊助我們', subtitle: '與 FRC 10114 一起投資未來的工程師與 STEM 人才。' },
    mechatronics: { title: '機構與電控', subtitle: '精準設計、加工與配線，打造上得了賽場的機器人。' },
    'programming-controls': { title: '程式與控制', subtitle: '自動程序、電腦視覺與靈敏的機器人控制系統。' },
    'marketing-management': { title: '行銷與管理', subtitle: '品牌故事、贊助關係、影音製作與團隊營運。' },
    resource: { title: '資源分享', subtitle: '把我們在自己的巢裡學會的程式、教學與 STEAM 課程分享出去，幫助其他隊伍、學校和老師長出自己的巢，讓巢遍及整片森林。' },
    'contact-us': { title: '聯絡我們', subtitle: 'STEM 推廣合作、贊助洽詢與團隊交流，歡迎與我們聯繫。' },
  };
  const fallbackZh = comingSoonZhMap[slug];
  const resolvedZhTitle = zhData.title || fallbackZh?.title;
  const resolvedZhSubtitle = zhData.subtitle || fallbackZh?.subtitle;
  const resolvedZhHtml =
    zhHtmlRaw || (enDoc.content.includes('Content coming soon.') ? '<p>內容整理中，敬請期待。</p>' : '');

  const isTemplateOnly =
    enDoc.content.includes('Content coming soon.') && !heroImage;

  return {
    folderName,
    order,
    slug,
    title: makeBilingual(enData.title || stripOrderPrefix(folderName), resolvedZhTitle),
    subtitle: makeBilingual(enData.subtitle || '', resolvedZhSubtitle),
    cardDescription: makeBilingual(
      enData.cardDescription || enData.subtitle || '',
      zhData.cardDescription || resolvedZhSubtitle
    ),
    bodyHtml: makeBilingual(enHtml, resolvedZhHtml),
    heroImage,
    galleryImages,
    metrics: mapMetrics(enData.metrics, zhData.metrics),
    highlights: mapMetrics(enData.highlights, zhData.highlights),
    timeline: mapTimeline(enData.timeline, zhData.timeline),
    activities: mapActivities(enData.activities, zhData.activities),
    ctaTitle: makeBilingual(enData.ctaTitle || '', zhData.ctaTitle),
    ctaDescription: makeBilingual(enData.ctaDescription || '', zhData.ctaDescription),
    ctaText: makeBilingual(enData.ctaText || '', zhData.ctaText),
    ctaLink: typeof enData.ctaLink === 'string' ? enData.ctaLink : '/contact-us',
    ctaPrimaryText: makeBilingual(enData.ctaPrimaryText || '', zhData.ctaPrimaryText),
    ctaPrimaryLink: typeof enData.ctaPrimaryLink === 'string' ? enData.ctaPrimaryLink : '/impact',
    ctaSecondaryText: makeBilingual(enData.ctaSecondaryText || '', zhData.ctaSecondaryText),
    ctaSecondaryLink: typeof enData.ctaSecondaryLink === 'string' ? enData.ctaSecondaryLink : '/sponsor',
    isTemplateOnly,
  };
}

function getSortedSubdirs(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() &&
        entry.name !== '照片' &&
        !entry.name.startsWith('.') &&
        !entry.name.startsWith('_')
    )
    .map((entry) => entry.name)
    .sort((a, b) => {
      const diff = parseOrderPrefix(a) - parseOrderPrefix(b);
      return diff !== 0 ? diff : a.localeCompare(b, undefined, { numeric: true });
    });
}

export interface BrandAssets {
  logoColor: ImageMetadata | null;
  logoLine: ImageMetadata | null;
  markCircle: ImageMetadata | null;
}

function resolveBrandImage(filename: string): ImageMetadata | null {
  const targetKey = `/內容/_品牌素材/${filename}`.toLowerCase();
  const found = Object.entries(imageModules).find(
    ([key]) => key.toLowerCase() === targetKey
  );
  return found ? found[1].default : null;
}

export function getBrandAssets(): BrandAssets {
  return {
    logoColor: resolveBrandImage('logo-color.png'),
    logoLine: resolveBrandImage('logo-line.png'),
    markCircle: resolveBrandImage('mark-circle.png'),
  };
}

export function getHomeContent(): PageContent {
  return loadPageFolder('00_首頁', '00_首頁');
}

export function getAllTopics(): TopicData[] {
  const rootDirs = getSortedSubdirs(CONTENT_ROOT).filter(
    (name) => /^\d+_/.test(name) && !name.startsWith('00_')
  );

  return rootDirs.map((topicFolder) => {
    const topicPath = path.join(CONTENT_ROOT, topicFolder);
    const hasDirectEn = fs.existsSync(path.join(topicPath, 'en.md'));

    if (hasDirectEn) {
      const page = loadPageFolder(topicFolder, topicFolder);
      return {
        folderName: topicFolder,
        order: parseOrderPrefix(topicFolder),
        slug: page.slug,
        title: page.title,
        subtitle: page.subtitle,
        heroImage: page.heroImage,
        isMultiPage: false,
        overview: page,
        subpages: [],
      };
    }

    const subdirs = getSortedSubdirs(topicPath);
    const pages = subdirs.map((sub) =>
      loadPageFolder(path.join(topicFolder, sub), sub)
    );

    const overview =
      pages.find((p) => p.slug === 'overview' || p.order === 0) ?? pages[0];
    const subpages = pages.filter((p) => p !== overview);

    // Read optional topicTitle / topicSlug from overview's en.md
    const overviewEn = readMarkdownFile(
      path.join(topicPath, overview.folderName, 'en.md')
    );
    const overviewZh = readMarkdownFile(
      path.join(topicPath, overview.folderName, 'zh.md')
    );
    const topicSlug =
      typeof overviewEn?.data.topicSlug === 'string' && overviewEn.data.topicSlug.trim()
        ? overviewEn.data.topicSlug.trim()
        : toSlug(stripOrderPrefix(topicFolder));
    const topicTitle = makeBilingual(
      overviewEn?.data.topicTitle || stripOrderPrefix(topicFolder),
      overviewZh?.data.topicTitle
    );

    return {
      folderName: topicFolder,
      order: parseOrderPrefix(topicFolder),
      slug: topicSlug,
      title: topicTitle,
      subtitle: overview.subtitle,
      heroImage: overview.heroImage,
      isMultiPage: true,
      overview,
      subpages,
    };
  });
}

export function getTopicBySlug(slug: string): TopicData | undefined {
  return getAllTopics().find((t) => t.slug === slug);
}

export interface ImpactPhotoSlot {
  filename: string;
  image: ImageMetadata | null;
}

export interface ImpactStageSubItem {
  enTitle: string;
  zhTitle: string;
  description: string;
  descriptionEn: string;
  icon: string;
  photo: ImpactPhotoSlot;
}

export interface ImpactStage {
  number: string;
  enTitle: string;
  zhTag: string;
  zhTagEn: string;
  summary: string;
  summaryEn: string;
  photo: ImpactPhotoSlot;
  items: ImpactStageSubItem[];
}

export interface ImpactProgramCard {
  slug: string;
  title: string;
  enTitle: string;
  description: string;
  descriptionEn: string;
}

export interface ImpactMetricZh {
  label: string;
  labelEn: string;
  value: number;
  suffix: string;
}

export interface ImpactOverviewZhData {
  eyebrow: string;
  title: string;
  subtitle: string;
  bottomMotto: string;
  heroPhoto: ImpactPhotoSlot;
  heroPhotos: ImpactPhotoSlot[];
  metricsSectionTitle: string;
  metricsSectionTitleEn: string;
  metrics: ImpactMetricZh[];
  stagesSectionEyebrow: string;
  stagesSectionTitle: string;
  stagesSectionTitleEn: string;
  stagesSectionSubtitle: string;
  stagesSectionSubtitleEn: string;
  stages: ImpactStage[];
  programsSectionEyebrow: string;
  programsSectionTitle: string;
  programsSectionTitleEn: string;
  programsSectionSubtitle: string;
  programsSectionSubtitleEn: string;
  programsCtaLabel: string;
  programsCtaLabelEn: string;
  programs: ImpactProgramCard[];
}

export function getImpactOverviewZhData(): ImpactOverviewZhData {
  const relFolder = '01_Impact/00_Overview';
  const zhDoc = readMarkdownFile(path.join(CONTENT_ROOT, relFolder, 'zh.md'));
  const d = zhDoc?.data ?? {};

  const resolveSlot = (filename: unknown): ImpactPhotoSlot => {
    const name = typeof filename === 'string' ? filename.trim() : '';
    return {
      filename: name,
      image: name ? resolveImage(relFolder, name) : null,
    };
  };

  // Scan numbered hero-01, hero-02... images in 照片/ sorted naturally (exclude legacy hero.jpg)
  const photosDir = path.join(CONTENT_ROOT, relFolder, '照片');
  const heroPhotos: ImpactPhotoSlot[] = fs.existsSync(photosDir)
    ? fs
        .readdirSync(photosDir)
        .filter((file) => {
          const ext = path.extname(file).toLowerCase();
          return IMAGE_EXTENSIONS.has(ext) && /^hero-\d+/i.test(file);
        })
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .map((file) => resolveSlot(file))
        .filter((slot) => slot.image !== null)
    : [];

  const metrics: ImpactMetricZh[] = Array.isArray(d.metrics)
    ? d.metrics.map((m: any) => ({
        label: String(m?.label ?? ''),
        labelEn: String(m?.labelEn ?? m?.label ?? ''),
        value: Number(m?.value ?? 0),
        suffix: typeof m?.suffix === 'string' ? m.suffix : '',
      }))
    : [];

  const stages: ImpactStage[] = Array.isArray(d.stages)
    ? d.stages.map((s: any) => ({
        number: String(s?.number ?? ''),
        enTitle: String(s?.enTitle ?? ''),
        zhTag: String(s?.zhTag ?? ''),
        zhTagEn: String(s?.zhTagEn ?? s?.zhTag ?? ''),
        summary: String(s?.summary ?? ''),
        summaryEn: String(s?.summaryEn ?? s?.summary ?? ''),
        photo: resolveSlot(s?.image),
        items: Array.isArray(s?.items)
          ? s.items.map((item: any) => ({
              enTitle: String(item?.enTitle ?? ''),
              zhTitle: String(item?.zhTitle ?? ''),
              description: String(item?.description ?? ''),
              descriptionEn: String(item?.descriptionEn ?? item?.description ?? ''),
              icon: String(item?.icon ?? 'spark'),
              photo: resolveSlot(item?.image),
            }))
          : [],
      }))
    : [];

  const programs: ImpactProgramCard[] = Array.isArray(d.programs)
    ? d.programs.map((p: any) => ({
        slug: String(p?.slug ?? ''),
        title: String(p?.title ?? ''),
        enTitle: String(p?.enTitle ?? ''),
        description: String(p?.description ?? ''),
        descriptionEn: String(p?.descriptionEn ?? p?.description ?? ''),
      }))
    : [];

  return {
    eyebrow: String(d.eyebrow ?? ''),
    title: String(d.title ?? ''),
    subtitle: String(d.subtitle ?? ''),
    bottomMotto: String(d.bottomMotto ?? ''),
    heroPhoto: resolveSlot(d.heroImage ?? 'hero.jpg'),
    heroPhotos,
    metricsSectionTitle: String(d.metricsSectionTitle ?? ''),
    metricsSectionTitleEn: String(d.metricsSectionTitleEn ?? d.metricsSectionTitle ?? ''),
    metrics,
    stagesSectionEyebrow: String(d.stagesSectionEyebrow ?? ''),
    stagesSectionTitle: String(d.stagesSectionTitle ?? ''),
    stagesSectionTitleEn: String(d.stagesSectionTitleEn ?? d.stagesSectionTitle ?? ''),
    stagesSectionSubtitle: String(d.stagesSectionSubtitle ?? ''),
    stagesSectionSubtitleEn: String(d.stagesSectionSubtitleEn ?? d.stagesSectionSubtitle ?? ''),
    stages,
    programsSectionEyebrow: String(d.programsSectionEyebrow ?? ''),
    programsSectionTitle: String(d.programsSectionTitle ?? ''),
    programsSectionTitleEn: String(d.programsSectionTitleEn ?? d.programsSectionTitle ?? ''),
    programsSectionSubtitle: String(d.programsSectionSubtitle ?? ''),
    programsSectionSubtitleEn: String(d.programsSectionSubtitleEn ?? d.programsSectionSubtitle ?? ''),
    programsCtaLabel: String(d.programsCtaLabel ?? ''),
    programsCtaLabelEn: String(d.programsCtaLabelEn ?? d.programsCtaLabel ?? ''),
    programs,
  };
}

export interface StudentCampActivity {
  folderName: string;
  date: string;
  displayDate: string;
  school: string;
  name: string;
  title: string;
  descriptionHtml: string;
  photos: ImpactPhotoSlot[];
  placeholderLabel: string;
}

export interface AboutCardItem {
  title: { zh: string; en: string };
  body: { zh: string; en: string };
}

export interface ProgramAlbumEntry {
  folderName: string;
  metaPrimary: string;
  metaSecondary?: string;
  name: string;
  cover?: string;
  modalTitle: string;
  modalDate: string;
  modalMeta?: string;
  descriptionHtml: string;
  photos: ImpactPhotoSlot[];
  sortKeyPrimary: string;
  sortKeySecondary: string;
}

export interface ProgramPageData {
  title: string;
  heroTitle: string;
  subtitle: { zh: string; en: string };
  heroNote: { zh: string; en: string };
  heroPhotos: ImpactPhotoSlot[];
  sessions: number | null;
  sessionsSuffix: { zh: string; en: string };
  sessionsLabel: { zh: string; en: string };
  introTitle: { zh: string; en: string };
  introHtml: string;
  aboutCards: AboutCardItem[];
  galleryTitle: string;
  gallerySubtitle: { zh: string; en: string };
  emptyGalleryText: { zh: string; en: string };
  ctaText: { zh: string; en: string };
  ctaButtonText: { zh: string; en: string };
  ctaSubtitle: { zh: string; en: string };
  applicationOpen: boolean;
  ctaPausedButtonText: { zh: string; en: string };
  ctaPausedNote: { zh: string; en: string };
  ctaLink: string;
  albums: ProgramAlbumEntry[];
}

export interface StudentCampsZhData {
  title: string;
  heroTitle: string;
  subtitle: string;
  heroNote: string;
  heroPhoto: ImpactPhotoSlot;
  heroPhotos: ImpactPhotoSlot[];
  sessions: number;
  sessionsSuffix: string;
  sessionsLabel: string;
  introTitle: string;
  introHtml: string;
  aboutCards: AboutCardItem[];
  galleryTitle: string;
  gallerySubtitle: string;
  emptyGalleryText: string;
  ctaText: string;
  ctaLink: string;
  activities: StudentCampActivity[];
}

function formatDotDate(raw: string): string {
  return raw.trim().replace(/-/g, '.');
}

function readBiText(val: unknown, fallback = ''): { zh: string; en: string } {
  if (val && typeof val === 'object' && !Array.isArray(val)) {
    const obj = val as Record<string, unknown>;
    return {
      zh: String(obj.zh ?? fallback).trim(),
      en: String(obj.en ?? '').trim(),
    };
  }
  const str = String(val ?? fallback).trim();
  return { zh: str, en: '' };
}

function resolveSlot(subRelFolder: string, filename: string): ImpactPhotoSlot {
  return {
    filename,
    image: filename ? resolveImage(subRelFolder, filename) : null,
  };
}

function readHeroSlides(relFolder: string, fallbackHeroImage: string): ImpactPhotoSlot[] {
  const heroPhotosDir = path.join(CONTENT_ROOT, relFolder, '照片');
  const numbered = fs.existsSync(heroPhotosDir)
    ? fs
        .readdirSync(heroPhotosDir)
        .filter((file) => {
          const ext = path.extname(file).toLowerCase();
          return IMAGE_EXTENSIONS.has(ext) && /^hero-\d+/i.test(file);
        })
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .map((file) => resolveSlot(relFolder, file))
        .filter((slot) => slot.image !== null)
    : [];

  if (numbered.length > 0) return numbered;
  if (fallbackHeroImage) {
    const single = resolveSlot(relFolder, fallbackHeroImage);
    if (single.image !== null) return [single];
  }
  return [];
}

function readAboutCards(raw: unknown): AboutCardItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((item: unknown) => {
    const rec = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
    return {
      title: readBiText(rec.title),
      body: readBiText(rec.body),
    };
  });
}

function readFolderPhotos(subRelFolder: string): ImpactPhotoSlot[] {
  const photosDir = path.join(CONTENT_ROOT, subRelFolder, '照片');
  if (!fs.existsSync(photosDir)) return [];
  return fs
    .readdirSync(photosDir)
    .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => resolveSlot(subRelFolder, file))
    .filter((slot) => slot.image !== null);
}

export type ProgramKind = 'student-camps' | 'teacher-workshops' | 'education-kits' | 'outreach';

export function getProgramPageData(kind: ProgramKind): ProgramPageData {
  const configMap: Record<
    ProgramKind,
    { relFolder: string; itemsSubdir: string; defaultHeroTitle: string; defaultIntroTitle: string }
  > = {
    'student-camps': {
      relFolder: '01_Impact/01_學生營隊',
      itemsSubdir: '活動',
      defaultHeroTitle: 'Student Camps',
      defaultIntroTitle: '關於學生營隊',
    },
    'teacher-workshops': {
      relFolder: '01_Impact/02_教師研習',
      itemsSubdir: '活動',
      defaultHeroTitle: 'Teacher Workshops',
      defaultIntroTitle: '關於教師研習',
    },
    'education-kits': {
      relFolder: '01_Impact/03_教育材料包',
      itemsSubdir: '申請',
      defaultHeroTitle: 'Education Kits',
      defaultIntroTitle: '關於教育材料包',
    },
    'outreach': {
      relFolder: '01_Impact/04_教育推廣',
      itemsSubdir: '活動',
      defaultHeroTitle: 'Outreach',
      defaultIntroTitle: '關於教育推廣',
    },
  };

  const cfg = configMap[kind];
  const fullFolder = path.join(CONTENT_ROOT, cfg.relFolder);
  const zhDoc = readMarkdownFile(path.join(fullFolder, 'zh.md')) ?? { data: {}, content: '' };
  const d = zhDoc.data;

  const heroPhotos = readHeroSlides(cfg.relFolder, String(d.heroImage ?? '').trim());
  const rawSessions = d.sessions;
  const parsedSessions =
    rawSessions === '' || rawSessions === null || rawSessions === undefined
      ? null
      : Number(rawSessions);
  const sessions = parsedSessions !== null && !Number.isNaN(parsedSessions) ? parsedSessions : null;

  const itemsRoot = path.join(fullFolder, cfg.itemsSubdir);
  const albums: ProgramAlbumEntry[] = [];

  if (fs.existsSync(itemsRoot)) {
    const dirs = fs
      .readdirSync(itemsRoot, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
      .map((entry) => entry.name);

    for (const folderName of dirs) {
      const itemRel = `${cfg.relFolder}/${cfg.itemsSubdir}/${folderName}`;
      const itemFull = path.join(itemsRoot, folderName);
      const itemDoc = readMarkdownFile(path.join(itemFull, 'zh.md')) ?? { data: {}, content: '' };
      const id = itemDoc.data;
      const descriptionHtml = itemDoc.content ? String(marked.parse(itemDoc.content)) : '';
      const cover = String(id.cover ?? '').trim();
      const photos = readFolderPhotos(itemRel);

      if (kind === 'education-kits') {
        const year = String(id.year ?? '').trim();
        const school = readBiText(id.school).zh;
        albums.push({
          folderName,
          metaPrimary: year,
          name: school,
          cover: cover || undefined,
          modalTitle: year && school ? `${year}｜${school}` : school || year,
          modalDate: year,
          descriptionHtml,
          photos,
          sortKeyPrimary: year,
          sortKeySecondary: school,
        });
      } else if (kind === 'teacher-workshops' || kind === 'outreach') {
        const rawDate = String(id.date ?? '').trim();
        const displayDate = formatDotDate(rawDate);
        const name = readBiText(id.name).zh || String(id.title ?? '').trim();
        albums.push({
          folderName,
          metaPrimary: displayDate,
          name,
          cover: cover || undefined,
          modalTitle: name,
          modalDate: displayDate,
          descriptionHtml,
          photos,
          sortKeyPrimary: kind === 'outreach' ? folderName : rawDate || folderName,
          sortKeySecondary: folderName,
        });
      } else {
        const rawDate = String(id.date ?? '').trim();
        const displayDate = formatDotDate(rawDate);
        const school = readBiText(id.school).zh;
        const name = readBiText(id.name).zh;
        const title = school && name ? `${school}｜${name}` : String(id.title ?? (name || school)).trim();
        albums.push({
          folderName,
          metaPrimary: displayDate,
          metaSecondary: school,
          name: name || title,
          cover: cover || undefined,
          modalTitle: title,
          modalDate: displayDate,
          modalMeta: school,
          descriptionHtml,
          photos,
          sortKeyPrimary: folderName,
          sortKeySecondary: '',
        });
      }
    }

    if (kind === 'education-kits') {
      albums.sort((a, b) => {
        const yearCmp = b.sortKeyPrimary.localeCompare(a.sortKeyPrimary, undefined, { numeric: true });
        if (yearCmp !== 0) return yearCmp;
        return a.sortKeySecondary.localeCompare(b.sortKeySecondary, 'zh-Hant');
      });
    } else {
      albums.sort((a, b) => b.sortKeyPrimary.localeCompare(a.sortKeyPrimary, undefined, { numeric: true }));
    }
  }

  return {
    title: String(d.title ?? ''),
    heroTitle: String(d.heroTitle ?? cfg.defaultHeroTitle),
    subtitle: readBiText(d.subtitle),
    heroNote: readBiText(d.heroNote),
    heroPhotos,
    sessions,
    sessionsSuffix: readBiText(d.sessionsSuffix, '+'),
    sessionsLabel: readBiText(d.sessionsLabel ?? d.sessions_label),
    introTitle: readBiText(d.introTitle, cfg.defaultIntroTitle),
    introHtml: zhDoc.content ? String(marked.parse(zhDoc.content)) : '',
    aboutCards: readAboutCards(d.aboutCards),
    galleryTitle: String(d.galleryTitle ?? 'Photo Gallery'),
    gallerySubtitle: readBiText(d.gallerySubtitle, '活動相簿'),
    emptyGalleryText: readBiText(d.emptyGalleryText, '目前尚無活動紀錄。'),
    ctaText: readBiText(d.ctaText),
    ctaButtonText: readBiText(d.ctaButtonText),
    ctaSubtitle: readBiText(d.ctaSubtitle),
    applicationOpen: d.applicationOpen !== false,
    ctaPausedButtonText: readBiText(d.ctaPausedButtonText),
    ctaPausedNote: readBiText(d.ctaPausedNote),
    ctaLink: String(d.ctaLink ?? '/contact-us'),
    albums,
  };
}

export interface SponsorLogoItem {
  name: { zh: string; en: string };
  logo: string;
}

export interface SponsorYearGroup {
  year: string;
  items: SponsorLogoItem[];
}

export interface SponsorPageData {
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: { zh: string; en: string };
  heroPhoto: ImpactPhotoSlot;
  whySection: {
    eyebrow: string;
    title: { zh: string; en: string };
    body: { zh: string; en: string };
  };
  fundingSection: {
    eyebrow: string;
    title: { zh: string; en: string };
    cards: AboutCardItem[];
  };
  impactSection: {
    eyebrow: string;
    title: { zh: string; en: string };
    ctaLabel: { zh: string; en: string };
  };
  benefitsSection: {
    eyebrow: string;
    title: { zh: string; en: string };
    subtitle: { zh: string; en: string };
    cards: AboutCardItem[];
  };
  sponsorsSection: {
    eyebrow: string;
    title: { zh: string; en: string };
    subtitle: { zh: string; en: string };
    groups: SponsorYearGroup[];
  };
  wireSection: {
    eyebrow: string;
    title: { zh: string; en: string };
    postOfficeLabel: { zh: string; en: string };
    postOfficeValue: { zh: string; en: string };
    accountNumberLabel: { zh: string; en: string };
    accountNumberValue: string;
    copyLabel: { zh: string; en: string };
    copiedLabel: { zh: string; en: string };
    noteLabel: { zh: string; en: string };
    noteText: { zh: string; en: string };
    formUrl: string;
    formLabel: { zh: string; en: string };
  };
  ctaSection: {
    eyebrow: string;
    title: { zh: string; en: string };
    body: { zh: string; en: string };
    email: string;
    emailButtonLabel: { zh: string; en: string };
    pdfButtonLabel: { zh: string; en: string };
    hasProposalPdf: boolean;
  };
}

export function getSponsorPageData(): SponsorPageData {
  const relFolder = '07_Sponsor';
  const zhDoc = readMarkdownFile(path.join(CONTENT_ROOT, relFolder, 'zh.md')) ?? {
    data: {},
    content: '',
  };
  const d = zhDoc.data;
  const heroFilename = String(d.heroImage ?? 'hero.jpg').trim() || 'hero.jpg';
  const heroPhoto: ImpactPhotoSlot = {
    filename: heroFilename,
    image: resolveImage(relFolder, heroFilename),
  };

  const why = d.whySection ?? {};
  const funding = d.fundingSection ?? {};
  const impact = d.impactSection ?? {};
  const benefits = d.benefitsSection ?? {};
  const sponsors = d.sponsorsSection ?? {};
  const wire = d.wireSection ?? {};
  const cta = d.ctaSection ?? {};

  const groups: SponsorYearGroup[] = Array.isArray(sponsors.groups)
    ? sponsors.groups.map((g: any) => ({
        year: String(g?.year ?? ''),
        items: Array.isArray(g?.items)
          ? g.items.map((item: any) => ({
              name: readBiText(item?.name),
              logo: String(item?.logo ?? ''),
            }))
          : [],
      }))
    : [];

  const pdfPath = path.resolve(process.cwd(), 'public/files/sponsor-proposal.pdf');

  return {
    eyebrow: String(d.eyebrow ?? 'SUPPORT US'),
    heroTitle: String(d.heroTitle ?? 'Help Us Build More Nests'),
    heroSubtitle: readBiText(d.heroSubtitle),
    heroPhoto,
    whySection: {
      eyebrow: String(why.eyebrow ?? 'WHY SUPPORT US'),
      title: readBiText(why.title),
      body: readBiText(why.body),
    },
    fundingSection: {
      eyebrow: String(funding.eyebrow ?? 'WHERE FUNDING GOES'),
      title: readBiText(funding.title),
      cards: readAboutCards(funding.cards),
    },
    impactSection: {
      eyebrow: String(impact.eyebrow ?? 'PROVEN IMPACT'),
      title: readBiText(impact.title),
      ctaLabel: readBiText(impact.ctaLabel),
    },
    benefitsSection: {
      eyebrow: String(benefits.eyebrow ?? 'SPONSORSHIP BENEFITS'),
      title: readBiText(benefits.title),
      subtitle: readBiText(benefits.subtitle),
      cards: readAboutCards(benefits.cards),
    },
    sponsorsSection: {
      eyebrow: String(sponsors.eyebrow ?? 'PAST & CURRENT SPONSORS'),
      title: readBiText(sponsors.title),
      subtitle: readBiText(sponsors.subtitle),
      groups,
    },
    wireSection: {
      eyebrow: String(wire.eyebrow ?? 'HOW TO DONATE'),
      title: readBiText(wire.title),
      postOfficeLabel: readBiText(wire.postOfficeLabel),
      postOfficeValue: readBiText(wire.postOfficeValue),
      accountNumberLabel: readBiText(wire.accountNumberLabel),
      accountNumberValue: String(wire.accountNumberValue ?? ''),
      copyLabel: readBiText(wire.copyLabel, '複製帳號'),
      copiedLabel: readBiText(wire.copiedLabel, '已複製'),
      noteLabel: readBiText(wire.noteLabel),
      noteText: readBiText(wire.noteText),
      formUrl: String(wire.formUrl ?? ''),
      formLabel: readBiText(wire.formLabel),
    },
    ctaSection: {
      eyebrow: String(cta.eyebrow ?? 'PARTNER WITH US'),
      title: readBiText(cta.title),
      body: readBiText(cta.body),
      email: String(cta.email ?? ''),
      emailButtonLabel: readBiText(cta.emailButtonLabel),
      pdfButtonLabel: readBiText(cta.pdfButtonLabel),
      hasProposalPdf: fs.existsSync(pdfPath),
    },
  };
}

export interface TeamPageData {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: { zh: string; en: string };
    photo: ImpactPhotoSlot;
  };
  story: {
    eyebrow: string;
    title: { zh: string; en: string };
    body: { zh: string; en: string };
    groupPhoto: ImpactPhotoSlot;
    teamStructure: {
      eyebrow: string;
      title: { zh: string; en: string };
      intro: { zh: string; en: string };
    };
  };
  subteams: Array<{
    key: string;
    name: { zh: string; en: string };
    intro: { zh: string; en: string };
    points: Array<{ zh: string; en: string }>;
    photo: ImpactPhotoSlot;
  }>;
  seasonTimeline: {
    eyebrow: string;
    title: { zh: string; en: string };
    intro: { zh: string; en: string };
    weekly: {
      title: { zh: string; en: string };
      description: { zh: string; en: string };
      items: Array<{ title: { zh: string; en: string }; text: { zh: string; en: string } }>;
    };
    phases: Array<{
      key: string;
      months: { zh: string; en: string };
      title: { zh: string; en: string };
      description: { zh: string; en: string };
      bullets: Array<{ zh: string; en: string }>;
    }>;
  };
  facility: {
    eyebrow: string;
    title: { zh: string; en: string };
    intro: { zh: string; en: string };
    areas: Array<{ title: { zh: string; en: string }; text: { zh: string; en: string } }>;
    photos: Array<{
      slot: ImpactPhotoSlot;
      category: { zh: string; en: string };
      caption: { zh: string; en: string };
    }>;
  };
  leadership: {
    eyebrow: string;
    title: { zh: string; en: string };
    intro: { zh: string; en: string };
    groups: Array<{
      name: { zh: string; en: string };
      role: { zh: string; en: string };
      training: { zh: string; en: string };
    }>;
  };
  competitionHistory: {
    eyebrow: string;
    title: { zh: string; en: string };
    intro: { zh: string; en: string };
    rows: Array<{
      year: string;
      events: { zh: string; en: string };
      photo: ImpactPhotoSlot;
    }>;
  };
  whatIsFRC: {
    eyebrow: string;
    title: { zh: string; en: string };
    body: { zh: string; en: string };
    videoCaption: { zh: string; en: string };
    videoId: string;
    videoUrl: string;
  };
  cta: {
    title: string;
    sloganZh: string;
    description: { zh: string; en: string };
    buttons: Array<{ label: { zh: string; en: string }; href: string }>;
  };
}

export function getTeamPageData(): TeamPageData {
  const relFolder = '02_Team';
  const zhDoc = readMarkdownFile(path.join(CONTENT_ROOT, relFolder, 'zh.md')) ?? {
    data: {},
    content: '',
  };
  const enDoc = readMarkdownFile(path.join(CONTENT_ROOT, relFolder, 'en.md')) ?? {
    data: {},
    content: '',
  };
  const zd = zhDoc.data;
  const ed = enDoc.data;

  const slot = (filename: unknown): ImpactPhotoSlot => {
    const name = typeof filename === 'string' ? filename.trim() : '';
    return { filename: name, image: name ? resolveImage(relFolder, name) : null };
  };

  const bi = (zVal: unknown, eVal: unknown): { zh: string; en: string } => ({
    zh: typeof zVal === 'string' ? zVal.trim() : '',
    en: typeof eVal === 'string' ? eVal.trim() : '',
  });

  const zHero = zd.hero ?? {};
  const eHero = ed.hero ?? {};
  const zStory = zd.story ?? {};
  const eStory = ed.story ?? {};
  const zTs = zStory.teamStructure ?? {};
  const eTs = eStory.teamStructure ?? {};

  const zSubteams = Array.isArray(zd.subteams) ? zd.subteams : [];
  const eSubteams = Array.isArray(ed.subteams) ? ed.subteams : [];
  const subteamPhotos = zd.photos?.subteams ?? {};

  const subteams = zSubteams.map((zs: any, idx: number) => {
    const es = eSubteams[idx] ?? {};
    const zPts = Array.isArray(zs?.points) ? zs.points : [];
    const ePts = Array.isArray(es?.points) ? es.points : [];
    const key = String(zs?.key ?? '');
    return {
      key,
      name: bi(zs?.name, es?.name),
      intro: bi(zs?.intro, es?.intro),
      points: zPts.map((zp: unknown, pIdx: number) => bi(zp, ePts[pIdx])),
      photo: slot(subteamPhotos[key] ?? `組別/${key}.jpg`),
    };
  });

  const zTl = zd.seasonTimeline ?? {};
  const eTl = ed.seasonTimeline ?? {};
  const zWeekly = zTl.weekly ?? {};
  const eWeekly = eTl.weekly ?? {};
  const zWItems = Array.isArray(zWeekly.items) ? zWeekly.items : [];
  const eWItems = Array.isArray(eWeekly.items) ? eWeekly.items : [];

  const zPhases = Array.isArray(zTl.phases) ? zTl.phases : [];
  const ePhases = Array.isArray(eTl.phases) ? eTl.phases : [];

  const zFac = zd.facility ?? {};
  const eFac = ed.facility ?? {};
  const zAreas = Array.isArray(zFac.areas) ? zFac.areas : [];
  const eAreas = Array.isArray(eFac.areas) ? eFac.areas : [];
  const zFPhotos = Array.isArray(zFac.photos) ? zFac.photos : [];
  const eFPhotos = Array.isArray(eFac.photos) ? eFac.photos : [];

  const zLead = zd.leadership ?? {};
  const eLead = ed.leadership ?? {};
  const zGroups = Array.isArray(zLead.groups) ? zLead.groups : [];
  const eGroups = Array.isArray(eLead.groups) ? eLead.groups : [];

  const zComp = zd.competitionHistory ?? {};
  const eComp = ed.competitionHistory ?? {};
  const zRows = Array.isArray(zComp.rows) ? zComp.rows : [];
  const eRows = Array.isArray(eComp.rows) ? eComp.rows : [];
  const compPhotos = zd.photos?.competition ?? {};

  const zFrc = zd.whatIsFRC ?? {};
  const eFrc = ed.whatIsFRC ?? {};
  const zCta = zd.cta ?? {};
  const eCta = ed.cta ?? {};
  const zBtns = Array.isArray(zCta.buttons) ? zCta.buttons : [];
  const eBtns = Array.isArray(eCta.buttons) ? eCta.buttons : [];

  return {
    hero: {
      eyebrow: String(eHero.eyebrow ?? zHero.eyebrow ?? 'FRC 10114 · TEAM'),
      title: String(eHero.title ?? zHero.title ?? 'Team'),
      subtitle: bi(zHero.subtitle ?? zd.subtitle, eHero.subtitle ?? ed.subtitle),
      photo: slot(zd.photos?.hero ?? zd.heroImage ?? 'hero.jpg'),
    },
    story: {
      eyebrow: String(eStory.eyebrow ?? zStory.eyebrow ?? 'ABOUT FRC 10114'),
      title: bi(zStory.title, eStory.title),
      body: bi(zStory.body, eStory.body),
      groupPhoto: slot(zd.photos?.teamGroup ?? 'team-group.jpg'),
      teamStructure: {
        eyebrow: String(eTs.eyebrow ?? zTs.eyebrow ?? 'TEAM STRUCTURE'),
        title: bi(zTs.title, eTs.title),
        intro: bi(zTs.intro, eTs.intro),
      },
    },
    subteams,
    seasonTimeline: {
      eyebrow: String(eTl.eyebrow ?? zTl.eyebrow ?? 'PROJECT TIMELINE'),
      title: bi(zTl.title, eTl.title),
      intro: bi(zTl.intro, eTl.intro),
      weekly: {
        title: bi(zWeekly.title, eWeekly.title),
        description: bi(zWeekly.description, eWeekly.description),
        items: zWItems.map((zi: any, i: number) => ({
          title: bi(zi?.title, eWItems[i]?.title),
          text: bi(zi?.text, eWItems[i]?.text),
        })),
      },
      phases: zPhases.map((zp: any, i: number) => {
        const ep = ePhases[i] ?? {};
        const zB = Array.isArray(zp?.bullets) ? zp.bullets : [];
        const eB = Array.isArray(ep?.bullets) ? ep.bullets : [];
        return {
          key: String(zp?.key ?? ''),
          months: bi(zp?.months, ep?.months),
          title: bi(zp?.title, ep?.title),
          description: bi(zp?.description, ep?.description),
          bullets: zB.map((b: unknown, biIdx: number) => bi(b, eB[biIdx])),
        };
      }),
    },
    facility: {
      eyebrow: String(eFac.eyebrow ?? zFac.eyebrow ?? 'ENVIRONMENT OVERVIEW'),
      title: bi(zFac.title, eFac.title),
      intro: bi(zFac.intro, eFac.intro),
      areas: zAreas.map((za: any, i: number) => ({
        title: bi(za?.title, eAreas[i]?.title),
        text: bi(za?.text, eAreas[i]?.text),
      })),
      photos: zFPhotos.map((zp: any, i: number) => ({
        slot: slot(zp?.file),
        category: bi(zp?.category, eFPhotos[i]?.category),
        caption: bi(zp?.caption, eFPhotos[i]?.caption),
      })),
    },
    leadership: {
      eyebrow: String(eLead.eyebrow ?? zLead.eyebrow ?? 'STUDENT LEADERSHIP'),
      title: bi(zLead.title, eLead.title),
      intro: bi(zLead.intro, eLead.intro),
      groups: zGroups.map((zg: any, i: number) => ({
        name: bi(zg?.name, eGroups[i]?.name),
        role: bi(zg?.role, eGroups[i]?.role),
        training: bi(zg?.training, eGroups[i]?.training),
      })),
    },
    competitionHistory: {
      eyebrow: String(eComp.eyebrow ?? zComp.eyebrow ?? 'COMPETITION HISTORY'),
      title: bi(zComp.title, eComp.title),
      intro: bi(zComp.intro, eComp.intro),
      rows: zRows.map((zr: any, i: number) => {
        const yr = String(zr?.year ?? '');
        const er = eRows[i] ?? {};
        return {
          year: yr,
          events: bi(zr?.events, er?.events),
          photo: slot(compPhotos[`y${yr}`] ?? `參賽/${yr}.jpg`),
        };
      }),
    },
    whatIsFRC: {
      eyebrow: String(eFrc.eyebrow ?? zFrc.eyebrow ?? 'WHAT IS FRC'),
      title: bi(zFrc.title, eFrc.title),
      body: bi(zFrc.body, eFrc.body),
      videoCaption: bi(zFrc.videoCaption, eFrc.videoCaption),
      videoId: String(zFrc.videoId ?? eFrc.videoId ?? 'mgHqZmOYk-A'),
      videoUrl: String(zFrc.videoUrl ?? eFrc.videoUrl ?? 'https://www.youtube.com/watch?v=mgHqZmOYk-A'),
    },
    cta: {
      title: String(eCta.title ?? zCta.title ?? 'From One Nest to Many'),
      sloganZh: String(zd.ctaSloganZh ?? '從一個巢出發，遍及整片森林'),
      description: bi(zCta.description, eCta.description),
      buttons: zBtns.map((zb: any, i: number) => ({
        label: bi(zb?.label, eBtns[i]?.label),
        href: String(zb?.href ?? eBtns[i]?.href ?? '/'),
      })),
    },
  };
}

export function getStudentCampsZhData(): StudentCampsZhData {
  const p = getProgramPageData('student-camps');
  return {
    title: p.title || '學生營隊',
    heroTitle: p.heroTitle,
    subtitle: p.subtitle.zh,
    heroNote: p.heroNote.zh,
    heroPhoto: p.heroPhotos[0] ?? { filename: 'hero.jpg', image: null },
    heroPhotos: p.heroPhotos,
    sessions: p.sessions ?? 0,
    sessionsSuffix: p.sessionsSuffix.zh,
    sessionsLabel: p.sessionsLabel.zh || '學生營隊已辦理',
    introTitle: p.introTitle.zh,
    introHtml: p.introHtml,
    aboutCards: p.aboutCards,
    galleryTitle: p.galleryTitle,
    gallerySubtitle: p.gallerySubtitle.zh,
    emptyGalleryText: p.emptyGalleryText.zh,
    ctaText: p.ctaText.zh,
    ctaLink: p.ctaLink,
    activities: p.albums.map((a) => ({
      folderName: a.folderName,
      date: a.modalDate.replace(/\./g, '-'),
      displayDate: a.modalDate,
      school: a.metaSecondary ?? '',
      name: a.name,
      title: a.modalTitle,
      descriptionHtml: a.descriptionHtml,
      photos: a.photos,
      placeholderLabel: `${a.folderName}/照片/01.jpg`,
    })),
  };
}

export interface ResourceCardItem {
  category: { zh: string; en: string };
  title: { zh: string; en: string };
  description: { zh: string; en: string };
  href: string;
  linkLabel: { zh: string; en: string };
  status: string;
  subItems: Array<{ label: { zh: string; en: string }; status: string }>;
}

export interface ResourceSection {
  eyebrow: string;
  title: { zh: string; en: string };
  intro: { zh: string; en: string };
  items: ResourceCardItem[];
}

export interface ResourceInterimCard {
  title: { zh: string; en: string };
  description: { zh: string; en: string };
  href: string;
}

export interface ResourcePageData {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: { zh: string; en: string };
    photo: ImpactPhotoSlot;
  };
  interim: {
    description: { zh: string; en: string };
    cards: ResourceInterimCard[];
  };
  resources: ResourceCardItem[];
  sections: ResourceSection[];
  hasResources: boolean;
  cta: {
    title: string;
    sloganZh: string;
    description: { zh: string; en: string };
    buttons: Array<{ label: { zh: string; en: string }; href: string }>;
  };
}

export function getResourcePageData(): ResourcePageData {
  const relFolder = '03_Resource';
  const zhDoc = readMarkdownFile(path.join(CONTENT_ROOT, relFolder, 'zh.md')) ?? {
    data: {},
    content: '',
  };
  const enDoc = readMarkdownFile(path.join(CONTENT_ROOT, relFolder, 'en.md')) ?? {
    data: {},
    content: '',
  };
  const zd = zhDoc.data;
  const ed = enDoc.data;

  const bi = (zVal: unknown, eVal?: unknown): { zh: string; en: string } => {
    if (zVal && typeof zVal === 'object' && !Array.isArray(zVal)) {
      const rec = zVal as Record<string, unknown>;
      const zh = typeof rec.zh === 'string' ? rec.zh.trim() : '';
      const en = typeof rec.en === 'string' ? rec.en.trim() : '';
      return { zh: zh || en, en: en || zh };
    }
    const zh = typeof zVal === 'string' ? zVal.trim() : '';
    const en = typeof eVal === 'string' ? eVal.trim() : '';
    return { zh: zh || en, en: en || zh };
  };

  const heroFilename =
    String(zd.photos?.hero ?? zd.heroImage ?? ed.heroImage ?? 'hero.jpg').trim() || 'hero.jpg';
  const ownHeroImg = resolveImage(relFolder, heroFilename);
  const heroPhoto: ImpactPhotoSlot = ownHeroImg
    ? { filename: heroFilename, image: ownHeroImg }
    : {
        filename: '設備/02-laser-cutter.jpg',
        image: resolveImage('02_Team', '設備/02-laser-cutter.jpg'),
      };

  const zHero = zd.hero ?? {};
  const eHero = ed.hero ?? {};

  const parseSubItems = (zRaw: unknown, eRaw: unknown) => {
    const zArr = Array.isArray(zRaw) ? zRaw : [];
    const eArr = Array.isArray(eRaw) ? eRaw : [];
    const len = Math.max(zArr.length, eArr.length);
    const out: Array<{ label: { zh: string; en: string }; status: string }> = [];
    for (let i = 0; i < len; i++) {
      const zi = zArr[i];
      const ei = eArr[i];
      if (typeof zi === 'string' || typeof ei === 'string') {
        const label = bi(zi, ei);
        if (label.zh || label.en) out.push({ label, status: '' });
      } else if ((zi && typeof zi === 'object') || (ei && typeof ei === 'object')) {
        const zObj = (zi && typeof zi === 'object' ? zi : {}) as Record<string, unknown>;
        const eObj = (ei && typeof ei === 'object' ? ei : {}) as Record<string, unknown>;
        const num = String(zObj.number ?? eObj.number ?? '').trim();
        const titleBi = bi(zObj.title ?? zObj.label ?? zObj.zh, eObj.title ?? eObj.label ?? eObj.en);
        const label = num
          ? {
              zh: titleBi.zh ? `${num}. ${titleBi.zh}` : num,
              en: titleBi.en ? `${num}. ${titleBi.en}` : num,
            }
          : titleBi;
        const status = String(zObj.status ?? eObj.status ?? '').trim();
        if (label.zh || label.en) out.push({ label, status });
      }
    }
    return out;
  };

  const parseResourceItems = (zRaw: unknown, eRaw: unknown): ResourceCardItem[] => {
    const zArr = Array.isArray(zRaw) ? zRaw : [];
    const eArr = Array.isArray(eRaw) ? eRaw : [];
    const len = Math.max(zArr.length, eArr.length);
    const items: ResourceCardItem[] = [];
    for (let i = 0; i < len; i++) {
      const zObj = (zArr[i] && typeof zArr[i] === 'object' ? zArr[i] : {}) as Record<string, any>;
      const eMatch =
        zObj.key && eArr.find((x: any) => x && typeof x === 'object' && x.key === zObj.key);
      const eObj = (
        eMatch && typeof eMatch === 'object'
          ? eMatch
          : eArr[i] && typeof eArr[i] === 'object'
            ? eArr[i]
            : {}
      ) as Record<string, any>;

      const title = bi(zObj.title ?? zObj.name, eObj.title ?? eObj.name);
      const description = bi(
        zObj.description ?? zObj.text ?? zObj.body,
        eObj.description ?? eObj.text ?? eObj.body
      );
      if (!title.zh && !title.en && !description.zh && !description.en) continue;

      const category = bi(zObj.category ?? zObj.tag, eObj.category ?? eObj.tag);
      const href = String(zObj.href ?? eObj.href ?? zObj.url ?? eObj.url ?? zObj.link ?? eObj.link ?? '').trim();
      const rawLinkLabel = bi(zObj.linkLabel ?? zObj.ctaLabel, eObj.linkLabel ?? eObj.ctaLabel);
      const linkLabel = {
        zh: rawLinkLabel.zh || '前往查看',
        en: rawLinkLabel.en || 'View Resource',
      };
      const status = String(zObj.status ?? eObj.status ?? '').trim();
      const subItems = parseSubItems(
        zObj.lessons ?? zObj.topics ?? zObj.items,
        eObj.lessons ?? eObj.topics ?? eObj.items
      );

      items.push({ category, title, description, href, linkLabel, status, subItems });
    }
    return items;
  };

  const resources = parseResourceItems(zd.resources, ed.resources);

  const sections: ResourceSection[] = [];
  const zRawSections = zd.resourceSections ?? zd.sections ?? zd.categories;
  const eRawSections = ed.resourceSections ?? ed.sections ?? ed.categories;
  if (Array.isArray(zRawSections) || Array.isArray(eRawSections)) {
    const zSecArr = Array.isArray(zRawSections) ? zRawSections : [];
    const eSecArr = Array.isArray(eRawSections) ? eRawSections : [];
    const len = Math.max(zSecArr.length, eSecArr.length);
    for (let i = 0; i < len; i++) {
      const zs = (zSecArr[i] && typeof zSecArr[i] === 'object' ? zSecArr[i] : {}) as Record<string, any>;
      const es = (eSecArr[i] && typeof eSecArr[i] === 'object' ? eSecArr[i] : {}) as Record<string, any>;
      const items = parseResourceItems(zs.items ?? zs.resources, es.items ?? es.resources);
      if (items.length === 0) continue;
      sections.push({
        eyebrow: String(es.eyebrow ?? zs.eyebrow ?? 'RESOURCE'),
        title: bi(zs.title, es.title),
        intro: bi(zs.intro ?? zs.description, es.intro ?? es.description),
        items,
      });
    }
  }

  // Also support named resource section blocks (e.g. openSource, programmingTutorials, mechatronicsGuides, steamResources)
  const namedSectionKeys = ['openSource', 'programmingTutorials', 'mechatronicsGuides', 'steamResources'] as const;
  for (const key of namedSectionKeys) {
    const zs = (zd[key] && typeof zd[key] === 'object' ? zd[key] : null) as Record<string, any> | null;
    const es = (ed[key] && typeof ed[key] === 'object' ? ed[key] : null) as Record<string, any> | null;
    if (!zs && !es) continue;

    let items = parseResourceItems(zs?.items, es?.items);
    if (items.length === 0 && (zs?.body || es?.body)) {
      const firstBtnZ = Array.isArray(zs?.buttons) ? zs.buttons[0] : undefined;
      const firstBtnE = Array.isArray(es?.buttons) ? es.buttons[0] : undefined;
      const desc = bi(zs?.body, es?.body);
      const note = bi(zs?.note, es?.note);
      const combinedDesc = {
        zh: [desc.zh, note.zh].filter(Boolean).join(' '),
        en: [desc.en, note.en].filter(Boolean).join(' '),
      };
      const btnLabel = bi(firstBtnZ?.label, firstBtnE?.label);
      items = [
        {
          category: { zh: '', en: '' },
          title: bi(zs?.title, es?.title),
          description: combinedDesc,
          href: String(firstBtnZ?.href ?? firstBtnE?.href ?? '').trim(),
          linkLabel: {
            zh: btnLabel.zh || '前往查看',
            en: btnLabel.en || 'View Resource',
          },
          status: '',
          subItems: [],
        },
      ];
    }

    if (items.length > 0) {
      sections.push({
        eyebrow: String(es?.eyebrow ?? zs?.eyebrow ?? 'RESOURCE'),
        title: bi(zs?.title, es?.title),
        intro: bi(zs?.intro, es?.intro),
        items,
      });
    }
  }

  const zInterim = zd.interim ?? {};
  const eInterim = ed.interim ?? {};
  const zInterimCards = Array.isArray(zInterim.cards) ? zInterim.cards : [];
  const eInterimCards = Array.isArray(eInterim.cards) ? eInterim.cards : [];
  const defaultInterimCards: ResourceInterimCard[] = [
    {
      title: { zh: '教育材料包', en: 'Education Kits' },
      description: {
        zh: '我們設計並帶進校園的 STEAM 教具與課程。',
        en: "STEAM kits and courses we've designed and brought into classrooms.",
      },
      href: '/impact/education-kits',
    },
    {
      title: { zh: '認識我們', en: 'Meet the Team' },
      description: {
        zh: '看看我們的巢從哪裡開始。',
        en: 'See where our nest began.',
      },
      href: '/team',
    },
  ];
  const interimCards: ResourceInterimCard[] =
    zInterimCards.length > 0 || eInterimCards.length > 0
      ? Array.from({ length: Math.max(zInterimCards.length, eInterimCards.length) }, (_, i) => ({
          title: bi(zInterimCards[i]?.title, eInterimCards[i]?.title),
          description: bi(zInterimCards[i]?.description, eInterimCards[i]?.description),
          href: String(zInterimCards[i]?.href ?? eInterimCards[i]?.href ?? '/').trim(),
        }))
      : defaultInterimCards;

  const zCta = zd.cta ?? {};
  const eCta = ed.cta ?? {};
  const zBtns = Array.isArray(zCta.buttons) ? zCta.buttons : [];
  const eBtns = Array.isArray(eCta.buttons) ? eCta.buttons : [];
  const defaultButtons = [
    { label: { zh: '我們的影響力', en: 'Our Impact' }, href: '/impact' },
    { label: { zh: '聯絡我們', en: 'Contact Us' }, href: '/contact-us' },
  ];
  const ctaButtons =
    zBtns.length > 0 || eBtns.length > 0
      ? Array.from({ length: Math.max(zBtns.length, eBtns.length) }, (_, i) => ({
          label: bi(zBtns[i]?.label, eBtns[i]?.label),
          href: String(zBtns[i]?.href ?? eBtns[i]?.href ?? '/').trim(),
        }))
      : defaultButtons;

  const defaultSubtitleZh =
    '把我們在自己的巢裡學會的程式、教學與 STEAM 課程分享出去，幫助其他隊伍、學校和老師長出自己的巢，讓巢遍及整片森林。';
  const defaultSubtitleEn =
    'We share the code, lessons, and STEAM courses we learned in our own nest, helping other teams, schools, and teachers grow nests of their own, so nests spread across the whole forest.';
  const defaultInterimDescZh =
    '我們正在整理在自己的巢裡累積的程式、教學與課程，準備分享給更多隊伍與學校，讓巢遍及整片森林。在那之前，歡迎先看看這些內容。';
  const defaultInterimDescEn =
    "We're organizing the code, tutorials, and courses we've built in our own nest to share with more teams and schools, so nests can spread across the whole forest. In the meantime, start here.";

  return {
    hero: {
      eyebrow: String(eHero.eyebrow ?? zHero.eyebrow ?? 'FRC 10114 · RESOURCE'),
      title: String(eHero.title ?? zHero.title ?? 'Resource'),
      subtitle: {
        zh: String(zHero.subtitle ?? zd.subtitle ?? defaultSubtitleZh).trim() || defaultSubtitleZh,
        en: String(eHero.subtitle ?? ed.subtitle ?? defaultSubtitleEn).trim() || defaultSubtitleEn,
      },
      photo: heroPhoto,
    },
    interim: {
      description: {
        zh: String(zInterim.description ?? defaultInterimDescZh).trim() || defaultInterimDescZh,
        en: String(eInterim.description ?? defaultInterimDescEn).trim() || defaultInterimDescEn,
      },
      cards: interimCards,
    },
    resources,
    sections,
    hasResources: resources.length > 0 || sections.some((s) => s.items.length > 0),
    cta: {
      title: String(eCta.title ?? zCta.title ?? 'From One Nest to Many'),
      sloganZh: String(zd.ctaSloganZh ?? '從一個巢出發，遍及整片森林'),
      description: {
        zh:
          String(zCta.description ?? '').trim() ||
          '資源分享出去，巢就能在更多地方長出來。歡迎看看我們走過的路，或與我們聯繫，一起讓巢遍及整片森林。',
        en:
          String(eCta.description ?? '').trim() ||
          'When resources are shared, nests can grow in more places. Explore our impact, or get in touch, and help us spread nests across the whole forest.',
      },
      buttons: ctaButtons,
    },
  };
}
