"use client";

import type { EventCard, Locale, StatKey } from "@/lib/guozu/types";

interface Props {
  event: EventCard;
  locale: Locale;
  text: Record<string, string>;
  accepted?: boolean;
  onAccept: () => void;
  onGoMatch: () => void;
}

const statLabels: Record<StatKey, string> = {
  money: "money",
  teamPower: "teamPower",
  publicOpinion: "publicOpinion",
  absurdity: "absurdity",
};

export function EventPanel({ event, locale, text, accepted, onAccept, onGoMatch }: Props) {
  return (
    <section className="overflow-hidden rounded-lg border border-[#d9aa45]/35 bg-[#111015]">
      <img src={event.image} alt="" className="aspect-[4/3] w-full object-cover" />
      <div className="space-y-3 p-3">
        <div>
          <div className="text-[11px] font-black uppercase tracking-[0.16em] text-[#d9aa45]">
            {text.eventResolved}
          </div>
          <h2 className="mt-1 text-2xl font-black leading-tight text-[#f1e6d2]">
            {event.title[locale]}
          </h2>
        </div>
        <p className="text-sm leading-6 text-[#d9cbb3]">{event.body[locale]}</p>
        <div className="space-y-2 rounded-md border border-[#d9aa45]/20 bg-[#08070a] p-3">
          {event.beats[locale].map((beat, index) => (
            <div key={beat} className="flex gap-2 text-sm leading-5 text-[#d9cbb3]">
              <span className="font-black text-[#d9aa45]">{index + 1}</span>
              <span>{beat}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {event.hotSearch[locale].map((tag) => (
            <span
              key={tag}
              className="rounded border border-[#b91f24]/45 bg-[#b91f24]/15 px-2 py-1 text-[11px] font-bold text-[#f1e6d2]"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="rounded-md border border-[#d9aa45]/25 bg-[#15110b] p-2 text-xs font-black uppercase tracking-[0.12em] text-[#d9aa45]">
          {locale === "zh-CN" ? `政策风险 R${event.risk}` : `Policy risk R${event.risk}`}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(event.deltas) as StatKey[]).map((key) => {
            const value = event.deltas[key] ?? 0;
            return (
              <div key={key} className="rounded-md border border-[#d9aa45]/25 bg-[#08070a] p-2">
                <div className="text-[10px] font-bold uppercase text-[#d9aa45]">
                  {text[statLabels[key]]}
                </div>
                <div className={value >= 0 ? "text-lg font-black text-[#4aa3ff]" : "text-lg font-black text-[#e5484d]"}>
                  {value > 0 ? "+" : ""}
                  {value}
                </div>
              </div>
            );
          })}
        </div>
        <p className="rounded-md border border-[#b91f24]/35 bg-[#b91f24]/12 p-2 text-sm text-[#f1e6d2]">
          {event.consequence[locale]}
        </p>
        {!accepted ? (
          <button
            data-control-id="cycle-resolve-event"
            type="button"
            onClick={onAccept}
            className="w-full rounded-lg border border-[#f0c46a]/45 bg-[#b91f24] px-4 py-3 text-base font-black text-[#fff7e8] active:scale-[0.99]"
          >
            {text.accept}
          </button>
        ) : (
          <button
            data-control-id="cycle-go-match"
            type="button"
            onClick={onGoMatch}
            className="w-full rounded-lg border border-[#2c2110] bg-[#d9aa45] px-4 py-3 text-base font-black text-[#160f08] active:scale-[0.99]"
          >
            {text.goMatch}
          </button>
        )}
      </div>
    </section>
  );
}
