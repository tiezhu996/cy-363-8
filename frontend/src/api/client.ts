import { API_BASE_URL } from "../constants/app";
import type { OverviewResponse, ThemeRoom, ThemeReview, RoomStats, SubmitReviewRequest } from "../types";

export async function fetchOverview(): Promise<OverviewResponse> {
  const response = await fetch(`${API_BASE_URL}/overview`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Overview request failed: ${response.status}`);
  }

  return response.json() as Promise<OverviewResponse>;
}

export async function fetchThemeRooms(): Promise<ThemeRoom[]> {
  const response = await fetch(`${API_BASE_URL}/theme-rooms`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Theme rooms request failed: ${response.status}`);
  }

  return response.json() as Promise<ThemeRoom[]>;
}

export async function fetchApprovedReviews(roomId?: number): Promise<ThemeReview[]> {
  const url = roomId
    ? `${API_BASE_URL}/theme-reviews/approved?roomId=${roomId}`
    : `${API_BASE_URL}/theme-reviews/approved`;

  const response = await fetch(url, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Approved reviews request failed: ${response.status}`);
  }

  return response.json() as Promise<ThemeReview[]>;
}

export async function fetchPendingReviews(): Promise<ThemeReview[]> {
  const response = await fetch(`${API_BASE_URL}/theme-reviews/pending`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Pending reviews request failed: ${response.status}`);
  }

  return response.json() as Promise<ThemeReview[]>;
}

export async function submitReview(data: SubmitReviewRequest): Promise<ThemeReview> {
  const response = await fetch(`${API_BASE_URL}/theme-reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Submit review failed: ${response.status}`);
  }

  return response.json() as Promise<ThemeReview>;
}

export async function approveReview(id: number, reply: string): Promise<ThemeReview> {
  const response = await fetch(`${API_BASE_URL}/theme-reviews/${id}/approve`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ reply }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Approve review failed: ${response.status}`);
  }

  return response.json() as Promise<ThemeReview>;
}

export async function rejectReview(id: number, reason: string): Promise<ThemeReview> {
  const response = await fetch(`${API_BASE_URL}/theme-reviews/${id}/reject`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ reason }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Reject review failed: ${response.status}`);
  }

  return response.json() as Promise<ThemeReview>;
}

export async function fetchRoomStats(roomId: number): Promise<RoomStats> {
  const response = await fetch(`${API_BASE_URL}/theme-rooms/${roomId}/stats`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Room stats request failed: ${response.status}`);
  }

  return response.json() as Promise<RoomStats>;
}
