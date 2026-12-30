import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import type { ImageMetadata } from 'astro';
import studentCampCardsRaw from '../data/student-camp-cards.json';
import programCardTranslationsRaw from '../data/program-card-translations.json';

interface StudentCampCardTypeEntry {
  tag: { zh: string; en: string };
  desc: { zh: string; en: string };
}

interface StudentCampCardAlbumEntry {
  desc: { zh: string; en: string };
}

interface StudentCampCardsConfig {
  types: Record<string, StudentCampCardTypeEntry>;
  albums?: Record<string, StudentCampCardAlbumEntry>;
  schools: Record<string, string>;
}

const studentCampCards = studentCampCardsRaw as unknown as StudentCampCardsConfig;
const programCardTranslations = programCardTranslationsRaw as Record<string, Record<string, { en: string }>>;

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

export function resolveContentImage(relativePathFromContent: string): ImageMetadata | null {
  if (!relativePathFromContent) return null;
  const cleaned = relativePathFromContent.replace(/\\/g, '/').replace(/^\/+/, '');
  const targetKey = `/內容/${cleaned}`;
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
    mechatronics: { title: '機電整合組', subtitle: '精準設計、加工與配線，打造上得了賽場的機器人。' },
    'programming-controls': { title: '程式控制組', subtitle: '自動模式、電腦視覺與靈敏的機器人控制系統。' },
    'marketing-management': { title: '行銷管理組', subtitle: '品牌故事、贊助關係、影音製作與團隊營運。' },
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

export interface ProgramAlbumCard {
  tagZh: string;
  tagEn: string;
  descZh: string;
  descEn: string;
  schoolEn: string;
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
  hosted?: boolean;
  card?: ProgramAlbumCard;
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
      const cleanedContent = itemDoc.content
        .replace(/^[（(]\s*待補[^）)]*[）)]\s*$/gm, '')
        .trim();
      const normalizeBrandTerms = (s: string): string =>
        s.replace(/\bMatrix\b/g, 'MATRIX').replace(/\bLego\b/g, 'LEGO');
      const descriptionHtml = cleanedContent ? String(marked.parse(normalizeBrandTerms(cleanedContent))) : '';
      const cover = String(id.cover ?? '').trim();
      const photos = readFolderPhotos(itemRel);

      if (kind === 'education-kits') {
        const year = String(id.year ?? '').trim();
        const school = readBiText(id.school).zh;
        const schoolEn = programCardTranslations['education-kits']?.[folderName]?.en ?? '';
        const card: ProgramAlbumCard | undefined = schoolEn
          ? { tagZh: school, tagEn: schoolEn, descZh: '', descEn: '', schoolEn }
          : undefined;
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
          card,
        });
      } else if (kind === 'teacher-workshops' || kind === 'outreach') {
        const rawDate = String(id.date ?? '').trim();
        const displayDate = formatDotDate(rawDate);
        const name = normalizeBrandTerms(readBiText(id.name).zh || String(id.title ?? '').trim());
        const nameEn = programCardTranslations[kind]?.[folderName]?.en ?? '';
        const card: ProgramAlbumCard | undefined = nameEn
          ? { tagZh: name, tagEn: nameEn, descZh: '', descEn: '', schoolEn: '' }
          : undefined;
        const hosted = id.hosted === true;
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
          hosted: hosted || undefined,
          card,
        });
      } else {
        const rawDate = String(id.date ?? '').trim();
        const displayDate = formatDotDate(rawDate);
        const school = readBiText(id.school).zh;
        const rawName = readBiText(id.name).zh;
        const name = normalizeBrandTerms(rawName);
        const title = normalizeBrandTerms(
          school && name ? `${school}｜${name}` : String(id.title ?? (name || school)).trim()
        );
        const typeEntry = studentCampCards.types?.[rawName] ?? studentCampCards.types?.[name];
        const albumEntry = studentCampCards.albums?.[folderName];
        const schoolEn = studentCampCards.schools?.[school] ?? '';
        const desc = albumEntry?.desc ?? typeEntry?.desc;
        const card: ProgramAlbumCard | undefined = typeEntry || albumEntry
          ? {
              tagZh: typeEntry?.tag?.zh ?? '',
              tagEn: typeEntry?.tag?.en ?? '',
              descZh: desc?.zh ?? '',
              descEn: desc?.en ?? '',
              schoolEn,
            }
          : undefined;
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
          card,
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
  howWeWork: {
    eyebrow: string;
    title: { zh: string; en: string };
    body: { zh: string; en: string };
  };
  subteams: Array<{
    key: string;
    name: { zh: string; en: string };
    intro: { zh: string; en: string };
    points: Array<{
      label: { zh: string; en: string };
      text: { zh: string; en: string };
    }>;
    photo: ImpactPhotoSlot;
  }>;
  sharedTasks: {
    label: { zh: string; en: string };
    text: { zh: string; en: string };
  };
  weeklySchedule: {
    eyebrow: string;
    title: { zh: string; en: string };
    rows: Array<{
      label: { zh: string; en: string };
      title: { zh: string; en: string };
      text: { zh: string; en: string };
    }>;
    note: { zh: string; en: string };
  };
  yearAtGlance: {
    eyebrow: string;
    title: { zh: string; en: string };
    rows: Array<{
      time: { zh: string; en: string };
      title: { zh: string; en: string };
      text: { zh: string; en: string };
    }>;
  };
  trainingPath: {
    eyebrow: string;
    title: { zh: string; en: string };
    groups: Array<{
      name: { zh: string; en: string };
      text: { zh: string; en: string };
    }>;
  };
  expectations: {
    eyebrow: string;
    title: { zh: string; en: string };
    items: Array<{ zh: string; en: string }>;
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
      description: { zh: string; en: string };
    }>;
  };
  competitionHistory: {
    eyebrow: string;
    title: { zh: string; en: string };
    groups: Array<{
      title: { zh: string; en: string };
      rows: Array<{
        year: { zh: string; en: string };
        event: { zh: string; en: string };
        result: { zh: string; en: string };
      }>;
    }>;
  };
  partners: {
    eyebrow: string;
    title: { zh: string; en: string };
    name: { zh: string; en: string };
    body: { zh: string; en: string };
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
  const docFolder = path.join(CONTENT_ROOT, relFolder, '00_Overview');
  const zhDoc = readMarkdownFile(path.join(docFolder, 'zh.md')) ?? {
    data: {},
    content: '',
  };
  const enDoc = readMarkdownFile(path.join(docFolder, 'en.md')) ?? {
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
    zh: typeof zVal === 'string' ? zVal.trim() : typeof zVal === 'number' ? String(zVal) : '',
    en: typeof eVal === 'string' ? eVal.trim() : typeof eVal === 'number' ? String(eVal) : '',
  });

  const zHero = zd.hero ?? {};
  const eHero = ed.hero ?? {};
  const zStory = zd.story ?? {};
  const eStory = ed.story ?? {};
  const zTs = zStory.teamStructure ?? {};
  const eTs = eStory.teamStructure ?? {};

  const zHow = zd.howWeWork ?? {};
  const eHow = ed.howWeWork ?? {};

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
      points: zPts.map((zp: any, pIdx: number) => {
        const ep = ePts[pIdx];
        if (zp && typeof zp === 'object') {
          return {
            label: bi(zp?.label, ep?.label),
            text: bi(zp?.text, ep?.text),
          };
        }
        return {
          label: { zh: '', en: '' },
          text: bi(zp, ep),
        };
      }),
      photo: slot(subteamPhotos[key] ?? `組別/${key}.jpg`),
    };
  });

  const zShared = zd.sharedTasks ?? {};
  const eShared = ed.sharedTasks ?? {};

  const zWeekly = zd.weeklySchedule ?? {};
  const eWeekly = ed.weeklySchedule ?? {};
  const zWeeklyRows = Array.isArray(zWeekly.rows) ? zWeekly.rows : [];
  const eWeeklyRows = Array.isArray(eWeekly.rows) ? eWeekly.rows : [];

  const zYear = zd.yearAtGlance ?? {};
  const eYear = ed.yearAtGlance ?? {};
  const zYearRows = Array.isArray(zYear.rows) ? zYear.rows : [];
  const eYearRows = Array.isArray(eYear.rows) ? eYear.rows : [];

  const zTrain = zd.trainingPath ?? {};
  const eTrain = ed.trainingPath ?? {};
  const zTrainGroups = Array.isArray(zTrain.groups) ? zTrain.groups : [];
  const eTrainGroups = Array.isArray(eTrain.groups) ? eTrain.groups : [];

  const zExp = zd.expectations ?? {};
  const eExp = ed.expectations ?? {};
  const zExpItems = Array.isArray(zExp.items) ? zExp.items : [];
  const eExpItems = Array.isArray(eExp.items) ? eExp.items : [];

  const zFac = zd.facility ?? {};
  const eFac = ed.facility ?? {};
  const zAreas = Array.isArray(zFac.areas) ? zFac.areas : [];
  const eAreas = Array.isArray(eFac.areas) ? eFac.areas : [];
  const zFPhotos = Array.isArray(zFac.photos) ? zFac.photos : [];
  const eFPhotos = Array.isArray(eFac.photos) ? eFac.photos : [];

  const zComp = zd.competitionHistory ?? {};
  const eComp = ed.competitionHistory ?? {};
  const zCompGroups = Array.isArray(zComp.groups) ? zComp.groups : [];
  const eCompGroups = Array.isArray(eComp.groups) ? eComp.groups : [];

  const zPartners = zd.partners ?? {};
  const ePartners = ed.partners ?? {};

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
    howWeWork: {
      eyebrow: String(eHow.eyebrow ?? zHow.eyebrow ?? 'HOW WE WORK'),
      title: bi(zHow.title, eHow.title),
      body: bi(zHow.body, eHow.body),
    },
    subteams,
    sharedTasks: {
      label: bi(zShared.label, eShared.label),
      text: bi(zShared.text, eShared.text),
    },
    weeklySchedule: {
      eyebrow: String(eWeekly.eyebrow ?? zWeekly.eyebrow ?? 'WEEKLY MEETINGS & TRAINING'),
      title: bi(zWeekly.title, eWeekly.title),
      rows: zWeeklyRows.map((zr: any, i: number) => ({
        label: bi(zr?.label, eWeeklyRows[i]?.label),
        title: bi(zr?.title, eWeeklyRows[i]?.title),
        text: bi(zr?.text, eWeeklyRows[i]?.text),
      })),
      note: bi(zWeekly.note, eWeekly.note),
    },
    yearAtGlance: {
      eyebrow: String(eYear.eyebrow ?? zYear.eyebrow ?? 'YEAR AT A GLANCE'),
      title: bi(zYear.title, eYear.title),
      rows: zYearRows.map((zr: any, i: number) => ({
        time: bi(zr?.time, eYearRows[i]?.time),
        title: bi(zr?.title, eYearRows[i]?.title),
        text: bi(zr?.text, eYearRows[i]?.text),
      })),
    },
    trainingPath: {
      eyebrow: String(eTrain.eyebrow ?? zTrain.eyebrow ?? 'TRAINING PATH'),
      title: bi(zTrain.title, eTrain.title),
      groups: zTrainGroups.map((zg: any, i: number) => ({
        name: bi(zg?.name, eTrainGroups[i]?.name),
        text: bi(zg?.text, eTrainGroups[i]?.text),
      })),
    },
    expectations: {
      eyebrow: String(eExp.eyebrow ?? zExp.eyebrow ?? 'TEAM EXPECTATIONS'),
      title: bi(zExp.title, eExp.title),
      items: zExpItems.map((zi: unknown, i: number) => bi(zi, eExpItems[i])),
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
        description: bi(zp?.description, eFPhotos[i]?.description),
      })),
    },
    competitionHistory: {
      eyebrow: String(eComp.eyebrow ?? zComp.eyebrow ?? 'COMPETITION HISTORY'),
      title: bi(zComp.title, eComp.title),
      groups: zCompGroups.map((zg: any, gIdx: number) => {
        const eg = eCompGroups[gIdx] ?? {};
        const zRows = Array.isArray(zg?.rows) ? zg.rows : [];
        const eRows = Array.isArray(eg?.rows) ? eg.rows : [];
        return {
          title: bi(zg?.title, eg?.title),
          rows: zRows.map((zr: any, rIdx: number) => {
            const er = eRows[rIdx] ?? {};
            return {
              year: bi(zr?.year, er?.year ?? zr?.year),
              event: bi(zr?.event, er?.event),
              result: bi(zr?.result, er?.result),
            };
          }),
        };
      }),
    },
    partners: {
      eyebrow: String(ePartners.eyebrow ?? zPartners.eyebrow ?? 'PARTNERS'),
      title: bi(zPartners.title, ePartners.title),
      name: bi(zPartners.name, ePartners.name),
      body: bi(zPartners.body, ePartners.body),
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

export interface ResourceBiText {
  zh: string;
  en: string;
}

export interface ResourceAnchorItem {
  key: string;
  anchor: string;
  label: ResourceBiText;
}

export interface ResourceDownloadItem {
  label: ResourceBiText;
  type: string;
  typeLabel: ResourceBiText;
  url: string;
}

export interface ResourceLessonItem {
  number: string;
  title: ResourceBiText;
  status: string;
  downloads: ResourceDownloadItem[];
}

export interface ResourceFeaturedRepo {
  key: string;
  repo: string;
  url: string;
  language: string;
  tag: ResourceBiText;
  description: ResourceBiText;
}

export interface ResourceLinkButton {
  label: ResourceBiText;
  href: string;
  external: boolean;
}

export interface ResourceCardItem {
  key: string;
  title: ResourceBiText;
  version: ResourceBiText;
  text: ResourceBiText;
  note: ResourceBiText;
  status: string;
  downloads: ResourceDownloadItem[];
  lessons: ResourceLessonItem[];
}

export interface ResourcePageData {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: ResourceBiText;
    photo: ImpactPhotoSlot;
  };
  anchorNav: ResourceAnchorItem[];
  whyShare: {
    eyebrow: string;
    title: ResourceBiText;
    body: ResourceBiText;
  };
  openSource: {
    eyebrow: string;
    anchor: string;
    title: ResourceBiText;
    body: ResourceBiText;
    primaryButton: ResourceLinkButton;
    featuredRepos: ResourceFeaturedRepo[];
    allReposLink: ResourceLinkButton;
  };
  programmingTutorials: {
    eyebrow: string;
    anchor: string;
    title: ResourceBiText;
    intro: ResourceBiText;
    items: ResourceCardItem[];
  };
  mechatronicsGuides: {
    eyebrow: string;
    anchor: string;
    title: ResourceBiText;
    intro: ResourceBiText;
    items: ResourceCardItem[];
  };
  steamResources: {
    eyebrow: string;
    anchor: string;
    title: ResourceBiText;
    intro: ResourceBiText;
    pageLink: {
      label: ResourceBiText;
      href: string;
    };
    items: ResourceCardItem[];
    kitLink: {
      text: ResourceBiText;
      label: ResourceBiText;
      href: string;
    };
  };
  downloadTypes: Record<string, ResourceBiText>;
  cta: {
    title: string;
    sloganZh: string;
    description: ResourceBiText;
    buttons: Array<{ label: ResourceBiText; href: string }>;
  };
}

export function getResourcePageData(): ResourcePageData {
  const relFolder = '03_Resource';
  const docFolder = path.join(CONTENT_ROOT, relFolder, '00_Overview');
  const zhDoc = readMarkdownFile(path.join(docFolder, 'zh.md')) ?? {
    data: {},
    content: '',
  };
  const enDoc = readMarkdownFile(path.join(docFolder, 'en.md')) ?? {
    data: {},
    content: '',
  };
  const zd = zhDoc.data;
  const ed = enDoc.data;

  const bi = (zVal: unknown, eVal?: unknown): ResourceBiText => {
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
    String(
      zd.photos?.hero ?? zd.hero?.heroImage ?? zd.heroImage ?? ed.heroImage ?? 'hero.jpg'
    ).trim() || 'hero.jpg';
  const heroPhoto: ImpactPhotoSlot = {
    filename: heroFilename,
    image: resolveImage(relFolder, heroFilename),
  };

  const zHero = zd.hero ?? {};
  const eHero = ed.hero ?? {};

  // Parse download type labels dictionary
  const zDt = (zd.downloadTypes && typeof zd.downloadTypes === 'object'
    ? zd.downloadTypes
    : {}) as Record<string, unknown>;
  const eDt = (ed.downloadTypes && typeof ed.downloadTypes === 'object'
    ? ed.downloadTypes
    : {}) as Record<string, unknown>;
  const downloadTypes: Record<string, ResourceBiText> = {};
  const dtKeys = new Set([...Object.keys(zDt), ...Object.keys(eDt)]);
  for (const k of dtKeys) {
    downloadTypes[k] = bi(zDt[k], eDt[k]);
  }

  const parseDownloads = (zRaw: unknown, eRaw: unknown): ResourceDownloadItem[] => {
    const zArr = Array.isArray(zRaw) ? zRaw : [];
    const eArr = Array.isArray(eRaw) ? eRaw : [];
    const len = Math.max(zArr.length, eArr.length);
    const out: ResourceDownloadItem[] = [];
    for (let i = 0; i < len; i++) {
      const zObj = (zArr[i] && typeof zArr[i] === 'object' ? zArr[i] : {}) as Record<string, any>;
      const eObj = (eArr[i] && typeof eArr[i] === 'object' ? eArr[i] : {}) as Record<string, any>;
      const label = bi(zObj.label, eObj.label);
      const url = String(zObj.url ?? eObj.url ?? zObj.href ?? eObj.href ?? '').trim();
      const type = String(zObj.type ?? eObj.type ?? '').trim();
      if (!label.zh && !label.en) continue;
      const typeLabel = downloadTypes[type] ?? { zh: type, en: type };
      out.push({ label, type, typeLabel, url });
    }
    return out;
  };

  const parseLessons = (zRaw: unknown, eRaw: unknown): ResourceLessonItem[] => {
    const zArr = Array.isArray(zRaw) ? zRaw : [];
    const eArr = Array.isArray(eRaw) ? eRaw : [];
    const len = Math.max(zArr.length, eArr.length);
    const out: ResourceLessonItem[] = [];
    for (let i = 0; i < len; i++) {
      const zObj = (zArr[i] && typeof zArr[i] === 'object' ? zArr[i] : {}) as Record<string, any>;
      const eMatch =
        zObj.number !== undefined &&
        eArr.find(
          (x: any) => x && typeof x === 'object' && String(x.number) === String(zObj.number)
        );
      const eObj = (
        eMatch && typeof eMatch === 'object'
          ? eMatch
          : eArr[i] && typeof eArr[i] === 'object'
            ? eArr[i]
            : {}
      ) as Record<string, any>;

      const status = String(zObj.status ?? eObj.status ?? '').trim();
      if (status === 'in-progress' || status === 'inProgress') continue;

      const number = String(zObj.number ?? eObj.number ?? '').trim();
      const title = bi(zObj.title, eObj.title);
      if (!title.zh && !title.en) continue;

      const downloads = parseDownloads(zObj.downloads, eObj.downloads);
      out.push({ number, title, status, downloads });
    }
    return out;
  };

  const parseItems = (zRaw: unknown, eRaw: unknown): ResourceCardItem[] => {
    const zArr = Array.isArray(zRaw) ? zRaw : [];
    const eArr = Array.isArray(eRaw) ? eRaw : [];
    const len = Math.max(zArr.length, eArr.length);
    const out: ResourceCardItem[] = [];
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
      const text = bi(
        zObj.text ?? zObj.description ?? zObj.body,
        eObj.text ?? eObj.description ?? eObj.body
      );
      if (!title.zh && !title.en && !text.zh && !text.en) continue;

      out.push({
        key: String(zObj.key ?? eObj.key ?? `item-${i}`).trim(),
        title,
        version: bi(zObj.version, eObj.version),
        text,
        note: bi(zObj.note, eObj.note),
        status: String(zObj.status ?? eObj.status ?? '').trim(),
        downloads: parseDownloads(zObj.downloads, eObj.downloads),
        lessons: parseLessons(zObj.lessons, eObj.lessons),
      });
    }
    return out;
  };

  // Anchor Nav
  const zAnchorArr = Array.isArray(zd.anchorNav) ? zd.anchorNav : [];
  const eAnchorArr = Array.isArray(ed.anchorNav) ? ed.anchorNav : [];
  const anchorNav: ResourceAnchorItem[] = Array.from(
    { length: Math.max(zAnchorArr.length, eAnchorArr.length) },
    (_, i) => {
      const zObj = (zAnchorArr[i] && typeof zAnchorArr[i] === 'object' ? zAnchorArr[i] : {}) as Record<string, any>;
      const eMatch =
        zObj.key && eAnchorArr.find((x: any) => x && typeof x === 'object' && x.key === zObj.key);
      const eObj = (
        eMatch && typeof eMatch === 'object'
          ? eMatch
          : eAnchorArr[i] && typeof eAnchorArr[i] === 'object'
            ? eAnchorArr[i]
            : {}
      ) as Record<string, any>;
      return {
        key: String(zObj.key ?? eObj.key ?? `anchor-${i}`).trim(),
        anchor: String(zObj.anchor ?? eObj.anchor ?? '').trim(),
        label: bi(zObj.label, eObj.label),
      };
    }
  ).filter((item) => item.anchor && (item.label.zh || item.label.en));

  // Why We Share
  const zWhy = zd.whyShare ?? {};
  const eWhy = ed.whyShare ?? {};

  // Open-Source Code
  const zOs = zd.openSource ?? {};
  const eOs = ed.openSource ?? {};
  const zRepos = Array.isArray(zOs.featuredRepos) ? zOs.featuredRepos : [];
  const eRepos = Array.isArray(eOs.featuredRepos) ? eOs.featuredRepos : [];
  const featuredRepos: ResourceFeaturedRepo[] = Array.from(
    { length: Math.max(zRepos.length, eRepos.length) },
    (_, i) => {
      const zObj = (zRepos[i] && typeof zRepos[i] === 'object' ? zRepos[i] : {}) as Record<string, any>;
      const eMatch =
        zObj.key && eRepos.find((x: any) => x && typeof x === 'object' && x.key === zObj.key);
      const eObj = (
        eMatch && typeof eMatch === 'object'
          ? eMatch
          : eRepos[i] && typeof eRepos[i] === 'object'
            ? eRepos[i]
            : {}
      ) as Record<string, any>;
      return {
        key: String(zObj.key ?? eObj.key ?? `repo-${i}`).trim(),
        repo: String(zObj.repo ?? eObj.repo ?? '').trim(),
        url: String(zObj.url ?? eObj.url ?? '').trim(),
        language: String(zObj.language ?? eObj.language ?? '').trim(),
        tag: bi(zObj.tag, eObj.tag),
        description: bi(zObj.description, eObj.description),
      };
    }
  ).filter((r) => r.repo.length > 0);

  const zPrimaryBtn = zOs.primaryButton ?? {};
  const ePrimaryBtn = eOs.primaryButton ?? {};
  const primaryBtnLabel = bi(zPrimaryBtn.label, ePrimaryBtn.label);
  const primaryButton: ResourceLinkButton = {
    label: {
      zh: primaryBtnLabel.zh || 'Visit Our GitHub',
      en: primaryBtnLabel.en || 'Visit Our GitHub',
    },
    href: String(zPrimaryBtn.href ?? ePrimaryBtn.href ?? 'https://github.com/FRC-Team-10114').trim(),
    external: zPrimaryBtn.external !== false,
  };

  const zAllLink = zOs.allReposLink ?? {};
  const eAllLink = eOs.allReposLink ?? {};
  const allLinkLabel = bi(zAllLink.label, eAllLink.label);
  const allReposLink: ResourceLinkButton = {
    label: {
      zh: allLinkLabel.zh || '查看全部 repo',
      en: allLinkLabel.en || 'View all repos',
    },
    href: String(zAllLink.href ?? eAllLink.href ?? 'https://github.com/FRC-Team-10114').trim(),
    external: zAllLink.external !== false,
  };

  // Programming Tutorials
  const zProg = zd.programmingTutorials ?? {};
  const eProg = ed.programmingTutorials ?? {};

  // Mechatronics Guides
  const zMecha = zd.mechatronicsGuides ?? {};
  const eMecha = ed.mechatronicsGuides ?? {};

  // STEAM Course Resources
  const zSteam = zd.steamResources ?? {};
  const eSteam = ed.steamResources ?? {};
  const zPageLink = zSteam.pageLink ?? {};
  const ePageLink = eSteam.pageLink ?? {};
  const pageLinkLabel = bi(zPageLink.label, ePageLink.label);
  const zKit = zSteam.kitLink ?? {};
  const eKit = eSteam.kitLink ?? {};

  // Closing CTA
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

  return {
    hero: {
      eyebrow: String(eHero.eyebrow ?? zHero.eyebrow ?? 'FRC 10114 · RESOURCE'),
      title: String(eHero.title ?? zHero.title ?? 'Resource'),
      subtitle: bi(zHero.subtitle ?? zd.subtitle, eHero.subtitle ?? ed.subtitle),
      photo: heroPhoto,
    },
    anchorNav,
    whyShare: {
      eyebrow: String(eWhy.eyebrow ?? zWhy.eyebrow ?? 'WHY WE SHARE'),
      title: bi(zWhy.title, eWhy.title),
      body: bi(zWhy.body, eWhy.body),
    },
    openSource: {
      eyebrow: String(eOs.eyebrow ?? zOs.eyebrow ?? 'OPEN-SOURCE CODE'),
      anchor: String(zOs.anchor ?? eOs.anchor ?? 'open-source').trim(),
      title: bi(zOs.title, eOs.title),
      body: bi(zOs.body, eOs.body),
      primaryButton,
      featuredRepos,
      allReposLink,
    },
    programmingTutorials: {
      eyebrow: String(eProg.eyebrow ?? zProg.eyebrow ?? 'PROGRAMMING TUTORIALS'),
      anchor: String(zProg.anchor ?? eProg.anchor ?? 'programming-tutorials').trim(),
      title: bi(zProg.title, eProg.title),
      intro: bi(zProg.intro, eProg.intro),
      items: parseItems(zProg.items, eProg.items),
    },
    mechatronicsGuides: {
      eyebrow: String(eMecha.eyebrow ?? zMecha.eyebrow ?? 'MECHATRONICS GUIDES'),
      anchor: String(zMecha.anchor ?? eMecha.anchor ?? 'mechatronics-guides').trim(),
      title: bi(zMecha.title, eMecha.title),
      intro: bi(zMecha.intro, eMecha.intro),
      items: parseItems(zMecha.items, eMecha.items),
    },
    steamResources: {
      eyebrow: String(eSteam.eyebrow ?? zSteam.eyebrow ?? 'STEAM COURSE RESOURCES'),
      anchor: String(zSteam.anchor ?? eSteam.anchor ?? 'steam-courses').trim(),
      title: bi(zSteam.title, eSteam.title),
      intro: bi(zSteam.intro, eSteam.intro),
      pageLink: {
        label: {
          zh: pageLinkLabel.zh || '查看 STEAM 課程',
          en: pageLinkLabel.en || 'Explore STEAM Courses',
        },
        href: String(zPageLink.href ?? ePageLink.href ?? '/steam').trim() || '/steam',
      },
      items: parseItems(zSteam.items, eSteam.items),
      kitLink: {
        text: bi(zKit.text, eKit.text),
        label: bi(zKit.label, eKit.label),
        href: String(zKit.href ?? eKit.href ?? '').trim(),
      },
    },
    downloadTypes,
    cta: {
      title: String(eCta.title ?? zCta.title ?? 'From One Nest to Many'),
      sloganZh: String(zCta.titleZh ?? eCta.titleZh ?? zd.ctaSloganZh ?? '從一個巢出發，遍及整片森林'),
      description: bi(zCta.description, eCta.description),
      buttons: ctaButtons,
    },
  };
}

export interface SteamPathwayStep {
  key: string;
  stage: ResourceBiText;
  name: ResourceBiText;
  text: ResourceBiText;
  photo: ImpactPhotoSlot;
  team: boolean;
}

export interface SteamPathwayPlan {
  label: ResourceBiText;
}

export interface SteamHandsOnItem {
  key: string;
  photo: ImpactPhotoSlot;
  title: ResourceBiText;
  text: ResourceBiText;
  downloads: ResourceDownloadItem[];
}

export interface SteamPageData {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: ResourceBiText;
    photo: ImpactPhotoSlot;
  };
  pathway: {
    eyebrow: string;
    title: ResourceBiText;
    intro: ResourceBiText;
    steps: SteamPathwayStep[];
    teamTag: string;
    audienceTag: ResourceBiText;
    info: ResourceBiText;
    plans: SteamPathwayPlan[];
    downloadsTitle: ResourceBiText;
    downloads: ResourceDownloadItem[];
  };
  handsOn: {
    eyebrow: string;
    title: ResourceBiText;
    intro: ResourceBiText;
    durationTag: ResourceBiText;
    audienceTag: ResourceBiText;
    info: ResourceBiText;
    items: SteamHandsOnItem[];
  };
  kitLink: {
    text: ResourceBiText;
    label: ResourceBiText;
    href: string;
  };
  cta: {
    title: string;
    sloganZh: string;
    description: ResourceBiText;
    buttons: Array<{ label: ResourceBiText; href: string }>;
  };
}

export function getSteamHeroPhoto(): ImageMetadata | null {
  return resolveImage('03_STEAM', 'hero.jpg');
}

export function getSteamPageData(): SteamPageData {
  const relFolder = '03_STEAM';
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

  const bi = (zVal: unknown, eVal?: unknown): ResourceBiText => {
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

  const slot = (filename: unknown): ImpactPhotoSlot => {
    const name = typeof filename === 'string' ? filename.trim() : '';
    return {
      filename: name,
      image: name ? resolveImage(relFolder, name) : null,
    };
  };

  const resourceData = getResourcePageData();
  const steamItemMap = new Map(
    resourceData.steamResources.items.map((item) => [item.key, item])
  );

  // Hero
  const zHero = zd.hero ?? {};
  const eHero = ed.hero ?? {};
  const heroFilename =
    String(
      zHero.heroImage ?? eHero.heroImage ?? zd.heroImage ?? ed.heroImage ?? 'hero.jpg'
    ).trim() || 'hero.jpg';

  // Pathway
  const zPathway = zd.pathway ?? {};
  const ePathway = ed.pathway ?? {};
  const zSteps = Array.isArray(zPathway.steps) ? zPathway.steps : [];
  const eSteps = Array.isArray(ePathway.steps) ? ePathway.steps : [];
  const steps: SteamPathwayStep[] = Array.from(
    { length: Math.max(zSteps.length, eSteps.length) },
    (_, i) => {
      const zObj = (zSteps[i] && typeof zSteps[i] === 'object' ? zSteps[i] : {}) as Record<string, any>;
      const eMatch =
        zObj.key && eSteps.find((x: any) => x && typeof x === 'object' && x.key === zObj.key);
      const eObj = (
        eMatch && typeof eMatch === 'object'
          ? eMatch
          : eSteps[i] && typeof eSteps[i] === 'object'
            ? eSteps[i]
            : {}
      ) as Record<string, any>;
      return {
        key: String(zObj.key ?? eObj.key ?? `step-${i}`).trim(),
        stage: bi(zObj.stage, eObj.stage),
        name: bi(zObj.name, eObj.name),
        text: bi(zObj.text, eObj.text),
        photo: slot(zObj.photo ?? eObj.photo ?? ''),
        team: Boolean(zObj.team ?? eObj.team ?? false),
      };
    }
  );

  const zPlans = Array.isArray(zPathway.plans) ? zPathway.plans : [];
  const ePlans = Array.isArray(ePathway.plans) ? ePathway.plans : [];
  const plans: SteamPathwayPlan[] = Array.from(
    { length: Math.max(zPlans.length, ePlans.length) },
    (_, i) => ({
      label: bi(zPlans[i]?.label, ePlans[i]?.label),
    })
  ).filter((p) => p.label.zh || p.label.en);

  const downloadsFrom = String(
    zPathway.downloadsFrom ?? ePathway.downloadsFrom ?? 'matrix'
  ).trim();
  const pathwayDownloads = steamItemMap.get(downloadsFrom)?.downloads ?? [];

  // Hands-on STEAM
  const zHandsOn = zd.handsOn ?? {};
  const eHandsOn = ed.handsOn ?? {};
  const zHoItems = Array.isArray(zHandsOn.items) ? zHandsOn.items : [];
  const eHoItems = Array.isArray(eHandsOn.items) ? eHandsOn.items : [];
  const handsOnItems: SteamHandsOnItem[] = Array.from(
    { length: Math.max(zHoItems.length, eHoItems.length) },
    (_, i) => {
      const zObj = (zHoItems[i] && typeof zHoItems[i] === 'object' ? zHoItems[i] : {}) as Record<string, any>;
      const eMatch =
        zObj.key && eHoItems.find((x: any) => x && typeof x === 'object' && x.key === zObj.key);
      const eObj = (
        eMatch && typeof eMatch === 'object'
          ? eMatch
          : eHoItems[i] && typeof eHoItems[i] === 'object'
            ? eHoItems[i]
            : {}
      ) as Record<string, any>;
      const key = String(zObj.key ?? eObj.key ?? `handson-${i}`).trim();
      const resItem = steamItemMap.get(key);
      return {
        key,
        photo: slot(zObj.photo ?? eObj.photo ?? ''),
        title: resItem?.title ?? { zh: '', en: '' },
        text: resItem?.text ?? { zh: '', en: '' },
        downloads: resItem?.downloads ?? [],
      };
    }
  ).filter((item) => item.title.zh || item.title.en);

  // Kit Link
  const zKit = zd.kitLink ?? {};
  const eKit = ed.kitLink ?? {};

  // Closing CTA
  const zCta = zd.cta ?? {};
  const eCta = ed.cta ?? {};
  const zBtns = Array.isArray(zCta.buttons) ? zCta.buttons : [];
  const eBtns = Array.isArray(eCta.buttons) ? eCta.buttons : [];
  const defaultButtons = [
    { label: { zh: '聯絡我們', en: 'Contact Us' }, href: '/contact-us' },
    { label: { zh: '資源分享', en: 'Resources' }, href: '/resource' },
  ];
  const ctaButtons =
    zBtns.length > 0 || eBtns.length > 0
      ? Array.from({ length: Math.max(zBtns.length, eBtns.length) }, (_, i) => ({
          label: bi(zBtns[i]?.label, eBtns[i]?.label),
          href: String(zBtns[i]?.href ?? eBtns[i]?.href ?? '/').trim(),
        }))
      : defaultButtons;

  return {
    hero: {
      eyebrow: String(eHero.eyebrow ?? zHero.eyebrow ?? 'STEAM COURSES'),
      title: String(eHero.title ?? zHero.title ?? 'STEAM Courses'),
      subtitle: bi(zHero.subtitle ?? zd.subtitle, eHero.subtitle ?? ed.subtitle),
      photo: slot(heroFilename),
    },
    pathway: {
      eyebrow: String(ePathway.eyebrow ?? zPathway.eyebrow ?? 'LEARNING PATHWAY'),
      title: bi(zPathway.title, ePathway.title),
      intro: bi(zPathway.intro, ePathway.intro),
      steps,
      teamTag: String(ePathway.teamTag ?? zPathway.teamTag ?? 'Phantom Talons FRC'),
      audienceTag: bi(zPathway.audienceTag, ePathway.audienceTag),
      info: bi(zPathway.info, ePathway.info),
      plans,
      downloadsTitle: bi(zPathway.downloadsTitle, ePathway.downloadsTitle),
      downloads: pathwayDownloads,
    },
    handsOn: {
      eyebrow: String(eHandsOn.eyebrow ?? zHandsOn.eyebrow ?? 'HANDS-ON STEAM'),
      title: bi(zHandsOn.title, eHandsOn.title),
      intro: bi(zHandsOn.intro, eHandsOn.intro),
      durationTag: bi(zHandsOn.durationTag, eHandsOn.durationTag),
      audienceTag: bi(zHandsOn.audienceTag, eHandsOn.audienceTag),
      info: bi(zHandsOn.info, eHandsOn.info),
      items: handsOnItems,
    },
    kitLink: {
      text: bi(zKit.text, eKit.text),
      label: bi(zKit.label, eKit.label),
      href: String(zKit.href ?? eKit.href ?? '/impact/education-kits').trim(),
    },
    cta: {
      title: String(eCta.title ?? zCta.title ?? 'From One Nest to Many'),
      sloganZh: String(zCta.titleZh ?? eCta.titleZh ?? '從一個巢出發，遍及整片森林'),
      description: bi(zCta.description, eCta.description),
      buttons: ctaButtons,
    },
  };
}

export type SubteamSlug = 'mechatronics' | 'programming-controls' | 'marketing-management';

export interface SubteamDutyCard {
  number: string;
  title: ResourceBiText;
  text: ResourceBiText;
}

export interface SubteamBuildStep {
  number: string;
  key: string;
  title: ResourceBiText;
  text: ResourceBiText;
  photo: ImpactPhotoSlot;
}

export interface SubteamTechLine {
  label: string;
  value: string;
  href: string;
}

export interface SubteamSubsystemItem {
  en: string;
  zh: string;
}

export interface SubteamSocialStatItem {
  key: string;
  label: ResourceBiText;
  value: string;
  suffix: string;
}

export interface SubteamPortfolioItem {
  key: string;
  title: ResourceBiText;
  type: ResourceBiText;
  href: string;
  caption: ResourceBiText;
  photo: ImpactPhotoSlot;
}

export interface SubteamScheduleRow {
  tag: ResourceBiText;
  text: ResourceBiText;
}

export interface SubteamTrainingStage {
  number: string;
  level: ResourceBiText;
  period: ResourceBiText;
  title: ResourceBiText;
  text: ResourceBiText;
}

export interface SubteamToolGroup {
  category: ResourceBiText;
  tags: ResourceBiText[];
}

export interface SubteamPageData {
  slug: SubteamSlug;
  hero: {
    eyebrow: string;
    title: string;
    nameZh: string;
    subtitle: ResourceBiText;
    photo: ImpactPhotoSlot;
  };
  whatWeDo: {
    eyebrow: string;
    title: ResourceBiText;
    intro: ResourceBiText;
    cards: SubteamDutyCard[];
  };
  buildProcess?: {
    eyebrow: string;
    title: ResourceBiText;
    steps: SubteamBuildStep[];
  };
  techStack?: {
    eyebrow: string;
    title: ResourceBiText;
    command: string;
    lines: SubteamTechLine[];
  };
  subsystems?: {
    eyebrow: string;
    title: ResourceBiText;
    items: SubteamSubsystemItem[];
  };
  openSource?: {
    eyebrow: string;
    title: ResourceBiText;
    intro: ResourceBiText;
    featuredRepos: ResourceFeaturedRepo[];
  };
  socialStats?: {
    asOf: string;
    items: SubteamSocialStatItem[];
  };
  portfolio?: {
    eyebrow: string;
    title: ResourceBiText;
    intro: ResourceBiText;
    items: SubteamPortfolioItem[];
  };
  trainingSchedule: {
    eyebrow: string;
    title: ResourceBiText;
    primaryDays: ResourceBiText;
    primaryTime: string;
    primaryLabel: ResourceBiText;
    rows: SubteamScheduleRow[];
    note: ResourceBiText;
  };
  trainingPath: {
    eyebrow: string;
    title: ResourceBiText;
    stages: SubteamTrainingStage[];
  };
  tools: {
    eyebrow: string;
    title: ResourceBiText;
    groups: SubteamToolGroup[];
  };
  cta: {
    title: string;
    sloganZh: string;
    description: ResourceBiText;
    buttons: Array<{ label: ResourceBiText; href: string }>;
  };
}

export function getSubteamPageData(slug: SubteamSlug): SubteamPageData {
  const folderMap: Record<SubteamSlug, string> = {
    mechatronics: '04_機電整合組',
    'programming-controls': '05_程式控制組',
    'marketing-management': '06_行銷管理組',
  };
  const relFolder = folderMap[slug];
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

  const bi = (zVal: unknown, eVal?: unknown): ResourceBiText => {
    const zh = typeof zVal === 'string' ? zVal.trim() : typeof zVal === 'number' ? String(zVal) : '';
    const en = typeof eVal === 'string' ? eVal.trim() : typeof eVal === 'number' ? String(eVal) : '';
    return { zh: zh || en, en: en || zh };
  };

  const slot = (filename: unknown): ImpactPhotoSlot => {
    const name = typeof filename === 'string' ? filename.trim() : '';
    return {
      filename: name,
      image: name ? resolveImage(relFolder, name) : null,
    };
  };

  // Hero
  const zHero = zd.hero ?? {};
  const eHero = ed.hero ?? {};
  const heroFilename =
    String(zHero.heroImage ?? eHero.heroImage ?? zd.heroImage ?? ed.heroImage ?? 'hero.jpg').trim() || 'hero.jpg';

  // What We Do
  const zWhat = zd.whatWeDo ?? {};
  const eWhat = ed.whatWeDo ?? {};
  const zCards = Array.isArray(zWhat.cards) ? zWhat.cards : [];
  const eCards = Array.isArray(eWhat.cards) ? eWhat.cards : [];
  const cards: SubteamDutyCard[] = Array.from(
    { length: Math.max(zCards.length, eCards.length) },
    (_, i) => ({
      number: String(zCards[i]?.number ?? eCards[i]?.number ?? String(i + 1).padStart(2, '0')).trim(),
      title: bi(zCards[i]?.title, eCards[i]?.title),
      text: bi(zCards[i]?.text, eCards[i]?.text),
    })
  ).filter((c) => c.title.zh || c.title.en);

  // Build Process (Mechatronics)
  let buildProcess: SubteamPageData['buildProcess'];
  if (zd.buildProcess || ed.buildProcess) {
    const zBp = zd.buildProcess ?? {};
    const eBp = ed.buildProcess ?? {};
    const zSteps = Array.isArray(zBp.steps) ? zBp.steps : [];
    const eSteps = Array.isArray(eBp.steps) ? eBp.steps : [];
    const steps: SubteamBuildStep[] = Array.from(
      { length: Math.max(zSteps.length, eSteps.length) },
      (_, i) => ({
        number: String(zSteps[i]?.number ?? eSteps[i]?.number ?? String(i + 1).padStart(2, '0')).trim(),
        key: String(zSteps[i]?.key ?? eSteps[i]?.key ?? `step-${i + 1}`).trim(),
        title: bi(zSteps[i]?.title, eSteps[i]?.title),
        text: bi(zSteps[i]?.text, eSteps[i]?.text),
        photo: slot(zSteps[i]?.photo ?? eSteps[i]?.photo ?? ''),
      })
    ).filter((s) => s.title.zh || s.title.en);
    buildProcess = {
      eyebrow: String(eBp.eyebrow ?? zBp.eyebrow ?? 'BUILD PROCESS'),
      title: bi(zBp.title, eBp.title),
      steps,
    };
  }

  // Tech Stack, Subsystems, Open Source (Programming)
  let techStack: SubteamPageData['techStack'];
  if (zd.techStack || ed.techStack) {
    const zTs = zd.techStack ?? {};
    const eTs = ed.techStack ?? {};
    const rawLines = Array.isArray(eTs.lines) ? eTs.lines : Array.isArray(zTs.lines) ? zTs.lines : [];
    techStack = {
      eyebrow: String(eTs.eyebrow ?? zTs.eyebrow ?? 'TECH STACK'),
      title: bi(zTs.title, eTs.title),
      command: String(eTs.command ?? zTs.command ?? '$ phantom-talons --programming'),
      lines: rawLines.map((ln: any) => ({
        label: String(ln?.label ?? '').trim(),
        value: String(ln?.value ?? '').trim(),
        href: String(ln?.href ?? '').trim(),
      })),
    };
  }

  let subsystems: SubteamPageData['subsystems'];
  if (zd.subsystems || ed.subsystems) {
    const zSub = zd.subsystems ?? {};
    const eSub = ed.subsystems ?? {};
    const rawItems = Array.isArray(zSub.items) ? zSub.items : Array.isArray(eSub.items) ? eSub.items : [];
    subsystems = {
      eyebrow: String(eSub.eyebrow ?? zSub.eyebrow ?? 'ROBOT SUBSYSTEMS'),
      title: bi(zSub.title, eSub.title),
      items: rawItems.map((it: any) => ({
        en: String(it?.en ?? '').trim(),
        zh: String(it?.zh ?? '').trim(),
      })),
    };
  }

  let openSource: SubteamPageData['openSource'];
  if (zd.openSource || ed.openSource) {
    const zOs = zd.openSource ?? {};
    const eOs = ed.openSource ?? {};
    const resourceData = getResourcePageData();
    openSource = {
      eyebrow: String(eOs.eyebrow ?? zOs.eyebrow ?? 'OPEN-SOURCE CODE'),
      title: bi(zOs.title, eOs.title),
      intro: bi(zOs.intro, eOs.intro),
      featuredRepos: resourceData.openSource.featuredRepos,
    };
  }

  // Social Stats & Portfolio (Marketing)
  let socialStats: SubteamPageData['socialStats'];
  if (zd.socialStats || ed.socialStats) {
    const zSs = zd.socialStats ?? {};
    const eSs = ed.socialStats ?? {};
    const zItems = Array.isArray(zSs.items) ? zSs.items : [];
    const eItems = Array.isArray(eSs.items) ? eSs.items : [];
    socialStats = {
      asOf: String(zSs.asOf ?? eSs.asOf ?? '').trim(),
      items: Array.from({ length: Math.max(zItems.length, eItems.length) }, (_, i) => {
        const rawVal = zItems[i]?.value ?? eItems[i]?.value ?? '';
        const value = typeof rawVal === 'number' ? String(rawVal) : String(rawVal).trim();
        return {
          key: String(zItems[i]?.key ?? eItems[i]?.key ?? `stat-${i}`).trim(),
          label: bi(zItems[i]?.label, eItems[i]?.label),
          value,
          suffix: String(zItems[i]?.suffix ?? eItems[i]?.suffix ?? '').trim(),
        };
      }),
    };
  }

  let portfolio: SubteamPageData['portfolio'];
  if (zd.portfolio || ed.portfolio) {
    const zPf = zd.portfolio ?? {};
    const ePf = ed.portfolio ?? {};
    const zItems = Array.isArray(zPf.items) ? zPf.items : [];
    const eItems = Array.isArray(ePf.items) ? ePf.items : [];
    portfolio = {
      eyebrow: String(ePf.eyebrow ?? zPf.eyebrow ?? 'OUR WORK'),
      title: bi(zPf.title, ePf.title),
      intro: bi(zPf.intro, ePf.intro),
      items: Array.from({ length: Math.max(zItems.length, eItems.length) }, (_, i) => {
        const zObj = (zItems[i] && typeof zItems[i] === 'object' ? zItems[i] : {}) as Record<string, any>;
        const eMatch =
          zObj.key && eItems.find((x: any) => x && typeof x === 'object' && x.key === zObj.key);
        const eObj = (
          eMatch && typeof eMatch === 'object'
            ? eMatch
            : eItems[i] && typeof eItems[i] === 'object'
              ? eItems[i]
              : {}
        ) as Record<string, any>;
        return {
          key: String(zObj.key ?? eObj.key ?? `work-${i}`).trim(),
          title: bi(zObj.title, eObj.title),
          type: bi(zObj.type, eObj.type),
          href: String(zObj.href ?? eObj.href ?? '').trim(),
          caption: bi(zObj.caption, eObj.caption),
          photo: slot(zObj.photo ?? eObj.photo ?? ''),
        };
      }).filter((it) => it.title.zh || it.title.en),
    };
  }

  // Training Schedule
  const zSch = zd.trainingSchedule ?? {};
  const eSch = ed.trainingSchedule ?? {};
  const zSchRows = Array.isArray(zSch.rows) ? zSch.rows : [];
  const eSchRows = Array.isArray(eSch.rows) ? eSch.rows : [];
  const scheduleRows: SubteamScheduleRow[] = Array.from(
    { length: Math.max(zSchRows.length, eSchRows.length) },
    (_, i) => ({
      tag: bi(zSchRows[i]?.tag, eSchRows[i]?.tag),
      text: bi(zSchRows[i]?.text, eSchRows[i]?.text),
    })
  ).filter((r) => r.tag.zh || r.text.zh);

  // Training Path
  const zTp = zd.trainingPath ?? {};
  const eTp = ed.trainingPath ?? {};
  const zStages = Array.isArray(zTp.stages) ? zTp.stages : [];
  const eStages = Array.isArray(eTp.stages) ? eTp.stages : [];
  const stages: SubteamTrainingStage[] = Array.from(
    { length: Math.max(zStages.length, eStages.length) },
    (_, i) => ({
      number: String(zStages[i]?.number ?? eStages[i]?.number ?? String(i + 1).padStart(2, '0')).trim(),
      level: bi(zStages[i]?.level, eStages[i]?.level),
      period: bi(zStages[i]?.period, eStages[i]?.period),
      title: bi(zStages[i]?.title, eStages[i]?.title),
      text: bi(zStages[i]?.text, eStages[i]?.text),
    })
  ).filter((s) => s.title.zh || s.title.en);

  // Tools & Equipment
  const zTools = zd.tools ?? {};
  const eTools = ed.tools ?? {};
  const zGroups = Array.isArray(zTools.groups) ? zTools.groups : [];
  const eGroups = Array.isArray(eTools.groups) ? eTools.groups : [];
  const toolGroups: SubteamToolGroup[] = Array.from(
    { length: Math.max(zGroups.length, eGroups.length) },
    (_, i) => {
      const zTags = Array.isArray(zGroups[i]?.tags) ? zGroups[i].tags : [];
      const eTags = Array.isArray(eGroups[i]?.tags) ? eGroups[i].tags : [];
      return {
        category: bi(zGroups[i]?.category ?? '', eGroups[i]?.category ?? ''),
        tags: Array.from({ length: Math.max(zTags.length, eTags.length) }, (_, j) =>
          bi(zTags[j], eTags[j])
        ).filter((t) => t.zh || t.en),
      };
    }
  ).filter((g) => g.tags.length > 0);

  // Closing CTA
  const zCta = zd.cta ?? {};
  const eCta = ed.cta ?? {};
  const zBtns = Array.isArray(zCta.buttons) ? zCta.buttons : [];
  const eBtns = Array.isArray(eCta.buttons) ? eCta.buttons : [];
  const ctaButtons = Array.from({ length: Math.max(zBtns.length, eBtns.length) }, (_, i) => ({
    label: bi(zBtns[i]?.label, eBtns[i]?.label),
    href: String(zBtns[i]?.href ?? eBtns[i]?.href ?? '/').trim(),
  })).filter((b) => b.label.zh || b.label.en);

  return {
    slug,
    hero: {
      eyebrow: String(eHero.eyebrow ?? zHero.eyebrow ?? ''),
      title: String(eHero.title ?? zHero.title ?? ed.title ?? ''),
      nameZh: String(zHero.nameZh ?? eHero.nameZh ?? zd.title ?? ''),
      subtitle: bi(zHero.subtitle ?? zd.subtitle, eHero.subtitle ?? ed.subtitle),
      photo: slot(heroFilename),
    },
    whatWeDo: {
      eyebrow: String(eWhat.eyebrow ?? zWhat.eyebrow ?? 'WHAT WE DO'),
      title: bi(zWhat.title, eWhat.title),
      intro: bi(zWhat.intro, eWhat.intro),
      cards,
    },
    buildProcess,
    techStack,
    subsystems,
    openSource,
    socialStats,
    portfolio,
    trainingSchedule: {
      eyebrow: String(eSch.eyebrow ?? zSch.eyebrow ?? 'WEEKLY SCHEDULE'),
      title: bi(zSch.title, eSch.title),
      primaryDays: bi(zSch.primaryDays, eSch.primaryDays),
      primaryTime: String(zSch.primaryTime ?? eSch.primaryTime ?? '18:00–20:30').trim(),
      primaryLabel: bi(zSch.primaryLabel, eSch.primaryLabel),
      rows: scheduleRows,
      note: bi(zSch.note ?? '', eSch.note ?? ''),
    },
    trainingPath: {
      eyebrow: String(eTp.eyebrow ?? zTp.eyebrow ?? 'TRAINING PATH'),
      title: bi(zTp.title, eTp.title),
      stages,
    },
    tools: {
      eyebrow: String(eTools.eyebrow ?? zTools.eyebrow ?? 'TOOLS & EQUIPMENT'),
      title: bi(zTools.title, eTools.title),
      groups: toolGroups,
    },
    cta: {
      title: String(eCta.title ?? zCta.title ?? 'From One Nest to Many'),
      sloganZh: String(zCta.titleZh ?? eCta.titleZh ?? '從一個巢出發，遍及整片森林'),
      description: bi(zCta.description, eCta.description),
      buttons: ctaButtons,
    },
  };
}

export interface ContactChannelCard {
  title: ResourceBiText;
  description: ResourceBiText;
  buttonLabel: ResourceBiText;
  buttonHref: string;
  secondaryLabel?: ResourceBiText;
  secondaryHref?: string;
}

export interface ContactFaqItem {
  question: ResourceBiText;
  answer: ResourceBiText;
  links: Array<{
    label: ResourceBiText;
    href: string;
  }>;
}

export interface ContactPageData {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: ResourceBiText;
    photo: ImpactPhotoSlot;
  };
  channelsSection: {
    eyebrow: string;
    title: ResourceBiText;
    cards: ContactChannelCard[];
  };
  directSection: {
    eyebrow: string;
    title: ResourceBiText;
    contactTitle: ResourceBiText;
    emailLabel: ResourceBiText;
    email: string;
    copyLabel: ResourceBiText;
    copiedLabel: ResourceBiText;
    schoolLabel: ResourceBiText;
    schoolName: ResourceBiText;
    schoolUrl: string;
    addressLabel: ResourceBiText;
    address: ResourceBiText;
    mapsButtonLabel: ResourceBiText;
    mapsUrl: string;
    socialsTitle: ResourceBiText;
    mapTitle: ResourceBiText;
  };
  faqSection: {
    eyebrow: string;
    title: ResourceBiText;
    items: ContactFaqItem[];
  };
}

export function getContactPageData(): ContactPageData {
  const rel = '08_Contact us';
  const zhDoc = readMarkdownFile(path.join(CONTENT_ROOT, rel, 'zh.md'));
  const enDoc = readMarkdownFile(path.join(CONTENT_ROOT, rel, 'en.md'));
  const zd = (zhDoc?.data ?? {}) as Record<string, any>;
  const ed = (enDoc?.data ?? {}) as Record<string, any>;

  const bi = (zhVal: unknown, enVal: unknown): ResourceBiText => {
    const zh = String(zhVal ?? '').trim();
    const en = String(enVal ?? '').trim() || zh;
    return { zh, en };
  };

  const zHero = (zd.hero ?? {}) as Record<string, any>;
  const eHero = (ed.hero ?? {}) as Record<string, any>;
  const zChan = (zd.channelsSection ?? {}) as Record<string, any>;
  const eChan = (ed.channelsSection ?? {}) as Record<string, any>;
  const zDir = (zd.directSection ?? {}) as Record<string, any>;
  const eDir = (ed.directSection ?? {}) as Record<string, any>;
  const zFaq = (zd.faqSection ?? {}) as Record<string, any>;
  const eFaq = (ed.faqSection ?? {}) as Record<string, any>;

  const zCards: any[] = Array.isArray(zChan.cards) ? zChan.cards : [];
  const eCards: any[] = Array.isArray(eChan.cards) ? eChan.cards : [];
  const cards: ContactChannelCard[] = Array.from(
    { length: Math.max(zCards.length, eCards.length) },
    (_, i) => {
      const zc = zCards[i] ?? {};
      const ec = eCards[i] ?? {};
      const hasSec = Boolean(zc.secondaryLabel || ec.secondaryLabel);
      return {
        title: bi(zc.title, ec.title),
        description: bi(zc.description, ec.description),
        buttonLabel: bi(zc.buttonLabel, ec.buttonLabel),
        buttonHref: String(zc.buttonHref ?? ec.buttonHref ?? '#').trim(),
        ...(hasSec
          ? {
              secondaryLabel: bi(zc.secondaryLabel, ec.secondaryLabel),
              secondaryHref: String(zc.secondaryHref ?? ec.secondaryHref ?? '#').trim(),
            }
          : {}),
      };
    }
  );

  const zItems: any[] = Array.isArray(zFaq.items) ? zFaq.items : [];
  const eItems: any[] = Array.isArray(eFaq.items) ? eFaq.items : [];
  const faqItems: ContactFaqItem[] = Array.from(
    { length: Math.max(zItems.length, eItems.length) },
    (_, i) => {
      const zi = zItems[i] ?? {};
      const ei = eItems[i] ?? {};
      const zLinks: any[] = Array.isArray(zi.links) ? zi.links : [];
      const eLinks: any[] = Array.isArray(ei.links) ? ei.links : [];
      return {
        question: bi(zi.question, ei.question),
        answer: bi(zi.answer, ei.answer),
        links: Array.from(
          { length: Math.max(zLinks.length, eLinks.length) },
          (_, j) => ({
            label: bi(zLinks[j]?.label, eLinks[j]?.label),
            href: String(zLinks[j]?.href ?? eLinks[j]?.href ?? '/').trim(),
          })
        ),
      };
    }
  );

  const heroFilename = String(zd.heroImage ?? ed.heroImage ?? 'hero.jpg').trim();

  return {
    hero: {
      eyebrow: String(eHero.eyebrow ?? zHero.eyebrow ?? 'CONTACT US'),
      title: String(eHero.title ?? zHero.title ?? 'Contact Us'),
      subtitle: bi(zHero.subtitle ?? zd.subtitle, eHero.subtitle ?? ed.subtitle),
      photo: {
        filename: heroFilename,
        image: resolveImage(rel, heroFilename),
      },
    },
    channelsSection: {
      eyebrow: String(eChan.eyebrow ?? zChan.eyebrow ?? 'INQUIRY CHANNELS'),
      title: bi(zChan.title, eChan.title),
      cards,
    },
    directSection: {
      eyebrow: String(eDir.eyebrow ?? zDir.eyebrow ?? 'DIRECT CONTACT'),
      title: bi(zDir.title, eDir.title),
      contactTitle: bi(zDir.contactTitle, eDir.contactTitle),
      emailLabel: bi(zDir.emailLabel, eDir.emailLabel),
      email: String(zDir.email ?? eDir.email ?? 'frc10114@jhsh.ntpc.edu.tw').trim(),
      copyLabel: bi(zDir.copyLabel, eDir.copyLabel),
      copiedLabel: bi(zDir.copiedLabel, eDir.copiedLabel),
      schoolLabel: bi(zDir.schoolLabel, eDir.schoolLabel),
      schoolName: bi(zDir.schoolName, eDir.schoolName),
      schoolUrl: String(zDir.schoolUrl ?? eDir.schoolUrl ?? 'https://www.jhsh.ntpc.edu.tw/').trim(),
      addressLabel: bi(zDir.addressLabel, eDir.addressLabel),
      address: bi(zDir.address, eDir.address),
      mapsButtonLabel: bi(zDir.mapsButtonLabel, eDir.mapsButtonLabel),
      mapsUrl: String(zDir.mapsUrl ?? eDir.mapsUrl ?? 'https://maps.app.goo.gl/cRXogQK7DGZYTMV9A').trim(),
      socialsTitle: bi(zDir.socialsTitle, eDir.socialsTitle),
      mapTitle: bi(zDir.mapTitle, eDir.mapTitle),
    },
    faqSection: {
      eyebrow: String(eFaq.eyebrow ?? zFaq.eyebrow ?? 'QUICK ANSWERS'),
      title: bi(zFaq.title, eFaq.title),
      items: faqItems,
    },
  };
}
