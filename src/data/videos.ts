import type { Localized } from "@/lib/i18n";

/**
 * ✏️ SỬA DANH SÁCH VIDEO Ở ĐÂY
 *
 * - `file`     : tên file trong /public/videos (chạy local) hoặc trên CDN (xem src/lib/media.ts)
 * - `youtubeId`: (khuyên dùng khi deploy) chỉ cần ID video YouTube, vd "dQw4w9WgXcQ".
 *                Có youtubeId thì sẽ ưu tiên phát YouTube, không cần file.
 * - `facebookUrl`: link video/reel/bài viết Facebook CÔNG KHAI. Web nhúng khung phát của Facebook,
 *                không cần tải file. Reel thì đặt `portrait: true` để khung đứng.
 * - `poster`   : ảnh bìa trong /public/images/posters (không có thì hiện ô nền tạm)
 */

export type VideoCategory = "event" | "gala" | "teambuilding" | "reels";

export type VideoItem = {
  id: string;
  title: Localized;
  client: string;
  category: VideoCategory;
  poster?: string;
  file?: string;
  youtubeId?: string;
  facebookUrl?: string;
  portrait?: boolean;
};

export const videoCategories: { id: "all" | VideoCategory; label: Localized }[] = [
  { id: "all", label: { vi: "TẤT CẢ", en: "ALL" } },
  { id: "event", label: { vi: "EVENT", en: "EVENT" } },
  { id: "gala", label: { vi: "GALA", en: "GALA" } },
  { id: "teambuilding", label: { vi: "TEAMBUILDING", en: "TEAMBUILDING" } },
  { id: "reels", label: { vi: "REELS", en: "REELS" } },
];

/** Video tự host: file vN.mp4 trên Blob + ảnh bìa /images/posters/vN.webp */
const vid = (n: number, id: string, vi: string, en: string, client: string, category: VideoCategory): VideoItem => ({
  id,
  title: { vi, en },
  client,
  category,
  poster: `/images/posters/v${n}.webp`,
  file: `v${n}.mp4`,
});

const reel = (n: number, id: string): VideoItem => ({
  id: `fb-reel-${n}`,
  title: { vi: `Reel ${n}`, en: `Reel ${n}` },
  client: "Facebook",
  category: "reels",
  facebookUrl: `https://www.facebook.com/reel/${id}`,
  portrait: true,
});

export const videos: VideoItem[] = [
  {
    id: "showreel",
    title: { vi: "Showreel MC Lại Gia Định", en: "MC Lai Gia Dinh Showreel" },
    client: "Showreel",
    category: "event",
    poster: "/images/posters/v1.webp",
    file: "v1.mp4",
  },
  {
    id: "sky-party",
    title: { vi: "Sky Party – Đại Bàng Team", en: "Sky Party – Dai Bang Team" },
    client: "Dr.Lacir 2022",
    category: "event",
    poster: "/images/posters/v2.webp",
    file: "v2.mp4",
  },
  {
    id: "gala-wyndham",
    title: { vi: "Gala Dinner @ Wyndham Legend Hạ Long", en: "Gala Dinner @ Wyndham Legend Ha Long" },
    client: "Wyndham Legend Hạ Long",
    category: "gala",
    poster: "/images/posters/v3.webp",
    file: "v3.mp4",
  },
  {
    id: "tb-metami",
    title: { vi: "Teambuilding METAMI tại Hạ Long", en: "METAMI Teambuilding in Ha Long" },
    client: "METAMI",
    category: "teambuilding",
    poster: "/images/posters/v4.webp",
    file: "v4.mp4",
  },
  {
    id: "tb-hui",
    title: { vi: "Teambuilding công ty XNK quốc tế HUI", en: "HUI International Import–Export Teambuilding" },
    client: "HUI",
    category: "teambuilding",
    poster: "/images/posters/v5.webp",
    file: "v5.mp4",
  },
  {
    id: "tb-source22",
    title: { vi: "Teambuilding SOURCE 22 – Sầm Sơn", en: "SOURCE 22 Teambuilding – Sam Son" },
    client: "SOURCE 22",
    category: "teambuilding",
    poster: "/images/posters/v6.webp",
    file: "v6.mp4",
  },

  // ---- Bổ sung 11/2026 (file gốc trong các thư mục drive-download) ----
  vid(7, "tb-newcoll-newsun", "Teambuilding & Gala Newcoll – Newsun", "Newcoll & Newsun Teambuilding & Gala", "Newcoll · Newsun", "teambuilding"),
  vid(8, "tb-truong-phat", "Teambuilding biển Trường Phát", "Truong Phat Beach Teambuilding", "Trường Phát", "teambuilding"),
  vid(9, "tb-gala-bien", "Teambuilding & Gala trên biển", "Beach Teambuilding & Gala", "Teambuilding · Gala", "teambuilding"),
  vid(10, "tb-vietcombank", "Teambuilding Vietcombank", "Vietcombank Teambuilding", "Vietcombank", "teambuilding"),
  vid(11, "tb-chb-ha-long", "Teambuilding CHB tại Hạ Long", "CHB Teambuilding in Ha Long", "CHB", "teambuilding"),
  vid(12, "tb-1000-chien-si", "Teambuilding 1000 chiến sĩ tương lai của đất nước", "Teambuilding for 1,000 future soldiers", "Teambuilding", "teambuilding"),
  vid(13, "tb-boyd", "Teambuilding & Gala BOYD", "BOYD Teambuilding & Gala", "BOYD", "teambuilding"),
  vid(14, "tb-dh-logistics", "Teambuilding 18 năm DH Logistics", "DH Logistics 18th Anniversary Teambuilding", "DH Logistics", "teambuilding"),
  vid(15, "gala-dh-logistics", "Gala Dinner 18 năm DH Logistics", "DH Logistics 18th Anniversary Gala Dinner", "DH Logistics", "gala"),
  vid(16, "tb-nhua-binh-thuan", "Teambuilding Nhựa Bình Thuận (BPG)", "Binh Thuan Plastic Group Teambuilding", "Nhựa Bình Thuận", "teambuilding"),

  // ---- Video Facebook (nhúng, không tải) ----
  // Đã bỏ 2 reel Facebook không cho nhúng ("Unavailable", có thể do nhạc bản quyền):
  //   2988655594775437 và 273977725647869. Muốn dùng thì phải tải file gốc về tự nén và upload.
  reel(1, "515574919951254"),
  reel(2, "678089474062625"),
  reel(3, "781757340168604"),
  reel(4, "777777374378078"),
  // Đã bỏ bài đăng story.php (khung bài viết hiện cả caption/like) — chỉ giữ video/reel.
];
