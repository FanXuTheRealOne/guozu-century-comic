import { eventTemplates, imageByStrategy, strategies } from "./game-data";
import type { EventCard, GameState, MatchResult, StatKey, Stats, Strategy, StrategyId } from "./types";

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

const ranges: Record<StatKey, [number, number]> = {
  money: [0, 999],
  teamPower: [0, 100],
  publicOpinion: [-100, 100],
  absurdity: [0, 100],
};

const customKeywords: Array<[RegExp, StrategyId]> = [
  [/归化|巨星|梅西|c罗|ronaldo|messi|mbappe|haaland|外援/i, "naturalize"],
  [/名帅|教练|瓜迪奥拉|穆里尼奥|coach|tactic|战术/i, "coach"],
  [/青训|少年|学校|校园|youth|academy/i, "youth"],
  [/海参|营养|体能|补|nutrition|fitness/i, "nutrition"],
  [/玄学|风水|算命|寺|运气|luck|magic/i, "mysticism"],
  [/联赛|俱乐部|限薪|赛制|league|club/i, "league"],
  [/舆论|热搜|媒体|控评|宣传|media|PR/i, "media"],
  [/反腐|清理|关系|透明|选拔|reform/i, "reform"],
  [/赞助|地方|市长|投资|老板|sponsor|money/i, "localMoney"],
];

export function createInitialState(): GameState {
  return {
    screen: "home",
    year: 2026,
    cycle: 1,
    trophyProgress: 8,
    stats: { money: 300, teamPower: 38, publicOpinion: 12, absurdity: 28 },
    customPrompt: "",
    availableStrategies: cycleStrategies(1),
    log: [],
  };
}

export function cycleStrategies(cycle: number): Strategy[] {
  const rotating = strategies.filter((strategy) => strategy.id !== "localMoney");
  const picked = Array.from({ length: 3 }, (_, index) => {
    const offset = (cycle * 2 + index * 3) % rotating.length;
    return rotating[offset];
  });
  const sponsor = strategies.find((strategy) => strategy.id === "localMoney");
  return sponsor ? [...picked, sponsor] : picked;
}

export function applyDeltas(stats: Stats, deltas: Partial<Stats>): Stats {
  const next = { ...stats };
  for (const key of Object.keys(deltas) as StatKey[]) {
    const [min, max] = ranges[key];
    next[key] = clamp(next[key] + (deltas[key] ?? 0), min, max);
  }
  return next;
}

export function pickEvent(strategy: StrategyId, cycle: number): EventCard {
  const pool = eventTemplates[strategy] ?? [];
  const template = pool[cycle % Math.max(1, pool.length)] ?? eventTemplates.localMoney[0];
  return {
    ...template,
    id: `${strategy}-${cycle}`,
    strategy,
  };
}

export function eventFromCustomPrompt(prompt: string, cycle: number): EventCard {
  const cleaned = prompt.trim().slice(0, 80);
  const inferred = inferStrategy(cleaned);
  const base = strategies.find((strategy) => strategy.id === inferred) ?? strategies[0];
  const deltas = customDeltas(cleaned, inferred, base);
  const topic = cleaned || "一项神秘政策";
  const englishTopic = cleaned || "a mysterious policy";

  return {
    id: `custom-${cycle}-${cleaned.length}`,
    strategy: "custom",
    image: imageByStrategy[inferred],
    title: {
      "en-US": `Custom Plan: ${englishTopic}`,
      "zh-CN": `自定义政策：${topic}`,
    },
    body: {
      "en-US": `You push "${englishTopic}" through the football system. The idea sounds bold in the meeting room and more dangerous on the training pitch.`,
      "zh-CN": `你把“${topic}”推进足球系统。会议室里听起来很有魄力，训练场上一落地就开始变形。`,
    },
    beats: {
      "en-US": [
        `The policy office translates it into ${base.labels["en-US"].toLowerCase()} paperwork.`,
        "The coach asks for football logic; the finance team asks for a smaller miracle.",
        "Fans immediately split into believers, accountants, and screenshot archivists.",
      ],
      "zh-CN": [
        `政策办公室把它翻译成“${base.labels["zh-CN"]}”版本的文件。`,
        "教练组要竞技逻辑，财务组要一个便宜点的奇迹。",
        "球迷立刻分裂成信徒、会计和截图留档员。",
      ],
    },
    hotSearch: {
      "en-US": ["#CustomFootballPlan", "#WhatCouldGoWrong", `#${base.id.toUpperCase()}Risk`],
      "zh-CN": ["#自定义足球梦", "#这政策谁想的", `#${base.labels["zh-CN"]}风险`],
    },
    risk: clamp(base.risk + Math.floor(cleaned.length / 18), 3, 10),
    consequence: {
      "en-US": "The system accepts your idea, then remixes it into something only football could invent.",
      "zh-CN": "系统接受了你的想法，然后把它混音成只有足球能发明的东西。",
    },
    deltas,
  };
}

function inferStrategy(prompt: string): StrategyId {
  for (const [pattern, strategy] of customKeywords) {
    if (pattern.test(prompt)) return strategy;
  }
  return prompt.length > 28 ? "mysticism" : "media";
}

function customDeltas(prompt: string, strategy: StrategyId, base: Strategy): Partial<Stats> {
  const ambition = clamp(Math.ceil(prompt.length / 8), 1, 10);
  const baseMoney = strategy === "localMoney" ? 35 : -Math.max(18, base.cost - ambition * 4);
  const power = strategy === "media" ? 1 : strategy === "mysticism" ? 3 : Math.max(3, 13 - base.risk + ambition);
  const opinion = strategy === "media" || strategy === "reform" ? 8 : strategy === "localMoney" ? -8 : 2 - Math.floor(base.risk / 3);
  return {
    money: baseMoney,
    teamPower: power,
    publicOpinion: opinion,
    absurdity: clamp(base.risk + ambition, 4, 22),
  };
}

export function simulateMatch(state: GameState): MatchResult {
  const eventRisk = state.event?.risk ?? 5;
  const pressure = Math.max(0, 50 - state.stats.publicOpinion) * 0.18;
  const chaos = state.stats.absurdity * 0.18 + eventRisk * 0.8;
  const cycleLuck = ((state.year / 2 + state.cycle * 17 + state.stats.money) % 19) - 9;
  const base = state.stats.teamPower + state.trophyProgress - pressure - chaos + cycleLuck;
  const won = base > 58 || (state.stats.absurdity > 82 && state.cycle % 4 === 0);
  const draw = !won && base > 44;
  const ownGoal = !won && (state.stats.absurdity + eventRisk) > 48;
  const score = won ? (base > 76 ? "4-2" : "2-1") : draw ? "1-1" : ownGoal ? "1-2" : "0-1";
  const related = state.event?.title ?? { "en-US": "the cycle plan", "zh-CN": "本周期政策" };

  return {
    score,
    won,
    stamp: {
      "en-US": won ? "Victory" : draw ? "Survived" : "Out",
      "zh-CN": won ? "胜利" : draw ? "苟住" : "出局",
    },
    incident: {
      "en-US": won
        ? `Minute 86: ${related["en-US"]} finally turns into a goal, though nobody agrees how.`
        : ownGoal
          ? `Minute 89: under the shadow of ${related["en-US"]}, the clearance bends into its own net.`
          : `The plan creates noise, but the opponent creates the cleaner chances.`,
      "zh-CN": won
        ? `第 86 分钟，“${related["zh-CN"]}”终于变成进球，虽然没人说得清怎么变的。`
        : ownGoal
          ? `第 89 分钟，在“${related["zh-CN"]}”的阴影下，解围飞进自家球门。`
          : "政策制造了声量，对手制造了更清楚的机会。",
    },
    fanLine: {
      "en-US": won
        ? "Fan comment: I came to laugh, but accidentally believed again."
        : "Fan comment: The calculator qualified. The team did not.",
      "zh-CN": won
        ? "网友神评：我是来看笑话的，结果又不小心相信了。"
        : "网友神评：计算器出线了，球队没有。",
    },
    deltas: won
      ? { teamPower: 5, publicOpinion: 14, absurdity: 2 }
      : { teamPower: -3, publicOpinion: -12, absurdity: 8 },
  };
}

export function advanceYear(state: GameState): GameState {
  const nextCycle = state.cycle + 1;
  return {
    ...state,
    screen: "cycle",
    year: state.year + 4,
    cycle: nextCycle,
    trophyProgress: clamp(
      state.trophyProgress + (state.match?.won ? 14 : 5) + Math.round(state.stats.teamPower / 20),
      0,
      100,
    ),
    selectedStrategy: undefined,
    event: undefined,
    eventAccepted: undefined,
    match: undefined,
    customPrompt: "",
    availableStrategies: cycleStrategies(nextCycle),
  };
}
