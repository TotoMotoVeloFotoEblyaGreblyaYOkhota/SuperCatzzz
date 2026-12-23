import React, { useEffect, useState } from 'react';
import { Play, Layers, Volume2, VolumeX, Music, ChevronRight, Lock, Globe } from 'lucide-react';
import { LEVELS } from '../game/levels';
import { LANG_OPTIONS, Lang, translateGameText, UI_STRINGS } from '../game/i18n';

interface TitleScreenProps {
  lang: Lang;
  unlockedLevel: number;
  isMuted: boolean;
  isMusicMuted?: boolean;
  onChangeLang: (lang: Lang) => void;
  onToggleMute: () => void;
  onToggleMusic?: () => void;
  onStartLevel: (levelId: number) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  lang,
  unlockedLevel,
  isMuted,
  isMusicMuted = false,
  onChangeLang,
  onToggleMute,
  onToggleMusic,
  onStartLevel,
}) => {
  const [showChapters, setShowChapters] = useState(false);
  const [imgSrc, setImgSrc] = useState('/src/assets/images/pixel_title_art_1798020792265.jpg');
  const [imgError, setImgError] = useState(false);
  const t = UI_STRINGS[lang];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onStartLevel(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onStartLevel]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#070A18] text-[#F4EFE6]">
      {/* Authentic 16-bit Gobliins Pixel-Art Key-Art Backdrop */}
      {!imgError ? (
        <img
          src={imgSrc}
          alt={t.titleAlt}
          referrerPolicy="no-referrer"
          onError={() => {
            if (imgSrc.includes('pixel_title_art')) {
              setImgSrc('/src/assets/images/title_tower_cats_1795460610108.jpg');
            } else {
              setImgError(true);
            }
          }}
          className="absolute inset-0 w-full h-full object-cover pixelated animate-slow-pan pointer-events-none"
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 75% 40%, #1C3F82 0%, #0B1538 45%, #070A18 100%)',
          }}
        />
      )}

      {/* Hard retro scrim on left side so pixel typography reads crisply */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050814]/94 via-[#070D21]/75 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050814]/92 to-transparent pointer-events-none" />

      {/* Top right language, music & audio toggles in beveled pixel style */}
      <div className="absolute top-5 right-5 z-20 flex flex-wrap items-center justify-end gap-2.5">
        <div
          className="pixel-panel flex items-center p-1 gap-1"
          role="group"
          aria-label={t.languageLabel}
        >
          <Globe className="w-4 h-4 text-[#00E5FF] mx-1 shrink-0" />
          {LANG_OPTIONS.map((opt) => {
            const active = lang === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => onChangeLang(opt.id)}
                title={opt.native}
                className={`px-2 py-1 text-xs font-bold cursor-pointer ${
                  active
                    ? 'bg-[#F5B82E] text-[#070A18]'
                    : 'text-[#CBD5E1] hover:text-white hover:bg-white/10'
                }`}
              >
                {opt.short}
              </button>
            );
          })}
        </div>

        {onToggleMusic && (
          <button
            onClick={onToggleMusic}
            className="pixel-btn flex items-center gap-2 px-3 py-2 text-xs font-bold text-[#E2E8F0] cursor-pointer"
            title={isMusicMuted ? t.musicEnableTip : t.musicDisableTip}
          >
            <Music
              className={`w-4 h-4 ${isMusicMuted || isMuted ? 'text-[#94A3B8] opacity-60' : 'text-[#C084FC]'}`}
            />
            <span className="whitespace-nowrap">{isMusicMuted ? t.musicOffLabel : t.musicOnLabel}</span>
          </button>
        )}
        <button
          onClick={onToggleMute}
          className="pixel-btn flex items-center gap-2 px-3 py-2 text-xs font-bold text-[#E2E8F0] cursor-pointer"
          title={isMuted ? t.soundEnableTip : t.soundDisableTip}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-[#94A3B8]" /> : <Volume2 className="w-4 h-4 text-[#F5B82E]" />}
          <span className="whitespace-nowrap">{isMuted ? t.soundOffLabel : t.soundOnLabel}</span>
        </button>
      </div>

      {/* Main Hero Lockup */}
      <div className="relative z-10 h-full flex flex-col justify-between px-8 md:px-14 py-9 max-w-2xl">
        <div className="pt-4">
          <div className="inline-block pixel-panel-gold px-3 py-1 mb-5 text-[11px] font-bold tracking-wider text-[#FDE047] uppercase">
            {t.eyebrow}
          </div>

          <h1
            className="font-display text-3xl sm:text-4xl md:text-[42px] leading-[1.2] text-[#FDE047] mb-3"
            style={{
              textShadow: '4px 4px 0 #050811, -2px -2px 0 #7C2D12, 0 6px 0 #050811',
            }}
          >
            {t.svgTitleTop}
          </h1>

          <div
            className="font-display text-base sm:text-lg text-[#00E5FF] mb-5 tracking-wider"
            style={{ textShadow: '3px 3px 0 #050811' }}
          >
            {t.svgTitleSub}
          </div>

          <div className="pixel-panel p-4 mb-7 max-w-lg">
            <p className="text-[15px] leading-relaxed text-[#E2E8F0]">
              {t.heroBeforeThomas}
              <span className="text-[#C084FC] font-bold">{t.heroThomasName}</span>
              {t.heroMid}
              <span className="text-[#00E5FF] font-bold">{t.heroTorqName}</span>
              {t.heroAfterTorq}
            </p>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3.5">
            <button
              onClick={() => onStartLevel(unlockedLevel > 1 ? unlockedLevel : 1)}
              className="pixel-btn-gold flex items-center gap-3 px-6 py-3.5 text-base font-bold cursor-pointer whitespace-nowrap"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>{unlockedLevel > 1 ? t.continueChapter(unlockedLevel) : t.startEscape}</span>
            </button>

            <button
              onClick={() => setShowChapters((v) => !v)}
              className="pixel-btn flex items-center gap-2 px-5 py-3.5 text-sm font-bold text-[#E2E8F0] cursor-pointer whitespace-nowrap"
            >
              <Layers className="w-4 h-4 text-[#00E5FF]" />
              <span>{t.chooseChapterBtn}</span>
            </button>
          </div>

          {/* Chapter Selector Drawer */}
          {showChapters && (
            <div className="pixel-panel mt-5 p-4 max-w-xl">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-[#FDE047]">
                  {t.chaptersHeading}
                </span>
                {unlockedLevel > 1 && (
                  <button
                    onClick={() => onStartLevel(1)}
                    className="text-xs text-[#00E5FF] hover:underline cursor-pointer"
                  >
                    {t.startFromCh1}
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                {LEVELS.map((lvl) => {
                  const isUnlocked = lvl.id <= unlockedLevel;
                  return (
                    <button
                      key={lvl.id}
                      onClick={() => onStartLevel(lvl.id)}
                      className="pixel-btn flex items-center justify-between gap-2 px-3 py-2 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono-tabular text-[#00E5FF] mb-0.5">
                          {t.chapterWord} {String(lvl.id).padStart(2, '0')}
                        </div>
                        <div className="text-xs font-bold text-[#F4EFE6] truncate">
                          {translateGameText(lvl.title, lang)}
                        </div>
                      </div>
                      {isUnlocked ? (
                        <ChevronRight className="w-4 h-4 text-[#F5B82E] shrink-0" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="text-xs font-bold text-[#CBD5E1] tracking-wide" style={{ textShadow: '2px 2px 0 #050811' }}>
          {t.controlsHintLine}
        </div>
      </div>
    </div>
  );
};
