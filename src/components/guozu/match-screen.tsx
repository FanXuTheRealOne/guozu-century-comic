"use client";

import { Megaphone, TimerReset } from "lucide-react";
import type { GameState, Locale } from "@/lib/guozu/types";
import { StatStrip } from "./stat-strip";

interface Props {
  locale: Locale;
  state: GameState;
  text: Record<string, string>;
  onSimulate: () => void;
  onSummary: () => void;
}

export function MatchScreen({ locale, state, text, onSimulate, onSummary }: Props) {
  const image = state.match?.won ? "/comics/superstar-no-cross.png" : "/comics/own-goal-curse.png";

  return (
    <section className="flex flex-1 flex-col">
      <div className="px-3 py-3">
        <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[#d9aa45]">
          {text.matchReady}
        </div>
        <h1 className="mt-1 text-2xl font-black text-[#f1e6d2]">
          {locale === "zh-CN"
            ? `${state.year} 亚洲区预选赛 · 最后一轮`
            : `${state.year} Asian Qualifier · Final Round`}
        </h1>
      </div>
      <StatStrip stats={state.stats} year={state.year} text={text} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-3 py-4">
        <div className="overflow-hidden rounded-lg border border-[#d9aa45]/35 bg-[#111015]">
          <img src={image} alt="" className="aspect-[4/3] w-full object-cover" />
          <div className="space-y-3 p-3">
            {state.match ? (
              <>
                <div className="rounded-lg border border-[#d9aa45]/30 bg-[#08070a] p-4 text-center">
                  <div className="text-[11px] font-black uppercase tracking-[0.18em] text-[#d9aa45]">
                    {text.result}
                  </div>
                  <div className="mt-2 text-6xl font-black leading-none text-[#f1e6d2]">
                    {state.match.score}
                  </div>
                  <div className="mt-2 inline-flex rotate-[-4deg] rounded border border-[#4aa3ff]/50 px-3 py-1 text-sm font-black uppercase text-[#4aa3ff]">
                    {state.match.stamp[locale]}
                  </div>
                </div>
                <p className="text-sm leading-6 text-[#d9cbb3]">{state.match.incident[locale]}</p>
                <p className="rounded-md border-l-4 border-[#d9aa45] bg-[#d9aa45]/10 p-3 text-sm text-[#f1e6d2]">
                  {state.match.fanLine[locale]}
                </p>
                <button
                  data-control-id="match-view-summary"
                  type="button"
                  onClick={onSummary}
                  className="w-full rounded-lg border border-[#2c2110] bg-[#d9aa45] px-4 py-3 text-base font-black text-[#160f08] active:scale-[0.99]"
                >
                  {text.viewSummary}
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 text-sm font-bold text-[#d9aa45]">
                  <Megaphone className="size-4" />
                  {locale === "zh-CN" ? "解说席已经开始吸氧。" : "The commentary booth is already breathing into a paper bag."}
                </div>
                <p className="text-sm leading-6 text-[#d9cbb3]">
                  {locale === "zh-CN"
                    ? "本场比赛会把实力、舆论和抽象值一起算进命运里。"
                    : "This match folds team power, public mood, and absurdity into one tense result."}
                </p>
                <button
                  data-control-id="match-simulate"
                  type="button"
                  onClick={onSimulate}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#f0c46a]/45 bg-[#b91f24] px-4 py-3 text-base font-black text-[#fff7e8] active:scale-[0.99]"
                >
                  <TimerReset className="size-4" />
                  {text.simulate}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
