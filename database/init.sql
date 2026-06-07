CREATE TABLE IF NOT EXISTS operation_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  module_name VARCHAR(120) NOT NULL,
  owner_name VARCHAR(80) NOT NULL,
  status VARCHAR(40) NOT NULL,
  metric VARCHAR(40) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO operation_records (module_name, owner_name, status, metric)
VALUES ('主题房间与难度分级', '运营组', 'ready', '100%');

CREATE TABLE IF NOT EXISTS theme_rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  type VARCHAR(40) NOT NULL,
  difficulty INT NOT NULL,
  min_players INT NOT NULL,
  max_players INT NOT NULL,
  duration INT NOT NULL,
  description TEXT,
  poster_url VARCHAR(255),
  tags VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO theme_rooms (name, type, difficulty, min_players, max_players, duration, description, tags)
VALUES 
('怨灵古宅', '恐怖', 5, 4, 8, 90, '清末老宅中发生的离奇命案，玩家需要在幽暗的古宅中寻找真相，解开诅咒的秘密。', '恐怖,悬疑,民国'),
('星际迷途', '科幻', 4, 3, 6, 75, '太空站事故后，宇航员需要在氧气耗尽前修复飞船，找到回家的路。', '科幻,机械,解谜'),
('博物馆惊魂夜', '悬疑', 3, 2, 5, 60, '深夜博物馆中的展品离奇复活，玩家需要找到神秘的宝石才能让一切恢复正常。', '悬疑,冒险,亲子');

CREATE TABLE IF NOT EXISTS theme_reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  review_key VARCHAR(80) NOT NULL UNIQUE,
  room_id INT NOT NULL,
  room_name VARCHAR(120) NOT NULL,
  player_name VARCHAR(80) NOT NULL,
  rating INT NOT NULL,
  content TEXT NOT NULL,
  status VARCHAR(40) NOT NULL DEFAULT 'pending',
  metric VARCHAR(40) NOT NULL,
  priority VARCHAR(20) NOT NULL,
  reply TEXT,
  reviewed_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (room_id) REFERENCES theme_rooms(id)
);

INSERT INTO theme_reviews (review_key, room_id, room_name, player_name, rating, content, status, metric, priority, reply, reviewed_at)
VALUES 
('review-001', 1, '怨灵古宅', '张先生', 5, '氛围营造太棒了！NPC的演技很到位，吓得我们几个尖叫连连。机关设计也很精巧，强烈推荐！', 'approved', '5.0 分', '低', '感谢您的认可，我们会继续保持高品质的体验！', '2026-06-01 15:30:00'),
('review-002', 1, '怨灵古宅', '李女士', 2, '有些环节感觉不太流畅，有个机关卡了很久没人提示，体验打折扣。', 'approved', '2.0 分', '高', '非常抱歉给您带来不好的体验，我们已经优化了机关触发机制，并加强了场控人员的关注，欢迎您再来体验！', '2026-06-02 10:00:00'),
('review-003', 2, '星际迷途', '王同学', 4, '科幻迷表示很满意，道具和场景都很有代入感，解谜难度适中。', 'approved', '4.0 分', '低', '感谢好评，我们还有更多科幻主题正在筹备中！', '2026-06-03 14:20:00'),
('review-004', 2, '星际迷途', '陈先生', 1, '灯光太暗了，根本看不清线索，最后完全是靠提示通关的，很失望。', 'approved', '1.0 分', '高', '感谢您的反馈，我们已经调整了部分区域的照明，并优化了提示系统，希望能给您更好的体验。', '2026-06-04 09:15:00'),
('review-005', 3, '博物馆惊魂夜', '赵女士', 5, '带孩子来玩的，亲子友好！剧情很有趣，孩子玩得特别开心。', 'approved', '5.0 分', '低', '很高兴您和孩子玩得开心，我们会继续推出更多适合家庭的主题！', '2026-06-05 16:45:00'),
('review-006', 3, '博物馆惊魂夜', '刘同学', 3, '整体还可以，但感觉谜题有点简单，适合新手。', 'approved', '3.0 分', '中', '感谢您的建议，我们会考虑增加难度分级选项。', '2026-06-06 11:30:00'),
('review-007', 1, '怨灵古宅', '周先生', 4, '恐怖氛围满分，就是时间有点短，意犹未尽。', 'pending', '4.0 分', '低', NULL, NULL),
('review-008', 2, '星际迷途', '吴女士', 2, '最后一个谜题逻辑不通，感觉是为了难而难。', 'pending', '2.0 分', '高', NULL, NULL);
