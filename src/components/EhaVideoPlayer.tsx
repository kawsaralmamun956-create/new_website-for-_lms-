"use client";

import { useState } from "react";

interface EhaVideoPlayerProps {
  url: string;
  thumbnail?: string;
  title?: string;
  className?: string;
}

function parseUniversalVideo(rawUrl: string): { kind: "video" | "iframe"; src: string; autoThumb?: string } | null {
  const u = (rawUrl || "").trim();
  if (!u) return null;
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(u)) return { kind: "video", src: u };

  const yt = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (yt) {
    return {
      kind: "iframe",
      src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1`,
      autoThumb: `https://img.youtube.com/vi/${yt[1]}/hqdefault.jpg`,
    };
  }
  const vimeo = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return { kind: "iframe", src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1` };

  const drive = u.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
  if (drive) return { kind: "iframe", src: `https://drive.google.com/file/d/${drive[1]}/preview` };

  const loom = u.match(/loom\.com\/share\/([A-Za-z0-9]+)/);
  if (loom) return { kind: "iframe", src: `https://www.loom.com/embed/${loom[1]}?autoplay=1` };

  const wistia = u.match(/wistia\.(?:com|net)\/(?:medias|embed\/iframe)\/([A-Za-z0-9]+)/);
  if (wistia) return { kind: "iframe", src: `https://fast.wistia.net/embed/iframe/${wistia[1]}?autoPlay=true` };

  if (/facebook\.com|fb\.watch/i.test(u)) {
    return { kind: "iframe", src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(u)}&show_text=0&autoplay=1` };
  }
  if (/^https?:\/\//i.test(u)) return { kind: "iframe", src: u };
  return null;
}

export default function EhaVideoPlayer({ url, thumbnail, title = "ভিডিও দেখুন", className = "" }: EhaVideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const parsed = parseUniversalVideo(url);
  if (!parsed) return null;

  const poster = thumbnail || parsed.autoThumb || "";

  return (
    <div className={`relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 shadow-lg ${className}`}>
      {playing ? (
        parsed.kind === "video" ? (
          <video src={parsed.src} controls autoPlay playsInline className="w-full h-full object-cover" />
        ) : (
          <iframe
            src={parsed.src}
            title={title}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            className="w-full h-full border-0"
          />
        )
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={title}
          className="group relative w-full h-full block text-left"
        >
          {poster ? (
            <img src={poster} alt={title} className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-800 via-blue-900 to-slate-900" />
          )}
          <div className="absolute inset-0 bg-slate-900/35 group-hover:bg-slate-900/25 transition-colors flex flex-col items-center justify-center gap-2.5">
            <span className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 border-[3px] border-white/90 text-white flex items-center justify-center shadow-xl animate-pulse group-hover:scale-110 transition-transform">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="px-3 py-1 rounded-full bg-black/55 text-white text-xs font-semibold backdrop-blur-sm">
              ক্লিক করে ভিডিও দেখুন
            </span>
          </div>
        </button>
      )}
    </div>
  );
}
