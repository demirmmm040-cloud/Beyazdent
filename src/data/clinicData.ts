/**
 * BEYAZDENT AĞIZ VE DİŞ SAĞLIĞI POLİKLİNİĞİ
 * Merkezi İçerik ve Yapılandırma Dosyası
 *
 * Tüm klinik bilgileri, video bağlantıları, hekim isimleri, tedavi görselleri,
 * galeri fotoğrafları ve iletişim kanalları bu dosyadan tek noktadan yönetilir.
 */

// ============================================================================
// 1. VİDEO BAĞLANTILARI (Doğrudan MP4, YouTube veya Vimeo URL'si girebilirsiniz)
// ============================================================================
export const VIDEO_1_URL =
  '/assets/aistudio/vidssave.com_Scaling_teeth_from_tartar_and_calculus__dental__satisfying_720P_0b794cf0.mp4';
export const VIDEO_2_URL =
  '/assets/aistudio/vidssave.com_How_Dentists_Rebuild_a_Damaged_Tooth___720P_d15e2484.mp4';
export const VIDEO_3_URL =
  '/assets/aistudio/vidssave.com_Scaling_tartar_and_calculus__dental__dentist__dentistry_1080P_c3fe4623.mp4';

// ============================================================================
// 2. KLİNİK TEMEL BİLGİLERİ VE MERKEZİ WHATSAPP AYARLARI (DİLE GÖRE DEĞİŞMEZ)
// ============================================================================
export const CLINIC_INFO = {
  brandShort: 'BEYAZDENT',
  fullName: 'Beyazdent Ağız ve Diş Sağlığı Polikliniği',
  city: 'Gaziantep',
  district: 'Şahinbey',
  neighborhood: 'Binevler',
  fullAddress: 'Binevler, Şht. Emre Bakırcı Cd. No:36/A, 27070 Şahinbey/Gaziantep',
  phoneDisplay: '0530 911 20 27',
  phoneHref: 'tel:+905309112027',
  whatsappNumber: '905309112027',
  whatsappDisplay: '+90 530 911 20 27',
  whatsappUrl: 'https://wa.me/905309112027',
  googleMapsUrl:
    'https://www.google.com/maps/place//data=!4m2!3m1!1s0x1531e16c57319a7d:0xec3f91d66687123c',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Binevler,+%C5%9Eht.+Emre+Bak%C4%B1rc%C4%B1+Cd.+No:36/A,+27070+%C5%9Eahinbey/Gaziantep&t=&z=16&ie=UTF8&iwloc=&output=embed',

  // Düzenlenebilir iletişim alanları
  email: '',
  socialLinks: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
} as const;

// Çoklu Dil Destekli WhatsApp Randevu Mesajı Oluşturucu
export interface AppointmentFormPayload {
  fullName: string;
  phone: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export interface WhatsAppTemplateLabels {
  greeting: string;
  fullName: string;
  phone: string;
  treatment: string;
  date: string;
  time: string;
  message: string;
  notSpecified: string;
}

export function buildWhatsAppAppointmentUrl(
  data: AppointmentFormPayload,
  labels: WhatsAppTemplateLabels
): string {
  const formattedText = [
    labels.greeting,
    '',
    `${labels.fullName}: ${data.fullName.trim()}`,
    `${labels.phone}: ${data.phone.trim()}`,
    `${labels.treatment}: ${data.treatment}`,
    `${labels.date}: ${data.preferredDate || labels.notSpecified}`,
    `${labels.time}: ${data.preferredTime || labels.notSpecified}`,
    `${labels.message}: ${data.message.trim() || labels.notSpecified}`,
  ].join('\n');

  return `${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(formattedText)}`;
}

// ============================================================================
// 3. KLİNİK GERÇEK FOTOĞRAF VARLIKLARI
// ============================================================================
export const CLINIC_IMAGES = {
  exterior: '/assets/aistudio/unnamed__60__a5a6d865.webp',
  reception: '/assets/aistudio/unnamed__61__9b99c018.webp',
  pediatricRoom: '/assets/aistudio/unnamed__63__7df0e842.webp',
  lobbyEntrance: '/assets/aistudio/unnamed__64__22672633.webp',
  treatmentSuite: '/assets/aistudio/unnamed__65__2e60083e.webp',
  extraction: '/assets/aistudio/images__3__04a9f24b.jpg',
  gumCare: '/assets/aistudio/dis-eti-hastaliklari-ve-cerrahisi_766f9377.jpeg',
  zirconium: '/assets/aistudio/images__4__86570e51.jpg',
  whitening: '/assets/aistudio/images__5__0f565252.jpg',
  orthodontics: '/assets/aistudio/images__6__94531eb1.jpg',
  rootCanal: '/assets/aistudio/images__7__a29f6247.jpg',
  filling: '/assets/aistudio/Hatali-Dis-Dolgusu-Nasil-Anlasilir_b73b0034.jpeg',
} as const;

// ============================================================================
// 4. VİDEO GALERİSİ YAPILANDIRMASI
// ============================================================================
export interface VideoConfigItem {
  id: 'video-1' | 'video-2' | 'video-3';
  indexLabel: string;
  coverImage: string;
  videoUrl: string;
}

export const CLINIC_VIDEOS: VideoConfigItem[] = [
  {
    id: 'video-1',
    indexLabel: '01',
    coverImage: CLINIC_IMAGES.gumCare,
    videoUrl: VIDEO_1_URL,
  },
  {
    id: 'video-2',
    indexLabel: '02',
    coverImage: CLINIC_IMAGES.filling,
    videoUrl: VIDEO_2_URL,
  },
  {
    id: 'video-3',
    indexLabel: '03',
    coverImage: CLINIC_IMAGES.treatmentSuite,
    videoUrl: VIDEO_3_URL,
  },
];

// ============================================================================
// 5. HEKİMLERİMİZ (İsimler Sabit Kalır, Metinler i18n Üzerinden Gelir)
// ============================================================================
export interface DoctorConfigItem {
  id: 'dt-huseyin-beyazkaya' | 'dt-emre-turan';
  name: string;
  initials: string;
  photoUrl: string;
}

export const DOCTORS: DoctorConfigItem[] = [
  {
    id: 'dt-huseyin-beyazkaya',
    name: 'Dt. Hüseyin Beyazkaya',
    initials: 'HB',
    photoUrl: '/assets/aistudio/IMG_5619_b2639949.PNG',
  },
  {
    id: 'dt-emre-turan',
    name: 'Dt. Emre Turan',
    initials: 'ET',
    photoUrl: '/assets/aistudio/IMG_3886.JPG_a3b9652a.jpeg',
  },
];

// ============================================================================
// 6. TEDAVİLERİMİZ (10 Kategori — Dil Bağımsız Anahtarlar)
// ============================================================================
export type TreatmentCategoryKey = 'all' | 'aesthetic' | 'surgical' | 'preventive';

export type TreatmentVisualType =
  | 'implant'
  | 'zirconium'
  | 'whitening'
  | 'smile'
  | 'orthodontics'
  | 'rootcanal'
  | 'gum'
  | 'pediatric'
  | 'filling'
  | 'extraction';

export interface TreatmentConfigItem {
  id: string;
  categoryKey: Exclude<TreatmentCategoryKey, 'all'>;
  imageUrl?: string;
  visualType: TreatmentVisualType;
}

export const TREATMENT_CATEGORY_KEYS: TreatmentCategoryKey[] = [
  'all',
  'aesthetic',
  'surgical',
  'preventive',
];

export const TREATMENTS: TreatmentConfigItem[] = [
  {
    id: 'implant-tedavisi',
    categoryKey: 'surgical',
    imageUrl: CLINIC_IMAGES.treatmentSuite,
    visualType: 'implant',
  },
  {
    id: 'zirkonyum-kaplama',
    categoryKey: 'aesthetic',
    imageUrl: CLINIC_IMAGES.zirconium,
    visualType: 'zirconium',
  },
  {
    id: 'dis-beyazlatma',
    categoryKey: 'aesthetic',
    imageUrl: CLINIC_IMAGES.whitening,
    visualType: 'whitening',
  },
  {
    id: 'gulus-tasarimi',
    categoryKey: 'aesthetic',
    imageUrl: CLINIC_IMAGES.lobbyEntrance,
    visualType: 'smile',
  },
  {
    id: 'ortodonti',
    categoryKey: 'aesthetic',
    imageUrl: CLINIC_IMAGES.orthodontics,
    visualType: 'orthodontics',
  },
  {
    id: 'kanal-tedavisi',
    categoryKey: 'preventive',
    imageUrl: CLINIC_IMAGES.rootCanal,
    visualType: 'rootcanal',
  },
  {
    id: 'dis-eti-tedavileri',
    categoryKey: 'preventive',
    imageUrl: CLINIC_IMAGES.gumCare,
    visualType: 'gum',
  },
  {
    id: 'cocuk-dis-hekimligi',
    categoryKey: 'preventive',
    imageUrl: CLINIC_IMAGES.pediatricRoom,
    visualType: 'pediatric',
  },
  {
    id: 'dis-dolgusu',
    categoryKey: 'preventive',
    imageUrl: CLINIC_IMAGES.filling,
    visualType: 'filling',
  },
  {
    id: 'dis-cekimi',
    categoryKey: 'surgical',
    imageUrl: CLINIC_IMAGES.extraction,
    visualType: 'extraction',
  },
];

// ============================================================================
// 7. KLİNİK GALERİSİ
// ============================================================================
export type GalleryCategoryKey =
  | 'all'
  | 'interior'
  | 'rooms'
  | 'waiting'
  | 'equipment'
  | 'atmosphere';

export interface GalleryConfigItem {
  id: string;
  categoryKey: Exclude<GalleryCategoryKey, 'all'>;
  imageUrl: string;
  spanClass: string;
}

export const GALLERY_CATEGORY_KEYS: GalleryCategoryKey[] = [
  'all',
  'interior',
  'rooms',
  'waiting',
  'equipment',
  'atmosphere',
];

export const GALLERY_PHOTOS: GalleryConfigItem[] = [
  {
    id: 'gal-1',
    categoryKey: 'atmosphere',
    imageUrl: CLINIC_IMAGES.exterior,
    spanClass: 'md:col-span-7 md:row-span-2',
  },
  {
    id: 'gal-2',
    categoryKey: 'waiting',
    imageUrl: CLINIC_IMAGES.reception,
    spanClass: 'md:col-span-5 md:row-span-1',
  },
  {
    id: 'gal-3',
    categoryKey: 'interior',
    imageUrl: CLINIC_IMAGES.lobbyEntrance,
    spanClass: 'md:col-span-5 md:row-span-1',
  },
  {
    id: 'gal-4',
    categoryKey: 'equipment',
    imageUrl: CLINIC_IMAGES.treatmentSuite,
    spanClass: 'md:col-span-6 md:row-span-1',
  },
  {
    id: 'gal-5',
    categoryKey: 'rooms',
    imageUrl: CLINIC_IMAGES.pediatricRoom,
    spanClass: 'md:col-span-6 md:row-span-1',
  },
];

// ============================================================================
// 8. GOOGLE YORUMLARI ENTEGRASYON ALTYAPISI
// ============================================================================
export interface VerifiedGoogleReview {
  id: string;
  authorName: string;
  rating: number;
  relativeTime: string;
  text: string;
  consentVerified: boolean;
}

export const GOOGLE_REVIEWS_CONFIG = {
  googleBusinessProfileUrl: CLINIC_INFO.googleMapsUrl,
  isLiveApiConnected: false,
  verifiedReviews: [] as VerifiedGoogleReview[],
};
