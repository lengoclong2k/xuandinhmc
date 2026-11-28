/**
 * Tạo link khung nhúng Facebook từ link video/reel/bài viết CÔNG KHAI.
 * Video/reel dùng plugin "video", bài viết (story.php, /posts/) dùng plugin "post".
 *
 * Với reel dọc, phải truyền đúng width/height của khung iframe thì Facebook mới
 * bố cục video theo khung đứng (nếu không nó mặc định khung ngang 16:9).
 */
export function facebookEmbedUrl(url: string, width?: number, height?: number): string {
  const href = encodeURIComponent(url);
  const isVideo = /\/(reel|reels|videos|watch)\b|fb\.watch/.test(url);
  if (isVideo) {
    const size = width && height ? `&width=${width}&height=${height}` : "";
    return `https://www.facebook.com/plugins/video.php?href=${href}&show_text=false&t=0${size}`;
  }
  return `https://www.facebook.com/plugins/post.php?href=${href}&show_text=true&width=500`;
}
