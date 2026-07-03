"use client";

import { useRef, useState } from "react";
import { Languages, Volume2, VolumeX } from "lucide-react";
import { changeLocale } from "@/i18n";
import type { Locale } from "@/lib/guozu/types";

interface Props {
  locale: Locale;
  text: Record<string, string>;
}

export function TopControls({ locale, text }: Props) {
  const [bgmOn, setBgmOn] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ osc: OscillatorNode; gain: GainNode } | null>(null);

  async function toggleLanguage() {
    await changeLocale(locale === "zh-CN" ? "en-US" : "zh-CN");
  }

  function toggleBgm() {
    if (bgmOn) {
      nodesRef.current?.osc.stop();
      nodesRef.current?.gain.disconnect();
      nodesRef.current = null;
      setBgmOn(false);
      return;
    }

    const context = new AudioContext();
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = "triangle";
    osc.frequency.value = 92;
    gain.gain.value = 0.025;
    osc.connect(gain);
    gain.connect(context.destination);
    osc.start();
    audioRef.current = context;
    nodesRef.current = { osc, gain };
    setBgmOn(true);
  }

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[#d9aa45]/25 bg-[#08070a]/88 px-3 py-2 backdrop-blur">
      <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d9aa45]">
        {text.aiMode}
      </div>
      <div className="flex items-center gap-2">
        <button
          data-control-id="global-language-toggle"
          type="button"
          onClick={toggleLanguage}
          className="flex h-8 items-center gap-1 rounded-md border border-[#d9aa45]/45 bg-[#111015] px-2 text-xs font-bold text-[#f1e6d2] active:scale-95"
        >
          <Languages className="size-3.5" />
          {locale === "zh-CN" ? text.en : text.zh}
        </button>
        <button
          data-control-id="global-bgm-toggle"
          type="button"
          onClick={toggleBgm}
          className="flex h-8 items-center gap-1 rounded-md border border-[#d9aa45]/45 bg-[#111015] px-2 text-xs font-bold text-[#f1e6d2] active:scale-95"
          aria-pressed={bgmOn}
        >
          {bgmOn ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5" />}
          {text.bgm}
        </button>
      </div>
    </header>
  );
}
