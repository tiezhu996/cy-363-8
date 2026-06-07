import { Modal, Form, Input, Select, Rate, Button, message, Space } from "antd";
import { useState } from "react";
import type { ThemeRoom } from "../types";
import { submitReview } from "../api/client";
import type { SubmitReviewRequest } from "../types";

interface ReviewSubmitModalProps {
  open: boolean;
  rooms: ThemeRoom[];
  defaultRoomId?: number;
  onCancel: () => void;
  onSuccess: () => void;
}

export function ReviewSubmitModal({ open, rooms, defaultRoomId, onCancel, onSuccess }: ReviewSubmitModalProps) {
  const [form] = Form.useForm<SubmitReviewRequest>();
  const [submitting, setSubmitting] = useState(false);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      await submitReview(values);
      message.success("评价提交成功，等待门店审核后展示");
      form.resetFields();
      onSuccess();
    } catch (error) {
      message.error(error instanceof Error ? error.message : "提交失败，请重试");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title="通关评价"
      open={open}
      onCancel={handleCancel}
      footer={
        <Space>
          <Button onClick={handleCancel}>取消</Button>
          <Button type="primary" loading={submitting} onClick={handleOk}>
            提交评价
          </Button>
        </Space>
      }
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ roomId: defaultRoomId, rating: 5 }}
      >
        <Form.Item
          name="roomId"
          label="主题房间"
          rules={[{ required: true, message: "请选择主题房间" }]}
        >
          <Select placeholder="请选择通关的主题房间">
            {rooms.map(room => (
              <Select.Option key={room.id} value={room.id}>
                {room.name}（{room.type}）
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item
          name="playerName"
          label="玩家昵称"
          extra="可选，默认为匿名玩家"
        >
          <Input placeholder="请输入您的昵称" maxLength={80} />
        </Form.Item>
        <Form.Item
          name="rating"
          label="评分"
          rules={[{ required: true, message: "请选择评分" }]}
        >
          <Rate style={{ fontSize: 24 }} />
        </Form.Item>
        <Form.Item
          name="content"
          label="评价内容"
          rules={[
            { required: true, message: "请输入评价内容" },
            { min: 1, max: 1000, message: "评价内容1-1000字符" }
          ]}
        >
          <Input.TextArea
            rows={4}
            placeholder="分享您的通关体验，帮助其他玩家做出选择..."
            maxLength={1000}
            showCount
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}
