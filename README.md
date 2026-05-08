# 云房预警系统 (Cloud Housing Early Warning System)

基于AI技术的房地产智能监测与隐患预防平台

## 项目简介

云房预警系统是一款基于人工智能技术打造的房地产智能监测与隐患预防平台，紧密围绕威海市房地产市场需求，深度整合多源数据，构建起覆盖监测、项目、竞争、销售、客户五大核心模块的智能化解决方案。

## 技术栈

### 后端
- Python 3.10+
- FastAPI - 现代化Web框架
- SQLAlchemy - ORM
- SQLite - 数据库（开发环境）
- scikit-learn, statsmodels - 机器学习

### 前端
- React 18 + TypeScript
- Vite - 构建工具
- Ant Design - UI组件库
- ECharts - 数据可视化
- React Router - 路由
- Axios - HTTP客户端

## 项目结构

```
fangjia/
├── backend/                # 后端项目
│   ├── app/
│   │   ├── api/           # API路由
│   │   ├── core/          # 核心配置
│   │   ├── models/        # 数据库模型
│   │   ├── schemas/       # Pydantic模式
│   │   ├── services/      # 业务逻辑
│   │   ├── ml/            # 机器学习模型
│   │   └── main.py        # 应用入口
│   ├── requirements.txt
│   └── seed_data.py       # 测试数据
├── frontend/              # 前端项目
│   ├── src/
│   │   ├── pages/         # 页面组件
│   │   ├── components/    # 公共组件
│   │   ├── services/      # API服务
│   │   ├── types/         # 类型定义
│   │   └── App.tsx        # 应用入口
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## 功能模块

### 1. 监测模块
- 潜力指数分析 - 综合评估小区发展潜力
- 预警分析 - 市场风险预警系统
- 房价预测 - ARIMA+LSTM混合模型预测
- 供需分析 - 市场供需关系分析
- 热点区域 - 热力图展示热点区域

### 2. 竞争模块
- 竞争复盘 - 竞争格局热力图
- 竞品价格 - 价格敏感性分析
- 竞争态势 - 企业竞争力对比

### 3. 项目模块
- 项目口碑 - 客户评价情感分析
- 客群分析 - 客户画像分析
- 交易景气 - 销售景气度评估
- 项目画像 - 项目综合画像

### 4. 客户模块
- 年龄分布 - 客户年龄结构
- 购房需求 - 需求类型分析
- 客户关注点 - 关注点分布
- 群体分布 - 区域分布分析
- 客户细表 - 详细数据表格

### 5. 销售模块
- 销售数量 - 销量趋势对比
- 销售价格 - 价格分布分析

## 快速开始

### 环境要求
- Python 3.10+
- Node.js 18+

### 快速启动（手动方式）

#### 后端启动

```bash
cd backend
pip install -r requirements.txt
python seed_data.py
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

API文档: http://localhost:8000/docs

#### 前端启动

```bash
cd frontend
npm install
npm run dev -- --host
```

访问地址: http://localhost:5173（或自动分配的端口）

### Docker Compose 启动

```bash
docker-compose up -d
```

- 前端: http://localhost:5173
- 后端: http://localhost:8000/docs

## API文档

启动后端后访问 http://localhost:8000/docs 查看完整API文档。

主要接口:
- `GET /api/v1/regions/` - 获取区域列表
- `GET /api/v1/communities/` - 获取小区列表
- `GET /api/v1/monitoring/hot-areas` - 获取热点区域
- `POST /api/v1/risk/enterprise` - 企业风险评估
- `POST /api/v1/prediction/price` - 房价预测

## 数据模型

### 核心实体
- Region - 区域
- Community - 小区
- Enterprise - 房地产企业
- Customer - 客户
- Property - 房源
- Transaction - 交易记录
- MarketIndicator - 市场指标

## 风险评估模型

### 企业经营风险(微观)
采用灰色聚类分析法，基于三个维度评估:
- B1: 外部因素(政策、经济、社会、法律)
- B2: 内部因素(财务、项目、组织、营销)
- B3: 其他因素(不可预见、突发事件)

### 宏观市场风险
基于K指数计算:
```
K = 0.2*q1 + 0.3*q2 + 0.2*q3 + 0.3*q4
```
其中:
- q1: 房地产价格增长率/GDP增长率
- q2: 房地产贷款增长率
- q3: 居民债务收入比变化率
- q4: 抵押贷款余额/GDP变化率

## 项目状态

当前版本已完成基础功能开发，包括：
- ✅ 完整的前后端架构搭建
- ✅ 五大功能模块的页面和路由
- ✅ 数据库模型和测试数据
- ✅ 响应式布局和导航系统

**注意事项：**
- 当前使用 SQLite 数据库，适合开发环境
- 数据为模拟数据，用于功能演示
- 部分机器学习模型待实现

## 开发说明

### 添加新页面
1. 在 `frontend/src/pages/` 下创建页面组件
2. 在对应模块的 `index.tsx` 中添加路由
3. 在 `MainLayout.tsx` 中添加菜单项

### 添加新API
1. 在 `backend/app/models/` 创建数据模型
2. 在 `backend/app/schemas/` 创建Pydantic模式
3. 在 `backend/app/api/v1/endpoints/` 创建路由
4. 在 `frontend/src/services/api.ts` 添加API调用

## 许可证

MIT License
