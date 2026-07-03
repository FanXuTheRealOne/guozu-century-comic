"use client";

import { RotateCcw, StepForward } from "lucide-react";
import type { GameState, Locale } from "@/lib/guozu/types";
import { StatStrip } from "./stat-strip";

interface Props {
  state: GameState;
  locale: Locale;
  text: Record<string, string>;
  onNext: () => void;
  onRestart: () => void;
}

export function SummaryScreen({ state, locale, text, onNext, onRestart }: Props) {
  return (
    <section className="flex flex-1 flex-col">
      <div className="px-3 py-3">
        <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[#d9aa45]">
          {text.summary}
        </div>
        <h1 className="mt-1 text-2xl font-black text-[#f1e6d2]">
          {state.match?.stamp[locale] ?? text.summary} · {state.year}
        </h1>
      </div>
      <StatStrip stats={state.stats} year={state.year} text={text} />

      <div className="flex flex-1 flex-col justify-between gap-4 px-3 py-4">
        <div className="space-y-3">
          <div className="rounded-lg border border-[#d9aa45]/35 bg-[#111015] p-4">
            <div className="text-[11px] font-black uppercase tracking-[0.16em] text-[#d9aa45]">
              {text.trophy}
            </div>
            <div className="mt-3 h-4 overflow-hidden rounded-full bg-[#2a2527]">
              <div
                className="h-full bg-[#b91f24] transition-all"
                style={{ width: `${Math.min(100, state.trophyProgress)}%` }}
              />
            </div>
            <div className="mt-2 text-right text-sm font-black text-[#f1e6d2]">
              {state.trophyProgress}%
            </div>
          </div>

          <div className="rounded-lg border border-[#b91f24]/35 bg-[#b91f24]/12 p-4 text-sm leading-6 text-[#d9cbb3]">
            {state.trophyProgress >= 100 ? text.championEnding : state.match?.incident[locale] ?? text.summary}
          </div>

          <div className="rounded-lg border border-[#d9aa45]/25 bg-[#111015] p-4">
            <div className="text-[11px] font-black uppercase tracking-[0.16em] text-[#d9aa45]">
              {text.recentEvents}
            </div>
            <div className="mt-2 space-y-2">
              {(state.log.length ? state.log : [text.summary]).map((item) => (
                <div key={item} className="rounded border border-[#d9aa45]/15 bg-[#08070a] px-2 py-1.5 text-xs text-[#d9cbb3]">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pb-[env(safe-area-inset-bottom)]">
          <button
            data-control-id="summary-restart"
            type="button"
            onClick={onRestart}
            className="flex items-center justify-center gap-2 rounded-lg border border-[#d9aa45]/35 bg-[#111015] px-3 py-3 text-sm font-black text-[#f1e6d2] active:scale-[0.99]"
          >
            <RotateCcw className="size-4" />
            {text.restart}
          </button>
          <button
            data-control-id="summary-next-cycle"
            type="button"
            onClick={onNext}
            className="flex items-center justify-center gap-2 rounded-lg border border-[#2c2110] bg-[#d9aa45] px-3 py-3 text-sm font-black text-[#160f08] active:scale-[0.99]"
          >
            <StepForward className="size-4" />
            {text.nextCycle}
          </button>
        </div>
      </div>
    </section>
  );
}
