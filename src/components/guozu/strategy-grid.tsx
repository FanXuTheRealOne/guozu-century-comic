"use client";

import type { Locale, Strategy, StrategyId } from "@/lib/guozu/types";

interface Props {
  locale: Locale;
  selected?: StrategyId;
  strategies: Strategy[];
  customPrompt: string;
  text: Record<string, string>;
  onChoose: (strategy: StrategyId) => void;
  onCustomPrompt: (value: string) => void;
  onSubmitCustom: () => void;
}

export function StrategyGrid({
  locale,
  selected,
  strategies,
  customPrompt,
  text,
  onChoose,
  onCustomPrompt,
  onSubmitCustom,
}: Props) {
  const base = "min-h-[108px] rounded-lg border p-2 text-left active:scale-[0.98]";
  const active = "border-[#f0c46a] bg-[#8f191d]";
  const idle = "border-[#d9aa45]/35 bg-[#101014]";

  return (
    <section className="space-y-3">
      <div className="text-center text-xs font-black uppercase tracking-[0.16em] text-[#d9aa45]">
        {text.chooseStrategy}
      </div>
      <div className="grid grid-cols-2 gap-2">
        {strategies.map((strategy) => {
          const content = (
            <>
              <div className="flex items-center justify-between gap-2">
                <span className="text-2xl text-[#d9aa45]">{strategy.icon}</span>
                <span className="rounded border border-[#d9aa45]/30 px-1.5 py-0.5 text-[10px] font-black text-[#d9aa45]">
                  R{strategy.risk}
                </span>
              </div>
              <div className="mt-2 text-sm font-black leading-4 text-[#f1e6d2]">
                {strategy.labels[locale]}
              </div>
              <div className="mt-1 text-[11px] leading-4 text-[#b9aa94]">
                {strategy.detail[locale]}
              </div>
            </>
          );
          const className = `${base} ${selected === strategy.id ? active : idle}`;
          if (strategy.id === "naturalize") {
            return (
              <button
                key={strategy.id}
                data-control-id="cycle-pick-naturalize"
                type="button"
                onClick={() => onChoose(strategy.id)}
                className={className}
              >
                {content}
              </button>
            );
          }
          if (strategy.id === "youth") {
            return (
              <button
                key={strategy.id}
                data-control-id="cycle-pick-youth"
                type="button"
                onClick={() => onChoose(strategy.id)}
                className={className}
              >
                {content}
              </button>
            );
          }
          if (strategy.id === "localMoney") {
            return (
              <button
                key={strategy.id}
                data-control-id="cycle-pick-local-money"
                type="button"
                onClick={() => onChoose(strategy.id)}
                className={className}
              >
                {content}
              </button>
            );
          }
          return (
            <button
              key={strategy.id}
              data-control-id="cycle-pick-rotating-strategy"
              type="button"
              onClick={() => onChoose(strategy.id)}
              className={className}
            >
              {content}
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-[#d9aa45]/30 bg-[#0d0c10] p-3">
        <label className="text-xs font-black uppercase tracking-[0.14em] text-[#d9aa45]" htmlFor="custom-strategy">
          {locale === "zh-CN" ? "自定义主席令" : "Custom chairperson order"}
        </label>
        <textarea
          data-control-id="cycle-custom-strategy-input"
          id="custom-strategy"
          value={customPrompt}
          onChange={(event) => onCustomPrompt(event.target.value)}
          placeholder={
            locale === "zh-CN"
              ? "例如：把青训基地建到海边，每天练传中和心理抗压"
              : "Example: build a seaside academy focused on crossing and pressure training"
          }
          className="mt-2 min-h-20 w-full resize-none rounded-md border border-[#d9aa45]/25 bg-[#08070a] p-2 text-sm text-[#f1e6d2] outline-none placeholder:text-[#7e7465] focus:border-[#d9aa45]"
        />
        <button
          data-control-id="cycle-submit-custom-strategy"
          type="button"
          onClick={onSubmitCustom}
          disabled={!customPrompt.trim()}
          className="mt-2 w-full rounded-lg border border-[#f0c46a]/45 bg-[#b91f24] px-3 py-3 text-sm font-black text-[#fff7e8] disabled:cursor-not-allowed disabled:opacity-45 active:scale-[0.99]"
        >
          {locale === "zh-CN" ? "执行我的策略" : "Run My Strategy"}
        </button>
      </div>
    </section>
  );
}
