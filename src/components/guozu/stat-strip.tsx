"use client";

import type { Stats } from "@/lib/guozu/types";

interface Props {
  stats: Stats;
  year: number;
  text: Record<string, string>;
}

export function StatStrip({ stats, year, text }: Props) {
  const items = [
    [text.year, year],
    [text.money, `¥${stats.money}`],
    [text.teamPower, stats.teamPower],
    [text.publicOpinion, stats.publicOpinion],
    [text.absurdity, stats.absurdity],
  ];

  return (
    <div className="grid grid-cols-5 gap-px border-y border-[#d9aa45]/20 bg-[#d9aa45]/20">
      {items.map(([label, value]) => (
        <div key={label} className="bg-[#0c0b0f] px-2 py-2 text-center">
          <div className="truncate text-[10px] font-bold uppercase text-[#d9aa45]">{label}</div>
          <div className="mt-1 text-sm font-black text-[#f1e6d2]">{value}</div>
        </div>
      ))}
    </div>
  );
}
