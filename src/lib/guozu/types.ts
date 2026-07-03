export type Locale = "en-US" | "zh-CN";

export type Screen = "home" | "cycle" | "match" | "summary";

export type StrategyId =
  | "naturalize"
  | "youth"
  | "localMoney"
  | "coach"
  | "nutrition"
  | "mysticism"
  | "league"
  | "media"
  | "reform"
  | "custom";

export type StatKey = "money" | "teamPower" | "publicOpinion" | "absurdity";

export type Stats = Record<StatKey, number>;

export interface Strategy {
  id: StrategyId;
  icon: string;
  cost: number;
  risk: number;
  labels: Record<Locale, string>;
  detail: Record<Locale, string>;
}

export interface EventCard {
  id: string;
  strategy: StrategyId;
  image: string;
  title: Record<Locale, string>;
  body: Record<Locale, string>;
  beats: Record<Locale, string[]>;
  hotSearch: Record<Locale, string[]>;
  risk: number;
  consequence: Record<Locale, string>;
  deltas: Partial<Stats>;
}

export interface MatchResult {
  score: string;
  stamp: Record<Locale, string>;
  incident: Record<Locale, string>;
  fanLine: Record<Locale, string>;
  deltas: Partial<Stats>;
  won: boolean;
}

export interface GameState {
  screen: Screen;
  year: number;
  cycle: number;
  trophyProgress: number;
  stats: Stats;
  selectedStrategy?: StrategyId;
  event?: EventCard;
  eventAccepted?: boolean;
  match?: MatchResult;
  customPrompt: string;
  availableStrategies: Strategy[];
  log: string[];
}
