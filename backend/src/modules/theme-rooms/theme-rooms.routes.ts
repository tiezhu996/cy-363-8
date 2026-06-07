import { Router } from "express";
import {
  getRooms,
  getRoomById,
  getApprovedReviews,
  getPendingReviews,
  getAllReviews,
  submitReview,
  submitReviewValidation,
  approveReview,
  approveReviewValidation,
  rejectReview,
  rejectReviewValidation,
  getRoomStats
} from "./theme-rooms.controller";

export const themeRoomsRouter = Router();

themeRoomsRouter.get("/theme-rooms", getRooms);
themeRoomsRouter.get("/theme-rooms/:id", getRoomById);
themeRoomsRouter.get("/theme-rooms/:id/stats", getRoomStats);
themeRoomsRouter.get("/theme-reviews/approved", getApprovedReviews);
themeRoomsRouter.get("/theme-reviews/pending", getPendingReviews);
themeRoomsRouter.get("/theme-reviews/all", getAllReviews);
themeRoomsRouter.post("/theme-reviews", submitReviewValidation, submitReview);
themeRoomsRouter.put("/theme-reviews/:id/approve", approveReviewValidation, approveReview);
themeRoomsRouter.put("/theme-reviews/:id/reject", rejectReviewValidation, rejectReview);
