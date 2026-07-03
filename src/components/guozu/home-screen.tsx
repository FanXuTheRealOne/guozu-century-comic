"use client";

import { Trophy } from "lucide-react";

interface Props {
  text: Record<string, string>;
  onStart: () => void;
}

export function HomeScreen({ text, onStart }: Props) {
  return (
    <section className="flex flex-1 flex-col justify-between px-4 pb-[calc(24px+env(safe-area-inset-bottom))] pt-8">
      <div className="space-y-5">
        <div className="inline-flex rounded-md border border-[#b91f24]/50 bg-[#b91f24]/18 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#d9aa45]">
          {text.kicker}
        </div>
        <div className="space-y-3">
          <h1 className="text-4xl font-black leading-tight tracking-normal text-[#f1e6d2]">
            {text.appName}
          </h1>
          <p className="max-w-[34ch] text-sm leading-6 text-[#d9cbb3]">{text.intro}</p>
        </div>
      </div>

      <div className="my-8 overflow-hidden rounded-lg border border-[#d9aa45]/35 bg-[#111015] shadow-2xl">
        <img
          src="/comics/nepotism-son.png"
          alt=""
          className="aspect-[4/3] w-full object-cover"
        />
        <div className="border-t border-[#d9aa45]/25 p-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[#d9aa45]">
            <Trophy className="size-4" />
            {text.trophy}
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#2a2527]">
            <div className="h-full w-[8%] bg-[#b91f24]" />
          </div>
        </div>
      </div>

      <button
        data-control-id="home-start-run"
        type="button"
        onClick={onStart}
        className="rounded-lg border border-[#f0c46a]/45 bg-[#b91f24] px-4 py-4 text-base font-black text-[#fff7e8] shadow-[0_14px_28px_rgba(185,31,36,0.32)] active:scale-[0.99]"
      >
        {text.start}
      </button>
    </section>
  );
}
