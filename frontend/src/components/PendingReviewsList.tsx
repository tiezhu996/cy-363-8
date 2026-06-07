import { Table, Tag, Rate, Space, Typography, Button, Badge } from "antd";
import { AuditOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import type { ThemeReview } from "../types";

const { Text, Paragraph } = Typography;

interface PendingReviewsListProps {
  reviews: ThemeReview[];
  onAudit: (review: ThemeReview) => void;
  loading?: boolean;
}

export function PendingReviewsList({ reviews, onAudit, loading }: PendingReviewsListProps) {
  const columns: ColumnsType<ThemeReview> = [
    {
      title: "主题房间",
      dataIndex: "roomName",
      key: "roomName",
      width: 140,
      render: (value) => <Text strong>{value}</Text>
    },
    {
      title: "玩家",
      dataIndex: "playerName",
      key: "playerName",
      width: 100
    },
    {
      title: "评分",
      dataIndex: "rating",
      key: "rating",
      width: 120,
      render: (value, record) => (
        <Space>
          <Rate disabled value={value} allowHalf />
          <Tag color="blue">{record.metric}</Tag>
        </Space>
      )
    },
    {
      title: "评价内容",
      dataIndex: "content",
      key: "content",
      ellipsis: true,
      render: (value) => (
        <Paragraph ellipsis={{ rows: 2 }} style={{ margin: 0 }}>
          {value}
        </Paragraph>
      )
    },
    {
      title: "优先级",
      dataIndex: "priority",
      key: "priority",
      width: 100,
      render: (value) => {
        const color = value === "高" ? "red" : value === "中" ? "orange" : "green";
        return (
          <Badge color={color} text={
            <Tag color={color}>{value}优先级</Tag>
          } />
        );
      }
    },
    {
      title: "提交时间",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 170,
      render: (value) => <Text type="secondary">{value}</Text>
    },
    {
      title: "操作",
      key: "action",
      width: 100,
      render: (_, record) => (
        <Button type="primary" icon={<AuditOutlined />} onClick={() => onAudit(record)}>
          审核
        </Button>
      )
    }
  ];

  return (
    <Table
      columns={columns}
      dataSource={reviews}
      loading={loading}
      pagination={{ pageSize: 5, showTotal: (total) => `待审核 ${total} 条` }}
      rowKey="key"
      rowClassName={(record) => record.priority === "高" ? "review-row-highlight" : ""}
      showHeader={true}
    />
  );
}
