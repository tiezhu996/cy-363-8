import { Modal, Form, Input, Button, message, Space, Rate, Tag, Typography, Divider } from "antd";
import { useState } from "react";
import type { ThemeReview } from "../types";
import { approveReview, rejectReview } from "../api/client";

const { Text, Paragraph } = Typography;

interface ReviewAuditModalProps {
  open: boolean;
  review: ThemeReview | null;
  onCancel: () => void;
  onSuccess: () => void;
}

export function ReviewAuditModal({ open, review, onCancel, onSuccess }: ReviewAuditModalProps) {
  const [form] = Form.useForm<{ reply: string }>();
  const [processing, setProcessing] = useState(false);

  if (!review) return null;

  const handleApprove = async () => {
    try {
      const values = await form.validateFields();
      setProcessing(true);
      await approveReview(review.id, values.reply);
      message.success("审核通过，评价已发布");
      form.resetFields();
      onSuccess();
    } catch (error) {
      message.error(error instanceof Error ? error.message : "审核失败，请重试");
    } finally {
      setProcessing(false);
    }
  };

  const handleReject = async () => {
    try {
      const values = await form.validateFields();
      setProcessing(true);
      await rejectReview(review.id, values.reply);
      message.success("已驳回该评价");
      form.resetFields();
      onSuccess();
    } catch (error) {
      message.error(error instanceof Error ? error.message : "操作失败，请重试");
    } finally {
      setProcessing(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  const priorityTagColor = review.priority === "高" ? "red" : review.priority === "中" ? "orange" : "green";

  return (
    <Modal
      title="评价审核"
      open={open}
      onCancel={handleCancel}
      width={600}
      footer={
        <Space>
          <Button onClick={handleCancel}>取消</Button>
          <Button danger loading={processing} onClick={handleReject}>
            驳回
          </Button>
          <Button type="primary" loading={processing} onClick={handleApprove}>
            通过并发布
          </Button>
        </Space>
      }
      destroyOnClose
    >
      <Space direction="vertical" size="middle" style={{ width: "100%" }}>
        <Space wrap>
          <Text strong>主题房间：</Text>
          <Tag color="geekblue">{review.roomName}</Tag>
          <Text strong>玩家：</Text>
          <Text>{review.playerName}</Text>
        </Space>
        <Space align="center">
          <Text strong>评分：</Text>
          <Rate disabled value={review.rating} />
          <Tag color="blue">{review.metric}</Tag>
          <Tag color={priorityTagColor}>优先级：{review.priority}</Tag>
        </Space>
        <Divider style={{ margin: "12px 0" }} />
        <Space direction="vertical" size="small" style={{ width: "100%" }}>
          <Text strong>评价内容：</Text>
          <Paragraph style={{ background: "#f5f5f5", padding: 12, borderRadius: 4, margin: 0 }}>
            {review.content}
          </Paragraph>
        </Space>
        <Divider style={{ margin: "12px 0" }} />
        <Form form={form} layout="vertical">
          <Form.Item
            name="reply"
            label={
              <Space>
                <Text strong>门店回复</Text>
                <Text type="secondary">（通过后将展示在前台）</Text>
              </Space>
            }
            rules={[
              { required: true, message: "请输入回复内容" },
              { min: 1, max: 500, message: "回复内容1-500字符" }
            ]}
          >
            <Input.TextArea
              rows={3}
              placeholder="请输入对该评价的回复内容..."
              maxLength={500}
              showCount
            />
          </Form.Item>
        </Form>
      </Space>
    </Modal>
  );
}
