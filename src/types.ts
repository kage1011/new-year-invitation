/**
 * types.ts — Định nghĩa kiểu dữ liệu TypeScript dùng chung cho toàn bộ ứng dụng
 */

export type StorageMode = 'server' | 'local';
export type HeroImageMode = 'combined' | 'replace';
export type OutfitGender = 'nam' | 'nu' | 'unisex';
export type OutfitStyle = 'nang-dong' | 'lich-su' | 'noi-bat';
export type ToastType = 'info' | 'success' | 'error' | 'warning';
export type AdminTabKey = 'general' | 'dresscode' | 'schedule' | 'employees' | 'music';

export interface MusicTrack {
  id: string;
  title: string;
  artist?: string;
  url: string;
}

export interface HighlightItem {
  title: string;
  description: string;
}

export interface EventInfo {
  name: string;
  shortName: string;
  organizer: string;
  tagline: string;
  startTime: string;
  endTime: string;
  venueName: string;
  venueAddress: string;
  mapUrl: string;
  parkingNote: string;
  checkinNote: string;
  greetingTitle: string;
  greetingBody: string;
  spiritBadge: string;
  highlights: HighlightItem[];
  /** Đường dẫn ảnh upload tại Đầu tàu (ví dụ /uploads/hero-xxx.webp hoặc data URL ở chế độ cục bộ) */
  heroImageUrl?: string;
  /** Mô tả ngắn / alt text cho ảnh đầu tàu */
  heroImageAlt?: string;
  /** Cách hiển thị: 'combined' (kết hợp với tàu SVG) hoặc 'replace' (thay thế minh họa đầu tàu) */
  heroImageMode?: HeroImageMode;
  /** Tối đa 3 ảnh team treo trang trí ở mục Khởi đầu. */
  teamPhotos?: string[];
}

export interface ColorSwatch {
  name: string;
  hex: string;
  note: string;
}

export interface OutfitSuggestion {
  id: string;
  gender: OutfitGender;
  style: OutfitStyle;
  title: string;
  description: string;
  tip: string;
}

export interface DressCodeInfo {
  summary: string;
  colors: ColorSwatch[];
  outfits: OutfitSuggestion[];
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  tag: string;
  note: string;
}

export interface Employee {
  maNV: string;
  hoTen: string;
  /** Tên tiếng Anh / nickname tùy chọn (ví dụ: Peter) */
  tenTiengAnh?: string;
  boPhan: string;
  loiNhan: string;
  /** Đường dẫn ảnh kỷ niệm riêng gắn trên thiệp lời nhắn */
  hinhAnh?: string;
}

export interface EventData {
  version: number;
  updatedAt: string;
  event: EventInfo;
  dressCode: DressCodeInfo;
  schedule: ScheduleItem[];
  employees: Employee[];
  /** Danh sách link nhạc nền phát tuần tự và lặp vô tận */
  playlist?: MusicTrack[];
}

export interface LoadedEventResult {
  data: EventData;
  storageMode: StorageMode;
  isSeeded: boolean;
}

export interface VerifyPinResult {
  ok: boolean;
  storageMode: StorageMode;
  isDefaultDemoPin?: boolean;
  pinSource?: 'env' | 'file' | 'local';
  error?: string;
}

export interface UploadImageResult {
  ok: boolean;
  url: string;
  storageMode: StorageMode;
}

export interface TrainStation {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
}

export interface EmployeeMatch {
  employee: Employee;
  score: number;
  reason: 'code' | 'fullName' | 'englishName' | 'givenName' | 'partial';
}
