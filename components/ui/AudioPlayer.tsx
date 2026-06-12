"use client";

import { useState, useRef, useEffect } from "react";

interface AudioPlayerProps {
  src: string;
  title: string;
  artist: string;
  locale: string;
}

export default function AudioPlayer({ src, title, artist, locale }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(false);
  const isRTL = locale === "ar";

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => { setDuration(audio.duration); setLoading(false); };
    const onEnded = () => setIsPlaying(false);
    const onWaiting = () => setLoading(true);
    const onCanPlay = () => setLoading(false);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("canplay", onCanPlay);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("canplay", onCanPlay);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      setLoading(true);
      await audio.play();
      setIsPlaying(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const val = parseFloat(e.target.value);
    audio.currentTime = val;
    setCurrentTime(val);
  };

  const formatTime = (s: number) => {
    if (!s || isNaN(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className="rounded-2xl p-6"
      style={{
        background: "linear-gradient(145deg, #1a1510 0%, #0d0d0d 100%)",
        border: "1px solid rgba(201,169,110,0.15)",
      }}
    >
      <audio ref={audioRef} src={src} preload="metadata" />

      <div className={`flex items-center gap-5 mb-5 ${isRTL ? "flex-row-reverse" : ""}`}>
        {/* Play button */}
        <button
          onClick={togglePlay}
          disabled={loading}
          className="w-14 h-14 rounded-full bg-gold hover:bg-gold-light text-charcoal-deep flex items-center justify-center transition-all hover:scale-105 flex-shrink-0 disabled:opacity-50"
          aria-label={isPlaying
            ? (locale === "ar" ? "إيقاف مؤقت" : "Pause")
            : (locale === "ar" ? "تشغيل" : "Play")}
        >
          {loading ? (
            <span className="text-xs animate-pulse">...</span>
          ) : isPlaying ? (
            <span className="text-lg font-bold">⏸</span>
          ) : (
            <span className="text-lg ms-1">▶</span>
          )}
        </button>

        {/* Track info */}
        <div className={`flex-1 min-w-0 ${isRTL ? "text-right" : "text-left"}`}>
          <div className="text-ivory font-semibold font-cairo truncate">{title}</div>
          <div className="text-ivory/40 text-sm">{artist}</div>
        </div>

        {/* Quality badge */}
        <div className="flex-shrink-0 glass rounded-full px-3 py-1">
          <span className="text-gold/50 text-xs">320kbps</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="space-y-2">
        <div className="relative h-1 bg-ivory/10 rounded-full overflow-hidden cursor-pointer">
          <div
            className="absolute inset-y-0 left-0 bg-gold rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="absolute inset-0 w-full opacity-0 cursor-pointer"
            aria-label={locale === "ar" ? "شريط التقدم" : "Progress"}
          />
        </div>
        <div className={`flex justify-between text-xs text-ivory/30 ${isRTL ? "flex-row-reverse" : ""}`}>
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Note */}
      <p className={`text-ivory/20 text-xs mt-4 ${isRTL ? "text-right" : "text-left"}`}>
        {locale === "ar"
          ? "★ تسجيل ماستر نهائي — جميع الحقوق محفوظة لعمران البقاعي"
          : "★ Final master recording — All rights reserved to Omran AlBukaai"}
      </p>
    </div>
  );
}
