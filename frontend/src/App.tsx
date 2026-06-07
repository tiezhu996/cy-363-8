import { useEffect, useState } from "react";
import { Button, ConfigProvider, Layout, Typography, theme, Row, Col, Tabs, Empty, Space, message } from "antd";
import { ApiOutlined, PlusOutlined, BellOutlined } from "@ant-design/icons";
import type { TabsProps } from "antd";
import {
  fetchOverview,
  fetchThemeRooms,
  fetchApprovedReviews,
  fetchPendingReviews,
  fetchRoomStats
} from "./api/client";
import { APP_CODE, APP_NAME, APP_THEME } from "./constants/app";
import { REQUEST_MESSAGES } from "./constants/messages";
import { createFallbackOverview } from "./state/dashboard";
import type { OverviewResponse, ThemeRoom, ThemeReview, RoomStats } from "./types";
import { FeatureStrip } from "./components/FeatureStrip";
import { MetricGrid } from "./components/MetricGrid";
import { OperationsTable } from "./components/OperationsTable";
import { ThemeRoomCard } from "./components/ThemeRoomCard";
import { ReviewsTable } from "./components/ReviewsTable";
import { PendingReviewsList } from "./components/PendingReviewsList";
import { ReviewSubmitModal } from "./components/ReviewSubmitModal";
import { ReviewAuditModal } from "./components/ReviewAuditModal";
import { localThemeRooms, localApprovedReviews, localPendingReviews } from "./data/workbench";

const { Header, Content } = Layout;
const { Title } = Typography;

export default function App() {
  const [overview, setOverview] = useState<OverviewResponse>(createFallbackOverview());
  const [notice, setNotice] = useState(REQUEST_MESSAGES.overviewFallback);

  const [rooms, setRooms] = useState<ThemeRoom[]>(localThemeRooms);
  const [approvedReviews, setApprovedReviews] = useState<ThemeReview[]>(localApprovedReviews);
  const [pendingReviews, setPendingReviews] = useState<ThemeReview[]>(localPendingReviews);
  const [roomStats, setRoomStats] = useState<Record<number, RoomStats>>({});
  const [loading, setLoading] = useState({ rooms: false, approved: false, pending: false });

  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [selectedReview, setSelectedReview] = useState<ThemeReview | null>(null);
  const [defaultRoomId, setDefaultRoomId] = useState<number | undefined>();

  const loadAllData = () => {
    setLoading({ rooms: true, approved: true, pending: true });

    Promise.all([
      fetchThemeRooms()
        .then(data => {
          setRooms(data);
          return data;
        })
        .then(rooms => {
          return Promise.all(
            rooms.map(room =>
              fetchRoomStats(room.id)
                .then(stats => ({ roomId: room.id, stats }))
                .catch(() => ({
                  roomId: room.id,
                  stats: {
                    totalReviews: localApprovedReviews.filter(r => r.roomId === room.id).length,
                    avgRating: "0.0",
                    ratingDistribution: [0, 0, 0, 0, 0]
                  }
                }))
            )
          );
        })
        .then(statsResults => {
          const statsMap: Record<number, RoomStats> = {};
          statsResults.forEach(({ roomId, stats }) => {
            statsMap[roomId] = stats;
          });
          setRoomStats(statsMap);
        })
        .catch(() => setRooms(localThemeRooms)),
      fetchApprovedReviews()
        .then(data => setApprovedReviews(data))
        .catch(() => setApprovedReviews(localApprovedReviews)),
      fetchPendingReviews()
        .then(data => setPendingReviews(data))
        .catch(() => setPendingReviews(localPendingReviews))
    ]).finally(() => {
      setLoading({ rooms: false, approved: false, pending: false });
    });
  };

  useEffect(() => {
    fetchOverview()
      .then((payload) => {
        setOverview(payload);
        setNotice("后端服务已联通，当前展示实时接口数据。");
      })
      .catch(() => setNotice(REQUEST_MESSAGES.overviewFallback));

    loadAllData();
  }, []);

  const handleWriteReview = (roomId?: number) => {
    setDefaultRoomId(roomId);
    setSubmitModalOpen(true);
  };

  const handleReviewSubmitted = () => {
    setSubmitModalOpen(false);
    loadAllData();
  };

  const handleAudit = (review: ThemeReview) => {
    setSelectedReview(review);
    setAuditModalOpen(true);
  };

  const handleAuditComplete = () => {
    setAuditModalOpen(false);
    setSelectedReview(null);
    loadAllData();
  };

  const handleViewReviews = () => {
    const tabs = document.querySelector('.ant-tabs-nav');
    if (tabs) {
      tabs.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const tabItems: TabsProps["items"] = [
    {
      key: "approved",
      label: (
        <Space>
          <span>玩家评价</span>
          <span className="tab-badge">{approvedReviews.length}</span>
        </Space>
      ),
      children: (
        <div>
          <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Title level={5} style={{ margin: 0 }}>
              按最新评价排序，
              <span style={{ color: "#ff4d4f" }}>差评（≤2分）标红显示</span>
            </Title>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => handleWriteReview()}
            >
              写评价
            </Button>
          </div>
          {approvedReviews.length > 0 ? (
            <ReviewsTable reviews={approvedReviews} />
          ) : (
            <Empty description="暂无评价" />
          )}
        </div>
      )
    },
    {
      key: "pending",
      label: (
        <Space>
          <BellOutlined style={{ color: "#faad14" }} />
          <span>待审核评价</span>
          <span className="tab-badge pending">{pendingReviews.length}</span>
        </Space>
      ),
      children: (
        <div>
          <div style={{ marginBottom: 16 }}>
            <Title level={5} style={{ margin: 0 }}>
              门店审核队列，
              <span style={{ color: "#ff4d4f" }}>高优先级（差评）优先处理</span>
            </Title>
          </div>
          {pendingReviews.length > 0 ? (
            <PendingReviewsList
              reviews={pendingReviews}
              onAudit={handleAudit}
              loading={loading.pending}
            />
          ) : (
            <Empty description="暂无待审核评价" />
          )}
        </div>
      )
    },
    {
      key: "operations",
      label: "运营任务流",
      children: <OperationsTable records={overview.records} />
    }
  ];

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: APP_THEME.accent,
          colorText: APP_THEME.ink,
          colorBgBase: APP_THEME.paper,
          borderRadius: 8,
        },
      }}
    >
      <Layout className="app-shell">
        <Header className="topbar">
          <div className="brand-block">
            <span className="brand-code">{APP_CODE}</span>
            <h1 className="brand-title">{APP_NAME}</h1>
          </div>
          <Space>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => handleWriteReview()}
            >
              写评价
            </Button>
            <Button type="primary" icon={<ApiOutlined />} href={REQUEST_MESSAGES.healthPath}>
              API Health
            </Button>
          </Space>
        </Header>
        <Content className="workspace">
          <section className="lead-grid">
            <article className="hero-panel">
              <span className="pill">{notice}</span>
              <Title level={2}>{overview.appName}</Title>
              <p>{overview.description}</p>
            </article>
            <MetricGrid items={overview.kpis} />
          </section>
          <FeatureStrip items={overview.features} />

          <section className="work-panel">
            <Title level={3}>主题房间</Title>
            <Row gutter={[16, 16]}>
              {rooms.map(room => (
                <Col xs={24} sm={12} lg={8} key={room.id}>
                  <ThemeRoomCard
                    room={room}
                    stats={roomStats[room.id]}
                    onWriteReview={() => handleWriteReview(room.id)}
                    onViewReviews={handleViewReviews}
                  />
                </Col>
              ))}
            </Row>
          </section>

          <section className="work-panel">
            <Tabs defaultActiveKey="approved" items={tabItems} />
          </section>
        </Content>
      </Layout>

      <ReviewSubmitModal
        open={submitModalOpen}
        rooms={rooms}
        defaultRoomId={defaultRoomId}
        onCancel={() => setSubmitModalOpen(false)}
        onSuccess={handleReviewSubmitted}
      />

      <ReviewAuditModal
        open={auditModalOpen}
        review={selectedReview}
        onCancel={() => {
          setAuditModalOpen(false);
          setSelectedReview(null);
        }}
        onSuccess={handleAuditComplete}
      />
    </ConfigProvider>
  );
}
