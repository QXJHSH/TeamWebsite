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
const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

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

  const isTemplateOnly =
    enDoc.content.includes('Content coming soon.') && !heroImage;

  return {
    folderName,
    order,
    slug,
    title: makeBilingual(enData.title || stripOrderPrefix(folderName), zhData.title),
    subtitle: makeBilingual(enData.subtitle || '', zhData.subtitle),
    cardDescription: makeBilingual(enData.cardDescription || enData.subtitle || '', zhData.cardDescription),
    bodyHtml: makeBilingual(enHtml, zhHtmlRaw),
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
  icon: string;
  photo: ImpactPhotoSlot;
}

export interface ImpactStage {
  number: string;
  enTitle: string;
  zhTag: string;
  summary: string;
  photo: ImpactPhotoSlot;
  items: ImpactStageSubItem[];
}

export interface ImpactProgramCard {
  slug: string;
  title: string;
  enTitle: string;
  description: string;
}

export interface ImpactMetricZh {
  label: string;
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
  metrics: ImpactMetricZh[];
  stagesSectionEyebrow: string;
  stagesSectionTitle: string;
  stagesSectionSubtitle: string;
  stages: ImpactStage[];
  programsSectionEyebrow: string;
  programsSectionTitle: string;
  programsSectionSubtitle: string;
  programsCtaLabel: string;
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
        value: Number(m?.value ?? 0),
        suffix: typeof m?.suffix === 'string' ? m.suffix : '',
      }))
    : [];

  const stages: ImpactStage[] = Array.isArray(d.stages)
    ? d.stages.map((s: any) => ({
        number: String(s?.number ?? ''),
        enTitle: String(s?.enTitle ?? ''),
        zhTag: String(s?.zhTag ?? ''),
        summary: String(s?.summary ?? ''),
        photo: resolveSlot(s?.image),
        items: Array.isArray(s?.items)
          ? s.items.map((item: any) => ({
              enTitle: String(item?.enTitle ?? ''),
              zhTitle: String(item?.zhTitle ?? ''),
              description: String(item?.description ?? ''),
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
    metrics,
    stagesSectionEyebrow: String(d.stagesSectionEyebrow ?? ''),
    stagesSectionTitle: String(d.stagesSectionTitle ?? ''),
    stagesSectionSubtitle: String(d.stagesSectionSubtitle ?? ''),
    stages,
    programsSectionEyebrow: String(d.programsSectionEyebrow ?? ''),
    programsSectionTitle: String(d.programsSectionTitle ?? ''),
    programsSectionSubtitle: String(d.programsSectionSubtitle ?? ''),
    programsCtaLabel: String(d.programsCtaLabel ?? ''),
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

export function getStudentCampsZhData(): StudentCampsZhData {
  const relFolder = '01_Impact/01_學生營隊';
  const fullFolder = path.join(CONTENT_ROOT, relFolder);
  const zhDoc = readMarkdownFile(path.join(fullFolder, 'zh.md')) ?? { data: {}, content: '' };
  const d = zhDoc.data;

  const resolveSlot = (subRelFolder: string, filename: string): ImpactPhotoSlot => ({
    filename,
    image: filename ? resolveImage(subRelFolder, filename) : null,
  });

  const heroPhotosDir = path.join(fullFolder, '照片');
  const heroPhotos: ImpactPhotoSlot[] = fs.existsSync(heroPhotosDir)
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

  const activitiesRoot = path.join(fullFolder, '活動');
  const activities: StudentCampActivity[] = [];

  if (fs.existsSync(activitiesRoot)) {
    const actDirs = fs
      .readdirSync(activitiesRoot, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
      .map((entry) => entry.name);

    for (const actFolder of actDirs) {
      const actRel = `${relFolder}/活動/${actFolder}`;
      const actFull = path.join(activitiesRoot, actFolder);
      const actDoc = readMarkdownFile(path.join(actFull, 'zh.md')) ?? { data: {}, content: '' };
      const ad = actDoc.data;

      const rawDate = String(ad.date ?? '').trim();
      const school = String(ad.school ?? '').trim();
      const name = String(ad.name ?? '').trim();
      const title = school && name ? `${school}｜${name}` : String(ad.title ?? (name || school)).trim();
      const descriptionHtml = actDoc.content ? String(marked.parse(actDoc.content)) : '';

      const actPhotosDir = path.join(actFull, '照片');
      const photos: ImpactPhotoSlot[] = fs.existsSync(actPhotosDir)
        ? fs
            .readdirSync(actPhotosDir)
            .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
            .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
            .map((file) => resolveSlot(actRel, file))
            .filter((slot) => slot.image !== null)
        : [];

      activities.push({
        folderName: actFolder,
        date: rawDate,
        displayDate: formatDotDate(rawDate),
        school,
        name,
        title,
        descriptionHtml,
        photos,
        placeholderLabel: `${actFolder}/照片/01.jpg`,
      });
    }

    // Sort newest to oldest by folder name (YYYYMMDD_名稱)
    activities.sort((a, b) => b.folderName.localeCompare(a.folderName, undefined, { numeric: true }));
  }

  const rawAboutCards = Array.isArray(d.aboutCards) ? d.aboutCards : [];
  const aboutCards: AboutCardItem[] = rawAboutCards.map((item: any) => ({
    title: {
      zh: String(item?.title?.zh ?? '').trim(),
      en: String(item?.title?.en ?? '').trim(),
    },
    body: {
      zh: String(item?.body?.zh ?? '').trim(),
      en: String(item?.body?.en ?? '').trim(),
    },
  }));

  return {
    title: String(d.title ?? '學生營隊'),
    heroTitle: String(d.heroTitle ?? 'Student Camps'),
    subtitle: String(d.subtitle ?? ''),
    heroNote: String(d.heroNote ?? ''),
    heroPhoto: resolveSlot(relFolder, String(d.heroImage ?? 'hero.jpg')),
    heroPhotos,
    sessions: Number(d.sessions ?? 0),
    sessionsSuffix: typeof d.sessionsSuffix === 'string' ? d.sessionsSuffix : '+',
    sessionsLabel: String(d.sessions_label ?? d.sessionsLabel ?? '學生營隊已辦理'),
    introTitle: String(d.introTitle ?? '關於學生營隊'),
    introHtml: zhDoc.content ? String(marked.parse(zhDoc.content)) : '',
    aboutCards,
    galleryTitle: String(d.galleryTitle ?? 'Photo Gallery'),
    gallerySubtitle: String(d.gallerySubtitle ?? '活動相簿'),
    emptyGalleryText: String(d.emptyGalleryText ?? '目前尚無活動紀錄。'),
    ctaText: String(d.ctaText ?? ''),
    ctaLink: String(d.ctaLink ?? '/contact-us'),
    activities,
  };
}
