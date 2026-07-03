"use client";

import { Home, Trophy } from "lucide-react";
import type { GameState, Locale, StrategyId } from "@/lib/guozu/types";
import { StatStrip } from "./stat-strip";
import { StrategyGrid } from "./strategy-grid";
import { EventPanel } from "./event-panel";

interface Props {
  locale: Locale;
  state: GameState;
  text: Record<string, string>;
  trophyLabel: string;
  onHome: () => void;
  onChoose: (strategy: StrategyId) => void;
  onCustomPrompt: (value: string) => void;
  onSubmitCustom: () => void;
  onAccept: () => void;
  onGoMatch: () => void;
}

export function CycleScreen({
  locale,
  state,
  text,
  trophyLabel,
  onHome,
  onChoose,
  onCustomPrompt,
  onSubmitCustom,
  onAccept,
  onGoMatch,
}: Props) {
  return (
    <section className="flex flex-1 flex-col">
      <div className="flex items-center justify-between px-3 py-2">
        <button
          data-control-id="cycle-home-restart"
          type="button"
          onClick={onHome}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d9aa45]/35 bg-[#111015] text-[#f1e6d2] active:scale-95"
          aria-label={text.home}
        >
          <Home className="size-5" />
        </button>
        <div className="text-right">
          <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[#d9aa45]">
            {text.trophy}
          </div>
          <div className="flex items-center justify-end gap-1 text-lg font-black text-[#f1e6d2]">
            <Trophy className="size-4 text-[#d9aa45]" />
            {trophyLabel}
          </div>
        </div>
      </div>

      <StatStrip stats={state.stats} year={state.year} text={text} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-3 py-4">
        <StrategyGrid
          locale={locale}
          selected={state.selectedStrategy}
          strategies={state.availableStrategies}
          customPrompt={state.customPrompt}
          text={text}
          onChoose={onChoose}
          onCustomPrompt={onCustomPrompt}
          onSubmitCustom={onSubmitCustom}
        />
        {state.event ? (
          <EventPanel
            event={state.event}
            locale={locale}
            text={text}
            accepted={state.eventAccepted}
            onAccept={onAccept}
            onGoMatch={onGoMatch}
          />
        ) : (
          <div className="rounded-lg border border-dashed border-[#d9aa45]/35 bg-[#111015]/70 p-4 text-sm leading-6 text-[#b9aa94]">
            {locale === "zh-CN"
              ? "选择一项策略，本周期的离谱事件会立刻翻开。"
              : "Pick a strategy and reveal this cycle's absurd football incident."}
          </div>
        )}
      </div>
    </section>
  );
}
