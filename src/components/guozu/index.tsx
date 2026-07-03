"use client";

import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  applyDeltas,
  createInitialState,
  eventFromCustomPrompt,
  pickEvent,
  simulateMatch,
  advanceYear,
} from "@/lib/guozu/engine";
import type { Locale, StrategyId } from "@/lib/guozu/types";
import { copy } from "@/lib/guozu/copy";
import { HomeScreen } from "./home-screen";
import { CycleScreen } from "./cycle-screen";
import { MatchScreen } from "./match-screen";
import { SummaryScreen } from "./summary-screen";
import { TopControls } from "./top-controls";

export function GuozuApp() {
  const { i18n } = useTranslation();
  const locale: Locale = i18n.resolvedLanguage?.startsWith("zh") ? "zh-CN" : "en-US";
  const text = copy[locale];
  const [state, setState] = useState(createInitialState);

  const title = useMemo(
    () => (state.trophyProgress >= 100 ? "🏆" : `${state.trophyProgress}%`),
    [state.trophyProgress],
  );

  function startRun() {
    setState({ ...createInitialState(), screen: "cycle" });
  }

  function goHome() {
    setState(createInitialState());
  }

  function chooseStrategy(strategy: StrategyId) {
    const event = pickEvent(strategy, state.cycle);
    setState((prev) => ({
      ...prev,
      screen: "cycle",
      selectedStrategy: strategy,
      event,
      eventAccepted: false,
      stats: applyDeltas(prev.stats, event.deltas),
      log: [event.title[locale], ...prev.log].slice(0, 4),
    }));
  }

  function updateCustomPrompt(value: string) {
    setState((prev) => ({ ...prev, customPrompt: value }));
  }

  function submitCustomStrategy() {
    const event = eventFromCustomPrompt(state.customPrompt, state.cycle);
    setState((prev) => ({
      ...prev,
      screen: "cycle",
      selectedStrategy: "custom",
      event,
      eventAccepted: false,
      stats: applyDeltas(prev.stats, event.deltas),
      log: [event.title[locale], ...prev.log].slice(0, 4),
    }));
  }

  function acceptEvent() {
    setState((prev) => ({ ...prev, eventAccepted: true }));
  }

  function goMatch() {
    setState((prev) => ({ ...prev, screen: "match" }));
  }

  function runMatch() {
    setState((prev) => {
      const match = simulateMatch(prev);
      return {
        ...prev,
        match,
        stats: applyDeltas(prev.stats, match.deltas),
        log: [match.stamp[locale], ...prev.log].slice(0, 4),
      };
    });
  }

  function viewSummary() {
    setState((prev) => ({ ...prev, screen: "summary" }));
  }

  function nextCycle() {
    setState((prev) => advanceYear(prev));
  }

  return (
    <main className="min-h-[100dvh] overflow-hidden bg-[#070609] text-[#f1e6d2]">
      <div className="mx-auto flex min-h-[100dvh] w-full max-w-[460px] flex-col bg-[radial-gradient(circle_at_50%_0%,rgba(185,31,36,0.32),transparent_42%),linear-gradient(180deg,#121014,#08070a)] shadow-2xl">
        <TopControls locale={locale} text={text} />
        {state.screen === "home" && <HomeScreen text={text} onStart={startRun} />}
        {state.screen === "cycle" && (
          <CycleScreen
            locale={locale}
            state={state}
            text={text}
            trophyLabel={title}
            onHome={goHome}
            onChoose={chooseStrategy}
            onCustomPrompt={updateCustomPrompt}
            onSubmitCustom={submitCustomStrategy}
            onAccept={acceptEvent}
            onGoMatch={goMatch}
          />
        )}
        {state.screen === "match" && (
          <MatchScreen
            locale={locale}
            state={state}
            text={text}
            onSimulate={runMatch}
            onSummary={viewSummary}
          />
        )}
        {state.screen === "summary" && (
          <SummaryScreen
            state={state}
            locale={locale}
            text={text}
            onNext={nextCycle}
            onRestart={goHome}
          />
        )}
      </div>
    </main>
  );
}
