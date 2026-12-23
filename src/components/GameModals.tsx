import React, { useEffect, useRef } from 'react';
import { RotateCcw, ArrowRight, Home, Play, Trophy, AlertTriangle, Globe, Sparkles } from 'lucide-react';
import { GameScreen } from '../game/types';
import { getSprite } from '../game/sprites';
import { LANG_OPTIONS, Lang, UI_STRINGS } from '../game/i18n';

interface GameModalsProps {
  lang: Lang;
  screen: GameScreen;
  levelId: number;
  levelTitle: string;
  modalTitle: string;
  modalMessage: string;
  elapsedSeconds: number;
  gagsFound?: number;
  onChangeLang?: (lang: Lang) => void;
  onResume: () => void;
  onRetryLevel: () => void;
  onNextLevel: () => void;
  onGoTitle: () => void;
}

const AngryDogPortrait: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const sp = getSprite('dog_angry');
    const c = canvasRef.current;
    if (!sp || !c) return;
    const ctx = c.getContext('2d')!;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, c.width, c.height);
    const scale = Math.min(c.width / sp.width, c.height / sp.height);
    const dw = sp.width * scale;
    const dh = sp.height * scale;
    ctx.drawImage(sp, (c.width - dw) * 0.5, (c.height - dh) * 0.5, dw, dh);
  }, []);

  if (!getSprite('dog_angry')) {
    return (
      <div className="pixel-panel-rose w-14 h-14 mx-auto mb-4 flex items-center justify-center">
        <AlertTriangle className="w-7 h-7 text-[#FB7185]" />
      </div>
    );
  }
  return <canvas ref={canvasRef} width={160} height={115} className="mx-auto mb-3 pixelated" />;
};

const VICTORY_STARS = [
  { x: 18, y: 18, s: 2, c: '#FDE047', p: 0.2 },
  { x: 46, y: 34, s: 2, c: '#FFFFFF', p: 1.4 },
  { x: 76, y: 14, s: 3, c: '#00E5FF', p: 2.1 },
  { x: 112, y: 26, s: 2, c: '#F472B6', p: 0.8 },
  { x: 204, y: 16, s: 2, c: '#FFFFFF', p: 1.9 },
  { x: 244, y: 32, s: 3, c: '#FDE047', p: 2.7 },
  { x: 278, y: 18, s: 2, c: '#00E5FF', p: 0.5 },
  { x: 302, y: 40, s: 2, c: '#C084FC', p: 1.1 },
  { x: 34, y: 78, s: 2, c: '#00E5FF', p: 2.4 },
  { x: 286, y: 84, s: 2, c: '#FDE047', p: 0.9 },
  { x: 64, y: 108, s: 2, c: '#C084FC', p: 1.7 },
  { x: 256, y: 110, s: 2, c: '#FFFFFF', p: 2.9 },
  { x: 158, y: 10, s: 2, c: '#FFFFFF', p: 0.4 },
];

const UfoVictoryBanner: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hasSprites = Boolean(getSprite('ufo_saucer') || getSprite('diamond_cat'));

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const start = performance.now();

    const drawCentered = (
      sp: HTMLCanvasElement | null,
      cx: number,
      cy: number,
      maxW: number,
      maxH: number
    ) => {
      if (!sp) return;
      const scale = Math.min(maxW / sp.width, maxH / sp.height);
      const dw = Math.round(sp.width * scale);
      const dh = Math.round(sp.height * scale);
      ctx.drawImage(sp, Math.round(cx - dw * 0.5), Math.round(cy - dh * 0.5), dw, dh);
    };

    const render = (now: number) => {
      const t = (now - start) * 0.001;
      const w = c.width;
      const h = c.height;

      ctx.imageSmoothingEnabled = false;

      // Deep night-sky gradient bands (crisp pixel blocks)
      ctx.fillStyle = '#070B1E';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#0F1636';
      ctx.fillRect(0, 36, w, 46);
      ctx.fillStyle = '#1B1F4A';
      ctx.fillRect(0, 82, w, 34);
      ctx.fillStyle = '#2B2152';
      ctx.fillRect(0, 116, w, h - 116);

      // Twinkling pixel stars
      for (const st of VICTORY_STARS) {
        const pulse = 0.45 + 0.55 * Math.sin(t * 2.8 + st.p);
        ctx.globalAlpha = pulse;
        ctx.fillStyle = st.c;
        ctx.fillRect(st.x, st.y, st.s, st.s);
      }
      ctx.globalAlpha = 1;

      const ufoY = 48 + Math.sin(t * 2.2) * 5;

      // Tractor beam cone under the UFO
      ctx.save();
      ctx.fillStyle = 'rgba(0, 229, 255, 0.14)';
      ctx.beginPath();
      ctx.moveTo(w * 0.5 - 24, ufoY + 18);
      ctx.lineTo(w * 0.5 + 24, ufoY + 18);
      ctx.lineTo(w * 0.5 + 68, h - 6);
      ctx.lineTo(w * 0.5 - 68, h - 6);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(253, 224, 71, 0.12)';
      ctx.beginPath();
      ctx.moveTo(w * 0.5 - 10, ufoY + 20);
      ctx.lineTo(w * 0.5 + 10, ufoY + 20);
      ctx.lineTo(w * 0.5 + 28, h - 6);
      ctx.lineTo(w * 0.5 - 28, h - 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Main hovering UFO saucer
      drawCentered(getSprite('ufo_saucer'), w * 0.5, ufoY, 152, 82);

      // Alien crew & heroes celebrating below with the Diamond Cat Figurine
      const zippoBob = Math.sin(t * 3.1) * 2.5;
      const astroBob = Math.sin(t * 2.7 + 1.2) * 2.5;
      const thomasBob = Math.sin(t * 2.9 + 0.6) * 2;
      const torqBob = Math.sin(t * 3.3 + 2.0) * 2;
      const diamondBob = Math.sin(t * 3.6) * 3.5;

      drawCentered(getSprite('alien_zippo'), 52, 102 + zippoBob, 62, 66);
      drawCentered(getSprite('thomas_idle'), 108, 106 + thomasBob, 54, 58);
      drawCentered(getSprite('diamond_cat'), w * 0.5, 103 + diamondBob, 48, 52);
      drawCentered(getSprite('torq_idle'), 212, 106 + torqBob, 54, 58);
      drawCentered(getSprite('alien_astro'), 268, 102 + astroBob, 62, 66);

      // Orbiting sparkles around the Diamond Cat Figurine
      for (let i = 0; i < 4; i++) {
        const ang = t * 2.4 + (i * Math.PI) / 2;
        const sx = Math.round(w * 0.5 + Math.cos(ang) * 24);
        const sy = Math.round(103 + diamondBob + Math.sin(ang) * 16);
        ctx.fillStyle = i % 2 === 0 ? '#FDE047' : '#00E5FF';
        ctx.fillRect(sx, sy, 3, 3);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (!hasSprites) {
    return (
      <div className="pixel-panel-cyan w-16 h-16 mx-auto mb-4 flex items-center justify-center">
        <Trophy className="w-8 h-8 text-[#FDE047]" />
      </div>
    );
  }

  return (
    <div className="mx-auto mb-4 overflow-hidden border-2 border-[#00E5FF] shadow-[0_0_0_2px_#050811] bg-[#070B1E]">
      <canvas ref={canvasRef} width={320} height={140} className="w-full h-auto block pixelated" />
    </div>
  );
};

export const GameModals: React.FC<GameModalsProps> = ({
  lang,
  screen,
  levelId,
  levelTitle,
  modalTitle,
  modalMessage,
  elapsedSeconds,
  gagsFound = 0,
  onChangeLang,
  onResume,
  onRetryLevel,
  onNextLevel,
  onGoTitle,
}) => {
  if (screen === 'TITLE' || screen === 'PLAYING') return null;
  const t = UI_STRINGS[lang];

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#040712]/84 p-4">
      <div className="w-full max-w-md pixel-panel p-7 text-center">
        {screen === 'CAUGHT' && (
          <>
            <AngryDogPortrait />
            <h2 className="font-display text-xl text-[#FB7185] mb-3" style={{ textShadow: '3px 3px 0 #050811' }}>
              {modalTitle || t.caughtDefaultTitle}
            </h2>
            <p className="text-[15px] leading-snug text-[#F4EFE6] mb-6">{modalMessage}</p>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={onRetryLevel}
                className="pixel-btn-gold w-full flex items-center justify-center gap-2 py-3 px-5 font-bold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.retryRoom}</span>
              </button>
              <button
                onClick={onGoTitle}
                className="pixel-btn w-full flex items-center justify-center gap-2 py-2.5 px-5 text-[#E2E8F0] text-sm font-bold cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>{t.toTitleScreen}</span>
              </button>
            </div>
          </>
        )}

        {screen === 'LEVEL_WIN' && (
          <>
            <div className="text-[10px] font-mono-tabular text-[#00E5FF] mb-2">
              {t.chapterCleared(levelId, formatTime(elapsedSeconds))}
            </div>
            <h2 className="font-display text-xl text-[#FDE047] mb-3" style={{ textShadow: '3px 3px 0 #050811' }}>
              {levelTitle}
            </h2>
            <div className="inline-flex items-center gap-1.5 pixel-panel-purple px-3 py-1 mb-4 text-xs font-bold text-[#FDE047]">
              <Sparkles className="w-3.5 h-3.5 text-[#C084FC]" />
              <span>{t.gagsFoundBadge(gagsFound)}</span>
            </div>
            <p className="text-[15px] leading-snug text-[#F4EFE6] mb-6">{modalMessage}</p>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={onNextLevel}
                className="pixel-btn-gold w-full flex items-center justify-center gap-2 py-3 px-5 font-bold cursor-pointer"
              >
                <span>{t.nextChapter}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onRetryLevel}
                className="pixel-btn w-full flex items-center justify-center gap-2 py-2.5 px-5 text-[#E2E8F0] text-sm font-bold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.replayRoom}</span>
              </button>
            </div>
          </>
        )}

        {screen === 'GAME_VICTORY' && (
          <>
            <UfoVictoryBanner />
            <div className="text-[10px] font-mono-tabular text-[#00E5FF] mb-2">
              {t.allClearedBadge}
            </div>
            <h2 className="font-display text-2xl text-[#FDE047] mb-3" style={{ textShadow: '3px 3px 0 #050811' }}>
              {t.victoryHeading}
            </h2>
            <div className="inline-flex items-center gap-1.5 pixel-panel-purple px-3 py-1 mb-4 text-xs font-bold text-[#FDE047]">
              <Sparkles className="w-3.5 h-3.5 text-[#C084FC]" />
              <span>{t.gagsFoundBadge(gagsFound)}</span>
            </div>
            <p className="text-[15px] leading-snug text-[#F4EFE6] mb-6">{modalMessage}</p>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={onGoTitle}
                className="pixel-btn-gold w-full flex items-center justify-center gap-2 py-3 px-5 font-bold cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>{t.toTitleScreen}</span>
              </button>
            </div>
          </>
        )}

        {screen === 'PAUSED' && (
          <>
            <h2 className="font-display text-2xl text-[#FDE047] mb-2" style={{ textShadow: '3px 3px 0 #050811' }}>
              {t.pauseHeading}
            </h2>
            <p className="text-xs text-[#CBD5E1] mb-5">
              {t.pauseChapterLine(levelId, levelTitle)}
            </p>

            {onChangeLang && (
              <div className="flex items-center justify-center gap-1.5 mb-5">
                <Globe className="w-4 h-4 text-[#00E5FF] mr-1" />
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => onChangeLang(opt.id)}
                    className={`px-3 py-1.5 text-xs font-bold cursor-pointer ${
                      lang === opt.id ? 'pixel-btn-gold' : 'pixel-btn text-[#E2E8F0]'
                    }`}
                  >
                    {opt.native}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-col gap-2.5">
              <button
                onClick={onResume}
                className="pixel-btn-gold w-full flex items-center justify-center gap-2 py-3 px-5 font-bold cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{t.resumeGame}</span>
              </button>
              <button
                onClick={onRetryLevel}
                className="pixel-btn w-full flex items-center justify-center gap-2 py-2.5 px-5 text-[#E2E8F0] text-sm font-bold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.restartRoomTip}</span>
              </button>
              <button
                onClick={onGoTitle}
                className="pixel-btn w-full flex items-center justify-center gap-2 py-2.5 px-5 text-[#CBD5E1] text-sm font-bold cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>{t.exitToMenu}</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
