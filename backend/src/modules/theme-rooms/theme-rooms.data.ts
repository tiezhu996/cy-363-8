export interface ThemeRoom {
  id: number;
  name: string;
  type: string;
  difficulty: number;
  minPlayers: number;
  maxPlayers: number;
  duration: number;
  description: string;
  posterUrl?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ThemeReview {
  id: number;
  key: string;
  roomId: number;
  roomName: string;
  playerName: string;
  rating: number;
  content: string;
  status: string;
  metric: string;
  priority: string;
  reply?: string;
  reviewedAt?: string;
  createdAt: string;
}

export const themeRoomsData: ThemeRoom[] = [
  {
    id: 1,
    name: "怨灵古宅",
    type: "恐怖",
    difficulty: 5,
    minPlayers: 4,
    maxPlayers: 8,
    duration: 90,
    description: "清末老宅中发生的离奇命案，玩家需要在幽暗的古宅中寻找真相，解开诅咒的秘密。",
    tags: ["恐怖", "悬疑", "民国"],
    createdAt: "2026-01-01 00:00:00",
    updatedAt: "2026-01-01 00:00:00"
  },
  {
    id: 2,
    name: "星际迷途",
    type: "科幻",
    difficulty: 4,
    minPlayers: 3,
    maxPlayers: 6,
    duration: 75,
    description: "太空站事故后，宇航员需要在氧气耗尽前修复飞船，找到回家的路。",
    tags: ["科幻", "机械", "解谜"],
    createdAt: "2026-01-01 00:00:00",
    updatedAt: "2026-01-01 00:00:00"
  },
  {
    id: 3,
    name: "博物馆惊魂夜",
    type: "悬疑",
    difficulty: 3,
    minPlayers: 2,
    maxPlayers: 5,
    duration: 60,
    description: "深夜博物馆中的展品离奇复活，玩家需要找到神秘的宝石才能让一切恢复正常。",
    tags: ["悬疑", "冒险", "亲子"],
    createdAt: "2026-01-01 00:00:00",
    updatedAt: "2026-01-01 00:00:00"
  }
];

export const themeReviewsData: ThemeReview[] = [
  {
    id: 1,
    key: "review-001",
    roomId: 1,
    roomName: "怨灵古宅",
    playerName: "张先生",
    rating: 5,
    content: "氛围营造太棒了！NPC的演技很到位，吓得我们几个尖叫连连。机关设计也很精巧，强烈推荐！",
    status: "approved",
    metric: "5.0 分",
    priority: "低",
    reply: "感谢您的认可，我们会继续保持高品质的体验！",
    reviewedAt: "2026-06-01 15:30:00",
    createdAt: "2026-06-01 14:00:00"
  },
  {
    id: 2,
    key: "review-002",
    roomId: 1,
    roomName: "怨灵古宅",
    playerName: "李女士",
    rating: 2,
    content: "有些环节感觉不太流畅，有个机关卡了很久没人提示，体验打折扣。",
    status: "approved",
    metric: "2.0 分",
    priority: "高",
    reply: "非常抱歉给您带来不好的体验，我们已经优化了机关触发机制，并加强了场控人员的关注，欢迎您再来体验！",
    reviewedAt: "2026-06-02 10:00:00",
    createdAt: "2026-06-02 09:00:00"
  },
  {
    id: 3,
    key: "review-003",
    roomId: 2,
    roomName: "星际迷途",
    playerName: "王同学",
    rating: 4,
    content: "科幻迷表示很满意，道具和场景都很有代入感，解谜难度适中。",
    status: "approved",
    metric: "4.0 分",
    priority: "低",
    reply: "感谢好评，我们还有更多科幻主题正在筹备中！",
    reviewedAt: "2026-06-03 14:20:00",
    createdAt: "2026-06-03 13:00:00"
  },
  {
    id: 4,
    key: "review-004",
    roomId: 2,
    roomName: "星际迷途",
    playerName: "陈先生",
    rating: 1,
    content: "灯光太暗了，根本看不清线索，最后完全是靠提示通关的，很失望。",
    status: "approved",
    metric: "1.0 分",
    priority: "高",
    reply: "感谢您的反馈，我们已经调整了部分区域的照明，并优化了提示系统，希望能给您更好的体验。",
    reviewedAt: "2026-06-04 09:15:00",
    createdAt: "2026-06-04 08:00:00"
  },
  {
    id: 5,
    key: "review-005",
    roomId: 3,
    roomName: "博物馆惊魂夜",
    playerName: "赵女士",
    rating: 5,
    content: "带孩子来玩的，亲子友好！剧情很有趣，孩子玩得特别开心。",
    status: "approved",
    metric: "5.0 分",
    priority: "低",
    reply: "很高兴您和孩子玩得开心，我们会继续推出更多适合家庭的主题！",
    reviewedAt: "2026-06-05 16:45:00",
    createdAt: "2026-06-05 15:00:00"
  },
  {
    id: 6,
    key: "review-006",
    roomId: 3,
    roomName: "博物馆惊魂夜",
    playerName: "刘同学",
    rating: 3,
    content: "整体还可以，但感觉谜题有点简单，适合新手。",
    status: "approved",
    metric: "3.0 分",
    priority: "中",
    reply: "感谢您的建议，我们会考虑增加难度分级选项。",
    reviewedAt: "2026-06-06 11:30:00",
    createdAt: "2026-06-06 10:00:00"
  },
  {
    id: 7,
    key: "review-007",
    roomId: 1,
    roomName: "怨灵古宅",
    playerName: "周先生",
    rating: 4,
    content: "恐怖氛围满分，就是时间有点短，意犹未尽。",
    status: "pending",
    metric: "4.0 分",
    priority: "低",
    createdAt: "2026-06-07 09:00:00"
  },
  {
    id: 8,
    key: "review-008",
    roomId: 2,
    roomName: "星际迷途",
    playerName: "吴女士",
    rating: 2,
    content: "最后一个谜题逻辑不通，感觉是为了难而难。",
    status: "pending",
    metric: "2.0 分",
    priority: "高",
    createdAt: "2026-06-07 10:00:00"
  }
];
