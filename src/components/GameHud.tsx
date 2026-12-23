import React, { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Maximize2,
  Minimize2,
  Moon,
  Hand,
  Zap,
  HelpCircle,
  RotateCcw,
  Volume2,
  VolumeX,
  Pause,
  Briefcase,
  Music,
  Globe,
  X,
} from 'lucide-react';
import { CatId, InventoryItem, ThomasSpell, TorqSkill } from '../game/types';
import { getSprite, SpriteKey } from '../game/sprites';
import { LANG_OPTIONS, Lang, translateGameText, UI_STRINGS } from '../game/i18n';

export interface SpeechBannerData {
  id: number;
  who: CatId | 'dog' | 'system';
  text: string;
  isIntro?: boolean;
}

interface GameHudProps {
  lang: Lang;
  levelId: number;
  levelTitle: string;
  activeCat: CatId;
  thomasSpell: ThomasSpell;
  torqSkill: TorqSkill;
  inventory: InventoryItem[];
  selectedItemId: string | null;
  hoverLabel: string | null;
  speechBanner: SpeechBannerData | null;
  hintTier: number;
  hintText: string | null;
  isMuted: boolean;
  isMusicMuted?: boolean;
  isVoiceSpeaking?: boolean;
  onCycleLang?: () => void;
  onSelectCat: (cat: CatId) => void;
  onSelectSpell: (spell: ThomasSpell) => void;
  onSelectSkill: (skill: TorqSkill) => void;
  onSelectItem: (itemId: string | null) => void;
  onRequestHint: () => void;
  onCloseHint: () => void;
  onDismissSpeech: () => void;
  onReplaySpeech?: () => void;
  onSpeakHint?: () => void;
  onRestartLevel: () => void;
  onToggleMute: () => void;
  onToggleMusic?: () => void;
  onPause: () => void;
}

const RasterThumb: React.FC<{ spriteKey: SpriteKey; cropBust?: boolean; size?: number }> = ({
  spriteKey,
  cropBust = false,
  size = 38,
}) => {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let timer: number | undefined;
    const draw = () => {
      const sp = getSprite(spriteKey);
      const c = ref.current;
      if (!c) return;
      if (!sp) {
        timer = window.setTimeout(draw, 120);
        return;
      }
      const ctx = c.getContext('2d')!;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, c.width, c.height);
      const sh = cropBust ? sp.height * 0.78 : sp.height;
      const scale = Math.min(c.width / sp.width, c.height / sh);
      const dw = sp.width * scale;
      const dh = sh * scale;
      ctx.drawImage(
        sp,
        0,
        0,
        sp.width,
        sh,
        Math.round((c.width - dw) * 0.5),
        Math.round((c.height - dh) * 0.5),
        Math.round(dw),
        Math.round(dh)
      );
    };
    draw();
    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [spriteKey, cropBust, size]);

  return (
    <canvas
      ref={ref}
      width={size}
      height={size}
      className="shrink-0 pointer-events-none pixelated"
      style={{ width: size, height: size }}
    />
  );
};

function getItemSpriteKey(icon: InventoryItem['icon']): SpriteKey {
  switch (icon) {
    case 'key':
      return 'prop_key';
    case 'fuse':
      return 'prop_fuse';
    case 'gear':
      return 'prop_gear';
    case 'keycard':
      return 'prop_keycard';
    case 'bone':
      return 'prop_bone';
    case 'chip':
      return 'prop_fuse';
    case 'wrench':
      return 'prop_lever';
    case 'duck':
      return 'prop_duck';
    case 'sock':
      return 'prop_sock';
    case 'fishbone':
      return 'prop_fishbone';
    case 'cheese':
      return 'prop_cheese';
    case 'mug':
      return 'prop_mug';
    case 'mouse':
      return 'prop_mouse';
    case 'anvil':
      return 'prop_anvil';
    case 'duster':
      return 'prop_duster';
    case 'diamond_cat':
      return 'diamond_cat';
    case 'star_cube':
      return 'prop_star_cube';
    case 'moon_prism':
      return 'prop_moon_prism';
    case 'laser_pointer':
      return 'prop_laser_pointer';
    case 'star_treats':
      return 'prop_star_treats';
    default:
      return 'prop_key';
  }
}

export const GameHud: React.FC<GameHudProps> = ({
  lang,
  levelId,
  levelTitle,
  activeCat,
  thomasSpell,
  torqSkill,
  inventory,
  selectedItemId,
  hoverLabel,
  speechBanner,
  hintTier,
  hintText,
  isMuted,
  isMusicMuted = false,
  isVoiceSpeaking = false,
  onCycleLang,
  onSelectCat,
  onSelectSpell,
  onSelectSkill,
  onSelectItem,
  onRequestHint,
  onCloseHint,
  onDismissSpeech,
  onReplaySpeech,
  onSpeakHint,
  onRestartLevel,
  onToggleMute,
  onToggleMusic,
  onPause,
}) => {
  const [dockHoverLabel, setDockHoverLabel] = useState<string | null>(null);
  const t = UI_STRINGS[lang];
  const langMeta = LANG_OPTIONS.find((o) => o.id === lang) || LANG_OPTIONS[0];

  const spells: Array<{ id: ThomasSpell; tooltip: string; icon: React.ReactNode }> = [
    { id: 'telekinesis', tooltip: t.spells.telekinesis, icon: <Sparkles className="w-[18px] h-[18px]" /> },
    { id: 'enlarge', tooltip: t.spells.enlarge, icon: <Maximize2 className="w-[18px] h-[18px]" /> },
    { id: 'shrink', tooltip: t.spells.shrink, icon: <Minimize2 className="w-[18px] h-[18px]" /> },
    { id: 'shadow', tooltip: t.spells.shadow, icon: <Moon className="w-[18px] h-[18px]" /> },
  ];

  const skills: Array<{ id: TorqSkill; tooltip: string; icon: React.ReactNode }> = [
    { id: 'paws', tooltip: t.skills.paws, icon: <Hand className="w-[18px] h-[18px]" /> },
    { id: 'hack', tooltip: t.skills.hack, icon: <Zap className="w-[18px] h-[18px]" /> },
  ];

  const activeHoverText = dockHoverLabel || hoverLabel;

  const speakerMeta = speechBanner
    ? speechBanner.who === 'thomas'
      ? { name: t.thomasSpeaker, panelClass: 'pixel-panel-purple', accent: 'text-[#C084FC]', sprite: 'thomas_idle' as SpriteKey }
      : speechBanner.who === 'torquemada'
        ? { name: t.torqSpeaker, panelClass: 'pixel-panel-cyan', accent: 'text-[#00E5FF]', sprite: 'torq_idle' as SpriteKey }
        : speechBanner.who === 'dog'
          ? { name: t.dogSpeaker, panelClass: 'pixel-panel-rose', accent: 'text-[#FB7185]', sprite: 'dog_angry' as SpriteKey }
          : { name: `${t.chapterWord} ${String(levelId).padStart(2, '0')}`, panelClass: 'pixel-panel-gold', accent: 'text-[#FDE047]', sprite: null }
    : null;

  return (
    <>
      {/* TOP FLOATING 16-BIT INFORMATION WINDOW */}
      <div className="fixed top-3 inset-x-0 z-30 flex flex-col items-center gap-1.5 px-4 pointer-events-none">
        {hintText && (
          <div className="pointer-events-auto w-full max-w-xl pixel-panel-gold px-4 py-3">
            <div className="flex items-center justify-between gap-3 mb-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#FDE047]">
                <span>
                  {t.chapterWord} {String(levelId).padStart(2, '0')} · {levelTitle}
                </span>
                <span className="text-[#64748B]">•</span>
                <span>{hintTier === 1 ? t.hintWord : t.stepPlanWord}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {onSpeakHint && (
                  <button
                    onClick={onSpeakHint}
                    className={`p-1 hover:bg-white/10 cursor-pointer ${
                      isVoiceSpeaking ? 'text-[#00E5FF]' : 'text-[#FDE047] hover:text-white'
                    }`}
                    title={t.speakHintTip}
                    aria-label={t.speakHintTip}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={onCloseHint}
                  className="p-1 text-[#CBD5E1] hover:text-white hover:bg-white/10 cursor-pointer"
                  aria-label={t.closeHintTip}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-[14px] leading-snug text-[#F4EFE6]">{hintText}</p>
          </div>
        )}

        {!hintText && speechBanner && speakerMeta && (
          <div
            className={`pointer-events-auto w-full max-w-xl ${speakerMeta.panelClass} px-3.5 py-2.5 flex items-start gap-3`}
          >
            {speakerMeta.sprite && (
              <div className="pixel-slot w-11 h-11 flex items-center justify-center shrink-0 overflow-hidden">
                <RasterThumb spriteKey={speakerMeta.sprite} cropBust size={38} />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-0.5">
                <span className={`text-xs font-bold ${speakerMeta.accent}`}>{speakerMeta.name}</span>
                {speechBanner.isIntro && (
                  <span className="text-xs font-bold text-[#FDE047] truncate">
                    · {t.chapterWord} {String(levelId).padStart(2, '0')}: {levelTitle}
                  </span>
                )}
              </div>
              <p className="text-[14px] leading-snug text-[#F4EFE6]">{speechBanner.text}</p>
            </div>
            <div className="flex items-center gap-0.5 shrink-0">
              {onReplaySpeech && (
                <button
                  onClick={onReplaySpeech}
                  className={`p-1 hover:bg-white/10 cursor-pointer ${
                    isVoiceSpeaking ? 'text-[#00E5FF]' : 'text-[#CBD5E1] hover:text-white'
                  }`}
                  title={t.replaySpeechTip}
                  aria-label={t.replaySpeechTip}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                onClick={onDismissSpeech}
                className="p-1 text-[#CBD5E1] hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
                aria-label={t.dismissSpeechTip}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {activeHoverText && (
          <div className="pixel-panel px-3.5 py-1 text-xs font-bold text-[#FDE047] max-w-[90vw] truncate">
            {activeHoverText}
          </div>
        )}
      </div>

      {/* BOTTOM GROUPED ICON-ONLY DOCK (Gobliins 16-bit beveled pixel toolbar!) */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30 max-w-[96vw]">
        <div
          className="pixel-panel flex items-center gap-1.5 px-2.5 py-2 overflow-x-auto"
          onMouseLeave={() => setDockHoverLabel(null)}
        >
          {/* 1. Hero Cats */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => onSelectCat('thomas')}
              onMouseEnter={() => setDockHoverLabel(t.thomasDockTip)}
              title={t.thomasDockTip}
              aria-label={t.thomasSpeaker}
              className={`w-10 h-10 flex items-center justify-center cursor-pointer overflow-hidden ${
                activeCat === 'thomas' ? 'pixel-panel-purple scale-105' : 'pixel-slot opacity-75 hover:opacity-100'
              }`}
            >
              <RasterThumb spriteKey="thomas_idle" cropBust size={34} />
            </button>

            <button
              onClick={() => onSelectCat('torquemada')}
              onMouseEnter={() => setDockHoverLabel(t.torqDockTip)}
              title={t.torqDockTip}
              aria-label={t.torqSpeaker}
              className={`w-10 h-10 flex items-center justify-center cursor-pointer overflow-hidden ${
                activeCat === 'torquemada' ? 'pixel-panel-cyan scale-105' : 'pixel-slot opacity-75 hover:opacity-100'
              }`}
            >
              <RasterThumb spriteKey="torq_idle" cropBust size={34} />
            </button>
          </div>

          <div className="w-[3px] h-7 bg-[#050811] mx-0.5 shrink-0" />

          {/* 2. Active Cat Abilities (icons only) */}
          <div className="flex items-center gap-1.5 shrink-0">
            {activeCat === 'thomas'
              ? spells.map((sp) => {
                  const isActive = thomasSpell === sp.id;
                  return (
                    <button
                      key={sp.id}
                      onClick={() => onSelectSpell(sp.id)}
                      onMouseEnter={() => setDockHoverLabel(sp.tooltip)}
                      title={sp.tooltip}
                      aria-label={sp.tooltip}
                      className={`w-10 h-10 flex items-center justify-center cursor-pointer ${
                        isActive
                          ? 'pixel-panel-purple text-[#FDE047]'
                          : 'pixel-btn text-[#C084FC] hover:text-white'
                      }`}
                    >
                      {sp.icon}
                    </button>
                  );
                })
              : skills.map((sk) => {
                  const isActive = torqSkill === sk.id && !selectedItemId;
                  return (
                    <button
                      key={sk.id}
                      onClick={() => {
                        onSelectItem(null);
                        onSelectSkill(sk.id);
                      }}
                      onMouseEnter={() => setDockHoverLabel(sk.tooltip)}
                      title={sk.tooltip}
                      aria-label={sk.tooltip}
                      className={`w-10 h-10 flex items-center justify-center cursor-pointer ${
                        isActive
                          ? 'pixel-panel-cyan text-[#00E5FF]'
                          : 'pixel-btn text-[#38BDF8] hover:text-white'
                      }`}
                    >
                      {sk.icon}
                    </button>
                  );
                })}
          </div>

          <div className="w-[3px] h-7 bg-[#050811] mx-0.5 shrink-0" />

          {/* 3. Inventory Slots (icons only — supports all 8 new Gobliins humor items!) */}
          <div className="flex items-center gap-1.5 shrink-0">
            {inventory.length === 0 ? (
              <div
                onMouseEnter={() => setDockHoverLabel(t.emptyPackTip)}
                title={t.emptyPackTip}
                className="pixel-slot w-10 h-10 flex items-center justify-center text-[#64748B]"
              >
                <Briefcase className="w-[17px] h-[17px]" />
              </div>
            ) : (
              inventory.map((item) => {
                const isEquipped = selectedItemId === item.id && activeCat === 'torquemada';
                const itemName = translateGameText(item.name, lang);
                const itemDesc = translateGameText(item.description, lang);
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectCat('torquemada');
                      onSelectItem(isEquipped ? null : item.id);
                    }}
                    onMouseEnter={() => setDockHoverLabel(`${itemName} — ${itemDesc}`)}
                    title={`${itemName}: ${itemDesc}`}
                    aria-label={itemName}
                    className={`w-10 h-10 flex items-center justify-center cursor-pointer ${
                      isEquipped ? 'pixel-panel-gold scale-105' : 'pixel-btn'
                    }`}
                  >
                    <RasterThumb spriteKey={getItemSpriteKey(item.icon)} size={30} />
                  </button>
                );
              })
            )}
          </div>

          <div className="w-[3px] h-7 bg-[#050811] mx-0.5 shrink-0" />

          {/* 4. Utility Controls (icons only) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={onRequestHint}
              onMouseEnter={() =>
                setDockHoverLabel(
                  hintTier === 0 ? t.hintShowTip : hintTier === 1 ? t.hintPlanTip : t.hintHideTip
                )
              }
              title={t.hintShowTip}
              aria-label={t.hintWord}
              className={`w-10 h-10 flex items-center justify-center cursor-pointer ${
                hintTier > 0 ? 'pixel-panel-gold text-[#FDE047]' : 'pixel-btn text-[#FDE047]'
              }`}
            >
              <HelpCircle className="w-[18px] h-[18px]" />
            </button>

            <button
              onClick={onRestartLevel}
              onMouseEnter={() => setDockHoverLabel(t.restartRoomTip)}
              title={t.restartRoomTip}
              aria-label={t.restartRoomTip}
              className="pixel-btn w-10 h-10 text-[#E2E8F0] flex items-center justify-center cursor-pointer"
            >
              <RotateCcw className="w-[17px] h-[17px]" />
            </button>

            {onToggleMusic && (
              <button
                onClick={onToggleMusic}
                onMouseEnter={() =>
                  setDockHoverLabel(
                    isMusicMuted ? t.musicLoopEnableTip : t.musicLoopDisableTip
                  )
                }
                title={isMusicMuted ? t.musicEnableTip : t.musicDisableTip}
                aria-label={isMusicMuted ? t.musicEnableTip : t.musicDisableTip}
                className="relative pixel-btn w-10 h-10 text-[#E2E8F0] flex items-center justify-center cursor-pointer"
              >
                <Music
                  className={`w-[17px] h-[17px] ${
                    isMusicMuted || isMuted ? 'text-[#64748B] opacity-55' : 'text-[#C084FC]'
                  }`}
                />
                {(isMusicMuted || isMuted) && (
                  <span className="absolute w-5 h-[2px] bg-[#94A3B8] rotate-45 pointer-events-none" />
                )}
              </button>
            )}

            <button
              onClick={onToggleMute}
              onMouseEnter={() =>
                setDockHoverLabel(isMuted ? t.soundEnableTip : t.soundDisableTip)
              }
              title={isMuted ? t.soundEnableTip : t.soundDisableTip}
              aria-label={isMuted ? t.soundEnableTip : t.soundDisableTip}
              className="pixel-btn w-10 h-10 flex items-center justify-center cursor-pointer"
            >
              {isMuted ? (
                <VolumeX className="w-[18px] h-[18px] text-[#94A3B8]" />
              ) : (
                <Volume2 className="w-[18px] h-[18px] text-[#00E5FF]" />
              )}
            </button>

            {onCycleLang && (
              <button
                onClick={onCycleLang}
                onMouseEnter={() =>
                  setDockHoverLabel(t.languageTip(langMeta.native, langMeta.short))
                }
                title={t.languageTip(langMeta.native, langMeta.short)}
                aria-label={t.languageTip(langMeta.native, langMeta.short)}
                className="pixel-btn w-10 h-10 text-[#00E5FF] flex items-center justify-center cursor-pointer"
              >
                <Globe className="w-[17px] h-[17px]" />
              </button>
            )}

            <button
              onClick={onPause}
              onMouseEnter={() => setDockHoverLabel(t.pauseTip(levelId, levelTitle))}
              title={t.pauseAria}
              aria-label={t.pauseAria}
              className="pixel-btn w-10 h-10 text-[#E2E8F0] flex items-center justify-center cursor-pointer"
            >
              <Pause className="w-[17px] h-[17px]" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
