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
            <div className="pixel-panel-gold w-14 h-14 mx-auto mb-4 flex items-center justify-center">
              <Trophy className="w-7 h-7 text-[#FDE047]" />
            </div>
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
