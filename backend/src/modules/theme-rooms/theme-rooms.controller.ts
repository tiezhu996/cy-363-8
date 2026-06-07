import type { Request, Response } from "express";
import { ThemeRoomsService } from "./theme-rooms.service";
import { body, validationResult } from "express-validator";

const service = new ThemeRoomsService();

export function getRooms(_request: Request, response: Response) {
  response.json(service.getRooms());
}

export function getRoomById(request: Request, response: Response) {
  const id = parseInt(String(request.params.id));
  const room = service.getRoomById(id);
  if (!room) {
    response.status(404).json({ error: "主题房间不存在" });
    return;
  }
  response.json(room);
}

export function getApprovedReviews(request: Request, response: Response) {
  const roomId = request.query.roomId ? parseInt(request.query.roomId as string) : undefined;
  response.json(service.getApprovedReviews(roomId));
}

export function getPendingReviews(_request: Request, response: Response) {
  response.json(service.getPendingReviews());
}

export function getAllReviews(_request: Request, response: Response) {
  response.json(service.getAllReviews());
}

export const submitReviewValidation = [
  body("roomId").isInt({ min: 1 }).withMessage("房间ID必须是正整数"),
  body("playerName").optional().isString().isLength({ max: 80 }).withMessage("玩家名称最多80字符"),
  body("rating").isInt({ min: 1, max: 5 }).withMessage("评分必须在1-5之间"),
  body("content").isString().isLength({ min: 1, max: 1000 }).withMessage("评价内容1-1000字符")
];

export function submitReview(request: Request, response: Response) {
  const errors = validationResult(request);
  if (!errors.isEmpty()) {
    response.status(400).json({ errors: errors.array() });
    return;
  }

  try {
    const review = service.submitReview(request.body);
    response.status(201).json(review);
  } catch (error) {
    response.status(400).json({ error: error instanceof Error ? error.message : "提交失败" });
  }
}

export const approveReviewValidation = [
  body("reply").isString().isLength({ min: 1, max: 500 }).withMessage("回复内容1-500字符")
];

export function approveReview(request: Request, response: Response) {
  const errors = validationResult(request);
  if (!errors.isEmpty()) {
    response.status(400).json({ errors: errors.array() });
    return;
  }

  const id = parseInt(String(request.params.id));
  try {
    const review = service.reviewApproval(id, request.body.reply);
    response.json(review);
  } catch (error) {
    response.status(400).json({ error: error instanceof Error ? error.message : "审核失败" });
  }
}

export const rejectReviewValidation = [
  body("reason").isString().isLength({ min: 1, max: 500 }).withMessage("驳回原因1-500字符")
];

export function rejectReview(request: Request, response: Response) {
  const errors = validationResult(request);
  if (!errors.isEmpty()) {
    response.status(400).json({ errors: errors.array() });
    return;
  }

  const id = parseInt(String(request.params.id));
  try {
    const review = service.rejectReview(id, request.body.reason);
    response.json(review);
  } catch (error) {
    response.status(400).json({ error: error instanceof Error ? error.message : "驳回失败" });
  }
}

export function getRoomStats(request: Request, response: Response) {
  const roomId = parseInt(String(request.params.id));
  response.json(service.getRoomStats(roomId));
}
