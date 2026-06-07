import { themeRoomsData, themeReviewsData, type ThemeRoom, type ThemeReview } from "./theme-rooms.data";

function getPriority(rating: number): string {
  if (rating <= 2) return "高";
  if (rating === 3) return "中";
  return "低";
}

function formatMetric(rating: number): string {
  return `${rating.toFixed(1)} 分`;
}

export class ThemeRoomsService {
  private rooms: ThemeRoom[] = [...themeRoomsData];
  private reviews: ThemeReview[] = [...themeReviewsData];
  private nextReviewId = this.reviews.length + 1;

  getRooms(): ThemeRoom[] {
    return this.rooms;
  }

  getRoomById(id: number): ThemeRoom | undefined {
    return this.rooms.find(r => r.id === id);
  }

  getApprovedReviews(roomId?: number): ThemeReview[] {
    let filtered = this.reviews.filter(r => r.status === "approved");
    if (roomId) {
      filtered = filtered.filter(r => r.roomId === roomId);
    }
    return filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getPendingReviews(): ThemeReview[] {
    return this.reviews
      .filter(r => r.status === "pending")
      .sort((a, b) => {
        const priorityOrder = { "高": 0, "中": 1, "低": 2 };
        const priorityDiff = priorityOrder[a.priority as keyof typeof priorityOrder] - priorityOrder[b.priority as keyof typeof priorityOrder];
        if (priorityDiff !== 0) return priorityDiff;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }

  getAllReviews(): ThemeReview[] {
    return [...this.reviews].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  submitReview(data: {
    roomId: number;
    playerName: string;
    rating: number;
    content: string;
  }): ThemeReview {
    const room = this.rooms.find(r => r.id === data.roomId);
    if (!room) {
      throw new Error("主题房间不存在");
    }
    if (data.rating < 1 || data.rating > 5) {
      throw new Error("评分必须在1-5之间");
    }
    if (!data.content.trim()) {
      throw new Error("评价内容不能为空");
    }

    const now = new Date().toISOString().replace("T", " ").substring(0, 19);
    const review: ThemeReview = {
      id: this.nextReviewId++,
      key: `review-${String(this.nextReviewId - 1).padStart(3, "0")}`,
      roomId: data.roomId,
      roomName: room.name,
      playerName: data.playerName || "匿名玩家",
      rating: data.rating,
      content: data.content,
      status: "pending",
      metric: formatMetric(data.rating),
      priority: getPriority(data.rating),
      createdAt: now
    };

    this.reviews.push(review);
    return review;
  }

  reviewApproval(id: number, reply: string): ThemeReview {
    const review = this.reviews.find(r => r.id === id);
    if (!review) {
      throw new Error("评价不存在");
    }
    if (review.status !== "pending") {
      throw new Error("该评价已处理");
    }

    const now = new Date().toISOString().replace("T", " ").substring(0, 19);
    review.status = "approved";
    review.reply = reply;
    review.reviewedAt = now;

    return review;
  }

  rejectReview(id: number, reason: string): ThemeReview {
    const review = this.reviews.find(r => r.id === id);
    if (!review) {
      throw new Error("评价不存在");
    }
    if (review.status !== "pending") {
      throw new Error("该评价已处理");
    }

    const now = new Date().toISOString().replace("T", " ").substring(0, 19);
    review.status = "rejected";
    review.reply = reason;
    review.reviewedAt = now;

    return review;
  }

  getRoomStats(roomId: number) {
    const roomReviews = this.reviews.filter(r => r.roomId === roomId && r.status === "approved");
    const avgRating = roomReviews.length > 0
      ? roomReviews.reduce((sum, r) => sum + r.rating, 0) / roomReviews.length
      : 0;

    const ratingDistribution = [0, 0, 0, 0, 0];
    roomReviews.forEach(r => {
      ratingDistribution[r.rating - 1]++;
    });

    return {
      totalReviews: roomReviews.length,
      avgRating: avgRating.toFixed(1),
      ratingDistribution
    };
  }
}
