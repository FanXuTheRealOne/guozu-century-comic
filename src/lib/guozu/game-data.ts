import type { EventCard, Strategy, StrategyId } from "./types";

export const strategies: Strategy[] = [
  {
    id: "naturalize",
    icon: "✈",
    cost: 88,
    risk: 7,
    labels: { "en-US": "Buy a Superstar", "zh-CN": "砸钱归化巨星" },
    detail: {
      "en-US": "Power spikes, chemistry starts sweating.",
      "zh-CN": "实力暴涨，传中系统开始冒烟。",
    },
  },
  {
    id: "coach",
    icon: "♟",
    cost: 96,
    risk: 6,
    labels: { "en-US": "Hire a Famous Coach", "zh-CN": "请世界名帅" },
    detail: {
      "en-US": "The tactics board becomes art. The back line becomes homework.",
      "zh-CN": "战术板升华成艺术，后防线变成作业。",
    },
  },
  {
    id: "youth",
    icon: "★",
    cost: 120,
    risk: 5,
    labels: { "en-US": "Fund Youth Football", "zh-CN": "十年青训大饼" },
    detail: {
      "en-US": "Future looks bright, ribbon ceremonies brighter.",
      "zh-CN": "未来很光明，剪彩更光明。",
    },
  },
  {
    id: "nutrition",
    icon: "◒",
    cost: 46,
    risk: 8,
    labels: { "en-US": "Miracle Nutrition", "zh-CN": "海参体能工程" },
    detail: {
      "en-US": "A wellness sponsor enters the dressing room.",
      "zh-CN": "养生赞助商进入更衣室。",
    },
  },
  {
    id: "mysticism",
    icon: "☯",
    cost: 38,
    risk: 9,
    labels: { "en-US": "Hire a Luck Master", "zh-CN": "玄学改命工程" },
    detail: {
      "en-US": "Set pieces now include incense and spreadsheet astrology.",
      "zh-CN": "定位球从此包含香火和 Excel 星象学。",
    },
  },
  {
    id: "league",
    icon: "▦",
    cost: 70,
    risk: 6,
    labels: { "en-US": "Rebuild the League", "zh-CN": "联赛重建计划" },
    detail: {
      "en-US": "Clubs get rules, investors get headaches.",
      "zh-CN": "俱乐部有了规则，投资人有了偏头痛。",
    },
  },
  {
    id: "media",
    icon: "▣",
    cost: 24,
    risk: 7,
    labels: { "en-US": "Control the Narrative", "zh-CN": "舆论控评工程" },
    detail: {
      "en-US": "The hashtags improve faster than first touch.",
      "zh-CN": "热搜优化速度超过停球。",
    },
  },
  {
    id: "reform",
    icon: "⚑",
    cost: 52,
    risk: 8,
    labels: { "en-US": "Clean the System", "zh-CN": "关系足球清零" },
    detail: {
      "en-US": "The depth chart becomes honest. The phone calls become louder.",
      "zh-CN": "名单变诚实了，电话也变响了。",
    },
  },
  {
    id: "localMoney",
    icon: "⌂",
    cost: -60,
    risk: 9,
    labels: { "en-US": "Take Local Money", "zh-CN": "接受地方赞助" },
    detail: {
      "en-US": "Cash arrives with one small lineup request.",
      "zh-CN": "钱到账了，首发名单也到了。",
    },
  },
];

export const imageByStrategy: Record<StrategyId, string> = {
  naturalize: "/comics/superstar-no-cross.png",
  coach: "/comics/superstar-no-cross.png",
  youth: "/comics/youth-photo-base.png",
  nutrition: "/comics/sea-cucumber-training.png",
  mysticism: "/comics/own-goal-curse.png",
  league: "/comics/youth-photo-base.png",
  media: "/comics/own-goal-curse.png",
  reform: "/comics/nepotism-son.png",
  localMoney: "/comics/nepotism-son.png",
  custom: "/comics/nepotism-son.png",
};

export const eventTemplates: Record<StrategyId, Omit<EventCard, "id" | "strategy">[]> = {
  naturalize: [
    {
      image: imageByStrategy.naturalize,
      title: { "en-US": "He Came. The Cross Did Not.", "zh-CN": "巨星来了，传中没来" },
      body: {
        "en-US": "The new star wins every sprint in training. Matchday arrives, and the midfield treats forward passes as a rumor.",
        "zh-CN": "新巨星训练里冲刺全队第一。比赛日一到，中场把向前传球当成都市传说。",
      },
      beats: {
        "en-US": ["Shirt sales explode before tactical chemistry exists.", "The star asks for a through ball; three departments open a meeting.", "Youth players copy the celebration before the shooting drill."],
        "zh-CN": ["球衣销量先于战术默契爆炸。", "巨星要直塞，三个部门立刻开会研究。", "青训小将先学庆祝动作，再学射门。"],
      },
      hotSearch: {
        "en-US": ["#HeNeedsService", "#MostExpensiveDecoy", "#StillNoCross"],
        "zh-CN": ["#他也需要传中", "#最贵无球跑动", "#中场还在横传"],
      },
      risk: 7,
      consequence: {
        "en-US": "The ceiling rises, but so does the debt and expectation.",
        "zh-CN": "上限提高了，债务和幻想也一起提高了。",
      },
      deltas: { money: -88, teamPower: 18, publicOpinion: 8, absurdity: 10 },
    },
  ],
  coach: [
    {
      image: imageByStrategy.coach,
      title: { "en-US": "The Tactics Arrived First", "zh-CN": "战术先于理解抵达" },
      body: {
        "en-US": "The famous coach installs a pressing system. The players press bravely, mostly against their own confusion.",
        "zh-CN": "名帅装上高位逼抢系统。球员逼得很勇，主要是在逼自己理解战术。",
      },
      beats: {
        "en-US": ["Training vocabulary doubles overnight.", "The center backs learn buildup and existential doubt.", "The coach asks for patience; the comment section refuses."],
        "zh-CN": ["训练词汇量一夜翻倍。", "中卫学会出球，也学会怀疑人生。", "主帅要求耐心，评论区拒绝执行。"],
      },
      hotSearch: {
        "en-US": ["#PressingOrPanic", "#CoachNeedsTranslator", "#BuildUpMeltdown"],
        "zh-CN": ["#高位逼抢还是高位逼疯", "#名帅需要翻译", "#后场出球事故"],
      },
      risk: 6,
      consequence: {
        "en-US": "Structure improves, but every mistake now looks more expensive.",
        "zh-CN": "体系有进步，但每个失误都显得更贵了。",
      },
      deltas: { money: -96, teamPower: 14, publicOpinion: 2, absurdity: 7 },
    },
  ],
  youth: [
    {
      image: imageByStrategy.youth,
      title: { "en-US": "Youth Academy Photo Base", "zh-CN": "青训基地变拍照基地" },
      body: {
        "en-US": "The academy opens with three ribbon ceremonies and one ignored kid juggling in the corner.",
        "zh-CN": "青训基地开幕，剪彩三轮。角落里一个会颠球的小孩无人问津。",
      },
      beats: {
        "en-US": ["The facility has a media wall before a coaching syllabus.", "One scout finds a winger; procurement finds a marble lobby.", "Parents ask if the academy has a selfie route."],
        "zh-CN": ["基地先有媒体墙，再有训练大纲。", "球探找到边锋，采购找到大理石大厅。", "家长咨询基地有没有拍照路线。"],
      },
      hotSearch: {
        "en-US": ["#FutureIsRibbonCutting", "#AcademyOrAttraction", "#OneKidCanActuallyPlay"],
        "zh-CN": ["#未来从剪彩开始", "#青训还是景点", "#角落那个孩子真会踢"],
      },
      risk: 5,
      consequence: {
        "en-US": "Long-term power grows, public patience does not.",
        "zh-CN": "长期实力上涨，球迷耐心没有上涨。",
      },
      deltas: { money: -120, teamPower: 11, publicOpinion: -6, absurdity: 9 },
    },
  ],
  nutrition: [
    {
      image: imageByStrategy.nutrition,
      title: { "en-US": "Miracle Fitness Program", "zh-CN": "海参体能工程" },
      body: {
        "en-US": "A wellness sponsor funds a miracle ritual. The players run harder. The internet runs faster.",
        "zh-CN": "养生赞助商启动神秘营养工程。球员跑得更累，热搜跑得更快。",
      },
      beats: {
        "en-US": ["Fitness reports add a seafood index.", "The physio asks for data; marketing asks for a poster.", "Stamina improves just enough to chase the next meme."],
        "zh-CN": ["体测报告新增海鲜指数。", "队医要数据，市场部要海报。", "体能提升到足够追上下一个梗。"],
      },
      hotSearch: {
        "en-US": ["#SeaCucumberXI", "#NutritionDerby", "#RunForTheSponsor"],
        "zh-CN": ["#建议海参踢中卫", "#营养德比", "#为赞助商奔跑"],
      },
      risk: 8,
      consequence: {
        "en-US": "Conditioning rises, meme density reaches tournament level.",
        "zh-CN": "体能有提升，抽象密度达到洲际杯级别。",
      },
      deltas: { money: -46, teamPower: 7, publicOpinion: -4, absurdity: 14 },
    },
  ],
  mysticism: [
    {
      image: imageByStrategy.mysticism,
      title: { "en-US": "The Lucky Formation", "zh-CN": "幸运阵型学" },
      body: {
        "en-US": "A consultant rotates the formation according to moon phase. The defenders finally mark someone: the consultant.",
        "zh-CN": "顾问按月相调整阵型。后卫终于盯住了一个人：顾问本人。",
      },
      beats: {
        "en-US": ["Corner routines now include compass checks.", "The goalkeeper changes gloves after every horoscope.", "Fans cannot tell if this is fraud or finally tactics."],
        "zh-CN": ["角球战术新增罗盘检查。", "门将每看一次星座就换一次手套。", "球迷分不清这是诈骗还是终于有战术了。"],
      },
      hotSearch: {
        "en-US": ["#AstrologyPress", "#MoonPhaseBackFour", "#LuckMasterOut"],
        "zh-CN": ["#星座逼抢", "#月相后防线", "#玄学大师下课"],
      },
      risk: 9,
      consequence: {
        "en-US": "Absurdity spikes. Somehow, set pieces become dangerous.",
        "zh-CN": "抽象值飙升。神奇的是，定位球真有点威胁。",
      },
      deltas: { money: -38, teamPower: 4, publicOpinion: -2, absurdity: 18 },
    },
  ],
  league: [
    {
      image: imageByStrategy.league,
      title: { "en-US": "The League Gets Rules", "zh-CN": "联赛终于有规则" },
      body: {
        "en-US": "Salary limits arrive. Half the clubs discover accounting, the other half discover loopholes.",
        "zh-CN": "限薪政策落地。一半俱乐部发现了会计，另一半发现了漏洞。",
      },
      beats: {
        "en-US": ["Young players get minutes that are not ceremonial.", "Owners complain in financial metaphors.", "The national team receives fewer tired veterans."],
        "zh-CN": ["年轻球员获得非礼仪性出场时间。", "老板开始用财务隐喻骂街。", "国家队收到的疲惫老将变少了。"],
      },
      hotSearch: {
        "en-US": ["#LeagueReboot", "#AccountingDerby", "#MinutesForKids"],
        "zh-CN": ["#联赛重启", "#会计德比", "#年轻人终于上场"],
      },
      risk: 6,
      consequence: {
        "en-US": "The pipeline improves, but the boardroom gets louder.",
        "zh-CN": "人才管道改善了，会议室音量也改善了。",
      },
      deltas: { money: -70, teamPower: 10, publicOpinion: 6, absurdity: 5 },
    },
  ],
  media: [
    {
      image: imageByStrategy.media,
      title: { "en-US": "Narrative Management FC", "zh-CN": "舆论控评足球队" },
      body: {
        "en-US": "The campaign renames pressure as growth. The team still has to defend corners.",
        "zh-CN": "宣传方案把压力改名为成长。球队仍然需要防角球。",
      },
      beats: {
        "en-US": ["The slogan tests better than the left back.", "Fans quote the campaign during a missed open goal.", "Public mood rises until kickoff."],
        "zh-CN": ["口号测试分高过左后卫。", "空门不进时球迷开始背宣传语。", "舆论回暖到开球前为止。"],
      },
      hotSearch: {
        "en-US": ["#PositiveEnergyFootball", "#SloganWonTheXG", "#KickoffReality"],
        "zh-CN": ["#正能量足球", "#口号赢了xG", "#开球后见真章"],
      },
      risk: 7,
      consequence: {
        "en-US": "Opinion improves briefly; absurdity writes the sequel.",
        "zh-CN": "舆论短暂改善，抽象值负责续集。",
      },
      deltas: { money: -24, publicOpinion: 12, absurdity: 8 },
    },
  ],
  reform: [
    {
      image: imageByStrategy.reform,
      title: { "en-US": "The Phone Calls Begin", "zh-CN": "电话开始响了" },
      body: {
        "en-US": "The new selection rules remove three mystery names. By lunch, five important phones are vibrating.",
        "zh-CN": "新选拔规则移除了三个神秘名字。午饭前，五部重要电话开始震动。",
      },
      beats: {
        "en-US": ["The depth chart makes sporting sense for ten minutes.", "Agents discover the word tradition.", "The dressing room breathes, then checks the caller ID."],
        "zh-CN": ["名单拥有了十分钟竞技逻辑。", "经纪人重新发现传统二字。", "更衣室松了口气，然后看了一眼来电显示。"],
      },
      hotSearch: {
        "en-US": ["#CleanList", "#TraditionCallsBack", "#MeritAlmostWon"],
        "zh-CN": ["#名单清爽了", "#传统打回来了", "#差点按实力选人"],
      },
      risk: 8,
      consequence: {
        "en-US": "Team logic improves; institutional pressure pushes back.",
        "zh-CN": "球队逻辑改善，系统惯性反弹。",
      },
      deltas: { money: -52, teamPower: 9, publicOpinion: 10, absurdity: 6 },
    },
  ],
  localMoney: [
    {
      image: imageByStrategy.localMoney,
      title: { "en-US": "Sponsor Pressure Event", "zh-CN": "关系户压力事件" },
      body: {
        "en-US": "The sponsor insists: the chairperson's son must start. Team morale drops. The coach is furious.",
        "zh-CN": "赞助商施压：主席的儿子必须进入首发名单。球队士气受打击，教练组怒不可遏。",
      },
      beats: {
        "en-US": ["Cash arrives before the contract PDF finishes loading.", "The lineup board receives a family tree.", "The captain asks if leadership counts as pace."],
        "zh-CN": ["合同 PDF 还没加载完，钱先到账了。", "战术板被迫接入族谱系统。", "队长询问领导力算不算速度。"],
      },
      hotSearch: {
        "en-US": ["#FutureCaptain", "#LineupFamilyTree", "#SponsorXI"],
        "zh-CN": ["#未来队长", "#首发族谱", "#赞助商十一人"],
      },
      risk: 9,
      consequence: {
        "en-US": "Cash flow improves, tactical sanity leaves the stadium.",
        "zh-CN": "现金流改善，战术理性离开球场。",
      },
      deltas: { money: 60, teamPower: -8, publicOpinion: -12, absurdity: 15 },
    },
  ],
  custom: [],
};
