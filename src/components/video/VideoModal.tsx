"use client";

import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n";
import { videoUrl } from "@/lib/media";
import { facebookEmbedUrl } from "@/lib/facebook";
import type { VideoItem } from "@/data/videos";

/** Popup phát video: YouTube, Facebook (nhúng) hoặc file mp4. */
export function VideoModal({ video, onClose }: { video: VideoItem; onClose: () => void }) {
  const t = useT();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  // Reel dọc: khung đứng 9:16, tính theo chiều cao màn hình rồi báo đúng kích thước cho Facebook
  const [reelSize] = useState<{ w: number; h: number } | null>(() => {
    if (!video.facebookUrl || !video.portrait) return null;
    const h = Math.min(720, Math.round(window.innerHeight * 0.78));
    return { w: Math.round((h * 9) / 16), h };
  });

  const frameClass = video.facebookUrl
    ? video.portrait
      ? "mx-auto max-w-full"
      : "mx-auto h-[480px] max-h-[78vh] w-full max-w-[560px]"
    : "aspect-video w-full";
  const frameStyle = reelSize ? { width: reelSize.w, height: reelSize.h } : undefined;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(video.title)}
      className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/95 p-4"
      onClick={onClose}
    >
      <button
        aria-label="Close"
        className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full border border-gold/50 text-xl text-gold hover:bg-gold hover:text-ink"
        onClick={onClose}
      >
        ✕
      </button>
      <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className={`${frameClass} overflow-hidden border border-gold/30 bg-black`} style={frameStyle}>
          {video.youtubeId ? (
            <iframe
              className="size-full"
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
              title={t(video.title)}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : video.facebookUrl ? (
            <iframe
              className="size-full"
              src={facebookEmbedUrl(video.facebookUrl, reelSize?.w, reelSize?.h)}
              title={t(video.title)}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              style={{ border: "none" }}
            />
          ) : (
            <video className="size-full" src={video.file ? videoUrl(video.file) : undefined} poster={video.poster} controls autoPlay playsInline />
          )}
        </div>
        <p className="mt-4 text-center font-display text-xl text-gold-light md:text-left">{t(video.title)}</p>
        {video.facebookUrl && (
          <a
            href={video.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block text-center text-xs tracking-widest text-gold/70 hover:text-gold md:text-left"
          >
            XEM TRÊN FACEBOOK ↗
          </a>
        )}
      </div>
    </div>
  );
}
