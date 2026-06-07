export interface FeatureItem {
  id: number;
  title: string;
  description: string;
  status: string;
  metric: string;
}

export interface KpiItem {
  label: string;
  value: string;
  trend: string;
  tone: string;
}

export interface OperationRecord {
  key: string;
  name: string;
  owner: string;
  status: string;
  metric: string;
  priority: string;
}

export interface OverviewResponse {
  appName: string;
  appCode: string;
  description: string;
  features: FeatureItem[];
  kpis: KpiItem[];
  records: OperationRecord[];
}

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

export interface RoomStats {
  totalReviews: number;
  avgRating: string;
  ratingDistribution: number[];
}

export interface SubmitReviewRequest {
  roomId: number;
  playerName?: string;
  rating: number;
  content: string;
}
