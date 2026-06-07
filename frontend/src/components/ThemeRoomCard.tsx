import { Card, Tag, Rate, Space, Typography, Button } from "antd";
import { StarOutlined, UserOutlined, ClockCircleOutlined, CommentOutlined } from "@ant-design/icons";
import type { ThemeRoom, RoomStats } from "../types";

const { Title, Text, Paragraph } = Typography;

const difficultyColors = ["#52c41a", "#73d13d", "#faad14", "#fa8c16", "#f5222d"];

interface ThemeRoomCardProps {
  room: ThemeRoom;
  stats?: RoomStats;
  onWriteReview?: () => void;
  onViewReviews?: () => void;
}

export function ThemeRoomCard({ room, stats, onWriteReview, onViewReviews }: ThemeRoomCardProps) {
  return (
    <Card
      className="theme-room-card"
      hoverable
      actions={[
        <Button type="link" icon={<CommentOutlined />} onClick={onWriteReview}>
          写评价
        </Button>,
        <Button type="link" onClick={onViewReviews}>
          查看评价 ({stats?.totalReviews || 0})
        </Button>
      ]}
    >
      <Card.Meta
        title={
          <Space align="center" wrap>
            <Title level={4} style={{ margin: 0 }}>{room.name}</Title>
            <Tag color="geekblue">{room.type}</Tag>
          </Space>
        }
        description={
          <Space direction="vertical" size="small" style={{ width: "100%" }}>
            <Space wrap>
              <Space>
                <StarOutlined style={{ color: difficultyColors[room.difficulty - 1] }} />
                <Text>难度：</Text>
                <Rate disabled value={room.difficulty} />
              </Space>
              <Space>
                <UserOutlined />
                <Text>{room.minPlayers}-{room.maxPlayers}人</Text>
              </Space>
              <Space>
                <ClockCircleOutlined />
                <Text>{room.duration}分钟</Text>
              </Space>
            </Space>
            <Paragraph ellipsis={{ rows: 2 }} style={{ margin: 0 }}>
              {room.description}
            </Paragraph>
            <Space wrap>
              {room.tags.map(tag => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </Space>
            {stats && (
              <Space>
                <Rate disabled value={parseFloat(stats.avgRating)} allowHalf />
                <Text strong style={{ color: "#faad14" }}>{stats.avgRating}分</Text>
                <Text type="secondary">共{stats.totalReviews}条评价</Text>
              </Space>
            )}
          </Space>
        }
      />
    </Card>
  );
}
