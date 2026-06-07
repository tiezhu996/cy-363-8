import { Table, Tag, Rate, Space, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { ThemeReview } from "../types";

const { Text, Paragraph } = Typography;

const statusMap: Record<string, { text: string; color: string }> = {
  pending: { text: "待审核", color: "orange" },
  approved: { text: "已发布", color: "green" },
  rejected: { text: "已驳回", color: "red" }
};

const priorityMap: Record<string, { text: string; color: string }> = {
  "高": { text: "高", color: "red" },
  "中": { text: "中", color: "orange" },
  "低": { text: "低", color: "green" }
};

interface ReviewsTableProps {
  reviews: ThemeReview[];
  showReply?: boolean;
  rowClassName?: (record: ThemeReview) => string;
}

export function ReviewsTable({ reviews, showReply = true, rowClassName }: ReviewsTableProps) {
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
        <Paragraph ellipsis={{ rows: 2, expandable: true, symbol: "展开" }} style={{ margin: 0 }}>
          {value}
        </Paragraph>
      )
    },
    {
      title: "状态",
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (value) => {
        const status = statusMap[value] || { text: value, color: "default" };
        return <Tag color={status.color}>{status.text}</Tag>;
      }
    },
    {
      title: "优先级",
      dataIndex: "priority",
      key: "priority",
      width: 80,
      render: (value) => {
        const priority = priorityMap[value] || { text: value, color: "default" };
        return <Tag color={priority.color}>{priority.text}</Tag>;
      }
    },
    {
      title: "评价时间",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 170,
      render: (value) => <Text type="secondary">{value}</Text>
    }
  ];

  if (showReply) {
    columns.push({
      title: "门店回复",
      dataIndex: "reply",
      key: "reply",
      ellipsis: true,
      render: (value) => value ? (
        <Paragraph ellipsis={{ rows: 2, expandable: true, symbol: "展开" }} style={{ margin: 0, color: "#1677ff" }}>
          回复：{value}
        </Paragraph>
      ) : <Text type="secondary">暂无回复</Text>
    });
  }

  const getRowClassName = (record: ThemeReview) => {
    if (rowClassName) {
      return rowClassName(record);
    }
    return record.priority === "高" ? "review-row-highlight" : "";
  };

  return (
    <Table
      columns={columns}
      dataSource={reviews}
      pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `共 ${total} 条评价` }}
      rowKey="key"
      rowClassName={getRowClassName}
    />
  );
}
